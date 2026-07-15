// mdx/components.ts
import type { MDXComponents } from 'mdx/types'
import Image from 'next/image'

// 全局MDX自定义组件映射表
const components: MDXComponents = {
  // 标题
  h1: ({ children }) => (
    <h1 className="text-4xl font-bold mb-6 mt-8 pb-2 border-b">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-3xl font-bold mb-4 mt-6 pb-2 border-b">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-2xl font-semibold mb-3 mt-5">{children}</h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-xl font-semibold mb-2 mt-4">{children}</h4>
  ),
  h5: ({ children }) => (
    <h5 className="text-lg font-medium mb-2 mt-3">{children}</h5>
  ),
  h6: ({ children }) => (
    <h6 className="text-base font-medium mb-2 mt-3 text-muted-foreground">{children}</h6>
  ),
  // 段落
  p: ({ children }) => (
    <p className="text-base leading-7 mb-4">{children}</p>
  ),
  // 列表
  ul: ({ children }) => (
    <ul className="list-disc list-inside mb-4 space-y-1">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-inside mb-4 space-y-1">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="text-base leading-6">{children}</li>
  ),
  // 引用
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-primary/30 pl-4 py-2 my-4 bg-muted/50 rounded-r-lg">
      {children}
    </blockquote>
  ),
  // 代码
  code: ({ children, className }) => {
    const isInline = !className
    if (isInline) {
      return (
        <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
          {children}
        </code>
      )
    }
    return <code className={className}>{children}</code>
  },
  pre: ({ children }) => (
    <pre className="bg-muted border rounded-lg p-4 my-4 overflow-x-auto text-sm">
      {children}
    </pre>
  ),
  // 表格
  table: ({ children }) => (
    <table className="w-full border-collapse my-6 text-sm">
      {children}
    </table>
  ),
  thead: ({ children }) => (
    <thead className="bg-muted">{children}</thead>
  ),
  tbody: ({ children }) => <tbody>{children}</tbody>,
  tr: ({ children }) => (
    <tr className="border-b hover:bg-muted/50">{children}</tr>
  ),
  th: ({ children }) => (
    <th className="border border-border px-4 py-3 text-left font-semibold">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border border-border px-4 py-3">{children}</td>
  ),
  // 链接和图片
  a: ({ children, href }) => (
    <a
      href={href}
      className="text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
    >
      {children}
    </a>
  ),
  img: ({ src, alt }) => (
    <Image
      src={src || ""}
      alt={alt || ""}
      width={800}
      height={400}
      className="max-w-full h-auto rounded-lg my-4"
    />
  ),
  // 分隔线
  hr: () => <hr className="border-border my-8" />,
  // 强调
  strong: ({ children }) => (
    <strong className="font-semibold">{children}</strong>
  ),
  em: ({ children }) => <em className="italic">{children}</em>,
  del: ({ children }) => (
    <del className="line-through text-muted-foreground">{children}</del>
  ),
}

// 导出钩子，供MDXRemote统一注入组件
export function useMDXComponents(): MDXComponents {
  return components
}
