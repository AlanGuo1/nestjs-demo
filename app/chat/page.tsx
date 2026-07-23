"use client"

import { useChat } from "@ai-sdk/react"
import { useEffect, useRef, useState, Suspense } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

function ChatContent() {
    const { messages, sendMessage, error, setMessages } = useChat()
    const [input, setInput] = useState("")
    const chatRef = useRef<HTMLDivElement>(null)

    const handleSendMessage = () => {
        if (!input.trim()) return
        sendMessage({ text: input })
        setInput("")
    }

    const handleRetry = () => {
        // 清除错误状态，重新发送最后一条用户消息
        const lastUserMsg = [...messages].reverse().find(m => m.role === "user")
        if (lastUserMsg) {
            const userText = lastUserMsg.parts
                .filter(p => p.type === "text")
                .map(p => p.text)
                .join("")
            setMessages(messages.slice(0, -1)) // 移除最后一条错误消息
            sendMessage({ text: userText })
        }
    }
    useEffect(() => {
        chatRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages])

    return (<div className="flex flex-col items-center justify-center gap-4">
        <div className="overflow-y-auto h-[80vh] border rounded-md p-4 w-[80vw]">
            {
                messages.map((message) => (
                    <div key={message.id} >
                        {
                            message.role === "user" ?
                                <span className="text-blue-500">用户</span> :
                                <span className="text-purple-500">AI</span>
                        }

                        {
                            message.parts.map((part, index) => (
                                <div key={message.id + index}>
                                    {part.type === "text" ? <span className="whitespace-pre-wrap">{part.text}</span> : ""}
                                </div>
                            ))
                        }
                    </div>
                ))
            }
            <div ref={chatRef}></div>
        </div>
        {error && (
            <div className="flex items-center gap-2 text-red-500 text-sm">
                <span>请求出错：{error.message}</span>
                <Button variant="outline" size="sm" onClick={handleRetry}>重试</Button>
            </div>
        )}
        <Input value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSendMessage()}
            className="w-[80vw]" />
        <Button onClick={handleSendMessage}>发送</Button>

    </div>)
}

export default function Chat() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ChatContent />
        </Suspense>
    )
}