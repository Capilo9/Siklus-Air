# Misi Tirta: Misteri Jejak Air

MPI Siklus Air — IPAS, Fase C / Kelas V, SDN Sadeng 02. Dibuat oleh Pak Madi.

## Membuka aplikasi

1. Ekstrak ZIP terlebih dahulu.
2. Pada komputer dengan Node.js 22.12 atau lebih baru, klik dua kali `MULAI.cmd`.
3. Buka http://127.0.0.1:4173 di peramban dan biarkan jendela server terbuka.
4. Ikuti prolog dan klik **Aku siap menemani Tirta!**. Pilih **Mode Kelas** untuk smartboard.

Folder `dist/` juga dapat diunggah ke hosting statis. Jangan membuka `dist/index.html` langsung melalui file:// karena modul JavaScript memerlukan server HTTP. Aplikasi pada localhost hanya tersedia pada komputer yang menjalankan server; untuk perangkat lain gunakan hosting statis.

## Penggunaan

- Materi dan gambar tersedia lokal, tanpa font atau CDN eksternal.
- Di smartboard, sentuh kartu lalu sentuh tujuannya, atau seret kartu. Gunakan sentuhan bergiliran.
- Status selesai menunjukkan aktivitas sudah dikerjakan, bukan nilai atau skor.
- Tombol Berikutnya tetap memungkinkan eksplorasi; aktivitas yang dilewati tidak ditandai selesai.
- Delapan soal evaluasi memakai pilihan ganda, pengurutan, klasifikasi, diagram, prediksi, dan studi kasus. Setiap soal harus dijawab dan diperiksa sebelum evaluasi diselesaikan.
- Indikator pemahaman mengikuti jawaban terakhir dan dapat berubah setelah percobaan ulang.
- Refleksi, jawaban, lencana, dan progres tersimpan di perangkat melalui localStorage. Mode Mandiri dan Kelas terpisah; muat ulang lalu pilih Lanjutkan Petualangan. Jangan tuliskan nama lengkap atau data pribadi.
- **Ulangi materi** meminta konfirmasi sebelum menghapus progres mode aktif. **Kembali ke beranda** mempertahankan progres. Reset gim hanya menghapus pertandingan, bukan materi.

## Video YouTube

Video pilihan guru: https://www.youtube.com/watch?v=DWt6i6zlPu0

Pemutar dimuat hanya ketika tombol **Muat video YouTube** ditekan. Internet diperlukan. Tiga waktu jeda dipilih sekali per aktivitas dan disimpan bersama progres pada 20–30%, 45–55%, dan 70–80% durasi video. Menit:detik ditampilkan setelah durasi terbaca. Pertanyaan merupakan penguatan konsep siklus air dan tidak mengklaim merujuk ke adegan tertentu.

Video berhenti ketika melewati waktu pertanyaan. Jawab Benar/Salah, baca alasan, lalu tekan **Lanjutkan video** setelah jawaban tepat. Jika melompat melewati beberapa pertanyaan, pertanyaan yang belum dijawab tetap dibahas satu per satu. Pertanyaan yang sudah selesai tidak diulang saat video dimundurkan. Gunakan **Ulangi aktivitas video** untuk memulai ulang.

Gunakan tombol **Layar penuh aktivitas**, agar pop-up pertanyaan ikut tampil. Pemutaran mengikuti izin embed pemilik video dan ketersediaan YouTube. Jika gagal, aplikasi menampilkan pilihan muat ulang atau membuka YouTube; pertanyaan otomatis hanya bekerja dalam aplikasi. Aplikasi tidak mengirim jawaban siswa ke YouTube. Layanan YouTube dapat memproses data pemutaran sesuai kebijakannya dan menampilkan konten layanan pihak ketiga.

## Mengembangkan aplikasi

```sh
npm install
npm run build
npm run preview
```

`npm run build` menghasilkan `dist/`. `npm run dev` menjalankan build Vite dengan pemantauan perubahan dan pratinjau hasil statis; muat ulang peramban setelah perubahan selesai dibangun. Pendekatan ini menghindari kendala prebundling pada lingkungan Windows terbatas.

Stack: React, Vite, Tailwind CSS, lucide-react. Tidak ada backend, database, login, analytics, atau penyimpanan jawaban di server. Lucide hanya digunakan untuk ikon antarmuka; seluruh ilustrasi pembelajaran berupa PNG.

## Aset gambar

