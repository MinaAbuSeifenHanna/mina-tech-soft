"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  dir: "ltr" | "rtl";
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  "nav.home": { en: "Home", ar: "الرئيسية" },
  "nav.services": { en: "Services", ar: "الخدمات" },
  "nav.work": { en: "Our Work", ar: "أعمالنا" },
  "nav.courses": { en: "Courses", ar: "الكورسات" },
  "nav.about": { en: "About Me", ar: "عن الفريق" },
  "nav.contact": { en: "Contact", ar: "اتصل بنا" },
  "nav.platform": { en: "Platform", ar: "المنصة" },
  "nav.login": { en: "Login", ar: "تسجيل الدخول" },
  "nav.logout": { en: "Logout", ar: "تسجيل الخروج" },

  // Work Categories
  "work.title": { en: "Our Portfolio", ar: "معرض أعمالنا" },
  "work.subtitle": {
    en: "Explore our showcased projects across custom websites, enterprise management systems, and mobile solutions.",
    ar: "استكشف مشاريعنا المتميزة في مواقع الويب المخصصة، أنظمة إدارة الشركات، وتطبيقات الموبايل."
  },
  "cat.all": { en: "All Projects", ar: "كل المشاريع" },
  "cat.websites": { en: "Websites", ar: "المواقع" },
  "cat.systems": { en: "Systems", ar: "الأنظمة" },
  "cat.apps": { en: "Mobile Apps", ar: "تطبيقات الموبايل" },

  // Buttons & UI
  "btn.visitWebsite": { en: "Visit Website", ar: "زيارة الموقع" },
  "btn.viewGallery": { en: "View Screenshots", ar: "استعراض الصور" },
  "btn.previewScroll": { en: "Tap to scroll preview", ar: "اضغط لمعاينة الصفحة" },
  "btn.contactUs": { en: "Contact Us", ar: "تواصل معنا" },
  "btn.whatsapp": { en: "WhatsApp Us", ar: "تواصل عبر واتساب" },

  // Apps Coming Soon
  "apps.comingSoon": { en: "Coming Soon", ar: "قريبًا" },
  "apps.description": {
    en: "We are crafting next-generation mobile applications for iOS and Android. Stay tuned for our upcoming app portfolio showcase!",
    ar: "نعمل حاليًا على تطوير الجيل الجديد من تطبيقات الموبايل لنظامي iOS و Android. انتظروا إضافة مشاريع التطبيقات قريبًا!"
  },

  // Gallery
  "gallery.close": { en: "Close gallery", ar: "إغلاق المعرض" },
  "gallery.next": { en: "Next image", ar: "الصورة التالية" },
  "gallery.prev": { en: "Previous image", ar: "الصورة السابقة" },
  "gallery.imageCounter": { en: "Image {current} of {total}", ar: "صورة {current} من {total}" },

  // Footer & Misc
  "footer.rights": { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
  "footer.tagline": {
    en: "Premium web applications, mobile apps, management systems, and practical technical training.",
    ar: "تطبيقات ويب احترافية، تطبيقات موبايل، أنظمة إدارة شركات، وتدريب تقني عملي."
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const saved = localStorage.getItem("app_lang") as Language;
    if (saved === "en" || saved === "ar") {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("app_lang", lang);
  };

  useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);

  const dir = language === "ar" ? "rtl" : "ltr";

  const t = (key: string): string => {
    if (translations[key] && translations[key][language]) {
      return translations[key][language];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, dir, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
