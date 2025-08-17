"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { useAuth } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Paperclip, ImageIcon, ArrowLeft, MoreVertical, Phone, Video } from "lucide-react"
import Link from "next/link"

interface Message {
  id: number
  sender_id: number
  message_text: string
  message_type: "text" | "image" | "file"
  file_url?: string
  created_at: string
  is_read: boolean
}

interface Chat {
  id: number
  bookingId: number
  participantId: number
  participantName: string
  participantAvatar: string
  participantRole: "client" | "master"
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  isOnline: boolean
  service: string
}

function ChatContent() {
  const { user } = useAuth()
  const [selectedChat, setSelectedChat] = useState<number | null>(null)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [chats, setChats] = useState<Chat[]>([])
  const [loading, setLoading] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const token = localStorage.getItem("token")
        if (!token) return

        const response = await fetch("/api/chats", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (response.ok) {
          const data = await response.json()
          setChats(data.chats || [])
        }
      } catch (error) {
        console.error("Error fetching chats:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchChats()
  }, [])

  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedChat) return

      try {
        const token = localStorage.getItem("token")
        if (!token) return

        const selectedChatData = chats.find((chat) => chat.id === selectedChat)
        if (!selectedChatData) return

        const response = await fetch(`/api/messages?bookingId=${selectedChatData.bookingId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (response.ok) {
          const data = await response.json()
          setMessages(data.messages || [])
        }
      } catch (error) {
        console.error("Error fetching messages:", error)
      }
    }

    fetchMessages()
  }, [selectedChat, chats])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const selectedChatData = chats.find((chat) => chat.id === selectedChat)

  const sendMessage = async () => {
    if (!message.trim() || !selectedChat) return

    try {
      const token = localStorage.getItem("token")
      if (!token) return

      const selectedChatData = chats.find((chat) => chat.id === selectedChat)
      if (!selectedChatData) return

      const response = await fetch("/api/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          bookingId: selectedChatData.bookingId,
          messageText: message.trim(),
          messageType: "text",
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setMessages((prev) => [...prev, data.data])
        setMessage("")
      }
    } catch (error) {
      console.error("Error sending message:", error)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })
  }

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === today.toDateString()) {
      return "Сегодня"
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Вчера"
    } else {
      return date.toLocaleDateString("ru-RU")
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Загрузка чатов...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href={user?.role === "master" ? "/dashboard/master" : "/dashboard/client"}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Назад
                </Link>
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-accent-foreground font-bold text-lg">🐝</span>
                </div>
                <span className="text-2xl font-bold text-foreground">ЮЗАЙ!</span>
              </div>
            </div>
            <Badge className="bg-accent text-accent-foreground">Сообщения</Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 h-[calc(100vh-88px)]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          {/* Chat List */}
          <div className="lg:col-span-1">
            <Card className="bg-card border-border h-full">
              <CardHeader>
                <CardTitle className="text-foreground">Чаты</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[calc(100vh-200px)]">
                  <div className="space-y-1 p-4">
                    {chats.length === 0 ? (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                          <Send className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">Нет активных чатов</h3>
                        <p className="text-muted-foreground text-sm">Чаты появятся после создания бронирований</p>
                      </div>
                    ) : (
                      chats.map((chat) => (
                        <div
                          key={chat.id}
                          className={`p-4 rounded-lg cursor-pointer transition-all ${
                            selectedChat === chat.id
                              ? "bg-accent/10 border border-accent"
                              : "hover:bg-muted/50 border border-transparent"
                          }`}
                          onClick={() => setSelectedChat(chat.id)}
                        >
                          <div className="flex items-center space-x-3">
                            <div className="relative">
                              <Avatar className="w-12 h-12">
                                <AvatarImage
                                  src={chat.participantAvatar || "/placeholder.svg"}
                                  alt={chat.participantName}
                                />
                                <AvatarFallback>
                                  {chat.participantName
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              {chat.isOnline && (
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-card rounded-full"></div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1">
                                <h4 className="font-medium text-foreground truncate">{chat.participantName}</h4>
                                <span className="text-xs text-muted-foreground">{chat.lastMessageTime}</span>
                              </div>
                              <p className="text-sm text-muted-foreground truncate mb-1">{chat.lastMessage}</p>
                              <div className="flex items-center justify-between">
                                <Badge variant="outline" className="text-xs border-border">
                                  {chat.service}
                                </Badge>
                                {chat.unreadCount > 0 && (
                                  <Badge className="bg-accent text-accent-foreground text-xs">{chat.unreadCount}</Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Chat Window */}
          <div className="lg:col-span-2">
            {selectedChatData ? (
              <Card className="bg-card border-border h-full flex flex-col">
                {/* Chat Header */}
                <CardHeader className="border-b border-border">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Avatar className="w-10 h-10">
                          <AvatarImage
                            src={selectedChatData.participantAvatar || "/placeholder.svg"}
                            alt={selectedChatData.participantName}
                          />
                          <AvatarFallback>
                            {selectedChatData.participantName
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        {selectedChatData.isOnline && (
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-card rounded-full"></div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground">{selectedChatData.participantName}</h3>
                        <p className="text-sm text-muted-foreground">
                          {selectedChatData.isOnline ? "В сети" : "Не в сети"} • {selectedChatData.service}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Phone className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Video className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                {/* Messages */}
                <CardContent className="flex-1 p-0">
                  <ScrollArea className="h-[calc(100vh-300px)] p-4">
                    <div className="space-y-4">
                      {messages.length === 0 ? (
                        <div className="text-center py-8">
                          <p className="text-muted-foreground">Сообщений пока нет. Начните общение!</p>
                        </div>
                      ) : (
                        messages.map((msg, index) => {
                          const isOwnMessage = msg.sender_id === user?.id
                          const showDate =
                            index === 0 || formatDate(messages[index - 1].created_at) !== formatDate(msg.created_at)

                          return (
                            <div key={msg.id}>
                              {showDate && (
                                <div className="flex justify-center my-4">
                                  <Badge variant="outline" className="border-border text-xs">
                                    {formatDate(msg.created_at)}
                                  </Badge>
                                </div>
                              )}
                              <div className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}>
                                <div
                                  className={`max-w-[70%] rounded-lg p-3 ${
                                    isOwnMessage ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                                  }`}
                                >
                                  {msg.message_type === "image" && msg.file_url && (
                                    <div className="mb-2">
                                      <img
                                        src={msg.file_url || "/placeholder.svg"}
                                        alt="Изображение"
                                        className="rounded-lg max-w-full h-auto"
                                      />
                                    </div>
                                  )}
                                  <p className="text-sm">{msg.message_text}</p>
                                  <p
                                    className={`text-xs mt-1 ${
                                      isOwnMessage ? "text-accent-foreground/70" : "text-muted-foreground/70"
                                    }`}
                                  >
                                    {formatTime(msg.created_at)}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )
                        })
                      )}
                      <div ref={messagesEndRef} />
                    </div>
                  </ScrollArea>
                </CardContent>

                {/* Message Input */}
                <div className="border-t border-border p-4">
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <ImageIcon className="h-4 w-4" />
                    </Button>
                    <div className="flex-1">
                      <Input
                        placeholder="Введите сообщение..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="bg-input border-border text-foreground"
                      />
                    </div>
                    <Button
                      onClick={sendMessage}
                      disabled={!message.trim()}
                      className="bg-accent text-accent-foreground hover:bg-accent/90"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="bg-card border-border h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Выберите чат</h3>
                  <p className="text-muted-foreground">Выберите чат из списка, чтобы начать общение</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ChatPage() {
  return (
    <AuthGuard>
      <ChatContent />
    </AuthGuard>
  )
}
