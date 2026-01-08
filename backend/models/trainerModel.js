const db = require('../config/db');

class Trainer {
    static async findAll() {
        const [rows] = await db.query(`
            SELECT f.id, u.nom, u.prenom, u.email, f.competence, f.specialite 
            FROM formateur f
            JOIN users u ON f.id = u.id
        `);
        return rows;
    }

    static async findById(id) {
        const [rows] = await db.query(`
            SELECT f.id, u.nom, u.prenom, u.email, f.competence, f.specialite 
            FROM formateur f
            JOIN users u ON f.id = u.id
            WHERE f.id = ?
        `, [id]);
        return rows[0];
    }

    static async create(trainer) {
        const { id, competence, specialite } = trainer;
        await db.query(
            'INSERT INTO formateur (id, competence, specialite) VALUES (?, ?, ?)',
            [id, competence, specialite]
        );
        return id;
    }

    static async update(id, trainer) {
        const { competence, specialite, nom, prenom, email } = trainer;

        // Update user table
        if (nom || prenom || email) {
            const updates = [];
            const params = [];
            if (nom) { updates.push('nom = ?'); params.push(nom); }
            if (prenom) { updates.push('prenom = ?'); params.push(prenom); }
            if (email) { updates.push('email = ?'); params.push(email); }
            params.push(id);
            await db.query(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`, params);
        }

        // Update formateur table
        if (competence !== undefined || specialite !== undefined) {
            const updates = [];
            const params = [];
            if (competence !== undefined) { updates.push('competence = ?'); params.push(competence); }
            if (specialite !== undefined) { updates.push('specialite = ?'); params.push(specialite); }
            params.push(id);
            await db.query(`UPDATE formateur SET ${updates.join(', ')} WHERE id = ?`, params);
        }
    }

    static async delete(id) {
        // Delete from formateur first (foreign key constraint)
        await db.query('DELETE FROM formateur WHERE id = ?', [id]);
        // Then delete from users
        await db.query('DELETE FROM users WHERE id = ?', [id]);
    }
}

module.exports = Trainer;
