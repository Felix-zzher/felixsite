/* ============================================================
   Felix · Rhodes Island Archive
   Client-side interactions
   ============================================================ */

export {};

interface SearchEntry {
  title: string;
  description: string;
  category: string;
  tags: string[];
  date: string;
  url: string;
  cover: string;
}

declare global {
  interface Window {
    __SEARCH_INDEX__?: SearchEntry[];
    __SITE_SINCE__?: string;
  }
}

const qs = <T extends Element = Element>(selector: string, root: ParentNode = document) =>
  root.querySelector<T>(selector);
const qsa = <T extends Element = Element>(selector: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(selector));

const root = document.documentElement;
const body = document.body;

function safeGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function safeSet(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
}

/* ------------------------------ theme ------------------------------ */
function setTheme(theme: 'dark' | 'light') {
  root.dataset.theme = theme;
  safeSet('felix-theme', theme);
  const meta = qs<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'dark' ? '#080a0b' : '#ece8de';
  syncSettingUI();
}

function syncSettingUI() {
  qsa<HTMLButtonElement>('[data-setting="theme"] button').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.value === root.dataset.theme);
  });
  qsa<HTMLButtonElement>('[data-setting="accent"] .swatch').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.value === root.dataset.accent);
  });
  qsa<HTMLButtonElement>('[data-setting="cards"] button').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.value === root.dataset.cards);
  });
  const motion = qs<HTMLButtonElement>('[data-setting="motion"]');
  motion?.classList.toggle('is-on', root.dataset.motion !== 'off');
  const particles = qs<HTMLButtonElement>('[data-setting="particles"]');
  particles?.classList.toggle('is-on', root.dataset.particles !== 'off');
  const wallpaper = qs<HTMLButtonElement>('[data-setting="wallpaper"]');
  wallpaper?.classList.toggle('is-on', root.dataset.wallpaper !== 'off');
}

function initTheme() {
  qsa<HTMLElement>('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
    });
  });

  qsa<HTMLButtonElement>('[data-setting="theme"] button').forEach((btn) => {
    btn.addEventListener('click', () => setTheme(btn.dataset.value === 'light' ? 'light' : 'dark'));
  });

  qsa<HTMLButtonElement>('[data-setting="accent"] .swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.dataset.accent = btn.dataset.value ?? 'amber';
      safeSet('felix-accent', root.dataset.accent);
      syncSettingUI();
      window.dispatchEvent(new CustomEvent('felix:accent'));
    });
  });

  qsa<HTMLButtonElement>('[data-setting="cards"] button').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.dataset.cards = btn.dataset.value ?? 'soft';
      safeSet('felix-cards', root.dataset.cards);
      syncSettingUI();
    });
  });

  const toggles: Record<string, { attr: string; key: string; invert?: boolean }> = {
    motion: { attr: 'motion', key: 'felix-motion' },
    particles: { attr: 'particles', key: 'felix-particles' },
    wallpaper: { attr: 'wallpaper', key: 'felix-wallpaper' },
  };
  Object.entries(toggles).forEach(([name, config]) => {
    const btn = qs<HTMLButtonElement>(`[data-setting="${name}"]`);
    btn?.addEventListener('click', () => {
      const isOn = root.dataset[config.attr] !== 'off';
      const next = isOn ? 'off' : 'on';
      root.dataset[config.attr] = next;
      safeSet(config.key, next);
      syncSettingUI();
      if (name === 'particles') window.dispatchEvent(new CustomEvent('felix:particles'));
    });
  });

  qs<HTMLButtonElement>('[data-settings-reset]')?.addEventListener('click', () => {
    ['felix-theme', 'felix-accent', 'felix-cards', 'felix-motion', 'felix-particles', 'felix-wallpaper'].forEach((key) => {
      try {
        localStorage.removeItem(key);
      } catch {
        /* ignore */
      }
    });
    root.dataset.theme = 'dark';
    root.dataset.accent = 'amber';
    root.dataset.cards = 'soft';
    root.dataset.motion = 'on';
    root.dataset.particles = 'on';
    root.dataset.wallpaper = 'on';
    syncSettingUI();
    showToast('已恢复默认外观');
    window.dispatchEvent(new CustomEvent('felix:particles'));
  });

  syncSettingUI();
}

/* ------------------------------ toast ------------------------------ */
let toastTimer: number | undefined;
function showToast(message: string) {
  const toast = qs<HTMLElement>('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 1800);
}

async function copyText(text: string, label = '内容') {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label}已复制`);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(`${label}已复制`);
    } catch {
      showToast('复制失败，请手动选择');
    }
    ta.remove();
  }
}

function initCopy() {
  qsa<HTMLElement>('[data-copy]').forEach((el) => {
    el.addEventListener('click', () => {
      const value = el.dataset.copy;
      if (value) {
        const label =
          (el.getAttribute('aria-label') ?? '').replace('复制', '').replace(/\s+/g, '').trim() || '内容';
        void copyText(value, label);
      }
    });
  });
}

/* ------------------------------ panels ------------------------------ */
const PANELS = ['search', 'music', 'settings'];

function closePanels(except?: string) {
  PANELS.forEach((name) => {
    if (name === except) return;
    const panel = qs<HTMLElement>(`#${name}-panel`);
    if (panel) {
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
    }
  });
}

