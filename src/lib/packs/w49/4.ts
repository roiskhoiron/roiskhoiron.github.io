import { p, ul, ol, b, quote, table, vs, checks, story, chat, fig, node, arr, row, quad, anatomy, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w49-19-jujur-kepada-satu-orang',
    title: 'Jujur kepada Satu Orang, Saat Masalahnya Masih Utuh',
    excerpt: 'Tiketnya masih ada, bug-nya masih ada, tetapi sekarang ada dua orang yang tahu. Apa yang berubah ketika beban diucapkan, dan bagaimana memilih pendengarnya.',
    tags: ['Dukungan', 'Komunikasi'],
    lead: 'Kata “aman” sudah sampai di ujung lidah. Kali ini kamu menahannya, dan meja makan siang itu mendadak terasa sangat sunyi.',
    sections: [
      { id: 'soto', title: 'Yang keluar setelah jeda', body:
        p('Seorang rekan yang lebih senior mengajakmu makan siang. Di tengah kuah yang masih panas ia bertanya kabar. Kamu punya jawaban yang sudah dipakai puluhan kali, dan entah kenapa hari ini jawaban itu tidak mau keluar.',
          '“Sebenarnya nggak. Tiap Minggu malam aku nyari contoh surat pengunduran diri.”',
          'Kamu menunggu ditegur, atau lebih parah, disemangati. Ia malah meletakkan sendok dan bertanya sudah berapa lama. Lalu ia berkata, “Berat, ya, menyimpannya sendirian.” Tidak ada ceramah. Tidak ada kisah tentang zamannya yang lebih susah.',
          'Sesudah itu ceritamu keluar tidak berurutan: tentang rekan yang melaju, kursus yang ditonton sambil mengantuk, tidur jam satu. Ketika kalian kembali ke kantor, semua masalahmu masih utuh. Anehnya, tangga ke lantai tiga terasa lebih pendek.') },
      { id: 'berubah', title: 'Apa yang sebenarnya berubah', body:
        p('Mudah menganggap obrolan itu tidak menghasilkan apa-apa, karena papan tugasnya sama persis. Perubahannya terjadi di tempat lain.') +
        vs('Beban yang sama, dua keadaan', 'Hanya kamu yang tahu', 'Ada satu orang lagi',
          ['Harus menjaga wajah sepanjang hari', 'Ada satu tempat untuk berhenti menjaganya'],
          ['Semua tafsir datang dari kepalamu sendiri', 'Ada telinga yang mendengar bagian yang kamu lewatkan'],
          ['Keputusan dibuat pada malam terburuk', 'Ada yang bisa berkata, “Jangan malam ini”'],
          ['Kalau memburuk, tidak ada yang sadar', 'Ada yang akan bertanya lagi pekan depan']) +
        p('Menyembunyikan sesuatu adalah pekerjaan tambahan. Kamu mengatur nada suara, memilih kapan ikut tertawa, mengingat kepada siapa sudah bilang apa. Sebagian rasa lega sesudah bercerita datang dari pekerjaan itu yang akhirnya boleh berhenti.') },
      { id: 'pilih', title: 'Memilih orangnya', body:
        p('Tidak semua orang baik cocok menjadi pendengar pertama. Ingat bagaimana mereka menanggapi hal kecil yang pernah kamu ceritakan.') +
        table(['Perhatikan', 'Pertanda baik'],
          ['Cara mendengar', 'Ia membiarkan kalimatmu selesai'],
          ['Cara menyimpan', 'Ia tidak pernah membawakanmu rahasia orang lain'],
          ['Cara membandingkan', 'Ceritamu tetap menjadi ceritamu, tidak berubah menjadi ceritanya'],
          ['Kedudukannya', 'Kamu tidak cemas akibatnya pada pekerjaan atau penilaianmu']) +
        p('Orangnya boleh dari luar kantor: kakak, pasangan, teman sekolah yang sekarang berjualan bahan kue. Ia tidak harus mengerti apa itu tiket atau rilis. Kamu tidak sedang meminta tinjauan teknis. Yang kamu cari hanya telinga yang tidak tergesa-gesa.') },
      { id: 'atasan', title: 'Kalau yang bertanya adalah atasanmu', body:
        p('Bercerita kepada atasan punya sisi tambahan, karena ia juga memegang pembagian tugas dan penilaian. Ada atasan yang sangat menolong, ada yang belum bisa dipercaya untuk hal seperti ini. Kamu berhak menakar.',
          'Jalan tengahnya adalah membawa bagian yang bisa ia ubah. “Dua pekan ini bebanku berlebih dan tidurku terganggu. Bisa kita lihat mana yang bisa dipindah?” Kalimat itu jujur, cukup, dan tidak menuntutmu membuka semuanya. Sisanya boleh kamu ceritakan kepada orang lain.') },
      { id: 'sesudah', title: 'Hari-hari setelah obrolan itu', body:
        p('Jangan heran kalau besoknya rasa beratnya kembali. Bercerita membuka jendela, dan udara di dalam kamar tetap perlu waktu untuk berganti. Yang berbeda, kamu tidak perlu lagi mengulang dari kalimat pembuka. Orang itu sudah tahu latarnya. Cukup “masih kayak kemarin” dan ia mengerti.',
          'Kamu bisa memudahkan kelanjutannya dengan satu permintaan kecil: “Kalau aku diam seminggu, tolong tanya, ya.” Permintaan ini menolong di hari ketika kamu tidak punya tenaga untuk memulai. Sebagai gantinya, beri kabar kalau ada yang berubah, sekecil apa pun. Pendengar sering bertanya-tanya sendirian apakah obrolan kemarin ada gunanya, dan jawabanmu membuatnya tahu bahwa duduk diam di depan semangkuk soto itu berarti.') },
      { id: 'jangan', title: 'Satu hal yang sebaiknya menunggu', body:
        p('Senior tadi mungkin menutup obrolan dengan kalimat seperti ini:') +
        quote('“Aku tidak tahu kamu harus bertahan atau pergi. Tapi jangan memutuskannya Minggu malam sambil kurang tidur.”') +
        p('Pendengar yang baik tidak merebut kemudi. Ia membantumu memilih waktu yang lebih jernih untuk memegangnya. Kalau orang yang kamu ajak bicara langsung menyuruhmu bertahan atau langsung menyuruhmu keluar, ambil perhatiannya dan simpan dulu sarannya.') },
      { id: 'lebih', title: 'Ketika satu orang belum cukup', body:
        p('Teman bisa menemani, dan ia punya batas. Kalau bebanmu tidak kunjung reda, mengganggu makan, tidur, atau hubungan, ajak juga tenaga profesional seperti psikolog atau konselor. Keduanya bisa berjalan bersamaan. Kamu bahkan boleh meminta temanmu membantu mencarikan jadwalnya.',
          'Kalau yang datang adalah pikiran untuk menyakiti diri, jangan menunggu waktu makan siang. Hubungi seseorang saat itu juga, layanan darurat 119 (ekstensi 8 untuk kesehatan jiwa), atau IGD terdekat.',
          'Untuk hari-hari yang selebihnya, langkahnya lebih kecil. Pikirkan satu nama. Kamu belum harus menghubunginya sekarang. Cukup pastikan ada nama di situ, supaya lain kali kata “aman” berhenti di ujung lidah, kamu tahu ke mana melanjutkannya.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w49-20-aman-di-tengah-makan-siang',
    title: '“Aman?” di Tengah Makan Siang, dan Sendokmu Berhenti',
    excerpt: 'Seseorang bertanya sambil menuang kecap, dan jawaban andalanmu macet. Apa yang terjadi dalam beberapa detik itu, serta cara melanjutkan kata “sebenarnya”.',
    tags: ['Kejujuran', 'Dukungan'],
    lead: 'Kamu mengaduk mangkuk yang isinya sudah tercampur sejak lima menit lalu. Di seberang meja, seseorang menunggu dengan sabar.',
    sections: [
      { id: 'detik', title: 'Tiga detik yang terasa panjang', body:
        p('Pertanyaannya biasa saja, diucapkan sambil menuang kecap. Biasanya kamu menjawab sebelum botolnya diletakkan. Sekarang mulutmu terbuka, yang keluar hanya “sebenarnya”, lalu berhenti.',
          'Kata itu sudah telanjur di atas meja. Kamu bisa menariknya kembali dengan “nggak jadi, deh”. Kamu juga bisa membiarkannya. Beberapa detik ini terasa seperti berdiri di papan loncat, padahal dari luar kamu hanya tampak seperti orang yang sedang memilih sambal.') },
      { id: 'jalan', title: 'Yang sedang berebut di kepala', body:
        ul(b('“Nanti dia repot.”') + ' Kamu menganggap ceritamu sebagai barang berat yang harus ia angkut pulang.',
          b('“Nanti dia menganggapku lemah.”') + ' Kamu membayangkan penilaiannya, dan bayangan itu biasanya lebih kejam daripada orangnya.',
          b('“Kalau kuucapkan, jadi nyata.”') + ' Selama tersimpan, rasanya masih bisa disebut cuma capek.',
          b('“Aku bahkan tidak tahu mulai dari mana.”') + ' Kamu merasa harus menyusun cerita yang rapi dulu.') +
        p('Tidak satu pun suara itu konyol. Mereka berusaha menjagamu. Hanya saja mereka sudah menjagamu selama berpekan-pekan dengan cara yang sama, dan kamu makin lelah.') },
      { id: 'tanda', title: 'Tanda bahwa orang ini memang bertanya', body:
        p('Ada “aman?” yang sekadar sapaan, dan ada yang betul-betul pertanyaan. Beberapa petunjuk bisa membantu membedakannya.') +
        table(['Sapaan', 'Pertanyaan'],
          ['Ditanyakan sambil berjalan', 'Ditanyakan setelah duduk'],
          ['Ia melanjutkan sebelum kamu menjawab', 'Ia berhenti dan menunggu'],
          ['Ada banyak orang di sekitar', 'Tempatnya cukup sepi'],
          ['Matanya sudah ke layar', 'Sendoknya ikut diletakkan']) +
        p('Kalau yang kamu hadapi sapaan, “lumayan, lagi padat” sudah memadai. Kamu tidak berutang isi hati kepada orang yang sedang menunggu lift.') },
      { id: 'lanjut', title: 'Melanjutkan kata “sebenarnya”', body:
        p('Kamu tidak perlu cerita yang utuh. Satu kalimat yang benar sudah cukup untuk membuka, dan orang di depanmu bisa membantu dengan pertanyaan.') +
        chat('Percakapan yang tersendat pun boleh', 'Contoh. Perhatikan betapa sedikit yang perlu diucapkan di awal.',
          { who: 'Rekan', text: 'Aman?' },
          { who: 'Kamu', text: 'Sebenarnya… lagi berat, sih.', me: true },
          { who: 'Rekan', text: 'Dari kapan?' },
          { who: 'Kamu', text: 'Nggak tahu. Sebulan? Aku belum bisa ceritain dengan urut.', me: true },
          { who: 'Rekan', text: 'Nggak usah urut. Sotonya juga masih panas.' }) +
        p('Kalau matamu mulai panas, kamu boleh menyalahkan sambal. Orang yang baik akan ikut berpura-pura percaya. Kalau air matanya tetap keluar, tidak ada yang perlu dijelaskan. Lap wajahmu, minum sedikit, lalu lanjutkan atau berhenti sesuai keinginanmu. Pelayan warung pasti sudah pernah melihat yang lebih aneh daripada orang menangis di depan soto.') },
      { id: 'menit', title: 'Sepuluh menit berikutnya', body:
        story('Kalau kamu memilih melanjutkan', 'Tidak ada langkah yang wajib. Kamu boleh berhenti di mana saja.',
          { at: 'Menit 1', title: 'Satu kalimat jujur', text: '“Lagi berat soal kerjaan.”' },
          { at: 'Menit 2–6', title: 'Cerita seadanya', text: 'Mulai dari yang terakhir terjadi. Urutan bisa menyusul.' },
          { at: 'Menit 7', title: 'Katakan yang kamu butuhkan', text: '“Aku cuma pengin cerita,” atau “Aku butuh pendapat.”', tag: 'menolong pendengar', mood: 'up' },
          { at: 'Menit 8', title: 'Pasang batasnya', text: '“Tolong jangan sampai ke yang lain dulu, ya.”' },
          { at: 'Menit 10', title: 'Tutup pelan-pelan', text: 'Boleh kembali membahas soto. Beban tidak harus selesai sebelum mangkuknya kosong.', mood: 'up' }) },
      { id: 'keliru', title: 'Kalau tanggapannya tidak seperti yang kamu harapkan', body:
        p('Bisa jadi ia panik dan langsung memberi lima saran. Bisa jadi ia tertawa gugup, atau berkata, “Ah, semua orang juga begitu.” Rasanya seperti pintu yang baru dibuka lalu tertutup angin.',
          'Banyak orang menanggapi dengan kikuk karena terkejut, tanpa niat mengecilkan. Kamu bisa menolongnya sekali: “Aku nggak butuh saran dulu, didengerin aja.” Kalau sesudah itu ia bisa menyesuaikan diri, lanjutkan.',
          'Kalau tidak bisa, selesaikan makan siangmu dengan topik lain. Ceritamu tetap penting. Orang ini mungkin cocok untuk hal lain, seperti teman bercanda atau teman mencari sebab bug. Kata “sebenarnya” masih bisa kamu ucapkan lagi di depan orang yang berbeda, dan yang kedua biasanya sedikit lebih mudah daripada yang pertama.') },
      { id: 'menyesal', title: 'Rasa menyesal di sore harinya', body:
        p('Sekembalinya ke meja, mungkin muncul rasa canggung. “Kenapa tadi aku cerita sebanyak itu?” Rasa itu umum sesudah membuka sesuatu yang lama ditutup, dan ia tidak membuktikan kamu salah langkah. Tunggu sampai besok sebelum menilai.',
          'Kalau perlu, kirim satu pesan pendek: “Makasih tadi sudah didengarkan.” Kalimat itu mengurangi canggung di kedua sisi. Bisa jadi ia juga sedang bertanya-tanya apakah tanggapannya tadi cukup.') },
      { id: 'tidak', title: 'Kalau kamu memilih tidak bercerita', body:
        p('Itu juga sah. Mungkin orangnya kurang tepat, atau warungnya terlalu ramai. Ganti dengan jawaban di tengah: “Agak berat, tapi belum pengin cerita. Makasih sudah nanya.” Kamu tidak berbohong, dan pintunya tetap terbuka.',
          'Hanya saja, perhatikan kalau jawabannya selalu “belum” kepada semua orang. Pilih satu waktu dan satu tempat yang lebih nyaman, mungkin lewat pesan, mungkin saat berjalan kaki berdua. Kalau tidak ada orang di sekitarmu yang terasa aman, konselor atau psikolog memang bekerja untuk mendengarkan hal seperti ini.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w49-21-satu-orang-cukup-untuk-mulai',
    title: 'Mulai dari Satu Orang, Tanpa Mengumumkannya ke Sekantor',
    excerpt: 'Antara menyimpan semuanya dan membuka semuanya ada pilihan kecil: satu orang. Mengapa langkah itu cukup untuk memulai, dan di mana batasnya.',
    tags: ['Dukungan', 'Kesadaran diri'],
    lead: 'Memindahkan lemari sendirian itu mungkin, asal kamu rela lantainya baret. Dengan satu orang di sisi lain, kamu tidak perlu memanggil seisi gang.',
    sections: [
      { id: 'prinsip', title: 'Dari nol ke satu', body:
        p('Ketika menyimpan beban, kita sering membayangkan hanya ada dua pilihan. Diam, atau semua orang tahu. Karena pilihan kedua mengerikan, kita kembali ke yang pertama.',
          'Ada pilihan di tengah yang jauh lebih ringan: ' + b('ceritakan kepada satu orang yang kamu percaya, seberantakan apa pun ceritanya') + '. Perubahan dari nol menjadi satu pendengar biasanya terasa lebih besar daripada dari satu menjadi lima, sebab yang hilang adalah keadaan sendirian itu sendiri.') },
      { id: 'kenapa', title: 'Kenapa satu orang sudah berpengaruh', body:
        p('Pertama, bercerita memaksa rasa yang kabur menjadi kalimat. Selama di kepala, “semuanya berat” tidak punya tepi. Begitu diucapkan, ia pecah menjadi hal-hal yang bisa ditunjuk: tidur, janji ke tim, komentar di rapat.',
          'Kedua, ada orang yang melihat dari luar. Ia mungkin berkata, “Kamu sudah tiga kali menyebut soal jam sebelas malam.” Kamu sendiri tidak sadar menyebutnya.',
          'Ketiga, kamu tidak lagi menjadi satu-satunya penjaga. Kalau pekan depan kamu makin diam, ada orang yang tahu bahwa diam itu berarti sesuatu.') +
        dots('Seberapa besar bedanya', 'Gambaran rasa, tanpa ukuran pasti. Pengalaman setiap orang berbeda.',
          ['Dari tidak ada ke satu orang', 5, 'Kesendiriannya yang berubah.'],
          ['Dari satu ke dua orang', 3, 'Ada cadangan ketika yang pertama sibuk.'],
          ['Dari dua ke seluruh kantor', 1, 'Lebih banyak tanggapan yang harus kamu kelola.']) },
      { id: 'contoh', title: 'Contoh: guru les dan tetangganya', body:
        p('Prinsip ini tidak khusus milik pekerja kantoran. Bayangkan seorang guru les yang kewalahan karena muridnya bertambah dua kali lipat. Ia tidak menulis pengumuman kepada semua orang tua. Suatu sore, sambil mengangkat jemuran, ia berkata kepada tetangganya, “Aku capek banget sebulan ini.”',
          'Tetangga itu tidak paham kurikulum. Ia hanya bertanya hari apa yang paling berat. Si guru menjawab Kamis, lalu terdiam, karena baru saat itu ia menyadari tiga kelas ditumpuk di hari yang sama. Jadwalnya tetap ia benahi sendiri. Yang diberikan tetangganya adalah satu pertanyaan dan waktu mengangkat jemuran. Keduanya sudah cukup untuk membuat sore itu berbeda dari sore-sore sebelumnya.') },
      { id: 'berantakan', title: 'Ceritanya boleh berantakan', body:
        p('Banyak orang menunda karena merasa belum siap. Mereka ingin tahu dulu masalahnya apa, solusinya apa, dan bagaimana mengucapkannya tanpa menangis. Dengan syarat seperti itu, waktunya tidak akan pernah tiba.') +
        fig('Urutan yang sebenarnya lebih umum', 'Kejelasan sering baru muncul di tengah cerita.',
          row(node('Kusut', '“Pokoknya berat”'), arr('mulai cerita'), node('Diucapkan', 'Lompat-lompat, diulang, berhenti', true), arr(), node('Mulai berbentuk', '“Ternyata yang paling berat itu…”'))) +
        p('Pendengar yang kamu percaya tidak sedang menilai alur ceritamu. Kalau ia bingung, ia akan bertanya. Kalau kamu berhenti di tengah, ia akan menunggu.') },
      { id: 'takaran', title: 'Seberapa banyak yang diceritakan', body:
        p('Memilih satu orang tidak berarti membuka semua laci sekaligus. Kamu boleh mulai dari lapis yang paling luar: “Belakangan ini aku gampang capek.” Lihat bagaimana ia memperlakukan kalimat itu. Kalau ia menyimaknya dengan baik, lapis berikutnya bisa menyusul, hari itu atau sepekan kemudian.',
          'Cara bertahap ini melindungimu dari dua hal. Kamu tidak menyerahkan cerita terdalam kepada orang yang ternyata belum siap, dan kamu tidak pulang dengan perasaan terlalu telanjang.',
          'Ada satu pengecualian. Kalau keadaanmu sudah tidak aman, lewati tahapannya. Katakan bagian terberatnya lebih dulu, dengan kata yang jelas, supaya orang di depanmu tahu bahwa ini tidak bisa menunggu.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti', body:
        ul(b('Satu orang bisa kelelahan.') + ' Kalau kamu bercerita setiap malam kepada orang yang sama, tanyakan juga keadaannya. Tambahkan pendengar lain sebelum ia habis.',
          b('Satu orang bisa salah menanggapi.') + ' Kalau ia mengecilkan ceritamu, yang kurang cocok adalah orangnya atau waktunya. Coba orang kedua.',
          b('Rahasia bisa bocor.') + ' Untuk hal yang menyangkut pekerjaan, pertimbangkan orang di luar tempat kerja.',
          b('Beberapa hal butuh lebih dari telinga.') + ' Kalau kamu dilecehkan, diancam, atau tidak aman, satu teman adalah awal, dan langkah berikutnya adalah pihak yang bisa bertindak.') +
        p('Kalau bebannya berlangsung lama atau terasa terlalu besar, psikolog dan konselor adalah “satu orang” yang memang dilatih untuk itu. Kamu boleh menjadikan mereka yang pertama.') },
      { id: 'coba', title: 'Percobaan kecil untuk hari ini', body:
        p('Tulis satu nama. Di bawahnya tulis satu kalimat yang benar tentang keadaanmu, sepanjang apa pun yang sanggup kamu tulis. “Aku lebih capek daripada yang kelihatan” sudah termasuk.',
          'Lalu pilih kapan kalimat itu disampaikan. Hari ini boleh, Kamis boleh. Kalau kamu ragu, mulai dari versi paling ringan: “Kapan-kapan aku pengin cerita, ya.” Orang yang tepat akan membalas dengan menanyakan kapan.',
          'Lemarinya masih sama berat. Tetapi sekarang ada tangan di sisi yang lain, dan kalian bisa mulai dengan menggesernya satu jengkal.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w49-22-mitos-pendengar-harus-punya-solusi',
    title: 'Mitos: Pendengar yang Baik Harus Punya Solusi',
    excerpt: 'Temanmu bilang ingin berhenti, dan kepalamu langsung menyusun saran. Mengapa nasihat cepat sering meleset, dan apa yang bisa kamu berikan sebagai gantinya.',
    tags: ['Dukungan', 'Mendengarkan'],
    lead: 'Temanmu baru sampai kalimat ketiga. Kamu sudah punya empat saran, dua tautan, dan satu cerita tentang dirimu sendiri.',
    sections: [
      { id: 'wajar', title: 'Dorongan memperbaiki itu datang dari sayang', body:
        p('Melihat orang yang kamu pedulikan kesusahan rasanya tidak nyaman. Memberi saran membuatmu merasa sedang melakukan sesuatu. Kalau pekerjaanmu setiap hari memang mencari sebab dan memperbaikinya, dorongan itu makin kuat. Orang datang membawa masalah, kamu mengeluarkan alat.',
          'Karena itu pula banyak orang menghindar. “Aku nggak tahu harus bilang apa” membuat mereka mengganti topik, padahal temannya tidak sedang meminta mereka tahu.') },
      { id: 'meleset', title: 'Kenapa saran cepat sering meleset', body:
        p('Saran di menit kedua dibangun dari cerita dua menit. Kamu belum tahu apa yang sudah ia coba, apa yang ia takuti, dan apa yang sengaja belum ia sebut. Akibatnya, sarannya biasanya hal yang sudah ia pikirkan sendiri tiga pekan lalu.',
          'Ada akibat lain yang lebih halus. Begitu saran keluar, ia harus menanggapinya. Ia menjelaskan kenapa saran itu sulit, kamu memperbaiki sarannya, ia menjelaskan lagi. Tanpa terasa, orang yang sedang berat berubah menjadi orang yang harus membela diri.') +
        table(['Yang diucapkan', 'Yang mungkin terdengar'],
          ['“Udah, resign aja.”', 'Masalahmu gampang, kamu saja yang lama'],
          ['“Coba olahraga, deh.”', 'Ini salahmu karena kurang bergerak'],
          ['“Aku dulu lebih parah.”', 'Giliranku bercerita'],
          ['“Pasti ada hikmahnya.”', 'Tolong cepat merasa baik'],
          ['“Berat, ya. Sejak kapan?”', 'Aku di sini, lanjutkan']) },
      { id: 'ganti', title: 'Yang bisa diberikan tanpa tahu jawabannya', body:
        p('Tiga hal berikut tersedia untuk siapa pun, termasuk kalau kamu sama sekali tidak mengerti pekerjaannya.') +
        ol(b('Waktu yang utuh.') + ' HP menghadap ke bawah. Kalau hanya punya sepuluh menit, sebutkan di awal, lalu tawarkan waktu lain.',
          b('Pertanyaan pendek.') + ' “Terus?”, “Bagian mana yang paling berat?”, “Kamu tidurnya gimana?” Hindari “kenapa nggak…” karena itu saran yang menyamar.',
          b('Pengakuan.') + ' “Kedengarannya memang berat.” Kamu tidak perlu setuju dengan semua penilaiannya untuk mengakui rasanya.') +
        p('Lalu diam. Jeda empat detik terasa sangat panjang bagi pendengar dan sering kali dipakai oleh yang bercerita untuk menemukan kalimat yang sebenarnya.') },
      { id: 'tanya', title: 'Kalau kamu tetap ingin menyarankan', body:
        p('Ada satu pertanyaan yang menyelesaikan hampir semua kebingungan ini:') +
        quote('“Kamu lagi pengin didengar, atau pengin dibantu mikir?”') +
        p('Jawabannya bisa berubah di tengah obrolan, jadi boleh ditanyakan dua kali. Kalau ia ingin dibantu berpikir, mulailah dari pilihan yang sudah ia punya. “Kamu sendiri condongnya ke mana?” lebih menolong daripada menambah pilihan kelima ke meja yang sudah penuh.') +
        fig('Dua jalur dari satu pertanyaan', 'Keduanya pertolongan. Yang satu tidak lebih rendah dari yang lain.',
          row(node('Ingin didengar'), arr(), node('Tanya, akui, temani', 'Tahan sarannya', true)),
          row(node('Ingin dibantu'), arr(), node('Mulai dari pilihannya', 'Baru tambahkan milikmu'))) },
      { id: 'contoh', title: 'Obrolan yang sama, dimainkan dua kali', body:
        p('Seorang teman yang bekerja di toko daring berkata, “Aku kayaknya mau berhenti.” Versi pertama: kamu menjawab, “Pasar kerja lagi susah, lho. Bertahan dulu setahun.” Ia mengangguk, berkata “iya, sih”, dan topiknya berpindah ke film. Kamu merasa sudah membantu. Ia pulang dengan beban yang sama ditambah kesan bahwa bercerita tidak ada gunanya.',
          'Versi kedua: kamu menjawab, “Wah. Sejak kapan kepikiran?” Ia bilang sejak bulan lalu. “Ada kejadian apa bulan lalu?” Ternyata jadwal jaganya berubah menjadi malam, dan sejak itu ia hampir tidak bertemu anaknya. Tidak seorang pun di antara kalian menyebut solusi, tetapi sekarang ia tahu persis apa yang memberatkan.',
          'Selisih kedua versi itu hanya dua pertanyaan pendek dan satu saran yang ditahan.') },
      { id: 'benar', title: 'Kapan solusi memang dibutuhkan', body:
        p('Mitos ini tidak sepenuhnya salah. Ada saat ketika mendengarkan saja kurang.') +
        ul('Ia bertanya langsung, “Menurutmu aku harus gimana?” Jawab dengan jujur, termasuk kalau jawabannya “aku tidak yakin”.',
          'Kamu memegang sesuatu yang bisa mengubah keadaannya. Kalau kamu atasannya, mengangguk tanpa meninjau beban kerjanya hanya memindahkan masalah.',
          'Ada bahaya. Kalau ia menyebut ingin menyakiti diri, tanyakan dengan tenang, jangan tinggalkan ia sendirian, dan hubungi bantuan saat itu juga: layanan darurat 119 (ekstensi 8 untuk kesehatan jiwa), IGD terdekat, atau orang dekatnya.') +
        p('Untuk beban yang besar atau sudah lama, tawaranmu bisa berupa langkah: “Mau kutemani cari psikolog? Aku bisa bantu telepon.” Tawaran yang konkret lebih mudah diterima daripada “kamu harus ke psikolog”, yang gampang terdengar seperti penolakan.') },
      { id: 'jaga', title: 'Menjaga dirimu juga', body:
        p('Pendengar yang baik boleh punya batas. Kamu boleh berkata, “Malam ini aku lagi nggak kuat dengar cerita berat, besok siang ya?” Batas yang disebut dengan ramah lebih hangat daripada hadir sambil menahan kantuk dan jengkel.',
          'Kamu juga tidak bertanggung jawab atas keputusan akhirnya. Bertahan atau pergi tetap miliknya. Tugasmu selesai ketika ia tahu bahwa ia boleh datang lagi.',
          'Besok, kalau seseorang mulai bercerita dan empat saranmu berbaris rapi di kepala, suruh mereka duduk dulu. Ucapkan “terus gimana?” dan lihat sejauh mana ceritanya berjalan tanpa kamu dorong.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w49-23-kalimat-pembuka-untuk-bercerita',
    title: 'Kalimat Pembuka Saat Kamu Bingung Mulai Bercerita',
    excerpt: 'Tiga pesan pendek yang bisa disalin, cara menyesuaikannya, dan apa yang dilakukan kalau orang pertama sedang tidak bisa. Dari kolom kosong sampai terkirim.',
    tags: ['Komunikasi', 'Dukungan'],
    lead: 'Bagian tersulit dari bercerita biasanya enam kata pertama. Bagian ini sudah dituliskan untukmu.',
    sections: [
      { id: 'salin', title: 'Ambil salah satu', body:
        p('Pilih yang paling dekat dengan caramu berbicara, lalu ganti seperlunya.') +
        table(['Pesannya', 'Cocok ketika'],
          ['“Aku sedang berat soal kerjaan. Boleh cerita?”', 'Orangnya dekat dan kamu ingin langsung'],
          ['“Aku belum butuh saran, cuma butuh didengar.”', 'Ia suka menolong dengan nasihat'],
          ['“Ada waktu makan siang pekan ini? Ada yang mau kuceritakan.”', 'Kamu lebih nyaman bertatap muka']) +
        p('Ketiganya pendek dengan sengaja. Pesan panjang menuntut keberanian lebih besar, dan sering berakhir sebagai draf. Isi ceritanya bisa menyusul setelah ada jawaban “boleh”. Kalau kamu biasa memakai bahasa daerah atau bercanda dengan orang itu, pakailah. Pesan yang terdengar seperti dirimu lebih mudah dikirim, dan penerimanya tidak akan mengira akunmu dibajak.') },
      { id: 'susun', title: 'Kalau mau menyusun sendiri', body:
        anatomy('Isi sebuah pembuka', 'Empat potong ini boleh dipakai semua, boleh dua saja.',
          ['Lagi sibuk nggak?', 'Memberi ruang untuk menolak dengan mudah.'],
          ['Beberapa pekan ini aku berat soal kerjaan', 'Menyebut keadaannya tanpa rincian.'],
          ['dan pengin cerita, belum butuh solusi.', 'Memberi tahu peran yang kamu harapkan.'],
          ['Malam ini atau Sabtu bisa?', 'Memberi pilihan waktu, supaya tidak menggantung.']) +
        p('Hindari pembuka yang membuat orang panik, seperti “kita perlu bicara” tanpa keterangan. Hindari juga mengecilkan diri sejak awal: “Nggak penting, sih, tapi…” mengundang orang memperlakukannya sebagai hal yang tidak penting.') },
      { id: 'contoh', title: 'Satu contoh dari awal sampai akhir', body:
        p('Misalkan kamu bekerja di bagian aplikasi sebuah rumah sakit. Sudah enam pekan kamu tidur larut. Yang terpikir pertama adalah kakakmu, karena ia pernah mendengarkanmu soal kuliah tanpa menghakimi.') +
        story('Dari ragu sampai duduk bersama', 'Contoh rangkaian. Milikmu bisa lebih cepat atau lebih berputar.',
          { at: 'Selasa', title: 'Menulis di catatan', text: '“Kak, aku lagi berat soal kerjaan. Pengin cerita, belum butuh saran.”' },
          { at: 'Rabu pagi', title: 'Dikirim', text: 'Sambil menunggu bus, tanpa dibaca ulang.', tag: 'berani sebentar', mood: 'up' },
          { at: 'Rabu siang', title: 'Belum bisa', text: '“Aduh, aku dinas sampai Jumat. Penting banget?”', mood: 'down' },
          { at: 'Rabu sore', title: 'Menjawab jujur', text: '“Nggak darurat. Sabtu pagi boleh? Tapi aku beneran pengin cerita.”' },
          { at: 'Kamis', title: 'Orang kedua', text: 'Sambil menunggu, kamu mengajak teman lama berjalan sore.', mood: 'up' },
          { at: 'Sabtu', title: 'Bercerita', text: 'Dua jam, separuhnya sambil memotong sayur.', mood: 'up' }) +
        p('Rabu siang adalah tempat banyak orang berhenti. Balasan “belum bisa” mudah terbaca sebagai “ceritamu tidak penting”. Padahal isinya hanya soal jadwal.') },
      { id: 'balasan', title: 'Menghadapi balasannya', body:
        table(['Kalau dibalas …', 'Kamu bisa …'],
          ['“Boleh, kapan?”', 'Langsung sebut hari dan jam'],
          ['“Lagi penuh, maaf.”', 'Tanyakan waktu lain, lalu hubungi orang kedua'],
          ['“Kenapa? Ada apa? Cerita sekarang!”', 'Pilih kecepatanmu: “Pelan-pelan ya, nanti malam kutelepon”'],
          ['“Ah, kamu mah kuat.”', 'Ulangi sekali: “Kali ini aku memang butuh didengar”'],
          ['Tidak dibalas sampai besok', 'Kirim ke orang lain, tanpa menafsirkan diamnya']) +
        p('Siapkan dua atau tiga nama sejak awal. Dengan begitu, satu jawaban yang mengecewakan tidak menutup seluruh jalan.') },
      { id: 'suara', title: 'Kalau mengetik pun terasa berat', body:
        p('Tidak semua orang nyaman menulis perasaannya. Ada jalan lain yang sama sahnya.') +
        ul(b('Pesan suara.') + ' Setengah menit saja. Suaramu membawa keterangan yang tidak perlu kamu jelaskan.',
          b('Ajakan berkegiatan.') + ' “Temani aku beli galon, yuk.” Bercerita sambil berjalan lebih ringan karena kalian tidak perlu bertatapan.',
          b('Kode yang disepakati.') + ' Dengan sahabat dekat, kalian bisa punya satu tanda, misalnya gambar payung, yang artinya “hari ini berat, tolong telepon”.',
          b('Lewat tulisan orang lain.') + ' Kirim satu paragraf yang terasa mirip keadaanmu, lalu tambahkan “ini aku banget akhir-akhir ini”.') +
        p('Pilih yang tenaganya sanggup kamu keluarkan hari ini. Bentuknya tidak menentukan seberapa serius ceritamu ditanggapi.') },
      { id: 'obrolan', title: 'Ketika obrolannya dimulai', body:
        p('Buka dengan hal terakhir yang terjadi. “Tadi malam aku membuka laptop lagi jam sebelas” lebih mudah diucapkan daripada ringkasan setahun. Kamu boleh membawa catatan. Kamu boleh bilang “aku belum mau bahas bagian itu”.',
          'Kalau di tengah jalan kamu merasa ceritanya terlalu besar untuk obrolan ini, itu keterangan yang berharga. Katakan, “Kayaknya aku butuh orang yang memang ahlinya,” dan minta ditemani mencarinya.') },
      { id: 'cek', title: 'Sebelum mengirim', body:
        checks('Periksa sebentar',
          'Ada satu kalimat yang benar tentang keadaanku.',
          'Aku menyebut apakah butuh didengar atau butuh pendapat.',
          'Ada tawaran waktu.',
          'Aku punya nama kedua kalau yang ini sedang tidak bisa.',
          'Aku tidak meminta maaf karena ingin bercerita.') +
        p('Pesan ini untuk hari-hari yang berat dan masih bisa menunggu balasan. Kalau kamu merasa tidak aman dengan dirimu sendiri, jangan menunggu balasan siapa pun. Telepon seseorang sampai diangkat, hubungi layanan darurat 119 (ekstensi 8 untuk kesehatan jiwa), atau datang ke IGD terdekat.',
          'Kalau tidak, salin satu kalimat sekarang ke kolom pesan. Dikirim nanti sore pun boleh. Yang penting kolomnya sudah tidak kosong.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w49-24-siapa-yang-pernah-mendengarkanmu',
    title: 'Siapa yang Pernah Mendengarkanmu Sampai Selesai?',
    excerpt: 'Ingat orang yang tidak buru-buru menasihatimu. Dari caranya, kamu bisa mengenali apa yang kamu butuhkan sekarang dan kepada siapa mencarinya.',
    tags: ['Refleksi', 'Mendengarkan'],
    lead: 'Nasihatnya mungkin sudah kamu lupakan, kalau memang ada. Yang tertinggal adalah gelas teh yang ia isi ulang tanpa memotong ceritamu.',
    sections: [
      { id: 'ingat', title: 'Panggil satu kejadian', body:
        p('Pilih satu saja. Boleh lama sekali, boleh orang yang hanya kamu temui sekali, seperti penumpang di kursi sebelah pada perjalanan malam. Ingat di mana kalian, apa yang sedang ia pegang, dan apa yang kamu ceritakan.',
          'Lalu perhatikan apa yang tidak ia lakukan. Mungkin ia tidak melihat jam. Tidak berkata “sabar ya”. Tidak menarik ceritamu ke pengalamannya sendiri. Hal-hal yang ditahan itu sering lebih berjasa daripada yang diucapkan. Tuliskan satu atau dua di antaranya sebelum lanjut, karena kamu akan memerlukannya di bagian berikut.') },
      { id: 'pertanyaan', title: 'Empat pertanyaan tentang orang itu', body:
        ol(b('Apa kalimat atau gerakan yang paling kamu ingat?'),
          b('Bagaimana badanmu sesudahnya?') + ' Lebih ringan, mengantuk, lapar, menangis?',
          b('Apakah masalahnya selesai waktu itu?'),
          b('Kenapa kamu memilihnya, atau ia yang memilihmu?')) +
        p('Pertanyaan ketiga biasanya dijawab “tidak”. Itu yang menarik. Kamu mengingat pertolongannya dengan hangat meskipun ia tidak menyelesaikan apa-apa. Simpan temuan ini untuk hari ketika kamu ragu bercerita karena “toh tidak ada gunanya”.') },
      { id: 'arti', title: 'Jawabanmu menunjukkan kebutuhanmu', body:
        p('Yang paling kamu ingat dari seseorang sering kali adalah hal yang waktu itu sedang kurang.') +
        table(['Yang kamu ingat', 'Yang mungkin kamu cari', 'Cara memintanya sekarang'],
          ['“Ia diam dan menunggu”', 'Ruang untuk berpikir', '“Aku mau cerita, dengerin aja dulu, ya.”'],
          ['“Ia bilang itu masuk akal”', 'Pengakuan', '“Menurutmu aku berlebihan nggak?”'],
          ['“Ia membawakan makan”', 'Perhatian lewat tindakan', '“Makan bareng, yuk. Aku lagi berat.”'],
          ['“Ia bertanya hal yang tepat”', 'Bantuan merapikan pikiran', '“Tanyain aku, dong. Aku bingung sendiri.”'],
          ['“Ia mengecek lagi besoknya”', 'Rasa tidak dilupakan', '“Pekan depan tanyain aku lagi, ya.”']) +
        p('Kebutuhan itu bisa berubah. Dulu kamu butuh diakui, sekarang mungkin kamu butuh orang yang mengajak makan. Tidak ada yang salah dengan meminta secara terang-terangan. Orang jarang bisa menebak, dan sering lega ketika diberi tahu.') },
      { id: 'peta', title: 'Letakkan orang-orangmu di peta', body:
        p('Sekarang tulis empat atau lima nama di sekitarmu dan letakkan mereka di sini. Tujuannya memilih, tanpa menilai siapa yang lebih baik.') +
        quad('Siapa untuk keperluan apa', 'Kotak yang ditandai adalah tempat memulai cerita berat.', ['Jarang bisa dihubungi', 'Mudah dihubungi'], ['Terasa aman', 'Belum tentu aman'],
          [['Janjian dulu', 'Kabari dari jauh hari, tetap layak ditunggu.'], ['Mulai di sini', 'Ceritakan yang berat kepadanya.'], ['Biarkan', 'Tidak perlu dipaksakan.'], ['Obrolan ringan', 'Menyenangkan untuk makan siang, simpan cerita beratnya.']]) +
        p('Kalau kotak yang ditandai kosong, jangan buru-buru menyimpulkan bahwa kamu tidak punya siapa-siapa. Bisa jadi ada orang di kotak kiri atas yang hanya perlu dikabari. Bisa juga ini saatnya memasukkan orang yang memang pekerjaannya mendengarkan, seperti konselor atau psikolog.') },
      { id: 'cermin', title: 'Kamu pernah menjadi orang itu bagi siapa?', body:
        p('Mungkin ada orang yang juga mengingatmu. Kamu barangkali tidak sadar, sebab bagi pendengar kejadian seperti itu tampak biasa: duduk, bertanya sedikit, pulang.',
          'Kalau yang terlintas justru kejadian ketika kamu memotong cerita seseorang dengan nasihat, tidak usah menghukum diri sendiri. Kirim pesan: “Waktu itu aku kebanyakan ngomong. Kalau masih mau cerita, sekarang aku dengar.” Kalimat itu jarang diterima orang, dan jarang dilupakan.') },
      { id: 'tidakada', title: 'Kalau tidak ada nama yang muncul', body:
        p('Ada yang sampai di sini dengan halaman kosong. Kamu mencoba mengingat, dan yang muncul hanya orang-orang yang buru-buru memberi nasihat atau membandingkan. Itu menyedihkan, dan masuk akal kalau kamu jadi enggan bercerita kepada siapa pun.',
          'Cobalah membalik pertanyaannya: pendengar seperti apa yang kamu harapkan ada waktu itu? Tulis tiga cirinya. Daftar itu berguna untuk mengenali orang semacam itu ketika ia lewat, dan untuk memberi tahu orang yang sudah ada di dekatmu. Sebagian dari mereka tidak pernah tahu bahwa caranya menanggapi terasa menutup pintu.',
          'Kamu juga boleh memulai dari orang yang belum mengenalmu sama sekali. Bagi sebagian orang, berbicara dengan konselor justru lebih lapang karena tidak ada riwayat bersama yang harus dijaga, dan tidak ada yang akan membahasnya di acara keluarga.') },
      { id: 'kabari', title: 'Kabari orangnya', body:
        p('Kalau orang yang kamu ingat tadi masih bisa dihubungi, tulislah kepadanya. Tidak perlu panjang.') +
        quote('“Tiba-tiba ingat waktu kamu dengerin aku di teras sampai malam. Kayaknya aku belum pernah bilang makasih. Itu nolong banget.”') +
        p('Pesan semacam ini punya dua kegunaan. Ia menghangatkan orang yang menerimanya, dan ia membuka kembali jalur yang mungkin kamu perlukan. Kalau sekarang kamu sedang berat, boleh ditambah satu kalimat: “Kapan-kapan aku pengin cerita lagi.”',
          'Kalau mengingat semua ini malah membuatmu sedih karena orangnya sudah tidak ada, biarkan sedihnya duduk sebentar. Cara mendengarkannya masih bisa kamu teruskan, dan sebaiknya kamu tidak menanggung sedih itu sendirian juga.') },
    ],
  },
];
