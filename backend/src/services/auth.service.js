import { User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/tokens.js';

const tokenPayload = (user) => ({
  user,
  accessToken: signAccessToken(user),
  refreshToken: signRefreshToken(user)
});

export const registerUser = async (payload) => {
  const existing = await User.findOne({ email: payload.email });
  if (existing) throw new AppError('Email is already registered', 409);
  const user = await User.create(payload);
  return tokenPayload(user);
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) throw new AppError('Invalid email or password', 401);
  return tokenPayload(user);
};

export const refreshSession = async (refreshToken) => {
  if (!refreshToken) throw new AppError('Refresh token required', 401);
  const payload = verifyRefreshToken(refreshToken);
  const user = await User.findById(payload.sub);
  if (!user || user.tokenVersion !== payload.tokenVersion) throw new AppError('Invalid refresh token', 401);
  return tokenPayload(user);
};

export const logoutUser = async (userId) => {
  await User.findByIdAndUpdate(userId, { $inc: { tokenVersion: 1 } });
};
