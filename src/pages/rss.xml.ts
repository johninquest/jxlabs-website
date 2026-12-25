import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPostUrl, getPublishedPosts } from '../lib/blog';
import { SITE } from '../lib/seo';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();

  return rss({
    title: 'JohnX Labs Blog',
    description:
      'Notes and essays from JohnX Labs on software, the web, AI and the experiments in between.',
    site: new URL('/blog/', context.site ?? SITE.url).href,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: getPostUrl(post),
      author: post.data.author,
      categories: post.data.tags,
    })),
    customData: '<language>en</language>',
  });
}
