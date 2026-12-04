import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/category/:slug",
        destination: "/categories/:slug",
        permanent: true,
      },
      {
        source: "/websites/:slug",
        destination: "/website/:slug",
        permanent: true,
      },
      {
        source: "/tools/:slug",
        destination: "/website/:slug",
        permanent: true,
      },
      {
        source: "/explore",
        destination: "/categories",
        permanent: true,
      },
      {
        source: "/categories/document-pdf-tools",
        destination: "/categories/documents-knowledge",
        permanent: true,
      },
      {
        source: "/categories/security-privacy",
        destination: "/categories/privacy-encryption",
        permanent: true,
      },
      {
        source: "/categories/time-focus",
        destination: "/categories/productivity-focus",
        permanent: true,
      },
    ];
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
