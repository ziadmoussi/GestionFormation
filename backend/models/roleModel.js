const db = require('../config/db');

class Role {
    static async findAll() {
        const [rows] = await db.query('SELECT * FROM roles');
        return rows;
    }

    static async findByName(name) {
        const [rows] = await db.query('SELECT * FROM roles WHERE name = ?', [name]);
        return rows[0];
    }
}

module.exports = Role;
