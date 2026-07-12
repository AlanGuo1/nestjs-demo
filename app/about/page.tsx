// "use client"

// import { useState, useEffect } from "react"

const getData = () => {
    return new Promise<string>((resolve) => {
        setTimeout(() => {
            resolve("data")
        }, 2000);
    })
}

export default async function About() {
    const res = await getData()

    return (
        <div>
            <h1>about-about</h1>
            {/* <h2>{res}</h2> */}
        </div>
    );
}
