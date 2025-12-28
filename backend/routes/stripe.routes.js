const express = require('express');
const router = express.Router();
const stripeController = require('../controllers/stripe.controller');
const verifyToken = require('../middlewares/auth.middleware');

// Protect route with verifyToken to ensure user is logged in
router.post('/create-payment-intent', verifyToken, stripeController.createPaymentIntent);

module.exports = router;
