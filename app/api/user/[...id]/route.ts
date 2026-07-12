import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string[] }> }
) {
  const { id } = await params;
  return NextResponse.json({ message: "Get请求", id });
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string[] }> }
) {
  const { id } = await params;
  const body = await request.json();
  return NextResponse.json({ message: "Post请求", id, body });
}
