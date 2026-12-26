import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, anatomy, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w25-01-bug-lama-lewat-pintu-lain',
    title: 'Bug Lama Mengetuk Lagi, Kali Ini Lewat Pintu Lain',
    excerpt: 'Tiketnya sudah ditutup, orangnya sudah berterima kasih, lalu keluhan yang sama datang dari tempat lain. Cara membaca kepulangan sebuah bug.',
    tags: ['Debugging', 'Akar masalah'],
    lead: 'Dapur katering menelepon: porsi hari ini kurang satu. Kamu mengenal kalimat itu. Tiga minggu lalu bunyinya persis sama, dan kamu ingat betul bagaimana rasanya menutup tiketnya.',
    sections: [
      { id: 'telepon', title: 'Keluhan yang sudah punya sejarah', body:
        p('Bayangkan kamu merawat aplikasi langganan makan siang. Setiap pagi dapur mencetak daftar porsi, lalu memasak sesuai jumlahnya. Tiga minggu lalu daftar itu kurang satu orang. Setelah dicari, ternyata pelanggan yang mengganti alamat pada malam hari hilang dari daftar pagi. Kamu menambahkan satu langkah: setiap kali alamat berubah, daftar dapur dibuat ulang. Beres.',
          'Hari ini daftarnya kurang satu lagi. Pelanggan yang hilang tidak mengganti alamat. Ia mengganti menu, dari ayam ke ikan, pukul sembilan malam.',
          'Reaksi pertama biasanya campuran antara kesal dan malu. Ada juga harapan kecil bahwa ini bug lain yang kebetulan mirip. Harapan itu wajar, dan ia mahal, karena bisa membuatmu memulai penyelidikan dari nol padahal separuh jawabannya sudah ada di tiket lama.') },
      { id: 'dua-cerita', title: 'Dua kejadian, satu penyebab', body:
        p('Letakkan kedua kejadian berjajar, lalu lihat apa yang sebenarnya kamu lakukan pada kejadian pertama.') +
        story('Perjalanan satu bug', 'Yang berubah hanya pemicunya. Daftar dapur tetap salinan yang dibuat pukul delapan malam.',
          { at: 'Awal', title: 'Alamat diganti pukul 21.00', text: 'Pelanggan hilang dari daftar pagi. Dapur kurang satu porsi.', mood: 'down' },
          { at: 'Hari itu', title: 'Satu langkah ditambahkan', text: 'Ganti alamat memicu pembuatan ulang daftar.', tag: 'tiket ditutup', mood: 'up' },
          { at: 'Tiga minggu', title: 'Tidak ada keluhan', text: 'Tidak ada yang mengganti menu setelah pukul delapan. Semua terlihat sembuh.' },
          { at: 'Pagi ini', title: 'Menu diganti pukul 21.00', text: 'Pelanggan lain hilang dengan cara yang sama.', tag: 'kembali', mood: 'down' }) +
        p('Daftar dapur disalin sekali pada pukul delapan malam. Segala perubahan setelah jam itu berpotensi merusaknya: alamat, menu, jumlah porsi, jeda langganan. Kamu menutup satu pintu, sementara ruangannya punya empat.',
          'Jadi perbaikan pertama tidak salah. Ia menjawab pemicu yang terlihat. Keadaan yang membuat pemicu itu berbahaya masih berdiri di tempatnya.') },
      { id: 'jeda', title: 'Sepi belum tentu sembuh', body:
        p('Jeda tiga minggu terasa seperti bukti. Kalau perbaikannya buruk, bukankah keluhannya datang besok? Belum tentu. Lamanya jeda ditentukan oleh seberapa sering keadaan pemicunya terjadi. Bug pada tanggal 31 bisa tidur berbulan-bulan. Bug pada pelanggan yang mengganti menu larut malam menunggu sampai ada yang melakukannya.',
          'Pertanyaan yang lebih berguna adalah: ' + b('selama masa sepi itu, apakah keadaan yang berbahaya pernah muncul?') + ' Kalau tidak pernah, kamu baru membuktikan bahwa tidak ada yang mencoba.') +
        p('Ini juga alasan pengujian ulang pada pelanggan pertama tidak banyak menolong. Ia sudah pindah alamat, dan ia tidak akan pindah lagi malam ini. Kamu menunggu hujan di musim kemarau, lalu menyimpulkan atapnya baik.') },
      { id: 'baca', title: 'Yang perlu dibuka lebih dulu', body:
        p('Sebelum menyentuh kode, kembali ke tiket lama. Di sana tersimpan hal-hal yang sekarang berharga dan besok mungkin sudah kamu lupakan:') +
        ul(b('Kejadian aslinya.') + ' Siapa, jam berapa, langkah apa, data yang mana.',
          b('Perubahan yang dibuat.') + ' Satu baris atau sepuluh berkas, dan bagian mana yang disentuh.',
          b('Bukti selesainya.') + ' Apa yang dicoba sebelum statusnya berubah. Sering kali jawabannya: kasus yang dilaporkan, itu saja.',
          b('Janji yang tersisa.') + ' Tes, pemeriksaan data lama, atau pertanyaan rekan yang dijawab “menyusul”.') +
        p('Untuk katering tadi, tiket lamanya berisi kalimat “daftar dibuat ulang saat alamat berubah”. Membacanya hari ini langsung memancing pertanyaan yang dulu tidak muncul: kalau yang berubah selain alamat bagaimana?') },
      { id: 'arah', title: 'Arah perbaikan yang kedua', body:
        p('Godaan terbesar adalah mengulang gerakan yang sama: menambahkan pembuatan ulang saat menu berubah. Dapur akan tenang lagi, sampai seseorang mengubah jumlah porsi. Setiap putaran memberimu satu tiket hijau dan satu pintu lagi yang belum kamu ketahui.',
          'Pilihan lain adalah mengubah hal yang membuat semua pintu itu berbahaya. Misalnya daftar dihitung dari data langganan saat dapur mencetaknya, atau perubahan setelah pukul delapan berlaku untuk lusa dan pelanggan diberi tahu di layar. Yang kedua bahkan bisa jadi keputusan usaha, tanpa kode rumit. Keduanya lebih mahal daripada satu baris, dan keduanya menutup empat pintu sekaligus.') +
        table(['Pilihan', 'Yang ditutup', 'Yang tersisa'],
          ['Tambah pemicu untuk menu', 'Ganti menu', 'Jumlah porsi, jeda, pemicu baru'],
          ['Hitung saat dicetak', 'Semua perubahan sebelum cetak', 'Perubahan setelah dapur mulai masak'],
          ['Batas pukul delapan', 'Semua perubahan malam', 'Pelanggan harus paham aturannya']) },
      { id: 'jujur', title: 'Kalau ternyata memang bug baru', body:
        p('Gejala yang sama kadang lahir dari sebab yang benar-benar berbeda. Porsi kurang satu juga bisa terjadi karena printer kehabisan kertas di baris terakhir. Karena itu, perlakukan kemiripan sebagai dugaan pertama yang layak diuji, lalu cocokkan dengan data. Bila terbukti berbeda, buat tiket sendiri dan tautkan ke yang lama.',
          'Bila terbukti sama, jangan habiskan energi untuk malu. Bug yang kembali memberimu sesuatu yang tidak kamu punya tiga minggu lalu: contoh kedua. Dengan satu contoh kamu menebak bentuk masalahnya. Dengan dua contoh kamu mulai bisa melihatnya.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w25-02-rasanya-pernah-baca-laporan-ini',
    title: '“Rasanya Aku Pernah Membaca Laporan Ini”',
    excerpt: 'Pesan pengguna berbunyi persis seperti bug yang sudah kamu tutup. Apa yang harus dilakukan pada sepuluh menit pertama, sebelum membantah.',
    tags: ['Debugging', 'Komunikasi'],
    lead: 'Dua penonton berdiri di depan satu kursi bioskop, dan keduanya memegang tiket yang sah. Kamu membaca laporan itu dua kali, karena bulan lalu kamu sudah membereskannya.',
    sections: [
      { id: 'momen', title: 'Detik ketika mulutmu ingin membantah', body:
        p('Pesannya masuk dari petugas studio: kursi F7 terjual dua kali pada pertunjukan pukul tujuh. Kamu ingat bug itu. Dua orang menekan tombol bayar hampir bersamaan di situs web, dan sistem melayani keduanya. Waktu itu kamu memasang kunci: begitu seseorang memilih kursi, kursi itu ditahan beberapa menit.',
          'Rekanmu ikut membaca dari meja sebelah.') +
        chat('Percakapan yang bisa berbelok ke dua arah', 'Baris terakhir menentukan apakah sepuluh menit berikutnya dipakai untuk mencari atau untuk membela diri.',
          { who: 'Petugas studio', text: 'Kursi F7 dobel lagi, dua-duanya sudah bayar.' },
          { who: 'Rekan', text: 'Bukannya itu sudah beres bulan lalu?' },
          { who: 'Kamu', text: 'Sudah. Harusnya tidak mungkin.', me: true }) +
        p('“Harusnya tidak mungkin” terdengar seperti informasi, padahal ia hanya menggambarkan harapanmu. Dua orang yang berdiri di depan kursi F7 sudah membuktikan bahwa itu mungkin.') },
      { id: 'terjadi', title: 'Apa yang sedang kamu lindungi', body:
        p('Di saat seperti ini ada dua hal yang sama-sama ingin kamu jaga: sistemnya dan catatan kerjamu. Laporan baru terasa seperti koreksi terhadap pekerjaan lama, jadi pikiranmu mulai mencari penjelasan yang membebaskan. Mungkin petugasnya salah baca. Mungkin itu tiket kemarin. Mungkin pembelinya mengubah tangkapan layar.',
          'Semua itu bisa diperiksa. Yang berbahaya adalah urutannya. Kalau kamu memulai dari penjelasan yang paling nyaman, kamu akan berhenti begitu menemukan sesuatu yang tampak mendukungnya.') +
        p('Ada satu kemungkinan yang sering terlewat di antara “perbaikannya gagal” dan “pelapornya keliru”: perbaikannya bekerja dengan baik di jalur yang kamu perbaiki, dan kejadian baru lewat jalur lain. Kemungkinan ketiga ini tidak mempermalukan siapa pun, dan pada bug yang datang lagi ia patut dicek paling awal.') },
      { id: 'tanda', title: 'Tanda bahwa kamu sedang mengelak', body:
        ul('Kamu mengetik “sudah diperbaiki kok” sebelum membuka datanya.',
          'Kamu meminta petugas mencoba lagi, berharap keluhannya hilang sendiri.',
          'Kamu membuka tiket lama hanya untuk memastikan warnanya hijau.',
          'Kamu menyebutnya “kasus aneh” padahal baru membaca satu kalimat.') +
        p('Kalau salah satunya sudah terjadi, tidak apa-apa. Cukup sadari, lalu mulai dari langkah pertama di bawah.') +
        p('Ada pula tanda yang lebih halus: kamu mulai menghitung berapa orang yang tahu bahwa kamu yang mengerjakan bug lama itu. Pikiran seperti ini manusiawi. Ia juga menunjukkan bahwa perhatianmu sudah berpindah dari kursi F7 ke dirimu sendiri, dan saatnya dibawa kembali.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        ol(b('Urus orangnya (menit 0 sampai 2).') + ' Dua penonton masih berdiri. Minta petugas memberi kursi pengganti yang setara atau pengembalian uang, sesuai aturan bioskop. Penyelidikanmu tidak boleh menahan mereka.',
          b('Amankan bukti (menit 2 sampai 4).') + ' Catat kedua nomor pesanan, jam bayar, dan cara membelinya. Jangan menghapus atau membatalkan data dulu, sebab baris itulah yang akan bercerita.',
          b('Buka tiket lama (menit 4 sampai 6).') + ' Lewati statusnya. Baca kejadian aslinya, perubahan yang dibuat, dan komentar paling bawah.',
          b('Bandingkan (menit 6 sampai 9).') + ' Cari satu perbedaan yang jelas antara kejadian dulu dan sekarang.',
          b('Kabari (menit 10).') + ' Tulis apa yang sudah diketahui, tanpa menyebut penyebab yang belum terbukti.') +
        p('Pada kursi F7, menit ketujuh memberi hasil. Pesanan pertama dibeli lewat situs. Pesanan kedua dibeli di mesin tiket di lobi. Kunci kursi yang kamu buat bulan lalu hidup di situs, dan mesin itu tidak pernah menanyakannya.') +
        table(['', 'Bulan lalu', 'Hari ini'],
          ['Pembeli pertama', 'Situs', 'Situs'],
          ['Pembeli kedua', 'Situs', 'Mesin lobi'],
          ['Jeda antar pembayaran', 'Hampir bersamaan', 'Beberapa menit'],
          ['Kunci kursi', 'Belum ada', 'Ada, hanya di situs']) },
      { id: 'kabar', title: 'Kalimat untuk grup', body:
        p('Pesan yang baik di titik ini mengakui hubungan dengan bug lama tanpa meloncat ke kesimpulan:') +
        quote('“Kursi dobel terjadi lagi. Perbaikan bulan lalu masih jalan di situs, tetapi satu tiket hari ini dibeli dari mesin lobi. Aku sedang memeriksa apakah mesin memakai kunci yang sama. Sementara itu, penjualan F7 dan kursi yang sedang ditahan di situs dicek manual oleh petugas. Kabar berikutnya pukul 20.00.”') +
        p('Ada fakta, ada dugaan yang diberi nama dugaan, ada penjagaan sementara, dan ada jam. Rekanmu juga mendapat jawaban yang jujur atas pertanyaannya: beres di situs, belum di mesin.') },
      { id: 'beda', title: 'Saat kemiripannya hanya kulit', body:
        p('Kadang tiket lama tidak membantu. Kursi dobel bisa juga terjadi karena petugas memindahkan jadwal film ke studio yang denahnya berbeda. Kalau pembandingannya tidak menemukan jalur yang sama, perlakukan sebagai masalah baru dan jangan memaksa ceritanya cocok.',
          'Sepuluh menit tadi tetap berguna. Penontonnya sudah duduk, datanya aman, dan kamu tahu satu tempat yang tidak perlu dicari lagi.') +
        p('Setelah malam itu lewat, tambahkan satu hal ke tiket: daftar semua tempat orang bisa membeli kursi. Situs, mesin lobi, loket, mungkin juga aplikasi mitra. Daftar itu akan menunjukkan apakah masih ada pintu ketiga yang belum pernah mengenal kunci kursimu, sebelum ada penonton berikutnya yang memberitahumu.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w25-03-dua-kasus-lebih-terang-dari-satu',
    title: 'Dua Kasus Selalu Lebih Terang daripada Satu',
    excerpt: 'Bug yang kembali membawa contoh kedua. Persamaannya menunjuk ke penyebab, perbedaannya menunjukkan batas perbaikan lamamu.',
    tags: ['Debugging', 'Cara berpikir'],
    lead: 'Satu titik di atas kertas bisa dilewati garis ke segala arah. Tambahkan titik kedua, dan pilihannya tinggal satu garis lurus. Bug yang datang lagi bekerja dengan cara yang mirip.',
    sections: [
      { id: 'prinsip', title: 'Apa yang dibawa oleh contoh kedua', body:
        p('Ketika sebuah bug baru muncul sekali, semua cirinya ikut terlihat bersalah. Jam kejadiannya, perangkatnya, orangnya, bahkan cuaca hari itu. Kamu tidak punya cara membedakan ciri yang menyebabkan masalah dari ciri yang kebetulan hadir.',
          'Contoh kedua menyaringnya. Ciri yang ada di kedua kejadian tetap menjadi tersangka. Ciri yang hanya ada di salah satunya kehilangan sebagian besar kecurigaanmu. Dari sana lahir dua pertanyaan dengan kegunaan berbeda:') +
        ul(b('Apa yang sama?') + ' Jawabannya mendekatkanmu ke penyebab.',
          b('Apa yang berbeda?') + ' Jawabannya menunjukkan keadaan yang tidak tercakup oleh perbaikan lama.') +
        p('Dua pertanyaan itu sebaiknya diajukan terpisah. Kalau dicampur, orang cenderung memilih yang pertama kali terlihat, dan yang pertama terlihat biasanya perbedaan: “oh, yang ini kan laptop”. Dari situ lahirlah tiket baru yang tidak pernah bertemu dengan pasangannya.') },
      { id: 'rapor', title: 'Contoh: nilai rapor yang kosong', body:
        p('Sebuah sekolah memakai aplikasi rapor. Pada semester lalu, nilai Bahasa Inggris seorang siswa kelas 7 kosong, padahal gurunya yakin sudah mengisi. Kebetulan gurunya mengisi lewat HP, dan tombol simpan di HP memang sedikit lambat. Tim memperbaiki tombol itu. Setelahnya nilai berhasil tersimpan, dan semua orang puas.',
          'Semester ini nilai Seni Budaya siswa kelas 9 kosong. Gurunya memakai laptop.') +
        table(['Ciri', 'Kasus pertama', 'Kasus kedua', 'Kesimpulan'],
          ['Perangkat', 'HP', 'Laptop', 'Berbeda, kecurigaan turun'],
          ['Jenjang', 'Kelas 7', 'Kelas 9', 'Berbeda'],
          ['Pelajaran', 'Bahasa Inggris', 'Seni Budaya', 'Berbeda'],
          ['Jumlah guru pengampu', 'Dua', 'Dua', b('Sama, periksa ini')],
          ['Jam pengisian', 'Pagi', 'Malam', 'Berbeda']) +
        p('Kolom terakhir melakukan pekerjaannya. Pada pelajaran dengan dua pengampu, guru yang menyimpan belakangan mengirim seluruh lembar nilai, termasuk kotak yang belum ia lihat terisi. Nilai dari guru pertama tertimpa kosong. Tombol di HP tidak pernah menjadi penyebab. Perbaikannya terlihat berhasil karena pada percobaan kedua hanya satu guru yang menyimpan.',
          'Tanpa kasus kedua, tim itu akan terus yakin bahwa urusannya sudah selesai.') },
      { id: 'dapur', title: 'Cara yang sama di luar kode', body:
        p('Pemilik warung mendapat keluhan bahwa sotonya terlalu asin pada hari Selasa. Ia menyalahkan tangan kokinya. Pada hari Jumat keluhan itu datang lagi, dan kokinya orang lain. Yang sama dari kedua hari itu ternyata merek kaldu bubuk pengganti, dipakai ketika merek biasa habis.',
          'Kalau ia menerima dugaan pertama, hasilnya satu orang ditegur dan masalahnya tetap tinggal. Keluhan kedua, yang rasanya menyebalkan, justru membebaskan kokinya dari tuduhan.') +
        p('Perhatikan bahwa pemilik warung tidak perlu tahu apa pun tentang kimia garam. Ia hanya perlu mencatat dua hari itu dengan cukup rinci supaya bisa diletakkan berjajar. Catatan yang berisi “asin lagi” tidak bisa dibandingkan dengan apa pun.') },
      { id: 'lawan', title: 'Tambahkan kasus yang sehat', body:
        p('Ada satu jebakan. Ciri yang sama di dua kasus rusak belum tentu istimewa, karena mungkin semua kasus memilikinya. Kedua siswa tadi sama-sama memakai kelas yang wali kelasnya sudah menandatangani rapor. Begitu juga seluruh siswa lain yang nilainya baik-baik saja.',
          'Karena itu, sertakan minimal satu kejadian yang sehat dan semirip mungkin. Ciri yang berguna adalah ciri yang ' + b('ada di semua kasus rusak dan tidak ada di kasus sehat') + '. Untuk rapor, ambil pelajaran Matematika di kelas yang sama. Gurunya satu orang, nilainya utuh. Sekarang jumlah pengampu berubah dari kebetulan menjadi petunjuk yang kuat.') +
        dots('Seberapa jauh sebuah perbandingan menolong', 'Perkiraan kasar untuk membandingkan, tanpa pengukuran.',
          ['Satu kasus rusak', 1, 'Semua ciri tampak mencurigakan.'],
          ['Dua kasus rusak', 3, 'Ciri yang kebetulan mulai gugur.'],
          ['Dua rusak dan satu sehat', 5, 'Ciri yang dimiliki semua orang ikut gugur.']) +
        p('Kasus sehat juga paling mudah dicari dan paling jarang diminta. Orang melaporkan yang rusak, jadi kamulah yang harus mengambil sendiri yang baik-baik saja. Lima menit untuk itu hampir selalu sepadan.') },
      { id: 'retak', title: 'Kapan cara ini menyesatkan', body:
        p('Dua kejadian dengan gejala sama bisa punya sebab yang berbeda. Kalau kamu memaksakan persamaan, kamu akan menemukannya, sebab dua kejadian apa pun selalu punya sesuatu yang sama. Persamaan yang ditemukan tetap harus diuji: ciptakan keadaannya dengan sengaja, lalu lihat apakah bugnya muncul. Pada rapor, minta dua akun uji mengisi lembar yang sama secara bergantian.',
          'Kadang penyebabnya juga gabungan. Pengampu ganda saja aman, dan masalah baru terjadi kalau halaman mereka dibuka sebelum yang lain menyimpan. Kalau hasil ujimu kadang muncul kadang tidak, tambahkan urutan waktu ke dalam tabel.',
          'Yang jelas, jangan buang kasus pertama setelah tiketnya ditutup. Simpan jam, akun, perangkat, dan langkahnya. Kalau suatu hari kembarannya datang, tabelmu sudah terisi setengah.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w25-04-warna-hijau-di-papan-tiket',
    title: 'Mitos: Tiketnya Hijau, Berarti Masalahnya Sudah Tidak Ada',
    excerpt: 'Status tiket mencatat kapan seseorang berhenti bekerja. Ia tidak tahu apakah penyebabnya hilang. Ini cara membuat kata “selesai” lebih berarti.',
    tags: ['Manajemen tiket', 'Debugging'],
    lead: 'Papan tiketmu bisa hijau seluruhnya sementara saldo seorang anggota koperasi tetap salah. Kedua hal itu tidak saling mengetahui.',
    sections: [
      { id: 'asal', title: 'Dari mana keyakinan ini datang', body:
        p('Warna hijau dirancang untuk menenangkan. Rapat pagi melihat jumlahnya, atasan melaporkannya, dan kamu sendiri merasakan sedikit lega ketika kartu berpindah ke kolom paling kanan. Setelah cukup sering, kolom itu mulai diperlakukan seperti kenyataan: kalau ada di sana, masalahnya sudah pergi.',
          'Keyakinan ini juga sering terbukti. Kebanyakan bug yang ditutup memang tidak datang lagi. Masalahnya, papan itu memberi warna yang sama kepada bug yang benar-benar hilang dan bug yang baru berhenti dikerjakan.') },
      { id: 'isi', title: 'Apa yang sebenarnya dicatat oleh status', body:
        p('Ambil contoh koperasi simpan pinjam. Seorang anggota melapor bahwa cicilannya sudah dibayar tetapi masih tertulis menunggak. Kamu menemukan pembayaran yang tidak tersambung ke pinjamannya, lalu menyambungkannya dengan tangan. Anggota itu berterima kasih. Tiketnya ditutup.') +
        iceberg('Satu kartu di kolom “Selesai”', 'Kartunya hanya memuat bagian atas. Bagian bawah menentukan apakah laporan yang sama akan datang lagi.', 'Tunggakan satu anggota sudah hilang',
          'Kenapa pembayaran itu tidak tersambung', 'Anggota lain yang mengalami hal sama dan belum melapor', 'Pembayaran besok yang akan lewat jalur serupa', 'Pertanyaan rekan yang dijawab “menyusul”') +
        p('Status “Selesai” di sini berarti: seseorang memutuskan berhenti pada hari itu. Keputusan itu mungkin tepat. Namun ia keputusan manusia, dibuat dengan informasi yang ada, sering menjelang jam pulang. Papannya tidak ikut memeriksa.') +
        p('Bayangkan pula tiga puluh pembayaran lain yang masuk pada hari yang sama melalui jalur yang sama. Tidak satu pun dari pemiliknya menulis kepadamu. Mungkin mereka belum membuka aplikasinya, atau mengira datanya terlambat. Papan tiketmu hanya mengenal orang yang mengeluh, sedangkan bug tidak memilih korbannya berdasarkan siapa yang rajin mengeluh.') },
      { id: 'biaya', title: 'Ongkos mempercayai warnanya', body:
        p('Ketika laporan serupa datang lagi, tim yang memegang mitos ini memulai dari kalimat “tidak mungkin, itu sudah ditutup”. Akibatnya berurutan:') +
        ul('Pelapor kedua diminta membuktikan hal yang sudah terbukti pada pelapor pertama.',
          'Tiket baru dibuat tanpa tautan, sehingga dua petunjuk yang saling melengkapi tidak pernah bertemu.',
          'Bug yang sama dihitung sebagai tiga pekerjaan selesai, dan tidak ada yang melihat polanya.',
          'Anggota koperasi belajar bahwa melapor tidak banyak gunanya, lalu mulai menyimpan bukti sendiri atau pergi.') +
        p('Yang terakhir paling mahal, karena tidak pernah muncul di papan mana pun.') },
      { id: 'ganti', title: 'Ganti dengan “selesai karena…”', body:
        p('Kamu tidak perlu sistem tiket baru. Cukup tolak menutup tiket tanpa satu kalimat yang menjelaskan alasannya. Beberapa bentuk yang jujur:') +
        vs('Kalimat penutup tiket', 'Yang biasa ditulis', 'Yang bisa dipegang',
          ['Done.', 'Penyebab: nomor pinjaman kosong saat bayar lewat minimarket. Sudah ditolak di awal, ada tesnya.'],
          ['Sudah dicek, aman.', 'Dicoba pada tiga jalur bayar: transfer, minimarket, kasir.'],
          ['Sudah kubetulkan datanya.', 'Hanya data satu anggota. Penyebab belum dicari, lanjut di tiket baru.'],
          ['Tidak muncul lagi.', 'Tidak bisa diulang. Dipasang pencatatan, dilihat lagi tanggal 1.']) +
        p('Perhatikan bahwa dua contoh terbawah mengaku belum menemukan penyebabnya. Tiketnya tetap boleh ditutup kalau tim memang memilih begitu. Bedanya, pembaca berikutnya tahu persis apa yang ia warisi.',
          'Kalau papanmu mendukung label, pisahkan juga ' + b('data dibetulkan') + ' dari ' + b('penyebab dibetulkan') + '. Dua label itu saja sudah membuat pencarian berikutnya jauh lebih singkat.') },
      { id: 'buka', title: 'Saat laporan lama datang lagi', body:
        p('Buka tiketnya dan cari dua hal: apa bukti bahwa bug itu selesai, dan janji apa yang belum ditepati. Kalau buktinya hanya “anggota sudah mengonfirmasi”, artinya yang terbukti adalah satu anggota. Tidak ada yang perlu disalahkan. Kamu hanya baru mengetahui luas wilayah yang belum dilihat.',
          'Lalu buka kembali tiket itu atau tautkan yang baru kepadanya. Beberapa tim enggan membuka tiket lama karena terlihat buruk di laporan bulanan. Kalau angka di laporan membuat orang menyembunyikan hubungan antara dua bug, angkanya yang perlu dipertanyakan.') },
      { id: 'benar', title: 'Kapan hijau memang berarti selesai', body:
        p('Ada tiket yang status dan kenyataannya nyaris sama. Salah ketik pada formulir pendaftaran, tombol dengan warna keliru, tautan yang menuju halaman mati. Perbaikannya terlihat seluruhnya di satu tempat, dan tidak ada data yang tertinggal. Menulis tiga kalimat penjelasan untuk itu hanya membuat orang malas menutup tiket.',
          'Hijau juga bisa dipercaya bila tim punya kebiasaan yang ajek: penyebab ditulis, tes dipasang, dan hasilnya dilihat lagi setelah rilis. Dalam keadaan itu warnanya merangkum bukti yang benar-benar ada. Yang membuatnya bisa dipercaya adalah kebiasaan di belakangnya, dan kebiasaan itu dimulai dari satu kalimat yang kamu tulis sebelum menggeser kartu.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w25-05-menagih-janji-menyusul',
    title: 'Lima Belas Menit Menagih Janji “Menyusul”',
    excerpt: 'Tiket yang sudah ditutup sering menyimpan janji kecil: tes menyusul, nanti dirapikan. Cara mencarinya, memilih yang penting, dan memutuskan nasibnya.',
    tags: ['Manajemen tiket', 'Kebiasaan kerja'],
    lead: 'Siapkan pengatur waktu, buka kolom pencarian di papan tiketmu, dan ketik satu kata: menyusul. Yang muncul adalah daftar utang yang tidak pernah masuk daftar.',
    sections: [
      { id: 'kenapa', title: 'Janji yang ikut ditutup', body:
        p('Ketika seseorang menulis “tesnya menyusul” lalu menutup tiket, janji itu kehilangan tempat. Ia tidak muncul di papan kerja, tidak punya tanggal, dan hanya bisa ditemukan oleh orang yang kebetulan membuka tiket lama. Penulisnya sungguh-sungguh berniat menepati. Besok paginya ada pekerjaan lain, dan tidak ada apa pun yang mengingatkan.',
          'Latihan ini mengumpulkan janji semacam itu dan memberi keputusan pada masing-masing. Hasilnya boleh berupa “tidak akan dikerjakan”. Yang dihilangkan adalah janji yang menggantung.') },
      { id: 'cari', title: 'Menit 0 sampai 4: cari katanya', body:
        p('Cari di tiket yang sudah ditutup, termasuk komentarnya. Mulai dari tiga bulan terakhir supaya jumlahnya masuk akal. Kata yang biasa membawa hasil:') +
        table(['Kata', 'Yang sering disembunyikannya'],
          ['menyusul', 'Tes, pemeriksaan data lama, dokumentasi'],
          ['nanti', 'Kasus kedua yang sudah terlihat tetapi ditunda'],
          ['sementara', 'Tambalan yang sudah dianggap permanen'],
          ['TODO, hotfix', 'Hal serupa, di tim yang menulis campur bahasa'],
          ['untuk sekarang', 'Batas yang diketahui penulisnya, belum tentu oleh yang lain']) +
        p('Jangan membuka semuanya satu per satu dulu. Salin judul dan kalimat janjinya ke satu catatan. Kalau hasilnya lebih dari dua puluh, ambil dua puluh yang terbaru.') +
        p('Kalau papan tiketmu tidak bisa mencari isi komentar, pakai riwayat perubahan kode. Kata yang sama sering muncul di pesan commit, dan dari sana kamu bisa kembali ke tiketnya.') },
      { id: 'pilih', title: 'Menit 4 sampai 8: pilih yang menggigit', body:
        p('Pertanyaannya satu: kalau janji ini tidak pernah ditepati, siapa yang dirugikan? Tandai yang menyangkut uang, data pengguna, kesehatan, atau hak seseorang. Sisanya biarkan di bawah.',
          'Sebagai contoh lengkap, inilah hasil pencarian di aplikasi sebuah klinik gigi:') +
        table(['Tiket yang ditutup', 'Janjinya', 'Menggigit?'],
          ['Pengingat janji temu terkirim dua kali', '“Tes menyusul”', 'Sedang, pasien terganggu'],
          ['Alergi obat tidak tampil di layar dokter', '“Cek pasien lama nanti”', b('Ya, keselamatan')],
          ['Total tagihan salah untuk peserta asuransi', '“Untuk sekarang dihitung manual”', b('Ya, uang')],
          ['Logo buram di kuitansi', '“Versi rapi menyusul”', 'Tidak'],
          ['Unduh laporan bulanan lambat', '“Sementara dibatasi 500 baris”', 'Mungkin, laporan bisa terpotong']) +
        p('Baris terakhir menarik. Sekilas ia urusan kecepatan. Kalau klinik itu pernah punya lebih dari 500 kunjungan dalam sebulan, laporannya tidak lengkap dan tidak ada yang diberi tahu. Janji yang kelihatannya teknis kadang menggigit di tempat lain, jadi baca kalimatnya pelan-pelan.') },
      { id: 'putus', title: 'Menit 8 sampai 13: beri satu keputusan', body:
        p('Setiap tiket terpilih mendapat tepat satu dari tiga nasib berikut. Jangan menambah pilihan keempat bernama “nanti dilihat lagi”, karena itulah yang membawamu ke sini.') +
        ol(b('Kerjakan sekarang.') + ' Untuk hal yang selesai dalam hitungan menit atau yang bahayanya sedang berjalan. Pada klinik tadi: hitung dulu berapa pasien lama yang data alerginya tidak tampil.',
          b('Buat tiket baru.') + ' Dengan nama orang, tanggal, dan tautan ke tiket lama. Judulnya menyebut akibat: “Tagihan asuransi masih dihitung tangan, rawan salah”.',
          b('Tulis bahwa tidak dikerjakan.') + ' Beserta alasannya. “Logo buram dibiarkan, kuitansi diganti format baru bulan depan.”') +
        p('Keputusan ketiga terasa seperti menyerah, padahal ia paling melegakan. Orang yang membacanya nanti tidak perlu bertanya-tanya apakah ini terlupa.') +
        quote('Template komentar: “Janji di tiket ini: [isi janji]. Diputuskan [tanggal]: [dikerjakan / pindah ke tiket nomor… / tidak dikerjakan karena…]. Kalau [keadaan], buka lagi.”') },
      { id: 'tutup', title: 'Menit 13 sampai 15: pasang pagar kecil', body:
        p('Supaya daftarnya tidak tumbuh lagi secepat itu, sepakati satu aturan dengan tim: kata “menyusul” hanya boleh ditulis bersama nomor tiket. Tanpa nomor, tiketnya belum ditutup. Aturan ini ringan karena membuat tiket baru hanya butuh setengah menit, dan orang yang malas membuatnya biasanya akan memilih mengerjakannya langsung.') +
        checks('Sebelum pengatur waktu berbunyi',
          'Aku sudah mencari minimal tiga kata di tiket yang ditutup.',
          'Yang menyangkut uang, data, atau keselamatan sudah ditandai.',
          'Setiap yang ditandai punya satu keputusan tertulis.',
          'Tiket baru punya nama orang dan tanggal.',
          'Tim tahu aturan nomor tiket untuk kata “menyusul”.') +
        p('Untuk janji yang sudah telanjur banyak, ulangi latihan ini sebulan sekali dengan rentang yang lebih mundur. Bulan pertama tiga bulan terakhir, berikutnya tiga bulan sebelumnya. Setelah dua atau tiga putaran, kata-kata itu akan jarang muncul, dan pencariannya selesai sebelum kopimu dingin.') },
      { id: 'batas', title: 'Batasnya', body:
        p('Lima belas menit cukup untuk memutuskan, tidak cukup untuk membereskan. Kalau kamu mulai membuka kode pada menit keenam, separuh daftar tidak akan sempat dilihat. Simpan rasa gatal itu.',
          'Jangan pula memakai hasilnya untuk mencari siapa yang paling banyak berjanji. Orang yang menulis “menyusul” setidaknya meninggalkan jejak. Yang jauh lebih sulit ditemukan adalah janji yang tidak pernah ditulis, dan itu akan bertambah kalau jejaknya dijadikan bahan teguran.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w25-06-bug-langganan-di-proyekmu',
    title: 'Bug Langganan: Tamu yang Terlalu Sering Pulang',
    excerpt: 'Hampir setiap proyek punya bug yang berkali-kali dinyatakan selesai. Lima pertanyaan untuk membaca apa yang sebenarnya ia ceritakan.',
    tags: ['Refleksi', 'Debugging'],
    lead: 'Ada bug yang sudah punya nama panggilan di timmu. Begitu disebut, orang tertawa pendek atau menghela napas, dan tidak ada yang bertanya “yang mana?”.',
    sections: [
      { id: 'ingat', title: 'Panggil satu nama', body:
        p('Pilih satu bug yang paling sering kembali di proyekmu. Boleh yang besar, boleh yang sepele seperti jumlah pengunjung taman bacaan yang selalu meleset pada hari libur. Syaratnya, bug itu sudah pernah dinyatakan selesai minimal dua kali.',
          'Tulis kapan saja ia “selesai” dan apa yang diubah setiap kalinya. Kamu mungkin tidak ingat semuanya. Celah di ingatanmu juga keterangan, karena artinya perbaikannya tidak meninggalkan jejak yang bisa dibaca.') +
        anatomy('Riwayat satu bug dalam satu kalimat', 'Contoh cara menuliskannya. Tiga potongan sudah cukup untuk mulai melihat pola.',
          ['Selesai tiga kali,', 'Jumlah kepulangannya. Hitung yang diumumkan selesai, termasuk yang cuma dibetulkan datanya.'],
          ['selalu dengan menambah pengecualian,', 'Jenis perbaikannya. Pengulangan di sini paling banyak bercerita.'],
          ['dan selalu kembali saat libur panjang.', 'Keadaan yang membangunkannya.']) +
        p('Kalau tidak ada yang terlintas, buka daftar tiket yang ditutup lalu cari judul yang mirip. Dua judul seperti “Pengunjung hari Minggu kurang” dan “Hitungan pengunjung tanggal merah salah” mungkin membicarakan tamu yang sama dengan baju berbeda.') },
      { id: 'pertanyaan', title: 'Lima pertanyaan', body:
        ol(b('Apa perasaan pertamamu waktu ia muncul lagi?') + ' Kaget, malu, kesal, atau “sudah kuduga”?',
          b('Apakah perbaikannya setiap kali berada di tempat yang sama?') + ' Buka riwayatnya kalau kamu ragu.',
          b('Siapa yang biasanya menemukannya?') + ' Kamu, rekan, atau pengguna?',
          b('Apa yang selalu dikatakan ketika waktunya habis?') + ' Mungkin “nanti dirapikan saat ada waktu longgar”.',
          b('Kalau ia datang lagi bulan depan, kamu akan heran atau tidak?')) +
        p('Jawab cepat, dengan kalimat pendek. Jawaban pertama biasanya lebih jujur daripada jawaban yang sudah dirapikan.') },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        table(['Kalau jawabanmu…', 'Kemungkinan artinya'],
          ['“Sudah kuduga”', 'Kamu tahu penyebabnya masih ada. Yang kurang adalah izin, waktu, atau keberanian mengatakannya.'],
          ['Kaget setiap kali', 'Tidak ada yang mencatat batas perbaikan sebelumnya, jadi setiap kepulangan terasa baru.'],
          ['Tempat perbaikannya sama terus', 'Bagian itu menampung akibat dari keputusan di tempat lain. Cari di hulunya.'],
          ['Tempatnya berpindah-pindah', 'Mungkin ada beberapa bug dengan gejala serupa. Pisahkan dulu.'],
          ['Selalu pengguna yang menemukan', 'Kamu belum punya pemeriksaan yang menyala lebih dulu daripada pesan mereka.']) +
        p('Rasa “sudah kuduga” layak mendapat perhatian lebih. Dugaan yang tepat berkali-kali adalah pengetahuan. Kalau pengetahuan itu hanya tersimpan di kepalamu, tim terus membayar untuk mempelajarinya ulang.') },
      { id: 'malu', title: 'Tentang rasa malunya', body:
        p('Bug yang kembali mudah dibaca sebagai penilaian terhadap orang yang memperbaikinya. Padahal yang dinilai adalah pengetahuan pada hari itu. Kamu memperbaiki sesuai apa yang terlihat, dengan waktu yang tersedia, dan sekarang yang terlihat lebih banyak.',
          'Rasa malu baru merugikan ketika ia membuatmu bertindak diam-diam: membetulkan data tanpa bilang, menutup laporan sebagai “salah pakai”, atau enggan menautkan tiket baru ke tiket lama karena di sana ada namamu. Coba ingat, pernahkah kamu melakukan salah satunya? Apa yang hilang karenanya?') +
        quote('Kalimat yang membuka jalan: “Ini bug yang sama dengan bulan Maret. Perbaikanku waktu itu hanya menutup satu pemicunya. Sekarang aku tahu ada pemicu lain.”') +
        p('Kalimat itu sering lebih menenangkan bagi tim daripada bug yang tampak misterius.') },
      { id: 'biaya', title: 'Hitung kunjungannya', body:
        p('Bug langganan bertahan karena setiap kunjungannya murah. Setengah jam di sini, satu jam di sana. Tidak pernah cukup besar untuk mengalahkan pekerjaan lain. Coba jumlahkan. Misalnya ia datang enam kali setahun, dan tiap kali menghabiskan dua jam kerjamu ditambah satu jam orang yang melayani keluhan. Itu delapan belas jam dalam contoh ini, belum termasuk kepercayaan orang yang melapor.',
          'Angka milikmu akan berbeda. Yang penting, setelah dijumlahkan kamu bisa membandingkannya dengan biaya membereskan penyebabnya. Kadang hasilnya memang membiarkan. Kadang kamu menemukan bahwa kalian sudah membayar perbaikannya dua kali tanpa pernah memilikinya.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Buka tiket terbaru dari bug itu. Tambahkan daftar kepulangannya: tanggal, pemicu, dan apa yang diubah. Tiga baris cukup. Lalu tulis satu kalimat di bawahnya: “Kalau muncul lagi, mulai dari…”.',
          'Kamu belum memperbaiki apa pun, dan itu tidak apa-apa. Kunjungan berikutnya akan disambut oleh catatan, sehingga orang yang membukanya, mungkin kamu sendiri dalam keadaan lelah, tidak perlu memulai lagi dari pertanyaan pertama.') +
        p('Bagikan juga daftar itu kepada orang yang paling sering menemukannya, terutama kalau ia bukan programmer. Ia mungkin mengenali pola yang tidak terlihat dari kode, misalnya bahwa semua kepulangan terjadi setelah hari gajian atau setelah petugas shift malam berganti.',
          'Tanyakan satu hal saja kepadanya: “Biasanya sebelum ini terjadi, apa yang berbeda dari hari biasa?”') },
    ],
  },
];
