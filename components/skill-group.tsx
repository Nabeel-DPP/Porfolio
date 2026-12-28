import Link from "next/link";
import { TechIcon } from "@/components/tech-icon";
import type { SkillGroupData } from "@/content/types";

export function SkillGroup({ group }: { group: SkillGroupData }) {
  return (
    <div data-reveal className="grid gap-4 border-b border-line py-7 md:grid-cols-12 md:gap-8">
      <h3 className="text-[11px] tracking-[0.18em] text-accent uppercase md:col-span-3">
        {group.title}
      </h3>
      <ul className="flex flex-wrap gap-2 md:col-span-9">
        {group.skills.map((skill) => {
          const className =
            "inline-flex items-center gap-2 border border-line bg-[rgb(0_0_0/0.28)] px-3 py-2 text-sm text-ink transition-colors hover:border-accent hover:text-accent";
          const content = (
            <>
              <TechIcon name={skill.icon} className="h-4 w-4 shrink-0" />
              <span>{skill.label}</span>
            </>
          );
          return (
            <li key={skill.label}>
              {skill.href ? (
                <Link href={skill.href} className={className}>
                  {content}
                </Link>
              ) : (
                <span className={className}>{content}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
