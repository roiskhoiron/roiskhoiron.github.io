import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, cycle, range, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w24-19-menjelaskan-masalah-ke-orang-lain',
    title: 'Jawabannya Muncul Saat Kamu Menjelaskan ke Orang yang Awam',
    excerpt: 'Kamu bercerita kepada orang yang tidak menulis kode, ia bertanya satu hal polos, dan kalimatmu berhenti di tengah. Inilah kenapa penjelasan sering menemukan bug.',
    tags: ['Komunikasi', 'Debugging'],
    lead: 'Berjam-jam kamu dan layar saling menatap tanpa hasil. Lalu seseorang yang tidak bisa membaca kodemu bertanya, “Maksudnya hari ini itu dari kapan?” dan seluruh masalahnya terbuka.',
    sections: [
      { id: 'langkah', title: 'Hitungan langkah yang melompat', body:
        p('Sebuah aplikasi kebugaran memberi lencana untuk orang yang berjalan sepuluh ribu langkah sehari. Beberapa pengguna yang sesekali lari subuh mengeluh lencananya tidak muncul pada hari itu. Kamu sudah memeriksa penghitung langkah, rumus lencana, dan pengirimannya. Semuanya benar.',
          'Seorang teman dari bagian konten mampir dan menanyakan kabar. Ia tidak menulis kode, jadi kamu bercerita dengan bahasa biasa.') +
        chat('Percakapan di samping mesin kopi', 'Kalimat ketiga tidak pernah selesai, dan di situlah jawabannya.',
          { who: 'Kamu', text: 'Langkahnya dikirim ke server. Tiap malam server menjumlahkan langkah hari itu, lalu memberi lencana.', me: true },
          { who: 'Teman', text: 'Hari itu dihitung dari jam berapa?' },
          { who: 'Kamu', text: 'Ya dari jam dua belas ma...', me: true }) +
        p('Jam dua belas malam di mana? Server memakai UTC. Bagi pengguna di Jakarta, hari versi server baru dimulai pukul tujuh pagi. Lari pukul 05.30 dihitung sebagai langkah kemarin. Hari orang itu terbelah dua, dan tidak satu pun belahannya mencapai sepuluh ribu.') },
      { id: 'kenapa', title: 'Yang dilakukan penjelasan dan tidak dilakukan membaca', body:
        p('Selama membaca kode, kamu berpindah dari baris ke baris dengan kecepatanmu sendiri. Kata “hari” lewat begitu saja karena artinya terasa jelas. Tidak ada yang memaksamu berhenti.',
          'Bercerita mengubah aturannya. Orang di depanmu tidak punya potongan yang ada di kepalamu, jadi kamu harus membangunnya dari awal, berurutan, dengan kata yang ia kenal. Setiap lompatan akan membuatnya mengerutkan dahi. Kamu dipaksa mengisi celah yang selama ini kamu loncati.',
          'Yang sering mengejutkan, celah itu biasanya tidak berada di bagian yang sulit. Ia berada di kata sehari-hari: hari, selesai, pelanggan, aktif, terakhir. Kata teknis dijelaskan dengan hati-hati. Kata biasa dianggap sudah disepakati.') +
        table(['Kata biasa', 'Pertanyaan polos yang membukanya'],
          ['Hari ini', 'Mulainya jam berapa, menurut jam siapa?'],
          ['Pelanggan aktif', 'Aktif itu pernah masuk, atau pernah membeli?'],
          ['Sudah selesai', 'Siapa yang bilang selesai?'],
          ['Data terakhir', 'Terakhir dibuat, atau terakhir sampai?']) },
      { id: 'awam', title: 'Kenapa orang awam sering lebih menolong', body:
        p('Rekan satu tim sering mengangguk di tempat yang sama denganmu. Mereka memakai istilah yang sama, membaca dokumen yang sama, dan mungkin percaya pada anggapan yang sama. Itu membuat obrolan cepat, tetapi celahnya ikut terlewat bersama-sama.',
          'Orang dari luar tidak tahu mana yang “sudah umum”. Pertanyaannya terdengar terlalu dasar, sampai kadang ia sendiri meminta maaf karena bertanya. Jangan biarkan ia mundur. Pertanyaan yang membuatmu menjawab cepat dengan sedikit rasa tidak sabar adalah pertanyaan yang layak dijawab dua kali, dan yang kedua dengan bukti.') +
        quote('Balasan yang baik untuk “maaf, pertanyaan saya aneh ya?” adalah: “Tidak, aku malah belum pernah menanyakannya.”') },
      { id: 'cara', title: 'Bercerita dengan cara yang memancing pertanyaan', body:
        ol(b('Mulai dari orangnya.') + ' “Seseorang lari pukul setengah enam pagi” lebih mudah diikuti daripada “ada data masuk”.',
          b('Ikuti satu data dari awal sampai akhir.') + ' Satu lari, satu pengguna, satu lencana. Hindari bicara tentang sistem secara umum.',
          b('Sebutkan angka dan jam yang nyata.') + ' Ketidakcocokan muncul ketika ada angka yang bisa dibandingkan.',
          b('Berhenti setiap dua atau tiga kalimat.') + ' Beri ruang supaya pendengar bisa menyela.',
          b('Kalau kamu tersendat, catat.') + ' Tempat kamu tersendat lebih berharga daripada seluruh cerita yang lancar.') +
        p('Perhatikan bahwa tidak ada langkah “jelaskan solusinya”. Kamu sedang memeriksa ceritamu, dan pendengar membantu dengan menjadi orang yang belum tahu.') },
      { id: 'tulis', title: 'Menangkap hasil percakapannya', body:
        p('Percakapan yang berguna mudah menguap. Lima menit kemudian kamu sudah di meja, tenggelam lagi dalam kode, dan yang tersisa hanya kesan bahwa tadi ada hal penting. Tulis dua hal sebelum duduk: kata yang membuatmu berhenti, dan pertanyaan yang tidak bisa kamu jawab.',
          'Untuk kasus langkah kaki, catatannya cukup satu baris: “hari = menurut jam siapa?” Setelah bugnya selesai, jawaban atas pertanyaan itu layak dipindahkan ke tempat yang dibaca semua orang, misalnya di dekat kode yang menghitung lencana. Kata biasa yang pernah menipu satu orang akan menipu orang berikutnya, kecuali artinya sudah dituliskan.') },
      { id: 'batas', title: 'Kapan cara ini tidak cukup', body:
        p('Penjelasan menemukan anggapan yang salah. Ia tidak menemukan hal yang sama sekali tidak kamu ketahui, misalnya kerusakan di layanan pihak lain atau data yang rusak sejak bulan lalu. Untuk itu kamu tetap perlu mengukur dan melihat catatan.',
          'Temuan dari percakapan juga baru berupa dugaan yang bagus. Setelah rasa “aha” itu, kembali ke meja dan buktikan: ambil satu lari pukul 05.30, lihat ia masuk ke tanggal berapa. Banyak momen “aha” yang ternyata salah, dan terasa sama meyakinkannya.',
          'Terakhir, hormati waktu orang yang kamu ajak bicara. Minta lima menit, tepati, dan kabari ketika bugnya selesai. “Pertanyaanmu tadi ternyata jawabannya” adalah kalimat yang akan membuat orang itu mau berhenti lagi di mejamu.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w24-20-kalimat-yang-berhenti-di-tengah',
    title: 'Ketika Kalimatmu Berhenti di Tengah Penjelasan',
    excerpt: 'Mulutmu masih terbuka, tetapi kepalamu sudah pindah ke tempat lain. Momen itu rapuh dan mudah hilang. Ini cara menangkapnya sebelum menguap.',
    tags: ['Debugging', 'Fokus'],
    lead: '“Terlambatnya dihitung dari tanggal kembali, terus kalau lewat sehari dendanya...” Kamu diam. Orang di depanmu menunggu. Di kepalamu ada sesuatu yang baru saja bergeser setengah sentimeter.',
    sections: [
      { id: 'macet', title: 'Bentuknya seperti ini', body:
        p('Kamu sedang menjelaskan denda perpustakaan kepada petugas meja depan. Ada anggota yang ditagih seribu rupiah padahal mengembalikan buku tepat waktu, pukul delapan pagi di hari terakhir. Penjelasanmu lancar sampai kata “lewat sehari”.',
          'Lewat sehari dari apa? Dari tanggalnya, atau dari jam peminjamannya? Kalau buku dipinjam pukul 07.30 dan jatuh tempo dihitung tepat tujuh kali dua puluh empat jam, maka pukul delapan pagi sudah lewat tiga puluh menit. Bagi sistem, itu terlambat. Bagi anggota, itu hari yang sama.',
          'Semua itu lewat dalam dua detik. Dari luar, kamu hanya terlihat seperti orang yang lupa kata.') },
      { id: 'tanda', title: 'Mengenali tersendat yang berharga', body:
        table(['Bentuk tersendat', 'Kemungkinan artinya'],
          ['Mencari istilah yang pas', 'Biasa saja. Lanjutkan dengan kata lain.'],
          ['Berkata “ya pokoknya begitu”', 'Ada bagian yang kamu lompati'],
          ['Mengulang kata yang sama dua kali', 'Kata itu punya dua arti di kepalamu'],
          [b('Diam, lalu menoleh ke layar'), b('Dua hal yang kamu yakini baru saja bertabrakan')]) +
        p('Yang terakhir paling mudah dikenali oleh pendengar. Kalau kamu menjadi pendengar dan melihatnya, bantulah dengan diam. Mengisi keheningan dengan saran akan membuyarkan sesuatu yang sedang terbentuk.') },
      { id: 'rapuh', title: 'Kenapa momen ini cepat hilang', body:
        p('Pikiran yang baru muncul belum punya kalimat. Ia berupa rasa tidak cocok, dan rasa mudah tertimpa. Telepon berbunyi, orang bertanya hal lain, atau kamu sendiri buru-buru menutup kalimat supaya tidak terlihat bingung. Sepuluh detik kemudian kamu ingat bahwa tadi ada sesuatu, tanpa ingat apa.',
          'Musuh terbesarnya adalah kesopanan. Kamu merasa berutang akhir kalimat kepada pendengar, sehingga kamu menyelesaikannya dengan versi lama yang sudah hafal. Begitu versi lama terucap, celahnya tertutup kembali.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah berhenti', body:
        story('Menangkap yang belum berbentuk', 'Contoh dengan kasus denda perpustakaan.',
          { at: 'Detik 0–10', title: 'Minta jeda', text: '“Sebentar, aku mau tulis satu hal.”', tag: 'jangan diteruskan' },
          { at: 'Detik 10–60', title: 'Tulis kata terakhirmu', text: '“Lewat sehari.” Lalu tanda tanya. Belum perlu rapi.', mood: 'up' },
          { at: 'Menit 1–3', title: 'Jadikan pertanyaan', text: '“Sehari itu ganti tanggal, atau dua puluh empat jam?”' },
          { at: 'Menit 3–8', title: 'Coba satu data', text: 'Buku yang dipinjam 07.30, dikembalikan 08.00. Didenda?', tag: 'bukti' },
          { at: 'Menit 8–10', title: 'Kabari pendengar', text: '“Ketemu dari pertanyaan Ibu tadi.”', mood: 'up' }) +
        p('Perhatikan bahwa solusi belum muncul. Di titik ini kamu baru punya pertanyaan yang tepat, dan itu jauh lebih bernilai daripada perbaikan cepat. Bisa jadi aturannya memang belum pernah ditentukan oleh siapa pun, sehingga jawabannya ada pada pengelola perpustakaan, tidak pada kode.') },
      { id: 'pendengar', title: 'Kalau kamu yang sedang mendengarkan', body:
        p('Pendengar punya peran besar pada detik-detik ini. Naluri kita adalah mengisi keheningan, entah dengan menebak kata yang hilang atau menawarkan solusi. Keduanya menarik temanmu kembali ke permukaan sebelum ia sempat meraih apa yang dilihatnya.',
          'Tunggu saja. Kalau sudah lama dan ia tampak kehilangan jejak, ulangi kata terakhirnya dengan nada bertanya: “Lewat sehari?” Itu mengembalikan ia ke tepi celah tanpa menambahkan gagasan baru milikmu.',
          'Setelah ia menulis sesuatu, barulah bertanya. “Kamu lihat apa?” biasanya cukup. Biarkan penjelasannya berantakan. Pikiran yang baru lahir memang belum rapi, dan memintanya rapi terlalu cepat akan membuatnya memilih versi lama yang sudah lancar. Kalau ternyata tidak ada apa-apa, tidak ada pula yang rugi selain beberapa detik yang hening.') },
      { id: 'jebakan', title: 'Dua hal yang sebaiknya ditahan', body:
        p(b('Berlari ke meja dan langsung mengubah kode.') + ' Rasa lega setelah buntu lama itu kuat, dan ia membuat dugaan pertama terasa seperti kebenaran. Coba dulu dengan satu data nyata. Kalau dugaannya meleset, kamu hanya kehilangan lima menit.',
          b('Menganggap pertanyaannya remeh.') + ' “Sehari itu bagaimana maksudnya?” terdengar terlalu sederhana untuk menjadi sumber masalah berhari-hari. Justru karena sederhana, tidak ada yang pernah menuliskan jawabannya.') +
        ul('Simpan kertas kecil di dekatmu setiap kali menjelaskan sesuatu.',
          'Tulis kata terakhir sebelum berhenti, persis seperti terucap.',
          'Kalau sedang rapat, kirim kata itu ke dirimu sendiri lewat pesan.') +
        p('Kalau ternyata kamu lupa apa yang tadi melintas, ulangi ceritanya dari awal, dengan kata-kata yang sama dan kepada orang yang sama kalau bisa. Kemungkinan besar kamu akan tersendat di tempat yang sama. Celahnya belum ke mana-mana. Ia menunggu dilewati sekali lagi dengan suara keras.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w24-21-mulut-lebih-teliti-daripada-mata',
    title: 'Mulut Lebih Teliti daripada Mata',
    excerpt: 'Mata bisa melompati bagian yang dianggap jelas, sedangkan mulut harus mengucapkannya. Dari sana lahir kebiasaan aneh yang ampuh: bercerita kepada bebek karet.',
    tags: ['Berpikir', 'Komunikasi'],
    lead: 'Coba tuliskan cara membuat mi instan untuk orang yang belum pernah melihat kompor. Dalam dua menit kamu akan menemukan berapa banyak langkah yang selama ini kamu kerjakan tanpa pernah menyebutnya.',
    sections: [
      { id: 'lompat', title: 'Mata punya izin untuk melompat', body:
        p('Pembaca yang mahir tidak melihat setiap huruf. Ia menebak dari bentuk dan konteks, lalu bergerak. Karena itu salah ketik di tulisan sendiri begitu sulit ditemukan: kamu membaca apa yang kamu maksud, dan matamu menerimanya.',
          'Dengan kode, lompatannya lebih jauh. Kamu melihat nama fungsi ' + c('ambilPesananAktif') + ' dan langsung menyimpan artinya, tanpa masuk ke dalam. Selama namanya jujur, itu menghemat banyak waktu. Kalau isinya sudah bergeser dari namanya, matamu tidak akan memberi tahu.') },
      { id: 'urut', title: 'Mulut harus berjalan berurutan', body:
        p('Ucapan hanya punya satu jalur. Kata kedua menunggu kata pertama. Untuk bercerita, kamu harus menyusun gagasan dalam urutan yang masuk akal, memilih kata untuk tiap bagian, dan menyambungkannya. Tiga pekerjaan itu memaksa semua yang tadinya samar menjadi bentuk.') +
        vs('Bagian yang sama, dua jalur', 'Lewat mata', 'Lewat mulut',
          ['Boleh loncat ke bawah', 'Harus menyebut yang di tengah'],
          ['“Aku paham ini”', '“Ini... sebentar, ini apa ya?”'],
          ['Nama fungsi cukup', 'Harus bilang apa yang dilakukannya'],
          ['Sambungan dianggap ada', 'Sambungan harus diucapkan']) +
        p('Ada selisih antara merasa paham dan bisa menjelaskan. Selisih itu tidak terasa selama kamu diam. Ia baru muncul ketika kalimatnya diminta.') },
      { id: 'bebek', title: 'Bebek karet di atas meja', body:
        p('Di kalangan programmer ada kebiasaan bernama ' + b('rubber duck debugging') + ', yang dipopulerkan buku The Pragmatic Programmer. Kamu menaruh bebek karet di meja, lalu menjelaskan kodemu kepadanya baris demi baris. Bebek itu tidak pernah menjawab, dan kamu tetap sering menemukan masalahnya.',
          'Kelucuannya menyimpan pelajaran. Kalau benda mati pun menolong, berarti sebagian besar manfaat datang dari tindakan menjelaskan. Pendengar yang diam sudah memberi alasan bagi otakmu untuk menyusun cerita utuh.',
          'Manusia menambahkan satu hal yang tidak dimiliki bebek: ia bisa bertanya tentang kata yang ' + b('tidak kamu sadari') + ' bermasalah. Bebek menangkap lubang yang terasa saat kamu bicara. Orang menangkap lubang yang tetap terasa mulus di mulutmu.') +
        table(['Pendengar', 'Kekuatan', 'Kelemahan'],
          ['Bebek atau catatan', 'Selalu ada, tidak menghakimi', 'Tidak pernah bertanya'],
          ['Rekan satu tim', 'Mengenal sistemnya', 'Punya anggapan yang sama denganmu'],
          ['Orang luar', 'Menanyakan hal dasar', 'Perlu pembukaan sedikit lebih panjang']) },
      { id: 'tulisan', title: 'Menulis berada di antara keduanya', body:
        p('Tulisan memaksa urutan seperti ucapan, tetapi memberi waktu untuk melihat ulang seperti bacaan. Karena itu menulis penjelasan masalah sering ampuh untuk orang yang canggung bicara dengan bebek karet. Kalimat harus selesai, dan kalimat yang tidak bisa diselesaikan menunjukkan tempat yang belum dipahami.',
          'Syaratnya, tulis kalimat utuh. Daftar kata kunci seperti “token, kedaluwarsa, ulang” masih mengizinkanmu melompat, karena sambungannya hanya ada di kepalamu. Bandingkan dengan “Kalau token kedaluwarsa, aplikasi meminta yang baru, lalu mengulang permintaan tadi.” Pertanyaan langsung muncul: mengulang berapa kali, dan bagaimana kalau permintaan pertama sebenarnya sudah berhasil?',
          'Kata sambung bekerja paling keras di sini. “Lalu”, “kalau”, “karena”, dan “kecuali” memaksamu menyebut hubungan antarbagian, tempat yang paling suka dilewati mata.') },
      { id: 'lain', title: 'Terjadi juga di luar kode', body:
        p('Guru sering berkata bahwa mereka baru benar-benar mengerti suatu pelajaran setelah mengajarkannya. Orang yang menyiapkan pidato menemukan bagian yang lemah saat latihan di depan cermin. Pasangan yang membahas rencana pindah rumah baru sadar belum membicarakan uang muka ketika menjelaskan rencananya kepada orang tua.',
          'Di semua kejadian itu, tidak ada informasi baru yang masuk. Yang berubah hanya bentuknya: dari sesuatu yang dirasakan menjadi sesuatu yang harus tersusun.') },
      { id: 'batas', title: 'Batas dari bercerita', body:
        p('Mulut memang teliti terhadap sambungan, tetapi ia tidak bisa menguji kenyataan. Kamu bisa menjelaskan cerita yang runtut, meyakinkan, dan keliru. Kelancaran malah berbahaya kalau dianggap sebagai bukti. Setelah bercerita, sambungan yang meragukan tetap harus dicoba.',
          'Ada juga cara bercerita yang tidak menghasilkan apa-apa. Kalau kamu langsung menjelaskan dugaanmu, pendengar akan sibuk menilai dugaan itu, dan jalannya data tidak pernah diceritakan. Mulailah dari apa yang seharusnya terjadi, lanjutkan dengan apa yang terjadi, dan simpan dugaan untuk bagian akhir.',
          'Percobaan kecil untuk hari ini: pilih satu fungsi yang kamu anggap paling kamu pahami. Jelaskan dengan suara keras, tanpa menyebut nama fungsi atau istilah teknis apa pun, selama satu menit. Kalau lancar, bagus. Kalau kamu berhenti di detik kedua puluh, kamu baru menemukan tempat yang sudah lama dilompati matamu.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w24-22-mitos-hari-ini-sama-di-mana-mana',
    title: 'Mitos: “Hari Ini” Punya Arti yang Sama di Mana-mana',
    excerpt: 'Server ber-UTC baru berganti hari saat Jakarta pukul tujuh pagi. Menyimpan waktu dengan UTC tetap baik, asal kamu tahu harinya siapa sebelum mengelompokkan.',
    tags: ['Waktu', 'Mitos'],
    lead: 'Tepat pukul 06.40 hari Sabtu di Jakarta, di Makassar sudah pukul 07.40, di Jayapura pukul 08.40, dan bagi server yang memakai UTC, hari itu masih Jumat. Tidak satu pun dari mereka keliru.',
    sections: [
      { id: 'terasa', title: 'Kenapa mitos ini begitu nyaman', body:
        p('Tanggal terasa seperti kenyataan alam. Matahari terbit, hari berganti, semua orang setuju. Selama kamu, laptopmu, dan penggunamu berada di kota yang sama, persetujuan itu tidak pernah diuji. Kode yang berkata “ambil pesanan hari ini” bekerja dengan baik di mejamu.',
          'Tanggal sebenarnya adalah hasil hitungan. Ada satu ' + b('saat') + ' yang sama bagi semua orang, lalu ada aturan zona waktu yang mengubah saat itu menjadi jam dan tanggal setempat. Ganti zonanya, tanggalnya bisa ikut berganti.') +
        range('Kapan “hari Sabtu” berlangsung', 'Diukur dengan jam dinding Jakarta, dimulai Jumat pukul 20.00 sebagai titik nol.', 'jam', 36,
          { name: 'Sabtu di Jayapura', from: 2, to: 26, note: 'mulai pukul 22 WIB' },
          { name: 'Sabtu di Jakarta', from: 4, to: 28, note: 'mulai pukul 00 WIB' },
          { name: 'Sabtu bagi UTC', from: 11, to: 35, note: 'mulai pukul 07 WIB' }) },
      { id: 'biaya', title: 'Siapa yang membayar kekeliruan ini', body:
        p('Bayangkan promo tiket museum “setengah harga khusus hari Sabtu”. Pembeli Jakarta yang memesan pukul enam pagi ditolak, sebab menurut server promonya belum mulai. Sebaliknya, pada Minggu pukul enam pagi orang masih bisa memakainya.',
          'Yang membuatnya susah dilacak: sebagian besar data tetap benar. Transaksi antara pukul tujuh pagi dan tengah malam jatuh di tanggal yang sama menurut WIB maupun UTC. Hanya yang terjadi antara tengah malam dan pukul tujuh pagi yang berpindah. Kalau penggunamu jarang aktif di jam itu, laporannya tampak sehat selama bertahun-tahun.') },
      { id: 'utc', title: 'UTC tidak bersalah', body:
        p('Reaksi pertama setelah menemukan bug seperti ini sering berupa “ya sudah, simpan saja jam Jakarta”. Tahan dulu. Menyimpan waktu dengan satu patokan tetap kebiasaan yang sangat baik. Urutannya jelas, selisihnya mudah dihitung, dan pengguna di zona lain tidak perlu diperlakukan khusus.',
          'Yang hilang adalah satu langkah di tengah: sebelum mengelompokkan per hari, tentukan dulu harinya siapa.') +
        pre("-- kolom waktu bertipe timestamptz (PostgreSQL)\n\n-- mengikuti pengaturan zona sesi, sering kali UTC\nWHERE DATE(waktu) = :tanggal\n\n-- hari menurut Jakarta\nWHERE (waktu AT TIME ZONE 'Asia/Jakarta')::date = :tanggal") +
        p('Gunakan nama zona seperti ' + c('Asia/Jakarta') + ', ' + c('Asia/Makassar') + ', atau ' + c('Asia/Jayapura') + '. Menambah angka tujuh secara langsung memang jalan untuk WIB, tetapi maksudnya tidak terbaca dan ia akan salah begitu ada pengguna di zona lain. Beberapa negara juga menggeser jamnya dua kali setahun, dan nama zona membawa aturan itu bersamanya.',
          'Untuk tabel besar, lebih baik hitung dulu awal dan akhir harinya, lalu saring dengan rentang pada kolom aslinya. Dengan begitu indeks biasa pada kolom waktu bisa dipakai. Tulis rentangnya sebagai “mulai dari awal hari ini, dan sebelum awal hari berikutnya”.') },
      { id: 'pilih', title: 'Harinya siapa yang dipakai?', body:
        p('Pertanyaan ini soal bisnis, dan jawabannya berbeda untuk tiap keperluan.') +
        table(['Keperluan', 'Hari yang biasanya masuk akal'],
          ['Laporan kas sebuah toko', 'Zona tempat tokonya'],
          ['Laporan gabungan semua cabang', 'Satu zona yang disepakati, ditulis di judul laporan'],
          ['Target harian pengguna', 'Zona pengguna saat kejadian'],
          ['Batas akhir pendaftaran', 'Zona yang diumumkan, tertulis di layar'],
          ['Tanggal lahir', 'Tanpa zona. Simpan sebagai tanggal saja.']) +
        p('Baris terakhir sering mengejutkan. Tanggal lahir tidak punya jam, sehingga menyimpannya sebagai waktu UTC bisa membuat ulang tahun seseorang mundur sehari di layar. Tidak semua tanggal adalah sebuah saat.') },
      { id: 'ujung', title: 'Tanda bahwa kamu sedang mengalaminya', body:
        ul('Angka harian berubah setelah pukul tujuh pagi, padahal harinya sudah lewat.',
          'Laporan harian meleset, sedangkan laporan bulanan hampir selalu cocok.',
          'Pengguna di Indonesia timur melaporkan lebih banyak kejanggalan daripada yang di barat.',
          'Tes hijau di siang hari dan gagal kalau dijalankan dini hari.') +
        p('Tanda kedua mudah dimengerti: di tengah bulan, data yang pindah sehari tetap berada di bulan yang sama. Selisihnya baru muncul di tanggal satu.') },
      { id: 'kapan', title: 'Kapan mitosnya boleh dibiarkan', body:
        p('Kalau aplikasinya hanya dipakai satu kantor di satu kota, dan servernya sengaja memakai zona yang sama, “hari ini” memang cukup jelas. Tidak perlu membangun pengaturan zona untuk pengguna yang tidak ada. Cukup tulis anggapan itu di satu tempat yang mudah ditemukan, supaya orang yang kelak memindahkan servernya tahu ada yang harus dicek.') +
        checks('Sebelum menulis “per hari”',
          'Aku tahu harinya menurut zona siapa',
          'Nama zonanya tertulis di kode atau pengaturan',
          'Aku sudah mencoba data pukul 06.40 dan 07.10',
          'Laporannya menyebut zona yang dipakai',
          'Tanggal tanpa jam disimpan sebagai tanggal') +
        p('Percobaan pukul 06.40 itu paling berharga. Dua data, satu menit, dan kamu langsung tahu apakah Sabtu milik penggunamu sama dengan Sabtu milik servermu.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w24-23-lima-menit-bercerita',
    title: 'Lima Menit Bercerita untuk Keluar dari Kebuntuan',
    excerpt: 'Resep singkat saat kamu buntu lebih dari satu jam: siapa yang diajak, apa yang diceritakan lebih dulu, dan apa yang dilakukan dengan pertanyaannya.',
    tags: ['Debugging', 'Komunikasi'],
    lead: 'Pasang pengingat satu jam setiap kali mulai mencari bug. Kalau ia berbunyi dan kamu belum punya dugaan yang bisa diuji, berdirilah. Yang kamu butuhkan sekarang adalah telinga orang lain selama lima menit.',
    sections: [
      { id: 'siapkan', title: 'Sebelum mendatangi orangnya', body:
        p('Siapkan satu kejadian nyata. Jangan datang dengan “notifikasinya kacau”. Datanglah dengan “seorang pasien klinik menerima dua pesan antrean untuk nomor 14, berjarak empat menit”. Satu orang, satu nomor, satu jam.',
          'Lalu pilih pendengarnya. Yang terbaik adalah orang yang tidak ikut menulis kodenya. Mintalah dengan jelas dan kecil:') +
        quote('“Boleh pinjam telinga lima menit? Aku mau cerita satu masalah. Kamu tidak perlu cari solusinya. Cukup hentikan aku setiap ada kata yang tidak jelas.”') +
        p('Kalimat ketiga itu penting. Tanpa izin tersebut, orang akan mengangguk demi sopan santun, atau mulai mengusulkan solusi supaya terasa berguna.') },
      { id: 'empat', title: 'Empat langkah saat bercerita', body:
        ol(b('Ceritakan jalannya data dengan bahasa biasa.') + ' Mulai dari orang yang melakukan sesuatu, berakhir di layar yang salah.',
          b('Minta ia menyela') + ' setiap ada kata yang tidak jelas. Berhentilah sejenak setelah tiap dua kalimat.',
          b('Jawab dengan fakta.') + ' Kalau yang keluar adalah “pokoknya”, “biasanya”, atau “harusnya”, akui bahwa kamu belum tahu.',
          b('Catat pertanyaan yang tidak bisa langsung kamu jawab.') + ' Jangan menebak di tempat.') +
        cycle('Irama ceritanya', 'Ulangi sampai data tiba di layar yang salah, atau sampai kamu berhenti sendiri.', 'cerita',
          ['Dua kalimat', 'tentang apa yang terjadi pada datanya'],
          ['Jeda', 'beri tempat untuk pertanyaan'],
          ['Jawab', 'dengan fakta, atau catat'],
          ['Lanjut', 'ke langkah berikutnya']) },
      { id: 'contoh', title: 'Contoh lengkap: dua pesan antrean', body:
        chat('Lima menit di kursi tunggu klinik', 'Pendengarnya petugas pendaftaran.',
          { who: 'Kamu', text: 'Pasien ambil nomor antrean. Nomornya disimpan. Lima nomor sebelum gilirannya, sistem mengirim pesan.', me: true },
          { who: 'Petugas', text: 'Yang tahu tinggal lima nomor lagi itu siapa?' },
          { who: 'Kamu', text: 'Ada pengecek yang jalan tiap menit. Kalau sisanya lima, ia kirim.', me: true },
          { who: 'Petugas', text: 'Kalau dokternya lama, dan empat menit kemudian sisanya masih lima?' },
          { who: 'Kamu', text: '... ia kirim lagi.', me: true }) +
        p('Petugas itu tidak tahu apa-apa tentang pengecek otomatis. Ia tahu dokternya sering lama. Pertanyaannya lahir dari ruang tunggu, sesuatu yang tidak terlihat dari layar kode.',
          'Catatanmu sekarang berisi satu kalimat: “Apa yang mencegah pesan terkirim dua kali untuk nomor yang sama?” Kembali ke meja, dan jawabannya bisa dicari dalam hitungan menit. Kalau tidak ada yang mencegah, kamu sudah menemukan penyebab yang layak diuji. Kalau ada, periksa kenapa ia tidak bekerja selama empat menit itu.') },
      { id: 'salah', title: 'Dua kesalahan yang sering terjadi', body:
        p(b('Memulai dari kode.') + ' “Jadi ada tabel antrean, kolomnya status...” membuat orang luar berhenti mengikuti di detik kesepuluh, lalu mengangguk. Mulailah dari pasien yang duduk memegang nomor. Kalau pendengarmu bisa membayangkan orangnya, ia bisa bertanya.',
          b('Memperbaiki sambil bercerita.') + ' Begitu pertanyaan bagus muncul, tanganmu ingin segera membuka laptop. Selesaikan dulu ceritanya. Bisa jadi ada celah kedua di belakang celah pertama, dan kamu hanya punya telinga orang itu selama lima menit.') },
      { id: 'setelah', title: 'Mengolah pertanyaan yang tersisa', body:
        table(['Pertanyaan yang tercatat', 'Tindakan berikutnya'],
          ['Tidak bisa kujawab sama sekali', 'Periksa pertama. Di sini biasanya letak celahnya.'],
          ['Kujawab dengan “harusnya”', 'Buktikan dengan satu data'],
          ['Kujawab dengan fakta', 'Coret, tidak perlu dibuka lagi'],
          ['Terasa di luar topik', 'Simpan. Baca ulang kalau yang lain gugur.']) +
        p('Urutan ini penting karena kecenderungan kita terbalik. Kita senang mengejar pertanyaan yang jawabannya hampir diketahui, sebab cepat selesai. Yang benar-benar kosong terasa tidak nyaman, sehingga ditaruh paling bawah.') },
      { id: 'sendiri', title: 'Kalau tidak ada orang', body:
        p('Tulis ceritanya sebagai pesan yang seolah akan dikirim kepada seseorang yang kamu hormati. Sebutkan apa yang terjadi, apa yang kamu harapkan, dan apa yang sudah kamu coba. Banyak pesan bantuan akhirnya tidak pernah dikirim, karena jawabannya muncul di paragraf kedua.',
          'Kalau setelah ditulis kamu tetap buntu, kirim betulan. Kamu sudah punya pertanyaan yang lengkap, dan orang yang menerimanya bisa langsung membantu.') +
        checks('Kartu lima menit',
          'Satu kejadian nyata, lengkap dengan jam dan angkanya',
          'Pendengar tahu bahwa tugasnya hanya menyela',
          'Cerita dimulai dari orang, berakhir di layar yang salah',
          'Tidak ada jawaban “pokoknya”',
          'Pertanyaan yang tidak terjawab sudah ditulis',
          'Pendengar dikabari setelah masalahnya selesai') +
        p('Batasi sesinya di sekitar lima menit. Kalau pembicaraan sudah berpindah ke solusi atau keluhan umum tentang sistem, ucapkan terima kasih dan kembali. Teknik ini mencari celah dalam ceritamu, dan celah itu biasanya muncul di awal.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w24-24-siapa-pendengar-terbaikmu',
    title: 'Siapa Pendengar Terbaikmu Saat Buntu?',
    excerpt: 'Rekan satu meja, pasangan di rumah, atau bebek karet? Kenali apa yang membuat seseorang jadi pendengar yang membantumu menemukan jawabanmu sendiri.',
    tags: ['Refleksi', 'Kolaborasi'],
    lead: 'Mungkin pernah terjadi: kamu mengetik pesan panjang untuk meminta bantuan, lalu di kalimat keempat kamu menghapus semuanya karena jawabannya sudah ketemu. Orang yang akan menerimanya tidak pernah tahu ia baru saja menolongmu.',
    sections: [
      { id: 'ingat', title: 'Ingat satu kejadian', body:
        p('Cari satu saat ketika jawaban datang di tengah penjelasan. Tidak harus tentang kode. Bisa saja kamu sedang menceritakan jadwal keluarga yang bertabrakan, atau anggaran acara yang tidak pernah pas.',
          'Tulis tiga hal: kepada siapa kamu bicara, kata terakhir sebelum kamu berhenti, dan apa yang dilakukan orang itu. Bagian ketiga sering terlupa. Padahal di sanalah petunjuk tentang jenis pendengar yang cocok denganmu.') },
      { id: 'jenis', title: 'Apa yang dilakukan pendengarmu?', body:
        table(['Yang ia lakukan', 'Yang menolongmu', 'Artinya bagimu'],
          ['Diam saja', 'Menyusun cerita utuh', 'Kamu bisa memakai catatan atau bebek karet'],
          ['Bertanya hal dasar', 'Dipaksa mendefinisikan kata biasa', 'Cari orang di luar bidangmu'],
          ['Mengulang ucapanmu', 'Mendengar kalimatmu sendiri dari luar', 'Minta orang merangkum balik'],
          ['Membantah', 'Harus mengeluarkan bukti', 'Cocok kalau hubungannya sudah aman'],
          ['Langsung memberi solusi', 'Kadang tepat, sering memotong', 'Beri tahu sejak awal bahwa kamu butuh didengar']) +
        p('Kalau kamu selalu terbantu oleh yang diam, kabar baik: bantuanmu tersedia kapan saja. Kalau kamu butuh yang bertanya, berarti lubangmu biasanya tidak terasa dari dalam, dan bercerita sendirian tidak akan cukup.') },
      { id: 'hambatan', title: 'Kenapa kamu terlambat bercerita?', body:
        p('Sekarang ingat pencarian yang berlarut-larut. Kapan sebenarnya kamu bisa mulai bercerita, dan kapan kamu benar-benar melakukannya? Jaraknya sering berjam-jam, kadang berhari-hari. Coba cari kalimat yang menahanmu.') +
        anatomy('Kalimat yang menahanmu di kursi', 'Setiap potongan terdengar bijak, dan masing-masing punya jawaban.',
          ['Sebentar lagi juga ketemu.', 'Mungkin. Pasang batas satu jam supaya “sebentar” punya ujung.'],
          ['Nanti dikira tidak bisa.', 'Orang yang datang dengan cerita rapi biasanya terlihat bekerja dengan baik.'],
          ['Kasihan, ia sedang sibuk.', 'Tanyakan saja. Permintaan lima menit mudah ditolak dan mudah diterima.']) +
        p('Kalau potongan kedua yang paling keras, perhatikan lingkunganmu juga. Bisa jadi bertanya memang pernah dibalas dengan sindiran di tempatmu bekerja. Itu masalah tim, dan kamu bisa mulai memperbaikinya dengan menjadi orang yang membalas pertanyaan dengan baik.') },
      { id: 'balik', title: 'Dan kalau kamu yang mendengarkan?', body:
        p('Pertanyaan ini jarang diajukan. Ingat kali terakhir seseorang mendatangimu dengan masalah. Berapa detik yang berlalu sebelum kamu menyela dengan solusi?') +
        vs('Dua cara mendengar', 'Mendengar untuk menjawab', 'Mendengar untuk membantu melihat',
          ['“Coba dimulai ulang”', '“Terus, setelah itu datanya ke mana?”'],
          ['“Oh, itu aku pernah”', '“Maksudnya aktif itu apa?”'],
          ['Mengisi setiap jeda', 'Membiarkan ia diam sebentar']) +
        p('Pendengar yang baik memberi ruang untuk pertanyaan polos dan tidak tersinggung ketika bantuannya terlihat seperti tidak melakukan apa-apa. Kalau kamu sering memberi solusi dalam sepuluh detik pertama, cobalah menunggu sampai ceritanya selesai sekali saja. Kamu mungkin akan melihat orang itu berhenti sendiri di tengah kalimat.') },
      { id: 'kapan', title: 'Kapan bantuan jenis ini kamu butuhkan?', body:
        p('Tidak setiap kebuntuan butuh pendengar. Kalau kamu buntu karena tidak tahu cara memakai sebuah alat, yang kamu perlukan adalah dokumentasi atau orang yang pernah memakainya. Bercerita panjang kepada orang awam hanya menunda.',
          'Pendengar paling menolong ketika kamu punya semua bagiannya, setiap bagian tampak benar, dan hasil akhirnya tetap salah. Itu tanda bahwa ada sambungan yang belum pernah kamu ucapkan. Coba ingat kejadian yang kamu tulis tadi. Termasuk jenis yang mana?',
          'Kalau kamu terbiasa membedakan keduanya, kamu akan tahu ke meja siapa harus berjalan, dan permintaanmu lebih mudah dikabulkan karena bentuknya jelas.') },
      { id: 'langkah', title: 'Daftar dua nama', body:
        p('Langkah berikutnya: tulis dua nama. Satu orang yang mengerti pekerjaanmu, dan satu orang yang sama sekali tidak. Beri tahu keduanya sebelum kamu butuh: “Kalau suatu hari aku datang dan cerita panjang soal masalah kerja, kamu cukup tanya bagian yang tidak jelas ya.”') +
        checks('Isi catatan refleksimu',
          'Satu kejadian ketika jawaban muncul saat bercerita',
          'Yang dilakukan pendengarnya waktu itu',
          'Kalimat yang biasanya menahanku untuk bertanya',
          'Dua nama: yang paham dan yang awam',
          'Satu orang yang bisa kudengarkan lebih sabar') +
        p('Kalau untuk nama kedua kamu tidak menemukan siapa pun, pakai buku catatan dulu. Tulis seolah pembacanya cerdas, sabar, dan tidak tahu apa-apa tentang sistemmu. Pembaca seperti itu selalu punya waktu, dan pertanyaannya bisa kamu bayangkan sendiri setelah beberapa kali latihan.') },
    ],
  },
];
