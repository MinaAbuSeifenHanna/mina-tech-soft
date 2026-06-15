"use client";

import { Send } from "lucide-react";
import { whatsappUrl } from "@/lib/data";

export function ContactForm() {
  return (
    <form
      className="glass rounded-3xl p-6 md:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      }}
    >
      <div className="grid gap-5">
        <label className="grid gap-2 text-sm text-slate-300">
          Name
          <input className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyanGlow" placeholder="Your name" />
        </label>
        <label className="grid gap-2 text-sm text-slate-300">
          Email
          <input type="email" className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyanGlow" placeholder="you@example.com" />
        </label>
        <label className="grid gap-2 text-sm text-slate-300">
          Project
          <select className="rounded-2xl border border-white/10 bg-panel px-4 py-3 text-white outline-none transition focus:border-cyanGlow">
            <option>Website Development</option>
            <option>Mobile Application Development</option>
            <option>Management System</option>
            <option>Courses & Training</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm text-slate-300">
          Message
          <textarea className="min-h-36 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyanGlow" placeholder="Tell us what you want to build." />
        </label>
        <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cyanGlow px-6 text-sm font-bold text-ink shadow-glow transition hover:bg-white">
          Send on WhatsApp <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
