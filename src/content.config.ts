import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const architecture = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/architecture" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    github_link: z.string().url().optional(),
    gitlab_link: z.string().url().optional(),
    image_path: z.string().optional(),
  }),
});

export const collections = { architecture };
