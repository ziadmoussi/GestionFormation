const db = require('../config/db');

class Session {
    static async findAll() {
        const query = `
            SELECT 
                s.id,
                s.date_debut,
                s.date_fin,
                s.ville,
                s.formation_id,
                s.formateur_id,
                s.entreprise_id,
                f.titre as formation_title,
                CONCAT(u.prenom, ' ', u.nom) as formateur_name,
                e.nom as entreprise_name
            FROM session_formation s
            LEFT JOIN formation f ON s.formation_id = f.id
            LEFT JOIN formateur fr ON s.formateur_id = fr.id
            LEFT JOIN users u ON fr.id = u.id
            LEFT JOIN entreprise e ON s.entreprise_id = e.id
            ORDER BY s.date_debut DESC
        `;
        const [rows] = await db.query(query);
        return rows.map(row => ({
            ...row,
            start_date: row.date_debut,
            end_date: row.date_fin,
            city: row.ville,
            training_id: row.formation_id,
            trainer_id: row.formateur_id,
            company_id: row.entreprise_id
        }));
    }

    static async findById(id) {
        const query = `
            SELECT 
                s.id,
                s.date_debut,
                s.date_fin,
                s.ville,
                s.formation_id,
                s.formateur_id,
                s.entreprise_id,
                f.titre as formation_title,
                CONCAT(u.prenom, ' ', u.nom) as formateur_name,
                e.nom as entreprise_name
            FROM session_formation s
            LEFT JOIN formation f ON s.formation_id = f.id
            LEFT JOIN formateur fr ON s.formateur_id = fr.id
            LEFT JOIN users u ON fr.id = u.id
            LEFT JOIN entreprise e ON s.entreprise_id = e.id
            WHERE s.id = ?
        `;
        const [rows] = await db.query(query, [id]);
        if (!rows[0]) return null;

        const row = rows[0];
        return {
            ...row,
            start_date: row.date_debut,
            end_date: row.date_fin,
            city: row.ville,
            training_id: row.formation_id,
            trainer_id: row.formateur_id,
            company_id: row.entreprise_id
        };
    }

    static async create(session) {
        const { training_id, trainer_id, company_id, start_date, end_date, city } = session;
        const [result] = await db.query(
            'INSERT INTO session_formation (formation_id, formateur_id, entreprise_id, date_debut, date_fin, ville) VALUES (?, ?, ?, ?, ?, ?)',
            [training_id, trainer_id, company_id || null, start_date, end_date, city]
        );
        return result.insertId;
    }

    static async update(id, session) {
        const { training_id, trainer_id, company_id, start_date, end_date, city } = session;
        await db.query(
            'UPDATE session_formation SET formation_id=?, formateur_id=?, entreprise_id=?, date_debut=?, date_fin=?, ville=? WHERE id=?',
            [training_id, trainer_id, company_id || null, start_date, end_date, city, id]
        );
    }

    static async delete(id) {
        await db.query('DELETE FROM session_formation WHERE id = ?', [id]);
    }
}

module.exports = Session;