function openPanel(name: string) {
  closePanels(name);
  const panel = qs<HTMLElement>(`#${name}-panel`);
  if (!panel) return;
  panel.classList.add('is-open');
  panel.setAttribute('aria-hidden', 'false');
  if (name === 'search') {
    window.setTimeout(() => qs<HTMLInputElement>('#search-input')?.focus(), 80);
  }
}

function initPanels() {
  qsa<HTMLElement>('[data-open-panel]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      qs<HTMLElement>('#nav-drawer')?.classList.remove('is-open');
      qs<HTMLElement>('[data-drawer-overlay]')?.classList.remove('is-open');
      body.classList.remove('is-locked');
      openPanel(btn.dataset.openPanel ?? '');
    });
  });
  qsa<HTMLElement>('[data-close-panel]').forEach((btn) => {
    btn.addEventListener('click', () => closePanels());
  });
  document.addEventListener('click', (event) => {
    const target = event.target as Element;
    if (target.closest('.float-panel') || target.closest('[data-open-panel]')) return;
    closePanels();
  });
}

/* ------------------------------ navigation ------------------------------ */
let navCloseTimer: number | undefined;

function cancelNavClose() {
  window.clearTimeout(navCloseTimer);
  navCloseTimer = undefined;
}

function closeNavMenus(except?: Element) {
  cancelNavClose();
  qsa<HTMLElement>('[data-nav-item].is-open').forEach((item) => {
    if (item === except) return;
    item.classList.remove('is-open');
    item.querySelector<HTMLElement>('[data-nav-trigger]')?.setAttribute('aria-expanded', 'false');
  });
}

function initNav() {
  qsa<HTMLElement>('[data-nav-item]').forEach((item) => {
    const trigger = item.querySelector<HTMLButtonElement>('[data-nav-trigger]');
    if (!trigger) return;

    const open = () => {
      cancelNavClose();
      closeNavMenus(item);
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    };
    const scheduleClose = () => {
      cancelNavClose();
      navCloseTimer = window.setTimeout(() => {
        item.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
      }, 240);
    };

    trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      cancelNavClose();
      const isOpen = item.classList.contains('is-open');
      closeNavMenus(item);
      item.classList.toggle('is-open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
    });

    if (window.matchMedia('(hover: hover)').matches) {
      item.addEventListener('mouseenter', open);
      item.addEventListener('mouseleave', scheduleClose);

      // 菜单本身也监听，鼠标从按钮移到菜单内部时保持展开
      const menu = item.querySelector<HTMLElement>('[data-nav-menu]');
      menu?.addEventListener('mouseenter', cancelNavClose);
      menu?.addEventListener('mouseleave', scheduleClose);
    }
  });
  document.addEventListener('click', (event) => {
    if (!(event.target as Element).closest('[data-nav-item]')) closeNavMenus();
  });
}

function initDrawer() {
  const drawer = qs<HTMLElement>('#nav-drawer');
  const overlay = qs<HTMLElement>('[data-drawer-overlay]');
  const openBtn = qs<HTMLElement>('[data-drawer-open]');
  if (!drawer) return;
  const open = () => {
    drawer.classList.add('is-open');
    overlay?.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    openBtn?.setAttribute('aria-expanded', 'true');
    body.classList.add('is-locked');
  };
  const close = () => {
    drawer.classList.remove('is-open');
    overlay?.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    openBtn?.setAttribute('aria-expanded', 'false');
    body.classList.remove('is-locked');
  };
  openBtn?.addEventListener('click', open);
  qsa<HTMLElement>('[data-drawer-close]').forEach((btn) => btn.addEventListener('click', close));
  overlay?.addEventListener('click', close);
  qsa<HTMLAnchorElement>('#nav-drawer a').forEach((link) => link.addEventListener('click', close));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1023) close();
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
}

/* ------------------------------ search ------------------------------ */
function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const map: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[char] ?? char;
  });
}

