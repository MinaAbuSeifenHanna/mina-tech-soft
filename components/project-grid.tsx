"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/lib/data";

const filters = ["All", "Web", "Mobile", "Systems"];

export function ProjectGrid({ limit }: { limit?: number }) {
  const [active, setActive] = useState("All");
  const visible = useMemo(() => {
    const filtered = active === "All" ? projects : projects.filter((project) => project.category === active);
    return typeof limit === "number" ? filtered.slice(0, limit) : filtered;
  }, [active, limit]);

  return (
    <div>
      {!limit ? (
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                active === filter ? "bg-cyanGlow text-ink" : "border border-white/10 bg-white/5 text-slate-300 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      ) : null}
      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((project, index) => (
          <motion.article
            key={project.title}
            layout
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className="glass group overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:shadow-glow"
          >
            <div className={`relative h-56 overflow-hidden bg-gradient-to-br ${project.accent}`}>
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover opacity-65 transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.22),transparent_42%),linear-gradient(90deg,rgba(0,0,0,.4),transparent)]" />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/18 bg-ink/58 p-5 backdrop-blur-xl">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-white">{project.category}</span>
                  <span className="h-2 w-20 rounded-full bg-cyanGlow/70" />
                </div>
                <div className="grid gap-2">
                  <span className="h-3 w-3/4 rounded-full bg-white/75" />
                  <span className="h-2 w-full rounded-full bg-white/20" />
                  <span className="h-2 w-2/3 rounded-full bg-white/15" />
                </div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="rounded-full border border-cyanGlow/20 bg-cyanGlow/8 px-3 py-1 text-xs text-cyan-100">
                    {tech}
                  </span>
                ))}
              </div>
              <ul className="mt-5 grid gap-2 text-sm text-slate-300">
                {project.features.map((feature) => (
                  <li key={feature}>+ {feature}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                {project.live ? (
                  <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-cyanGlow px-4 py-2 text-sm font-bold text-ink">
                    Live demo <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-400">
                    Private project
                  </span>
                )}
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-cyanGlow hover:text-cyanGlow"
                  >
                    GitHub <Github className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-400">
                    GitHub private <Github className="h-4 w-4" />
                  </span>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
