import { defineCollection, z } from 'astro:content';

const recipes = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      heroImage: z
        .object({
          src: image(),
          alt: z.string(),
        })
        .optional(),
      tags: z.array(z.string()).default([]),
      time: z
        .object({
          prep: z.number().int().nonnegative().optional(),
          cook: z.number().int().nonnegative().optional(),
        })
        .optional(),
    }),
});

export const collections = { recipes };
