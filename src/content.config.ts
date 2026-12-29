import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { writingSchema } from './lib/writing-schema';

const writing = defineCollection({
  loader: glob({
    base: './src/content/writing',
    pattern: '**/*.md',
    // Keep entries with duplicate frontmatter slugs distinct until validation.
    generateId: ({ entry }) => entry,
  }),
  schema: writingSchema,
});

export const collections = { writing };
