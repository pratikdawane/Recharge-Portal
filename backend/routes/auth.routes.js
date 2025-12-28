const express = require('express');
const router = express.Router();
const authCtrl = require('../controllers/auth.controller');

router.post('/register', authCtrl.register);
router.post('/login', authCtrl.login);
router.post('/refresh', authCtrl.refreshToken);
router.post('/logout', authCtrl.logout);

// OTP-based authentication routes
router.post('/send-otp', authCtrl.sendOTP);
router.post('/login-otp', authCtrl.loginWithOTP);
router.post('/reset-password', authCtrl.resetPassword);

module.exports = router;
