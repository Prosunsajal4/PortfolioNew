const {
    SANDBOX,
    STORE_ID,
    STORE_PASSWD,
    INIT_URL,
    MIN_AMOUNT_CENTS,
    MAX_AMOUNT_CENTS,
    readBody,
    baseUrl,
    json,
    makeTranId,
    clean,
    cleanEmail,
    normalizePhone
} = require('./_utils');

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return json(res, 405, { error: 'Use POST to start a donation.' });
    }

    try {
        const body = await readBody(req);
        const amount = Number(body.amount);
        const amountCents = Math.round(amount * 100);

        if (!Number.isFinite(amount) || amountCents < MIN_AMOUNT_CENTS || amountCents > MAX_AMOUNT_CENTS) {
            return json(res, 400, { error: 'Enter a donation amount between 10 and 500000 BDT.' });
        }

        const name = clean(body.name, 100);
        const email = cleanEmail(body.email);
        const phone = normalizePhone(body.phone);

        if (name.length < 2) {
            return json(res, 400, { error: 'Please enter your name.' });
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return json(res, 400, { error: 'Please enter a valid email address.' });
        }
        const phoneDigits = phone.replace(/\D/g, '');
        if (phoneDigits.length < 10 || phoneDigits.length > 15) {
            return json(res, 400, { error: 'Please enter a valid phone number.' });
        }

        const totalAmount = (amountCents / 100).toFixed(2);
        const tranId = makeTranId(amountCents);
        const base = baseUrl(req);

        const params = new URLSearchParams({
            store_id: STORE_ID,
            store_passwd: STORE_PASSWD,
            total_amount: totalAmount,
            currency: 'BDT',
            tran_id: tranId,
            success_url: `${base}/api/donate/success`,
            fail_url: `${base}/api/donate/fail`,
            cancel_url: `${base}/api/donate/cancel`,
            ipn_url: `${base}/api/donate/ipn`,
            cus_name: name,
            cus_email: email,
            cus_add1: 'Not provided',
            cus_city: 'Khulna',
            cus_state: 'Khulna',
            cus_postcode: '9100',
            cus_country: 'Bangladesh',
            cus_phone: phone,
            cus_fax: 'Not provided',
            ship_name: name,
            ship_add1: 'Not provided',
            ship_city: 'Khulna',
            ship_state: 'Khulna',
            ship_postcode: '9100',
            ship_country: 'Bangladesh',
            shipping_method: 'NO',
            num_of_item: '1',
            product_name: 'Portfolio support donation',
            product_category: 'Donation',
            product_profile: 'non-physical-goods',
            emi_option: '0'
        });

        const response = await fetch(INIT_URL, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: params.toString()
        });

        const text = await response.text();
        let data = {};
        try { data = JSON.parse(text); } catch (e) { data = {}; }

        if (!response.ok || String(data.status || '').toUpperCase() !== 'SUCCESS' || !data.GatewayPageURL) {
            const reason = clean(data.failedreason || data.error || '', 180) || 'The payment gateway did not return a checkout URL.';
            console.error('[donate/init] gateway error:', response.status, reason);
            return json(res, 502, { error: reason });
        }

        return json(res, 200, {
            url: data.GatewayPageURL,
            tran_id: tranId,
            amount: totalAmount,
            sandbox: SANDBOX
        });
    } catch (error) {
        console.error('[donate/init] unexpected error:', error && error.message ? error.message : error);
        return json(res, 500, { error: 'Could not start the payment. Please try again.' });
    }
};
