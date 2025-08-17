import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"
import { getDatabase } from "@/database"

export async function GET(request: NextRequest) {
  try {
    // Verify admin token
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "Требуется авторизация администратора" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "localhive-secret-key") as any

    if (!decoded.isAdmin) {
      return NextResponse.json({ message: "Доступ запрещен" }, { status: 403 })
    }

    const url = new URL(request.url)
    const role = url.searchParams.get("role")
    const status = url.searchParams.get("status")
    const search = url.searchParams.get("search")

    const database = await getDatabase()

    let query = "SELECT id, email, role, first_name, last_name, phone, status, created_at FROM users WHERE 1=1"
    const params: any[] = []

    if (role && role !== "all") {
      query += " AND role = ?"
      params.push(role)
    }

    if (status && status !== "all") {
      query += " AND status = ?"
      params.push(status)
    }

    if (search) {
      query += " AND (first_name LIKE ? OR last_name LIKE ? OR email LIKE ?)"
      const searchParam = `%${search}%`
      params.push(searchParam, searchParam, searchParam)
    }

    query += " ORDER BY created_at DESC"

    const users = await database.all(query, params)

    return NextResponse.json({ users })
  } catch (error) {
    console.error("Admin users fetch error:", error)
    return NextResponse.json({ message: "Внутренняя ошибка сервера" }, { status: 500 })
  }
}
