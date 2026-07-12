import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const query = req.nextUrl.searchParams.get("q");
    if (!query) {
        return NextResponse.json({ results: null });
    }

    try {
        const res = await fetch(
            `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`
        );
        const data = await res.json();

        // 优先取 AbstractText，其次取 Answer，最后取 RelatedTopics
        let results = data.AbstractText || data.Answer || "";

        if (!results && data.RelatedTopics?.length > 0) {
            results = data.RelatedTopics
                .slice(0, 3)
                .map((t: any) => t.Text)
                .filter(Boolean)
                .join("\n");
        }

        return NextResponse.json({ results: results || null });
    } catch {
        return NextResponse.json({ results: null });
    }
}
