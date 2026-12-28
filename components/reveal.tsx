"use client";

import { gsap, motionAllowed, useGSAP } from "@/lib/gsap";
import type { ReactNode } from "react";
import { useRef } from "react";

export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!motionAllowed()) return;
      const nodes = root.current?.querySelectorAll("[data-reveal]");
      if (!nodes?.length) return;
      gsap.from(nodes, {
        y: 18,
        duration: 0.8,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 86%",
          once: true,
        },
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
