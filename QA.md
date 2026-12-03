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

## Milestone 1 — 22 September 2026
- Build lulus; 1.587 modul, JS 273,49 KB (gzip 86,24 KB), CSS 35,17 KB.
- npm test: 8/8 lulus (struktur dan kunci jawaban, aturan misi, hadiah idempoten, isolasi mode, pemulihan/reset, data rusak, paragraf dialog).
- Lint belum tersedia pada baseline; tidak diklaim sebagai lulus.
- Browser lokal port 4173: prolog dan penjelasan misi; jawaban genangan salah/benar; eksplorasi; pengelompokan seluruh kartu menggunakan Enter; dua lencana, lewati animasi, reload dan lanjutkan.
- Semua 17 layar ditelusuri. Delapan soal evaluasi termasuk urutan, pasangan, dan alasan soal 8 diselesaikan; hasil Sudah memahami.
- Refleksi dan aksi nyata dipulihkan setelah reload. Panduan Guru, pemisahan Mode Kelas/Mandiri, dan pembatalan reset diperiksa. Console error/warning kosong.
- Ini tidak mencakup pemutaran YouTube nyata atau smartboard fisik ulang.
- Berkas baru: docs/STORY_GAME_SPEC.md, src/data/story.js, src/domain/missions.js, src/state/progress.js, src/state/useAdventure.js, src/components/StoryPanel.jsx, tests/progress.test.js.
- Berkas diubah: src/App.jsx, src/styles.css, package.json, QA.md. Data ilmiah src/data.js dan keempat PNG tidak berubah.

## Milestone 2 — 22 September 2026
- npm test: 17/17 lulus; npm run build lulus. Tampilan gim dipisah sebagai chunk 7,07 KB dan CSS 2,48 KB.
- Lint belum tersedia pada tahap ini.
- Browser: papan tetap terkunci sebelum penguasaan; latihan guru membuka gim 3 tim. Salah tidak mengurangi tetes; reload mempertahankan tantangan dan petunjuk; benar sesudahnya memberi 1 tetes dan mengganti giliran.
- Pertandingan 3 tim diselesaikan melalui browser: cabang sungai, satu putaran, pengisian lencana yang belum ditemukan, semua tim selesai. Console error/warning kosong.
- Kembali ke evaluasi Mandiri: delapan indikator benar dan hasil Sudah memahami tetap utuh. Tidak ada jawaban evaluasi yang ditulis oleh gim.
- Berkas baru: src/data/board.js, src/domain/game.js, src/components/game/BoardGame.jsx, src/components/game/board.css, tests/game.test.js.
- Berkas diubah: src/App.jsx, src/state/progress.js, QA.md.

## Milestone 3 — 22 September 2026
- npm run lint: lulus, 20 berkas. Ini pemeriksaan statis ringan, bukan ESLint lengkap.
- npm test: 19/19 lulus, termasuk migrasi skema 1 ke 2 dan penolakan pertandingan rusak.
- npm run build: lulus, 1.593 modul; JS utama 285,34 KB / gzip 90,08 KB; chunk gim 7,12 KB / gzip 2,78 KB.
- 360 × 800: beranda, evaluasi, dan soal gim tidak overflow atau terpotong; tombol terlihat minimal 44 × 44. 1920 × 1080: papan dan tantangan berdampingan, tombol mode desktop diperbaiki dari 38 menjadi minimal 44 piksel.
- Semua lencana dan tujuh misi diperoleh melalui aktivitas asli di browser; Bagian 5 membuka gim Mandiri. Hasil evaluasi delapan soal tetap Sudah memahami.
- Reset Mode Kelas uji berhasil setelah izin khusus pengguna. Reload memastikan Mode Kelas kosong dan progres/lencana Mandiri utuh.
- Ada satu kegagalan chunk pada tab lama saat build diganti. Reload versi final berhasil; GameBoundary ditambahkan untuk pemulihan gagal muat. Tidak ditemukan error baru setelah reload versi final.
- Panduan penggunaan, privasi perangkat bersama, aturan gim, perintah pengujian, dan konfigurasi Vercel diperbarui. Tidak ada deployment atau merge.
- Laporan lengkap, daftar berkas, serta batas verifikasi: docs/IMPLEMENTATION_REPORT.md.

