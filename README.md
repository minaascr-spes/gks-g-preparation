# GKS-G 2027 Prep

Website statis (HTML/CSS/JS, tanpa build) untuk persiapan Global Korea Scholarship Graduate 2027.

## Deploy ke Vercel

**Cara 1 — GitHub (disarankan)**
1. Buat repo baru di GitHub, unggah semua file ini.
2. Buka vercel.com, klik **Add New → Project**, pilih repo.
3. Framework Preset: **Other**. Biarkan Build Command dan Output Directory kosong. Klik **Deploy**.

**Cara 2 — CLI**
```
npm i -g vercel
vercel        # preview
vercel --prod # produksi
```

## Memperbarui konten
- Tanggal estimasi: `app.js` (konstanta `target`) dan bagian Timeline di `index.html`.
- Checklist dokumen: array `DOCS` di `app.js`.
- Pertanyaan wawancara: array `QA` di `app.js`.
- Setelah panduan resmi GKS-G 2027 terbit (perkiraan awal Feb 2027), cocokkan semua tanggal dan dokumen.

Progres pengguna (checklist, draf, daftar universitas) tersimpan di localStorage browser masing-masing.
