const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/user.controller');

const auth = require('../middlewares/auth.middleware');

router.get('/me', auth, userCtrl.getProfile);
router.get('/companies', auth, userCtrl.getCompanies);
router.get('/companies/:companyId/plans', auth, userCtrl.getPlans);
router.get('/companies/:companyId/offers', auth, userCtrl.getOffers);
router.get('/all-plans', auth, userCtrl.getAllPlans);
router.get('/all-offers', auth, userCtrl.getAllOffers);
router.post('/recharge', auth, userCtrl.createOrder);
router.get('/history', auth, userCtrl.getMyOrders);

module.exports = router;
