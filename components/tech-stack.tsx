"use client";

import { motion } from "framer-motion";
import { techStack } from "@/lib/data";

export function TechStack() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {techStack.map((tech) => (
        <motion.div
          key={tech}
          whileHover={{ y: -6, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="glass rounded-2xl p-5 text-center text-sm font-semibold text-slate-100"
        >
          <span className="mx-auto mb-3 block h-1.5 w-12 rounded-full bg-cyanGlow/70" />
          {tech}
          <span className="mt-3 block text-xs font-normal text-slate-500">Production-ready</span>
        </motion.div>
      ))}
    </div>
  );
}
