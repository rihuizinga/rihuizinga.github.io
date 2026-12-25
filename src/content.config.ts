import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  // Elk .md-bestand in src/content/projects wordt automatisch een project.
  // Bestanden die met een _ beginnen (zoals _voorbeeld.md) worden overgeslagen.
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string().optional(),
    summary: z.string(),
    cardSummary: z.string().optional(),
    cover: z.string(),
    hoverImage: z.string().optional(),
    // Waar het project op de Projects-pagina staat: FHC, OSM of Manualise (Main Quest), Solo of Co-op (Side Quests).
    groups: z.array(z.string()).default([]),
    order: z.number().default(99),
    // true = alleen te lezen met wachtwoord; de inhoud staat versleuteld in public/locked/<bestandsnaam>.json.
    locked: z.boolean().default(false),
    featured: z.boolean().default(true),
    role: z.string(),
    duration: z.string().optional(),
    tools: z.string().optional(),
    team: z.string().optional(),
    tags: z.array(z.string()).default([]),
    ribbons: z.array(z.string()).default([]),
    ribbonColor: z.enum(['purple', 'yellow', 'green', 'pink', 'blue', 'orange']).default('purple'),
    impact: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
  }),
});

export const collections = { projects };
