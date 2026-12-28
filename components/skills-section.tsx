import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SkillGroup } from "@/components/skill-group";
import { skillGroups } from "@/content/skills";
import { pageWidth } from "@/lib/styles";

export function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 py-16 md:py-24" aria-labelledby="skills-heading">
      <div className={pageWidth}>
        <Reveal>
          <SectionHeading
            id="skills-heading"
            index="03"
            eyebrow="Capabilities"
            title="Skills"
          >
            <p>
              Production tools from the resume. Linked labels open a case study where that tool is
              documented.
            </p>
          </SectionHeading>
          <div className="mt-10 border-t border-line">
            {skillGroups.map((group) => (
              <SkillGroup key={group.id} group={group} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
