const userModel = require('../models/user.model');
const foodPartnerModel = require('../models/foodpartner.model');
const authController = require('../controller/auth.controller');
const bcrypt = require('bcryptjs');
const jsonwebtoken = require('jsonwebtoken');
async function registerUser(req, res) {
    
        const { fullName, email, password } = req.body;
        const isUserAlreadyexist=await userModel.findOne({ email: email });
        if (isUserAlreadyexist) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user=await userModel.create({
            fullName,
            email,
            password: hashedPassword,
        });
        const token = jsonwebtoken.sign(
            { Id: user._id,

            },process.env.JWT_SECRET);
            res.cookie('token', token);
        return res.status(201).json({ message: 'User registered successfully', Id: user._id
            ,
            fullName: user.fullName,
            email: user.email
         });
    } 
async function loginUser(req, res) {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email: email });
    if (!user) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }   
    const token = jsonwebtoken.sign(
        { Id: user._id,},process.env.JWT_SECRET);
    res.cookie('token', token);
    return res.status(200).json({ message: 'Login successful', Id: user._id
        ,
        fullName: user.fullName,
        email: user.email
     });
} 
 function logoutUser(req, res) {
    res.clearCookie('token');
    return res.status(200).json({ message: 'Logout successful' });
}
async function registerFoodPartner(req, res) {
    const { name, email, password } = req.body;
    const isAccountAlreadyExist = await foodPartnerModel.findOne({ email: email });
    if (isAccountAlreadyExist) {
        return res.status(400).json({ message: 'Food Partner account already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const foodPartner = await foodPartnerModel.create({
        name,
        email,
        password: hashedPassword,
    });
    const token = jsonwebtoken.sign({
        _id: foodPartner._id,},process.env.JWT_SECRET);
    
        res.cookie('token', token);
    
    return res.status(201).json({ message: 'Food Partner registered successfully',
        foodPartner:{
            Id: foodPartner._id,
            name: foodPartner.name,
            email: foodPartner.email        
        } });

        }
async function loginFoodPartner(req, res) {
    const { email, password } = req.body;
    const foodPartner = await foodPartnerModel.findOne({ email: email });
    if (!foodPartner) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }
    const isPasswordValid = await bcrypt.compare(password, foodPartner.password);
    if (!isPasswordValid) {
        return res.status(400).json({ message: 'Invalid email or password' });
    } 
    const token = jsonwebtoken.sign(
        { Id: foodPartner._id,},process.env.JWT_SECRET);
    res.cookie('token', token); 
    return res.status(200).json({ message: 'Login successful', Id: foodPartner._id
        ,
        name: foodPartner.name,
        email: foodPartner.email
     });
}
function logoutFoodPartner(req, res) {
    res.clearCookie('token');
    return res.status(200).json({ message: 'Logout successful' });
}   
module.exports = { registerUser, loginUser, logoutUser, registerFoodPartner, loginFoodPartner, logoutFoodPartner };     