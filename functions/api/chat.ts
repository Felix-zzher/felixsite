import { cleanAuthor, cleanText, json, noDb, readJson, requireDb, type Env } from './_utils';

export const onRequestGet = async ({ env }: { env: Env }) => {
  const db = requireDb(env);
  if (!db) return noDb();
  const { results } = await db
    .prepare(
      `SELECT id, author, content, avatar, created_at
       FROM chat_messages ORDER BY datetime(created_at) DESC LIMIT 80`,
    )
    .all();
  return json({ items: (results ?? []).reverse() });
};

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  const db = requireDb(env);
  if (!db) return noDb();

  const body = await readJson(request);
  const author = cleanAuthor(body.author);
  const content = cleanText(body.content, 500);
  const avatar = cleanText(body.avatar, 240) || '/images/avatar.png';

  if (!content) return json({ error: '消息不能为空。' }, 400);

  const createdAt = new Date().toISOString();
  const result = await db
    .prepare(
      `INSERT INTO chat_messages (author, content, avatar, created_at)
       VALUES (?, ?, ?, ?)`,
    )
    .bind(author, content, avatar.startsWith('/') || avatar.startsWith('https://') ? avatar : '/images/avatar.png', createdAt)
    .run();

  return json(
    {
      item: {
        id: result.meta?.last_row_id ?? 0,
        author,
        content,
        avatar,
        created_at: createdAt,
      },
    },
    201,
  );
};
