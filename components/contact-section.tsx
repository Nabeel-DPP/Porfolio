import { Download, Mail, MapPin, Phone } from "lucide-react";
import { avatarAsset } from "@/content/avatar";
import { profile } from "@/content/profile";
import { buttonGhost, buttonSolid, pageWidth } from "@/lib/styles";

export function ContactSection({ resumeAvailable }: { resumeAvailable: boolean }) {
  return (
    <section
      id="contact"
      className="relative z-10 border-t border-line py-20 md:py-28"
      aria-labelledby="contact-heading"
    >
      <div className={`${pageWidth} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-7">
          <p className="text-[11px] tracking-[0.2em] text-accent uppercase">06 / Contact</p>
          <h2
            id="contact-heading"
            className="mt-4 font-display text-[clamp(3.2rem,8vw,6.5rem)] leading-[0.9] uppercase"
          >
            Let&apos;s work together
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-ink-soft">
            Email is the direct way to reach me about product work and engineering roles.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className={buttonSolid}>
              Email Nabeel
            </a>
            <a href={`tel:${profile.phoneHref}`} className={buttonGhost}>
              Call
            </a>
            {resumeAvailable ? (
              <a href={avatarAsset.resumePath} download className={buttonGhost}>
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>
            ) : null}
          </div>
        </div>

        <ul className="space-y-5 lg:col-span-5 lg:pt-14">
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-start gap-3 text-ink transition-colors hover:text-accent"
            >
              <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-full border border-accent text-accent">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[11px] tracking-[0.16em] text-ink-faint uppercase">
                  Email
                </span>
                <span className="mt-1 block break-all text-lg">{profile.email}</span>
              </span>
            </a>
          </li>
          <li>
            <a
              href={`tel:${profile.phoneHref}`}
              className="inline-flex items-start gap-3 text-ink transition-colors hover:text-accent"
            >
              <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-full border border-accent text-accent">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[11px] tracking-[0.16em] text-ink-faint uppercase">
                  Phone
                </span>
                <span className="mt-1 block text-lg">{profile.phoneDisplay}</span>
              </span>
            </a>
          </li>
          <li className="inline-flex items-start gap-3 text-ink">
            <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-full border border-accent text-accent">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[11px] tracking-[0.16em] text-ink-faint uppercase">
                Location
              </span>
              <span className="mt-1 block text-lg">{profile.location}</span>
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
