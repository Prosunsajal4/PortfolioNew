const { requestParams, redirect, clean } = require('./_utils');

module.exports = async function handler(req, res) {
    if (req.method !== 'POST' && req.method !== 'GET') {
        res.statusCode = 405;
        res.setHeader('Allow', 'GET, POST');
        return res.end('Method not allowed');
    }

    const params = await requestParams(req);
    const query = new URLSearchParams({
        status: 'fail',
        reason: clean(params.failedreason || params.error || params.reason || 'declined', 100) || 'declined'
    });
    const tran = clean(params.tran_id, 40);
    if (tran) query.set('tran', tran);

    return redirect(res, '/donate.html?' + query.toString());
};
