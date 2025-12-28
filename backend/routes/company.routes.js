const express = require('express');
const router = express.Router();
const companyCtrl = require('../controllers/company.controller');
const auth = require('../middlewares/auth.middleware');
const requireRole = require('../middlewares/role.middleware');

// Ensure user is authenticated and has 'company' role
const companyAuth = [auth, requireRole('company')];

// Dashboard
router.get('/stats', companyAuth, companyCtrl.getDashboardStats);

// Plans
router.get('/plans', companyAuth, companyCtrl.getPlans);
router.post('/plans', companyAuth, companyCtrl.createPlan);
router.put('/plans/:id', companyAuth, companyCtrl.updatePlan);
router.put('/plans/:id/toggle', companyAuth, companyCtrl.togglePlan);
router.delete('/plans/:id', companyAuth, companyCtrl.deletePlan);

// Offers
router.get('/offers', companyAuth, companyCtrl.getOffers);
router.post('/offers', companyAuth, companyCtrl.createOffer);
router.put('/offers/:id', companyAuth, companyCtrl.updateOffer);
router.put('/offers/:id/toggle', companyAuth, companyCtrl.toggleOffer);
router.delete('/offers/:id', companyAuth, companyCtrl.deleteOffer);

// Orders
router.get('/orders', companyAuth, companyCtrl.getOrders);

// Customers
router.get('/users', companyAuth, companyCtrl.getCustomers);

module.exports = router;
