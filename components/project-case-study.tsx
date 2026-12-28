import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ContactSection } from "@/components/contact-section";
import { MediaFrame, ScreenshotPlaceholder } from "@/components/media-frame";
import { ProjectGallery } from "@/components/project-gallery";
import type { GalleryImage, Project } from "@/content/types";
import { pageWidth } from "@/lib/styles";

export type AdjacentProject = {
  slug: string;
  name: string;
};

export function ProjectCaseStudy({
  project,
  images,
  previous,
  next,
  resumeAvailable,
}: {
  project: Project;
  images: GalleryImage[];
  previous: AdjacentProject | null;
  next: AdjacentProject | null;
  resumeAvailable: boolean;
}) {
  const external = [project.liveUrl, project.repositoryUrl].some(Boolean);

  return (
    <article>
      <header className={`${pageWidth} pt-28 pb-10 md:pt-32`}>
        <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-ink">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All work
        </Link>
        <p className="mt-8 text-[11px] tracking-[0.18em] text-accent uppercase">
          {project.homeLabel}
        </p>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.94] uppercase">
          {project.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-soft">{project.summary}</p>
        <dl className="mt-10 grid gap-6 border-y border-line py-6 sm:grid-cols-3">
          <div>
            <dt className="text-[11px] tracking-[0.14em] text-ink-faint uppercase">Role</dt>
            <dd className="mt-2 text-ink">{project.role}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.14em] text-ink-faint uppercase">Company</dt>
            <dd className="mt-2 text-ink">{project.company}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.14em] text-ink-faint uppercase">Dates</dt>
            <dd className="mt-2 text-ink">{project.dates}</dd>
          </div>
        </dl>
        {project.companyNote ? <p className="mt-4 max-w-2xl text-sm leading-6 text-ink-faint">{project.companyNote}</p> : null}
        {project.datesNote ? <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-faint">{project.datesNote}</p> : null}
        {external ? (
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            {project.liveUrl ? (
              <a href={project.liveUrl} className="text-accent hover:text-ink" rel="noreferrer">
                Live site
              </a>
            ) : null}
            {project.repositoryUrl ? (
              <a href={project.repositoryUrl} className="text-accent hover:text-ink" rel="noreferrer">
                Repository
              </a>
            ) : null}
          </div>
        ) : null}
      </header>

      <div className={`${pageWidth} pb-16`}>
        <div className="border border-line">
          {images[0] ? (
            <MediaFrame
              src={images[0].src}
              alt={images[0].alt}
              sizes="(min-width: 1180px) 1116px, 100vw"
              framed={project.framed}
              note={
                project.framed
                  ? "Presentation frame for the screenshot. Not a photograph of the player hardware."
                  : images[0].caption
              }
            />
          ) : (
            <ScreenshotPlaceholder
              directory={project.screenshotDir}
              withheld={!project.displayScreenshots}
            />
          )}
        </div>

        <div className="mx-auto mt-16 max-w-3xl space-y-14">
          <section>
            <h2 className="font-display text-3xl">Context</h2>
            <p className="mt-4 text-base leading-7 text-ink-soft md:text-lg">{project.context}</p>
          </section>
          <section>
            <h2 className="font-display text-3xl">Responsibilities</h2>
            <ul className="mt-4 space-y-3 text-ink-soft">
              {project.responsibilities.map((item) => (
                <li key={item} className="grid grid-cols-[auto_1fr] gap-3 leading-7">
                  <span className="mt-3 h-px w-4 bg-line-strong" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-display text-3xl">Features I implemented</h2>
            <ul className="mt-4 space-y-3 text-ink-soft">
              {project.features.map((item) => (
                <li key={item} className="grid grid-cols-[auto_1fr] gap-3 leading-7">
                  <span className="mt-3 h-px w-4 bg-line-strong" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-display text-3xl">Technology</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item} className="border border-line px-3 py-2 font-mono text-xs text-ink-soft">
                  {item}
                </li>
              ))}
            </ul>
          </section>
          {project.deliveryPath ? (
            <section>
              <h2 className="font-display text-3xl">How content reaches the player</h2>
              <ol className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.deliveryPath.steps.map((step, index) => (
                  <li key={step} className="border border-line p-4">
                    <span className="text-[11px] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-3 text-sm leading-6 text-ink-soft">{step}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-sm leading-6 text-ink-faint">{project.deliveryPath.note}</p>
            </section>
          ) : null}
          <section>
            <h2 className="font-display text-3xl">Delivered capabilities</h2>
            <ul className="mt-4 space-y-3 text-ink-soft">
              {project.outcomes.map((item) => (
                <li key={item} className="leading-7">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-16" aria-labelledby="gallery-heading">
          <h2 id="gallery-heading" className="font-display text-3xl">
            Screenshots
          </h2>
          <div className="mt-6">
            {images.length > 0 ? (
              <ProjectGallery images={images} />
            ) : (
              <ScreenshotPlaceholder
                directory={project.screenshotDir}
                withheld={!project.displayScreenshots}
              />
            )}
          </div>
        </section>

        <nav aria-label="Other projects" className="mt-16 grid gap-4 md:grid-cols-2">
          {previous ? (
            <Link href={`/projects/${previous.slug}`} className="surface-glass border border-line p-6 hover:border-accent">
              <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.14em] text-ink-faint uppercase">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </span>
              <span className="mt-3 block font-display text-3xl">{previous.name}</span>
            </Link>
          ) : null}
          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="surface-glass border border-line p-6 hover:border-accent md:text-right"
            >
              <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.14em] text-ink-faint uppercase md:justify-end">
                Next
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="mt-3 block font-display text-3xl">{next.name}</span>
            </Link>
          ) : null}
        </nav>
      </div>
      <ContactSection resumeAvailable={resumeAvailable} />
    </article>
  );
}
