import { validationResult } from 'express-validator';
import { env } from '../config/env.js';
import { fail } from '../utils/apiResponse.js';
import { AppError } from '../utils/AppError.js';
import { logger } from '../utils/logger.js';

export const validate = (rules) => [
  ...rules,
  (req, _res, next) => {
    const result = validationResult(req);
    if (result.isEmpty()) return next();
    next(new AppError('Validation failed', 422, result.array()));
  }
];

export const notFound = (req, _res, next) => next(new AppError(`Route not found: ${req.originalUrl}`, 404));

export const errorHandler = (err, _req, res, _next) => {
  const statusCode = err.statusCode || (err.name === 'CastError' ? 404 : 500);
  const message = statusCode === 500 ? 'Internal server error' : err.message;

  if (statusCode >= 500) logger.error(err);

  return fail(res, {
    statusCode,
    message,
    errors: env.nodeEnv === 'production' && statusCode === 500 ? null : err.errors || err.stack
  });
};
