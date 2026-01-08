const EnrollmentService = require('../services/enrollmentService');
const { validationResult } = require('express-validator');

exports.getAllEnrollments = async (req, res) => {
    try {
        const enrollments = await EnrollmentService.getAllEnrollments();
        res.json(enrollments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createEnrollment = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
        const enrollment = await EnrollmentService.createEnrollment(req.body);
        res.status(201).json(enrollment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.updateStatus = async (req, res) => {
    try {
        const { status } = req.body;
        await EnrollmentService.updateStatut(req.params.id, status);
        res.json({ message: 'Status updated' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
