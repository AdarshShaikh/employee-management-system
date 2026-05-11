import { body, param, query } from 'express-validator';

export const employeeIdRule = [param('id').isMongoId()];

export const employeeListRules = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('sortBy').optional().isIn(['createdAt', 'salary', 'name']),
  query('sortOrder').optional().isIn(['asc', 'desc']),
  query('status').optional().isIn(['active', 'inactive', 'on_leave'])
];

const employeeBody = [
  body('name').trim().isLength({ min: 2, max: 120 }),
  body('email').isEmail().normalizeEmail(),
  body('phone').trim().isLength({ min: 7, max: 30 }),
  body('department').trim().isLength({ min: 2, max: 80 }),
  body('position').trim().isLength({ min: 2, max: 80 }),
  body('salary').isFloat({ min: 0 }),
  body('status').optional().isIn(['active', 'inactive', 'on_leave'])
];

export const createEmployeeRules = employeeBody;
export const updateEmployeeRules = employeeBody.map((rule) => rule.optional());
