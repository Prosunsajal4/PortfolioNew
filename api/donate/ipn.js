const { readBody, validatePayment } = require('./_utils');

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        res.statusCode = 405;
        res.setHeader('Allow', 'POST');
        return res.end('Method not allowed');
    }

    try {
        const params = await readBody(req);
        const result = await validatePayment(params.val_id);

        if (!result.ok) {
            console.error('[donate/ipn] validation failed:', result.reason);
            return res.end('INVALID');
        }

        // This is where you would mark the donation as paid in a database or
        // send a receipt email. The browser return is never trusted on its own.
        console.log('[donate/ipn] validated donation:', result.tranId, result.amount, 'BDT');
        return res.end('OK');
    } catch (error) {
        console.error('[donate/ipn] unexpected error:', error && error.message ? error.message : error);
        return res.end('ERROR');
    }
};
