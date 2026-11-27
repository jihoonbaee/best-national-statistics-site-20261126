// NusaStats — views.js
// Perender halaman: tiap fungsi mengembalikan HTML satu halaman. Angka selalu
// ditemani sumber dan tahunnya; halaman Daerah menghitung pangsa dan kepadatan
// dari data.js saat dirender (bukan angka yang ditulis tangan).

import { KEY, SERIES, SECTORS, AGE, PROVINCES, TRADE, EDU_HEALTH, SOURCES, META } from './data.js';
import { lineChart, barChart, hbarChart, shareBars, tileMap, fmt } from './charts.js';

function srcLine(year, source) {
  return `<p class="src">Sumber: ${source}, ${year}</p>`;
}

function kpiCard(k) {
  return `<article class="kpi"><p class="kpi-label">${k.label}</p>` +
    `<p class="kpi-value">${k.value}<span class="kpi-unit"> ${k.unit}</span></p>` +
    `<p class="kpi-meta">${k.source}, ${k.year} · ${k.note}</p></article>`;
}

function factRow(f) {
  return `<tr><th scope="row">${f.label}</th><td class="num">${f.value}</td>` +
    `<td>${f.source}, ${f.year}${f.note ? ` · ${f.note}` : ''}</td></tr>`;
}

export function viewDashboard() {
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10)
    .map((p) => ({ name: p.name, v: p.pop, label: fmt(p.pop, 1) + ' jt' }));
  return `
  <section class="hero">
    <p class="eyebrow">Statistik resmi Indonesia · diperbarui ${META.updated}</p>
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Delapan indikator utama dan 38 provinsi — semua dengan sumber dan tahun.</p>
    <nav class="quick" aria-label="Jalan pintas">
      <a href="#/ekonomi">Ekonomi →</a>
      <a href="#/penduduk">Penduduk →</a>
      <a href="#/pendidikan-kesehatan">Pendidikan &amp; Kesehatan →</a>
      <a href="#/daerah">Semua provinsi →</a>
    </nav>
  </section>
  <section aria-labelledby="kpi-h">
    <h2 id="kpi-h">Indikator kunci</h2>
    <div class="kpi-grid">${KEY.map(kpiCard).join('')}</div>
  </section>
  <section class="two-col" aria-labelledby="growth-h">
    <div class="card">
      <h2 id="growth-h">${SERIES.growth.title}</h2>
      ${lineChart(SERIES.growth, { height: 150 })}
      ${srcLine('2019–2024', 'BPS')}
      <p class="note">2020 turun karena pandemi; sejak 2022 pertumbuhan kembali di atas 5%.</p>
    </div>
    <div class="card">
      <h2>Provinsi terpadat</h2>
      ${hbarChart(top10, { title: 'Sepuluh provinsi terpadat', rowHeight: 24 })}
      ${srcLine('2024', 'BPS')}
      <p class="note">Tiga provinsi di Jawa menampung 46,0% penduduk Indonesia — hampir separuhnya. <a href="#/daerah">Lihat tabel 38 provinsi →</a></p>
    </div>
  </section>`;
}

export function viewEkonomi() {
  return `
  <section class="page-head">
    <p class="eyebrow">Ekonomi</p>
    <h1>Seberapa besar dan seberapa stabil ekonomi Indonesia</h1>
    <p class="lede">PDB 2024 Rp22.139 triliun, tumbuh 5,03%. Inflasi Desember 2024 hanya 1,57%.</p>
  </section>
  <section class="two-col">
    <div class="card">
      <h2>${SERIES.growth.title}</h2>
      ${lineChart(SERIES.growth, { height: 150 })}
      ${srcLine('2019–2024', 'BPS')}
    </div>
    <div class="card">
      <h2>${SERIES.inflation.title}</h2>
      ${barChart(SERIES.inflation, { color: '#e8a33d', height: 150 })}
      ${srcLine('2019–2024', 'BPS')}
      <p class="note">Lonjakan 2022 mengikuti penyesuaian harga BBM bersubsidi.</p>
    </div>
  </section>
  <section class="card">
    <h2>${SECTORS.title}</h2>
    ${shareBars(SECTORS.values, { title: SECTORS.title })}
    ${srcLine('2024', 'BPS (dibulatkan)')}
    <p class="note">Industri pengolahan tetap penyumbang terbesar, hampir seperlima PDB.</p>
  </section>
  <section class="card">
    <h2>Perdagangan dan keuangan negara</h2>
    <table class="facts"><tbody>${TRADE.map(factRow).join('')}</tbody></table>
  </section>`;
}

