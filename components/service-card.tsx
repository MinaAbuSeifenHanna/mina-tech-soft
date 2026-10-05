import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { services } from "@/lib/data";

type Service = (typeof services)[number];

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#19CFFC]/60 hover:shadow-card-hover"
    >
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#19CFFC]/15 text-[#19CFFC] border border-[#19CFFC]/30 transition-transform duration-300 group-hover:scale-105">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#19CFFC] transition-colors">{service.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{service.description}</p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {service.features.slice(0, 4).map((feature) => (
          <span key={feature} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
            {feature}
          </span>
        ))}
      </div>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#19CFFC]">
        Explore service <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1 rtl:rotate-180" />
      </span>
    </Link>
  );
}
