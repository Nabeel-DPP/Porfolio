"use client";

import { useEffect, useRef } from "react";
import { useFinePointer, useReducedMotion } from "@/lib/client-flags";

export function CursorGlow() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const glowRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const visible = useRef(false);
  const raf = useRef(0);

  useEffect(() => {
    if (!fine || reduced) return;

    const glow = glowRef.current;
    if (!glow) return;

    const onMove = (event: PointerEvent) => {
      target.current.x = event.clientX;
      target.current.y = event.clientY;
      if (!visible.current) {
        visible.current = true;
        current.current.x = event.clientX;
        current.current.y = event.clientY;
        glow.classList.add("cursor-glow--on");
      }
    };

    const onLeave = () => {
      visible.current = false;
      glow.classList.remove("cursor-glow--on");
    };

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.14;
      current.current.y += (target.current.y - current.current.y) * 0.14;
      glow.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0) translate(-50%, -50%)`;
      raf.current = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf.current);
    };
  }, [fine, reduced]);

  if (!fine || reduced) return null;

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
