// src/app/post/[id]/page.tsx
// 生成静态路由参数（构建时执行）
export async function generateStaticParams() {
  // 可替换为接口请求动态获取id列表
  return [
    { id: '1' },
    { id: '2' }
  ]
}

// 动态页面组件（默认async，服务端组件）
export default async function Post({ params }: { params: Promise<{ id: string }> }) {
  // Next 15+ params 为Promise，必须await解析
  const { id } = await params

  return (
    <div>
      <h1>Post {id}</h1>
    </div>
  )
}