const jwt = require('jsonwebtoken');

const ACCESS_SECRET = process.env.JWT_SECRET || 'change-this-secret';
const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET || 'change-this-refresh-secret';
const ACCESS_EXPIRES = process.env.ACCESS_EXPIRES || '15m';
const REFRESH_EXPIRES = process.env.REFRESH_EXPIRES || '7d';

function generateAccessToken(user) {
  const payload = { id: user._id, role: user.role };
  // include email when available (useful for admin tokens)
  if (user.email) payload.email = user.email;
  return jwt.sign(payload, ACCESS_SECRET, { expiresIn: ACCESS_EXPIRES });
}

function generateRefreshToken(user) {
  const payload = { id: user._id };
  return jwt.sign(payload, REFRESH_SECRET, { expiresIn: REFRESH_EXPIRES });
}

module.exports = { generateAccessToken, generateRefreshToken };
