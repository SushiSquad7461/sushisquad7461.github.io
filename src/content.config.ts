import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const sponsors = defineCollection({
  loader: file('src/data/sponsors.yaml'),
  schema: z.object({
    name: z.string(),
    tier: z.enum(['terabyte', 'gigabyte', 'megabyte']),
    url: z.url(),
    logo: z.string(),
    active: z.boolean().default(true),
  }),
});

const history = defineCollection({
  loader: file('src/data/history.yaml'),
  schema: z.object({
    title: z.string(),
    year: z.number().int(),
    offseason: z.boolean().default(false),
    awards: z.array(z.string()).default([]),
    body: z.string(),
  }),
});

export const collections = { sponsors, history };
