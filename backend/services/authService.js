const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const Role = require('../models/roleModel');
const db = require('../config/db'); // For Transactions if needed

class AuthService {
    static async register({ nom, prenom, email, password, roleName }) {
        // Check if user exists
        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            throw new Error('User already exists');
        }

        // Hash Password (standard practice, but Option B supports both)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create User (mapping roleName to ENUM values)
        // Values in ENUM: 'admin', 'Assistant', 'Formateur'
        let finalRole = roleName;
        if (roleName.toLowerCase() === 'admin') finalRole = 'admin';
        else if (roleName.toLowerCase() === 'assistant') finalRole = 'Assistant';
        else if (roleName.toLowerCase() === 'formateur') finalRole = 'Formateur';

        const userId = await User.create({
            nom: nom || '',
            prenom: prenom || '',
            email,
            password: hashedPassword,
            role: finalRole
        });

        return { id: userId, email, role: finalRole };
    }

    static async login({ email, password }) {
        const trimmedEmail = email.trim();
        console.log(`Login attempt for email: "${trimmedEmail}"`);
        // Find User
        const user = await User.findByEmail(trimmedEmail);
        if (!user) {
            throw new Error('Invalid credentials');
        }

        // Check Password (support plain text for Option B)
        let isMatch = false;
        try {
            if (user.motDePasse.startsWith('$2b$')) {
                isMatch = await bcrypt.compare(password, user.motDePasse);
            } else {
                isMatch = (password === user.motDePasse);
            }
        } catch (e) {
            isMatch = (password === user.motDePasse);
        }

        if (!isMatch) {
            console.log(`Password mismatch for email: ${email}`);
            throw new Error('Invalid credentials');
        }
        console.log(`Login successful for email: ${email}`);

        // Use Role directly from user object
        const roleName = user.role;

        // Normalize role name for frontend (e.g., 'admin' -> 'Admin')
        const normalizedRoleName = roleName ? roleName.charAt(0).toUpperCase() + roleName.slice(1).toLowerCase() : 'User';

        // Generate Token
        const token = jwt.sign(
            { id: user.id, role: normalizedRoleName },
            process.env.JWT_SECRET,
            { expiresIn: '30d' }
        );

        return {
            id: user.id,
            email: user.email,
            role: normalizedRoleName,
            token
        };
    }
}

module.exports = AuthService;
