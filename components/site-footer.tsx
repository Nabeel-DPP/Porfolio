import Link from "next/link";
import { avatarAsset } from "@/content/avatar";
import { navItems } from "@/content/navigation";
import { profile } from "@/content/profile";

export function SiteFooter({ resumeAvailable }: { resumeAvailable: boolean }) {
  return (
    <footer className="relative z-10 border-t border-line">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-8 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-display text-3xl uppercase">{profile.name}</p>
          <p className="mt-2 text-sm text-ink-soft">
            {profile.title}
            <span className="px-2 text-ink-faint">/</span>
            {profile.location}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm tracking-[0.08em] text-ink-soft uppercase">
          {navItems.map((item) => (
            <Link key={item.id} href={item.href} className="hover:text-accent">
              {item.label}
            </Link>
          ))}
          <a href={`mailto:${profile.email}`} className="hover:text-accent">
            Email
          </a>
          {resumeAvailable ? (
            <a href={avatarAsset.resumePath} download className="hover:text-accent">
              Resume
            </a>
          ) : null}
        </nav>
      </div>
      <div className="mx-auto w-full max-w-[1180px] px-5 pb-8 text-[11px] tracking-[0.14em] text-ink-faint uppercase md:px-8">
        © {profile.copyrightYear} {profile.name}
      </div>
    </footer>
  );
}
