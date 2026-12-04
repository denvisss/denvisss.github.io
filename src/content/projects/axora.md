---
title: "Axora"
tagline: "Генеративный AI в кармане — на бесплатных ключах"
description: "Android-клиент для генерации изображений и текста: FLUX.2 через Cloudflare Workers AI и GPT-OSS через Groq. Свои ключи, шифрование на устройстве, встроенный прокси и никаких подписок."
year: 2026
status: active
featured: true
version: "1.7.4"
license: "MIT"
platform: "Android 8.0+"
accent: "#a5a6ff"
cover: /images/projects/axora/cover.webp
icon: /images/projects/axora/icon.webp
stack: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "Retrofit", "Coil 3", "Coroutines", "security-crypto"]
metrics:
  - { value: "1536×864", label: "максимум изображения" }
  - { value: "≈1000", label: "сообщений в день бесплатно" }
  - { value: "26", label: "минимальный API Android" }
  - { value: "0 ₽", label: "подписка и реклама" }
features:
  - title: "Генерация"
    icon: "🎨"
    items:
      - "Изображения: FLUX.2 Klein 9B/4B, FLUX.2 Dev и FLUX.1 Schnell — модель выбирается в настройках"
      - "Соотношения 1:1, 3:4, 4:3 и 16:9, разрешение до 1536×864"
      - "Текст: GPT-OSS 120B, GPT-OSS 20B или Qwen 3.8 27B с потоковым ответом и Markdown"
      - "Редактирование по инструкции: прикрепите фото и опишите, что изменить"
  - title: "Работа с промптами"
    icon: "✍️"
    items:
      - "Свои шаблоны с [подстановками] и диалогом заполнения"
      - "Голосовой ввод: зажали, сказали, отпустили — работает и с TalkBack"
      - "Автоперевод кириллических промптов на английский перед генерацией"
      - "Готовые идеи промптов на пустом экране в акцентном цвете вкладки"
  - title: "История"
    icon: "🗂"
    items:
      - "Отдельная история у каждой вкладки: Image, Text, Video, Audio"
      - "Полнотекстовый поиск по всем сообщениям"
      - "Редактирование, удаление, повторная генерация и отмена текущей"
      - "Экспорт чата в текстовый файл через любое приложение"
  - title: "Приватность"
    icon: "🔐"
    items:
      - "Ключи в EncryptedSharedPreferences (AES256-GCM/SIV) и вне резервных копий"
      - "Ключи уходят только в заголовке Authorization, в логах он вырезан"
      - "Ключей нет ни в исходниках, ни в ресурсах, ни в build-файлах"
      - "Запросы идут напрямую к провайдерам — без серверов-посредников"
  - title: "Сеть"
    icon: "🌐"
    items:
      - "Встроенный менеджер прокси с бесплатным публичным списком"
      - "Пинг-проверка каждого сервера, цвет задержки и сортировка по скорости"
      - "Свой прокси: SOCKS5, SOCKS4, HTTP или HTTPS"
      - "Индикатор офлайна и отмена генерации с удалением недописанных файлов"
  - title: "Обновления и данные"
    icon: "⬆️"
    items:
      - "Фоновая проверка релизов раз в 24 часа, установка APK с проверкой SHA-256"
      - "Диалог «Что нового» после обновления"
      - "Статистика: изображения и сообщения за день, неделю и всего"
      - "Резервная копия истории, шаблонов и настроек в JSON"
links:
  - { label: "Скачать APK", href: "https://github.com/denvisss/AxoraAI/releases/latest", note: "Axora-v1.7.4.apk, 3,2 МБ, Android 8.0+" }
  - { label: "Все релизы", href: "https://github.com/denvisss/AxoraAI/releases", note: "история версий и APK" }
  - { label: "Обсуждения", href: "https://github.com/denvisss/AxoraAI/discussions", note: "баги, идеи и вопросы" }
repo: "https://github.com/denvisss/AxoraAI"
link: "https://github.com/denvisss/AxoraAI/releases/latest"
tags: ["android", "ai", "open source"]
---

## Что это

Axora — Android-клиент для генерации изображений и текста по промпту. Генерация идёт на двух бесплатных сервисах: [Groq](https://groq.com) для чата и [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/) для картинок. Оба бесплатных тарифа требуют только регистрации — карта не нужна.

Приложение не аффилировано ни с Groq, ни с Cloudflare: сервисы дают только API и ключи, вся логика — на телефоне.

## Бесплатные лимиты

| Тип | Модель | Провайдер | Лимит бесплатного тарифа |
| --- | --- | --- | --- |
| Изображения | FLUX.2 / FLUX.1 (на выбор) | Cloudflare Workers AI | 10 000 нейронов в день на все модели |
| Текст и перевод | GPT-OSS 120B | Groq | около 1 000 сообщений в день |

Оба лимита сбрасываются ежедневно (Cloudflare — в 00:00 UTC). Промпты не уходят никуда, кроме этих двух провайдеров.

## Настройка за пять минут

1. **Groq** — создать ключ на [console.groq.com/keys](https://console.groq.com/keys).
2. **Cloudflare** — войти в [dash.cloudflare.com](https://dash.cloudflare.com/sign-up), открыть **Workers AI → Use REST API**, скопировать **Account ID** и создать **Workers AI API token**.
3. В приложении: **Настройки → Подключить сервисы** — вставить три значения. У каждой карточки провайдера есть кнопки прямо на страницы регистрации.

Все три значения хранятся на устройстве в зашифрованном виде.

## Как это работает

1. `MainActivity` поднимает `ChatViewModel` и открывает `ChatScreen` — по умолчанию вкладку Image.
2. Ввод текстом или голосом → `ChatViewModel.sendMessage()` сохраняет сообщение и запускает генерацию.
3. Изображения: необязательный перевод ru→en → `ChatRepository.generateContent()` отправляет multipart-запрос на REST-эндпоинт Cloudflare (`@cf/black-forest-labs/flux-2-klein-4b`) → base64 декодируется → файл сохраняется в `files/generated/` → сообщение ассистента попадает в Room → при включённом автосохранении копируется в галерею.
4. Текст: `ChatRepository.generateTextStreamed()` вызывает OpenAI-совместимый эндпоинт Groq с `stream: true` и рендерит ответ токен за токеном.
5. Редактирование: `ChatRepository.editImage()` уменьшает исходник ниже 512×512, отправляет его как `input_image_0` с инструкцией в промпте и возвращает результат.
6. История каждой вкладки читается из Room как `Flow` — интерфейс обновляется реактивно.

## Архитектура

MVVM с единым `ChatUiState`. `ChatRepository` — интерфейс, `DefaultChatRepository` — реализация с маршрутизацией провайдеров, ключами и файлами. `SettingsRepository` отвечает за настройки и ключи, `MediaStorage` следит за сгенерированными файлами и чистит их.

DI ручной, через `NetworkModule` и `AxoraApplication`. Строки во ViewModel резолвятся через `StringResolver`, поэтому ViewModel тестируется на JVM без Android. Все сетевые и дисковые операции — на `Dispatchers.IO`. Схема Room экспортируется в `app/schemas`, миграции версионируются.

`compileSdk 37`, `targetSdk 36`, `minSdk 26`.
