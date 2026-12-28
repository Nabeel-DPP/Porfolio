import { profile } from "@/content/profile";

export function getSiteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

export function personJsonLd(siteUrl: string | null, portrait: boolean) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    email: `mailto:${profile.email}`,
    telephone: profile.phoneHref,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressCountry: "PK",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Government College University Faisalabad",
    },
    knowsAbout: [
      "React",
      "Next.js",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "MongoDB",
      "BrightSign",
    ],
    ...(siteUrl ? { url: siteUrl } : {}),
    ...(siteUrl && portrait
      ? { image: `${siteUrl}/images/profile/portrait.webp` }
      : {}),
  };
}
