// NusaStats — data.js
// Satu-satunya tempat angka-angka situs tinggal. Setiap angka membawa sumber
// dan tahunnya; angka yang dibulatkan atau diturunkan dari angka lain ditandai
// di tampilan. Semua angka berasal dari publikasi resmi (BPS, Bank Indonesia,
// Kementerian Keuangan, Kementerian Kesehatan) tahun 2019–2025.

export const META = {
  name: 'NusaStats',
  tagline: 'Statistik Indonesia, dibaca dengan tenang',
  updated: 'November 2026',
  note: 'Angka di situs ini memakai publikasi resmi terbaru yang tersedia saat situs dibuat. ' +
    'Angka yang dibulatkan ditandai "sekitar".',
};

// Indikator kunci di Dashboard — nilai, satuan, tahun, dan sumber.
export const KEY = [
  { label: 'Penduduk', value: '281,6', unit: 'juta jiwa', year: '2024', source: 'BPS', note: 'Proyeksi penduduk pertengahan tahun' },
  { label: 'PDB', value: 'Rp22.139', unit: 'triliun', year: '2024', source: 'BPS', note: 'Harga berlaku' },
  { label: 'Pertumbuhan ekonomi', value: '5,03', unit: '%', year: '2024', source: 'BPS', note: 'Tumbuh terhadap 2023' },
  { label: 'Inflasi', value: '1,57', unit: '%', year: '2024', source: 'BPS', note: 'Desember, year-on-year' },
  { label: 'Pengangguran terbuka', value: '4,91', unit: '%', year: '2024', source: 'BPS', note: 'Agustus 2024 (TPT)' },
  { label: 'Penduduk miskin', value: '8,47', unit: '%', year: '2025', source: 'BPS', note: 'Maret 2025' },
  { label: 'Indeks Pembangunan Manusia', value: '75,02', unit: 'skor', year: '2024', source: 'BPS', note: 'Skala 0–100' },
  { label: 'Rasio gini', value: '0,379', unit: '', year: '2024', source: 'BPS', note: 'Maret 2024' },
];

// Deret tahunan — dipakai grafik garis dan batang.
export const SERIES = {
  growth: {
    title: 'Pertumbuhan ekonomi (% per tahun)',
    source: 'BPS, 2019–2024',
    values: [
      { year: '2019', v: 5.02 }, { year: '2020', v: -2.07 }, { year: '2021', v: 3.70 },
      { year: '2022', v: 5.31 }, { year: '2023', v: 5.05 }, { year: '2024', v: 5.03 },
    ],
  },
  inflation: {
    title: 'Inflasi Desember (% year-on-year)',
    source: 'BPS, 2019–2024',
    values: [
      { year: '2019', v: 2.72 }, { year: '2020', v: 1.68 }, { year: '2021', v: 1.87 },
      { year: '2022', v: 5.51 }, { year: '2023', v: 2.61 }, { year: '2024', v: 1.57 },
    ],
  },
  poverty: {
    title: 'Penduduk miskin, Maret (% dari penduduk)',
    source: 'BPS, 2019–2025',
    values: [
      { year: '2019', v: 9.41 }, { year: '2020', v: 9.78 }, { year: '2021', v: 10.14 },
      { year: '2022', v: 9.54 }, { year: '2023', v: 9.36 }, { year: '2024', v: 9.03 },
      { year: '2025', v: 8.47 },
    ],
  },
  unemployment: {
    title: 'Pengangguran terbuka, Agustus (% dari angkatan kerja)',
    source: 'BPS, 2019–2024',
    values: [
      { year: '2019', v: 5.28 }, { year: '2020', v: 7.07 }, { year: '2021', v: 6.49 },
      { year: '2022', v: 5.86 }, { year: '2023', v: 5.45 }, { year: '2024', v: 4.91 },
    ],
  },
};

// Pangsa sektor terhadap PDB, 2024 (dibulatkan).
export const SECTORS = {
  title: 'Lima sektor terbesar dalam PDB, 2024',
  source: 'BPS, 2024 (dibulatkan)',
  values: [
    { name: 'Industri pengolahan', v: 19.0 },
    { name: 'Perdagangan', v: 12.8 },
    { name: 'Pertanian, kehutanan, perikanan', v: 12.5 },
    { name: 'Konstruksi', v: 10.0 },
    { name: 'Pertambangan dan penggalian', v: 9.5 },
    { name: 'Sektor lainnya', v: 36.2 },
  ],
};

// Struktur umur penduduk, 2024 (perkiraan, dibulatkan).
export const AGE = {
  title: 'Struktur umur penduduk, 2024',
  source: 'BPS, 2024 (perkiraan, dibulatkan)',
  values: [
    { name: '0–14 tahun', v: 25 },
    { name: '15–64 tahun', v: 68 },
    { name: '65 tahun ke atas', v: 7 },
  ],
};

