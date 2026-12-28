import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import type { ProjectCardModel } from "@/content/types";
import { pageWidth } from "@/lib/styles";

export function SelectedWork({ projects }: { projects: ProjectCardModel[] }) {
  return (
    <section id="work" className="relative z-10 py-16 md:py-24" aria-labelledby="work-heading">
      <div className={pageWidth}>
        <SectionHeading
          id="work-heading"
          index="01"
          eyebrow="Work"
          title="Selected projects"
          align="between"
        >
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-ink uppercase hover:text-accent"
          >
            Browse case studies
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </SectionHeading>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
