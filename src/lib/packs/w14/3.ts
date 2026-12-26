import { p, ul, ol, b, pre, table, vs, checks, story, halve, quad, hub, iceberg, anatomy, fig, node, arr, row, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w14-13-dua-hp-sama-hasil-berbeda',
    title: 'Dua HP Setipe, Satu Berbunyi, Satu Diam',
    excerpt: 'Tipe, sistem, dan versi aplikasinya sama, tetapi hasilnya berlainan. Telusuri apa saja yang berubah setelah HP keluar dari kardus dan cara menemukannya.',
    tags: ['Debugging', 'Perangkat'],
    lead: 'Dua HP dibeli pada hari yang sama, dari toko yang sama, dengan warna yang sama. Di dapur rumah makan itu keduanya diletakkan berdampingan. Ketika pesanan masuk, hanya satu yang berbunyi.',
    sections: [
      { id: 'dapur', title: 'Di atas kertas keduanya kembar', body:
        p('Rumah makan itu menerima pesanan lewat aplikasi. Satu HP dipegang juru masak, satu lagi di meja bungkus. Sejak beberapa hari lalu, HP di meja bungkus sering terlambat memberi tahu. Pesanan baru muncul setelah layarnya dinyalakan.',
          'Dugaan pertamamu wajar: mereknya. Kamu meminta foto halaman Tentang Ponsel dari keduanya. Tipe sama, versi sistem sama. Versi aplikasinya kamu periksa juga, dan sama.',
          'Dugaan itu gugur, dan sekarang kamu agak kehilangan pegangan. Kalau semua yang tertulis di halaman itu sama, apa lagi yang bisa berbeda?') },
      { id: 'kardus', title: 'Tipe HP berhenti bercerita di hari pertama', body:
        p('Halaman Tentang Ponsel menggambarkan perangkat keras dan sistemnya. Ia tidak bercerita tentang apa yang terjadi sesudah itu. Pemiliknya memilih bahasa, menolak satu izin karena tergesa-gesa, menyalakan penghemat baterai saat bepergian, lalu lupa mematikannya.',
          'Setiap perubahan itu kecil dan masuk akal pada harinya. Setelah berbulan-bulan, jumlahnya cukup untuk membuat dua HP kembar menjadi dua lingkungan yang berlainan bagi aplikasimu.') +
        hub('Yang mengubah HP kembar', 'Enam hal yang jarang disebut pelapor, karena ia tidak menganggapnya sebagai perubahan.', 'HP yang sama', 'tipe dan sistem identik',
          ['Izin', 'Notifikasi, lokasi, kamera'],
          ['Baterai', 'Mode hemat, batas latar'],
          ['Waktu', 'Zona, format jam'],
          ['Bahasa', 'Juga format angka'],
          ['Tampilan', 'Ukuran huruf dan layar'],
          ['Ruang', 'Sisa penyimpanan']) },
      { id: 'pinjam', title: 'Pastikan masalahnya menempel di HP', body:
        p('Sebelum menyelami setelan, singkirkan dulu tersangka yang lebih besar. Keluarkan akun dari HP yang diam, lalu masuk dengan akun yang sama di HP juru masak. Di sana pesanan berbunyi tepat waktu.',
          'Satu percobaan itu memberi banyak keterangan. Akunnya bisa menerima pesanan. Server memang mengirim pemberitahuan. Kedua HP juga memakai Wi-Fi yang sama, jadi jaringan rumah makan turun dari daftar tersangka utama. Yang tersisa adalah sesuatu yang tinggal di HP meja bungkus.',
          'Perhatikan bahwa kamu belum menemukan sebabnya. Kamu hanya memperkecil ruangan yang harus digeledah, dan untuk bug yang memilih korban, itu kemajuan besar.') },
      { id: 'kolom', title: 'Baris yang akhirnya berbeda', body:
        p('Sekarang bandingkan setelan kedua HP dari atas ke bawah. Tidak perlu menebak mana yang penting. Tulis saja semuanya.') +
        table(['Setelan', 'Juru masak', 'Meja bungkus'],
          ['Izin notifikasi', 'Diberikan', 'Diberikan'],
          ['Bahasa', 'Indonesia', 'Indonesia'],
          ['Volume', 'Penuh', 'Penuh'],
          ['Mode jangan ganggu', 'Mati', 'Mati'],
          ['Baterai aplikasi', 'Tidak dibatasi', b('Dibatasi')]) +
        p('Baris terakhir menjelaskan gejalanya dengan rapi. Pada banyak HP Android, aplikasi yang penggunaan baterainya dibatasi tidak leluasa bekerja di latar belakang, sehingga kabarnya bisa tertunda sampai layarnya dibuka. Seseorang mungkin menyetujui saran “hemat baterai untuk aplikasi ini” tanpa tahu akibatnya.',
          'Jangan berhenti di “cocok”. Ubah setelan itu, kirim pesanan percobaan, lalu kembalikan dan kirim sekali lagi. Kalau gejalanya hilang dan muncul mengikuti setelan, dugaanmu punya kaki.') },
      { id: 'urutan', title: 'Mengapa tidak langsung ke setelan baterai', body:
        p('Setelah tahu jawabannya, langkah-langkah tadi tampak berputar. Orang yang pernah menemui kasus serupa mungkin langsung membuka pengaturan baterai, dan sering kali ia benar. Pengalaman memang memperpendek jalan.',
          'Masalahnya muncul ketika pengalaman itu meleset. Tanpa pembanding, kamu mengubah setelan baterai, pesanan berikutnya kebetulan datang tepat waktu, lalu kamu menyatakan selesai. Besok HP itu diam lagi.',
          'Dugaan cepat boleh didahulukan, asalkan diuji dengan cara yang sama ketatnya. Kirim beberapa pesanan percobaan dengan layar mati dan jarak waktu yang cukup, karena pembatasan latar belakang sering baru terasa setelah HP lama tidak disentuh.') },
      { id: 'milik-siapa', title: 'Setelan orang, tanggung jawab siapa?', body:
        p('Kamu bisa menyuruh rumah makan itu mengubah setelannya dan menganggap urusan selesai. Untuk malam itu, memang itulah yang harus dilakukan. Namun pemilik lain akan menyetujui saran penghemat baterai yang sama.',
          'Pilihan yang lebih awet adalah membuat aplikasinya ikut memeriksa. Tampilkan peringatan ketika pemberitahuan berisiko terlambat, sertai tombol menuju setelan yang tepat. Sediakan pula cadangan, misalnya daftar pesanan yang dimuat ulang setiap kali layar menyala.',
          'Tidak semua perbedaan layak ditelusuri sejauh ini. Kalau kedua HP sama-sama diam, tinggalkan daftar setelan dan periksa pengiriman dari server. Perbandingan dua kolom hanya bekerja bila ada satu pihak yang berhasil.',
          'Ketika syarat itu terpenuhi, HP yang “kembar tetapi berbeda” sebenarnya hadiah. Begitu banyak hal sudah sama, sehingga sedikit yang tersisa untuk dicurigai. Kamu hanya perlu melihat melewati nama tipenya.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w14-14-hp-sebelahnya-lancar',
    title: 'Ketika HP di Sebelahnya Ternyata Lancar',
    excerpt: 'Pelapor gagal, temannya dengan HP setipe berhasil, dan semua mulai menebak-nebak. Kenali momen emas ini dan manfaatkan sepuluh menit sebelum buktinya bubar.',
    tags: ['Debugging', 'Situasi Kerja'],
    lead: '“Punya saya bisa, kok.” Kalimat itu datang dari guru di meja sebelah, dan suasana ruang guru langsung berubah. Pelapor mulai merasa dirinya yang keliru. Sebenarnya, kamu baru saja mendapat petunjuk terbaik hari itu.',
    sections: [
      { id: 'ruang-guru', title: 'Dua guru, satu tombol Simpan', body:
        p('Batas pengisian nilai jatuh sore ini. Seorang guru tidak bisa menyimpan nilai 87,5. Pesannya: “Nilai harus berupa angka.” Rekannya memakai HP bertipe sama, mengisi nilai yang sama, dan tersimpan tanpa masalah.',
          'Orang di sekitar mulai memberi teori. HP-nya kepenuhan. Jarinya terlalu cepat. Coba dimatikan dulu. Semua berniat menolong, dan semua ingin segera mengubah sesuatu.',
          'Kamu perlu menahan keramaian itu sebentar. Saat ini ada dua keadaan yang hampir sama, bersebelahan, dengan hasil berlawanan. Begitu seseorang mematikan HP atau menghapus aplikasi, pasangan itu rusak.') },
      { id: 'terjadi', title: 'Apa yang sedang terlihat di depanmu', body:
        p('Ketika satu gagal dan satu berhasil, wajar kalau perhatian tertuju pada yang gagal. Coba geser pandangan ke ' + b('jarak antara keduanya') + '. Banyak hal sudah tersingkir dengan sendirinya: jam kejadiannya sama, sekolahnya sama, servernya sama, dan tipe HP-nya sama.',
          'HP yang lancar berfungsi sebagai pembanding hidup. Kamu bisa menanyakan apa saja kepadanya dan mendapat jawaban seketika. Kalau pembandingnya hanya HP-mu di kota lain, setiap pertanyaan memerlukan satu putaran pesan.') +
        iceberg('“Nilai harus berupa angka”', 'Semua yang di bawah air bisa diperiksa selagi kedua HP masih bersebelahan.', 'Yang satu gagal, yang satu berhasil',
          'Karakter yang diketik: koma atau titik', 'Bahasa dan wilayah HP', 'Papan ketik yang dipakai', 'Kelas dan jenis nilai yang dibuka') },
      { id: 'tanda', title: 'Tanda bahwa ini bug yang memilih', body:
        ul('Orang yang gagal selalu gagal, dan yang berhasil selalu berhasil. Hasilnya menempel pada orang atau perangkat.',
          'Mengulang tidak mengubah apa pun. Kalau hasilnya kadang berhasil kadang tidak, curigai jaringan atau urutan waktu.',
          'Tidak ada keluhan serentak dari sekolah lain.',
          'Pelapor berkata “sebelumnya bisa”. Tanyakan apa yang baru pada HP-nya, termasuk HP yang baru dipinjam atau baru diatur anaknya.') +
        p('Kalau tanda pertama tidak terpenuhi, berhati-hatilah menyimpulkan. Mungkin guru di sebelah hanya beruntung pada satu ketukan. Minta keduanya mengulang tiga kali sebelum menyebut HP itu lancar.') },
      { id: 'sepuluh', title: 'Sepuluh menit di depan dua HP', body:
        story('Selagi keduanya masih di meja', 'Waktunya kira-kira. Jangan ada yang diubah sebelum menit kelima.',
          { at: 'Menit 0', title: 'Bekukan keadaan', text: 'Minta semua orang tidak mengubah apa-apa dulu.' },
          { at: 'Menit 1', title: 'Ulangi berdampingan', text: 'Isian sama, urutan sama, satu per satu.' },
          { at: 'Menit 3', title: 'Foto dua layar', text: 'Satu bingkai, supaya bisa dibandingkan nanti.', mood: 'up' },
          { at: 'Menit 5', title: 'Buka Setelan', text: 'Bahasa, wilayah, papan ketik, versi aplikasi.' },
          { at: 'Menit 8', title: 'Ubah satu hal', text: 'Coba, catat, lalu kembalikan.', tag: 'Hanya satu' }) +
        p('Foto dua layar itu sering memberi jawaban sebelum Setelan dibuka. Di layar yang gagal tertulis 87,5 dengan koma. Di layar yang berhasil tertulis 87.5 dengan titik. Kedua guru sama-sama yakin mengisi “delapan puluh tujuh setengah”, dan keduanya benar.',
          'Papan ketik mereka ternyata menyediakan tanda desimal yang berbeda, mengikuti setelan masing-masing. Kode yang membaca angka rupanya hanya menerima titik. Tidak ada yang salah mengetik.') },
      { id: 'ramai', title: 'Mengurus orang di sekeliling meja', body:
        p('Bagian tersulit dari sepuluh menit itu sering kali orang-orangnya. Semua sedang dikejar tenggat, dan menonton orang mengamati terasa lambat. Beri mereka peran. Satu orang memotret, satu orang mencatat, dan guru yang lain bisa meneruskan mengisi nilai.',
          'Jelaskan juga alasannya dalam satu kalimat: “Kalau HP ini kita matikan sekarang, saya tidak bisa tahu bedanya.” Orang lebih mudah menahan diri ketika mengerti apa yang sedang dijaga.',
          'Perhatikan pula rasa sungkan. HP berisi hal pribadi, jadi minta pemiliknya sendiri yang membuka Setelan dan membacakan baris yang kamu perlukan.') },
      { id: 'tutup', title: 'Selesaikan nilainya, lalu kodenya', body:
        p('Batas pengisiannya tetap sore ini. Beri jalan sementara yang aman: guru itu mengisi lewat HP rekannya memakai akun sendiri, lalu keluar setelah selesai. Atau tunjukkan cara mengetik titik pada papan ketiknya. Jangan menyarankan membulatkan nilai supaya lolos, karena itu mengubah hak murid.',
          'Setelah tenang, tulis temuan dengan kedua keadaannya:') +
        pre('Gagal   : 87,5 (koma), HP [tipe], bahasa Indonesia\nBerhasil: 87.5 (titik), HP [tipe], bahasa Inggris\nPesan   : "Nilai harus berupa angka."\nDugaan  : pembacaan angka hanya menerima titik.\nUji     : ketik titik di HP yang gagal -> tersimpan.') +
        p('Laporan seperti itu bisa dikerjakan siapa pun tanpa hadir di ruang guru. Bandingkan dengan “HP Bu Guru tidak bisa isi nilai”, yang akan memulai tebak-tebakan dari awal.',
          'Kadang sepuluh menitmu habis tanpa jawaban. Tidak apa-apa. Foto, daftar setelan, dan hasil percobaan tetap kamu bawa pulang. Yang tidak bisa dibawa pulang adalah kesempatan melihat keduanya berdampingan, jadi habiskan waktu itu untuk mengamati.',
          'Terakhir, katakan kepada guru yang gagal bahwa ia tidak melakukan kesalahan. Sejak kalimat “punya saya bisa, kok” tadi, ia mungkin sudah menyangka sebaliknya.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w14-15-tukar-satu-hal',
    title: 'Tukar Satu Hal, Lalu Lihat Masalahnya Ikut Siapa',
    excerpt: 'Satu pertukaran yang bersih bisa mencoret banyak dugaan sekaligus. Pahami logika di balik uji tukar, cara membaca hasilnya, dan jebakan yang membuatnya menipu.',
    tags: ['Debugging', 'Metode'],
    lead: 'Lampu kamar mati. Kamu memindahkan bohlamnya ke lampu meja, dan menyala. Tanpa alat ukur dan tanpa ilmu listrik, kamu baru saja mengetahui bahwa bohlamnya sehat.',
    sections: [
      { id: 'bohlam', title: 'Logika di balik bohlam', body:
        p('Percobaan bohlam itu kuat karena hanya satu benda yang berpindah. Kalau bohlamnya mati juga di lampu meja, kesalahan ikut berpindah bersamanya. Kalau menyala, kesalahan tertinggal di kamar: fitting, sakelar, atau kabelnya.',
          'Prinsipnya bisa ditulis pendek. ' + b('Pindahkan satu bagian, lalu lihat apakah masalahnya ikut pindah.') + ' Bila ikut, curigai bagian yang kamu pindahkan. Bila tinggal, curigai yang tidak kamu sentuh.',
          'Perangkat lunak punya lebih banyak bagian daripada lampu kamar, tetapi bagiannya juga bisa ditukar: akun, perangkat, jaringan, versi aplikasi, dan data.') },
      { id: 'gym', title: 'Kode QR yang ditolak di pintu gim', body:
        p('Anggota sebuah gim menempelkan kode QR dari HP-nya ke pemindai, dan pintu tidak terbuka. Anggota lain di belakangnya masuk tanpa masalah. Ada banyak tersangka: keanggotaannya, HP-nya, aplikasinya, pemindainya, bahkan pencahayaan ruangan.',
          'Tukar akunnya. Minta ia masuk dengan akunnya sendiri di HP petugas, lalu tempelkan ke pemindai yang sama.') +
        fig('Membaca satu pertukaran', 'Akun pindah, yang lain tetap.',
          row(node('Akun anggota', 'pindah ke HP petugas', true), arr(), ask('Pintu terbuka?')),
          row(node('Tidak', 'curigai akun dan datanya'), arr('atau'), node('Ya', 'curigai HP anggota'))) +
        p('Misalkan pintu terbuka. Keanggotaannya sah dan pemindainya bekerja. Yang belum diperiksa tinggal HP anggota itu: kecerahan layarnya, lapisan pelindungnya, versi aplikasinya, atau jam HP-nya bila kode QR dibuat berdasarkan waktu.') },
      { id: 'belah', title: 'Mengapa satu tukar terasa sangat cepat', body:
        p('Memeriksa dugaan satu per satu membuat daftarnya berkurang satu setiap kali. Pertukaran yang dipilih dengan baik membelah daftar itu.') +
        halve('Enam belas dugaan, empat pertanyaan', 'Angkanya contoh. Kenyataannya jarang terbelah persis dua.',
          [16, 'Semua dugaan'], [8, 'Akun ditukar: sisi HP'], [4, 'Jaringan ditukar: tetap di HP'], [2, 'Versi disamakan: setelannya'], [1, 'Satu setelan diubah']) +
        p('Karena itu, pilih pertukaran yang memisahkan dua kelompok besar lebih dulu. Menukar akun antara dua HP biasanya langkah pembuka yang bagus. Ia memisahkan hal-hal di server dari hal-hal di genggaman, dan hampir tidak memerlukan persiapan.',
          'Menukar kabel pengisi daya mungkin juga bisa dilakukan, tetapi hasilnya hanya mencoret satu dugaan yang dari awal lemah.') },
      { id: 'tiga', title: 'Mengapa tiga sekaligus merusak semuanya', body:
        p('Godaannya besar. Petugas gim menyarankan memakai HP lain, jaringan lain, dan akun baru sekalian supaya cepat. Pintu terbuka. Penyebabnya yang mana?',
          'Kamu kembali ke titik awal, hanya saja sekarang orangnya sudah masuk dan tidak mau mencoba lagi. Hasil “berhasil” yang diperoleh dari tiga perubahan nyaris tidak bisa dibaca. Hasil “tetap gagal” masih memberi sedikit keterangan, sebab ketiganya bersama-sama ternyata tidak cukup untuk menyembuhkan.',
          'Kebiasaan mengubah satu hal ini sama dengan yang dipakai orang saat mencoba pupuk di kebun. Dua petak ditanami bibit yang sama dan disiram sama banyak, lalu hanya pupuknya yang dibedakan. Kalau airnya ikut berbeda, panen yang bagus tidak menjelaskan apa-apa.') },
      { id: 'catat', title: 'Tulis hasilnya dalam bentuk kalimat', body:
        p('Hasil uji tukar cepat kabur kalau hanya diingat. Setelah tiga percobaan, orang mulai ragu mana yang tadi gagal. Catat setiap pertukaran dengan susunan yang sama: apa yang dipindahkan, apa yang tetap, dan apa yang terjadi.',
          'Untuk kasus gim, catatannya berbunyi: “Akun anggota dipindah ke HP petugas. Pemindai, aplikasi, dan ruangan tetap. Pintu terbuka, dua kali dari dua percobaan.” Bagian “yang tetap” terasa cerewet, tetapi di situlah kekuatan kesimpulannya. Kalau ternyata versi aplikasi petugas berbeda, orang yang membaca bisa langsung melihat bahwa ada dua hal yang berpindah.') },
      { id: 'jebakan', title: 'Ketika pertukaran menipu', body:
        p('Pertukaran jarang sebersih kelihatannya. Ada empat jebakan yang patut diwaspadai.') +
        ul(b('Ada yang ikut terbawa.') + ' Masuk dengan akun di HP lain berarti sesi baru dan data yang baru dimuat. Kesembuhannya mungkin berasal dari sana.',
          b('Dua sebab harus bertemu.') + ' Akun lama dengan ribuan data, ditambah HP bermemori kecil. Dipisah keduanya sehat, digabung keduanya gagal. Uji keempat pasangan kalau hasilnya membingungkan.',
          b('Gejalanya datang dan pergi.') + ' Satu keberhasilan belum berarti apa-apa untuk bug yang muncul sesekali. Ulangi beberapa kali pada tiap sisi.',
          b('Pertukarannya tidak aman.') + ' Meminta kata sandi orang lain untuk mencoba akunnya adalah jalan yang buruk. Biarkan pemiliknya yang masuk, dan pastikan ia keluar lagi sesudahnya.') +
        p('Bila yang gagal adalah semua orang, pertukaran tidak memberi pembanding, dan catatan server lebih cepat bercerita.',
          'Di luar itu, uji tukar layak menjadi kebiasaan pertama sebelum membuka kode. Rumuskan dalam satu kalimat sebelum melakukannya: “Kalau masalahnya ikut akun, aku akan memeriksa ini. Kalau tinggal di HP, aku akan memeriksa itu.” Jika kedua ujung kalimat itu sama, pertukarannya tidak berguna, dan kamu bisa memilih yang lain tanpa membuang waktu siapa pun.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w14-16-tipe-sama-hasil-sama',
    title: 'Mitos: Tipe HP Sama, Hasilnya Pasti Sama',
    excerpt: 'Membeli HP yang sama dengan milik pelapor terasa seperti jalan terpendek. Sering kali yang perlu ditiru justru setelannya, dan itu bisa dilakukan tanpa biaya.',
    tags: ['Pengujian', 'Perangkat'],
    lead: '“Tolong carikan HP yang tipenya sama.” Permintaan itu terdengar teliti dan profesional. Dua hari kemudian HP-nya datang, aplikasinya dicoba, dan semuanya berjalan sempurna. Lalu?',
    sections: [
      { id: 'teliti', title: 'Mitos yang menyamar sebagai ketelitian', body:
        p('Keyakinan ini lebih sulit dilihat daripada yang lain, karena orang yang memegangnya memang sedang berusaha. Ia tidak menolak laporan. Ia mencari perangkat yang sama, dan itu lebih baik daripada mencoba di HP sendiri lalu menyerah.',
          'Ada pengalaman yang menguatkannya pula. Bug yang terikat pada satu merek memang ada: kamera yang memberi foto miring, layar berponi yang menutupi judul, atau pengelola baterai bawaan pabrik yang galak. Untuk bug semacam itu, tipe HP adalah kuncinya.',
          'Formulir laporan juga ikut membentuk kebiasaan. Hampir semuanya menanyakan “Tipe HP”, dan jarang yang menanyakan ukuran huruf. Apa yang ditanyakan formulir perlahan dianggap sebagai apa yang penting.') },
      { id: 'apotek', title: 'Tombol yang hilang di HP yang sama', body:
        p('Ambil aplikasi pengingat obat dari sebuah apotek. Seorang pengguna lanjut usia melapor bahwa tombol “Sudah diminum” tidak ada. Kamu meminjam HP bertipe sama, dan tombolnya jelas terlihat di bagian bawah kartu.',
          'Pengguna itu memperbesar huruf HP-nya sampai hampir maksimal supaya nama obat terbaca. Teksnya membengkak, kartunya tidak ikut memanjang, dan tombolnya terdorong keluar. HP pinjamanmu memakai ukuran bawaan, jadi kamu melihat kartu yang rapi.') +
        vs('Dua HP dari kardus yang sama', 'HP pinjaman', 'HP pengguna',
          ['Huruf bawaan', 'Huruf sangat besar'],
          ['Layar bersih', 'Zoom tampilan naik'],
          ['Satu obat', 'Delapan obat'],
          ['Tombol tampak', 'Tombol terdorong']) +
        p('Kamu bisa membeli sepuluh HP bertipe sama dan tetap mendapat hasil yang salah. Sebaliknya, HP apa pun yang ada di laci, dengan ukuran huruf yang dinaikkan, kemungkinan besar akan memperlihatkan masalahnya dalam semenit.') },
      { id: 'harga', title: 'Harga yang dibayar diam-diam', body:
        p('Biaya pertama adalah penantian. Selama HP kembarannya dicari, tidak ada yang mencoba hal lain, karena semua merasa pekerjaannya sedang menunggu barang.',
          'Biaya kedua lebih mahal: ' + b('keyakinan palsu') + '. Setelah mencoba di tipe yang sama dan berhasil, laporan itu terasa sudah diuji dengan benar. Kamu akan lebih berani menutupnya daripada kalau hanya mencoba di HP sendiri. Padahal penyebabnya belum tersentuh.',
          'Biaya ketiga jatuh pada kelompok pengguna tertentu. Orang yang mengubah setelan sering melakukannya karena perlu. Huruf besar untuk mata yang mulai rabun, gerakan dikurangi bagi yang mudah pusing. Kalau setelan mereka tidak pernah kamu tiru, merekalah yang terus-menerus dianggap punya laporan aneh.') },
      { id: 'ganti', title: 'Tiru keadaannya, mulai dari yang murah', body:
        p('Keyakinan yang lebih berguna: ' + b('tipe HP adalah satu baris dari sebuah daftar.') + ' Cari baris yang paling mungkin menjelaskan gejala, dan mulailah dari yang bisa ditiru tanpa membeli apa pun.') +
        table(['Gejala', 'Tiru dulu'],
          ['Tombol terpotong atau hilang', 'Ukuran huruf, zoom tampilan'],
          ['Angka atau tanggal ditolak', 'Bahasa, wilayah, format'],
          ['Jadwal bergeser', 'Zona waktu, jam manual'],
          ['Pemberitahuan terlambat', 'Batas baterai, izin'],
          ['Gagal menyimpan foto', 'Sisa ruang, izin'],
          ['Foto miring, layar berkedip', 'Tipe HP yang sama']) +
        p('Hanya baris terakhir yang benar-benar menunjuk perangkat kerasnya. Lima baris di atasnya bisa dicoba pada HP uji atau emulator dengan mengubah setelan.',
          'Dari tabel itu kamu juga bisa menyusun rutinitas kecil sebelum rilis: buka layar utama sekali dengan huruf terbesar dan sekali dengan bahasa lain. Beberapa menit saja sudah cukup untuk menangkap kerusakan yang paling mencolok.') },
      { id: 'benar', title: 'Kapan kamu memang butuh HP yang sama', body:
        p('Carilah perangkat yang sama kalau gejalanya menyentuh kamera, sensor, sidik jari, Bluetooth, atau tampilan grafis. Begitu pula kalau beberapa laporan datang dari satu merek sementara merek lain tenang. Emulator tidak meniru perangkat keras dan perubahan sistem buatan pabrik dengan setia.',
          'Bahkan saat itu, jangan memakai HP-nya dalam keadaan pabrik. Samakan versi sistem dan setelannya dengan milik pelapor, lalu isi dengan data yang sebanding. HP yang benar dengan keadaan yang salah tetap memberi jawaban yang salah.',
          'Jika tidak ada anggaran untuk membeli, pelapor sendiri memegang perangkat yang paling tepat. Pertanyaan pendek seperti “Apakah hurufnya pernah Ibu besarkan?” gratis, cepat, dan pada kasus apotek tadi langsung menyelesaikan pencarian.',
          'Jadi, lain kali seseorang berkata “kita perlu HP tipe itu”, balas dengan satu pertanyaan: gejalanya menunjuk ke perangkat keras, atau ke sesuatu yang dipilih pemiliknya? Jawabannya menentukan apakah kamu pergi ke toko atau cukup membuka menu Setelan.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w14-17-dua-kolom-gagal-dan-berhasil',
    title: 'Dua Kolom untuk Bug yang Memilih Korban',
    excerpt: 'Metode dua kolom untuk masalah yang hanya muncul di satu perangkat: apa yang diisi, baris mana yang diuji dulu, dan cara membuktikan sebabnya. Ada contohnya.',
    tags: ['Debugging', 'Templat'],
    lead: 'Selembar kertas dan satu garis tegak di tengahnya. Untuk bug yang hanya menimpa satu orang, alat sesederhana itu sering lebih cepat daripada membaca kode dari baris pertama.',
    sections: [
      { id: 'futsal', title: 'Lapangan yang dipesan pada jam yang salah', body:
        p('Seorang pelanggan memesan lapangan futsal pukul 19.00 lewat aplikasi. Di HP-nya, pesanan itu tampil sebagai pukul 20.00. Temannya, yang satu tim dan membuka pesanan yang sama, melihat 19.00. Mereka berdebat, dan pengelola lapangan meneruskan perdebatan itu kepadamu.',
          'Kamu punya satu yang gagal dan satu yang berhasil. Itulah syarat metode ini. Tarik garisnya.') },
      { id: 'isi', title: 'Langkah 1 dan 2: pilih pembanding, isi baris', body:
        p(b('Pilih pembanding yang paling mirip.') + ' Teman satu tim lebih baik daripada HP kantormu, karena kota, jaringan, dan pesanannya sama. Makin mirip kedua kolom, makin sedikit baris yang berbeda.',
          b('Isi baris yang sama untuk keduanya.') + ' Lima kelompok ini cukup untuk memulai. Tulis nilai yang kamu lihat sendiri atau yang dikirim sebagai gambar. Jangan menulis “sama” berdasarkan perkiraan.') +
        table(['Baris', 'Gagal', 'Berhasil'],
          ['Versi aplikasi', '3.2', '3.2'],
          ['Versi sistem', 'Android 14', 'Android 13'],
          ['Bahasa', 'Indonesia', 'Indonesia'],
          ['Zona waktu', 'WITA, manual', 'WIB, otomatis'],
          ['Format jam', '24 jam', '24 jam'],
          ['Ukuran huruf', 'Besar', 'Biasa'],
          ['Izin', '?', 'Lokasi: ya'],
          ['Hemat baterai', 'Menyala', 'Mati'],
          ['Sisa ruang', '2 GB', '30 GB']) +
        p('Tanda tanya di kolom gagal sengaja dibiarkan. Baris kosong adalah pekerjaan yang belum selesai, dan jauh lebih jujur daripada isian yang ditebak.') },
      { id: 'urut', title: 'Langkah 3: urutkan baris yang berbeda', body:
        p('Lima baris berbeda: versi sistem, zona waktu, ukuran huruf, hemat baterai, dan sisa ruang. Ditambah satu yang belum diketahui. Kamu tidak perlu menguji semuanya dengan urutan acak. Nilai masing-masing dengan dua pertanyaan: seberapa masuk akal ia menjelaskan gejala, dan seberapa mudah ia diubah?') +
        quad('Mana yang diuji dulu?', 'Mulai dari kotak yang ditandai.',
          ['Sulit diubah', 'Mudah diubah'], ['Menjelaskan', 'Kurang cocok'],
          [['Versi sistem', 'Mungkin, tapi repot'], ['Zona waktu', 'Selisihnya pas 1 jam'], ['Sisa ruang', 'Tinggalkan dulu'], ['Ukuran huruf', 'Cepat, tapi jauh']], 1) +
        p('Zona waktu menang di kedua pertanyaan. Gejalanya selisih satu jam, dan jam WITA memang selalu satu jam di depan WIB. Ukuran huruf mudah diubah, tetapi sulit membayangkan huruf besar menggeser jam.') },
      { id: 'uji', title: 'Langkah 4 dan 5: ubah satu, lalu kembalikan', body:
        p('Dengan izin pemiliknya, ubah zona waktu ke otomatis dan buka pesanan itu lagi. Tampil 19.00. Kembalikan ke WITA manual. Tampil 20.00. Gejalanya patuh mengikuti satu baris, dan kamu mendapat sebabnya.',
          'Pelanggan itu ternyata baru pulang dari Makassar dan pernah menyetel jamnya dengan tangan. Aplikasimu menerjemahkan waktu pesanan ke zona HP. Untuk panggilan video antarkota itu tepat. Untuk lapangan futsal yang tidak bisa berpindah tempat, jam yang benar adalah ' + b('jam di lokasi lapangan') + '.',
          'Lihat bagaimana perbaikannya berubah. Kalau berhenti di setelan, kamu hanya akan menyuruh pelanggan membetulkan jam. Setelah tahu mekanismenya, kamu bisa menampilkan waktu menurut zona lapangan, dengan label “WIB” di sebelahnya, untuk semua orang.') },
      { id: 'jauh', title: 'Kalau pemilik HP-nya jauh', body:
        p('Tidak semua kolom bisa diisi sambil duduk bersama. Untuk pelanggan di kota lain, minta gambar halaman setelan yang relevan, satu per satu, dan mulai dari baris yang menurutmu paling menjelaskan gejala. Meminta sembilan gambar sekaligus biasanya berakhir dengan dua gambar dan percakapan yang berhenti.',
          'Kolom pembandingnya bisa kamu buat sendiri. Isi HP uji dengan versi yang sama dan buka pesanan yang setara, lalu tiru satu baris dari kolom gagal. Pada kasus futsal, mengubah zona waktu HP uji ke WITA sudah cukup untuk memunculkan pukul 20.00 tanpa merepotkan siapa pun.') },
      { id: 'salin', title: 'Templat dan pemeriksaan akhir', body:
        pre('Gejala  : [satu kalimat]\n                 GAGAL        BERHASIL\nAplikasi       : [     ]      [     ]\nSistem         : [     ]      [     ]\nBahasa/wilayah : [     ]      [     ]\nZona waktu     : [     ]      [     ]\nFormat jam     : [     ]      [     ]\nUkuran huruf   : [     ]      [     ]\nIzin           : [     ]      [     ]\nHemat baterai  : [     ]      [     ]\nSisa ruang     : [     ]      [     ]\n\nDiuji: [baris] -> [hasil]\nDikembalikan: [hasil]') +
        checks('Sebelum menyebut sebabnya',
          'Pembandingnya sudah diulang dan memang berhasil',
          'Setiap isian kulihat, tidak kutebak',
          'Hanya satu baris yang kuubah tiap percobaan',
          'Gejala hilang saat diubah, muncul lagi saat dikembalikan',
          'Setelan pemilik HP sudah kupulihkan',
          'Aku bisa menjelaskan bagaimana baris itu merusak hasil') +
        p('Bagaimana kalau semua baris yang berbeda sudah diuji dan gejalanya tetap? Berarti pembedanya belum ada di daftar. Tambahkan baris akun, jaringan, urutan langkah, dan kapan aplikasi terakhir diperbarui.',
          'Metode ini juga punya batas. Ia menuntut pembanding yang berhasil dan gejala yang stabil. Untuk bug yang datang sesekali, catat dulu kapan ia muncul sampai polanya terlihat, baru tarik garis di kertasmu.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w14-18-setelan-yang-kamu-anggap-sama',
    title: 'Setelan Mana yang Kamu Anggap Milik Semua Orang?',
    excerpt: 'Aplikasimu menyimpan anggapan tentang HP penggunanya. Tinjau bahasa, huruf, jam, dan izin lewat pertanyaan yang memperlihatkan siapa yang selama ini terlewat.',
    tags: ['Pola Pikir', 'Pengujian'],
    lead: 'Ambil HP-mu, buka menu Setelan, dan gulir perlahan. Hampir setiap baris di sana adalah pilihan yang pernah kamu buat, atau pilihan bawaan yang diam-diam kamu kira dipakai semua orang.',
    sections: [
      { id: 'cermin', title: 'Mulai dari HP-mu sendiri', body:
        p('Tulis lima setelan HP yang kamu pakai untuk mencoba aplikasi: bahasa, ukuran huruf, format jam, mode gelap atau terang, dan mode hemat baterai. Lakukan dari ingatan dulu, baru periksa. Kalau ada yang meleset, itu pertanda pertama. Kamu tidak menganggapnya sebagai pilihan.',
          'Lima baris itu adalah pengguna yang paling teruji bagi aplikasimu. Setiap layar pernah dilihat dengan setelan tersebut, berulang-ulang. Orang yang setelannya jauh dari situ memakai versi aplikasi yang hampir belum pernah kamu lihat.') },
      { id: 'tanya', title: 'Lima pertanyaan, satu aplikasi', body:
        p('Pilih satu aplikasi yang kamu kerjakan. Sebagai bandingan, bayangkan aplikasi koperasi simpan pinjam yang anggotanya pedagang pasar dari berbagai usia.') +
        ol(b('Kalau huruf dibesarkan sampai maksimal, tombol mana yang pertama hilang?') + ' Tebak dulu sebelum mencoba.',
          b('Di mana kamu mengubah teks menjadi angka?') + ' Apa yang terjadi pada “1.500,50” dan “1,500.50”?',
          b('Apakah ada keputusan yang bergantung pada jam HP?') + ' Misalnya jatuh tempo, diskon harian, atau batas pengajuan.',
          b('Izin mana yang kamu anggap pasti diberikan?') + ' Apa yang tampil kalau ditolak?',
          b('Setelan pengguna apa yang terakhir kali mengejutkanmu?') + ' Bagaimana kamu akhirnya tahu?') },
      { id: 'arti', title: 'Yang terungkap dari jawabanmu', body:
        anatomy('Satu kalimat, tiga anggapan', 'Kalimat dari layar koperasi. Setiap bagiannya bergantung pada sesuatu di HP anggota.',
          ['Bayar Rp1.500,50', 'Format angka mengikuti wilayah atau ditentukan aplikasi?'],
          ['sebelum pukul 17.00', 'Jam HP, jam server, atau jam kantor koperasi?'],
          ['lalu tekan Kirim', 'Masih terlihat dengan huruf besar?']) +
        p('Kalau tebakanmu di pertanyaan pertama tepat, kamu sebenarnya sudah tahu ada masalah dan belum memperbaikinya. Kalau meleset, kamu belum mengenal layarmu sendiri dalam keadaan itu. Keduanya berguna, dan tindak lanjutnya berlainan: yang satu perlu dijadwalkan, yang lain perlu dilihat.',
          'Pertanyaan kedua dan ketiga membawa risiko terbesar bagi koperasi. Tombol yang terpotong membuat orang mengeluh. Angka yang salah baca bisa mengubah 1.500 menjadi 1,5 tanpa pesan apa pun, dan jam HP yang keliru bisa membuat angsuran terlihat terlambat. Dahulukan setelan yang dapat menghasilkan data salah secara diam-diam.',
          'Pada pertanyaan keempat, jawaban “tidak tahu” sangat lazim. Pembuat aplikasi umumnya menekan Izinkan sekali, berbulan-bulan lalu, dan sejak itu tidak pernah melihat jalan yang satunya.') },
      { id: 'kejutan', title: 'Bagaimana kejutan itu sampai kepadamu', body:
        p('Jawaban kelima menunjukkan seberapa baik salurannya. Kalau kamu tahu dari pengguna yang sabar menjelaskan, kamu beruntung punya pengguna seperti itu. Kalau tahu dari catatan error, alatmu bekerja. Kalau tahu dari rekan yang kebetulan memakai huruf besar, pengetahuanmu bergantung pada siapa yang duduk di dekatmu.',
          'Kalau kamu tidak ingat satu pun, pikirkan dua penjelasan. Aplikasimu mungkin memang sudah tahan banting. Atau orang yang tersandung sudah pergi tanpa memberi tahu, dan kamu menyebut ketenangan itu sebagai kualitas.',
          'Cara membedakannya cukup sederhana: jalani aplikasimu sekali dengan setelan yang tidak biasa. Kalau dalam lima menit kamu menemukan satu kerusakan, penjelasan kedua lebih mungkin.') },
      { id: 'siapa', title: 'Siapa yang ada di balik setelan itu', body:
        p('Coba kembali ke anggota koperasi yang tadi kamu bayangkan. Pedagang yang matanya mulai rabun membesarkan huruf. Pedagang yang berjualan sejak subuh menyalakan penghemat baterai supaya HP bertahan sampai sore. Pedagang yang memakai HP lungsuran anaknya mewarisi bahasa dan setelan yang tidak ia pilih.',
          'Untuk setiap setelan yang belum pernah kamu coba, tulis satu alasan mengapa orang waras memilihnya. Latihan ini mengubah nada pekerjaanmu. Setelan yang tadinya terasa sebagai kasus pinggiran menjadi kebutuhan seseorang, dan lebih mudah memutuskan mana yang layak didahulukan.') },
      { id: 'langkah', title: 'Satu langkah: setelan tamu', body:
        p('Pilih satu setelan dari daftar ini dan pakai di HP utamamu selama satu hari penuh, termasuk untuk hal di luar pekerjaan.') +
        ul('Huruf pada ukuran terbesar.', 'Bahasa HP yang berbeda dari bahasa kerjamu, asalkan kamu masih bisa menemukan jalan pulang ke menu Setelan.',
          'Mode hemat baterai menyala sejak pagi.', 'Izin notifikasi atau lokasi dicabut dari aplikasimu.') +
        p('Seharian memberi pengalaman yang tidak didapat dari percobaan dua menit. Kamu akan merasakan bagian mana yang sekadar kurang rapi, dan bagian mana yang membuat orang ingin melempar HP-nya.',
          'Catat paling banyak tiga temuan. Pilih satu yang paling merugikan, lalu tulis sebagai tiket dengan setelannya disebutkan jelas. Setelah itu kembalikan HP-mu seperti semula.',
          'Tidak semua gabungan harus kamu dukung dengan sempurna. Tim kecil punya waktu terbatas, dan memilih itu wajar. Yang perlu dihindari adalah memilih tanpa sadar. Begitu kamu bisa menyebutkan setelan mana yang sudah dicoba dan mana yang belum, anggapan tadi berubah menjadi keputusan, dan keputusan bisa ditinjau lagi kapan saja.') },
    ],
  },
];
