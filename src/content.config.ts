import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const recipes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './_recipes' }),
  schema: z.object({
    title: z.string(),
    contents_entry: z.string().optional().default('mains'),
    index_entry: z.string().optional().default(''),
    categories: z.string().optional(),
    date: z.any().optional(),
    layout: z.string().optional(),
    serves: z.union([z.string(), z.number()]).optional(),
    makes: z.string().optional(),
    yield: z.string().optional(),
    prep: z.string().optional(),
    cook: z.string().optional(),
    calories: z.union([z.string(), z.number()]).optional(),
    calories_low_carb: z.union([z.string(), z.number()]).optional(),
    low_carb_summary: z.string().optional(),
  }),
});

const plans = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './_plans' }),
  schema: z.object({
    title: z.string(),
    startDate: z.string(),
    endDate: z.string(),
    description: z.string().optional(),
    featured: z.boolean().optional().default(false),
  }),
});

export const collections = { recipes, plans };
