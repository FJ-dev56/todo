import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/todo',
  trailingSlash: true,
};

export default nextConfig;
