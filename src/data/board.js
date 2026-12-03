// Bank tantangan gim terpisah dari jawaban evaluasi pembelajaran.
const baseChallenges=[
 {id:'evaporasi',badge:0,prompt:'Genangan mengecil saat terkena panas matahari. Sebagian air mengalami...',options:['Evaporasi','Infiltrasi','Presipitasi'],answer:0,hint:'Pikirkan perubahan air cair menjadi uap air.'},
 {id:'transpirasi',badge:1,prompt:'Tumbuhan melepaskan uap air melalui daun. Proses ini disebut...',options:['Presipitasi','Transpirasi','Aliran permukaan'],answer:1,hint:'Sumber uap air ini adalah tumbuhan.'},
 {id:'kondensasi',badge:2,prompt:'Uap air yang mendingin berubah menjadi titik air. Proses ini disebut...',options:['Evaporasi','Infiltrasi','Kondensasi'],answer:2,hint:'Proses ini membantu terbentuknya awan.'},
 {id:'presipitasi',badge:3,prompt:'Butiran air cukup besar jatuh dari awan sebagai hujan. Ini contoh...',options:['Presipitasi','Transpirasi','Kondensasi'],answer:0,hint:'Air bergerak dari atmosfer menuju permukaan bumi.'},
 {id:'infiltrasi',badge:4,prompt:'Air hujan masuk ke tanah berumput. Proses ini disebut...',options:['Kondensasi','Infiltrasi','Evaporasi'],answer:1,hint:'Air masuk melalui permukaan tanah, bukan mengalir di atasnya.'},
 {id:'aliran',badge:5,prompt:'Air bergerak di atas tanah menuju sungai. Ini adalah...',options:['Transpirasi','Kondensasi','Aliran permukaan'],answer:2,hint:'Perhatikan: air bergerak di atas permukaan.'},
 {id:'detektif-pakaian',badge:0,prompt:'Pakaian basah yang dijemur mengering. Apa yang terjadi pada sebagian airnya?',options:['Berubah menjadi uap air','Hilang tanpa proses','Berubah menjadi debu'],answer:0,hint:'Seperti genangan, air pada pakaian dapat menguap.'},
 {id:'cuaca-awan',badge:2,prompt:'Kartu Cuaca: awan terlihat di langit. Awan tersusun dari...',options:['Hanya gas uap air tak terlihat','Titik air sangat kecil atau kristal es','Debu saja'],answer:1,hint:'Gas uap air tidak terlihat. Awan mengandung air dalam bentuk lain.'},
 {id:'cuaca-hujan',badge:3,prompt:'Kartu Cuaca: apakah setiap awan langsung menghasilkan hujan?',options:['Ya, selalu','Tidak, butiran perlu cukup besar dan berat','Tidak, awan tidak mengandung air'],answer:1,hint:'Amati bagaimana butiran bertemu, bergabung, dan membesar.'},
 {id:'penjaga-air',badge:null,prompt:'Kartu Penjaga Air: tindakan mana yang menjaga ketersediaan air?',options:['Membiarkan keran terbuka','Menutup seluruh taman dengan beton','Merawat tanaman dan daerah resapan'],answer:2,hint:'Pilih tindakan yang membantu air meresap dan menjaga tumbuhan.'},
 {id:'taman',badge:4,prompt:'Taman Resapan: apa manfaat tanah terbuka di taman?',options:['Mendukung air masuk ke tanah','Menghentikan siklus air','Membuat semua air langsung ke laut'],answer:0,hint:'Tanah yang dapat menyerap air mendukung infiltrasi.'},
 {id:'saluran',badge:null,prompt:'Saluran Tersumbat: apa tindakan yang membantu aliran air?',options:['Menambah sampah','Menjaga saluran tetap bersih','Menutup semua daerah resapan'],answer:1,hint:'Sampah dapat menghambat aliran. Pilih tindakan untuk merawat lingkungan.'},
 {id:'siklus',badge:null,prompt:'Tantangan Siklus: pernyataan mana yang tepat?',options:['Siklus air berakhir setelah hujan','Air hanya bergerak melalui satu jalur','Air terus bergerak dan jalurnya dapat bercabang'],answer:2,hint:'Setelah hujan, air dapat meresap, mengalir, atau terkumpul.'}
];
const picture=(kind,index,alt,caption)=>({kind,index,alt,caption});
const land=(alt,caption)=>picture('landscape',0,alt,caption);
const stimuli=[
 [picture('scenes',0,'Halaman sekolah dengan genangan pada pagi hari','Pagi hari'),picture('scenes',1,'Halaman yang sama dengan genangan lebih kecil pada siang hari','Siang hari')],
 [picture('objects',3,'Pohon berdaun hijau','Amati daun pada tumbuhan.')],
 [picture('process',0,'Simbol air bergerak naik dari permukaan','Simbol uap; gas uap air sebenarnya tidak terlihat.'),picture('process',1,'Awan dengan titik air kecil','Amati perubahan ketika uap mendingin.')],
 [picture('process',3,'Hujan turun dari awan','Butiran yang cukup besar jatuh ke bumi.')],
 [picture('scenes',2,'Lingkungan dengan pohon dan tanah terbuka saat hujan','Amati bagian tanah yang terbuka.')],
 [land('Sungai di lereng menuju laut','Ikuti jalur sungai menuju tempat yang lebih rendah.')],
 [picture('scenes',0,'Genangan besar pada pagi hari','Pagi'),picture('scenes',1,'Genangan mengecil pada siang hari','Siang')],
 [picture('process',1,'Ilustrasi awan berisi titik air','Titik pada gambar adalah simbol, bukan model molekul.')],
 [picture('process',2,'Butiran air membesar di awan','Butiran digambarkan lebih besar agar mudah diamati.'),picture('process',3,'Butiran jatuh sebagai hujan','Amati perubahan pada awan.')],
 [picture('scenes',2,'Lingkungan dengan pohon dan tanah terbuka','Lingkungan A'),picture('scenes',3,'Lingkungan dengan banyak beton dan sedikit pohon','Lingkungan B')],
 [picture('scenes',2,'Tanah terbuka dan tumbuhan saat hujan','Tanah terbuka'),picture('scenes',3,'Permukaan beton saat hujan','Permukaan beton')],
 [land('Air sungai mengalir menuju laut','Amati jalur air. Bayangkan jika saluran menuju sungai tersumbat sampah.')],
 [land('Laut, awan, hujan, pepohonan, sungai dan lapisan tanah','Temukan hubungan air di permukaan, udara, dan tanah.')]
];
export const challenges=baseChallenges.map((q,i)=>({...q,type:'choice',stimulus:stimuli[i]}));
Object.assign(challenges[6],{type:'sequence',prompt:'Amati genangan pagi dan siang. Susun peristiwa dari pemanasan hingga genangan mengecil.',items:['Sebagian air berubah menjadi uap','Genangan menerima panas matahari','Genangan menjadi lebih kecil'],answer:[1,0,2],hint:'Mulai dari energi matahari, lalu perubahan air menjadi uap, kemudian ukuran genangan.'});
Object.assign(challenges[7],{type:'multi',prompt:'Amati ilustrasi awan. Pilih dua pernyataan yang benar tentang awan.',options:['Awan dapat berisi titik air sangat kecil','Awan hanya berisi gas uap air tak terlihat','Awan dapat berisi kristal es','Awan hanya terdiri dari debu'],answer:[0,2]});
Object.assign(challenges[8],{type:'sequence',prompt:'Amati butiran air dan hujan pada gambar. Susun urutan terbentuknya hujan.',items:['Butiran saling bertemu dan bergabung','Butiran cukup besar jatuh sebagai hujan','Ada titik air kecil di awan','Butiran tumbuh semakin besar'],answer:[2,0,3,1]});
Object.assign(challenges[9],{type:'multi',prompt:'Bandingkan kedua lingkungan. Pilih dua tindakan yang membantu menjaga ketersediaan air.',options:['Menutup seluruh taman dengan beton','Merawat tanaman','Membiarkan keran terbuka','Mempertahankan daerah resapan'],answer:[1,3]});
Object.assign(challenges[10],{type:'match',prompt:'Kedua tempat menerima hujan yang sama. Jodohkan permukaan dengan kemungkinan perjalanan airnya.',items:['Tanah terbuka di taman','Permukaan beton'],options:['Air lebih sulit meresap; aliran permukaan dapat meningkat','Air lebih mudah masuk melalui permukaan tanah'],answer:[1,0]});
Object.assign(challenges[11],{type:'match',prompt:'Bayangkan dua saluran menuju sungai pada gambar. Jodohkan kondisinya dengan akibat yang paling mungkin.',items:['Saluran bersih tanpa sampah','Saluran tersumbat sampah'],options:['Air lebih mudah mengalir','Aliran air dapat terhambat'],answer:[0,1]});
Object.assign(challenges[12],{type:'match',prompt:'Jelajahi gambar perjalanan air. Jodohkan setiap peristiwa dengan prosesnya.',items:['Air laut menjadi uap','Uap mendingin menjadi titik air','Air hujan masuk ke tanah'],options:['Kondensasi','Infiltrasi','Evaporasi'],answer:[2,0,1]});
const rows=[
 ['Pengumpulan Air','Tantangan Siklus',12],['Evaporasi','Petak Proses',0],['Awan di Langit','Kartu Cuaca',7],['Jejak Genangan','Petak Detektif',6],['Transpirasi','Petak Proses',1],['Rawat Tanaman','Kartu Penjaga Air',9],['Kondensasi','Petak Proses',2],['Detektif Awan','Petak Detektif',7],['Butiran Membesar','Kartu Cuaca',8],['Presipitasi','Petak Proses',3],
 ['Infiltrasi','Petak Proses',4],['Air Tanah','Petak Detektif',4],['Taman Resapan','Taman Resapan',10],['Aliran Permukaan','Petak Proses',5],['Saluran Tersumbat','Saluran Tersumbat',11],['Menuju Sungai','Petak Detektif',5],
 ['Bertemu Kembali','Tantangan Siklus',12],['Jaga Air','Kartu Penjaga Air',9],['Air Menguap Lagi','Petak Proses',0],['Detektif Daun','Petak Detektif',1],['Hujan Kembali','Kartu Cuaca',8],['Hubungkan Proses','Tantangan Siklus',12],['Rawat Resapan','Kartu Penjaga Air',10],['Satu Putaran','Tantangan Siklus',12]
];
export const tiles=rows.map(([name,type,challenge],id)=>({id,name,type,challenge}));
export const teamNames=['Tim Awan','Tim Sungai','Tim Daun','Tim Hujan'];
export const teamSymbols=['●','▲','■','◆'];
