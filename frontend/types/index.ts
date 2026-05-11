export type Role = 'admin' | 'user';

export type User = {
  _id: string;
  name: string;
  email: string;
  role: Role;
};

export type EmployeeStatus = 'active' | 'inactive' | 'on_leave';

export type Employee = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  salary: number;
  status: EmployeeStatus;
  profileImage?: string | null;
  createdBy?: User;
  createdAt: string;
};

export type PaginatedMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
  meta?: PaginatedMeta;
};
