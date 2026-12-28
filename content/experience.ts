import type { ExperienceRole } from "@/content/types";

/**
 * Reverse chronological. Pixalbotics is part-time and overlaps other roles.
 * Do not add these date ranges together.
 */
export const experience: ExperienceRole[] = [
  {
    id: "pixalbotics",
    company: "Pixalbotics",
    title: "Full Stack Developer",
    meta: "Part-time / Remote · 4 hours/day",
    location: "Remote",
    dates: "June 2024 – Present",
    current: true,
    concurrent: true,
    points: [
      "Build and maintain CRM systems, SaaS products, e-commerce platforms, and admin panels across client and product work.",
      "Work across Node.js, Python, machine learning, PHP/Laravel, MongoDB, and PostgreSQL. Those tools are not all used on every project.",
      "Share deployment, environment setup, and production workflows with distributed teams.",
      "Designed and developed a custom BrightSign digital signage platform, from the admin CMS and backend APIs to the React player and BrightScript runtime.",
      "Also shipped LinkedIn-listed product work spanning produce delivery, a crypto dashboard UI, a real-estate marketplace with an AI assistant, a restaurant site, and a travel booking platform.",
    ],
    projectSlug: "brightsign-digital-signage",
    projectLabel: "BrightSign platform",
  },
  {
    id: "trans-global",
    company: "Trans Global Services",
    title: "Full Stack Developer",
    meta: "Full-time",
    location: "Pakistan",
    dates: "June 2025 – March 2026",
    current: false,
    concurrent: false,
    points: [
      "Built the backend of a SaaS HRMS platform with NestJS and PostgreSQL, using a modular API structure.",
      "Contributed React and Material UI interface work and carried API integrations through Git-based collaboration.",
      "Set up Next.js monorepo structure and reusable internal package libraries.",
      "Deployed the product on Render, Netlify, and Vercel.",
    ],
    projectSlug: "saas-hrms",
    projectLabel: "SaaS HRMS",
  },
  {
    id: "raazee",
    company: "Raazee Therapeutics",
    title: "Full Stack MERN Developer",
    meta: "Full-time",
    location: "Pakistan",
    dates: "September 2024 – May 2025",
    current: false,
    concurrent: false,
    points: [
      "Led development of a stock management system shaped around the company's operations.",
      "Took the system from database design through API development and the interface.",
      "Delivered it with the MERN stack and worked with cross-functional teammates on the schedule.",
    ],
    projectSlug: "stock-management",
    projectLabel: "Stock management",
  },
  {
    id: "eazisols",
    company: "Eazisols",
    title: "MERN Stack Developer",
    meta: "Full-time",
    location: "Pakistan",
    dates: "July 2024 – September 2024",
    current: false,
    concurrent: false,
    points: [
      "Built and maintained applications with React, Node.js, Express.js, and MongoDB.",
      "Implemented REST APIs and handled database operations.",
      "Debugged issues and worked on application performance and testing.",
    ],
  },
  {
    id: "az-solutions",
    company: "AZ Solutions",
    title: "Junior React Developer",
    meta: "Full-time",
    location: "Pakistan",
    dates: "November 2023 – June 2024",
    current: false,
    concurrent: false,
    points: [
      "Started in a junior role building component-based React interfaces and single-page application structure.",
      "Managed shared state with Redux and the Context API.",
      "Implemented responsive interfaces from Figma and worked with the team on UI consistency and usability.",
    ],
  },
];
