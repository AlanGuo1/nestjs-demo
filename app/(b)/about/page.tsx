// "use client"
import Link from "next/link"
import styled from "styled-components"
import type { Metadata, ResolvingMetadata } from 'next';

type Props = {
  params: Promise<any>; // 动态路由参数 [id]
  searchParams: Promise<any>; // ?a=1
}

type Parent = Promise<ResolvingMetadata>

export async function generateMetadata(props: Props, parent: Parent): Promise<Metadata> {
  // 静态路由不要 await params/searchParams，否则会触发动态渲染
  // 如需访问动态数据，请在动态路由（如 [id]）中使用
const data = await fetch('http://jsonplaceholder.typicode.com/posts/1', { next: { revalidate: 60 } }).then(res => res.json())

return {
  title: {
    absolute: data.title,
  },
  description: data.body,
}
}


const Title = styled.h2`
  color: #333;
  font-size: 24px;
  font-weight: bold;
  padding: 10px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 8px;
  text-align: center;
  margin-bottom: 20px;
`

const Container = styled.div`
  padding: 20px;
`

const NavLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`

const NavLink = styled(Link)`
  padding: 8px 16px;
  background: #f0f0f0;
  border-radius: 4px;
  text-decoration: none;
  color: #333;
  transition: all 0.3s ease;

  &:hover {
    background: #667eea;
    color: white;
  }
`

export default function About() {

  return (
    <Container>
      <Title>About Page</Title>
      <NavLinks>
        <NavLink href="/img">img</NavLink>
        <NavLink href="/home">Home</NavLink>
        <NavLink href="/static">static</NavLink>
        <NavLink href="/fetch">fetch</NavLink>
        <NavLink href="/post/1">post1</NavLink>
        <NavLink href="/post/2">post2</NavLink>
      </NavLinks>
    </Container>
  )
}
