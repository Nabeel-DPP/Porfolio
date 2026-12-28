"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto flex min-h-[70svh] w-full max-w-[1180px] flex-col justify-center px-5 pt-24 md:px-8">
      <p className="text-[11px] tracking-[0.18em] text-accent uppercase">Error</p>
      <h1 className="mt-4 font-display text-5xl uppercase">Something went wrong loading this page.</h1>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex self-start bg-accent px-5 py-3 text-sm tracking-[0.04em] text-white uppercase"
      >
        Try again
      </button>
    </div>
  );
}
