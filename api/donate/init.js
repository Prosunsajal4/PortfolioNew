'use strict';

const { randomUUID } = require('node:crypto');
const {
    getCredentials,
    callApi,
    siteUrl,
    normaliseAmount,
    MIN_AMOUNT,
    MAX_AMOUNT
} = require('./_uddoktapay');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readBody(body) {
    if (!body) return {};
    if (typeof body === 'string') {
        try {
            return JSON.parse(body);
        } catch {
            return {};
        }
    }
    return body;
}

module.exports = async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');

    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'method_not_allowed' });
    }

    const { configured } = getCredentials();
    if (!configured) {
        return res.status(503).json({
            error: 'not_configured',
            message: 'Online checkout is not set up yet.'
        });
    }

    const body = readBody(req.body);
    const amount = normaliseAmount(body.amount);
    if (!amount) {
        return res.status(400).json({
            error: 'invalid_amount',
            message: `Enter an amount between ৳${MIN_AMOUNT} and ৳${MAX_AMOUNT.toLocaleString('en-US')}.`
        });
    }

    const name = String(body.name || '').trim().slice(0, 80);
    const emailCandidate = String(body.email || '').trim().slice(0, 120);
    const email = EMAIL_RE.test(emailCandidate) ? emailCandidate : 'supporter@example.com';

    const origin = siteUrl(req);
    if (!origin) {
        return res.status(500).json({
            error: 'missing_origin',
            message: 'Could not work out the site URL for the redirect.'
        });
    }

    const reference = `don_${randomUUID()}`;
    const payload = {
        amount,
        full_name: name || 'Supporter',
        email,
        phone: '01000000000',
        metadata: {
            purpose: 'donation',
            reference
        },
        redirect_url: `${origin}/donate.html?donation=success`,
        cancel_url: `${origin}/donate.html?donation=cancelled`,
        return_type: 'GET'
    };

    let result;
    try {
        result = await callApi('checkout-v2', payload);
    } catch (error) {
        return res.status(502).json({
            error: 'gateway_unreachable',
            message: 'The payment service did not respond. Please try again.'
        });
    }

    const data = result.data;
    if (!result.ok || !data || !data.payment_url) {
        const upstream = data && typeof data.message === 'string' ? data.message : '';
        return res.status(502).json({
            error: 'checkout_failed',
            message: upstream || 'The payment service declined to start a checkout.'
        });
    }

    return res.status(200).json({
        payment_url: data.payment_url,
        reference
    });
};
