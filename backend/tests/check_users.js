const db = require('../config/db');

async function checkUsers() {
    try {
        const [rows] = await db.query('SELECT * FROM utilisateurs');
        console.log('Users found:', rows);
        process.exit(0);
    } catch (error) {
        console.error('Error checking users:', error);
        process.exit(1);
    }
}

checkUsers();
