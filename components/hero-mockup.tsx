"use client";

import { motion } from "framer-motion";
import { Activity, CheckCircle2, Code2, Database, Smartphone } from "lucide-react";

export function HeroMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.1 }}
      className="relative mx-auto w-full max-w-xl"
    >
      <div className="relative overflow-hidden rounded-[32px] border border-slate-200 bg-white p-4 sm:p-5 shadow-card-hover">
        {/* Browser window bar */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500 font-mono">
            minatech.dev
          </span>
        </div>

        {/* Dashboard mockup content */}
        <div className="grid gap-4 pt-4 md:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#19CFFC] text-slate-950 shadow-sm">
                <Code2 className="h-5 w-5" />
              </span>
              <div>
                <div className="h-2.5 w-28 rounded-full bg-slate-800" />
                <div className="mt-2 h-2 w-20 rounded-full bg-slate-300" />
              </div>
            </div>
            <div className="space-y-2.5">
              {["Web Platform", "Management System", "Mobile App"].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-sm"
                >
                  <span className="text-xs sm:text-sm font-semibold text-slate-800">{item}</span>
                  <CheckCircle2 className="h-4 w-4 text-[#19CFFC]" />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid gap-3">
            <div className="rounded-2xl border border-[#19CFFC]/30 bg-[#19CFFC]/10 p-4">
              <Activity className="mb-3 h-5 w-5 text-[#19CFFC]" />
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">100%</div>
              <div className="mt-1 text-xs font-medium text-slate-600">Performance score</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <Database className="mb-3 h-5 w-5 text-slate-700" />
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">24/7</div>
              <div className="mt-1 text-xs font-medium text-slate-600">System reliability</div>
            </div>
          </div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-6 -right-2 hidden w-36 rounded-[24px] border border-slate-200 bg-white p-3 shadow-card-hover md:block"
      >
        <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-slate-300" />
        <div className="rounded-xl bg-[#19CFFC]/15 p-3 text-center border border-[#19CFFC]/30">
          <Smartphone className="mx-auto mb-4 h-5 w-5 text-[#19CFFC]" />
          <div className="h-2 w-14 rounded-full bg-slate-800 mx-auto" />
          <div className="mt-1.5 h-2 w-10 rounded-full bg-slate-300 mx-auto" />
        </div>
      </motion.div>
    </motion.div>
  );
}
