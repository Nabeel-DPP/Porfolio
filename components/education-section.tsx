import { education } from "@/content/education";
import { pageWidth } from "@/lib/styles";

export function EducationSection() {
  return (
    <section id="education" className="relative z-10 pb-8" aria-labelledby="education-heading">
      <div className={`${pageWidth} border-t border-line pt-12`}>
        <p className="text-[11px] tracking-[0.2em] text-accent uppercase">05 / Education</p>
        <p className="mt-4 font-display text-4xl text-accent uppercase">{education.dates}</p>
        <h2 id="education-heading" className="mt-3 font-display text-4xl uppercase md:text-5xl">
          {education.degree}
        </h2>
        <p className="mt-3 text-lg text-ink-soft">{education.school}</p>
      </div>
    </section>
  );
}
