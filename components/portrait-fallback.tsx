"use client";

import Image from "next/image";
import { useState } from "react";

export function PortraitFallback({ src }: { src: string | null }) {
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(src) && !failed;

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#14161c]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgba(122,162,255,0.2),transparent_46%)]"
      />
      <div className="pointer-events-none absolute inset-3 border border-line" aria-hidden="true" />
      {showPhoto && src ? (
        <Image
          src={src}
          alt="Portrait of Nabeel Hussain"
          fill
          priority
          sizes="(min-width: 1024px) 38vw, 92vw"
          className="object-cover object-top"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="relative flex h-full flex-col justify-between p-6 md:p-8">
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-ink-faint">
            <span>PORTRAIT</span>
            <span>LAHORE</span>
          </div>
          <div>
            <p className="font-serif text-[clamp(5.5rem,14vw,8.5rem)] leading-[0.8] tracking-[-0.05em]">
              NH
            </p>
            <p className="mt-4 text-sm text-ink-soft">Nabeel Hussain</p>
          </div>
          <p className="max-w-[16rem] font-mono text-[11px] leading-relaxed text-ink-faint">
            Add public/images/profile/portrait.webp or a rigged public/models/avatar.glb.
          </p>
        </div>
      )}
    </div>
  );
}
