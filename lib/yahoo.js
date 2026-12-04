// Lectura de precios desde el endpoint público de gráficos de Yahoo Finance (no oficial, sin clave).
const UA = { 'User-Agent': 'Mozilla/5.0 (Carhuaz Invest, simulador educativo)' };
export const day = (t) => new Date(t * 1000).toISOString().slice(0, 10);

export async function chart(sym, range = '1y') {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=${range}&interval=1d`;
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(`${sym}: HTTP ${r.status}`);
  const j = await r.json();
  const res = j?.chart?.result?.[0];
  if (!res || !res.timestamp) throw new Error(`${sym}: sin datos`);
  const close = res.indicators?.quote?.[0]?.close || [];
  const pts = res.timestamp.map((t, i) => [day(t), close[i]]).filter((p) => p[1] != null).map((p) => [p[0], +(+p[1]).toFixed(4)]);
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
