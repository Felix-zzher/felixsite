/* ============================================================
   Backend adapters
   Cloudflare Pages Functions + D1  (/functions/api/*)
   ============================================================ */

type Json = Record<string, unknown>;

interface FriendItem {
  id: number;
  name: string;
  url: string;
  avatar?: string;
  slogan?: string;
  tags?: string;
  updated_at?: string;
}

interface ChatItem {
  id: number;
  author: string;
  content: string;
  avatar?: string;
  created_at: string;
}

interface GuestbookItem {
  id: number;
  author: string;
  content: string;
  created_at: string;
}

interface MomentItem {
  id: number;
  author: string;
  title?: string;
  content: string;
  created_at: string;
}

interface CommentItem {
  id: number;
  author: string;
  content: string;
  created_at: string;
}

const root = document;

function qs<T extends Element = Element>(selector: string, scope: ParentNode = root): T | null {
  return scope.querySelector<T>(selector);
}

function escapeHtml(value: unknown): string {
  return String(value ?? '').replace(/[&<>"']/g, (char) => {
    const map: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return map[char] ?? char;
  });
}

function formatDate(value?: string): string {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value).slice(0, 10);
  return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(
    date.getDate(),
  ).padStart(2, '0')}`;
}

function formatTime(value?: string): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function emptyState(title: string, text: string): string {
  return `<div class="empty-state">
    <div class="empty-state__icon">◇</div>
    <h3>${escapeHtml(title)}</h3>
    <p>${escapeHtml(text)}</p>
  </div>`;
}

async function api<T = Json>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(path, {
    ...options,
    headers: {
      'content-type': 'application/json',
      ...(options.headers ?? {}),
    },
  });
  const data = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) throw new Error(data?.error || `请求失败（${response.status}）`);
  return data;
}

function formStatus(form: HTMLFormElement, message: string, tone: 'ok' | 'error' = 'ok') {
  let node = qs<HTMLElement>('[data-form-status]', form);
  if (!node) {
    node = document.createElement('p');
    node.dataset.formStatus = '';
    node.className = 'form-status';
    form.appendChild(node);
  }
  node.textContent = message;
  node.dataset.tone = tone;
}

function setLoading(form: HTMLFormElement, loading: boolean) {
  const submit = qs<HTMLButtonElement>('button[type="submit"]', form);
  if (submit) {
    submit.disabled = loading;
    submit.dataset.loading = loading ? 'true' : 'false';
  }
}

/* ------------------------------ friends ------------------------------ */
async function loadFriends() {
  const list = qs<HTMLElement>('[data-friends-list]');
  if (!list) return;
  try {
    const data = await api<{ items: FriendItem[] }>('/api/friends');
    if (!data.items?.length) {
      list.innerHTML = emptyState('等待第一位友邻', '友链申请通过后会出现在这里。');
      return;
    }
    list.innerHTML = data.items
      .map((friend) => {
        const tags = String(friend.tags ?? '')
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean);
        return `<article class="panel friend-card">
          <img class="friend-card__avatar" src="${escapeHtml(friend.avatar || '/images/avatar.png')}" alt="${escapeHtml(friend.name)} 的头像" loading="lazy" width="52" height="52" />
          <div class="friend-card__body">
            <div class="friend-card__top">
              <span class="friend-card__name">${escapeHtml(friend.name)}</span>
              <span class="friend-card__en">FRIEND</span>
            </div>
            <p class="friend-card__slogan">${escapeHtml(friend.slogan || '欢迎来访。')}</p>
            <div class="friend-card__meta"><span>UPDATED ${formatDate(friend.updated_at)}</span></div>
            <div class="friend-card__tags">${tags
              .map((tag) => `<span class="tag">#${escapeHtml(tag)}</span>`)
              .join('')}</div>
          </div>
          <a class="friend-card__go" href="${escapeHtml(friend.url)}" target="_blank" rel="noopener noreferrer" aria-label="访问 ${escapeHtml(friend.name)}">
            <span aria-hidden="true">↗</span>
          </a>
        </article>`;
      })
      .join('');
  } catch (error) {
    console.warn('[friends]', error);
    list.innerHTML = emptyState('等待第一位友邻', '友链申请审核通过后会出现在这里。');
  }
}

function initFriendForm() {
  const form = qs<HTMLFormElement>('[data-friend-form]');
  if (!form) return;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setLoading(form, true);
    const data = new FormData(form);
    try {
      await api('/api/friends', {
        method: 'POST',
        body: JSON.stringify({
          name: data.get('name'),
          url: data.get('url'),
          desc: data.get('desc'),
          avatar: data.get('avatar'),
          tags: data.get('tags'),
          website: data.get('website'),
        }),
      });
      form.reset();
      formStatus(form, '申请已提交，等待人工审核。');
    } catch (error) {
      formStatus(form, error instanceof Error ? error.message : '提交失败，请稍后再试。', 'error');
    } finally {
      setLoading(form, false);
    }
  });
}

/* ------------------------------ chat ------------------------------ */
function chatMessageHtml(item: ChatItem, self = false): string {
  return `<div class="chat-msg${self ? ' chat-msg--self' : ''}">
    <img class="chat-msg__avatar" src="${escapeHtml(item.avatar || '/images/avatar.png')}" alt="" loading="lazy" />
    <div class="chat-msg__body">
      <div class="chat-msg__name">${escapeHtml(item.author)} · ${formatTime(item.created_at)}</div>
      <div class="chat-msg__text">${escapeHtml(item.content)}</div>
    </div>
  </div>`;
}

async function loadChat() {
  const log = qs<HTMLElement>('[data-chat-log]');
  if (!log) return;
  try {
    const data = await api<{ items: ChatItem[] }>('/api/chat');
    if (!data.items?.length) {
      log.innerHTML = emptyState('咖啡厅还没有人说话', '坐下点一杯，留下第一句话。');
      return;
    }
    log.innerHTML = data.items.map((item) => chatMessageHtml(item)).join('');
    log.scrollTop = log.scrollHeight;
  } catch (error) {
    console.warn('[chat]', error);
    log.innerHTML = emptyState('咖啡厅正在打扫', '等第一位客人坐下。');
  }
}

function initChatForm() {
  const form = qs<HTMLFormElement>('[data-chat-form]');
  const input = qs<HTMLInputElement>('[data-chat-input]');
  const name = qs<HTMLInputElement>('[data-chat-name]');
  const log = qs<HTMLElement>('[data-chat-log]');
  if (!form || !input || !log) return;

  const savedName = (() => {
    try {
      return localStorage.getItem('felix-chat-name') ?? '';
    } catch {
      return '';
    }
  })();
  if (name && savedName) name.value = savedName;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const content = input.value.trim();
    const author = (name?.value.trim() || '访客').slice(0, 24);
    if (!content) return;
    setLoading(form, true);
    try {
      const data = await api<{ item: ChatItem }>('/api/chat', {
        method: 'POST',
        body: JSON.stringify({ author, content, avatar: '/images/avatar.png' }),
      });
      const empty = qs<HTMLElement>('.empty-state', log);
      if (empty) log.innerHTML = '';
      log.insertAdjacentHTML('beforeend', chatMessageHtml(data.item, true));
      log.scrollTop = log.scrollHeight;
      input.value = '';
      if (name) {
        try {
          localStorage.setItem('felix-chat-name', author);
        } catch {
          /* ignore */
        }
      }
    } catch (error) {
      formStatus(form, error instanceof Error ? error.message : '发送失败', 'error');
    } finally {
      setLoading(form, false);
    }
  });
}

/* ------------------------------ guestbook ------------------------------ */
async function loadGuestbook() {
  const list = qs<HTMLElement>('[data-guestbook-list]');
  if (!list) return;
  try {
    const data = await api<{ items: GuestbookItem[] }>('/api/guestbook');
    if (!data.items?.length) {
      list.innerHTML = emptyState('留言板还是空的', '写下第一条留言吧。');
      return;
    }
    list.innerHTML = data.items
      .map(
        (item) => `<div class="guest-item">
          <div class="guest-item__avatar">${escapeHtml(item.author.slice(0, 1).toUpperCase())}</div>
          <div>
            <div class="guest-item__head">
              <span class="guest-item__name">${escapeHtml(item.author)}</span>
              <span class="guest-item__date">${formatDate(item.created_at)}</span>
            </div>
            <div class="guest-item__text">${escapeHtml(item.content)}</div>
          </div>
        </div>`,
      )
      .join('');
  } catch (error) {
    console.warn('[guestbook]', error);
    list.innerHTML = emptyState('留言板还是空的', '写下第一条留言吧。');
  }
}

function initGuestbookForm() {
  const form = qs<HTMLFormElement>('[data-guestbook-form]');
  if (!form) return;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    setLoading(form, true);
    try {
      await api('/api/guestbook', {
        method: 'POST',
        body: JSON.stringify({ author: data.get('name'), content: data.get('message') }),
      });
      form.reset();
      formStatus(form, '留言已发布。');
      await loadGuestbook();
    } catch (error) {
      formStatus(form, error instanceof Error ? error.message : '留言失败', 'error');
    } finally {
      setLoading(form, false);
    }
  });
}

/* ------------------------------ moments ------------------------------ */
async function loadMoments() {
  const list = qs<HTMLElement>('[data-moment-list]');
  if (!list) return;
  try {
    const data = await api<{ items: MomentItem[] }>('/api/moments');
    if (!data.items?.length) {
      list.innerHTML = emptyState('还没有动态', '这里会显示真实发布的朋友圈动态。');
      return;
    }
    list.innerHTML = data.items
      .map(
        (item) => `<article class="panel moment">
          <img class="moment__avatar" src="/images/avatar.png" alt="" loading="lazy" width="38" height="38" />
          <div class="moment__body">
            <div class="moment__head">
              <span class="moment__author">${escapeHtml(item.author)}</span>
              <span class="moment__source moment__source--self">POST</span>
              <span class="moment__date">${formatDate(item.created_at)}</span>
            </div>
            ${item.title ? `<h2 class="moment__title">${escapeHtml(item.title)}</h2>` : ''}
            <p class="moment__text">${escapeHtml(item.content)}</p>
          </div>
        </article>`,
      )
      .join('');
  } catch (error) {
    console.warn('[moments]', error);
    list.innerHTML = emptyState('还没有动态', '这里会显示真实发布的动态。');
  }
}

function initMomentForm() {
  const form = qs<HTMLFormElement>('[data-moment-form]');
  if (!form) return;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const content = String(data.get('content') ?? '').trim();
    if (!content) return;
    setLoading(form, true);
    try {
      await api('/api/moments', {
        method: 'POST',
        body: JSON.stringify({
          author: data.get('author'),
          title: data.get('title'),
          content,
        }),
      });
      form.reset();
      formStatus(form, '动态已发布。');
      await loadMoments();
    } catch (error) {
      formStatus(form, error instanceof Error ? error.message : '发布失败', 'error');
    } finally {
      setLoading(form, false);
    }
  });
}

/* ------------------------------ comments ------------------------------ */
async function loadComments() {
  const form = qs<HTMLFormElement>('[data-comment-form]');
  const list = qs<HTMLElement>('[data-comment-list]');
  if (!form || !list) return;
  const slug = form.dataset.postId ?? '';
  try {
    const data = await api<{ items: CommentItem[] }>(`/api/comments?slug=${encodeURIComponent(slug)}`);
    if (!data.items?.length) {
      list.innerHTML = emptyState('还没有评论', '说点什么吧。');
      return;
    }
    list.innerHTML = data.items
      .map(
        (item) => `<div class="comment">
          <div class="guest-item__avatar">${escapeHtml(item.author.slice(0, 1).toUpperCase())}</div>
          <div>
            <div class="comment__name">${escapeHtml(item.author)}<span class="comment__date">${formatDate(item.created_at)}</span></div>
            <div class="comment__text">${escapeHtml(item.content)}</div>
          </div>
        </div>`,
      )
      .join('');
  } catch (error) {
    console.warn('[comments]', error);
    list.innerHTML = emptyState('还没有评论', '说点什么吧。');
  }
}

function initCommentForm() {
  const form = qs<HTMLFormElement>('[data-comment-form]');
  if (!form) return;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    setLoading(form, true);
    try {
      await api('/api/comments', {
        method: 'POST',
        body: JSON.stringify({
          slug: form.dataset.postId,
          author: data.get('name'),
          content: data.get('text'),
        }),
      });
      form.reset();
      formStatus(form, '评论已发布。');
      await loadComments();
    } catch (error) {
      formStatus(form, error instanceof Error ? error.message : '评论失败', 'error');
    } finally {
      setLoading(form, false);
    }
  });
}

export function initBackend() {
  void loadFriends();
  initFriendForm();
  void loadChat();
  initChatForm();
  void loadGuestbook();
  initGuestbookForm();
  void loadMoments();
  initMomentForm();
  void loadComments();
  initCommentForm();
}
