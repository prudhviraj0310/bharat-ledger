import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  typedRoutes: true,
  outputFileTracingRoot: root,
  images: {
    localPatterns: [
      {
        pathname: "/assets/**"
      }
    ]
  }
};

export default nextConfig;
