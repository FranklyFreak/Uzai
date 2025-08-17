"use client"

import { AuthGuard } from "@/components/auth-guard"
import { useAuth } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChatButton } from "@/components/chat-button"
import { Calendar, Star, LogOut, User, Heart } from "lucide-react"
import { useState, useEffect } from "react"

function ClientDashboardContent() {
  const { user, logout } = useAuth()
  const [upcomingBookings, setUpcomingBookings] = useState([])
  const [recentBookings, setRecentBookings] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        // Здесь должны быть реальные запросы к API
        // Пример:
        // const upcomingResponse = await fetch('/api/bookings/upcoming')
        // const upcomingData = await upcomingResponse.json()
        // setUpcomingBookings(upcomingData)
        
        // const recentResponse = await fetch('/api/bookings/recent')
        // const recentData = await recentResponse.json()
        // setRecentBookings(recentData)
        
        setIsLoading(false)
      } catch (error) {
        console.error("Error fetching bookings:", error)
        setIsLoading(false)
      }
    }

    fetchBookings()
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-accent-foreground font-bold text-2xl">🐝</span>
          </div>
          <p className="text-muted-foreground">Загрузка данных...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-lg">🐝</span>
              </div>
              <span className="text-2xl font-bold text-foreground">ЮЗАЙ!</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-muted-foreground">Добро пожаловать, {user?.first_name}!</span>
              <Button variant="ghost" onClick={logout}>
                <LogOut className="h-4 w-4 mr-2" />
                Выйти
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Welcome Section */}
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                    <User className="h-8 w-8 text-accent-foreground" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-foreground">Добро пожаловать, {user?.first_name}!</h1>
                    <p className="text-muted-foreground">Управляйте своими заказами и находите новых мастеров</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Bookings */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Предстоящие записи
                </CardTitle>
              </CardHeader>
              <CardContent>
                {upcomingBookings.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg"
                      >
                        <div>
                          <h3 className="font-semibold text-foreground">{booking.service}</h3>
                          <p className="text-muted-foreground">Мастер: {booking.masterName}</p>
                          <p className="text-sm text-muted-foreground">
                            {booking.date} в {booking.time}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-foreground">{booking.price} ₽</p>
                          <Badge
                            variant={booking.status === "confirmed" ? "default" : "secondary"}
                            className={
                              booking.status === "confirmed" ? "bg-green-600 text-white" : "bg-yellow-600 text-white"
                            }
                          >
                            {booking.status === "confirmed" ? "Подтверждено" : "Ожидает"}
                          </Badge>
                          <div className="flex space-x-2 mt-2">
                            <ChatButton bookingId={booking.id} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">У вас пока нет предстоящих записей</p>
                )}
              </CardContent>
            </Card>

            {/* Recent Bookings */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">История заказов</CardTitle>
              </CardHeader>
              <CardContent>
                {recentBookings.length > 0 ? (
                  <div className="space-y-4">
                    {recentBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg"
                      >
                        <div>
                          <h3 className="font-semibold text-foreground">{booking.service}</h3>
                          <p className="text-muted-foreground">Мастер: {booking.masterName}</p>
                          <p className="text-sm text-muted-foreground">{booking.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-foreground">{booking.price} ₽</p>
                          <Badge className="bg-green-600 text-white">Завершено</Badge>
                          {booking.canReview && (
                            <div className="mt-2">
                              <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                                <Star className="h-4 w-4 mr-1" />
                                Оценить
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">У вас пока нет завершенных заказов</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Быстрые действия</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Найти мастера</Button>
                <Button
                  variant="outline"
                  className="w-full border-border hover:bg-accent hover:text-accent-foreground bg-transparent"
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Избранные мастера
                </Button>
                <ChatButton
                  variant="outline"
                  size="default"
                  className="w-full border-border hover:bg-accent hover:text-accent-foreground"
                />
              </CardContent>
            </Card>

            {/* Profile Info */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Профиль</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-foreground">
                    <span className="text-muted-foreground">Имя:</span> {user?.first_name} {user?.last_name}
                  </p>
                  <p className="text-foreground">
                    <span className="text-muted-foreground">Email:</span> {user?.email}
                  </p>
                  {user?.phone && (
                    <p className="text-foreground">
                      <span className="text-muted-foreground">Телефон:</span> {user.phone}
                    </p>
                  )}
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-4 border-border hover:bg-accent hover:text-accent-foreground bg-transparent"
                >
                  Редактировать профиль
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ClientDashboard() {
  return (
    <AuthGuard requireRole="client">
      <ClientDashboardContent />
    </AuthGuard>
  )
}