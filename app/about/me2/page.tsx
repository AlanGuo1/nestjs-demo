"use client"
import { redirect, permanentRedirect, useRouter } from "next/navigation";

export default function Me2() {
    const router = useRouter()
    permanentRedirect("/about/me")

    return (
        <div >
            <h2>Me2</h2>
            <button className="block text-blue-500" onClick={() => router.push("/about/me?id=12321")}>me</button>
            <button className="block text-blue-500" onClick={() => router.prefetch("/about/me2")}>me2</button>
            <button className="block text-blue-500" onClick={() => router.refresh()}>refresh</button>
            <button className="block text-blue-500" onClick={() => router.back()}>back</button>
            <button className="block text-blue-500" onClick={() => router.forward()}>forward</button>
            <button className="block text-blue-500" onClick={() => router.replace("/about/me?id=54345")}>replace</button>
        </div>
    );
}
