// GET /api/dividends?ids=KO,BAP → dividendos de los últimos 2 años por instrumento.
import { POR_ID } from '../lib/catalogo.js';
import { dividends, pool } from '../lib/yahoo.js';

const VALID = /^[A-Z0-9.\-]{1,15}$/;

export default async function handler(req, res) {
  const ids = [...new Set(String(req.query?.ids || '').toUpperCase().split(',').map((s) => s.trim()).filter((s) => VALID.test(s)))].slice(0, 40);
  const rs = await pool(ids.map((id) => POR_ID[id]?.y || id), 8, dividends);
  const out = {};
  rs.forEach((r, i) => { out[ids[i]] = r.ok ? r.v : []; });
  res.setHeader('Cache-Control', 's-maxage=43200, stale-while-revalidate=86400');
  res.status(200).json({ updated: new Date().toISOString(), dividends: out });
}
