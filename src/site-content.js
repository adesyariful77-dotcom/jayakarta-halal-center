import { BERITA } from './berita-data.js';

export const STORAGE_KEY = 'jhc_site_content_v1';

export const DEFAULT_MITRA = [
  { id: 'm10', name: 'Mufid Super Hexagonal', image: 'img/mitra/m10.png' },
  { id: 'm11', name: 'Mie Ayam Chili Oil Bang Ade', image: 'img/mitra/m11.png' },
  { id: 'm12', name: 'Pawon Ambu Je99er Catering', image: 'img/mitra/m12.png' },
  { id: 'm13', name: 'PT Antang Sawit Perkasa', image: 'img/mitra/m13.png' },
  { id: 'm14', name: 'MT Farm', image: 'img/mitra/m14.png' },
  { id: 'm15', name: 'Seoul Tteoki', image: 'img/mitra/m15.png' },
  { id: 'm16', name: 'SPPG Badan Gizi Nasional', image: 'img/mitra/m16.png' },
  { id: 'm17', name: 'Kebuli Bin Jafar', image: 'img/mitra/m17.png' },
  { id: 'm18', name: 'Nusa Sari Pangan', image: 'img/mitra/m18.png' },
  { id: 'm19', name: 'Pakocha', image: 'img/mitra/m19.png' },
  { id: 'm20', name: 'One Man Show', image: 'img/mitra/m20.png' },
  { id: 'm21', name: 'Alexander', image: 'img/mitra/m21.png' },
  { id: 'm22', name: 'Jovan', image: 'img/mitra/m22.png' },
  { id: 'm23', name: 'Boga Warisan Abbadi', image: 'img/mitra/m23.png' },
  { id: 'm24', name: 'Seoul Cafe Korean Food', image: 'img/mitra/m24.png' },
  { id: 'm25', name: 'RanNur Halal & Healthy Food', image: 'img/mitra/m25.png' },
  { id: 'm26', name: 'Bakmi Hejo', image: 'img/mitra/m26.png' },
  { id: 'm27', name: 'Diza Foods', image: 'img/mitra/m27.png' },
  { id: 'm28', name: 'Muliya', image: 'img/mitra/m28.png' },
  { id: 'm29', name: 'Lestari Farm', image: 'img/mitra/m29.png' }
];

export const DEFAULT_CONTENT = {
  berita: BERITA,
  mitra: DEFAULT_MITRA
};

export function getLocalContent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.berita) && Array.isArray(parsed?.mitra)) {
      return parsed;
    }
  } catch {
    // ignore corrupted localStorage
  }
  return null;
}

export function saveLocalContent(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function clearLocalContent() {
  localStorage.removeItem(STORAGE_KEY);
}

export async function loadSiteContent() {
  const local = getLocalContent();
  if (local) return { ...local, _source: 'local' };

  try {
    const res = await fetch('/data/site-content.json', { cache: 'no-store' });
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json?.berita) && Array.isArray(json?.mitra)) {
        return { ...json, _source: 'remote' };
      }
    }
  } catch {
    // fallback to bundled defaults
  }

  return {
    berita: structuredClone(DEFAULT_BERITA_SAFE()),
    mitra: structuredClone(DEFAULT_MITRA),
    _source: 'default'
  };
}

function DEFAULT_BERITA_SAFE() {
  return BERITA;
}
