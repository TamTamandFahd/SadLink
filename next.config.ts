
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/SadLink",
  assetPrefix: "/SadLink/",
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
