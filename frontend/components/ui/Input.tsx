import { InputHTMLAttributes, SelectHTMLAttributes } from 'react';
import { clsx } from 'clsx';

type InputProps = InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string };

export function Input({ label, error, className, ...props }: InputProps) {
  return (
    <label className="grid gap-1.5 text-sm">
      {label && <span className="font-medium text-slate-700 dark:text-zinc-200">{label}</span>}
      <input
        className={clsx('h-11 rounded-md border border-slate-200 bg-white px-3 dark:border-zinc-800 dark:bg-zinc-900', className)}
        {...props}
      />
      {error && <span className="text-xs text-coral">{error}</span>}
    </label>
  );
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & { label?: string; error?: string };

export function Select({ label, error, className, children, ...props }: SelectProps) {
  return (
    <label className="grid gap-1.5 text-sm">
      {label && <span className="font-medium text-slate-700 dark:text-zinc-200">{label}</span>}
      <select className={clsx('h-11 rounded-md border border-slate-200 bg-white px-3 dark:border-zinc-800 dark:bg-zinc-900', className)} {...props}>
        {children}
      </select>
      {error && <span className="text-xs text-coral">{error}</span>}
    </label>
  );
}
