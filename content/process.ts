/**
 * Delivery steps described at a high level from resume practices.
 * Not a client methodology claim.
 */
export const processSteps = [
  {
    number: "01",
    title: "Scope",
    copy: "Clarify product requirements, constraints, and the surfaces that must ship.",
  },
  {
    number: "02",
    title: "Architect",
    copy: "Shape APIs, data, and module boundaries so the system can grow cleanly.",
  },
  {
    number: "03",
    title: "Build",
    copy: "Implement frontend and backend features with readable, maintainable code.",
  },
  {
    number: "04",
    title: "Integrate",
    copy: "Connect services, devices, and deployments so the product works end to end.",
  },
  {
    number: "05",
    title: "Ship",
    copy: "Release, monitor, and troubleshoot in production with the team.",
  },
] as const;
