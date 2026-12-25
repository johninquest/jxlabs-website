import { activeSocialLinks } from './social';

export const SITE = {
  name: 'JohnX Labs',
  url: 'https://johnxlabs.de',
  description:
    'JohnX Labs builds tools, prototypes and products — digital experiments that turn into real solutions.',
  about:
    'JohnX Labs is a software lab for digital experiments — tools, prototypes and products built to answer a question or solve a real problem.',
  email: 'hello@johnxlabs.de',
  twitter: '@johnxlabs',
  logo: 'https://johnxlabs.de/johnx-labs-flask.svg',
} as const;

export type JsonLd = Record<string, unknown>;
export type PageType = 'WebPage' | 'AboutPage' | 'CollectionPage' | 'ContactPage';

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function organizationNode(): JsonLd {
  const sameAs = activeSocialLinks.map((link) => link.url);
  return {
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    url: `${SITE.url}/`,
    logo: { '@type': 'ImageObject', url: SITE.logo },
    email: SITE.email,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function websiteNode(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    url: `${SITE.url}/`,
    description: SITE.description,
    publisher: { '@id': `${SITE.url}/#organization` },
    inLanguage: 'en',
  };
}

export function webPageNode(opts: {
  url: string;
  name: string;
  description: string;
  type?: PageType;
}): JsonLd {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#organization` },
    inLanguage: 'en',
  };
}

export function breadcrumbNode(items: { name: string; url: string }[]): JsonLd {
  const last = items[items.length - 1];
  return {
    '@type': 'BreadcrumbList',
    '@id': `${last?.url ?? `${SITE.url}/`}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function itemListNode(opts: {
  url: string;
  name: string;
  items: { name: string; url: string }[];
}): JsonLd {
  return {
    '@type': 'ItemList',
    '@id': `${opts.url}#projects`,
    name: opts.name,
    itemListElement: opts.items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  };
}

export function blogNode(opts: {
  url: string;
  name: string;
  description: string;
  posts: { name: string; url: string; datePublished: string }[];
}): JsonLd {
  return {
    '@type': 'Blog',
    '@id': `${opts.url}#blog`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    publisher: { '@id': `${SITE.url}/#organization` },
    blogPost: opts.posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.name,
      url: post.url,
      datePublished: post.datePublished,
    })),
  };
}

export function blogPostingNode(opts: {
  url: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  author: string;
  tags: string[];
}): JsonLd {
  return {
    '@type': 'BlogPosting',
    '@id': `${opts.url}#article`,
    headline: opts.headline,
    description: opts.description,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    inLanguage: 'en',
    author: { '@type': 'Organization', name: opts.author, url: `${SITE.url}/` },
    publisher: { '@id': `${SITE.url}/#organization` },
    mainEntityOfPage: { '@id': `${opts.url}#webpage` },
    ...(opts.tags.length > 0 ? { keywords: opts.tags.join(', ') } : {}),
  };
}
