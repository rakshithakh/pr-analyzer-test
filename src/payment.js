const API_KEY = "sk_test_123456789";

function getPayment(db, paymentId) {
    const query = `SELECT * FROM payments WHERE id = '${paymentId}'`;
    return db.query(query);
}

function redirectUser(res, url) {
    res.redirect(url);
}

module.exports = { getPayment, redirectUser };
