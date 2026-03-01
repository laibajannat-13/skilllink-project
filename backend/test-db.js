const db = require('./config/db');

async function testConnection() {
    try {
        const [rows] = await db.query('SELECT 1 + 1 AS solution');
        console.log('✅ Database connected successfully!');
        console.log('Test query result:', rows[0].solution);
    } catch (error) {
        console.error('❌ Database connection failed:', error);
    }
}

testConnection();