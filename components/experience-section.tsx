import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { pageWidth } from "@/lib/styles";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative z-10 py-16 md:py-24"
      aria-labelledby="experience-heading"
    >
      <div className={pageWidth}>
        <Reveal>
          <SectionHeading
            id="experience-heading"
            index="04"
            eyebrow="Experience"
            title="Professional experience"
          >
            <p>
              Pixalbotics is part-time and overlaps other roles. These periods are not added together.
              The three years above matches the resume, not a sum of the rows below.
            </p>
          </SectionHeading>
          <ExperienceTimeline />
        </Reveal>
      </div>
    </section>
  );
}