Empat gambar dibuat menggunakan alat imagegen bawaan. Prompt lengkap disertakan dalam `PROMPT-GAMBAR.json`.

- `public/images/landscape.png`: landscape siklus air dan Tirta.
- `public/images/scenes.png`: atlas empat kondisi halaman sekolah dan lingkungan.
- `public/images/process-v2.png`: atlas visual uap, awan, dan hujan.
- `public/images/objects.png`: atlas enam objek sumber uap.

Gambar adalah ilustrasi konseptual, bukan hasil pengukuran atau model molekul. Air tanah pada gambar ditampilkan secara sederhana; penjelasan materi menyatakan bahwa air berada di celah tanah dan batuan.

## Penyelesaian

Lihat QA.md untuk hasil pengujian tiap milestone, keterbatasan uji, dan daftar perubahan. Lihat README.md untuk menjalankan sumber terbaru serta konfigurasi hosting.


## Misi dan lencana

Lencana diberikan setelah proses dipahami melalui jawaban benar. Status aktivitas selesai berarti sudah dikerjakan; indikator ini berbeda dari penguasaan misi. Lencana tidak dicabut saat anak mengulang latihan. Dialog dapat diulang, dan animasi penghargaan dapat dilewati. Prolog, tujuh misi, refleksi, dan epilog tetap memakai 17 layar materi yang sama.

## Papan Petualangan Tirta

Papan dibuka setelah Bagian 5 dikuasai dan enam lencana ditemukan. Video tetap dapat dipelajari terpisah; gangguan internet tidak menghalangi pembukaan gim. Dalam Mode Kelas, guru dapat membuka latihan langsung dari Panduan Guru tanpa mengubah penguasaan materi.

1. Mode Mandiri memakai satu pion; Mode Kelas memilih 2–4 tim pada satu perangkat.
2. Lempar dadu 1–6, lihat pion bergerak, lalu jawab tantangan petak tujuan.
3. Benar pertama mendapat 2 Tetes Pengetahuan. Setelah meminta petunjuk atau jawaban salah, jawaban benar mendapat 1 tetes. Salah tidak mengurangi tetes.
4. Setelah Presipitasi, pilih jalur infiltrasi menuju air tanah atau aliran permukaan menuju sungai. Keduanya bertemu kembali di petak 17. Jika langkah berhenti tepat di Presipitasi, pilihan jalur muncul pada langkah giliran berikutnya.
5. Setelah kembali ke pengumpulan air, Tantangan Siklus membantu melengkapi lencana yang belum ditemukan. Selesai berarti satu putaran dan enam lencana gim.
6. Tim yang selesai menunggu dan menemani teman; permainan berakhir setelah semua tim selesai. Tidak ada uang, sewa, pembelian tanah, atau eliminasi.

Lencana gim terpisah dari lencana misi. Gunakan ketuk atau keyboard; petak adalah penunjuk posisi, bukan tombol untuk memilih lokasi bebas. Suara dadu dapat diaktifkan lewat centang; tidak menyala otomatis. Animasi langkah mengikuti pilihan pengguna dan reduced motion perangkat.

## Tantangan bergambar pada papan

Amati gambar dan keterangannya sebelum menjawab. Setiap tantangan memakai salah satu bentuk berikut:

- Pilihan ganda: pilih satu jawaban, lalu tekan **Periksa jawaban**.
- Pilihan ganda kompleks: pilih semua jawaban yang benar, lalu periksa.
- Menjodohkan: pilih pasangan untuk setiap pernyataan. Teks pasangan terpilih ditampilkan lengkap di bawah pilihan.
- Susun kartu: seret kartu ke urutannya, atau ketuk kartu lalu ketuk tempat tujuan. Dengan keyboard, gunakan Tab dan Enter. Kartu yang sudah terpasang dapat ditukar.

Pilihan dan susunan sementara ikut disimpan. Memuat ulang halaman tidak menghapus jawaban sementara atau status petunjuk. Gambar merupakan ilustrasi pengamatan; simbol uap dan butiran tidak menggambarkan ukuran sebenarnya.

## Progres pada perangkat bersama

Progres tidak berpindah otomatis ke perangkat atau domain lain. Hanya satu progres Mandiri dan satu progres Kelas pada setiap browser; tidak ada identitas individu. Hapus progres mode aktif melalui Panduan Guru setelah selesai memakai perangkat bersama. Jika penyimpanan diblokir atau penuh, aplikasi memberi pemberitahuan dan tetap dapat digunakan selama halaman terbuka.
