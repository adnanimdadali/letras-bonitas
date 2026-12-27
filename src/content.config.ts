import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const paginas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/paginas' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    h1: z.string(),
    nav: z.string(),
    tool: z.enum(['converter', 'picker', 'alphabet']),
    cat: z.string(),
    group: z.enum(['main', 'estilos', 'redes', 'juegos', 'mas']),
    order: z.number(),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    h1: z.string(),
    updated: z.string(),
  }),
});

export const collections = { paginas, legal };
