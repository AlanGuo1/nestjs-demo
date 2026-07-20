import type { MetadataRoute } from 'next'

export async function generateSitemaps() {
  // 掉接口拿取总数
  const total = 150000 // 总数模拟一下 fetch
  const chunkSize = total / 50000 // 每页50000条
  return Array.from({ length: chunkSize }, (_, index) => {
    return {
      id: index.toString(),
    }
  })
  // [{id:0},{id:1},{id:2}]
}


export default async function sitemap(props: { id: Promise<string> }): Promise<MetadataRoute.Sitemap> {
  const id = await props.id
  const page = Number(id) + 1
  const pageSize = 100
  const response = await fetch(`http://jsonplaceholder.typicode.com/posts?_start=${page}&_limit=${pageSize}`)
  const list = await response.json()
  return list.map((item: { body: string }) => {
    return {
      url: item.body,
      lastModified: new Date().toISOString(),
      changeFrequency: 'daily',
      priority: 0.8,
    }
  })
}