const db = require('../config/db');


class Company {
    static async findAll() {
        const [rows] = await db.query('SELECT * FROM entreprise');
        return rows;
    }

    static async findById(id) {
        const [rows] = await db.query('SELECT * FROM entreprise WHERE id = ?', [id]);
        return rows[0];
    }

    static async create(company) {
        const { nom, adresse, telephone, email, url } = company;
        const [result] = await db.query(
            'INSERT INTO entreprise (nom, adresse, telephone, email, url) VALUES (?, ?, ?, ?, ?)',
            [nom, adresse, telephone, email, url]
        );
        return result.insertId;
    }

    static async update(id, company) {
        const { nom, adresse, telephone, email, url } = company;
        await db.query(
            'UPDATE entreprise SET nom=?, adresse=?, telephone=?, email=?, url=? WHERE id=?',
            [nom, adresse, telephone, email, url, id]
        );
    }

    static async delete(id) {
        await db.query('DELETE FROM entreprise WHERE id = ?', [id]);
    }
}

module.exports = Company;
