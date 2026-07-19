import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const withMDX = createMDX({
  //extension: /\.(md|mdx)$/, 
})
const nextConfig: NextConfig = {
  async headers() { // 官方要求必须加 async，否则部署会报错
    return [
      // 规则1：匹配全站所有路由，添加跨域CORS响应头
      {
        source: '/:path*', // 通配符，匹配项目下全部路径（/、/api、/home 等）
        headers: [
          // 允许所有域名跨域访问
          {
            key: 'Access-Control-Allow-Origin',
            value: '*'
          },
          // 允许的HTTP请求方法
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET, POST, PUT, DELETE, OPTIONS'
          },
          // 允许前端携带的自定义请求头
          {
            key: 'Access-Control-Allow-Headers',
            value: 'Content-Type, Authorization'
          },
          {
            key: 'Access-Control-Allow-Headers111',
            value: 'Content-Type, Authorization222'
          }
        ]
      },
      // 规则2：仅精准匹配 /home 路由，追加自定义头部
      {
        source: '/fetch',
        headers: [
          {
            key: 'X-About-Page',
            value: '123456'
          }
        ]
      }
    ]
  },
  // basePath: '/docs',
  // redirects() {
  //   return [
  //     {
  //       source: '/',
  //       destination: '/docs',
  //       basePath: false,
  //       permanent: false
  //     }
  //   ]
  // },
  devIndicators: {
    position: 'top-left'
  },
  sassOptions: {
    additionalData: `$color:blue;`
  },
  turbopack: {
    rules: {
      // 匹配所有 .less 文件
      '*.less': {
        loaders: ['less-loader'],
        // 编译完成后，将产物视为 css 文件交给 Turbopack 后续处理
        as: '*.css'
      }
    }
  },
  /* config options here */
  // reactCompiler: true,
  compiler: {
    styledComponents: true
  },
  pageExtensions: ['mdx', 'md', 'tsx', 'ts', 'jsx', 'js'],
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
    loader: "custom",
    loaderFile: './image-loader.ts',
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

export default withMDX(nextConfig);
