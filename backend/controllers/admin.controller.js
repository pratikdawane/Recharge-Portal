const User = require('../models/User.model');
const Company = require('../models/Company.model');
const RechargeOrder = require('../models/RechargeOrder.model');
const RechargePlan = require('../models/RechargePlan.model');
const Offer = require('../models/Offer.model');
const Transaction = require('../models/Transaction.model');

// ==================== DASHBOARD STATS ====================

exports.getStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalCompanies = await Company.countDocuments();
    const pendingCompanies = await Company.countDocuments({ approvalStatus: 'pending' });
    const approvedCompanies = await Company.countDocuments({ approvalStatus: 'approved' });
    const rejectedCompanies = await Company.countDocuments({ approvalStatus: 'rejected' });
    
    const totalOrders = await RechargeOrder.countDocuments();
    const completedOrders = await RechargeOrder.find({ status: 'completed' }).select('amount');
    const revenue = completedOrders.reduce((s, o) => s + (o.amount || 0), 0);
    
    // Calculate success/failure rates
    const successfulTransactions = await Transaction.countDocuments({ status: 'success' });
    const failedTransactions = await Transaction.countDocuments({ status: 'failed' });
    const totalTransactions = successfulTransactions + failedTransactions;
    const successRate = totalTransactions > 0 ? ((successfulTransactions / totalTransactions) * 100).toFixed(2) : 0;
    const failureRate = totalTransactions > 0 ? ((failedTransactions / totalTransactions) * 100).toFixed(2) : 0;

    // Today's stats
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayOrders = await RechargeOrder.find({ 
      createdAt: { $gte: today },
      status: 'completed' 
    }).select('amount');
    const todayRevenue = todayOrders.reduce((s, o) => s + (o.amount || 0), 0);
    const todayOrderCount = todayOrders.length;

    res.json({ 
      users: totalUsers,
      totalUsers,
      companies: totalCompanies,
      totalCompanies,
      pendingCompanies,
      approvedCompanies,
      rejectedCompanies,
      orders: totalOrders,
      totalOrders,
      revenue,
      totalRevenue: revenue,
      successRate: parseFloat(successRate),
      failureRate: parseFloat(failureRate),
      totalTransactions,
      successfulTransactions,
      failedTransactions,
      todayRevenue,
      todayOrders: todayOrderCount
    });
  } catch (err) { 
    next(err); 
  }
};

// ==================== USER MANAGEMENT ====================

exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find({ role: 'user' })
      .populate('company')
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(500);
    res.json(users);
  } catch (err) { 
    next(err); 
  }
};

exports.blockUser = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { block, reason } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.isBlocked = block;
    user.status = block ? 'blocked' : 'active';
    
    if (block) {
      user.blockedAt = new Date();
      user.blockedBy = mongoose.Types.ObjectId.isValid(req.user._id) ? req.user._id : null;
      user.blockReason = reason || 'No reason provided';
    } else {
      user.blockedAt = null;
      user.blockedBy = null;
      user.blockReason = null;
    }

    await user.save();
    res.json({ message: `User ${block ? 'blocked' : 'unblocked'} successfully`, user });
  } catch (err) { 
    next(err); 
  }
};

exports.getUserDetails = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const user = await User.findById(id)
      .populate('blockedBy', 'name email');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user });
  } catch (err) { 
    next(err); 
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json({ message: 'User deleted successfully' });
  } catch (err) { 
    next(err); 
  }
};

// ==================== COMPANY MANAGEMENT ====================

exports.getCompanies = async (req, res, next) => {
  try {
    const { status } = req.query; // 'all', 'pending', 'approved', 'rejected'
    
    let filter = {};
    if (status && status !== 'all') {
      filter.approvalStatus = status;
    }

    const companies = await Company.find(filter)
      .populate('approvedBy rejectedBy', 'name email')
      .sort({ createdAt: -1 })
      .limit(500);
    res.json(companies);
  } catch (err) { 
    next(err); 
  }
};

exports.getCompanyDetails = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const company = await Company.findById(id)
      .populate('approvedBy rejectedBy', 'name email');
    
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    // Get associated data
    const plans = await RechargePlan.find({ company: id });
    const users = await User.find({ company: id, role: 'company' }).select('-password');
    const orders = await RechargeOrder.find()
      .populate({ path: 'plan', match: { company: id } })
      .limit(100);
    
    // Filter orders that actually belong to this company's plans
    const companyOrders = orders.filter(order => order.plan && order.plan.company.toString() === id);
    
    res.json({
      company,
      plans,
      users,
      orders: companyOrders,
      totalRevenue: companyOrders.reduce((sum, o) => sum + (o.amount || 0), 0)
    });
  } catch (err) { 
    next(err); 
  }
};

