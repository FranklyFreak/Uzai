import Database from "better-sqlite3"
import path from "path"
import jwt from "jsonwebtoken"

const dbPath = path.join(process.cwd(), "data.db")
const db = new Database(dbPath)

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret"

// Инициализация таблицы
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    password_hash TEXT NOT NULL,
    role TEXT CHECK(role IN ('client', 'master')) NOT NULL,
    category TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`)

export function findUserByEmail(email: string, ) {
  const stmt = db.prepare("SELECT * FROM users WHERE email = ?")
  return stmt.get(email) || null
}

export function createUser(user: {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
  role: "client" | "master"
  category?: string
}) {
  const stmt = db.prepare(`
    INSERT INTO users (first_name, last_name, email, phone, password_hash, role, category)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)
  const password_hash = hashPassword(user.password)
  stmt.run(
    user.firstName,
    user.lastName,
    user.email,
    user.phone,
    password_hash,
    user.role,
    user.category || null
  )
  return findUserByEmail(user.email)
}

export function authenticateUser(email: string, password: string) {
  const user = findUserByEmail(email)
  if (!user) return null
  if (!verifyPassword(password, user.password_hash)) return null

  // Генерация JWT токена
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: "7d" }
  )

  return { user, token }
}

export function validateToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch (err) {
    return null
  }
}

// Хеширование и проверка (пока простая, лучше заменить на bcrypt)
function hashPassword(password: string): string {
  let hash = 0
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash
  }
  return Math.abs(hash).toString(16)
}

function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash
}
