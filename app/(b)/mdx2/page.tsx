import { Suspense } from 'react'
import { MDXRemote } from 'next-mdx-remote-client/rsc'

async function MDXContent() {
  // 服务端请求远程mdx文本资源
  // const res = await fetch('https://raw.githack.com/reactjs/reactjs.org/main/content/docs/hooks-intro.md', {
  //   next: { revalidate: 3600 } // 缓存1小时
  // })
  // 获取mdx原始字符串
  const source = `
# 测试一级标题
## 二级标题
这是普通正文文本，**加粗文字**，*斜体文字*

- 无序列表1
- 无序列表2

1. 有序列表A
2. 有序列表B
  `

  // 渲染远程MDX内容（服务端组件不需要 useMDXComponents）
  return <MDXRemote source={source} />
}

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <Suspense fallback={<div className="text-center py-8">加载中...</div>}>
        <MDXContent />
      </Suspense>
    </div>
  )
}
