import { cleanAuthor, cleanText, json, noDb, readJson, requireDb, type Env } from './_utils';

export const onRequestGet = async ({ env }: { env: Env }) => {
  const db = requireDb(env);
  if (!db) return noDb();
  const { results } = await db
    .prepare(
      `SELECT id, author, title, content, created_at
       FROM moments ORDER BY datetime(created_at) DESC LIMIT 60`,
    )
    .all();
  return json({ items: results ?? [] });
};

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  const db = requireDb(env);
  if (!db) return noDb();

  const body = await readJson(request);
  const author = cleanAuthor(body.author);
  const title = cleanText(body.title, 80);
  const content = cleanText(body.content, 600);
  if (!content) return json({ error: '动态内容不能为空。' }, 400);

  const createdAt = new Date().toISOString();
  await db
    .prepare(`INSERT INTO moments (author, title, content, created_at) VALUES (?, ?, ?, ?)`)
    .bind(author, title || null, content, createdAt)
    .run();
  return json({ ok: true, item: { author, title, content, created_at: createdAt } }, 201);
};
