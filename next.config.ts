import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // reactCompiler: true,
  reactStrictMode: false,
  cacheComponents: true, //缓存组件
  typescript: {
    ignoreBuildErrors: true,
  },
  // output: "export",
  // distDir: "dist",
  // trailingSlash: true,
  // 需要在这里配置才能展示线上图片
  images: {
    loader:"custom",
    loaderFile:'./image-loader.ts',
    // unoptimized: true,
    formats: ["image/avif", "image/webp"],
    qualities: [100, 75],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'eo-img.521799.xyz',
        port: '',
        pathname: '/**'
      }
    ]
  }
};

export default nextConfig;
