"use client"
import { useSession } from "@/app/lib/auth-client"
export default function User() {
    const session = useSession()
    console.log(session)

    return <div>
        user
    </div>
}