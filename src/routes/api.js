const express = require('express');
const router = express.Router();
const qaController = require('../controllers/qaController');

router.post('/generate', qaController.createTestCases);

module.exports = router;