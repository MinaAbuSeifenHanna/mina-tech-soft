"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/section";
import { StatsRow } from "@/components/stats-row";
import { aboutTimeline, expertiseCards } from "@/lib/data";
import { ArrowRight, Calendar, CheckCircle2, Award } from "lucide-react";

export function AboutClient() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.6, ease: "easeOut" as const }
  };

  const staggerContainer = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.1
      }
    },
    viewport: { once: true, margin: "-80px" }
  };

  const staggerItem = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-premium-radial pt-36 pb-16 md:pt-40 md:pb-24">
        {/* Decorative background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -z-10 h-96 w-96 rounded-full bg-cyanGlow/8 blur-3xl" />
        
        <div className="container-shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyanGlow/25 bg-cyanGlow/8 px-4 py-1.5 text-xs font-semibold text-cyan-100 uppercase tracking-widest">
              <span className="h-1.5 w-1.5 rounded-full bg-mint animate-pulse" />
              About the Founder
            </div>
            
            <h1 className="text-balance text-4xl font-extrabold tracking-tight text-white md:text-6xl lg:text-7xl">
              Mina AbuSeifen <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyanGlow via-cyan-400 to-mint">Hanna</span>
            </h1>
            
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              Founder of <span className="font-semibold text-white">Mina Tech Soft</span> and <span className="font-semibold text-white">Tech Spot for Training & Courses</span>. As a Senior Backend Developer and Flutter Developer, I build scalable business systems and mentor the next generation of developers.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Faculty of Computers & Information", "ITI Graduate", "Senior Developer", "Technical Instructor"].map((pills) => (
                <div key={pills} className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-mint shrink-0" />
                  <span>{pills}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a 
                href="https://wa.me/201020738214" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cyanGlow px-6 text-sm font-bold text-ink shadow-glow transition duration-300 hover:bg-white hover:scale-102"
              >
                Let&apos;s Work Together <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Redesigned Premium Image Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative justify-self-center lg:justify-self-end w-full max-w-sm"
          >
            <div className="absolute inset-0 -z-10 rounded-[32px] bg-gradient-to-tr from-cyanGlow/25 to-blueCore/20 blur-2xl opacity-60" />
            
            <div className="gradient-border glass rounded-[32px] p-4 shadow-soft-blue transition duration-500 hover:shadow-cyanGlow/10">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-white/10">
                <Image
                  src="/assets/myphoto.jpg"
                  alt="Mina AbuSeifen Hanna"
                  fill
                  sizes="(min-width: 1024px) 30vw, 80vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-108"
                  priority
                />
                
                {/* Visual shadow overlay inside the image */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-transparent" />
                
                {/* Active badge */}
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-ink/75 border border-cyanGlow/30 px-3.5 py-1.5 text-xs font-semibold text-cyanGlow backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-mint animate-pulse" />
                    Senior Backend & Flutter Developer
                  </div>
                  <p className="mt-2 text-[11px] font-medium tracking-wide text-slate-300 uppercase">Egypt • Global Remote</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Expertise Sections */}
      <Section className="relative border-t border-white/5 bg-ink/30">
        <div className="container-shell">
          <motion.div {...fadeInUp}>
            <SectionHeader eyebrow="Expertise" title="Professional Focus Areas" text="A hybrid skillset spanning large-scale system engineering, mobile platforms, and technical instruction." />
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-80px" }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            {expertiseCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.article 
                  key={card.title} 
                  variants={staggerItem}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="gradient-border glass rounded-3xl p-6 transition duration-300 hover:shadow-glow"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyanGlow/10 text-cyanGlow">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{card.text}</p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </Section>

      {/* Redesigned Timeline Section */}
      <Section className="bg-white/[0.01] border-t border-white/5 relative">
        <div className="container-shell">
          <motion.div {...fadeInUp}>
            <SectionHeader eyebrow="Timeline" title="My Professional Journey" text="Key milestones across software engineering, teaching, and product leadership." />
          </motion.div>
          
          <div className="mx-auto max-w-3xl relative mt-12">
            {/* Center line */}
            <div className="absolute left-[21px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyanGlow via-blueCore/50 to-white/5" />
            
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true, margin: "-80px" }}
              className="grid gap-8"
            >
              {aboutTimeline.map((item, index) => (
                <motion.div 
                  key={item} 
                  variants={staggerItem}
                  className="grid grid-cols-[44px_1fr] gap-6 items-start group"
                >
                  <div className="relative z-10 flex justify-center items-center">
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-cyanGlow/30 bg-ink text-sm font-bold text-cyanGlow shadow-glow group-hover:scale-110 transition duration-300">
                      {index + 1}
                    </span>
                  </div>
                  <div className="gradient-border glass rounded-2xl p-5 text-slate-200 transition duration-300 group-hover:border-cyanGlow/20 group-hover:bg-panel/80">
                    <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-cyanGlow uppercase tracking-wider">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Milestone {index + 1}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-300 group-hover:text-white transition duration-200">{item}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Stats Section */}
      <Section className="border-t border-white/5 relative">
        <div className="container-shell">
          <motion.div {...fadeInUp}>
            <SectionHeader eyebrow="Stats & Impact" title="Numbers That Define Progress" text="A summary of delivered commercial projects, student impact, and service focus." />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <StatsRow />
          </motion.div>
        </div>
      </Section>

      {/* Gallery Section */}
      <Section className="bg-white/[0.01] border-t border-b border-white/5 relative">
        <div className="container-shell">
          <motion.div {...fadeInUp}>
            <SectionHeader eyebrow="Gallery" title="Workshops & Certificates" text="Moments from training courses, student workshops, and professional certifications." />
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-80px" }}
            className="grid gap-6 md:grid-cols-3 mt-10"
          >
            {[
              { title: "Training Sessions", desc: "Interactive student classes, flutter diploma reviews, and lab sessions.", imageClass: "from-cyan-500/20 to-blueCore/10" },
              { title: "Certificates", desc: "Credentials and graduation documentation for courses and instruction.", imageClass: "from-mint/20 to-cyan-500/10" },
              { title: "Project Delivery", desc: "Collaborations, live project deployments, and group code reviews.", imageClass: "from-blueCore/20 to-indigo-500/10" }
            ].map((item, index) => (
              <motion.article 
                key={item.title} 
                variants={staggerItem}
                whileHover={{ y: -5 }}
                className="glass overflow-hidden rounded-3xl group transition duration-300"
              >
                <div className={`aspect-[4/3] bg-gradient-to-br ${item.imageClass} border-b border-white/5 relative flex items-center justify-center overflow-hidden`}>
                  <Award className="h-12 w-12 text-white/30 group-hover:scale-120 group-hover:text-cyanGlow transition duration-500" />
                  <div className="absolute inset-0 bg-ink/40 mix-blend-multiply" />
                </div>
                <div className="p-5 bg-ink/20">
                  <h3 className="font-bold text-white text-lg group-hover:text-cyanGlow transition duration-200">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </Section>
    </>
  );
}
