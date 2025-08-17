"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, MapPin, Clock, ArrowLeft, CheckCircle } from "lucide-react"
import Link from "next/link"

interface Service {
  id: number
  name: string
  description: string
  price: number
  duration: number
}

interface Master {
  id: number
  name: string
  category: string
  rating: number
  reviewsCount: number
  district: string
  avatar: string
  isVerified: boolean
  services: Service[]
}

export default function BookingPage({ params }: { params: { masterId: string } }) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedService, setSelectedService] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [notes, setNotes] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [bookingComplete, setBookingComplete] = useState(false)
  const [master, setMaster] = useState<Master | null>(null)
  const [availableSlots, setAvailableSlots] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMasterData = async () => {
      try {
        const response = await fetch(`/api/masters/${params.masterId}`)
        if (response.ok) {
          const data = await response.json()
          setMaster(data.master)
        }
      } catch (error) {
        console.error("Error fetching master data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchMasterData()
  }, [params.masterId])

  useEffect(() => {
    const fetchAvailableSlots = async () => {
      if (!selectedDate || !master) return

      try {
        const dateStr = selectedDate.toISOString().split("T")[0]
        const response = await fetch(`/api/masters/${params.masterId}/availability?date=${dateStr}`)
        if (response.ok) {
          const data = await response.json()
          setAvailableSlots(data.slots || [])
        }
      } catch (error) {
        console.error("Error fetching available slots:", error)
        setAvailableSlots(["09:00", "10:30", "12:00", "13:30", "15:00", "16:30"])
      }
    }

    fetchAvailableSlots()
  }, [selectedDate, master, params.masterId])

  const selectedServiceData = master?.services.find((s) => s.id.toString() === selectedService)

  const handleBooking = async () => {
    if (!master || !selectedServiceData || !selectedDate || !selectedTime) return

    setIsLoading(true)

    try {
      const token = localStorage.getItem("token")
      if (!token) {
        // Redirect to login if not authenticated
        window.location.href = "/auth/login"
        return
      }

      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          masterId: master.id,
          serviceId: selectedServiceData.id,
          bookingDate: `${selectedDate.toISOString().split("T")[0]} ${selectedTime}`,
          totalAmount: selectedServiceData.price,
          notes: notes.trim() || null,
        }),
      })

      if (response.ok) {
        setBookingComplete(true)
      } else {
        const error = await response.json()
        alert(error.message || "Ошибка при создании записи")
      }
    } catch (error) {
      console.error("Error creating booking:", error)
      alert("Ошибка при создании записи")
    } finally {
      setIsLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Загрузка данных мастера...</p>
      </div>
    )
  }

  if (!master) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="bg-card border-border max-w-md w-full">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-2">Мастер не найден</h2>
            <p className="text-muted-foreground mb-6">Мастер с указанным ID не существует или был удален.</p>
            <Button variant="outline" className="w-full border-border bg-transparent" asChild>
              <Link href="/catalog">Найти других мастеров</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (bookingComplete) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="bg-card border-border max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Запись создана!</h2>
            <p className="text-muted-foreground mb-6">
              Ваша запись к мастеру {master.name} успешно создана. Мастер свяжется с вами для подтверждения.
            </p>
            <div className="space-y-3">
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                <Link href="/dashboard/client">Перейти в личный кабинет</Link>
              </Button>
              <Button variant="outline" className="w-full border-border bg-transparent" asChild>
                <Link href="/catalog">Найти еще мастеров</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href={`/master/${params.masterId}`}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Назад к профилю
              </Link>
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-lg">🐝</span>
              </div>
              <span className="text-2xl font-bold text-foreground">LocalHive</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Master Info */}
          <div className="lg:col-span-1">
            <Card className="bg-card border-border sticky top-4">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={master.avatar || "/placeholder.svg"} alt={master.name} />
                    <AvatarFallback>
                      {master.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-foreground">{master.name}</h3>
                      {master.isVerified && <Badge className="bg-accent text-accent-foreground text-xs">✓</Badge>}
                    </div>
                    <div className="flex items-center space-x-1 mb-1">
                      <Star className="h-4 w-4 text-accent fill-current" />
                      <span className="text-sm font-medium text-foreground">{master.rating}</span>
                      <span className="text-sm text-muted-foreground">({master.reviewsCount})</span>
                    </div>
                    <div className="flex items-center space-x-1 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">{master.district}</span>
                    </div>
                  </div>
                </div>
                <Badge variant="outline" className="border-border">
                  {master.category}
                </Badge>
              </CardContent>
            </Card>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Запись к мастеру</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Service Selection */}
                <div className="space-y-3">
                  <Label className="text-foreground font-medium">Выберите услугу</Label>
                  {master.services.length === 0 ? (
                    <p className="text-muted-foreground">У мастера пока нет доступных услуг</p>
                  ) : (
                    <div className="space-y-3">
                      {master.services.map((service) => (
                        <div
                          key={service.id}
                          className={`p-4 border rounded-lg cursor-pointer transition-all ${
                            selectedService === service.id.toString()
                              ? "border-accent bg-accent/5"
                              : "border-border hover:border-accent/50"
                          }`}
                          onClick={() => setSelectedService(service.id.toString())}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium text-foreground">{service.name}</h4>
                              <p className="text-sm text-muted-foreground">{service.description}</p>
                              <div className="flex items-center space-x-4 mt-2">
                                <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                                  <Clock className="h-4 w-4" />
                                  <span>{service.duration} мин</span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-foreground">{service.price} ₽</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Date Selection */}
                {selectedService && (
                  <div className="space-y-3">
                    <Label className="text-foreground font-medium">Выберите дату</Label>
                    <div className="flex justify-center">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        disabled={(date) => date < new Date() || date.getDay() === 0}
                        className="rounded-md border border-border"
                      />
                    </div>
                  </div>
                )}

                {/* Time Selection */}
                {selectedService && selectedDate && (
                  <div className="space-y-3">
                    <Label className="text-foreground font-medium">Выберите время</Label>
                    {availableSlots.length === 0 ? (
                      <p className="text-muted-foreground">На выбранную дату нет доступных слотов</p>
                    ) : (
                      <div className="grid grid-cols-3 gap-3">
                        {availableSlots.map((slot) => (
                          <Button
                            key={slot}
                            variant={selectedTime === slot ? "default" : "outline"}
                            className={
                              selectedTime === slot
                                ? "bg-accent text-accent-foreground"
                                : "border-border hover:bg-accent hover:text-accent-foreground"
                            }
                            onClick={() => setSelectedTime(slot)}
                          >
                            {slot}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Notes */}
                {selectedService && selectedDate && selectedTime && (
                  <div className="space-y-3">
                    <Label htmlFor="notes" className="text-foreground font-medium">
                      Комментарий (необязательно)
                    </Label>
                    <Textarea
                      id="notes"
                      placeholder="Дополнительные пожелания или информация для мастера..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="bg-input border-border text-foreground"
                    />
                  </div>
                )}

                {/* Booking Summary */}
                {selectedServiceData && selectedDate && selectedTime && (
                  <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
                    <h4 className="font-medium text-foreground mb-3">Детали записи</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Услуга:</span>
                        <span className="text-foreground">{selectedServiceData.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Дата:</span>
                        <span className="text-foreground">{selectedDate.toLocaleDateString("ru-RU")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Время:</span>
                        <span className="text-foreground">{selectedTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Длительность:</span>
                        <span className="text-foreground">{selectedServiceData.duration} мин</span>
                      </div>
                      <div className="flex justify-between font-medium pt-2 border-t border-accent/20">
                        <span className="text-foreground">Итого:</span>
                        <span className="text-foreground">{selectedServiceData.price} ₽</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Book Button */}
                {selectedServiceData && selectedDate && selectedTime && (
                  <Button
                    onClick={handleBooking}
                    disabled={isLoading}
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    {isLoading ? "Создание записи..." : `Записаться за ${selectedServiceData.price} ₽`}
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
