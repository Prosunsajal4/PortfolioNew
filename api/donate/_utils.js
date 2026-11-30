// Shared helpers for the SSLCommerz donation endpoints.
// Set these in Vercel (Project → Settings → Environment Variables) to go live:
//   SSLCZ_SANDBOX       "true" for test, "false" for live
//   SSLCZ_STORE_ID      your SSLCommerz store id
//   SSLCZ_STORE_PASSWD  your SSLCommerz store password
//   DONATION_SECRET     optional extra secret used to sign transaction ids

const crypto = require('crypto');

const SANDBOX = process.env.SSLCZ_SANDBOX !== 'false';
const STORE_ID = process.env.SSLCZ_STORE_ID || (SANDBOX ? 'testbox' : '');
const STORE_PASSWD = process.env.SSLCZ_STORE_PASSWD || (SANDBOX ? 'qwerty' : '');
const SIGNING_SECRET = process.env.DONATION_SECRET || STORE_PASSWD || 'local-development-only';

const DOMAIN = SANDBOX ? 'sandbox.sslcommerz.com' : 'securepay.sslcommerz.com';
const INIT_URL = `https://${DOMAIN}/gwprocess/v4/api.php`;
const VALIDATE_URL = `https://${DOMAIN}/validator/api/validationserverAPI.php`;
const MIN_AMOUNT_CENTS = 1000;       // 10.00 BDT
const MAX_AMOUNT_CENTS = 50000000;   // 500,000.00 BDT
const TRAN_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

function parse(raw, contentType) {
    const ct = (contentType || '').toLowerCase();
    if (ct.includes('application/json')) {
        try { return JSON.parse(raw || '{}'); } catch (e) { return {}; }
    }
    try { return Object.fromEntries(new URLSearchParams(raw || '')); } catch (e) { return {}; }
}

function readBody(req) {
    return new Promise((resolve) => {
        if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
            return resolve(req.body);
        }
        if (typeof req.body === 'string') {
            return resolve(parse(req.body, req.headers && req.headers['content-type']));
        }
        if (Buffer.isBuffer(req.body)) {
            return resolve(parse(req.body.toString('utf8'), req.headers && req.headers['content-type']));
        }
        let data = '';
        req.on('data', (chunk) => { data += chunk; });
        req.on('end', () => resolve(parse(data, req.headers && req.headers['content-type'])));
        req.on('error', () => resolve({}));
    });
}

function baseUrl(req) {
    const host = (req.headers && (req.headers['x-forwarded-host'] || req.headers.host)) || 'localhost';
    const proto = (req.headers && req.headers['x-forwarded-proto']) || 'https';
    return `${proto}://${host}`;
}

async function requestParams(req) {
    if (req.method === 'POST') return readBody(req);
    try {
        return Object.fromEntries(new URL(req.url || '/', 'http://localhost').searchParams);
    } catch (e) {
        return {};
    }
}

function json(res, status, obj) {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify(obj));
}

function redirect(res, location) {
    res.statusCode = 302;
    res.setHeader('Location', location);
    res.setHeader('Cache-Control', 'no-store');
    res.end();
}

function sign(payload) {
    return crypto.createHmac('sha256', SIGNING_SECRET).update(payload).digest('hex').slice(0, 10);
}

// The tran_id carries the amount and a signature, so a success callback cannot
// be replayed for a different amount without the server-side secret.
function makeTranId(amountCents) {
    const issued = Date.now().toString(36).padStart(9, '0').slice(-9);
    const nonce = crypto.randomBytes(3).toString('hex');
    const cents = amountCents.toString(36).padStart(5, '0');
    const payload = 'PMD' + issued + nonce + cents;
    return payload + sign(payload);
}

function verifyTranId(tranId, expectedAmountCents) {
    const value = String(tranId || '');
    if (!/^PMD[0-9a-z]{9}[0-9a-f]{6}[0-9a-z]{5}[0-9a-f]{10}$/.test(value)) return null;

    const payload = value.slice(0, 23);
    const signature = value.slice(23);
    const expectedSignature = sign(payload);
    if (signature.length !== expectedSignature.length) return null;
    if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))) return null;

    const issued = parseInt(payload.slice(3, 12), 36);
    const amountCents = parseInt(payload.slice(18, 23), 36);
    if (!Number.isFinite(issued) || !Number.isFinite(amountCents)) return null;
    if (Date.now() - issued > TRAN_MAX_AGE_MS) return null;
    if (expectedAmountCents != null && amountCents !== expectedAmountCents) return null;

    return { amountCents, issued };
}

function clean(value, maxLength) {
    return String(value == null ? '' : value).trim().slice(0, maxLength);
}

function normalizePhone(value) {
    return clean(value, 24).replace(/[^\d+]/g, '');
}

function cleanEmail(value) {
    return clean(value, 100).toLowerCase();
}

async function fetchJson(url, options) {
    const response = await fetch(url, options);
    const text = await response.text();
    let data = {};
    try { data = JSON.parse(text); } catch (e) { data = {}; }
    return { response, data, text };
}

async function validatePayment(valId) {
    if (!valId) return { ok: false, reason: 'missing_val_id' };

    const url = new URL(VALIDATE_URL);
    url.searchParams.set('val_id', String(valId));
    url.searchParams.set('store_id', STORE_ID);
    url.searchParams.set('store_passwd', STORE_PASSWD);
    url.searchParams.set('format', 'json');

    const { data } = await fetchJson(url.toString(), { headers: { Accept: 'application/json' } });
    const gatewayStatus = String(data.status || '').toUpperCase();
    const amount = Number(data.amount);
    const amountCents = Math.round(amount * 100);
    const tran = verifyTranId(data.tran_id, amountCents);
    const currency = String(data.currency || '').toUpperCase();

    if (gatewayStatus !== 'VALID' && gatewayStatus !== 'VALIDATED') {
        return { ok: false, reason: 'invalid_payment', data };
    }
    if (!Number.isFinite(amount) || amount <= 0) {
        return { ok: false, reason: 'invalid_amount', data };
    }
    if (!tran) {
        return { ok: false, reason: 'invalid_transaction', data };
    }
    if (currency && currency !== 'BDT') {
        return { ok: false, reason: 'invalid_currency', data };
    }

    return {
        ok: true,
        data,
        tranId: data.tran_id,
        amount: amount.toFixed(2),
        amountCents: tran.amountCents
    };
}

module.exports = {
    SANDBOX,
    STORE_ID,
    STORE_PASSWD,
    INIT_URL,
    VALIDATE_URL,
    MIN_AMOUNT_CENTS,
    MAX_AMOUNT_CENTS,
    readBody,
    requestParams,
    baseUrl,
    json,
    redirect,
    makeTranId,
    verifyTranId,
    clean,
    normalizePhone,
    cleanEmail,
    validatePayment
};
