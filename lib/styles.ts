export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export const pageWidth = "mx-auto w-full max-w-[1180px] px-5 md:px-8";

export const buttonSolid =
  "inline-flex items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-medium tracking-[0.04em] text-white uppercase transition-colors hover:bg-accent-deep";

export const buttonGhost =
  "inline-flex items-center justify-center gap-2 border border-accent px-5 py-3 text-sm font-medium tracking-[0.04em] text-white uppercase transition-colors hover:bg-accent";

export const buttonQuiet =
  "inline-flex items-center justify-center gap-2 px-1 py-3 text-sm tracking-[0.04em] text-ink-soft uppercase transition-colors hover:text-accent";
