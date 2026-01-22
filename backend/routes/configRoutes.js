const express = require('express');
const router = express.Router();
const Config = require('../models/Config');
const User = require('../models/User'); // For middleware check if needed locally
const jwt = require('jsonwebtoken');

// Middleware to protect admin routes
const protectAdmin = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await User.findById(decoded.id);
            if (user && user.role === 'admin') {
                req.user = user;
                next();
            } else {
                res.status(401).json({ message: 'Not authorized as admin' });
            }
        } catch (error) {
            res.status(401).json({ message: 'Not authorized' });
        }
    } else {
        res.status(401).json({ message: 'No token' });
    }
};

// Get Admin Secret Key (Admin only)
router.get('/secret-key', protectAdmin, async (req, res) => {
    try {
        let config = await Config.findOne({ key: 'ADMIN_SECRET_KEY' });
        if (!config) {
            // Fallback to env variable if not in DB yet, and create it
            const envSecret = process.env.ADMIN_SECRET_KEY || 'foodie_admin_secret';
            config = await Config.create({ key: 'ADMIN_SECRET_KEY', value: envSecret });
        }
        res.json({ secretKey: config.value });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Update Admin Secret Key (Admin only)
router.put('/secret-key', protectAdmin, async (req, res) => {
    const { secretKey } = req.body;
    try {
        let config = await Config.findOne({ key: 'ADMIN_SECRET_KEY' });
        if (config) {
            config.value = secretKey;
            await config.save();
        } else {
            config = await Config.create({ key: 'ADMIN_SECRET_KEY', value: secretKey });
        }
        res.json({ message: 'Secret Key Updated', secretKey: config.value });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
