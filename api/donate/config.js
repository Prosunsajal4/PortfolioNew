const { SANDBOX, STORE_ID, MIN_AMOUNT_CENTS, MAX_AMOUNT_CENTS, json } = require('./_utils');

module.exports = function handler(req, res) {
    if (req.method !== 'GET') {
        res.setHeader('Allow', 'GET');
        return json(res, 405, { error: 'Use GET.' });
    }

    return json(res, 200, {
        sandbox: SANDBOX,
        configured: Boolean(STORE_ID),
        minAmount: MIN_AMOUNT_CENTS / 100,
        maxAmount: MAX_AMOUNT_CENTS / 100,
        currency: 'BDT',
        provider: 'SSLCommerz'
    });
};
