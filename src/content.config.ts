import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Projects: one .mdx file per project in src/content/projects.
 * - `planned` projects appear as outlined cards and get no page yet.
 * - Every other status gets a full case-study page at /projects/<id>.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['planned', 'in-development', 'live', 'archived']),
    tags: z.array(z.string()).min(1),
    stack: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(100), // lower comes first
    started: z.coerce.date().optional(),
    repo: z.url().optional(),
    demo: z.url().optional(),
    milestones: z
      .array(
        z.object({
          label: z.string(),
          state: z.enum(['done', 'active', 'next']),
        }),
      )
      .default([]),
  }),
});

/** Notes: short build-log posts. Set `draft: true` to keep one off the site. */
const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    project: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, notes };
