import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Same URLs as the old WordPress site: /about-us/, not /about-us.
  trailingSlash: true,
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  // A resume of up to 3 MB is attached to the application form.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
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
