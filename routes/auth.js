const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/user');

// Register a user
router.post('/register', async function(req, res) {
    try {
        const name = req.body.name;
        const email = req.body.email;
        const password = req.body.password;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        if (password.length < 8 || Buffer.byteLength(password) > 72) {
            return res.status(400).json({
                message: 'Invalid password length'
            });
        }

        const existingUser = await User.findOne({ email: email });

        if (existingUser) {
            return res.status(400).json({
                message: 'Email already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name: name,
            email: email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: 'Registration successful'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Registration failed'
        });
    }
});

// Login
router.post('/login', async function(req, res) {
    try {
        const email = req.body.email;
        const password = req.body.password;

        const user = await User.findOne({ email: email });

        if (!user) {
            return res.status(401).json({
                message: 'Invalid login'
            });
        }

        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            return res.status(401).json({
                message: 'Invalid login'
            });
        }

        req.session.regenerate(function(error) {
            if (error) {
                return res.status(500).json({
                    message: 'Login failed'
                });
            }

            req.session.userId = user._id.toString();

            res.json({
                message: 'Login successful',
                name: user.name
            });
        });

    } catch (error) {
        res.status(500).json({
            message: 'Login failed'
        });
    }
});

// Logout
router.post('/logout', function(req, res) {
    req.session.destroy(function(error) {
        if (error) {
            return res.status(500).json({
                message: 'Logout failed'
            });
        }

        res.clearCookie('connect.sid');

        res.json({
            message: 'Logout successful'
        });
    });
});

// Check if user is logged in
router.get('/status', function(req, res) {
    res.json({
        loggedIn: Boolean(req.session.userId)
    });
});

module.exports = router;