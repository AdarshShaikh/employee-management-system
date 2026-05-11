'use client';

import type { Employee } from '@/types';
import { EmployeeForm } from '../forms/EmployeeForm';

export function EmployeeModal({ open, employee, onClose, onSubmit }: { open: boolean; employee?: Employee | null; onClose: () => void; onSubmit: (formData: FormData) => void }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-lg bg-white p-6 shadow-soft dark:bg-zinc-900">
        <div className="mb-5">
          <h2 className="text-xl font-semibold">{employee ? 'Edit employee' : 'Create employee'}</h2>
        </div>
        <EmployeeForm employee={employee} onCancel={onClose} onSubmit={onSubmit} />
      </div>
    </div>
  );
}
