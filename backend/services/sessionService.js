const Session = require('../models/sessionModel');

class SessionService {
    static async getAllSessions() {
        return await Session.findAll();
    }

    static async getSessionById(id) {
        const session = await Session.findById(id);
        if (!session) {
            throw new Error('Session not found');
        }
        return session;
    }

    static async createSession(data) {
        const { training_id, trainer_id, company_id, start_date, end_date, city } = data;

        // Validation basique
        if (!training_id || !trainer_id || !start_date || !end_date) {
            throw new Error('Training, trainer, start date and end date are required');
        }

        const id = await Session.create({
            training_id,
            trainer_id,
            company_id,
            start_date,
            end_date,
            city
        });

        return { id, ...data };
    }

    static async updateSession(id, data) {
        await this.getSessionById(id); // Ensure exists
        await Session.update(id, data);
        return { id, ...data };
    }

    static async deleteSession(id) {
        await this.getSessionById(id); // Ensure exists
        await Session.delete(id);
    }
}

module.exports = SessionService;
