const express = require('express');
const router = express.Router();

// Mock Login
router.post('/login', (req, res) => {
    const { email, password, role } = req.body;
    console.log(`Login attempt: ${email} as ${role}`);

    // Simulate successful login
    res.json({
        success: true,
        token: 'mock-jwt-token',
        user: { email, role, name: role === 'admin' ? 'System Admin' : 'Credit Officer' }
    });
});

// Mock Register
router.post('/register', (req, res) => {
    const { email, name, password } = req.body;
    res.json({
        success: true,
        message: 'User registered successfully (mocked)'
    });
});

module.exports = router;
