"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, MapPin, MessageCircle, Calendar, Clock, CheckCircle, Camera, ArrowLeft } from "lucide-react"

export default function MasterProfilePage({ params }: { params: { id: string } }) {
  const [selectedService, setSelectedService] = useState<number | null>(null)
  const [reviews, setReviews] = useState([])
  const [master, setMaster] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        setError(null)

        // Fetch master data
        const masterResponse = await fetch(`/api/masters/${params.id}`)
        if (!masterResponse.ok) {
          throw new Error('Не удалось загрузить данные мастера')
        }
        const masterData = await masterResponse.json()
        setMaster(masterData)

        // Fetch reviews
        const reviewsResponse = await fetch(`/api/reviews?masterId=${params.id}`)
        if (!reviewsResponse.ok) {
          throw new Error('Не удалось загрузить отзывы')
        }
        const reviewsData = await reviewsResponse.json()
        setReviews(reviewsData.reviews || [])
      } catch (err) {
        console.error("Error fetching data:", err)
        setError(err instanceof Error ? err.message : 'Произошла ошибка при загрузке данных')
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [params.id])

  const dayNames = {
    monday: "Понедельник",
    tuesday: "Вторник",
    wednesday: "Среда",
    thursday: "Четверг",
    friday: "Пятница",
    saturday: "Суббота",
    sunday: "Воскресенье",
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Загрузка...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-destructive">{error}</p>
      </div>
    )
  }

  if (!master) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Мастер не найден</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={() => window.history.back()}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Назад
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-accent-foreground font-bold text-lg">🐝</span>
                </div>
                <a href="/" className="text-2xl font-bold text-foreground">
                  LocalHive
                </a>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="ghost" className="text-foreground hover:text-accent">
                Войти
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Cover Image */}
      <div className="relative h-64 bg-gradient-to-r from-accent/20 to-accent/10">
        <img
          src={master.coverImage || "/placeholder.svg"}
          alt="Рабочее место мастера"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Master Info Header */}
        <div className="relative -mt-16 mb-8">
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
                <div className="relative">
                  <Avatar className="w-24 h-24 border-4 border-card">
                    <AvatarImage src={master.avatar || "/placeholder.svg"} alt={master.name} />
                    <AvatarFallback>
                      {master.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  {master.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 border-2 border-card rounded-full"></div>
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h1 className="text-3xl font-bold text-foreground">{master.name}</h1>
                    {master.isVerified && (
                      <Badge className="bg-accent text-accent-foreground">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Проверен
                      </Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 mb-3">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-accent fill-current" />
                      <span className="font-medium text-foreground">{master.rating}</span>
                      <span className="text-muted-foreground">({master.reviewsCount} отзывов)</span>
                    </div>
                    <div className="flex items-center space-x-1 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{master.district}</span>
                    </div>
                    <Badge variant="outline" className="border-border">
                      {master.category}
                    </Badge>
                  </div>

                  <p className="text-muted-foreground mb-4">{master.experience}</p>
                  <p className="text-foreground">{master.description}</p>
                </div>

                <div className="flex flex-col space-y-3">
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <Calendar className="h-4 w-4 mr-2" />
                    Записаться
                  </Button>
                  <Button
                    variant="outline"
                    className="border-border hover:bg-accent hover:text-accent-foreground bg-transparent"
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Написать
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="services" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-card border border-border">
            <TabsTrigger
              value="services"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Услуги
            </TabsTrigger>
            <TabsTrigger
              value="portfolio"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Портфолио
            </TabsTrigger>
            <TabsTrigger
              value="schedule"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Расписание
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              Отзывы
            </TabsTrigger>
          </TabsList>

          {/* Services Tab */}
          <TabsContent value="services">
            <div className="grid gap-4">
              {master.services.map((service: any) => (
                <Card
                  key={service.id}
                  className={`bg-card border-border cursor-pointer transition-all duration-300 ${
                    selectedService === service.id ? "border-accent bg-accent/5" : "hover:border-accent/50"
                  }`}
                  onClick={() => setSelectedService(selectedService === service.id ? null : service.id)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground mb-2">{service.name}</h3>
                        <p className="text-muted-foreground mb-3">{service.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{service.duration} мин</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-foreground mb-2">{service.price} ₽</div>
                        <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                          Выбрать
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {master.portfolio.map((image: string, index: number) => (
                <Card key={index} className="bg-card border-border overflow-hidden group cursor-pointer">
                  <div className="relative aspect-square">
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`Работа ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                      <Camera className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Schedule Tab */}
          <TabsContent value="schedule">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Расписание работы</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(master.schedule).map(([day, schedule]: [string, any]) => (
                    <div
                      key={day}
                      className="flex items-center justify-between py-2 border-b border-border last:border-b-0"
                    >
                      <span className="font-medium text-foreground">{dayNames[day as keyof typeof dayNames]}</span>
                      <div className="flex items-center space-x-2">
                        {schedule.available ? (
                          <>
                            <span className="text-muted-foreground">
                              {schedule.start} - {schedule.end}
                            </span>
                            <Badge variant="outline" className="text-green-600 border-green-600">
                              Доступен
                            </Badge>
                          </>
                        ) : (
                          <Badge variant="outline" className="text-red-600 border-red-600">
                            Выходной
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews">
            <div className="space-y-4">
              {reviews.length > 0 ? (
                reviews.map((review: any) => (
                  <Card key={review.id} className="bg-card border-border">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="font-medium text-foreground">От: {review.client_name}</span>
                            <span className="text-muted-foreground">→</span>
                            <span className="text-muted-foreground">Про: {review.master_name}</span>
                          </div>
                          <div className="flex items-center space-x-1 mb-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating ? "text-accent fill-current" : "text-muted-foreground"
                                }`}
                              />
                            ))}
                          </div>
                          {review.service_name && (
                            <Badge variant="outline" className="text-xs border-border mb-2">
                              {review.service_name}
                            </Badge>
                          )}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {new Date(review.date).toLocaleDateString("ru-RU")}
                        </span>
                      </div>
                      <p className="text-foreground">"{review.comment}"</p>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card className="bg-card border-border">
                  <CardContent className="p-6 text-center">
                    <p className="text-muted-foreground">Отзывов пока нет</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}