export function viewPenduduk() {
  const total = PROVINCES.reduce((a, p) => a + p.pop, 0);
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10)
    .map((p) => ({ name: p.name, v: p.pop, label: fmt(p.pop, 1) + ' jt' }));
  return `
  <section class="page-head">
    <p class="eyebrow">Penduduk</p>
    <h1>281,6 juta jiwa, dua pertiga di antaranya usia kerja</h1>
    <p class="lede">Jumlah penduduk 38 provinsi di bawah ini 281,6 juta jiwa (BPS, 2024) — sama dengan angka nasional.</p>
  </section>
  <section class="two-col">
    <div class="card">
      <h2>${AGE.title}</h2>
      ${shareBars(AGE.values, { title: AGE.title })}
      ${srcLine('2024', 'BPS (perkiraan, dibulatkan)')}
      <p class="note">Rasio ketergantungan rendah: setiap 100 penduduk usia kerja menanggung sekitar 47 penduduk di luar usia kerja.</p>
    </div>
    <div class="card">
      <h2>Sepuluh provinsi terpadat</h2>
      ${hbarChart(top10, { title: 'Sepuluh provinsi terpadat', rowHeight: 24 })}
      ${srcLine('2024', 'BPS')}
    </div>
  </section>
  <section class="card">
    <h2>${SERIES.unemployment.title}</h2>
    ${barChart(SERIES.unemployment, { color: '#7a6a9a' })}
    ${srcLine('2019–2024', 'BPS')}
    <p class="note">Pengangguran melonjak saat pandemi 2020, lalu turun tiap tahun hingga 4,91% pada Agustus 2024.</p>
  </section>`;
}

export function viewPendidikan() {
  return `
  <section class="page-head">
    <p class="eyebrow">Pendidikan &amp; Kesehatan</p>
    <h1>Manusia Indonesia: sekolah lebih lama, hidup lebih panjang</h1>
    <p class="lede">Indeks Pembangunan Manusia 2024 mencapai 75,02 — kategori tinggi. Di baliknya ada lama sekolah yang naik dan harapan hidup yang memanjang.</p>
  </section>
  <section class="card">
    <h2>Enam angka pendidikan dan kesehatan</h2>
    <table class="facts"><tbody>${EDU_HEALTH.map(factRow).join('')}</tbody></table>
  </section>
  <section class="card">
    <h2>${SERIES.poverty.title}</h2>
    ${lineChart(SERIES.poverty, { color: '#b4502e', truncate: true })}
    ${srcLine('2019–2025', 'BPS')}
    <p class="note">Sumbu tidak mulai dari nol, supaya penurunan 1,67 poinnya terlihat.</p>
    <p class="note">Kemiskinan sempat naik saat pandemi, lalu turun empat tahun berturut-turut hingga 8,47% pada Maret 2025 — terendah yang pernah dicatat.</p>
  </section>`;
}

