import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string().optional(),
      category: z.enum(['game', 'media']),
      discipline: z.string(),
      role: z.string(),
      order: z.number(),
      summary: z.string(),
      cover: image(),
      coverAlt: z.string(),
      metrics: z.array(z.string()).default([]),
      tools: z.array(z.string()).default([]),
      youtubeId: z.string().optional(),
      links: z
        .array(
          z.object({
            label: z.string(),
            url: z.string().url(),
            icon: z.enum(['play', 'google-play', 'apple', 'youtube', 'facebook', 'external']),
          })
        )
        .default([]),
    }),
});

export const collections = { projects };
