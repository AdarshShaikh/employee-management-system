'use client';

import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { authService, type Session } from '@/services/auth';
import type { User } from '@/types';

type AuthState = { user: User | null; loading: boolean; initialized: boolean };

const persistSession = (session: Session) => {
  localStorage.setItem('accessToken', session.accessToken);
  localStorage.setItem('refreshToken', session.refreshToken);
};

export const login = createAsyncThunk('auth/login', async (payload: { email: string; password: string }) => {
  const { data } = await authService.login(payload);
  persistSession(data.data);
  return data.data.user;
});

export const register = createAsyncThunk('auth/register', async (payload: { name: string; email: string; password: string; role?: string }) => {
  const { data } = await authService.register(payload);
  persistSession(data.data);
  return data.data.user;
});

export const loadProfile = createAsyncThunk('auth/profile', async () => {
  const { data } = await authService.profile();
  return data.data;
});

export const logout = createAsyncThunk('auth/logout', async () => {
  await authService.logout().catch(() => null);
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, loading: false, initialized: false } as AuthState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.initialized = true;
        state.user = action.payload;
      })
      .addCase(login.rejected, (state) => {
        state.loading = false;
      })
      .addCase(register.pending, (state) => {
        state.loading = true;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.initialized = true;
        state.user = action.payload;
      })
      .addCase(register.rejected, (state) => {
        state.loading = false;
      })
      .addCase(loadProfile.fulfilled, (state, action) => {
        state.initialized = true;
        state.user = action.payload;
      })
      .addCase(loadProfile.rejected, (state) => {
        state.initialized = true;
        state.user = null;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.initialized = true;
      });
  }
});

export default authSlice.reducer;
