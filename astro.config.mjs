// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { AstroPWAIntegration as pwa } from '@vite-pwa/astro';

export default defineConfig({
  // Боевой адрес: GitHub Pages user site.
  // При переезде на свой домен поменять здесь и добавить public/CNAME.
  site: 'https://denvisss.github.io',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    pwa({
      registerType: 'autoUpdate',
      includeAssets: ['robots.txt'],
      manifest: {
        name: 'denvisss — проекты, моды и статьи',
        short_name: 'denvisss',
        description: 'Личный сайт: проекты, моды, инструкции и статьи в Markdown.',
        lang: 'ru',
        theme_color: '#09090b',
        background_color: '#09090b',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
          { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      generateSW: {
        // Фолбэк на главную отключён намеренно: иначе Workbox перехватывает любой
        // навигационный запрос до runtime-кэша и офлайн-переходы всегда открывали «/».
        // undefined (а не отсутствие ключа) — чтобы плагин не подставил значение по умолчанию.
        navigateFallback: undefined,
        globPatterns: ['**/*.{js,css,html,svg,png,webp,woff2}'],
        // Иконки уже попадают в precache из манифеста — исключаем, чтобы не было дублей.
        // 404.html исключаем: Workbox приводит его к URL /404, а такого файла нет
        // ни на GitHub Pages, ни в dist — precache падал и SW не устанавливался.
        globIgnores: ['icons/**', '404.html'],
        // GitHub Pages отдаёт страницы по адресам со слешем на конце
        // (/articles/hello-world/), а precache хранит их без слеша — такие
        // переходы офлайн уходили на фолбэк. Кэшируем их в рантайме.
        runtimeCaching: [
          {
            urlPattern: /\/$/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'pages',
              networkTimeoutSeconds: 3,
              expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
        ],
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
