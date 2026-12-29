import { z } from 'astro/zod';
import { focusAreas } from './focus-areas.ts';

const focusAreaNames = focusAreas.map(({ name }) => name);
const text = z.string().trim().min(1);

export const writingSchema = z.object({
  title: text,
  description: text,
  published: z.iso.date('Use a quoted calendar date such as "2025-01-02".'),
  updated: z.iso.date('Use a quoted calendar date such as "2025-01-02".').optional(),
  area: z.enum(focusAreaNames),
  tags: z.array(text).optional(),
  featured: z.boolean().default(false),
  draft: z.boolean(),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase words separated by hyphens.'),
});
