import type { NextConfig } from "next";

const forDesktop = process.env.NA_POLYAH_EXPORT === "1";
const forPages = process.env.GITHUB_PAGES === "1";
const staticExport = forDesktop || forPages;

const nextConfig: NextConfig = {
  ...(staticExport
    ? {
        output: "export" as const,
        images: { unoptimized: true },
        trailingSlash: true,
      }
    : { cacheComponents: true, partialPrefetching: true }),
  ...(forPages
    ? {
        basePath: "/Kniga",
        assetPrefix: "/Kniga",
      }
    : {}),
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