function initSearch() {
  const input = qs<HTMLInputElement>('#search-input');
  const results = qs<HTMLElement>('#search-results');
  if (!input || !results) return;
  const data = window.__SEARCH_INDEX__ ?? [];
  let selected = -1;
  let current: SearchEntry[] = [];

  const render = (query: string) => {
    const q = query.trim().toLowerCase();
    if (!q) {
      current = data.slice(0, 5);
    } else {
      current = data
        .filter((item) => {
          const haystack = `${item.title} ${item.description} ${item.category} ${item.tags.join(' ')}`.toLowerCase();
          return haystack.includes(q);
        })
        .slice(0, 8);
    }
    selected = -1;
    if (current.length === 0) {
      results.innerHTML = `<div class="search-empty">没有找到匹配结果 / NO MATCH</div>`;
      return;
    }
    results.innerHTML = current
      .map(
        (item, index) => `
      <a class="search-result" href="${item.url}" data-search-index="${index}">
        <img class="search-result__cover" src="${item.cover}" alt="" loading="lazy" />
        <span class="search-result__body">
          <span class="search-result__title">${escapeHtml(item.title)}</span>
          <span class="search-result__meta">${escapeHtml(item.category)} · ${item.date} · ${escapeHtml(item.tags.slice(0, 2).join(' / '))}</span>
        </span>
      </a>`,
      )
      .join('');
  };

  input.addEventListener('input', () => render(input.value));
  input.addEventListener('keydown', (event) => {
    const nodes = qsa<HTMLElement>('.search-result', results);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      selected = Math.min(selected + 1, nodes.length - 1);
      nodes.forEach((n, i) => n.classList.toggle('is-selected', i === selected));
      nodes[selected]?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      selected = Math.max(selected - 1, 0);
      nodes.forEach((n, i) => n.classList.toggle('is-selected', i === selected));
      nodes[selected]?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'Enter' && selected >= 0) {
      event.preventDefault();
      nodes[selected]?.click();
    }
  });

  render('');
  window.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openPanel('search');
    }
  });
}

/* ------------------------------ music ------------------------------ */
function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function initMusic() {
  const audio = qs<HTMLAudioElement>('#global-audio');
  if (!audio) return;
  audio.volume = 0.62;
  audio.loop = true;

  const updateUI = () => {
    const playing = !audio.paused;
    body.classList.toggle('is-playing', playing);
    qsa<HTMLElement>('[data-music-toggle]').forEach((btn) => {
      btn.setAttribute('aria-label', playing ? '暂停' : '播放');
      btn.classList.toggle('is-playing', playing);
    });
    qsa<HTMLElement>('[data-music-cover]').forEach((cover) => cover.classList.toggle('is-spinning', playing));
    qs<HTMLElement>('#nav-music-btn')?.classList.toggle('is-playing', playing);
  };

  const updateTime = () => {
    const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
    qsa<HTMLElement>('[data-music-current]').forEach((el) => (el.textContent = formatTime(audio.currentTime)));
    qsa<HTMLElement>('[data-music-duration]').forEach((el) => (el.textContent = formatTime(duration)));
    qsa<HTMLInputElement>('[data-music-seek]').forEach((el) => {
      if (document.activeElement !== el) el.value = String(duration ? (audio.currentTime / duration) * 1000 : 0);
    });
    qsa<HTMLElement>('[data-music-bar] i').forEach((el) => {
      el.style.width = `${duration ? (audio.currentTime / duration) * 100 : 0}%`;
    });
  };

  qsa<HTMLElement>('[data-music-toggle]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (audio.paused) {
        try {
          await audio.play();
          showToast(`正在播放 · ${audio.dataset.trackTitle ?? '背景音乐'}`);
        } catch {
          showToast('浏览器阻止了自动播放，请再点击一次');
        }
      } else {
        audio.pause();
      }
      updateUI();
    });
  });

  qsa<HTMLInputElement>('[data-music-seek]').forEach((range) => {
    range.addEventListener('input', () => {
      if (Number.isFinite(audio.duration)) {
        audio.currentTime = (Number(range.value) / 1000) * audio.duration;
      }
    });
  });

  qsa<HTMLElement>('[data-music-bar]').forEach((bar) => {
    bar.addEventListener('click', (event) => {
      const rect = bar.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      if (Number.isFinite(audio.duration)) audio.currentTime = ratio * audio.duration;
    });
  });

  qsa<HTMLInputElement>('[data-music-volume]').forEach((range) => {
    range.addEventListener('input', () => {
      audio.volume = Number(range.value) / 100;
      audio.muted = audio.volume === 0;
    });
  });

  qs<HTMLElement>('[data-music-mute]')?.addEventListener('click', () => {
    audio.muted = !audio.muted;
    showToast(audio.muted ? '已静音' : '已取消静音');
  });

  qs<HTMLElement>('[data-music-loop]')?.addEventListener('click', (event) => {
    audio.loop = !audio.loop;
    (event.currentTarget as HTMLElement).classList.toggle('is-active', audio.loop);
    showToast(audio.loop ? '单曲循环开启' : '单曲循环关闭');
  });

  audio.addEventListener('play', updateUI);
  audio.addEventListener('pause', updateUI);
  audio.addEventListener('timeupdate', updateTime);
  audio.addEventListener('loadedmetadata', updateTime);
  audio.addEventListener('ended', updateUI);
  updateUI();
  updateTime();
}

