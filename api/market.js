// GET /api/market?ids=BAP,AAPL&hist=1
// Sin ids: devuelve todo el catálogo. hist=1 agrega el historial diario de 1 año.
import { CATALOGO, POR_ID } from '../lib/catalogo.js';
import { chart, pool } from '../lib/yahoo.js';

const OK_CUR = new Set(['USD', 'PEN']);
const VALID = /^[A-Z0-9.\-^=]{1,15}$/;

export default async function handler(req, res) {
  const q = req.query || {};
  const hist = q.hist === '1';
  let ids = q.ids ? String(q.ids).toUpperCase().split(',').map((s) => s.trim()).filter(Boolean) : CATALOGO.map((c) => c.id);
  ids = [...new Set(ids)].filter((s) => VALID.test(s)).slice(0, 160);

  const range = hist ? '1y' : '1mo';
  const [fxR, ...rs] = await pool(['PEN=X', ...ids.map((id) => POR_ID[id]?.y || id)], 10, (s) => chart(s, range, hist && s !== 'PEN=X'));

  if (!fxR.ok) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({ error: 'No se pudo obtener el tipo de cambio', detail: fxR.e });
  }
  const items = [];
  const errors = [];
  rs.forEach((r, i) => {
    const id = ids[i], c = POR_ID[id];
    if (!r.ok) { errors.push(`${id}: ${r.e}`); return; }
    const v = r.v;
    const cur = c ? c.cur : v.cur;
    if (!OK_CUR.has(cur)) { errors.push(`${id}: moneda ${cur} no disponible`); return; }
    items.push({
      id, nm: c?.nm || v.name || id, sec: c?.sec || (v.type === 'ETF' ? 'ETF' : 'Acción'), cat: c?.cat || 'otros',
      cur, exch: v.exch, price: v.price, prev: v.prev, time: v.time,
      ...(hist ? { pts: v.pts } : {}),
    });
  });

  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=900');
  res.status(200).json({
    updated: new Date().toISOString(),
    fx: { now: fxR.v.price, prev: fxR.v.prev, ...(hist ? { pts: fxR.v.pts } : {}) },
    items, errors,
  });
}
