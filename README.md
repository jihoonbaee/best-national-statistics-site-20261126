# NusaStats — Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/jihoonbaee/best-national-statistics-site-20261126/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/jihoonbaee/best-national-statistics-site-20261126/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme)

Situs statistik Indonesia yang sepenuhnya statis: delapan indikator kunci,
deret tahunan 2019–2025, dan tabel 38 provinsi yang bisa dicari dan diurutkan.
Setiap angka menampilkan sumber dan tahunnya (BPS, Bank Indonesia, Kementerian
Keuangan, Kementerian Kesehatan).

Dibangun untuk kompetisi make.fun "best national statistics site".

## Menjalankan

```sh
node serve.ts        # lalu buka http://localhost:8080
```

## Halaman

- `#/` — Dashboard: indikator kunci, pertumbuhan ekonomi, provinsi terpadat
- `#/ekonomi` — PDB, inflasi, sektor, perdagangan dan keuangan negara
- `#/penduduk` — Struktur umur, provinsi terpadat, pengangguran
- `#/pendidikan-kesehatan` — Pendidikan, kesehatan, kemiskinan
- `#/daerah` — Tabel 38 provinsi (cari + urutkan)
- `#/metodologi` — Sumber data dan cara angka dihitung

## Berkas sumber

- `app/index.html` — kerangka halaman
- `app/style.css` — seluruh tampilan (font sistem, tanpa unduhan)
- `app/data.js` — semua angka beserta sumber dan tahunnya
- `app/charts.js` — pembangun grafik SVG
- `app/views.js` — perender tiap halaman
- `app/main.js` — perute hash dan kontrol tabel provinsi
