import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  // Disable telemetry
  telemetry: false,
  /* config options here */
};

export default nextConfig;
