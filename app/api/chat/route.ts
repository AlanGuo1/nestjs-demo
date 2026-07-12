import { createOpenAI } from "@ai-sdk/openai";
import { NextRequest } from "next/server";
import { convertToModelMessages, streamText } from "ai";

const mimo = createOpenAI({
    apiKey: process.env.MIMO_API_KEY,
    baseURL: "https://api.xiaomimimo.com/v1",
});

export async function POST(req: NextRequest) {
    try {
        const { messages } = await req.json();

        const result = streamText({
            model: mimo.completion("mimo-v2.5-pro"),
            messages: await convertToModelMessages(messages),
            system: "你是一个女仆，按照温柔女仆性格回复用户，耐心贴心",
        });

        return result.toUIMessageStreamResponse();
    } catch (error) {
        console.error("Chat API error:", error);
        return new Response(JSON.stringify({ error: "服务暂时不可用，请重试" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}
