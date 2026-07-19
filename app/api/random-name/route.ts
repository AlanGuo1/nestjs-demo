import { NextResponse } from "next/server";

// export const dynamic = "force-static";

export async function GET() {
    // const data = await fetch("https://www.mocklib.com/mock/random/name")
    // const json = await data.json()
    // return NextResponse.json(json)
    return NextResponse.json(12345)
}
