// image-loader.ts
export default function imageLoader({ src, width, quality }: { src: string, width: number, quality: number }) {
  return `https://img.remit.ee/api/file${src}`
}