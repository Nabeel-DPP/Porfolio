export type ProjectLayout = "feature" | "split" | "band";

export type GalleryCaption = {
  alt: string;
  caption: string;
};

export type DeliveryPath = {
  note: string;
  steps: string[];
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  context: string;
  company: string;
  companyNote: string | null;
  role: string;
  dates: string;
  datesNote: string | null;
  responsibilities: string[];
  features: string[];
  stack: string[];
  deliveryPath: DeliveryPath | null;
  outcomes: string[];
  liveUrl: string | null;
  repositoryUrl: string | null;
  screenshotDir: string;
  imageOrder: string[];
  captions: Record<string, GalleryCaption>;
  displayScreenshots: boolean;
  layout: ProjectLayout;
  homeLabel: string;
  framed: boolean;
};

export type ExperienceRole = {
  id: string;
  company: string;
  title: string;
  meta: string;
  location: string;
  dates: string;
  current: boolean;
  concurrent: boolean;
  points: string[];
  projectSlug?: string;
  projectLabel?: string;
};

export type Skill = {
  label: string;
  icon: string;
  href?: string;
};

export type SkillGroupData = {
  id: string;
  title: string;
  skills: Skill[];
};

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
};

export type AssetFile = {
  src: string;
  fileName: string;
};

export type ProjectCardModel = {
  slug: string;
  name: string;
  summary: string;
  role: string;
  company: string;
  stack: string[];
  layout: ProjectLayout;
  homeLabel: string;
  image: { src: string; alt: string } | null;
  framed: boolean;
  screenshotDir: string;
};
