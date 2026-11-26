// NusaStats — charts.js
// Pembangun grafik SVG murni: tanpa library, tanpa network. Setiap fungsi
// menerima data dan mengembalikan string SVG yang bisa disisipkan ke halaman.

const NS = 'http://www.w3.org/2000/svg';

// Format angka Indonesia: koma sebagai pemisah desimal.
export function fmt(v, decimals = 2) {
  return v.toFixed(decimals).replace('.', ',').replace(/,0+$/, '').replace(/,$/, '');
}

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const lo = Math.floor(min / s) * s;
  const out = [];
  for (let t = lo; t <= max + 1e-9; t += s) out.push(t);
  return out;
}

// Grafik garis dengan titik dan label nilai.
export function lineChart(series, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 52, padR = 14, padT = 18, padB = 30;
  const vals = series.values.map((p) => p.v);
  let min = Math.min(...vals);
  let max = Math.max(...vals);
  if (min > 0) min = Math.min(0, min - (max - min) * 0.15);
  if (max < 0) max = 0;
  const ticks = niceTicks(min, max);
  min = Math.min(min, ticks[0]);
  max = Math.max(max, ticks[ticks.length - 1]);
  const x = (i) => padL + (i * (w - padL - padR)) / (series.values.length - 1);
  const y = (v) => padT + ((max - v) / (max - min)) * (h - padT - padB);
  const color = opts.color || '#0e5a4a';
  const zeroY = y(0);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${series.title}" xmlns="${NS}">`;
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="#e3ddd0" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#6b655a">${fmt(t, 1)}</text>`;
  }
  if (min < 0 && max > 0) {
    s += `<line x1="${padL}" y1="${zeroY}" x2="${w - padR}" y2="${zeroY}" stroke="#b9b2a2" stroke-width="1"/>`;
  }
  const pts = series.values.map((p, i) => `${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ');
  s += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  series.values.forEach((p, i) => {
    s += `<circle cx="${x(i)}" cy="${y(p.v)}" r="4" fill="#fff" stroke="${color}" stroke-width="2"/>`;
    s += `<text x="${x(i)}" y="${y(p.v) - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="#1e2a26">${fmt(p.v)}</text>`;
    s += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#6b655a">${p.year}</text>`;
  });
  s += '</svg>';
  return s;
}

// Grafik batang vertikal.
export function barChart(series, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 52, padR = 14, padT = 22, padB = 30;
  const vals = series.values.map((p) => p.v);
  const max = Math.max(...vals, 0);
  const min = Math.min(...vals, 0);
  const ticks = niceTicks(min, max);
  const hi = Math.max(max, ticks[ticks.length - 1]);
  const lo = Math.min(min, ticks[0]);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * (h - padT - padB);
  const n = series.values.length;
  const slot = (w - padL - padR) / n;
  const bw = Math.min(46, slot * 0.6);
  const color = opts.color || '#0e5a4a';
  const neg = opts.negative || '#b4502e';
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${series.title}" xmlns="${NS}">`;
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="#e3ddd0" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#6b655a">${fmt(t, 1)}</text>`;
  }
  series.values.forEach((p, i) => {
    const bx = padL + i * slot + (slot - bw) / 2;
    const by = y(Math.max(p.v, 0));
    const bh = Math.abs(y(p.v) - y(0));
    s += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw}" height="${Math.max(bh, 1).toFixed(1)}" rx="3" fill="${p.v < 0 ? neg : color}"/>`;
    const ly = p.v >= 0 ? by - 6 : y(p.v) + 14;
    s += `<text x="${(bx + bw / 2).toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#1e2a26">${fmt(p.v)}</text>`;
    s += `<text x="${(bx + bw / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#6b655a">${p.year}</text>`;
  });
  s += '</svg>';
  return s;
}

// Grafik batang horizontal untuk peringkat (mis. provinsi terpadat).
export function hbarChart(items, opts = {}) {
  const rowH = opts.rowHeight || 30;
  const w = opts.width || 640;
  const padL = opts.labelWidth || 150;
  const padR = 56;
  const h = items.length * rowH + 12;
  const max = Math.max(...items.map((d) => d.v));
  const colors = ['#0e5a4a', '#177a63', '#2a9678', '#5aa88f', '#8cc0a9', '#b7d3bf', '#cbdccb', '#dbe7d8', '#e6eee2', '#eef3ea'];
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${opts.title || 'Grafik batang'}" xmlns="${NS}">`;
  items.forEach((d, i) => {
    const y = 6 + i * rowH;
    const bw = ((w - padL - padR) * d.v) / max;
    s += `<text x="${padL - 10}" y="${y + 15}" text-anchor="end" font-size="12" fill="#1e2a26">${d.name}</text>`;
    s += `<rect x="${padL}" y="${y + 3}" width="${Math.max(bw, 2).toFixed(1)}" height="18" rx="3" fill="${colors[i % colors.length]}"/>`;
    s += `<text x="${padL + bw + 8}" y="${y + 17}" font-size="12" font-weight="600" fill="#1e2a26">${d.label}</text>`;
  });
  s += '</svg>';
  return s;
}

// Bilah pangsa (donat diganti bilah bertumpuk: lebih mudah dibaca di layar kecil).
export function shareBars(items, opts = {}) {
  const total = items.reduce((a, d) => a + d.v, 0);
  const colors = ['#0e5a4a', '#177a63', '#e8a33d', '#b4502e', '#7a6a9a', '#8a8f98'];
  let bars = '';
  let legend = '';
  let acc = 0;
  items.forEach((d, i) => {
    const pct = (d.v / total) * 100;
    bars += `<div class="share-seg" style="width:${pct.toFixed(1)}%;background:${colors[i % colors.length]}" title="${d.name}: ${fmt(d.v, 1)}%"></div>`;
    legend += `<li><span class="swatch" style="background:${colors[i % colors.length]}"></span>${d.name} — <strong>${fmt(d.v, 1)}%</strong></li>`;
    acc += pct;
  });
  return `<div class="sharebar" role="img" aria-label="${opts.title || 'Pangsa'}">${bars}</div><ul class="legend">${legend}</ul>`;
}