export function viewDaerah() {
  const total = PROVINCES.reduce((a, p) => a + p.pop, 0);
  const rows = [...PROVINCES].sort((a, b) => b.pop - a.pop).map((p, i) => {
    const share = (p.pop / total) * 100;
    const density = (p.pop * 1e6) / (p.area * 1e3);
    return `<tr data-name="${p.name}"><td class="num">${i + 1}</td><td>${p.name}</td>` +
      `<td class="num">${fmt(p.pop, 1)}</td><td class="num">${fmt(share, 1)}%</td>` +
      `<td class="num">sekitar ${Math.round(density).toLocaleString('id-ID')}</td></tr>`;
  }).join('');
  return `
  <section class="page-head">
    <p class="eyebrow">Daerah</p>
    <h1>38 provinsi, satu tabel</h1>
    <p class="lede">Cari provinsi lewat kotak di bawah, atau urutkan tabel dengan tombol.</p>
  </section>
  <section class="card">
    <h2>Peta pangsa penduduk, 2024</h2>
    ${tileMap(PROVINCES)}
    <p class="src">Sumber: BPS, 2024 · ubin mengikuti letak geografis; warna = pangsa penduduk</p>
    <p class="note">Klik ubin untuk melihat detail provinsi.</p>
  </section>
  <section class="card">
    <div class="controls">
      <label for="prov-search">Cari provinsi</label>
      <input id="prov-search" type="search" placeholder="mis. Jawa, Papua, Kalimantan…" autocomplete="off">
      <div class="sort-group" role="group" aria-label="Urutkan tabel">
        <span>Urutkan:</span>
        <button type="button" data-sort="pop" class="sort-btn active">Terpadat</button>
        <button type="button" data-sort="name" class="sort-btn">Nama A–Z</button>
        <button type="button" data-sort="density" class="sort-btn">Terpadat per km²</button>
      </div>
    </div>
    <div class="prov-detail" id="prov-detail" aria-live="polite"><p>Klik baris provinsi di tabel, atau ubin di peta, untuk melihat detailnya.</p></div>
    <p class="src">Sumber: BPS, 2024 (penduduk) · luas daratan BPS/BIG · pangsa &amp; kepadatan dihitung situs ini</p>
    <div class="table-wrap">
    <table class="provinces" id="prov-table">
      <caption class="visually-hidden">Penduduk, pangsa, dan kepadatan 38 provinsi Indonesia, 2024</caption>
      <thead><tr><th scope="col">#</th><th scope="col">Provinsi</th><th scope="col">Penduduk (juta)</th><th scope="col">Pangsa</th><th scope="col">Kepadatan (jiwa/km²)</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    </div>
    <p class="note" id="prov-count" aria-live="polite">Menampilkan 38 dari 38 provinsi.</p>
  </section>`;
}

export function viewMetodologi() {
  return `
  <section class="page-head">
    <p class="eyebrow">Metodologi &amp; Sumber</p>
    <h1>Dari mana angka-angka ini datang</h1>
    <p class="lede">Situs ini bukan lembaga statistik. Ia merangkum publikasi resmi dan menunjukkan sumber tiap angka, supaya pembaca bisa memeriksanya sendiri.</p>
  </section>
  <section class="card">
    <h2>Sumber data</h2>
    <table class="facts"><tbody>
      ${SOURCES.map((s) => `<tr><th scope="row">${s.name}</th><td>${s.what}</td><td>${s.url}</td></tr>`).join('')}
    </tbody></table>
  </section>
  <section class="card">
    <h2>Cara angka dihitung dan ditampilkan</h2>
    <ul class="methods">
      <li><strong>Angka apa adanya:</strong> nilai dari publikasi resmi ditulis seperti sumbernya, lengkap dengan tahun.</li>
      <li><strong>"Sekitar":</strong> angka yang dibulatkan, diperkirakan, atau diturunkan dari angka lain ditandai "sekitar".</li>
      <li><strong>Pangsa provinsi:</strong> penduduk provinsi dibagi jumlah penduduk 38 provinsi di tabel ini.</li>
      <li><strong>Kepadatan:</strong> penduduk dibagi luas daratan provinsi, dibulatkan ke jiwa per km² terdekat.</li>
      <li><strong>Grafik:</strong> digambar sebagai SVG dari data yang sama — tidak ada angka di grafik yang tidak ada di tabel atau teks.</li>
      <li><strong>Tidak ada yang diambil dari internet:</strong> situs ini sepenuhnya statis; semua angka tersimpan di berkasnya sendiri.</li>
    </ul>
  </section>
  <section class="card">
    <h2>Tentang NusaStats</h2>
    <p>NusaStats adalah situs peraga statistik Indonesia, dibuat untuk kompetisi make.fun "best national statistics site". Angka-angka di sini adalah ringkasan publikasi resmi hingga November 2026; untuk keputusan resmi, rujuk selalu publikasi sumbernya.</p>
    <p class="src">Dibuat November 2026 · ${META.note}</p>
  </section>`;
}
