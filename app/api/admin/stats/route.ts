import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"
import { getDatabase, initializeDatabase } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    await initializeDatabase()
    const db = await getDatabase()

    // Verify admin token
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "Требуется авторизация администратора" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "uzay-secret-key") as any

    if (!decoded.isAdmin) {
      return NextResponse.json({ message: "Доступ запрещен" }, { status: 403 })
    }

    const totalUsers = await db.get("SELECT COUNT(*) as count FROM users")
    const totalMasters = await db.get('SELECT COUNT(*) as count FROM users WHERE role = "master"')
    const totalClients = await db.get('SELECT COUNT(*) as count FROM users WHERE role = "client"')
    const totalBookings = await db.get("SELECT COUNT(*) as count FROM bookings")
    const completedBookings = await db.get('SELECT COUNT(*) as count FROM bookings WHERE status = "completed"')
    const activeBookings = await db.get(
      'SELECT COUNT(*) as count FROM bookings WHERE status IN ("pending", "confirmed")',
    )
    const pendingVerifications = await db.get('SELECT COUNT(*) as count FROM users WHERE status = "pending"')
    const totalRevenue = await db.get(
      'SELECT COALESCE(SUM(total_amount), 0) as sum FROM bookings WHERE status = "completed"',
    )
    const averageRating = await db.get('SELECT COALESCE(AVG(rating), 0) as avg FROM reviews WHERE status = "approved"')

    const stats = {
      totalUsers: totalUsers.count,
      totalMasters: totalMasters.count,
      totalClients: totalClients.count,
      totalBookings: totalBookings.count,
      completedBookings: completedBookings.count,
      activeBookings: activeBookings.count,
      totalRevenue: totalRevenue.sum,
      monthlyRevenue: Math.round(totalRevenue.sum * 0.12), // Approximate monthly revenue
      monthlyGrowth: 12.5,
      pendingVerifications: pendingVerifications.count,
      unreadReviews: 0, // Will be calculated when reviews are implemented
      averageRating: Math.round(averageRating.avg * 10) / 10,
      conversionRate:
        totalBookings.count > 0 ? Math.round((completedBookings.count / totalBookings.count) * 100 * 100) / 100 : 0,
    }

    return NextResponse.json({ stats })
  } catch (error) {
    console.error("Admin stats error:", error)
    return NextResponse.json({ message: "Внутренняя ошибка сервера" }, { status: 500 })
  }
}
