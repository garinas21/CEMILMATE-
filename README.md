# CemilMaté Promotional Website

Landing page promosi CemilMaté menggunakan React + Vite + Tailwind CSS (dengan custom CSS untuk styling detail).

## Fitur
- Single-page promotional website
- Responsive desktop dan mobile
- Hero section dengan aset produk CemilMaté
- Keunggulan produk
- Showcase Mustofrench, Makaroniq, dan Bagorich
- Tentang CemilMaté
- CTA ke WhatsApp
- Link Instagram dan TikTok

## Menjalankan project

Pastikan Node.js sudah terpasang (disarankan Node.js 20 atau lebih baru).

```bash
npm install
npm run dev
```

Buka URL lokal yang ditampilkan Vite, biasanya `http://localhost:5173`.

## Build production

```bash
npm run build
npm run preview
```

Hasil build tersedia di folder `dist`.

## Menyesuaikan kontak WhatsApp

Buka `src/App.jsx`, lalu cari fungsi `whatsappLink()`.
Saat ini link menggunakan format WhatsApp share dengan pesan otomatis karena nomor WhatsApp bisnis belum diberikan.
Jika sudah memiliki nomor, ubah URL menjadi:

```js
return `https://wa.me/62XXXXXXXXXX?text=${encodeURIComponent(message)}`
```

Gunakan nomor format internasional tanpa tanda `+`, spasi, atau strip.

## Aset
Semua gambar logo dan produk yang disediakan untuk website berada di `src/assets/`.
