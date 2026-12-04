// GET /api/intraday?ids=AAPL,BAP → precios del último día cada 5 minutos, más el tipo de cambio.
import { POR_ID } from '../lib/catalogo.js';
import { intraday, pool } from '../lib/yahoo.js';

const VALID = /^[A-Z0-9.\-]{1,15}$/;

export default async function handler(req, res) {
  const ids = [...new Set(String(req.query?.ids || '').toUpperCase().split(',').map((s) => s.trim()).filter((s) => VALID.test(s)))].slice(0, 60);
  const [fx, ...rs] = await pool(['PEN=X', ...ids.map((id) => POR_ID[id]?.y || id)], 12, intraday);
  const items = {};
  rs.forEach((r, i) => { items[ids[i]] = r.ok ? r.v : []; });
  res.setHeader('Cache-Control', 's-maxage=120, stale-while-revalidate=300');
  res.status(200).json({ updated: new Date().toISOString(), fx: fx.ok ? fx.v : [], items });
}
