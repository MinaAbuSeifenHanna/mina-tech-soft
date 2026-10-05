"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [workDropdownOpen, setWorkDropdownOpen] = useState(false);
  const { user, signOut } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/services", label: t("nav.services") },
    { href: "/work", label: t("nav.work"), isWork: true },
    { href: "/courses", label: t("nav.courses") },
    { href: "/about", label: t("nav.about") },
    { href: "/contact", label: t("nav.contact") },
    { href: "/platform", label: t("nav.platform") }
  ];

  const workCategories = [
    { href: "/work?cat=websites", label: t("cat.websites") },
    { href: "/work?cat=systems", label: t("cat.systems") },
    { href: "/work?cat=apps", label: t("cat.apps") }
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/80 bg-white/88 backdrop-blur-xl transition-all shadow-sm">
      <nav className="container-shell flex h-20 items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-1.5 transition-all duration-300 group-hover:scale-105 group-hover:border-[#19CFFC] group-hover:shadow-glow flex items-center justify-center">
            <Image
              src="/assets/minalogo.png"
              alt="Mina Tech Soft Logo"
              width={32}
              height={32}
              className="object-contain"
              priority
            />
          </div>
          <span>
            <span className="block text-base font-bold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-[#19CFFC]">
              Mina Tech Soft
            </span>
            <span className="block text-xs font-medium text-slate-500">
              Websites . Systems . Apps
            </span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;

            if (link.isWork) {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setWorkDropdownOpen(true)}
                  onMouseLeave={() => setWorkDropdownOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={`relative flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                      active || pathname.startsWith("/work")
                        ? "bg-[#19CFFC] text-slate-950 shadow-sm"
                        : "text-slate-700 hover:text-slate-950 hover:bg-slate-100"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown className="h-4 w-4 opacity-70" />
                  </Link>

                  {/* Category Selector Dropdown */}
                  <AnimatePresence>
                    {workDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 w-48 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl"
                      >
                        {workCategories.map((cat) => (
                          <Link
                            key={cat.href}
                            href={cat.href}
                            onClick={() => setWorkDropdownOpen(false)}
                            className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-[#19CFFC]/15 hover:text-slate-950 transition-colors"
                          >
                            {cat.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                  active
                    ? "bg-[#19CFFC] text-slate-950 shadow-sm"
                    : "text-slate-700 hover:text-slate-950 hover:bg-slate-100"
                }`}
              >
                <span>{link.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Desktop Right Actions (Language switch + Auth) */}
        <div className="hidden items-center gap-3 lg:flex">
          {/* Language Selector Button */}
          <button
            type="button"
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-[#19CFFC] hover:bg-[#19CFFC]/10 transition"
            aria-label="Switch Language"
          >
            <Globe className="h-4 w-4 text-[#19CFFC]" />
            <span>{language === "en" ? "العربية" : "English"}</span>
          </button>

          {user ? (
            <button
              onClick={() => signOut()}
              className="rounded-full border border-rose-300 bg-rose-50 px-5 py-2 text-sm font-bold text-rose-600 transition hover:bg-rose-600 hover:text-white"
            >
              {t("nav.logout")}
            </button>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-[#19CFFC] px-5 py-2 text-sm font-bold text-slate-950 transition hover:bg-[#0fbbe5] hover:shadow-glow"
            >
              {t("nav.login")}
            </Link>
          )}
        </div>

        {/* Mobile Action Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleLanguage}
            className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-800"
            aria-label="Switch Language"
          >
            <Globe className="h-3.5 w-3.5 text-[#19CFFC]" />
            <span>{language === "en" ? "AR" : "EN"}</span>
          </button>

          <button
            type="button"
            aria-label="Toggle menu"
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-slate-100 text-slate-800 focus:outline-none"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-slate-200 bg-white/98 px-4 py-6 shadow-xl lg:hidden max-h-[85vh] overflow-y-auto"
          >
            <div className="container-shell grid gap-2">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-base font-bold transition ${
                      pathname === link.href ? "bg-[#19CFFC] text-slate-950" : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {link.label}
                  </Link>

                  {link.isWork && (
                    <div className="my-1 ml-4 border-l-2 border-[#19CFFC] pl-3 grid gap-1">
                      {workCategories.map((cat) => (
                        <Link
                          key={cat.href}
                          href={cat.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:text-slate-950 hover:bg-slate-100"
                        >
                          {cat.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col gap-2">
                {user ? (
                  <button
                    onClick={() => {
                      signOut();
                      setOpen(false);
                    }}
                    className="w-full rounded-xl bg-rose-100 px-4 py-3 text-center text-sm font-bold text-rose-600"
                  >
                    {t("nav.logout")}
                  </button>
                ) : (
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="w-full rounded-xl bg-[#19CFFC] px-4 py-3 text-center text-sm font-bold text-slate-950 shadow-sm"
                  >
                    {t("nav.login")}
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
