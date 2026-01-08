const express = require('express');
const { createEvaluation } = require('../controllers/evaluationController');

const router = express.Router();

// Public route for submitting evaluation (could be protected by a token in URL in real app)
router.post('/', createEvaluation);

module.exports = router;
