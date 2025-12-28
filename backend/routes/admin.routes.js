const express = require('express');
const router = express.Router();
const adminCtrl = require('../controllers/admin.controller');
const auth = require('../middlewares/auth.middleware');
const requireRole = require('../middlewares/role.middleware');

// All admin routes require authenticated admin
const adminAuth = [auth, requireRole('admin')];

// ==================== DASHBOARD & STATS ====================
router.get('/stats', adminAuth, adminCtrl.getStats);

// ==================== USER MANAGEMENT ====================
router.get('/users', adminAuth, adminCtrl.getUsers);
router.get('/users/:id', adminAuth, adminCtrl.getUserDetails);
router.delete('/users/:id', adminAuth, adminCtrl.deleteUser);
router.put('/users/:userId/block', adminAuth, adminCtrl.blockUser);

// ==================== COMPANY MANAGEMENT ====================
router.get('/companies', adminAuth, adminCtrl.getCompanies);
router.get('/companies/:id', adminAuth, adminCtrl.getCompanyDetails);
router.put('/companies/:id/approve', adminAuth, adminCtrl.approveCompany);
router.put('/companies/:id/reject', adminAuth, adminCtrl.rejectCompany);
router.delete('/companies/:id', adminAuth, adminCtrl.deleteCompany);
router.put('/companies/:companyId/block', adminAuth, adminCtrl.blockCompany);
router.put('/companies/:companyId/toggle', adminAuth, adminCtrl.toggleCompany);
router.put('/companies/:id/commission', adminAuth, adminCtrl.updateCommission);

// ==================== RECHARGE PLAN MANAGEMENT ====================
router.get('/plans', adminAuth, adminCtrl.getAllPlans);
router.get('/plans/:id', adminAuth, adminCtrl.getPlan);
router.delete('/plans/:id', adminAuth, adminCtrl.deletePlan);
router.put('/plans/:planId/toggle', adminAuth, adminCtrl.togglePlan);
router.put('/plans/:id/approve', adminAuth, adminCtrl.approvePlan);
router.put('/plans/:id/reject', adminAuth, adminCtrl.rejectPlan);

// ==================== OFFER MANAGEMENT ====================
router.get('/offers', adminAuth, adminCtrl.getOffers);
router.post('/offers', adminAuth, adminCtrl.createOffer);
router.put('/offers/:id', adminAuth, adminCtrl.updateOffer);
router.delete('/offers/:id', adminAuth, adminCtrl.deleteOffer);
router.put('/offers/:id/toggle', adminAuth, adminCtrl.toggleOffer);

// ==================== TRANSACTIONS & ANALYTICS ====================
router.get('/transactions', adminAuth, adminCtrl.getTransactions);
router.get('/analytics', adminAuth, adminCtrl.getAnalytics);

module.exports = router;
