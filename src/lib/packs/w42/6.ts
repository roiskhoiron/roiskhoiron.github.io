import { p, ul, ol, b, quote, table, vs, checks, chat, iceberg, anatomy, cycle, dots, quad, fig, node, arr, row, story } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w42-31-berterima-kasih-atas-bug',
    title: 'Berterima Kasih atas Bug yang Ditemukan',
    excerpt: 'Satu kalimat yang menyebut akibat yang dicegah lebih berguna daripada “oke” atau pujian panjang. Penemunya belajar, tim ikut belajar, dan kamu dipaksa paham.',
    tags: ['Umpan balik', 'Kerja tim'],
    lead: 'Seseorang baru saja menyelamatkan fiturmu dari hari yang buruk. Balasanmu di tiket: “Oke.” Tidak salah, hanya saja ada banyak yang tidak tersampaikan di empat huruf itu.',
    sections: [
      { id: 'oke', title: 'Yang terbaca dari satu kata', body:
        p('Bagimu, “oke” berarti sudah kubaca dan akan kukerjakan. Bagi penemunya, kata itu bisa berarti banyak hal. Sudah dipahami, atau cuma ditandai? Penting, atau mengganggu? Setelah puluhan tiket dengan balasan yang sama, ia tidak lagi tahu temuan mana yang berarti.',
          'Akibatnya lebih dari sekadar perasaan. Penguji memilih ke mana waktunya pergi. Kalau temuan tentang saldo yang berlipat dan temuan tentang jarak ikon mendapat tanggapan yang sama persis, ia tidak punya petunjuk untuk memilih.') },
      { id: 'akibat', title: 'Sebut akibat yang dicegah', body:
        p(b('Ucapan terima kasih yang berguna menyebut akibat yang dicegah.') + ' Tidak perlu panjang, tidak perlu puitis. Contohnya untuk aplikasi arisan warga:') +
        vs('Tiga temuan, dua cara membalas', 'Balasan kosong', 'Menyebut akibat',
          ['“Oke.”', '“Makasih, kalau lolos giliran arisan bisa jatuh ke orang yang sama dua kali.”'],
          ['“Siap, noted.”', '“Makasih, bendahara bisa salah menagih yang sudah bayar.”'],
          ['“Mantap!”', '“Makasih, nomor HP warga jadi tidak terlihat orang luar.”']) +
        p('Kolom kanan bisa dibaca orang lain enam bulan kemudian dan tetap mengajarkan sesuatu. Rekan yang belum pernah menyentuh fitur arisan sekarang tahu bahwa giliran, penagihan, dan nomor HP adalah tempat yang rawan.') },
      { id: 'kamu', title: 'Pengaruhnya terhadap cara kamu membaca', body:
        p('Untuk menulis akibatnya, kamu harus mengetahuinya lebih dulu. Artinya kamu tidak bisa membalas sebelum memahami apa yang akan terjadi kalau bug itu lolos. Satu kalimat terima kasih memaksa satu langkah yang biasa dilompati.',
          'Pemahaman itu ikut terbawa saat memperbaiki. Orang yang tahu bahwa giliran arisan bisa jatuh dua kali akan mencari semua jalan menuju kejadian itu. Orang yang hanya tahu “tombol undi error” akan memperbaiki tombolnya.') },
      { id: 'lanjut', title: 'Lalu tanyakan satu hal lagi', body:
        p('Setelah berterima kasih, tambahkan: “Ada tempat lain yang mungkin punya masalah serupa?” Penemu bug sering menyimpan firasat yang tidak ditulis karena belum terbukti. Pertanyaanmu memberi izin untuk menyebutkannya.') +
        cycle('Satu temuan melahirkan temuan berikutnya', 'Putaran ini berhenti kalau salah satu langkahnya dijawab dengan “oke”.', 'Temuan',
          ['Penguji mencatat.', 'Lengkap dengan langkahnya.'],
          ['Kamu menyebut akibatnya.', 'Ia tahu temuannya dipahami.'],
          ['Kamu bertanya tempat serupa.', 'Firasatnya mendapat panggung.'],
          ['Ia melihat ke sana.', 'Temuan berikutnya datang sebelum ada yang mengeluh.']) +
        p('Jawabannya bisa saja “kayaknya nggak ada”. Tidak apa-apa. Ia akan mengingat pertanyaanmu saat menguji fitur berikutnya.') },
      { id: 'takaran', title: 'Tidak setiap catatan butuh upacara', body:
        p('Salah ketik cukup diperbaiki dan ditutup. Kalau kamu menulis kalimat terima kasih untuk setiap koma, kalimat itu kehilangan artinya, sama seperti stempel yang ditempel di semua surat.',
          'Kalau kamu tidak setuju bahwa sesuatu itu bug, katakan dengan alasannya. “Menurutku ini sesuai aturan nomor tiga, giliran memang boleh ditukar atas izin ketua. Ada yang kulewatkan?” jauh lebih menghargai daripada “makasih ya” yang diikuti penolakan diam-diam. Terima kasih yang pura-pura gampang tercium.',
          'Hal yang sama berlaku untuk temuan yang benar tetapi tidak akan diperbaiki sekarang. Akui akibatnya, jelaskan alasan menundanya, dan sebut kapan akan dilihat lagi. Orang bisa menerima penundaan. Yang sulit diterima adalah catatan yang hilang tanpa kabar.') },
      { id: 'mulai', title: 'Mulai dari tiket lama', body:
        p('Buka satu tiket yang pernah dikembalikan kepadamu dan sudah lama selesai. Kirim satu kalimat kepada penemunya: apa yang akan terjadi kalau ia tidak menemukannya. Tidak perlu menjelaskan mengapa baru sekarang.',
          'Setelah itu, tanyakan pendapatnya tentang fitur yang belum kamu mulai. Dua pesan itu bersama-sama mengatakan hal yang tidak bisa disampaikan oleh “oke” mana pun: temuanmu berarti, dan aku ingin mendengarnya lebih awal.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w42-32-oke-tanpa-titik',
    title: '“Oke” Tanpa Titik di Bawah Setiap Temuan',
    excerpt: 'Menggulir riwayat tiket dan melihat balasan sendiri bisa mengejutkan. Kenali saat balasanmu berubah jadi stempel, dan ubah satu balasan dalam sepuluh menit.',
    tags: ['Komunikasi', 'Kebiasaan kerja'],
    lead: '“Oke”. “Oke”. “Ok”. Dibaca satu per satu, tidak ada yang janggal. Dibaca berderet dalam satu halaman, rasanya seperti berbicara dengan mesin penjawab.',
    sections: [
      { id: 'deret', title: 'Saat deretannya terlihat', body:
        p('Ada saat tertentu ketika kamu melihatnya. Mungkin kamu mencari tiket lama untuk membuat laporan, atau ada rekan baru yang bertanya tentang riwayat sebuah fitur. Kamu menggulir layar, dan pola itu muncul.') +
        chat('Riwayat tiket pinjam alat laboratorium', 'Tiga temuan yang bobotnya sangat berbeda, satu jawaban.',
          { who: 'QA', text: 'Ikon mikroskop miring sedikit.' },
          { who: 'Kamu', text: 'Oke', me: true },
          { who: 'QA', text: 'Alat rusak masih bisa dipinjam siswa.' },
          { who: 'Kamu', text: 'Oke', me: true },
          { who: 'QA', text: 'Alat yang sudah kembali tetap ditagih.' },
          { who: 'Kamu', text: 'Ok', me: true }) +
        p('Yang di tengah menyangkut keselamatan. Seorang siswa bisa membawa pulang pembakar yang katupnya bocor. Balasannya sama panjang dengan balasan untuk ikon yang miring.') },
      { id: 'terjadi', title: 'Kenapa bisa sampai begini', body:
        p('Hampir tidak ada orang yang berniat dingin. “Oke” adalah cara tercepat untuk membersihkan pemberitahuan. Kamu sedang di tengah pekerjaan lain, sebuah tanda merah muncul, dan satu kata membuatnya hilang. Lama-lama gerakannya menjadi otomatis.',
          'Masalahnya, penerimanya melihat hasil akhirnya tanpa melihat kesibukanmu. Ia menghabiskan setengah jam untuk mencari, mengulang, merekam, dan menulis langkahnya. Yang kembali adalah dua suku kata. Tidak ada yang menyinggung, dan tidak ada juga yang memberi tahu bahwa setengah jam itu berguna.') },
      { id: 'tanda', title: 'Tanda balasanmu sudah menjadi stempel', body:
        ul('Kamu tidak bisa menyebutkan isi catatan yang baru saja kamu balas.',
          'Balasan untuk temuan kecil dan besar tidak bisa dibedakan.',
          'Penguji mulai menulis lebih pendek, atau berhenti menyertakan rekaman.',
          'Ia bertanya lewat jalur lain, “Yang kemarin sudah dibaca belum?”') +
        p('Tanda ketiga datang perlahan dan mudah luput. Kalau catatan yang dulu lengkap kini tinggal satu baris, jangan buru-buru menyebutnya malas. Mungkin ia sedang menyamakan usahanya dengan usaha yang ia terima.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk satu balasan', body:
        p('Jangan mencoba memperbaiki seluruh riwayat. Pilih satu temuan yang paling berarti dari sebulan terakhir, lalu:') +
        ol(b('Baca ulang catatannya') + ' seolah baru datang hari ini. Dua menit.',
          b('Lengkapi kalimat “kalau ini lolos…”') + ' sampai ada orang di dalamnya. “Kalau ini lolos, siswa bisa memakai pembakar yang bocor.” Tiga menit.',
          b('Tulis apa yang kamu lewatkan,') + ' cukup satu hal. “Aku hanya memeriksa jumlah alat, tidak memeriksa kondisinya.” Dua menit.',
          b('Kirim di tiket yang sama,') + ' supaya orang lain ikut membacanya. Satu menit.',
          b('Sisanya, diam.') + ' Jangan menunggu tanggapan. Kamu sudah selesai.') +
        quote('“Baru sadar aku cuma balas ‘oke’ di sini. Temuan ini penting: kalau lolos, siswa bisa memakai pembakar yang bocor. Aku cuma memeriksa jumlah alat dan lupa kondisinya. Makasih.”') +
        p('Kalau terasa kaku, hapus kalimat pertama. Isi yang penting ada di kalimat kedua.') },
      { id: 'sesudah', title: 'Yang mungkin terjadi setelahnya', body:
        p('Barangkali tidak ada apa-apa, setidaknya di permukaan. Penerimanya mungkin membaca, menggulir ke atas untuk memastikan siapa pengirimnya, lalu membaca sekali lagi. Ia mungkin hanya membalas “sama-sama”.',
          'Perubahannya sering muncul di tempat lain. Catatan berikutnya sedikit lebih rinci. Ada kalimat tambahan seperti “ini mungkin mirip yang pembakar kemarin”. Ia mulai memberi tahu apa yang ia curigai, dan tidak lagi berhenti pada apa yang terbukti.') },
      { id: 'boleh', title: 'Kapan “oke” sudah cukup', body:
        p('Untuk ikon miring, “oke, sudah kurapikan” memang jawaban yang pas. Saat ada gangguan besar dan pesan beterbangan, balasan pendek malah menolong semua orang.',
          'Yang membantu adalah membedakan. Kalau balasan untuk hal kecil tetap pendek, balasan untuk hal besar akan menonjol dengan sendirinya. Jadi biarkan sebagian besar “oke” tetap di tempatnya. Kamu cuma perlu memilih satu yang selama ini salah ukuran.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w42-33-terima-kasih-yang-butuh-paham',
    title: 'Terima Kasih yang Hanya Bisa Ditulis Setelah Paham',
    excerpt: 'Kalimat “kalau ini lolos, maka…” tidak bisa dikarang tanpa memahami bug-nya. Karena itu ucapan terima kasih bisa bekerja sebagai alat untuk memeriksa pemahaman.',
    tags: ['Umpan balik', 'Belajar'],
    lead: 'Ada kalimat yang bisa ditulis sambil mengantuk, dan ada kalimat yang memaksamu bangun. “Makasih ya” termasuk yang pertama. Menambahkan satu anak kalimat memindahkannya ke yang kedua.',
    sections: [
      { id: 'prinsip', title: 'Kalimat sebagai bukti pemahaman', body:
        p('Bandingkan dua balasan untuk temuan yang sama di aplikasi parkir mal. Yang pertama: “Makasih, segera diperbaiki.” Yang kedua: “Makasih, kalau ini lolos mobil yang masuk sebelum tengah malam bisa keluar gratis.”',
          'Balasan pertama cocok untuk bug apa saja di aplikasi apa saja. Balasan kedua hanya cocok untuk satu bug, dan hanya bisa ditulis oleh orang yang sudah mengikuti jalannya sampai ke palang pintu. ' + b('Makin sempit sebuah kalimat, makin banyak yang harus kamu ketahui untuk menulisnya.')) +
        anatomy('Apa yang dituntut tiap potongan', 'Kalimat yang tampak ramah ini ternyata berisi tiga pemeriksaan.',
          ['Makasih,', 'Bisa ditulis tanpa membaca apa pun.'],
          ['mobil yang masuk sebelum tengah malam', 'Kamu harus tahu keadaan yang memicunya.'],
          ['bisa keluar gratis.', 'Kamu harus mengikuti akibatnya sampai ke orang atau uang.']) },
      { id: 'kenapa', title: 'Kenapa menulis akibat membuatmu berpikir', body:
        p('Membaca catatan bug memberi rasa mengerti yang murah. Kata-katanya kamu kenal, jadi kamu mengangguk. Menuliskan akibatnya memaksa pikiran menyambung beberapa langkah: tanggal berganti, lama parkir dihitung dari selisih jam, hasilnya minus, sistem menganggapnya nol, palang terbuka.',
          'Kalau ada satu sambungan yang tidak kamu pahami, kalimatnya macet di tengah. Macet itulah yang berharga. Ia menunjuk tepat ke bagian yang belum kamu mengerti, sebelum kamu telanjur memperbaiki sesuatu yang lain.') },
      { id: 'dapur', title: 'Guru dan juru masak melakukannya juga', body:
        p('Guru yang berkata “bagus” kepada semua murid tidak perlu membaca karangannya. Guru yang berkata “bagian ketika hujannya berhenti membuatku ikut lega” sudah pasti membaca sampai ke sana. Murid tahu bedanya, dan ia juga tahu apa yang layak diulangi.',
          'Di dapur restoran, juru masak yang mencegah kecap asin tertukar dengan kecap manis bisa dibalas dengan “makasih”. Kepala dapur yang baik menambahkan, “Kalau sampai keluar, meja tujuh yang darah tinggi yang makan.” Sekarang semua orang di dapur tahu mengapa botolnya harus berlabel.') },
      { id: 'manfaat', title: 'Dua arah manfaatnya', body:
        fig('Satu kalimat, dua penerima', 'Kotak yang disorot biasanya terlupa.',
          row(node('Kalimat', 'menyebut akibat'), arr('ke penemu'), node('Ia tahu', 'temuan mana yang berarti')),
          row(node('Kalimat', 'menyebut akibat'), arr('ke dirimu'), node('Kamu paham', 'sebelum menutup tiket', true))) +
        p('Manfaat bagi penemunya sudah jelas. Ia mendapat peta tentang temuan yang bernilai, dan besok akan mencari ke arah itu.',
          'Manfaat bagi dirimu sering lebih besar. Kamu jadi menaksir ulang tingkat keparahannya. Temuan yang tadinya kamu kira soal tampilan jam ternyata soal pendapatan parkir. Urutan kerjamu hari itu bisa berubah hanya karena satu kalimat yang harus diselesaikan.') },
      { id: 'retak', title: 'Kapan alat ini tidak bekerja', body:
        table(['Keadaan', 'Yang terjadi', 'Sebaiknya'],
          ['Temuannya sepele', 'Akibatnya dibesar-besarkan supaya terdengar penting', 'Perbaiki, tutup, selesai'],
          ['Kamu belum paham', 'Kalimatnya dikarang', 'Tulis “belum paham akibatnya, boleh dijelaskan?”'],
          ['Akibatnya menyangkut celah keamanan', 'Rinciannya terbaca banyak orang', 'Sampaikan di jalur tertutup'],
          ['Dipakai sebagai kewajiban', 'Berubah menjadi templat yang diisi asal', 'Hentikan, pakai hanya untuk yang berarti']) +
        p('Baris kedua patut digarisbawahi. Mengaku belum paham juga merupakan bentuk penghargaan. Kamu memberi tahu bahwa catatannya cukup penting untuk dimengerti dengan benar.') },
      { id: 'pakai', title: 'Pakai sebelum memperbaiki', body:
        p('Urutan yang paling menguntungkan adalah menulis terima kasihnya ' + b('sebelum') + ' menulis perbaikannya. Dengan begitu, pemahaman yang dipaksa oleh kalimat itu masih sempat mengarahkan kodemu. Kalau ditulis sesudahnya, ia hanya menjadi penutup yang sopan.',
          'Coba pada temuan serius berikutnya. Buka kotak balasan dan ketik “kalau ini lolos,” lalu lihat apakah jarimu bisa melanjutkan. Kalau bisa, kirim. Kalau berhenti, kamu baru menemukan apa yang harus dibaca lebih dulu.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w42-34-memang-sudah-tugasnya',
    title: 'Mitos: “Menemukan Bug Kan Memang Tugasnya”',
    excerpt: 'Benar, itu tugasnya. Menulis kode yang jalan juga tugasmu, dan kamu tetap senang kalau ada yang menghargainya. Ini cara menghargai tanpa berlebihan.',
    tags: ['Umpan balik', 'Kerja tim'],
    lead: 'Kalimat ini punya kelebihan yang jarang dimiliki mitos: isinya benar. Yang keliru adalah kesimpulan yang diam-diam menempel di belakangnya, yaitu “jadi tidak perlu disebut”.',
    sections: [
      { id: 'masuk-akal', title: 'Bagian yang masuk akal', body:
        p('Orang digaji untuk mengerjakan sesuatu, lalu ia mengerjakannya. Berterima kasih untuk itu terasa seperti bertepuk tangan setiap kali lampu menyala. Ada juga kekhawatiran yang wajar: kalau semuanya dipuji, pujian menjadi basa-basi, dan suasana kerja berubah menjadi canggung.',
          'Beberapa orang juga dibesarkan di tempat yang menganggap diam sebagai tanda setuju. Kalau tidak ditegur, berarti sudah bagus. Bagi mereka, tidak mengucapkan apa-apa sudah merupakan penilaian yang baik. Sayangnya, penerimanya tidak selalu tahu aturan itu.') },
      { id: 'cermin', title: 'Coba balikkan arahnya', body:
        p('Menulis kode yang berjalan juga tugasmu. Ingat terakhir kali ada yang berkata, “Halaman jadwalnya sekarang enak dipakai, antrean di loket jadi lebih pendek.” Kamu tetap akan mengerjakannya tanpa kalimat itu. Namun setelah mendengarnya, kamu tahu bagian mana yang berhasil, dan mungkin mengerjakan halaman berikutnya dengan sedikit lebih teliti.',
          'Upah menjawab pertanyaan apakah pekerjaan ini dibayar. Penghargaan menjawab pertanyaan yang lain: ' + b('apakah pekerjaan ini terlihat, dan bagian mana yang berguna?') + ' Orang membutuhkan jawaban untuk keduanya.') },
      { id: 'biaya', title: 'Biaya dari diam', body:
        p('Pekerjaan penguji punya keanehan. Hasil terbaiknya adalah kejadian buruk yang tidak pernah terjadi, dan hal yang tidak terjadi tidak terlihat oleh siapa pun. Kalau orang yang menerima temuannya juga tidak menyebutkannya, hampir tidak ada orang lain yang bisa.') +
        iceberg('Aplikasi bus sekolah hari ini', 'Orang tua melihat yang di atas. Hanya tim yang tahu sisanya.', 'Bus datang, notifikasinya tepat',
          'Halte yang nyaris tertukar', 'Anak yang nyaris tercatat sudah turun', 'Notifikasi ganda yang nyaris terkirim tiap pagi', 'Orang yang menemukan ketiganya') +
        p('Lama-kelamaan, diam punya akibat yang bisa dirasakan. Penguji berhenti mengejar kejanggalan yang sulit, karena temuan sulit dan temuan mudah mendapat sambutan yang sama. Yang hilang adalah usaha tambahan, dan usaha tambahan itulah yang dulu menemukan halte tertukar.') },
      { id: 'takaran', title: 'Jujur dan jarang', body:
        p('Pengganti mitos ini tidak menuntut banyak. Hargai temuan yang memang berarti, sebutkan alasannya, dan biarkan sisanya berjalan seperti biasa.') +
        quad('Kapan perlu disebut?', 'Kotak yang disorot paling layak mendapat satu kalimat.',
          ['Mudah ditemukan', 'Sulit ditemukan'], ['Akibatnya berat', 'Akibatnya ringan'],
          [['Sebut singkat', 'Tombol darurat tidak berfungsi'], ['Sebut dan jelaskan', 'Halte tertukar saat rute diganti'], ['Cukup perbaiki', 'Salah ketik nama halte'], ['Sebut ketelitiannya', 'Notifikasi telat di satu jenis HP']], 1) +
        p('Untuk kotak kiri bawah, balasan pendek sudah pantas. Penguji yang waras tidak mengharapkan pidato untuk satu huruf.') },
      { id: 'beda', title: 'Menghargai tidak berarti selalu setuju', body:
        p('Ada kekhawatiran bahwa sikap ramah akan membuatmu sulit menolak. Justru sebaliknya. Orang yang temuannya biasa ditanggapi dengan sungguh-sungguh lebih mudah menerima penolakan, karena ia tahu catatannya sudah dibaca.') +
        quote('“Aku tidak menganggap ini bug, soalnya bus cadangan memang sengaja tidak punya nomor. Tapi aku mengerti kenapa membingungkan. Mau kita beri keterangan saja?”') +
        p('Kalimat itu menolak dengan alasan, mengakui apa yang dilihat penemunya, dan membuka jalan lain. Bandingkan dengan “itu memang begitu”, yang juga benar dan menutup percakapan.') },
      { id: 'benar', title: 'Kapan mitosnya berlaku penuh', body:
        p('Saat keadaan darurat, tidak ada yang perlu berhenti untuk menulis ucapan terima kasih. Simpan untuk nanti. Dan kalau seseorang jelas-jelas tidak nyaman dipuji di depan umum, sampaikan berdua, atau tunjukkan lewat tindakan: tanyakan pendapatnya, dahulukan temuannya, sebut namanya ketika temuannya dibahas.',
          'Dalam semua keadaan lain, pegang versi yang lebih lengkap. Menemukan bug memang tugasnya. Mengakui temuan yang penting juga bagian kecil dari tugasmu, dan tidak ada orang lain yang berada di posisi lebih baik untuk mengerjakannya.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w42-35-balasan-tiga-bagian',
    title: 'Balasan Tiga Bagian untuk Temuan yang Penting',
    excerpt: 'Akibat yang dicegah, hal yang kamu lewatkan, dan satu pertanyaan. Ikuti satu temuan nyata dari catatan QA sampai balasan yang memancing temuan berikutnya.',
    tags: ['Komunikasi', 'Praktik'],
    lead: 'Kamu ingin membalas dengan baik, lalu kursor berkedip dan yang keluar tetap “siap, makasih”. Pola tiga bagian ini memberi tanganmu sesuatu untuk diikuti.',
    sections: [
      { id: 'pola', title: 'Polanya', body:
        table(['Bagian', 'Isinya', 'Gunanya'],
          ['1. Akibat yang dicegah', 'Siapa yang akan terkena, dan apa yang ia alami', 'Membuktikan kamu paham'],
          ['2. Yang kamu lewatkan', 'Satu jalur atau anggapan yang tidak diperiksa', 'Membuka ruang belajar bagi semua'],
          ['3. Satu pertanyaan', 'Tempat lain yang mungkin serupa', 'Memancing temuan berikutnya']) +
        p('Tiga kalimat, kira-kira satu menit menulis. Waktu yang lebih lama ada di pemahamannya, dan itu memang harus kamu keluarkan sebelum memperbaiki.') },
      { id: 'temuan', title: 'Contoh lengkap: resep obat berulang', body:
        p('Kamu mengerjakan aplikasi apotek. Pasien dengan penyakit menahun bisa menebus resep yang sama setiap bulan. QA menulis catatan ini:') +
        quote('“Resep ditebus tanggal 31 Januari. Pengingat berikutnya muncul 3 Maret. Harusnya sekitar akhir Februari.”') +
        p('Kamu mengulangnya dan menemukan sebabnya. Kode menambah satu bulan pada 31 Januari, mendapat 31 Februari, dan tanggal yang tidak ada itu digeser menjadi 3 Maret. Pada tahun biasa, Februari hanya punya 28 hari.',
          'Balasan yang mudah: “Oke, soal tanggal. Kuperbaiki.” Mari susun yang lebih berguna.') },
      { id: 'susun', title: 'Menyusunnya bagian demi bagian', body:
        p(b('Bagian pertama.') + ' Jangan berhenti di “pengingatnya telat”. Lanjutkan sampai ke orangnya: “Kalau ini lolos, pasien bisa kehabisan obat beberapa hari sebelum diingatkan.” Sekarang siapa pun yang membaca tahu mengapa ini didahulukan.',
          b('Bagian kedua.') + ' Sebutkan yang terlewat sebagai kejadian, tanpa memaki diri: “Aku hanya mencoba tanggal 5 dan 10, tidak pernah tanggal di ujung bulan.” Hindari “maaf aku bodoh banget”. Kalimat seperti itu memaksa penemunya menghiburmu.',
          b('Bagian ketiga.') + ' Buat pertanyaannya terarah: “Ada tempat lain yang menambah satu bulan, selain pengingat ini?” Pertanyaan yang terlalu luas, seperti “ada bug lain?”, hanya akan dijawab dengan angkat bahu.') +
        story('Hasil jadinya di tiket', 'Tiga kalimat yang bisa dibaca siapa pun tanpa membuka kodenya.',
          { at: 'Bagian 1', title: 'Akibat', text: '“Kalau ini lolos, pasien bisa kehabisan obat sebelum diingatkan.”' },
          { at: 'Bagian 2', title: 'Terlewat', text: '“Aku cuma mencoba tanggal 5 dan 10, tidak pernah ujung bulan.”' },
          { at: 'Bagian 3', title: 'Pertanyaan', text: '“Ada tempat lain yang menambah satu bulan?”', mood: 'up' }) },
      { id: 'jawaban', title: 'Mengapa bagian ketiga paling menghasilkan', body:
        p('Dalam contoh ini, QA mungkin menjawab, “Masa berlaku kartu anggota juga dihitung per bulan. Sama tagihan langganan kurir.” Dua tempat, dua bug yang belum ditulis siapa pun, dan keduanya datang sebelum ada pasien yang mengeluh.',
          'Kalau jawabannya “tidak tahu”, tawarkan pembagian kerja: kamu menelusuri kodenya, ia mencoba tanggal 29, 30, dan 31 di layar mana pun yang menyebut bulan. Pertanyaan yang baik mengubah satu temuan menjadi penelusuran bersama.') },
      { id: 'ragam', title: 'Penyesuaian untuk keadaan lain', body:
        ul(b('Kamu belum paham sebabnya.') + ' Tetap kirim bagian pertama, lalu tulis “penyebabnya masih kucari, besok siang kukabari”.',
          b('Temuannya dari pengguna.') + ' Ganti bagian kedua dengan apa yang akan kamu lakukan. Pengguna tidak perlu mendengar isi kodemu.',
          b('Temuannya menyangkut keamanan.') + ' Simpan rinciannya di jalur tertutup. Di tiket umum cukup ucapkan terima kasih dan sebutkan bahwa sudah ditangani.',
          b('Kamu tidak setuju.') + ' Jangan pakai pola ini. Jelaskan alasanmu dan minta tanggapannya.') +
        p('Untuk salah ketik dan hal ringan, satu baris sudah cukup. Pola ini dijaga supaya tetap berarti dengan cara jarang dipakai.') },
      { id: 'templat', title: 'Templat dan pemeriksaan', body:
        quote('“Makasih, kalau ini lolos [siapa] bisa [mengalami apa]. Aku tidak memeriksa [jalur atau keadaan]. Ada tempat lain yang [memakai cara yang sama]?”') +
        checks('Sebelum menekan kirim',
          'Ada orang di dalam kalimat pertama, tidak hanya nama fungsi.',
          'Yang terlewat kutulis sebagai kejadian, tanpa memaki diri.',
          'Pertanyaannya cukup sempit untuk dijawab.',
          'Kalimatnya hanya cocok untuk temuan ini.',
          'Aku sungguh akan menindaklanjuti jawabannya.') +
        p('Butir terakhir menentukan umur kebiasaan ini. Kalau penemunya menyebut dua tempat dan tidak ada yang terjadi, pertanyaanmu berikutnya akan dijawab dengan “tidak ada”. Begitu ia menjawab, buat tiketnya saat itu juga, dan sebut namanya sebagai asal temuan.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w42-36-penemu-bug-yang-ingin-disapa',
    title: 'Siapa Penemu Bug yang Belum Sempat Kamu Ucapi Terima Kasih?',
    excerpt: 'Bisa seorang penguji, rekan yang iseng, atau pengguna yang sabar menjelaskan. Temukan satu nama, pahami apa yang ia cegah, lalu kirim pesan yang pendek.',
    tags: ['Refleksi', 'Hubungan kerja'],
    lead: 'Di belakang aplikasi yang tenang biasanya ada seseorang yang pernah repot menjelaskan sesuatu kepadamu. Mungkin kamu ingat bug-nya, dan samar-samar ingat orangnya.',
    sections: [
      { id: 'cari', title: 'Cari namanya di tiga tempat', body:
        p('Ingatan cenderung menyimpan orang yang dekat. Supaya yang lain tidak terlewat, telusuri tiga tempat ini:') +
        ul(b('Riwayat tiket.') + ' Lihat siapa yang menulis temuan paling berat dalam setahun terakhir.',
          b('Kotak pesan pengguna.') + ' Cari laporan yang panjang, sabar, dan disertai tangkapan layar. Orang itu meluangkan waktu tanpa dibayar.',
          b('Percakapan sambil lalu.') + ' Rekan dari bagian lain yang pernah berkata, “Eh, ini emang begini ya?” sambil menunjuk layarnya.') +
        p('Tulis tiga nama kalau bisa. Lalu pilih satu untuk pertanyaan berikutnya.') },
      { id: 'cegah', title: 'Apa yang terjadi kalau ia diam saja?', body:
        p('Jawab dengan sejujur mungkin, sampai ke orang yang akan terkena. Misalnya, seorang petugas perpustakaan desa pernah melapor bahwa daftar pinjaman anak-anak bisa dilihat semua orang. Kalau ia diam, mungkin berbulan-bulan tidak ada yang tahu. Tidak ada galat, tidak ada keluhan, hanya data anak yang terbuka.') +
        fig('Dua jalan dari satu kejanggalan', 'Yang membedakan hanya satu orang yang mau repot.',
          row(node('Kejanggalan', 'terlihat seseorang'), arr('ia bicara'), node('Diperbaiki', 'hampir tidak ada yang tahu', true)),
          row(node('Kejanggalan', 'terlihat seseorang'), arr('ia diam'), node('Menumpuk', 'sampai seseorang dirugikan'))) +
        p('Kalau kamu sulit membayangkan akibatnya, mungkin temuannya memang ringan. Pilih nama lain. Kalau akibatnya membuatmu bergidik, kamu sudah menemukan orang yang tepat.') },
      { id: 'balas', title: 'Bagaimana dulu kamu menanggapinya?', body:
        p('Cari balasannya kalau masih ada, lalu cocokkan.') +
        table(['Tanggapanmu dulu', 'Yang mungkin ia rasakan', 'Yang masih bisa dilakukan'],
          ['Tidak dibalas', 'Laporannya hilang', 'Kabari bahwa sudah diperbaiki, dan kapan'],
          ['Dibantah, lalu ternyata benar', 'Dianggap mengada-ada', 'Akui dengan satu kalimat'],
          ['“Oke, makasih”', 'Diterima, tidak tahu seberapa penting', 'Sebut akibat yang dicegah'],
          ['Ditanggapi dengan baik', 'Dihargai', 'Tanyakan apa lagi yang ia lihat']) +
        p('Baris kedua terasa paling berat, dan pesannya juga paling pendek: “Dulu aku bilang itu bukan masalah. Ternyata kamu benar.” Tidak perlu menambahkan alasan mengapa kamu keliru.') },
      { id: 'jarak', title: 'Kenapa selama ini tidak terucap?', body:
        p('Pilih alasan yang paling jujur.') +
        ul(b('Tidak terpikir.') + ' Paling umum. Perbaikannya selesai, perhatianmu berpindah.',
          b('Malu.') + ' Temuannya mengingatkanmu pada kesalahan yang ingin dilupakan. Padahal penemunya mungkin sudah tidak ingat siapa yang menulis kodenya.',
          b('Merasa sudah terlambat.') + ' Ucapan yang datang setahun kemudian malah menunjukkan bahwa temuannya diingat selama itu.',
          b('Takut terdengar berlebihan.') + ' Atasi dengan menyebut fakta. Kalimat yang berisi kejadian jarang terdengar berlebihan.') +
        p('Alasan yang kamu pilih akan muncul lagi pada temuan berikutnya. Kalau jawabannya “tidak terpikir”, kaitkan dengan sesuatu yang sudah kamu lakukan, misalnya setiap kali menutup tiket berlabel berat.') },
      { id: 'pesan', title: 'Tulis pesannya sekarang', body:
        p('Empat bagian, semuanya pendek. Isi sesuai kejadianmu.') +
        quote('“Halo [nama]. Waktu itu kamu melaporkan [kejadian]. Kalau tidak, [siapa] bisa [mengalami apa]. Sudah kami perbaiki sejak [kapan]. Makasih sudah repot menjelaskan.”') +
        p('Jangan menyelipkan permintaan di dalamnya. Pesan terima kasih yang diakhiri dengan “oh ya, sekalian bisa tolong cek…” akan dibaca sebagai pembuka permintaan. Kalau kamu butuh bantuan lagi, kirim lain waktu.',
          'Jaga juga isinya. Untuk pengguna di luar kantor, jangan menyebut data orang lain atau rincian celah yang belum tentu tertutup di semua tempat.') },
      { id: 'langkah', title: 'Kalau orangnya tidak bisa dihubungi', body:
        p('Mungkin ia sudah pindah, atau laporannya tanpa nama. Kamu masih bisa meneruskan kebaikannya. Tulis satu baris di tiket lama tentang akibat yang ia cegah, supaya rekan berikutnya tahu mengapa kode itu ada. Atau balas satu laporan pengguna hari ini dengan kesabaran yang sama seperti yang pernah kamu terima.',
          'Lalu perhatikan apa yang terjadi pada dirimu sendiri setelah pesannya terkirim. Banyak orang mendapati bahwa catatan bug berikutnya terbaca sedikit lebih ringan. Ada seseorang di baliknya, dan sekarang kamu ingat wajahnya.') },
    ],
  },
];
