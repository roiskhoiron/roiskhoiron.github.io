import { p, ul, ol, b, quote, table, vs, checks, story, chat, fig, node, arr, row, range } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w37-prolog-tenggat-yang-tidak-bersuara',
    title: 'Tenggat yang Tidak Pernah Berteriak',
    excerpt: 'Tenggat dari atasan bisa ditawar dan terus diingatkan. Tenggat dari luar datang lewat surat, lalu diam. Prolog tentang menemukan dan mendahuluinya.',
    tags: ['Perencanaan', 'Prioritas'],
    lead: 'Atasanmu akan bertanya, klienmu akan menelepon, rekanmu akan menoleh. Aturan toko aplikasi hanya mengirim satu surat, kemudian berlaku pada harinya, entah kamu siap atau belum.',
    sections: [
      { id: 'surat', title: 'Sebuah surat di bawah tumpukan promosi', body:
        p('Kamu bekerja di perusahaan ritel. Suatu siang kamu membuka kotak surel bersama untuk mencari bukti bayar, dan angka di sudutnya menunjukkan 412 surat belum dibaca. Promosi, laporan otomatis, promosi lagi. Lalu ada satu judul yang nadanya lain: perubahan aturan izin lokasi, mohon tindakan sebelum tanggal yang tertera.',
          'Surat itu datang hampir empat bulan lalu. Isinya sopan dan panjang, dan bagian terpentingnya baru muncul di paragraf keempat. Aplikasi yang meminta lokasi harus mengubah cara memintanya dan mengisi formulir penjelasan. Yang belum menyesuaikan sampai tenggat bisa tertahan pembaruannya.',
          'Kamu menghitung dengan jari. Tujuh pekan lagi.',
          'Tulisan ini mengikuti tujuh pekan itu, dari surat yang ditemukan tanpa sengaja sampai kalender yang membuat kejadian serupa tidak terulang. Ada enam gagasan di sepanjang jalan, dan masing-masing punya artikel yang membahasnya lebih dalam.') +
        story('Peta perjalanan', 'Angka pekannya contoh. Polanya bisa kamu temukan pada sertifikat, domain, atau kontrak layanan.',
          { at: '1', title: 'Surat yang tidak dibaca', text: 'Sampai di alamat yang benar, tanpa pembaca.', tag: 'sisa 7 pekan' },
          { at: '2', title: '“Masih lama”', text: 'Tiketnya ada, tanggalnya kosong.', tag: 'sisa 5 pekan', mood: 'down' },
          { at: '3', title: 'Ternyata empat aplikasi', text: 'Taksiran sehari hanya berlaku untuk satu.', mood: 'down' },
          { at: '4', title: 'Menghitung mundur', text: 'Tanggal mulai akhirnya punya angka.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Yang berisiko lebih dulu', text: 'Penolakan datang saat masih ada waktu.', mood: 'up' },
          { at: '6', title: 'Kalender setahun', text: 'Tanggal orang lain terlihat dari jauh.', mood: 'up' }) },
      { id: 'alamat', title: 'Alamatnya benar, pembacanya tidak ada', body:
        p('Pengirimnya tidak melakukan kesalahan. Suratnya sampai, dan dua pengingat sudah menyusul. Alamat itu didaftarkan dua tahun lalu oleh seseorang yang kini bekerja di tempat lain. Sejak ia pergi, kotak suratnya punya kata sandi dan punya isi, tetapi tidak lagi punya orang yang bertugas membukanya.',
          'Ini mudah terjadi karena semua orang bisa masuk. Setiap orang yang melihat angka 412 berasumsi rekan lain sudah menyaringnya. Obatnya sederhana: dua nama yang memeriksa bergantian, dan penerusan otomatis ke surel yang memang mereka buka setiap hari.') },
      { id: 'lama', title: 'Tujuh pekan yang habis tanpa keputusan', body:
        p('Kamu membawa kabar itu ke manajer produk.') +
        chat('Siang yang sama', 'Tidak ada yang keliru dalam percakapan ini. Justru karena itu ia berbahaya.',
          { who: 'Kamu', text: 'Ada aturan baru soal izin lokasi. Berlaku tujuh pekan lagi.', me: true },
          { who: 'Produk', text: 'Tujuh pekan? Masih lama. Promo tinggal sembilan hari.' },
          { who: 'Kamu', text: 'Iya sih. Kayaknya sehari juga jadi. Aku buatkan tiket dulu.', me: true }) +
        p('Tiketnya kamu beri judul “Urus izin lokasi” dan kamu taruh di daftar tunggu. Tanggalnya lupa kamu tulis. Promo selesai, disusul perbaikan sesudah promo, lalu hari libur, lalu rapat rencana. Setiap Senin tiket itu lewat di layar, dan setiap Senin ada hal lain yang lebih berisik.',
          'Dua pekan hilang tanpa satu orang pun berkata “kita tunda saja”. Kalau kalimat itu diucapkan, setidaknya ada yang akan bertanya ditunda sampai kapan dan apa akibatnya kalau terlambat. Pekerjaan yang hanya tergeser tidak pernah mendapat pertanyaan tersebut.') },
      { id: 'empat', title: 'Satu aturan, empat cerita', body:
        p('Pada suatu Rabu yang lengang kamu membuka tiketnya, membaca ulang suratnya, dan menemukan kata yang tadi terlewat: setiap aplikasi di akun perusahaan. Akun itu punya empat.') +
        table(['Aplikasi', 'Untuk apa lokasinya', 'Kejutannya'],
          ['Belanja', 'Mencari toko terdekat', 'Hampir tidak ada'],
          ['Kasir', 'Tidak dipakai fitur apa pun', 'Terbawa pustaka lama'],
          ['Kurir', 'Peta kiriman, juga saat layar mati', 'Penjelasannya paling sulit ditulis'],
          ['Gudang', 'Belum ada yang tahu', 'Kodenya tidak bisa dibangun lagi']) +
        p('Taksiran sehari tadi jujur, hanya saja kamu mengukurnya dari aplikasi yang paling kamu kenal. Gudang yang terakhir dirilis satu setengah tahun lalu bahkan belum bisa kamu jalankan. Sebelum menyebut angka, buka setiap aplikasi dan tekan tombol membangunnya. Hasilnya bisa mengubah seluruh rencana.',
          'Sisa waktunya kini lima pekan.') },
      { id: 'mundur', title: 'Tanggal yang tidak tertulis di surat', body:
        p('Keesokan paginya kamu menggambar garis di papan tulis. Tenggat di ujung kanan, lalu kamu berjalan ke kiri. Toko bisa menolak kiriman pertama, jadi sisakan satu pekan untuk mengirim ulang. Sebelumnya, satu pekan pengujian di HP sungguhan, termasuk bersama kurir yang benar-benar berkeliling. Sebelumnya lagi, empat pekan untuk mengerjakan keempat aplikasi berurutan.') +
        fig('Dihitung dari kanan', 'Contoh hitungan. Jumlahnya enam pekan, sedangkan yang tersisa kurang dari lima.',
          row(node('Harus mulai', 'Delapan hari yang lalu', true), arr('4 pekan'), node('Uji lapangan', 'HP sungguhan'), arr('1 pekan'), node('Kirim', 'Mungkin ditolak'), arr('1 pekan'), node('Tenggat', 'Dari surat'))) +
        p('Garisnya melewati hari ini dan berhenti di Rabu pekan lalu. Manajer produk menatapnya lama. Selama ini ia hanya mendengar satu tanggal, dan tanggal itu memang masih jauh.') +
        quote(b('Surat dari luar memberi tahu kapan harus selesai. Kapan harus mulai, kita hitung sendiri.')) +
        p('Hitungan ini memang kasar, dan kasar sudah memadai. Selisih dua atau tiga hari tidak mengubah kesimpulannya: tidak ada lagi pekan longgar untuk ditunggu.',
          'Hari itu tiga tanggal masuk ke kalender tim: mulai, kirim, dan tenggat. Yang diwarnai merah adalah tanggal mulai. Karena sudah telanjur lewat, percakapan berikutnya jelas: apa yang bisa dipangkas, dan apa yang bisa dikerjakan bersamaan.') },
      { id: 'risiko', title: 'Menahan tangan dari yang mudah', body:
        p('Tanganmu ingin mulai dari Belanja. Paling mudah, paling banyak dipakai, dan satu kotak bisa langsung dicoret. Kamu menahannya dengan dua pertanyaan: kalau aplikasi ini tertahan, siapa yang berhenti bekerja? Dan seberapa banyak yang belum kita ketahui?',
          'Kurir naik ke atas, sebab pengantaran akan kacau pada hari yang sama. Gudang kedua, karena isinya masih gelap. Kasir ketiga, Belanja terakhir.') +
        vs('Kejadian yang sama di dua urutan', 'Kurir dikerjakan terakhir', 'Kurir dikerjakan pertama',
          ['Kiriman ditolak menjelang tenggat', 'Kiriman ditolak saat masih ada sisa waktu'],
          ['Gudang ketahuan macet terlambat', 'Gudang dibuka lebih awal, fiturnya dicabut'],
          ['Tidak ada lagi yang bisa ditukar', 'Pekerjaan mudah masih bisa digeser']) +
        p('Benar saja, kiriman pertama Kurir ditolak karena penjelasannya kurang jelas. Kalian menulis ulang dan mengirim lagi dengan tenang. Gudang memakan dua hari hanya untuk bisa dibangun, lalu petugasnya mengaku tidak pernah memakai fitur lokasi. Fitur itu dicabut. Kasir juga beres dengan melepas pustaka lamanya.',
          'Semua itu ada harganya. Dua fitur program poin mundur sebulan, manajer produk harus menjelaskannya ke direksi, dan tim bekerja pada satu hari Sabtu. Keempat aplikasi lolos enam hari sebelum tenggat, sebagian karena dua di antaranya ternyata bisa dipangkas. Lain kali kamu tentu tidak mau mengandalkan keberuntungan semacam itu.') },
      { id: 'kalender', title: 'Supaya tidak perlu beruntung lagi', body:
        p('Sesudahnya kamu membuat kalender baru yang isinya hanya tanggal milik orang lain: aturan toko, versi sistem operasi, sertifikat, kontrak layanan, libur panjang. Setiap baris punya tanggal mulai dan satu nama.',
          'Kamu juga belajar menyaringnya. Hanya yang punya tenggat dan akibat yang boleh masuk, supaya kalendernya tidak bernasib seperti kotak surat tadi. Perubahan yang selesai dalam sejam langsung dikerjakan. Dan ketika seseorang berkata “masih lama”, kamu punya satu balasan: lama menuju selesai, atau lama menuju mulai?') },
      { id: 'mulai', title: 'Mulai dari yang paling dekat denganmu', body:
        table(['Kalau kamu sering...', 'Mulai dari gagasan'],
          ['Menemukan surat penting terlambat', '1. Surat yang tidak dibaca'],
          ['Melihat tiket yang sama setiap Senin', '2. “Masih lama”'],
          ['Meleset karena ada aplikasi yang terlupa', '3. Ternyata empat aplikasi'],
          ['Sadar terlambat ketika sudah mepet', '4. Menghitung mundur'],
          ['Menemukan masalah besar di hari terakhir', '5. Yang berisiko lebih dulu'],
          ['Kaget oleh tabrakan dengan promo', '6. Kalender setahun']) +
        p('Tidak semua pemberitahuan seberat ini. Banyak yang bisa diselesaikan sambil menunggu kopi dingin. Kamu hanya perlu tahu mana yang mana, selagi pilihannya masih banyak.',
          'Jadi, sebelum pindah ke artikel berikutnya, buka kotak surat bersama milik timmu dan cari kata “sebelum tanggal”. Mungkin tidak ada apa-apa. Mungkin ada sesuatu yang sudah menunggu dengan sopan sejak empat bulan lalu.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w37-38-satu-halaman-tenggat-luar',
    title: 'Satu Halaman untuk Tenggat yang Datang dari Luar',
    excerpt: 'Ringkasan enam gagasan, kalimat siap pakai, dan daftar periksa sejak surat dibaca sampai pekerjaannya lolos. Simpan untuk pemberitahuan berikutnya.',
    tags: ['Ringkasan', 'Perencanaan'],
    lead: 'Buka halaman ini ketika sebuah pemberitahuan baru saja membuatmu berhenti menggulir. Bagian yang kamu butuhkan bergantung pada berapa banyak waktu yang tersisa.',
    sections: [
      { id: 'inti', title: 'Yang terjadi, dalam satu paragraf', body:
        p('Sebuah surat kebijakan tertimbun hampir empat bulan. Setelah ditemukan, ia tertunda dua pekan lagi karena tujuh pekan terasa banyak. Pekerjaan yang ditaksir sehari ternyata menyentuh empat aplikasi. Hitungan mundur menunjukkan bahwa hari untuk mulai sudah lewat, dan yang menyelamatkan keadaan adalah mendahulukan bagian yang paling berisiko serta berani mencabut yang tidak dipakai.') +
        range('Pekan yang tersisa saat kamu sadar', 'Angka contoh untuk pekerjaan yang butuh enam pekan. Semakin awal terlihat, semakin banyak pilihannya.', 'pekan', 24,
          { name: 'Saat surat datang', from: 23, to: 23, note: 'bebas memilih waktu' },
          { name: 'Saat surat ditemukan', from: 7, to: 7, note: 'cukup, kalau mulai sekarang' },
          { name: 'Saat tiket dibuka', from: 5, to: 5, note: 'harus memangkas' }) +
        p('Tidak ada satu keputusan buruk yang menyebabkan semua ini. Penyebabnya beberapa pekan kosong, ketika kabarnya sudah ada dan belum ada orang yang ditugasi menanganinya.') },
      { id: 'enam', title: 'Enam gagasan dan kalimatnya', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Surat butuh pembaca', 'Alamat bersama perlu dua nama.', '“Siapa yang membuka kotak ini Senin lalu?”'],
          ['Tunda dengan sadar', 'Yang tergeser tidak pernah diputuskan.', '“Ditunda sampai kapan, oleh siapa, akibatnya apa?”'],
          ['Periksa semuanya', 'Satu aturan bisa punya banyak ukuran.', '“Itu taksiran satu aplikasi. Tiga lagi kuperiksa sore ini.”'],
          ['Hitung mundur', 'Tanggal mulai lebih menentukan dari tenggat.', '“Paling lambat kita mulai tanggal [tanggal].”'],
          ['Risiko lebih dulu', 'Kejutan lebih murah di awal.', '“Kalau ini tertahan, siapa yang berhenti bekerja?”'],
          ['Kalender orang lain', 'Hanya yang punya tenggat dan akibat.', '“Lama menuju selesai, atau menuju mulai?”']) },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Hari ketika suratnya dibaca',
          'Tenggat, akibat, dan tautan sumbernya sudah disalin ke tiket.',
          'Semua aplikasi dan akun yang terkena sudah dibuka, termasuk yang jarang disebut.',
          'Setiap kode sudah dicoba dibangun tanpa mengubah apa pun.',
          'Hitungan mundurnya memuat pengujian, pemeriksaan toko, dan satu penolakan.',
          'Tanggal mulai ada di kalender bersama, dengan satu nama.') +
        checks('Selama dikerjakan',
          'Yang akibatnya paling berat dan paling gelap berada di urutan atas.',
          'Setiap bagian sudah ditanya: apakah ini masih dipakai?',
          'Orang yang menunggu fitur lain tahu bahwa jadwalnya bergeser.',
          'Hasil penolakan dan jawabannya dicatat untuk aplikasi berikutnya.') },
      { id: 'waktu', title: 'Sesuaikan dengan sisa waktumu', body:
        ul(`${b('Masih berbulan-bulan.')} Tulis tanggal mulainya, beri nama, lalu kembali bekerja. Kamu boleh tenang karena punya alasan untuk tenang.`,
          `${b('Beberapa pekan.')} Periksa semua yang terkena hari ini juga. Ukuran pekerjaan lebih mendesak daripada baris kode pertama.`,
          `${b('Tanggal mulainya sudah lewat.')} Bawa tiga pilihan ke rapat: apa yang dicabut, apa yang dikerjakan bersamaan, dan apa yang mundur.`,
          `${b('Tenggatnya sudah lewat.')} Cari tahu akibat yang sebenarnya dari sumber resmi, kabari yang terdampak, lalu tanyakan apakah ada perpanjangan. Sebagian penyedia menyediakannya, sebagian lagi tidak.`) +
        p('Untuk pemberitahuan kecil yang selesai dalam satu jam, lupakan semua daftar di atas dan kerjakan sekarang.') },
      { id: 'kabar', title: 'Pesan pertama yang bisa langsung dikirim', body:
        p('Kabar yang baik memuat akibat, tanggal mulai, dan pertanyaan yang bisa dijawab. Salin, lalu isi kurungnya:') +
        quote('“[Penyedia] mengubah [hal]. Berlaku [tanggal]. Kalau terlewat, [akibat bagi pengguna]. Yang terkena: [daftar aplikasi]. Hitunganku kita harus mulai paling lambat [tanggal], dan itu menggeser [pekerjaan]. Boleh diputuskan sebelum [hari]?”') +
        p('Kalau ada isian yang belum kamu ketahui, tulis “belum diperiksa”. Kabar yang jujur dan datang hari ini lebih berguna daripada kabar lengkap yang menyusul dua pekan kemudian.') },
      { id: 'cermin', title: 'Tiga pertanyaan untuk timmu', body:
        ol('Pemberitahuan dari luar yang terakhir, siapa yang pertama tahu? Kalau jawabannya pengguna, mulailah dari kotak surat.',
          'Adakah tiket di daftar tunggu yang tenggatnya hanya tertulis di tempat lain? Kalau ada, salin tanggalnya sebelum rapat berikutnya.',
          'Aplikasi mana yang tidak akan sanggup dirilis ulang besok? Namanya sebaiknya diketahui sekarang, ketika belum ada yang menunggu.') +
        p('Jawab bersama satu rekan. Perbedaan jawaban kalian biasanya menunjukkan bagian yang selama ini dianggap sudah dipegang orang lain.') },
      { id: 'langkah', title: 'Yang dikerjakan setelah menutup halaman ini', body:
        p('Pilih satu pihak luar yang paling menentukan nasib aplikasimu. Untuk banyak orang, itu toko aplikasi atau penyedia domain. Buka dasbornya, cari pemberitahuan setahun terakhir, dan tulis satu baris saja: tenggat, tanggal mulai, akibat, nama.',
          'Besok tambahkan satu pihak lagi kalau sempat. Kalender yang tumbuh perlahan lebih mungkin dirawat daripada tabel besar yang selesai dalam semalam. Setelah tiga atau empat baris, tumpuk dengan jadwal rilis dan lihat apa yang bertabrakan.',
          'Tenggat berikutnya tetap akan ditentukan orang lain. Kamu tetap bisa memilih kapan mulai menghadapinya, dan semakin awal kamu tahu, semakin longgar pilihan itu.') },
    ],
  },
];
