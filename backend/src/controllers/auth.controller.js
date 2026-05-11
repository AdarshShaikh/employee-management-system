import { success } from '../utils/apiResponse.js';
import { loginUser, logoutUser, refreshSession, registerUser } from '../services/auth.service.js';
import { env } from '../config/env.js';

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: env.nodeEnv === 'production'
};

const sendSession = (res, statusCode, message, session) => {
  res.cookie('refreshToken', session.refreshToken, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 });
  res.cookie('accessToken', session.accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 });
  return success(res, { statusCode, message, data: session });
};

export const register = async (req, res, next) => {
  try {
    const session = await registerUser(req.body);
    sendSession(res, 201, 'Registration successful', session);
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const session = await loginUser(req.body);
    sendSession(res, 200, 'Login successful', session);
  } catch (error) {
    next(error);
  }
};

export const refresh = async (req, res, next) => {
  try {
    const session = await refreshSession(req.cookies?.refreshToken || req.body.refreshToken);
    sendSession(res, 200, 'Token refreshed', session);
  } catch (error) {
    next(error);
  }
};

export const profile = (req, res) => success(res, { message: 'Profile loaded', data: req.user });

export const logout = async (req, res, next) => {
  try {
    await logoutUser(req.user.id);
    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');
    success(res, { message: 'Logged out' });
  } catch (error) {
    next(error);
  }
};
