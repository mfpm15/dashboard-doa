# Doa Teduh

Website untuk membaca doa dari ponsel dengan pustaka Doa Teduh.

**Website:** https://doa-solat.netlify.app/teduh/index.html

## Isi lengkap yang sudah langsung tersedia

- 13 fase dan 126 bagian bacaan dari kedua dokumen doa komprehensif.
- 99 Asmaul Husna dengan 101 bagian bacaan (dua variasi untuk nomor 34 dan 35).
- 7.578 blok konten, termasuk doa dan hajat pribadi lengkap.
- 130 bacaan pilihan dari Al-Qur’an, hadis, adaptasi dan munajat pribadi.
- [Untuk Zelin](https://doa-solat.netlify.app/teduh/index.html#zelin) berisi cerita nama dan 18 bacaan keluarga. [Doa umum](https://doa-solat.netlify.app/teduh/index.html#doa-umum) menyusun 43 bacaan menurut hajat. Kedua halaman memakai ID bersama.
- Koleksi Doa Nabi ﷺ dan Doa Al-Qur’an dengan pencarian Arab, Latin, dan Indonesia. Beranda menyediakan pintasan berdasarkan hajat dan pencarian umum.
- Satu panel bacaan panjang terbuka pada satu waktu. Beranda dapat membuka kembali bagian terakhir yang dibaca di browser.
- Doa pribadi panjang: akses langsung ke **Doa Penutup Agung** dari beranda, kategori Doa Pribadi, dan tautan `#baca/doa-pribadi-panjang`. Seluruh 92 blok asli dari penutup Fase 13 dibaca tanpa menggandakan data.
- Rangkaian setelah salat 9/19 tahap, penghitung 33 kali, pencarian, bookmark, ukuran huruf, serta PWA offline.

## Source of truth

`public/teduh/data.js` dan `public/teduh/extras.js` berisi teks asli dari file HTML Doa Teduh v3.4 yang diberikan pemilik. Data ini **tidak dihasilkan ulang** saat build Netlify. Perubahan doa harus dilakukan dengan mengedit file tersebut; CI memvalidasi kelengkapannya.

```
public/teduh/
  index.html app.js style.css
  data.js extras.js doa-nabi.js doa-quran.js keluarga.js
  guide.js salat.js munajat99.js
  sw.js manifest.webmanifest icon.svg
scripts/
  validate-reader.mjs write-deploy-meta.mjs
src/app/
  page.tsx layout.tsx viewport.ts
```

Next.js masih dipakai sebagai shell redirect karena adaptor Netlify aktif memerlukannya. Bacaan dan UI utama merupakan aplikasi statis ringan.

## Pengembangan dan deployment

Node.js 22 diperlukan.

```bash
npm ci
npm run build
npm run validate
npm run dev
```

Push ke `main` memicu Netlify otomatis. GitHub Actions memeriksa SHA commit produksi serta berkas UI dan doa lengkap.

## Privasi

**Pemilik secara eksplisit mengizinkan teks doa dan hajat pribadinya diterbitkan pada repository publik ini.** Artinya, konten dapat diakses, diunduh, dicari, dan disalin publik. Penghapusan file pada commit baru tidak menghapus isi dari riwayat Git. Jangan tambahkan kata sandi, token, nomor identitas, atau informasi rahasia lain.

## Validasi dalil

Isi dipertahankan sesuai file asli, bukan ditulis ulang atau diklaim telah sahih seluruhnya. Pemeriksaan sumber, lafal dan penilaian hadis pada 13 fase masih belum tuntas. Urutan doa setelah salat merupakan panduan praktis, bukan satu tata cara wajib.

## Pemulihan

Branch `backup/pre-static-cleanup-2026-11-13` tersedia sebagai titik pemulihan sebelum pembersihan lama.

## Munajat pribadi 99 unsur (v3.8.0)

Beranda dan kategori Doa Pribadi kini membuka `#baca/doa-pribadi-99`: 99 permohonan Indonesia dalam 13 kelompok, pembuka dan doa bersumber, serta seluruh 92 blok penutup asli. Versi sebelumnya tetap tersedia di `#baca/doa-pribadi-panjang`. Tambahan `munajat99.js` adalah susunan pribadi, bukan hadis; daftar nama mengikuti indeks editorial naskah dan bukan klaim daftar sahih tunggal. Nama yang diperselisihkan digunakan sebagai tema permohonan kepada Allah. QS Al-A’raf 7:180, Bukhari 2736, Abu Dawud 1481 dan 1495 menjadi rujukan prinsipnya. Tidak ada urutan atau bilangan wajib.

### UI v3.8.1

Doa Pribadi now has one library entry; Ringkas, Lengkap (9 hajat) and Mendalam (99 unsur) are selected within the reader. All original prayer texts and deep links remain accessible. Internal block counts are hidden for personal prayer modes.

### UI v3.9.0

Tambahan di `keluarga.js` memakai label sumber terpisah. Adaptasi untuk putri menunjuk ke riwayat asal. Munajat keluarga tidak dimasukkan ke koleksi Doa Nabi. Cerita nama membedakan padanan bunyi dan harapan keluarga. Nama lengkap dan sapaan pada halaman ini tampil secara publik.

Jalankan `npm run build` lalu `node scripts/validate-reader.mjs` untuk menguji direktori, tautan bacaan, pencarian, bookmark, dan navigasi.

### UI v3.10.0

- [Makna nama](https://doa-solat.netlify.app/teduh/index.html#nama-zelin) memisahkan harapan keluarga dari catatan bahasa. Sumber bisa dibuka untuk setiap kata.
- [Sapaan](https://doa-solat.netlify.app/teduh/index.html#sapaan-zelin) memuat sapaan utama dan sepuluh pilihan lain.
- Teks keluarga berada di `public/teduh/nama.js`. Saat memperbarui rujukan, periksa ejaan dan aksara aslinya. Nama yang bunyinya mirip dapat memiliki asal berbeda.
- Sesudah membuat indeks pustaka, jalankan `node scripts/check-family-ui.mjs` di Linux dengan Google Chrome untuk menguji lebar 320, 390, 768 dan 1280 piksel. Pengujian juga dijalankan pada alur Doa Teduh CI.

### UI v3.11.0

`public/teduh/hajat.js` menambahkan 16 bacaan Al-Qur’an dan 8 bacaan dari Sahih Bukhari dan Muslim. Doa Umum memuat 43 bacaan dalam 10 kategori. Pencarian menerima judul, kata kunci, teks Arab, Latin, arti, dan rujukan. Empat bacaan juga hadir pada halaman Zelin dalam kelompok Doa orang tua dan teladan untuk anak. Setiap bacaan menggunakan satu ID untuk pencarian dan bookmark.
