const mongoose = require('mongoose');

const RefreshTokenSchema = new mongoose.Schema({
  token: { type: String, required: true, unique: true },
  // allow storing either a user ObjectId or a string identifier (eg. 'admin')
  user: { type: mongoose.Schema.Types.Mixed, required: true },
  expiresAt: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('RefreshToken', RefreshTokenSchema);
