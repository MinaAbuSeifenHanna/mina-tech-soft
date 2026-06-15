import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { HeroMockup } from "@/components/hero-mockup";
import { ProjectGrid } from "@/components/project-grid";
import { Section, SectionHeader } from "@/components/section";
import { ServiceCard } from "@/components/service-card";
import { StatsRow } from "@/components/stats-row";
import { TechStack } from "@/components/tech-stack";
import { TestimonialsSlider } from "@/components/testimonials-slider";
import { courses, services, whatsappUrl, whyChooseUs } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-premium-radial pt-32 md:pt-40">
        <div className="container-shell grid min-h-[calc(100vh-80px)] items-center gap-12 pb-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyanGlow/25 bg-cyanGlow/8 px-4 py-2 text-sm text-cyan-100">
              <span className="h-2 w-2 rounded-full bg-mint" />
              Premium software, apps, systems, and training
            </div>
            <h1 className="text-balance text-5xl font-semibold tracking-tight text-white md:text-7xl">
              Build Your Digital Future With Mina Tech Soft
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-300">
              Professional Web Applications, Mobile Apps, Management Systems, and Technical Training Solutions.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="/work">View Our Work</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Contact Us
              </ButtonLink>
            </div>
            <div className="mt-10 grid max-w-xl gap-3 text-sm text-slate-300 sm:grid-cols-3">
              {["Fast delivery", "Premium UI", "Scalable systems"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-mint" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <HeroMockup />
        </div>
      </section>

      <Section id="services">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Services"
            title="Digital products built with business clarity"
            text="From first brand website to internal enterprise platform, Mina Tech Soft blends engineering, design, and practical operations thinking."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-white/[0.025]">
        <div className="container-shell">
          <SectionHeader eyebrow="Featured Work" title="Portfolio highlights with real product range" />
          <ProjectGrid limit={4} />
          <div className="mt-10 text-center">
            <ButtonLink href="/work" variant="secondary">
              Explore full portfolio
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section>
        <div className="container-shell">
          <SectionHeader eyebrow="Why Mina Tech Soft" title="Premium execution without losing practical focus" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="glass rounded-3xl p-6">
                  <Icon className="mb-5 h-7 w-7 text-cyanGlow" />
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
                </article>
              );
            })}
          </div>
          <div className="mt-8">
            <StatsRow />
          </div>
        </div>
      </Section>

      <Section className="bg-white/[0.025]">
        <div className="container-shell">
          <SectionHeader eyebrow="Technologies" title="Modern stack, selected for real delivery" />
          <TechStack />
        </div>
      </Section>

      <Section>
        <div className="container-shell">
          <SectionHeader
            eyebrow="Courses & Training"
            title="Training programs that produce portfolio-ready builders"
            text="Structured courses and internships for students who want to move from theory into practical software work."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {courses.map((course) => (
              <article key={course.title} className="glass rounded-3xl p-6">
                <h3 className="text-xl font-semibold text-white">{course.title}</h3>
                <p className="mt-2 text-sm text-cyanGlow">{course.duration} . {course.level}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {course.topics.slice(0, 4).map((topic) => (
                    <span key={topic} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{topic}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="/courses">View training programs</ButtonLink>
          </div>
        </div>
      </Section>

      <Section className="bg-white/[0.025]">
        <div className="container-shell">
          <SectionHeader eyebrow="Testimonials" title="Trusted by clients and learners" />
          <TestimonialsSlider />
        </div>
      </Section>

      <section className="py-20">
        <div className="container-shell">
          <div className="gradient-border glass overflow-hidden rounded-[32px] p-8 md:p-12">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-cyanGlow">Start now</p>
                <h2 className="text-balance text-3xl font-semibold text-white md:text-5xl">Ready to build your next digital product?</h2>
                <p className="mt-4 max-w-2xl text-slate-300">
                  Send a message and get a clear path for your website, app, management system, or training program.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cyanGlow px-6 text-sm font-bold text-ink shadow-glow">
                  WhatsApp Us <ArrowRight className="h-4 w-4" />
                </a>
                <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 px-6 text-sm font-semibold text-white">
                  Contact Page
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
