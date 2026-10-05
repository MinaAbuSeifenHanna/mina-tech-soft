import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { Section, SectionHeader } from "@/components/section";
import { TestimonialsSlider } from "@/components/testimonials-slider";
import { courses } from "@/lib/data";

export const metadata: Metadata = {
  title: "Courses & Training",
  description: "Flutter, web development, backend development, and internship programs by Mina Tech Soft."
};

export default function CoursesPage() {
  return (
    <>
      <section className="bg-premium-radial pt-28 pb-16 md:pt-36 md:pb-20 border-b border-slate-200/60 text-center">
        <div className="container-shell">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#19CFFC]">Courses & Training</p>
          <h1 className="mx-auto max-w-4xl text-balance text-4xl font-extrabold text-slate-900 md:text-6xl">
            Practical training for students who want to build
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">
            Diplomas, courses, internships, mentorship, code reviews, and student projects that turn learning into proof.
          </p>
        </div>
      </section>

      <Section className="bg-white">
        <div className="container-shell">
          <SectionHeader eyebrow="Programs" title="Choose your learning path" />
          <div className="grid gap-6 md:grid-cols-2">
            {courses.map((course) => (
              <article key={course.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-card">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl font-extrabold text-slate-900">{course.title}</h2>
                  <span className="rounded-full bg-[#19CFFC] px-3 py-1 text-xs font-bold text-slate-950">{course.duration}</span>
                </div>
                <p className="text-sm font-bold text-[#19CFFC]">{course.level}</p>
                <div className="mt-6">
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">Topics covered</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {course.topics.map((topic) => (
                      <span key={topic} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6">
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">Learning outcomes</h3>
                  <ul className="grid gap-1.5 text-sm font-semibold text-slate-700">
                    {course.outcomes.map((outcome) => (
                      <li key={outcome}>+ {outcome}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7 pt-4 border-t border-slate-100">
                  <ButtonLink href="/contact">Apply now</ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-slate-50 border-y border-slate-200/60">
        <div className="container-shell">
          <SectionHeader eyebrow="Student Journey" title="From fundamentals to real projects" />
          <div className="grid gap-4 md:grid-cols-5">
            {["Assess", "Learn", "Practice", "Review", "Launch"].map((step, index) => (
              <div key={step} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
                <span className="text-xs font-extrabold text-[#19CFFC]">0{index + 1}</span>
                <h3 className="mt-3 text-lg font-extrabold text-slate-900">{step}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-600">
                  {index === 0 && "Set level and choose the right learning path."}
                  {index === 1 && "Build the technical foundation with guided sessions."}
                  {index === 2 && "Create features, tasks, and mini projects."}
                  {index === 3 && "Receive feedback through code reviews and mentoring."}
                  {index === 4 && "Present final projects and portfolio outcomes."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
