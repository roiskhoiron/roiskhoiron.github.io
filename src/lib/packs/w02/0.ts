import { p, ul, ol, b, quote, table, fig, node, arr, row, loop, story, checks, chat, stack, screens, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w02-prolog-yang-terjadi-di-balik-tombol',
    title: 'Yang Terjadi di Balik Tombol',
    excerpt: 'Pasien menekan Pesan Jadwal dan layarnya diam. Di server, tiga jadwal sudah tercatat. Prolog tentang perjalanan satu sentuhan, pergi dan pulangnya.',
    tags: ['Alur sistem', 'UX'],
    lead: 'Satu jempol menekan layar, dan tidak terjadi apa-apa. Setidaknya begitu yang terlihat dari sisi yang memegang ponsel.',
    sections: [
      { id: 'video', title: 'Sebelas detik tanpa suara', body:
        p('Bayangkan kamu yang membuat aplikasi pendaftaran sebuah klinik. Pagi itu masuk kiriman video pendek dari seorang pasien. Jempolnya menekan Pesan Jadwal. Layar tidak berubah. Ia menekan lagi, lalu sekali lagi, lebih keras, seolah kacanya yang kurang mendengar.',
          'Kamu membuka aplikasi yang sama di ponselmu dan menekan tombol yang sama. Jadwal langsung terpesan, lengkap dengan centang hijau.') +
        chat('Dua orang, satu tombol', 'Keduanya menceritakan apa yang benar-benar mereka lihat.',
          { who: 'Pasien', text: 'Aplikasinya rusak ya? Sudah saya tekan tiga kali.' },
          { who: 'Kamu', text: 'Di sini lancar. Coba tekan lagi?', me: true },
          { who: 'Pasien', text: 'Tetap tidak ada apa-apa.' }) +
        p('Saran “coba tekan lagi” itu keluar begitu saja. Terdengar wajar, dan sebentar lagi kamu akan berharap tidak pernah mengirimnya.',
          'Tulisan ini mengikuti kejadian tersebut dari layar yang diam sampai ke tempat datanya disimpan, lalu kembali lagi. Ada enam gagasan di sepanjang jalan. Masing-masing dibahas lebih dalam di artikel lanjutannya.') +
        story('Peta perjalanan', 'Enam gagasan, satu sentuhan. Baca sampai habis dulu, lalu dalami yang paling dekat dengan pekerjaanmu.',
          { at: '1', title: 'Tombol yang diam', text: 'Kegagalan tanpa suara lebih sulit daripada pesan error.', mood: 'down' },
          { at: '2', title: 'Tersangka pertama', text: 'Server dituduh, lalu catatannya bicara lain.', tag: 'berhasil semua' },
          { at: '3', title: 'Pergi dan pulang', text: 'Permintaannya sampai. Jawabannya hilang.', tag: 'titik balik' },
          { at: '4', title: 'Jempol yang mengulang', text: 'Layar yang diam mengundang tekanan berikutnya.' },
          { at: '5', title: 'Permintaan ganda', text: 'Tiga lapis penjagaan supaya hasilnya tetap satu.', mood: 'up' },
          { at: '6', title: 'Kertas sebelum kode', text: 'Satu pertanyaan pada setiap panah.', mood: 'up' }) },
      { id: 'sunyi', title: 'Yang mengganggu adalah sunyinya', body:
        p('Perhatikan apa yang tidak ada di video itu. Tidak ada kotak merah bertuliskan gagal. Tidak ada lingkaran berputar. Tidak ada kode yang bisa disalin dan dicari artinya.',
          'Pesan error memang menyebalkan, tetapi ia memberi pegangan. Pasien tahu ada masalah dan kamu tahu harus mulai dari mana. Layar yang diam membuat pasien menebak sendiri di antara menunggu, mengulang, atau menyerah.',
          'Mudah sekali menyimpulkan bahwa tidak ada error berarti tidak ada masalah. Padahal error hanya muncul kalau seseorang pernah menulis kode untuk menampilkannya. Keadaan yang tidak terpikirkan akan lewat dengan tenang. Untungnya pasien tadi mengirim video. Dari sana kamu bisa menghitung tekanannya, mengukur jedanya, dan melihat sinyal satu garis di pojok layar.') },
      { id: 'server', title: 'Server mendapat giliran dituduh', body:
        p('Tampilannya sudah kamu coba dan lancar. Berarti yang bermasalah ada di seberang sana. “Servernya mati ya?” tulismu ke rekan backend.',
          'Jawabannya berupa grafik yang sehat sepanjang pagi. Kamu hampir membalas dengan kesal ketika masuk satu baris lagi: permintaan dari pasien itu ada. Tiga kali. Berhasil semua.',
          'Baca sekali lagi pelan-pelan. Orang yang merasa gagal memesan ternyata memegang tiga jadwal dokter pada pagi yang sama. Server yang kamu tuduh adalah satu-satunya pihak yang mengerjakan tugasnya, tiga kali berturut-turut.',
          'Menunjuk bagian lain terasa melegakan karena masalahnya ikut pindah meja. Pertanyaan yang lebih berguna memuat waktu dan pemiliknya: “Sekitar pukul 9.10, ada permintaan dari akun ini tidak?” Pertanyaan seperti itu dijawab dengan catatan, tanpa ada yang perlu membela diri.') },
      { id: 'pulang', title: 'Panah yang lupa digambar', body:
        p('Kamu mengambil kertas dan menggambar apa yang terjadi setelah tombol ditekan. Aplikasi memeriksa isian. Permintaan berangkat lewat jaringan. Server menerima, memeriksa hak akses, lalu menulis jadwal ke basis data. Rapi, dari kiri ke kanan.',
          'Lalu kamu sadar semua panahnya hanya mengarah ke satu sisi. Tidak ada yang pulang.') +
        fig('Perjalanan yang lengkap', 'Pada kejadian ini, baris atas selesai dengan baik. Yang putus ada di jalan pulang.',
          row(node('Layar', 'tombol ditekan'), arr(), node('Jaringan', 'sinyal satu garis'), arr(), node('Server', 'memeriksa'), arr(), node('Basis data', 'jadwal tersimpan', true)),
          loop('Jawaban harus kembali lewat jalan yang sama, dan di sinilah ia hilang')) +
        p('Bagi ponsel, permintaan yang tidak sampai dan jawaban yang tidak pulang tampak sama persis. Bagi data, keduanya berbeda jauh. Yang satu tidak meninggalkan apa-apa, yang lain sudah mengubah jadwal dokter.',
          'Itu sebabnya aplikasi yang berhenti menunggu belum boleh berkata “gagal”. Ia hanya tahu bahwa kabarnya belum datang. Dan itu pula sebabnya “coba tekan lagi” menjadi saran yang mahal pagi itu.') },
      { id: 'jempol', title: 'Jempol yang bertanya', body:
        p('Sekarang coba sendiri. Perlambat koneksi ponselmu, tekan tombol buatanmu, dan tunggu. Satu detik, tiga detik, lima detik. Jempolmu mulai turun lagi, padahal kamu tahu persis apa yang sedang terjadi.',
          'Jadi pasien itu tidak salah pakai. Tekanan kedua adalah pertanyaan: kamu dengar aku? Layar seharusnya menjawab secepatnya, walaupun jawabannya baru “sebentar, sedang kupesankan”.',
          'Ada orang lain yang terkena akibatnya dan tidak muncul di video. Dua jadwal kelebihan membuat praktik pagi itu tampak penuh. Pasien lain membuka aplikasi, melihat tidak ada tempat, lalu menutupnya. Tidak ada laporan, sebab dari sisi mereka tidak ada yang rusak.') },
      { id: 'lapis', title: 'Tiga lapis supaya hasilnya tetap satu', body:
        p('Perbaikan pertama selesai dalam satu jam: tombol terkunci setelah ditekan dan tulisannya berubah menjadi “Memesan...”. Kamu hampir menutup tiketnya. Lalu kamu mencoba menekan, menutup aplikasi, membukanya lagi, dan menekan sekali lagi. Dua jadwal.',
          'Kunci di layar mengurangi kemungkinan, tetapi tidak menutup jalannya. Untuk itu setiap niat memesan perlu nomor uniknya sendiri. Server yang menerima nomor yang sudah dikenal cukup mengulang jawaban lamanya, tanpa membuat jadwal baru.') +
        stack('Tiga lapis penjagaan', 'Lapis paling bawah paling mahal, dan untuk urusan uang tidak boleh dilewati.',
          { name: 'Pesan', does: 'Mengajak memeriksa sebelum mengulang.', without: 'orang menebak apa yang terjadi.' },
          { name: 'Layar', does: 'Mengunci tombol dan memberi kabar.', without: 'jempol terus bertanya.' },
          { name: 'Server', does: 'Mengenali niat yang sama lewat nomor unik.', without: 'setiap pengulangan menjadi jadwal baru.' }) +
        p('Harganya naik dari satu jam menjadi beberapa hari. Server harus menyimpan nomor-nomor itu, dan kedua sisi perlu sepakat berapa lama. Tidak setiap tombol pantas mendapatkannya. Tombol yang memesan jatah terbatas atau memindahkan uang jelas pantas.') },
      { id: 'kertas', title: 'Kertas yang tidak jadi dibuang', body:
        p('Setelah semuanya beres, gambar tadi masih tergeletak di meja. Simpan. Nilainya ternyata lebih besar daripada satu bug, karena hampir semua tombol yang mengubah data menempuh jalan yang sama.',
          'Sebelum menulis kode untuk tombol berikutnya, gambar kotaknya, tarik panah pergi dan pulang, lalu tulis satu pertanyaan di tiap panah:') +
        quote('Kalau putus di sini, apa yang dilihat pengguna, dan apa yang sudah berubah di data?') +
        p('Bila jawabannya “tidak terlihat apa-apa, tetapi datanya sudah berubah”, kamu baru saja menemukan tempat orang akan menekan dua kali. Menemukannya di kertas hanya membutuhkan beberapa menit. Gambarnya boleh jelek, asal panah pulangnya ada.') },
      { id: 'baca', title: 'Dari mana kamu ingin mulai', body:
        p('Kamu bisa membaca semuanya berurutan, atau langsung menuju bagian yang sedang mengganggu harimu.') +
        table(['Kalau yang kamu hadapi...', 'Mulai dari gagasan'],
          ['Laporan “tidak bisa ditekan” tanpa petunjuk', '1. Tombol yang diam'],
          ['Saling tunjuk antara tampilan dan backend', '2. Tersangka pertama'],
          ['Bingung membedakan timeout dan gagal', '3. Pergi dan pulang'],
          ['Pengguna dianggap tidak sabar', '4. Jempol yang mengulang'],
          ['Pesanan, tiket, atau pembayaran dobel', '5. Permintaan ganda'],
          ['Akan membuat tombol penting yang baru', '6. Kertas sebelum kode']) +
        p('Satu hal lagi sebelum berangkat. Tidak semua tombol perlu diperlakukan seserius ini. Tombol yang hanya membuka halaman boleh ditekan sepuluh kali tanpa akibat. Simpan ketelitianmu untuk tombol yang membuat, membayar, mengirim, atau menghapus.',
          'Di balik setiap tombol seperti itu ada seseorang yang menunggu kabar. Mari kita ikuti jalannya, termasuk jalan pulangnya.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w02-38-satu-halaman-perjalanan-tombol',
    title: 'Satu Halaman tentang Perjalanan Sebuah Tombol',
    excerpt: 'Ringkasan enam gagasan dari layar yang diam sampai kertas sebelum kode, lengkap dengan kalimat siap pakai dan daftar periksa untuk tombol berikutnya.',
    tags: ['Ringkasan', 'Alur sistem'],
    lead: 'Buka halaman ini saat ada laporan tombol yang tidak jalan, atau tepat sebelum kamu membuat tombol yang mengubah data orang.',
    sections: [
      { id: 'jejak', title: 'Apa yang terlihat dan apa yang terjadi', body:
        p('Seorang pasien menekan Pesan Jadwal tiga kali dan merasa gagal. Di basis data, tiga jadwal tersimpan. Permintaannya selalu sampai, sedangkan jawabannya hilang di jalan pulang. Kedua cerita itu benar pada saat yang sama.') +
        screens('Satu kejadian, tiga pandangan', 'Tidak ada yang berbohong. Mereka hanya berdiri di tempat yang berbeda.',
          { name: 'Pasien', state: 'empty', text: 'Tidak ada yang berubah' },
          { name: 'Server', state: 'ok', text: 'Tiga permintaan, semua berhasil' },
          { name: 'Pasien lain', state: 'error', text: 'Jadwal pagi penuh' }) +
        p('Perbaikannya juga ada di dua tempat. Layar belajar memberi kabar, dan server belajar mengenali permintaan yang diulang.') },
      { id: 'enam', title: 'Enam gagasan, enam kalimat', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Tombol yang diam', 'Tanpa error belum tentu tanpa masalah.', '“Boleh kirim rekaman layar pendek? Tutup dulu data pribadinya.”'],
          ['Tersangka pertama', 'Tanyakan datanya sebelum menunjuk orangnya.', '“Pukul 9.10, ada permintaan dari akun ini?”'],
          ['Pergi dan pulang', 'Timeout berarti berhenti menunggu.', '“Kami belum menerima kepastian.”'],
          ['Jempol yang mengulang', 'Kabar diterima harus datang sebelum kabar selesai.', '“Selama jeda itu, layar kita menampilkan apa?”'],
          ['Permintaan ganda', 'Satu nomor untuk satu niat.', '“Kalau permintaan yang sama datang dua kali, siapa yang menahan?”'],
          ['Kertas sebelum kode', 'Gambar juga jalan pulangnya.', '“Kalau putus di sini, apa yang sudah berubah?”']) },
      { id: 'periksa', title: 'Dua daftar periksa', body:
        checks('Saat ada laporan tombol tidak jalan',
          'Aku tahu berapa kali tombolnya ditekan dan seperti apa sinyalnya.',
          'Aku sudah melihat datanya sebelum menyarankan “coba lagi”.',
          'Aku tahu perhentian terakhir yang terbukti berhasil.',
          'Aku sudah memeriksa apakah ada catatan ganda yang harus dibereskan.') +
        checks('Sebelum merilis tombol yang mengubah data',
          'Tombol memberi kabar segera setelah disentuh.',
          'Tombol hidup lagi kalau prosesnya gagal.',
          'Permintaan berulang dengan niat yang sama menghasilkan satu catatan.',
          'Pesan saat jawaban tidak datang mengajak memeriksa, tanpa menyebut gagal.',
          'Sudah diuji dengan jaringan lambat dan aplikasi yang ditutup paksa.',
          'Ada gambar alurnya, termasuk panah pulang.') +
        p('Untuk tombol yang sekadar membuka halaman, butir pertama sudah memadai.') },
      { id: 'sampai', title: 'Di mana posisimu sekarang?', body:
        p('Pikirkan satu tombol penting yang pernah kamu buat, lalu cari kalimat yang paling mendekati keadaannya.') +
        ul(b('“Aku tidak tahu apa yang terjadi kalau jaringannya putus.”') + ' Mulailah dari kertas. Kamu akan tahu dalam beberapa menit bagian mana yang belum jelas.',
          b('“Layarnya sudah memberi kabar, servernya belum menjaga.”') + ' Kejadiannya akan jarang dan sulit dilacak. Kalau menyangkut uang, dahulukan ini.',
          b('“Datanya aman, tetapi layarnya diam.”') + ' Tidak ada yang rugi, hanya banyak yang cemas. Perbaikannya biasanya murah.',
          b('“Keduanya sudah ada.”') + ' Uji sekali lagi dengan menutup paksa aplikasinya, lalu bantu rekanmu memeriksa tombolnya.') },
      { id: 'langkah', title: 'Satu langkah untuk hari ini', body:
        p('Pilih satu tombol. Gambar perjalanannya dalam lima menit, dari sentuhan sampai kabar kembali. Lalu, di lingkungan uji, matikan jaringan tepat setelah menekannya dan baca apa yang dikatakan layarmu.',
          'Kalau layarnya tidak mengatakan apa-apa, tulis kalimat pertamanya hari ini juga. Satu kalimat jujur seperti “Belum ada kepastian, periksa jadwalmu dulu” sudah mengubah pengalaman orang yang sedang berdiri di tempat bersinyal buruk.',
          'Bagikan gambarnya kepada satu rekan. Minta ia menunjuk satu panah dan bertanya apa yang terjadi kalau putus di sana. Percakapan itu biasanya menemukan hal yang tidak bisa kamu lihat sendiri.',
          'Satu pertanyaan layak kamu bawa ke mana pun: ' + b('kalau putus di sini, apa yang dilihat pengguna?') + ' Tombol yang baik punya jawabannya, bahkan pada hari ketika sinyalnya tinggal satu garis.') },
    ],
  },
];
