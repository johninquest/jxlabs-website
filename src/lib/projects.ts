import { getCollection, type CollectionEntry } from 'astro:content';

export async function getPublishedProjects(): Promise<CollectionEntry<'projects'>[]> {
  const isDev = import.meta.env.DEV;
  return (await getCollection('projects', ({ data }) => isDev || !data.draft)).sort((a, b) => {
    if (a.data.order !== b.data.order) return b.data.order - a.data.order;
    if (a.data.year !== b.data.year) return b.data.year - a.data.year;
    return a.data.title.localeCompare(b.data.title);
  });
}
