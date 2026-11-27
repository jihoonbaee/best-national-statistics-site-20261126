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
  if (opts.truncate) {
    // Sumbu terpotong (deret yang jauh dari nol, mis. kemiskinan 8,47–10,14):
    // mulai dari bawah nilai terendah, bukan dari nol, supaya gerakannya
    // terlihat. Pemakaian harus disertai catatan "Sumbu tidak mulai dari nol".
    const pad = (max - min) * 0.05;
    min -= pad; max += pad;
  } else {
    if (min > 0) min = Math.min(0, min - (max - min) * 0.15);
    if (max < 0) max = 0;
  }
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
    const cx = x(i), cy = y(p.v);
    s += `<circle cx="${cx}" cy="${cy}" r="4" fill="#fff" stroke="${color}" stroke-width="2"/>`;
    const label = fmt(p.v);
    const lw = label.length * 6.5;
    let ly = cy - 10;
    // Hindari label nilai menabrak label sumbu-y di tepi kiri (mis. "9,41"
    // vs "10" yang terbaca "109,41"): bila bertabrakan, tulis di bawah titik.
    const hitsAxis = ticks.some((t) => {
      const ty = y(t) + 4;
      const tw = String(fmt(t, 1)).length * 6.5;
      const xOverlap = cx - lw / 2 < padL - 6 && cx + lw / 2 > padL - 10 - tw;
      return xOverlap && Math.abs(ly - ty) < 12;
    });
    if (hitsAxis) ly = cy + 18;
    s += `<text x="${cx}" y="${ly}" text-anchor="middle" font-size="11" font-weight="600" fill="#1e2a26">${label}</text>`;
    s += `<text x="${cx}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#6b655a">${p.year}</text>`;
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

// Peta ubin Indonesia: satu ubin per provinsi pada posisi kira-kira geografis
// (kolom = barat ke timur, baris = utara ke selatan; 19 kolom × 7 baris).
// Warna menunjukkan pangsa penduduk. SVG tidak dipakai: ubin adalah tombol
// HTML dalam grid CSS, jadi peta tetap terbaca dan bisa diklik di layar kecil.
// Posisi diverifikasi terhadap garis lintang/bujur tiap provinsi.
const TILE_POS = {
  'Aceh': [0, 0], 'Sumatera Utara': [2, 1], 'Sumatera Barat': [2, 2],
  'Riau': [3, 2], 'Kepulauan Riau': [4, 2], 'Jambi': [3, 3],
  'Sumatera Selatan': [4, 3], 'Kep. Bangka Belitung': [5, 3], 'Bengkulu': [3, 4],
  'Lampung': [4, 4], 'Banten': [4, 5], 'DKI Jakarta': [5, 5],
  'Jawa Barat': [6, 5], 'Jawa Tengah': [7, 5], 'DI Yogyakarta': [8, 5],
  'Jawa Timur': [9, 5], 'Bali': [9, 6], 'Nusa Tenggara Barat': [10, 6],
  'Nusa Tenggara Timur': [11, 6], 'Kalimantan Barat': [6, 2], 'Kalimantan Tengah': [7, 3],
  'Kalimantan Selatan': [8, 3], 'Kalimantan Timur': [9, 2], 'Kalimantan Utara': [9, 1],
  'Sulawesi Utara': [12, 2], 'Gorontalo': [11, 2], 'Sulawesi Tengah': [10, 2],
  'Sulawesi Barat': [10, 3], 'Sulawesi Selatan': [10, 4], 'Sulawesi Tenggara': [11, 4],
  'Maluku Utara': [13, 2], 'Maluku': [14, 3], 'Papua Barat Daya': [14, 2],
  'Papua Barat': [15, 3], 'Papua': [16, 4], 'Papua Tengah': [17, 4],
  'Papua Pegunungan': [18, 4], 'Papua Selatan': [17, 5],
};
const TILE_CODE = {
  'Aceh': 'ACE', 'Sumatera Utara': 'SUT', 'Sumatera Barat': 'SBR', 'Riau': 'RIA',
  'Jambi': 'JAM', 'Sumatera Selatan': 'SMS', 'Kep. Bangka Belitung': 'BAB',
  'Bengkulu': 'BEN', 'Lampung': 'LAM', 'Kepulauan Riau': 'KEP', 'DKI Jakarta': 'DKI',
  'Jawa Barat': 'JBR', 'Jawa Tengah': 'JTG', 'DI Yogyakarta': 'DIY', 'Jawa Timur': 'JTM',
  'Banten': 'BAN', 'Bali': 'BAL', 'Nusa Tenggara Barat': 'NTB', 'Nusa Tenggara Timur': 'NTT',
  'Kalimantan Barat': 'KLB', 'Kalimantan Tengah': 'KTG', 'Kalimantan Selatan': 'KSL',
  'Kalimantan Timur': 'KTM', 'Kalimantan Utara': 'KUT', 'Sulawesi Utara': 'SUL',
  'Sulawesi Tengah': 'STG', 'Sulawesi Selatan': 'SLS', 'Sulawesi Tenggara': 'STR',
  'Gorontalo': 'GOR', 'Sulawesi Barat': 'SBA', 'Maluku': 'MAL', 'Maluku Utara': 'MLU',
  'Papua': 'PAP', 'Papua Barat': 'PBR', 'Papua Selatan': 'PSL', 'Papua Tengah': 'PTG',
  'Papua Pegunungan': 'PPG', 'Papua Barat Daya': 'PBD',
};

export function tileMap(provinces) {
  const total = provinces.reduce((a, p) => a + p.pop, 0);
  const tiles = provinces.map((p) => {
    const pos = TILE_POS[p.name];
    if (!pos) return '';
    const share = (p.pop / total) * 100;
    const bucket = share >= 10 ? 3 : share >= 3 ? 2 : share >= 1 ? 1 : 0;
    const label = `${p.name} — ${fmt(p.pop, 1)} juta jiwa, pangsa ${fmt(share, 1)}%`;
    return `<button type="button" class="tile b${bucket}" style="grid-column:${pos[0] + 1};grid-row:${pos[1] + 1}" data-province="${p.name}" title="${label}" aria-label="${label}">${TILE_CODE[p.name] || p.name.slice(0, 3).toUpperCase()}</button>`;
  }).join('');
  const legend = [
    ['b3', '≥10% penduduk'], ['b2', '3–10%'], ['b1', '1–3%'], ['b0', '<1%'],
  ].map(([b, t]) => `<li><span class="swatch tile-sw ${b}"></span>${t}</li>`).join('');
  return `<div class="tilemap" role="group" aria-label="Peta ubin 38 provinsi Indonesia">${tiles}</div>` +
    `<ul class="map-legend">${legend}</ul>`;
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
    legend += `<li><span class="swatch" style="background:${colors[i % colors.length]}"></span>${d.name} <span class="leg-val">— <strong>${fmt(d.v, 1)}%</strong></span></li>`;
    acc += pct;
  });
  return `<div class="sharebar" role="img" aria-label="${opts.title || 'Pangsa'}">${bars}</div><ul class="legend">${legend}</ul>`;
}
