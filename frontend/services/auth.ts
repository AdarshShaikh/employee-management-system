import { api } from './api';
import type { ApiResponse, User } from '@/types';

export type Session = { user: User; accessToken: string; refreshToken: string };

export const authService = {
  register: (payload: { name: string; email: string; password: string; role?: string }) =>
    api.post<ApiResponse<Session>>('/auth/register', payload),
  login: (payload: { email: string; password: string }) => api.post<ApiResponse<Session>>('/auth/login', payload),
  profile: () => api.get<ApiResponse<User>>('/auth/profile'),
  logout: () => api.post<ApiResponse<null>>('/auth/logout')
};
