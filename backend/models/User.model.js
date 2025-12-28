const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin', 'company'], default: 'user' },
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: false },
  
  // Status and blocking
  status: { 
    type: String, 
    enum: ['active', 'blocked', 'pending'], 
    default: 'active' 
  },
  isBlocked: { type: Boolean, default: false },
  
  // Activity tracking
  lastLogin: { type: Date },
  loginCount: { type: Number, default: 0 },
  
  // Metadata
  blockedAt: { type: Date },
  blockedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  blockReason: { type: String },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Update timestamp on save
UserSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('User', UserSchema);
