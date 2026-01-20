const jwt = require('jsonwebtoken');
const response = require('../utils/responseHelper');

const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return response.error(res, 'No token provided', 401);
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (err) {
    return response.error(res, 'Invalid or expired token', 401);
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return response.error(res, 'Unauthorized', 401);
    }

    if (!roles.includes(req.user.role)) {
      return response.error(res, 'Forbidden', 403);
    }

    next();
  };
};

module.exports = {
  authenticate,
  authorize,
};
