import { User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { verifyAccessToken } from '../utils/tokens.js';

export const protect = async (req, _res, next) => {
  try {
    const header = req.headers.authorization;
    const token = header?.startsWith('Bearer ') ? header.split(' ')[1] : req.cookies?.accessToken;
    if (!token) throw new AppError('Authentication required', 401);

    const payload = verifyAccessToken(token);
    const user = await User.findById(payload.sub);
    if (!user) throw new AppError('User no longer exists', 401);

    req.user = user;
    next();
  } catch {
    next(new AppError('Invalid or expired token', 401));
  }
};

export const authorize = (...roles) => (req, _res, next) => {
  if (!roles.includes(req.user.role)) return next(new AppError('Forbidden: insufficient role', 403));
  next();
};
