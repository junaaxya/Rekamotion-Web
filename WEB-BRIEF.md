# Brief website RekaMotion Studio

Dokumen ini adalah sumber kebenaran untuk isi website. Kalau ragu soal fitur, harga, atau klaim, ikuti dokumen ini dan tanyakan ke owner.

## 1. Produknya apa
**RekaMotion Studio** (dari **RekaMotion Labs**) adalah aplikasi desktop yang mengubah ide singkat menjadi video animasi pendek.

Alurnya:
1. Pilih gaya video.
2. Tulis ide di chat, misalnya "cerita satpam yang telat sepuluh menit, 30 detik".
3. AI menulis cerita dan adegannya. RekaMotion menyusun animasi, caption, narasi suara, musik, dan efek suara.
4. Lihat preview langsung, minta revisi lewat chat, lalu ekspor MP4.

Slogan: **Imagine. Prompt. Animate.**

Untuk siapa: kreator TikTok, Reels, dan Shorts, UMKM yang butuh video promo, serta guru atau penjelas yang butuh video edukasi.

## 2. Fitur yang BOLEH ditulis (sudah ada di aplikasi)
- Chat dengan AI untuk membuat dan merevisi video, dengan preview langsung di sebelahnya.
- Banyak gaya video. Yang paling matang: **Twist Story 9:16** (cerita misteri sehari-hari dengan tokoh 3D bergaya kartun). Gaya lain: What-If Story 3D, Stickman Story, Social Reels 9:16, Flat Explainer, 3D Showcase, Kinetic Typography, News Flash, Product Promo, Stats Infographic, Tutorial Steps, History Timeline, dan lainnya.
- Video vertikal 9:16 maupun horizontal, sampai 3 menit.
- Narasi suara AI (bisa didengar dulu sebelum dipilih), caption yang selaras dengan suara, musik, dan efek suara otomatis.
- Cek kualitas otomatis (teks terlalu kecil, caption meleset, adegan tanpa gerakan) sebelum ekspor.
- Ekspor MP4.
- Tiru gaya dari link video sebagai referensi.
- **Tanpa API key:** pengguna login, membeli paket bulanan, lalu memilih model AI dari daftar. Pengguna yang punya AI sendiri bisa memakai aplikasi tanpa paket.
- Semua gaya, alat, dan ekspor sama di semua paket, tanpa watermark. Paket hanya membedakan token, model, dan suara.
- Hanya Twist Story yang berstatus Teruji. Gaya lain ditulis sebagai Eksperimen.

## 3. Yang BELUM boleh dijanjikan
- Tanggal rilis dan tombol download aktif. Tulis "Segera hadir".
- Aplikasi Mac. Rilis pertama untuk Windows dan Linux. Tulis "Windows dan Linux, segera hadir".
- Posting otomatis ke TikTok, Instagram, atau YouTube.
- Aplikasi web atau HP. RekaMotion adalah aplikasi desktop.
- Angka pengguna, testimoni, atau logo klien. Jangan dikarang.
- "Gratis selamanya" atau "tanpa batas".

## 4. Harga (CONTOH, belum final)
Simpan di satu file data, misalnya `src/data/packages.json`, agar mudah diganti owner.

| Paket | Harga | Isi |
|---|---|---|
| Lite | Rp19.000/bulan | 1 juta token |
| Creator | Rp49.000/bulan | 3 juta token |
| Pro | Rp99.000/bulan | 7 juta token |
| Studio | Rp199.000/bulan | 16 juta token |

Tampilkan catatan: "Harga dapat berubah. Model AI yang lebih kuat memakai token lebih banyak per video." Jangan menulis berapa video per paket sampai owner memberi angkanya.

## 5. Brand
- Logo: `public/brand/logo.svg` dan `public/brand/logo-512.png`.
- Warna aksen: `#ff6b3d` (hover `#ff8259`). Teks di atas aksen: `#1b0b04`.
- Tema terang sebagai bawaan (keputusan owner 23 Desember 2026), tema gelap lewat tombol. Kesan yang dituju: modern, ramah, kreatif, tidak terlihat seperti template AI generik.
- Bahasa utama Indonesia dengan nada santai tapi jelas. Bahasa Inggris menyusul.
- Video contoh dan screenshot akan diberikan owner. Sementara itu, pakai placeholder yang diberi tanda jelas, misalnya `TODO: video contoh dari owner`.

## 6. Halaman
1. **Beranda:** panggung yang mengetik sebuah ide, memutar video hasilnya, dan mengubah latar menjadi dunia video itu (`src/data/ideas.ts`, dekornya di `public/media/dunia` dari mesin animasi kita), cara kerja 3 langkah, contoh revisi, galeri gaya yang bergerak, jalur suara/caption/musik, tampilan aplikasi, harga, dan FAQ. Klipnya di `public/video` (posternya di `public/media/klip`), semuanya dibuat di RekaMotion Studio.
2. **Harga:** dibaca dari `packages.json`.
3. **Download:** Windows dan Linux, dengan tombol nonaktif bertuliskan "Segera hadir".
4. **Kebijakan Privasi**, **Syarat Layanan**, **Pengembalian Dana**, dan **Lisensi:** diberi banner "Draf, belum berlaku" sampai owner menyetujuinya.
5. **/akun:** halaman kosong untuk login dan beli token. Backend-nya ada di server RekaMotion dan kontrak API-nya akan diberikan nanti. Jangan membuat backend sendiri.

## 7. Teknologi yang disarankan
- **Astro + Tailwind CSS**, output statis.
- Hosting: Cloudflare Workers, file statis (`wrangler.jsonc`); video wajib di `public/video` supaya bisa diputar di Safari (`worker.js`). Alamat: `rekamotion.navashove.web.id`.
- Ringan dan cepat: target Lighthouse di atas 90, gambar dioptimasi, video contoh pakai `preload="none"` dan poster.

## 8. Aturan
- **Jangan menyalin** teks, gambar, desain, atau kode dari situs lain, termasuk studio.tayang.app. Situs lain boleh dilihat hanya sebagai inspirasi umum.
- Jangan memasang analytics, chat widget, pixel, atau script pihak ketiga tanpa izin owner.
- Jangan menulis API key, token, atau rahasia apa pun di repo. Repo ini publik.
- Font dan ikon harus berlisensi bebas (misalnya Google Fonts, Lucide). Catat sumbernya di `CREDITS.md`.
- Jangan menambah dependency tanpa alasan.
