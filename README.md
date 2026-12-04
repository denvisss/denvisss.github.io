# denvisss — личный сайт

Статический сайт на Astro 5 + Tailwind CSS 4. Весь контент — обычные Markdown-файлы.
Живёт на GitHub Pages: **https://denvisss.github.io**

## Стек

- **Astro 5** — сборка в статический HTML, JS в браузере почти нет
- **Tailwind CSS 4** — утилитарные стили, темы на CSS-переменных
- **Shiki** — подсветка кода, две палитры (светлая и тёмная)
- **Pagefind** — статический поиск, индекс строится после сборки
- **@vite-pwa/astro** — манифест и service worker (установка + офлайн)

## Быстрый старт

```bash
npm install     # один раз
npm run dev     # http://localhost:4321
```

Требуется Node.js 22 или новее.

## Сборка и проверка

```bash
npm run build     # astro build + pagefind --site dist
npm run preview   # локальный сервер на готовой папке dist
```

Поиск и PWA проверяются только после сборки: в `dev`-режиме индекса Pagefind ещё нет.

### Локальная проверка «как на GitHub Pages»

`astro preview` отдаёт `/404` со статусом 200, а GitHub Pages — 404. Чтобы проверить
поведение один-в-один, есть мини-сервер без зависимостей:

```bash
npm run build
node tools/gh-pages-server.mjs   # http://127.0.0.1:4399
```

Он отдаёт статику из `dist/`, а неизвестные адреса — `404.html` со статусом 404.

## Структура

```text
src/
  content/            ← весь контент сайта
    articles/         ← статьи и инструкции (.md)
    projects/         ← проекты (.md)
  layouts/            ← каркасы страниц
  components/         ← хедер, карточки, оглавление…
  pages/              ← маршруты: /, /articles, /projects, /search…
  styles/global.css   ← темы и дизайн-система
public/
  images/articles/    ← картинки статей, по папке на статью (.webp)
  images/projects/    ← иконки, обложки и скриншоты проектов
  icons/              ← иконки PWA (any + maskable, 192/512)
  .nojekyll
.github/workflows/    ← деплой на GitHub Pages
tools/                ← локальный сервер «как GitHub Pages»
```

## Как добавить статью

1. Создать `src/content/articles/<slug>.md` — имя файла станет адресом `/articles/<slug>/`.
2. Заполнить frontmatter:

```md
---
title: "Заголовок статьи"
description: "Одно-два предложения — попадает в карточку, поиск и RSS."
pubDate: 2026-12-04
cover: /images/articles/<slug>/cover.webp
kicker: "Astra Linux"          # необязательно: подпись над заголовком в карточке
tags: ["astra linux", "1с"]
draft: false                   # true — скрыть с сайта, RSS и поиска
---
```

3. Положить картинки в `public/images/articles/<slug>/` и ссылаться от корня:
   `![Подпись](/images/articles/<slug>/schema.webp)`.

Правила, которые стоит соблюдать:

- **Обложка — 16:9.** Карточки и шапка статьи обрезают картинку под 16:9
  (`object-cover`), поэтому баннеры других пропорций теряют края.
- **В теле не должно быть `<h1>`.** Заголовок берётся из `title`, второй H1 ломает
  структуру страницы и SEO.
- **Картинки — локальные `.webp`.** Внешние CDN-ссылки отваливаются и не попадают
  в офлайн-кэш PWA.
- **Таблицы и код** поддерживаются как есть; заголовки `##`/`###` автоматически
  попадают в оглавление справа.

Схемы frontmatter описаны в `src/content.config.ts` (Zod). Если обязательное поле
пропущено или дата написана неверно — сборка упадёт с понятной ошибкой.

## Как добавить проект

1. Создать `src/content/projects/<slug>.md` — адрес будет `/projects/<slug>/`.
2. Заполнить frontmatter (все поля, кроме `title`, `tagline`, `description`, `year`, — опциональные):

```md
---
title: "Название"
tagline: "Короткий слоган одной строкой"
description: "Одно-два предложения для карточки и поиска."
year: 2026
status: active                  # active | done | idea
version: "1.3.0"
license: "MIT"
platform: "Windows 10/11 x64"
accent: "#4f9cf9"               # цвет слогана, метрик и маркеров
cover: /images/projects/<slug>/cover.webp   # 16:9
icon: /images/projects/<slug>/icon.webp     # квадратная, 96×96 и больше
stack: ["C#", ".NET 8", "WPF"]
metrics:
  - { value: "244", label: "автотеста" }
features:
  - title: "Возможности"
    icon: "⚡"
    items: ["пункт", "пункт"]
screenshots:
  - { src: /images/projects/<slug>/screen.webp, alt: "Что на скриншоте", caption: "Подпись" }
links:
  - { label: "Скачать", href: "https://…", note: "что внутри" }
repo: "https://github.com/denvisss/<repo>"
featured: true                  # показывать в блоке «Избранное» на главной
---
```

Тело статьи — обычный Markdown: он выводится между характеристиками и блоком
«Возможности». Кнопки в шапке строятся автоматически: первая ссылка с словом
«скачать» становится главной, `repo` даёт кнопку исходников, остальные ссылки
попадают в блок «Ссылки» внизу (совпадающие с `repo` не дублируются).

Картинки проектов лежат в `public/images/projects/<slug>/`, формат — `.webp`.
Обложка обязательно 16:9: карточки и шапка обрезают её под этот формат.

## Деплой

Пуш в `main` → GitHub Actions собирает сайт и публикует `dist/`.
Ручной запуск: вкладка **Actions** → **Deploy to GitHub Pages** → **Run workflow**.

Репозиторий уже создан и настроен, Pages включён с источником **GitHub Actions**.

### Первый деплой с нуля

```bash
# 1. Создать на GitHub пустой репозиторий с именем denvisss.github.io (без README)
git remote add origin https://github.com/denvisss/denvisss.github.io.git
git push -u origin main

# 2. В репозитории: Settings → Pages → Source = GitHub Actions
# 3. Дождаться зелёного прогона во вкладке Actions
```

Сайт откроется на https://denvisss.github.io/ через минуту после первого прогона.

Важные детали:

- **`public/.nojekyll`** — обязателен. Без него GitHub Pages прогоняет файлы через
  Jekyll и не отдаёт папку `_astro/`, из-за чего сайт остаётся без стилей.
- **`site` в `astro.config.mjs`** — должен совпадать с боевым адресом, иначе RSS и
  абсолютные ссылки будут указывать в никуда.
- **Настройка репозитория**: Settings → Pages → Source = **GitHub Actions**
  (не «Deploy from a branch»).

### Свой домен

1. В `astro.config.mjs` поменять `site` на новый адрес.
2. Создать `public/CNAME` с одной строкой — доменом без протокола.
3. У регистратора прописать A-записи на `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, `185.199.111.153` и CNAME `www` → `denvisss.github.io`.
4. Settings → Pages → Custom domain, включить **Enforce HTTPS**.

## Лицензия

Личный проект. Код можно смотреть и брать идеи, тексты статей — нет.
