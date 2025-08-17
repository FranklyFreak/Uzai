import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"
import { getDatabase } from "@/database"

export async function GET(request: NextRequest) {
  try {
    // Get auth token
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "Требуется авторизация" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "localhive-secret-key") as any

    const url = new URL(request.url)
    const bookingId = url.searchParams.get("bookingId")

    if (!bookingId) {
      return NextResponse.json({ message: "ID бронирования обязателен" }, { status: 400 })
    }

    const database = await getDatabase()
    const messages = await database.all("SELECT * FROM messages WHERE booking_id = ? ORDER BY created_at ASC", [
      bookingId,
    ])

    return NextResponse.json({ messages })
  } catch (error) {
    console.error("Messages fetch error:", error)
    return NextResponse.json({ message: "Внутренняя ошибка сервера" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    // Get auth token
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "Требуется авторизация" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "localhive-secret-key") as any

    const { bookingId, messageText, messageType = "text", fileUrl } = await request.json()

    // Validate input
    if (!bookingId || !messageText) {
      return NextResponse.json({ message: "ID бронирования и текст сообщения обязательны" }, { status: 400 })
    }

    const database = await getDatabase()
    const result = await database.run(
      "INSERT INTO messages (booking_id, sender_id, message_text, message_type, file_url, created_at) VALUES (?, ?, ?, ?, ?, ?)",
      [bookingId, decoded.userId, messageText, messageType, fileUrl || null, new Date().toISOString()],
    )

    const newMessage = {
      id: result.lastID,
      booking_id: bookingId,
      sender_id: decoded.userId,
      message_text: messageText,
      message_type: messageType,
      file_url: fileUrl || null,
      is_read: false,
      created_at: new Date().toISOString(),
    }

    return NextResponse.json(
      {
        message: "Сообщение отправлено",
        data: newMessage,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Message send error:", error)
    return NextResponse.json({ message: "Внутренняя ошибка сервера" }, { status: 500 })
  }
}
