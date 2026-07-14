"use client"
import { useState } from "react";

export default function Client({ name }: { name: string }) {
    const [random] = useState(() => Math.random())

    return <h1 suppressHydrationWarning>{name} {random}</h1>
}
