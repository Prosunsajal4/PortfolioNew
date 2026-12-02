'use strict';

const { getCredentials } = require('./_uddoktapay');

module.exports = async (req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.setHeader('Allow', 'GET, HEAD');
        return res.status(405).json({ error: 'method_not_allowed' });
    }

    const { configured } = getCredentials();
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    return res.status(200).json({
        provider: 'uddoktapay',
        configured,
        currency: 'BDT'
    });
};
