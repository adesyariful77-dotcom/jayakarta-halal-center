// Tombol bagikan (share) untuk artikel/berita
const SITE = 'https://www.jhc.co.id/';

export const articleUrl = slug => `${SITE}#${encodeURIComponent(slug)}`;

const ICONS = {
  wa: '<path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z"/>',
  fb: '<path fill="currentColor" d="M14 8V6.5c0-.8.4-1.5 1.6-1.5H17V2h-2.6C11.6 2 11 4 11 5.9V8H9v3h2v11h3V11h2.6l.4-3z"/>',
  x: '<path fill="currentColor" d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5.4 21H2.3l7.2-8.3L1.9 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/>',
  li: '<path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1a4.2 4.2 0 0 1 3.8-2c4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z"/>',
  tg: '<path fill="currentColor" d="M21.9 4.3 18.8 19c-.2 1-.8 1.3-1.7.8l-4.6-3.4-2.2 2.1c-.3.3-.5.5-1 .5l.3-4.7 8.6-7.8c.4-.3-.1-.5-.6-.2L6.9 13 2.3 11.6c-1-.3-1-1 .2-1.5l18-6.9c.8-.3 1.6.2 1.4 1.1z"/>',
  link: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L11.8 6M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1.4-1.4"/>',
  share: '<circle cx="18" cy="5" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6" cy="12" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="19" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/><path stroke="currentColor" stroke-width="2" d="m8.3 10.8 7.4-4.4M8.3 13.2l7.4 4.4"/>'
};

const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;

function targets(item) {
  const url = encodeURIComponent(articleUrl(item.slug));
  const title = encodeURIComponent(item.title);
  const text = encodeURIComponent(`${item.title}\n\nBaca selengkapnya: ${articleUrl(item.slug)}`);
  return [
    ['wa', 'WhatsApp', `https://wa.me/?text=${text}`],
    ['fb', 'Facebook', `https://www.facebook.com/sharer/sharer.php?u=${url}`],
    ['x', 'X (Twitter)', `https://twitter.com/intent/tweet?text=${title}&url=${url}`],
    ['li', 'LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${url}`],
    ['tg', 'Telegram', `https://t.me/share/url?url=${url}&text=${title}`]
  ];
}

// Baris tombol share lengkap (dipakai di dalam pembaca artikel)
export function shareBarHTML(item) {
  const links = targets(item).map(([k, name, href]) =>
    `<a class="share-btn s-${k}" href="${href}" target="_blank" rel="noopener" aria-label="Bagikan ke ${name}" title="${name}">${svg(ICONS[k])}</a>`
  ).join('');
  return `
    <span class="share-label">Bagikan artikel:</span>
    <div class="share-list">
      ${links}
      <button class="share-btn s-link" type="button" data-copy="${item.slug}" aria-label="Salin tautan artikel" title="Salin tautan">${svg(ICONS.link)}</button>
    </div>`;
}

// Tombol share kecil (dipakai di kartu berita)
export function shareIconHTML(item) {
  return `<button class="news-share" type="button" data-share="${item.slug}" aria-label="Bagikan: ${item.title.replace(/"/g, '&quot;')}" title="Bagikan">${svg(ICONS.share)}</button>`;
}

let toastTimer;
function toast(msg) {
  let el = document.getElementById('shareToast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'shareToast';
    el.className = 'share-toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
  }
  // tampilkan di dalam dialog yang sedang terbuka agar tidak tertutup backdrop
  const host = document.querySelector('dialog[open]') || document.body;
  if (el.parentNode !== host) host.appendChild(el);
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

export async function copyLink(slug) {
  const url = articleUrl(slug);
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = url;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0';
    (document.querySelector('dialog[open]') || document.body).appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch { /* abaikan */ }
    ta.remove();
  }
  toast('Tautan artikel disalin');
}

// Share cepat: pakai menu bagikan bawaan HP bila ada, jika tidak salin tautan
export async function quickShare(item) {
  const data = { title: item.title, text: item.excerpt || item.title, url: articleUrl(item.slug) };
  if (navigator.share) {
    try { await navigator.share(data); return; } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  copyLink(item.slug);
}
