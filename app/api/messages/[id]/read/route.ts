import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Get auth token
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "Требуется авторизация" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    jwt.verify(token, process.env.JWT_SECRET || "localhive-secret-key")

    const messageId = Number.parseInt(params.id)

    // In a real app, you would update the message in the database
    // For now, we'll just return success
    return NextResponse.json({ message: "Сообщение отмечено как прочитанное" })
  } catch (error) {
    console.error("Mark message as read error:", error)
    return NextResponse.json({ message: "Внутренняя ошибка сервера" }, { status: 500 })
  }
}
