'use strict';

/**
 * Minimal UddoktaPay API client for the donation page.
 *
 * Works with both the hosted service and a self-hosted install: only the
 * API URL and API key differ. Funds always move directly to the wallet that
 * is connected in the UddoktaPay dashboard; this site never holds money.
 *
 * Env vars:
 *   UDDOKTAPAY_API_URL  e.g. https://pay.example.com (or .../api)
 *   UDDOKTAPAY_API_KEY  from Brand Settings -> API Settings
 *   SITE_URL            optional canonical origin for redirect URLs
 */

const TIMEOUT_MS = 15000;
const MIN_AMOUNT = 10;
const MAX_AMOUNT = 100000;

function getCredentials() {
    const url = (process.env.UDDOKTAPAY_API_URL || '').trim();
    const key = (process.env.UDDOKTAPAY_API_KEY || '').trim();
    return { url, key, configured: Boolean(url && key) };
}

function endpoint(rawUrl, path) {
    let base = rawUrl.trim().replace(/\/+$/, '');
    const apiIndex = base.indexOf('/api');
    if (apiIndex !== -1) base = base.slice(0, apiIndex + 4);
    return base.endsWith('/api') ? `${base}/${path}` : `${base}/api/${path}`;
}

async function callApi(path, body) {
    const { url, key } = getCredentials();
    const res = await fetch(endpoint(url, path), {
        method: 'POST',
        headers: {
            'RT-UDDOKTAPAY-API-KEY': key,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(TIMEOUT_MS)
    });

    const text = await res.text();
    let data = null;
    try {
        data = text ? JSON.parse(text) : null;
    } catch {
        data = null;
    }

    return { ok: res.ok, status: res.status, data };
}

function siteUrl(req) {
    const configured = (process.env.SITE_URL || '').trim().replace(/\/+$/, '');
    if (configured) return configured;

    const proto = String(req.headers['x-forwarded-proto'] || 'https').split(',')[0].trim();
    const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
    return host ? `${proto}://${host}` : '';
}

function normaliseAmount(value) {
    const amount = typeof value === 'number' ? value : Number(String(value).replace(/[^0-9.]/g, ''));
    if (!Number.isFinite(amount)) return null;
    const rounded = Math.round(amount * 100) / 100;
    if (rounded < MIN_AMOUNT || rounded > MAX_AMOUNT) return null;
    return rounded;
}

function maskNumber(value) {
    const digits = String(value || '').replace(/\D/g, '');
    if (digits.length < 4) return null;
    return `••••${digits.slice(-4)}`;
}

module.exports = {
    getCredentials,
    endpoint,
    callApi,
    siteUrl,
    normaliseAmount,
    maskNumber,
    MIN_AMOUNT,
    MAX_AMOUNT
};
