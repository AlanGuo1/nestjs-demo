import { NextRequest, NextResponse, ProxyConfig } from 'next/server'

// 解决跨域
const corsHeader = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, PATCH, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization"
}
// 路由守卫
export async function proxy(request: NextRequest) {
    // OPTIONS 预检请求直接返回 200
    if (request.method === "OPTIONS") {
        return new NextResponse(null, { status: 200, headers: corsHeader })
    }

    const response = NextResponse.next()
    Object.entries(corsHeader).forEach(([key, value]) => {
        response.headers.set(key, value)
    })
    return response
}

// type: cookie queryc header
export const config: ProxyConfig = {
    matcher: "/api/:path*",
    // matcher: [{
    //     source: "/home:path*",
    //     has: [
    //         {
    //             type: "query",
    //             key: "id",
    //             value: "11"
    //         }
    //     ],
    //     missing: [
    //         {
    //             type: "query",
    //             key: "id",
    //             value: "22"
    //         }
    //     ],
    // }],
}