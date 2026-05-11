import { success } from '../utils/apiResponse.js';
import * as service from '../services/employee.service.js';
import { Employee } from '../models/Employee.js';

const csvEscape = (value) => {
  const text = value === null || value === undefined ? '' : String(value);
  return `"${text.replace(/"/g, '""')}"`;
};

export const create = async (req, res, next) => {
  try {
    const profileImage = req.file ? `/uploads/${req.file.filename}` : undefined;
    const employee = await service.createEmployee({ ...req.body, profileImage }, req.user.id);
    success(res, { statusCode: 201, message: 'Employee created', data: employee });
  } catch (error) {
    next(error);
  }
};

export const list = async (req, res, next) => {
  try {
    const { items, meta } = await service.listEmployees(req.query);
    success(res, { message: 'Employees loaded', data: items, meta });
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req, res, next) => {
  try {
    success(res, { message: 'Employee loaded', data: await service.getEmployeeById(req.params.id) });
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const profileImage = req.file ? `/uploads/${req.file.filename}` : undefined;
    const employee = await service.updateEmployee(req.params.id, { ...req.body, profileImage }, req.user.id);
    success(res, { message: 'Employee updated', data: employee });
  } catch (error) {
    next(error);
  }
};

export const remove = async (req, res, next) => {
  try {
    await service.deleteEmployees([req.params.id], req.user.id);
    success(res, { message: 'Employee deleted' });
  } catch (error) {
    next(error);
  }
};

export const bulkRemove = async (req, res, next) => {
  try {
    const deletedCount = await service.deleteEmployees(req.body.ids, req.user.id);
    success(res, { message: 'Employees deleted', data: { deletedCount } });
  } catch (error) {
    next(error);
  }
};

export const stats = async (_req, res, next) => {
  try {
    success(res, { message: 'Dashboard statistics loaded', data: await service.dashboardStats() });
  } catch (error) {
    next(error);
  }
};

export const exportCsv = async (_req, res, next) => {
  try {
    const rows = await Employee.find().lean();
    const fields = ['name', 'email', 'phone', 'department', 'position', 'salary', 'status', 'createdAt'];
    const csv = [fields.join(','), ...rows.map((row) => fields.map((field) => csvEscape(row[field])).join(','))].join('\n');
    res.header('Content-Type', 'text/csv');
    res.attachment('employees.csv');
    res.send(csv);
  } catch (error) {
    next(error);
  }
};
