const dateFmt = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export function formatDate(d: Date): string {
  return dateFmt.format(d);
}

export function readingTime(text: string): number {
  const words = (text ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 160));
}

export function plural(
  n: number,
  forms: [string, string, string],
): string {
  const n10 = n % 10;
  const n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return forms[0];
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return forms[1];
  return forms[2];
}

export const STATUS_LABEL: Record<string, string> = {
  active: 'в работе',
  done: 'готов',
  idea: 'идея',
};

export function byDateDesc(a: { data: { pubDate: Date } }, b: { data: { pubDate: Date } }) {
  return b.data.pubDate.getTime() - a.data.pubDate.getTime();
}
