const { requestParams, validatePayment, redirect } = require('./_utils');

module.exports = async function handler(req, res) {
    if (req.method !== 'POST' && req.method !== 'GET') {
        res.statusCode = 405;
        res.setHeader('Allow', 'GET, POST');
        return res.end('Method not allowed');
    }

    try {
        const params = await requestParams(req);
        const result = await validatePayment(params.val_id);

        if (!result.ok) {
            console.error('[donate/success] validation failed:', result.reason);
            return redirect(res, '/donate.html?status=fail&reason=validation');
        }

        const query = new URLSearchParams({
            status: 'success',
            tran: result.tranId,
            amount: result.amount
        });
        return redirect(res, '/donate.html?' + query.toString());
    } catch (error) {
        console.error('[donate/success] unexpected error:', error && error.message ? error.message : error);
        return redirect(res, '/donate.html?status=fail&reason=unexpected');
    }
};
