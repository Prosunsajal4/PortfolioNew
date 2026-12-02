'use strict';

const { getCredentials, callApi, maskNumber } = require('./_uddoktapay');

const INVOICE_RE = /^[A-Za-z0-9_-]{6,64}$/;

module.exports = async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');

    if (req.method !== 'GET') {
        res.setHeader('Allow', 'GET');
        return res.status(405).json({ error: 'method_not_allowed' });
    }

    const { configured } = getCredentials();
    if (!configured) {
        return res.status(503).json({ error: 'not_configured' });
    }

    const invoiceId = String((req.query && req.query.invoice_id) || '').trim();
    if (!INVOICE_RE.test(invoiceId)) {
        return res.status(400).json({ error: 'invalid_invoice' });
    }

    let result;
    try {
        result = await callApi('verify-payment', { invoice_id: invoiceId });
    } catch {
        return res.status(502).json({ error: 'gateway_unreachable' });
    }

    const data = result.data;
    if (!result.ok || !data) {
        return res.status(502).json({ error: 'verify_failed' });
    }

    const metadata = data.metadata && typeof data.metadata === 'object' ? data.metadata : {};
    if (metadata.purpose !== 'donation') {
        return res.status(404).json({ error: 'not_found' });
    }

    return res.status(200).json({
        status: String(data.status || 'UNKNOWN').toUpperCase(),
        amount: data.amount ?? null,
        method: data.payment_method || null,
        transactionId: data.transaction_id || null,
        sender: maskNumber(data.sender_number)
    });
};
