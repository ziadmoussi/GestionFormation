const db = require('../config/db');

class Evaluation {
    static async create(evaluation) {
        const { enrollment_id, pedagogical_rating, pace_rating, material_rating, mastery_rating, comment } = evaluation;
        const [result] = await db.query(
            'INSERT INTO evaluations (enrollment_id, pedagogical_rating, pace_rating, material_rating, mastery_rating, comment) VALUES (?, ?, ?, ?, ?, ?)',
            [enrollment_id, pedagogical_rating, pace_rating, material_rating, mastery_rating, comment]
        );
        return result.insertId;
    }
}
module.exports = Evaluation;
