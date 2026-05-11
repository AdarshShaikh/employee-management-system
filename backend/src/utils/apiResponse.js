export const success = (res, { statusCode = 200, message = 'Success', data = null, meta = null }) =>
  res.status(statusCode).json({ success: true, message, data, meta });

export const fail = (res, { statusCode = 400, message = 'Request failed', errors = null }) =>
  res.status(statusCode).json({ success: false, message, errors });
