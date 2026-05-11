import { clsx } from 'clsx';

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={clsx('rounded-lg border border-slate-200 bg-white p-5 shadow-soft dark:border-zinc-800 dark:bg-zinc-900', className)}>{children}</div>;
}