## Pembaruan animasi dadu — 23 September 2026
- Kubus dadu berputar selama 1 detik, lalu menahan hasil sejenak sebelum pion bergerak. Hasil ditentukan sekali dan tersimpan dalam fase rolling.
- Lempar ulang dan perpindahan pion ditolak selama rolling. Reload dapat memulihkan hasil lemparan tanpa mengacak ulang.
- Opsi Lewati animasi dadu dan langkah serta reduced motion menampilkan hasil langsung.
- npm run lint lulus (21 berkas), npm test 20/20 lulus, npm run build lulus.
- Browser diuji pada origin lokal terpisah port 4180: animasi dice-tumble aktif, tombol terkunci dan pion tetap di petak awal saat berputar. Hasil 3 membawa pion dari petak 1 ke 4. Opsi lewati animasi menghasilkan angka langsung tanpa kelas spinning. Console tanpa error/warning.
- Baru: src/components/game/Dice.jsx. Diubah: BoardGame.jsx, board.css, src/domain/game.js, tests/game.test.js, QA.md. Tidak ada dependency baru.

## Tema dunia air dan petualangan — 23 September 2026
- Baru: src/adventure.css. Diubah: src/main.jsx dan src/App.jsx untuk pemuatan tema, label beranda, dan thumbnail peta misi. Materi ilmiah, reducer gim, kunci jawaban, dan penyimpanan tidak diubah.
- Header biru laut, latar gelembung air, tombol emas timbul, panel cerita, lencana emas, kartu misi bergambar, serta papan berwarna dengan jalur tanah/sungai.
- Memakai kembali PNG yang ada; tidak menambah dependency atau berkas gambar. Gambar pendamping Tirta diarahkan ke potongan karakter yang benar.
- npm run lint lulus; npm test 20/20 lulus; npm run build lulus.
- Browser: beranda dan peta pada desktop; panel misi, kartu misi dan papan pada lebar 360 piksel. Tidak ada overflow horizontal/pertanyaan terpotong pada tampilan yang diperiksa; tombol panel misi terukur minimal 44 × 44 piksel. Tidak menghapus atau menjawab ulang progres pengguna.

## Tantangan papan bergambar — 23 September 2026
- Seluruh 13 tantangan memakai stimulus PNG yang sudah tersedia, teks alternatif dan keterangan pengamatan. Empat bentuk: pilihan tunggal, pilihan kompleks, menjodohkan, serta susun kartu dengan pointer/ketuk/keyboard.
- Baru: src/domain/challenge.js, src/components/game/ChallengeQuestion.jsx, tests/challenge.test.js. Diubah: src/data/board.js, src/domain/game.js, src/components/game/BoardGame.jsx, src/components/game/board.css, QA.md, PETUNJUK.md.
- Skema pertandingan menjadi versi 2, dengan migrasi pertandingan versi 1. Jawaban sementara disimpan, status petunjuk dan poin dipertahankan. Skema progres pembelajaran dan materi/evaluasi tidak berubah.
- npm test: 25/25 lulus. npm run lint: 24 berkas lulus (pemeriksaan statis ringan). npm run build: lulus; chunk gim 11,64 KB / gzip 4,44 KB, CSS gim 6,28 KB / gzip 1,99 KB. Tidak menambah dependency atau gambar baru.
- Browser pada origin uji terpisah 4181, Mode Kelas dua tim: semua empat bentuk berhasil dijawab. Kartu diuji melalui drag pointer, ketuk, dan keyboard. Reload setelah memasang satu kartu memulihkan susunan sebagian.
- Pilihan kompleks yang belum tepat memberi petunjuk; koreksi menghasilkan 1 tetes. Jawaban benar pertama pada bentuk lain memberi 2 tetes. Menjodohkan belum lengkap menonaktifkan tombol periksa.
- Lebar 360 piksel: soal menjodohkan bergambar dan teks panjang terbaca, tanpa overflow horizontal. Console error kosong. Origin pengguna 4173 tidak diubah; tab dan server uji ditutup. Tidak ada deployment atau merge.

## Papan ekspedisi bergambar — 23 September 2026
- Baru: src/components/game/BoardMap.jsx. Diubah: BoardGame.jsx, board.css, QA.md.
- Papan berbingkai laut, 24 thumbnail PNG, legenda warna, jalur tanah/sungai, petak tujuan emas, sorotan posisi aktif, dan lencana tim yang terkumpul. Menggunakan kembali aset lokal tanpa dependency baru.
- npm run lint: 25 berkas lulus. npm test: 25/25 lulus. npm run build: lulus, termasuk build ulang setelah penyesuaian tinggi petak.
- Browser pada origin uji 4181: tampilan desktop berdampingan dengan panel dadu; pada 360 piksel papan menjadi dua kolom, 24 petak lengkap, posisi aktif sesuai progres tersimpan, tidak ada overflow horizontal. Console error kosong.
- Reducer, jawaban, penyimpanan, dan struktur materi tidak berubah. Tidak ada deployment atau merge; progres origin pengguna tidak disentuh.

