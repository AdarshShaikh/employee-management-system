'use client';

import { BarChart3, BriefcaseBusiness, Users } from 'lucide-react';

export function Sidebar() {
  const items = [
    { label: 'Dashboard', icon: BarChart3 },
    { label: 'Employees', icon: Users },
    { label: 'Departments', icon: BriefcaseBusiness }
  ];

  return (
    <aside className="hidden w-64 border-r border-slate-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950 lg:block">
      <div className="mb-8 text-xl font-bold text-brand">PeopleOps</div>
      <nav className="space-y-1">
        {items.map((item) => (
          <button key={item.label} className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm font-medium hover:bg-slate-100 dark:hover:bg-zinc-900">
            <item.icon className="h-4 w-4" />
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
