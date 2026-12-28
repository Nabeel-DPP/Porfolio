import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { EducationSection } from "@/components/education-section";
import { ExperienceSection } from "@/components/experience-section";
import { Hero } from "@/components/hero";
import { SelectedWork } from "@/components/selected-work";
import { SkillsSection } from "@/components/skills-section";
import { projects } from "@/content/projects";
import { getPublicAssets } from "@/lib/assets";
import { toCardModel } from "@/lib/media";

export default async function HomePage() {
  const assets = await getPublicAssets();
  const cards = projects.map((project) => toCardModel(project, assets.screenshots[project.slug] ?? []));

  return (
    <>
      <Hero resumeAvailable={assets.resume} />
      <SelectedWork projects={cards} />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <ContactSection resumeAvailable={assets.resume} />
    </>
  );
}
