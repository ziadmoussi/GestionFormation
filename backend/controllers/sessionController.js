const SessionService = require('../services/sessionService');
const { validationResult } = require('express-validator');

exports.getAllSessions = async (req, res) => {
    try {
        const sessions = await SessionService.getAllSessions();
        res.json(sessions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getSessionById = async (req, res) => {
    try {
        const session = await SessionService.getSessionById(req.params.id);
        res.json(session);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

exports.createSession = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        console.log('Creating session with data:', req.body);
        const session = await SessionService.createSession(req.body);
        console.log('Session created successfully:', session);
        res.status(201).json(session);
    } catch (error) {
        console.error('Error creating session:', error.message);
        res.status(500).json({ message: error.message });
    }
};

exports.updateSession = async (req, res) => {
    try {
        const session = await SessionService.updateSession(req.params.id, req.body);
        res.json(session);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteSession = async (req, res) => {
    try {
        await SessionService.deleteSession(req.params.id);
        res.json({ message: 'Session removed' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
