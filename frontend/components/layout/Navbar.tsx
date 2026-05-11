'use client';

import { LogOut, Moon, Sun } from 'lucide-react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from '@/context/hooks';
import { logout } from '@/context/slices/authSlice';
import { useTheme } from '@/context/ThemeProvider';
import { Button } from '../ui/Button';

export function Navbar() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);
  const { dark, toggle } = useTheme();

  const handleLogout = async () => {
    await dispatch(logout());
    toast.success('Signed out');
    router.push('/login');
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90 lg:px-8">
      <div>
        <p className="text-sm text-slate-500 dark:text-zinc-400">Employee Management System</p>
        <h1 className="font-semibold">HR Dashboard</h1>
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden text-sm text-slate-600 dark:text-zinc-300 sm:inline">{user?.name} ({user?.role})</span>
        <Button variant="ghost" onClick={toggle} aria-label="Toggle theme">{dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</Button>
        <Button variant="secondary" onClick={handleLogout}><LogOut className="h-4 w-4" /> Logout</Button>
      </div>
    </header>
  );
}
