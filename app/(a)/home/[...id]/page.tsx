"use client"
import { useParams } from "next/navigation"
import { useEffect } from "react"

// export const dynamic = 'force-dynamic'

export default function You() {
    const params = useParams()
    const id = Array.isArray(params.id) && params.id.join('/') || []

    const getUser = async () => {
        // 基本 POST 请求
        const res = await fetch('http://localhost:3000/api/user/' + id, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
            // body: JSON.stringify({ id }),
        });
        const data = await res.json();
        console.log(data, "data")
    }

    useEffect(() => {
        getUser()
    }, [])
    return (
        <div>
            <h2>home-home-home</h2>
        </div>
    );
}
