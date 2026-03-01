 const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'laiba123!',
    database: 'skilllink_db'
});

connection.connect((err) => {
    if (err) {
        console.error('❌ Connection Error:', err);
    } else {
        console.log('✅ Simple connection successful!');
        connection.end();
    }
});