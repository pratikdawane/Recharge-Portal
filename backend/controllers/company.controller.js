const Company = require('../models/Company.model');
const RechargePlan = require('../models/RechargePlan.model');
const Offer = require('../models/Offer.model');
const Transaction = require('../models/Transaction.model');
const RechargeOrder = require('../models/RechargeOrder.model');

// ==================== DASHBOARD & STATS ====================

exports.getDashboardStats = async (req, res, next) => {
  try {
    // Ensure company is populated
    if (!req.user.company) return res.status(400).json({ message: 'No company associated with this user' });
    
    const companyId = req.user.company._id || req.user.company;

    // 1. Plan Stats
    const totalPlans = await RechargePlan.countDocuments({ company: companyId });
    const activePlans = await RechargePlan.countDocuments({ company: companyId, isEnabled: true, isApproved: true });

    // 2. Revenue & Orders
    const companyPlans = await RechargePlan.find({ company: companyId }).select('_id');
    const planIds = companyPlans.map(p => p._id);

    const totalOrders = await RechargeOrder.countDocuments({ plan: { $in: planIds } });
    
    // Calculate Revenue
    const revenueAgg = await Transaction.aggregate([
      {
        $lookup: {
          from: 'rechargeorders',
          localField: 'order',
          foreignField: '_id',
          as: 'order'
        }
      },
      { $unwind: '$order' },
      {
        $match: {
          'order.plan': { $in: planIds },
          status: 'success'
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$amount' }
        }
      }
    ]);
    const totalRevenue = revenueAgg.length > 0 ? revenueAgg[0].total : 0;

    // Success Rate
    const companySuccessStats = await Transaction.aggregate([
      {
        $lookup: {
          from: 'rechargeorders',
          localField: 'order',
          foreignField: '_id',
          as: 'order'
        }
      },
      { $unwind: '$order' },
      {
        $match: {
          'order.plan': { $in: planIds },
          status: 'success'
        }
      },
      { $count: "count" }
    ]);
    const successCount = companySuccessStats.length > 0 ? companySuccessStats[0].count : 0;
    const successRate = totalOrders > 0 ? ((successCount / totalOrders) * 100).toFixed(1) : 0;

    // Active Offers
    const activeOffers = await Offer.countDocuments({ company: companyId, isActive: true });

    res.json({
      totalPlans,
      activePlans,
      totalOrders,
      totalRevenue,
      successRate,
      activeOffers
    });

  } catch (err) {
    next(err);
  }
};

// ==================== PLAN MANAGEMENT ====================

exports.getPlans = async (req, res, next) => {
  try {
    const user = req.user;
    if (user.role !== 'company' || !user.company) {
       return res.status(403).json({ message: 'Not authorized' });
    }
    
    const companyId = user.company._id || user.company;

    const plans = await RechargePlan.find({ company: companyId })
      .populate('company', 'name')
      .sort({ createdAt: -1 });
    res.json(plans);
  } catch (err) {
    next(err);
  }
};

exports.createPlan = async (req, res, next) => {
  try {
    const user = req.user;
    if (user.role !== 'company' || !user.company) {
       return res.status(403).json({ message: 'Not authorized' });
    }
    
    const companyId = user.company._id || user.company;

    const { name, price, validityDays, dataBenefit, voiceBenefit, smsBenefit, description } = req.body;

    const newPlan = new RechargePlan({
      company: companyId,
      name,
      price,
      validityDays,
      dataBenefit,
      voiceBenefit,
      smsBenefit,
      description,
      description,
      isApproved: true, // Auto-approve for demo purposes
      isEnabled: true
    });

    await newPlan.save();
    
    // Populate provider info for immediate display
    await newPlan.populate('company', 'name');
    
    res.status(201).json({ message: 'Plan created successfully.', plan: newPlan });
  } catch (err) {
    console.error('Create Plan Error:', err);
    next(err);
  }
};

exports.updatePlan = async (req, res, next) => {
  try {
    const user = req.user;
    if (user.role !== 'company' || !user.company) {
       return res.status(403).json({ message: 'Not authorized' });
    }
    
    const { id } = req.params;
    const companyId = user.company._id || user.company;

    const { name, price, validityDays, dataBenefit, voiceBenefit, smsBenefit, description } = req.body;

    const plan = await RechargePlan.findOne({ _id: id, company: companyId });
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found or unauthorized' });
    }

    // Update fields
    if (name !== undefined) plan.name = name;
    if (price !== undefined) plan.price = price;
    if (validityDays !== undefined) plan.validityDays = validityDays;
    if (dataBenefit !== undefined) plan.dataBenefit = dataBenefit;
    if (voiceBenefit !== undefined) plan.voiceBenefit = voiceBenefit;
    if (smsBenefit !== undefined) plan.smsBenefit = smsBenefit;
    if (description !== undefined) plan.description = description;

    await plan.save();
    await plan.populate('company', 'name');
    
    res.json({ message: 'Plan updated successfully', plan });
  } catch (err) {
    console.error('Update Plan Error:', err);
    next(err);
  }
};

exports.togglePlan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { enabled } = req.body;
    
    const companyId = req.user.company._id || req.user.company;
    
    const plan = await RechargePlan.findOne({ _id: id, company: companyId }).populate('company', 'name');
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    plan.isEnabled = enabled;
    await plan.save();
    res.json({ message: `Plan ${enabled ? 'enabled' : 'disabled'}`, plan });
  } catch (err) {
    next(err);
  }
};

