# Laporan implementasi — Misi Tirta

Tanggal pemeriksaan: 22 September 2026. Ketiga milestone dikerjakan berurutan; milestone berikutnya dimulai setelah build, tes yang tersedia, dan pemeriksaan browser milestone sebelumnya berhasil.

## Hasil

- Tujuh bagian dan 17 layar tetap tersedia. Materi, kunci jawaban delapan soal, tiga pertanyaan video, dan empat PNG dipertahankan.
- Cerita memakai `docs/STORY_GAME_SPEC.md` sebagai sumber teks runtime. Anak menjadi Penjelajah Air; tersedia prolog, dialog singkat, pengulangan, enam lencana, HUD misi, penghargaan yang dapat dilewati, aksi nyata, dan epilog.
- Progres Mandiri dan Kelas terpisah pada perangkat. Kunci localStorage tetap `mpi-tirta:progress:v1`; JSON memakai skema 2 dengan migrasi dari skema 1. Tidak meminta identitas murid.
- Papan terdiri dari 24 petak, dadu 1–6, tujuh tipe petak, percabangan setelah Presipitasi, Tetes Pengetahuan, dan 2–4 tim bergiliran. Salah tidak mengurangi tetes; benar pertama 2, setelah petunjuk 1.
- Setelah satu putaran, tantangan proses melengkapi lencana yang terlewati oleh dadu. Tim selesai dilewati sampai semua tim selesai. Lencana gim tidak menulis penguasaan materi.
- Gim terbuka setelah penguasaan Bagian 5 dan enam lencana; latihan guru tersedia pada Mode Kelas. Pertandingan tersimpan dan dapat dibuka kembali melalui Peta Belajar.
- Reset mode dan reset gim menggunakan dialog konfirmasi. Suara dadu mati secara bawaan. Keyboard, label, simbol selain warna, reduced motion, serta area tombol minimal 44 × 44 piksel disediakan.
- Tidak ada dependency, backend, login, database, atau API berbayar yang ditambahkan. Tidak melakukan deployment produksi atau merge. Folder kerja belum merupakan repositori Git.

## Berkas per milestone

### Milestone 1

Baru:
- `docs/STORY_GAME_SPEC.md`
- `src/data/story.js`
- `src/domain/missions.js`
- `src/state/progress.js`
- `src/state/useAdventure.js`
- `src/components/StoryPanel.jsx` — termasuk prolog, HUD, penghargaan, dan pilihan aksi nyata.
- `tests/progress.test.js`

Diubah: `src/App.jsx`, `src/styles.css`, `package.json`, `QA.md`.

### Milestone 2

Baru:
- `src/data/board.js`
- `src/domain/game.js` — reducer dan pemulihan pertandingan.
- `src/components/game/BoardGame.jsx`
- `src/components/game/board.css`
- `tests/game.test.js`

Diubah: `src/App.jsx`, `src/state/progress.js`, `QA.md`.

### Milestone 3

Baru:
- `scripts/lint.mjs`
- `src/components/GameBoundary.jsx` — tampilan pemulihan bila modul gim gagal dimuat.
- `docs/IMPLEMENTATION_REPORT.md`

Diubah: `src/App.jsx`, `src/styles.css`, `src/state/progress.js`, `src/domain/game.js`, `src/components/game/BoardGame.jsx`, `src/components/game/board.css`, kedua berkas tes, `docs/STORY_GAME_SPEC.md`, `package.json`, `index.html`, `README.md`, `PETUNJUK.md`, `QA.md`.

`package-lock.json` tidak perlu diubah karena tidak ada dependency baru. Keluaran `dist/` diperbarui oleh build. ZIP lama di folder outputs tidak diperbarui; gunakan folder aplikasi ini sebagai sumber terbaru.

## Perintah dan hasil

Jalankan dari folder `outputs/mpi-siklus-air`.

| Perintah | Hasil |
|---|---|
| `npm run build` setelah Milestone 1 | Lulus; 1.587 modul |
| `npm test` setelah Milestone 1 | 8/8 lulus |
| Lint Milestone 1 | Belum tersedia saat itu |
| `npm run build` setelah Milestone 2 | Lulus; 1.592 modul, tampilan gim dimuat terpisah |
| `npm test` setelah Milestone 2 | 17/17 lulus |
| Lint Milestone 2 | Belum tersedia saat itu |
| `npm run lint` pada versi akhir | Lulus untuk 20 berkas |
| `npm test` pada versi akhir | 19/19 lulus |
| `npm run build` pada versi akhir | Lulus; 1.593 modul, sekitar 2,62 detik |
| `node --check dev.mjs` | Lulus |
| `node --check serve.mjs` | Lulus |
| `node serve.mjs` | Server lokal berjalan di http://127.0.0.1:4173/ |

