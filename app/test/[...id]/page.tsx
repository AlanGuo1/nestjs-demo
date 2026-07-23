"use client"
import { Suspense } from "react"
import { useParams } from "next/navigation"

function IdContent() {
    const params = useParams()
    const id = params.id

    return (
        <div>
            <h2>Id=={id}</h2>
        </div>
    )
}

export default function Id() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <IdContent />
        </Suspense>
    )
}
