import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const id = request.nextUrl.searchParams.get('id')
    return NextResponse.json({ message: 'Get请求', id })
}    // 查询用户

export async function POST(request: NextRequest) {
    const body = await request.json()
    console.log(body)
    return NextResponse.json({ message: 'Post请求' }, { status: 201 })
}  // 新增用户

export async function HEAD(request) { }   // 仅获取响应头，无返回体

export async function PUT(request) { }   // 全量更新用户
export async function DELETE(request) { }// 删除用户
export async function PATCH(request) { } // 局部更新用户
export async function OPTIONS(request) { }// 跨域预检请求