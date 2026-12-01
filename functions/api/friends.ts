import {
  cleanText,
  isHttpUrl,
  json,
  noDb,
  readJson,
  requireDb,
  type Env,
} from './_utils';

const SELECT_FIELDS = 'id, name, url, avatar, slogan, tags, updated_at';

export const onRequestGet = async ({ env }: { env: Env }) => {
  const db = requireDb(env);
  if (!db) return noDb();
  const { results } = await db
    .prepare(`SELECT ${SELECT_FIELDS} FROM friends WHERE status = 'approved' ORDER BY created_at DESC LIMIT 60`)
    .all();
  return json({ items: results ?? [] });
};

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  const db = requireDb(env);
  if (!db) return noDb();

  const body = await readJson(request);
  // Honeypot: bots fill hidden fields.
  if (body.website) return json({ ok: true });

  const name = cleanText(body.name, 40);
  const url = cleanText(body.url, 240);
  const slogan = cleanText(body.desc ?? body.slogan, 100);
  const avatar = cleanText(body.avatar, 240);
  const tags = cleanText(body.tags, 80);

  if (!name || !url) return json({ error: '站点名称和地址不能为空。' }, 400);
  if (!isHttpUrl(url)) return json({ error: '站点地址必须是 http/https 链接。' }, 400);
  if (avatar && !isHttpUrl(avatar) && !avatar.startsWith('/')) {
    return json({ error: '头像地址必须是 http/https 链接或站内路径。' }, 400);
  }

  await db
    .prepare(
      `INSERT INTO friends (name, url, avatar, slogan, tags, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, 'pending', datetime('now'), datetime('now'))`,
    )
    .bind(name, url, avatar || null, slogan || null, tags || null)
    .run();

  return json({ ok: true, pending: true }, 201);
};
