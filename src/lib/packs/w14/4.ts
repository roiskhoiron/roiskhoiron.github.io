import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, iceberg, receipt, cycle, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w14-19-sepuluh-menit-di-samping-hp-pelapor',
    title: 'Sepuluh Menit di Samping HP yang Bermasalah',
    excerpt: 'Semalaman membaca kode belum tentu mengalahkan sepuluh menit melihat HP pelapor langsung. Begini cara mendampingi tanpa mengubah hal yang sedang kamu cari.',
    tags: ['Debugging', 'Riset pengguna'],
    lead: 'Ada petunjuk yang tidak pernah masuk laporan, karena pelapornya merasa itu biasa saja. Untuk menemukannya, kamu perlu melihat layar yang sama dengan yang ia lihat setiap hari.',
    sections: [
      { id: 'kantin', title: 'Layar yang akhirnya kamu lihat sendiri', body:
        p('Aplikasi absensi pabrik menolak satu karyawan. Pesannya “Jam masuk tidak valid”, sementara di HP-mu dan HP rekan kerjanya semua lancar. Kamu sudah membaca kode sampai larut dan tidak menemukan yang salah.',
          'Sore berikutnya kamu datang ke kantin pabrik dan meminta waktu sepuluh menit. Karyawan itu menyalakan HP seperti biasa. Sebelum aplikasinya terbuka, matamu berhenti di pojok atas: 6:48 PM. Di HP-mu sendiri tertulis 18.48.',
          'Dua huruf itu cukup untuk mengingatkanmu pada kode lama. Aplikasi mengambil jam sebagai teks mengikuti setelan HP, menampilkannya, lalu mengirim teks yang sama ke server. Server hanya mengenal format 24 jam, jadi teks yang berisi huruf ditolak.') },
      { id: 'tak-dilaporkan', title: 'Kenapa petunjuk itu tidak pernah dilaporkan', body:
        p('Pelapor tidak menyembunyikan apa pun. Format jam di HP-nya diganti anggota keluarga beberapa hari sebelumnya supaya lebih gampang dibaca, dan sejak itu ia melihatnya puluhan kali sehari. Sesuatu yang dilihat terus-menerus berhenti terasa seperti informasi.',
          'Dari sisimu, jam itu juga sudah tampak di tangkapan layar pertama. Kamu melewatinya karena sedang mencari di tengah gambar, tempat kotak merahnya berada.') +
        iceberg('Laporan absen yang ditolak', 'Bagian bawah hanya terlihat kalau kamu memandang seluruh HP, termasuk pinggirannya.', '“Jam masuk tidak valid”',
          'Format jam 12 jam', 'Kapan setelan itu berubah', 'Siapa yang mengubahnya', 'Urutan yang dilakukan sebelum menekan tombol') +
        p('Pertanyaan “ada yang berubah belakangan ini?” biasanya dijawab “tidak ada”. Jawaban itu jujur. Orang mengingat perubahan besar, misalnya ganti HP, dan tidak menghitung satu sakelar di menu Setelan.') +
        p('Karena itu, pertanyaan langsung lebih jarang berhasil daripada melihat. Kamu tidak bisa meminta orang menyebut sesuatu yang ia sendiri tidak tahu penting. Yang bisa kamu lakukan adalah menempatkan matamu di sana.') },
      { id: 'menonton', title: 'Menonton dulu, menyentuh belakangan', body:
        p('Godaan terbesar saat sudah duduk di sampingnya adalah meminjam HP itu lalu menekan sendiri. Kalau kamu lakukan, yang teruji adalah kebiasaanmu. Kamu akan membuka aplikasi dari ikon, padahal ia selalu masuk lewat notifikasi. Kamu menunggu halaman selesai dimuat, padahal ia langsung menekan.',
          'Biarkan pemiliknya yang memegang. Minta ia mengerjakan seperti hari biasa, lalu diam. Kalimat pembukanya bisa sesederhana ini:') +
        quote('“Saya mau lihat cara kerjanya sehari-hari. Lakukan seperti biasa saja ya, saya tidak akan memotong. Yang salah aplikasinya, jadi santai saja.”') +
        p('Bagian terakhir penting. Orang yang merasa sedang diuji akan bekerja lebih hati-hati daripada biasanya, dan kehati-hatian itu bisa membuat bugnya tidak muncul.') },
      { id: 'buktikan', title: 'Hilangkan, lalu munculkan lagi', body:
        p('Melihat 6:48 PM baru memberimu dugaan. Supaya menjadi bukti, dugaan itu harus bisa dinyalakan dan dimatikan seperti lampu. Minta izin mengubah setelan jam, lalu jalankan urutan pendek.') +
        story('Dugaan yang diuji bolak-balik', 'Satu setelan diubah, sisanya dibiarkan. Hasilnya mengikuti setelan itu ke dua arah.',
          { at: 'Awal', title: 'Format 12 jam', text: 'Tombol Masuk ditekan. Ditolak.', mood: 'down' },
          { at: 'Diubah', title: 'Format 24 jam', text: 'Tombol yang sama ditekan. Diterima.', mood: 'up' },
          { at: 'Kembali', title: 'Format 12 jam lagi', text: 'Ditolak lagi. Dugaannya kuat.', tag: 'langkah kunci', mood: 'down' }) +
        p('Banyak orang berhenti di langkah kedua karena layarnya sudah hijau. Padahal hijau bisa datang dari kebetulan: jaringan baru pulih, atau aplikasi baru dibuka ulang. Langkah ketiga menyingkirkan kebetulan itu.') },
      { id: 'jauh', title: 'Kalau kamu tidak bisa datang', body:
        p('Pertemuan langsung sering tidak mungkin. Panggilan video dengan berbagi layar sudah memberimu sebagian besar manfaatnya. Rekaman layar satu menit juga menolong, asalkan perekamannya dimulai dari layar utama supaya jam, sinyal, dan cara masuknya ikut terekam.',
          'Ingatkan pelapor untuk menutup percakapan pribadi dan menonaktifkan notifikasi sebelum berbagi layar. Kamu datang untuk satu halaman, dan ia berhak menjaga sisanya.',
          'Cara ini juga punya batas. Kalau catatan error sudah menunjuk satu baris yang jelas keliru, perbaiki saja. Kunjungan paling berharga untuk masalah yang menimpa sedikit orang dan tidak mau muncul di mejamu.') },
      { id: 'pulang', title: 'Yang kamu bawa pulang', body:
        p('Sepulang dari sana, tulis tiga hal selagi segar: setelan yang memicu, urutan untuk memunculkannya, dan hal lain yang sempat membuatmu heran. Dua yang pertama menyelesaikan bug ini. Yang ketiga sering menjadi perbaikan berikutnya, misalnya tombol yang ternyata selalu ditekan dua kali karena reaksinya lambat.',
          'Jangan lupa mengembalikan setelan HP itu ke pilihan pemiliknya. Jam 12 jam adalah haknya. Menyesuaikan diri adalah tugas aplikasimu.') +
        p('Terakhir, kabari pelapor apa yang ditemukan dan kapan perbaikannya terpasang. Ia sudah meminjamkan waktunya, dan kabar itu yang membuatnya mau melapor lagi lain kali. Sebutkan juga jalan sementaranya, misalnya memakai format 24 jam sampai versi baru keluar, supaya absennya tidak ditolak lagi besok malam.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w14-20-petunjuk-sebelum-tombol-ditekan',
    title: 'Saat Petunjuknya Muncul Sebelum Tombol Ditekan',
    excerpt: 'Kamu datang untuk melihat satu tombol, lalu ada yang janggal di layar kunci. Kenali momen itu dan isi sepuluh menit pendampinganmu dengan urutan yang aman.',
    tags: ['Debugging', 'Observasi'],
    lead: 'Aplikasinya belum dibuka. Layar HP baru saja menyala, dan ada sesuatu di sana yang tidak cocok dengan hari ini.',
    sections: [
      { id: 'momen', title: 'Di meja peminjaman', body:
        p('Kamu merawat aplikasi perpustakaan kota. Seorang anggota mengeluh: buku yang baru dipinjam kemarin sudah dianggap terlambat. Di akunmu, hitungan harinya benar. Di komputer petugas juga benar. Akhirnya kalian bertemu di meja peminjaman.',
          'Ia menyalakan HP untuk menunjukkan halaman pinjaman. Pada layar kunci tertulis hari Jumat. Padahal kamu yakin ini hari Rabu, karena tadi pagi kamu masih mengeluh soal rapat hari Rabu.',
          'Ia mengusap layar dan terus bercerita. Baginya tidak ada yang aneh. Tanggal itu sudah begitu sejak keponakannya memajukan kalender HP demi hadiah harian di sebuah permainan.') +
        p('Tidak seorang pun akan menuliskan hal itu di formulir laporan. Ia bahkan sempat meminta maaf karena merasa lupa mengembalikan buku, padahal bukunya baru berumur sehari di tangannya.') },
      { id: 'terjadi', title: 'Apa yang baru saja kamu tangkap', body:
        p('Aplikasi menghitung keterlambatan memakai tanggal HP. Selama semua HP menyetel tanggal otomatis, cara itu terlihat baik-baik saja. Begitu satu orang memajukan kalendernya, buku yang baru dipinjam mendadak lewat tenggat.',
          'Perhatikan bahwa petunjuknya muncul di luar aplikasimu. Kalau tadi kamu hanya meminta rekaman halaman pinjaman, yang terlihat adalah tulisan “Terlambat” dan tidak ada yang lain.',
          'Momen seperti ini mudah lolos karena perhatianmu sudah tertuju pada tombol yang dilaporkan. Kamu sibuk menyiapkan mata untuk adegan utama, sementara jawabannya lewat di adegan pembuka.') },
      { id: 'tanda', title: 'Tanda yang layak membuatmu berhenti', body:
        p('Sebelum aplikasi dibuka pun, sebuah HP sudah bercerita banyak. Beberapa hal ini murah untuk diperhatikan:') +
        table(['Yang terlihat', 'Kemungkinan artinya'],
          ['Tanggal atau jam meleset', 'Waktu disetel manual'],
          ['Huruf sangat besar', 'Tata letakmu mungkin terpotong'],
          ['Baterai berwarna lain', 'Mode hemat daya sedang aktif'],
          ['Ikon bulan atau lonceng dicoret', 'Notifikasi dibisukan'],
          ['Peringatan memori penuh', 'Aplikasi bisa gagal menyimpan'],
          ['Aplikasi dibuka dari tautan', 'Jalur masuknya berbeda dari jalurmu']) +
        p('Tidak satu pun dari tanda itu membuktikan penyebabnya. Tugasnya hanya menunjukkan perbedaan antara HP di depanmu dan HP di sakumu.') +
        p('Kamu juga boleh membandingkan dengan HP sendiri secara terang-terangan. Letakkan keduanya berdampingan di meja, buka layar yang sama, lalu cari bagian yang tampak berbeda. Cara ini membantu ketika kejanggalannya halus, misalnya nama hari yang berbahasa lain atau angka yang memakai titik di tempat yang biasanya koma.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama, menit demi menit', body:
        p('Saat matamu menangkap kejanggalan, dorongan pertama adalah berseru, “Nah, ini dia!” Tahan dulu. Kalau kamu langsung membetulkan tanggalnya, bugnya hilang dan kamu belum sempat melihatnya terjadi.') +
        story('Urutan yang menjaga bukti', 'Pembagian menitnya contoh. Intinya: catat, lihat bugnya, baru ubah.',
          { at: 'Menit 0–1', title: 'Catat diam-diam', text: 'Tulis “tanggal HP Jumat, seharusnya Rabu”.' },
          { at: 'Menit 1–4', title: 'Biarkan ia lanjut', text: 'Lihat halaman pinjaman seperti yang ia lihat setiap hari.' },
          { at: 'Menit 4–5', title: 'Tanya dengan netral', text: '“Tanggal di HP ini memang disetel begini?”' },
          { at: 'Menit 5–8', title: 'Ubah dengan izin', text: 'Tanggal otomatis dinyalakan. Label terlambat hilang.', mood: 'up' },
          { at: 'Menit 8–10', title: 'Kembalikan sebentar', text: 'Label muncul lagi. Dugaanmu terbukti.', tag: 'bukti', mood: 'up' }) +
        p('Sebelum pamit, nyalakan lagi pilihan yang ia inginkan, dan sampaikan apa yang akan kamu perbaiki. Untuk kasus ini: tenggat dihitung oleh server, dan HP hanya menampilkannya.') },
      { id: 'kalimat', title: 'Kalimat yang membuat orang merasa disalahkan', body:
        p('Ada perbedaan besar antara “oh, tanggalnya Ibu salah” dan “aplikasi kami terlalu percaya pada tanggal HP”. Keduanya menjelaskan kejadian yang sama. Kalimat pertama membuat orang malu, lalu kesulitan berikutnya tidak akan ia laporkan.',
          'Memajukan kalender juga tidak melanggar aturan apa pun. HP memang menyediakan tombolnya. Aplikasi yang menghitung denda seharusnya sudah menduga bahwa tombol itu akan dipakai.') },
      { id: 'meleset', title: 'Kalau kejanggalannya ternyata tidak bersalah', body:
        p('Kadang tanggalnya sudah dibetulkan dan label terlambat tetap ada. Itu juga hasil. Coret dugaan itu, kembalikan setelannya, dan teruskan menonton. Jangan jatuh cinta pada petunjuk pertama hanya karena ia muncul dengan cara yang dramatis.',
          'Kalau sepuluh menit habis tanpa kepastian, minta izin memotret halaman setelan yang relevan dan catat tiga kejanggalan teratas. Kamu pulang dengan daftar yang bisa ditiru di meja, dan pelapor kembali ke urusannya tepat waktu.') +
        p('Satu catatan tentang keamanan: jangan memajukan atau memundurkan tanggal terlalu lama di HP orang lain. Aplikasi perbankan, kode masuk sekali pakai, dan alarm bisa ikut kacau. Kalau perlu percobaan panjang, tiru tanggalnya di HP ujimu sendiri.',
          'Setelah kembali ke meja, tambahkan satu pertanyaan ke rancangan fitur berikutnya: nilai ini berasal dari HP atau dari server? Untuk denda, kuota, dan masa berlaku, jawabannya hampir selalu sebaiknya server.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w14-21-teks-untuk-mata-data-untuk-mesin',
    title: 'Teks untuk Mata, Data untuk Mesin',
    excerpt: 'Jam, tanggal, dan angka punya dua wujud: yang enak dibaca orang dan yang pasti bagi komputer. Saat keduanya tertukar, setelan pengguna berubah menjadi bug.',
    tags: ['Format data', 'Rancangan'],
    lead: 'Tulisan “03/04” bisa berarti tiga April, bisa berarti empat Maret. Manusia menebak dari konteks. Komputer memilih salah satu, lalu melanjutkan pekerjaannya tanpa ragu.',
    sections: [
      { id: 'dua-wujud', title: 'Satu nilai, dua wujud', body:
        p('Ambil contoh keberangkatan bus malam. Nilainya satu: sebuah titik waktu. Wujudnya bisa banyak. Penumpang di Bandung membaca “18.48”, penumpang lain membaca “6:48 PM”, dan keduanya benar karena mengikuti selera pemilik HP.',
          'Mesin membutuhkan wujud yang berbeda. Ia tidak punya selera, dan ia tidak bisa bertanya balik. Untuknya, waktu perlu ditulis dalam satu bentuk yang tidak bisa ditafsirkan dua kali.') +
        vs('Jam berangkat yang sama', 'Untuk dibaca orang', 'Untuk dikirim ke server',
          ['18.48 atau 6:48 PM', '2027-04-08T18:48:00+07:00'],
          ['Mengikuti bahasa HP', 'Selalu sama di semua HP'],
          ['Boleh disingkat', 'Lengkap dengan zona waktu'],
          ['Boleh berubah kapan saja', 'Berubah hanya lewat kesepakatan']) +
        p('Prinsipnya pendek: ' + b('ubah menjadi teks sedekat mungkin dengan mata, dan simpan sebagai data selama mungkin sebelum itu.')) +
        p('Dalam aplikasi bus tadi, server menyimpan titik waktunya, aplikasi menerimanya sebagai data, dan baru pada saat menggambar layar ia berubah menjadi teks sesuai selera pemilik HP. Kalau penumpang mengganti format jam, hanya gambar terakhir yang ikut berubah.') },
      { id: 'kenapa', title: 'Kenapa keduanya begitu mudah tertukar', body:
        p('Karena di HP pembuatnya, keduanya sering tampak identik. Kalau HP-mu memakai format 24 jam, teks di layar kebetulan cocok dengan yang diterima server. Kode yang keliru pun lulus setiap kali kamu mencobanya.',
          'Godaannya juga nyata. Teksnya sudah ada di layar, tinggal diambil dan dikirim. Membuat bentuk kedua terasa seperti kerja ganda, sampai seseorang dengan setelan berbeda membuka aplikasimu.') +
        pre('// rapuh: teks layar dipakai sebagai data\nkirim({ jam: labelJam.text })\n\n// kokoh: nilai dikirim, teks dibuat terpisah\nconst berangkat = new Date(jadwal.waktu)\nlabelJam.text = berangkat.toLocaleTimeString()\nkirim({ jam: berangkat.toISOString() })') +
        p('Baris terakhir menghasilkan waktu dalam UTC, ditandai huruf Z di ujungnya. Itu sama sahnya dengan bentuk +07:00, sebab keduanya menunjuk detik yang sama. Yang harus dihindari adalah jam tanpa keterangan zona sama sekali.') },
      { id: 'angka', title: 'Angka punya jebakan yang sama', body:
        p('Koperasi yang mencatat timbangan gabah akan bertemu masalah serupa. Orang Indonesia menulis satu setengah sebagai “1,5”. HP berbahasa Inggris menampilkannya “1.5”. Lalu “1.250” berarti seribu dua ratus lima puluh di satu tempat, dan satu koma dua lima di tempat lain.',
          'Kesalahan jam biasanya ditolak, jadi kamu tahu ada yang salah. Kesalahan angka lebih licik karena bisa diterima. Timbangan 1.250 kilogram tersimpan sebagai 1,25, laporan tetap terbit, dan tidak ada kotak merah yang muncul.') +
        table(['Jenis', 'Teks yang rawan', 'Bentuk data'],
          ['Tanggal', '03/04/2027', '2027-04-03'],
          ['Pecahan', '1,5 atau 1.5', 'angka 1.5, tanpa kutip'],
          ['Uang', 'Rp1.250.000', '1250000 dan kode IDR'],
          ['Pilihan', '“Lunas” atau “Paid”', 'kode tetap, misalnya PAID']) +
        p('Baris terakhir sering terlupa. Kalau status dibandingkan memakai tulisan yang tampil, menambah bahasa baru akan merusak logika yang tidak ada hubungannya dengan terjemahan.') },
      { id: 'luar', title: 'Contoh dari luar aplikasi', body:
        p('Dapur restoran memakai pemisahan ini setiap hari. Di menu tertulis nama yang menggugah selera, sedangkan di kertas pesanan tertulis kode dan jumlah. Kalau nama di menu diganti untuk musim liburan, dapur tidak perlu belajar ulang karena kodenya tetap.',
          'Bayangkan bila kertas pesanan hanya memuat nama hiasan itu. Setiap perubahan kata di menu berisiko mengeluarkan hidangan yang salah.') },
      { id: 'batas', title: 'Di mana prinsip ini melonggar', body:
        p('Ada data yang memang berupa teks. Nama orang, catatan alergi, dan alamat tidak punya bentuk baku yang lebih benar daripada yang ditulis pemiliknya. Simpan apa adanya.',
          'Untuk waktu, kebutuhannya juga beragam. Tanggal lahir adalah tanggal di kalender, jadi menempelkan zona waktu justru bisa menggesernya sehari. Jadwal rutin seperti “setiap Senin pukul 07.00 di Makassar” perlu menyimpan jam setempat beserta nama zonanya, misalnya ' + c('Asia/Makassar') + '.',
          'Format baku juga tidak menjamin isinya benar. HP yang jamnya disetel mundur akan mengirim waktu keliru dalam format sempurna. Bila akibatnya penting, seperti upah atau denda, catat pula kapan server menerimanya.') },
      { id: 'cek', title: 'Cara cepat mencarinya di kodemu', body:
        p('Cari tempat yang mengambil isi label, kotak teks, atau hasil fungsi format, lalu mengirimkannya ke server atau membandingkannya dalam ' + c('if') + '. Setiap temuan adalah satu tempat yang bergantung pada setelan orang lain. Setelah itu ganti bahasa HP uji ke Inggris, pakai format 12 jam, dan ulangi satu alur penting dari awal sampai akhir.') +
        p('Kalau kamu menemukan banyak tempat sekaligus, dahulukan yang menyentuh uang, stok, dan waktu kerja. Di sana satu salah tafsir punya akibat bagi orang lain. Label yang hanya tampil di layar boleh menunggu giliran.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w14-22-datang-ke-pengguna-buang-waktu',
    title: 'Mitos: Datang ke Pengguna Itu Buang Waktu',
    excerpt: 'Programmer hebat konon bisa menemukan semuanya dari meja. Hitung dulu biaya menebak dari jauh, lalu putuskan kapan sebuah kunjungan justru jalan tercepat.',
    tags: ['Debugging', 'Kerja tim'],
    lead: 'Perjalanan satu jam mudah terlihat di kalender. Empat hari menebak dari meja tidak pernah tercatat di mana pun, jadi keduanya jarang dibandingkan dengan adil.',
    sections: [
      { id: 'menarik', title: 'Kenapa keyakinan ini terasa masuk akal', body:
        p('Di meja, kamu punya kode, catatan server, dan dua layar. Di tempat pengguna, kamu hanya punya kursi plastik dan HP orang lain. Wajar kalau meja terasa seperti tempat bekerja yang sebenarnya.',
          'Ada juga soal gengsi. Cerita yang sering dikagumi adalah tentang orang yang membaca beberapa baris kode lalu langsung tahu penyebabnya. Pergi melihat pengguna terdengar seperti mengaku tidak sanggup menemukannya sendiri.',
          'Dan sering kali meja memang cukup. Karena berhasil berkali-kali, kamu terus memakainya pada masalah yang jenisnya berbeda.') },
      { id: 'contoh', title: 'Tiket yang tidak selesai-selesai', body:
        p('Sebuah klinik memakai aplikasi antrean buatanmu. Petugas loket melapor bahwa nomor antrean sering terlewat. Dari meja, kamu memeriksa urutan nomor di database. Rapi, tidak ada yang hilang. Tiketnya ditutup, lalu dibuka lagi dua hari kemudian.',
          'Setelah itu dimulailah tebak-tebakan. Kamu menambah catatan, merilis versi baru, meminta petugas mencoba, menunggu kabar. Setiap putaran memakan sehari karena petugas hanya sempat membalas setelah loket tutup.') +
        receipt('Struk menebak dari jauh', 'Angkanya contoh. Yang penting adalah barisnya, karena sebagian besar tidak pernah kamu hitung.', 'Hampir seminggu',
          ['Tanya jawab lewat pesan', '2 hari menunggu'], ['Versi percobaan', '3 kali rilis'], ['Waktu petugas mencoba', 'di luar jam kerja'], ['Pasien yang terlewat', 'terus terjadi'], ['Kepercayaan petugas', 'berkurang']) +
        p('Andaikan kamu duduk dekat loket setengah jam. Kamu akan melihat petugas menekan “Panggil”, layar tidak bereaksi selama dua detik, lalu ia menekan sekali lagi. Dua nomor maju sekaligus. Databasenya benar. Yang tidak tercatat adalah jari yang ragu.') +
        p('Dugaanmu selama ini hanya mencakup hal yang bisa dicatat komputer. Ketukan ganda memang bisa kamu rekam, tetapi kamu baru akan merekamnya setelah curiga bahwa ketukan ganda itu ada.') },
      { id: 'ganti', title: 'Apa yang sebaiknya kamu percayai', body:
        p('Meja dan lapangan menjawab pertanyaan yang berlainan. Kode menunjukkan apa yang ' + b('bisa') + ' terjadi. Melihat orang bekerja menunjukkan apa yang ' + b('memang') + ' terjadi. Kamu butuh yang kedua ketika yang pertama tidak lagi memberi dugaan baru.',
          'Kunjungan juga tidak harus berupa perjalanan. Pilih yang paling murah lebih dulu:') +
        ol(b('Rekaman layar') + ' yang dimulai dari layar utama. Cocok untuk bug yang mudah dimunculkan pelapor.',
          b('Panggilan video dengan berbagi layar.') + ' Cocok kalau kamu perlu bertanya sambil melihat.',
          b('Datang langsung.') + ' Cocok kalau ruangan ikut berperan: antrean, kebisingan, printer, sinyal, sarung tangan, atau HP yang dipakai bergantian.') +
        p('Contoh loket tadi masuk kelompok ketiga. Rekaman layar akan menunjukkan dua ketukan, tetapi tidak menunjukkan pasien berdiri tak sabar yang membuat petugas menekan lebih cepat.') +
        p('Ada keuntungan kedua yang jarang disebut. Saat melihat langsung, kamu juga tahu ongkos bug itu bagi orangnya. Di tiket tertulis “nomor terlewat”. Di loket, kamu melihat petugas harus memanggil nama tanpa pengeras suara dan meminta maaf kepada pasien lanjut usia. Prioritas perbaikannya mendadak lebih mudah kamu putuskan.') },
      { id: 'benar', title: 'Kapan mitos ini ada benarnya', body:
        p('Kunjungan yang buruk memang membuang waktu. Datang tanpa pertanyaan, meminta orang bercerita bebas, lalu pulang dengan daftar keinginan fitur tidak akan menemukan bug.',
          'Ada pula masalah yang tidak terlihat dari samping pengguna. Kalau semua orang gagal masuk sejak pagi, yang harus kamu lihat adalah server. Kalau catatan error menunjuk satu baris dengan jelas, melihat wajah pengguna yang kesal tidak menambah keterangan.') +
        table(['Keadaan', 'Mulai dari'],
          ['Semua pengguna terkena', 'Meja: server dan rilis terakhir'],
          ['Ada baris error yang jelas', 'Meja: kodenya'],
          ['Sedikit orang, tidak bisa ditiru', 'Layar pelapor'],
          ['Data rapi, orang tetap mengeluh', 'Tempat kerjanya']) +
        p('Kunjungan juga bisa menipu kalau hanya satu. Kebiasaan satu petugas belum tentu kebiasaan semua petugas. Pakai yang kamu lihat sebagai dugaan yang kuat, lalu cocokkan dengan catatan server: apakah pasangan ketukan yang sangat berdekatan juga muncul di loket lain?') },
      { id: 'mengajukan', title: 'Mengajukan kunjungan tanpa terdengar menyerah', body:
        p('Kalau kamu perlu persetujuan atasan, sebutkan pertanyaannya, batas waktunya, dan apa yang akan kamu putuskan sesudahnya. Bandingkan dengan biaya menebak yang sudah terjadi.') +
        quote('“Nomor antrean masih terlewat setelah dua perbaikan, dan data di server rapi. Aku mau duduk di loket 30 menit besok pukul sembilan untuk melihat urutan kerjanya. Siangnya kukabari apakah masalahnya di layar atau di printer.”') +
        p('Kalimat seperti itu sulit disebut buang waktu, karena ada ujungnya. Coba juga membuat batas untuk dirimu sendiri: setelah dua dugaan meleset pada tiket yang sama, dugaan ketiga harus datang dari melihat layar pelapornya.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w14-23-menonton-tanpa-menyentuh',
    title: 'Menonton Tanpa Menyentuh, Langkah demi Langkah',
    excerpt: 'Panduan mendampingi pengguna yang mengalami bug: izin, posisi duduk, catatan, dan uji bolak-balik, dikerjakan penuh pada satu contoh pengemudi ojek.',
    tags: ['Debugging', 'Panduan'],
    lead: 'Duduk di samping pengguna terdengar mudah sampai kamu melakukannya. Tanganmu gatal, mulutmu ingin memandu, dan lima menit kemudian yang kamu amati adalah caramu sendiri memakai aplikasi.',
    sections: [
      { id: 'contoh', title: 'Kasusnya: pesanan yang datang terlambat', body:
        p('Seorang pengemudi ojek melapor bahwa notifikasi pesanan di HP-nya sering terlambat. Saat dibuka, pesanannya sudah diambil orang. Di HP uji milikmu, notifikasi masuk dalam hitungan detik. Kalian sepakat bertemu di pangkalan selama lima belas menit.',
          'Seluruh metode di bawah ini memakai kasus tersebut. Gantilah pesanan dengan apa pun yang sedang kamu selidiki.') },
      { id: 'siap', title: 'Langkah 1: minta izin yang spesifik', body:
        p('Izin yang baik menyebut bagian mana yang akan dilihat, berapa lama, dan siapa yang memegang HP. Orang lebih tenang ketika tahu galeri dan percakapannya tidak akan dibuka.') +
        quote('“Boleh saya lihat cara pesanan masuk di HP ini? Sekitar 15 menit. HP tetap Bapak yang pegang, dan saya hanya perlu melihat aplikasi pengemudi serta halaman setelan baterai.”') +
        p('Kalau ingin memotret layar, minta izin terpisah. Sebutkan juga di mana fotonya disimpan dan kapan dihapus.') +
        p('Siapkan pula peralatanmu sendiri sebelum berangkat: HP uji dengan versi aplikasi yang sama, cara membuat pesanan percobaan, dan selembar kertas. Mengetik catatan di laptop di depan orang yang sedang bekerja membuat suasananya terasa seperti pemeriksaan.') },
      { id: 'tonton', title: 'Langkah 2 dan 3: biarkan bekerja, lalu catat', body:
        p('Minta ia menunggu pesanan seperti hari biasa. Duduklah sedikit di belakang bahunya supaya layarnya terlihat tanpa membuatnya merasa diawasi dari depan. Kemudian diam. Kalau ia berhenti dan menatapmu, cukup katakan, “Lanjut seperti biasa saja.”',
          'Pada kasus ini, begitu selesai mengecek aplikasi, ia mematikan layar dan memasukkan HP ke saku. Di pangkalan yang ramai itu ia sudah menyalakan penghemat baterai sejak pagi. HP ujimu selalu menyala di atas meja dan tersambung charger.',
          'Catat perbedaan sebagai fakta, belum sebagai kesimpulan:') +
        table(['Yang dilihat', 'HP pengemudi', 'HP uji'],
          ['Layar saat menunggu', 'Mati, di saku', 'Menyala'],
          ['Hemat baterai', 'Aktif', 'Mati'],
          ['Pengisi daya', 'Tidak ada', 'Tersambung'],
          ['Jaringan', 'Data seluler', 'Wi-Fi']) +
        p('Empat perbedaan berarti empat dugaan. Tahan keinginan untuk mengubah semuanya sekaligus.') +
        p('Tulis juga jam setiap kejadian. Kapan pesanan percobaan dikirim, kapan HP berbunyi, kapan ia membukanya. Tanpa jam, kata “terlambat” hanya berupa kesan, dan kamu tidak bisa mencocokkannya dengan catatan server malam nanti.') },
      { id: 'uji', title: 'Langkah 4: ubah satu, coba, kembalikan', body:
        p('Pilih yang paling mungkin dan paling mudah dikembalikan. Di sini penghemat baterai layak didahulukan, sebab fitur itu memang dirancang membatasi kegiatan aplikasi yang tidak sedang dibuka. Kirim pesanan percobaan pada setiap putaran.') +
        cycle('Putaran uji satu setelan', 'Ulangi putaran yang sama untuk dugaan lain kalau hasilnya tidak ikut berubah.', 'Uji',
          ['Keadaan asli.', 'Hemat baterai aktif, pesanan terlambat.'], ['Ubah satu.', 'Hemat baterai dimatikan, pesanan tepat waktu.'], ['Kembalikan.', 'Diaktifkan lagi, pesanan terlambat lagi.'], ['Catat.', 'Tulis hasil ketiganya beserta jamnya.']) +
        p('Karena keterlambatan bisa datang dan pergi, satu putaran belum tentu cukup. Ulangi dua atau tiga kali. Kalau hasilnya selalu mengikuti setelan, dugaanmu pantas dipercaya.') +
        p('Kalau hasilnya tidak berubah, kembalikan setelannya dulu sebelum pindah ke dugaan berikutnya. Melewatkan langkah ini membuat perubahan menumpuk, lalu ketika bugnya hilang kamu tidak tahu perubahan mana yang berjasa. Batasi diri pada waktu yang sudah disepakati. Dugaan yang tersisa bisa ditiru di HP uji.') },
      { id: 'tutup', title: 'Langkah 5: tutup dengan jujur', body:
        p('Kembalikan semua setelan yang kamu ubah, lalu tunjukkan bahwa sudah kembali. Setelah itu jelaskan temuan dengan bahasa sehari-hari: “Saat hemat baterai aktif, HP menahan kabar dari aplikasi kami.”',
          'Pisahkan jalan sementara dari perbaikan. Jalan sementaranya, ia bisa mengecualikan aplikasi dari penghemat baterai, bila HP-nya menyediakan pilihan itu dan ia tidak keberatan baterainya lebih cepat habis. Perbaikannya ada padamu: memeriksa jenis notifikasi yang dipakai, dan memberi tahu pengemudi di dalam aplikasi ketika setelan itu bisa menunda pesanan.',
          'Jangan menjanjikan tanggal di pangkalan. Janjikan kapan kamu akan memberi kabar.') },
      { id: 'daftar', title: 'Daftar untuk dibawa', body:
        checks('Sebelum, selama, dan sesudah mendampingi',
          'Aku sudah menyebut bagian yang ingin dilihat dan lamanya.',
          'HP dipegang pemiliknya sejak awal sampai akhir.',
          'Aku melihat satu putaran penuh tanpa memotong.',
          'Perbedaan ditulis sebagai fakta, terpisah dari dugaan.',
          'Setiap percobaan hanya mengubah satu setelan.',
          'Bugnya bisa kuhilangkan dan kumunculkan kembali.',
          'Semua setelan sudah seperti semula.',
          'Pelapor tahu kapan menerima kabar berikutnya.') +
        p('Untuk pendampingan lewat panggilan video, daftar ini tetap berlaku. Hanya satu yang bertambah: minta pelapor mematikan notifikasi pribadi sebelum layarnya dibagikan.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w14-24-kapan-terakhir-hanya-menonton',
    title: 'Kapan Terakhir Kali Kamu Hanya Menonton?',
    excerpt: 'Lima pertanyaan untuk mengukur jarakmu dari orang yang memakai aplikasimu, arti tiap jawabannya, dan satu ajakan yang bisa kamu kirim hari ini.',
    tags: ['Riset pengguna', 'Refleksi'],
    lead: 'Kamu mungkin tahu berapa orang membuka aplikasimu kemarin. Sekarang coba ingat wajah satu orang di antaranya, lengkap dengan caranya memegang HP.',
    sections: [
      { id: 'jarak', title: 'Seberapa jauh jarakmu?', body:
        p('Aplikasi yang sama terasa berbeda dari jarak yang berbeda. Dari dasbor, kamu melihat grafik. Dari tiket, kamu melihat keluhan yang sudah dirapikan. Dari kursi sebelah, kamu melihat seorang guru mengisi nilai tiga puluh murid sambil sesekali menegur kelas yang ribut.') +
        fig('Empat jarak pandang', 'Makin ke kanan, makin sedikit orang yang terlihat dan makin banyak yang kamu pahami tentang mereka.',
          row(node('Grafik', 'Berapa banyak'), arr(), node('Tiket', 'Apa yang dikeluhkan'), arr(), node('Rekaman', 'Apa yang ditekan'), arr(), node('Di sampingnya', 'Kenapa ditekan', true))) +
        p('Tidak ada jarak yang paling benar. Yang perlu kamu periksa adalah apakah kamu selalu berdiri di titik yang sama. Siapkan kertas, lalu jawab pertanyaan berikut dengan jawaban pertama yang muncul.') },
      { id: 'kapan', title: 'Pertanyaan pertama: kapan dan siapa?', body:
        p('Tulis tanggal terakhir kamu duduk di dekat orang yang memakai aplikasimu, beserta nama orangnya.') +
        ul(b('Kamu ingat keduanya.') + ' Bagus. Perhatikan apakah orangnya itu-itu saja. Pengguna yang ramah dan mahir biasanya paling sering diajak, dan paling jarang mewakili yang lain.',
          b('Kamu ingat acaranya, tetapi saat itu kamu sedang mendemokan.') + ' Itu belum terhitung. Dalam demo, orang melihatmu bekerja.',
          b('Kamu tidak ingat, atau belum pernah.') + ' Ini umum, terutama bila ada tim lain di antara kamu dan pengguna. Artinya keputusanmu selama ini bersandar pada cerita orang kedua.') +
        p('Kalau jawabanmu masuk kelompok terakhir, jangan buru-buru merasa bersalah. Banyak tim memang tidak menyediakan jalurnya. Cukup catat bahwa ini bagian yang belum kamu ketahui, sama seperti kamu mencatat bagian kode yang belum pernah kamu buka.') },
      { id: 'kaget', title: 'Pertanyaan kedua dan ketiga: apa yang membuatmu heran?', body:
        p('Ingat satu hal yang dilakukan pengguna dan tidak pernah kamu bayangkan. Mungkin guru tadi menyalin nilai ke kertas dulu karena pernah kehilangan isian. Mungkin ia memperbesar layar dengan dua jari di setiap halaman.',
          'Kalau kamu punya contohnya, lanjutkan ke pertanyaan ketiga: apa yang berubah di aplikasi setelah itu? Keheranan yang tidak pernah menjadi catatan akan hilang dalam seminggu.',
          'Kalau kamu tidak menemukan satu pun, ada dua kemungkinan. Aplikasimu memang sangat sederhana, atau kamu terlalu banyak memandu sampai mereka tidak sempat menunjukkan cara mereka sendiri. Kemungkinan kedua lebih sering terjadi daripada yang kita kira.') },
      { id: 'tangan', title: 'Pertanyaan keempat: tanganmu di mana?', body:
        p('Bayangkan lagi pendampingan terakhir itu. Saat orangnya berhenti dan mencari tombol, apa yang kamu lakukan?') +
        table(['Reaksimu', 'Yang mungkin terlewat'],
          ['Menunjuk tombolnya', 'Kamu tidak tahu ia akan mencari ke mana'],
          ['Mengambil HP-nya', 'Kamu melihat kebiasaanmu sendiri'],
          ['Menjelaskan alasannya', 'Ia mulai sungkan mengaku bingung'],
          ['Menunggu', 'Kamu melihat jalan yang ia tempuh']) +
        p('Menunggu terasa tidak sopan, padahal keheningan beberapa detik itulah yang paling banyak bercerita. Kalau kamu khawatir ia merasa diuji, katakan di awal bahwa kebingungannya adalah catatan untukmu.') +
        p('Coba hitung sampai sepuluh di dalam hati sebelum membuka mulut. Dalam sepuluh hitungan itu biasanya orang menemukan jalannya sendiri, atau menunjukkan dengan jelas di mana ia tersesat. Keduanya sama-sama jawaban yang kamu cari.') },
      { id: 'halangan', title: 'Pertanyaan kelima: apa yang menghalangi?', body:
        p('Selesaikan kalimat ini: “Aku belum menonton pengguna lagi karena...” Jawabannya menunjukkan langkah yang cocok untukmu.') +
        ul('“Tidak sempat.” Mulai dari rekaman layar tiga menit, yang bisa ditonton sambil menunggu proses build.',
          '“Tidak punya akses.” Tanyakan kepada tim layanan pelanggan apakah kamu boleh ikut mendengarkan satu panggilan.',
          '“Takut mendengar keluhan.” Itu manusiawi. Pilih satu alur kecil yang ingin kamu lihat, supaya percakapannya punya pagar.',
          '“Sudah tahu apa yang akan mereka lakukan.” Tuliskan tebakanmu lebih dulu, lalu cocokkan. Tebakan yang tertulis sulit diubah setelah kejadian.') +
        p('Kalau penggunamu berada di tempat yang ketat, misalnya ruang rawat, hormati aturannya. Petugas yang bersedia menunjukkan alurnya dengan data contoh sudah sangat menolong.') },
      { id: 'langkah', title: 'Satu ajakan untuk dikirim', body:
        p('Pilih satu orang yang memakai aplikasimu dalam pekerjaannya. Kirim ajakan yang kecil dan jelas ujungnya:') +
        quote('“Halo [nama], boleh saya lihat cara Anda memakai [halaman] selama 10 menit? Tidak perlu menyiapkan apa pun, cukup bekerja seperti biasa. Saya ingin tahu bagian mana yang merepotkan.”') +
        p('Sesudahnya, tulis tiga kalimat: yang ia lakukan, yang membuatmu heran, dan yang akan kamu periksa. Simpan bersama tanggalnya. Saat pertanyaan pertama tadi muncul lagi, kamu sudah punya jawabannya.') +
        p('Kalau ia menolak atau terlalu sibuk, tanyakan apakah ada rekannya yang mungkin bersedia. Dan kalau ia mengiyakan, datanglah tepat waktu dan pulanglah tepat waktu. Sepuluh menit yang benar-benar sepuluh menit membuat ajakan berikutnya jauh lebih mudah diterima.') },
    ],
  },
];
