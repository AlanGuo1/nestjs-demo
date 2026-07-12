"use client"
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function GroupLayout() {
    const router = useRouter()
    useEffect(() => {
        fetch("api/login").then(res => res.json()).then(data => {
            if (data.code === 0) {
                router.replace("/")
            }
        })

    }, [router])

    return <div>home</div>;
}
