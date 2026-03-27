# ЧистоМебель — Сайт выездной химчистки мебели

Профессиональный Next.js сайт для компании по выездной химчистке мебели с SEO-оптимизацией, разделом «До/После», формой заявок и полноценной админ-панелью.

---

## 🚀 Быстрый старт (локально)

```bash
# 1. Установить зависимости
npm install

# 2. Запустить dev-сервер
npm run dev

# Сайт: http://localhost:3000
# Админка: http://localhost:3000/admin  (пароль: admin2024)
```

---

## 🐳 Деплой на VPS через Docker

### 1. Подготовка сервера

```bash
# Установить Docker и Docker Compose на VPS (Ubuntu)
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
newgrp docker

# Установить Docker Compose
sudo apt install docker-compose -y
```

### 2. Загрузить проект на VPS

```bash
# Вариант A: через Git
git clone <ваш-репозиторий> /var/www/cleaner-site
cd /var/www/cleaner-site

# Вариант B: через SCP (с локальной машины)
scp -r ./cleaner-site user@your-vps-ip:/var/www/
```

### 3. Настроить переменные

Отредактируйте `docker-compose.yml`:
```yaml
environment:
  - NEXT_PUBLIC_SITE_URL=https://ВАШ-ДОМЕН.by
  - NEXT_PUBLIC_ADMIN_PASSWORD=ВАШ_СЛОЖНЫЙ_ПАРОЛЬ
```

Отредактируйте `nginx.conf`:
```nginx
server_name ВАШ-ДОМЕН.by www.ВАШ-ДОМЕН.by;
```

### 4. SSL-сертификат (Let's Encrypt)

```bash
# Установить certbot
sudo apt install certbot -y

# Получить сертификат (временно откройте 80 порт)
sudo certbot certonly --standalone -d ВАШ-ДОМЕН.by -d www.ВАШ-ДОМЕН.by

# Скопировать сертификаты
mkdir -p /var/www/cleaner-site/ssl
sudo cp /etc/letsencrypt/live/ВАШ-ДОМЕН.by/fullchain.pem /var/www/cleaner-site/ssl/
sudo cp /etc/letsencrypt/live/ВАШ-ДОМЕН.by/privkey.pem /var/www/cleaner-site/ssl/
```

### 5. Запустить

```bash
cd /var/www/cleaner-site

# Создать нужные директории
mkdir -p data public/uploads

# Запустить
docker-compose up -d --build

# Проверить статус
docker-compose ps
docker-compose logs -f app
```

### 6. Автообновление SSL

```bash
# Добавить в cron (обновлять сертификат каждые 2 месяца)
echo "0 3 1 */2 * certbot renew --quiet && docker-compose -f /var/www/cleaner-site/docker-compose.yml restart nginx" | sudo crontab -
```

---

## 📁 Структура проекта

```
cleaner-site/
├── app/
│   ├── page.tsx              # Главная страница
│   ├── layout.tsx            # Root layout + SEO metadata
│   ├── globals.css           # Глобальные стили
│   ├── sitemap.ts            # Автогенерация sitemap.xml
│   ├── robots.ts             # robots.txt
│   ├── admin/
│   │   └── page.tsx          # Админ-панель
│   └── api/
│       ├── photos/
│       │   ├── route.ts      # CRUD для фотографий
│       │   └── upload/
│       │       └── route.ts  # Загрузка изображений
│       └── orders/
│           └── route.ts      # CRUD для заявок
├── components/
│   ├── Navbar.tsx            # Навигация (мобильная + десктоп)
│   ├── Hero.tsx              # Первый экран
│   ├── Services.tsx          # Услуги
│   ├── Prices.tsx            # Прайс-лист
│   ├── BeforeAfter.tsx       # Слайдер до/после
│   ├── HowItWorksAndReviews.tsx  # Как работаем + отзывы
│   └── ContactAndFooter.tsx  # Форма заявки + футер
├── data/                     # JSON-хранилище (создаётся автоматически)
│   ├── photos.json           # Фотографии работ
│   └── orders.json           # Заявки клиентов
├── public/
│   └── uploads/              # Загруженные фото (персистентный volume)
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
└── next.config.js
```

---

## 🎛️ Функционал

### Сайт (публичная часть)
- ✅ Hero-секция с CTA и анимациями
- ✅ Блок услуг (диваны, ковры, кресла, матрасы, стулья, подушки)
- ✅ Прайс-лист с ценами
- ✅ Слайдер «До и После» (перетаскиваемый)
- ✅ «Как мы работаем» — 4 шага
- ✅ Отзывы клиентов
- ✅ Форма заявки с выбором услуги и времени
- ✅ Кнопки WhatsApp и Viber
- ✅ Полностью адаптивный (мобильный, планшет, десктоп)
- ✅ Мобильное меню с анимацией

### SEO
- ✅ Полные meta-теги (title, description, keywords)
- ✅ Open Graph и Twitter Cards
- ✅ Schema.org разметка (LocalBusiness + OfferCatalog)
- ✅ Sitemap.xml (автогенерация)
- ✅ Robots.txt
- ✅ Верификация Google и Яндекс
- ✅ Canonical URL
- ✅ Заголовки безопасности

### Админ-панель (`/admin`)
- ✅ Защита паролем
- ✅ Статистика (заявки, новые, выполненные, фото)
- ✅ Управление заявками (просмотр, смена статуса)
- ✅ Добавление фото-работ «До/После» (загрузка файлов)
- ✅ Удаление фотографий
- ✅ Фильтрация по категориям

---

## ⚙️ Переменные окружения

| Переменная | По умолчанию | Описание |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://cleaner-site.by` | URL сайта (для sitemap, OG) |
| `NEXT_PUBLIC_ADMIN_PASSWORD` | `admin2024` | Пароль для /admin |

---

## 📞 Что нужно заменить после запуска

1. **Телефон**: найдите `+375 XX XXX-XX-XX` во всех файлах и замените
2. **WhatsApp/Viber**: замените `375XXXXXXXXX` в `ContactAndFooter.tsx`
3. **Домен**: в `docker-compose.yml`, `nginx.conf`, `app/layout.tsx`
4. **Пароль админки**: в `docker-compose.yml`
5. **Google/Yandex verification**: в `app/layout.tsx`
6. **Описание**: тексты можно редактировать в соответствующих компонентах
