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
    articles/         ← статьи (.md)
    instructions/     ← инструкции (.md)
    projects/         ← проекты (.md)
    mods/             ← моды (.md)
  layouts/            ← каркасы страниц
  components/         ← хедер, карточки, оглавление…
  pages/              ← маршруты: /, /articles, /search…
  styles/global.css   ← темы и дизайн-система
public/               ← статика как есть: картинки, иконки, .nojekyll
.github/workflows/    ← деплой на GitHub Pages
```

## Как добавить контент

Положить `.md` в нужную папку `src/content/<раздел>/` — имя файла станет адресом.
Подробные инструкции лежат на самом сайте в разделе `/instructions`.

Схемы frontmatter описаны в `src/content.config.ts` (Zod). Если обязательное поле
пропущено или дата написана неверно — сборка упадёт с понятной ошибкой.

## Деплой

Пуш в `main` → GitHub Actions собирает сайт и публикует `dist/`.
Ручной запуск: вкладка **Actions** → **Deploy to GitHub Pages** → **Run workflow**.

### Первый деплой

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