/* ------------------------------ scroll ------------------------------ */
function initScroll() {
  const nav = qs<HTMLElement>('#site-nav');
  const progress = qs<HTMLElement>('#nav-progress');
  const ring = qs<SVGCircleElement>('[data-scroll-ring]');
  const percent = qs<HTMLElement>('[data-scroll-percent]');
  const toTop = qs<HTMLElement>('[data-to-top]');
  const circumference = 2 * Math.PI * 17;

  const update = () => {
    const scrollTop = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = height > 0 ? Math.min(1, Math.max(0, scrollTop / height)) : 0;
    nav?.classList.toggle('is-scrolled', scrollTop > 20);
    if (progress) progress.style.width = `${ratio * 100}%`;
    if (ring) {
      ring.setAttribute('stroke-dasharray', String(circumference));
      ring.setAttribute('stroke-dashoffset', String(circumference * (1 - ratio)));
    }
    if (percent) percent.textContent = `${Math.round(ratio * 100)}%`;
    toTop?.classList.toggle('is-visible', scrollTop > 420);
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  qsa<HTMLElement>('[data-scroll-top], [data-to-top]').forEach((btn) => {
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  });
}

/* ------------------------------ side rails ------------------------------ */
function initRails() {
  const rails = qsa<HTMLElement>('.rail__sticky');
  if (rails.length === 0) return;

  const update = () => {
    const navHeight = qs<HTMLElement>('#site-nav')?.getBoundingClientRect().height ?? 64;
    const available = window.innerHeight - navHeight - 90;
    rails.forEach((rail) => {
      // 先回到自然高度再测量；只有完整放得下才启用 sticky，
      // 否则侧栏保持随页面滚动，避免内容被裁切。
      rail.classList.remove('is-sticky');
      if (rail.scrollHeight <= available) rail.classList.add('is-sticky');
    });
  };

  update();
  window.addEventListener('load', update);
  window.addEventListener('resize', update);
  window.setTimeout(update, 600);
}

/* ------------------------------ reveal + counters ------------------------------ */
function initReveal() {
  const items = qsa<HTMLElement>('.reveal');
  if (items.length === 0) return;
  if (!('IntersectionObserver' in window) || root.dataset.motion === 'off') {
    items.forEach((item) => item.classList.add('is-in'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );
  items.forEach((item) => observer.observe(item));
}

function animateCount(el: HTMLElement, target: number) {
  if (root.dataset.motion === 'off') {
    el.textContent = target.toLocaleString('en-US');
    return;
  }
  const duration = 1200;
  const start = performance.now();
  const from = 0;
  const tick = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(from + (target - from) * eased).toLocaleString('en-US');
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function initCounters() {
  const items = qsa<HTMLElement>('[data-count]');
  if (items.length === 0) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => animateCount(el, Number(el.dataset.count ?? 0)));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target as HTMLElement, Number((entry.target as HTMLElement).dataset.count ?? 0));
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 },
  );
  items.forEach((el) => observer.observe(el));
}

/* ------------------------------ greeting / calendar / uptime ------------------------------ */
function initGreeting() {
  const cards = qsa<HTMLElement>('[data-greeting]');
  if (cards.length === 0) return;

  const periods = [
    { id: 'late-night', from: 0, to: 6, text: '夜深了，早点休息。' },
    { id: 'morning', from: 6, to: 9, text: '早上好，新的一天。' },
    { id: 'forenoon', from: 9, to: 12, text: '上午好，保持专注。' },
    { id: 'noon', from: 12, to: 14, text: '中午好，记得午休。' },
    { id: 'afternoon', from: 14, to: 18, text: '下午好，继续推进。' },
    { id: 'evening', from: 18, to: 24, text: '晚上好，放松一下。' },
  ];
  const weekdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const update = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const period = periods.find((item) => now.getHours() >= item.from && now.getHours() < item.to) ?? periods[0];
    cards.forEach((card) => {
      const clock = qs<HTMLElement>('[data-clock]', card);
      const dateEl = qs<HTMLElement>('[data-date]', card);
      const msg = qs<HTMLElement>('[data-greeting-msg]', card);
      if (clock) clock.innerHTML = `${hh}:${mm}<small>+08</small>`;
      if (dateEl) {
        dateEl.innerHTML = `<b>${String(now.getDate()).padStart(2, '0')}</b><br />${weekdays[now.getDay()]} / ${String(
          now.getMonth() + 1,
        ).padStart(2, '0')}`;
      }
      if (msg) msg.textContent = period.text;
      qsa<HTMLElement>('[data-periods]', card).forEach((el) => {
        el.dataset.active = String((el.dataset.periods ?? '').split(' ').includes(period.id));
      });
    });
  };
  update();
  window.setInterval(update, 30000);
}

