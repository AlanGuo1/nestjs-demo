import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

// export const dynamic = "force-static";

export async function GET() {
    const cookieStore = await cookies()
    const token = cookieStore.get("token")
    if (token && token.value === "123456") {
        return NextResponse.json({ message: "登录成功", code: 1 });
    } else {
        return NextResponse.json({ message: "登录失败", code: 0 });
    }
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    if (body.username === "admin" && body.password === "123456") {
        const cookieStore = await cookies()
        cookieStore.set("token", "123456", {
            maxAge: 60 * 60 * 24,
            httpOnly: true
        })
        return NextResponse.json({ message: "登录成功", code: 1 });
    } else {
        return NextResponse.json({ message: "登录失败", code: 0 });
    }

}
