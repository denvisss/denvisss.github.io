import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updated: z.coerce.date().optional(),
    cover: z.string().optional(),
    kicker: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const featureGroup = z.object({
  title: z.string(),
  icon: z.string().optional(),
  items: z.array(z.string()),
});

const screenshot = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
});

const projectLink = z.object({
  label: z.string(),
  href: z.string(),
  note: z.string().optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    description: z.string(),
    year: z.number(),
    status: z.enum(['active', 'done', 'idea']).default('done'),
    cover: z.string().optional(),
    icon: z.string().optional(),
    accent: z.string().optional(),
    version: z.string().optional(),
    license: z.string().optional(),
    platform: z.string().optional(),
    stack: z.array(z.string()).default([]),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    features: z.array(featureGroup).default([]),
    screenshots: z.array(screenshot).default([]),
    links: z.array(projectLink).default([]),
    tags: z.array(z.string()).default([]),
    link: z.string().url().optional(),
    repo: z.string().url().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles, projects };
