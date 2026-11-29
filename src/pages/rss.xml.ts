import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getAllPosts } from '../lib/posts';
import { meta } from '../data/site';

export async function GET(context: APIContext) {
  const posts = await getAllPosts();
  return rss({
    title: `${meta.name} · 罗德岛档案`,
    description: meta.description,
    site: context.site ?? 'https://felix-vauclaire.example.com',
    trailingSlash: true,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/posts/${post.id}/`,
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: `<language>zh-CN</language>`,
  });
}
