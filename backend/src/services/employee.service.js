import { Employee } from '../models/Employee.js';
import { ActivityLog } from '../models/ActivityLog.js';
import { AppError } from '../utils/AppError.js';
import { buildEmployeeQuery } from '../utils/queryBuilder.js';

const log = (user, action, entityId, metadata = {}) =>
  ActivityLog.create({ user, action, entity: 'Employee', entityId, metadata });

export const createEmployee = async (payload, userId) => {
  const employee = await Employee.create({ ...payload, createdBy: userId });
  await log(userId, 'employee.created', employee._id, { name: employee.name });
  return employee;
};

export const listEmployees = async (query) => {
  const { filter, page, limit, skip, sort } = buildEmployeeQuery(query);
  const [items, total] = await Promise.all([
    Employee.find(filter).populate('createdBy', 'name email role').sort(sort).skip(skip).limit(limit),
    Employee.countDocuments(filter)
  ]);
  return { items, meta: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 } };
};

export const getEmployeeById = async (id) => {
  const employee = await Employee.findById(id).populate('createdBy', 'name email role');
  if (!employee) throw new AppError('Employee not found', 404);
  return employee;
};

export const updateEmployee = async (id, payload, userId) => {
  const employee = await Employee.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
  if (!employee) throw new AppError('Employee not found', 404);
  await log(userId, 'employee.updated', employee._id);
  return employee;
};

export const deleteEmployees = async (ids, userId) => {
  const result = await Employee.deleteMany({ _id: { $in: ids } });
  await log(userId, 'employee.deleted', null, { ids, deletedCount: result.deletedCount });
  return result.deletedCount;
};

export const dashboardStats = async () => {
  const [summary, departmentBreakdown, recentActivity] = await Promise.all([
    Employee.aggregate([
      {
        $group: {
          _id: null,
          totalEmployees: { $sum: 1 },
          activeEmployees: { $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] } },
          avgSalary: { $avg: '$salary' },
          payroll: { $sum: '$salary' }
        }
      }
    ]),
    Employee.aggregate([{ $group: { _id: '$department', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    ActivityLog.find().populate('user', 'name email').sort({ createdAt: -1 }).limit(8)
  ]);

  return {
    summary: summary[0] || { totalEmployees: 0, activeEmployees: 0, avgSalary: 0, payroll: 0 },
    departmentBreakdown,
    recentActivity
  };
};
