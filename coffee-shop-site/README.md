# Krona Coffee — сайт specialty-кофейни

React 18 + Vite + Tailwind CSS + Framer Motion + Lucide Icons.

## Запуск

```bash
npm install
npm run dev      # локальная разработка, http://localhost:5173
npm run build    # production-сборка в dist/ (можно выложить на любой статический хостинг)
```

## Где что менять

| Что | Файл |
|-----|------|
| Название, адрес, телефон, часы, соцсети, меню и цены, отзывы, тексты | `src/data/content.js` |
| Фотографии (WebP) | `public/images/` |
| Цвета и шрифты | `tailwind.config.js` |
| Общие стили кнопок, полей, секций | `src/index.css` |
| Отправка формы брони (сейчас заглушка) | `submitReservation` в `src/components/Reservation.jsx` |
| Карта (стилизованная SVG) | `MapArt` в `src/components/Contacts.jsx` — можно заменить на виджет Яндекс/Google Maps |

Все данные (название, адрес, телефон, цены, отзывы) — временные, демонстрационные.
Фото — Unsplash (бесплатная лицензия Unsplash).

## Структура

```
src/
  App.jsx                 сборка страницы + полоса прогресса прокрутки
  data/content.js         весь контент
  components/
    Navbar.jsx            фиксированное меню, подсветка активной секции, бургер на мобильных
    Hero.jsx              главный экран, параллакс фото в арке
    About.jsx             история и философия
    Menu.jsx              категории и карточки продуктов
    Features.jsx          преимущества
    Gallery.jsx           сетка фото + лайтбокс (клавиши ← → Esc)
    Reviews.jsx           карусель отзывов
    Reservation.jsx       форма брони с валидацией и маской телефона
    Contacts.jsx          контакты, часы, карта
    Footer.jsx
    ui/                   Reveal (анимация появления), SectionHeading, Logo, SocialIcon
```
