const db = require('../config/db');

async function test() {
    try {
        console.log('Testing connection...');
        const [rows] = await db.query('SELECT 1 + 1 AS result');
        console.log('Connection successful:', rows);

        console.log('Fetching formateurs directly...');
        const [formateurs] = await db.query('SELECT * FROM formateurs');
        console.log('Formateurs:', formateurs);

        console.log('Fetching joined formateurs...');
        const [joined] = await db.query(`
            SELECT t.*, u.email 
            FROM formateurs t
            JOIN utilisateurs u ON t.user_id = u.id
        `);
        console.log('Joined Formateurs:', joined);
        process.exit(0);

    } catch (error) {
        console.error('Test failed:', error);
        process.exit(1);
    }
}

test();
