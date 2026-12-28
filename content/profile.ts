/**
 * Verified profile facts.
 * Add a social URL only after checking that the profile belongs to Nabeel Hussain.
 * The resume handle "nabeelhussaindev" is intentionally not turned into a link.
 */
export const profile = {
  name: "Nabeel Hussain",
  title: "Full-Stack Software Engineer",
  positioning:
    "I build SaaS platforms, real-time applications, and connected device experiences.",
  supporting:
    "From React and Next.js interfaces to NestJS backends and offline-first device systems, I turn complex requirements into dependable products.",
  location: "Lahore, Pakistan",
  email: "nabeel.hussain.dev@gmail.com",
  phoneDisplay: "+92 339 0097231",
  phoneHref: "+923390097231",
  experienceStatement: "three years",
  copyrightYear: "2026",
  github: null as string | null,
  linkedin: null as string | null,
} as const;

export const aboutParagraphs = [
  "I am a full-stack software engineer with three years of experience building SaaS products and business applications. The work runs from the interface through APIs, data, and deployment.",
  "Day to day that means React and Next.js on the front, Node.js and NestJS on the server, and PostgreSQL or MongoDB depending on the product. I also build offline-first BrightSign software: a custom BrightScript runtime, local media caching, and schedules that keep playing when the network drops.",
  "I work with distributed teams, take architecture and integration work as well as feature delivery, and stay with a system through production troubleshooting.",
] as const;
