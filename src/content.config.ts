import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().min(1),
        tagline: z.string().min(1),
        year: z.number().int().min(2000).max(2100),
        status: z.enum(['live', 'beta', 'experiment', 'archived']).default('live'),
        tags: z.array(z.string().min(1)).default([]),
        url: z.url().optional(),
        repo: z.url().optional(),
        cover: image().optional(),
        accent: z
          .string()
          .regex(/^#[0-9a-fA-F]{6}$/, 'accent must be a 6-digit hex color, e.g. #4a9eff')
          .optional(),
        featured: z.boolean().default(false),
        order: z.number().default(0),
        draft: z.boolean().default(false),
      })
      .refine((data) => Boolean(data.url || data.repo), {
        message: 'A project needs at least one of `url` or `repo`.',
      }),
});

export const collections = { projects };
