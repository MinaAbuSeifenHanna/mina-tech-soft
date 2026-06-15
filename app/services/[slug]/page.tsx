import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { Section, SectionHeader } from "@/components/section";
import { services } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return {
    title: service?.title ?? "Service",
    description: service?.description
  };
}

export default async function ServiceDetailsPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const Icon = service.icon;

  return (
    <>
      <section className="bg-premium-radial pt-36">
        <div className="container-shell grid gap-10 pb-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="mb-6 grid h-16 w-16 place-items-center rounded-3xl bg-cyanGlow/12 text-cyanGlow">
              <Icon className="h-8 w-8" />
            </div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-cyanGlow">Service Details</p>
            <h1 className="text-balance text-4xl font-semibold text-white md:text-7xl">{service.title}</h1>
            <p className="mt-6 text-lg leading-9 text-slate-300">{service.description}</p>
            <div className="mt-8">
              <ButtonLink href="/contact">Request this service</ButtonLink>
            </div>
          </div>
          <div className="gradient-border glass rounded-[32px] p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {service.features.map((feature) => (
                <div key={feature} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-slate-200">
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section>
        <div className="container-shell grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow="Technologies" title="Built with dependable modern tools" />
            <div className="flex flex-wrap gap-3">
              {service.technologies.map((tech) => (
                <span key={tech} className="rounded-full border border-cyanGlow/25 bg-cyanGlow/8 px-4 py-2 text-sm text-cyan-100">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div>
            <SectionHeader eyebrow="Benefits" title="Business value from day one" />
            <div className="grid gap-3">
              {service.benefits.map((benefit) => (
                <div key={benefit} className="glass rounded-2xl p-4 text-sm text-slate-200">{benefit}</div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-white/[0.025]">
        <div className="container-shell">
          <SectionHeader eyebrow="Process" title="A clear delivery path" />
          <div className="grid gap-4 md:grid-cols-5">
            {service.process.map((step, index) => (
              <div key={step} className="glass rounded-3xl p-5">
                <span className="text-sm font-semibold text-cyanGlow">0{index + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-white">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="container-shell">
          <SectionHeader eyebrow="Pricing" title="Packages designed around project scope" />
          <div className="grid gap-6 md:grid-cols-3">
            {service.packages.map((plan) => (
              <article key={plan.name} className="gradient-border glass rounded-3xl p-6">
                <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                <p className="mt-4 text-3xl font-semibold text-cyanGlow">{plan.price}</p>
                <p className="mt-4 text-sm leading-7 text-slate-400">{plan.details}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-white/[0.025]">
        <div className="container-shell">
          <SectionHeader eyebrow="FAQ" title="Common questions" />
          <div className="mx-auto grid max-w-3xl gap-4">
            {service.faqs.map(([question, answer]) => (
              <details key={question} className="glass rounded-2xl p-5">
                <summary className="cursor-pointer font-semibold text-white">{question}</summary>
                <p className="mt-4 text-sm leading-7 text-slate-400">{answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="/contact">Talk to Mina Tech Soft</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
