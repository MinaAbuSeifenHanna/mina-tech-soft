"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Server, Smartphone } from "lucide-react";
import { websiteProjects, systemProjects, SystemProject } from "@/lib/portfolio-data";
import { WebsiteCard } from "@/components/website-card";
import { SystemCard } from "@/components/system-card";
import { SystemGalleryModal } from "@/components/system-gallery-modal";
import { MobileAppsSection } from "@/components/mobile-apps-section";
import { useLanguage } from "@/context/LanguageContext";

export type PortfolioCategory = "websites" | "systems" | "apps";

export function PortfolioSection({
  initialCategory = "websites"
}: {
  initialCategory?: PortfolioCategory;
}) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>(initialCategory);
  const [selectedSystem, setSelectedSystem] = useState<SystemProject | null>(null);

  const categories = [
    { id: "websites" as const, label: t("cat.websites"), icon: Globe },
    { id: "systems" as const, label: t("cat.systems"), icon: Server },
    { id: "apps" as const, label: t("cat.apps"), icon: Smartphone }
  ];

  return (
    <div id="portfolio" className="w-full">
      {/* Category Tabs / Filter / Segmented-Control */}
      <div className="mb-10 flex justify-center">
        <div className="inline-flex w-full max-w-md sm:max-w-lg rounded-2xl border border-slate-200 bg-slate-100/80 p-1.5 backdrop-blur-md shadow-inner">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-xs sm:text-sm font-bold transition-all duration-300 focus:outline-none ${
                  isActive
                    ? "text-slate-950 shadow-md"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryBg"
                    className="absolute inset-0 rounded-xl bg-[#19CFFC]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon className={`relative z-10 h-4 w-4 ${isActive ? "text-slate-950" : "text-slate-500"}`} />
                <span className="relative z-10 truncate">{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Content Showcase */}
      <AnimatePresence mode="wait">
        {activeCategory === "websites" && (
          <motion.div
            key="websites"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {websiteProjects.map((project) => (
              <WebsiteCard key={project.id} project={project} />
            ))}
          </motion.div>
        )}

        {activeCategory === "systems" && (
          <motion.div
            key="systems"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {systemProjects.map((system) => (
              <SystemCard
                key={system.id}
                system={system}
                onSelect={(sys) => setSelectedSystem(sys)}
              />
            ))}
          </motion.div>
        )}

        {activeCategory === "apps" && (
          <motion.div
            key="apps"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            <MobileAppsSection />
          </motion.div>
        )}
      </AnimatePresence>

      {/* System Screenshot Gallery Modal */}
      <SystemGalleryModal
        system={selectedSystem}
        onClose={() => setSelectedSystem(null)}
      />
    </div>
  );
}
