import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Section, SectionHeader } from "@/components/section";
import { whatsappUrl, contactInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Mina Tech Soft for websites, mobile apps, management systems, and technical training."
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-premium-radial pt-28 pb-16 md:pt-36 md:pb-20 border-b border-slate-200/60 text-center">
        <div className="container-shell">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#19CFFC]">Contact</p>
          <h1 className="mx-auto max-w-4xl text-balance text-4xl font-extrabold text-slate-900 md:text-6xl">
            Let&apos;s build something practical and premium
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">
            Reach out for service inquiries, project planning, enterprise systems, or training programs.
          </p>
        </div>
      </section>

      <Section className="bg-white">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeader eyebrow="Start a conversation" title="Tell Mina Tech Soft what you need" />
            <div className="grid gap-4">
              {[
                { icon: MessageCircle, title: "WhatsApp", text: contactInfo.phone, href: whatsappUrl },
                { icon: Mail, title: "Email", text: contactInfo.email, href: `mailto:${contactInfo.email}` },
                { icon: Phone, title: "Phone", text: contactInfo.phone, href: `tel:${contactInfo.phone}` },
                { icon: MapPin, title: "Location", text: "Egypt, working with local and international clients", href: "#" }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.title}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="flex gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:border-[#19CFFC]"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#19CFFC]/15 text-[#19CFFC]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-bold text-slate-900">{item.title}</span>
                      <span className="mt-1 block text-sm text-slate-600">{item.text}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
