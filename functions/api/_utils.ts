export interface Env {
  DB?: any;
  ADMIN_TOKEN?: string;
}

export function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

export function cleanText(value: unknown, max: number): string {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .trim()
    .slice(0, max);
}

export function cleanAuthor(value: unknown): string {
  const author = cleanText(value, 24).replace(/[<>]/g, '');
  return author || '访客';
}

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export async function readJson(request: Request): Promise<Record<string, unknown>> {
  if (!request.headers.get('content-type')?.includes('application/json')) return {};
  try {
    return (await request.json()) as Record<string, unknown>;
  } catch {
    return {};
  }
}

export function requireDb(env: Env): any | null {
  return env.DB ?? null;
}

export function isAdmin(request: Request, env: Env): boolean {
  const token = env.ADMIN_TOKEN;
  if (!token) return false;
  const header = request.headers.get('authorization') ?? '';
  return header === `Bearer ${token}`;
}

export const noDb = () =>
  json(
    {
      error: '后端尚未连接：请在 Cloudflare Pages 中绑定 D1 数据库，变量名为 DB。',
    },
    503,
  );

export const notFound = () => json({ error: 'Not found' }, 404);