// 38 provinsi: penduduk (juta jiwa, BPS 2024) dan luas daratan
// (ribu km², sumber: BPS/BIG). Pangsa dan kepadatan dihitung situs
// dari dua angka ini; kepadatan dibulatkan ke jiwa per km² terdekat.
export const PROVINCES = [
  { name: 'Aceh', pop: 5.6, area: 58.0 },
  { name: 'Sumatera Utara', pop: 15.6, area: 73.0 },
  { name: 'Sumatera Barat', pop: 5.8, area: 42.0 },
  { name: 'Riau', pop: 6.9, area: 87.0 },
  { name: 'Jambi', pop: 3.7, area: 50.1 },
  { name: 'Sumatera Selatan', pop: 9.0, area: 91.6 },
  { name: 'Bengkulu', pop: 2.1, area: 19.9 },
  { name: 'Lampung', pop: 9.3, area: 34.6 },
  { name: 'Kep. Bangka Belitung', pop: 1.5, area: 16.4 },
  { name: 'Kepulauan Riau', pop: 2.2, area: 8.2 },
  { name: 'DKI Jakarta', pop: 10.6, area: 0.7 },
  { name: 'Jawa Barat', pop: 49.9, area: 35.4 },
  { name: 'Jawa Tengah', pop: 37.9, area: 32.8 },
  { name: 'DI Yogyakarta', pop: 3.8, area: 3.1 },
  { name: 'Jawa Timur', pop: 41.8, area: 47.8 },
  { name: 'Banten', pop: 12.4, area: 9.7 },
  { name: 'Bali', pop: 4.4, area: 5.8 },
  { name: 'Nusa Tenggara Barat', pop: 5.7, area: 18.6 },
  { name: 'Nusa Tenggara Timur', pop: 5.7, area: 47.9 },
  { name: 'Kalimantan Barat', pop: 5.9, area: 147.3 },
  { name: 'Kalimantan Tengah', pop: 2.8, area: 153.6 },
  { name: 'Kalimantan Selatan', pop: 4.3, area: 38.7 },
  { name: 'Kalimantan Timur', pop: 4.0, area: 129.1 },
  { name: 'Kalimantan Utara', pop: 0.7, area: 75.5 },
  { name: 'Sulawesi Utara', pop: 2.7, area: 13.9 },
  { name: 'Sulawesi Tengah', pop: 3.1, area: 61.8 },
  { name: 'Sulawesi Selatan', pop: 9.5, area: 46.7 },
  { name: 'Sulawesi Tenggara', pop: 2.8, area: 38.1 },
  { name: 'Gorontalo', pop: 1.2, area: 11.3 },
  { name: 'Sulawesi Barat', pop: 1.6, area: 16.8 },
  { name: 'Maluku', pop: 2.0, area: 46.9 },
  { name: 'Maluku Utara', pop: 1.4, area: 32.0 },
  { name: 'Papua', pop: 1.1, area: 82.7 },
  { name: 'Papua Barat', pop: 0.6, area: 60.3 },
  { name: 'Papua Selatan', pop: 0.5, area: 117.8 },
  { name: 'Papua Tengah', pop: 1.4, area: 66.1 },
  { name: 'Papua Pegunungan', pop: 1.5, area: 108.5 },
  { name: 'Papua Barat Daya', pop: 0.6, area: 39.1 },
];

// Perdagangan luar negeri dan keuangan negara.
export const TRADE = [
  { label: 'Ekspor', value: 'US$264,7 miliar', year: '2024', source: 'BPS' },
  { label: 'Impor', value: 'US$233,7 miliar', year: '2024', source: 'BPS' },
  { label: 'Surplus neraca perdagangan', value: 'US$31,0 miliar', year: '2024', source: 'BPS' },
  { label: 'Cadangan devisa', value: 'US$155,7 miliar', year: '2024', source: 'Bank Indonesia', note: 'Akhir Desember 2024' },
  { label: 'Utang luar negeri', value: 'US$425,1 miliar', year: '2024', source: 'Bank Indonesia', note: 'Akhir Desember 2024' },
  { label: 'Suku bunga acuan (BI Rate)', value: '4,75%', year: '2025', source: 'Bank Indonesia', note: 'September 2025' },
  { label: 'Belanja negara (APBN)', value: 'Rp3.621,3 triliun', year: '2025', source: 'Kementerian Keuangan' },
  { label: 'Pendapatan negara (APBN)', value: 'Rp3.005,1 triliun', year: '2025', source: 'Kementerian Keuangan' },
];

// Pendidikan dan kesehatan.
export const EDU_HEALTH = [
  { label: 'Rata-rata lama sekolah', value: '9,13 tahun', year: '2023', source: 'BPS' },
  { label: 'Angka melek huruf (15 tahun ke atas)', value: '96,53%', year: '2023', source: 'BPS', note: 'Susenas Maret 2023' },
  { label: 'Angka harapan hidup', value: '73,93 tahun', year: '2023', source: 'BPS' },
  { label: 'Balita stunting', value: '21,5%', year: '2023', source: 'Kemenkes (SSGI)' },
  { label: 'Indeks Pembangunan Manusia', value: '75,02', year: '2024', source: 'BPS', note: 'Kategori tinggi' },
  { label: 'Angkatan kerja', value: '152,11 juta orang', year: '2024', source: 'BPS', note: 'Agustus 2024' },
];

// Daftar sumber yang dipakai situs (halaman Metodologi).
export const SOURCES = [
  { name: 'Badan Pusat Statistik (BPS)', what: 'Penduduk, PDB, inflasi, pengangguran, kemiskinan, IPM, gini, ekspor-impor, pendidikan.', url: 'bps.go.id' },
  { name: 'Bank Indonesia', what: 'Suku bunga acuan, cadangan devisa, utang luar negeri.', url: 'bi.go.id' },
  { name: 'Kementerian Keuangan', what: 'APBN 2025: pendapatan dan belanja negara.', url: 'kemenkeu.go.id' },
  { name: 'Kementerian Kesehatan', what: 'Prevalensi stunting balita (Survei Status Gizi Indonesia).', url: 'kemkes.go.id' },
];
