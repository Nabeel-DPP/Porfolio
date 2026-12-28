"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import type { PointerTarget } from "@/components/avatar-scene";
import { PortraitFallback } from "@/components/portrait-fallback";
import { useFinePointer, useReducedMotion, useWebGL } from "@/lib/client-flags";

const AvatarScene = dynamic(
  () => import("@/components/avatar-scene").then((mod) => mod.AvatarScene),
  { ssr: false },
);

function clamp(value: number) {
  return Math.max(-1, Math.min(1, value));
}

export function HeroVisual({
  sectionRef,
  portraitSrc,
  modelSrc,
}: {
  sectionRef: RefObject<HTMLElement | null>;
  portraitSrc: string | null;
  modelSrc: string | null;
}) {
  const pointerRef = useRef<PointerTarget>({ x: 0, y: 0, active: false });
  const frameRef = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const webgl = useWebGL();
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [tracked, setTracked] = useState(false);
  const interactive = fine && !reduced;
  const showModel = Boolean(modelSrc) && webgl && !failed && (interactive || !portraitSrc);

  const onReady = useCallback(() => setReady(true), []);
  const onError = useCallback(() => setFailed(true), []);
  const onTracked = useCallback((value: boolean) => setTracked(value), []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reduced || !fine) return;
      const rect = section.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const x = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1);
      const y = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1);
      pointerRef.current = { x, y, active: true };
      const frame = frameRef.current;
      if (frame && !showModel) {
        frame.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)`;
      }
    };

    const onLeave = () => {
      pointerRef.current = { x: 0, y: 0, active: false };
      if (frameRef.current) frameRef.current.style.transform = "";
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [fine, reduced, sectionRef, showModel]);

  return (
    <div className="relative mx-auto w-full max-w-[480px] lg:mx-0 lg:justify-self-end">
      <div
        ref={frameRef}
        className="relative aspect-[4/5] w-full border border-line bg-[#14161c] transition-transform duration-300 ease-out lg:h-[min(640px,calc(100svh-9rem))] lg:w-auto"
      >
        <PortraitFallback src={portraitSrc} />
        {showModel && modelSrc ? (
          <div
            className={
              ready
                ? "absolute inset-0 opacity-100 transition-opacity duration-500 motion-reduce:transition-none"
                : "absolute inset-0 opacity-0"
            }
          >
            <AvatarScene
              modelSrc={modelSrc}
              pointerRef={pointerRef}
              interactive={interactive}
              motion={!reduced}
              onReady={onReady}
              onError={onError}
              onTracked={onTracked}
            />
          </div>
        ) : null}
        {ready && tracked && interactive ? (
          <p className="absolute right-4 bottom-4 z-10 font-mono text-[10px] tracking-[0.14em] text-ink-faint uppercase">
            Follows the pointer
          </p>
        ) : null}
      </div>
    </div>
  );
}
