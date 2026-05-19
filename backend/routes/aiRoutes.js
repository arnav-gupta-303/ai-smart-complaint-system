const express = require('express');
const { analyzeComplaintDirect } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/analyze', protect, analyzeComplaintDirect);

module.exports = router;
