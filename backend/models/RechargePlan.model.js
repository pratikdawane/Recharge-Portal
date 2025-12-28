const mongoose = require('mongoose');

const RechargePlanSchema = new mongoose.Schema({
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  validityDays: { type: Number, default: 30 },
  description: { type: String, default: '' },
  
  // Plan Details
  dataBenefit: { type: String, default: '0 MB' },
  voiceBenefit: { type: String, default: 'n/a' },
  smsBenefit: { type: String, default: 'n/a' },
  
  // Approval & Controls
  isApproved: { type: Boolean, default: false }, // Admin approval required
  isEnabled: { type: Boolean, default: true },
  isVisible: { type: Boolean, default: true },
  
  // Metadata
  enabledBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  disabledAt: { type: Date },
  disabledBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Update timestamp on save
RechargePlanSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('RechargePlan', RechargePlanSchema);