function initCalendar() {
  const calendars = qsa<HTMLElement>('[data-calendar]');
  if (calendars.length === 0) return;
  const today = new Date();

  calendars.forEach((calendar) => {
    const grid = qs<HTMLElement>('[data-cal-grid]', calendar);
    if (!grid) return;
    let postDays: string[] = [];
    try {
      postDays = JSON.parse(calendar.dataset.postDays ?? '[]');
    } catch {
      postDays = [];
    }
    let view = new Date(today.getFullYear(), today.getMonth(), 1);

    const render = () => {
      const year = view.getFullYear();
      const month = view.getMonth();
      const first = new Date(year, month, 1);
      const start = first.getDay();
      const days = new Date(year, month + 1, 0).getDate();
      const prevDays = new Date(year, month, 0).getDate();
      const monthEl = qs<HTMLElement>('[data-cal-month]', calendar);
      if (monthEl) monthEl.textContent = `${year} / ${String(month + 1).padStart(2, '0')}`;

      let html = ['日', '一', '二', '三', '四', '五', '六']
        .map((d) => `<div class="calendar__dow">${d}</div>`)
        .join('');

      for (let i = 0; i < start; i += 1) {
        html += `<div class="calendar__day is-muted">${prevDays - start + i + 1}</div>`;
      }
      for (let day = 1; day <= days; day += 1) {
        const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
        const key = `${year}-${month + 1}-${day}`;
        const hasPost = postDays.includes(key);
        html += `<div class="calendar__day${isToday ? ' is-today' : ''}${hasPost ? ' has-post' : ''}" title="${
          hasPost ? '这一天有记录更新' : ''
        }">${day}</div>`;
      }
      const total = start + days;
      const next = (7 - (total % 7)) % 7;
      for (let i = 1; i <= next; i += 1) html += `<div class="calendar__day is-muted">${i}</div>`;
      grid.innerHTML = html;
    };

    qs<HTMLElement>('[data-cal-prev]', calendar)?.addEventListener('click', () => {
      view = new Date(view.getFullYear(), view.getMonth() - 1, 1);
      render();
    });
    qs<HTMLElement>('[data-cal-next]', calendar)?.addEventListener('click', () => {
      view = new Date(view.getFullYear(), view.getMonth() + 1, 1);
      render();
    });
    render();
  });
}

function initUptime() {
  const since = new Date(`${window.__SITE_SINCE__ ?? '2026-07-08'}T00:00:00+08:00`).getTime();
  const days = Math.max(1, Math.ceil((Date.now() - since) / 86400000));
  qsa<HTMLElement>('[data-footer-uptime]').forEach((el) => {
    el.textContent = `本站已运行 ${days.toLocaleString('en-US')} 天`;
  });
  qsa<HTMLElement>('[data-uptime-label]').forEach((el) => {
    el.textContent = `DAY ${days}`;
  });
}

/* ------------------------------ category + pagination ------------------------------ */
function initViewToggle() {
  const list = qs<HTMLElement>('#post-list');
  const buttons = qsa<HTMLElement>('[data-view]');
  if (!list || buttons.length === 0) return;
  const saved = safeGet('felix-view');
  const setView = (view: string, persist = true) => {
    list.classList.toggle('post-list--grid', view === 'grid');
    buttons.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.view === view));
    if (persist) safeSet('felix-view', view);
  };
  setView(saved === 'list' ? 'list' : 'grid', false);
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => setView(btn.dataset.view === 'list' ? 'list' : 'grid'));
  });
}

function initPostList() {
  const list = qs<HTMLElement>('#post-list');
  if (!list) return;
  const items = qsa<HTMLElement>('[data-post-item]', list);
  const pagination = qs<HTMLElement>('[data-pagination]');
  const pageSize = Number(pagination?.dataset.pageSize ?? 6);
  const params = new URLSearchParams(window.location.search);
  const activeCategory = params.get('category') ?? '';
  const query = (params.get('q') ?? '').toLowerCase();
  let page = Math.max(1, Number(params.get('page') ?? 1) || 1);

  const filtered = items.filter((item) => {
    const catOk = !activeCategory || item.dataset.category === activeCategory;
    const haystack = `${item.dataset.title ?? ''} ${item.dataset.tags ?? ''} ${item.dataset.category ?? ''}`.toLowerCase();
    const queryOk = !query || haystack.includes(query);
    return catOk && queryOk;
  });

  qsa<HTMLElement>('[data-cat-filter]').forEach((pill) => {
    pill.classList.toggle('is-active', (pill.dataset.catFilter ?? '') === activeCategory);
  });

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  page = Math.min(page, pages);

  const renderPage = () => {
    items.forEach((item) => item.classList.add('post-card--hidden'));
    filtered.slice((page - 1) * pageSize, page * pageSize).forEach((item) => item.classList.remove('post-card--hidden'));
    if (!pagination) return;
    qsa<HTMLElement>('[data-page]', pagination).forEach((btn) => {
      const num = Number(btn.dataset.page);
      btn.classList.toggle('is-active', num === page);
      btn.hidden = num > pages;
    });
    const prev = qs<HTMLButtonElement>('[data-page-prev]', pagination);
    const next = qs<HTMLButtonElement>('[data-page-next]', pagination);
    if (prev) prev.disabled = page <= 1;
    if (next) next.disabled = page >= pages;
    const info = qs<HTMLElement>('.page-info', pagination);
    if (info) info.textContent = `PAGE ${String(page).padStart(2, '0')} / ${String(pages).padStart(2, '0')}`;
  };

  const goTo = (nextPage: number) => {
    page = Math.min(pages, Math.max(1, nextPage));
    renderPage();
    const url = new URL(window.location.href);
    if (page === 1) url.searchParams.delete('page');
    else url.searchParams.set('page', String(page));
    window.history.replaceState({}, '', url);
    window.scrollTo({ top: (list.getBoundingClientRect().top + window.scrollY) - 150, behavior: 'smooth' });
  };

  qsa<HTMLElement>('[data-page]', pagination ?? document).forEach((btn) => {
    btn.addEventListener('click', () => goTo(Number(btn.dataset.page)));
  });
  qs<HTMLElement>('[data-page-prev]', pagination ?? document)?.addEventListener('click', () => goTo(page - 1));
  qs<HTMLElement>('[data-page-next]', pagination ?? document)?.addEventListener('click', () => goTo(page + 1));

  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = `<div class="empty-state__icon">×</div><h3>没有找到匹配的记录</h3><p>试试其他分类，或回到全部记录。</p>`;
    list.after(empty);
  }

  renderPage();
}

