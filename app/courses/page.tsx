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
      <section className="bg-premium-radial pt-36">
        <div className="container-shell pb-20 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-cyanGlow">Courses & Training</p>
          <h1 className="mx-auto max-w-4xl text-balance text-4xl font-semibold text-white md:text-7xl">
            Practical training for students who want to build
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-slate-300">
            Diplomas, courses, internships, mentorship, code reviews, and student projects that turn learning into proof.
          </p>
        </div>
      </section>

      <Section>
        <div className="container-shell">
          <SectionHeader eyebrow="Programs" title="Choose your learning path" />
          <div className="grid gap-6 md:grid-cols-2">
            {courses.map((course) => (
              <article key={course.title} className="gradient-border glass rounded-3xl p-7">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl font-semibold text-white">{course.title}</h2>
                  <span className="rounded-full bg-cyanGlow px-3 py-1 text-xs font-bold text-ink">{course.duration}</span>
                </div>
                <p className="text-sm font-semibold text-cyanGlow">{course.level}</p>
                <div className="mt-6">
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Topics covered</h3>
                  <div className="flex flex-wrap gap-2">
                    {course.topics.map((topic) => (
                      <span key={topic} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6">
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Learning outcomes</h3>
                  <ul className="grid gap-2 text-sm text-slate-300">
                    {course.outcomes.map((outcome) => (
                      <li key={outcome}>+ {outcome}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7">
                  <ButtonLink href="/contact">Apply now</ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-white/[0.025]">
        <div className="container-shell">
          <SectionHeader eyebrow="Student Journey" title="From fundamentals to real projects" />
          <div className="grid gap-4 md:grid-cols-5">
            {["Assess", "Learn", "Practice", "Review", "Launch"].map((step, index) => (
              <div key={step} className="glass rounded-3xl p-5">
                <span className="text-sm font-semibold text-cyanGlow">0{index + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-white">{step}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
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

      <Section>
        <div className="container-shell grid gap-6 lg:grid-cols-3">
          {["Certificates", "Student Projects", "Internship Program"].map((title) => (
            <article key={title} className="glass rounded-3xl p-7">
              <h2 className="text-2xl font-semibold text-white">{title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-400">
                {title === "Certificates" && "Certificates recognize completed work, attendance, and practical project delivery."}
                {title === "Student Projects" && "Students build real portfolio pieces such as apps, dashboards, APIs, and landing pages."}
                {title === "Internship Program" && "The internship simulates team delivery with task ownership, reviews, and professional habits."}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="bg-white/[0.025]">
        <div className="container-shell">
          <SectionHeader eyebrow="Testimonials" title="What learners say" />
          <TestimonialsSlider />
        </div>
      </Section>

      <Section>
        <div className="container-shell">
          <SectionHeader eyebrow="FAQ" title="Training questions" />
          <div className="mx-auto grid max-w-3xl gap-4">
            {[
              ["Do I need previous experience?", "Some paths start from fundamentals, while backend and internships are better for students with basics."],
              ["Are projects included?", "Yes. Every track includes practical project work and feedback."],
              ["Can companies request private training?", "Yes. Mina Tech Soft can prepare custom technical training for teams or student groups."]
            ].map(([question, answer]) => (
              <details key={question} className="glass rounded-2xl p-5">
                <summary className="cursor-pointer font-semibold text-white">{question}</summary>
                <p className="mt-4 text-sm leading-7 text-slate-400">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
