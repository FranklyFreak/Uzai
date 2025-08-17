// Простая система аутентификации без внешних зависимостей
interface User {
  id: string
  email: string
  password: string
  firstName: string
  lastName: string
  phone?: string
  role: "client" | "master"
  category?: string
  createdAt: string
}

let users: User[] = []

// Загрузка пользователей из файла
function loadUsers(): User[] {
  if (typeof window !== "undefined") return users // На клиенте возвращаем кеш

  try {
    const fs = require("fs")
    const path = require("path")
    const usersPath = path.join(process.cwd(), "data", "users.json")

    console.log("[v0] Loading users from:", usersPath)

    // Создаем папку data если её нет
    const dataDir = path.dirname(usersPath)
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true })
      console.log("[v0] Created data directory")
    }

    if (fs.existsSync(usersPath)) {
      const data = fs.readFileSync(usersPath, "utf8")
      const loadedUsers = JSON.parse(data)
      console.log("[v0] Loaded users count:", loadedUsers.length)
      console.log(
        "[v0] Loaded users emails:",
        loadedUsers.map((u) => u.email),
      )
      users = loadedUsers
    } else {
      console.log("[v0] Users file does not exist, using empty array")
      users = []
    }
  } catch (error) {
    console.log("[v0] Error loading users:", error)
    users = []
  }

  return users
}

// Сохранение пользователей в файл
function saveUsers(): void {
  if (typeof window !== "undefined") return // На клиенте не сохраняем

  try {
    const fs = require("fs")
    const path = require("path")
    const usersPath = path.join(process.cwd(), "data", "users.json")

    console.log("[v0] Saving users count:", users.length)
    console.log(
      "[v0] Saving users emails:",
      users.map((u) => u.email),
    )

    fs.writeFileSync(usersPath, JSON.stringify(users, null, 2))
    console.log("[v0] Users saved successfully to:", usersPath)
  } catch (error) {
    console.log("[v0] Error saving users:", error)
  }
}

// Добавление пользователя
function addUser(user: User): void {
  loadUsers()
  users.push(user)
  saveUsers()
}

// Поиск пользователя по email
function findUserByEmail(email: string): User | null {
  console.log("[v0] Searching for user with email:", email)
  loadUsers()
  console.log("[v0] Current users in memory:", users.length)
  const found = users.find((u) => u.email === email) || null
  console.log("[v0] User found:", found ? "YES" : "NO")
  return found
}

// Поиск пользователя по ID
function findUserById(id: string): User | null {
  loadUsers()
  return users.find((u) => u.id === id) || null
}

// Простое хеширование пароля (в реальном проекте - bcrypt)
function hashPassword(password: string): string {
  return btoa(password + "salt123") // Базовое кодирование
}

// Проверка пароля
function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash
}

// Создание простого токена
function createToken(user: User): string {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
    firstName: user.firstName,
    lastName: user.lastName,
    exp: Date.now() + 24 * 60 * 60 * 1000, // 24 часа
  }
  return btoa(JSON.stringify(payload))
}

// Проверка токена
function verifyToken(token: string): User | null {
  try {
    const payload = JSON.parse(atob(token))
    if (payload.exp < Date.now()) {
      return null // Токен истек
    }
    const user = findUserById(payload.id)
    return user || null
  } catch {
    return null
  }
}

export { hashPassword, verifyPassword, createToken, verifyToken, addUser, findUserByEmail, findUserById, users }
export type { User }
