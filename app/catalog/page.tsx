"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, MapPin, MessageCircle, Calendar, Filter, Search } from "lucide-react"

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedDistrict, setSelectedDistrict] = useState("all")
  const [selectedRating, setSelectedRating] = useState("all")
  const [priceRange, setPriceRange] = useState("all")
  const [categories, setCategories] = useState([])
  const [districts, setDistricts] = useState([])
  const [masters, setMasters] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Здесь должны быть запросы к API для получения данных
    const fetchData = async () => {
      try {
        // Пример запросов:
        // const categoriesResponse = await fetch('/api/categories')
        // const categoriesData = await categoriesResponse.json()
        // setCategories(categoriesData)
        
        // const districtsResponse = await fetch('/api/districts')
        // const districtsData = await districtsResponse.json()
        // setDistricts(districtsData)
        
        // const mastersResponse = await fetch('/api/masters')
        // const mastersData = await mastersResponse.json()
        // setMasters(mastersData)
        
        setIsLoading(false)
      } catch (error) {
        console.error("Error fetching data:", error)
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  const filteredMasters = masters.filter((master) => {
    const matchesSearch =
      master.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      master.services.some((service) => service.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === "all" || master.categoryId === selectedCategory
    const matchesDistrict = selectedDistrict === "all" || master.districtId === selectedDistrict
    const matchesRating =
      selectedRating === "all" ||
      (selectedRating === "5" && master.rating === 5.0) ||
      (selectedRating === "4" && master.rating >= 4.0 && master.rating < 5.0) ||
      (selectedRating === "3" && master.rating >= 3.0 && master.rating < 4.0)

    return matchesSearch && matchesCategory && matchesDistrict && matchesRating
  })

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
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-lg">🐝</span>
              </div>
              <a href="/" className="text-2xl font-bold text-foreground">
                LocalHive
              </a>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                Главная
              </a>
              <a href="/catalog" className="text-accent font-medium">
                Каталог
              </a>
            </nav>
            <div className="flex items-center space-x-3">
              <Button variant="ghost" className="text-foreground hover:text-accent">
                Войти
              </Button>
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Стать мастером</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Каталог мастеров</h1>
          <p className="text-muted-foreground">Найдите проверенного мастера в вашем городе</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-card border border-border rounded-xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Search */}
            <div className="relative lg:col-span-2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Поиск по имени или услуге..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-input border-border"
              />
            </div>

            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="bg-input border-border">
                <SelectValue placeholder="Категория" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все категории</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* District Filter */}
            <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
              <SelectTrigger className="bg-input border-border">
                <SelectValue placeholder="Район" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все районы</SelectItem>
                {districts.map((district) => (
                  <SelectItem key={district.id} value={district.id}>
                    {district.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Rating Filter */}
            <Select value={selectedRating} onValueChange={setSelectedRating}>
              <SelectTrigger className="bg-input border-border">
                <SelectValue placeholder="Рейтинг" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Любой рейтинг</SelectItem>
                <SelectItem value="5">5.0 звезд</SelectItem>
                <SelectItem value="4">4.0+ звезд</SelectItem>
                <SelectItem value="3">3.0+ звезд</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <p className="text-muted-foreground">
              Найдено мастеров: <span className="text-foreground font-medium">{filteredMasters.length}</span>
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("all")
                setSelectedDistrict("all")
                setSelectedRating("all")
                setPriceRange("all")
              }}
              className="border-border hover:bg-accent hover:text-accent-foreground"
            >
              <Filter className="h-4 w-4 mr-2" />
              Сбросить фильтры
            </Button>
          </div>
        </div>

        {/* Masters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMasters.map((master) => (
            <Card
              key={master.id}
              className="bg-card border-border hover:border-accent transition-all duration-300 group"
            >
              <CardContent className="p-6">
                {/* Master Header */}
                <div className="flex items-start space-x-4 mb-4">
                  <div className="relative">
                    <img
                      src={master.avatar || "/placeholder.svg"}
                      alt={master.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    {master.isOnline && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-card rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-foreground">{master.name}</h3>
                      {master.isVerified && (
                        <Badge variant="secondary" className="text-xs bg-accent/20 text-accent">
                          ✓
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{master.category}</p>
                    <p className="text-xs text-muted-foreground">{master.experience}</p>
                  </div>
                </div>

                {/* Rating and Location */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-accent fill-current" />
                    <span className="font-medium text-foreground">{master.rating}</span>
                    <span className="text-sm text-muted-foreground">({master.reviewsCount})</span>
                  </div>
                  <div className="flex items-center space-x-1 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">{master.district}</span>
                  </div>
                </div>

                {/* Services */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {master.services.slice(0, 3).map((service, index) => (
                      <Badge key={index} variant="outline" className="text-xs border-border">
                        {service}
                      </Badge>
                    ))}
                    {master.services.length > 3 && (
                      <Badge variant="outline" className="text-xs border-border">
                        +{master.services.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Price and Actions */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground">{master.price}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-border hover:bg-accent hover:text-accent-foreground bg-transparent"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                    <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                      <Calendar className="h-4 w-4 mr-1" />
                      Записаться
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredMasters.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Мастера не найдены</h3>
            <p className="text-muted-foreground mb-4">Попробуйте изменить параметры поиска или сбросить фильтры</p>
            <Button
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("all")
                setSelectedDistrict("all")
                setSelectedRating("all")
              }}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Сбросить фильтры
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}