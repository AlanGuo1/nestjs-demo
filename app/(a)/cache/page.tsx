// export const revalidate = 5

// import { cookies } from "next/headers";
import { Suspense } from "react";

// export const dynamic = "force-dynamic"
const ImageContent = async () => {
    const data = await fetch("https://picflare.netlify.app/api/picflare")
    const buffer = await data.arrayBuffer()
    const base64 = Buffer.from(buffer).toString("base64")
    return (
        <img className="w-300 h-300" src={`data:image/png;base64,${base64}`} alt="" />

    );
}
export default async function You() {
    // const cookieStore = await cookies()
    // const aa = cookieStore.get("aa")
    return (
        <div >
            <Suspense>
                <ImageContent />
            </Suspense>

        </div>
    );
}
