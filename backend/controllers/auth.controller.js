const User = require('../models/User.model');
const Company = require('../models/Company.model');
const RefreshToken = require('../models/RefreshToken.model');
const OTP = require('../models/OTP.model');
const bcrypt = require('bcryptjs');
const { generateAccessToken, generateRefreshToken } = require('../utils/generateToken');
const { sendOTPEmail } = require('../utils/sendEmail');
const jwt = require('jsonwebtoken');
const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role, companyName, companyCode } = req.body;

    // Disallow creating admin via registration
    if (role === 'admin') return res.status(403).json({ message: 'Cannot register admin' });

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already in use' });

    const hashed = await bcrypt.hash(password, 10);

    // If registering as company, create company entry and set role
    let userData = { name, email, password: hashed, role: role === 'company' ? 'company' : 'user' };

    if (userData.role === 'company') {
      if (!companyName || !companyCode) return res.status(400).json({ message: 'Company name and code required' });
      // ensure company code uniqueness will be enforced by model, but check to give friendly error
      const existingCompany = await Company.findOne({ code: companyCode });
      if (existingCompany) return res.status(400).json({ message: 'Company code already in use' });
      const company = await Company.create({ name: companyName, code: companyCode });
      userData.company = company._id;
    }

    const user = await User.create(userData);

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    await RefreshToken.create({ token: refreshToken, user: user._id });

    // exclude password when returning
    const userSafe = user.toObject(); delete userSafe.password;

    res.json({ user: userSafe, accessToken, refreshToken });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Admin login using credentials from env
    if (ADMIN_EMAIL && ADMIN_PASSWORD && email === ADMIN_EMAIL) {
      if (password !== ADMIN_PASSWORD) return res.status(401).json({ message: 'Invalid credentials' });
      const adminUser = { _id: 'admin', email: ADMIN_EMAIL, role: 'admin' };
      const accessToken = generateAccessToken(adminUser);
      const refreshToken = generateRefreshToken(adminUser);
      await RefreshToken.create({ token: refreshToken, user: 'admin' });
      return res.json({ user: adminUser, accessToken, refreshToken });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    // populate company for response
    const userPop = await User.findById(user._id).populate('company').select('-password');

    const accessToken = generateAccessToken(userPop);
    const refreshToken = generateRefreshToken(userPop);
    await RefreshToken.create({ token: refreshToken, user: user._id });

    const userSafe = userPop.toObject(); delete userSafe.password;
    res.json({ user: userSafe, accessToken, refreshToken });
  } catch (err) { next(err); }
};

exports.refreshToken = async (req, res, next) => {
  try {
    const { token } = req.body;
    if (!token) return res.status(400).json({ message: 'Refresh token required' });

    const stored = await RefreshToken.findOne({ token });
    if (!stored) return res.status(401).json({ message: 'Invalid refresh token' });

    const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET || 'change-this-refresh-secret';
    let payload;
    try {
      payload = jwt.verify(token, REFRESH_SECRET);
    } catch (err) {
      await RefreshToken.deleteOne({ token }).catch(() => {});
      return res.status(401).json({ message: 'Invalid refresh token' });
    }

    // support admin refresh token
    if (payload.id === 'admin') {
      const adminUser = { _id: 'admin', role: 'admin', email: process.env.ADMIN_EMAIL };
      const accessToken = generateAccessToken(adminUser);
      return res.json({ accessToken });
    }

    const user = await User.findById(payload.id).populate('company').select('-password');
    if (!user) return res.status(401).json({ message: 'User not found' });

    const accessToken = generateAccessToken(user);
    res.json({ accessToken });
  } catch (err) { next(err); }
};

exports.logout = async (req, res, next) => {
  try {
    const { token } = req.body;
    if (!token) return res.status(400).json({ message: 'Refresh token required' });
    await RefreshToken.deleteOne({ token });
    res.json({ message: 'Logged out' });
  } catch (err) { next(err); }
};

// ========== OTP-BASED AUTHENTICATION ==========

/**
 * Send OTP to user's email
 * POST /api/auth/send-otp
 * Body: { email, type } where type is 'login' or 'reset'
 */
exports.sendOTP = async (req, res, next) => {
  try {
    const { email, type } = req.body;

    // Validate input
    if (!email || !type) {
      return res.status(400).json({ message: 'Email and type are required' });
    }

    if (!['login', 'reset'].includes(type)) {
      return res.status(400).json({ message: 'Type must be either "login" or "reset"' });
    }

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'No account found with this email' });
    }

    // Check if user is blocked
    if (user.isBlocked || user.status === 'blocked') {
      return res.status(403).json({ message: 'Account is blocked. Please contact support.' });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Delete any existing OTP for this email and type
    await OTP.deleteMany({ email, type });

    // Create new OTP record (expires in 5 minutes via model TTL)
    await OTP.create({ email, otp, type });

    // Send OTP email
    await sendOTPEmail(email, otp, type);

    res.json({ 
      message: `OTP sent successfully to ${email}`,
      expiresIn: '5 minutes'
    });
  } catch (err) { 
    next(err); 
  }
};

/**
 * Login with OTP (Passwordless Login)
 * POST /api/auth/login-otp
 * Body: { email, otp }
 */
exports.loginWithOTP = async (req, res, next) => {
  try {
    const { email, otp } = req.body;

    // Validate input
    if (!email || !otp) {
      return res.status(400).json({ message: 'Email and OTP are required' });
    }

    // Find valid OTP record
    const otpRecord = await OTP.findOne({ email, otp, type: 'login' });
    
    if (!otpRecord) {
      return res.status(401).json({ message: 'Invalid or expired OTP' });
    }

    // Delete used OTP
    await OTP.deleteOne({ _id: otpRecord._id });

    // Find user and populate company data
    const user = await User.findOne({ email }).populate('company').select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if user is blocked
    if (user.isBlocked || user.status === 'blocked') {
      return res.status(403).json({ message: 'Account is blocked. Please contact support.' });
    }

    // Update last login
    user.lastLogin = new Date();
    user.loginCount = (user.loginCount || 0) + 1;
    await user.save();

    // Generate JWT tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    await RefreshToken.create({ token: refreshToken, user: user._id });

    // Return user data with tokens (same format as regular login)
    const userSafe = user.toObject();
    delete userSafe.password;

    res.json({ 
      data: {
        user: userSafe, 
        accessToken, 
        refreshToken 
      },
      message: 'Login successful'
    });
  } catch (err) { 
    next(err); 
  }
};

/**
 * Reset password with OTP verification
 * POST /api/auth/reset-password
 * Body: { email, otp, newPassword }
 */
exports.resetPassword = async (req, res, next) => {
  try {
    const { email, otp, newPassword } = req.body;

    // Validate input
    if (!email || !otp || !newPassword) {
      return res.status(400).json({ message: 'Email, OTP, and new password are required' });
    }

    // Validate password strength (minimum 6 characters)
    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    // Find valid OTP record
    const otpRecord = await OTP.findOne({ email, otp, type: 'reset' });
    
    if (!otpRecord) {
      return res.status(401).json({ message: 'Invalid or expired OTP' });
    }

    // Delete used OTP
    await OTP.deleteOne({ _id: otpRecord._id });

    // Find user
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    user.password = hashedPassword;
    await user.save();

    res.json({ 
      message: 'Password reset successful. You can now login with your new password.' 
    });
  } catch (err) { 
    next(err); 
  }
};
