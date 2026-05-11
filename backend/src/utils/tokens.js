import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const signAccessToken = (user) =>
  jwt.sign({ sub: user.id, role: user.role }, env.accessSecret, { expiresIn: env.accessExpiresIn });

export const signRefreshToken = (user) =>
  jwt.sign({ sub: user.id, tokenVersion: user.tokenVersion }, env.refreshSecret, {
    expiresIn: env.refreshExpiresIn
  });

export const verifyAccessToken = (token) => jwt.verify(token, env.accessSecret);
export const verifyRefreshToken = (token) => jwt.verify(token, env.refreshSecret);
