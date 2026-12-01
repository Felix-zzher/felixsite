import { cleanAuthor, cleanText, json, noDb, readJson, requireDb, type Env } from './_utils';

function safeSlug(value: unknown): string {
  return cleanText(value, 120).replace(/[^a-zA-Z0-9/_-]/g, '');
}

export const onRequestGet = async ({ request, env }: { request: Request; env: Env }) => {
  const db = requireDb(env);
  if (!db) return noDb();
  const slug = safeSlug(new URL(request.url).searchParams.get('slug'));
  if (!slug) return json({ items: [] });

  const { results } = await db
    .prepare(
      `SELECT id, author, content, created_at
       FROM comments WHERE post_slug = ? ORDER BY datetime(created_at) ASC LIMIT 100`,
    )
    .bind(slug)
    .all();
  return json({ items: results ?? [] });
};

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  const db = requireDb(env);
  if (!db) return noDb();

  const body = await readJson(request);
  const slug = safeSlug(body.slug);
  const author = cleanAuthor(body.author);
  const content = cleanText(body.content, 500);
  if (!slug || !content) return json({ error: '缺少文章标识或评论内容。' }, 400);

  const createdAt = new Date().toISOString();
  await db
    .prepare(`INSERT INTO comments (post_slug, author, content, created_at) VALUES (?, ?, ?, ?)`)
    .bind(slug, author, content, createdAt)
    .run();
  return json({ ok: true, item: { author, content, created_at: createdAt } }, 201);
};
