"use client";

import Image from "next/image";
import { useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";

export function ScreenshotPlaceholder({
  directory,
  withheld = false,
}: {
  directory?: string;
  withheld?: boolean;
}) {
  return (
    <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 bg-black/40 px-6 py-12 text-center">
      <p className="text-[11px] tracking-[0.16em] text-accent uppercase">Screenshot</p>
      <p className="font-display text-3xl uppercase">
        {withheld ? "Screenshots withheld" : "Project screenshots coming soon"}
      </p>
      <p className="max-w-md text-sm leading-6 text-ink-faint">
        {withheld
          ? "Display is turned off for this project until permission is confirmed."
          : directory
            ? `Add images to public/${directory}.`
            : "Images for this project have not been added yet."}
      </p>
    </div>
  );
}

export function MediaFrame({
  src,
  alt,
  sizes,
  priority = false,
  framed = false,
  note,
  aspect = "wide",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  framed?: boolean;
  note?: string;
  aspect?: "wide" | "tall" | "square";
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return <ScreenshotPlaceholder />;

  const frameClass =
    aspect === "tall"
      ? "relative aspect-[4/5] w-full max-h-[70vh] md:aspect-[3/4]"
      : aspect === "square"
        ? "relative aspect-square w-full"
        : "relative aspect-[16/10] w-full";

  return (
    <figure className="bg-black/50">
      {framed ? (
        <div className="p-3 md:p-4">
          <div className="mb-3 flex items-center justify-between px-1">
            <span className="text-[10px] tracking-[0.16em] text-ink-faint uppercase">Player</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          </div>
          <div className="relative aspect-video w-full bg-black">
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              priority={priority}
              quality={90}
              className="object-contain"
              onLoad={() => ScrollTrigger.refresh()}
              onError={() => setFailed(true)}
            />
          </div>
        </div>
      ) : (
        <div className={`${frameClass} bg-black/30`}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            quality={90}
            className="object-contain object-top"
            onLoad={() => ScrollTrigger.refresh()}
            onError={() => setFailed(true)}
          />
        </div>
      )}
      {note ? (
        <figcaption className="border-t border-line px-4 py-3 font-mono text-[11px] leading-relaxed text-ink-faint">
          {note}
        </figcaption>
      ) : null}
    </figure>
  );
}
