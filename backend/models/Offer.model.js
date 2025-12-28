const mongoose = require('mongoose');

const OfferSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  discountPercent: { type: Number, default: 0, min: 0, max: 100 },
  validTill: { type: Date },
  
  // Company association (null means global offer)
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
  
  // Status and controls
  isActive: { type: Boolean, default: true },
  
  // Commission settings
  commissionPercent: { type: Number, default: 0, min: 0, max: 100 },
  
  // Targeting
  applicableToPlans: [{ type: mongoose.Schema.Types.ObjectId, ref: 'RechargePlan' }],
  minPurchaseAmount: { type: Number, default: 0 },
  maxUsageCount: { type: Number }, // null means unlimited
  currentUsageCount: { type: Number, default: 0 },

  // New User-Centric Fields
  offerCode: { type: String, uppercase: true, trim: true }, // e.g. DIWALI20
  discountAmount: { type: Number, default: 0 }, // Flat discount in Rs
  rechargeAmount: { type: Number }, // Specific recharge amount this offer applies to
  benefits: { type: String }, // Usage benefits like 'Free Amazon Prime'
  planType: { type: String, enum: ['Data', 'Voice', 'Unlimited', 'Talktime', 'SMS', 'Isd', 'International Roaming', 'In Flight', 'Others'], default: 'Others' }, // Category
  
  // Metadata
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Update timestamp on save
OfferSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Offer', OfferSchema);
