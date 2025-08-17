"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ArrowRight, Search, Calendar, CreditCard, ChevronDown } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

export default function HomePage() {
  const router = useRouter()
  const [showAllCategories, setShowAllCategories] = useState(false)
  const [reviews, setReviews] = useState([])

  const serviceCategories = [
    {
      name: "Beauty",
      image: "/beauty-salon-manicure-pedicure.png",
      description: "Маникюр, педикюр, ресницы",
      slug: "beauty",
      colorClass: "category-beauty",
    },
    {
      name: "Ремонт квартир",
      image: "/home-renovation-tools.png",
      description: "Ремонт и отделка",
      slug: "repair",
      colorClass: "category-repair",
    },
    {
      name: "Ремонт авто",
      image: "/placeholder-oy1i3.png",
      description: "Автосервис",
      slug: "auto",
      colorClass: "category-auto",
    },
    {
      name: "Перевозки",
      image: "/moving-truck-delivery.png",
      description: "Грузоперевозки",
      slug: "transport",
      colorClass: "category-transport",
    },
    {
      name: "Клининг",
      image: "/placeholder-p3osr.png",
      description: "Уборка квартир",
      slug: "cleaning",
      colorClass: "category-cleaning",
    },
    {
      name: "IT",
      image: "/computer-programming-laptop-coding.png",
      description: "Программирование",
      slug: "it",
      colorClass: "category-it",
    },
    {
      name: "Юристы",
      image: "/lawyer-legal-services-law-books.png",
      description: "Юридические услуги",
      slug: "legal",
      colorClass: "category-legal",
    },
    {
      name: "Репетиторы",
      image: "/tutoring-education-teaching-books.png",
      description: "Обучение",
      slug: "tutoring",
      colorClass: "category-tutoring",
    },
    {
      name: "Фото/Видео",
      image: "/placeholder-4t8q9.png",
      description: "Съемка",
      slug: "photo",
      colorClass: "category-photo",
    },
    {
      name: "Животные",
      image: "/pet-grooming-scene.png",
      description: "Услуги для питомцев",
      slug: "pets",
      colorClass: "category-pets",
    },
    {
      name: "Дизайнеры",
      image: "/placeholder.svg?height=80&width=80",
      description: "Дизайн интерьера",
      slug: "design",
      colorClass: "category-design",
    },
    {
      name: "Массаж",
      image: "/massage-therapy-spa.png",
      description: "Массаж и СПА",
      slug: "massage",
      colorClass: "category-massage",
    },
  ]

  const allCategories = [
    ...serviceCategories,
    { name: "Психологи", slug: "psychology", description: "Психологическая помощь" },
    { name: "Врачи", slug: "medical", description: "Медицинские услуги" },
    { name: "Спорт", slug: "fitness", description: "Фитнес и тренировки" },
    { name: "Кулинария", slug: "cooking", description: "Повара и кейтеринг" },
    { name: "Музыка", slug: "music", description: "Музыкальные уроки" },
    { name: "Танцы", slug: "dance", description: "Танцевальные занятия" },
    { name: "Садоводство", slug: "gardening", description: "Уход за садом" },
    { name: "Электрика", slug: "electrical", description: "Электромонтажные работы" },
    { name: "Сантехника", slug: "plumbing", description: "Сантехнические услуги" },
    { name: "Строительство", slug: "construction", description: "Строительные работы" },
    { name: "Мебель", slug: "furniture", description: "Сборка мебели" },
    { name: "Техника", slug: "appliances", description: "Ремонт техники" },
  ]

  const handleCategoryClick = (slug: string) => {
    router.push(`/catalog?category=${slug}`)
  }

  const handleServiceSearch = () => {
    router.push("/catalog")
  }

  const handleLogin = () => {
    router.push("/auth/login")
  }

  const handleBecomeMaster = () => {
    router.push("/auth/register?type=master")
  }

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch("/api/reviews?limit=3")
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        const data = await response.json()
        setReviews(data.reviews || [])
      } catch (error) {
        console.error("Error fetching reviews:", error)
        setReviews([])
      }
    }

    fetchReviews()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => router.push("/")}>
              <img src="/uzay-logo.png" alt="ЮЗАЙ!" className="h-10 w-auto golden-glow" />
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <div className="relative group">
                <button className="text-muted-foreground hover:text-foreground transition-colors flex items-center">
                  Услуги
                  <ChevronDown className="ml-1 h-4 w-4" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-80 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground mb-3">Все категории услуг</h3>
                    <div className="grid grid-cols-2 gap-2 max-h-96 overflow-y-auto">
                      {allCategories.map((category, index) => (
                        <button
                          key={index}
                          onClick={() => handleCategoryClick(category.slug)}
                          className="text-left p-2 rounded hover:bg-accent/10 transition-colors"
                        >
                          <div className="font-medium text-sm text-foreground">{category.name}</div>
                          <div className="text-xs text-muted-foreground">{category.description}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
                Как это работает
              </a>
              <a href="#reviews" className="text-muted-foreground hover:text-foreground transition-colors">
                Отзывы
              </a>
            </nav>
            <div className="flex items-center space-x-3">
              <Button variant="ghost" className="text-foreground hover:text-accent" onClick={handleLogin}>
                Войти
              </Button>
              <Button className="golden-shimmer golden-glow text-black font-semibold" onClick={handleBecomeMaster}>
                Регистрация
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 yandex-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container mx-auto text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Найдите мастера
              <span className="block text-yellow-300">за 2 клика</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
              Платформа локальных услуг ЮЗАЙ! Тысячи проверенных мастеров готовы помочь вам прямо сейчас.
            </p>
            <Button
              size="lg"
              className="golden-shimmer golden-glow text-black font-semibold text-lg px-8 py-6 rounded-xl"
              onClick={handleServiceSearch}
            >
              Выбрать услугу
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section id="services" className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-foreground mb-12">Популярные категории</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {serviceCategories.map((category, index) => (
              <Card
                key={index}
                className="service-card bg-card border-border hover:border-accent transition-all duration-300 cursor-pointer group"
                onClick={() => handleCategoryClick(category.slug)}
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 overflow-hidden rounded-lg">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-full h-20 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 px-4 bg-card">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-foreground mb-12">Как это работает</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 golden-shimmer golden-glow rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="h-8 w-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">1. Выберите</h3>
              <p className="text-muted-foreground">Найдите нужную услугу и мастера в вашем районе</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 golden-shimmer golden-glow rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="h-8 w-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">2. Забронируйте</h3>
              <p className="text-muted-foreground">Выберите удобное время и забронируйте услугу</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 golden-shimmer golden-glow rounded-full flex items-center justify-center mx-auto mb-6">
                <CreditCard className="h-8 w-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">3. Оплатите</h3>
              <p className="text-muted-foreground">Оплатите услугу безопасно через платформу</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-foreground mb-12">Отзывы клиентов</h2>
          {reviews.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 golden-shimmer golden-glow rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="h-12 w-12 text-black" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">Тут скоро будут ваши отзывы!</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Станьте первым, кто оставит отзыв о работе наших мастеров. Ваше мнение поможет другим клиентам сделать
                правильный выбор.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {reviews.map((review: any, index: number) => (
                <Card key={review.id || index} className="bg-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="flex text-accent">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < review.rating ? "fill-current" : ""}`} />
                        ))}
                      </div>
                      <Badge variant="secondary" className="ml-auto">
                        {review.service_name || "Услуга"}
                      </Badge>
                    </div>
                    <p className="text-foreground mb-4 leading-relaxed">"{review.comment}"</p>
                    <div className="space-y-1">
                      <p className="text-muted-foreground text-sm">
                        <span className="font-medium">От:</span> {review.client_name}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        <span className="font-medium">Про:</span> {review.master_name}
                      </p>
                      <p className="text-muted-foreground text-xs">
                        {new Date(review.date).toLocaleDateString("ru-RU")}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Готовы найти своего мастера?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Присоединяйтесь к сотням довольных клиентов, которые уже нашли идеальных мастеров через ЮЗАЙ!
          </p>
          <Button
            size="lg"
            className="golden-shimmer golden-glow text-black font-semibold text-lg px-8 py-6 rounded-xl"
            onClick={handleServiceSearch}
          >
            Начать поиск
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary border-t border-border py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img src="/uzay-logo.png" alt="ЮЗАЙ!" className="h-8 w-auto golden-glow" />
              </div>
              <p className="text-muted-foreground">Платформа локальных услуг для поиска проверенных мастеров</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Услуги</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Beauty
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Ремонт
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Клининг
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    IT
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Компания</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    О нас
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Карьера
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Пресс-центр
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Контакты
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Поддержка</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Помощь
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Безопасность
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Условия
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Конфиденциальность
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 ЮЗАЙ! @Nova Center Group</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
