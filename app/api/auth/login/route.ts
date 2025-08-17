import { type NextRequest, NextResponse } from "next/server"
import { authenticateUser } from "@/lib/database-sqlite"

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Starting login API request")

    const { email, password } = await request.json()
	const normalizedEmail = email.toLowerCase()
    console.log("[v0] Request data:", { email, passwordLength: password?.length })

    if (!email || !password) {
      console.log("[v0] Validation failed - missing email or password")
      return NextResponse.json({ message: "Email и пароль обязательны" }, { status: 400 })
    }

    const authResult = authenticateUser(normalizedEmail, password)

    if (!authResult) {
      console.log("[v0] Authentication failed")
      return NextResponse.json({ message: "Неверный email или пароль" }, { status: 401 })
    }

    const { user, token } = authResult

    console.log("[v0] Login successful with role:", user.role)

    return NextResponse.json({
      message: "Успешный вход",
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role,
        phone: user.phone,
      },
      token: token,
    })
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json({ message: "Внутренняя ошибка сервера" }, { status: 500 })
  }
}
