# QA aplikasi dan aset final

Pengujian alur tahap 2: 9 September 2026. Disetujui pengguna sebelum tahap aset. QA perubahan aset final: 10 September 2026.

## Build dan paket

- `npm run build`: berhasil. Vite menghasilkan `dist/index.html`, JavaScript, CSS, dan empat gambar PNG.
- Sumber memakai React, Vite, Tailwind, dan lucide-react; gambar pembelajaran tidak bergantung pada SVG.
- `serve.mjs` dan `dev.mjs`: pemeriksaan sintaks Node berhasil.
- Pratinjau HTTP lokal merespons 200.
- Workflow GitHub Pages, `.gitignore`, README, petunjuk lokal, dan prompt gambar disertakan. GitHub Actions belum dijalankan di akun pengguna.

## Alur yang diuji melalui browser

| Bagian | Hasil |
|---|---|
| Beranda, tujuan TP1–TP7, panduan guru, Mulai, peta | Berfungsi; aktivitas dimulai setelah Mulai. |
| Pemantik | Jawaban salah memberi petunjuk pakaian dijemur; jawaban benar memberi penjelasan evaporasi. |
| Eksplorasi | Matahari, laut/danau, dan pohon dapat dipilih; pertanyaan persamaan berfungsi. |
| Pengelompokan gambar | Enam objek dapat ditempatkan; batu salah kelompok mendapat alasan; pemindahan memperbaiki hasil. |
| Tahapan awan dan hujan | Tombol tahap membuka penjelasan; prediksi hujan dapat diperbaiki. |
| Susun proses | Urutan salah dan benar diperiksa; kartu terpasang dapat ditukar melalui ketuk; reset berfungsi. |
| Drag dan keyboard | Seret kartu dari bank ke slot diuji dengan pointer; pengisian seluruh urutan memakai Enter berhasil. |
| Jalur air | Tiga penjelasan jalur dan pasangan situasi berfungsi. |
| Diagram lengkap | Keenam hotspot membuka penjelasan. |
| Bangun siklus | Keenam label ditempatkan pada target bernomor dalam gambar; feedback per pasangan tepat. |
| Lingkungan | Prediksi A/B, perubahan gambar beton, dan penjelasan resapan/aliran berfungsi. |
| Detektif | Kelima kasus dapat dijawab dan diperiksa. |
| Evaluasi | Ketiga pilihan ganda, pengurutan, klasifikasi, diagram, prediksi, studi kasus, dan alasan diuji. |
| Indikator pemahaman | Satu jawaban salah menghasilkan “Perlu mengulang beberapa konsep”; setelah diperbaiki berubah menjadi “Sudah memahami”. |
| Refleksi | Tiga tulisan bertahan saat berpindah ke rangkuman lalu kembali. |
| Selesai dan reset | Rangkuman, ulang materi, kembali ke beranda berfungsi; ulang materi mengosongkan progres. |
| Mode kelas | Label hasil menjadi “Hasil pemahaman kelas”; kontrol diperbesar dan refleksi bersama tersedia. |

## Video YouTube nyata

Video `DWt6i6zlPu0` berhasil dimuat dan diputar dalam iframe. Durasi yang terbaca sekitar 4 menit 15–16 detik.

- Sesi uji menghasilkan jeda 0:51, 2:15, dan 3:10, berada dalam rentang acak yang dirancang.
- Jeda pertama otomatis menghentikan video dan membuka pertanyaan.
- Jawaban salah menampilkan penjelasan serta menonaktifkan Lanjutkan video.
- Setelah jawaban tepat, video dapat dilanjutkan.
- Setelah waktu dilompati ke sekitar 3:33, ketiga pertanyaan yang belum dijawab tampil bergantian; tidak terlewati begitu saja.
- Ketiga pertanyaan dapat diselesaikan dan ketiga indikator menjadi selesai.
- Reset video mengosongkan jawaban dan menghitung ulang waktu pada pemutar baru.
- Tombol layar penuh aktivitas dan kembali ke tampilan biasa diuji. Tata letak diperluas tetap tersedia jika fullscreen bawaan browser tidak didukung.

