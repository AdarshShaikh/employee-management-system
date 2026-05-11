'use client';

import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { employeeService, type EmployeeQuery } from '@/services/employees';
import type { Employee, PaginatedMeta } from '@/types';

type EmployeeState = {
  items: Employee[];
  meta: PaginatedMeta;
  stats: any;
  loading: boolean;
  query: EmployeeQuery;
};

const initialState: EmployeeState = {
  items: [],
  meta: { page: 1, limit: 10, total: 0, totalPages: 1 },
  stats: null,
  loading: false,
  query: { page: 1, limit: 10, sortBy: 'createdAt', sortOrder: 'desc' }
};

export const fetchEmployees = createAsyncThunk('employees/list', async (query: EmployeeQuery) => {
  const { data } = await employeeService.list(query);
  return data;
});

export const fetchStats = createAsyncThunk('employees/stats', async () => {
  const { data } = await employeeService.stats();
  return data.data;
});

const employeeSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    setQuery: (state, action) => {
      state.query = { ...state.query, ...action.payload };
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data;
        state.meta = action.payload.meta || initialState.meta;
      })
      .addCase(fetchStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      });
  }
});

export const { setQuery } = employeeSlice.actions;
export default employeeSlice.reducer;
