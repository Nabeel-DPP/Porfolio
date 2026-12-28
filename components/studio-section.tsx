import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { education } from "@/content/education";
import { processSteps } from "@/content/process";
import { aboutParagraphs, profile } from "@/content/profile";
import { skillGroups } from "@/content/skills";
import { pageWidth } from "@/lib/styles";

const featuredSkills = skillGroups
  .flatMap((group) => group.skills)
  .filter((skill) =>
    [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "MongoDB",
      "Express.js",
      "Tailwind CSS",
      "Docker",
      "Socket.io",
      "BrightSign",
    ].includes(skill.label),
  );

export function StudioSection() {
  return (
    <section
      id="about"
      className="relative z-10 border-y border-line py-16 md:py-24"
      aria-labelledby="about-heading"
    >
      <div className={`${pageWidth} grid gap-8 lg:grid-cols-12`}>
        <div className="space-y-10 border border-line bg-[rgb(0_0_0/0.25)] p-6 backdrop-blur-[6px] md:p-8 lg:col-span-4">
          <div>
            <p className="text-[11px] tracking-[0.2em] text-accent uppercase">Education</p>
            <p className="mt-4 font-display text-3xl text-accent uppercase">{education.dates}</p>
            <h2 id="about-heading" className="mt-3 font-display text-3xl leading-none uppercase">
              {education.degree}
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink-soft">{education.school}</p>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.2em] text-accent uppercase">Skills</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {featuredSkills.map((skill) => (
                <li key={skill.label}>
                  {skill.href ? (
                    <Link
                      href={skill.href}
                      className="inline-flex border border-line px-3 py-1.5 text-[11px] tracking-[0.12em] text-ink uppercase transition-colors hover:border-accent hover:text-accent"
                    >
                      {skill.label}
                    </Link>
                  ) : (
                    <span className="inline-flex border border-line px-3 py-1.5 text-[11px] tracking-[0.12em] text-ink uppercase">
                      {skill.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <Link
              href="/#skills"
              className="mt-5 inline-flex items-center gap-2 text-[11px] tracking-[0.14em] text-ink-soft uppercase hover:text-accent"
            >
              Full capability list
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="border border-line bg-[rgb(0_0_0/0.25)] p-6 backdrop-blur-[6px] md:p-8 lg:col-span-4">
          <p className="text-[11px] tracking-[0.2em] text-accent uppercase">Work process</p>
          <ol className="relative mt-8 space-y-7 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-line">
            {processSteps.map((step) => (
              <li key={step.number} className="relative grid grid-cols-[32px_1fr] gap-4">
                <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-accent bg-black text-[11px] text-accent">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl uppercase">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">{step.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="flex flex-col justify-between surface-accent p-6 text-white md:p-8 lg:col-span-4">
          <div>
            <p className="font-display text-6xl leading-none opacity-70">&ldquo;</p>
            <p className="mt-2 text-lg leading-8 md:text-xl">
              {aboutParagraphs[0]}
            </p>
          </div>
          <div className="mt-10">
            <p className="font-script text-3xl">{profile.name}</p>
            <Link
              href="/#contact"
              className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase"
            >
              Let&apos;s create something useful together
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
