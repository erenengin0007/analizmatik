export default async function handler(req, res) {
  try {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      return res.status(200).end();
    }

    const apiKey = (process.env.GEMINI_API_KEY || '').trim();

    if (req.method === 'GET') {
      return res.status(200).json({
        configured: Boolean(apiKey),
        status: apiKey ? 'active' : 'missing_key',
        node: process.version
      });
    }

    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Sadece POST isteği desteklenir.' });
    }

    if (!apiKey) {
      return res.status(503).json({
        error: 'Sunucuda GEMINI_API_KEY tanımlı değil! Vercel Settings -> Environment Variables içine ekleyip Redeploy yapın.'
      });
    }

    let bodyObj = req.body;
    if (typeof bodyObj === 'string') {
      try {
        bodyObj = JSON.parse(bodyObj);
      } catch (_) {}
    }

    const geminiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent';
    const response = await fetch(geminiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify(bodyObj || {})
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || 'Gemini API isteği reddetti.'
      });
    }

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    if (!text) {
      return res.status(502).json({ error: 'Gemini boş yanıt döndürdü.' });
    }

    return res.status(200).json({ text });
  } catch (err) {
    return res.status(500).json({ error: 'Sunucu hatası: ' + (err?.message || String(err)) });
  }
}
