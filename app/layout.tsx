import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Caveat, DM_Sans } from "next/font/google";
import { BackgroundScrollVideo } from "@/components/background-scroll-video";
import { CursorGlow } from "@/components/cursor-glow";
import { PageLoader } from "@/components/page-loader";
import { SiteFooter } from "@/components/site-footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { getPublicAssets } from "@/lib/assets";
import { getSiteUrl, personJsonLd } from "@/lib/site";
import "./globals.css";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

const script = Caveat({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-caveat",
  display: "swap",
});

const siteUrl = getSiteUrl();
const description =
  "Nabeel Hussain is a full-stack software engineer in Lahore. He builds SaaS platforms, real-time applications, and connected BrightSign experiences.";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "Nabeel Hussain — Full-Stack Software Engineer",
    template: "%s — Nabeel Hussain",
  },
  description,
  applicationName: "Nabeel Hussain",
  authors: [{ name: "Nabeel Hussain" }],
  creator: "Nabeel Hussain",
  openGraph: {
    title: "Nabeel Hussain — Full-Stack Software Engineer",
    description,
    type: "website",
    locale: "en_US",
    siteName: "Nabeel Hussain",
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "Nabeel Hussain — Full-Stack Software Engineer",
    description,
  },
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const assets = await getPublicAssets();
  const jsonLd = personJsonLd(siteUrl, assets.portrait);

  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${script.variable} h-full antialiased`}
    >
      <body className="relative min-h-full bg-transparent">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PageLoader />
        <CursorGlow />
        <BackgroundScrollVideo />
        <SmoothScroll>
          <div className="relative z-10">
            <a
              href="#content"
              className="absolute top-4 left-4 z-50 -translate-y-24 bg-ink px-4 py-2 text-sm text-canvas focus:translate-y-0"
            >
              Skip to content
            </a>
            <main id="content">{children}</main>
            <SiteFooter resumeAvailable={assets.resume} />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
