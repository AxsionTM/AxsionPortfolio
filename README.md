# AxsionPortfolio

Персональное портфолио **Максима (AxsionTM)** — Junior Full-stack Developer.

🌐 **Живая версия:** https://axsion-portfolio.vercel.app
💻 **Репозиторий:** https://github.com/AxsionTM/AxsionPortfolio

## Возможности

- Тёмный и светлый дизайн в стиле developer-portfolio: glassmorphism, фиолетовые свечения, тонкие границы. Тема переключается (светлая / тёмная / системная).
- Адаптивная вёрстка от 360px до 1920px, мобильное меню.
- Hero-секция с интерактивным «редактором кода» и карточками направлений.
- Секция проектов с технологическими тегами, ссылками на GitHub и демо.
- Галерея скриншотов TaskFlow: автопрокрутка, плавный кроссфейд, стрелки, индикаторы, пауза при наведении.
- Полноэкранный просмотр скриншотов: картинка по своему размеру, стрелки, клавиатура (`←`, `→`, `Esc`), размытый фон.
- Сезонный снегопад и живые hover-анимации; календарь вкладов GitHub «оживает» при наведении.
- **Настоящая** GitHub-активность: карта вкладов за год, подписи месяцев, легенда, статистика профиля.
- Стек технологий с официальными логотипами (Simple Icons) — без выдуманных процентов владения.
- About, контакты, футер с навигацией и соцссылками.
- SEO: метаданные, Open Graph (генерируемое OG-изображение), robots.txt, sitemap.xml, канонический URL.
- Поддержка `prefers-reduced-motion` и доступная навигация с клавиатуры.

## Стек

- **Next.js 16** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion** — анимации шапки и Hero
- **Lucide React** + **Simple Icons** — иконки
- **GitHub REST / GraphQL / public contributions page** — данные активности

## Структура проекта

```
app/
  layout.tsx            # шрифты, SEO-метаданные, skip-link
  page.tsx              # сборка страницы из секций
  globals.css           # дизайн-система и утилиты
  icon.svg              # favicon
  opengraph-image.tsx   # OG-изображение (next/og)
  robots.ts / sitemap.ts
  api/github/route.ts   # API реальной активности GitHub
components/
  layout/Header.tsx     # фиксированная шапка + мобильное меню
  layout/Footer.tsx
  sections/Hero.tsx
  sections/Projects.tsx
  sections/GithubActivity.tsx
  sections/TechStack.tsx
  sections/About.tsx
  sections/Contacts.tsx
  ui/                   # Button, Logo, BrandIcons, TechIcon, Reveal, Aurora, SectionHeading
data/
  projects.ts
  technologies.ts
lib/
  github.ts             # сбор данных GitHub с fallback
  utils.ts
types/
  index.ts
```

## Локальный запуск

Требования: Node.js 20+ и npm.

```bash
npm install
npm run dev
```

Сайт будет доступен на http://localhost:3000.

Проверки:

```bash
npm run lint
npm run build
npm run start
```

## Переменные окружения

Скопируйте `.env.example` в `.env.local`:

```bash
cp .env.example .env.local
```

| Переменная | Обязательна | Назначение |
| --- | --- | --- |
| `GITHUB_TOKEN` | Нет | GitHub-токен для GraphQL-статистики вкладов. Без него используется публичная страница вкладов GitHub. |

> `.env.local` исключён из Git (`.gitignore`). Секреты никогда не коммитятся и не передаются в клиентский код.

## Как получаются данные GitHub

1. Профиль — публичный REST API `https://api.github.com/users/AxsionTM`.
2. Карта вкладов:
   - при наличии `GITHUB_TOKEN` — GraphQL `contributionsCollection`;
   - иначе — разбор публичной страницы `https://github.com/users/AxsionTM/contributions`.
3. Если GitHub недоступен, интерфейс показывает корректное состояние ошибки с кнопкой повтора, а не фиктивные цифры.

## Деплой

Проект развёрнут на Vercel. Для деплоя:

```bash
vercel deploy        # preview
vercel deploy --prod # production
```

## Автор

**Максим (AxsionTM)** — Junior Full-stack Developer

- GitHub: https://github.com/AxsionTM
- Telegram: https://t.me/AxsionTM
- Email: maxim.dev.builds@gmail.com
