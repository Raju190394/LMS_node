const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const validate = require('../middlewares/validate');
const { createUserSchema } = require('../validators/userValidator');

// Registration
router.post('/register', validate(createUserSchema), authController.register);
// Login
router.post('/login', authController.login);

module.exports = router;
