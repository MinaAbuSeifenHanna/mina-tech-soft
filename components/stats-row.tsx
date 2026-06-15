import { stats } from "@/lib/data";

export function StatsRow() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="glass rounded-3xl p-6">
            <Icon className="mb-5 h-6 w-6 text-cyanGlow" />
            <div className="text-3xl font-semibold text-white">{stat.value}</div>
            <div className="mt-2 text-sm text-slate-400">{stat.label}</div>
          </div>
        );
      })}
    </div>
  );
}
