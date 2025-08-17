import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"

const ADMIN_PASSWORD = "08809898Aa" // In production, this should be hashed and stored securely

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json()

    if (!password) {
      return NextResponse.json({ message: "Пароль обязателен" }, { status: 400 })
    }

    if (password !== ADMIN_PASSWORD) {
      return NextResponse.json({ message: "Неверный пароль" }, { status: 401 })
    }

    // Generate admin JWT token
    const token = jwt.sign({ role: "admin", isAdmin: true }, process.env.JWT_SECRET || "localhive-secret-key", {
      expiresIn: "24h",
    })

    return NextResponse.json({
      message: "Успешный вход в админ-панель",
      token,
    })
  } catch (error) {
    console.error("Admin login error:", error)
    return NextResponse.json({ message: "Внутренняя ошибка сервера" }, { status: 500 })
  }
}
