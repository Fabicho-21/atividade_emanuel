import type { ReactNode } from "react";

interface DashboardCardProps {
  value: string;
  label: string;
  description: string;
  accent?: string;
}

export function DashboardCard({
  value,
  label,
  description,
  accent = "bg-slate-600",
}: DashboardCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/60 ring-1 ring-slate-100 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none dark:ring-zinc-800">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-zinc-400">
            {label}
          </p>
          <p className="mt-3 text-3xl font-semibold text-slate-950 dark:text-zinc-50">
            {value}
          </p>
        </div>
        <span className={`inline-flex h-12 w-12 items-center justify-center rounded-3xl ${accent} text-white`}>
          ✓
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-zinc-400">{description}</p>
    </div>
  );
}
