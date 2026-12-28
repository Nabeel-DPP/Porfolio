import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudy, type AdjacentProject } from "@/components/project-case-study";
import { getAdjacentProject, getProject, projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { getPublicAssets } from "@/lib/assets";
import { resolveImages } from "@/lib/media";
import { getSiteUrl } from "@/lib/site";

function adjacent(project: Project | null): AdjacentProject | null {
  return project ? { slug: project.slug, name: project.name } : null;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  const siteUrl = getSiteUrl();
  return {
    title: project.name,
    description: project.summary,
    openGraph: {
      title: project.name,
      description: project.summary,
      type: "article",
    },
    ...(siteUrl ? { alternates: { canonical: `/projects/${project.slug}` } } : {}),
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const assets = await getPublicAssets();
  const images = resolveImages(project, assets.screenshots[project.slug] ?? []);

  return (
    <ProjectCaseStudy
      project={project}
      images={images}
      previous={adjacent(getAdjacentProject(project.slug, -1))}
      next={adjacent(getAdjacentProject(project.slug, 1))}
      resumeAvailable={assets.resume}
    />
  );
}
