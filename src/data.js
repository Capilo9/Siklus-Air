export const objectives = [
'Menjelaskan pengertian siklus air sebagai perputaran air yang berlangsung terus-menerus di bumi.',
'Mengidentifikasi evaporasi, transpirasi, kondensasi, presipitasi, infiltrasi, dan aliran permukaan.',
'Mengurutkan tahapan siklus air dengan benar.',
'Menjelaskan hubungan energi panas matahari dengan proses penguapan air.',
'Menganalisis hubungan antara proses-proses dalam siklus air.',
'Memprediksi dampak berkurangnya tumbuhan dan tertutupnya tanah oleh bangunan terhadap siklus air.',
'Menjelaskan pentingnya menjaga lingkungan untuk mempertahankan ketersediaan air.'
];
export const processes = [
{name:'Evaporasi', simple:'Penguapan', icon:'↑', color:'warm', desc:'Energi panas matahari membantu air di laut, danau, dan sungai berubah menjadi uap air. Air tidak harus mendidih untuk menguap.', short:'Air cair berubah menjadi uap air.', x:19,y:56},
{name:'Transpirasi', simple:'Uap air dari tumbuhan', icon:'↑', color:'green', desc:'Tumbuhan menyerap air melalui akar dan melepaskan sebagian air sebagai uap melalui daun. Uap ini ikut masuk ke atmosfer.',short:'Daun melepaskan uap air.',x:77,y:55},
{name:'Kondensasi', simple:'Pembentukan titik air',icon:'→',color:'sky',desc:'Uap air yang mendingin berubah menjadi titik-titik air sangat kecil. Awan tersusun dari titik air atau kristal es, bukan hanya gas uap air.',short:'Uap yang mendingin menjadi titik air.',x:53,y:19},
{name:'Presipitasi', simple:'Air jatuh ke bumi',icon:'↓',color:'blue',desc:'Butiran air di awan bergabung dan membesar. Ketika cukup besar dan berat, butiran jatuh ke bumi sebagai hujan.',short:'Air jatuh dari awan, misalnya hujan.',x:79,y:32},
{name:'Infiltrasi',simple:'Peresapan air',icon:'↓',color:'earth',desc:'Sebagian air hujan meresap masuk ke tanah. Air yang bergerak lebih dalam dapat menambah air tanah di celah tanah dan batuan.',short:'Air meresap masuk ke tanah.',x:66,y:83},
{name:'Aliran permukaan',simple:'Air mengalir di atas tanah',icon:'↙',color:'blue',desc:'Sebagian air mengalir di permukaan menuju tempat lebih rendah, termasuk sungai, danau, dan laut.',short:'Air mengalir menuju tempat lebih rendah.',x:44,y:65}
];
export const groups = [
{title:'Dari Mana Uap Air Berasal?',short:'Uap air',pages:[3,4,5]},
{title:'Bagaimana Awan Terbentuk?',short:'Awan',pages:[6,7]},
{title:'Mengapa Hujan Turun?',short:'Hujan',pages:[8]},
{title:'Ke Mana Air Hujan Pergi?',short:'Perjalanan hujan',pages:[9,10]},
{title:'Siklus Air Lengkap',short:'Siklus lengkap',pages:[11,12,19]},
{title:'Jika Lingkungan Berubah...',short:'Lingkungan',pages:[13,14]},
{title:'Rangkuman dan Refleksi',short:'Pemahaman & refleksi',pages:[15,16,17,18]}
];
export const screens={3:['AMATI & PIKIRKAN','Ke mana genangan air pergi?'],4:['JELAJAHI','Dari mana uap air berasal?'],5:['LAKUKAN','Temukan sumber uap air'],6:['AMATI PROSES','Bagaimana awan terbentuk?'],7:['SUSUN & PAHAMI','Perjalanan menuju awan'],8:['AMATI & PREDIKSI','Mengapa hujan turun?'],9:['JELAJAHI','Ke mana air hujan pergi?'],10:['HUBUNGKAN','Kenali perjalanan air'],11:['GAMBAR BESAR','Semua proses saling terhubung'],12:['LAKUKAN','Bangun siklus air'],13:['PREDIKSI','Jika lingkungan berubah...'],14:['TEMUKAN PROSESNYA','Detektif siklus air'],15:['EVALUASI PEMAHAMAN','Tunjukkan pemahamanmu'],16:['RANGKUMAN','Air terus bergerak'],17:['REFLEKSI','Apa yang kamu temukan?'],18:['PERJALANAN SELESAI','Petualangan Tirta selesai!'],19:['TONTON & PIKIRKAN','Video interaktif siklus air']};
export const order=[3,4,5,6,7,8,9,10,11,12,19,13,14,15,16,17,18];
export const cloudCards=['Matahari memanaskan permukaan air','Air berubah menjadi uap','Uap air naik ke udara','Uap air mengalami pendinginan dan kondensasi'];
export const sources=['Laut','Danau','Genangan','Pohon','Batu kering','Jalan beraspal kering'];
export const sourceReasons=['Laut menyediakan air yang dapat menguap.','Air danau dapat mengalami evaporasi.','Air dalam genangan dapat menguap.','Pohon melepaskan uap melalui transpirasi.','Batu kering bukan sumber uap. Jika batu basah, air di atasnya dapat menguap.','Aspal kering bukan sumber uap. Air pada aspal basah dapat menguap.'];
export const videoQuestions=[
{text:'Energi panas matahari membantu air di permukaan berubah menjadi uap air.',answer:0,reason:'Panas matahari membantu evaporasi: perubahan air cair menjadi uap air.'},
{text:'Awan hanya tersusun dari gas uap air yang tidak terlihat.',answer:1,reason:'Awan tersusun dari titik-titik air sangat kecil atau kristal es. Gas uap air tidak terlihat.'},
{text:'Semua air hujan langsung mengalir ke sungai tanpa meresap ke tanah.',answer:1,reason:'Sebagian air meresap melalui infiltrasi. Air juga dapat mengalir di permukaan atau terkumpul.'}
];
export const evaluation=[
{type:'choice',prompt:'Pernyataan mana yang menjelaskan siklus air?',options:['Air hanya bergerak ketika hujan.','Air terus berputar melalui berbagai proses.','Air habis setelah turun sebagai hujan.'],answer:1,reason:'Air terus berpindah tempat dan berubah wujud. Siklus berlangsung juga saat tidak hujan.',review:11,tp:'TP1'},
{type:'choice',prompt:'Apa peran energi panas matahari pada air di permukaan?',options:['Membantu air cair berubah menjadi uap.','Langsung mengubah laut menjadi hujan.','Menghentikan pergerakan air.'],answer:0,reason:'Energi panas matahari membantu evaporasi. Uap perlu mengalami kondensasi sebelum membentuk titik air di awan.',review:4,tp:'TP2 • TP4'},
{type:'choice',prompt:'Mengapa tidak setiap awan langsung menghasilkan hujan?',options:['Karena awan tidak mengandung air.','Karena hujan hanya berasal dari laut.','Butiran perlu cukup besar dan berat untuk jatuh.'],answer:2,reason:'Awan mengandung titik air atau kristal es. Butiran dapat tumbuh dan jatuh ketika cukup besar dan berat.',review:8,tp:'TP2 • TP5'},
{type:'sequence',prompt:'Susun salah satu jalur perjalanan air, dimulai dari air terkumpul.',items:['Air terkumpul','Evaporasi','Kondensasi','Presipitasi','Aliran menuju badan air'],reason:'Dari air terkumpul, air dapat menguap, mengalami kondensasi, turun sebagai hujan, lalu mengalir kembali. Ini salah satu jalur, bukan satu-satunya.',review:7,tp:'TP3 • TP5'},
{type:'classify',prompt:'Kelompokkan peristiwa berikut.',items:['Laut menguap','Daun melepas uap','Uap menjadi titik air','Air meresap'],options:['Menambah uap ke udara','Proses lainnya'],answers:[0,0,1,1],reasons:['Evaporasi menambah uap air ke udara.','Transpirasi menambah uap air ke udara.','Kondensasi mengubah uap menjadi air cair.','Infiltrasi membawa air masuk ke tanah.'],review:4,tp:'TP2'},
{type:'diagram',prompt:'Perhatikan dua panah pada gambar. Pasangkan prosesnya.',items:['A • Air masuk ke tanah','B • Air bergerak di permukaan menuju sungai'],options:['Infiltrasi','Aliran permukaan'],answers:[0,1],reasons:['Panah masuk tanah menunjukkan infiltrasi.','Panah di permukaan menunjukkan aliran permukaan. Air hujan dapat menempuh jalur berbeda.'],review:9,tp:'TP2 • TP5'},
{type:'classify',prompt:'Halaman berumput ditutup beton. Dengan hujan yang sama, bagaimana kemungkinan perubahannya?',items:['Air meresap ke tanah','Aliran air di permukaan'],options:['Cenderung meningkat','Cenderung menurun'],answers:[1,0],reasons:['Beton menghambat air masuk ke tanah, sehingga infiltrasi cenderung menurun.','Air yang sulit meresap dapat lebih banyak mengalir di permukaan.'],review:13,tp:'TP6'},
{type:'case',prompt:'Sekolah ingin menjaga ketersediaan air. Pilih dua tindakan yang membantu.',options:['Merawat dan menanam pohon','Mempertahankan daerah resapan','Menutup seluruh tanah dengan beton','Membiarkan keran terbuka'],answers:[0,1],reasons:['Pohon berperan dalam siklus air dan membantu kondisi tanah mendukung resapan.','Daerah resapan memungkinkan air masuk ke tanah.','Beton mengurangi permukaan yang dapat menyerap air.','Keran terbuka memboroskan air yang dapat digunakan.'],review:13,tp:'TP6 • TP7'}
];
