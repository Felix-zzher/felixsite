import type { APIContext } from 'astro';
import { getAllPosts } from '../lib/posts';
import { placeholderPages } from '../data/site';

const staticPaths = [
  '/',
  '/posts/',
  '/archive/',
  '/categories/',
  '/tags/',
  '/analytics/',
  '/friends/',
  '/chat/',
  '/moments/',
  '/about/',
  '/journey/',
  '/about-site/',
  '/contact/',
  '/explore/',
  '/trials/',
  '/projects/',
  '/gallery/',
  '/tools/',
  '/guestbook/',
  '/changelog/',
];

export async function GET(context: APIContext) {
  const base = (context.site ?? new URL('https://felixsite.pages.dev')).toString().replace(/\/$/, '');
  const posts = await getAllPosts();
  const urls = [
    ...staticPaths,
    ...placeholderPages.map((page) => `/${page.slug}/`),
    ...posts.map((post) => `/posts/${post.id}/`),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((path) => {
    const post = posts.find((item) => path === `/posts/${item.id}/`);
    const lastmod = post ? post.data.updated ?? post.data.date : undefined;
    return `  <url><loc>${base}${path}</loc>${lastmod ? `<lastmod>${lastmod.toISOString()}</lastmod>` : ''}</url>`;
  })
  .join('\n')}
</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
