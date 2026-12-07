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
        // To check if all the required fields are provided
        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }
        // Validate password length
        if (password.length < 8 || Buffer.byteLength(password) > 72) {
            return res.status(400).json({
                message: 'Invalid password length'
            });
        }
        // To check if the email is already used
        const existingUser = await User.findOne({ email: email });

        if (existingUser) {
            return res.status(400).json({
                message: 'Email already exists'
            });
        }
        // To hash password before storing it for security purposes
        const hashedPassword = await bcrypt.hash(password, 10);
        // To create new user with the hashed password
        const user = new User({
            name: name,
            email: email,
            password: hashedPassword
        });
        // To save new user to MongoDB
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
        // To find user the database using user email
        const user = await User.findOne({ email: email });

        if (!user) {
            return res.status(401).json({
                message: 'Invalid login'
            });
        }
        // To compare entered password with stored password
        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            return res.status(401).json({
                message: 'Invalid login'
            });
        }
        // To create new session
        req.session.regenerate(function(error) {
            if (error) {
                return res.status(500).json({
                    message: 'Login failed'
                });
            }
            // To store user ID in the session to maintain login status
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
    // To destroy current session to log the user out
    req.session.destroy(function(error) {
        if (error) {
            return res.status(500).json({
                message: 'Logout failed'
            });
        }
        // To remove session cookie from the browser
        res.clearCookie('connect.sid');

        res.json({
            message: 'Logout successful'
        });
    });
});

// Check if user is logged in
router.get('/status', function(req, res) {
    res.json({
        // To return true if user has active login session
        loggedIn: Boolean(req.session.userId)
    });
});
// To export authentication routes for app.js
module.exports = router;