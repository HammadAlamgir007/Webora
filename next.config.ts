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
