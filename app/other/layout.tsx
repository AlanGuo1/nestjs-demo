"use client"
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Me({ children }: Readonly<{ children: React.ReactNode }>) {
    // 所有子组件共享
    // 会持久化状态，template不会
    const [num, setNum] = useState(0)
    useEffect(() => {
        // console.log("layout render")
    }, [])
    return (
        <div className="h-500">
            {/* <header>layout-header</header> */}
            {children}
            <button onClick={() => setNum(num + 1)}>+1</button>
            <h2>{num}</h2>
            <Link href={{ pathname: "/about/me", query: { id: 1388, name: 'lili' } }}
                prefetch={false}
                className='text-blue-500 block mt-60'>me</Link >
            <Link href="/about/me2" className='text-blue-500 block'>me2</Link>
            <Link scroll={false} href="/about/you" className='text-blue-500 block'>you</Link>
            {/* <footer>layout-footer</footer> */}
            <hr />
        </div>
    );
}