Lint adalah pemeriksaan statis ringan dengan parser Babel yang sudah tersedia melalui plugin React: sintaks JS/JSX, debugger, eval, properti objek ganda, alt gambar, dan rel pada tautan tab baru. Ini bukan ESLint lengkap atau audit aksesibilitas otomatis.

Ukuran build akhir: JS utama 285,34 KB (gzip 90,08 KB), JS gim 7,12 KB (gzip 2,78 KB), CSS utama 35,86 KB (gzip 8,82 KB), CSS gim 2,97 KB (gzip 1,05 KB). Keempat PNG tetap sekitar 10,4 MB total; checksum tidak berubah.

## Bukti pengujian

Unit test mencakup struktur materi, kunci jawaban, aturan ketujuh misi, tidak memberi lencana untuk jawaban salah, hadiah tidak ganda, pemisahan mode, migrasi v1 → v2, data rusak, paragraf dialog, rentang dadu, klik ganda, kedua jalur dan pertemuannya, pergantian 2–4 tim, pemulihan petunjuk/hadiah, serta akhir permainan.

Pengujian browser dilakukan melalui aplikasi lokal:

- Prolog, penjelasan misi, pengulangan dialog, jawaban genangan salah/benar, eksplorasi sumber uap.
- Seluruh kartu sumber uap ditempatkan dengan Enter; urutan awan memakai keyboard; enam label siklus ditempatkan melalui ketuk.
- Keenam lencana diperoleh melalui aktivitas asli. Setelah Bagian 5 dikuasai, tombol papan Mandiri terbuka.
- Ketujuh misi dikuasai, termasuk dua prediksi lingkungan dan lima kasus detektif.
- Semua 17 layar ditelusuri, delapan soal evaluasi beserta alasan soal 8 diselesaikan; hasil “Sudah memahami”.
- Refleksi dan aksi nyata tersimpan, termasuk setelah reload. Mode Kelas terpisah; Mandiri tetap utuh setelah permainan kelas.
- Pertandingan tiga tim dimainkan sampai seluruh tim selesai satu putaran dan enam lencana. Jawaban salah tidak mengurangi tetes; pemulihan pertanyaan setelah reload mempertahankan petunjuk sehingga jawaban benar mendapat satu tetes.
- Reset melalui browser sempat ditolak peninjauan otomatis karena penghapusan data. Setelah pengguna memberi izin khusus, hanya progres Mode Kelas uji dihapus. Setelah reload, progres Kelas kosong dan enam lencana Mandiri tetap tersedia.
- Ukuran 360 × 800: beranda, evaluasi, dan papan tidak melebar keluar layar; pertanyaan tidak terpotong; tombol yang terlihat diukur minimal 44 × 44 piksel.
- Ukuran 1920 × 1080: papan dan pertanyaan berdampingan; tombol mode yang sebelumnya 38 piksel diperbaiki menjadi minimal 44 piksel, atau 64 piksel dalam Mode Kelas.
- Pembatalan reset memakai keyboard diuji. Fokus terlihat pada pertanyaan/giliran. Ukuran viewport uji dikembalikan setelah selesai.

Selama build ulang, satu tab lama sempat meminta chunk gim versi sebelumnya yang sudah diganti. Reload build terbaru memulihkan pemuatan. Penanganan kegagalan pemuatan modul ditambahkan agar pengguna mendapat pilihan muat ulang/kembali ke peta, bukan halaman kosong. Tidak ditemukan error baru dalam pengujian alur setelah reload versi final.

## Batas pemeriksaan

- Pemutaran YouTube nyata dan tiga jeda tidak diuji ulang pada putaran ini; implementasi pemutar dan kunci jawabannya dipertahankan. Bukti pemutaran sebelumnya tercatat dalam QA.md.
- Smartboard fisik, pembaca layar, keluaran suara perangkat, dan seluruh kombinasi browser belum diperiksa langsung. Uji layar 1920 × 1080 adalah simulasi ukuran browser.
- Tidak mengklaim audit WCAG penuh. Reduced motion disediakan dalam CSS serta pilihan pengguna; kondisi sistem operasi yang berbeda belum seluruhnya diuji.
- Tidak menjanjikan sinkronisasi antarperangkat atau domain. Gangguan/penolakan localStorage memberi pemberitahuan; data tidak dikirim ke server.
- Konfigurasi Vercel didokumentasikan (Vite, build npm run build, output dist); deployment Vercel belum dijalankan.