const mongoose = require('mongoose');

exports.approveCompany = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const company = await Company.findById(id);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    company.approvalStatus = 'approved';
    company.approvedAt = new Date();
    // Only set approvedBy if the actor is a valid ObjectId (real user). Admin env login may use 'admin' id.
    company.approvedBy = mongoose.Types.ObjectId.isValid(req.user._id) ? req.user._id : null;
    company.rejectedAt = null;
    company.rejectedBy = null;
    company.rejectionReason = null;

    await company.save();
    res.json({ message: 'Company approved successfully', company });
  } catch (err) { 
    next(err); 
  }
};

exports.rejectCompany = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    
    const company = await Company.findById(id);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    company.approvalStatus = 'rejected';
    company.rejectedAt = new Date();
    company.rejectedBy = mongoose.Types.ObjectId.isValid(req.user._id) ? req.user._id : null;
    company.rejectionReason = reason || 'No reason provided';
    company.approvedAt = null;
    company.approvedBy = null;

    await company.save();
    res.json({ message: 'Company rejected successfully', company });
  } catch (err) { 
    next(err); 
  }
};

exports.deleteCompany = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const company = await Company.findById(id);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    // Delete associated plans
    await RechargePlan.deleteMany({ company: id });
    
    // Delete the company
    await Company.findByIdAndDelete(id);
    
    res.json({ message: 'Company and associated plans deleted successfully' });
  } catch (err) { 
    next(err); 
  }
};

exports.blockCompany = async (req, res, next) => {
  try {
    const { companyId } = req.params;
    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    // Toggle block status
    company.isBlocked = !company.isBlocked;
    await company.save();

    res.json({ 
      message: `Company ${company.isBlocked ? 'blocked' : 'unblocked'} successfully`, 
      company 
    });
  } catch (err) {
    next(err);
  }
}

exports.toggleCompany = async (req, res, next) => {
  try {
    const { companyId } = req.params;
    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    // Toggle isEnabled status
    company.isEnabled = !company.isEnabled;
    await company.save();

    res.json({ 
      message: `Company ${company.isEnabled ? 'enabled' : 'disabled'} successfully`, 
      company 
    });
  } catch (err) {
    next(err);
  }
};

exports.updateCommission = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { commissionRate } = req.body;
    
    if (commissionRate < 0 || commissionRate > 100) {
      return res.status(400).json({ message: 'Commission rate must be between 0 and 100' });
    }
    
    const company = await Company.findById(id);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    company.commissionRate = commissionRate;
    await company.save();
    
    res.json({ message: 'Commission rate updated successfully', company });
  } catch (err) { 
    next(err); 
  }
};

// ==================== RECHARGE PLAN MANAGEMENT ====================

exports.getAllPlans = async (req, res, next) => {
  try {
    const plans = await RechargePlan.find().populate('company', 'name email');
    res.json(plans);
  } catch (err) {
    next(err);
  }
};

exports.getPlan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const plan = await RechargePlan.findById(id).populate('company', 'name email');
    if (!plan) return res.status(404).json({ message: 'Plan not found' });
    res.json({ plan });
  } catch (err) {
    next(err);
  }
};

exports.deletePlan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const plan = await RechargePlan.findByIdAndDelete(id);
    if (!plan) return res.status(404).json({ message: 'Plan not found' });
    res.json({ message: 'Plan deleted successfully' });
  } catch (err) {
    next(err);
  }
};

exports.togglePlan = async (req, res, next) => {
  try {
    const { planId } = req.params;
    const plan = await RechargePlan.findById(planId);
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    // Toggle isEnabled
    plan.isEnabled = !plan.isEnabled;
    
    // Track who disabled/enabled and when
    if (!plan.isEnabled) {
      // Plan is being disabled
      plan.disabledAt = new Date();
      plan.disabledBy = req.user._id; // Set admin ID
    } else {
      // Plan is being re-enabled
      plan.enabledBy = req.user._id;
      // Optionally clear disabled metadata when re-enabling
      plan.disabledAt = null;
      plan.disabledBy = null;
    }

    await plan.save();
    res.json({ 
      message: `Plan ${plan.isEnabled ? 'enabled' : 'disabled'} successfully`, 
      plan 
    });
  } catch (err) {
    next(err);
  }
};

