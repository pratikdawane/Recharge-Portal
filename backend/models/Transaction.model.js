const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  order: { type: mongoose.Schema.Types.ObjectId, ref: 'RechargeOrder' },
  type: { type: String, enum: ['credit', 'debit'], default: 'debit' },
  amount: { type: Number, required: true },
  description: { type: String },
  providerResponse: { type: Object },
  metadata: { type: Object },
  status: { type: String, enum: ['initiated', 'success', 'failed'], default: 'initiated' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Transaction', TransactionSchema);
