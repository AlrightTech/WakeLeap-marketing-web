import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server for the deploy workflow: small upload, no npm install on the VPS.
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/blog/top-alarm-clocks",
        // Its traffic is "what is the best alarm clock" (hardware intent), so it goes to the buying guide.
        destination: "/blog/best-alarm-clock",
        permanent: true,
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
