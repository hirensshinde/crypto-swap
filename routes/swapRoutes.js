const express = require('express');
const swapController = require('../controllers/swapController');
const router = express.Router();

// Endpoint to swap currencies
router.post('/swap', swapController.swapCurrency);

module.exports = router;