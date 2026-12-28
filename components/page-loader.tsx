"use client";

import { useEffect, useId, useState } from "react";
import { useReducedMotion } from "@/lib/client-flags";

const MIN_VISIBLE_MS = 1100;
const FADE_MS = 520;

export function PageLoader() {
  const reduced = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const maskId = `loader-mask-${uid}`;
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      return;
    }

    const started = performance.now();
    let fadeTimer: number | undefined;
    let hideTimer: number | undefined;
    let cancelled = false;

    const finish = () => {
      const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - started));
      fadeTimer = window.setTimeout(() => {
        if (cancelled) return;
        setExiting(true);
        hideTimer = window.setTimeout(() => {
          if (!cancelled) setVisible(false);
        }, FADE_MS);
      }, wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    document.documentElement.classList.add("is-loading");

    return () => {
      cancelled = true;
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      window.removeEventListener("load", finish);
      document.documentElement.classList.remove("is-loading");
    };
  }, [reduced]);

  useEffect(() => {
    if (!visible) document.documentElement.classList.remove("is-loading");
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`page-loader${exiting ? " page-loader--exit" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="page-loader__orb">
        <svg width="100" height="100" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <mask id={maskId} className="page-loader__mask">
              <polygon points="0,0 100,0 100,100 0,100" fill="black" />
              <polygon points="25,25 75,25 50,75" fill="white" />
              <polygon points="50,25 75,75 25,75" fill="white" />
              <polygon points="35,35 65,35 50,65" fill="white" />
              <polygon points="35,35 65,35 50,65" fill="white" />
              <polygon points="35,35 65,35 50,65" fill="white" />
              <polygon points="35,35 65,35 50,65" fill="white" />
            </mask>
          </defs>
        </svg>
        <div
          className="page-loader__box"
          style={{
            WebkitMaskImage: `url(#${maskId})`,
            maskImage: `url(#${maskId})`,
          }}
        />
      </div>
      <p className="page-loader__label font-display">Nabeel Hussain</p>
    </div>
  );
}
