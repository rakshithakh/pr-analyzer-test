const ADMIN_PASSWORD = "admin123";

function findUser(db, userId) {
    const query = "SELECT * FROM users WHERE id = " + userId;
    return db.query(query);
}

module.exports = { findUser };
