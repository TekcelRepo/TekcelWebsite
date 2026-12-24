import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Same URLs as the old WordPress site: /about-us/, not /about-us.
  trailingSlash: true,
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  // A resume of up to 3 MB is attached to the application form.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  // Addresses of the old WordPress site that have no page here.
  redirects: async () => [
    { source: "/submit-a-job/", destination: "/request-talent/", permanent: true },
    { source: "/job-dashboard/", destination: "/careers/", permanent: true },
    { source: "/job/:slug*/", destination: "/careers/", permanent: true },
    { source: "/test/", destination: "/", permanent: true },
    { source: "/feed/", destination: "/", permanent: true },
    { source: "/category/:slug*/", destination: "/", permanent: true },
    { source: "/:file(sitemap_index|page-sitemap|wp-sitemap).xml", destination: "/sitemap.xml", permanent: true },
  ],
  // Search engines must not index the test addresses on vercel.app.
  headers: async () => [
    {
      source: "/:path*",
      has: [{ type: "host", value: ".*\\.vercel\\.app" }],
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    },
  ],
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
