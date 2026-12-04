import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../config';
import { byDateDesc } from '../utils';

export async function GET(context) {
  const articles = (await getCollection('articles', ({ data }) => !data.draft)).sort(byDateDesc);
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    items: articles.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: a.data.pubDate,
      link: `/articles/${a.id}/`,
    })),
    customData: '<language>ru</language>',
  });
}
