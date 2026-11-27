// NusaStats — main.js
// Titik masuk situs: perute hash dan pengkabelan kontrol. Rute:
//   #/                     Dashboard
//   #/ekonomi              Ekonomi
//   #/penduduk             Penduduk
//   #/pendidikan-kesehatan Pendidikan & Kesehatan
//   #/daerah               Tabel 38 provinsi
//   #/metodologi           Metodologi & Sumber
// Rute yang tidak dikenal jatuh ke Dashboard.

import { viewDashboard, viewEkonomi, viewPenduduk, viewPendidikan, viewDaerah, viewMetodologi } from './views.js';
import { PROVINCES } from './data.js';
import { fmt } from './charts.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.nav a')];

const ROUTES = {
  '/': { view: viewDashboard, label: 'Dashboard' },
  '/ekonomi': { view: viewEkonomi, label: 'Ekonomi' },
  '/penduduk': { view: viewPenduduk, label: 'Penduduk' },
  '/pendidikan-kesehatan': { view: viewPendidikan, label: 'Pendidikan & Kesehatan' },
  '/daerah': { view: viewDaerah, label: 'Daerah' },
  '/metodologi': { view: viewMetodologi, label: 'Metodologi & Sumber' },
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const route = currentRoute();
  app.innerHTML = ROUTES[route].view();
  for (const a of navLinks) {
    const href = a.getAttribute('href');
    if (href === '#' + route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  // Di layar kecil navigasi bisa digeser: pastikan tautan halaman aktif terlihat.
  const activeLink = navLinks.find((a) => a.getAttribute('aria-current') === 'page');
  if (activeLink) activeLink.scrollIntoView({ inline: 'center', block: 'nearest' });
  document.title = `${ROUTES[route].label} — NusaStats`;
  if (route === '/daerah') wireProvinceTable();
  window.scrollTo(0, 0);
}

// Kontrol tabel provinsi: cari dan urutkan. Semua logika jalan di sini,
// setelah halaman Daerah dirender.
function wireProvinceTable() {
  const search = document.getElementById('prov-search');
  const table = document.getElementById('prov-table');
  const count = document.getElementById('prov-count');
  const detail = document.getElementById('prov-detail');
  const buttons = [...document.querySelectorAll('.sort-btn')];
  const total = PROVINCES.reduce((a, p) => a + p.pop, 0);
  let sortKey = 'pop';
  let query = '';

  function rowData(p) {
    return {
      name: p.name,
      pop: p.pop,
      area: p.area,
      share: (p.pop / total) * 100,
      density: (p.pop * 1e6) / (p.area * 1e3),
    };
  }

  // Kartu detail provinsi: klik baris tabel atau ubin peta.
  function showDetail(name) {
    const p = PROVINCES.find((x) => x.name === name);
    if (!p || !detail) return;
    const d = rowData(p);
    const rank = [...PROVINCES].sort((a, b) => b.pop - a.pop).findIndex((x) => x.name === name) + 1;
    detail.innerHTML = `<p><strong>${d.name}</strong> — peringkat ${rank} dari 38 provinsi · ` +
      `penduduk ${fmt(d.pop, 1)} juta jiwa (pangsa ${fmt(d.share, 1)}%) · ` +
      `kepadatan sekitar ${Math.round(d.density).toLocaleString('id-ID')} jiwa/km² · ` +
      `luas daratan ${fmt(d.area, 1)} ribu km².</p>`;
    for (const tr of table.querySelectorAll('tbody tr')) {
      tr.classList.toggle('selected', tr.dataset.name === name);
    }
  }

  function compare(a, b) {
    if (sortKey === 'name') return a.name.localeCompare(b.name, 'id');
    if (sortKey === 'density') return b.density - a.density;
    return b.pop - a.pop;
  }

  function refresh() {
    const q = query.trim().toLowerCase();
    const list = PROVINCES.map(rowData)
      .filter((p) => !q || p.name.toLowerCase().includes(q))
      .sort(compare);
    if (list.length === 0) {
      table.querySelector('tbody').innerHTML =
        `<tr><td colspan="5">Tidak ada provinsi yang cocok dengan “${query.trim()}”. Coba kata lain.</td></tr>`;
    } else {
      table.querySelector('tbody').innerHTML = list.map((p, i) =>
      `<tr data-name="${p.name}"><td class="num">${i + 1}</td><td>${p.name}</td>` +
      `<td class="num">${fmt(p.pop, 1)}</td><td class="num">${fmt(p.share, 1)}%</td>` +
      `<td class="num">sekitar ${Math.round(p.density).toLocaleString('id-ID')}</td></tr>`).join('');
    }
    count.textContent = list.length === PROVINCES.length
      ? `Menampilkan 38 dari 38 provinsi.`
      : `Menampilkan ${list.length} dari 38 provinsi untuk “${query.trim()}”.`;
  }

  search.addEventListener('input', () => { query = search.value; refresh(); });
  for (const b of buttons) {
    b.addEventListener('click', () => {
      sortKey = b.dataset.sort;
      for (const other of buttons) other.classList.toggle('active', other === b);
      refresh();
    });
  }
  table.querySelector('tbody').addEventListener('click', (ev) => {
    const tr = ev.target.closest('tr[data-name]');
    if (tr) showDetail(tr.dataset.name);
  });
  const tilemap = document.querySelector('.tilemap');
  if (tilemap) {
    tilemap.addEventListener('click', (ev) => {
      const tile = ev.target.closest('.tile[data-province]');
      if (tile) showDetail(tile.dataset.province);
    });
  }
}

window.addEventListener('hashchange', render);
// Bila viewport berubah (mis. putar HP / ubah ukuran jendela), pastikan
// tautan halaman aktif tetap terlihat di navigasi yang bisa digeser.
window.addEventListener('resize', () => {
  const active = navLinks.find((a) => a.getAttribute('aria-current') === 'page');
  if (active) active.scrollIntoView({ inline: 'center', block: 'nearest' });
});
render();
