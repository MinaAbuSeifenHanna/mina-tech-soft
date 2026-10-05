"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { ExternalLink, Eye, RefreshCw } from "lucide-react";
import { WebsiteProject } from "@/lib/portfolio-data";
import { useLanguage } from "@/context/LanguageContext";

export function WebsiteCard({ project }: { project: WebsiteProject }) {
  const { language, t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [scrollDistance, setScrollDistance] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileScrolling, setIsMobileScrolling] = useState(false);

  // Calculate scroll distance based on actual image height vs container height
  const updateScrollDistance = () => {
    if (containerRef.current && imgRef.current) {
      const containerH = containerRef.current.clientHeight;
      const imgH = imgRef.current.naturalHeight
        ? (imgRef.current.naturalHeight * containerRef.current.clientWidth) / imgRef.current.naturalWidth
        : imgRef.current.clientHeight;
      const diff = Math.max(0, imgH - containerH);
      setScrollDistance(diff);
    }
  };

  useEffect(() => {
    updateScrollDistance();
    window.addEventListener("resize", updateScrollDistance);
    return () => window.removeEventListener("resize", updateScrollDistance);
  }, []);

  const handleImageLoad = () => {
    updateScrollDistance();
  };

  // Toggle mobile scroll animation on tap
  const handleMobileTap = () => {
    if (window.innerWidth <= 768) {
      setIsMobileScrolling((prev) => !prev);
    }
  };

  const activeScroll = isHovered || isMobileScrolling;
  // Calculate dynamic transition speed (e.g., 3s to 6s depending on scroll height)
  const animDuration = Math.max(3, Math.min(8, scrollDistance / 400));

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#19CFFC]/50 hover:shadow-card-hover">
      {/* Fixed Preview Container */}
      <div
        ref={containerRef}
        onClick={handleMobileTap}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative h-[260px] sm:h-[300px] w-full cursor-pointer overflow-hidden bg-slate-100 select-none"
      >
        {/* Browser Top Bar Mockup */}
        <div className="absolute top-0 inset-x-0 z-20 flex items-center justify-between border-b border-slate-200/80 bg-white/90 px-3 py-1.5 backdrop-blur-md">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <div className="mx-2 flex flex-1 items-center justify-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-500 font-mono truncate max-w-[200px] sm:max-w-[260px]">
            {project.name}
          </div>
          <span className="text-[10px] font-medium text-[#19CFFC] uppercase tracking-wider hidden sm:inline">
            Preview
          </span>
        </div>

        {/* Scrollable Long Full-Page Image */}
        <div
          className="pt-8 w-full transition-transform ease-in-out"
          style={{
            transform: activeScroll ? `translateY(-${scrollDistance}px)` : "translateY(0px)",
            transitionDuration: activeScroll ? `${animDuration}s` : "0.8s"
          }}
        >
          <img
            ref={imgRef}
            src={project.screenshot}
            alt={project.altText}
            onLoad={handleImageLoad}
            loading="lazy"
            className="w-full h-auto object-top block"
          />
        </div>

        {/* Mobile helper overlay badge */}
        <div className="absolute bottom-3 right-3 z-20 md:hidden flex items-center gap-1 rounded-full bg-slate-900/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md shadow-md">
          <Eye className="h-3 w-3 text-[#19CFFC]" />
          <span>{isMobileScrolling ? (language === "ar" ? "إيقاف" : "Reset") : t("btn.previewScroll")}</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#19CFFC] transition-colors">
          {project.name}
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-600 flex-1">
          {project.description[language]}
        </p>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#19CFFC] px-5 py-2.5 text-sm font-bold text-slate-950 transition-all duration-300 hover:bg-[#0fbbe5] hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-[#19CFFC] focus:ring-offset-2"
          >
            <span>{t("btn.visitWebsite")}</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
