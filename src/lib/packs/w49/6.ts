import { p, ul, ol, b, quote, table, vs, checks, story, chat, fig, node, arr, row, stack, dots, cycle, halve } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w49-31-bertanya-sebelum-memutuskan',
    title: 'Bertanya Dulu, Sebelum Memutuskan Bertahan atau Pergi',
    excerpt: 'Empat pertanyaan pendek yang dijawab pada pagi yang tenang. Tujuannya menjernihkan keadaan, tanpa mendorongmu ke salah satu pintu.',
    tags: ['Karier', 'Keputusan'],
    lead: 'Berhenti boleh. Bertahan boleh. Yang sebaiknya dihindari adalah memilih salah satunya sambil menatap langit-langit kamar pukul satu malam.',
    sections: [
      { id: 'empat', title: 'Empat pertanyaan di satu halaman', body:
        ol('Apa yang paling berat: pekerjaannya, bebannya, orangnya, atau hal di luar kantor?',
          'Kalau beban itu dikurangi separuh, apakah aku masih ingin pergi?',
          'Kapan terakhir kali aku asyik?',
          'Siapa yang sudah tahu?') +
        p('Keempatnya tidak memberi nilai dan tidak menjumlahkan apa pun. Mereka bekerja seperti lampu yang dinyalakan satu per satu di ruangan yang selama ini kamu lewati dalam gelap. Perabotnya sama, tetapi kamu berhenti menabraknya.') },
      { id: 'terang', title: 'Apa yang diterangi masing-masing', body:
        table(['Pertanyaan', 'Yang menjadi jelas', 'Kalau jawabannya “tidak tahu”'],
          ['Yang paling berat', 'Hal mana yang perlu diubah lebih dulu', 'Catat satu pekan, lalu jawab lagi'],
          ['Kalau berkurang separuh', 'Kamu ingin pergi dari pekerjaannya atau dari jumlahnya', 'Coba kurangi sungguhan, walau sedikit'],
          ['Terakhir kali asyik', 'Apakah masih ada yang hidup di sini', 'Tanya rekan: “Kapan aku kelihatan senang?”'],
          ['Siapa yang tahu', 'Apakah kamu memikulnya sendirian', 'Berarti belum ada. Mulai dari sini']) +
        p('Pertanyaan keempat ditulis terakhir, padahal sering harus dikerjakan paling dulu. Tiga jawaban lainnya menjadi lebih adil setelah ada orang yang membantumu mendengarnya.') },
      { id: 'contoh', title: 'Satu halaman yang sudah terisi', body:
        p('Misalkan kamu bekerja di aplikasi pembayaran sekolah dan mengisinya pada Sabtu pagi:') +
        quote('“Yang paling berat: bebannya. Tiga proyek sekaligus.”',
          '“Kalau separuh: sepertinya aku mau tinggal. Aku kaget sendiri menulis ini.”',
          '“Terakhir asyik: dua pekan lalu, waktu memperbaiki kuitansi bersama bendahara sekolah.”',
          '“Yang tahu: baru satu orang.”') +
        p('Halaman ini belum memutuskan apa-apa. Ia menunjuk ke satu percakapan, yaitu meminta satu dari tiga proyek dilepas, dan ke satu tanggal untuk melihat hasilnya. Kalau sebulan kemudian proyeknya tetap tiga dan alasannya selalu berganti, kamu akan menjawab pertanyaan kedua dengan bahan yang berbeda.') },
      { id: 'separuh', title: 'Kenapa memakai kata “separuh”', body:
        p('Pertanyaan kedua paling sering mengubah arah, dan angkanya dipilih dengan alasan. Kalau yang ditanyakan “bagaimana kalau semua beban hilang?”, jawabannya hampir pasti menyenangkan dan tidak berguna, karena pekerjaan tanpa beban memang tidak ada. Kalau yang ditanyakan “kalau berkurang sedikit?”, kamu akan mengangkat bahu.',
          'Separuh cukup besar untuk terasa dan cukup masuk akal untuk dibayangkan. Tiga proyek menjadi satu setengah. Rapat setiap hari menjadi dua atau tiga kali sepekan. Coba bayangkan satu Selasa biasa dalam keadaan itu, dari bangun sampai tidur. Di mana kamu makan siang? Jam berapa laptopnya ditutup? Apakah kamu ingin berada di sana?',
          'Kalau bayangan Selasa itu membuat bahumu turun, kamu punya sesuatu untuk diminta. Kalau bayangannya tetap membuatmu ingin keluar dari ruangan, bebannya mungkin memang menutupi alasan yang lain. Kedua jawaban itu sama baiknya. Yang berbahaya hanya jawaban yang kamu tulis karena merasa seharusnya begitu.') },
      { id: 'pintu', title: 'Kedua pintu punya pekerjaan rumah', body:
        p('Sering kali bertahan dianggap keputusan kosong, seakan tidak memilih apa-apa. Bertahan yang sehat juga perlu rencana.') +
        vs('Setelah keputusan mulai condong', 'Condong bertahan', 'Condong pergi',
          ['Sebutkan apa yang harus berubah', 'Sebutkan apa yang kamu cari'],
          ['Tentukan tanggal memeriksanya', 'Hitung tabungan dan tanggungan'],
          ['Beri tahu orang yang bisa mengubahnya', 'Cari tempat baru sebelum surat dikirim, kalau keadaan mengizinkan'],
          ['Siapkan kapan kamu akan berkata cukup', 'Siapkan serah terima yang rapi']) +
        p('Kamu juga boleh menunda dengan sadar: “Aku akan melihatnya lagi akhir bulan depan.” Penundaan yang punya tanggal terasa berbeda dari menggantung.') },
      { id: 'tidak', title: 'Kapan halaman ini tidak perlu dipakai', body:
        ul(b('Setelah satu hari yang buruk.') + ' Makan, tidur, lihat lagi besok. Banyak hari buruk selesai di situ.',
          b('Ketika kamu diperlakukan buruk atau merasa tidak aman.') + ' Kamu tidak perlu lulus empat pertanyaan untuk pantas mencari bantuan atau meninggalkan tempat itu.',
          b('Ketika bebannya sudah merembet ke mana-mana.') + ' Bicaralah dengan orang tepercaya atau tenaga profesional, misalnya psikolog atau konselor. Tidak perlu menunggu sampai parah.') },
      { id: 'ubah', title: 'Jawabannya boleh berubah', body:
        p('Kalau pekan ini kamu condong tinggal dan bulan depan condong pergi, kamu tidak plin-plan. Keadaannya bergerak, dan kamu memperhatikannya. Simpan halaman lama beserta tanggalnya, lalu bandingkan. Perubahan yang searah selama beberapa kali pengisian lebih bisa dipercaya daripada satu halaman yang ditulis dengan sangat yakin.') },
      { id: 'sendirian', title: 'Dua syarat yang murah', body:
        p('Kalau semua isi tulisan ini terlupa, ingat dua hal saja. Jangan memutuskannya sendirian, dan jangan memutuskannya pada malam yang berat.',
          'Pilih satu pagi. Letakkan HP di ruangan lain, tulis empat pertanyaan itu, dan jawab seadanya. Bila jawaban nomor empat masih kosong, tutup bukunya dan hubungi satu orang. Kalimatnya boleh sesederhana “aku sedang berat, boleh cerita?”.',
          'Apa pun pintu yang akhirnya kamu buka, kamu akan melewatinya dengan mata yang terbuka. Itu sudah banyak.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w49-32-sabtu-pagi-pertanyaan-keempat',
    title: 'Sabtu Pagi di Teras, Tersangkut di Pertanyaan Keempat',
    excerpt: 'Tiga pertanyaan sudah kamu jawab. Yang terakhir cuma empat kata: siapa yang sudah tahu? Saat dapur berbunyi di belakangmu, apa langkah berikutnya?',
    tags: ['Keluarga', 'Dukungan'],
    lead: 'Teh masih mengepul, pulpen masih penuh, dan pertanyaan yang paling pendek ternyata membuatmu berhenti paling lama.',
    sections: [
      { id: 'nama', title: 'Baru satu nama di sana', body:
        p('Kamu menulis nama seorang rekan, lalu pulpenmu melayang. Dari dapur terdengar bunyi minyak. Orang rumah sedang menggoreng tempe, seperti setiap Sabtu, sambil bersenandung lagu yang liriknya selalu salah.',
          'Setiap Minggu malam orang itu bertanya apakah kamu sudah makan, dan setiap Minggu malam kamu menjawab sudah. Kamu menoleh ke arah pintu. Ia tinggal enam langkah darimu, dan ia tidak tahu apa-apa. Selama dua bulan ini kamu merasa sedang melindunginya. Sekarang, sambil memegang pulpen, kamu mulai bertanya siapa yang sebenarnya sedang dilindungi oleh diam itu.') },
      { id: 'sulit', title: 'Mengapa yang terdekat sering paling akhir', body:
        p('Kepada rekan kerja kamu bisa bercerita lalu pulang. Kepada orang rumah, kamu akan bertemu lagi saat makan malam. Taruhannya terasa lain.') +
        table(['Yang kamu takutkan', 'Yang juga mungkin'],
          ['Ia akan khawatir', 'Ia sudah khawatir, hanya belum tahu tentang apa'],
          ['Ia bangga pada pekerjaanku, nanti kecewa', 'Yang ia banggakan mungkin kamu, dan pekerjaan itu kebetulan ikut'],
          ['Ia tidak mengerti dunia kerjaku', 'Ia mengerti wajahmu ketika lelah'],
          ['Nanti disuruh berdoa saja, atau disuruh bertahan', 'Bisa jadi. Kamu boleh memberi tahu apa yang kamu butuhkan']) +
        p('Kolom kanan itu kemungkinan, dan tidak semua rumah aman untuk bercerita. Kamu yang paling tahu rumahmu. Pakai tabel ini untuk memeriksa apakah ketakutanmu datang dari kejadian yang pernah terjadi, atau dari adegan yang selama ini hanya diputar di kepala.') },
      { id: 'petunjuk', title: 'Tanda bahwa ia sudah menangkap sesuatu', body:
        ul('Pertanyaan “sudah makan?” makin sering dan makin lama ditunggu jawabannya.',
          'Ada lauk kesukaanmu tanpa ada acara apa pun.',
          'Ia mematikan TV ketika kamu keluar kamar.',
          'Ia bertanya kepada saudaramu, dan saudaramu menyampaikannya sambil bercanda.') +
        p('Orang rumah jarang memulai dengan “kamu baik-baik saja secara mental?”. Mereka memakai bahasa lauk. Kalau tanda-tanda itu ada, pintunya mungkin sudah terbuka sedikit dari sisi sana.') },
      { id: 'sepuluh', title: 'Sepuluh menit, dari teras ke dapur', body:
        story('Tanpa pidato', 'Contoh. Rumahmu punya iramanya sendiri.',
          { at: 'Menit 0', title: 'Bawa cangkirmu', text: 'Masuk dapur dengan alasan yang wajar. Tehnya memang perlu ditambah.' },
          { at: 'Menit 2', title: 'Kerjakan sesuatu', text: 'Balik tempenya, potong cabai. Tangan yang sibuk membuat mulut lebih mudah.' },
          { at: 'Menit 4', title: 'Koreksi yang lama', text: '“Minggu kemarin aku bilang sudah makan. Sebenarnya belum.”', tag: 'pintu kecil', mood: 'up' },
          { at: 'Menit 5', title: 'Satu kalimat utama', text: '“Belakangan kerjaanku berat. Aku belum tahu mau gimana.”' },
          { at: 'Menit 8', title: 'Beri tahu yang dibutuhkan', text: '“Nggak usah dicarikan jalan keluar dulu. Aku cuma pengin Ibu tahu.”' },
          { at: 'Menit 10', title: 'Tempe diangkat', text: 'Kalian makan. Obrolannya boleh berlanjut, boleh tidak.', mood: 'up' }) +
        p('Ganti “Ibu” dengan siapa pun yang ada di dapurmu: ayah, pasangan, nenek, teman satu kos.') },
      { id: 'bukan', title: 'Kalau rumahmu bukan tempatnya', body:
        p('Ada rumah tempat setiap cerita dijawab dengan perbandingan, atau disampaikan ke seluruh keluarga sebelum sore. Kalau rumahmu begitu, kamu tidak wajib memulai di sana. Tulis nama lain: teman lama, saudara jauh, guru yang masih menyimpan nomormu.',
          'Kalau kamu tinggal sendirian di kota orang, telepon pun bisa membawa suara dapur. Dan kalau tidak ada nama yang terasa aman, psikolog atau konselor boleh menjadi nama kedua di halaman itu. Mereka juga menghitung sebagai orang yang tahu.') },
      { id: 'tanggapan', title: 'Kalau tanggapannya meleset', body:
        p('Orang yang menyayangimu bisa menanggapi dengan canggung. Mungkin ia langsung bertanya soal cicilan. Mungkin ia berkata, “Ya semua kerja juga capek.” Mungkin ia diam terlalu lama lalu menambah nasimu dua sendok.') +
        table(['Yang ia lakukan', 'Yang bisa kamu katakan'],
          ['Langsung cemas soal uang', '“Belum ada keputusan apa-apa. Aku cuma cerita.”'],
          ['Membandingkan dengan zamannya', '“Iya, waktu itu pasti berat. Yang ini juga lagi berat buatku.”'],
          ['Memberi lima saran', '“Nanti aku pikirkan. Sekarang temani dulu.”'],
          ['Diam', 'Tidak perlu diisi. Lanjutkan memotong cabai']) +
        p('Beri waktu. Kamu sudah memikirkan ini berpekan-pekan, sedangkan ia baru mendengarnya empat menit lalu. Tanggapan yang sebenarnya kerap datang besok pagi, dalam bentuk pertanyaan pendek di depan pintu: “Semalam bisa tidur?”',
          'Kalau tanggapannya menyakitkan dan tetap begitu setelah kamu jelaskan, kamu boleh berhenti di sana. Satu percobaan sudah memberi keterangan. Kembalilah ke orang pertama yang namanya sudah tertulis, dan ceritakan juga bagian yang ini.') },
      { id: 'sesudah', title: 'Halaman yang berubah sedikit', body:
        p('Kembali ke teras, kamu mungkin menulis satu nama lagi di bawah yang pertama. Tiga jawaban di atasnya tidak berubah. Tehmu sudah dingin, dan entah kenapa rasanya tetap enak diminum pagi itu juga. Kamu masih belum tahu akan bertahan sampai kapan.',
          'Hanya saja, Minggu malam nanti, ketika pertanyaan “sudah makan?” terdengar dari ruang depan, kamu bisa menjawab “belum”. Lalu ada seseorang yang mengambilkan piring.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w49-33-keputusan-besar-butuh-jam-yang-baik',
    title: 'Keputusan Besar Butuh Jam yang Baik',
    excerpt: 'Pertanyaan yang sama bisa dijawab berbeda pada Minggu malam dan Sabtu pagi. Cara memilih waktu yang adil, dan keadaan ketika kamu tidak perlu menunggu.',
    tags: ['Keputusan', 'Kesadaran diri'],
    lead: 'Orang tua dulu melarang belanja ke pasar saat perut lapar. Pulangnya selalu membawa tiga macam gorengan dan lupa membeli beras.',
    sections: [
      { id: 'prinsip', title: 'Keadaanmu ikut menjawab', body:
        p('Kita suka membayangkan pikiran sebagai hakim yang duduk tenang. Kenyataannya hakim itu punya badan. Ia bisa mengantuk, lapar, baru dimarahi, atau terlalu gembira. Semua itu ikut masuk ke putusannya.',
          'Karena itu prinsipnya: ' + b('kalau keadaanmu aman dan tidak mendesak, bawa pertanyaan besar ke jam ketika kamu cukup tidur, cukup makan, dan tidak sendirian') + '. Pertanyaannya sama. Orangnya pun sama. Yang diperbaiki adalah kondisi orang yang menjawab. Prinsip ini tidak menjanjikan jawaban yang benar. Ia hanya mengurangi peluang kamu menjawab atas nama rasa kantuk.') },
      { id: 'jam', title: 'Pertanyaan yang sama pada empat waktu', body:
        p('Coba bayangkan pertanyaan “apakah aku masih mau di sini?” dijawab oleh orang yang sama.') +
        dots('Seberapa layak jawabannya dipegang', 'Gambaran untuk membandingkan. Kenali jammu sendiri.',
          ['Minggu, 23.30', 1, 'Lelah, dan Senin tampak seperti tembok.'],
          ['Senin, sesudah rapat yang buruk', 1, 'Yang menjawab adalah rasa malunya.'],
          ['Jumat sore, baru dipuji', 2, 'Terlalu manis untuk dipercaya penuh.'],
          ['Sabtu pagi, sesudah sarapan', 4, 'Tidak ada yang mendorong dari belakang.']) +
        p('Baris ketiga jarang dibicarakan. Keputusan bertahan yang dibuat karena satu pujian sama rapuhnya dengan keputusan pergi yang dibuat karena satu teguran.') },
      { id: 'kenapa', title: 'Kenapa malam begitu meyakinkan', body:
        p('Pada malam hari pilihanmu terlihat sedikit. Kantor tutup, teman sudah tidur, dan satu-satunya hal yang bisa dilakukan saat itu juga adalah berpikir. Pikiran yang tidak punya jalan keluar cenderung berputar pada bahan yang sama.',
          'Rasa lelah juga menyamar menjadi kejelasan. “Aku harus keluar” terdengar tegas dan melegakan, sebab ia menjanjikan akhir. Siang harinya, kalimat yang sama bisa berubah menjadi “aku harus keluar dari proyek ini”, dan ukurannya jauh lebih mudah diurus.') },
      { id: 'lain', title: 'Aturan yang sudah lama dipakai orang lain', body:
        p('Pembeli rumah yang hati-hati datang dua kali, sekali siang dan sekali saat hujan. Penulis menyimpan naskahnya beberapa hari sebelum membaca ulang. Pedagang kain di pasar kadang berkata kepada pembeli yang ragu, “Bawa contohnya pulang, lihat di bawah matahari.”',
          'Semua itu cara untuk memindahkan keputusan ke cahaya yang berbeda. Kalau warnanya masih kamu sukai pada dua cahaya, kemungkinan besar ia memang warna yang kamu mau.') },
      { id: 'jamku', title: 'Menemukan jam baikmu sendiri', body:
        p('Sabtu pagi hanya contoh. Untuk orang tua dengan anak kecil, Sabtu pagi justru jam paling ribut sepekan. Untuk orang yang bekerja malam, pagi adalah ujung hari. Yang dicari adalah cirinya.') +
        table(['Cirinya', 'Cara mengenalinya'],
          ['Tubuh cukup terisi', 'Kamu tidak sedang memikirkan makan atau kasur'],
          ['Tidak ada yang mengejar', 'Setengah jam berikutnya tidak punya janji'],
          ['Tidak baru saja terguncang', 'Teguran atau pujian terakhir sudah lewat sehari'],
          ['Ada orang yang bisa ditanya', 'Setidaknya satu orang bisa dihubungi hari itu']) +
        p('Coba ingat kapan terakhir kali kamu mengambil keputusan yang tidak kamu sesali, sekecil membeli tas. Jam berapa itu? Sedang bersama siapa? Kemungkinan besar kamu akan menemukan jam yang sama di beberapa keputusan baik lainnya. Tandai jam itu di kalender sebagai waktu untuk pertanyaan yang besar, dan tolak halus kalau ada yang memintamu menjawab hal penting di luar jam tersebut: “Boleh kujawab besok siang?”',
          'Permintaan semacam itu hampir selalu dikabulkan. Tawaran yang tidak bisa menunggu sampai besok siang juga patut ditanyakan alasannya.') },
      { id: 'cara', title: 'Cara memindahkan keputusannya', body:
        cycle('Dari malam ke pagi', 'Ulangi sampai jawabannya tidak banyak berubah.', 'Dua cahaya',
          ['Tulis', 'pertanyaannya malam ini, tanpa dijawab.'],
          ['Tidur', 'atau setidaknya jauhkan layarnya.'],
          ['Jawab', 'pada pagi yang sudah kamu tentukan.'],
          ['Ceritakan', 'jawabannya kepada satu orang.'],
          ['Tunggu', 'beberapa hari, lalu baca lagi.']) +
        p('Menulis pertanyaannya malam itu penting. Kepala lebih mudah melepas sesuatu yang sudah punya tempat dan jadwal. “Sabtu jam delapan, di teras” terdengar sepele, dan itu cukup untuk membuat malam ini tidak perlu menyelesaikannya.') },
      { id: 'batas', title: 'Kapan kamu tidak perlu menunggu pagi', body:
        ul(b('Kamu tidak aman.') + ' Ancaman, kekerasan, atau pelecehan tidak menunggu akhir pekan. Pergi dan mencari pertolongan boleh dilakukan pada jam berapa pun.',
          b('Pikirannya sudah mengarah ke menyakiti diri.') + ' Hubungi seseorang sekarang, layanan darurat 119 (ekstensi 8 untuk kesehatan jiwa), atau IGD terdekat. Yang tidak perlu diputuskan malam itu hanyalah soal pekerjaan.',
          b('Pagi yang baik tidak pernah datang.') + ' Kalau sudah lama kamu tidak merasakan satu pun jam yang tenang, jangan terus menunggunya. Itu alasan yang cukup untuk menemui psikolog, konselor, atau dokter.') +
        p('Ada pula batas dari sisi sebaliknya. “Menunggu waktu yang tepat” bisa menjadi cara halus untuk tidak pernah memutuskan. Kalau tiga Sabtu berturut-turut jawabanmu sama, percayai dirimu dan mulai menyiapkan langkahnya, ke arah mana pun itu.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w49-34-mitos-bantuan-hanya-untuk-parah',
    title: 'Mitos: Bantuan Profesional Hanya untuk yang Parah',
    excerpt: 'Kamu menakar bebanmu dan merasa belum pantas menemui psikolog. Dari mana takaran itu datang, dan seperti apa datang dengan cerita yang belum jelas.',
    tags: ['Bantuan profesional', 'Dukungan'],
    lead: 'Atap yang bocor satu tetes jarang membuat orang berkata, “Nanti saja panggil tukang, tunggu sampai runtuh.”',
    sections: [
      { id: 'takar', title: 'Takaran yang diam-diam kamu pakai', body:
        p('Kamu masih berangkat kerja. Masih membalas pesan. Masih bisa tertawa kalau ada yang lucu. Dibandingkan orang-orang yang kamu anggap “benar-benar butuh”, keadaanmu terasa terlalu ringan. Nanti malah mengambil jatah orang.',
          'Takaran ini terasa rendah hati. Di baliknya juga ada bayangan lama: orang yang menemui psikolog pasti sedang dalam keadaan gawat, dan kalau kamu ikut datang, berarti keadaanmu gawat. Menunda menjadi cara untuk memastikan bahwa kamu belum sampai ke sana.') },
      { id: 'lain', title: 'Kita tidak memakai takaran itu untuk hal lain', body:
        table(['Keadaannya', 'Yang biasa kita lakukan'],
          ['Gigi ngilu saat minum es', 'Periksa sebelum bengkak'],
          ['Motor bunyi aneh di tikungan', 'Mampir ke bengkel'],
          ['Aplikasi mulai lambat', 'Lihat catatannya sebelum mati total'],
          ['Rasa berat berbulan-bulan', '“Ah, nanti juga hilang sendiri”']) +
        p('Baris terakhir menonjol. Untuk gigi dan motor, kita tahu bahwa datang lebih awal biasanya membuat urusannya lebih sederhana. Tidak ada tukang yang berkata, “Kenapa baru bocor sedikit sudah memanggil saya?”') },
      { id: 'harga', title: 'Apa yang terjadi selama menunggu cukup parah', body:
        p('Batas “cukup parah” punya sifat yang menyebalkan: ia bergeser. Bulan lalu kamu berjanji mencari bantuan kalau tidurmu terganggu. Tidurmu terganggu, lalu batasnya pindah ke “kalau sampai tidak bisa kerja”. Kamu makin terbiasa dengan berat yang bertambah sedikit demi sedikit.',
          'Sementara itu, tenaga untuk mencari bantuan ikut berkurang. Memilih tempat, menelepon, dan mengatur jadwal terasa ringan ketika kamu masih punya sisa. Ketika sudah habis, langkah kecil itu pun terasa seperti mendaki.') },
      { id: 'cukup', title: 'Alasan yang sudah cukup', body:
        checks('Salah satu saja sudah boleh',
          'Rasa beratnya tidak kunjung reda.',
          'Makan, tidur, atau hubungan dengan orang dekat ikut terganggu.',
          'Teman-teman sudah mendengarkan, dan aku tetap berputar di tempat yang sama.',
          'Ada hal yang tidak bisa kuceritakan kepada siapa pun yang kukenal.',
          'Aku ingin dibantu memahami keadaanku, walaupun belum tahu namanya.') +
        p('Daftar ini tidak bisa menyebut apa yang sedang kamu alami, dan tidak bermaksud begitu. Itu bagian dari pekerjaan mereka. Bagianmu hanya datang. Kalau ada satu saja yang kamu centang sambil berpikir “tapi kan masih ringan”, baca lagi judul daftarnya. Ringan pun sudah termasuk.') },
      { id: 'beda', title: 'Bedanya dengan bercerita kepada teman', body:
        p('Teman dan tenaga profesional tidak saling menggantikan. Masing-masing memberi hal yang tidak dimiliki yang lain.') +
        vs('Dua macam pertolongan', 'Teman', 'Tenaga profesional',
          ['Mengenalmu bertahun-tahun', 'Melihatmu tanpa riwayat bersama'],
          ['Bisa datang membawa martabak', 'Punya latihan dan cara kerja yang terarah'],
          ['Ikut sedih, kadang ikut lelah', 'Menjaga jarak supaya bisa membantu'],
          ['Kamu ikut menjaga perasaannya', 'Waktunya memang disediakan untukmu']) +
        p('Baris terakhir sering tidak disadari. Ketika bercerita kepada teman, sebagian pikiranmu sibuk memeriksa apakah ia terbebani. Di ruang konsultasi, kamu boleh mengulang hal yang sama tiga kali tanpa perlu meminta maaf.',
          'Kalau kamu bingung harus menemui siapa, gambaran umumnya begini. Psikolog dan konselor mendampingi lewat percakapan dan latihan. Psikiater adalah dokter, dan bisa meresepkan obat bila diperlukan. Dokter umum di puskesmas atau klinik juga bisa menjadi pintu pertama, lalu merujuk ke tempat yang sesuai.') },
      { id: 'pertama', title: 'Seperti apa datang untuk pertama kali', body:
        p('Kamu boleh datang dengan cerita yang belum jelas ujungnya. Kalimat pembukanya bisa seperti ini:') +
        chat('Awal yang biasa saja', 'Contoh percakapan. Setiap tenaga profesional punya cara masing-masing.',
          { who: 'Psikolog', text: 'Apa yang membawamu ke sini?' },
          { who: 'Kamu', text: 'Saya nggak yakin ini masalah atau bukan. Tiap Minggu malam saya pengin berhenti kerja.', me: true },
          { who: 'Psikolog', text: 'Kita bisa mulai dari situ. Ceritakan Minggu malam yang terakhir.' }) +
        p('Bagian praktisnya bisa disiapkan. Tanyakan biaya, lama pertemuan, dan apakah tersedia lewat daring. Cek juga apakah kantormu, kampusmu, puskesmas di dekatmu, atau jaminan kesehatanmu menyediakan layanan ini, karena ketersediaannya berbeda di setiap tempat.',
          'Kalau pertemuan pertama terasa kurang cocok, kamu boleh mencoba orang lain. Kecocokan dengan pendengar memang berpengaruh, dan berganti tidak menyinggung siapa pun.') },
      { id: 'benar', title: 'Bagian yang benar dari mitos ini', body:
        p('Tidak setiap hari yang berat membutuhkan psikolog. Banyak yang reda dengan tidur, obrolan, atau satu tugas yang dipindahkan. Kamu boleh mulai dari sana.',
          'Benar pula bahwa ada keadaan yang memang mendesak dan perlu didahulukan. Kalau ada pikiran menyakiti diri, jangan menunggu jadwal konsultasi. Hubungi layanan darurat 119 (ekstensi 8 untuk kesehatan jiwa), datangi IGD terdekat, atau minta seseorang menemanimu sekarang.',
          'Di antara keduanya terbentang wilayah yang sangat luas, dan mungkin kamu ada di sana. Tidak ada penjaga di gerbangnya yang memeriksa apakah kamu cukup menderita. Kalau malam ini satu tetes itu masih terdengar, besok pagi carilah satu nomor telepon. Menyimpannya saja sudah satu langkah. Meneleponnya boleh menyusul lusa.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w49-35-lembar-empat-pertanyaan',
    title: 'Lembar Empat Pertanyaan: Bertahan, Pergi, atau Belum Tahu',
    excerpt: 'Panduan mengisi empat pertanyaan pada pagi hari, dengan satu contoh yang dikerjakan sampai selesai dan cara mengubah jawabannya menjadi satu langkah.',
    tags: ['Keputusan', 'Refleksi'],
    lead: 'Siapkan kertas, minuman hangat, dan setengah jam yang tidak akan diganggu siapa pun. Kalau semalam kamu tidur kurang, tunda sehari.',
    sections: [
      { id: 'syarat', title: 'Sebelum mulai', body:
        checks('Pastikan dulu',
          'Aku cukup tidur dan sudah makan.',
          'Sekarang bukan Minggu malam, dan bukan sesudah kejadian yang membuatku marah.',
          'Aku tidak sedang dalam bahaya. Kalau iya, aku mencari bantuan, dan lembar ini kutinggalkan.',
          'Aku tidak berjanji akan memutuskan apa pun hari ini.') +
        p('Butir terakhir membuat jawabannya lebih jujur. Orang yang tahu ia harus memutuskan di akhir halaman cenderung menulis jawaban yang mendukung pilihannya. Karena itu, simpan lembarnya terpisah dari berkas lamaran atau rancangan surat pengunduran dirimu. Hari ini kamu sedang mengamati, dan mengamati butuh meja yang kosong.') },
      { id: 'satu', title: 'Pertanyaan 1: apa yang paling berat?', body:
        p('Pilih satu dari empat: pekerjaannya, bebannya, orangnya, atau hal di luar kantor. Kalau semuanya terasa berat, pakai cara menyisihkan. Bayangkan satu hal hilang ajaib, lalu lihat apakah sisanya masih tertahankan.') +
        halve('Dari “semuanya” ke satu', 'Contoh milik seorang pengembang aplikasi klinik hewan. Angkanya jumlah kemungkinan yang tersisa.',
          [4, 'Pekerjaannya, bebannya, orangnya, luar kantor.'],
          [2, 'Pekerjaannya masih ia suka. Di rumah baik-baik saja. Dua dicoret.'],
          [1, 'Kalau atasannya tetap dan jumlah tugasnya wajar, ia sanggup. Tersisa bebannya.']) +
        p('Ia menulis: “Bebannya. Aku satu-satunya yang dihubungi kalau aplikasinya mati, termasuk Lebaran.”') },
      { id: 'dua', title: 'Pertanyaan 2: kalau berkurang separuh?', body:
        p('Bayangkan dengan rinci, sebab “separuh” yang samar menghasilkan jawaban samar. Untuk contoh ini, separuh berarti giliran jaga dibagi dua orang. Ia menulis: “Kalau begitu aku mau tinggal, setidaknya setahun.”',
          'Kalau jawabanmu “tetap ingin pergi”, tulis juga alasannya dalam satu kalimat. Itu bahan berharga untuk mencari tempat berikutnya. “Tetap ingin pergi, karena aku ingin mengerjakan sesuatu yang bertemu langsung dengan pasien” jauh lebih menolong daripada “tetap ingin pergi”.') },
      { id: 'tiga', title: 'Pertanyaan 3: kapan terakhir asyik?', body:
        p('Sebutkan harinya kalau bisa. “Selasa dua pekan lalu, waktu jadwal vaksin akhirnya tidak bentrok.” Jawaban ini menunjukkan bahwa masih ada yang hidup, sekaligus memberi tahu apa yang perlu dibawa kalau suatu hari ia pindah.',
          'Kalau yang terakhir berjarak berbulan-bulan, catat apa adanya. Perhatikan juga apakah di luar pekerjaan pun kamu jarang merasa asyik. Kalau ya, itu alasan yang baik untuk berbicara dengan psikolog atau dokter sebelum menyimpulkan soal pekerjaan.') },
      { id: 'empat', title: 'Pertanyaan 4: siapa yang sudah tahu?', body:
        p('Tulis nama. “Teman-teman” tidak dihitung. Dalam contoh ini, isinya kosong. Aturannya jelas: kalau nomor empat kosong, kerjakan itu lebih dulu, dan hubungi satu orang hari ini. Tiga jawaban lain boleh menunggu di kertasnya.') +
        quote('“Kak, siang ini ada waktu? Aku lagi mikirin kerjaan dan pengin didengar.”') },
      { id: 'jebakan', title: 'Tempat orang biasanya tersangkut', body:
        ul(b('Mengisi sambil membela diri.') + ' Kalau jawabanmu terdengar seperti surat kepada atasan, berhenti dan tulis versi yang tidak akan dibaca siapa pun.',
          b('Memilih dua jawaban di nomor satu.') + ' Boleh dicatat keduanya, lalu lingkari yang hilangnya paling melegakan. Lembar ini bekerja lebih baik dengan satu lingkaran.',
          b('Menjawab nomor dua dengan “tidak mungkin berkurang”.') + ' Pertanyaannya hanya meminta bayangan. Mungkin atau tidaknya diurus belakangan, dan sering kali belum pernah benar-benar ditanyakan kepada siapa pun.',
          b('Berhenti lama di nomor tiga.') + ' Beri waktu dua menit, tulis yang terdekat, lanjutkan. Ingatannya biasanya muncul sendiri ketika kamu sudah di nomor empat.') +
        p('Setelah keempatnya terisi, baca dengan suara pelan. Telinga lebih peka daripada mata terhadap kalimat yang kamu sendiri tidak percaya. Beri tanda tanya di samping kalimat seperti itu dan biarkan. Kamu bisa membahasnya dengan orang yang namanya akan kamu tulis di nomor empat.',
          'Seluruhnya memakan waktu sekitar setengah jam. Kalau sampai satu jam belum selesai, kemungkinan kamu sudah mulai memutuskan. Letakkan pulpennya dan habiskan minumanmu. Lanjutkan besok.') },
      { id: 'langkah', title: 'Dari jawaban ke satu langkah', body:
        table(['Kalau hasilnya …', 'Satu langkahnya'],
          ['Berat di beban, dan ingin tinggal kalau berkurang', 'Minta satu perubahan, pasang tanggal memeriksanya'],
          ['Berat di pekerjaannya, tetap ingin pergi', 'Mulai melihat lowongan dan menghitung tabungan'],
          ['Berat di orangnya', 'Cari pihak yang bisa membantu, atau kemungkinan pindah tim'],
          ['Berat di luar kantor', 'Urus itu dulu, minta kelonggaran sementara'],
          ['Belum tahu', 'Isi lagi dua pekan ke depan, pada jam yang sama']) +
        p('Pemilik contoh tadi meminta satu rekan dilatih untuk giliran jaga. Ia menulis di kalender: “Enam pekan lagi, isi ulang lembar ini.” Kalau saat itu gilirannya masih dipegang sendirian, jawaban nomor duanya akan ia baca dengan mata berbeda.') +
        fig('Lembar ini dipakai lebih dari sekali', 'Dua lembar yang berjarak lebih banyak bercerita daripada satu.',
          row(node('Lembar 1', 'Satu langkah dipilih'), arr('enam pekan'), node('Lembar 2', 'Apa yang bergeser?', true), arr(), node('Keputusan', 'Bersama orang yang tahu'))) },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w49-36-apa-yang-dulu-membantumu-memutuskan',
    title: 'Apa yang Dulu Membantumu Memutuskan Hal Sulit?',
    excerpt: 'Kamu pernah berada di persimpangan sebelumnya, meski bukan soal pekerjaan. Telusuri keputusan itu untuk menemukan cara berpikir yang cocok untukmu.',
    tags: ['Refleksi', 'Keputusan'],
    lead: 'Pindah kota. Berhenti kuliah. Mengakhiri hubungan yang baik-baik saja di foto. Kamu pernah memutuskan sesuatu yang membuatmu susah tidur, dan sekarang kamu ada di sini.',
    sections: [
      { id: 'pilih', title: 'Pilih satu keputusan lama', body:
        p('Ambil yang cukup berat dan sudah lewat setidaknya beberapa bulan. Hasilnya tidak harus bagus. Yang dicari adalah caramu sampai ke sana.',
          'Kalau yang muncul adalah kenangan yang masih sangat sakit, pilih yang lain. Keputusan membatalkan pesanan motor pun bisa mengajarkan sesuatu tentang dirimu.') },
      { id: 'telusuri', title: 'Telusuri jalannya', body:
        p('Jawab pendek saja, satu baris untuk masing-masing.') +
        ol('Berapa lama kamu menimbangnya, dan apa yang terjadi selama itu?',
          'Siapa yang kamu ajak bicara? Siapa yang sengaja tidak kamu beri tahu?',
          'Kapan tepatnya rasanya menjadi jelas? Sedang apa kamu waktu itu?',
          'Apa yang hampir membuatmu memilih sebaliknya?') +
        p('Pertanyaan ketiga sering memberi jawaban yang lucu. Banyak kejelasan datang di kamar mandi, di atas motor, atau di tengah menjelaskan masalahnya kepada orang lain. Catat tempatnya juga. Siapa tahu kamu perlu mampir ke sana lagi, dengan pertanyaan yang baru.') },
      { id: 'arti', title: 'Apa yang rupanya menolongmu', body:
        table(['Kalau yang menolong …', 'Untuk persimpangan yang sekarang'],
          ['Seseorang yang mendengarkan', 'Cari pendengar sebelum mencari jawaban'],
          ['Menulis semuanya', 'Buka halaman kosong, tanpa susunan'],
          ['Mencoba dulu dalam ukuran kecil', 'Uji: tukar tugas, ambil cuti, mengobrol dengan orang di tempat lain'],
          ['Angka yang jelas', 'Hitung tabungan, tanggungan, dan lama mencari kerja'],
          ['Waktu yang berlalu', 'Pasang tanggal, lalu beri dirimu izin untuk belum tahu'],
          ['Terpaksa oleh keadaan', 'Jangan menunggu dipaksa lagi. Pilih satu cara di atas']) +
        p('Kamu tidak mulai dari nol. Ada cara yang pernah bekerja untukmu, dan kemungkinan besar masih bisa dipakai, meskipun pertanyaannya berbeda.') },
      { id: 'contoh', title: 'Contoh: keputusan pindah kos', body:
        p('Seseorang menelusuri keputusannya pindah dari kos lama. Ia menimbang dua bulan, membuat tabel harga, bertanya kepada empat teman. Tidak ada yang membuatnya yakin. Kejelasannya datang ketika ia menginap dua malam di kamar sepupunya dan bangun tanpa mendengar suara mesin cuci tetangga.',
          'Dari sana ia belajar bahwa tabel tidak pernah menggerakkannya. Yang menolong adalah merasakan versi kecil dari pilihannya. Maka ketika bertahun-tahun kemudian ia ragu soal pekerjaan, ia tidak membuat tabel baru. Ia mengajak makan siang dua orang yang bekerja di tempat lain dan meminta mereka menceritakan hari Selasa mereka yang biasa. Ia juga menukar satu tugas dengan rekan selama dua pekan.',
          'Ia belum memutuskan setelah itu. Namun pertanyaannya menyempit dari “apakah aku harus berhenti?” menjadi “apakah aku mau peran yang lebih banyak bertemu pengguna, di sini atau di tempat lain?”. Pertanyaan kedua bisa dibawa ke atasannya pada hari Senin.') },
      { id: 'tiga', title: 'Tiga orang di persimpangan yang sama', body:
        p('Pada keinginan untuk berhenti, orang bisa berakhir di tempat yang berlainan.') +
        stack('Tidak ada urutan yang lebih baik', 'Ketiganya bertumpu pada hal yang sama di lapisan paling bawah.',
          { name: 'Yang pergi dan lega', does: 'Ia tahu apa yang ia cari, lalu mencarinya.', without: 'rasa lama ikut pindah bersamanya' },
          { name: 'Yang bertahan dan tenang', does: 'Ada satu keadaan yang sungguh berubah.', without: 'bertahan hanya berarti menahan' },
          { name: 'Yang masih di tengah', does: 'Ia punya tanggal untuk melihatnya lagi.', without: 'ragu menjadi tempat tinggal tetap' },
          { name: 'Ada yang tahu', does: 'Seseorang ikut melihat keadaannya.', without: 'semua pilihan ditimbang sendirian, biasanya malam-malam' }) +
        p('Kalau kamu yang sedang di tengah, kamu tidak terlambat. Kamu sedang mengerjakan bagian yang memang lama.') },
      { id: 'surat', title: 'Tulis kalimat untuk orang di belakangmu', body:
        p('Seandainya ada teman yang sekarang berdiri di tempatmu dulu, apa satu hal yang akan kamu katakan? Hindari menyuruhnya memilih. Ceritakan apa yang membuat pikiranmu lebih jernih.') +
        vs('Dari menyuruh ke menemani', 'Menyuruh', 'Menemani',
          ['“Keluar aja, aku juga dulu gitu.”', '“Yang menolongku dulu ngobrol dengan orang yang sudah pindah.”'],
          ['“Bertahan, nanti juga biasa.”', '“Aku dulu kasih batas tiga bulan. Itu bikin tidurku lebih enak.”']) +
        p('Setelah kalimatnya jadi, bacakan kepada dirimu sendiri. Nasihat yang kita berikan kepada orang lain sering sudah kita perlukan sejak pekan lalu.') },
      { id: 'sekarang', title: 'Satu langkah, sesuai keadaanmu', body:
        ul(b('Kamu sudah melewatinya.') + ' Kabari orang yang dulu menolongmu, atau tawarkan telinga kepada yang sedang menimbang.',
          b('Kamu sedang menimbang.') + ' Pakai satu cara lama yang pernah bekerja, pekan ini, pada jam yang tenang.',
          b('Sekarang terasa berat sekali.') + ' Jangan simpan sendirian. Hubungi orang yang kamu percaya atau tenaga profesional. Memutuskan soal pekerjaan bisa menunggu sampai kamu punya pijakan.') +
        p('Kamu boleh menceritakan jawabanmu kepada orang lain atau menyimpannya di buku. Yang berharga dari latihan ini sudah kamu dapat ketika menulisnya: bukti bahwa kamu pernah bingung sebelumnya, dan pernah menemukan jalannya. Jalan itu mungkin berliku, dan kamu tetap sampai di sini.') },
    ],
  },
];
