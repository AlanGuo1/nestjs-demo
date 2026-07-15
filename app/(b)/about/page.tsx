"use client"
import Link from "next/link"
// 服务端组件不允许使用hooks，不能访问windows，document
// 服务端组件可以包裹客户端组件，反之不行

import { useEffect, useRef, useState } from "react"

export default function You() {
    const [aa, bb] = useState("")
    const cc = useRef(null)
    useEffect(() => {

    }, [])

    return (
        <div>

            <h2>about</h2>
            <Link className="pr-1.5 text-blue-500 text-sm" href="/img">img</Link>
            <Link className="pr-1.5 text-blue-500 text-sm" href="/home">Home</Link>
            <Link className="pr-1.5 text-blue-500 text-sm" href="/static">static</Link>
            <Link className="pr-1.5 text-blue-500 text-sm" href="/fetch">fetch</Link>
            <Link className="pr-1.5 text-blue-500 text-sm" href="/post/1">post1</Link>
            <Link className="pr-1.5 text-blue-500 text-sm" href="/post/2">post2</Link>
        </div>
    );
}
