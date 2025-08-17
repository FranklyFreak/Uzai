"use client"

import { useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { useAuth } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Plus, X } from "lucide-react"

function MasterSetupContent() {
  const { user } = useAuth()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    category: "",
    businessName: "",
    description: "",
    experience: "",
    location: "",
    services: [] as Array<{ name: string; price: number; duration: number }>,
    workingHours: {
      monday: { enabled: true, start: "09:00", end: "18:00" },
      tuesday: { enabled: true, start: "09:00", end: "18:00" },
      wednesday: { enabled: true, start: "09:00", end: "18:00" },
      thursday: { enabled: true, start: "09:00", end: "18:00" },
      friday: { enabled: true, start: "09:00", end: "18:00" },
      saturday: { enabled: true, start: "10:00", end: "16:00" },
      sunday: { enabled: false, start: "10:00", end: "16:00" },
    },
  })

  const categories = [
    { id: "beauty", name: "Beauty", icon: "💅" },
    { id: "repair", name: "Ремонт квартир", icon: "🔨" },
    { id: "auto", name: "Ремонт авто", icon: "🚗" },
    { id: "moving", name: "Перевозки", icon: "🚚" },
    { id: "cleaning", name: "Клининг", icon: "🧹" },
    { id: "it", name: "IT", icon: "💻" },
    { id: "legal", name: "Юристы", icon: "⚖️" },
    { id: "tutoring", name: "Репетиторы", icon: "📚" },
    { id: "photo", name: "Фото/Видео", icon: "📸" },
    { id: "pets", name: "Животные", icon: "🐕" },
    { id: "design", name: "Дизайнеры", icon: "🎨" },
  ]

  const dayNames = {
    monday: "Понедельник",
    tuesday: "Вторник",
    wednesday: "Среда",
    thursday: "Четверг",
    friday: "Пятница",
    saturday: "Суббота",
    sunday: "Воскресенье",
  }

  const addService = () => {
    setFormData((prev) => ({
      ...prev,
      services: [...prev.services, { name: "", price: 0, duration: 60 }],
    }))
  }

  const removeService = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== index),
    }))
  }

  const updateService = (index: number, field: string, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.map((service, i) => (i === index ? { ...service, [field]: value } : service)),
    }))
  }

  const updateWorkingHours = (day: string, field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      workingHours: {
        ...prev.workingHours,
        [day]: {
          ...prev.workingHours[day as keyof typeof prev.workingHours],
          [field]: value,
        },
      },
    }))
  }

  const handleSubmit = async () => {
    // Here you would submit the data to your API
    console.log("Master profile data:", formData)
    // Redirect to master dashboard
    window.location.href = "/dashboard/master"
  }

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-accent-foreground font-bold text-lg">🐝</span>
            </div>
            <span className="text-2xl font-bold text-foreground">LocalHive</span>
            <Badge className="bg-accent text-accent-foreground">Настройка профиля</Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  step <= currentStep ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {step}
              </div>
              {step < 4 && <div className={`w-16 h-1 mx-2 ${step < currentStep ? "bg-accent" : "bg-muted"}`} />}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">
              {currentStep === 1 && "Основная информация"}
              {currentStep === 2 && "Услуги и цены"}
              {currentStep === 3 && "Расписание работы"}
              {currentStep === 4 && "Завершение настройки"}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {currentStep === 1 && "Расскажите о себе и выберите категорию"}
              {currentStep === 2 && "Добавьте услуги, которые вы предоставляете"}
              {currentStep === 3 && "Настройте свое рабочее расписание"}
              {currentStep === 4 && "Проверьте данные и завершите настройку"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Basic Info */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="category" className="text-foreground">
                    Категория услуг
                  </Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger className="bg-input border-border">
                      <SelectValue placeholder="Выберите категорию" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          <div className="flex items-center space-x-2">
                            <span>{category.icon}</span>
                            <span>{category.name}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="businessName" className="text-foreground">
                    Название бизнеса (необязательно)
                  </Label>
                  <Input
                    id="businessName"
                    placeholder="Например: Студия красоты 'Анна'"
                    value={formData.businessName}
                    onChange={(e) => setFormData((prev) => ({ ...prev, businessName: e.target.value }))}
                    className="bg-input border-border text-foreground"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-foreground">
                    Описание
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Расскажите о своем опыте, подходе к работе, используемых материалах..."
                    value={formData.description}
                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    className="bg-input border-border text-foreground min-h-[100px]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="experience" className="text-foreground">
                      Опыт работы
                    </Label>
                    <Select
                      value={formData.experience}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, experience: value }))}
                    >
                      <SelectTrigger className="bg-input border-border">
                        <SelectValue placeholder="Выберите опыт" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Менее 1 года</SelectItem>
                        <SelectItem value="2">1-2 года</SelectItem>
                        <SelectItem value="3">3-5 лет</SelectItem>
                        <SelectItem value="5">5-10 лет</SelectItem>
                        <SelectItem value="10">Более 10 лет</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-foreground">
                      Район работы
                    </Label>
                    <Input
                      id="location"
                      placeholder="Например: Центральный район"
                      value={formData.location}
                      onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                      className="bg-input border-border text-foreground"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Services */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-foreground">Ваши услуги</h3>
                  <Button onClick={addService} className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <Plus className="h-4 w-4 mr-2" />
                    Добавить услугу
                  </Button>
                </div>

                {formData.services.length === 0 ? (
                  <div className="text-center py-8 border-2 border-dashed border-border rounded-lg">
                    <p className="text-muted-foreground mb-4">Добавьте свою первую услугу</p>
                    <Button onClick={addService} className="bg-accent text-accent-foreground hover:bg-accent/90">
                      <Plus className="h-4 w-4 mr-2" />
                      Добавить услугу
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {formData.services.map((service, index) => (
                      <div key={index} className="p-4 border border-border rounded-lg">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-medium text-foreground">Услуга {index + 1}</h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeService(index)}
                            className="text-destructive hover:text-destructive"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label className="text-foreground">Название услуги</Label>
                            <Input
                              placeholder="Например: Классический маникюр"
                              value={service.name}
                              onChange={(e) => updateService(index, "name", e.target.value)}
                              className="bg-input border-border text-foreground"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-foreground">Цена (₽)</Label>
                            <Input
                              type="number"
                              placeholder="1500"
                              value={service.price || ""}
                              onChange={(e) => updateService(index, "price", Number.parseInt(e.target.value) || 0)}
                              className="bg-input border-border text-foreground"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-foreground">Длительность (мин)</Label>
                            <Input
                              type="number"
                              placeholder="60"
                              value={service.duration || ""}
                              onChange={(e) => updateService(index, "duration", Number.parseInt(e.target.value) || 60)}
                              className="bg-input border-border text-foreground"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Schedule */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-foreground">Рабочее расписание</h3>
                <div className="space-y-4">
                  {Object.entries(formData.workingHours).map(([day, schedule]) => (
                    <div key={day} className="flex items-center space-x-4 p-4 border border-border rounded-lg">
                      <div className="flex items-center space-x-2 min-w-[120px]">
                        <Checkbox
                          checked={schedule.enabled}
                          onCheckedChange={(checked) => updateWorkingHours(day, "enabled", checked as boolean)}
                        />
                        <Label className="text-foreground font-medium">{dayNames[day as keyof typeof dayNames]}</Label>
                      </div>
                      {schedule.enabled ? (
                        <div className="flex items-center space-x-2">
                          <Input
                            type="time"
                            value={schedule.start}
                            onChange={(e) => updateWorkingHours(day, "start", e.target.value)}
                            className="bg-input border-border text-foreground w-32"
                          />
                          <span className="text-muted-foreground">—</span>
                          <Input
                            type="time"
                            value={schedule.end}
                            onChange={(e) => updateWorkingHours(day, "end", e.target.value)}
                            className="bg-input border-border text-foreground w-32"
                          />
                        </div>
                      ) : (
                        <span className="text-muted-foreground">Выходной</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Review */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-foreground">Проверьте данные</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-foreground mb-3">Основная информация</h4>
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="text-muted-foreground">Категория:</span>{" "}
                        {categories.find((c) => c.id === formData.category)?.name}
                      </p>
                      <p>
                        <span className="text-muted-foreground">Бизнес:</span> {formData.businessName || "Не указано"}
                      </p>
                      <p>
                        <span className="text-muted-foreground">Опыт:</span> {formData.experience} лет
                      </p>
                      <p>
                        <span className="text-muted-foreground">Район:</span> {formData.location}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-foreground mb-3">Услуги</h4>
                    <div className="space-y-2">
                      {formData.services.map((service, index) => (
                        <div key={index} className="text-sm">
                          <span className="text-foreground">{service.name}</span>
                          <span className="text-muted-foreground">
                            {" "}
                            — {service.price} ₽ ({service.duration} мин)
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
                  <p className="text-foreground text-sm">
                    После завершения настройки ваш профиль будет отправлен на модерацию. Обычно проверка занимает 1-2
                    рабочих дня.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-6 border-t border-border">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="border-border hover:bg-accent hover:text-accent-foreground bg-transparent"
              >
                Назад
              </Button>

              {currentStep < 4 ? (
                <Button
                  onClick={nextStep}
                  disabled={
                    (currentStep === 1 && !formData.category) || (currentStep === 2 && formData.services.length === 0)
                  }
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Далее
                </Button>
              ) : (
                <Button onClick={handleSubmit} className="bg-accent text-accent-foreground hover:bg-accent/90">
                  Завершить настройку
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function MasterSetup() {
  return (
    <AuthGuard requireRole="master">
      <MasterSetupContent />
    </AuthGuard>
  )
}
