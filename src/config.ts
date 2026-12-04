export const SITE = {
  name: 'denvisss',
  title: 'denvisss — проекты, моды и статьи',
  description:
    'Личный сайт: проекты, моды, инструкции и статьи. Всё содержимое — обычные .md файлы.',
  github: 'https://github.com/denvisss',
} as const;

export const NAV = [
  { href: '/', label: 'Главная' },
  { href: '/projects', label: 'Проекты' },
  { href: '/mods', label: 'Моды' },
  { href: '/articles', label: 'Статьи' },
  { href: '/instructions', label: 'Инструкции' },
] as const;
