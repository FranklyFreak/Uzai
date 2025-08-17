import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"
import { getDatabase, initializeDatabase } from "@/lib/database"

export async function POST(request: NextRequest) {
  try {
    await initializeDatabase()
    const db = await getDatabase()

    // Get auth token
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "Требуется авторизация" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "uzay-secret-key") as any

    const { masterId, serviceId, bookingDate, notes } = await request.json()

    // Validate input
    if (!masterId || !serviceId || !bookingDate) {
      return NextResponse.json({ message: "Все обязательные поля должны быть заполнены" }, { status: 400 })
    }

    const service = await db.get("SELECT price FROM services WHERE id = ?", [serviceId])
    if (!service) {
      return NextResponse.json({ message: "Услуга не найдена" }, { status: 404 })
    }

    const result = await db.run(
      "INSERT INTO bookings (client_id, master_id, service_id, booking_date, total_amount, notes, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [decoded.userId, masterId, serviceId, bookingDate, service.price, notes || "", "pending"],
    )

    const newBooking = {
      id: result.lastID,
      clientId: decoded.userId,
      masterId,
      serviceId,
      status: "pending",
      bookingDate,
      totalAmount: service.price,
      notes: notes || "",
      createdAt: new Date().toISOString(),
    }

    return NextResponse.json(
      {
        message: "Запись успешно создана",
        booking: newBooking,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Booking creation error:", error)
    return NextResponse.json({ message: "Внутренняя ошибка сервера" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    await initializeDatabase()
    const db = await getDatabase()

    // Get auth token
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "Требуется авторизация" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "uzay-secret-key") as any

    let userBookings
    if (decoded.role === "master") {
      userBookings = await db.all("SELECT * FROM bookings WHERE master_id = ? ORDER BY created_at DESC", [
        decoded.userId,
      ])
    } else {
      userBookings = await db.all("SELECT * FROM bookings WHERE client_id = ? ORDER BY created_at DESC", [
        decoded.userId,
      ])
    }

    return NextResponse.json({ bookings: userBookings })
  } catch (error) {
    console.error("Bookings fetch error:", error)
    return NextResponse.json({ message: "Внутренняя ошибка сервера" }, { status: 500 })
  }
}
