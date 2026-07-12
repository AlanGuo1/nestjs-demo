"use client"
import { useSearchParams } from "next/navigation";

export default function Me() {
    const searchParams = useSearchParams()
    const id = searchParams.getAll('id')
    const name = searchParams.get('name')
    const hasName = searchParams.has('name')
    console.log(id[0], name, hasName)
    return (
        <div className="h-500">
            <h2>Me-Me</h2>
        </div>
    );
}
