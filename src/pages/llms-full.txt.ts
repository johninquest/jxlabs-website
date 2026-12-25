import type { APIRoute } from 'astro';
import { getPostUrl, getPublishedPosts, toIsoDate } from '../lib/blog';
import { getPublishedProjects } from '../lib/projects';
import { SITE } from '../lib/seo';

export const GET: APIRoute = async ({ site }) => {
  const origin = (site ?? new URL(SITE.url)).href.replace(/\/$/, '');
  const projects = await getPublishedProjects();
  const posts = await getPublishedPosts();

  const sections: string[] = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    SITE.about,
    '',
    '## Projects',
    '',
  ];

  for (const project of projects) {
    const url = project.data.url ?? project.data.repo ?? '';
    sections.push(
      `### ${project.data.title}`,
      '',
      project.data.tagline,
      '',
      project.body?.trim() ?? '',
      '',
      `URL: ${url}`,
      ''
    );
  }

  sections.push('## Blog', '');

  for (const post of posts) {
    sections.push(
      `### ${post.data.title}`,
      '',
      `URL: ${origin}${getPostUrl(post)}`,
      `Published: ${toIsoDate(post.data.pubDate)}`,
      `Author: ${post.data.author}`,
      '',
      post.data.description,
      '',
      post.body?.trim() ?? '',
      ''
    );
  }

  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
