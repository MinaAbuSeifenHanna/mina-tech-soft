"use client";

import { Send } from "lucide-react";
import { whatsappUrl } from "@/lib/data";

export function ContactForm() {
  return (
    <form
      className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-card"
      onSubmit={(event) => {
        event.preventDefault();
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      }}
    >
      <div className="grid gap-5">
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Name
          <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-[#19CFFC] focus:bg-white" placeholder="Your name" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Email
          <input type="email" className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-[#19CFFC] focus:bg-white" placeholder="you@example.com" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Project Type
          <select className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-[#19CFFC] focus:bg-white">
            <option>Website Development</option>
            <option>Mobile Application Development</option>
            <option>Management System</option>
            <option>Courses & Training</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Message
          <textarea className="min-h-36 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-[#19CFFC] focus:bg-white" placeholder="Tell us what you want to build." />
        </label>
        <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#19CFFC] px-6 text-sm font-bold text-slate-950 shadow-glow transition hover:bg-[#0fbbe5]">
          <span>Send message on WhatsApp</span> <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
