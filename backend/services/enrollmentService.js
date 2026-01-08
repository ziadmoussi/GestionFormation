const Enrollment = require('../models/enrollmentModel');

class EnrollmentService {
    static async getAllEnrollments() {
        return await Enrollment.findAll();
    }

    static async getEnrollmentById(id) {
        const enrollment = await Enrollment.findById(id);
        if (!enrollment) throw new Error('Enrollment not found');
        return enrollment;
    }

    static async createEnrollment(data) {
        // Basic validation could be here
        const id = await Enrollment.create(data);
        return { id, ...data };
    }

    static async updateStatut(id, status) {
        await this.getEnrollmentById(id);
        await Enrollment.updateStatus(id, status);
    }
}

module.exports = EnrollmentService;
