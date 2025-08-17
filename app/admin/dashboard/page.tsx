"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, Calendar, DollarSign, LogOut, Search, CheckCircle, XCircle, Eye, Edit, Star } from "lucide-react"

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState({})
  const [recentUsers, setRecentUsers] = useState([])
  const [recentBookings, setRecentBookings] = useState([])
  const [pendingReviews, setPendingReviews] = useState([])

  useEffect(() => {
    const token = localStorage.getItem("adminToken")
    if (token) {
      setIsAuthenticated(true)
      // Здесь должны быть запросы к API для получения реальных данных
      // fetchStats()
      // fetchRecentUsers()
      // fetchRecentBookings()
      // fetchPendingReviews()
    } else {
      window.location.href = "/admin"
    }
    setIsLoading(false)
  }, [])

  const logout = () => {
    localStorage.removeItem("adminToken")
    window.location.href = "/admin"
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-accent-foreground font-bold text-2xl">🐝</span>
          </div>
          <p className="text-muted-foreground">Загрузка...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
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
              <Badge className="bg-red-600 text-white">Админ</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-muted-foreground">Панель администратора</span>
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Всего пользователей</p>
                  <p className="text-2xl font-bold text-foreground">{stats.totalUsers || 0}</p>
                </div>
                <Users className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Мастеров</p>
                  <p className="text-2xl font-bold text-foreground">{stats.totalMasters || 0}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Всего заказов</p>
                  <p className="text-2xl font-bold text-foreground">{stats.totalBookings || 0}</p>
                </div>
                <Calendar className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Оборот</p>
                  <p className="text-2xl font-bold text-foreground">{stats.totalRevenue?.toLocaleString() || 0} ₽</p>
                </div>
                <DollarSign className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-card border border-border">
            <TabsTrigger
              value="overview"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Обзор
            </TabsTrigger>
            <TabsTrigger
              value="users"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Пользователи
            </TabsTrigger>
            <TabsTrigger
              value="bookings"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Заказы
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Отзывы
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Настройки
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Новые пользователи</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentUsers.map((user) => (
                      <div key={user.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                            <AvatarFallback>
                              {user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-foreground">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant={user.status === "verified" ? "default" : "secondary"}
                            className={
                              user.status === "verified" ? "bg-green-600 text-white" : "bg-yellow-600 text-white"
                            }
                          >
                            {user.status === "verified" ? "Проверен" : "На проверке"}
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1">{user.joinDate}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Последние заказы</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentBookings.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{booking.service}</p>
                          <p className="text-sm text-muted-foreground">
                            {booking.clientName} → {booking.masterName}
                          </p>
                          <p className="text-xs text-muted-foreground">{booking.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-foreground">{booking.amount} ₽</p>
                          <Badge
                            variant={booking.status === "completed" ? "default" : "secondary"}
                            className={
                              booking.status === "completed"
                                ? "bg-green-600 text-white"
                                : booking.status === "confirmed"
                                  ? "bg-blue-600 text-white"
                                  : "bg-yellow-600 text-white"
                            }
                          >
                            {booking.status === "completed"
                              ? "Завершен"
                              : booking.status === "confirmed"
                                ? "Подтвержден"
                                : "Ожидает"}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card className="bg-card border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-foreground">Управление пользователями</CardTitle>
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input placeholder="Поиск пользователей..." className="pl-10 bg-input border-border" />
                    </div>
                    <Select>
                      <SelectTrigger className="w-40 bg-input border-border">
                        <SelectValue placeholder="Роль" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Все роли</SelectItem>
                        <SelectItem value="client">Клиенты</SelectItem>
                        <SelectItem value="master">Мастера</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentUsers.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                          <AvatarFallback>
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">{user.name}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="outline" className="text-xs border-border">
                              {user.role === "master" ? "Мастер" : "Клиент"}
                            </Badge>
                            <Badge
                              variant={user.status === "verified" ? "default" : "secondary"}
                              className={
                                user.status === "verified" ? "bg-green-600 text-white" : "bg-yellow-600 text-white"
                              }
                            >
                              {user.status === "verified" ? "Проверен" : "На проверке"}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        {user.status === "pending" && (
                          <>
                            <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Одобрить
                            </Button>
                            <Button size="sm" variant="destructive">
                              <XCircle className="h-4 w-4 mr-1" />
                              Отклонить
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Управление заказами</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-foreground">
                          #{booking.id} - {booking.service}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Клиент: {booking.clientName} • Мастер: {booking.masterName}
                        </p>
                        <p className="text-xs text-muted-foreground">Дата: {booking.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">{booking.amount} ₽</p>
                        <Badge
                          variant={booking.status === "completed" ? "default" : "secondary"}
                          className={
                            booking.status === "completed"
                              ? "bg-green-600 text-white"
                              : booking.status === "confirmed"
                                ? "bg-blue-600 text-white"
                                : "bg-yellow-600 text-white"
                          }
                        >
                          {booking.status === "completed"
                            ? "Завершен"
                            : booking.status === "confirmed"
                              ? "Подтвержден"
                              : "Ожидает"}
                        </Badge>
                        <div className="flex items-center space-x-2 mt-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Модерация отзывов</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingReviews.map((review) => (
                    <div key={review.id} className="p-4 border border-border rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <p className="font-medium text-foreground">{review.clientName}</p>
                            <span className="text-muted-foreground">→</span>
                            <p className="text-muted-foreground">{review.masterName}</p>
                          </div>
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating ? "text-accent fill-current" : "text-muted-foreground"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-muted-foreground">{review.date}</span>
                      </div>
                      <p className="text-foreground mb-4">"{review.comment}"</p>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Одобрить
                        </Button>
                        <Button size="sm" variant="destructive">
                          <XCircle className="h-4 w-4 mr-1" />
                          Отклонить
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4 mr-1" />
                          Редактировать
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Настройки платформы</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Комиссия платформы (%)</label>
                    <Input defaultValue="10" className="bg-input border-border text-foreground" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Минимальная сумма заказа (₽)</label>
                    <Input defaultValue="500" className="bg-input border-border text-foreground" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Email поддержки</label>
                    <Input defaultValue="support@localhive.ru" className="bg-input border-border text-foreground" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Телефон поддержки</label>
                    <Input defaultValue="+7 (999) 123-45-67" className="bg-input border-border text-foreground" />
                  </div>
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Сохранить настройки</Button>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Статистика платформы</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Общий оборот:</span>
                    <span className="font-semibold text-foreground">{stats.totalRevenue?.toLocaleString() || 0} ₽</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Комиссия платформы:</span>
                    <span className="font-semibold text-foreground">
                      {((stats.totalRevenue || 0) * 0.1).toLocaleString()} ₽
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Активных мастеров:</span>
                    <span className="font-semibold text-foreground">{stats.totalMasters || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Средний чек:</span>
                    <span className="font-semibold text-foreground">
                      {Math.round((stats.totalRevenue || 0) / (stats.totalBookings || 1)).toLocaleString()} ₽
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Конверсия:</span>
                    <span className="font-semibold text-foreground">
                      {(((stats.totalBookings || 0) / (stats.totalUsers || 1)) * 100).toFixed(1)}%
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}