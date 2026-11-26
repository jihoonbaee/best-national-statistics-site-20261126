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
  document.title = `${ROUTES[route].label} — NusaStats`;
  // Pindahkan fokus ke judul halaman supaya pembaca layar tahu halaman berganti.
  const heading = app.querySelector('h1');
  if (heading) {
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
  }
  if (route === '/daerah') wireProvinceTable();
  window.scrollTo(0, 0);
}

// Kontrol tabel provinsi: cari dan urutkan. Semua logika jalan di sini,
// setelah halaman Daerah dirender.
function wireProvinceTable() {
  const search = document.getElementById('prov-search');
  const table = document.getElementById('prov-table');
  const count = document.getElementById('prov-count');
  const buttons = [...document.querySelectorAll('.sort-btn')];
  const total = PROVINCES.reduce((a, p) => a + p.pop, 0);
  let sortKey = 'pop';
  let query = '';

  function rowData(p) {
    return {
      name: p.name,
      pop: p.pop,
      share: (p.pop / total) * 100,
      density: (p.pop * 1e6) / (p.area * 1e3),
    };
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
      `<tr><td class="num">${i + 1}</td><td>${p.name}</td>` +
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
}

window.addEventListener('hashchange', render);
render();
