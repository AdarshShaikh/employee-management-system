'use client';

import { Download, Plus, Trash2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Navbar } from '@/components/layout/Navbar';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { Sidebar } from '@/components/layout/Sidebar';
import { ConfirmModal } from '@/components/modals/ConfirmModal';
import { EmployeeModal } from '@/components/modals/EmployeeModal';
import { DataTable } from '@/components/table/DataTable';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input, Select } from '@/components/ui/Input';
import { SkeletonRows } from '@/components/ui/Skeleton';
import { useAppDispatch, useAppSelector } from '@/context/hooks';
import { fetchEmployees, fetchStats, setQuery } from '@/context/slices/employeeSlice';
import { employeeService } from '@/services/employees';
import type { Employee } from '@/types';
import { useDebounce } from '@/hooks/useDebounce';

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const { items, meta, loading, query, stats } = useAppSelector((state) => state.employees);
  const user = useAppSelector((state) => state.auth.user);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [editing, setEditing] = useState<Employee | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Employee | null>(null);
  const debouncedSearch = useDebounce(search);
  const canManage = user?.role === 'admin';

  const currentQuery = useMemo(() => ({ ...query, search: debouncedSearch }), [debouncedSearch, query]);

  useEffect(() => {
    dispatch(fetchEmployees(currentQuery));
    dispatch(fetchStats());
  }, [currentQuery, dispatch]);

  const updateQuery = (patch: Record<string, any>) => dispatch(setQuery({ ...patch, page: patch.page || 1 }));

  const submitEmployee = async (formData: FormData) => {
    try {
      if (editing) await employeeService.update(editing._id, formData);
      else await employeeService.create(formData);
      toast.success(editing ? 'Employee updated' : 'Employee created');
      setModalOpen(false);
      setEditing(null);
      dispatch(fetchEmployees(currentQuery));
      dispatch(fetchStats());
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Save failed');
    }
  };

  const deleteEmployee = async () => {
    if (!deleteTarget) return;
    await employeeService.remove(deleteTarget._id);
    toast.success('Employee deleted');
    setDeleteTarget(null);
    dispatch(fetchEmployees(currentQuery));
    dispatch(fetchStats());
  };

  const bulkDelete = async () => {
    if (!selected.length) return;
    await employeeService.bulkRemove(selected);
    toast.success('Selected employees deleted');
    setSelected([]);
    dispatch(fetchEmployees(currentQuery));
    dispatch(fetchStats());
  };

  const exportCsv = async () => {
    const { data } = await employeeService.exportCsv();
    const url = URL.createObjectURL(data);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'employees.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const sort = (field: 'createdAt' | 'salary' | 'name') => {
    updateQuery({ sortBy: field, sortOrder: query.sortBy === field && query.sortOrder === 'desc' ? 'asc' : 'desc' });
  };

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="min-w-0 flex-1">
          <Navbar />
          <div className="space-y-6 p-4 lg:p-8">
            <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {[
                ['Employees', stats?.summary?.totalEmployees || 0],
                ['Active', stats?.summary?.activeEmployees || 0],
                ['Average salary', `$${Math.round(stats?.summary?.avgSalary || 0).toLocaleString()}`],
                ['Payroll', `$${Math.round(stats?.summary?.payroll || 0).toLocaleString()}`]
              ].map(([label, value]) => (
                <Card key={label as string}>
                  <p className="text-sm text-slate-500 dark:text-zinc-400">{label}</p>
                  <p className="mt-2 text-3xl font-bold">{value}</p>
                </Card>
              ))}
            </section>

            <Card>
              <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="text-xl font-semibold">Employees</h2>
                  <p className="text-sm text-slate-500 dark:text-zinc-400">Search, filter, sort, export, and manage team records.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="secondary" onClick={exportCsv}><Download className="h-4 w-4" /> CSV</Button>
                  {canManage && selected.length > 0 && <Button variant="danger" onClick={bulkDelete}><Trash2 className="h-4 w-4" /> Bulk delete</Button>}
                  {canManage && <Button onClick={() => { setEditing(null); setModalOpen(true); }}><Plus className="h-4 w-4" /> New employee</Button>}
                </div>
              </div>

              <div className="mb-5 grid gap-3 md:grid-cols-4">
                <Input placeholder="Search name or email" value={search} onChange={(event) => setSearch(event.target.value)} />
                <Input placeholder="Department" value={query.department || ''} onChange={(event) => updateQuery({ department: event.target.value })} />
                <Select value={query.status || ''} onChange={(event) => updateQuery({ status: event.target.value })}>
                  <option value="">All statuses</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="on_leave">On leave</option>
                </Select>
                <Select value={query.limit || 10} onChange={(event) => updateQuery({ limit: Number(event.target.value) })}>
                  <option value="10">10 per page</option>
                  <option value="25">25 per page</option>
                  <option value="50">50 per page</option>
                </Select>
              </div>

              {loading ? (
                <SkeletonRows />
              ) : (
                <DataTable
                  rows={items}
                  selected={selected}
                  onSelect={(id) => setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))}
                  onEdit={(employee) => { setEditing(employee); setModalOpen(true); }}
                  onDelete={setDeleteTarget}
                  onSort={sort}
                  sortBy={query.sortBy}
                  sortOrder={query.sortOrder}
                  canManage={canManage}
                />
              )}

              <div className="mt-5 flex items-center justify-between text-sm">
                <span>Page {meta.page} of {meta.totalPages} • {meta.total} records</span>
                <div className="flex gap-2">
                  <Button variant="secondary" disabled={meta.page <= 1} onClick={() => updateQuery({ page: meta.page - 1 })}>Previous</Button>
                  <Button variant="secondary" disabled={meta.page >= meta.totalPages} onClick={() => updateQuery({ page: meta.page + 1 })}>Next</Button>
                </div>
              </div>
            </Card>
          </div>
        </main>
      </div>

      <EmployeeModal open={modalOpen} employee={editing} onClose={() => setModalOpen(false)} onSubmit={submitEmployee} />
      <ConfirmModal open={Boolean(deleteTarget)} title="Delete employee" body="This action permanently removes the employee record." onCancel={() => setDeleteTarget(null)} onConfirm={deleteEmployee} />
    </ProtectedRoute>
  );
}
