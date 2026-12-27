const GH_DEFAULTS = {
  owner: 'adesyariful77-dotcom',
  repo: 'jayakarta-halal-center',
  branch: 'main',
  path: 'public/data/site-content.json'
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const expectedPass = process.env.ADMIN_PASS || 'jhc2026';
  const providedPass = req.headers['x-admin-pass'];
  if (!providedPass || providedPass !== expectedPass) {
    return res.status(401).json({ error: 'Sesi admin tidak valid. Silakan login ulang.' });
  }

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return res.status(500).json({
      error: 'GITHUB_TOKEN belum diatur di Environment Variables Vercel.'
    });
  }

  const { berita, mitra } = req.body || {};
  if (!Array.isArray(berita) || !Array.isArray(mitra)) {
    return res.status(400).json({ error: 'Payload tidak valid: berita dan mitra harus berupa array.' });
  }

  const owner = process.env.GITHUB_OWNER || GH_DEFAULTS.owner;
  const repo = process.env.GITHUB_REPO || GH_DEFAULTS.repo;
  const branch = process.env.GITHUB_BRANCH || GH_DEFAULTS.branch;
  const filePath = process.env.GITHUB_PATH || GH_DEFAULTS.path;

  const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
    'User-Agent': 'jhc-admin-publisher'
  };

  try {
    let sha;
    const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing.sha;
    } else if (getRes.status !== 404) {
      const err = await getRes.json().catch(() => ({}));
      return res.status(getRes.status).json({
        error: err.message || `Gagal membaca file di GitHub (${getRes.status})`
      });
    }

    const payloadJson = JSON.stringify({ berita, mitra }, null, 2) + '\n';
    const putBody = {
      message: `chore: update site-content.json via admin (${new Date().toISOString().slice(0, 16).replace('T', ' ')})`,
      content: Buffer.from(payloadJson, 'utf8').toString('base64'),
      branch,
      ...(sha ? { sha } : {})
    };

    const putRes = await fetch(apiUrl, {
      method: 'PUT',
      headers,
      body: JSON.stringify(putBody)
    });

    if (!putRes.ok) {
      const err = await putRes.json().catch(() => ({}));
      return res.status(putRes.status).json({
        error: err.message || `Gagal mempublish ke GitHub (${putRes.status})`
      });
    }

    const result = await putRes.json();
    return res.status(200).json({ ok: true, commit: result.commit?.sha || null });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Terjadi kesalahan pada server.' });
  }
}
