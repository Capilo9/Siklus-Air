# Petualangan Setetes Air

MPI Siklus Air — IPAS, Fase C / Kelas V, SDN Sadeng 02. Dibuat oleh Pak Madi.

## Membuka aplikasi

1. Ekstrak ZIP terlebih dahulu.
2. Pada komputer dengan Node.js 22.12 atau lebih baru, klik dua kali `MULAI.cmd`.
3. Buka http://127.0.0.1:4173 di peramban dan biarkan jendela server terbuka.
4. Klik **Mulai Petualangan**. Pilih **Mode Kelas** untuk smartboard.

Folder `dist/` juga dapat diunggah ke hosting statis. Jangan membuka `dist/index.html` langsung melalui file:// karena modul JavaScript memerlukan server HTTP. Aplikasi pada localhost hanya tersedia pada komputer yang menjalankan server; untuk perangkat lain gunakan hosting statis.

## Penggunaan

- Materi dan gambar tersedia lokal, tanpa font atau CDN eksternal.
- Di smartboard, sentuh kartu lalu sentuh tujuannya, atau seret kartu. Gunakan sentuhan bergiliran.
- Status selesai menunjukkan aktivitas sudah dikerjakan, bukan nilai atau skor.
- Tombol Berikutnya tetap memungkinkan eksplorasi; aktivitas yang dilewati tidak ditandai selesai.
- Delapan soal evaluasi memakai pilihan ganda, pengurutan, klasifikasi, diagram, prediksi, dan studi kasus. Setiap soal harus dijawab dan diperiksa sebelum evaluasi diselesaikan.
- Indikator pemahaman mengikuti jawaban terakhir dan dapat berubah setelah percobaan ulang.
- Refleksi, jawaban, dan progres hanya ada dalam memori selama aplikasi terbuka. Memuat ulang halaman menghapus sesi.
- **Ulangi materi** menghapus jawaban, refleksi, dan progres. **Kembali ke beranda** mempertahankan sesi.

## Video YouTube

Video pilihan guru: https://www.youtube.com/watch?v=DWt6i6zlPu0

Pemutar dimuat hanya ketika tombol **Muat video YouTube** ditekan. Internet diperlukan. Tiga waktu jeda dipilih sekali per sesi pada 20–30%, 45–55%, dan 70–80% durasi video. Menit:detik ditampilkan setelah durasi terbaca. Pertanyaan merupakan penguatan konsep siklus air dan tidak mengklaim merujuk ke adegan tertentu.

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

Aplikasi telah disetujui guru pada tahap 2. Tahap 3 menyelesaikan gambar, pemeriksaan aset, dan build final. Lihat QA.md untuk hasil pengujian dan README.md untuk petunjuk unggah ke GitHub.

