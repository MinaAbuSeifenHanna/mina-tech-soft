import type { Metadata } from "next";
import { Section, SectionHeader } from "@/components/section";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description: "Website development, mobile app development, management systems, and technical training by Mina Tech Soft."
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-premium-radial pt-36">
        <div className="container-shell pb-20 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-cyanGlow">Services</p>
          <h1 className="mx-auto max-w-4xl text-balance text-4xl font-semibold text-white md:text-7xl">
            Software services for brands, teams, and learners
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-slate-300">
            Choose a focused digital service or combine web, mobile, systems, and training into one connected growth plan.
          </p>
        </div>
      </section>
      <Section>
        <div className="container-shell">
          <SectionHeader title="Explore the core Mina Tech Soft services" />
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
