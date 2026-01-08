const Training = require('../models/trainingModel');

class TrainingService {
    static async getAllTrainings(filters) {
        return await Training.findAll(filters);
    }

    static async getTrainingById(id) {
        const training = await Training.findById(id);
        if (!training) {
            throw new Error('Training not found');
        }
        return training;
    }

    static async createTraining(data) {
        const id = await Training.create(data);
        return { id, ...data };
    }

    static async updateTraining(id, data) {
        await this.getTrainingById(id); // Ensure exists
        await Training.update(id, data);
        return { id, ...data };
    }

    static async deleteTraining(id) {
        await this.getTrainingById(id); // Ensure exists
        await Training.delete(id);
    }
}

module.exports = TrainingService;
