import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
    try {
        const users = await prisma.user.findMany({
            include: {
                posts: true
            }
        });
        return NextResponse.json({ users });
    } catch (error) {
        console.error("查询用户失败：", error);
        return NextResponse.json({ error: "数据库查询失败" }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    const { name, email, password } = await request.json();
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password,
            posts: {
                create: {
                    title: "标题",
                    content: "内容"
                }
            }
        },
    });
    return NextResponse.json(user);
}

export async function PATCH(request: NextRequest) {
    const { id, name, email, password } = await request.json();
    const user = await prisma.user.update({
        where: { id },
        data: {
            name,
            email,
            password,
        },
    });
    return NextResponse.json(user);
}

export async function DELETE(request: NextRequest) {
    const { id } = await request.json();
    const user = await prisma.user.delete({
        where: { id },
    });
    return NextResponse.json(user);
}