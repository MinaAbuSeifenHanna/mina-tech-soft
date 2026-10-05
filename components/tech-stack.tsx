"use client";

import { motion } from "framer-motion";
import { techStack } from "@/lib/data";

export function TechStack() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {techStack.map((tech) => (
        <motion.div
          key={tech}
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-card hover:border-[#19CFFC]/50 hover:shadow-card-hover"
        >
          <span className="mx-auto mb-3 block h-1.5 w-10 rounded-full bg-[#19CFFC]" />
          <span className="text-base font-bold text-slate-900">{tech}</span>
          <span className="mt-2 block text-xs font-medium text-slate-500">Production-ready</span>
        </motion.div>
      ))}
    </div>
  );
}
