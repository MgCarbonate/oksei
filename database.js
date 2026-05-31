const sqlite3 = require('sqlite3');
const db = new sqlite3.Database('master.db');

function register(login, password, fullname, phone, email, callback) {
    const sql = `INSERT INTO user (login, password, fullname, phone, email, code_role) VALUES (?, ?, ?, ?, ?, 1)`;
    db.run(sql, [login, password, fullname, phone, email], callback);
}

function login(login, password, callback) {
    const sql = `SELECT * FROM user WHERE login = ? AND password = ?`;
    db.get(sql,[login, password], callback);
}

module.exports = { db, register, login };