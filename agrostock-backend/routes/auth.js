// routes/auth.js
const router = require('express').Router();
const { celebrate } = require('celebrate');
const auth = require('../middleware/auth');
const { signupValidation, signinValidation } = require('../validations/authValidation');
const { signup, signin, getMe } = require('../controllers/authController');

// Rutas públicas
router.post('/signup', celebrate(signupValidation), signup);
router.post('/signin', celebrate(signinValidation), signin);

// Rutas protegidas
router.get('/me', auth, getMe);

module.exports = router;
