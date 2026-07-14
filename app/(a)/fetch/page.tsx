import { Suspense } from "react";
import Client from "./client";

async function FetchData() {
    const data = await fetch("https://www.mocklib.com/mock/random/name")
    const json = await data.json()
    return <Client name={json.name} />
}

export default async function You() {
    return (
        <div className="flex flex-col items-center justify-center h-[60vh] gap-10">
            <h2>fetch</h2>
            <Suspense fallback={<div>loading...</div>}>
                <FetchData />
            </Suspense>
        </div>
    );
}