exports.approvePlan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const plan = await RechargePlan.findById(id);
    if (!plan) return res.status(404).json({ message: 'Plan not found' });

    plan.isApproved = true;
    plan.isEnabled = true;
    await plan.save();

    res.json({ message: 'Plan approved successfully', plan });
  } catch (err) {
    next(err);
  }
};

exports.rejectPlan = async (req, res, next) => {
  try {
    const { id } = req.params;
    await RechargePlan.findByIdAndDelete(id);
    res.json({ message: 'Plan rejected and removed' });
  } catch (err) {
    next(err);
  }
};

// ==================== OFFER MANAGEMENT ====================

exports.getOffers = async (req, res, next) => {
  try {
    const offers = await Offer.find()
      .populate('company', 'name code')
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    res.json(offers);
  } catch (err) { 
    next(err); 
  }
};

exports.createOffer = async (req, res, next) => {
  try {
    const offerData = {
      ...req.body,
      createdBy: req.user._id
    };

    const offer = new Offer(offerData);
    await offer.save();
    
    res.status(201).json({ message: 'Offer created successfully', offer });
  } catch (err) { 
    next(err); 
  }
};

exports.updateOffer = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const offer = await Offer.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!offer) {
      return res.status(404).json({ message: 'Offer not found' });
    }
    
    res.json({ message: 'Offer updated successfully', offer });
  } catch (err) { 
    next(err); 
  }
};

exports.deleteOffer = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const offer = await Offer.findByIdAndDelete(id);
    if (!offer) {
      return res.status(404).json({ message: 'Offer not found' });
    }
    
    res.json({ message: 'Offer deleted successfully' });
  } catch (err) { 
    next(err); 
  }
};

exports.toggleOffer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { active } = req.body;
    
    const offer = await Offer.findById(id);
    if (!offer) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    offer.isActive = active;
    await offer.save();
    
    res.json({ message: `Offer ${active ? 'activated' : 'deactivated'} successfully`, offer });
  } catch (err) { 
    next(err); 
  }
};

// ==================== TRANSACTION & ANALYTICS ====================

exports.getTransactions = async (req, res, next) => {
  try {
    const { status, startDate, endDate, limit = 100 } = req.query;
    
    let filter = {};
    if (status) filter.status = status;
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    const transactions = await Transaction.find(filter)
      .populate('order')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));
    
    res.json(transactions);
  } catch (err) { 
    next(err); 
  }
};

exports.getAnalytics = async (req, res, next) => {
  try {
    const { period = '7d' } = req.query; // '7d', '30d', '90d', 'all'
    
    // Calculate date range
    let startDate = new Date();
    if (period === '7d') {
      startDate.setDate(startDate.getDate() - 7);
    } else if (period === '30d') {
      startDate.setDate(startDate.getDate() - 30);
    } else if (period === '90d') {
      startDate.setDate(startDate.getDate() - 90);
    } else {
      startDate = new Date(0); // Beginning of time
    }

    // Revenue over time
    const orders = await RechargeOrder.find({ 
      createdAt: { $gte: startDate },
      status: 'completed'
    }).select('amount createdAt');

    // Group by date
    const revenueByDate = {};
    orders.forEach(order => {
      const date = order.createdAt.toISOString().split('T')[0];
      if (!revenueByDate[date]) {
        revenueByDate[date] = 0;
      }
      revenueByDate[date] += order.amount || 0;
    });

    // Transaction analytics
    const transactions = await Transaction.find({ createdAt: { $gte: startDate } });
    const txByStatus = {
      success: transactions.filter(t => t.status === 'success').length,
      failed: transactions.filter(t => t.status === 'failed').length,
      initiated: transactions.filter(t => t.status === 'initiated').length
    };

    // Top companies by revenue
    const topCompanies = await RechargeOrder.aggregate([
      { $match: { createdAt: { $gte: startDate }, status: 'completed' } },
      {
        $lookup: {
          from: 'rechargeplans',
          localField: 'plan',
          foreignField: '_id',
          as: 'planData'
        }
      },
      { $unwind: '$planData' },
      {
        $group: {
          _id: '$planData.company',
          totalRevenue: { $sum: '$amount' },
          orderCount: { $sum: 1 }
        }
      },
      { $sort: { totalRevenue: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: 'companies',
          localField: '_id',
          foreignField: '_id',
          as: 'company'
        }
      },
      { $unwind: '$company' }
    ]);

    res.json({
      revenueByDate,
      transactionsByStatus: txByStatus,
      topCompanies,
      totalRevenue: orders.reduce((sum, o) => sum + (o.amount || 0), 0),
      totalOrders: orders.length,
      period
    });
  } catch (err) { 
    next(err); 
  }
};
