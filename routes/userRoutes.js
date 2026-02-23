const express = require('express');
const userController = require('../controllers/userController');
const router = express.Router();

// Endpoint to register a user
router.post('/register', userController.registerUser);

module.exports = router;