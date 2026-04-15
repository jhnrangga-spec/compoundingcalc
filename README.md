# The Magic of Compounding

Aplikasi web statis yang elegan untuk menjelaskan keajaiban **compounding effect** —
investasi finansial, pengembangan skill, pembelajaran, kebiasaan, dan lainnya.

Dilengkapi:

- **Kalkulator Compound Interest** interaktif (modal awal, setoran bulanan, return tahunan, durasi)
- **Visualisasi grafik** dengan Chart.js (pertumbuhan portofolio vs total setoran)
- **Cerita "Penny Doubling"** — 1 rupiah digandakan selama 30 hari
- **Skill 1% better every day** — slider interaktif (1.01^365 = 37.78x)
- **Perbandingan** +1% vs −1% per hari
- **6 area kehidupan** di mana compounding bekerja (uang, skill, kesehatan, relasi, karya, reputasi)
- **3 prinsip** agar compounding bekerja

## Tumpukan teknologi

- HTML, CSS murni, dan vanilla JavaScript
- [Chart.js](https://www.chartjs.org/) via CDN untuk visualisasi
- Google Fonts (Fraunces serif + Inter sans)
- Tidak ada build step — siap deploy

## Deploy ke Vercel

1. Push repo ke GitHub.
2. Di Vercel, import project → pilih repo.
3. Framework Preset: **Other** (atau biarkan auto-detect).
4. Build command: **kosongkan** (atau `echo "static"`). Output dir: `./` (root).
5. Deploy. Selesai.

Atau pakai Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Struktur file

```
.
├── index.html       # Markup
├── styles.css       # Styling (dark + gold accent)
├── script.js        # Kalkulator & chart logic
├── vercel.json      # Config deploy (headers keamanan)
└── README.md
```

## Local preview

Cukup buka `index.html` di browser. Atau jalankan server statis:

```bash
python3 -m http.server 3000
# atau
npx serve
```

---

Dibangun dengan keyakinan bahwa konsistensi kecil, setiap hari, menciptakan hasil yang luar biasa.
