-- Add reviews table if not exists
CREATE TABLE IF NOT EXISTS reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  client_id INTEGER NOT NULL,
  master_id INTEGER NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  service_name TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (client_id) REFERENCES users (id),
  FOREIGN KEY (master_id) REFERENCES users (id)
);

-- Insert sample reviews
INSERT OR IGNORE INTO reviews (client_id, master_id, rating, comment, service_name, created_at) VALUES
(1, 2, 5, 'Отличная работа! Маникюр держался 3 недели, очень довольна результатом.', 'Гель-лак маникюр', '2024-01-15 14:30:00'),
(3, 2, 5, 'Анна - настоящий профессионал! Аккуратно, быстро, качественно.', 'Классический маникюр', '2024-01-10 16:45:00'),
(4, 2, 4, 'Хорошая работа, приятная атмосфера. Рекомендую!', 'Педикюр классический', '2024-01-05 11:20:00'),
(1, 5, 5, 'Михаил отлично справился с электрикой. Все работает как часы!', 'Замена проводки', '2024-01-18 09:15:00'),
(3, 6, 4, 'Елена быстро и качественно убрала квартиру. Буду обращаться еще!', 'Генеральная уборка', '2024-01-12 13:00:00');
