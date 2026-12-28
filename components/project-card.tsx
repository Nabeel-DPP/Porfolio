"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { MediaFrame, ScreenshotPlaceholder } from "@/components/media-frame";
import type { ProjectCardModel } from "@/content/types";
import { gsap, motionAllowed, useGSAP } from "@/lib/gsap";

export function ProjectCard({
  project,
  index,
}: {
  project: ProjectCardModel;
  index: number;
}) {
  const root = useRef<HTMLElement>(null);
  const number = String(index + 1).padStart(2, "0");

  useGSAP(
    () => {
      if (!motionAllowed()) return;
      gsap.from(root.current, {
        y: 24,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 90%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <article
      ref={root}
      className="group border border-line bg-[rgb(0_0_0/0.22)] backdrop-blur-[6px] transition-colors hover:border-accent"
    >
      <Link href={`/projects/${project.slug}`} className="block focus-visible:outline-none">
        <div className="overflow-hidden border-b border-line">
          {project.image ? (
            <MediaFrame
              src={project.image.src}
              alt={project.image.alt}
              framed={false}
              sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 100vw"
              aspect="wide"
            />
          ) : (
            <ScreenshotPlaceholder directory={project.screenshotDir} />
          )}
        </div>
        <div className="p-5 md:p-6">
          <p className="font-display text-4xl text-accent">{number}</p>
          <h3 className="mt-3 font-display text-2xl leading-none tracking-[0.02em] uppercase md:text-3xl">
            {project.name}
          </h3>
          <p className="mt-2 text-[11px] tracking-[0.16em] text-ink-faint uppercase">
            {project.homeLabel}
            <span className="px-2 text-line-strong">—</span>
            {project.company}
          </p>
          <p className="mt-4 line-clamp-3 text-sm leading-6 text-ink-soft">{project.summary}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-xs tracking-[0.14em] text-ink uppercase transition-colors group-hover:text-accent">
            View case study
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
