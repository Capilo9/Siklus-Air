# Aset gambar final

Seluruh ilustrasi pembelajaran menggunakan PNG lokal. Gambar dibuat melalui imagegen bawaan; prompt awal dan revisi disimpan dalam `PROMPT-GAMBAR.json`. Ikon navigasi tetap memakai lucide-react.

| Berkas | Isi dan penggunaan |
|---|---|
| `public/images/landscape.png` | Ilustrasi utama: matahari, laut, danau, sungai, gunung, awan, hujan, tumbuhan, tanah, air tanah, dan Tirta. Dipakai di beranda dan diagram interaktif. |
| `public/images/scenes.png` | Empat panel: genangan pagi, genangan siang, lingkungan hijau, dan lingkungan berbeton. Dua panel bawah menjadi aset A2 dan A3 pada blueprint. |
| `public/images/process-v2.png` | Empat panel proses: simbol uap, titik air di awan, penggabungan butiran, dan hujan. Revisi final menghapus simbol berpasangan yang dapat disalahartikan sebagai bentuk molekul. |
| `public/images/objects.png` | Enam gambar: laut, danau, genangan, pohon, batu kering, dan jalan beraspal kering. |

## Ketepatan konsep

- Gas uap air tidak terlihat. Titik dan panah pada ilustrasi merupakan simbol pembelajaran, bukan model molekul.
- Awan ditampilkan bersama titik air cair. Butiran diperbesar untuk membantu pengamatan.
- Urutan visual hujan: titik kecil di awan → butiran bergabung → butiran membesar → hujan jatuh. Gambar hujan tidak ditampilkan sebelum tahap terakhir.
- Air tanah pada landscape digambarkan sederhana. Penjelasan materi menyebutkan air dalam celah tanah dan batuan.
- Perbandingan hijau dan beton merupakan ilustrasi kualitatif, bukan simulasi pengukuran.

## Pemeriksaan aset

`npm run check:assets` memeriksa keberadaan, signature PNG, resolusi, dan rasio atlas, lalu menampilkan checksum SHA-256. Pemeriksaan ini juga dijalankan otomatis sebelum build.

Label, petunjuk, dan feedback tetap berupa teks HTML sehingga dapat diperbesar dan dibaca melalui teknologi bantu. Tidak ada teks penting yang hanya tersedia di dalam gambar.