exports.deletePlan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const companyId = req.user.company._id || req.user.company;

    const plan = await RechargePlan.findOneAndDelete({ _id: id, company: companyId }); // Ensure company owns the plan
    
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found or unauthorized' });
    }

    res.json({ message: 'Plan deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// ==================== OFFER MANAGEMENT ====================

exports.getOffers = async (req, res, next) => {
  try {
     const companyId = req.user.company._id || req.user.company;
     const offers = await Offer.find({ company: companyId });
     res.json(offers);
  } catch (err) {
     next(err);
  }
};

exports.createOffer = async (req, res, next) => {
  try {
    const { title, discountPercent, validityDays, commissionPercent } = req.body;
    
    const companyId = req.user.company._id || req.user.company;
    
    const validTill = new Date();
    validTill.setDate(validTill.getDate() + parseInt(validityDays || 30));

    const newOffer = new Offer({
      company: companyId,
      title,
      discountPercent,
      commissionPercent,
      validTill,
      createdBy: req.user._id
    });

    await newOffer.save();
    res.status(201).json({ message: 'Offer created', offer: newOffer });
  } catch (err) {
    next(err);
  }
};

exports.updateOffer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { 
      title, 
      discountPercent, 
      validityDays, 
      commissionPercent,
      offerCode,
      discountAmount,
      rechargeAmount,
      benefits,
      planType 
    } = req.body;
    
    const companyId = req.user.company._id || req.user.company;
    
    // Find offer checking ownership
    const offer = await Offer.findOne({ _id: id, company: companyId });
    if (!offer) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    // Update fields
    if (title) offer.title = title;
    if (discountPercent !== undefined) offer.discountPercent = discountPercent;
    if (commissionPercent !== undefined) offer.commissionPercent = commissionPercent;
    if (offerCode !== undefined) offer.offerCode = offerCode;
    if (discountAmount !== undefined) offer.discountAmount = discountAmount;
    if (rechargeAmount !== undefined) offer.rechargeAmount = rechargeAmount;
    if (benefits !== undefined) offer.benefits = benefits;
    if (planType !== undefined) offer.planType = planType;
    
    if (validityDays) {
      const validTill = new Date();
      validTill.setDate(validTill.getDate() + parseInt(validityDays));
      offer.validTill = validTill;
    }

    await offer.save();
    res.json({ message: 'Offer updated successfully', offer });
  } catch (err) {
    next(err);
  }
};

exports.toggleOffer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { active } = req.body;
    const companyId = req.user.company._id || req.user.company;

    const offer = await Offer.findOne({ _id: id, company: companyId });
    if (!offer) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    offer.isActive = active;
    await offer.save();
    res.json({ message: `Offer ${active ? 'activated' : 'deactivated'}`, offer });
  } catch (err) {
    next(err);
  }
};

exports.deleteOffer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const companyId = req.user.company._id || req.user.company;

    const offer = await Offer.findOneAndDelete({ _id: id, company: companyId });
    if (!offer) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    res.json({ message: 'Offer deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// ==================== ORDER HISTORY ====================

exports.getOrders = async (req, res, next) => {
  try {
    const companyId = req.user.company._id || req.user.company;
    
    const plans = await RechargePlan.find({ company: companyId }).select('_id');
    const planIds = plans.map(p => p._id);

    const orders = await RechargeOrder.find({ plan: { $in: planIds } })
      .populate('user', 'name email')
      .populate('plan', 'name price')
      .sort({ createdAt: -1 })
      .limit(100);

    res.json(orders);
  } catch (err) {
    next(err);
  }
};

exports.getCustomers = async (req, res, next) => {
  try {
    const companyId = req.user.company._id || req.user.company;
    
    // Get all plans for this company
    const plans = await RechargePlan.find({ company: companyId }).select('_id');
    const planIds = plans.map(p => p._id);

    // Find all orders for these plans, populate user and plan
    const orders = await RechargeOrder.find({ plan: { $in: planIds } })
      .populate('user', 'name email status')  // Added status to see if user is blocked
      .populate('plan', 'validityDays');

    // Process orders to find unique users and their status
    const uniqueUsers = {};
    
    orders.forEach(order => {
      if (!order.user) return;
      
      const userId = order.user._id.toString();
      
      // Calculate if active (order date + validity > now)
      // Only consider completed orders for active status
      let isActive = false;
      if (order.status === 'completed' && order.plan) {
         const orderDate = new Date(order.createdAt);
         const expiryDate = new Date(orderDate);
         expiryDate.setDate(orderDate.getDate() + (order.plan.validityDays || 0));
         if (expiryDate > new Date()) isActive = true;
      }

      if (!uniqueUsers[userId]) {
        uniqueUsers[userId] = {
            _id: userId,
            name: order.user.name,
            email: order.user.email,
            userStatus: order.user.status, // User's account status
            totalOrders: 0,
            totalSpent: 0,
            lastOrderDate: order.createdAt,
            hasActivePlan: false
        };
      }

      uniqueUsers[userId].totalOrders += 1;
      uniqueUsers[userId].totalSpent += order.amount;
      
      if (new Date(order.createdAt) > new Date(uniqueUsers[userId].lastOrderDate)) {
          uniqueUsers[userId].lastOrderDate = order.createdAt;
      }
      
      if (isActive) {
          uniqueUsers[userId].hasActivePlan = true;
      }
    });

    res.json(Object.values(uniqueUsers));
  } catch (err) {
    next(err);
  }
};
