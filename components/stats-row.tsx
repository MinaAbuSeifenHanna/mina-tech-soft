import { stats } from "@/lib/data";

export function StatsRow() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <Icon className="mb-4 h-6 w-6 text-[#19CFFC]" />
            <div className="text-3xl font-extrabold text-slate-900">{stat.value}</div>
            <div className="mt-1 text-sm font-semibold text-slate-600">{stat.label}</div>
          </div>
        );
      })}
    </div>
  );
}
