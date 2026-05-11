import { api } from './api';
import type { ApiResponse, Employee } from '@/types';

export type EmployeeQuery = {
  page?: number;
  limit?: number;
  search?: string;
  department?: string;
  status?: string;
  sortBy?: string;
  sortOrder?: string;
};

export const employeeService = {
  list: (params: EmployeeQuery) => api.get<ApiResponse<Employee[]>>('/employees', { params }),
  stats: () => api.get<ApiResponse<any>>('/employees/stats'),
  create: (payload: FormData) => api.post<ApiResponse<Employee>>('/employees', payload),
  update: (id: string, payload: FormData) => api.patch<ApiResponse<Employee>>(`/employees/${id}`, payload),
  remove: (id: string) => api.delete<ApiResponse<null>>(`/employees/${id}`),
  bulkRemove: (ids: string[]) => api.delete<ApiResponse<{ deletedCount: number }>>('/employees/bulk', { data: { ids } }),
  exportCsv: () => api.get('/employees/export', { responseType: 'blob' })
};
