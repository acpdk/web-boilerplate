import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "*/*.md" }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string().min(1).max(70),
      description: z.string().min(50).max(160),
      published: z.coerce.date(),
      updated: z.coerce.date().optional(),
      author: z.string().min(1),
      image: z.strictObject({ src: image(), alt: z.string().min(1) }).optional(),
      draft: z.boolean().default(false),
    }),
});

const legal = defineCollection({
  loader: glob({ base: "./src/content/legal", pattern: "*/*.md" }),
  schema: z.strictObject({
    title: z.string().min(1).max(70),
    description: z.string().min(50).max(160),
    updated: z.coerce.date(),
  }),
});

export const collections = { blog, legal };
