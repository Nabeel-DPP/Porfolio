import type { SimpleIcon } from "simple-icons";
import {
  siAgora,
  siAntdesign,
  siChakraui,
  siCss,
  siDocker,
  siExpress,
  siGit,
  siGooglecloud,
  siHtml5,
  siJavascript,
  siJenkins,
  siLaravel,
  siMongodb,
  siMui,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siShadcnui,
  siSocketdotio,
  siStyledcomponents,
  siTailwindcss,
  siTypescript,
} from "simple-icons";
import {
  Boxes,
  Cable,
  Cloud,
  CodeXml,
  Compass,
  Database,
  GitBranch,
  GitCommit,
  HardDrive,
  Layers,
  Link2,
  Monitor,
  Network,
  RefreshCcw,
  Server,
  Smartphone,
  SquareFunction,
  Users,
  WifiOff,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const brands: Record<string, SimpleIcon> = {
  javascript: siJavascript,
  typescript: siTypescript,
  python: siPython,
  html5: siHtml5,
  css: siCss,
  react: siReact,
  nextdotjs: siNextdotjs,
  mui: siMui,
  tailwindcss: siTailwindcss,
  antdesign: siAntdesign,
  chakraui: siChakraui,
  styledcomponents: siStyledcomponents,
  nodedotjs: siNodedotjs,
  express: siExpress,
  nestjs: siNestjs,
  php: siPhp,
  laravel: siLaravel,
  postgresql: siPostgresql,
  mongodb: siMongodb,
  googlecloud: siGooglecloud,
  docker: siDocker,
  jenkins: siJenkins,
  git: siGit,
  shadcnui: siShadcnui,
  socketdotio: siSocketdotio,
  agora: siAgora,
};

const marks: Record<string, LucideIcon> = {
  "react-native": Smartphone,
  "sql-server": Database,
  "aws-s3": HardDrive,
  "aws-ec2": Server,
  "aws-ecs": Boxes,
  "aws-lambda": SquareFunction,
  "aws-dynamodb": Database,
  "aws-codecommit": GitCommit,
  vscode: CodeXml,
  cicd: GitBranch,
  brightsign: Monitor,
  brightscript: CodeXml,
  autorun: Cable,
  "sd-cache": HardDrive,
  offline: WifiOff,
  ota: RefreshCcw,
  pairing: Link2,
  rest: Network,
  microservices: Layers,
  "system-design": Compass,
  agile: Workflow,
  scrum: Users,
  cloud: Cloud,
};

export function TechIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const brand = brands[name];
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d={brand.path} fill="currentColor" />
      </svg>
    );
  }

  const Mark = marks[name];
  if (!Mark) return null;
  return <Mark className={className} aria-hidden="true" strokeWidth={1.75} />;
}
