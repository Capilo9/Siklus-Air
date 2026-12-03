# Misi Tirta: Misteri Jejak Air

Media Pembelajaran Interaktif (MPI) Siklus Air — IPAS Kelas V, SDN Sadeng 02. Dibuat oleh Pak Madi.

Aplikasi statis React + Vite + Tailwind untuk Penjelajah Air: 7 bagian, 17 layar, cerita Tirta, enam lencana, papan 24 petak, aktivitas smartboard, evaluasi delapan soal, dan video YouTube dengan tiga jeda. Progres lokal tersimpan terpisah untuk Mode Mandiri dan Kelas.

## Unggah ke GitHub dan tayangkan lewat Pages

1. Ekstrak paket. Letakkan **isi folder `mpi-siklus-air` di root repositori**, sehingga `package.json` sejajar dengan `README.md`.
2. Sertakan `src/`, `public/`, `.github/workflows/pages.yml`, `.gitignore`, `package.json`, `package-lock.json`, `vite.config.js`, dan berkas lainnya. Jangan unggah `node_modules/`. `dist/` tersedia dalam paket lokal tetapi tidak perlu dikomit; Actions membangunnya kembali.
3. Gunakan branch `main`. Jika menggunakan nama lain, sesuaikan `branches` pada `.github/workflows/pages.yml`.
4. Pada GitHub buka **Settings → Pages → Build and deployment → Source: GitHub Actions**.
5. Buka tab **Actions → Publish MPI to GitHub Pages → Run workflow**, atau push perubahan ke `main`.
6. Setelah berhasil, alamat situs terlihat pada deployment `github-pages` dan halaman Settings → Pages.

Jika mengunggah lewat browser, pastikan folder tersembunyi `.github` ikut terunggah. Jangan hanya mengunggah ZIP sebagai satu berkas: GitHub tidak mengekstraknya menjadi situs.

Konfigurasi Vite menggunakan `base: './'`, sehingga gambar dan JavaScript dapat dimuat pada alamat repositori GitHub Pages. Tidak diperlukan API key. Hak penggunaan Pages mengikuti paket dan visibilitas repositori GitHub.

Workflow sudah disertakan; deployment ke akun GitHub belum dijalankan dari sesi ini.

## Jalankan lokal

Dengan Node.js 22.12+:

```sh
npm ci
npm run build
npm run preview
```

Untuk paket yang sudah berisi `dist/`, jalankan `node serve.mjs`, atau klik `MULAI.cmd` pada Windows, lalu buka http://127.0.0.1:4173.

Lihat [PETUNJUK.md](PETUNJUK.md) untuk panduan guru, video, smartboard, pengembangan, dan aset gambar.

## Data dan internet

Jawaban dan refleksi hanya tersimpan dalam memori selama aplikasi terbuka. Materi bergambar tersedia lokal. YouTube baru dimuat saat tombol muat video ditekan dan memerlukan internet. Layanan YouTube mengikuti kebijakan serta izin embed pemilik video.

## Validasi

Rincian pengujian dicatat pada [QA.md](QA.md). Tahap aset final mencakup pemeriksaan PNG, urutan visual pembentukan hujan, build produksi, dan paket GitHub. Lihat [ASET.md](ASET.md) untuk daftar gambar dan catatan ilustrasi.


## Versi storytelling dan gim papan

- Sumber teks utama: `docs/STORY_GAME_SPEC.md`. Paragraf bertanda dialogue dibaca aplikasi; satu tampilan maksimal tiga kalimat.
- `npm run lint`: pemeriksaan statis ringan menggunakan parser yang sudah tersedia dari plugin React; bukan ESLint lengkap. Memeriksa sintaks, debugger, eval, properti ganda, alt gambar, dan keamanan tautan.
- `npm test`: unit test Node untuk materi, misi, penyimpanan/migrasi, dan reducer gim. Tidak memerlukan dependency baru.
- `npm run build`: validasi aset dan build produksi.
- Progres memakai kunci localStorage `mpi-tirta:progress:v1`; versi skema JSON saat ini 2, dengan migrasi dari 1. Nama kunci tetap agar progres versi sebelumnya ditemukan.
- Beranda menyediakan Lanjutkan Petualangan; pertandingan dilanjutkan dari Peta Belajar. Reset meminta konfirmasi dan hanya menghapus mode aktif.
- Suara dadu mati secara bawaan dan hanya berbunyi setelah pemain mengaktifkannya serta menekan dadu. YouTube tetap dimuat lewat tombol.

## Vercel

Pilih preset Vite, install `npm ci`, build `npm run build`, output `dist`, dan Node 24. Root Directory harus menunjuk ke folder yang berisi package.json ini; jika seluruh workspace diunggah, gunakan `outputs/mpi-siklus-air`. Situs tidak menggunakan rute URL halaman sehingga tidak memerlukan rewrite SPA tambahan. Tidak ada backend atau environment secret yang diperlukan.

Deployment produksi dan merge tidak dilakukan. Workflow GitHub Pages lama tetap tersedia. ZIP lama di folder outputs belum berisi pembaruan ini; gunakan sumber dan dist dalam folder aplikasi ini.
