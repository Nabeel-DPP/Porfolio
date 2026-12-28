"use client";

import Link from "next/link";
import { useRef } from "react";
import { experience } from "@/content/experience";
import { gsap, motionAllowed, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/styles";

export function ExperienceTimeline() {
  const root = useRef<HTMLOListElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!motionAllowed() || !progress.current) return;
      gsap.fromTo(
        progress.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 70%",
            end: "bottom 60%",
            scrub: true,
          },
        },
      );
    },
    { scope: root },
  );

  return (
    <div className="relative mt-14">
      <div className="absolute top-0 bottom-0 left-[7px] w-px bg-line" aria-hidden="true" />
      <span
        ref={progress}
        className={cn(
          "absolute top-0 bottom-0 left-[7px] w-px origin-top bg-accent",
          "motion-reduce:scale-y-100",
        )}
        aria-hidden="true"
      />
      <ol ref={root} className="space-y-12">
        {experience.map((role) => (
          <li key={role.id} className="relative pl-10" data-reveal>
            <span
              className="absolute top-1.5 left-0 h-4 w-4 rounded-full border border-accent bg-black"
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <p className="text-[11px] tracking-[0.16em] text-accent uppercase">
                {role.dates}
              </p>
              {role.concurrent ? (
                <span className="border border-accent px-2 py-1 text-[10px] tracking-[0.14em] text-accent uppercase">
                  Part-time · concurrent
                </span>
              ) : null}
              {role.current ? (
                <span className="text-[10px] tracking-[0.14em] text-ink-soft uppercase">
                  Current
                </span>
              ) : null}
            </div>
            <h3 className="mt-3 font-display text-4xl uppercase md:text-5xl">{role.company}</h3>
            <p className="mt-2 text-ink">
              {role.title}
              <span className="text-ink-faint"> · {role.meta}</span>
            </p>
            <p className="mt-1 text-sm text-ink-faint">{role.location}</p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-ink-soft md:text-base md:leading-7">
              {role.points.map((point) => (
                <li key={point} className="grid grid-cols-[auto_1fr] gap-3">
                  <span className="mt-2 h-px w-4 bg-line-strong" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            {role.projectSlug && role.projectLabel ? (
              <Link
                href={`/projects/${role.projectSlug}`}
                className="mt-5 inline-flex text-sm text-accent hover:text-ink"
              >
                Case study: {role.projectLabel}
              </Link>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
