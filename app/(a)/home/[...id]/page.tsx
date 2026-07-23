"use client"
import { useParams } from "next/navigation"
import { use, Suspense } from "react"

// Fetch user data from API
async function fetchUser(id: string): Promise<Record<string, unknown>> {
    const res = await fetch(`http://localhost:3000/api/user/${id}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
    })
    return res.json()
}

function UserContent({ userPromise }: { userPromise: Promise<Record<string, unknown>> }) {
    const userData = use(userPromise)
    return (
        <div>
            <h2>home-home-home</h2>
            <pre>{JSON.stringify(userData, null, 2)}</pre>
        </div>
    )
}

function UserPage() {
    const params = useParams()

    // 安全地获取 id，处理 params 可能为 undefined 的情况
    const id = params?.id
        ? (Array.isArray(params.id) ? params.id.join('/') : params.id)
        : ''

    if (!id) {
        return (
            <div>
                <h2>home-home-home</h2>
                <p>No user ID provided</p>
            </div>
        )
    }

    const userPromise = fetchUser(id)

    return (
        <Suspense fallback={<div>Loading...</div>}>
            <UserContent userPromise={userPromise} />
        </Suspense>
    )
}

export default function You() {
    return (
        <Suspense fallback={<div>Loading page...</div>}>
            <UserPage />
        </Suspense>
    )
}
