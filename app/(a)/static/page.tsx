import Script from "next/script"
import fs from "node:fs"
import path from "node:path"

export default async function You() {
    // const filePath = path.join(process.cwd(), "app/(a)/static/data.json")
    const data = fs.readFileSync("data.json", "utf-8")
    const json = JSON.parse(data)

    console.log(json)
    const importData = await import("../../../data.json")
    console.log(importData)
    const arr = importData.default.length
    console.log(arr)

    return (
        <div>
            {/* <Script src="https://unpkg.com/vue@3/dist/vue.global.js" /> */}
            <h2>static</h2>
        </div>
    );
}
