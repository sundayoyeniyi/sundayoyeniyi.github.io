import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

export type WritingEntry = CollectionEntry<'writing'>;

export async function getWriting({ includeDrafts = false } = {}): Promise<WritingEntry[]> {
  const entries = await getCollection('writing');
  const slugOwners = new Map<string, string>();

  for (const { id, data: { slug } } of entries) {
    const existing = slugOwners.get(slug);
    if (existing !== undefined) {
      throw new Error(`Duplicate article slug "${slug}" in ${existing} and ${id}.`);
    }
    slugOwners.set(slug, id);
  }

  return entries
    .filter(({ data }) => includeDrafts || !data.draft)
    .sort((a, b) => b.data.published.localeCompare(a.data.published) || a.data.slug.localeCompare(b.data.slug, 'en'));
}

export function articlePath(slug: string): string {
  return `/writing/${slug}/`;
}

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});

export function formatArticleDate(date: string): string {
  return dateFormat.format(new Date(`${date}T00:00:00Z`));
}
