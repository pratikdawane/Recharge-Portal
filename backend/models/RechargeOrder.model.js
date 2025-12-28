const mongoose = require('mongoose');

const RechargeOrderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  plan: { type: mongoose.Schema.Types.ObjectId, ref: 'RechargePlan', required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
  details: {
    mobileNumber: { type: String },
    operator: { type: String },
    transactionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Transaction' }
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('RechargeOrder', RechargeOrderSchema);
