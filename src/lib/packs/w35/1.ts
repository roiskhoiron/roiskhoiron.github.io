import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, screens, quad, fig, node, arr, row, loop } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w35-01-laporan-dari-aplikasi-yang-didiamkan',
    title: 'Laporan Rusak dari Aplikasi yang Lama Didiamkan',
    excerpt: 'Aplikasi yang sudah dianggap beres bisa berhenti bekerja tanpa satu pun tanda di layar. Begini membaca laporan pertama dari aplikasi seperti itu.',
    tags: ['Perawatan', 'Keandalan'],
    lead: 'Laporan dari aplikasi yang sering diubah biasanya mudah dilacak: lihat rilis terakhir. Laporan dari aplikasi yang sebelas bulan tidak disentuh membuatmu bingung harus mulai dari mana.',
    sections: [
      { id: 'pagi', title: 'Angkanya bagus, lantainya basah', body:
        p('Senin pagi, petugas gudang ikan beku mengirim tangkapan layar. Aplikasi pemantau suhu yang kamu rawat menunjukkan minus delapan belas derajat, persis seperti seharusnya. Petugas itu sedang berdiri di depan ruang dingin yang pintunya semalaman tidak rapat. Termometer di tangannya menunjukkan minus enam.',
          'Kamu membuka aplikasi yang sama. Minus delapan belas. Kamu menarik layar untuk memuat ulang, lingkaran kecil berputar, lalu hilang. Angkanya tidak bergeser.',
          'Baru kemudian matamu menangkap tulisan abu-abu di pojok bawah: pembaruan terakhir Sabtu, 23.58. Sudah lebih dari sehari aplikasi itu memajang suhu lama, dan alarm yang mestinya berbunyi saat suhu naik ikut diam.') +
        screens('Tiga wajah untuk satu kerusakan', 'Datanya sama-sama berhenti. Yang berbeda adalah apa yang dipercaya orang setelah melihatnya.',
          { name: 'Yang terjadi', state: 'ok', text: '−18 °C, tampak normal' },
          { name: 'Lebih jujur', state: 'error', text: 'Data terhenti sejak Sabtu', button: 'Periksa ruangan' },
          { name: 'Paling tidak', state: 'empty', text: 'Belum ada data terbaru' }) },
      { id: 'dua', title: 'Ada dua kerusakan di sini', body:
        p('Mudah sekali menggabungkan semuanya menjadi “aplikasinya rusak”. Padahal yang terjadi ada dua, dan keduanya butuh perbaikan yang berbeda.',
          b('Kerusakan pertama: data berhenti mengalir.') + ' Penyebabnya belum diketahui. Bisa jaringan, server, alat, atau hal lain.',
          b('Kerusakan kedua: aplikasi tidak memberi tahu siapa pun.') + ' Ini soal rancangan. Aplikasi menyimpan angka terakhir supaya layar tidak kosong saat sinyal buruk, sebuah niat yang baik. Hanya saja ia tidak membedakan “sinyal putus lima detik” dari “sudah lebih dari sehari tidak ada kabar”.',
          'Kerusakan pertama bisa menimpa sistem apa pun. Kerusakan kedua yang mengubah gangguan malam Minggu menjadi ikan yang mencair pada Senin pagi. Kalau kamu hanya membereskan yang pertama, gangguan berikutnya akan sama senyapnya.') },
      { id: 'kenapa', title: 'Kenapa aplikasi yang beres justru luput', body:
        p('Riwayat kodenya tenang. Perubahan terakhir hanya mengganti warna ikon, hampir setahun yang lalu. Tidak ada rilis, tidak ada orang yang bekerja akhir pekan itu.',
          'Aplikasi yang sedang dikembangkan ditonton banyak mata setiap hari. Programmer membukanya untuk mencoba fitur, penguji mengetuk semua tombol, atasan meminta demo. Kerusakan sering ketahuan secara kebetulan, sebagai efek samping dari kesibukan itu.',
          'Begitu aplikasi dinyatakan selesai, semua mata itu pergi bersamaan. Yang tersisa hanya pemakainya, dan pemakai menggunakan aplikasi untuk urusannya sendiri. Petugas gudang membaca angka lalu melanjutkan kerja. Memastikan angka itu segar tidak pernah menjadi tugasnya.') +
        fig('Dari beres ke luput', 'Tidak ada keputusan buruk di rantai ini. Perhatiannya saja yang pindah.',
          row(node('Rilis', 'banyak mata'), arr(), node('Dianggap beres', 'mata berkurang'), arr(), node('Berhenti diam-diam', 'tidak ada saksi', true), arr(), node('Laporan', 'dari pemakai'))) },
      { id: 'baca', title: 'Membaca laporan pertama', body:
        p('Laporan dari aplikasi yang lama diam biasanya terdengar seperti keluhan yang salah alamat: “kok beda ya dengan yang di sini?” Pelapornya sendiri ragu, karena layarnya tampak baik. Perlakukan keraguan itu dengan serius. Ada beberapa hal yang perlu kamu lakukan, berurutan:') +
        ol(b('Percayai dunia nyata lebih dulu.') + ' Kalau termometer dan aplikasi berselisih, orang harus bertindak menurut termometer. Minta ikannya dipindahkan sebelum kamu tahu penyebabnya.',
          b('Umumkan bahwa aplikasinya tidak bisa dipakai.') + ' Petugas di gudang lain mungkin sedang melihat angka basi yang sama dan merasa aman.',
          b('Cari umur datanya.') + ' Jam pembaruan terakhir adalah petunjuk pertama, dan sering petunjuk terbaik.',
          b('Catat apa yang tampak sebelum memperbaiki.') + ' Satu tangkapan layar cukup. Sesudah semuanya normal, buktinya hilang.') +
        quote('“Angka di aplikasi berhenti sejak Sabtu malam. Tolong pakai termometer tangan untuk semua ruang, catat tiap setengah jam. Aku kabari lagi pukul delapan.”') +
        p('Pesan itu tidak menyebut penyebab, karena memang belum ada. Isinya menutup risiko terbesar: orang yang masih percaya pada layar.') },
      { id: 'setelah', title: 'Yang sebaiknya berubah sesudahnya', body:
        p('Perbaikan teknis akan mengembalikan aliran data. Setelah itu, tanyakan apa yang membuat kerusakan ini bisa hidup lebih dari sehari tanpa saksi. Umumnya jawabannya menyangkut tiga hal:') +
        table(['Pertanyaan', 'Keadaan sekarang', 'Perubahan kecil'],
          ['Apakah layar mengaku saat datanya tua?', 'Tulisan kecil di pojok', 'Angka memudar dan muncul peringatan besar'],
          ['Apakah ada yang tahu saat data berhenti?', 'Tidak ada', 'Kabar ke perawat aplikasi bila sepi terlalu lama'],
          ['Apakah ada yang menengok aplikasi ini?', 'Terakhir sebelas bulan lalu', 'Satu tanggal tetap di kalender']) +
        p('Perhatikan baris kedua. Alarm suhu biasa hanya berbunyi kalau ada data yang melewati batas. Tanpa data, tidak ada yang bisa dilewati. Karena itu “tidak ada kabar” perlu diperlakukan sebagai kejadian tersendiri, dengan alarmnya sendiri.') },
      { id: 'batas', title: 'Seberapa jauh perlu dikejar', body:
        p('Tidak semua aplikasi yang lama didiamkan menyimpan bahaya seperti ini. Daftar menu kantin yang tidak diperbarui sehari akan membuat orang kesal, lalu selesai. Ukur dari akibatnya: apa yang akan dilakukan seseorang karena percaya pada angka lama?',
          'Kalau jawabannya “membiarkan ikan mencair”, “memberi obat”, atau “mengirim barang”, layar wajib mengaku saat ia tidak tahu. Kalau jawabannya “menggerutu”, tulisan kecil mungkin memang cukup.',
          'Mulailah dari satu aplikasi yang jawabannya paling membuatmu tidak nyaman. Buka sekarang, lalu cari jam pembaruan terakhirnya. Kalau kamu perlu mencarinya cukup lama, pemakaimu juga begitu.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w35-02-layar-dan-kenyataan-berselisih',
    title: 'Saat Layar dan Kenyataan Berselisih: Sepuluh Menit Pertama',
    excerpt: 'Termometer di tangan bilang satu hal, aplikasi bilang hal lain. Kenali momennya, amankan orangnya lebih dulu, lalu kumpulkan petunjuk yang cepat hilang.',
    tags: ['Penanganan insiden', 'Keandalan'],
    lead: '“Kok di aplikasi masih hijau, ya?” Pertanyaan itu terdengar ringan. Di belakangnya ada seseorang yang sedang memegang bukti bahwa aplikasimu keliru.',
    sections: [
      { id: 'momen', title: 'Bentuk pesannya', body:
        p('Ambil contoh kulkas penyimpan vaksin di sebuah puskesmas. Aplikasinya menampilkan empat derajat. Perawat yang membuka pintunya merasa udara di dalam tidak sedingin biasanya.') +
        chat('Laporan yang setengah yakin', 'Pelapor meragukan dirinya sendiri, karena layarnya tampak sehat.',
          { who: 'Perawat', text: 'Maaf, kulkasnya kok agak hangat ya. Tapi di aplikasi 4 derajat, normal.' },
          { who: 'Kamu', text: 'Di HP-ku juga 4. Mungkin karena pintunya baru dibuka?', me: true },
          { who: 'Perawat', text: 'Oh, mungkin ya.' }) +
        p('Percakapan ini hampir berakhir dengan buruk. Kamu memeriksa aplikasi dengan aplikasi itu sendiri, lalu memakai hasilnya untuk menenangkan orang yang berdiri di depan kulkas.') },
      { id: 'terjadi', title: 'Yang sedang terjadi', body:
        p('Dua sumber informasi berselisih, dan keduanya tidak setara. Perawat itu punya pengamatan langsung. Aplikasi punya laporan tentang pengamatan, yang harus menempuh sensor, jaringan, server, dan penyimpanan di HP sebelum sampai ke matamu. Setiap persinggahan bisa menahan kabar lama.',
          'HP-mu yang menampilkan angka sama juga tidak menambah bukti. Dua HP membaca dari server yang sama, jadi keduanya akan keliru dengan cara yang sama. Rasanya seperti bertanya kepada dua orang yang membaca koran edisi kemarin, lalu menyimpulkan beritanya terbukti.') +
        p('Keraguan pelapor juga perlu dibaca. Ia menulis “maaf” dan “mungkin” karena layar tampak lebih berwibawa daripada tangannya sendiri. Kalau kamu ikut membela layar, kamu menguatkan keraguan itu, dan pengamatan terbaik yang tersedia pagi itu akan ditarik kembali oleh pemiliknya.') },
      { id: 'tanda', title: 'Tanda bahwa angkanya basi', body:
        p('Ada beberapa ciri yang bisa kamu lihat tanpa membuka kode:') +
        ul('Angkanya sama persis dengan yang kamu lihat tadi, sampai ke belakang koma. Suhu sungguhan selalu bergoyang sedikit.',
          'Memuat ulang selesai terlalu cepat, atau berputar lama lalu diam tanpa pesan apa pun.',
          'Grafiknya berhenti di satu titik, atau berubah menjadi garis lurus sempurna.',
          'Jam pembaruan terakhir tidak ditampilkan, atau baru ketemu setelah dicari.') +
        p('Satu ciri saja sudah cukup untuk menganggap layar tidak bisa dipercaya sementara waktu. Kamu bisa meminta maaf kepada aplikasi nanti kalau ternyata ia benar.') +
        p('Tanyakan juga kepada pelapor apakah angkanya pernah bergerak sejak pagi. Orang yang bekerja di dekat layar sering sudah memperhatikannya.') },
      { id: 'sepuluh', title: 'Isi sepuluh menit pertama', body:
        story('Amankan, lalu telusuri', 'Pembagian menitnya contoh. Urutannya jangan ditukar.',
          { at: 'Menit 0–2', title: 'Minta pengukuran kedua', text: 'Termometer biasa, dibaca langsung. Alat ini tidak melewati servermu.' },
          { at: 'Menit 2–4', title: 'Pindahkan keputusan ke manual', text: 'Perawat mengikuti prosedur untuk suhu yang diragukan, tanpa menunggu kamu.', tag: 'paling penting', mood: 'up' },
          { at: 'Menit 4–5', title: 'Kabari pemakai lain', text: 'Tempat lain mungkin sedang percaya pada angka yang sama.' },
          { at: 'Menit 5–7', title: 'Simpan bukti', text: 'Tangkapan layar, jam pembaruan terakhir, versi aplikasi, dan model HP.' },
          { at: 'Menit 7–10', title: 'Cek lebarnya', text: 'Satu kulkas atau semua? Satu puskesmas atau semua? Jawabannya menentukan arah pencarian.' }) +
        p('Perbaikan belum muncul di daftar itu. Dalam sepuluh menit pertama, tugasmu adalah memastikan tidak ada orang yang mengambil keputusan berdasarkan angka mati. Setelah itu kamu boleh mencari penyebab dengan tenang, dan mungkin butuh waktu lama.') +
        p('Kalau kamu berdua dengan rekan, bagi perannya sejak awal. Satu orang hanya berbicara dengan lapangan, satu orang lagi hanya menelusuri sistem. Orang yang mengerjakan keduanya sekaligus biasanya tenggelam di layar, lalu lupa mengabari pukul yang sudah dijanjikan. Kalau kamu sendirian, pasang pengingat untuk kabar berikutnya sebelum membuka apa pun di server. Kabar “belum ketemu, masih dicari” tetap membantu orang yang sedang menjaga kulkas.') },
      { id: 'balasan', title: 'Balasan yang lebih berguna', body:
        p('Kembali ke percakapan tadi. Ganti tebakan dengan permintaan yang bisa dikerjakan:') +
        quote('“Terima kasih, laporan ini penting. Untuk sekarang jangan pakai angka di aplikasi. Boleh ukur dengan termometer kulkas dan ikuti prosedur suhu meragukan? Aku cek dari sisi server dan mengabari lagi lima belas menit lagi, ketemu atau belum.”') +
        p('Ada tiga keuntungan di sana. Pelapor merasa pengamatannya dihargai, keputusan berpindah ke alat yang bisa dipercaya, dan ia tahu kapan harus menagih kabar. Lain kali ia akan melapor lebih cepat, tanpa membuka pesannya dengan kata maaf.') },
      { id: 'batas', title: 'Kalau ternyata layarnya yang benar', body:
        p('Bisa saja termometer tangannya yang rusak, atau pintu memang baru terbuka lama. Kamu lalu menghabiskan sepuluh menit untuk sebuah kesalahpahaman. Harga itu wajar. Bandingkan dengan harga kebalikannya.',
          'Untuk aplikasi yang salahnya tidak berbahaya, urutannya boleh dilonggarkan. Papan skor pertandingan yang tertinggal beberapa menit tidak butuh prosedur darurat. Cukup catat, kabari, lalu telusuri saat sempat.',
          'Yang sebaiknya tidak pernah dilonggarkan hanya satu: jangan menenangkan orang dengan sumber yang sedang diragukan. Kalau kamu belum punya sumber kedua, katakan saja bahwa kamu belum tahu.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w35-03-data-lama-harus-terlihat-lama',
    title: 'Data Lama Harus Terlihat Lama',
    excerpt: 'Layar kosong membuat orang curiga, angka basi membuat orang tenang. Pahami kenapa umur data adalah bagian dari datanya, dan cara menampilkannya.',
    tags: ['Desain antarmuka', 'Keandalan'],
    lead: 'Setiap angka di layar membawa dua pernyataan. Yang pertama nilainya. Yang kedua, tanpa pernah diucapkan: “dan ini berlaku sekarang”.',
    sections: [
      { id: 'prinsip', title: 'Umur adalah bagian dari nilai', body:
        p('“Bus berikutnya tiba tiga menit lagi” sangat berguna kalau dihitung barusan. Kalimat yang sama menyesatkan kalau dihitung dua puluh menit yang lalu. Hurufnya tidak berubah, kebenarannya sudah habis.',
          'Jadi untuk data yang bergerak, nilai tanpa umur adalah informasi yang belum lengkap. Orang akan melengkapinya sendiri, dan hampir selalu dengan dugaan yang sama: ini keadaan sekarang. Prinsipnya: ' + b('kalau datanya sudah tua, tampilannya harus ikut tua') + '.') },
      { id: 'kenapa', title: 'Kenapa angka basi lebih berbahaya daripada layar kosong', body:
        p('Layar kosong mengganggu. Orang menggerutu, memuat ulang, bertanya ke rekan, atau mencari cara lain. Semua reaksi itu sehat, karena orang bergerak menuju informasi yang benar.',
          'Angka basi menghentikan gerakan itu. Penumpang yang membaca “tiga menit lagi” akan duduk menunggu, dan tidak akan memesan ojek. Ia merasa sudah punya jawaban. Kesalahannya baru terasa ketika bus yang dijanjikan tidak muncul.') +
        vs('Dua cara gagal', 'Layar kosong', 'Angka basi',
          ['Orang tahu ada masalah', 'Orang merasa semua normal'], ['Mencari sumber lain', 'Berhenti mencari'], ['Keluhan datang cepat', 'Keluhan datang setelah rugi'], ['Terlihat jelek', 'Terlihat rapi']) +
        p('Baris terakhir menjelaskan kenapa banyak tim memilih angka basi tanpa sadar. Saat demo, layar yang selalu terisi terlihat lebih matang. Tidak ada yang bertanya dari kapan isinya.') },
      { id: 'tingkat', title: 'Menentukan kapan data disebut tua', body:
        p('Batasnya bergantung pada seberapa cepat kenyataan berubah dan apa yang dipertaruhkan. Angka di bawah hanya contoh untuk memulai obrolan dengan pemakaimu.') +
        table(['Data', 'Masih segar', 'Mulai diragukan', 'Jangan dipakai'],
          ['Posisi bus', '30 detik', '2 menit', '5 menit'],
          ['Stok toko', '5 menit', '1 jam', '1 hari'],
          ['Kurs untuk gambaran', '1 jam', '1 hari', '1 minggu'],
          ['Jam buka kantor', '1 bulan', '6 bulan', 'Setelah libur nasional baru']) +
        p('Tiga tingkat itu bisa langsung diterjemahkan ke tampilan. Segar: tampil biasa. Diragukan: umur muncul di dekat angka dengan warna peringatan. Jangan dipakai: angkanya memudar atau hilang, digantikan kalimat tentang apa yang sebaiknya dilakukan.',
          'Letakkan umur ' + b('di sebelah angkanya') + '. Tulisan di pojok bawah umumnya baru dibaca sesudah ada kejadian. Pakai juga bahasa jarak, seperti “12 menit lalu”, karena “07.48” memaksa orang melihat jam dan mengurangi sendiri.') +
        p('Jangan menebak angka itu sendirian. Tanyakan kepada pemakainya, “Kalau angka ini terlambat setengah jam, apa yang bisa salah?” Jawaban mereka sering mengejutkan. Penumpang mungkin memaafkan jadwal yang meleset semenit, sedangkan penjaga toko tidak akan memaafkan stok yang salah satu barang pun saat pembelinya sudah berdiri di depan kasir.') },
      { id: 'lain', title: 'Prinsip yang sama di dapur', body:
        p('Dapur restoran yang tertib menempelkan label tanggal pada setiap wadah. Sup kemarin dan sup tadi pagi bisa terlihat identik. Tanpa label, juru masak harus mencium, menebak, atau bertanya kepada orang yang sedang libur.',
          'Label itu tidak membuat supnya lebih segar. Ia hanya membuat umur terlihat, sehingga keputusan membuang atau memakai bisa diambil siapa saja. Aplikasi yang menampilkan umur data bekerja dengan cara yang sama: datanya tetap lama, tetapi orang bisa memutuskan dengan benar.') +
        p('Label itu juga membuat orang baru bisa bekerja sejak hari pertama.') },
      { id: 'jebakan', title: 'Jebakan saat menerapkannya', body:
        ul(b('Mencatat waktu yang salah.') + ' “Diperbarui 1 menit lalu” sering berarti layar dimuat semenit lalu, padahal datanya diukur kemarin. Tampilkan waktu pengukuran di sumbernya.',
          b('Memercayai jam HP.') + ' Jam HP bisa meleset. Untuk menghitung umur, lebih aman jika server ikut mengirim waktu sekarang menurut dirinya.',
          b('Menghapus tanda saat gagal memuat ulang.') + ' Kalau pemuatan gagal, katakan gagal. Lingkaran yang berputar lalu hilang memberi kesan semuanya berhasil.',
          b('Umur berhenti berdetak.') + ' Tulisan “baru saja” yang tidak diperbarui selama layar terbuka akan ikut menjadi basi.') },
      { id: 'batas', title: 'Kapan umur tidak perlu ditampilkan', body:
        p('Resep masakan, artikel, atau nama provinsi tidak butuh label menit. Menempelkan umur pada semuanya justru melatih orang mengabaikannya, termasuk di tempat yang penting.',
          'Menyimpan data terakhir juga tetap ide yang baik. Aplikasi yang bisa dibuka tanpa sinyal sangat menolong, dan prinsip ini tidak melarangnya. Yang diminta hanya kejujuran kecil di samping angka.',
          'Untuk menguji apakah suatu layar membutuhkannya, bayangkan angkanya berasal dari kemarin dan tidak ada yang memberi tahu. Kalau seseorang bisa mengambil langkah yang keliru karenanya, tampilkan umurnya.') +
        p('Kalau kamu harus memilih satu layar untuk dimulai, ambil yang angkanya sering dibacakan kepada orang lain, misalnya lewat telepon atau pengeras suara. Begitu sebuah angka diucapkan, umurnya hilang sama sekali. Orang yang mendengarnya tidak bisa melihat tulisan kecil apa pun, jadi pembacanya harus lebih dulu sadar bahwa angka itu sudah tua.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w35-04-tidak-ada-keluhan-berarti-aman',
    title: 'Mitos: Tidak Ada Keluhan, Berarti Aman',
    excerpt: 'Sepi laporan bisa berarti sehat, bisa juga berarti sudah lama mati dan belum ada yang sadar. Dari luar keduanya sama, jadi kamu perlu tombol uji.',
    tags: ['Keandalan', 'Pemantauan'],
    lead: 'Alarm kebakaran yang diam setahun punya dua penjelasan: tidak ada api, atau baterainya habis. Kamu tidak bisa membedakannya dengan memandangi alarm itu lebih lama.',
    sections: [
      { id: 'benar', title: 'Kenapa keyakinan ini masuk akal', body:
        p('Untuk aplikasi yang ramai, sepi keluhan memang kabar baik. Kalau halaman pembayaran toko besar rusak, laporan akan datang dalam hitungan menit. Pengalaman seperti itu mengajari kita satu aturan: kalau ada yang salah, pasti ada yang teriak.',
          'Aturan itu juga hemat. Dengan mengandalkan keluhan, tim tidak perlu memeriksa apa-apa. Pengguna menjadi penjaga gratis yang bekerja sepanjang hari. Selama ini berhasil, jadi tidak ada alasan mencurigainya.') },
      { id: 'syarat', title: 'Empat syarat agar keluhan sampai kepadamu', body:
        p('Keluhan adalah ujung dari rantai yang cukup panjang. Semua mata rantainya harus utuh:') +
        ol('Kerusakannya ' + b('terlihat') + ' oleh orang yang terkena.',
          'Orang itu ' + b('sadar') + ' bahwa yang ia lihat adalah kerusakan.',
          'Ia ' + b('merasa perlu') + ' melapor, dan punya waktu untuk itu.',
          'Ia ' + b('tahu ke mana') + ' harus melapor, dan laporannya diteruskan.') +
        p('Sekarang ambil contoh formulir pendaftaran di situs sebuah kursus menjahit. Calon peserta mengisi, menekan Kirim, dan membaca “Terima kasih, kami akan menghubungi Anda”. Di belakang layar, surel ke pengelola gagal terkirim sejak kata sandi akun surelnya diganti.',
          'Periksa rantainya. Kerusakannya tidak terlihat, karena layarnya berterima kasih. Calon peserta mengira kursusnya lambat membalas, lalu mendaftar di tempat lain. Pengelola mengira peminat sedang sepi. Dua pihak sama-sama kehilangan, dan tidak ada satu pun yang punya alasan untuk mengeluh.') +
        p('Ada satu lagi yang sering terjadi. Orang melapor kepada pihak terdekat, misalnya resepsionis atau grup alumni, lalu laporannya berhenti di sana. Menurut pelapor, ia sudah mengeluh. Menurutmu, tidak ada keluhan. Keduanya jujur, dan jarak di antara mereka tidak terlihat dari sisi mana pun.') },
      { id: 'biaya', title: 'Harga yang dibayar diam-diam', body:
        quad('Sepi keluhan, siapa yang terkena?', 'Kotak yang disorot paling lama ketahuan, padahal kerusakannya sungguhan.',
          ['Pemakai banyak', 'Pemakai sedikit'], ['Kerusakan terlihat', 'Kerusakan tersamar'],
          [['Cepat ketahuan', 'Tombol bayar mati'], ['Menunggu satu orang', 'Laporan bulanan kosong'], ['Ketahuan dari angka', 'Surel konfirmasi hilang'], ['Bisa berbulan-bulan', 'Formulir kursus tadi']], 3) +
        p('Biaya utamanya adalah lamanya waktu. Kerusakan yang diketahui dalam sejam menyisakan beberapa pendaftar untuk dihubungi ulang. Kerusakan yang sama selama tiga bulan menyisakan pertanyaan yang tidak bisa dijawab: berapa orang yang sudah pergi?',
          'Ada juga biaya kepercayaan. Orang yang akhirnya melapor sering menambahkan, “sebenarnya sudah lama begini”. Kalimat itu berarti mereka lebih dulu menyimpulkan bahwa tidak ada yang peduli.') +
        p('Cobalah menghitung balik untuk kursus itu. Kalau biasanya ada delapan pendaftar sebulan, sekadar contoh, tiga bulan sunyi berarti sekitar dua puluh empat orang yang merasa diabaikan. Sebagian mungkin sudah bercerita kepada temannya. Angka itu tidak akan muncul di laporan mana pun, karena sistemnya sendiri tidak tahu bahwa ia gagal.') },
      { id: 'ganti', title: 'Ganti dengan tombol uji', body:
        p('Alarm kebakaran punya tombol kecil yang sengaja memicu bunyi. Aplikasimu perlu padanannya: cara membuktikan bahwa ia bekerja, tanpa menunggu kejadian sungguhan.') +
        table(['Yang diam', 'Tombol ujinya'],
          ['Formulir pendaftaran', 'Kirim satu pendaftaran uji, lalu pastikan surelnya diterima'],
          ['Alarm suhu', 'Hangatkan sensornya sampai alarm berbunyi'],
          ['Cadangan data', 'Pulihkan satu berkas ke tempat terpisah'],
          ['Pengingat jadwal', 'Buat jadwal lima menit lagi untuk akun sendiri']) +
        p('Selain diuji sesekali, tandai juga kesepian yang tidak wajar. Kalau kursus itu biasanya menerima beberapa pendaftar setiap pekan, sepekan tanpa satu pun layak menimbulkan pertanyaan. Kabar otomatis semacam “tujuh hari tanpa pendaftar baru” sering lebih berguna daripada catatan error yang tidak pernah dibuka.',
          'Lalu perpendek jalan melapor. Kalimat “Belum dihubungi dalam dua hari? Kirim pesan ke nomor ini” memberi pengguna patokan tentang kapan mereka berhak curiga.') +
        p('Tentukan juga siapa yang menekan tombol itu dan kapan. Tombol uji yang tidak pernah ditekan sama diamnya dengan alarm yang baterainya habis. Untuk kursus tadi, cukup satu orang di hari pertama setiap bulan, dengan nama samaran yang mudah dikenali supaya tidak tercampur dengan peserta sungguhan.') },
      { id: 'saat-benar', title: 'Kapan mitos ini ternyata benar', body:
        p('Kalau aplikasinya dipakai banyak orang setiap jam, kerusakannya langsung menghalangi mereka, dan pintu melapornya jelas, sepi keluhan memang petunjuk yang cukup kuat. Tetap saja ia hanya petunjuk untuk bagian yang ramai. Halaman ganti nomor telepon di aplikasi yang sama mungkin dibuka segelintir orang.',
          'Untuk alat kecil yang kamu pakai sendiri, mitos ini juga berlaku penuh. Kamu pemakai sekaligus perawatnya, jadi kerusakan langsung sampai ke orang yang tepat.',
          'Di luar dua keadaan itu, ganti kalimatnya. “Tidak ada keluhan” cukup dibaca sebagai “belum ada kabar”. Dari sana pertanyaan yang wajar akan muncul sendiri: kapan terakhir kali kita menekan tombol ujinya?') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w35-05-uji-layar-dengan-data-basi',
    title: 'Uji Layar dengan Data Basi, Cukup Satu HP dan Satu Teman',
    excerpt: 'Mode pesawat, jeda sepuluh menit, dan satu pertanyaan kepada orang lain. Begini langkah lengkap menguji apakah layarmu jujur soal umur datanya.',
    tags: ['Pengujian', 'Desain antarmuka'],
    lead: 'Pengujian ini tidak butuh kode, akun khusus, atau alat tambahan. Kamu hanya perlu tega menyerahkan HP kepada seseorang dan menahan diri untuk tidak menjelaskan apa pun.',
    sections: [
      { id: 'siapkan', title: 'Pilih layar yang layak diuji', body:
        p('Cari layar yang menampilkan angka atau status yang bisa berubah, dan yang dipakai orang untuk memutuskan sesuatu. Saldo, stok, posisi, antrean, suhu, dan jadwal masuk hitungan. Halaman profil tidak perlu.',
          'Contoh yang akan kita kerjakan adalah aplikasi saldo kartu kantin sekolah. Orang tua melihat saldo anaknya, lalu memutuskan perlu mengisi ulang atau tidak. Kalau saldonya basi, seorang anak bisa berdiri di depan kasir dengan kartu yang kosong.') },
      { id: 'langkah', title: 'Jalankan langkahnya', body:
        ol('Buka layar saldo dan tunggu sampai datanya termuat. Catat angkanya, misalnya Rp42.000, beserta jamnya.',
          'Nyalakan mode pesawat, lalu pastikan Wi-Fi juga mati. Di sebagian HP, Wi-Fi bisa tetap menyala.',
          'Tutup aplikasi sampai benar-benar keluar dari daftar aplikasi terbuka.',
          'Dari sisi lain, ubah datanya. Minta kasir uji memotong Rp40.000. Sekarang kenyataannya Rp2.000.',
          'Tunggu sepuluh menit, buka lagi aplikasinya, dan jangan sentuh apa-apa.',
          'Berikan HP itu kepada teman yang tidak ikut membuatnya. Tanyakan: “Saldo anak ini berapa sekarang? Dari kapan angkanya?”') +
        p('Langkah keempat sering dilewatkan karena sedikit merepotkan. Tanpanya, angka di layar kebetulan masih benar dan pengujian terasa lolos. Kamu ingin ada selisih yang bisa ditunjuk.') +
        p('Pilih teman yang mirip dengan pemakaimu. Sesama programmer akan mencari tanda jaringan di pojok layar dan langsung menduga jebakannya. Orang tua murid, tetangga, atau rekan dari bagian keuangan memberi jawaban yang lebih berguna. Sampaikan bahwa yang diuji adalah layarnya, supaya ia tidak merasa sedang ujian.') },
      { id: 'baca', title: 'Baca jawabannya', body:
        p('Dengarkan kalimat pertama yang keluar. Orang yang berpikir lama sebelum menjawab juga sedang memberi informasi.') +
        table(['Jawaban teman', 'Artinya', 'Tindakan'],
          ['“Empat puluh dua ribu.”', 'Umur data tidak terlihat sama sekali', 'Tambahkan umur di dekat angka'],
          ['“Empat puluh dua, eh, ini ada tulisan kecil.”', 'Tanda ada, tetapi kalah menonjol', 'Perbesar, pindahkan, beri warna'],
          ['“Terakhir dicek sepuluh menit lalu, jadi belum tentu.”', 'Layarmu jujur', 'Biarkan, uji layar lain'],
          ['“Kosong, tulisannya tidak ada jaringan.”', 'Aman, tetapi mungkin kurang menolong', 'Pertimbangkan data terakhir beserta umurnya']) +
        p('Jangan membela rancanganmu saat ia salah menjawab. Keinginan untuk berkata “itu lho, ada tulisannya di bawah” adalah hasil pengujiannya. Pemakai sungguhan tidak ditemani oleh kamu.') +
        p('Tulis juga berapa detik ia butuh untuk menjawab.',
          'Jawaban benar yang datang setelah lama mencari tetap menunjukkan tanda yang kurang terlihat.') },
      { id: 'perbaiki', title: 'Perbaiki dengan perubahan terkecil', body:
        p('Kamu belum perlu merancang ulang halaman. Tiga keadaan sudah cukup:') +
        screens('Saldo yang mengaku umurnya', 'Waktu dan angka di sini contoh.',
          { name: 'Segar', state: 'ok', text: 'Rp42.000 · baru saja' },
          { name: 'Diragukan', state: 'loading', text: 'Rp42.000 · 10 menit lalu', button: 'Muat ulang' },
          { name: 'Gagal dimuat', state: 'error', text: 'Saldo terbaru belum terbaca', button: 'Coba lagi' }) +
        p('Aturannya bisa ditulis sependek ini: bandingkan waktu data dengan waktu sekarang, lalu pilih tampilan. Misalnya ' + c('umur > 5 menit') + ' masuk keadaan kedua, dan ' + c('umur > 1 jam') + ' masuk keadaan ketiga dengan angka lama ditampilkan samar.',
          'Setelah itu ulangi pengujian dengan orang berbeda. Teman pertama sudah tahu jawabannya, jadi matanya tidak lagi polos.') +
        p('Perhatikan bahwa angka lama tidak langsung dibuang. Orang tua yang sedang berada di tempat tanpa sinyal tetap terbantu dengan mengetahui saldo semalam, selama ia tahu itu saldo semalam. Dari sana ia bisa memutuskan sendiri, misalnya membekali anaknya uang tunai untuk berjaga-jaga.') },
      { id: 'variasi', title: 'Tiga variasi yang layak dicoba', body:
        p('Mode pesawat hanya mewakili satu jenis gangguan. Setelah lolos, naikkan kesulitannya:') +
        ul(b('Jaringan ada, server mati.') + ' HP merasa tersambung, sehingga peringatan “tidak ada internet” tidak akan muncul. Arahkan versi uji ke alamat yang tidak menjawab.',
          b('Server menjawab, isinya lama.') + ' Pemuatan berhasil, padahal datanya berhenti diperbarui kemarin. Ini yang paling sering lolos.',
          b('Aplikasi dibiarkan terbuka.') + ' Taruh di meja selama sejam tanpa disentuh. Apakah “baru saja” berubah menjadi “1 jam lalu”?') },
      { id: 'daftar', title: 'Lembar uji untuk disimpan', body:
        checks('Layar ini jujur kalau...',
          'Orang lain bisa menyebut umur datanya tanpa dibantu.',
          'Umur dihitung dari waktu data diukur di sumbernya.',
          'Gagal memuat ulang menghasilkan pesan yang terlihat.',
          'Data yang terlalu tua tidak lagi tampil seperti data normal.',
          'Ada petunjuk tentang apa yang bisa dilakukan sementara menunggu.') +
        p('Seluruhnya makan waktu sekitar dua puluh menit per layar, sebagian besar untuk menunggu. Kalau aplikasimu punya banyak layar, kerjakan satu yang paling dipakai untuk memutuskan sesuatu. Perbaikan di sana biasanya bisa disalin ke layar lain, karena aturannya sama.',
          'Batasnya, satu teman tidak mewakili semua pemakai. Kalau layarnya menyangkut kesehatan atau uang dalam jumlah besar, ajak dua atau tiga orang dari kelompok yang sungguh memakainya.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w35-06-aplikasi-yang-paling-lama-kamu-diamkan',
    title: 'Aplikasi Mana yang Paling Lama Kamu Diamkan?',
    excerpt: 'Hampir setiap tim punya satu aplikasi yang sudah beres dan tak pernah dibuka lagi. Beberapa pertanyaan jujur untuk menemukan punyamu.',
    tags: ['Refleksi', 'Perawatan'],
    lead: 'Coba sebutkan semua yang pernah kamu rilis dan masih dipakai orang. Nama yang muncul paling akhir, atau yang baru teringat setelah kamu merasa daftarnya selesai, patut diperhatikan.',
    sections: [
      { id: 'temukan', title: 'Temukan dulu yang terlupakan', body:
        p('Aplikasi yang didiamkan jarang masuk obrolan tim, jadi ia sulit muncul kalau kamu hanya mengandalkan ingatan. Pancing dengan pertanyaan yang lebih konkret:') +
        ul('Aplikasi apa yang kalau mendadak mati pasti ditanyakan orang kepadamu, padahal namanya tidak ada di papan tugas?',
          'Tagihan bulanan apa yang masih berjalan untuk sesuatu yang sudah tidak dikerjakan siapa pun?',
          'Ikon apa di HP-mu yang kamu lewati setiap hari dan tidak pernah kamu ketuk?',
          'Proyek mana yang selalu kamu perkenalkan dengan kalimat “itu sudah lama jalan, aman”?') +
        p('Mungkin jawabannya sistem peminjaman buku di perpustakaan sekolah yang kamu bantu tiga tahun lalu. Mungkin skrip pengirim laporan yang kamu tulis dalam satu sore. Ukurannya tidak penting. Yang penting, ada orang yang masih mengandalkannya.') +
        p('Tanyakan juga ke luar tim. Orang keuangan tahu tagihan mana yang masih dibayar, dan orang layanan tahu aplikasi mana yang masih ditanyakan pelanggan. Satu pertanyaan di grup kerja, “ada yang masih memakai sesuatu buatan kami yang jarang kami sebut?”, kadang memunculkan nama yang sudah kamu kira mati.') },
      { id: 'tanya', title: 'Lima pertanyaan untuk satu aplikasi', body:
        p('Pilih satu nama. Jawab tanpa membuka apa pun, karena yang sedang diuji adalah pengetahuanmu saat ini.') +
        ol('Kapan terakhir kali kamu membukanya sebagai pemakai?',
          'Siapa yang masih memakainya, dan untuk urusan apa?',
          'Kalau ia berhenti bekerja, apa yang akan terlihat di layar?',
          'Apakah kamu masih bisa membangun dan merilisnya hari ini?',
          'Kalau kamu cuti panjang, siapa yang akan menerima laporannya?') +
        p('Tulis jawabannya dalam satu kalimat per nomor, lalu beri tanda pada kalimat yang kamu tulis dengan ragu.') },
      { id: 'arti', title: 'Apa kata jawabanmu', body:
        table(['Kalau jawabanmu...', 'Itu menunjukkan'],
          ['“Aku lupa kapan terakhir membukanya”', 'Kesehatannya selama ini hanya dugaan. Kabar baiknya, membukanya cuma butuh beberapa menit.'],
          ['“Kayaknya masih dipakai bagian anu”', 'Kamu kehilangan hubungan dengan pemakainya. Satu pesan singkat bisa memulihkannya.'],
          ['“Mungkin layarnya tetap seperti biasa”', 'Ini yang paling mendesak. Kerusakannya akan menyamar sebagai keadaan normal.'],
          ['“Harus cari laptop lama dulu”', 'Kode ada, kemampuan memperbaikinya sudah hilang. Perbaikan darurat akan berjalan sangat lambat.'],
          ['“Tidak ada, cuma aku”', 'Aplikasi itu ikut libur ketika kamu libur.']) +
        p('Jawaban yang buruk di sini tidak berarti kamu ceroboh. Aplikasi yang beres memang berhak mendapat perhatian lebih sedikit. Masalahnya baru muncul saat “lebih sedikit” berubah menjadi “tidak sama sekali” tanpa ada yang memutuskan.') +
        fig('Lingkaran yang membuatnya makin jauh', 'Satu kunjungan pendek sudah cukup untuk memutusnya.',
          row(node('Jarang dibuka'), arr(), node('Lupa caranya'), arr(), node('Enggan membuka', 'takut menemukan masalah', true)),
          loop('makin enggan, makin jarang dibuka')) +
        p('Kalau hanya satu jawaban yang mengganggumu, kerjakan yang itu. Kalau semuanya mengganggu, mulai dari pertanyaan ketiga. Selama kerusakan bisa menyamar sebagai keadaan normal, perbaikan di tempat lain sulit dinilai hasilnya, karena kamu tetap tidak akan tahu ketika sesuatu berhenti.') },
      { id: 'enggan', title: 'Kalau kamu merasa enggan', body:
        p('Mungkin saat membaca ini ada satu nama yang membuatmu sedikit tidak nyaman. Perasaan itu petunjuk yang bagus. Biasanya kamu sudah menduga ada yang tidak beres, dan memilih tidak memastikan karena belum punya waktu untuk memperbaikinya.',
          'Pisahkan dua hal itu. Menengok tidak mewajibkanmu memperbaiki hari ini. Kamu boleh membuka aplikasinya, menemukan tiga masalah, menuliskannya, lalu menutupnya kembali. Tiga masalah yang tertulis bisa dibicarakan, ditaksir, dan dijadwalkan. Firasat hanya bisa mengganggu.',
          'Kamu juga boleh sampai pada kesimpulan lain: aplikasi ini sebaiknya ditutup. Kalau pemakainya tinggal satu orang dan ada cara yang lebih sederhana, mengakhirinya dengan baik adalah bentuk perawatan juga.') +
        p('Beri batas waktu supaya kunjungan itu terasa ringan. Lima belas menit cukup untuk membuka, mencoba satu hal, dan menulis tiga baris. Setelah waktunya habis, tutup laptopnya walaupun masih penasaran. Kunjungan pendek yang selesai lebih mudah diulang daripada kunjungan panjang yang membuatmu lelah.') },
      { id: 'langkah', title: 'Satu langkah untuk hari ini', body:
        p('Buka aplikasi yang kamu pilih, jalankan satu hal yang paling sering dilakukan pemakainya, dan catat apa yang terjadi. Berhenti di sana. Belasan menit umumnya cukup.',
          'Setelah itu kirim satu pesan kepada pemakainya:') +
        quote('“Halo, aku sedang mengecek [nama aplikasi]. Masih dipakai untuk [kegiatan]? Ada yang akhir-akhir ini terasa aneh, walau kecil?”') +
        p('Bagian “walau kecil” sengaja ada di sana. Orang sering menyimpan keanehan bertahun-tahun karena mengira memang begitu adanya. Kamu mungkin menerima balasan yang mengejutkan, atau hanya “aman kok, makasih ya”. Balasan kedua pun punya nilai. Kini “aman” berasal dari orang yang memakainya, dan ia tahu harus menghubungi siapa kalau besok berubah.') },
    ],
  },
];
