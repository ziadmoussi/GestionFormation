const db = require('../config/db');

/**
 * Training Model for 'formation' table.
 * Syncs with existing DB structure (Option B)
 */
class Training {
    static async findAll(filters = {}) {
        let query = 'SELECT * FROM formation';
        const params = [];

        const conditions = [];
        if (filters.category) {
            conditions.push('categorie = ?');
            params.push(filters.category);
        }

        if (conditions.length > 0) {
            query += ' WHERE ' + conditions.join(' AND ');
        }

        const [rows] = await db.query(query, params);
        return rows.map(t => ({
            ...t,
            title: t.titre,
            category: t.categorie,
            hours: t.nb_heures,
            cost: t.cout,
            objectives: t.objectives,
            program: t.program,
            city: t.city
        }));
    }

    static async findById(id) {
        const [rows] = await db.query('SELECT * FROM formation WHERE id = ?', [id]);
        if (!rows[0]) return null;
        const row = rows[0];
        return {
            ...row,
            title: row.titre,
            category: row.categorie,
            hours: row.nb_heures,
            cost: row.cout,
            objectives: row.objectives,
            program: row.program,
            city: row.city
        };
    }

    static async create(training) {
        // Support both frontend field names and backend field names
        const titre = training.titre || training.title;
        const categorie = training.categorie || training.category;
        const nb_heures = training.nb_heures || training.hours;
        const cout = training.cout || training.cost;
        const objectives = training.objectives;
        const program = training.program;
        const city = training.city;

        const [result] = await db.query(
            'INSERT INTO formation (titre, categorie, nb_heures, cout, objectives, program, city) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [titre, categorie, nb_heures, cout, objectives, program, city]
        );
        return result.insertId;
    }

    static async update(id, training) {
        const titre = training.titre || training.title;
        const categorie = training.categorie || training.category;
        const nb_heures = training.nb_heures || training.hours;
        const cout = training.cout || training.cost;
        const objectives = training.objectives;
        const program = training.program;
        const city = training.city;

        await db.query(
            'UPDATE formation SET titre=?, categorie=?, nb_heures=?, cout=?, objectives=?, program=?, city=? WHERE id=?',
            [titre, categorie, nb_heures, cout, objectives, program, city, id]
        );
    }

    static async delete(id) {
        await db.query('DELETE FROM formation WHERE id = ?', [id]);
    }
}

module.exports = Training;
