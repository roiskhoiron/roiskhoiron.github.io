import { p, ul, ol, b, pre, quote, table, vs, checks, story, chat, iceberg, receipt, screens, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w48-prolog-satu-kata-yang-pernah-membuatmu-menoleh',
    title: 'Satu Kata yang Pernah Membuatmu Menoleh Kiri dan Kanan',
    excerpt: 'Prolog tentang program pertama yang berhasil jalan: dari satu kata di layar hitam, rasa yang memudar pelan, sampai tombol konyol yang memanggilnya kembali.',
    tags: ['Semangat kerja', 'Belajar koding'],
    lead: 'Layarnya hitam, hurufnya putih, isinya satu kata: Halo. Kamu menoleh, mencari orang yang bisa ditunjukkan. Tidak ada yang melihat. Kamu menjalankannya sekali lagi.',
    sections: [
      { id: 'awal', title: 'Komputer yang menurut', body:
        p('Mungkin kejadiannya di bilik warnet dengan kursi miring. Mungkin di lab sekolah, di laptop pinjaman, atau di HP dengan layar retak. Kamu menyalin beberapa huruf dari buku atau video tanpa benar-benar mengerti, lalu menjalankannya.',
          'Percobaan pertama gagal. Sebuah jendela berkedip dan lenyap. Kamu mencari sebabnya, menambah satu baris, mencoba lagi, dan kali ini satu kata tinggal di layar.') +
        pre('@echo off\necho Halo\npause') +
        p('Kegunaannya nol. Tetapi untuk pertama kalinya sebuah mesin melakukan sesuatu karena kamu yang menyuruh. Tulisan ini dimulai dari menit itu dan mengikuti apa yang terjadi padanya bertahun-tahun kemudian, setelah menulis kode menjadi pekerjaan. Kejadiannya contoh, jadi silakan ganti dengan milikmu.') +
        story('Enam perhentian', 'Garisnya naik, turun, lalu naik lagi dengan cara yang berbeda.',
          { at: '1', title: 'Satu kata di layar', text: 'Kecil, dan sudah memuat seluruh putaran kerja.', mood: 'up' },
          { at: '2', title: '“Aku bisa membuat apa saja”', text: 'Salah hitung yang membuatmu datang lagi.', mood: 'up' },
          { at: '3', title: 'Memudar', text: 'Tidak ada tanggalnya. Hanya tumpukan kecil.', mood: 'down' },
          { at: '4', title: 'Sesuatu yang tidak berguna', text: 'Satu tombol, tanpa pemesan.', tag: 'titik balik' },
          { at: '5', title: 'Ruang untuk bermain', text: 'Satu jam dengan dua pagar.', mood: 'up' },
          { at: '6', title: 'Menyimpan alasan', text: 'Tiga kalimat untuk hari yang datar.', mood: 'up' }) },
      { id: 'muluk', title: 'Dua halaman rencana', body:
        p('Malam sesudahnya kamu sulit tidur. Kemampuanmu masih satu kata, dan daftar rencanamu sudah dua halaman: gim balap, pencatat utang, program yang mengerjakan PR, robot peramal nilai.',
          'Beberapa hari kemudian programmu bisa bertanya nama lalu menyapa. Kamu memanggil seseorang untuk mencobanya.') +
        chat('Uji coba pertama', 'Contoh. Reaksi seperti ini cukup untuk bahan bakar beberapa bulan.',
          { who: 'Layar', text: 'Siapa namamu?' },
          { who: 'Penjaga warnet', text: 'Untung' },
          { who: 'Layar', text: 'Halo, Untung' },
          { who: 'Penjaga warnet', text: 'Lho, kok tahu?' }) +
        p('Ia baru saja mengetik namanya sendiri, dan tetap terkejut. Kamu tertawa sampai ditegur.',
          'Gim balap itu tidak pernah jadi. Hitunganmu soal jarak meleset jauh, dan ternyata meleset itu ada gunanya. Seandainya ada yang menjelaskan dengan jujur berapa lama lagi, kamu mungkin tidak datang pekan berikutnya. Rencana yang kebesaran memegang tanganmu sampai kemampuanmu sempat menyusul.') +
        p('Banyak rencana di dua halaman itu berhenti di layar pembuka, dan tidak percuma. Dari gim yang tidak selesai kamu belajar membuat menu, menyimpan skor, dan mencari sebab sebuah gambar tidak muncul. Bagian yang sempat dikerjakan ikut denganmu, meskipun gimnya sendiri tertinggal di komputer yang sudah lama dijual.') },
      { id: 'pudar', title: 'Bertahun-tahun kemudian, hari Senin', body:
        p('Sekarang kursimu nyaman. Fitur yang kamu kerjakan tiga pekan akhirnya tayang dan semuanya jalan. Kamu memindahkan tiket ke kolom selesai, lalu mengambil yang berikutnya. Perayaannya empat detik.',
          'Di meja sebelah, anak magang berseru karena tombol pertamanya berhasil membuka halaman. Mukanya merah. Kamu ikut senang, dan sebuah pertanyaan menyelinap: kapan terakhir kali aku begitu?') +
        iceberg('Mencari hari hilangnya', 'Kamu mencari satu kejadian besar. Yang ada di bawah semuanya kecil.', '“Kok sekarang biasa saja, ya?”',
          'Tugas baru datang sebelum yang lama sempat dilihat',
          'Program yang jalan sudah dianggap wajar',
          'Orang hanya menoleh saat ada yang rusak',
          'Pertanyaan “kapan selesai” setiap hari',
          'Tidak ada lagi yang dipanggil untuk melihat') +
        p('Pikiran lalu melompat: jangan-jangan aku salah pekerjaan. Bisa saja. Tetapi ada satu petunjuk yang tidak cocok. Waktu melihat tombol si anak magang, jarimu ikut gatal. Orang yang sudah benar-benar selesai biasanya tidak ikut mendekat.') +
        p('Ada penjelasan yang lebih ramah. Dulu gagal adalah keadaan biasa, sehingga program yang jalan terasa seperti kejutan. Sekarang kamu terampil dan berhasil menjadi keadaan biasa. Sebagian dari rasa datar itu adalah harga dari kemampuan yang tumbuh, dan kejutan perlu dicari di tempat lain.') },
      { id: 'kucing', title: 'Malam yang hujan, dan seekor kucing', body:
        p('Kamu tidak merencanakannya. Kucing tetangga lewat di pagar, menatap ke dalam rumah seperti pemeriksa pajak, lalu pergi. Kamu membuka laptop dan membuat halaman dengan satu tombol besar.') +
        screens('Arsip kunjungan', 'Contoh isi layarnya. Tidak ada yang meminta ini dibuat.',
          { name: 'Sebelum', state: 'empty', text: 'Menunggu beliau.', button: 'LEWAT' },
          { name: 'Sesudah', state: 'ok', text: 'Kunjungan resmi. Tidak ada temuan.', button: 'LEWAT' }) +
        p('Tombolnya bekerja. Kamu menekannya belasan kali, padahal kucingnya sudah lama pergi. Lalu kamu mengenali gerakan jarimu sendiri. Dulu kamu membuka dan menutup jendela hitam itu dengan cara yang sama.',
          'Jadi rasanya masih ada. Selama ini setiap program yang kamu tulis membawa pemesan, tenggat, dan ukuran berhasil. Ketiganya perlu, dan ketiganya memenuhi ruangan. Begitu satu malam tidak ada yang ikut masuk, rasa lama itu keluar dan duduk seperti tidak pernah pergi.') +
        p('Halaman itu jelek, dan kamu membiarkannya jelek. Datanya hanya tersimpan di peramban. Kalau suatu hari terhapus, arsip kunjungan si kucing ikut lenyap, dan tidak ada rapat evaluasi yang akan dibuat untuk itu. Kebebasan sekecil ini ternyata sudah lama tidak kamu rasakan.') },
      { id: 'pagar', title: 'Satu jam, dengan pagar', body:
        p('Malam seperti itu tidak akan terulang kalau hanya ditunggu. Maka kamu memberinya jam: Kamis, pukul delapan sampai sembilan. Di kertas tempel ada tiga aturan. Tidak untuk dijual, tidak perlu rapi, boleh ditinggalkan kapan saja.') +
        receipt('Yang dibayar untuk satu jam itu', 'Contoh. Bermain tetap mengambil waktu dari sesuatu.', 'Masih pantas',
          ['Acara menonton bersama', 'pindah ke Jumat'],
          ['Kamis yang bentrok rilis', 'hangus, tanpa begadang pengganti'],
          ['Saran “masukkan portofolio”', 'ditolak sambil tersenyum']) +
        p('Pekerjaan siangmu tidak berubah. Rapat tetap rapat, bug tetap bug. Bedanya, sekarang ada satu tempat dalam sepekan di mana kode tidak ditagih siapa pun, dan hari itu terasa sedikit lebih ringan daripada hari lain. Menulis kode di malam hari juga tidak menjadikan seseorang lebih sejati. Kalau rasa yang sama bagimu tinggal di dapur atau di kolam pancing, pagari saja jam yang itu.') +
        p('Dua pagarnya punya tugas berbeda. Jam mulai menahan pekerjaan, yang selalu punya alasan bagus untuk masuk. Jam berhenti menahan dirimu sendiri, yang selalu punya alasan bagus untuk “sedikit lagi”.') },
      { id: 'berkas', title: 'Berkas kecil bernama alasan.txt', body:
        p('Suatu sore kamu menulis tiga kalimat dan menyimpannya di antara berkas kerja: di mana, apa yang muncul di layar, siapa yang kaget. Tidak ada kesimpulan di sana.',
          'Berkas itu tidak akan menyelesaikan bug. Ia berguna pada hari ketika semuanya datar, sebab ingatan ikut lesu bersama pemiliknya, sedangkan tulisan tidak. ' + b('Alasan pertama tidak wajib menjadi alasan sekarang.') + ' Mungkin kini kamu bekerja demi keluarga, demi rekan, atau demi jam pulang yang pas. Itu alasan yang baik. Yang lama cukup disimpan, supaya kamu tahu pernah ada yang menyala.') +
        p('Letakkan di tempat yang akan kamu temukan tanpa mencari. Pada sore yang tepat, berkas itu akan muncul di antara tangkapan layar bug, dan kamu akan membacanya sambil berdiri, dengan tas sudah di bahu.') },
      { id: 'pilih', title: 'Masuk dari pintu mana?', body:
        table(['Kalau kamu sedang...', 'Mulai dari gagasan'],
          ['Belum pernah menjalankan satu program pun', '1. Satu kata di layar'],
          ['Penuh rencana dan bingung mulai', '2. Aku bisa membuat apa saja'],
          ['Merasa datar tanpa tahu sebabnya', '3. Memudar'],
          ['Ingin tahu apakah rasanya masih ada', '4. Sesuatu yang tidak berguna'],
          ['Punya mainan yang tidak pernah sempat', '5. Ruang untuk bermain'],
          ['Menengok ke belakang', '6. Menyimpan alasan']) +
        p('Ada satu keadaan yang sebaiknya tidak masuk dari pintu mana pun dulu. Kalau kamu lembur berpekan-pekan dan tidurmu berantakan, tombol kucing hanya menambah jam di depan layar. Kurangi bebannya, istirahat, dan bicaralah dengan orang yang kamu percaya. Semua ini akan tetap ada setelah kamu cukup tidur.',
          'Untuk yang lain, coba ingat sebentar. Kata apa yang pertama kali muncul di layarmu? Dan siapa yang ingin kamu panggil waktu itu, kalau saja ada yang menoleh?') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w48-38-satu-halaman-untuk-hari-yang-datar',
    title: 'Satu Halaman untuk Dibuka pada Hari yang Datar',
    excerpt: 'Ringkasan perjalanan dari program pertama sampai satu jam bermain: cara membedakan datar dan lelah, daftar periksa, serta dua hal kecil untuk dilakukan.',
    tags: ['Ringkasan', 'Semangat kerja'],
    lead: 'Hari ini semuanya jalan, tidak ada yang marah, dan kamu tidak merasakan apa-apa. Halaman ini dibuat untuk hari yang seperti itu.',
    sections: [
      { id: 'dulu', title: 'Periksa dulu: datar atau lelah?', body:
        table(['Tanda', 'Kemungkinan', 'Langkah pertama'],
          ['Tidur cukup, tetapi semua terasa sama', 'Datar', 'Lanjutkan membaca'],
          ['Libur sehari tidak terasa', 'Lelah', 'Kurangi beban, tidur, bicarakan'],
          ['Kesal hanya pada satu orang atau satu proyek', 'Ada masalah yang jelas', 'Bahas masalah itu'],
          ['Berat hampir setiap hari, di luar kerja juga', 'Lebih dari urusan kode', 'Hubungi orang tepercaya atau tenaga profesional']) +
        p('Hanya baris pertama yang cocok ditangani dengan kenangan dan tombol konyol. Tiga baris lainnya layak mendapat pertolongan yang sesuai dengan penyebabnya. Kalau ragu di antara dua baris, tidur nyenyak dua malam sering membantu memperjelasnya.') },
      { id: 'ringkas', title: 'Enam gagasan, satu baris masing-masing', body:
        ol(b('Program kecil sudah program.') + ' Menulis, menjalankan, melihat yang salah, mencoba lagi. Sisanya memperpanjang putaran itu.',
          b('Rencana kebesaran membuatmu kembali.') + ' Jangan ditertawakan. Potong sampai muat satu sore.',
          b('Rasa senang memudar tanpa tanggal.') + ' Kalau tidak menemukan kejadiannya, cari tumpukannya.',
          b('Kode tanpa pemesan memberi tahu sumber lelahmu.') + ' Kalau di sana kamu tertawa, kodenya mungkin tidak bersalah.',
          b('Bermain butuh pagar.') + ' Jam mulai menahan pekerjaan, jam berhenti menjaga tidur.',
          b('Alasan boleh berganti.') + ' Yang lama disimpan, yang sekarang dipakai.') +
        p('Kalau hanya satu yang ingin kamu ingat, ambil yang keempat. Ia satu-satunya yang bisa langsung dibuktikan malam ini, dengan satu berkas kosong dan satu tombol.') },
      { id: 'putar', title: 'Kalau dijadikan kebiasaan', body:
        cycle('Putaran kecil sepanjang tahun', 'Boleh mulai dari mana saja, dan boleh terputus.', 'Nyala',
          ['Bermain', 'satu jam, tanpa tujuan.'],
          ['Perhatikan', 'satu kata tentang rasanya.'],
          ['Simpan', 'tiga kalimat kalau malamnya istimewa.'],
          ['Temukan lagi', 'pada hari datar, tanpa sengaja.']) +
        p('Putaran ini sengaja ringan. Kalau suatu saat terasa seperti program pembinaan diri, berhentilah dan buat sesuatu yang bodoh.') +
        p('Langkah kedua paling mudah terlupa, padahal hanya memakan beberapa detik. Kata “lucu” atau “hambar” yang ditulis malam itu lebih bisa dipercaya daripada ingatanmu sebulan kemudian.') },
      { id: 'geser', title: 'Kalimat yang bisa diganti', body:
        vs('Mengganti cara berbicara kepada diri sendiri', 'Yang biasa terdengar', 'Yang lebih adil',
          ['“Dulu aku lebih semangat”', '“Dulu semuanya kejutan”'],
          ['“Mungkin aku salah jurusan”', '“Beberapa pekan ini datar. Kenapa, ya?”'],
          ['“Proyekku nggak ada yang jadi”', '“Dari gim itu aku bisa membuat menu”'],
          ['“Sayang kalau nggak diluncurkan”', '“Ini gitar di teras”'],
          ['“Harusnya malam ini belajar”', '“Malam ini aku mau apa?”']) +
        p('Kolom kanan tidak menuntut kamu berpikir positif. Setiap barisnya hanya lebih teliti: ia menyebut apa yang terjadi, tanpa menambahkan hukuman.') +
        p('Ucapkan juga kepada rekan yang sedang mengeluh. Pertanyaan “kenapa, ya?” memberinya ruang untuk bercerita, sedangkan nasihat cepat biasanya menutup percakapan.') },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Untuk hari ini',
          'Aku sudah tahu ini datar, dan tidak sedang kelelahan.',
          'Aku melihat hasil kerjaku yang terakhir seperti seorang pengguna, selama dua menit.',
          'Aku menunjukkan satu hal kepada satu orang.') +
        checks('Untuk sebulan ini',
          'Ada satu jam sepekan yang bebas dari pekerjaan, sudah dibicarakan dengan orang rumah.',
          'Ada satu program tidak berguna yang pernah membuatku tertawa.',
          'Tiga kalimat tentang program pertamaku sudah tersimpan.',
          'Tidak ada pekan terlewat yang kubayar dengan begadang.') +
        p('Tidak perlu tercentang semua. Satu centang yang jujur sudah mengubah suasana hari Jumatmu.') },
      { id: 'tanya', title: 'Tiga pertanyaan', body:
        ul('Siapa orang pertama yang melihat programmu jalan, dan apakah ia tahu kamu masih melakukannya?',
          'Kapan terakhir kali kamu menjalankan sesuatu lebih dari sekali hanya karena senang melihatnya?',
          'Kalau besok tidak ada tiket sama sekali, apa yang akan kamu buat sebelum makan siang?') +
        p('Pertanyaan pertama bisa menjadi pesan pendek. Banyak orang yang dulu dipanggil ke depan layar itu tidak tahu bahwa kehadirannya berarti. Pertanyaan ketiga, kalau jawabannya muncul seketika, sebaiknya langsung ditulis di kertas untuk jam bermainmu.') },
      { id: 'langkah', title: 'Dua hal kecil', body:
        p('Pertama, buka berkas teks baru dan isi ini. Sepuluh menit, tanpa disunting:') +
        quote('“Program pertamaku jalan di [tempat]. Di layar muncul [isinya]. Sesudah itu aku [yang kamu lakukan].”') +
        p('Kedua, pilih satu jam dalam tujuh hari ke depan dan buat sesuatu yang tidak dibutuhkan siapa pun. Kalau macet mencari ide, pakai tombol yang menghitung berapa kali kamu berkata “bentar”. Berhenti ketika jamnya habis.',
          'Kalau hanya sanggup satu, kerjakan yang mana saja. Dan kalau hari ini kamu cuma ingin bekerja biasa, menutup laptop tepat waktu, lalu menyiram tanaman, itu juga hari yang baik. Nyala tidak perlu dijaga setiap jam. Ia cukup diberi tempat, dan sesekali dipanggil dengan satu kata di layar hitam.') },
    ],
  },
];
