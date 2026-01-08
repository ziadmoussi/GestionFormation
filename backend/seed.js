const db = require('./config/db');
const bcrypt = require('bcrypt');

const seed = async () => {
    try {
        // 1. Roles
        console.log('Seeding Roles...');
        // Roles are already inserted by schema.sql 'INSERT IGNORE' but let's be safe
        // If we want to reset:
        // await db.query('DELETE FROM roles'); 
        // await db.query('ALTER TABLE roles AUTO_INCREMENT = 1');
        // But schema.sql handles structure.

        // 2. Admin User
        console.log('Seeding Admin...');
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);

        // Check if admin exists
        const [existing] = await db.query('SELECT * FROM utilisateurs WHERE email = ?', ['admin@example.com']);
        if (existing.length === 0) {
            await db.query(
                'INSERT INTO utilisateurs (email, password, role_id) VALUES (?, ?, ?)',
                ['admin@example.com', hashedPassword, 1] // Role 1 = Admin
            );
            console.log('Admin user created: admin@example.com / admin123');
        } else {
            console.log('Admin user already exists.');
        }

        console.log('Seeding completed.');
        process.exit();
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
};

seed();
