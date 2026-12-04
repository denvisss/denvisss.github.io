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
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const instructions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/instructions' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().default(99),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    year: z.number(),
    status: z.enum(['active', 'done', 'idea']).default('done'),
    tags: z.array(z.string()).default([]),
    link: z.string().url().optional(),
    repo: z.string().url().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const mods = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/mods' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    version: z.string().default('1.0.0'),
    date: z.coerce.date(),
    target: z.string().default('—'),
    download: z.string().url().optional(),
    repo: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles, instructions, projects, mods };
