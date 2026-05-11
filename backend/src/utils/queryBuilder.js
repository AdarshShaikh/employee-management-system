export const buildEmployeeQuery = (query) => {
  const { search, department, status } = query;
  const filter = {};

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } }
    ];
  }

  if (department) filter.department = department;
  if (status) filter.status = status;

  const page = Math.max(Number(query.page || 1), 1);
  const limit = Math.min(Math.max(Number(query.limit || 10), 1), 100);
  const skip = (page - 1) * limit;
  const allowedSort = ['createdAt', 'salary', 'name'];
  const sortBy = allowedSort.includes(query.sortBy) ? query.sortBy : 'createdAt';
  const sortOrder = query.sortOrder === 'asc' ? 1 : -1;

  return { filter, page, limit, skip, sort: { [sortBy]: sortOrder } };
};