## Efek kartu saat diseret — 26 September 2026
- Baru: src/useDragCard.js. Diubah: src/activities.jsx, src/components/game/ChallengeQuestion.jsx, src/styles.css, QA.md.
- Salinan visual kartu mengikuti pointer, kartu asal redup, tujuan valid mendapat sorotan emas. Berlaku pada kelompok sumber, susun materi, dan susun kartu papan. Pointer capture, ambang 8 piksel, pembatalan Escape/blur/pointercancel, pembersihan saat unmount, dan reduced motion didukung. Visual tidak disimpan dalam progres.
- npm test: 25/25 lulus; npm run lint: 26 berkas lulus; npm run build: lulus.
- Browser origin uji 4181: kartu materi berhasil diseret dari bank ke slot, dipindah lagi dari slot ke slot, dan dipindah dengan keyboard. Elemen efek bersih setelah drop; console error kosong. Efek selama pointer ditahan dan perangkat smartboard fisik belum diverifikasi secara visual terpisah.
- Progres origin pengguna tidak diubah. Server utama 4173 dijalankan kembali karena tidak aktif. Tidak ada dependency tambahan atau deployment.

## Kartu Video Interaktif — 26 September 2026
- Baru: src/components/VideoEntry.jsx. Diubah: src/App.jsx, src/adventure.css, QA.md.
- Kartu peta memakai ilustrasi PNG lokal, tombol putar emas, label tiga tantangan, dan ajakan Ayo tonton. Menu samping memakai versi ringkas dengan gambar dan penanda halaman aktif.
- npm run lint lulus (27 berkas), npm test 25/25 lulus, npm run build lulus.
- Browser origin 4181: kartu desktop dan lebar 360 piksel terlihat utuh tanpa overflow; klik membuka halaman Video interaktif siklus air. Console error kosong. Pemutar dan pertanyaan video tidak diubah.

## Pemulihan pemutar YouTube — 26 September 2026
- Tab pengguna menunjukkan iframe kosong/about:blank dan timeout sebelum onReady; belum ada kode kesalahan YouTube. Penyebab jaringan/browser belum dapat dipastikan.
- Baru src/youtube.js dan tests/youtube.test.js; diubah src/activities.jsx serta index.html. Iframe eksplisit memakai youtube-nocookie, origin asli, izin pemutar, dan strict-origin-when-cross-origin. Loader API membuang permintaan gagal/timeout sehingga retry bisa meminta ulang. Pesan kegagalan membedakan kode YouTube.
- Build dan lint lulus. Pengujian mencakup API gagal lalu retry berhasil; total 26 pengujian lulus.
- Browser internal pada origin uji 4181 masih tidak mencapai onReady, meskipun API berhasil membuat iframe. Pemutaran dan tiga jeda otomatis belum terverifikasi. Hanya browser internal tersedia untuk otomasi; pengguna perlu mencoba alamat aplikasi di Chrome/Edge. Tidak mengklaim masalah pemutaran sepenuhnya selesai.

## Cerita di setiap langkah — 3 Desember 2026
- Naskah utama docs/STORY_GAME_SPEC.md diperkaya dengan kejadian pembuka di 17 layar, 13 cerita tantangan sebelum/sesudah jawaban, serta cerita pada persiapan, lempar dadu, pergerakan, percabangan, coba kembali, dan akhir gim.
- Baru src/components/game/BoardStory.jsx; diubah src/data/story.js, StoryPanel.jsx, BoardGame.jsx, ChallengeQuestion.jsx, board.css, tests/progress.test.js. Semua teks bersumber dari naskah utama. Cerita papan dapat diringkas/dibuka kembali; dialog materi bisa dibaca mundur.
- Materi, jawaban, struktur 7 bagian/17 layar, dan reducer progres tidak berubah. Cerita tidak memberi poin atau lencana.
- npm run lint lulus (30 berkas), npm test 27/27 lulus, npm run build lulus. Pengujian tambahan memeriksa kelengkapan cerita papan dan batas tiga kalimat.
- Pemeriksaan visual browser belum selesai: koneksi browser pengujian ke localhost:4181 mengalami timeout. Tidak melakukan deployment.
