import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  // Pin the workspace root to this project (a stray lockfile lives one dir up).
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
