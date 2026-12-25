import type { APIRoute } from 'astro';
import { getPostUrl, getPublishedPosts, toIsoDate } from '../lib/blog';
import { getPublishedProjects } from '../lib/projects';
import { SITE } from '../lib/seo';

export const GET: APIRoute = async ({ site }) => {
  const origin = (site ?? new URL(SITE.url)).href.replace(/\/$/, '');
  const projects = await getPublishedProjects();
  const posts = await getPublishedPosts();

  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    SITE.about,
    '',
    '## Projects',
    '',
    ...projects.map((project) => {
      const url = project.data.url ?? project.data.repo ?? '';
      return `- [${project.data.title}](${url}): ${project.data.tagline}`;
    }),
    '',
    '## Blog',
    '',
    ...posts.map(
      (post) =>
        `- [${post.data.title}](${origin}${getPostUrl(post)}): ${post.data.description} (${toIsoDate(post.data.pubDate)})`
    ),
    '',
    '## Pages',
    '',
    `- [Home](${origin}/): Projects and experiments from JohnX Labs.`,
    `- [About](${origin}/about/): What JohnX Labs is and how it works.`,
    `- [Blog](${origin}/blog/): Notes and essays from the lab.`,
    `- [RSS](${origin}/rss.xml): Blog feed.`,
    `- [Sitemap](${origin}/sitemap-index.xml): All indexable pages.`,
    '',
    '## Contact',
    '',
    `- Email: ${SITE.email}`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
