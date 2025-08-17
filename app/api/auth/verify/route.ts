import { type NextRequest, NextResponse } from "next/server"
import { validateToken } from "@/lib/database-sqlite"

export const runtime = "nodejs"

export async function POST(request: NextRequest) {
  console.log("[v0] Starting verify API request")

  try {
    const { token } = await request.json()
    console.log("[v0] Received token:", token)

    if (!token) {
      console.log("[v0] No token provided")
      return NextResponse.json({ message: "Токен не предоставлен" }, { status: 401 })
    }

    const user = validateToken(token)

    if (!user) {
      console.log("[v0] Token verification failed")
      return NextResponse.json({ valid: false, message: "Недействительный токен" }, { status: 401 })
    }

    console.log("[v0] Token verified successfully")

    return NextResponse.json({
      valid: true,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        firstName: user.first_name,
        lastName: user.last_name,
      },
    })
  } catch (error) {
    console.log("[v0] Token verification failed:", error)
    return NextResponse.json({ valid: false, message: "Недействительный токен" }, { status: 401 })
  }
}
