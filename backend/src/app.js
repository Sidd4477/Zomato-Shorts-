// Create server
const cookieParser = require('cookie-parser');
const express = require('express');
const authRoutes = require('./routes/auth.routes');
const foodRoutes = require('./routes/food.routes');
const foodPartnerRoutes = require('./routes/food-partner.routes');
const cors = require('cors');


const app = express();

// Middlewares
app.use(express.json());
app.use(cookieParser());

// CORS MUST COME BEFORE ROUTES
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}));

// Test Route
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/food', foodRoutes);
app.use('/api/foodpartner', foodPartnerRoutes);

module.exports = app;
