const Trainer = require('../models/trainerModel');
const AuthService = require('../services/authService');
const db = require('../config/db');

class TrainerService {
    static async getAllTrainers() {
        const trainers = await Trainer.findAll();
        return trainers.map(t => ({
            ...t,
            first_name: t.prenom,
            last_name: t.nom,
            skills: t.competence,
            remarks: t.specialite,
            user_id: t.id
        }));
    }

    static async getTrainerById(id) {
        const trainer = await Trainer.findById(id);
        if (!trainer) {
            throw new Error('Trainer not found');
        }
        return {
            ...trainer,
            first_name: trainer.prenom,
            last_name: trainer.nom,
            skills: trainer.competence,
            remarks: trainer.specialite,
            user_id: trainer.id
        };
    }

    static async createTrainer(data) {
        const { email, password, first_name, last_name, skills, specialite, remarks } = data;

        // 1. Create User Account (Role 'Formateur')
        const user = await AuthService.register({
            nom: last_name,
            prenom: first_name,
            email,
            password,
            roleName: 'Formateur'
        });

        // 2. Create Trainer Profile linked to user
        await Trainer.create({
            id: user.id,
            competence: skills || '',
            specialite: specialite || remarks || ''
        });

        return { ...user, first_name, last_name };
    }

    static async updateTrainer(id, data) {
        const { first_name, last_name, email, skills, remarks, specialite } = data;

        await Trainer.update(id, {
            nom: last_name,
            prenom: first_name,
            email,
            competence: skills,
            specialite: specialite || remarks
        });

        return { id, ...data };
    }

    static async deleteTrainer(id) {
        await this.getTrainerById(id); // Ensure exists
        await Trainer.delete(id);
    }
}

module.exports = TrainerService;
