import { p, ul, ol, b, quote, table, vs, checks, story, chat, range, anatomy, quad, dots, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w08-19-kabar-di-hari-kedua',
    title: 'Kabar Mundur yang Dikirim di Hari Kedua',
    excerpt: 'Dua orang bisa sama-sama meleset dari perkiraan, tetapi hanya satu yang membuat tim kerepotan. Bedanya ada pada hari ketika kabarnya keluar.',
    tags: ['Komunikasi', 'Estimasi'],
    lead: 'Orang yang terlihat selalu tepat waktu kadang sama seringnya meleset denganmu. Ia hanya bicara jauh lebih awal, sehingga tidak ada yang sempat menyebutnya terlambat.',
    sections: [
      { id: 'dua-orang', title: 'Dua orang, satu kesalahan yang sama', body:
        p('Bayangkan sebuah klinik yang sedang membuat laporan tagihan pasien. Pekerjaan itu diperkirakan selesai hari Senin. Di hari kedua, pengembangnya menemukan bahwa pembulatan biaya dihitung dengan cara berbeda di tiga tempat: di kasir, di apotek, dan di berkas penjamin. Pekerjaan bertambah sekitar dua hari.',
          'Sekarang jalankan dua versi. Di versi pertama, ia menulis kabar sore itu juga. Di versi kedua, ia diam dan berharap terkejar, lalu mengaku pada hari Senin. Kodenya sama, temuannya sama, tanggal selesainya pun sama-sama Rabu.') +
        table(['', 'Kabar di hari kedua', 'Kabar di hari terakhir'],
          ['Bagian keuangan', 'Menggeser jadwal kirim tagihan', 'Sudah berjanji kepada penjamin'],
          ['Manajer', 'Mengubah satu baris catatan', 'Mencari penjelasan mendadak'],
          ['Pengembang', 'Bekerja dengan tenang', 'Bekerja sambil ditunggui'],
          ['Yang diingat orang', 'Hampir tidak ada', '“Yang waktu itu mendadak”']) +
        p('Kesalahan menebaknya identik. Yang membedakan hasilnya adalah jumlah keputusan yang sudah telanjur dibuat orang lain ketika kabar itu tiba.') },
      { id: 'kenapa-kedua', title: 'Apa istimewanya hari kedua', body:
        p('Hari pertama biasanya habis untuk membuka berkas dan memahami letak barang. Pengetahuanmu masih mirip dengan saat kamu menyebut tanggal. Di hari kedua kamu sudah menyentuh isinya, dan di situlah kejutan pertama umumnya muncul: data yang tidak rapi, aturan yang tidak tertulis, bagian lain yang ikut terseret.',
          'Pada saat yang sama, orang lain belum banyak bergerak. Pengumuman belum dikirim, ruangan belum dipesan. Jadi ada jendela pendek ketika ' + b('kamu sudah cukup tahu dan mereka masih mudah berubah') + '. Untuk pekerjaan seminggu, jendela itu ada di sekitar hari kedua. Untuk pekerjaan dua bulan, mungkin di akhir minggu pertama. Angkanya menyesuaikan, polanya tetap.') },
      { id: 'isi', title: 'Isi pesan yang membuat orang tenang', body:
        p('Berani lebih awal saja belum cukup. Pesan “kayaknya bakal telat nih” memang cepat, tetapi meninggalkan pembacanya dengan kecemasan baru. Bandingkan dengan pesan ini.') +
        anatomy('Pesan yang selesai dalam empat kalimat', 'Contoh pesan. Tiap bagian menjawab satu pertanyaan yang akan muncul di kepala pembacanya.',
          ['Laporan tagihan kemungkinan mundur.', 'Apa yang berubah. Disebut paling depan, tanpa pemanasan.'],
          ['Pembulatannya ternyata beda di tiga tempat.', 'Temuan baru dalam satu kalimat, cukup untuk dipahami orang nonteknis.'],
          ['Perkiraanku selesai Rabu, bukan Senin.', 'Tanggal baru yang bisa langsung dipakai menyusun ulang rencana.'],
          ['Besok siang kukabari lagi setelah kucoba di data bulan lalu.', 'Janji kabar berikutnya, lengkap dengan apa yang akan diketahui saat itu.']) +
        p('Bagian terakhir paling sering hilang, padahal ia yang menghentikan pertanyaan susulan. Orang sanggup menunggu dengan tenang kalau tahu sampai kapan harus menunggu. Tanpa batas itu, mereka akan mengetuk mejamu setiap beberapa jam, dan kamu merasa diawasi.') },
      { id: 'takut', title: 'Takutnya tetap ada', body:
        p('Mungkin kamu mengira orang yang bicara cepat memang lebih percaya diri. Bisa jadi ia sama takutnya. Ia hanya membandingkan dua rasa takut: takut dinilai kurang cakap hari ini, atau takut menghadapi ruangan penuh orang yang sudah menyiapkan segalanya di hari kelima. Yang pertama lebih kecil.',
          'Rasa takut itu juga tumbuh kalau disimpan. Di hari kedua kamu hanya perlu mengabarkan satu temuan. Di hari kelima kamu harus mengabarkan temuan itu sekaligus menjelaskan tiga hari diam. Penjelasan kedua hampir selalu lebih berat daripada yang pertama.') },
      { id: 'batas', title: 'Kapan cara ini tidak berjalan', body:
        p('Kabar awal hanya bekerja kalau diikuti kabar lanjutan. Kalau besok siang kamu menghilang, orang belajar bahwa janjimu soal kabar pun tidak bisa dipegang. Tepati jamnya, sekalipun isinya hanya “belum ketemu, percobaan berikutnya sore ini”.',
          'Cara ini juga bergantung pada tempat kerjamu. Di tim yang menghukum setiap kabar mundur, orang akan belajar diam, dan wajar kalau kamu berhati-hati. Mulailah dengan satu orang yang kamu percaya, lewat percakapan pribadi, sebelum menuliskannya di ruang ramai. Kalau kamu yang menerima kabar, balasan sependek “oke, noted, makasih sudah bilang sekarang” sudah cukup untuk membuat orang berani mengulanginya.',
          'Terakhir, kabar cepat tidak menghapus tugas memperbaiki perkiraan. Kalau setiap pekerjaanmu mundur di hari kedua, orang akan menambahkan sendiri dua hari di belakang setiap tanggalmu. Catat temuan yang membuatmu meleset, lalu cari polanya. Data yang tidak rapi muncul tiga kali berturut-turut? Periksa data dulu sebelum menyebut tanggal berikutnya.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w08-20-menemukan-pesan-lama-rekan',
    title: 'Saat Pesan Lama Rekanmu Terasa Seperti Cermin',
    excerpt: 'Kamu sedang menyimpan kabar terlambat, lalu menemukan rekan pernah mengabarkan hal serupa tanpa drama. Manfaatkan sepuluh menit setelahnya.',
    tags: ['Komunikasi', 'Kebiasaan kerja'],
    lead: 'Kamu hanya mencari tautan di percakapan tim. Yang ketemu malah bukti bahwa hal yang kamu takuti sejak kemarin pernah dilakukan orang lain, dan balasannya cuma dua kata.',
    sections: [
      { id: 'momen', title: 'Sore yang tidak nyaman', body:
        p('Kamu sedang mengerjakan perhitungan denda untuk aplikasi perpustakaan kota. Tanggalnya sudah tidak masuk akal sejak kemarin, dan belum ada yang tahu. Sambil mencari tautan dokumen, kamu menggulir percakapan bulan lalu dan berhenti di sebuah pesan.') +
        chat('Percakapan bulan lalu', 'Kamu menggulir ke bawah sambil bersiap melihat balasan yang marah.',
          { who: 'Rekan', text: 'Fitur perpanjang pinjaman kemungkinan mundur. Perkiraanku Rabu, bukan Senin. Besok siang kukabari lagi.' },
          { who: 'Manajer', text: 'Oke, noted.' },
          { who: 'Pustakawan', text: 'Siap, poster di meja depan kami pasang hari Kamis saja.' }) +
        p('Selesai di situ. Kamu ingat minggu itu, bahkan ingat ia pulang tepat waktu. Yang sama sekali tidak kamu ingat adalah bahwa pekerjaannya pernah terlambat.') },
      { id: 'terjadi', title: 'Kenapa perutmu terasa turun', body:
        p('Ada dua hal yang bertabrakan. Selama ini kamu memegang ramalan: kalau aku bilang, mereka akan kecewa dan menilaiku. Pesan lama itu menunjukkan hasil yang berbeda dari ramalan tersebut, di tim yang sama, dengan manajer yang sama.',
          'Karena ramalannya goyah, alasanmu untuk diam ikut goyah. Lalu datang dorongan untuk membela diri: “Kasusnya beda”, “Dia kan senior”, “Fiturnya lebih kecil”. Sebagian mungkin benar. Tetapi perhatikan bahwa pembelaan itu muncul sangat cepat, sebelum kamu benar-benar membandingkan.') },
      { id: 'banding', title: 'Bandingkan dengan jujur', body:
        p('Ambil dua menit untuk memisahkan perbedaan yang penting dari perbedaan yang hanya menenangkan.') +
        table(['Pembelaan', 'Pertanyaan pengujinya'],
          ['“Dia lebih senior.”', 'Apakah balasan manajer tadi menyebut senioritas?'],
          ['“Punyaku lebih parah.”', 'Kalau lebih parah, bukankah kabarnya lebih dibutuhkan?'],
          ['“Aku sudah telat bilang.”', 'Besok pagi, apakah akan lebih mudah?'],
          ['“Aku belum tahu tanggal barunya.”', 'Apakah ia menulis tanggal pasti, atau perkiraan?']) +
        p('Baris ketiga biasanya paling berat. Rekanmu bicara di hari kedua, sedangkan kamu mungkin sudah di hari keempat. Itu perbedaan nyata, dan ia menambah satu kalimat pada pesanmu: pengakuan bahwa kamu tahu sejak kemarin. Selebihnya, bentuk pesannya masih bisa kamu tiru utuh.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah menutup percakapan', body:
        story('Dari terkejut sampai terkirim', 'Menitnya contoh. Tujuannya satu: kabar keluar sebelum orang yang perlu mendengarnya pulang.',
          { at: 'Menit 0–2', title: 'Salin kerangkanya', text: 'Tempel pesan rekanmu ke catatan pribadi. Buang isinya, sisakan urutannya.' },
          { at: 'Menit 2–5', title: 'Isi dengan kasusmu', text: 'Fitur, tanggal lama, perkiraan baru, dan satu temuan yang mengubah semuanya.' },
          { at: 'Menit 5–6', title: 'Tambah satu kalimat jujur', text: '“Aku sudah melihat tandanya sejak kemarin, seharusnya kukabari saat itu.”', tag: 'cukup sekali' },
          { at: 'Menit 6–8', title: 'Lihat siapa yang masih ada', text: 'Kalau manajernya masih di meja, datangi. Pesan tertulis menyusul sebagai catatan.' },
          { at: 'Menit 8–10', title: 'Sampaikan', text: 'Lisan atau tertulis, yang penting hari ini.', mood: 'up' }) +
        p('Pengakuan keterlambatan kabar cukup satu kalimat. Permintaan maaf yang panjang membuat pendengarnya harus menenangkanmu dulu, padahal ia perlu mulai mengatur ulang jadwal.') },
      { id: 'tanya', title: 'Kalau sempat, tanyai orangnya', body:
        p('Rekan yang menulis pesan itu mungkin duduk beberapa meja darimu. Tanyakan satu hal yang spesifik: “Waktu itu, apa yang membuatmu memutuskan bilang di hari kedua?” Pertanyaan ini lebih berguna daripada “gimana caranya biar berani”, karena jawabannya berupa kejadian yang bisa kamu tiru.',
          'Kamu bisa saja mendengar bahwa ia juga gelisah sebelum menekan kirim. Itu kabar yang melegakan. Kamu tidak perlu menunggu sampai rasa takutnya hilang untuk melakukan hal yang sama.') },
      { id: 'hati-hati', title: 'Satu pesan belum menjadi jaminan', body:
        p('Balasan ramah bulan lalu tidak memastikan balasan yang sama hari ini. Suasana bisa berbeda, taruhannya juga. Mungkin pustakawan sudah mencetak pengumuman, dan kamu akan mendengar kekesalan yang masuk akal.',
          'Kamu tetap diuntungkan dengan bicara sore ini, karena besok daftar orang yang harus membatalkan sesuatu akan bertambah. Pesan lama tadi memberi bentuk kalimatnya. Keputusan untuk mengirim tetap milikmu, dan jam di pojok layar masih berjalan.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w08-21-ingatan-menyimpan-kejutan',
    title: 'Orang Lupa Kamu Mundur, Tetapi Ingat Kejutannya',
    excerpt: 'Yang merusak kepercayaan biasanya jarak antara harapan dan kenyataan saat kabar tiba. Memahami ini mengubah cara kamu memilih waktu untuk bicara.',
    tags: ['Kepercayaan', 'Komunikasi'],
    lead: 'Coba ingat tiga pekerjaan rekanmu yang mundur tahun ini. Kemungkinan besar yang muncul di kepala hanya yang meledak di hari terakhir.',
    sections: [
      { id: 'prinsip', title: 'Harapan yang patah lebih membekas', body:
        p('Ketika seseorang mendengar tanggal, ia menyimpannya sebagai gambaran masa depan: hari Jumat aku sudah bisa memakai ini. Kabar mundur mengubah gambaran itu. Seberapa sakit rasanya bergantung pada dua hal: seberapa besar perubahannya, dan ' + b('seberapa dekat ia dengan hari yang dibayangkan') + '.',
          'Kabar di awal menyunting rencana yang masih berupa coretan. Orang menghapus satu baris, menulis tanggal baru, lalu melanjutkan hari. Karena tidak ada yang patah, tidak ada yang perlu diingat. Kabar di akhir menabrak rencana yang sudah menjadi tindakan, dan tindakan yang harus dibatalkan meninggalkan bekas.') },
      { id: 'jahit', title: 'Dua penjahit, dua kesan', body:
        p('Pindahkan dulu ke luar kantor. Kamu menjahitkan baju untuk acara keluarga pada hari Minggu. Penjahit pertama menelepon hari Selasa: kainnya menyusut setelah dicuci, bajunya baru jadi Sabtu sore, bukan Kamis. Kamu menggeser jadwal ambil dan lupa soal itu.',
          'Penjahit kedua menjanjikan Kamis. Kamu datang hari Kamis, bajunya belum dipotong, dan ia berkata Sabtu sore pasti jadi. Tanggal akhirnya sama persis. Namun sepanjang Jumat kamu cemas, menyiapkan baju cadangan, dan menelepon dua kali. Bulan depan, kamu akan kembali ke penjahit yang mana?') +
        dots('Yang tertinggal setelah acaranya lewat', 'Perbandingan dalam titik sebagai gambaran, tanpa pengukuran.',
          ['Mundur, dikabari Selasa', 1, 'Hampir terlupa begitu bajunya jadi.'],
          ['Mundur, ketahuan Kamis', 5, 'Diceritakan ke saudara yang bertanya soal penjahit.'],
          ['Tepat waktu', 2, 'Menyenangkan, dan dianggap memang seharusnya.']) },
      { id: 'kabar-berikut', title: 'Kabar kedua membangun lebih banyak', body:
        p('Ada bagian kedua dari prinsip ini. Kabar mundur yang menyebut waktu kabar berikutnya memberi pendengar satu harapan baru yang kecil dan mudah kamu penuhi. “Besok jam dua kukabari” lalu benar-benar muncul besok jam dua, adalah janji yang ditepati di tengah minggu yang buruk.') +
        fig('Satu janji besar meleset, janji kecil ditepati', 'Kepercayaan ikut dibangun oleh jalur bawah, sementara tanggal besarnya sedang diperbaiki.',
          row(node('Tanggal lama', 'tidak tercapai'), arr(), node('Kabar awal', 'plus jam kabar berikutnya', true), arr(), node('Kabar ditepati', 'walau belum selesai'), arr(), node('Tanggal baru', 'lebih dipercaya'))) +
        p('Tanpa kabar kedua, orang harus mengejarmu. Setiap kali mereka mengejar, mereka mengingat lagi bahwa pekerjaanmu terlambat. Kamu sendiri yang mengisi ulang ingatan yang ingin kamu hapus.') },
      { id: 'diri', title: 'Implikasinya untuk reputasimu', body:
        p('Banyak orang menunda kabar karena tidak ingin dicap sebagai orang yang terlambat. Menurut cara kerja ingatan tadi, penundaan justru menaikkan kemungkinan cap itu menempel. Kalau yang kamu jaga adalah nama baik, pilihan yang lebih aman adalah bicara saat kabarnya masih membosankan.',
          'Kabar yang membosankan adalah tanda bagus. Manajer membalas “oke”, seseorang menggeser jadwal, percakapan berpindah ke topik lain. Kamu mungkin merasa pengakuanmu yang berat ditanggapi terlalu ringan. Begitulah bunyinya kalau waktunya tepat.') },
      { id: 'retak', title: 'Di mana prinsip ini retak', body:
        ul(b('Tanggal yang tidak bisa bergeser.') + ' Aplikasi pendaftaran siswa baru yang tidak siap di hari pembukaan akan tetap diingat, sekalipun dikabari dua minggu sebelumnya. Kabar awal menolong orang menyiapkan jalan lain, tetapi dampaknya tidak hilang.',
          b('Mundur berulang.') + ' Satu geseran mudah dilupakan. Lima geseran berturut-turut membentuk pola, dan pola diingat meskipun setiap kabarnya datang tepat waktu.',
          b('Kabar yang kabur.') + ' “Mungkin agak mundur” di hari kedua tidak akan menyelamatkanmu di hari kelima. Orang merasa belum pernah diberi tahu, dan mereka ada benarnya.') +
        p('Untuk kasus kedua, tindakan yang diperlukan berbeda: hentikan tambal sulam tanggal, hitung ulang seluruh sisa pekerjaan, lalu berikan satu tanggal yang longgar. Lebih baik satu geseran besar yang bertahan daripada tiga geseran kecil yang semuanya meleset.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w08-22-tunggu-sampai-yakin',
    title: '“Tunggu Sampai Yakin Dulu” Hampir Selalu Terlambat',
    excerpt: 'Menunggu kepastian terdengar bertanggung jawab. Sayangnya kepastian datang belakangan, sedangkan orang lain butuh waktu bersiap sejak sekarang.',
    tags: ['Komunikasi', 'Ketidakpastian'],
    lead: 'Kamu merasa tanggalnya goyah, tetapi belum bisa membuktikannya. Lalu kamu memutuskan menunggu satu hari lagi supaya kabarnya matang. Besoknya, keputusan yang sama kamu ambil lagi.',
    sections: [
      { id: 'terasa-benar', title: 'Kenapa keyakinan ini terdengar bijak', body:
        p('Tidak ada yang suka membuat orang panik karena alarm palsu. Kamu mungkin pernah mengumumkan sesuatu akan mundur, lalu ternyata selesai tepat waktu, dan seseorang bertanya kenapa kemarin ribut. Pengalaman seperti itu mengajari kita untuk menahan diri.',
          'Ada juga soal harga diri. Datang dengan angka pasti membuatmu terlihat menguasai pekerjaan. Datang dengan “kemungkinan” terasa seperti mengaku tidak tahu. Jadi menunggu tampak sebagai pilihan yang lebih profesional.') },
      { id: 'kapan-yakin', title: 'Kapan sebenarnya keyakinan itu datang', body:
        p('Ambil contoh pembayaran uang sekolah yang akan disambungkan ke bank. Tanggalnya Jumat. Di hari kedua kamu melihat bahwa dokumentasi bank tidak cocok dengan jawaban servernya. Apakah ini masalah sejam atau seminggu? Kamu tidak tahu.') +
        range('Rentang perkiraan sisa pekerjaan', 'Angka contoh. Rentangnya baru menyempit ketika sebagian besar waktunya sudah terpakai.', 'hari', 12,
          { name: 'Hari 2', from: 2, to: 11, note: 'baru terlihat gejalanya' },
          { name: 'Hari 3', from: 3, to: 8, note: 'bank belum membalas' },
          { name: 'Hari 4', from: 4, to: 6, note: 'satu kasus berhasil' },
          { name: 'Hari 5', from: 4, to: 4, note: 'yakin, tenggatnya hari ini' }) +
        p('Keyakinan lahir dari pekerjaan yang sudah dilalui. Semakin sedikit sisa pekerjaannya, semakin yakin kamu, dan semakin sedikit pula waktu orang lain untuk menyesuaikan diri. Menunggu yakin berarti menukar ketenanganmu dengan waktu persiapan mereka.') },
      { id: 'ongkos', title: 'Yang dibayar orang yang menunggu', body:
        p('Bagian tata usaha tidak butuh kepastian mutlak untuk bersiap. Mendengar “ada kemungkinan mundur” di hari kedua, mereka bisa menahan surat edaran kepada orang tua murid. Biayanya hampir nol: suratnya tetap di laci sampai besok.',
          'Mendengar kabar yang sangat pasti di hari kelima, mereka harus mengirim surat ralat. Kepastianmu akhirnya sempurna, dan nilainya sudah habis.') },
      { id: 'ganti', title: 'Ganti keyakinan dengan kejujuran soal kadar', body:
        p('Yang perlu matang adalah cara kamu menyebut ketidakpastiannya. Tiga unsur sudah cukup: apa yang goyah, seberapa goyah, dan kapan kamu tahu lebih jelas.') +
        vs('Mengubah ragu menjadi kabar', 'Yang tertahan di kepala', 'Yang bisa dikirim hari ini',
          ['“Belum tentu telat sih.”', '“Kemungkinan mundur, belum pasti.”'],
          ['“Nanti kalau sudah jelas.”', '“Besok siang aku tahu lebih jelas.”'],
          ['“Tergantung pihak bank.”', '“Kalau bank belum membalas sampai jam 12, tanggalnya mundur.”'],
          ['“Jangan bikin panik.”', '“Tolong tahan dulu surat edarannya sampai besok.”']) +
        p('Baris terakhir paling berguna. Ia mengubah kabar samar menjadi satu tindakan kecil yang bisa dibatalkan tanpa rugi. Kalau besok ternyata aman, suratnya tinggal dikirim.',
          'Hindari kata yang terlalu lentur seperti “agak”, “mungkin sedikit”, atau “semoga”. Pendengar akan mengisinya dengan tafsiran paling menyenangkan. Kalau kamu merasa peluangnya lebih dari setengah, katakan “kemungkinan besar”.') },
      { id: 'ambang', title: 'Ambang yang lebih masuk akal', body:
        p('Sebagai pengganti rasa yakin, pakai pertanyaan ini: ' + b('kalau seseorang memintaku bertaruh pada tanggal lama dengan uangku sendiri, apakah aku mau?') + ' Begitu jawabannya tidak, sudah ada yang layak dikabarkan. Kamu tidak perlu tahu tanggal penggantinya dulu.',
          'Pertanyaan itu memotong perdebatan di dalam kepala. Kamu tidak lagi menimbang apakah buktinya cukup, sebab yang diperiksa adalah kepercayaanmu sendiri, dan itu sudah tersedia sekarang.') },
      { id: 'benar', title: 'Saat menunggu memang lebih baik', body:
        p('Mitos ini benar dalam jarak pendek. Kalau satu percobaan selama dua jam akan menjawab semuanya, dan tidak ada orang yang mengambil keputusan dalam dua jam itu, selesaikan dulu percobaannya. Kabarmu akan jauh lebih berguna.',
          'Ia juga benar untuk kabar yang memicu tindakan besar dan sulit ditarik kembali, misalnya membatalkan acara atau mengumumkan gangguan ke seluruh orang tua. Untuk itu, bicaralah lebih dulu kepada satu orang yang berwenang, dalam lingkup kecil, dan biarkan ia menentukan seberapa luas kabarnya.',
          'Syaratnya sama di kedua keadaan: menunggu harus punya jam berakhir. “Aku tunggu sampai jam empat sore ini” adalah rencana. “Aku tunggu sampai yakin” hanya diam dengan nama yang lebih bagus.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w08-23-pemeriksaan-sore-hari-kedua',
    title: 'Lima Menit di Sore Hari Kedua: Periksa Tanggalmu',
    excerpt: 'Pasang satu pengingat untuk setiap pekerjaan di atas tiga hari. Tiga pertanyaan singkat akan memberi tahu apakah tanggalnya masih layak dipegang.',
    tags: ['Kebiasaan kerja', 'Estimasi'],
    lead: 'Tanggal jarang runtuh sekaligus. Ia retak sedikit di hari kedua, dan kamu terlalu sibuk bekerja untuk melihatnya. Pemeriksaan pendek ini membuatmu menoleh pada saat yang tepat.',
    sections: [
      { id: 'pasang', title: 'Pasang saat menyebut tanggal', body:
        p('Pemeriksaan ini gagal kalau mengandalkan ingatan, sebab hari kedua biasanya hari yang asyik. Kamu sudah masuk ke dalam masalahnya dan tidak ingin diganggu. Jadi pasang pengingatnya pada menit yang sama ketika kamu menyebut tanggal.',
          'Untuk pekerjaan tiga sampai tujuh hari, taruh di sore hari kedua, sekitar satu jam sebelum orang pulang. Jam itu penting: kalau hasilnya buruk, masih ada orang untuk diajak bicara. Untuk pekerjaan yang lebih panjang, ulangi setiap minggu. Pekerjaan sehari dua hari tidak perlu, karena tenggatnya sendiri sudah menjadi pemeriksaan.') },
      { id: 'tiga', title: 'Tiga pertanyaannya', body:
        ol(b('Apa yang kutemukan dan tidak ada di rencana awal?') + ' Tulis semuanya, termasuk yang terasa kecil. Batasi pada kejutan, jangan mencatat kemajuan.',
          b('Dengan temuan itu, apakah aku masih akan menyebut tanggal yang sama?') + ' Bayangkan kamu baru ditanya sekarang, tanpa pernah menjawab sebelumnya.',
          b('Kalau tidak, siapa yang harus tahu sore ini?') + ' Sebut nama orangnya. “Tim” terlalu luas untuk ditindaklanjuti.') +
        p('Pertanyaan kedua dirancang untuk melepaskanmu dari janji lama. Kalau kamu bertanya “masih terkejar tidak?”, otakmu mencari cara agar jawabannya ya. Kalau kamu bertanya “hari ini aku akan menyebut tanggal berapa?”, yang bekerja adalah penilaianmu.') },
      { id: 'contoh', title: 'Contoh: tiket daring untuk museum', body:
        p('Kamu membuat pembelian tiket daring untuk sebuah museum kecil. Janjinya lima hari, dimulai Senin, dan selesai Jumat. Selasa pukul empat sore pengingatmu berbunyi.') +
        table(['Pertanyaan', 'Jawaban sore itu'],
          ['Temuan di luar rencana', 'Rombongan sekolah punya harga khusus. Petugas pintu memakai ponsel lama yang gagal memindai kode.'],
          ['Masih menyebut Jumat?', 'Untuk pengunjung umum, ya. Untuk rombongan, tidak. Perkiraan baru: Rabu depan.'],
          ['Siapa yang harus tahu', 'Kepala layanan pengunjung, karena ia yang menjawab telepon sekolah.']) +
        p('Hasilnya lebih halus daripada “aman” atau “telat”. Sebagian masih bisa dipegang, sebagian tidak. Tanpa menulisnya, kamu mungkin hanya merasa resah sepanjang malam tanpa tahu bagian mana yang goyah.',
          'Dari tabel itu, pesannya hampir jadi dengan sendirinya:') +
        quote('“Tiket umum masih sesuai rencana, Jumat. Harga rombongan kemungkinan baru siap Rabu depan karena aturannya belum masuk hitungan awal. Kalau ada sekolah yang menelepon, tolong tetap pakai cara lama dulu. Kamis pagi kukabari setelah kucoba pindai di ponsel petugas.”') },
      { id: 'hasil', title: 'Tiga hasil dan tindak lanjutnya', body:
        table(['Hasil', 'Yang kamu lakukan'],
          ['Tanggal sama, tidak ada kejutan', 'Tutup catatan, lanjut bekerja. Tidak perlu lapor.'],
          ['Tanggal sama, ada satu risiko', 'Coba risikonya lebih dulu besok pagi, sebelum bagian yang mudah.'],
          ['Tanggal berubah', 'Kabari sore ini, sebelum pulang.']) +
        p('Hasil kedua sering disepelekan. Kebiasaan kita adalah mengerjakan yang sudah jelas agar terasa maju, lalu menyisakan bagian menakutkan untuk hari terakhir. Balik urutannya. Risiko yang dibuka di hari ketiga masih memberi waktu, risiko yang dibuka di hari kelima sudah menjadi masalah.') },
      { id: 'daftar', title: 'Daftar untuk ditempel di pengingat', body:
        checks('Sore hari kedua',
          'Aku menulis temuan di luar rencana, minimal melihat ulang daftar berkas dan catatan.',
          'Aku menyebut tanggal seolah baru ditanya hari ini.',
          'Aku tahu bagian mana yang masih aman dan mana yang goyah.',
          'Kalau berubah, satu nama sudah kupilih dan pesannya terkirim.',
          'Bagian paling berisiko kupindah ke awal besok pagi.') },
      { id: 'batas', title: 'Yang tidak bisa ditangkap cara ini', body:
        p('Pemeriksaan ini hanya menemukan kejutan yang sudah kamu sentuh. Kalau selama dua hari kamu hanya mengerjakan bagian yang mudah, jawabannya akan terlihat indah dan menyesatkan. Karena itu, usahakan menyentuh bagian paling asing sejak hari pertama, walaupun hanya percobaan kasar.',
          'Pemeriksaan ini juga jangan berubah menjadi laporan wajib. Begitu catatannya dikumpulkan dan dinilai, orang akan menulis yang aman-aman saja. Biarkan ia menjadi percakapan lima menit dengan dirimu sendiri. Yang perlu keluar hanyalah kabar yang mengubah rencana seseorang.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w08-24-kabar-buruk-yang-menenangkan',
    title: 'Siapa yang Kabar Buruknya Membuatmu Tenang?',
    excerpt: 'Ingat satu orang yang bisa menyampaikan berita tidak enak tanpa membuatmu cemas, lalu bongkar apa yang ia lakukan supaya bisa kamu tiru.',
    tags: ['Refleksi', 'Kepercayaan'],
    lead: 'Kita jarang mempelajari cara memberi kabar buruk, padahal contohnya ada di sekitar kita. Montir, perawat, petugas stasiun, atau rekan di meja sebelah mungkin sudah mempraktikkannya.',
    sections: [
      { id: 'ingat', title: 'Pilih satu orang dan satu kejadian', body:
        p('Pikirkan seseorang yang pernah memberimu kabar tidak enak, dan setelahnya kamu malah merasa lebih tenang. Boleh dari pekerjaan, boleh dari luar. Mungkin montir yang menelepon sebelum membongkar mesin. Mungkin perawat yang memberi tahu bahwa antrean masih satu jam, sehingga kamu bisa makan dulu.',
          'Kalau yang muncul hanya kesan umum seperti “orangnya memang enak”, gali satu kejadian. Kapan ia memberi tahu? Apa kalimat pertamanya? Apa yang kamu lakukan setelah mendengarnya? Kesan sulit ditiru, sedangkan kejadian bisa dipelajari.') },
      { id: 'bongkar', title: 'Apa yang sebenarnya menenangkanmu', body:
        p('Ketenangan itu biasanya berasal dari salah satu di antara empat hal. Cocokkan dengan kejadianmu.') +
        quad('Dari mana rasa tenang itu datang', 'Kotak yang disorot adalah gabungan terkuat, tetapi satu kotak saja sudah terasa bedanya.',
          ['Belum ada pilihan', 'Ada pilihan'], ['Kabar datang awal', 'Kabar datang akhir'],
          [['Sempat bersiap', 'Kamu belum tahu jalannya, tetapi punya waktu.'], ['Bisa memutuskan', 'Kamu punya waktu dan jalan.'], ['Terpojok', 'Tinggal menerima akibat.'], ['Diselamatkan', 'Jalannya ada, waktunya mepet.']], 1) +
        p('Selain waktu dan pilihan, ada unsur yang tidak muat di peta itu: kebiasaan menepati kabar berikutnya. Orang yang berkata “jam tiga kutelepon” dan benar-benar menelepon membuatmu berhenti menengok ponsel. Perhatikan apakah itu yang terjadi padamu.') },
      { id: 'pertanyaan', title: 'Pertanyaan untuk dirimu', body:
        p('Sekarang balik arahnya. Jawab dengan pekerjaan sebulan terakhir di kepalamu, dan tulis jawabannya walau hanya beberapa kata.') +
        ol(b('Kabar buruk terakhir yang kusampaikan, keluar berapa lama setelah aku tahu?') + ' Kalau hitungannya jam, kebiasaanmu sudah baik. Kalau hitungannya hari, cari apa yang kamu tunggu selama itu.',
          b('Setelah mendengarnya, orang itu bertanya apa?') + ' “Jadi kapan?” berarti tanggalmu kurang jelas. “Terus kita gimana?” berarti pilihannya belum ada. “Kok baru bilang?” berarti waktunya.',
          b('Berapa kali orang harus menagih kabar lanjutan?') + ' Sekali saja sudah menunjukkan bahwa kamu belum menyebut jam, atau menyebutnya lalu lupa.',
          b('Apakah aku pernah berterima kasih atas kabar buruk yang datang awal?') + ' Kalau belum pernah, mungkin orang di sekitarmu juga belajar menunda.') +
        p('Pertanyaan nomor dua adalah yang paling jujur. Orang jarang memberi umpan balik soal cara kita menyampaikan kabar, tetapi pertanyaan spontan mereka menunjukkan persis bagian yang kosong.') },
      { id: 'pola', title: 'Membaca jawabanmu', body:
        table(['Kalau polanya', 'Latihan pertamamu'],
          ['Selalu menunggu lama', 'Pilih satu orang aman, kabari hal yang masih “mungkin”.'],
          ['Cepat, tetapi kabur', 'Wajibkan satu tanggal di setiap kabar.'],
          ['Jelas, lalu menghilang', 'Pasang pengingat untuk kabar berikutnya sebelum mengirim yang pertama.'],
          ['Semua baik, orang tetap cemas', 'Tanyakan langsung informasi apa yang mereka butuhkan.']) +
        p('Mungkin kamu menemukan bahwa dengan orang tertentu kamu cepat bicara, dan dengan orang lain kamu selalu menunda. Itu informasi tentang hubungan, bukan hanya tentang dirimu. Seseorang yang membalas setiap kabar dengan interogasi akan menerima kabar lebih lambat dari semua orang.') },
      { id: 'tiru', title: 'Tiru satu gerakan, jangan seluruh gayanya', body:
        p('Godaan setelah menemukan contoh yang baik adalah meniru kepribadiannya. Orang yang tenang, pandai bicara, atau humoris memang menyenangkan, tetapi gayanya mungkin tidak cocok denganmu. Yang bisa dipindahkan adalah gerakannya: menelepon sebelum ditanya, menyebut jam, menawarkan dua jalan.',
          'Orang pendiam pun bisa memberi kabar yang menenangkan lewat pesan tiga baris. Pilih satu gerakan dari kejadian yang kamu ingat tadi dan tulis dalam satu kalimat kerja, misalnya “aku menyebut jam kabar berikutnya di setiap pesan mundur”. Satu dulu. Tiga kebiasaan baru sekaligus biasanya habis di hari ketiga.') },
      { id: 'langkah', title: 'Satu langkah untuk hari ini', body:
        p('Kirim pesan kepada orang yang tadi kamu ingat. Sebutkan kejadiannya dengan spesifik: “Waktu itu kamu mengabari dari awal, jadi aku sempat mengatur ulang. Itu menolong sekali.”',
          'Ada dua hasil dari pesan sependek itu. Ia tahu bahwa kebiasaannya berguna, dan mungkin akan mempertahankannya di hari yang berat. Kamu sendiri jadi merumuskan dengan kata-katamu hal yang ingin kamu tiru, dan itu lebih mudah diingat daripada nasihat dari mana pun.') },
    ],
  },
];
