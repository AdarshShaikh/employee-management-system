'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/context/hooks';
import { loadProfile } from '@/context/slices/authSlice';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { user, initialized } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (localStorage.getItem('accessToken')) dispatch(loadProfile());
    else router.push('/login');
  }, [dispatch, router]);

  useEffect(() => {
    if (initialized && !user) router.push('/login');
  }, [initialized, router, user]);

  if (!initialized && !user) return <div className="grid min-h-screen place-items-center">Loading secure workspace...</div>;
  return <>{children}</>;
}
