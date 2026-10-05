"use client";

import { Scale, Building2, Sprout, Images } from "lucide-react";
import { SystemProject } from "@/lib/portfolio-data";
import { useLanguage } from "@/context/LanguageContext";

export function SystemCard({
  system,
  onSelect
}: {
  system: SystemProject;
  onSelect: (system: SystemProject) => void;
}) {
  const { language, t } = useLanguage();

  const renderIcon = () => {
    switch (system.iconType) {
      case "justice":
        return <Scale className="h-10 w-10 text-[#19CFFC]" />;
      case "finance":
        return <Building2 className="h-10 w-10 text-[#19CFFC]" />;
      case "farm":
        return <Sprout className="h-10 w-10 text-[#19CFFC]" />;
      default:
        return <Building2 className="h-10 w-10 text-[#19CFFC]" />;
    }
  };

  return (
    <article
      onClick={() => onSelect(system)}
      className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#19CFFC]/60 hover:shadow-card-hover"
    >
      <div>
        {/* Top Header & Icon Badge */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#19CFFC]/12 border border-[#19CFFC]/25 transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#19CFFC]/20">
            {renderIcon()}
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 border border-slate-200">
            <Images className="h-3.5 w-3.5 text-[#19CFFC]" />
            <span>{system.images.length} Screenshots</span>
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="mt-6 text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-[#19CFFC] transition-colors leading-snug">
          {system.title[language]}
        </h3>

        <p className="mt-4 text-sm leading-7 text-slate-600">
          {system.description[language]}
        </p>
      </div>

      {/* Button CTA */}
      <div className="mt-8 pt-5 border-t border-slate-100">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(system);
          }}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#19CFFC] px-5 py-3 text-sm font-bold text-slate-950 transition-all duration-300 hover:bg-[#0fbbe5] hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-[#19CFFC]"
        >
          <Images className="h-4 w-4" />
          <span>{t("btn.viewGallery")}</span>
        </button>
      </div>
    </article>
  );
}
