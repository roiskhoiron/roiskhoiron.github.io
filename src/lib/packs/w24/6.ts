import { p, ul, ol, b, pre, quote, table, vs, checks, story, fig, node, arr, row, ask, loop, quad, dots, stack, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w24-31-daftar-hal-yang-kita-yakini',
    title: 'Menulis Daftar Hal yang Kamu Yakini Tanpa Bukti',
    excerpt: 'Dua kolom di selembar kertas: yang kamu yakini, dan buktinya. Daftar ini paling berguna saat semua bagian sudah diperiksa dan bugnya masih duduk di tempat.',
    tags: ['Asumsi', 'Debugging'],
    lead: 'Kamu tahu alamat rumahmu, nama atasanmu, dan bahwa semua pelanggan aplikasimu punya nomor telepon. Dua yang pertama pernah kamu buktikan. Yang ketiga terasa sama yakinnya, dan di situlah ia berbahaya.',
    sections: [
      { id: 'dua', title: 'Dua kolom di selembar kertas', body:
        p('Ambil kertas, tarik satu garis tegak di tengah. Di kiri tulis “kuyakini”, di kanan tulis “buktinya”. Lalu isi dengan hal-hal yang selama ini kamu anggap benar tentang satu bagian aplikasimu.',
          'Misalkan kamu merawat aplikasi persewaan sepeda, dan ada tagihan yang sesekali salah satu jam. Semua berkas sudah kamu periksa. Daftarnya mungkin menjadi seperti ini:') +
        table(['Kuyakini', 'Buktinya'],
          ['Rumus tarif per jam benar', 'Dicoba dengan 1, 2, dan 3 jam'],
          ['Sepeda selalu dikembalikan di hari yang sama', b('Salah.') + ' Ada 14 sewa yang melewati tengah malam'],
          ['Jam di semua pos sewa sama', '(kosong)'],
          ['Satu orang hanya menyewa satu sepeda', '(kosong)']) +
        p('Angka 14 hanya contoh. Yang menarik adalah perbedaan status keempat baris itu. Baris pertama punya bukti, tetapi hanya untuk jam bulat. Sewa 1 jam 5 menit atau yang melewati tengah malam belum pernah dicoba. Baris kedua ternyata keliru begitu diperiksa. Dua baris terakhir belum diketahui siapa pun, dan sebelum ditulis, keempatnya terasa sama kuatnya.') },
      { id: 'kapan', title: 'Saat daftar ini paling berharga', body:
        p('Daftar keyakinan adalah alat untuk keadaan buntu. Kalau semua bagian sudah diperiksa dan bugnya masih ada, maka salah satu centangmu tidak benar. Kamu tidak kekurangan tempat untuk mencari. Kamu kekurangan keraguan pada tempat yang tepat.') +
        fig('Kapan mengeluarkan kertasnya', 'Daftar dibuat setelah pencarian biasa berputar di tempat.',
          row(node('Bug dilaporkan'), arr(), ask('Penyebabnya terlihat?'), arr('tidak'), node('Cari seperti biasa'), arr('dua putaran'), node('Tulis daftar', 'yakin dan bukti', true)),
          loop('Kalau satu keyakinan gugur, kembali mencari dari sana.')) +
        p('Mulailah dari baris yang alasannya paling lemah. Biasanya bunyinya “dari dulu juga begitu”, “kan memang harusnya”, atau “semua orang tahu”. Alasan seperti itu menunjukkan bahwa keyakinannya diwarisi, belum pernah dibuktikan oleh orang yang sekarang memegangnya.') },
      { id: 'isi', title: 'Menggali keyakinan yang tidak terasa', body:
        p('Bagian tersulit adalah menyadari bahwa sesuatu itu keyakinan. Hal yang benar-benar kamu percayai tidak muncul saat kamu bertanya “apa asumsiku?”. Pakai pancingan yang lebih menyamping:') +
        ul('Kalau ada orang baru di tim, apa yang akan kamu lupa beri tahu?',
          'Apa yang harus benar supaya kode ini masuk akal?',
          'Apa yang selalu sama di data uji, tetapi belum tentu sama di dunia nyata?',
          'Kata apa yang kamu pakai tanpa pernah menjelaskannya: aktif, selesai, hari, pelanggan?') +
        p('Pertanyaan ketiga sangat produktif. Data uji dibuat oleh orang yang memegang keyakinan yang sama, sehingga ia jarang membantah. Semua sepeda di data ujimu dikembalikan sore hari, karena kamu tidak pernah membayangkan yang lain.') },
      { id: 'kosong', title: 'Kolom kosong bukan aib', body:
        p('Setelah selesai, beberapa baris akan tetap kosong. Tidak apa-apa. Kamu tidak harus membuktikan semuanya malam ini. Yang berubah adalah statusnya. Tadi ia pengetahuan umum yang tidak terlihat. Sekarang ia utang yang tercatat.',
          'Beri tanda pada yang akibatnya besar kalau ternyata keliru, dan tulis kapan akan diperiksa. Pada contoh sewa sepeda, “jam di semua pos sama” layak diutamakan setelah kamu memeriksa 14 sewa yang melewati tengah malam tadi, karena ia juga bisa menjelaskan tagihan yang meleset satu jam. “Satu orang satu sepeda” boleh menunggu.') },
      { id: 'batas', title: 'Jangan dijadikan ritual harian', body:
        p('Meragukan setiap baris setiap hari akan membuatmu berhenti bekerja. Bug yang penyebabnya sudah terlihat juga tidak butuh kertas ini. Perbaiki saja. Simpan daftarnya untuk saat kamu sudah dua kali melewati tempat yang sama.',
          'Ada satu pemakaian lain yang murah: sebelum memindahkan sesuatu yang sudah lama berjalan, tulis lima keyakinan tentangnya. Pindahan adalah saat ketika anggapan lama bertemu keadaan baru.') },
      { id: 'coba', title: 'Mulai dari satu bagian', body:
        ol('Pilih satu bagian aplikasi yang selalu kamu anggap benar.',
          'Tulis alasannya dalam satu kalimat.',
          'Kalau alasannya tidak menyebut pengujian, uji sekali dengan data nyata.',
          'Ceritakan bagian itu kepada orang yang tidak menulis kode, dan dengarkan pertanyaan pertamanya.') +
        p('Langkah terakhir sering menghasilkan baris baru di kolom kiri, sesuatu yang tidak akan kamu temukan sendirian. Tulis pertanyaannya persis seperti yang diucapkan. Kalau kamu tidak bisa menjawabnya tanpa membuka komputer, kamu baru saja mendapat keyakinan paling berharga di daftar itu.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w24-32-kolom-kanan-yang-kosong',
    title: 'Kolom Kanan yang Kosong dan Bisikan “Besok Saja”',
    excerpt: 'Bugnya sudah beres, badanmu lelah, dan ada satu keyakinan yang belum punya bukti. Menundanya boleh. Yang perlu dijaga adalah supaya ia tidak hilang malam ini.',
    tags: ['Asumsi', 'Kebiasaan'],
    lead: 'Dua baris pertama sudah terisi. Di baris ketiga kamu menulis, “Semua cabang memakai jam yang sama.” Pulpenmu bergeser ke kolom kanan, lalu berhenti. Kamu menguap.',
    sections: [
      { id: 'malam', title: 'Malam setelah masalahnya selesai', body:
        p('Hari itu panjang. Aplikasi pemesanan ruang karaoke akhirnya berhenti memberi tagihan yang keliru, dan pemilik cabang yang mengeluh sudah puas. Kamu menulis daftar kecil untuk merapikan isi kepala. Daftar itu berjalan lancar sampai bertemu satu pertanyaan yang jawabannya tidak kamu tahu.',
          'Pilihannya terasa mudah. Tidak ada yang sedang rusak. Tidak ada yang menunggu. Kamu bisa menutup buku, mematikan lampu, dan membereskannya besok dengan kepala segar. Itu masuk akal, dan sering kali memang tepat.') },
      { id: 'besok', title: 'Apa yang biasanya terjadi pada “besok”', body:
        p('Besok datang membawa tiketnya sendiri. Rasa penasaran tadi malam sudah menguap, dan baris ketiga itu tidak tertulis di tempat mana pun yang akan kamu buka saat bekerja. Bukunya ada di rumah. Tiketnya sudah tertutup.',
          'Berbeda dengan bug yang ramai, keyakinan kosong tidak mengeluh. Ia diam sampai keadaan yang membantahnya datang. Pada contoh ini: perusahaan karaoke itu membuka cabang di Makassar, satu jam lebih awal dari Jakarta. Promo siang yang seharusnya mulai pukul dua belas baru aktif pukul satu.') +
        story('Riwayat satu kolom kosong', 'Selama ini tidak ada yang salah mengambil keputusan. Hanya ada yang tidak tercatat.',
          { at: 'Malam ini', title: 'Ditulis di buku', text: '“Semua cabang memakai jam yang sama.” Buktinya kosong.' },
          { at: 'Besok', title: 'Tiket baru', text: 'Bukunya tertinggal di rumah.', mood: 'down' },
          { at: 'Bulan depan', title: 'Cabang baru dibuka', text: 'Di zona waktu yang berbeda.', tag: 'keadaan berubah' },
          { at: 'Seminggu lagi', title: 'Keluhan masuk', text: 'Promonya telat satu jam. Pencarian dimulai dari nol.', mood: 'down' }) },
      { id: 'tanda', title: 'Kosong yang mana yang tidak boleh menunggu', body:
        p('Tidak semua kolom kosong sama gawatnya. Tiga pertanyaan cukup untuk memilahnya dalam semenit:') +
        table(['Pertanyaan', 'Kalau jawabannya ya'],
          ['Bug yang baru selesai bersaudara dengan ini?', 'Kemungkinan salahnya lebih tinggi. Periksa besok pagi.'],
          ['Menyentuh uang, jadwal, atau akses orang?', 'Beri tanggal dan nama.'],
          ['Ada perubahan yang sudah direncanakan di sekitarnya?', 'Periksa sebelum perubahan itu berjalan.']) +
        p('Baris tentang jam cabang menjawab ya untuk ketiganya. Bug yang baru saja kamu bereskan juga soal jam. Itu petunjuk yang kuat bahwa anggapan serupa ada di tempat lain.') },
      { id: 'menit', title: 'Yang cukup dilakukan sebelum tidur', body:
        p('Kamu tidak perlu menyalakan laptop lagi. Tujuannya cuma satu: memindahkan kolom kosong itu dari ingatan ke tempat yang akan kamu temui besok.') +
        ol(b('Foto kertasnya.') + ' Kirim ke dirimu sendiri di aplikasi yang kamu buka saat bekerja.',
          b('Tambahkan satu kalimat cara mengeceknya.') + ' “Lihat daftar cabang, cari yang kotanya di luar Jawa dan Sumatra.”',
          b('Tulis akibatnya kalau salah.') + ' “Promo dan jam tutup bisa bergeser satu jam.”',
          b('Pasang waktu.') + ' Pukul sembilan, sebelum membuka tiket pertama.') +
        quote('Contoh pesan untuk diri sendiri: “Cek pagi: semua cabang satu zona waktu? Buka daftar kota. Kalau tidak, promo siang bisa telat. Lima menit saja.”') +
        p('Kalimat “lima menit saja” menolongmu di pagi hari. Tugas yang ukurannya tidak jelas akan digeser oleh tugas yang ukurannya jelas.') },
      { id: 'pagi', title: 'Paginya', body:
        p('Buka daftar cabang. Ada tiga kemungkinan hasil, dan ketiganya baik. Kalau semuanya satu zona, tulis buktinya beserta tanggalnya, karena jawaban itu bisa kedaluwarsa. Kalau ada yang berbeda, kamu menemukan bug sebelum pelanggan. Kalau ternyata pemeriksaannya butuh lebih dari lima menit, buat tiket dan masukkan ke antrean seperti pekerjaan lain.',
          'Pilihan yang keempat, membiarkannya karena sibuk, juga boleh diambil secara sadar. Tulis “belum diperiksa, risikonya kuterima sampai ada cabang baru”. Kalimat itu mengubah kelupaan menjadi keputusan, dan orang lain bisa membacanya.') },
      { id: 'istirahat', title: 'Istirahat tetap keputusan yang benar', body:
        p('Memeriksa anggapan penting dengan kepala yang sudah penat menghasilkan centang palsu, persis masalah yang baru saja kamu bereskan. Jadi matikan lampunya tanpa rasa bersalah.',
          'Yang membedakan penundaan yang sehat dari penundaan yang mahal hanyalah jejaknya. Kalau besok pagi ada sesuatu yang akan mengingatkanmu tanpa mengandalkan ingatan, kamu boleh tidur nyenyak.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w24-33-asumsi-yang-ditulis-bisa-diuji',
    title: 'Asumsi Baru Bisa Diuji Setelah Ia Punya Kalimat',
    excerpt: 'Selama di kepala, asumsi terasa seperti pengetahuan umum. Begitu ditulis di sebelah kolom bukti, ia berubah menjadi sesuatu yang bisa ditunjuk, dibantah, atau ditagih.',
    tags: ['Asumsi', 'Berpikir'],
    lead: 'Coba perhatikan lantai di bawah kursimu. Sejak duduk tadi kamu mempercayainya sepenuhnya, dan baru sekarang kamu memikirkannya. Asumsi bekerja seperti itu: menopang banyak hal, dan tidak terasa sampai ada yang menyebutnya.',
    sections: [
      { id: 'rasa', title: 'Tidak ada rasa khusus untuk asumsi', body:
        p('Kesalahan biasa punya sinyal. Kamu ragu, kamu bingung, kamu merasa ada yang ganjil. Asumsi tidak mengirim sinyal apa pun. Dari dalam, “semua siswa punya wali” dan “dua tambah dua sama dengan empat” terasa persis sama kokohnya.',
          'Itulah sebabnya nasihat “jangan berasumsi” tidak menolong. Kamu tidak bisa berhenti melakukan sesuatu yang tidak kamu sadari sedang kamu lakukan. Yang bisa dilakukan adalah membuatnya terlihat, dan cara paling murah untuk itu adalah menulis.') },
      { id: 'bentuk', title: 'Apa yang berubah ketika ditulis', body:
        p('Menulis memaksa sebuah gagasan memilih kata. Pilihan kata itulah yang membuatnya bisa diperiksa. Ambil aplikasi sekolah yang mengirim rapor ke wali murid. Di kepala, anggapannya kabur: “datanya kan ada”. Di kertas ia harus menjadi salah satu dari ini:') +
        vs('Dari kabur menjadi bisa diuji', 'Di kepala', 'Di kertas',
          ['“Datanya kan ada”', 'Setiap siswa punya tepat satu wali'],
          ['“Emailnya jalan”', 'Setiap wali punya alamat yang masih aktif'],
          ['“Nilainya sudah masuk”', 'Semua nilai diisi sebelum tanggal 20'],
          ['“Kelasnya jelas”', 'Siswa tidak pindah kelas di tengah semester']) +
        p('Baca kolom kanan sekali lagi. Hampir pasti ada yang membuatmu berkata, “hmm, belum tentu.” Reaksi itu tidak mungkin muncul dari kolom kiri, karena di sana tidak ada yang bisa dibantah.') },
      { id: 'tingkat', title: 'Bukti punya tingkatan', body:
        p('Kolom di sebelahnya jangan diisi dengan “ya” atau “tidak”. Tulis jenis buktinya. Dari yang paling kuat sampai yang paling lemah:') +
        dots('Seberapa kuat buktinya', 'Urutan kasar untuk membandingkan, tanpa pengukuran.',
          ['Dicegah oleh sistem', 5, 'Basis data menolak data yang melanggar.'],
          ['Dihitung dari data nyata', 4, 'Benar per hari ini, bisa berubah besok.'],
          ['Dicoba dengan data uji', 3, 'Benar untuk keadaan yang terpikir.'],
          ['Tertulis di dokumen', 2, 'Benar pada saat ditulis.'],
          ['“Memang begitu”', 1, 'Belum ada yang memeriksa.']) +
        p('Tingkatan ini membantu menentukan langkah berikutnya. Anggapan penting yang buktinya lemah bisa dinaikkan. Kalau setiap siswa memang harus punya wali, buat sistem menolak penyimpanan tanpa wali. Anggapan itu tidak perlu dipercaya lagi, karena sudah dijaga.') },
      { id: 'utang', title: 'Kosong sebagai utang yang tercatat', body:
        p('Kamu tidak harus melunasi semua kolom kosong. Utang yang tercatat jauh lebih aman daripada utang yang tidak diketahui. Kamu tahu jumlahnya, tahu kepada siapa, dan bisa memilih mana yang dibayar dulu.',
          'Perbedaannya terasa saat masalah datang. Tim yang punya daftar akan membuka baris yang kosong lebih dulu. Tim tanpa daftar mencari ke segala arah, dan orang yang paling yakin menjadi penunjuk jalan.') },
      { id: 'lain', title: 'Panitia pernikahan sudah lama melakukannya', body:
        p('Tanyakan pada orang yang pernah mengurus hajatan di luar ruangan. Mereka punya daftar yang isinya anggapan: tidak hujan, listrik kuat menanggung pengeras suara, tamu memarkir di lapangan sebelah, juru masak datang pukul empat. Di sebelah tiap baris ada nama orang yang sudah memastikannya, atau rencana cadangan kalau ternyata meleset.',
          'Mereka tidak lebih penakut daripada programmer. Mereka hanya tahu bahwa acaranya sekali, dan tidak ada tombol kembali. Dari daftar itu kamu bisa meminjam satu kebiasaan: untuk anggapan yang tidak bisa dibuktikan, tulis apa yang akan dilakukan kalau ia salah.') },
      { id: 'batas', title: 'Di mana cara ini berhenti menolong', body:
        p('Menulis hanya menangkap anggapan yang bisa kamu pikirkan. Yang paling dalam biasanya tetap lolos, dan baru terlihat ketika orang dari luar bertanya. Karena itu daftar yang dibaca bersama lebih berharga daripada daftar yang disimpan sendiri.',
          'Daftar juga menua. Baris yang terbukti tahun lalu bisa berubah setelah aplikasinya dipakai di tempat baru. Tulis tanggal di sebelah buktinya. Anggapan tanpa tanggal lama-lama kembali menjadi “memang begitu”, hanya saja kali ini dengan tulisan yang rapi.',
          'Dan jangan menulis semuanya. Sepuluh anggapan yang akibatnya nyata akan dibaca orang. Seratus anggapan akan disimpan dalam folder dan tidak pernah dibuka. Pilih yang kalau salah akan membuat seseorang menelepon.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w24-34-mitos-programmer-harus-ragukan-semua',
    title: 'Mitos: Programmer yang Baik Meragukan Semuanya',
    excerpt: 'Curiga pada setiap baris terdengar teliti, dan pekerjaannya tidak pernah selesai. Yang lebih berguna adalah tahu kapan mulai ragu, dan pada bagian mana.',
    tags: ['Fokus', 'Mitos'],
    lead: 'Setelah tertipu satu anggapan yang salah, wajar kalau kamu bersumpah tidak akan percaya apa pun lagi. Sumpah itu biasanya bertahan sampai sekitar pukul sebelas pagi berikutnya.',
    sections: [
      { id: 'mulia', title: 'Kenapa terdengar mulia', body:
        p('Keraguan sering disamakan dengan ketelitian. Orang yang bertanya “sudah dipastikan?” tampak lebih serius daripada orang yang langsung bekerja. Cerita tentang bug yang mahal juga hampir selalu berisi satu orang yang terlalu percaya, sehingga pelajaran yang diambil adalah: jangan percaya.',
          'Ada benarnya. Sebagian besar bug yang sulit memang hidup di balik kepercayaan. Yang luput dari cerita itu adalah ribuan kepercayaan lain pada hari yang sama yang ternyata baik-baik saja.') },
      { id: 'bersandar', title: 'Kamu berdiri di atas banyak kepercayaan', body:
        p('Untuk menampilkan satu daftar jadwal kereta, kamu mempercayai sistem operasi, bahasa pemrograman, jaringan, peramban, dan belasan pustaka yang tidak pernah kamu baca isinya. Kalau semuanya harus dibuktikan dulu, tidak akan ada jadwal yang tampil.') +
        stack('Yang kamu percaya saat menampilkan jadwal', 'Semakin ke bawah, semakin banyak orang lain yang sudah ikut mengujinya.',
          { name: 'Kode yang kutulis kemarin', does: 'Baru dicoba olehku.', without: 'jadwalnya tidak pernah tampil' },
          { name: 'Kode tim', does: 'Dipakai setiap hari, dites sebagian.', without: 'semuanya ditulis ulang' },
          { name: 'Pustaka populer', does: 'Dipakai banyak aplikasi lain.', without: 'kamu menulis pengolah tanggal sendiri' },
          { name: 'Bahasa dan sistem operasi', does: 'Diuji oleh sangat banyak orang.', without: 'tidak ada yang bisa berjalan' }) +
        p('Susunan ini memberi petunjuk ke mana keraguan pertama layak diarahkan. Bug lebih mungkin berada di lapisan atas, yang baru dicoba sedikit orang. Menuduh sistem operasi di menit kesepuluh memang pernah benar bagi seseorang. Peluangnya tidak berpihak kepadamu.') },
      { id: 'biaya', title: 'Harga dari curiga setiap hari', body:
        ul(b('Waktu.') + ' Memeriksa ulang lima puluh hal yang benar memakan jatah untuk satu hal yang salah.',
          b('Kepekaan.') + ' Kalau semuanya dicurigai sama besar, tidak ada yang menonjol. Alarm yang berbunyi terus akhirnya tidak didengar.',
          b('Hubungan.') + ' Rekan yang setiap ucapannya dimintai bukti akan berhenti bercerita, dan kamu kehilangan sumber informasi terbaikmu.',
          b('Keberanian.') + ' Orang yang ragu pada segalanya sulit merilis apa pun. Selalu ada satu pemeriksaan lagi.') },
      { id: 'kapan', title: 'Tahu kapan harus mulai ragu', body:
        p('Pegangan yang lebih berguna adalah kepercayaan yang punya pemicu. Kamu bekerja dengan percaya, lalu beralih ke curiga ketika tanda tertentu muncul:') +
        table(['Tanda', 'Yang mulai diragukan'],
          ['Semua bagian sudah dicentang, bugnya masih ada', 'Centang yang tidak punya angka'],
          ['Kamu sudah dua kali berputar di tempat yang sama', 'Cara mempersempitnya'],
          ['Dua sumber tepercaya saling bertentangan', 'Anggapan yang menghubungkan keduanya'],
          ['Sesuatu baru dipindah atau diganti versinya', 'Hal yang dulu selalu benar di tempat lama'],
          ['Akibatnya tidak bisa dibatalkan', 'Semua anggapan di jalur itu, sebelum mulai']) +
        p('Baris terakhir berbeda dari yang lain. Untuk menghapus data, memindahkan uang, atau mengirim pesan ke ribuan orang, keraguan pantas datang lebih dulu. Kamu tidak punya kesempatan kedua untuk menunggu gejalanya.') },
      { id: 'arah', title: 'Lalu ke mana mengarahkannya', body:
        quad('Mengatur jatah keraguan', 'Kotak yang disorot mendapat perhatian lebih dulu.', ['Buktinya kuat', 'Buktinya lemah'], ['Akibat besar', 'Akibat kecil'],
          [['Percaya, pasang penjaga', 'Sistem yang mengawasi untukmu.'], ['Periksa sekarang', 'Penting dan belum ada yang tahu.'], ['Lupakan saja', 'Pakai tenagamu di tempat lain.'], ['Biarkan dulu', 'Lihat lagi kalau ada gejala.']], 1) +
        p('Pada aplikasi jadwal kereta, “kereta malam tiba di tanggal berikutnya” berada di kotak kanan atas kalau belum pernah dicoba. “Warna tulisan jadwal terbaca” mungkin di kanan bawah. Keduanya belum dibuktikan. Hanya satu yang bisa membuat orang ketinggalan kereta.') },
      { id: 'benar', title: 'Kapan meragukan semuanya memang tepat', body:
        p('Ada pekerjaan yang meminta keraguan menyeluruh: perangkat medis, keamanan, sistem yang menggerakkan benda berat. Di sana, pemeriksaan berlapis adalah bagian dari pekerjaan, dengan waktu dan orang yang memang disediakan untuk itu. Keraguannya punya prosedur, tidak bergantung pada suasana hati satu orang.',
          'Untuk pekerjaan sehari-hari, izinkan dirimu percaya. Kepercayaan yang bisa ditarik kembali tidak berbahaya. Kamu hanya perlu mengenali saat kenyataan mulai mengetuk, dan mau membukakan pintunya pada ketukan pertama.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w24-35-lima-asumsi-dalam-sepuluh-menit',
    title: 'Menggali Lima Asumsi dalam Sepuluh Menit',
    excerpt: 'Lima pertanyaan pancingan, dua kolom, dan satu pengujian. Dikerjakan dari awal sampai akhir pada fitur pemesanan lapangan futsal, supaya bisa langsung kamu tiru.',
    tags: ['Asumsi', 'Metode'],
    lead: 'Pasang pengatur waktu sepuluh menit. Kamu akan menulis lima hal yang kamu percayai tentang fitur yang sedang dikerjakan, lalu menguji satu di antaranya. Batas waktunya sengaja pendek supaya kamu tidak sempat merapikan jawaban.',
    sections: [
      { id: 'pancing', title: 'Lima pertanyaan pancingan', body:
        p('Kertas kosong dengan judul “asumsiku” hampir pasti tetap kosong. Pertanyaan berikut memancing lima jenis anggapan yang sering menyembunyikan bug:') +
        ol(b('Jam dan tanggalnya milik siapa?') + ' Perangkat, server, atau tempat kejadiannya.',
          b('Mungkinkah nilainya kosong?') + ' Termasuk data lama yang dibuat sebelum kolomnya ada.',
          b('Mungkinkah datanya datang dua kali?') + ' Tombol ditekan ulang, sinyal putus, kiriman diulang.',
          b('Apakah urutannya dijamin?') + ' Yang dikirim lebih dulu belum tentu tiba lebih dulu.',
          b('Apakah semua pengguna berada di tempat yang sama?') + ' Kota, bahasa, mata uang, peran.') },
      { id: 'contoh', title: 'Contoh: memesan lapangan futsal', body:
        p('Fiturnya sederhana. Orang memilih lapangan dan jam, membayar uang muka, lalu slotnya terkunci. Menit pertama sampai keenam dipakai untuk mengisi kedua kolom. Tulis cepat, jangan menimbang.') +
        table(['Kuyakini', 'Buktinya'],
          ['Jam pesanan memakai jam tempat lapangan', 'Dicoba dengan ponsel yang jamnya digeser'],
          ['Setiap pesanan punya nomor telepon', '(kosong)'],
          ['Pembayaran diberitahukan sekali saja', '(kosong)'],
          ['Pemberitahuan lunas tiba sebelum batas waktu', '“Biasanya cepat”'],
          ['Semua lapangan buka pukul 08.00 sampai 23.00', 'Dari obrolan dengan satu pemilik']) +
        p('Perhatikan jawaban yang jujur di baris keempat dan kelima. “Biasanya cepat” ditulis apa adanya. Kalau kamu mengubahnya menjadi “sudah dicek”, latihan ini kehilangan gunanya.') },
      { id: 'pilih', title: 'Memilih satu yang diuji', body:
        p('Tersisa sekitar empat menit, dan ada empat baris tanpa bukti yang kuat. Pilih dengan dua pertanyaan: kalau ini salah, siapa yang dirugikan? Dan bisakah kuuji dalam beberapa menit?') +
        table(['Keyakinan', 'Kalau salah', 'Cara menguji'],
          ['Nomor telepon selalu ada', 'Pengingat tidak terkirim', 'Hitung yang kosong, 1 menit'],
          [b('Pemberitahuan sekali saja'), b('Pesanan atau uang tercatat dobel'), b('Kirim ulang pesan yang sama, 3 menit')],
          ['Lunas tiba tepat waktu', 'Slot dilepas padahal sudah dibayar', 'Butuh catatan sebulan'],
          ['Jam buka seragam', 'Slot yang tidak ada bisa dipesan', 'Tanya semua pemilik']) +
        p('Baris kedua terpilih: akibatnya menyentuh uang, dan ujinya singkat. Banyak layanan pembayaran memang mengirim ulang pemberitahuan kalau balasan dari server kita terlambat, jadi kemungkinan ini nyata.') },
      { id: 'uji', title: 'Menguji dan menulis hasilnya', body:
        p('Di lingkungan uji, kirim pemberitahuan lunas yang persis sama dua kali. Tulis dulu dugaanmu: satu pesanan, satu catatan pembayaran. Lalu lihat.') +
        pre('Dugaan : 1 pesanan, 1 pembayaran\nHasil  : 1 pesanan, 2 pembayaran\nArtinya: laporan uang muka bisa tercatat dobel') +
        p('Dalam sepuluh menit, sebuah keyakinan yang tidak pernah ditanyakan berubah menjadi temuan yang punya contoh. Perbaikannya, misalnya dengan menolak nomor transaksi yang sudah pernah dicatat, bisa dikerjakan sesudahnya sebagai tugas biasa.',
          'Seandainya hasilnya sesuai dugaan, isi kolom buktinya beserta tanggal. Itu juga hasil. Lain kali ada laporan uang muka yang aneh, kamu punya satu tempat yang bisa dicoret dengan alasan.') },
      { id: 'sisa', title: 'Nasib empat baris lainnya', body:
        story('Yang belum terbukti tetap punya tempat', 'Kertas dibuang boleh, isinya jangan.',
          { at: 'Hari ini', title: 'Nomor telepon', text: 'Satu perintah hitung. Kerjakan sambil menunggu hal lain.', mood: 'up' },
          { at: 'Pekan ini', title: 'Jam buka', text: 'Kirim satu pertanyaan ke semua pemilik lapangan.' },
          { at: 'Dijadwalkan', title: 'Lunas terlambat', text: 'Mulai mencatat jaraknya sekarang, baca hasilnya nanti.', tag: 'butuh data' }) +
        p('Kalau sebuah baris tidak layak dijadwalkan sekalipun, tulis bahwa kamu menerimanya. “Kami menganggap jam bukanya sama, berlaku sampai ada lapangan ke-10.” Anggapan yang ditulis dengan batas seperti itu akan mudah ditinjau lagi.') },
      { id: 'kapan', title: 'Kapan memakainya', body:
        checks('Sepuluh menit, dari awal sampai akhir',
          'Menit 0–6: lima baris terisi, tanpa menyunting',
          'Kolom bukti ditulis apa adanya, termasuk “biasanya”',
          'Menit 6–7: satu baris dipilih karena akibatnya besar dan ujinya singkat',
          'Dugaan ditulis sebelum menguji',
          'Menit 7–10: diuji, hasilnya dicatat bertanggal',
          'Sisanya punya jadwal atau diterima dengan sadar') +
        p('Waktu terbaik adalah sesaat sebelum mengirim perubahan untuk ditinjau, ketika kamu masih ingat semuanya dan masih murah untuk berbelok. Untuk perubahan teks atau warna, lewati saja. Kalau kamu bekerja berdua, isi kertasnya sendiri-sendiri lalu bandingkan. Baris yang hanya muncul di salah satu kertas biasanya yang paling menarik.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w24-36-apa-yang-kamu-yakini-hari-ini',
    title: 'Apa yang Kamu Yakini Hari Ini, dan Dari Mana Asalnya?',
    excerpt: 'Pilih satu hal tentang pekerjaanmu yang terasa jelas benar tetapi belum pernah kamu periksa sendiri. Telusuri asalnya, harganya, lalu putuskan satu langkah.',
    tags: ['Refleksi', 'Asumsi'],
    lead: 'Setiap orang bekerja sambil membawa beberapa keyakinan yang belum pernah diperiksa. Tidak ada yang perlu disembunyikan. Pertanyaannya hanya satu: yang mana punyamu?',
    sections: [
      { id: 'tulis', title: 'Tulis satu kalimat', body:
        p('Pikirkan satu hal tentang aplikasi atau pekerjaanmu yang kamu anggap benar, dan yang belum pernah kamu lihat sendiri buktinya. Kalau sulit, selesaikan salah satu kalimat ini:') +
        ul('“Kalau ada yang rusak semalam, kita pasti tahu karena...”',
          '“Data kita aman, soalnya...”',
          '“Pengguna tidak pernah melakukan itu, karena...”',
          '“Bagian itu yang mengurus adalah...”') +
        p('Tulis jawabannya sebagai kalimat lengkap. Lalu lihat kata setelah “karena” atau “soalnya”. Di sanalah alasanmu tinggal, dan dari sana kita mulai.') },
      { id: 'asal', title: 'Dari mana asalnya?', body:
        table(['Asal keyakinanmu', 'Yang perlu dicek'],
          ['Pernah kuperiksa sendiri, dulu', 'Apa yang berubah sejak saat itu?'],
          ['Diberi tahu orang yang kupercaya', 'Ia memeriksanya, atau juga diberi tahu?'],
          ['Tertulis di dokumen', 'Kapan terakhir diperbarui?'],
          ['Belum pernah ada keluhan', 'Lewat jalan apa keluhan bisa sampai kepadaku?'],
          ['Tidak ingat', 'Inilah calon terbaik untuk diperiksa']) +
        p('Baris kedua sering membuka rantai yang lucu. Kamu tahu dari rekan, rekanmu tahu dari pendahulunya, dan pendahulunya menyimpulkan sendiri. Semua orang di rantai itu jujur. Tidak ada satu pun yang pernah melihatnya.') },
      { id: 'bersandar', title: 'Apa saja yang bersandar padanya?', body:
        p('Sekarang bayangkan keyakinan itu keliru. Bukan supaya cemas, cukup untuk tahu ukurannya. Contohnya, banyak orang yakin cadangan datanya berjalan setiap malam.') +
        iceberg('“Cadangan datanya kan jalan”', 'Satu keyakinan, dan hal-hal yang diam-diam bertumpu di atasnya.', 'Ada proses bernama cadangan',
          'Berkasnya benar-benar terbentuk', 'Isinya lengkap dan bisa dibuka', 'Ada yang tahu cara memulihkannya', 'Ada yang diberi tahu kalau gagal') +
        p('Tulis dua atau tiga hal yang akan terganggu kalau keyakinanmu runtuh. Kalau daftarnya pendek dan akibatnya ringan, kamu boleh memilih keyakinan lain. Kalau kamu menulis nama orang, atau kata “uang”, jangan ganti. Yang ini.') },
      { id: 'enggan', title: 'Kenapa belum pernah kamu periksa?', body:
        p('Jawab dengan jujur, karena jawabannya menentukan langkah berikutnya.') +
        vs('Alasan dan jalan keluarnya', 'Alasannya', 'Langkah kecilnya',
          ['Tidak pernah terpikir', 'Periksa hari ini, mumpung ingat'],
          ['Tidak tahu caranya', 'Tanya siapa yang tahu, itu saja dulu'],
          ['Takut hasilnya buruk', 'Periksa bersama seorang rekan'],
          ['Merasa itu urusan orang lain', 'Kirim pertanyaan ke pemiliknya'],
          ['Terlalu besar', 'Uji satu potong: satu berkas, satu pengguna']) +
        p('Alasan ketiga lebih umum daripada yang diakui orang. Selama tidak dilihat, masalahnya belum ada, begitu rasanya. Padahal hasil buruk yang kamu temukan pada hari yang tenang jauh lebih mudah ditangani daripada yang ditemukan pelangganmu pada hari yang sibuk.') },
      { id: 'langkah', title: 'Satu pemeriksaan kecil', body:
        p('Rancang pemeriksaan yang bisa selesai sebelum kamu berpindah pekerjaan. Tulis dalam tiga baris:') +
        quote('Aku yakin bahwa [keyakinan].',
          'Kalau itu benar, aku akan melihat [tanda] ketika [tindakan].',
          'Kalau tidak kulihat, orang pertama yang kuberi tahu adalah [nama].') +
        p('Contoh isiannya: “Aku yakin cadangan data jalan tiap malam. Kalau benar, aku akan melihat berkas bertanggal kemarin yang ukurannya wajar ketika membuka tempat penyimpanannya. Kalau tidak, aku memberi tahu ketua tim.” Pemeriksaan ini belum membuktikan bahwa cadangannya bisa dipulihkan. Ia tetap jauh lebih baik daripada tidak melihat sama sekali.') },
      { id: 'sesudah', title: 'Setelah kamu melihat hasilnya', body:
        p('Kalau keyakinanmu benar, tulis buktinya beserta tanggal hari ini. Rasakan bedanya antara “yakin” tadi pagi dan “tahu” sekarang. Keduanya memakai kata yang mirip, tetapi hanya satu yang bisa kamu tunjukkan kepada orang lain.',
          'Kalau ternyata keliru, jangan buru-buru mencari siapa yang salah. Kamu baru saja menemukannya sebelum ia menemukanmu.') +
        checks('Catatan refleksimu',
          'Satu keyakinan, ditulis sebagai kalimat lengkap',
          'Asal keyakinan itu',
          'Dua atau tiga hal yang bersandar padanya',
          'Alasan jujur kenapa belum pernah kuperiksa',
          'Satu pemeriksaan yang bisa selesai hari ini') +
        p('Simpan kertasnya, dan bulan depan lakukan lagi dengan satu keyakinan lain. Kamu tidak akan pernah menghabiskan daftarnya, dan memang tidak perlu. Satu yang diperiksa pada waktu yang tepat sudah bisa mengubah sebuah hari buruk menjadi hari biasa.') },
    ],
  },
];
