"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function Counter() {
  const [count, setCount] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleChange = (delta: number) => {
    setIsAnimating(true)
    setCount(c => c + delta)
    setTimeout(() => setIsAnimating(false), 200)
  }

  const handleReset = () => {
    setIsAnimating(true)
    setCount(0)
    setTimeout(() => setIsAnimating(false), 200)
  }

  return (
    <div className="flex flex-col items-center gap-6 my-8 p-8 border rounded-xl bg-linear-to-br from-background to-muted/50">
      <div className="text-center">
        <p className="text-sm text-muted-foreground mb-2">当前计数</p>
        <p
          className={`text-6xl font-bold tabular-nums transition-transform duration-200 ${
            isAnimating ? "scale-125" : "scale-100"
          }`}
          style={{
            color: count > 0 ? "var(--primary)" : count < 0 ? "var(--destructive)" : "var(--foreground)",
          }}
        >
          {count}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="lg"
          onClick={() => handleChange(-1)}
          className="text-xl px-6"
        >
          - 1
        </Button>

        <Button
          variant="outline"
          size="lg"
          onClick={() => handleChange(-5)}
          className="text-lg px-4"
        >
          - 5
        </Button>

        <Button
          variant="secondary"
          size="lg"
          onClick={handleReset}
          className="px-6"
        >
          重置
        </Button>

        <Button
          variant="outline"
          size="lg"
          onClick={() => handleChange(5)}
          className="text-lg px-4"
        >
          + 5
        </Button>

        <Button
          size="lg"
          onClick={() => handleChange(1)}
          className="text-xl px-6"
        >
          + 1
        </Button>
      </div>

      <div className="flex gap-4 text-sm text-muted-foreground">
        <span>偶数: {count % 2 === 0 ? "✅" : "❌"}</span>
        <span>正数: {count > 0 ? "✅" : "❌"}</span>
        <span>负数: {count < 0 ? "✅" : "❌"}</span>
      </div>
    </div>
  )
}
