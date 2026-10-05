"use client";

import { useSearchParams } from "next/navigation";
import { PortfolioSection, PortfolioCategory } from "@/components/portfolio-section";
import { useLanguage } from "@/context/LanguageContext";

export function WorkPageClient() {
  const searchParams = useSearchParams();
  const rawCat = searchParams.get("cat");
  const { t } = useLanguage();

  const initialCat: PortfolioCategory =
    rawCat === "systems" ? "systems" : rawCat === "apps" ? "apps" : "websites";

  return (
    <>
      <section className="bg-premium-radial border-b border-slate-200/60 pt-12 sm:pt-16 pb-12 sm:pb-16">
        <div className="container-shell text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#19CFFC]/30 bg-[#19CFFC]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#19CFFC]">
            <span>{t("nav.work")}</span>
          </div>

          <h1 className="mx-auto max-w-4xl text-balance text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {t("work.title")}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">
            {t("work.subtitle")}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="container-shell">
          <PortfolioSection initialCategory={initialCat} />
        </div>
      </section>
    </>
  );
}