Isi video adalah konten pihak ketiga pilihan guru. Pertanyaan merupakan penguatan konsep, bukan penanda adegan tertentu. Pemutaran di perangkat lain tetap memerlukan internet dan izin embed YouTube.

## Responsivitas dan aksesibilitas

- Beranda diperiksa pada 1366×768 dan 390×844, serta ukuran panel browser sekitar 535 px.
- Navigasi menu dan pengelompokan gambar diperiksa pada lebar 390 px tanpa overflow horizontal.
- Input keyboard Enter diuji untuk ketuk-pilih dan ketuk-taruh.
- Dialog tujuan dan panduan dapat dibuka/ditutup; feedback memiliki status aria-live.
- Peramban tidak melaporkan error atau warning aplikasi pada rangkaian pengujian yang diperiksa.
- Reduced-motion disediakan melalui CSS. Perangkat smartboard fisik, pembaca layar, dan semua variasi browser belum diuji langsung.

## Audit TP

| TP | Bukti |
|---|---|
| TP1 | Pemantik, diagram lengkap, evaluasi 1. |
| TP2 | Hotspot, pengelompokan, detektif, evaluasi 2, 3, 5, 6. |
| TP3 | Susun proses, bangun siklus, evaluasi 4. |
| TP4 | Matahari dan penguapan, evaluasi 2 dan 4. |
| TP5 | Awan, hujan, cabang jalur air, evaluasi 3, 4, 6. |
| TP6 | Lingkungan dan beton, evaluasi 7 dan 8. |
| TP7 | Tindakan menjaga lingkungan, evaluasi 8, refleksi. |

Semua TP tercakup. **STATUS FINAL: PASS** untuk cakupan pengujian yang dicatat di atas dan pemeriksaan aset di bawah.

## QA final aset — 10 September 2026

- Ilustrasi utama, empat panel sekolah/lingkungan, atlas proses, dan enam objek diperiksa secara visual.
- Atlas proses direvisi menggunakan imagegen bawaan: simbol uap berupa titik tunggal konseptual, bukan pasangan bola yang menyerupai model molekul.
- Urutan gambar presipitasi diperbaiki: awan dengan titik kecil → butiran bergabung → membesar → hujan. Gambar hujan hanya digunakan pada tahap 4.
- Penjelasan bahwa simbol bukan model molekul dan gambar butiran diperbesar ditambahkan sebagai teks HTML.
- `npm run build` kembali berhasil; pemeriksaan empat PNG memvalidasi signature, resolusi, rasio atlas, dan checksum.
- Keempat PNG merespons HTTP 200. Checksum gambar dalam public/ sama dengan gambar hasil build dist/.
- Tahap pembentukan awan dijalankan otomatis sampai tahap 4 dan kembali ke keadaan berhenti. Console yang diperiksa tidak memuat error/warning.
- Tahap presipitasi 3 dan 4 ditinjau melalui browser; jawaban prediksi “Tidak” tetap menghasilkan feedback tepat.
- Pengujian alur lengkap, evaluasi, reset, keyboard, pointer, dan tiga jeda video dari tahap 2 tetap berlaku; tidak ada perubahan pada fitur-fitur tersebut pada tahap aset final.
- Paket final menyertakan sumber, empat gambar, dist/, scripts/check-assets.mjs, prompt, petunjuk, dan workflow GitHub Pages. node_modules/ tidak disertakan.
- Deploy GitHub Pages belum dijalankan pada akun pengguna. Pemeriksaan perangkat smartboard fisik tetap mengikuti batas pengujian yang disebutkan di atas.

**MEDIA SIAP DIGUNAKAN**
