// Función serverless (Vercel): trae precios reales y el historial de 1 año.
// Fuente: endpoint público de gráficos de Yahoo Finance (no oficial, sin clave).
// La respuesta se guarda en caché 5 minutos para no saturar la fuente.

const STOCKS = [
  { tk: 'BAP', y: 'BAP', nm: 'Credicorp', sec: 'Financiero' },
  { tk: 'IFS', y: 'IFS', nm: 'Intercorp Financial Services', sec: 'Financiero' },
  { tk: 'SCCO', y: 'SCCO', nm: 'Southern Copper', sec: 'Minería' },
  { tk: 'BVN', y: 'BVN', nm: 'Buenaventura', sec: 'Minería' },
  { tk: 'FERREYC1', y: 'FERREYC1.LM', nm: 'Ferreycorp', sec: 'Industrial' },
  { tk: 'ALICORC1', y: 'ALICORC1.LM', nm: 'Alicorp', sec: 'Consumo' },
  { tk: 'UNACEMC1', y: 'UNACEMC1.LM', nm: 'Unacem', sec: 'Construcción' },
  { tk: 'CPACASC1', y: 'CPACASC1.LM', nm: 'Cementos Pacasmayo', sec: 'Construcción' },
];
const FX = 'PEN=X'; // soles por dólar

const day = (t) => new Date(t * 1000).toISOString().slice(0, 10);

async function chart(sym) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=1y&interval=1d`;
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (simulador educativo)' } });
  if (!r.ok) throw new Error(`${sym}: HTTP ${r.status}`);
  const j = await r.json();
  const res = j?.chart?.result?.[0];
  if (!res || !res.timestamp) throw new Error(`${sym}: sin datos`);
  const close = res.indicators?.quote?.[0]?.close || [];
  const pts = res.timestamp.map((t, i) => [day(t), close[i]]).filter((p) => p[1] != null);
  if (!pts.length) throw new Error(`${sym}: sin cierres`);
  const m = res.meta || {};
  const price = m.regularMarketPrice ?? pts[pts.length - 1][1];
  const time = m.regularMarketTime ?? Math.floor(Date.now() / 1000);
  const lastIsToday = pts[pts.length - 1][0] === day(time);
  const prev = lastIsToday && pts.length > 1 ? pts[pts.length - 2][1] : pts[pts.length - 1][1];
  // Yahoo a veces marca las acciones de Lima (.LM) en USD aunque coticen en soles.
  const cur = sym.endsWith('.LM') ? 'PEN' : (m.currency || 'USD');
  return { cur, price, prev, time, pts };
}

// Alinea una serie a la lista común de fechas, rellenando huecos con el último valor conocido.
function align(dates, pts) {
  const map = new Map(pts);
  let last = pts[0][1];
  return dates.map((d) => {
    if (map.has(d)) last = map.get(d);
    return +(+last).toFixed(4);
  });
}

export default async function handler(req, res) {
  const results = await Promise.allSettled([...STOCKS.map((s) => chart(s.y)), chart(FX)]);
  const fxR = results.pop();
  const errors = [];
  const ok = [];
  results.forEach((r, i) => {
    if (r.status === 'fulfilled') ok.push({ ...STOCKS[i], ...r.value });
    else errors.push(String(r.reason?.message || r.reason));
  });
  if (fxR.status !== 'fulfilled') errors.push('Tipo de cambio: ' + String(fxR.reason?.message || fxR.reason));

  if (!ok.length || fxR.status !== 'fulfilled') {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({ error: 'No se pudieron obtener los precios', errors });
  }

  const dates = [...new Set(ok.flatMap((s) => s.pts.map((p) => p[0])))].sort();
  const fx = fxR.value;

  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=900');
  res.status(200).json({
    updated: new Date().toISOString(),
    dates,
    fx: { now: fx.price, hist: align(dates, fx.pts) },
    stocks: ok.map((s) => ({
      tk: s.tk, nm: s.nm, sec: s.sec, cur: s.cur,
      price: s.price, prev: s.prev, time: s.time,
      hist: align(dates, s.pts),
    })),
    errors,
  });
}
