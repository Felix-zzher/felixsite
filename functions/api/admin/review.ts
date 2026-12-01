import { isAdmin, json, noDb, readJson, requireDb, type Env } from '../_utils';

const ACTIONS = new Set(['approve', 'reject', 'pending']);

export const onRequestGet = async ({ request, env }: { request: Request; env: Env }) => {
  if (!isAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
  const db = requireDb(env);
  if (!db) return noDb();

  const { results } = await db
    .prepare(
      `SELECT id, name, url, avatar, slogan, tags, status, created_at
       FROM friends WHERE status = 'pending' ORDER BY created_at ASC LIMIT 100`,
    )
    .all();
  return json({ items: results ?? [] });
};

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  if (!isAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
  const db = requireDb(env);
  if (!db) return noDb();

  const body = await readJson(request);
  const id = Number(body.id);
  const action = String(body.action ?? '');
  if (!Number.isInteger(id) || id <= 0 || !ACTIONS.has(action)) {
    return json({ error: '参数错误。action 只支持 approve / reject / pending。' }, 400);
  }

  const status = action === 'approve' ? 'approved' : action === 'reject' ? 'rejected' : 'pending';
  await db
    .prepare(`UPDATE friends SET status = ?, updated_at = datetime('now') WHERE id = ?`)
    .bind(status, id)
    .run();
  return json({ ok: true, id, status });
};
