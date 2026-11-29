import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    cover: z.string(),
    coverAlt: z.string().optional(),
    pinned: z.boolean().default(false),
    draft: z.boolean().default(false),
    accent: z.string().default('amber'),
  }),
});

export const collections = { posts };
