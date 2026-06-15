import type { Metadata } from "next";
import { ProjectGrid } from "@/components/project-grid";
import { Section, SectionHeader } from "@/components/section";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Portfolio showcase for Mina Tech Soft web, mobile, and management system projects."
};

export default function WorkPage() {
  return (
    <>
      <section className="bg-premium-radial pt-36">
        <div className="container-shell pb-20 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-cyanGlow">Our Work</p>
          <h1 className="mx-auto max-w-4xl text-balance text-4xl font-semibold text-white md:text-7xl">
            Portfolio across web, mobile, and enterprise systems
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-slate-300">
            A curated showcase of business platforms, public websites, mobile apps, and operational tools.
          </p>
        </div>
      </section>
      <Section>
        <div className="container-shell">
          <SectionHeader title="Filter by project category" />
          <ProjectGrid />
        </div>
      </Section>
    </>
  );
}
