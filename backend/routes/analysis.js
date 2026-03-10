const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');

// Perform AI Analysis (Simulated)
router.post('/analyze', (req, res) => {
    const { appId } = req.body;
    console.log(`Running AI analysis for application ID: ${appId}`);

    const analysis = aiService.generateMockAnalysis();
    res.json(analysis);
});

module.exports = router;
