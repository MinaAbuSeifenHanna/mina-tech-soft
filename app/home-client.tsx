"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { HeroMockup } from "@/components/hero-mockup";
import { PortfolioSection } from "@/components/portfolio-section";
import { Section, SectionHeader } from "@/components/section";
import { ServiceCard } from "@/components/service-card";
import { StatsRow } from "@/components/stats-row";
import { TechStack } from "@/components/tech-stack";
import { TestimonialsSlider } from "@/components/testimonials-slider";
import { courses, services, whatsappUrl, whyChooseUs } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";

export function HomePageClient() {
  const { language, t } = useLanguage();

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-premium-radial pt-28 pb-16 md:pt-36 md:pb-24 border-b border-slate-200/60">
        <div className="container-shell grid min-h-[calc(85vh-80px)] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#19CFFC]/30 bg-[#19CFFC]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#19CFFC]">
              <span className="h-2 w-2 rounded-full bg-[#19CFFC] animate-pulse" />
              {language === "ar"
                ? "برمجيات، أنظمة شركات، تطبيقات، وتدريب احترافي"
                : "Premium software, apps, systems, and training"}
            </div>

            <h1 className="text-balance text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl lg:text-7xl leading-tight">
              {language === "ar"
                ? "ابنِ مستقبلك الرقمي مع مينا تك صوفت"
                : "Build Your Digital Future With Mina Tech Soft"}
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">
              {language === "ar"
                ? "مواقع ويب احترافية، أنظمة إدارة شركات، تطبيقات موبايل، وبرامج تدريب تقنية للمؤسسات والأفراد."
                : "Professional Web Applications, Mobile Apps, Management Systems, and Technical Training Solutions."}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/work">{t("nav.work")}</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                {t("btn.contactUs")}
              </ButtonLink>
            </div>

            <div className="mt-10 grid max-w-xl gap-3 text-sm font-semibold text-slate-700 sm:grid-cols-3">
              {[
                language === "ar" ? "تسليم سريع" : "Fast delivery",
                language === "ar" ? "تصميم راقٍ" : "Premium UI",
                language === "ar" ? "أنظمة قابلة للتوسع" : "Scalable systems"
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#19CFFC]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <HeroMockup />
        </div>
      </section>

      {/* Featured Work / Portfolio Showcase Section */}
      <Section id="work" className="bg-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow={language === "ar" ? "معرض الأعمال" : "Featured Work"}
            title={language === "ar" ? "مشاريع متميزة في مختلف المجالات" : "Portfolio highlights across websites and systems"}
            text={language === "ar" ? "تصفح مشاريعنا السابقة في تطوير المواقع وأنظمة إدارة الأعمال." : "Explore our latest production websites and enterprise management solutions."}
          />
          <PortfolioSection initialCategory="websites" />
        </div>
      </Section>

      {/* Services Section */}
      <Section id="services" className="bg-slate-50 border-y border-slate-200/60">
        <div className="container-shell">
          <SectionHeader
            eyebrow={language === "ar" ? "الخدمات" : "Services"}
            title={language === "ar" ? "منتجات رقمية مبنية بوضوح هندسي" : "Digital products built with business clarity"}
            text={language === "ar" ? "نجمع بين جودة الهندسة البرمجية والتصميم الأنيق لتلبية احتياجات الشركات." : "From business websites to enterprise platforms, Mina Tech Soft blends engineering, design, and practical operations."}
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section className="bg-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow={language === "ar" ? "لماذا مينا تك صوفت" : "Why Mina Tech Soft"}
            title={language === "ar" ? "تنفيذ احترافي بتركيز عملي" : "Premium execution without losing practical focus"}
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#19CFFC]/15 text-[#19CFFC]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                </article>
              );
            })}
          </div>
          <div className="mt-10">
            <StatsRow />
          </div>
        </div>
      </Section>

      {/* Tech Stack */}
      <Section className="bg-slate-50 border-y border-slate-200/60">
        <div className="container-shell">
          <SectionHeader
            eyebrow={language === "ar" ? "التقنيات" : "Technologies"}
            title={language === "ar" ? "تقنيات حديثة لبناء حلول قوية" : "Modern stack, selected for real delivery"}
          />
          <TechStack />
        </div>
      </Section>

      {/* Courses & Training */}
      <Section className="bg-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow={language === "ar" ? "الكورسات والتدريب" : "Courses & Training"}
            title={language === "ar" ? "برامج تدريبية تخرج برمجين محترفين" : "Training programs that produce portfolio-ready builders"}
            text={language === "ar" ? "دورات تدريبية مكثفة وتدريب عملي على مشاريع حقيقية." : "Structured courses and internships for students who want to move from theory into practical software work."}
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {courses.map((course) => (
              <article key={course.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
                <h3 className="text-xl font-bold text-slate-900">{course.title}</h3>
                <p className="mt-1 text-sm font-semibold text-[#19CFFC]">{course.duration} . {course.level}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {course.topics.slice(0, 4).map((topic) => (
                    <span key={topic} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                      {topic}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="/courses">
              {language === "ar" ? "استعرض البرامج التدريبية" : "View training programs"}
            </ButtonLink>
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-slate-50 border-t border-slate-200/60">
        <div className="container-shell">
          <SectionHeader
            eyebrow={language === "ar" ? "آراء العملاء" : "Testimonials"}
            title={language === "ar" ? "ثقة من العملة والمتدربين" : "Trusted by clients and learners"}
          />
          <TestimonialsSlider />
        </div>
      </Section>

      {/* Call To Action */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-shell">
          <div className="rounded-[32px] border border-[#19CFFC]/30 bg-gradient-to-br from-[#19CFFC]/10 via-white to-slate-50 p-8 sm:p-12 shadow-card-hover">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#19CFFC]">
                  {language === "ar" ? "ابدأ الآن" : "Start now"}
                </p>
                <h2 className="text-balance text-3xl font-extrabold text-slate-900 md:text-5xl leading-tight">
                  {language === "ar"
                    ? "هل أنت جاهز لبناء مشروعك الرقمي القادم؟"
                    : "Ready to build your next digital product?"}
                </h2>
                <p className="mt-3 max-w-2xl text-slate-600">
                  {language === "ar"
                    ? "تواصل معنا اليوم للحصول على خطة عمل واضحة لموقعك، نظامك، أو تطبيقك."
                    : "Send a message and get a clear path for your website, app, management system, or training program."}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#19CFFC] px-6 text-sm font-bold text-slate-950 shadow-glow transition hover:bg-[#0fbbe5]"
                >
                  <span>{t("btn.whatsapp")}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-sm font-bold text-slate-800 hover:border-[#19CFFC]"
                >
                  {t("nav.contact")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
