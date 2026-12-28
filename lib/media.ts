import type { AssetFile, GalleryImage, Project, ProjectCardModel } from "@/content/types";

function captionFor(project: Project, fileName: string) {
  const known = project.captions[fileName];
  if (known) return known;
  const readable = fileName.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
  return {
    alt: `${project.name} screenshot`,
    caption: readable,
  };
}

export function resolveImages(project: Project, files: AssetFile[]): GalleryImage[] {
  if (!project.displayScreenshots) return [];
  return files.map((file) => {
    const caption = captionFor(project, file.fileName);
    return {
      src: file.src,
      alt: caption.alt,
      caption: caption.caption,
    };
  });
}

export function toCardModel(project: Project, files: AssetFile[]): ProjectCardModel {
  const images = resolveImages(project, files);
  const cover = images[0] ?? null;
  return {
    slug: project.slug,
    name: project.name,
    summary: project.summary,
    role: project.role,
    company: project.company,
    stack: project.stack,
    layout: project.layout,
    homeLabel: project.homeLabel,
    image: cover ? { src: cover.src, alt: cover.alt } : null,
    framed: project.framed,
    screenshotDir: project.screenshotDir,
  };
}
