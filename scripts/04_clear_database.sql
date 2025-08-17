-- Очистка всех таблиц базы данных
DELETE FROM reviews;
DELETE FROM messages;
DELETE FROM bookings;
DELETE FROM services;
DELETE FROM users;

-- Сброс автоинкремента
DELETE FROM sqlite_sequence WHERE name IN ('users', 'services', 'bookings', 'messages', 'reviews');

-- Вставка тестового администратора
INSERT INTO users (first_name, last_name, email, phone, password_hash, role, created_at) 
VALUES ('Админ', 'Системы', 'admin@uzay.ru', '+79999999999', 'admin123', 'admin', datetime('now'));
