"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/section";
import { StatsRow } from "@/components/stats-row";
import { aboutTimeline, expertiseCards } from "@/lib/data";
import { ArrowRight, Calendar, CheckCircle2, Award } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function AboutClient() {
  const { language, t } = useLanguage();

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.5, ease: "easeOut" as const }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-premium-radial pt-32 pb-16 md:pt-40 md:pb-24 border-b border-slate-200/60">
        <div className="container-shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#19CFFC]/30 bg-[#19CFFC]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#19CFFC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#19CFFC] animate-pulse" />
              <span>Founder & Lead Engineer</span>
            </div>

            <h1 className="text-balance text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl lg:text-7xl">
              Mina AbuSeifen <span className="text-[#19CFFC]">Hanna</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600">
              Founder of <span className="font-bold text-slate-900">Mina Tech Soft</span> and <span className="font-bold text-slate-900">Tech Spot for Training & Courses</span>. Senior Backend & Flutter Developer building high-performance web platforms, enterprise systems, and mobile applications.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {["Faculty of Computers & Information", "ITI Graduate", "Senior Developer", "Technical Instructor"].map((pills) => (
                <div key={pills} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 shadow-sm">
                  <CheckCircle2 className="h-4 w-4 text-[#19CFFC] shrink-0" />
                  <span>{pills}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://wa.me/201020738214"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#19CFFC] px-6 text-sm font-bold text-slate-950 shadow-glow transition hover:bg-[#0fbbe5]"
              >
                <span>{t("btn.whatsapp")}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </a>
            </div>
          </motion.div>

          {/* Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="relative justify-self-center lg:justify-self-end w-full max-w-sm"
          >
            <div className="rounded-[32px] border border-slate-200 bg-white p-3.5 shadow-card-hover">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-slate-100 bg-slate-100">
                <Image
                  src="/assets/myphoto.jpg"
                  alt="Mina AbuSeifen Hanna"
                  fill
                  sizes="(min-width: 1024px) 30vw, 80vw"
                  className="object-cover object-center"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-bold backdrop-blur-md border border-white/20 text-[#19CFFC]">
                    Senior Developer & Instructor
                  </div>
                  <p className="mt-1 text-[11px] font-semibold tracking-wide text-slate-200 uppercase">Egypt • Global Remote</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Expertise Sections */}
      <Section className="bg-white">
        <div className="container-shell">
          <motion.div {...fadeInUp}>
            <SectionHeader eyebrow="Expertise" title="Professional Focus Areas" text="A hybrid skillset spanning large-scale system engineering, mobile platforms, and technical instruction." />
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {expertiseCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card hover:border-[#19CFFC]/60 hover:shadow-card-hover transition-all"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#19CFFC]/15 text-[#19CFFC]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{card.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Timeline Section */}
      <Section className="bg-slate-50 border-t border-slate-200/60">
        <div className="container-shell">
          <motion.div {...fadeInUp}>
            <SectionHeader eyebrow="Timeline" title="My Professional Journey" text="Key milestones across software engineering, teaching, and product leadership." />
          </motion.div>

          <div className="mx-auto max-w-3xl relative mt-10">
            <div className="absolute left-[21px] rtl:right-[21px] rtl:left-auto top-4 bottom-4 w-0.5 bg-slate-200" />
            <div className="grid gap-6">
              {aboutTimeline.map((item, index) => (
                <div key={item} className="grid grid-cols-[44px_1fr] gap-4 items-start">
                  <div className="relative z-10 flex justify-center items-center">
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-sm font-extrabold text-[#19CFFC] shadow-sm">
                      {index + 1}
                    </span>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                    <div className="flex items-center gap-2 mb-1.5 text-xs font-bold text-[#19CFFC] uppercase tracking-wider">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Milestone {index + 1}</span>
                    </div>
                    <p className="text-sm font-semibold leading-relaxed text-slate-800">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Stats Section */}
      <Section className="bg-white">
        <div className="container-shell">
          <motion.div {...fadeInUp}>
            <SectionHeader eyebrow="Stats & Impact" title="Numbers That Define Progress" text="A summary of delivered commercial projects, student impact, and service focus." />
          </motion.div>
          <StatsRow />
        </div>
      </Section>
    </>
  );
}
