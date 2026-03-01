 const express = require('express');
const cors = require('cors');
const mysql = require('mysql2'); // 👈 Directly require mysql
require('dotenv').config();

const app = express();

// 👇 DIRECT DATABASE TEST HERE (pehle hi test kar lo)
console.log('🔄 Testing direct database connection...');

const testConnection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'laiba123!',
    database: process.env.DB_NAME || 'skilllink_db'
});

testConnection.connect((err) => {
    if (err) {
        console.error('❌ Direct DB Test Failed:', err.message);
    } else {
        console.log('✅ Direct DB Test Passed!');
        testConnection.end();
    }
});
app.use(cors());
app.use(express.json());

// 👇 Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/jobs', require('./routes/jobRoutes'));  
app.use('/api/applications', require('./routes/applicationRoutes'));
app.use('/api/profile', require('./routes/profileRoutes'));

app.get('/', (req, res) => {
    res.send('SkillLink Backend is Running! 🚀');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log('Server running on port ' + PORT);
});