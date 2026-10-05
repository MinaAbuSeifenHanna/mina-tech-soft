"use client";

import { Smartphone, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function MobileAppsSection() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 sm:p-14 text-center shadow-card">
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#19CFFC]/15 text-[#19CFFC] border border-[#19CFFC]/30 shadow-glow">
        <Smartphone className="h-10 w-10 animate-pulse" />
      </div>

      <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#19CFFC]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#19CFFC]">
        <Sparkles className="h-3.5 w-3.5" />
        <span>Mobile App Development</span>
      </div>

      <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
        {t("apps.comingSoon")}
      </h3>

      <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
        {t("apps.description")}
      </p>

      <div className="mt-8 flex justify-center gap-3">
        <span className="h-2 w-2 rounded-full bg-[#19CFFC] animate-bounce" />
        <span className="h-2 w-2 rounded-full bg-[#19CFFC] animate-bounce [animation-delay:0.2s]" />
        <span className="h-2 w-2 rounded-full bg-[#19CFFC] animate-bounce [animation-delay:0.4s]" />
      </div>
    </div>
  );
}
