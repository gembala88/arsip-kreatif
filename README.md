# ARSIP KREATIF

Toko file digital: mockup dan file mentah desain website siap pakai, plus file
keamanan. Semua harga dalam USD. Tidak ada harga Rupiah di situs ini.

## Isi

- **320 desain website** dalam **16 kategori**, masing-masing 20 desain:
  Marketplace, Company Profile, Landing Page, Fashion Store, Restaurant,
  Clinic, Property, Portfolio, Digital Invitation, Dashboard, Blog,
  SaaS and Startup, Travel and Hotel, Education and Online Courses,
  News and Magazines, Creative and Digital Agencies.
- **Harga katalog: $20 - $50** per desain.
- **Paket:** Landing $20, Bisnis $35, Marketplace & Sistem $50.
- **Bundle semua kategori: $50.**
- **File security: 3 produk @ $125.**
- **Add-on: $10 - $20.**

## Cara buka lokal

Situs statis, tanpa build dan tanpa server backend:

```sh
python3 -m http.server 8000
```

Lalu buka http://localhost:8000/ di browser. Membuka `index.html`
langsung dari file juga bisa, tapi beberapa browser membatasi pemuatan
script lokal, jadi server lokal di atas lebih aman.

## Struktur

```text
index.html                 Halaman utama
assets/css/style.css       Semua gaya situs
assets/js/app.js           Logika situs + data katalog (harga, kategori, deskripsi)
assets/js/imgdata-01.js    Gambar mockup (base64), bagian 1 dari 7
assets/js/imgdata-02.js    Gambar mockup (base64), bagian 2 dari 7
...
assets/js/imgdata-07.js    Gambar mockup (base64), bagian 7 dari 7
```

## Catatan teknis

Situs ini awalnya satu file HTML 202 MB dengan 653 gambar inline
(321 gambar unik, masing-masing dipakai dua kali: versi penuh dan
thumbnail). Supaya muat di GitHub (batas 100 MB per file), situs
dipecah jadi file-file di atas dan gambarnya dikompres ulang
(lebar maks 1000 px, JPEG kualitas 72; PNG ber-transparansi jadi
WebP). Total repo sekitar 37 MB. Gambar dimuat sebagai data URI
dari `window.__I` sebelum `app.js` jalan, jadi tampilan katalog
tetap sama.

Pembayaran memakai wallet yang tertulis di konfigurasi situs
(`0xE4757A4002b9528d84fab739b6dC03261d11b5A5`, USDT dan BNB di BSC).
Situs ini tidak menyimpan private key, seed phrase, atau password
apa pun.

## Lisensi

Hak cipta ARSIP KREATIF. File yang dibeli memakai lisensi yang
tertulis di halaman produk masing-masing.