/* ------------------------------ particles ------------------------------ */
function initParticles() {
  const canvas = qs<HTMLCanvasElement>('#particle-field');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let raf = 0;
  let accent = getComputedStyle(root).getPropertyValue('--accent').trim() || '#f5c451';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  type Particle = { x: number; y: number; vx: number; vy: number; r: number; alpha: number; pulse: number };
  let particles: Particle[] = [];

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(70, Math.round((width * height) / 26000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -0.08 - Math.random() * 0.2,
      r: 0.5 + Math.random() * 1.5,
      alpha: 0.12 + Math.random() * 0.4,
      pulse: Math.random() * Math.PI * 2,
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.pulse += 0.012;
      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      const alpha = p.alpha * (0.65 + Math.sin(p.pulse) * 0.35);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.globalAlpha = alpha;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(draw);
  };

  const stop = () => cancelAnimationFrame(raf);
  const start = () => {
    stop();
    if (root.dataset.particles === 'off' || reduce) {
      ctx.clearRect(0, 0, width, height);
      return;
    }
    resize();
    draw();
  };

  window.addEventListener('resize', resize);
  window.addEventListener('felix:particles', start);
  window.addEventListener('felix:accent', () => {
    accent = getComputedStyle(root).getPropertyValue('--accent').trim() || '#f5c451';
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });
  start();
}

/* ------------------------------ lightbox / gallery ------------------------------ */
function initGallery() {
  const lightbox = qs<HTMLElement>('[data-lightbox]');
  const image = qs<HTMLImageElement>('[data-lightbox-image]');
  const caption = qs<HTMLElement>('[data-lightbox-caption]');
  if (lightbox && image) {
    qsa<HTMLElement>('[data-lightbox-src]').forEach((btn) => {
      btn.addEventListener('click', () => {
        image.src = btn.dataset.lightboxSrc ?? '';
        image.alt = btn.dataset.lightboxTitle ?? '';
        if (caption) caption.textContent = btn.dataset.lightboxTitle ?? '';
        lightbox.classList.add('is-open');
        body.classList.add('is-locked');
      });
    });
    const close = () => {
      lightbox.classList.remove('is-open');
      body.classList.remove('is-locked');
    };
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox || (event.target as Element).closest('[data-lightbox-close]')) close();
    });
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') close();
    });
  }

  const filters = qsa<HTMLElement>('[data-gallery-filter]');
  if (filters.length === 0) return;
  const items = qsa<HTMLElement>('[data-gallery-item]');
  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.galleryFilter ?? 'all';
      filters.forEach((b) => b.classList.toggle('is-active', b === btn));
      items.forEach((item) => {
        item.classList.toggle('gallery-item--hidden', group !== 'all' && item.dataset.group !== group);
      });
    });
  });
}

