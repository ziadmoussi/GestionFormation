const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./config/db');

dotenv.config();

const app = express();

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Test Route
app.get('/', (req, res) => {
    res.send('API is running...');
});

// Routes Placeholder
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/trainings', require('./routes/trainingRoutes'));
app.use('/api/trainers', require('./routes/trainerRoutes'));
app.use('/api/companies', require('./routes/companyRoutes'));
app.use('/api/sessions', require('./routes/sessionRoutes'));


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
