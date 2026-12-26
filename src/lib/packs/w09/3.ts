import { p, ul, ol, b, c, pre, quote, table, checks, story, chat, iceberg, anatomy, quad, receipt, fig, node, arr, row, pair, vs, range } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w09-13-tidak-ada-yang-ingat-cara-mundur',
    title: 'Kalau Rilisnya Gagal, Bagaimana Cara Kembali?',
    excerpt: 'Rencana rilis biasanya lengkap untuk kemungkinan berhasil. Susun juga jalan pulangnya: siapa, perintah apa, berapa menit, dan bagaimana nasib datanya.',
    tags: ['Rollback', 'Rilis'],
    lead: 'Tanyakan “bagaimana kalau berhasil?” dan semua orang punya jawaban. Tanyakan “bagaimana kalau gagal?” dan ruangan mendadak sunyi. Kesunyian itu lebih baik terjadi hari ini daripada saat aplikasinya rusak.',
    sections: [
      { id: 'sunyi', title: 'Pertanyaan yang terlambat diajukan', body:
        p('Kamu mengelola aplikasi sebuah usaha laundry dengan beberapa cabang. Besok versi barunya dipasang, lengkap dengan fitur antar jemput. Selama berhari-hari tim membahas tampilan peta, tarif antar, dan pesan untuk pelanggan.',
          'Sore sebelum rilis, seseorang bertanya, “Kalau besok pagi ternyata bermasalah, kita kembali ke versi lama caranya bagaimana?” Ada yang menjawab, “Bisa kok, ada perintahnya.” Perintah apa? Dijalankan di mana? Setelah itu cucian yang sudah tercatat di versi baru jadi bagaimana?',
          'Tidak ada yang lalai dengan sengaja. Membicarakan kegagalan saat semua orang bersemangat memang terasa seperti merusak suasana. Jadi pertanyaannya disimpan masing-masing, dan setiap orang mengira orang lain sudah memikirkannya.') },
      { id: 'kenapa', title: 'Kenapa jalan pulang mengubah segalanya', body:
        p('Tanpa cara kembali, setiap masalah setelah rilis harus diselesaikan dengan memperbaiki ke depan: mencari penyebab, menulis kode, menguji, memasang lagi. Semua itu dilakukan sambil pelanggan berdiri di depan meja kasir.',
          'Dengan cara kembali yang bekerja, urutannya terbalik. Kamu memulihkan pelayanan dulu, lalu mencari penyebabnya dengan tenang.') +
        fig('Dua jalan setelah masalah muncul', 'Jalan kedua hanya tersedia kalau sudah disiapkan sebelum rilis.',
          row(node('Tanpa cara mundur', 'Pelayanan rusak'), arr(), node('Cari sebab', 'sambil ditunggu'), arr(), node('Pulih', 'entah kapan')),
          row(node('Dengan cara mundur', 'Pelayanan rusak'), arr(), node('Kembali', 'waktunya diketahui', true), arr(), node('Cari sebab', 'dengan tenang'))) +
        p('Ada keuntungan lain yang jarang disebut. Tim yang tahu cara kembali lebih cepat mengaku ada masalah. Kalau satu-satunya pilihan adalah malam panjang, orang cenderung menunggu dan berharap gejalanya hilang sendiri.') },
      { id: 'lima', title: 'Lima hal yang membentuk cara mundur', body:
        p('“Ada perintahnya” baru menjawab satu dari lima pertanyaan. Untuk aplikasi laundry tadi, jawaban lengkapnya bisa seperti ini:') +
        table(['Pertanyaan', 'Contoh jawaban'],
          ['Apa pemicunya?', 'Kasir tidak bisa mencatat cucian selama 10 menit'],
          ['Siapa yang memutuskan?', 'Penanggung jawab rilis, tanpa menunggu rapat'],
          ['Apa langkahnya?', 'Tertulis, dan bisa dijalankan dua orang berbeda'],
          ['Berapa lama?', 'Sekitar 8 menit, dari percobaan terakhir'],
          ['Bagaimana datanya?', 'Versi lama masih bisa membaca cucian baru']) +
        p('Angka di tabel hanya contoh. Yang penting, setiap kotak punya isi. Pemicu perlu ditentukan lebih awal karena di tengah masalah selalu ada suara yang berkata “tunggu lima menit lagi”, dan lima menit itu gampang berulang enam kali.') },
      { id: 'data', title: 'Pertanyaan kelima yang paling sering bocor', body:
        p('Misalkan versi baru mengganti nama kolom ' + c('telepon') + ' menjadi ' + c('nomor_wa') + ' di basis data. Versi lama mencari kolom ' + c('telepon') + ', dan kolom itu sudah tidak ada. Mengembalikan kodenya saja akan menukar aplikasi yang sebagian rusak dengan aplikasi yang rusak seluruhnya.',
          'Jadi, begitu rilismu mengubah bentuk data, cara mundur harus dipikirkan sebelum perubahan dibuat. Biasanya jalan amannya adalah memecah pekerjaan, sehingga selama beberapa waktu kedua versi bisa hidup dengan data yang sama. Kalau itu tidak mungkin, akui bahwa rilis ini hanya bisa maju, dan siapkan penjagaan yang sepadan.') },
      { id: 'mulai', title: 'Mulai dari percakapan sepuluh menit', body:
        p('Kamu tidak perlu menulis dokumen tebal. Ajukan lima pertanyaan tadi kepada tim beberapa hari sebelum rilis, dan tulis jawabannya di halaman yang sama dengan rencana rilis. Kotak yang kosong menjadi pekerjaan.',
          'Pakai kalimat yang ringan supaya tidak terdengar seperti meragukan siapa pun:') +
        quote('“Anggap besok pukul sembilan ada yang rusak dan kita sepakat kembali ke versi lama. Coba kita sebutkan langkahnya satu-satu. Siapa yang mulai?”') +
        p('Kalau jawabannya berhenti di tengah, kamu baru saja menemukan hal terpenting sebelum rilis itu.') },
      { id: 'batas', title: 'Kapan maju lebih baik daripada mundur', body:
        p('Tidak semua masalah pantas dijawab dengan kembali. Kalau hanya warna tombol yang keliru, memperbaikinya lebih murah. Kalau masalahnya berasal dari penyedia peta yang sedang mati, versi lama pun mungkin ikut terdampak. Dan bila versi baru menutup celah keamanan, mundur berarti membuka celah itu lagi.',
          'Karena itu cara mundur sebaiknya dilihat sebagai pilihan yang tersedia. Kamu boleh tidak memakainya. Yang membuat keadaan genting adalah ketika kamu ingin memakainya, dan baru saat itu tahu bahwa ia tidak pernah ada.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w09-14-panduan-berisi-satu-nama',
    title: 'Halaman Panduannya Ada, Isinya Cuma “Tanya Si Anu”',
    excerpt: 'Kamu membuka panduan darurat dan hanya menemukan satu nama. Ini yang perlu dilakukan dalam sepuluh menit pertama, saat orangnya mungkin sudah pergi.',
    tags: ['Dokumentasi', 'Rollback'],
    lead: 'Judul halamannya persis seperti yang kamu cari. Kamu mengeklik dengan lega. Lalu kamu membaca isinya, satu kalimat pendek berisi nama orang yang sudah dua bulan tidak bekerja di sini.',
    sections: [
      { id: 'momen', title: 'Lega yang hanya sedetik', body:
        p('Kamu menyiapkan aplikasi penggalangan dana untuk acara amal yang mulai besok pagi. Rekanmu bertanya apa rencananya kalau versi baru bermasalah saat donasi mengalir. Kamu ingat pernah melihat halaman “Cara kembali ke versi lama” di catatan tim.') +
        chat('Mencari jalan pulang', 'Percakapan contoh. Halaman itu ada selama berbulan-bulan dan tidak ada yang membukanya.',
          { who: 'Rekan', text: 'Ketemu halamannya?' },
          { who: 'Kamu', text: 'Ketemu. Isinya “hubungi admin server”.', me: true },
          { who: 'Rekan', text: 'Admin servernya siapa sekarang?' },
          { who: 'Kamu', text: 'Itu dia. Yang dulu sudah pindah.', me: true }) +
        p('Perasaan yang muncul biasanya campuran antara kesal dan panik. Tahan dulu keduanya. Kamu menemukan lubang ini sebelum ada yang rusak, dan itu posisi yang jauh lebih baik daripada menemukannya di tengah acara.') },
      { id: 'terjadi', title: 'Bagaimana halaman seperti ini lahir', body:
        p('Orang yang menulisnya mungkin sedang terburu-buru dan berniat melengkapi nanti. Pada saat itu kalimatnya benar: orangnya ada, duduk tiga meja dari sana, dan menjawab lebih cepat daripada dokumen mana pun. Halaman itu tidak pernah terasa kurang selama orangnya masih ada.',
          'Judulnya kemudian menimbulkan efek yang tidak diniatkan. Setiap kali ada yang bertanya “sudah ada panduannya?”, jawabannya “sudah”, karena judulnya memang muncul dalam pencarian. Halaman kosong akan mengundang orang melengkapinya. Halaman yang tampak terisi membuat orang berhenti mencari.') },
      { id: 'tanda', title: 'Tanda halaman lain yang serupa', body:
        ul('Isinya menyebut orang atau jabatan, tanpa menyebut langkah.',
          'Terakhir diubah jauh sebelum sistemnya berganti.',
          'Ada kata “seperti biasa”, “tinggal”, atau “langkah standar”.',
          'Perintahnya memuat alamat server yang sudah tidak kamu kenali.',
          'Tidak ada keterangan bagaimana tahu bahwa langkahnya berhasil.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        ol(b('Menit 0 sampai 2: tandai halamannya.') + ' Tulis di paling atas: “Belum bisa dipakai, sedang dilengkapi [nama], [tanggal].” Orang berikutnya tidak akan tertipu judulnya.',
          b('Menit 2 sampai 5: cari jejaknya.') + ' Riwayat perintah di server, catatan pemasangan otomatis, percakapan lama dengan kata “rollback”, dan berkas konfigurasi biasanya menyimpan potongan langkahnya.',
          b('Menit 5 sampai 7: tanya orang yang tersisa.') + ' Pertanyaannya spesifik: “Siapa yang pernah melihat proses kembali ke versi lama? Aku butuh nama perintahnya saja.”',
          b('Menit 7 sampai 9: periksa aksesmu.') + ' Mengetahui perintah tidak berguna kalau akunmu tidak boleh menjalankannya.',
          b('Menit 10: laporkan keadaannya.') + ' Sebutkan apa yang sudah ditemukan dan apa yang belum.') +
        p('Menghubungi orang yang sudah pindah boleh dipertimbangkan sebagai pertanyaan sopan yang boleh tidak dijawab. Ia tidak lagi berkewajiban, dan pengetahuannya mungkin sudah usang. Jangan meminta kata sandi atau akses lama darinya. Kalau aksesnya ternyata masih aktif, itu temuan lain yang perlu segera ditutup.',
          'Jangan pula langsung menjalankan perintah lama yang kamu temukan di server asli untuk melihat apakah masih berfungsi. Coba di server uji. Perintah yang kamu pahami setengah bisa menjadi gangguan yang sedang kamu coba cegah.') },
      { id: 'isi', title: 'Isi minimal yang layak menggantikannya', body:
        p('Setelah langkahnya ketemu dan dicoba, tulis versi pendek yang bisa diikuti orang lelah.') +
        anatomy('Panduan yang bisa dijalankan', 'Contoh. Ganti bagian dalam kurung dengan milik timmu.',
          ['Pakai kalau donasi gagal lebih dari [5] menit.', 'Memberi tahu kapan halaman ini berlaku.'],
          ['Masuk ke [tempat], buka daftar versi, pilih yang sebelumnya, tekan [tombol].', 'Langkahnya, tanpa kata “tinggal”.'],
          ['Berhasil bila halaman [Status] menampilkan nomor versi lama.', 'Cara memastikan hasilnya.'],
          ['Terakhir dicoba [tanggal] oleh [nama], [menit] menit.', 'Alasan untuk memercayainya.']) },
      { id: 'putusan', title: 'Lalu, jadi rilis atau tidak?', body:
        p('Kalau dalam sepuluh menit langkahnya tidak ketemu, bawa fakta itu ke orang yang memutuskan: “Kita belum bisa kembali ke versi lama. Pilihannya merilis tanpa jalan pulang, atau menjalankan acara dengan versi yang sekarang.” Untuk acara amal yang hanya berlangsung sehari, versi lama yang membosankan sering menjadi pilihan yang masuk akal.',
          'Sebutkan nama orang di panduan tetap boleh, asalkan ditulis setelah langkah-langkahnya, sebagai tempat bertanya. Tulis juga peran atau nomor jaga tim, sebab peran tetap ada ketika orangnya berganti.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w09-15-kode-mundur-data-tertinggal',
    title: 'Kode Bisa Kembali ke Kemarin, Data Tidak',
    excerpt: 'Versi lama bisa dipasang lagi dalam hitungan menit, tetapi data sudah terlanjur berubah bentuk. Pahami perubahan data mana yang masih menyisakan jalan pulang.',
    tags: ['Database', 'Rollback'],
    lead: 'Kode adalah benda yang disalin. Versi kemarin masih tersimpan utuh dan bisa dipasang kapan saja. Data adalah catatan kejadian, dan kejadian sejak kemarin tidak mau ikut mundur.',
    sections: [
      { id: 'beda', title: 'Dua hal dengan sifat berbeda', body:
        p('Ketika kamu memasang versi baru, kode lama diganti oleh kode baru. Kalau kamu berubah pikiran, salinan lama tinggal dipasang kembali. Tidak ada yang hilang, karena server tidak menyimpan pengalaman apa pun di dalam kodenya.',
          'Basis data hanya ada satu dan terus dipakai. Sejak versi baru hidup, orang mendaftar, membayar, dan mengubah profil. Semua itu ditulis menurut aturan versi baru. Mengembalikan basis data ke cadangan semalam memang mungkin, tetapi harganya adalah kejadian yang masuk setelah cadangan dibuat.') +
        fig('Rilis lalu mundur, dilihat dua kali', 'Baris atas kembali ke titik awal. Baris bawah tidak.',
          row(pair(node('Kode A'), node('Data awal')), arr('rilis'), pair(node('Kode B'), node('Data awal + catatan baru')), arr('mundur'), pair(node('Kode A'), node('Data awal + catatan baru', 'dibaca kode A?', true)))) },
      { id: 'pertanyaan', title: 'Satu pertanyaan tambahan', body:
        p('Dari gambar itu lahir pertanyaan yang perlu diajukan pada setiap rilis yang menyentuh data: ' + b('apakah versi lama masih bisa hidup dengan data yang ditinggalkan versi baru?'),
          'Perhatikan bahwa pertanyaannya tentang dua hal sekaligus. Yang pertama bentuk, misalnya nama kolom dan tabel. Yang kedua isi, misalnya nilai baru yang belum pernah dilihat kode lama. Banyak tim memeriksa yang pertama dan melupakan yang kedua.') },
      { id: 'golongan', title: 'Perubahan mana yang masih bisa pulang', body:
        p('Ambil contoh aplikasi dompet digital untuk kantin kampus. Berikut beberapa perubahan data dan nasib versi lamanya:') +
        table(['Perubahan', 'Versi lama setelah mundur'],
          ['Menambah kolom baru yang boleh kosong', 'Biasanya baik, kolomnya diabaikan'],
          ['Menambah kolom wajib tanpa nilai bawaan', 'Gagal saat menyimpan data baru'],
          ['Mengganti nama atau menghapus kolom', 'Gagal, kolom yang dicari tidak ada'],
          ['Menambah status baru, misalnya “dibekukan”', 'Bisa bingung, atau menganggapnya aktif'],
          ['Mengubah satuan dari rupiah ke sen', 'Berjalan mulus dengan angka yang salah']) +
        p('Baris terakhir paling berbahaya karena tidak ada pesan error. Saldo 50.000 rupiah yang disimpan sebagai 5.000.000 sen akan dibaca kode lama sebagai lima juta rupiah. Aplikasinya tampak sehat, dan mahasiswa mendadak kaya.',
          'Baris keempat juga licin. Kode lama yang memeriksa “kalau statusnya bukan tutup, izinkan membayar” akan mengizinkan kartu yang sedang dibekukan.') },
      { id: 'jaga', title: 'Cara menjaga jalan pulang tetap terbuka', body:
        ul(b('Menambah lebih dulu, membuang belakangan.') + ' Bentuk lama dipertahankan sampai kamu yakin tidak perlu mundur. Pembuangan dilakukan pada rilis lain.',
          b('Pisahkan rilis data dari rilis fitur.') + ' Kalau kolom baru sudah ada beberapa hari sebelum dipakai, kegagalan fitur tidak menyeret struktur datanya.',
          b('Beri nama baru untuk arti baru.') + ' Jangan menimpa kolom saldo dengan satuan berbeda. Buat kolom ' + c('saldo_sen') + ' dan biarkan yang lama tetap berarti rupiah.',
          b('Ajari kode lama menghadapi nilai asing.') + ' Rilis dulu versi yang menolak status tak dikenal dengan aman, baru rilis versi yang menuliskannya.') +
        p('Semua cara ini berbagi satu gagasan: selama masa peralihan, dua versi kode harus bisa berdampingan. Gagasan itu juga berguna tanpa kegagalan, karena saat pembaruan berjalan bertahap, versi lama dan baru memang sempat hidup bersamaan.') },
      { id: 'lain', title: 'Bandingkan dengan formulir kertas', body:
        p('Sebuah kelurahan mengganti formulir surat domisili. Formulir baru menggabungkan RT dan RW dalam satu kotak. Setelah sepekan, petugas merasa formulir lama lebih baik dan mencetaknya lagi. Mencetak ulang mudah sekali.',
          'Tumpukan yang sudah diisi warga dalam sepekan itu tetap berbentuk baru. Petugas arsip yang mencari menurut kotak RW tidak menemukannya. Seseorang harus menyalin satu per satu, atau arsipnya harus menerima dua bentuk selamanya. Keputusan mundur hanya berlaku untuk lembar yang masih kosong.') },
      { id: 'batas', title: 'Ketika kembali memang tidak mungkin', body:
        p('Ada perubahan yang tidak bisa menyisakan jalan pulang. Data yang wajib dihapus demi privasi harus sungguh hilang. Penggabungan dua akun menjadi satu sulit diurai lagi. Pemindahan ke jenis basis data lain juga terlalu mahal untuk dijaga dua arah selamanya.',
          'Untuk yang seperti itu, ganti jenis penjagaannya. Buat cadangan dan uji pemulihannya, jalankan pada salinan data lebih dulu, lalu terapkan ke sebagian kecil jika bisa. Katakan juga kepada semua orang bahwa rilis ini hanya bisa maju. Kejujuran itu membuat pemeriksaan sebelumnya dilakukan dengan lebih serius.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w09-16-tinggal-rollback',
    title: 'Mitos: Kalau Ada Apa-apa, Tinggal Rollback',
    excerpt: 'Kata “tinggal” membuat cara mundur terdengar seperti tombol. Uji dengan empat pertanyaan supaya harapan itu berubah menjadi rencana yang bisa dijalankan.',
    tags: ['Rollback', 'Manajemen risiko'],
    lead: 'Ada satu kalimat yang bisa mengakhiri semua kekhawatiran sebelum rilis dalam tiga detik. Semua orang mengangguk, rapat selesai, dan tidak seorang pun menanyakan kapan terakhir kali hal itu dilakukan.',
    sections: [
      { id: 'nyaman', title: 'Kenapa kalimat ini begitu nyaman', body:
        p('Kalimat “tinggal rollback” mengandung kebenaran. Banyak layanan modern memang menyimpan versi lama dan menyediakan tombol untuk memasangnya lagi. Kamu mungkin pernah melihat orang melakukannya dalam dua menit, dan tampak mudah.',
          'Kalimat itu juga bekerja sebagai penenang. Orang yang khawatir merasa didengar, orang yang ingin cepat merasa didukung, dan pembicaraan bisa bergeser ke hal yang lebih menyenangkan. Masalahnya, penenang ini bekerja sama baiknya entah cara mundurnya ada atau tidak.') },
      { id: 'tinggal', title: 'Isi kata “tinggal”', body:
        p('Bayangkan aplikasi pesan antar milik jaringan kantin perkantoran. Versi baru dipasang pukul sepuluh. Pukul sebelas, tepat menjelang jam makan, pesanan mulai hilang dari layar dapur. Seseorang berkata, “Ya sudah, rollback.” Berikut yang ternyata harus dibayar:') +
        receipt('Struk satu kali mundur', 'Contoh rincian. Tidak satu pun tertulis saat kalimat “tinggal rollback” diucapkan.', 'jauh dari “tinggal”',
          ['Memastikan ini memang gara-gara rilis', 'belasan menit'],
          ['Mencari orang yang punya akses', 'ia sedang di jalan'],
          ['Memasang versi lama', 'beberapa menit'],
          ['Pesanan pukul 10 sampai 11', 'diperiksa satu-satu'],
          ['Pesan “pesananmu siap” yang terlanjur terkirim', 'tidak bisa ditarik'],
          ['Menjelaskan ke setiap kantin', 'lewat telepon']) +
        p('Hanya baris ketiga yang dibayangkan orang ketika menyebut kata rollback. Baris lain berada di sebelum dan sesudahnya, dan justru di sana waktunya habis.') },
      { id: 'harga', title: 'Apa yang rusak karena mitos ini', body:
        p('Kerugian terbesarnya muncul sebelum rilis. Karena merasa punya jaring pengaman, tim menerima risiko yang lebih besar: perubahan lebih banyak digabung, pengujian dipersingkat, rilis dilakukan pada jam yang rawan. Jaring yang belum pernah diperiksa membuat orang melompat lebih tinggi.',
          'Kerugian berikutnya muncul saat keadaan genting. Orang mencoba mundur, gagal, lalu harus kembali ke rencana memperbaiki. Waktu yang terpakai dua kali lipat, dan kini ada dua masalah: kerusakan asli dan sisa dari percobaan mundur yang berhenti di tengah.') },
      { id: 'empat', title: 'Empat pertanyaan yang mengujinya', body:
        p('Saat kalimat itu muncul dalam rapat, ajukan pertanyaan berikut dengan nada biasa:') +
        ol(b('Siapa yang menjalankannya?') + ' Sebut dua nama, dan pastikan keduanya punya akses serta tersedia pada jam rilis.',
          b('Berapa menit, menurut percobaan terakhir?') + ' Kalau belum ada percobaan, jawabannya adalah “belum tahu”.',
          b('Apa yang terjadi pada data yang masuk di antaranya?') + ' Untuk kantin, itu pesanan selama satu jam.',
          b('Apa yang sudah terlanjur keluar?') + ' Email, notifikasi, tagihan, dan perintah ke mitra tidak ikut kembali.') +
        vs('Harapan dan rencana', 'Terdengar seperti rencana', 'Sudah menjadi rencana',
          ['“Harusnya bisa.”', '“Dicoba Kamis lalu, sembilan menit.”'],
          ['“Nanti dibantu orang server.”', '“Dua orang punya akses, namanya ini.”'],
          ['“Datanya aman kok.”', '“Pesanan baru terbaca di versi lama.”']) +
        p('Percobaannya cukup sekali di server uji untuk mengubah sebagian besar kolom kiri menjadi kolom kanan. Tidak ada cara lain yang semurah itu.') },
      { id: 'ponsel', title: 'Aplikasi ponsel punya aturan sendiri', body:
        p('Kalau yang kamu rilis adalah aplikasi di toko aplikasi, mitos ini lebih rapuh lagi. Versi yang sudah terpasang di ponsel orang tidak bisa kamu tarik dari jauh. Kamu bisa menghentikan peluncuran bertahap supaya tidak menyebar lebih luas, tetapi yang terlanjur memperbarui harus menunggu versi perbaikan dengan nomor yang lebih tinggi.',
          'Karena itu banyak aplikasi ponsel menyimpan sakelar di server. Fitur baru bisa dimatikan tanpa mengirim pembaruan. Sakelar itu pun perlu dicoba, sebab sakelar yang tidak pernah ditekan punya masalah yang sama dengan cara mundur yang tidak pernah dijalankan.') },
      { id: 'benar', title: 'Kapan “tinggal” memang tepat', body:
        p('Sebagian tim berhak memakai kata itu. Mereka merilis kecil dan sering, bentuk datanya dijaga agar dua versi bisa berdampingan, dan kembali ke versi lama sudah menjadi kegiatan biasa. Situs yang isinya hanya halaman statis juga dekat dengan keadaan itu, karena tidak ada data pengguna yang berubah.',
          'Pembedanya sederhana. Orang yang berhak berkata “tinggal rollback” bisa menyebutkan kapan terakhir melakukannya. Kalau kamu belum bisa, ganti dulu kalimatnya: “Cara mundurnya belum pernah kita coba. Kapan kita coba?”') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w09-17-latihan-mundur-tiga-puluh-menit',
    title: 'Latihan Mundur Tiga Puluh Menit di Server Uji',
    excerpt: 'Pasang versi baru, buat data, kembali ke versi lama, lalu catat waktunya. Panduan latihan lengkap dengan contoh, templat panduan, dan daftar periksanya.',
    tags: ['Rollback', 'Latihan'],
    lead: 'Gedung sekolah mengadakan latihan evakuasi saat tidak ada api. Cara mundur aplikasimu bisa dilatih dengan semangat yang sama: setengah jam, di server uji, pada hari yang tidak ada apa-apanya.',
    sections: [
      { id: 'siap', title: 'Sebelum mulai: tiga persiapan', body:
        p('Contoh kita adalah aplikasi perpustakaan daerah. Versi 2.4 sedang dipakai, versi 2.5 akan dirilis pekan depan dan menambah fitur pesan antre buku.') +
        ul(b('Tempat.') + ' Server uji dengan pengaturan semirip mungkin dengan aslinya, dan basis data yang terpisah. Periksa alamatnya dua kali. Kamu akan mengubah banyak hal.',
          b('Dua peran.') + ' Satu orang menjalankan, satu orang mencatat waktu dan setiap pertanyaan yang muncul.',
          b('Titik awal.') + ' Server uji menjalankan versi 2.4 dengan beberapa data peminjaman. Inilah keadaan yang ingin kamu datangi kembali.') },
      { id: 'jalan', title: 'Jalankan latihannya', body:
        story('Setengah jam dari maju sampai mundur', 'Waktu dan temuan hanya contoh dari aplikasi perpustakaan.',
          { at: 'Menit 0', title: 'Pasang versi 2.5', text: 'Ikuti cara yang sama dengan rilis asli, termasuk perubahan basis datanya.' },
          { at: 'Menit 8', title: 'Buat jejak baru', text: 'Pinjam satu buku, kembalikan satu buku, dan pesan antre satu judul lewat aplikasi.', tag: 'data uji' },
          { at: 'Menit 12', title: 'Umumkan “mundur”', text: 'Pencatat menyalakan penghitung waktu. Mulai dari sini jangan memakai ingatan, pakai catatan.' },
          { at: 'Menit 21', title: 'Versi 2.4 hidup lagi', text: 'Sembilan menit. Empat di antaranya habis mencari nama layanan yang benar.', mood: 'up' },
          { at: 'Menit 24', title: 'Buka data tadi', text: 'Pinjaman terbaca. Buku yang dipesan antre tampil dengan status kosong.', tag: 'temuan', mood: 'down' },
          { at: 'Menit 30', title: 'Tulis hasilnya', text: 'Waktu, perintah persisnya, dan satu perbaikan sebelum rilis.' }) +
        p('Langkah pada menit ke-8 sering dilewatkan, padahal ia jantung latihan ini. Mundur tanpa data baru hanya membuktikan bahwa kode lama bisa dipasang. Yang ingin kamu ketahui adalah apakah kode lama sanggup membaca jejak yang ditinggalkan versi baru.') },
      { id: 'baca', title: 'Baca hasilnya', body:
        p('Latihan yang berjalan mulus memberimu angka. Latihan yang tersendat memberimu daftar pekerjaan. Keduanya berharga.') +
        table(['Yang terjadi', 'Artinya', 'Tindakan'],
          ['Lama mencari perintah', 'Panduannya kurang', 'Tulis perintah persisnya'],
          ['Akses ditolak', 'Hanya satu orang yang bisa', 'Beri akses pada orang kedua'],
          ['Data baru tidak terbaca', 'Versi lama tidak kenal bentuknya', 'Ubah rencana perubahan data'],
          ['Halaman lama masih tampil', 'Ada salinan sementara yang tersimpan', 'Tambah langkah membersihkannya']) +
        p('Pada contoh perpustakaan, status kosong tadi diputuskan dapat diterima, asalkan petugas diberi tahu bahwa pesanan antre harus dicatat manual bila versi lama dipasang kembali. Tidak semua temuan harus diselesaikan dengan kode.') },
      { id: 'tulis', title: 'Tulis panduannya selagi hangat', body:
        p('Tulis dalam sepuluh menit setelah latihan, dengan menyalin perintah yang benar-benar dijalankan. Templatnya bisa sependek ini:') +
        pre('KEMBALI KE VERSI SEBELUMNYA\nPakai bila : [gejala] selama [menit]\nDiputuskan : [peran], cadangan [peran]\nLangkah    :\n  1. [perintah atau tombol, persis]\n  2. [perintah atau tombol, persis]\nBerhasil   : [apa yang terlihat]\nPada data  : [apa yang perlu dibereskan]\nDicoba     : [tanggal], [menit] menit, [nama]') +
        p('Jangan menaruh kata sandi di dalamnya. Cukup sebutkan di mana akses itu disimpan dan siapa yang bisa memberikannya.') },
      { id: 'kedua', title: 'Uji panduannya dengan orang lain', body:
        p('Sekarang minta orang yang belum pernah melakukannya untuk mengikuti catatan itu, sementara penulisnya duduk diam. Setiap kali ia berhenti dan bertanya, ada kalimat yang kurang. Tahan keinginan menjawab lewat lisan. Perbaiki tulisannya, lalu biarkan ia melanjutkan.',
          'Biasanya kekurangannya berupa hal yang sudah tidak kamu sadari: harus terhubung ke jaringan kantor dulu, atau perintahnya dijalankan dari folder tertentu.') +
        checks('Latihan ini selesai bila',
          'Versi lama hidup lagi di server uji.',
          'Data yang dibuat di versi baru sudah dibuka dari versi lama.',
          'Waktu mundurnya tercatat, dihitung sejak kata “mundur”.',
          'Perintah persisnya tersimpan di catatan tim.',
          'Orang kedua berhasil mengikutinya tanpa bantuan lisan.',
          'Tanggal latihan berikutnya sudah ada di kalender.') },
      { id: 'batas', title: 'Yang tidak bisa ditiru server uji', body:
        p('Server uji biasanya lebih kecil. Perubahan yang selesai dalam dua detik di sana bisa memakan waktu lama pada tabel berisi jutaan baris, jadi perlakukan angka menitmu sebagai batas bawah. Pesan ke pihak luar juga tidak teruji, karena server uji semestinya tidak mengirimnya.',
          'Kalau kamu belum punya server uji, mulai dari yang ada: jalankan kedua versi di laptop dengan satu basis data yang sama. Kamu tidak mendapat angka waktu yang berarti, tetapi pertanyaan tentang data sudah bisa terjawab. Ulangi latihan setiap kali cara pemasangan berubah.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w09-18-jawaban-yang-berupa-nama',
    title: 'Urusan Apa di Timmu yang Jawabannya Masih Nama Orang?',
    excerpt: 'Setiap tim punya satu orang yang menjadi jawaban untuk urusan tertentu. Petakan ketergantungan itu tanpa menyalahkan siapa pun, lalu pindahkan satu lebih dulu.',
    tags: ['Refleksi', 'Berbagi pengetahuan'],
    lead: '“Itu tanya dia saja.” Kalimat ini ramah, cepat, dan hampir selalu berhasil. Sampai suatu hari orangnya cuti, sakit, atau pindah, dan kamu baru tahu berapa banyak hal yang ikut pergi.',
    sections: [
      { id: 'peta', title: 'Tulis daftarnya dulu', body:
        p('Ambil waktu lima belas menit. Bayangkan pekerjaan timmu selama sebulan, lalu lengkapi kalimat ini sebanyak mungkin: “Kalau [urusan], tanya [nama].” Jangan disaring. Masukkan hal teknis, hal kantor, dan hal yang terdengar sepele.',
          'Contoh dari sebuah usaha penyewaan alat kemah: memperbarui harga musim liburan, memulihkan situs yang mati, memperpanjang alamat situs, mencetak ulang label, menghadapi pelanggan yang tendanya sobek. Lima urusan, dan mungkin hanya dua nama yang muncul.',
          'Kalau namamu sendiri muncul berkali-kali, tulis juga. Kamu mungkin merasa dibutuhkan, dan itu menyenangkan. Kamu juga orang yang ditelepon saat sedang di pantai.') },
      { id: 'tanya', title: 'Lima pertanyaan untuk setiap baris', body:
        ol('Kapan terakhir kali orang lain melakukannya sampai selesai tanpa bertanya?',
          'Kalau orangnya tidak bisa dihubungi selama sepekan, apa yang berhenti?',
          'Apakah yang hanya ia miliki itu pengetahuan, akses, atau wewenang memutuskan?',
          'Pernahkah ia cuti pada saat yang tidak tepat, dan bagaimana kalian melewatinya?',
          'Apakah ia sendiri senang menjadi satu-satunya jawaban?') +
        p('Pertanyaan ketiga paling sering mengubah rencana. Tim biasanya langsung menyimpulkan “perlu dokumentasi”, padahal langkahnya sudah tertulis rapi dan yang kurang adalah akses untuk menjalankannya.') },
      { id: 'baca', title: 'Apa yang terungkap', body:
        table(['Yang hanya ada pada satu orang', 'Ciri jawabannya', 'Yang membantu'],
          ['Pengetahuan', '“Aku tidak tahu caranya”', 'Panduan dan latihan berdua'],
          ['Akses', '“Aku tahu, tapi tidak bisa masuk”', 'Akses cadangan yang tercatat'],
          ['Wewenang', '“Aku bisa, tapi tidak berani”', 'Kesepakatan siapa pengganti pemutusnya'],
          ['Hubungan', '“Pemasoknya cuma mau bicara dengan dia”', 'Kenalkan orang kedua sejak sekarang']) +
        p('Jawaban untuk pertanyaan kelima juga layak didengar. Ada orang yang menikmati peran itu. Ada pula yang sudah lama lelah, tetapi tidak pernah ditanya. Percakapannya sebaiknya dimulai dari beban yang ia pikul, sehingga tidak terdengar seperti persiapan menyingkirkannya.') },
      { id: 'urut', title: 'Tidak semuanya perlu dipindahkan', body:
        p('Daftar panjang bisa membuatmu ingin mendokumentasikan semuanya. Jangan. Letakkan setiap urusan pada peta ini dan kerjakan satu kotak saja.') +
        quad('Mana yang dipindahkan lebih dulu', 'Pilih urusan yang mendesak sekaligus sulit ditebak orang lain.', ['Mudah ditebak', 'Sulit ditebak'], ['Tidak bisa menunggu', 'Bisa menunggu'],
          [['Cukup beri akses', 'Contoh: menutup toko sementara di aplikasi'], ['Pindahkan lebih dulu', 'Contoh: memulihkan situs yang mati'], ['Biarkan', 'Contoh: mencetak ulang label'], ['Jadwalkan', 'Contoh: harga musim liburan']]) +
        p('Pemulihan situs masuk kotak kanan atas karena dua alasan. Saat dibutuhkan, tidak ada waktu belajar. Dan orang yang mencoba menebaknya bisa memperburuk keadaan.') },
      { id: 'cara', title: 'Pindahkan lewat pekerjaan nyata', body:
        p('Meminta orang “menulis semua yang kamu tahu” hampir selalu menghasilkan dokumen yang tidak selesai. Ia tidak sadar mana yang tidak diketahui orang lain. Lebih mudah kalau orang kedua yang mengerjakan, orang pertama menemani, dan orang kedua yang menulis catatannya. Pertanyaan yang muncul adalah persis isi dokumen yang dibutuhkan.') +
        range('Seberapa jauh satu urusan sudah berpindah', 'Contoh penilaian dalam langkah 0 sampai 4. Langkah 4: orang kedua mengerjakannya sendiri.', 'langkah', 4,
          { name: 'Harga musiman', from: 0, to: 3, note: 'pernah berdua' },
          { name: 'Situs mati', from: 0, to: 1, note: 'baru melihat' },
          { name: 'Label', from: 0, to: 4, note: 'sudah sendiri' }) +
        p('Berhati-hatilah pada akses. Orang kedua sebaiknya punya akun sendiri, bukan salinan kata sandi milik orang pertama. Dengan begitu aksesnya bisa dicabut saat ia berpindah peran, dan riwayatnya tetap jelas.') },
      { id: 'langkah', title: 'Satu langkah pekan ini', body:
        p('Pilih satu urusan dari kotak kanan atas. Kirim ajakan sederhana kepada orang yang namanya tertulis di sana:') +
        quote('“Kalau kamu sedang libur dan [urusan] terjadi, aku belum tahu harus apa. Boleh aku yang mengerjakan kali berikutnya, kamu temani? Aku yang tulis catatannya.”') +
        p('Setelah selesai, buka daftar awalmu dan tambahkan nama kedua pada baris itu. Satu baris sudah cukup untuk sekarang. Orang yang selama ini menjadi satu-satunya jawaban mungkin akan menikmati liburan berikutnya dengan ponsel yang lebih sepi.') },
    ],
  },
];
