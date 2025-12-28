const jwt = require('jsonwebtoken');
const User = require('../models/User.model');
const { JWT_SECRET = process.env.JWT_SECRET || 'change-this-secret' } = process.env;

module.exports = async (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ message: 'Unauthorized' });
  const token = auth.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    // Support admin token without DB user
    if (decoded.role === 'admin' || decoded.id === 'admin') {
      req.user = { _id: decoded.id || 'admin', role: 'admin', email: decoded.email || process.env.ADMIN_EMAIL };
      return next();
    }

    const user = await User.findById(decoded.id).populate('company').select('-password');
    if (!user) return res.status(401).json({ message: 'Unauthorized' });
    req.user = user;
    next();
  } catch (err) { return res.status(401).json({ message: 'Invalid token' }); }
};
