'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { Employee } from '@/types';
import { Button } from '../ui/Button';
import { Input, Select } from '../ui/Input';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  department: z.string().min(2),
  position: z.string().min(2),
  salary: z.coerce.number().min(0),
  status: z.enum(['active', 'inactive', 'on_leave']),
  profileImage: z.any().optional()
});

export type EmployeeFormValues = z.infer<typeof schema>;

export function EmployeeForm({ employee, onSubmit, onCancel }: { employee?: Employee | null; onSubmit: (formData: FormData) => void; onCancel: () => void }) {
  const { register, handleSubmit, formState: { errors } } = useForm<EmployeeFormValues>({
    resolver: zodResolver(schema),
    defaultValues: employee
      ? { ...employee, status: employee.status }
      : { name: '', email: '', phone: '', department: '', position: '', salary: 0, status: 'active' }
  });

  const submit = (values: EmployeeFormValues) => {
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => {
      if (key === 'profileImage') {
        const file = (value as FileList)?.[0];
        if (file) formData.append(key, file);
      } else {
        formData.append(key, String(value));
      }
    });
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Input label="Name" {...register('name')} error={errors.name?.message} />
        <Input label="Email" type="email" {...register('email')} error={errors.email?.message} />
        <Input label="Phone" {...register('phone')} error={errors.phone?.message} />
        <Input label="Department" {...register('department')} error={errors.department?.message} />
        <Input label="Position" {...register('position')} error={errors.position?.message} />
        <Input label="Salary" type="number" {...register('salary')} error={errors.salary?.message} />
        <Select label="Status" {...register('status')} error={errors.status?.message}>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="on_leave">On leave</option>
        </Select>
        <Input label="Profile image" type="file" accept="image/*" {...register('profileImage')} />
      </div>
      <div className="flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button>{employee ? 'Update employee' : 'Create employee'}</Button>
      </div>
    </form>
  );
}
