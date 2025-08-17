"use client"

import { AuthGuard } from "@/components/auth-guard"
import { useAuth } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MessageCircle, Star, LogOut, User, Settings, Plus, Eye } from "lucide-react"
import { useState, useEffect } from "react"

function MasterDashboardContent() {
  const { user, logout } = useAuth()
  const [todayBookings, setTodayBookings] = useState([])
  const [upcomingBookings, setUpcomingBookings] = useState([])
  const [services, setServices] = useState([])
  const [stats, setStats] = useState({
    totalBookings: 0,
    completedBookings: 0,
    rating: 0,
    earnings: 0
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Здесь должны быть реальные запросы к API
        // Пример:
        // const todayResponse = await fetch('/api/bookings/today')
        // const todayData = await todayResponse.json()
        // setTodayBookings(todayData)
        
        // const upcomingResponse = await fetch('/api/bookings/upcoming')
        // const upcomingData = await upcomingResponse.json()
        // setUpcomingBookings(upcomingData)
        
        // const servicesResponse = await fetch('/api/services')
        // const servicesData = await servicesResponse.json()
        // setServices(servicesData)
        
        // const statsResponse = await fetch('/api/stats')
        // const statsData = await statsResponse.json()
        // setStats(statsData)
        
        setIsLoading(false)
      } catch (error) {
        console.error("Error fetching data:", error)
        setIsLoading(false)
      }
    }

    fetchData()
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
              <Badge className="bg-accent text-accent-foreground">Мастер</Badge>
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
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Всего заказов</p>
                  <p className="text-2xl font-bold text-foreground">{stats.totalBookings}</p>
                </div>
                <Calendar className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Выполнено</p>
                  <p className="text-2xl font-bold text-foreground">{stats.completedBookings}</p>
                </div>
                <User className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Рейтинг</p>
                  <p className="text-2xl font-bold text-foreground">{stats.rating}</p>
                </div>
                <Star className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Заработано</p>
                  <p className="text-2xl font-bold text-foreground">{stats.earnings.toLocaleString()} ₽</p>
                </div>
                <Settings className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="today" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-card border border-border">
            <TabsTrigger
              value="today"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Сегодня
            </TabsTrigger>
            <TabsTrigger
              value="upcoming"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Предстоящие
            </TabsTrigger>
            <TabsTrigger
              value="services"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Услуги
            </TabsTrigger>
            <TabsTrigger
              value="profile"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Профиль
            </TabsTrigger>
          </TabsList>

          {/* Today's Bookings */}
          <TabsContent value="today">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center justify-between">
                  <span>Записи на сегодня</span>
                  <Badge variant="outline" className="border-accent text-accent">
                    {todayBookings.length} записей
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {todayBookings.length > 0 ? (
                  <div className="space-y-4">
                    {todayBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-accent transition-colors"
                      >
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="font-semibold text-foreground">{booking.clientName}</h3>
                            <Badge
                              variant={booking.status === "confirmed" ? "default" : "secondary"}
                              className={
                                booking.status === "confirmed" ? "bg-green-600 text-white" : "bg-yellow-600 text-white"
                              }
                            >
                              {booking.status === "confirmed" ? "Подтверждено" : "Ожидает"}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground">{booking.service}</p>
                          <p className="text-sm text-muted-foreground">
                            {booking.time} • {booking.duration} мин • {booking.phone}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-foreground text-lg">{booking.price} ₽</p>
                          <div className="flex space-x-2 mt-2">
                            <Button size="sm" variant="outline" className="border-border bg-transparent">
                              <MessageCircle className="h-4 w-4" />
                            </Button>
                            <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                              Детали
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">На сегодня записей нет</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Upcoming Bookings */}
          <TabsContent value="upcoming">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Предстоящие записи</CardTitle>
              </CardHeader>
              <CardContent>
                {upcomingBookings.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-accent transition-colors"
                      >
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="font-semibold text-foreground">{booking.clientName}</h3>
                            <Badge
                              variant={booking.status === "confirmed" ? "default" : "secondary"}
                              className={
                                booking.status === "confirmed" ? "bg-green-600 text-white" : "bg-yellow-600 text-white"
                              }
                            >
                              {booking.status === "confirmed" ? "Подтверждено" : "Ожидает"}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground">{booking.service}</p>
                          <p className="text-sm text-muted-foreground">
                            {booking.date} в {booking.time} • {booking.duration} мин
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-foreground text-lg">{booking.price} ₽</p>
                          <div className="flex space-x-2 mt-2">
                            <Button size="sm" variant="outline" className="border-border bg-transparent">
                              <MessageCircle className="h-4 w-4" />
                            </Button>
                            <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                              Детали
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">Предстоящих записей нет</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Services Management */}
          <TabsContent value="services">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center justify-between">
                  <span>Мои услуги</span>
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <Plus className="h-4 w-4 mr-2" />
                    Добавить услугу
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-1">
                          <h3 className="font-semibold text-foreground">{service.name}</h3>
                          <Badge
                            variant={service.isActive ? "default" : "secondary"}
                            className={service.isActive ? "bg-green-600 text-white" : "bg-gray-600 text-white"}
                          >
                            {service.isActive ? "Активна" : "Неактивна"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Длительность: {service.duration} мин</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground text-lg">{service.price} ₽</p>
                        <div className="flex space-x-2 mt-2">
                          <Button size="sm" variant="outline" className="border-border bg-transparent">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="border-border bg-transparent">
                            <Settings className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Management */}
          <TabsContent value="profile">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Профиль мастера</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-foreground mb-3">Основная информация</h3>
                      <div className="space-y-2">
                        <p className="text-foreground">
                          <span className="text-muted-foreground">Имя:</span> {user?.first_name} {user?.last_name}
                        </p>
                        <p className="text-foreground">
                          <span className="text-muted-foreground">Email:</span> {user?.email}
                        </p>
                        <p className="text-foreground">
                          <span className="text-muted-foreground">Телефон:</span> {user?.phone || "Не указан"}
                        </p>
                        <p className="text-foreground">
                          <span className="text-muted-foreground">Категория:</span> {user?.category || "Не указана"}
                        </p>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-3">Статистика</h3>
                      <div className="space-y-2">
                        <p className="text-foreground">
                          <span className="text-muted-foreground">Рейтинг:</span> {stats.rating} ⭐
                        </p>
                        <p className="text-foreground">
                          <span className="text-muted-foreground">Отзывов:</span> {stats.totalBookings}
                        </p>
                        <p className="text-foreground">
                          <span className="text-muted-foreground">Опыт:</span> {user?.experience || "Не указан"}
                        </p>
                        <p className="text-foreground">
                          <span className="text-muted-foreground">Статус:</span>{" "}
                          <Badge className="bg-green-600 text-white">Проверен</Badge>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-4">
                    <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                      Редактировать профиль
                    </Button>
                    <Button
                      variant="outline"
                      className="border-border hover:bg-accent hover:text-accent-foreground bg-transparent"
                    >
                      Настройки расписания
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default function MasterDashboard() {
  return (
    <AuthGuard requireRole="master">
      <MasterDashboardContent />
    </AuthGuard>
  )
}