/* ------------------------------ chat / guestbook / moments ------------------------------ */
function initChat() {
  const form = qs<HTMLFormElement>('[data-chat-form]');
  const log = qs<HTMLElement>('[data-chat-log]');
  const input = qs<HTMLInputElement>('[data-chat-input]');
  if (!form || !log || !input) return;

  const storageKey = 'felix-chat-log';
  const base = [
    { name: '阿米娅', self: false, text: '博士，欢迎回来。今天也辛苦了。', avatar: '/images/q_amiya.png', time: '20:42' },
    { name: 'Felix', self: true, text: '晚上好。刚把新的主页部署上去，来看看？', avatar: '/images/avatar.png', time: '20:44' },
    { name: 'W', self: false, text: '……还行。至少比上次那个闪来闪去的版本安静多了。', avatar: '/images/q_dusk.png', time: '20:46' },
    { name: 'Felix', self: true, text: '谢谢，我把动效开关放进了设置里。', avatar: '/images/avatar.png', time: '20:47' },
  ];

  type Msg = { name: string; self: boolean; text: string; avatar: string; time: string };
  let messages: Msg[] = base;
  try {
    const saved = JSON.parse(safeGet(storageKey) ?? '[]');
    if (Array.isArray(saved) && saved.length) messages = [...base, ...saved];
  } catch {
    /* ignore */
  }

  const render = () => {
    log.innerHTML = messages
      .map(
        (msg) => `
      <div class="chat-msg${msg.self ? ' chat-msg--self' : ''}">
        <img class="chat-msg__avatar" src="${msg.avatar}" alt="" loading="lazy" />
        <div class="chat-msg__body">
          <div class="chat-msg__name">${escapeHtml(msg.name)} · ${msg.time}</div>
          <div class="chat-msg__text">${escapeHtml(msg.text)}</div>
        </div>
      </div>`,
      )
      .join('');
    log.scrollTop = log.scrollHeight;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const mine: Msg = { name: 'Felix', self: true, text, avatar: '/images/avatar.png', time };
    messages.push(mine);
    input.value = '';
    render();
    try {
      const saved = JSON.parse(safeGet(storageKey) ?? '[]');
      saved.push(mine);
      safeSet(storageKey, JSON.stringify(saved.slice(-40)));
    } catch {
      /* ignore */
    }
    window.setTimeout(() => {
      const replies = ['收到，博士。', '这条我记下了。', '嗯，听起来不错。', '需要我帮你整理进档案吗？'];
      const reply: Msg = {
        name: '阿米娅',
        self: false,
        text: replies[Math.floor(Math.random() * replies.length)],
        avatar: '/images/q_amiya.png',
        time,
      };
      messages.push(reply);
      render();
    }, 700);
  });

  qsa<HTMLButtonElement>('[data-chat-emoji]').forEach((btn) => {
    btn.addEventListener('click', () => {
      input.value += btn.textContent ?? '';
      input.focus();
    });
  });

  render();
}

function initGuestbook() {
  const form = qs<HTMLFormElement>('[data-guestbook-form]');
  const list = qs<HTMLElement>('[data-guestbook-list]');
  if (!form || !list) return;
  const key = 'felix-guestbook';
  const seedHTML = list.innerHTML;
  type Entry = { name: string; text: string; date: string };
  let entries: Entry[] = [];
  try {
    entries = JSON.parse(safeGet(key) ?? '[]');
  } catch {
    entries = [];
  }

  const render = () => {
    if (!entries.length) {
      list.innerHTML = seedHTML;
      return;
    }
    list.innerHTML =
      entries
        .slice()
        .reverse()
        .map(
          (entry) => `
      <div class="guest-item">
        <div class="guest-item__avatar">${escapeHtml(entry.name.slice(0, 1).toUpperCase())}</div>
        <div>
          <div class="guest-item__head">
            <span class="guest-item__name">${escapeHtml(entry.name)}</span>
            <span class="guest-item__date">${escapeHtml(entry.date)}</span>
          </div>
          <div class="guest-item__text">${escapeHtml(entry.text)}</div>
        </div>
      </div>`,
        )
        .join('') + seedHTML;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim() || '匿名访客';
    const text = String(data.get('message') ?? '').trim();
    if (!text) return;
    const now = new Date();
    const entry: Entry = {
      name: name.slice(0, 24),
      text: text.slice(0, 400),
      date: `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`,
    };
    entries.push(entry);
    safeSet(key, JSON.stringify(entries.slice(-50)));
    const textarea = form.querySelector('textarea') as HTMLTextAreaElement | null;
    if (textarea) textarea.value = '';
    render();
    showToast('留言已保存在本地');
  });

  render();
}

