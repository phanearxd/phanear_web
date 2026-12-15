# PHANEAR 3.0 — Corporate Business Ecosystem

Arsitektur ekosistem bisnis digital **PHANEAR** yang dirancang untuk GitHub Pages dengan standar transparansi fakta, pemisahan repository per domain, dan header keamanan Content-Security-Policy (CSP).

## Struktur Paket
1. `phanear_web/` — Portal korporat utama (`www.phanear.my.id`)
   - `index.html`: Homepage korporat, profil founder terverifikasi, ringkasan portofolio, dan pusat navigasi.
   - `pages/portfolio.html`: Matriks portofolio empat unit bisnis beserta status operasional jujur.
   - `pages/investor.html`: Tesis strategis, model pendapatan, tata kelola modal, dan FAQ.
   - `pages/partnership.html`: Formulir interaktif penyusun draf proposal kemitraan.
   - `pages/documents.html`: Lembar fakta eksekutif siap cetak PDF (`window.print()`) dan aset vektor SVG.
   - `pages/governance.html`: Pengungkapan status brand independen dan kepatuhan anti-klaim berlebih.
   - `pages/privacy.html` & `pages/terms.html`: Kebijakan privasi statis & ketentuan penggunaan (yurisdiksi RI).
2. `phanear-clothing/` — Microsite unit pakaian (`clothing.phanear.my.id`)
3. `phanear-charnesia/` — Microsite perdagangan briket arang & energi biomassa (`charnesia.phanear.my.id`)
4. `phanear-kompas/` — Microsite media digital & literasi bisnis/hukum (`kompas.phanear.my.id`)
5. `phanear-topup/` — Microsite etalase produk digital & voucher gim (`topup.phanear.my.id`)

## Panduan Deployment Singkat (GitHub Pages)
1. Buat 5 repository terpisah di GitHub sesuai nama folder masing-masing.
2. Unggah seluruh isi tiap folder ke root repository masing-masing (pastikan `index.html` dan `CNAME` berada di root).
3. Aktifkan **Settings -> Pages -> Deploy from a branch (`main` / `root`)** dan centang **Enforce HTTPS**.
4. Arahkan DNS `CNAME` di registrar domain (DomaiNesia) ke `<username>.github.io`.
