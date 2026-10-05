"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Github, Linkedin, Mail, Phone } from "lucide-react";
import { whatsappUrl, contactInfo } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/services", label: t("nav.services") },
    { href: "/work", label: t("nav.work") },
    { href: "/courses", label: t("nav.courses") },
    { href: "/about", label: t("nav.about") },
    { href: "/contact", label: t("nav.contact") },
    { href: "/platform", label: t("nav.platform") }
  ];

  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-12">
      <div className="container-shell grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 flex items-center justify-center shadow-sm">
              <Image
                src="/assets/minalogo.png"
                alt="Mina Tech Soft Logo"
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <span className="font-extrabold text-slate-900 text-lg">Mina Tech Soft</span>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-600">
            {t("footer.tagline")}
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-900">Explore</h3>
          <div className="grid gap-2.5">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm font-semibold text-slate-600 transition hover:text-[#19CFFC]">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-900">Contact</h3>
          <div className="flex flex-wrap gap-3">
            <a aria-label="Email" href={`mailto:${contactInfo.email}`} className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-[#19CFFC] hover:text-[#19CFFC] hover:shadow-glow">
              <Mail className="h-4 w-4" />
            </a>
            <a aria-label="WhatsApp" href={whatsappUrl} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-[#19CFFC] hover:text-[#19CFFC] hover:shadow-glow">
              <Phone className="h-4 w-4" />
            </a>
            <a aria-label="LinkedIn" href={contactInfo.linkedin} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-[#19CFFC] hover:text-[#19CFFC] hover:shadow-glow">
              <Linkedin className="h-4 w-4" />
            </a>
            <a aria-label="GitHub" href={contactInfo.github} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-[#19CFFC] hover:text-[#19CFFC] hover:shadow-glow">
              <Github className="h-4 w-4" />
            </a>
            <a aria-label="Facebook" href={contactInfo.facebook} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-[#19CFFC] hover:text-[#19CFFC] hover:shadow-glow">
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="container-shell mt-10 border-t border-slate-200 pt-6 text-sm font-medium text-slate-500 text-center sm:text-left">
        © {new Date().getFullYear()} Mina Tech Soft. {t("footer.rights")}
      </div>
    </footer>
  );
}
