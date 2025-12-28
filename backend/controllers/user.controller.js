const Company = require('../models/Company.model');
const RechargePlan = require('../models/RechargePlan.model');
const RechargeOrder = require('../models/RechargeOrder.model');
const Transaction = require('../models/Transaction.model');
const Offer = require('../models/Offer.model');

exports.getProfile = async (req, res) => {
  res.json({ user: req.user });
};

// Get offers for a specific company
exports.getOffers = async (req, res) => {
  try {
    const { companyId } = req.params;
    const offers = await Offer.find({ 
      company: companyId, 
      isActive: true,
      validTill: { $gte: new Date() } // Only future valid offers
    }).sort({ createdAt: -1 });
    res.json(offers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getCompanies = async (req, res, next) => {
  try {
    // Fetch all companies that are enabled and approved (if approval logic exists)
    // For now, valid companies are those with isEnabled: true
    const companies = await Company.find({ isEnabled: true }).select('name code description commissionRate');
    res.json(companies);
  } catch (err) {
    next(err);
  }
};

exports.getPlans = async (req, res, next) => {
  try {
    const { companyId } = req.params;
    // Fetch active plans for the company
    const plans = await RechargePlan.find({ 
      company: companyId, 
      isEnabled: true, 
      isApproved: true // Assuming plans need approval or default to approved
    }).sort({ price: 1 });
    
    res.json(plans);
  } catch (err) {
    next(err);
  }
};

exports.getAllPlans = async (req, res, next) => {
  try {
    const plans = await RechargePlan.find({ 
      isEnabled: true 
    })
    .populate('company', 'name code')
    .sort({ price: 1 });
    res.json(plans);
  } catch (err) {
    next(err);
  }
};


exports.getAllOffers = async (req, res, next) => {
  try {
    const offers = await Offer.find({ 
      isActive: true,
      validTill: { $gte: new Date() }
    })
    .populate('company', 'name code')
    .sort({ createdAt: -1 });
    res.json(offers);
  } catch (err) {
    next(err);
  }
};

exports.createOrder = async (req, res, next) => {
  try {
    console.log("Create Order Request:", { planId: req.body.planId, mobileNumber: req.body.mobileNumber, hasPaymentIntent: !!req.body.paymentIntentId });
    
    const { planId, mobileNumber, paymentIntentId } = req.body;
    const userId = req.user._id; 

    const plan = await RechargePlan.findById(planId).populate('company');
    if (!plan) {
      console.error("Plan not found:", planId);
      return res.status(404).json({ message: 'Plan not found' });
    }

    // Verify Payment with Stripe if paymentIntentId is provided
    if (paymentIntentId) {
       console.log("Verifying payment intent:", paymentIntentId);
       if (!process.env.STRIPE_SECRET_KEY) {
           return res.status(500).json({ message: 'Server configuration error: Stripe key missing' });
       }
       const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
       const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

       if (paymentIntent.status !== 'succeeded') {
           console.error("Payment not succeeded:", paymentIntent.status);
           return res.status(400).json({ message: 'Payment verification failed. Status: ' + paymentIntent.status });
       }
       console.log("Payment verified successfully!");
    }

    // 1. Create Transaction Record
    console.log("Creating transaction record...");
    const transaction = new Transaction({
      user: userId,
      type: 'debit',
      amount: plan.price,
      description: `Recharge for ${mobileNumber} - ${plan.name}`,
      status: 'success',
      metadata: { paymentIntentId }
    });
    await transaction.save();
    console.log("Transaction saved:", transaction._id);

    // 2. Create Recharge Order
    console.log("Creating recharge order...");
    const order = new RechargeOrder({
      user: userId,
      plan: plan._id,
      amount: plan.price,
      status: 'completed',
      details: {
          mobileNumber: mobileNumber,
          operator: plan.company?.name || 'Unknown',
          transactionId: transaction._id,
          paymentIntentId: paymentIntentId
      }
    });

    await order.save();
    console.log("Order saved:", order._id);
    
    transaction.order = order._id;
    await transaction.save();
    console.log("Transaction updated with order reference");

    console.log("Recharge completed successfully!");
    res.status(201).json({ 
        message: 'Recharge successful!', 
        orderId: order._id,
        amount: plan.price,
        mobile: mobileNumber 
    });

  } catch (err) {
    console.error("Create Order Error:", err);
    res.status(500).json({ message: err.message || 'Recharge failed' });
  }
};

exports.getMyOrders = async (req, res, next) => {
  try {
    const orders = await RechargeOrder.find({ user: req.user._id })
      .populate('plan', 'name price validityDays dataBenefit')
      .populate({
         path: 'plan',
         populate: { path: 'company', select: 'name' }
      })
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    next(err);
  }
};
