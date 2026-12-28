import type { SkillGroupData } from "@/content/types";

const brightsign = "/projects/brightsign-digital-signage";
const hrms = "/projects/saas-hrms";
const stock = "/projects/stock-management";
const fruits = "/projects/fruits-vegetables-delivery";
const crypto = "/projects/crypto-trading-dashboard";
const realEstate = "/projects/real-estate-ai-chatbot";
const restaurant = "/projects/restaurant-website";
const travel = "/projects/travel-booking";

export const skillGroups: SkillGroupData[] = [
  {
    id: "languages",
    title: "Languages",
    skills: [
      { label: "JavaScript", icon: "javascript" },
      { label: "TypeScript", icon: "typescript", href: fruits },
      { label: "Python", icon: "python", href: realEstate },
      { label: "HTML", icon: "html5" },
      { label: "CSS", icon: "css" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { label: "React", icon: "react", href: "/#work" },
      { label: "Next.js", icon: "nextdotjs", href: crypto },
      { label: "React Native", icon: "react-native" },
      { label: "Material UI", icon: "mui", href: restaurant },
      { label: "Tailwind CSS", icon: "tailwindcss", href: crypto },
      { label: "Ant Design", icon: "antdesign" },
      { label: "Chakra UI", icon: "chakraui" },
      { label: "Styled Components", icon: "styledcomponents" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { label: "Node.js", icon: "nodedotjs", href: travel },
      { label: "Express.js", icon: "express", href: fruits },
      { label: "NestJS", icon: "nestjs", href: hrms },
      { label: "PHP", icon: "php", href: crypto },
      { label: "Laravel", icon: "laravel", href: crypto },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    skills: [
      { label: "PostgreSQL", icon: "postgresql", href: realEstate },
      { label: "MongoDB", icon: "mongodb", href: stock },
      { label: "Microsoft SQL Server", icon: "sql-server" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud and DevOps",
    skills: [
      { label: "AWS S3", icon: "aws-s3" },
      { label: "EC2", icon: "aws-ec2" },
      { label: "ECS", icon: "aws-ecs" },
      { label: "Lambda", icon: "aws-lambda" },
      { label: "DynamoDB", icon: "aws-dynamodb" },
      { label: "CodeCommit", icon: "aws-codecommit" },
      { label: "Google Cloud", icon: "googlecloud" },
      { label: "Docker", icon: "docker", href: restaurant },
      { label: "Jenkins", icon: "jenkins" },
      { label: "CI/CD", icon: "cicd" },
    ],
  },
  {
    id: "tools",
    title: "Tools and UI",
    skills: [
      { label: "Git", icon: "git" },
      { label: "VS Code", icon: "vscode" },
      { label: "shadcn/ui", icon: "shadcnui" },
    ],
  },
  {
    id: "realtime",
    title: "Real-time",
    skills: [
      { label: "Socket.io", icon: "socketdotio", href: fruits },
      { label: "Agora", icon: "agora" },
    ],
  },
  {
    id: "signage",
    title: "Digital signage",
    skills: [
      { label: "BrightSign", icon: "brightsign", href: brightsign },
      { label: "BrightScript", icon: "brightscript", href: brightsign },
      { label: "autorun.brs", icon: "autorun", href: brightsign },
      { label: "SD-card media caching", icon: "sd-cache", href: brightsign },
      { label: "Offline playback", icon: "offline", href: brightsign },
      { label: "OTA updates", icon: "ota", href: brightsign },
      { label: "Device pairing", icon: "pairing", href: brightsign },
    ],
  },
  {
    id: "practices",
    title: "Architecture and practices",
    skills: [
      { label: "REST APIs", icon: "rest" },
      { label: "Microservices", icon: "microservices" },
      { label: "System design", icon: "system-design" },
      { label: "Agile", icon: "agile" },
      { label: "Scrum", icon: "scrum" },
    ],
  },
];
