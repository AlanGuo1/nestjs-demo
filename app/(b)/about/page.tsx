"use client"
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
        </div>
    );
}