function initComments() {
  const form = qs<HTMLFormElement>('[data-comment-form]');
  const list = qs<HTMLElement>('[data-comment-list]');
  if (!form || !list) return;
  const key = `felix-comments-${form.dataset.postId ?? location.pathname}`;
  type Entry = { name: string; text: string; date: string };
  let entries: Entry[] = [];
  try {
    entries = JSON.parse(safeGet(key) ?? '[]');
  } catch {
    entries = [];
  }
  const render = () => {
    list.innerHTML = entries
      .slice()
      .reverse()
      .map(
        (entry) => `
      <div class="comment">
        <div class="guest-item__avatar">${escapeHtml(entry.name.slice(0, 1).toUpperCase())}</div>
        <div>
          <div class="comment__name">${escapeHtml(entry.name)}<span class="comment__date">${entry.date}</span></div>
          <div class="comment__text">${escapeHtml(entry.text)}</div>
        </div>
      </div>`,
      )
      .join('');
  };
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim() || '匿名';
    const text = String(data.get('text') ?? '').trim();
    if (!text) return;
    const now = new Date();
    entries.push({
      name: name.slice(0, 20),
      text: text.slice(0, 400),
      date: `${now.getMonth() + 1}/${now.getDate()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
    });
    safeSet(key, JSON.stringify(entries.slice(-40)));
    const textarea = form.querySelector('textarea') as HTMLTextAreaElement | null;
    if (textarea) textarea.value = '';
    render();
    showToast('评论已保存在本地');
  });
  render();
}

function initMomentsComposer() {
  const form = qs<HTMLFormElement>('[data-moment-form]');
  const list = qs<HTMLElement>('[data-moment-list]');
  if (!form || !list) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = (form.querySelector('textarea') as HTMLTextAreaElement | null)?.value.trim();
    if (!text) return;
    const now = new Date();
    const item = document.createElement('article');
    item.className = 'panel moment';
    item.innerHTML = `
      <img class="moment__avatar" src="/images/avatar.png" alt="" />
      <div class="moment__body">
        <div class="moment__head">
          <span class="moment__author">Felix</span>
          <span class="moment__source moment__source--self">SELF</span>
          <span class="moment__date">${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}</span>
        </div>
        <div class="moment__title">刚刚发布</div>
        <p class="moment__text">${escapeHtml(text)}</p>
      </div>`;
    list.prepend(item);
    const textarea = form.querySelector('textarea') as HTMLTextAreaElement | null;
    if (textarea) textarea.value = '';
    showToast('动态已发布（仅本地）');
  });
}

/* ------------------------------ tools ------------------------------ */
function initTools() {
  const randomBtn = qs<HTMLButtonElement>('[data-random-operator]');
  if (randomBtn) {
    const pool = [
      { name: '阿米娅', en: 'AMIYA', img: '/images/q_amiya.png' },
      { name: '夕', en: 'DUSK', img: '/images/q_dusk.png' },
      { name: '莫斯提马', en: 'MOSTIMA', img: '/images/q_mostima.png' },
      { name: '慕斯', en: 'MOUSSE', img: '/images/q_mousse.png' },
      { name: '史尔特尔', en: 'SURTR', img: '/images/q_surtr.png' },
      { name: '德克萨斯', en: 'TEXAS', img: '/images/q_texas.png' },
    ];
    randomBtn.addEventListener('click', () => {
      const item = pool[Math.floor(Math.random() * pool.length)];
      const img = qs<HTMLImageElement>('[data-random-image]');
      const name = qs<HTMLElement>('[data-random-name]');
      const en = qs<HTMLElement>('[data-random-en]');
      if (img) img.src = item.img;
      if (name) name.textContent = item.name;
      if (en) en.textContent = `RHODES ISLAND / ${item.en}`;
    });
  }

  const wordInput = qs<HTMLTextAreaElement>('[data-word-input]');
  if (wordInput) {
    const output = qs<HTMLElement>('[data-word-output]');
    const render = () => {
      const value = wordInput.value;
      const cn = (value.match(/[\u4e00-\u9fa5]/g) ?? []).length;
      const words = (value.match(/[a-zA-Z0-9]+/g) ?? []).length;
      const chars = value.replace(/\s/g, '').length;
      if (output) {
        output.innerHTML = `<span>中文字符 ${cn}</span><span>英文词 ${words}</span><span>总字符 ${chars}</span><span>阅读约 ${Math.max(1, Math.round(cn / 420))} 分钟</span>`;
      }
    };
    wordInput.addEventListener('input', render);
    render();
  }
}

/* ------------------------------ toc ------------------------------ */
function initToc() {
  const toc = qs<HTMLElement>('[data-toc]');
  if (!toc) return;
  const links = qsa<HTMLAnchorElement>('a[href^="#"]', toc);
  const headings = links
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter((el): el is HTMLElement => Boolean(el));
  if (!headings.length || !('IntersectionObserver' in window)) return;

  const setActive = (id: string) => {
    links.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`));
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    },
    { rootMargin: '-18% 0px -60% 0px', threshold: [0, 1] },
  );
  headings.forEach((heading) => observer.observe(heading));
}

/* ------------------------------ boot ------------------------------ */
function boot() {
  initTheme();
  initCopy();
  initPanels();
  initNav();
  initDrawer();
  initSearch();
  initMusic();
  initScroll();
  initRails();
  initReveal();
  initCounters();
  initGreeting();
  initCalendar();
  initUptime();
  initViewToggle();
  initPostList();
  initParticles();
  initGallery();
  initChat();
  initGuestbook();
  initComments();
  initMomentsComposer();
  initTools();
  initToc();

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closePanels();
      closeNavMenus();
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
