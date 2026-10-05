"use client";

import { motion } from "framer-motion";

export function Section({
  children,
  className = "",
  id
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`py-16 md:py-24 ${className}`}
    >
      {children}
    </motion.section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  text
}: {
  eyebrow?: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow ? (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-[#19CFFC]">{eyebrow}</p>
      ) : null}
      <h2 className="text-balance text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">{text}</p> : null}
    </div>
  );
}
