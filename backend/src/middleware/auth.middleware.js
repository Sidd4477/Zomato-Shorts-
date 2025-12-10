const foodPartnerModel = require('../models/foodpartner.model');
const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');

async function authenticateFoodPartner(req, res, next) {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: 'Authentication token missing' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const foodPartner = await foodPartnerModel.findById(decoded.Id); // <-- FIX

        if (!foodPartner) {
            return res.status(404).json({ message: "Food Partner not found" });
        }

        req.foodPartner = foodPartner;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid authentication token' });
    }
}
async function authuserMiddleware(req, res, next) {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ 
            message: 'Please Login First' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);  
        const user = await userModel.findById(decoded.Id);
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid authentication token' });
    }}
module.exports = { authenticateFoodPartner,authuserMiddleware };


