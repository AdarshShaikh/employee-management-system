'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { z } from 'zod';
import { useAppDispatch, useAppSelector } from '@/context/hooks';
import { login, register } from '@/context/slices/authSlice';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Input, Select } from '../ui/Input';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

const registerSchema = loginSchema.extend({
  name: z.string().min(2),
  role: z.enum(['admin', 'user'])
});

export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const schema = mode === 'login' ? loginSchema : registerSchema;
  const dispatch = useAppDispatch();
  const router = useRouter();
  const loading = useAppSelector((state) => state.auth.loading);
  const { register: formRegister, handleSubmit, formState: { errors } } = useForm<any>({
    resolver: zodResolver(schema),
    defaultValues: { role: 'admin' }
  });

  const onSubmit = async (values: any) => {
    try {
      if (mode === 'login') await dispatch(login(values)).unwrap();
      else await dispatch(register(values)).unwrap();
      toast.success(mode === 'login' ? 'Welcome back' : 'Workspace created');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Authentication failed');
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-4 dark:bg-zinc-950">
      <Card className="w-full max-w-md">
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">PeopleOps</p>
          <h1 className="mt-2 text-2xl font-bold">{mode === 'login' ? 'Sign in' : 'Create account'}</h1>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
          {mode === 'register' && <Input label="Name" {...formRegister('name')} error={errors.name?.message as string} />}
          <Input label="Email" type="email" {...formRegister('email')} error={errors.email?.message as string} />
          <Input label="Password" type="password" {...formRegister('password')} error={errors.password?.message as string} />
          {mode === 'register' && (
            <Select label="Role" {...formRegister('role')} error={errors.role?.message as string}>
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </Select>
          )}
          <Button disabled={loading}>{loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Register'}</Button>
        </form>
        <p className="mt-5 text-sm text-slate-500 dark:text-zinc-400">
          {mode === 'login' ? 'Need an account?' : 'Already registered?'}{' '}
          <Link className="font-semibold text-brand" href={mode === 'login' ? '/register' : '/login'}>
            {mode === 'login' ? 'Register' : 'Login'}
          </Link>
        </p>
      </Card>
    </main>
  );
}
