const Stripe = require('stripe');
const RechargePlan = require('../models/RechargePlan.model');

// Initialize Stripe with secret key from env
// MOVED inside handler to prevent startup crash if key is missing

exports.createPaymentIntent = async (req, res, next) => {
  try {
    console.log("Create Payment Intent Request Body:", req.body);
    
    if (!process.env.STRIPE_SECRET_KEY) {
        console.error("CRITICAL: Stripe Secret Key is missing in .env");
        return res.status(500).json({ message: 'Server configuration error: Stripe key missing' });
    }
    
    // Initialize Stripe
    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

    const { planId } = req.body;
    if (!planId) {
        return res.status(400).json({ message: "Plan ID is required" });
    }

    // 1. Validate Plan
    const plan = await RechargePlan.findById(planId);
    if (!plan) {
      console.error(`Plan not found for ID: ${planId}`);
      return res.status(404).json({ message: 'Plan not found' });
    }
    console.log(`Plan found: ${plan.name}, Price: ${plan.price}`);

    // 2. Calculate Amount
    const amount = Math.round(plan.price * 100); 
    console.log(`Calculated amount (paise): ${amount}`);

    if (amount < 50) { 
        return res.status(400).json({ message: 'Amount too small for online payment' });
    }

    // 3. Create PaymentIntent
    console.log("Attempting to create Stripe PaymentIntent...");
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount,
      currency: 'inr',
      metadata: {
        planId: plan._id.toString(),
        planName: plan.name,
        userId: req.user ? req.user._id.toString() : 'guest' 
      },
      automatic_payment_methods: {
        enabled: true,
      },
    });
    console.log("PaymentIntent created successfully:", paymentIntent.id);

    // 4. Send Client Secret
    res.send({
      clientSecret: paymentIntent.client_secret,
    });

  } catch (err) {
    console.error("Stripe Controller Error:", err);
    // Send explicit error message to frontend
    res.status(500).json({ message: err.message || "Payment initiation failed" });
  }
};
