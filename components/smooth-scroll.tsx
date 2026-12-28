"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type ScrollApi = {
  scrollToHash: (hash: string) => void;
  setLocked: (locked: boolean) => void;
};

const ScrollContext = createContext<ScrollApi | null>(null);

export function useScrollApi() {
  return useContext(ScrollContext);
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  const scrollToHash = useCallback((hash: string) => {
    const target = document.querySelector(hash);
    if (!(target instanceof HTMLElement)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenisRef.current && !reduced) {
      lenisRef.current.scrollTo(target, { offset: -88 });
    } else {
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
    const nextUrl = `${window.location.pathname}${hash}`;
    window.history.replaceState(null, "", nextUrl);
  }, []);

  const setLocked = useCallback((locked: boolean) => {
    const lenis = lenisRef.current;
    if (!lenis) {
      document.body.style.overflow = locked ? "hidden" : "";
      return;
    }
    if (locked) lenis.stop();
    else lenis.start();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer = 0;

    const refresh = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    };

    if (!reduced) {
      const lenis = new Lenis({
        autoRaf: false,
        lerp: 0.12,
        smoothWheel: true,
        syncTouch: false,
        stopInertiaOnNavigate: true,
      });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const hash = window.location.hash;
      if (hash) {
        window.setTimeout(() => {
          const target = document.querySelector(hash);
          if (target instanceof HTMLElement) lenis.scrollTo(target, { offset: -88, immediate: true });
        }, 60);
      }

      const observer = new ResizeObserver(refresh);
      observer.observe(document.body);
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh).catch(() => undefined);

      return () => {
        window.clearTimeout(timer);
        window.removeEventListener("load", refresh);
        observer.disconnect();
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
        document.body.style.overflow = "";
      };
    }

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  const api = useMemo(() => ({ scrollToHash, setLocked }), [scrollToHash, setLocked]);

  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>;
}
