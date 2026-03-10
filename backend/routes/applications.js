const express = require('express');
const router = express.Router();

// Simulated database
let applications = [
    { id: 1, company: 'TechNova Solutions', sector: 'Software', amount: '50,00,000', riskScore: 82, status: 'Approved', date: '2024-03-01' },
    { id: 2, company: 'GreenEarth Energy', sector: 'Renewables', amount: '1,20,00,000', riskScore: 65, status: 'Pending', date: '2024-03-05' },
    { id: 3, company: 'BlueOcean Logistics', sector: 'Logistics', amount: '30,00,000', riskScore: 45, status: 'Rejected', date: '2024-03-08' }
];

// Get all applications
router.get('/', (req, res) => {
    res.json(applications);
});

// Submit new application
router.post('/', (req, res) => {
    const newApp = {
        id: applications.length + 1,
        ...req.body,
        status: 'Pending',
        riskScore: Math.floor(Math.random() * (90 - 40) + 40),
        date: new Date().toISOString().split('T')[0]
    };
    applications.push(newApp);
    res.json({ success: true, application: newApp });
});

module.exports = router;
