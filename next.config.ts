import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: false,
  poweredByHeader: false,
  // Public files are served as static assets on Vercel. Keep them out of
  // serverless function bundles so deploys stay small and predictable.
  outputFileTracingExcludes: {
    "/*": ["./public/**/*"],
  },
  images: {
    qualities: [75, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
