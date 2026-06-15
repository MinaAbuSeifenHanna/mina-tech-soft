"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { navLinks, whatsappUrl } from "@/lib/data";
import { useAuth } from "@/context/AuthContext";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { user, signOut } = useAuth();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/72 backdrop-blur-2xl">
      <nav className="container-shell flex h-20 items-center justify-between">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-white/10 bg-ink/60 p-1.5 transition-all duration-300 group-hover:scale-110 group-hover:border-cyanGlow/40 group-hover:shadow-glow flex items-center justify-center">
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
            <span className="block text-base font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-cyanGlow">Mina Tech Soft</span>
            <span className="block text-xs text-slate-400">Software . Apps . Training</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                  active ? "text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute inset-0 z-0 rounded-full bg-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <button
              onClick={() => signOut()}
              className="rounded-full border border-red-500/35 px-5 py-2.5 text-sm font-semibold text-red-400 transition hover:bg-red-500 hover:text-white hover:shadow-glow"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="rounded-full border border-cyanGlow/35 px-5 py-2.5 text-sm font-semibold text-cyanGlow transition hover:bg-cyanGlow hover:text-ink hover:shadow-glow"
            >
              Login
            </Link>
          )}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-white/10 bg-ink/95 px-4 py-5 lg:hidden">
          <div className="container-shell grid gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
            {user ? (
              <button
                onClick={() => {
                  signOut();
                  setOpen(false);
                }}
                className="mt-2 rounded-2xl bg-red-500/20 px-4 py-3 text-center text-sm font-bold text-red-400"
              >
                Logout
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-2xl bg-cyanGlow px-4 py-3 text-center text-sm font-bold text-ink"
              >
                Login to Platform
              </Link>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
