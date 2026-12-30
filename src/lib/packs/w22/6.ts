import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, fig, node, ask, arr, row, anatomy, dots, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w22-31-tulis-dugaan-sebelum-mencoba',
    title: 'Tulis Dugaanmu Sebelum Mencobanya',
    excerpt: 'Tiga kolom di selembar kertas: dugaan, yang seharusnya terlihat, dan yang ternyata terlihat. Kolom tengahnya bisa menghemat hampir seluruh harimu.',
    tags: ['Debugging', 'Cara berpikir'],
    lead: 'Kantor mulai sepi, bug seribu rupiah itu belum ketemu, dan kamu menarik selembar kertas bekas dari printer. Dua garis tegak membaginya menjadi tiga kolom.',
    sections: [
      { id: 'kertas', title: 'Baris pertama, terlambat tujuh jam', body:
        p('Di atas kolom pertama kamu menulis “dugaan”. Di atas kolom ketiga, “ternyata”. Di tengahnya, sesuatu yang seharian ini tidak pernah kamu pikirkan: “seharusnya terlihat”.',
          'Lalu kamu mengisi baris pertama dengan tersangka yang kamu kejar sejak pagi. Laporan toko kurang seribu, dan kamu yakin penyebabnya pembulatan diskon.') +
        table(['Dugaan', 'Seharusnya terlihat', 'Ternyata'],
          ['Diskon salah dibulatkan', 'Selisih hilang kalau semua diskon dijadikan nol', 'Selisih tetap 1.000'],
          ['Cache menyimpan laporan lama', 'Angka berubah setelah cache dikosongkan', 'Tetap 2.346.000'],
          ['Tipe angka di pajak', 'Selisih hilang kalau tipenya diganti', 'Tetap 1.000']) +
        p('Tiga coretan, masing-masing satu baris. Yang membuatmu terdiam adalah baris pertama. Seandainya ia ditulis pukul sembilan pagi, percobaannya selesai sebelum pukul sepuluh, dan enam perubahan lain tidak pernah lahir.') },
      { id: 'tengah', title: 'Kolom tengah bekerja paling keras', body:
        p('Kolom pertama mudah diisi, karena dugaan datang sendiri. Kolom ketiga juga mudah, tinggal menyalin layar. Kolom tengah memaksamu berpikir, sebab ia bertanya: kalau kamu benar, dunia akan terlihat seperti apa?',
          'Pertanyaan itu mengerjakan dua hal sekaligus. Pertama, ia mengubah dugaan menjadi percobaan. “Diskon salah dibulatkan” belum memberi tahu apa yang harus dilakukan. “Selisih hilang kalau diskon dijadikan nol” sudah berisi langkahnya.',
          'Kedua, ia mengunci arti hasilnya sebelum hasil itu ada. Angka 2.346.150 yang muncul siang tadi bisa kamu tafsirkan sesuka hati: hampir benar, setengah benar, atau malah menjauh. Kalau kolom tengah sudah berbunyi “selisih hilang”, tafsirnya tinggal satu. Selisihnya tidak hilang, jadi dugaannya gugur.') },
      { id: 'kosong', title: 'Kalau kolom tengahnya tidak bisa diisi', body:
        p('Kadang pulpenmu berhenti di sana. Dugaannya terasa masuk akal, tetapi kamu tidak tahu apa yang akan terlihat kalau ia benar. Itu kabar yang berguna. Artinya dugaan tersebut masih berupa perasaan.') +
        vs('Mempertajam dugaan sampai bisa diuji', 'Belum bisa diisi', 'Sudah bisa diisi',
          ['Ada masalah di sinkronisasi', 'Satu struk ada di HP tetapi tidak ada di server'],
          ['Datanya aneh', 'Ada struk Sabtu yang tanggalnya bukan Sabtu'],
          ['Kodenya sudah tua', 'Fungsi lama dan baru memberi hasil berbeda untuk struk yang sama']) +
        p('Kolom kanan bisa diperiksa dalam beberapa menit. Kolom kiri bisa kamu kejar sepanjang minggu tanpa pernah kalah, dan karena itu juga tidak pernah menang.') },
      { id: 'kalimat', title: 'Satu kalimat sudah cukup', body:
        p('Kalau kertas terasa berlebihan, pakai versi pendeknya. Ucapkan atau tulis satu kalimat sebelum menyentuh kode:') +
        quote('Kalau penyebabnya ini, aku akan melihat itu.') +
        p('Ganti “ini” dan “itu” dengan sesuatu yang bisa ditunjuk di layar. Setelah percobaan, tambahkan hasilnya di belakang, termasuk ketika kamu salah. Terutama ketika kamu salah, karena baris itulah yang menghematkan waktu besok.',
          'Kalimat ini juga enak dibagikan. Rekan yang membacanya bisa membantah sebelum kamu mulai: “Kalau diskonnya nol, bukannya pajaknya ikut berubah?” Bantahan yang datang sebelum percobaan jauh lebih murah daripada yang datang sesudahnya.') },
      { id: 'jujur', title: 'Kolom ketiga ditulis apa adanya', body:
        p('Ada satu godaan kecil di ujung. Hasilnya keluar, tidak sesuai kolom tengah, lalu kamu tergoda memperbaiki kolom tengahnya. “Maksudku sebenarnya selisihnya berkurang, bukan hilang.” Jangan. Biarkan kalimat yang meleset tetap di sana, dan tulis dugaan yang sudah diperbaiki di baris baru.',
          'Dengan begitu kertasnya merekam jalan pikiranmu, termasuk belokannya. Ketika semua dugaan gugur, rekaman itulah yang menunjukkan anggapan mana yang selama ini ikut di setiap baris tanpa pernah diperiksa.') },
      { id: 'kapan', title: 'Tidak semua bug butuh kertas', body:
        p('Salah ketik yang langsung ditunjuk pesan error cukup dibetulkan. Dugaan yang bisa diperiksa dalam sepuluh detik cukup diperiksa. Menulis tabel untuk hal seperti itu hanya membuatmu kesal pada tabelnya.') +
        dots('Kapan mulai menulis', 'Perbandingan rasa, tanpa pengukuran.',
          ['Pesan error menunjuk barisnya', 0, 'Betulkan saja.'],
          ['Dugaan pertama, mudah dicek', 1, 'Ucapkan kalimatnya dalam hati.'],
          ['Dugaan kedua meleset', 4, 'Ambil kertas.'],
          ['Perubahan mulai menumpuk', 5, 'Kembali ke titik awal, lalu ambil kertas.']) +
        p('Ada pula bug yang tidak bisa diprediksi karena kamu belum paham sistemnya. Di sana mulailah dengan mengamati saja: baca log, ikuti satu data dari awal sampai akhir. Tabelnya dipakai setelah kamu punya sesuatu untuk diduga.') },
      { id: 'pulang', title: 'Pulang dengan bug yang belum selesai', body:
        p('Kamu melipat kertas itu dan mematikan lampu. Seribu rupiah masih hilang. Pagi tadi keadaan seperti ini akan terasa sebagai kekalahan.',
          'Sekarang di sakumu ada tiga coretan yang tidak perlu diulang, satu titik awal yang stabil, dan ruang kosong untuk baris keempat. Besok siapa pun bisa meneruskannya, termasuk kamu yang sudah tidur cukup dan lupa separuh kejadian hari ini.',
          'Pada bug berikutnya, coba isi baris pertamanya sebelum membuka editor. Hanya baris pertama. Lihat apakah dugaanmu bertahan sampai kolom ketiga.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w22-32-kolom-kedua-yang-kosong',
    title: 'Pulpenmu Berhenti di Kolom Kedua',
    excerpt: 'Dugaan sudah tertulis, tetapi apa yang seharusnya terlihat kalau dugaan itu benar? Momen canggung ini menandai tempat pencarianmu mulai membaik.',
    tags: ['Debugging', 'Kebiasaan kerja'],
    lead: 'Kamu bisa menjelaskan dugaanmu selama lima menit tanpa jeda. Lalu selembar kertas meminta satu hal yang akan terlihat kalau kamu benar, dan tidak ada yang keluar.',
    sections: [
      { id: 'momen', title: 'Sunyi yang agak memalukan', body:
        p('Seorang buruh pabrik garmen mengeluh, uang lemburnya kurang setengah jam. Ia pulang pukul 20.30, aplikasi absensi menghitung sampai 20.00. Sejak pagi kamu yakin masalahnya ada di “mesin sidik jari yang telat kirim data”. Kamu sudah membaca kodenya dua kali, menambah jeda, dan mengganti cara mengambil data.',
          'Sekarang kamu mencoba menuliskannya. Kolom pertama terisi lancar: “Mesin telat kirim.” Lalu kolom kedua, yang seharusnya terlihat. Pulpenmu menyentuh kertas dan meninggalkan satu titik tinta.',
          'Kalau mesinnya telat kirim, apa yang akan kulihat? Seharian ini ternyata kamu tidak pernah menanyakannya.') },
      { id: 'terjadi', title: 'Kenapa pertanyaan sesederhana itu terlewat', body:
        p('Dugaan yang terasa kuat jarang diminta menunjukkan surat-suratnya. Ia langsung diterima bekerja. Kamu sibuk memperbaiki akibat dari “mesin telat kirim” tanpa pernah melihat satu pun data yang telat.',
          'Kolom kedua mengajukan permintaan yang wajar: tunjukkan jejaknya. Begitu diminta, terlihat bahwa dugaan itu selama ini hidup dari rasa yakin saja. Rasa canggung yang kamu alami adalah jarak antara keduanya.') +
        chat('Kalau kertasnya bisa bicara', 'Ia tidak membantah. Ia hanya bertanya.',
          { who: 'Kamu', text: 'Mesinnya telat kirim data.', me: true },
          { who: 'Kertas', text: 'Oke. Berarti nanti kelihatan apa?' },
          { who: 'Kamu', text: 'Ya … datanya telat.', me: true },
          { who: 'Kertas', text: 'Telat itu bentuknya bagaimana di tabel?' }) },
      { id: 'jawab', title: 'Mengisi kolom itu pelan-pelan', body:
        p('Jawaban “datanya telat” belum cukup, tetapi ia bisa didesak. Data telat berarti ada dua waktu: waktu jari ditempel dan waktu data tiba di server. Kalau dugaanmu benar, jari yang ditempel pukul 20.30 tercatat tiba lama sesudahnya, dan barisnya ada di tabel hari ini tetapi belum ada semalam.',
          'Sekarang kolom kedua bisa ditulis: “Ada baris pukul 20.30, tiba setelah laporan lembur dibuat.” Kamu membuka tabelnya. Dua menit kemudian terlihat: barisnya ada, tibanya pukul 20.31, sedangkan laporan lembur dibuat pukul 23.00.',
          'Dugaan yang kamu rawat sejak pagi gugur dalam dua menit. Datanya datang tepat waktu. Hitungannya yang memotong setengah jam.') +
        fig('Dari perasaan ke sesuatu yang bisa ditunjuk', 'Setiap panah adalah satu pertanyaan “bentuknya bagaimana?”.',
          row(node('Mesin telat', 'perasaan'), arr(), node('Ada selisih waktu', 'mulai jelas'), arr(), node('Baris 20.30 tiba setelah 23.00', 'bisa dicek', true))) },
      { id: 'sepuluh', title: 'Sepuluh menit saat kamu macet di sana', body:
        ol(b('Jangan membuka editor.') + ' Dorongannya akan besar, karena mengubah kode terasa lebih enak daripada memandangi kolom kosong.',
          b('Tanyakan “di mana jejaknya?”') + ' Tabel, log, berkas, layar, atau struk. Sebut satu tempat.',
          b('Tanyakan “apa bedanya dengan keadaan sehat?”') + ' Bandingkan dengan buruh lain yang lemburnya benar pada malam yang sama.',
          b('Tulis kalimatnya dengan angka atau nama.') + ' “Baris 20.30” lebih baik daripada “datanya”.',
          b('Kalau tetap buntu, lewati.') + ' Tulis dugaan lain di baris berikutnya. Dugaan yang tidak bisa diuji boleh menunggu.') },
      { id: 'rekan', title: 'Pinjam orang lain untuk bertanya', body:
        p('Kalau kertas terlalu diam, minta seorang rekan mengambil perannya. Ia tidak perlu paham aplikasi absensi. Tugasnya hanya mengulang satu pertanyaan setiap kali kamu selesai bicara: “Nanti kelihatan apa?”',
          'Biasanya pada pengulangan ketiga kamu sudah menyebut nama tabel, jam, atau nama orang. Rekanmu belum mengatakan apa pun yang teknis, dan kamu akan berterima kasih kepadanya seolah ia yang menemukan jawabannya. Yang ia lakukan hanya menahanmu di kolom kedua sedikit lebih lama daripada yang sanggup kamu lakukan sendirian.',
          'Pertanyaan itu juga ramah untuk rekan baru. Ia belum tahu apa yang “sudah jelas” di timmu, sehingga ia akan bertanya tentang hal yang tidak lagi ditanyakan siapa pun.') },
      { id: 'dua', title: 'Ketika jejaknya cocok dengan dua dugaan', body:
        p('Kadang kolom kedua terisi, tetapi isinya akan sama untuk dugaan lain. “Lemburnya kurang” muncul baik kalau data telat maupun kalau hitungannya membulatkan ke bawah. Isi seperti itu belum memisahkan apa pun.',
          'Cari jejak yang hanya muncul pada salah satunya. Pembulatan ke bawah akan mengenai semua orang yang pulang pada menit ke-30, termasuk pada malam ketika mesin bekerja lancar. Data yang telat hanya mengenai malam tertentu. Melihat satu malam lain sudah cukup untuk membedakan keduanya.') },
      { id: 'setelah', title: 'Yang tersisa di kertas', body:
        p('Malam itu mungkin bugnya belum kamu bereskan. Namun kamu pulang dengan dugaan yang lebih baik: hitungan lembur memotong ke jam penuh. Kolom keduanya langsung terisi tanpa macet: “Semua yang pulang pukul 20.30 dibayar sampai 20.00.”',
          'Cara ini punya batas. Ada bug yang jejaknya memang belum direkam oleh siapa pun, sehingga kolom kedua jujurnya berbunyi “tidak bisa dilihat”. Langkah pertamamu pada bug semacam itu adalah menambah catatan log, lalu menunggu ia muncul lagi.',
          'Lain kali pulpenmu berhenti di kolom kedua, jangan buru-buru merasa bodoh. Kamu baru saja menemukan bagian yang seharian ini terlewat.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w22-33-sebut-hasil-sebelum-melihat',
    title: 'Sebut Hasilnya Sebelum Kamu Melihatnya',
    excerpt: 'Setelah angka muncul, kita pandai sekali membuatnya cocok dengan dugaan sendiri. Tebakan yang ditulis lebih dulu menutup pintu itu dengan sopan.',
    tags: ['Cara berpikir', 'Debugging'],
    lead: 'Setelah pertandingan usai, hampir semua penonton mengaku sudah menduga skornya. Coba tanya sebelum peluit pertama, dan minta mereka menuliskannya.',
    sections: [
      { id: 'penonton', title: 'Kita semua penonton itu', body:
        p('Tidak ada yang berbohong di tribun. Begitu skor akhir diketahui, ingatan menyusun ulang dirinya. Tanda-tanda yang cocok dengan hasil terasa jelas, sedangkan yang tidak cocok terlupa. Orang lalu berkata, “Sudah kelihatan dari babak pertama.”',
          'Di depan layar, hal yang sama terjadi dalam hitungan detik. Kamu mengubah satu baris, angkanya bergerak, dan kepala langsung mengarang cerita tentang kenapa gerakan itu masuk akal.') },
      { id: 'prinsip', title: 'Prinsipnya', body:
        p('Hasil percobaan hanya bisa membantahmu kalau kamu sudah menyebutkan apa yang kamu harapkan. Tanpa itu, setiap hasil punya jalan untuk mendukung dugaanmu.') +
        table(['Yang muncul', 'Tanpa tebakan tertulis', 'Tebakan: “email datang sekali”'],
          ['Email datang dua kali', '“Berarti jalur pengirimannya hidup”', 'Gugur'],
          ['Email tidak datang', '“Mungkin servernya lambat”', 'Gugur'],
          ['Email datang sekali', '“Nah, benar kan”', 'Bertahan']) +
        p('Lihat kolom tengah. Ketiga hasil diterima dengan ramah, dan ketiganya membuatmu melanjutkan di jalan yang sama. Di kolom kanan, dua dari tiga hasil menyuruhmu berhenti. Percobaan yang bisa menyuruhmu berhenti itulah yang layak dijalankan.') },
      { id: 'contoh', title: 'Contoh: pengingat yang dobel', body:
        p('Pengguna aplikasi arisan menerima dua email pengingat setiap bulan. Kamu menduga penjadwalnya berjalan dua kali, karena aplikasi dipasang di dua server. Sebelum mematikan salah satunya, kamu menulis:') +
        quote('Kalau penyebabnya dua server, setelah server B dimatikan pengingat hanya datang satu, dan log server A menunjukkan satu pengiriman.') +
        p('Kamu mematikan server B dan menjalankan pengingat uji. Email datang dua.',
          'Tanpa kalimat tadi, kamu mungkin berkata, “Oh, mungkin server B masih punya antrean lama,” lalu menunggu sejam. Dengan kalimat itu, dugaan dua server gugur, dan log server A malah memberi petunjuk baru: dua pengiriman untuk satu orang. Orang itu tercatat dua kali di daftar peserta arisan, sekali dengan huruf besar pada alamat emailnya.',
          'Tebakan yang meleset memindahkanmu ke tempat yang benar dalam lima menit.') },
      { id: 'tajam', title: 'Tebakan yang tajam dan yang tumpul', body:
        p('Menulis tebakan saja belum tentu menolong. “Hasilnya akan lebih baik” sudah tertulis, tetapi hampir semua hal bisa disebut lebih baik. Tebakan yang tajam punya risiko salah yang nyata.') +
        anatomy('Membedah satu tebakan yang tajam', 'Tiga bagian yang membuatnya bisa kalah.',
          ['Setelah server B dimatikan,', 'Satu tindakan, jelas kapan dilakukan.'],
          ['pengingat hanya datang satu,', 'Hasil yang bisa dihitung, tanpa kata “lebih” atau “membaik”.'],
          ['dan log server A menunjukkan satu pengiriman.', 'Bukti kedua dari tempat lain, supaya tidak tertipu kebetulan.']) +
        p('Angka juga membantu. “Turun dari delapan detik menjadi sekitar tiga” lebih berani daripada “lebih cepat”. Kalau yang keluar tujuh detik, kamu tahu dugaanmu tidak menjelaskan sebagian besar masalahnya, walaupun secara teknis memang lebih cepat.') },
      { id: 'lain', title: 'Prinsip yang sama di dapur', body:
        p('Seorang pembuat roti merasa adonannya kurang mengembang karena ragi yang sudah lama. Ia membeli ragi baru, dan rotinya terlihat “sedikit lebih baik”. Minggu berikutnya kembali bantat.',
          'Coba ulangi dengan tebakan lebih dulu: “Kalau raginya yang lemah, adonan dengan ragi baru akan naik sampai garis di wadah dalam satu jam, dan yang lama tidak.” Dua wadah, satu garis, satu jam. Kalau keduanya sama-sama berhenti di bawah garis, ragi bebas dari tuduhan, dan ia bisa mulai melirik suhu dapurnya. Garis di wadah itu bekerja persis seperti tebakan tertulismu: ia digambar sebelum adonannya naik.') },
      { id: 'debat', title: 'Mengakhiri debat, termasuk dengan diri sendiri', body:
        p('Manfaat ini terasa sekali saat dua orang berbeda pendapat. Kamu yakin pada server, rekanmu yakin pada data. Berdebat bisa menghabiskan setengah jam. Menulis dua tebakan yang saling bertentangan butuh dua menit, dan satu percobaan bisa memutuskan keduanya.',
          'Bonusnya, tidak ada orang yang kalah. Yang gugur adalah kalimat di papan. Kalian berdua sama-sama sepakat pada aturan mainnya sebelum tahu siapa yang akan diuntungkan.',
          'Sendirian pun kamu butuh wasit seperti ini. Pukul lima sore, dirimu yang lelah akan menawar: “Sebetulnya ini sudah lumayan cocok.” Tulisan dari pukul empat tidak ikut lelah.') },
      { id: 'batas', title: 'Di mana ia berhenti berguna', body:
        p('Kalau kamu sedang menjelajah sistem yang belum kamu kenal, tebakan yang terlalu dini malah menyempitkan pandangan. Kamu akan mencari yang kamu tebak dan melewatkan keanehan di sebelahnya. Mulailah dengan melihat-lihat, lalu menebak.',
          'Tebakan yang bertahan juga belum berarti terbukti. Pengingat yang datang sekali cocok dengan dugaanmu, tetapi bisa pula cocok dengan penyebab lain. Satu percobaan yang gagal dibantah hanya membuat dugaanmu layak diuji sekali lagi, dengan cara yang berbeda.',
          'Untuk percobaanmu berikutnya, ketik tebakannya di baris komentar sebelum menekan tombol jalankan. Kalau tebakannya sulit diketik, tunda dulu tombolnya.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w22-34-mitos-programmer-hebat-tidak-mencatat',
    title: 'Mitos: Programmer Hebat Tidak Perlu Mencatat',
    excerpt: 'Dari luar, orang hebat terlihat menyimpan semuanya di kepala. Yang jarang terlihat: buku lusuh, berkas teks, dan ingatan yang tetap kacau setelah telepon.',
    tags: ['Kebiasaan kerja', 'Debugging'],
    lead: 'Koki yang sudah dua puluh tahun memasak tetap menempelkan pesanan di atas kompor. Tidak ada pelanggan yang menganggapnya pemula karena itu.',
    sections: [
      { id: 'benar', title: 'Dari mana anggapan ini datang', body:
        p('Hampir semua orang pernah melihatnya. Kamu buntu dua jam, lalu rekan senior datang, melirik layar, dan berkata, “Coba cek zona waktunya.” Benar. Ia tidak membuka buku apa pun, dan ia pergi sebelum kamu sempat bertanya bagaimana ia tahu.',
          'Dari adegan itu mudah menyimpulkan bahwa orang hebat bekerja langsung dari kepala. Yang mencatat berarti belum hafal. Padahal yang kamu saksikan adalah sepuluh detik terakhir dari pengalaman panjang, pada bug yang kebetulan pernah ia temui. Kamu tidak menyaksikan hari-hari ketika ia sendiri yang buntu.') },
      { id: 'ingatan', title: 'Ingatan setelah percobaan kelima', body:
        p('Coba ikuti satu siang yang biasa saja. Foto di grup obrolan komunitas gagal terkirim untuk sebagian orang, dan kamu mencari sebabnya tanpa mencatat.') +
        story('Dari 13.00 sampai 16.00, tanpa catatan', 'Contoh. Yang rusak adalah ceritanya, sementara bugnya tetap di tempat.',
          { at: '13.10', title: 'Foto kecil', text: 'Berhasil terkirim.' },
          { at: '13.30', title: 'Foto besar', text: 'Gagal. Sepertinya.' },
          { at: '13.50', title: 'Telepon masuk', text: 'Dua puluh menit membahas hal lain.', tag: 'jeda', mood: 'down' },
          { at: '14.15', title: 'Foto besar, jaringan lain', text: 'Berhasil. Atau itu foto yang kecil?', mood: 'down' },
          { at: '15.40', title: 'Foto besar lagi', text: 'Percobaan 13.30 terulang tanpa disadari.', tag: 'mengulang', mood: 'down' }) +
        p('Tidak ada hubungannya dengan kecerdasan. Lima percobaan dengan tiga unsur yang berganti, yaitu ukuran, jaringan, dan jenis HP, sudah melewati kemampuan kebanyakan orang untuk mengingatnya dengan rapi, apalagi setelah disela.') },
      { id: 'harga', title: 'Harga yang dibayar diam-diam', body:
        ul(b('Percobaan yang diulang.') + ' Kamu menguji hal yang sama dua kali dan merasa itu dua bukti.',
          b('Kesimpulan yang bergeser.') + ' “Sepertinya gagal” pada pukul dua menjadi “pasti gagal” pada pukul empat.',
          b('Bantuan yang sulit masuk.') + ' Rekan bertanya apa saja yang sudah dicoba, dan jawabanmu “banyak”.',
          b('Malam yang tidak tenang.') + ' Kepala terus memutar daftar percobaan karena takut ada yang hilang sebelum pagi.') +
        p('Semua itu juga dialami orang yang berpengalaman. Bedanya, banyak dari mereka sudah cukup sering membayarnya untuk tahu bahwa selembar kertas lebih murah.') },
      { id: 'lihat', title: 'Catatan yang tidak kelihatan', body:
        p('Kalau kamu sempat duduk lebih lama di sebelah orang berpengalaman, perhatikan layarnya. Sering ada satu berkas teks yang selalu terbuka, penuh potongan perintah dan tanda tanya. Ada pesan kepada diri sendiri. Ada komentar panjang di tiket yang ditulis sambil mencari.',
          'Itu semua catatan, hanya saja tidak pernah dipamerkan. Yang sampai ke telingamu cuma kalimat akhirnya. Jadi kalau kamu meniru orang hebat dengan cara tidak mencatat, yang kamu tiru adalah bagian yang kebetulan tidak kamu lihat.') },
      { id: 'kapan', title: 'Kapan mitos ini benar', body:
        p('Mencatat memang bisa berlebihan. Yang menentukan adalah bugnya, bukan jabatan orang yang memegangnya.') +
        quad('Perlu dicatat atau tidak?', 'Kotak yang disorot adalah tempat catatan paling menolong.',
          ['Percobaan sedikit', 'Percobaan banyak'], ['Unsur banyak', 'Unsur sedikit'],
          [['Satu kalimat', 'cukup di tiket'], ['Tabel lengkap', 'jangan mengandalkan kepala'], ['Tidak perlu', 'betulkan saja'], ['Coret-coret', 'hitungan garis pun cukup']], 1) +
        p('Salah ketik yang ditunjuk pesan error ada di kiri bawah. Tidak ada gunanya membuat tabel untuk itu. Foto yang gagal terkirim, dengan tiga unsur dan entah berapa percobaan, ada di kanan atas. Di sana orang paling pintar di ruangan pun butuh kertas.') },
      { id: 'percaya', title: 'Yang lebih berguna untuk dipercaya', body:
        p('Kepala paling baik dipakai untuk menebak dan menghubungkan. Menyimpan daftar adalah pekerjaan kertas. Ketika daftarnya dipindahkan ke luar, kamu punya ruang untuk melihat pola, misalnya bahwa semua kegagalan terjadi pada foto besar di jaringan yang sama.',
          'Catatannya boleh jelek. Untuk siang tadi, ini sudah cukup:') +
        pre('13.10  kecil  wifi    ok\n13.30  besar  wifi    GAGAL\n14.15  besar  seluler ok\n-> cek batas ukuran di jalur wifi kantor') +
        p('Empat baris, kurang dari semenit untuk menulis semuanya. Percobaan pukul 15.40 tidak perlu terjadi, dan arah berikutnya sudah terlihat sebelum pukul setengah tiga. Perhatikan pula kolom jamnya. Kalau nanti kamu perlu mencocokkan percobaan dengan log server, jam itulah yang menghubungkan keduanya.') },
      { id: 'mulai', title: 'Kalau kamu malu memulainya', body:
        p('Mungkin kamu khawatir terlihat lamban saat mencatat di depan orang lain. Coba perhatikan apa yang terjadi ketika seseorang bertanya, “Sudah sampai mana?” Orang yang punya empat baris tinggal memutar layarnya. Orang yang mengandalkan ingatan harus bercerita sepuluh menit, dan ceritanya berbeda setiap kali diulang.',
          'Mulailah pada percobaan kedua. Kalau yang pertama meleset, tulis yang pertama dan kedua sekaligus, dengan jam di depannya. Setelah bugnya beres, tempel catatan itu di tiket.',
          'Beberapa bulan lagi seseorang akan bertemu gejala yang mirip, mencari di tiket lama, dan menemukan jawabannya dalam semenit. Orang itu akan terlihat hebat sekali. Mungkin saja orang itu kamu.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w22-35-tabel-dugaan-siap-pakai',
    title: 'Tabel Dugaan untuk Bug Berikutnya, Siap Disalin',
    excerpt: 'Templat tiga kolom beserta contoh terisi: poin pelanggan kedai kopi yang kadang tidak bertambah. Empat baris dugaan, dan hanya satu yang bertahan.',
    tags: ['Debugging', 'Praktik kerja'],
    lead: 'Pelanggan kedai kopi sudah membeli sepuluh gelas, tetapi poinnya baru delapan. Kita isi tabelnya baris demi baris sampai dua gelas yang hilang itu ketemu.',
    sections: [
      { id: 'templat', title: 'Salin ini dulu', body:
        p('Tempel di komentar tiket, di catatan, atau tulis di kertas. Bentuknya sengaja dibuat pendek supaya tidak ada alasan untuk melewatkannya.') +
        pre('BUG    : [gejala dengan angka]\nAWAL   : [hasil sebelum ada ubahan, stabil/tidak]\n\n1. DUGAAN     : [satu kalimat]\n   SEHARUSNYA : [yang terlihat kalau benar]\n   TERNYATA   : [diisi setelah mencoba]\n   PUTUSAN    : gugur / bertahan / belum jelas') +
        p('Aturannya satu: DUGAAN dan SEHARUSNYA ditulis sebelum menyentuh kode. Baris TERNYATA dibiarkan kosong sampai kamu benar-benar melihat hasilnya.') },
      { id: 'awal', title: 'Isi dua baris teratas', body:
        p('Untuk kedai kopi, isinya begini:') +
        pre('BUG    : pelanggan 0231 beli 10 gelas, poin 8\nAWAL   : dihitung ulang 3 kali, selalu 8 (stabil)') +
        p('Baris AWAL penting karena menentukan cara membaca semua baris di bawahnya. Poinnya selalu delapan, jadi satu kali menjalankan sudah cukup untuk setiap percobaan. Kalau kadang delapan kadang sembilan, kamu harus mengulang beberapa kali sebelum percaya pada satu hasil.',
          'Catat juga data apa yang dipakai. Di sini cukup satu pelanggan dengan sepuluh pembelian, disalin ke komputer sendiri. Data sekecil ini bisa dibaca dengan mata.') },
      { id: 'baris', title: 'Empat dugaan, satu per satu', body:
        table(['Dugaan', 'Seharusnya', 'Ternyata', 'Putusan'],
          ['Dua pembelian tidak tersimpan', 'Hanya ada 8 pembelian di tabel', 'Ada 10', 'Gugur'],
          ['Poin hanya dihitung sekali sehari', 'Ada dua hari dengan dua pembelian', 'Semua beda hari', 'Gugur'],
          ['Pembelian lewat ojek daring tidak dihitung', 'Dua dari 10 berasal dari sana', 'Tiga dari 10', 'Gugur'],
          ['Minuman ukuran kecil tidak dihitung', 'Tepat 2 gelas berukuran kecil', 'Tepat 2', 'Bertahan']) +
        p('Perhatikan baris ketiga. Hampir cocok, dan godaan untuk memaafkannya besar: “tiga, kan, dekat dengan dua.” Karena angka duanya sudah tertulis, dugaan itu gugur tanpa perlu ditawar. Pembelian lewat ojek daring memang ada, tetapi tidak bisa menjelaskan dua poin yang hilang.',
          'Perhatikan juga bahwa keempat percobaan ini hanya membaca data. Belum ada kode yang diubah.') },
      { id: 'tahan', title: 'Baris yang bertahan diuji sekali lagi', body:
        p('Dugaan keempat cocok, tetapi baru cocok pada satu pelanggan. Tambahkan satu baris untuk mencoba menjatuhkannya:') +
        pre('5. DUGAAN     : ukuran kecil tidak dapat poin\n   SEHARUSNYA : beli 1 kecil baru -> poin tetap 8\n                beli 1 sedang baru -> poin jadi 9\n   TERNYATA   : 8, lalu 9\n   PUTUSAN    : bertahan') +
        p('Sekarang ada dua hasil yang diramalkan dengan tepat, termasuk satu yang berbeda arah. Barulah kamu membuka kode dan mencari ukuran kecil. Di sana terlihat bahwa poin diberikan untuk harga mulai 15.000, sedangkan gelas kecil sekarang dijual 14.000 setelah ada promo.',
          'Mungkin itu memang aturannya, mungkin aturan lama yang terlupa. Tabelmu tidak bisa memutuskan. Pemilik kedai bisa, dan kamu datang kepadanya dengan pertanyaan yang tepat.') },
      { id: 'urut', title: 'Mengapa urutannya begitu', body:
        p('Keempat dugaan tadi tidak disusun berdasarkan rasa yakin. Yang pertama dipilih karena paling murah, cukup menghitung baris di tabel. Yang kedua dan ketiga memakai data yang sama, sehingga setelah tabelnya terbuka, ketiganya selesai dalam beberapa menit.',
          'Dugaan pertama juga membuang wilayah paling luas. Begitu terbukti kesepuluh pembelian tersimpan, seluruh urusan kasir, jaringan, dan penyimpanan boleh ditinggalkan. Yang tersisa hanya cara poin dihitung. Kalau kamu ragu mau mulai dari mana, pilih baris yang kalau gugur paling banyak membebaskanmu.') },
      { id: 'macet', title: 'Kalau tabelnya macet', body:
        vs('Tiga kemacetan yang umum', 'Yang terjadi', 'Yang dilakukan',
          ['SEHARUSNYA tidak bisa diisi', 'Perjelas dugaannya sampai menyebut data atau layar tertentu'],
          ['TERNYATA tidak jelas', 'Percobaannya terlalu besar, kecilkan datanya'],
          ['Semua dugaan gugur', 'Periksa baris AWAL, mungkin ada anggapan yang keliru di sana']) +
        p('Kemacetan ketiga paling membingungkan dan paling sering menghasilkan. Kalau semua yang masuk akal sudah gugur, sesuatu yang kamu anggap pasti ternyata belum diperiksa. Mungkin pelanggannya punya dua akun, atau sepuluh gelas itu berasal dari ingatan dan bukan dari struk.') },
      { id: 'pakai', title: 'Mulai saat dugaan kedua meleset', body:
        checks('Sebelum menjalankan percobaan',
          'Kolom SEHARUSNYA berisi angka, nama, atau tempat yang bisa ditunjuk.',
          'Aku tahu hasil seperti apa yang akan menggugurkan dugaan ini.',
          'Aku tidak mengubah kode kalau membaca data sudah cukup.',
          'Setelah selesai, PUTUSAN langsung kuisi, termasuk “belum jelas”.') +
        p('Tabel ini tidak perlu dipakai sejak detik pertama. Dugaan pertama yang mudah boleh langsung dicoba. Ketika ia meleset, salin templatnya, tulis dugaan pertama yang gagal itu sebagai baris satu, dan lanjutkan dari sana.',
          'Setelah bugnya beres, biarkan tabelnya di tiket. Orang yang bertanya, “Kenapa bukan soal ojek daring?” akan menemukan jawabannya sendiri, lengkap dengan angka tiga dari sepuluh yang menggugurkannya.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w22-36-di-mana-jejak-percobaanmu',
    title: 'Di Mana Kamu Menyimpan Jejak Percobaanmu?',
    excerpt: 'Buku tulis, komentar tiket, riwayat terminal, atau kepala. Setiap tempat punya kebocorannya sendiri. Kenali milikmu dan tambal satu bagian saja.',
    tags: ['Refleksi', 'Kebiasaan kerja'],
    lead: 'Seandainya besok pagi kamu demam dan rekanmu harus meneruskan bug yang sedang kamu kejar, ia akan membuka apa?',
    sections: [
      { id: 'demam', title: 'Uji demam', body:
        p('Jawab pertanyaan tadi dengan jujur, tanpa membayangkan versi dirimu yang rapi. Mungkin ia akan membuka tiket dan hanya menemukan judulnya. Mungkin ia akan melihat tujuh berkas yang berubah tanpa keterangan. Mungkin ia akan mengirim pesan, dan kamu membalas dari balik selimut dengan potongan ingatan.',
          'Orang yang paling sering menjadi “rekan” itu sebenarnya kamu sendiri, tiga hari kemudian, setelah akhir pekan dan dua rapat. Ia juga tidak ingat apa-apa.') },
      { id: 'tempat', title: 'Tempat yang kamu pakai sekarang', body:
        p('Tidak ada tempat yang salah. Masing-masing kuat di satu sisi dan bocor di sisi lain. Cari milikmu.') +
        table(['Tempat', 'Kuat di', 'Bocor di'],
          ['Kepala', 'Selalu terbawa', 'Hilang setelah disela atau tidur'],
          ['Buku tulis', 'Cepat, bebas digambar', 'Tidak bisa dicari, tidak terbaca rekan'],
          ['Komentar tiket', 'Ditemukan lagi oleh siapa pun', 'Terasa resmi, jadi sering ditunda'],
          ['Riwayat terminal', 'Terekam sendiri', 'Ada perintahnya, tidak ada alasannya'],
          ['Riwayat obrolan', 'Lengkap dengan jamnya', 'Tenggelam di antara stiker']) +
        p('Riwayat terminal pantas diperhatikan khusus. Ia memberi rasa aman karena semuanya tercatat. Coba buka punyamu minggu lalu, dan lihat apakah kamu masih tahu kenapa perintah yang sama dijalankan empat kali.') },
      { id: 'pertanyaan', title: 'Lima pertanyaan', body:
        ol(b('Kapan terakhir kali kamu menguji hal yang sama dua kali?') + ' Bagaimana kamu menyadarinya, dan berapa lama yang terbuang?',
          b('Pada bug terakhir yang makan lebih dari dua jam, apa yang tertulis?') + ' Bandingkan dengan apa yang kamu tahu saat itu.',
          b('Yang biasanya kamu catat, usaha atau pengetahuan?') + ' “Cek cache” adalah usaha. “Cache kosong, hasil tetap sama” adalah pengetahuan.',
          b('Apakah dugaan yang gagal ikut tertulis?') + ' Atau hanya yang akhirnya benar?',
          b('Siapa yang pernah berterima kasih atas catatanmu?') + ' Termasuk dirimu sendiri.') },
      { id: 'arti', title: 'Membaca jawabanmu', body:
        p('Kalau pertanyaan pertama langsung mengingatkanmu pada satu kejadian, kamu tidak sendirian. Itu gejala yang wajar dari menyimpan daftar di kepala, dan obatnya paling ringan: mulai menulis pada percobaan kedua.',
          'Kalau di pertanyaan kedua yang tertulis jauh lebih sedikit daripada yang kamu tahu, selisih itulah yang akan hilang setelah akhir pekan. Tulis dulu yang paling lama kamu dapatkan.',
          'Kalau tersandung di pertanyaan ketiga, catatanmu mungkin panjang tetapi tidak membantu. Tambahkan tiga kata di belakang setiap baris, yaitu apa hasilnya.',
          'Kalau tersandung di pertanyaan keempat, tiketmu menampilkan jalan yang lurus: ada bug, ini sebabnya, selesai. Pembaca berikutnya tidak tahu bahwa empat jalan lain sudah buntu, dan ia akan memasuki semuanya lagi. Satu baris “sudah dicek, bukan ini” menyelamatkannya dari sore yang panjang.',
          'Kalau pertanyaan kelima tidak punya jawaban, bisa jadi catatanmu bagus tetapi tersimpan di tempat yang tidak pernah dibuka orang.') },
      { id: 'padan', title: 'Memasangkan tempat dengan kebutuhan', body:
        p('Kamu tidak perlu pindah total. Banyak orang nyaman dengan dua tempat: satu yang cepat untuk selama mencari, dan satu yang bisa ditemukan untuk sesudahnya.') +
        fig('Dari coretan ke jejak', 'Langkah tengah hanya butuh beberapa menit di akhir hari.',
          row(node('Selama mencari', 'kertas atau berkas teks'), arr(), node('Sebelum pulang', 'pilih yang masih berguna', true), arr(), node('Di tiket', 'dugaan dan hasilnya'))) +
        p('Pemindahan itu sekaligus menyaring. Dari dua belas coretan, barangkali hanya lima yang layak dibaca orang lain. Menuliskannya memaksamu merapikan apa yang benar-benar kamu ketahui, dan tidak jarang dugaan berikutnya muncul saat itu juga.',
          'Hati-hati dengan data orang. Coretan di kertasmu mungkin berisi nama dan nomor HP pelanggan. Jangan ikut dipindahkan ke tiket yang bisa dibaca semua orang.') },
      { id: 'alasan', title: 'Alasan yang biasanya muncul', body:
        p('“Nanti saja kalau sudah ketemu, sekalian.” Setelah ketemu, kamu lega dan ingin segera menutup laptop. Yang tertulis tinggal jawabannya.',
          '“Belum ada yang pantas ditulis.” Hasil yang tidak menunjukkan apa-apa terasa memalukan untuk dipajang. Padahal itulah yang paling ingin diketahui orang berikutnya, supaya ia tidak masuk ke gang yang sama.',
          '“Mencatat memutus konsentrasi.” Ini ada benarnya, kalau catatannya berupa laporan. Lima kata di kertas tidak memutus apa pun. Simpan kalimat lengkapnya untuk sore hari.',
          'Alasan mana yang paling sering kamu pakai? Biasanya di sanalah tambalan kecilmu perlu dipasang.') },
      { id: 'langkah', title: 'Satu langkah kecil', body:
        p('Pilih bug yang sekarang sedang terbuka, walaupun kecil. Tulis di tiketnya satu komentar dengan bentuk ini:') +
        quote('Sudah dicoba: [apa], hasilnya [apa]. Belum dicoba: [apa]. Kalau aku tidak ada, mulai dari [mana].') +
        p('Lalu lakukan uji demam sekali lagi. Minta seorang rekan membacanya tanpa penjelasan, dan tanyakan apa yang akan ia lakukan pertama kali. Kalau jawabannya sama dengan rencanamu, jejakmu sudah cukup.',
          'Untuk bug sepuluh menit, semua ini tidak diperlukan. Untuk bug yang menginap, komentar itu adalah hadiah kecil dari kamu yang hari ini masih ingat, kepada orang yang besok pagi tidak.') },
    ],
  },
];
