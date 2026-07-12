"use client"
import { useEffect, useState } from "react";

export default function Template({ children }: Readonly<{ children: React.ReactNode }>) {
    // 所有子组件共享
    // layout位于template外层
    const [num, setNum] = useState(0)
    useEffect(() => {
        // console.log("template render")
    }, [])
    return (
        <>
            <header>template-header</header>
            <button onClick={() => setNum(num + 1)}>+1</button>
            <h2>{num}</h2>
            {children}
            <footer>template-footer</footer>
            <hr />
        </>
    );
}
