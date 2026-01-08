const AuthService = require('../services/authService');
const { validationResult } = require('express-validator');

exports.register = async (req, res) => {
    // Validation Errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const { email, password, role } = req.body;
        const user = await AuthService.register({ email, password, roleName: role });
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.login = async (req, res) => {
    // Validation Errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const { email, password } = req.body;
        const data = await AuthService.login({ email, password });
        res.json(data);
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
};
