// Isi link akun media sosial di sini (kosongkan bila belum ada)
const SOCIAL = [
  ['Instagram', 'https://www.instagram.com/jayakartahalalcenter/', '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/>'],
  ['Facebook', 'https://www.facebook.com/jayakartahalalcenter/', '<path fill="currentColor" d="M14 8V6.5c0-.8.4-1.5 1.6-1.5H17V2h-2.6C11.6 2 11 4 11 5.9V8H9v3h2v11h3V11h2.6l.4-3z"/>'],
  ['TikTok', 'https://www.tiktok.com/@jhc_official', '<path fill="currentColor" d="M16.5 2h-3v13.2a2.8 2.8 0 1 1-2.8-2.8c.3 0 .6 0 .8.1V9.4a5.9 5.9 0 1 0 5 5.8V8.6a7.6 7.6 0 0 0 4.5 1.4V7a4.5 4.5 0 0 1-4.5-5z"/>'],
  ['YouTube', 'https://www.youtube.com/@JayakartaHalalCenter', '<path fill="currentColor" d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8zM10 15.1V8.9l5.2 3.1z"/>']
];
const socHTML = SOCIAL.map(([n, url, d]) =>
  `<a href="${url || '#kontak'}" ${url ? 'target="_blank" rel="noopener"' : ''} aria-label="${n}" title="${n}"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg></a>`).join('');
for (const el of document.querySelectorAll('.soc')) el.innerHTML = socHTML;
