import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { agentUpgrade: false },
};

export default nextConfig;
