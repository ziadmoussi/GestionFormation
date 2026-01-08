const db = require('../config/db');

class Enrollment {
    static async findAll() {
        const query = `
      SELECT e.*, s.training_id, t.title as training_title 
      FROM enrollments e
      JOIN sessions s ON e.session_id = s.id
      JOIN trainings t ON s.training_id = t.id
    `;
        const [rows] = await db.query(query);
        return rows;
    }

    static async findById(id) {
        const [rows] = await db.query('SELECT * FROM enrollments WHERE id = ?', [id]);
        return rows[0];
    }

    static async create(enrollment) {
        const { session_id, first_name, last_name, dob, city, email, phone } = enrollment;
        const [result] = await db.query(
            'INSERT INTO enrollments (session_id, first_name, last_name, dob, city, email, phone) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [session_id, first_name, last_name, dob, city, email, phone]
        );
        return result.insertId;
    }

    static async updateStatus(id, status) {
        await db.query('UPDATE enrollments SET status = ? WHERE id = ?', [status, id]);
    }
}

module.exports = Enrollment;
