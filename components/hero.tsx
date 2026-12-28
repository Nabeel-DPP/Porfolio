"use client";

import Link from "next/link";
import { useRef } from "react";
import { Download, ArrowRight, Globe } from "lucide-react";
import { avatarAsset } from "@/content/avatar";
import { profile } from "@/content/profile";
import { gsap, motionAllowed, useGSAP } from "@/lib/gsap";
import { buttonGhost, buttonQuiet, buttonSolid } from "@/lib/styles";

export function Hero({ resumeAvailable }: { resumeAvailable: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!motionAllowed()) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-hero]");
      gsap.set(items, { autoAlpha: 0, y: 18 });
      gsap.to(items, {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.07,
        ease: "power3.out",
        delay: 0.05,
      });
      const safety = window.setTimeout(() => {
        gsap.set(items, { clearProps: "opacity,visibility,transform" });
      }, 2200);
      return () => window.clearTimeout(safety);
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative z-10 flex min-h-[100svh] items-end overflow-hidden pt-10 pb-16 md:items-center md:pt-14 md:pb-24"
    >
      {/* Only greeting + name sit near the top — nothing else moves */}
      <div className="pointer-events-none absolute inset-x-0 top-5 z-[11] md:top-7">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8 lg:grid lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p
              data-hero
              className="pointer-events-auto font-script text-3xl text-accent md:text-4xl"
            >
              Hello, I&apos;m
            </p>
            <h1
              data-hero
              className="pointer-events-auto mt-1 font-display text-[clamp(3.8rem,10vw,7.5rem)] leading-[0.85] text-shadow-hero uppercase"
            >
              <span className="block">Nabeel</span>
              <span className="block">Hussain</span>
            </h1>
          </div>
        </div>
      </div>

      <div className="relative mx-auto grid w-full max-w-[1180px] items-end gap-10 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {/* Invisible spacer = original greeting/name height so title+CTAs stay put */}
          <div
            className="invisible pointer-events-none select-none"
            aria-hidden="true"
          >
            <p className="font-script text-3xl md:text-4xl">Hello, I&apos;m</p>
            <p className="mt-2 font-display text-[clamp(3.8rem,10vw,7.5rem)] leading-[0.9] uppercase">
              Nabeel Hussain
            </p>
          </div>
          <p
            data-hero
            className="mt-4 font-display text-[clamp(1.4rem,3vw,2.2rem)] tracking-[0.04em] text-accent uppercase"
          >
            {profile.title}
          </p>
          <p data-hero className="mt-5 max-w-xl text-sm leading-7 text-ink-soft md:text-base md:leading-8">
            {profile.supporting}
          </p>
          <p
            data-hero
            className="mt-6 inline-flex items-center gap-2 text-xs tracking-[0.16em] text-ink uppercase"
          >
            <Globe className="h-4 w-4 text-accent" aria-hidden="true" />
            Based in {profile.location}
          </p>
          <div data-hero className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/#work" className={buttonSolid}>
              View my work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/#contact" className={buttonGhost}>
              Let&apos;s talk
            </Link>
            {resumeAvailable ? (
              <a href={avatarAsset.resumePath} download className={buttonQuiet}>
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>
            ) : null}
          </div>
        </div>

        <div data-hero className="lg:col-span-4 lg:justify-self-end">
          <ul className="space-y-6 border-l border-line pl-5">
            <li>
              <p className="font-display text-5xl text-accent md:text-6xl">3+</p>
              <p className="mt-1 text-xs tracking-[0.14em] text-ink-soft uppercase">
                Years experience
              </p>
            </li>
            <li>
              <p className="font-display text-5xl text-accent md:text-6xl">8</p>
              <p className="mt-1 text-xs tracking-[0.14em] text-ink-soft uppercase">
                Documented case studies
              </p>
            </li>
            <li>
              <p className="font-display text-5xl text-accent md:text-6xl">5</p>
              <p className="mt-1 text-xs tracking-[0.14em] text-ink-soft uppercase">
                Documented roles
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
