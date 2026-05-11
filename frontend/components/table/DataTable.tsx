'use client';

import { ChevronDown, ChevronUp, Pencil, Trash2 } from 'lucide-react';
import type { Employee } from '@/types';
import { Button } from '../ui/Button';

type Props = {
  rows: Employee[];
  selected: string[];
  onSelect: (id: string) => void;
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
  onSort: (field: 'createdAt' | 'salary' | 'name') => void;
  sortBy?: string;
  sortOrder?: string;
  canManage: boolean;
};

export function DataTable({ rows, selected, onSelect, onEdit, onDelete, onSort, sortBy, sortOrder, canManage }: Props) {
  const sortIcon = (field: string) => (sortBy === field && sortOrder === 'asc' ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />);

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[900px] text-left text-sm">
        <thead className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-zinc-800">
          <tr>
            <th className="py-3 pr-3"><span className="sr-only">Select</span></th>
            <th className="py-3 pr-3"><button className="flex items-center gap-1" onClick={() => onSort('name')}>Name {sortIcon('name')}</button></th>
            <th className="py-3 pr-3">Email</th>
            <th className="py-3 pr-3">Department</th>
            <th className="py-3 pr-3">Position</th>
            <th className="py-3 pr-3"><button className="flex items-center gap-1" onClick={() => onSort('salary')}>Salary {sortIcon('salary')}</button></th>
            <th className="py-3 pr-3">Status</th>
            <th className="py-3 pr-3"><button className="flex items-center gap-1" onClick={() => onSort('createdAt')}>Created {sortIcon('createdAt')}</button></th>
            {canManage && <th className="py-3 pr-3">Actions</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
          {rows.map((row) => (
            <tr key={row._id} className="hover:bg-slate-50 dark:hover:bg-zinc-950">
              <td className="py-3 pr-3"><input type="checkbox" checked={selected.includes(row._id)} onChange={() => onSelect(row._id)} /></td>
              <td className="py-3 pr-3 font-semibold">{row.name}</td>
              <td className="py-3 pr-3 text-slate-600 dark:text-zinc-300">{row.email}</td>
              <td className="py-3 pr-3">{row.department}</td>
              <td className="py-3 pr-3">{row.position}</td>
              <td className="py-3 pr-3">${row.salary.toLocaleString()}</td>
              <td className="py-3 pr-3"><span className="rounded-full bg-mint/10 px-2 py-1 text-xs font-semibold text-mint">{row.status.replace('_', ' ')}</span></td>
              <td className="py-3 pr-3">{new Date(row.createdAt).toLocaleDateString()}</td>
              {canManage && (
                <td className="flex gap-2 py-3 pr-3">
                  <Button variant="ghost" onClick={() => onEdit(row)} aria-label="Edit"><Pencil className="h-4 w-4" /></Button>
                  <Button variant="ghost" onClick={() => onDelete(row)} aria-label="Delete"><Trash2 className="h-4 w-4 text-coral" /></Button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
