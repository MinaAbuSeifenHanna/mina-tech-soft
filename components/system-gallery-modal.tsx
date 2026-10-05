"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Layers } from "lucide-react";
import { SystemProject } from "@/lib/portfolio-data";
import { useLanguage } from "@/context/LanguageContext";

interface SystemGalleryModalProps {
  system: SystemProject | null;
  onClose: () => void;
}

export function SystemGalleryModal({ system, onClose }: SystemGalleryModalProps) {
  const { language, t, dir } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // Reset index when system changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [system]);

  // Handle keyboard ESC, Left, Right
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!system) return;
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        if (dir === "rtl") {
          prevImage();
        } else {
          nextImage();
        }
      } else if (e.key === "ArrowLeft") {
        if (dir === "rtl") {
          nextImage();
        } else {
          prevImage();
        }
      }
    },
    [system, onClose, dir]
  );

  useEffect(() => {
    if (system) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [system, handleKeyDown]);

  if (!system) return null;

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % system.images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + system.images.length) % system.images.length);
  };

  // Touch gesture support
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diffX = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diffX) > 40) {
      if (diffX > 0) {
        // Swiped left
        nextImage();
      } else {
        // Swiped right
        prevImage();
      }
    }
    setTouchStartX(null);
  };

  return (
    <div
      aria-modal="true"
      role="dialog"
      aria-label={system.title[language]}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-3 sm:p-6 transition-opacity"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col w-full max-w-5xl max-h-[92vh] overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 sm:px-6 bg-slate-50">
          <div className="flex items-center gap-3 truncate pr-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#19CFFC]/15 text-[#19CFFC]">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 truncate">
                {system.title[language]}
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                {t("gallery.imageCounter")
                  .replace("{current}", (currentIndex + 1).toString())
                  .replace("{total}", system.images.length.toString())}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("gallery.close")}
            className="rounded-full p-2 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-colors focus:outline-none focus:ring-2 focus:ring-[#19CFFC]"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Main Image Viewer Area */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative flex-1 min-h-[300px] sm:min-h-[480px] bg-slate-900 flex items-center justify-center overflow-hidden p-2 sm:p-4 select-none"
        >
          <img
            src={system.images[currentIndex]}
            alt={`${system.title[language]} screenshot ${currentIndex + 1}`}
            loading="lazy"
            className="max-h-[70vh] w-auto max-w-full object-contain rounded-lg shadow-lg"
          />

          {/* Navigation Controls */}
          <button
            type="button"
            onClick={prevImage}
            aria-label={t("gallery.prev")}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/80 text-slate-900 shadow-md backdrop-blur-sm transition-all hover:bg-[#19CFFC] hover:text-slate-950 focus:outline-none"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={nextImage}
            aria-label={t("gallery.next")}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/80 text-slate-900 shadow-md backdrop-blur-sm transition-all hover:bg-[#19CFFC] hover:text-slate-950 focus:outline-none"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Thumbnails strip */}
        <div className="flex items-center gap-2 overflow-x-auto p-3 bg-slate-100 border-t border-slate-200 scrollbar-thin">
          {system.images.map((img, idx) => (
            <button
              key={img}
              onClick={() => setCurrentIndex(idx)}
              className={`relative h-14 w-20 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                idx === currentIndex ? "border-[#19CFFC] ring-2 ring-[#19CFFC]/40 scale-105" : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <img src={img} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
