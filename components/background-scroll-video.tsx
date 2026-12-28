"use client";

import { useRef } from "react";
import { avatarAsset } from "@/content/avatar";
import { gsap, motionAllowed, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/client-flags";

/**
 * Sandwich stack (back → front):
 * 1. solid stage color
 * 2. PORTFOLIO watermark
 * 3. person cutout video (transparent background) so the face covers the letters
 * 4. soft veil
 */
export function BackgroundScrollVideo() {
  const root = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const markRef = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const video = videoRef.current;
      const mark = markRef.current;
      if (!video) return;

      video.muted = true;
      video.playsInline = true;
      video.preload = "auto";
      video.setAttribute("playsinline", "true");
      video.setAttribute("webkit-playsinline", "true");
      video.pause();

      const proxy = { time: 0 };
      let tween: gsap.core.Tween | null = null;
      let fade: ScrollTrigger | null = null;

      const clear = () => {
        tween?.scrollTrigger?.kill();
        tween?.kill();
        tween = null;
        fade?.kill();
        fade = null;
        video.pause();
      };

      const bind = () => {
        clear();
        const duration = video.duration;
        if (!Number.isFinite(duration) || duration <= 0) return;

        if (!motionAllowed() || reduced) {
          video.currentTime = 0;
          if (mark) gsap.set(mark, { autoAlpha: 1 });
          return;
        }

        video.currentTime = 0.001;
        proxy.time = 0;

        tween = gsap.to(proxy, {
          time: duration,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.1,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            const next = proxy.time;
            if (Math.abs(video.currentTime - next) >= 0.001) {
              video.currentTime = next;
            }
          },
        });

        if (mark) {
          gsap.set(mark, { autoAlpha: 1, y: 0 });
          fade = ScrollTrigger.create({
            start: "top top",
            end: "+=90%",
            scrub: true,
            onUpdate: (self) => {
              gsap.set(mark, {
                autoAlpha: 1 - self.progress * 0.85,
                y: self.progress * -40,
              });
            },
          });
        }

        ScrollTrigger.refresh();
      };

      const onMeta = () => bind();
      if (video.readyState >= 1) bind();
      else video.addEventListener("loadedmetadata", onMeta);

      void video.load();

      const onVisibility = () => {
        if (document.hidden) video.pause();
      };
      document.addEventListener("visibilitychange", onVisibility);

      return () => {
        video.removeEventListener("loadedmetadata", onMeta);
        document.removeEventListener("visibilitychange", onVisibility);
        clear();
      };
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <div
      ref={root}
      className="pointer-events-none fixed inset-0 z-0 isolate overflow-hidden"
      aria-hidden="true"
    >
      {/* Stage behind everything */}
      <div className="absolute inset-0 bg-[#1a0505]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#5a0a0a_0%,transparent_55%)]" />

      {/* Behind the face — letters peek around head/shoulders */}
      <p
        ref={markRef}
        className="absolute top-[10%] left-1/2 z-[1] w-[160%] -translate-x-1/2 text-center font-display text-[clamp(5.5rem,26vw,18rem)] leading-none text-accent select-none"
      >
        PORTFOLIO
      </p>

      {/* Cutout (alpha WebM) sits ON TOP of PORTFOLIO */}
      <video
        ref={videoRef}
        className="absolute inset-0 z-[2] mx-auto h-full w-full max-w-[1200px] bg-transparent object-contain object-[center_20%] md:object-[center_12%]"
        src={avatarAsset.personCutoutPath}
        poster={avatarAsset.personCutoutPosterPath}
        muted
        playsInline
        preload="auto"
        tabIndex={-1}
      />

      {/* Soft top/bottom only — keep mid clear so face covers letters cleanly */}
      <div className="absolute inset-0 z-[3] bg-[linear-gradient(180deg,rgb(0_0_0/0.35)_0%,transparent_22%,transparent_58%,rgb(0_0_0/0.62)_100%)]" />
    </div>
  );
}
