"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import Link from "next/link"

interface ChatButtonProps {
  bookingId?: number
  masterId?: number
  clientId?: number
  variant?: "default" | "outline" | "ghost"
  size?: "default" | "sm" | "lg"
  className?: string
}

export function ChatButton({
  bookingId,
  masterId,
  clientId,
  variant = "outline",
  size = "sm",
  className = "",
}: ChatButtonProps) {
  const chatUrl = bookingId
    ? `/chat?booking=${bookingId}`
    : masterId
      ? `/chat?master=${masterId}`
      : clientId
        ? `/chat?client=${clientId}`
        : "/chat"

  return (
    <Button variant={variant} size={size} className={className} asChild>
      <Link href={chatUrl}>
        <MessageCircle className="h-4 w-4" />
        {size !== "sm" && <span className="ml-2">Написать</span>}
      </Link>
    </Button>
  )
}
