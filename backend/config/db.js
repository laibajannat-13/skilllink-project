 const mysql = require('mysql2');
require('dotenv').config();

console.log('🔄 Creating connection pool...');

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'laiba123!',
    database: process.env.DB_NAME || 'skilllink_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test the connection
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Pool connection error:', err.message);
    } else {
        console.log('✅ Pool connected successfully!');
        connection.release();
    }
});

module.exports = pool.promise();