import { defineCollection, z } from 'astro:content';
import { recipeTagIds } from '../i18n/recipes';

const tagEnum = z.enum(recipeTagIds);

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
      tags: z.array(tagEnum).default([]),
    }),
});

export const collections = { recipes };
