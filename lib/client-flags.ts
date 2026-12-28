"use client";

import { useSyncExternalStore } from "react";

function subscribeMedia(query: string, onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => subscribeMedia("(prefers-reduced-motion: reduce)", onChange),
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

export function useFinePointer() {
  return useSyncExternalStore(
    (onChange) =>
      subscribeMedia("(hover: hover) and (pointer: fine)", onChange),
    () => window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    () => false,
  );
}

function canUseWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function useWebGL() {
  return useSyncExternalStore(
    () => () => {},
    () => canUseWebGL(),
    () => false,
  );
}
