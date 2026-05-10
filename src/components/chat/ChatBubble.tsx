import { cn } from "@/lib/utils"
import React from "react"

interface ChatBubbleProps {
  message: string
  type?: "system" | "user"
  className?: string
}

function ChatBubbleInner({ message, type = "system", className }: ChatBubbleProps) {
  return (
    <div
      className={cn(
        "flex",
        type === "user" ? "justify-end" : "justify-start",
        className
      )}
    >
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
          type === "user"
            ? "bg-brand text-white rounded-br-md"
            : "bg-slate-800 text-slate-200 rounded-bl-md"
        )}
      >
        {message}
      </div>
    </div>
  )
}

export const ChatBubble = React.memo(ChatBubbleInner)
