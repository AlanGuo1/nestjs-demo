import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // reactCompiler: true,
  reactStrictMode: false,
  cacheComponents: true, //缓存组件
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
