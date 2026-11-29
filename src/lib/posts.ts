import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

const CN_MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export async function getAllPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => {
    if (a.data.pinned !== b.data.pinned) return a.data.pinned ? -1 : 1;
    return b.data.date.getTime() - a.data.date.getTime();
  });
}

export async function getPostsByCategory(category: string): Promise<Post[]> {
  const posts = await getAllPosts();
  if (!category || category === '全部') return posts;
  return posts.filter((post) => post.data.category === category);
}

export function formatDate(date: Date): string {
  return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(
    date.getDate(),
  ).padStart(2, '0')}`;
}

export function formatDateCN(date: Date): string {
  return `${date.getFullYear()} 年 ${date.getMonth() + 1} 月 ${date.getDate()} 日`;
}

export function shortDate(date: Date): string {
  return `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function monthLabel(date: Date): string {
  return `${date.getFullYear()} / ${CN_MONTHS[date.getMonth()]}`;
}

export function wordCount(post: Post): number {
  const body = post.body ?? '';
  const cleaned = body.replace(/```[\s\S]*?```/g, '').replace(/[#>*_\-`[\]()]/g, '');
  const cn = (cleaned.match(/[\u4e00-\u9fa5]/g) ?? []).length;
  const en = (cleaned.match(/[a-zA-Z]+/g) ?? []).length;
  return cn + en;
}

export function readingTime(post: Post): number {
  return Math.max(1, Math.round(wordCount(post) / 420));
}

export function excerpt(post: Post): string {
  return post.data.description;
}

export type CategoryStat = { name: string; count: number };

export async function getCategoryStats(): Promise<CategoryStat[]> {
  const posts = await getAllPosts();
  const map = new Map<string, number>();
  for (const post of posts) {
    map.set(post.data.category, (map.get(post.data.category) ?? 0) + 1);
  }
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}

export async function getTagStats(): Promise<CategoryStat[]> {
  const posts = await getAllPosts();
  const map = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      map.set(tag, (map.get(tag) ?? 0) + 1);
    }
  }
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}

export async function getArchiveGroups() {
  const posts = await getAllPosts();
  const years = new Map<number, Post[]>();
  for (const post of posts) {
    const year = post.data.date.getFullYear();
    const list = years.get(year) ?? [];
    list.push(post);
    years.set(year, list);
  }
  return [...years.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([year, list]) => ({
      year,
      posts: list.sort((a, b) => b.data.date.getTime() - a.data.date.getTime()),
    }));
}

export async function getAdjacentPosts(currentId: string) {
  const posts = await getAllPosts();
  const index = posts.findIndex((post) => post.id === currentId);
  return {
    prev: index > 0 ? posts[index - 1] : null,
    next: index >= 0 && index < posts.length - 1 ? posts[index + 1] : null,
  };
}
