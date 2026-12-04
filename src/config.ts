export const SITE = {
  name: 'denvisss',
  title: 'denvisss — проекты и статьи',
  description:
    'Личный сайт: проекты и статьи про Linux, отечественный софт и настройку системы. Всё содержимое — обычные .md файлы.',
  github: 'https://github.com/denvisss',
} as const;

export const NAV = [
  { href: '/', label: 'Главная' },
  { href: '/projects', label: 'Проекты' },
  { href: '/articles', label: 'Статьи' },
] as const;
