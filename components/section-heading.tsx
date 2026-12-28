import type { ReactNode } from "react";

export function SectionHeading({
  index,
  eyebrow,
  title,
  children,
  id,
  align = "left",
}: {
  index: string;
  eyebrow: string;
  title: string;
  children?: ReactNode;
  id?: string;
  align?: "left" | "between";
}) {
  return (
    <div className={align === "between" ? "w-full" : "max-w-3xl"} data-reveal>
      <div
        className={
          align === "between"
            ? "flex flex-col gap-4 border-b border-line pb-5 md:flex-row md:items-end md:justify-between"
            : ""
        }
      >
        <div>
          <p className="text-[11px] tracking-[0.2em] text-accent uppercase">
            {index} / {eyebrow}
          </p>
          <h2
            id={id}
            className="mt-3 font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.92] uppercase"
          >
            {title}
          </h2>
        </div>
        {align === "between" && children ? (
          <div className="max-w-md text-sm leading-6 text-ink-soft md:text-right">{children}</div>
        ) : null}
      </div>
      {align === "left" && children ? (
        <div className="mt-5 max-w-2xl text-sm leading-7 text-ink-soft md:text-base md:leading-8">
          {children}
        </div>
      ) : null}
    </div>
  );
}
