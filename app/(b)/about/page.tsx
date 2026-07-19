"use client"
import Link from "next/link"
import styled from "styled-components"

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
