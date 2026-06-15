import Link from "next/link";
import Image from "next/image";
import { Facebook, Github, Linkedin, Mail, Phone } from "lucide-react";
import { navLinks, whatsappUrl, contactInfo } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/25 py-12">
      <div className="container-shell grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-white/10 bg-ink/60 p-1.5 flex items-center justify-center">
              <Image
                src="/assets/minalogo.png"
                alt="Mina Tech Soft Logo"
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <span className="font-bold text-white">Mina Tech Soft</span>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-400">
            Premium web applications, mobile apps, management systems, and practical technical training led by Mina
            AbuSeifen Hanna.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">Explore</h3>
          <div className="grid gap-2">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-slate-400 transition hover:text-cyanGlow">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">Contact</h3>
          <div className="flex flex-wrap gap-3">
            <a aria-label="Email" href={`mailto:${contactInfo.email}`} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:text-cyanGlow hover:-translate-y-1 hover:shadow-glow">
              <Mail className="h-5 w-5" />
            </a>
            <a aria-label="WhatsApp" href={whatsappUrl} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:text-cyanGlow hover:-translate-y-1 hover:shadow-glow">
              <Phone className="h-5 w-5" />
            </a>
            <a aria-label="LinkedIn" href={contactInfo.linkedin} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:text-cyanGlow hover:-translate-y-1 hover:shadow-glow">
              <Linkedin className="h-5 w-5" />
            </a>
            <a aria-label="GitHub" href={contactInfo.github} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:text-cyanGlow hover:-translate-y-1 hover:shadow-glow">
              <Github className="h-5 w-5" />
            </a>
            <a aria-label="Facebook" href={contactInfo.facebook} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:text-cyanGlow hover:-translate-y-1 hover:shadow-glow">
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="container-shell mt-10 border-t border-white/10 pt-6 text-sm text-slate-500">
        © {new Date().getFullYear()} Mina Tech Soft. All rights reserved.
      </div>
    </footer>
  );
}
