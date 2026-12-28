import Link from "next/link";
import { buttonSolid } from "@/lib/styles";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70svh] w-full max-w-[1180px] flex-col justify-center px-5 pt-24 md:px-8">
      <p className="text-[11px] tracking-[0.18em] text-accent uppercase">404</p>
      <h1 className="mt-4 font-display text-5xl uppercase md:text-7xl">This page is not on the site.</h1>
      <p className="mt-5 max-w-lg text-lg text-ink-soft">
        The project or address may have moved. The work section still has the case studies.
      </p>
      <Link href="/#work" className={`${buttonSolid} mt-8 self-start`}>
        View my work
      </Link>
    </div>
  );
}
