"use client";

import { motion } from "framer-motion";
import { Activity, CheckCircle2, Code2, Database, Smartphone } from "lucide-react";

export function HeroMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative mx-auto w-full max-w-xl"
    >
      <div className="gradient-border glass relative overflow-hidden rounded-[32px] p-4 shadow-soft-blue">
        <div className="flex items-center justify-between border-b border-white/10 px-3 pb-4">
          <div className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-gold" />
            <span className="h-3 w-3 rounded-full bg-mint" />
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300">mina-tech.cloud</span>
        </div>
        <div className="grid gap-4 pt-5 md:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-cyanGlow text-ink">
                <Code2 className="h-5 w-5" />
              </span>
              <div>
                <div className="h-2.5 w-28 rounded-full bg-white/70" />
                <div className="mt-2 h-2 w-20 rounded-full bg-white/25" />
              </div>
            </div>
            <div className="space-y-3">
              {["Web Application", "Mobile Integration", "Admin Dashboard"].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45 + index * 0.12 }}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3"
                >
                  <span className="text-sm text-slate-200">{item}</span>
                  <CheckCircle2 className="h-4 w-4 text-mint" />
                </motion.div>
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            <div className="rounded-3xl border border-white/10 bg-cyanGlow/10 p-4">
              <Activity className="mb-5 h-5 w-5 text-cyanGlow" />
              <div className="text-3xl font-semibold text-white">98%</div>
              <div className="mt-1 text-xs text-slate-400">Performance score</div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
              <Database className="mb-5 h-5 w-5 text-gold" />
              <div className="text-3xl font-semibold text-white">24/7</div>
              <div className="mt-1 text-xs text-slate-400">System readiness</div>
            </div>
          </div>
        </div>
      </div>
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-8 right-4 hidden w-36 rounded-[28px] border border-white/15 bg-ink p-3 shadow-glow md:block"
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/30" />
        <div className="rounded-2xl bg-cyanGlow/12 p-3">
          <Smartphone className="mb-10 h-5 w-5 text-cyanGlow" />
          <div className="h-2 w-16 rounded-full bg-white/70" />
          <div className="mt-2 h-2 w-12 rounded-full bg-white/25" />
        </div>
      </motion.div>
    </motion.div>
  );
}
