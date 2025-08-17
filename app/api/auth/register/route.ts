import { type NextRequest, NextResponse } from "next/server"
import { createUser, findUserByEmail } from "@/lib/database-sqlite"

export const runtime = "nodejs"

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Starting registration API request")

    const { firstName, lastName, email, phone, password, role, category } = await request.json()

    console.log("[v0] Request data:", {
      firstName,
      lastName,
      email,
      phone,
      role,
      category,
      passwordLength: password?.length,
    })

    if (!firstName || !lastName || !email || !password || !role) {
      console.log("[v0] Validation failed: missing required fields")
      return NextResponse.json({ message: "Все обязательные поля должны быть заполнены" }, { status: 400 })
    }

    if (password.length < 6) {
      console.log("[v0] Validation failed: password too short")
      return NextResponse.json({ message: "Пароль должен содержать минимум 6 символов" }, { status: 400 })
    }

    if (!["client", "master"].includes(role)) {
      console.log("[v0] Validation failed: invalid role")
      return NextResponse.json({ message: "Неверный тип аккаунта" }, { status: 400 })
    }

    const existingUser = findUserByEmail(email)
    if (existingUser) {
      console.log("[v0] User already exists")
      return NextResponse.json({ message: "Пользователь с таким email уже существует" }, { status: 400 })
    }

    const newUser = createUser({
      firstName,
      lastName,
      email,
      phone: phone || "",
      password,
      role,
      category: category || undefined,
    })

    console.log("[v0] Registration successful")
    return NextResponse.json(
      {
        message: "Аккаунт успешно создан",
        user: {
          id: newUser.id,
          email: newUser.email,
          firstName: newUser.first_name,
          lastName: newUser.last_name,
          role: newUser.role,
          phone: newUser.phone,
          category: newUser.category,
        },
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Registration error:", error)
    return NextResponse.json({ message: "Внутренняя ошибка сервера" }, { status: 500 })
  }
}
