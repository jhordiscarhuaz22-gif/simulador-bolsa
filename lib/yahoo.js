// Lectura de precios desde el endpoint público de gráficos de Yahoo Finance (no oficial, sin clave).
const UA = { 'User-Agent': 'Mozilla/5.0 (Carhuaz Invest, simulador educativo)' };
export const day = (t) => new Date(t * 1000).toISOString().slice(0, 10);

export async function chart(sym, range = '1y', ohlc = false) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=${range}&interval=1d`;
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(`${sym}: HTTP ${r.status}`);
  const j = await r.json();
  const res = j?.chart?.result?.[0];
  if (!res || !res.timestamp) throw new Error(`${sym}: sin datos`);
  const q0 = res.indicators?.quote?.[0] || {};
  const close = q0.close || [];
  const r4 = (v, c) => +(+(v ?? c)).toFixed(4);
  const pts = res.timestamp.map((t, i) => ohlc && close[i] != null
      ? [day(t), r4(close[i]), r4(q0.open?.[i], close[i]), r4(q0.high?.[i], close[i]), r4(q0.low?.[i], close[i]), Math.round(q0.volume?.[i] || 0)]
      : [day(t), close[i] == null ? null : r4(close[i])])
    .filter((p) => p[1] != null);
  if (!pts.length) throw new Error(`${sym}: sin cierres`);
  const m = res.meta || {};
  const lastTs = res.timestamp.filter((t, i) => close[i] != null).pop();
  let price = m.regularMarketPrice ?? pts[pts.length - 1][1];
  let time = m.regularMarketTime ?? lastTs;
  // Algunas bolsas (como Lima) informan una hora de mercado vieja: en ese caso usamos el último cierre real.
  let stale = false;
  if (!time || time < lastTs - 86400) { time = lastTs; price = pts[pts.length - 1][1]; stale = true; }
  const lastIsToday = pts[pts.length - 1][0] === day(time);
  let prev = lastIsToday && pts.length > 1 ? pts[pts.length - 2][1] : pts[pts.length - 1][1];
  // Si el último cierre se repite (día sin negociación), comparamos con el último precio distinto.
  if (stale && prev === price) { for (let k = pts.length - 2; k >= 0; k--) { if (pts[k][1] !== price) { prev = pts[k][1]; break; } } }
  return { cur: m.currency, name: m.longName || m.shortName, exch: m.exchangeName, type: m.instrumentType, price, prev, time, pts };
}

// Ejecuta tareas con un máximo de n en paralelo.
export async function pool(items, n, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
    while (i < items.length) { const k = i++; try { out[k] = { ok: true, v: await fn(items[k]) }; } catch (e) { out[k] = { ok: false, e: String(e.message || e) }; } }
  }));
  return out;
}

// Dividendos pagados en los últimos 2 años: [[fecha, monto], ...]
export async function dividends(sym) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=2y&interval=1mo&events=div`;
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(`${sym}: HTTP ${r.status}`);
  const j = await r.json();
  const ev = j?.chart?.result?.[0]?.events?.dividends || {};
  return Object.values(ev).map((d) => [day(d.date), +(+d.amount).toFixed(4)]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
}

// Precios del último día de negociación cada 5 minutos: [[timestamp en segundos, precio], ...]
export async function intraday(sym) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=1d&interval=5m`;
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(`${sym}: HTTP ${r.status}`);
  const j = await r.json();
  const res = j?.chart?.result?.[0];
  const ts = res?.timestamp || [], c = res?.indicators?.quote?.[0]?.close || [];
  return ts.map((t, i) => [t, c[i]]).filter((p) => p[1] != null).map((p) => [p[0], +(+p[1]).toFixed(4)]);
}
