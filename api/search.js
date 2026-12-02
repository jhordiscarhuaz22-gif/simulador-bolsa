// GET /api/search?q=apple → acciones y ETF de EE. UU. (en dólares) más las del catálogo que coincidan.
import { CATALOGO } from '../lib/catalogo.js';

const US = new Set(['NYQ', 'NMS', 'NGM', 'NCM', 'ASE', 'PCX', 'BTS', 'NYS', 'NAS']);
const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default async function handler(req, res) {
  const q = String(req.query?.q || '').trim().slice(0, 40);
  if (q.length < 1) return res.status(200).json({ results: [] });
  const nq = norm(q);
  const local = CATALOGO.filter((c) => norm(c.id).includes(nq) || norm(c.nm).includes(nq))
    .map((c) => ({ id: c.id, nm: c.nm, sec: c.sec, cat: c.cat }));
  let remote = [];
  try {
    const url = `https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(q)}&quotesCount=20&newsCount=0&listsCount=0&enableFuzzyQuery=true`;
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Carhuaz Invest, simulador educativo)' } });
    if (r.ok) {
      const j = await r.json();
      remote = (j.quotes || [])
        .filter((x) => (x.quoteType === 'EQUITY' || x.quoteType === 'ETF') && US.has(x.exchange) && /^[A-Z0-9.\-]{1,10}$/.test(x.symbol || ''))
        .map((x) => ({ id: x.symbol, nm: x.longname || x.shortname || x.symbol, sec: x.quoteType === 'ETF' ? 'ETF' : (x.sectorDisp || x.sector || 'Acción'), cat: x.quoteType === 'ETF' ? 'etf' : 'eeuu' }));
    }
  } catch (e) { /* si falla la búsqueda remota, quedan los resultados del catálogo */ }
  const seen = new Set();
  const results = [...local, ...remote].filter((x) => !seen.has(x.id) && seen.add(x.id)).slice(0, 30);
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  res.status(200).json({ results });
}
