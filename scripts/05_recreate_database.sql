-- Полное пересоздание базы данных
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS services;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS messages;
DROP TABLE IF EXISTS reviews;

-- Создаем таблицу пользователей
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('client', 'master')),
    category TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Создаем индекс для быстрого поиска по email
CREATE INDEX idx_users_email ON users(email);

-- Добавляем тестового пользователя
INSERT INTO users (first_name, last_name, email, phone, password_hash, role, category) 
VALUES ('Админ', 'Тестовый', 'admin@uzay.ru', '+79999999999', 'admin123', 'master', 'beauty');
