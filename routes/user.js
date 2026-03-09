const express = require('express');
const router = express.Router();
const User = require('../models/UserSchema.js');
 const jwt = require('jsonwebtoken');

// Register a new user
router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Please provide all required fields' });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }
    const newUser = new User({ name, email, password });

    let token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' });
   return res.status(201).json({ message: 'User registered successfully', token ,user :newUser});
         
});
