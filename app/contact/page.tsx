import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Section, SectionHeader } from "@/components/section";
import { whatsappUrl, contactInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Mina Tech Soft for websites, mobile apps, systems, and technical training."
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-premium-radial pt-36">
        <div className="container-shell pb-20 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-cyanGlow">Contact</p>
          <h1 className="mx-auto max-w-4xl text-balance text-4xl font-semibold text-white md:text-7xl">
            Let&apos;s build something practical and premium
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-slate-300">
            Reach out for service inquiries, project planning, training programs, or collaboration.
          </p>
        </div>
      </section>

      <Section>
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
                  <a key={item.title} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="glass flex gap-4 rounded-3xl p-5 transition hover:-translate-y-1 hover:shadow-glow">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-cyanGlow/12 text-cyanGlow">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-semibold text-white">{item.title}</span>
                      <span className="mt-1 block text-sm leading-6 text-slate-400">{item.text}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>

      <Section className="bg-white/[0.025]">
        <div className="container-shell">
          <div className="gradient-border glass rounded-[32px] p-8 text-center md:p-12">
            <SectionHeader eyebrow="WhatsApp CTA" title="Prefer a direct message?" text="Click the button below to open WhatsApp with: Hello Mina Tech Soft, I would like to inquire about your services." />
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cyanGlow px-6 text-sm font-bold text-ink shadow-glow">
              Open WhatsApp <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
