import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { services } from "@/lib/data";

type Service = (typeof services)[number];

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <Link
      href={`/services/${service.slug}`}
      className="gradient-border glass group flex h-full flex-col rounded-3xl p-6 transition duration-300 hover:-translate-y-2 hover:shadow-glow"
    >
      <div className="mb-6 grid h-13 w-13 place-items-center rounded-2xl bg-cyanGlow/12 text-cyanGlow">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-semibold text-white">{service.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">{service.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {service.features.slice(0, 4).map((feature) => (
          <span key={feature} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
            {feature}
          </span>
        ))}
      </div>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyanGlow">
        Explore service <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
