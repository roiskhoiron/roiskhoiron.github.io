import { p, ul, ol, b, table, vs, story, chat, checks, quote, anatomy, iceberg, hub, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w40-07-kan-kemarin-sudah-sepakat',
    title: '“Kan Kemarin Sudah Sepakat”: Membuka Catatan Satu Baris',
    excerpt: 'Dua orang merasa memegang kesepakatan yang sama, dan keduanya yakin. Jalan keluarnya dimulai dari membaca catatan lama dengan mata orang lain.',
    tags: ['Kesepakatan', 'Konflik kerja'],
    lead: 'Kalimat “kan sudah sepakat” jarang membuka percakapan yang enak. Ia terdengar seperti tuduhan, dan tubuhmu biasanya sudah menyiapkan pembelaan sebelum kalimatnya selesai kamu baca.',
    sections: [
      { id: 'dugaan', title: 'Dugaan pertama selalu datang cepat', body:
        p('Ambil contoh jasa cuci pakaian yang mulai memakai aplikasi. Kamu mengerjakan fitur jemput cucian. Kemarin di rapat kamu bilang fiturnya selesai. Malam ini rekanmu menulis, “Tombol jemputnya mana? Pelanggan sudah kukabari. Kan kemarin sudah sepakat.”',
          'Pikiranmu langsung punya jawaban: ia tidak mendengarkan. Fitur harus diuji dulu, semua orang tahu itu. Pemasangan versi baru dilakukan hari Kamis, semua orang tahu itu juga. Kalau ia sudah berjanji ke pelanggan, itu urusannya.',
          'Dugaan itu terasa seperti kesimpulan karena datang bersama rasa yakin. Padahal ia baru tebakan pertama, dan tebakan pertama tentang orang lain hampir selalu berpihak kepada diri sendiri.') },
      { id: 'catatan', title: 'Lalu kamu mencari bukti', body:
        p('Kamu membuka catatan rapat untuk menyalin kalimat yang akan memenangkan perdebatan. Isinya satu baris.') +
        quote('Jemput cucian: selesai.') +
        p('Cobalah membacanya dengan hanya memakai apa yang tertulis. Tidak ada kata “belum diuji”. Tidak ada “Kamis”. Semua keterangan yang membuatmu yakin tadi berada di tempat lain, yaitu di kepalamu.') +
        iceberg('Catatan rapat itu', 'Bagian bawah terasa tertulis karena kamu mengingatnya.', '“Jemput cucian: selesai”',
          'Kodenya baru digabungkan', 'Pengujian dimulai besok', 'Versi baru dipasang hari Kamis', 'Pelanggan jangan dikabari dulu') +
        p('Di sinilah kejadiannya berbalik. Kalau kamu menjadi rekanmu dan membaca baris itu, kamu juga akan mengabari pelanggan.') },
      { id: 'ingatan', title: 'Mengapa kamu yakin sudah mengatakannya', body:
        p('Ketika mengucapkan “selesai”, kamu mendengar kalimat yang utuh. Di dalam kepalamu ada lanjutannya: selesai ditulis, tinggal diuji, terbit Kamis. Setelah sehari berlalu, bagian yang terucap dan bagian yang cuma terpikir mudah tercampur. Kamu mengingat maksudmu, lalu menganggapnya sebagai ucapanmu.',
          'Hal yang sama terjadi pada rekanmu, dari arah sebaliknya. Ia mengingat kesimpulan yang ia tarik, lalu menganggapnya sebagai kalimatmu. Akibatnya, dua orang bisa bertengkar tentang rapat yang sama dengan jujur sepenuhnya.',
          'Itu sebabnya catatan yang ditulis saat kejadian lebih berguna daripada ingatan siapa pun. Dan itu pula sebabnya catatan yang terlalu pendek hanya memindahkan masalahnya ke lembar kertas.') },
      { id: 'balik', title: 'Mengubah sasaran rasa kesal', body:
        p('Kamu boleh tetap kesal. Pelanggan sudah telanjur menunggu, malammu terganggu, dan besok ada permintaan maaf yang harus disampaikan. Yang berubah adalah ke mana rasa kesal itu diarahkan.') +
        vs('Arah yang bisa kamu pilih', 'Ke orangnya', 'Ke kalimatnya',
          ['“Kamu tidak menyimak.”', '“Catatannya memang tidak menyebut Kamis.”'],
          ['Rekanmu membela diri', 'Rekanmu ikut melihat kertasnya'],
          ['Pekan depan terulang', 'Baris catatannya bertambah satu kalimat']) +
        p('Mengarahkan rasa kesal ke kalimat tidak membuat semua kesalahan pindah kepadamu. Rekanmu mungkin juga bisa bertanya sebelum mengabari pelanggan. Namun kalimat adalah benda yang bisa kalian perbaiki berdua malam ini. Sifat orang tidak.') +
        p('Ada satu cara sederhana untuk memeriksa arahmu. Baca lagi pesan yang hendak kamu kirim, lalu hitung berapa kali kata “kamu” muncul. Kalau hampir setiap kalimat memuatnya, sasaranmu masih orangnya. Ganti sebagian dengan “catatannya”, “kabarnya”, atau “jadwalnya”, dan lihat bagaimana nada seluruh pesan berubah tanpa kehilangan satu pun fakta.') },
      { id: 'pelanggan', title: 'Pelanggannya tidak ikut rapat', body:
        p('Sambil kalian membereskan arti kata, ada pihak ketiga yang menunggu cuciannya dijemput. Dahulukan ia. Kabari bahwa penjemputan lewat aplikasi belum tersedia, lalu tawarkan jalan yang ada hari ini, misalnya menelepon atau mengirim pesan.',
          'Jangan menceritakan kerumitan di dalam tim. Kalimat “ada salah komunikasi antara bagian teknis dan bagian produk” tidak membantunya mencuci baju. “Maaf, kabar kami terlalu cepat. Malam ini kami jemput seperti biasa kalau Ibu membalas pesan ini” jauh lebih menolong.') },
      { id: 'sesudah', title: 'Yang dibawa pulang dari kejadian ini', body:
        p('Setelah semuanya reda, tambahkan keterangan yang tadi hanya ada di kepalamu ke tempat yang bisa dibaca orang. Cukup dua hal: fitur diuji dulu, dan versi baru dipasang hari Kamis. Kalau rekanmu baru bergabung dua bulan, besar kemungkinan belum pernah ada yang memberitahunya.',
          'Lalu ubah cara menulis catatan. Untuk setiap kesepakatan yang akan diteruskan ke luar tim, tulis keadaannya dan siapa yang boleh bergerak. Tambahan satu kalimat sudah cukup untuk membuat catatan itu bisa berdiri sendiri.',
          'Tidak semua “kan sudah sepakat” berakhir seperti ini. Sesekali catatannya memang jelas dan orangnya memang terlewat. Kalau begitu, tunjukkan barisnya dengan tenang. Membuka catatan lebih dulu tetap menguntungkanmu, sebab kamu berbicara dengan bukti dan tidak lagi dengan dugaan.') +
        p('Kalau kalian sempat, baca ulang dua atau tiga catatan lain dari bulan yang sama. Cari baris yang hanya bisa dimengerti oleh orang yang hadir. Biasanya ada beberapa, dan salah satunya mungkin sedang menunggu giliran untuk menjadi pesan malam berikutnya. Membetulkannya sekarang hanya butuh beberapa menit.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w40-08-jari-di-atas-tombol-kirim',
    title: 'Jarimu Berhenti Tepat di Atas Tombol Kirim',
    excerpt: 'Balasan panjang sudah siap, buktinya tinggal ditempel. Lalu catatan lama itu ternyata tidak mendukungmu. Apa yang terjadi dan apa langkah berikutnya?',
    tags: ['Konflik kerja', 'Pesan tertulis'],
    lead: 'Balasanmu sudah empat paragraf. Nadanya sopan, urutannya rapi, dan setiap kalimat menunjukkan bahwa kamu benar. Tinggal satu hal: menempelkan kutipan dari catatan rapat sebagai penutup.',
    sections: [
      { id: 'saat', title: 'Saat yang mudah dikenali', body:
        p('Misalkan kamu mengurus aplikasi tiket bus. Rekan di loket menulis bahwa penumpang protes karena belum bisa memilih kursi, padahal “kemarin sudah sepakat”. Menurutmu pilihan kursi baru tersedia untuk satu rute. Kamu ingat betul pernah menjelaskannya.',
          'Kamu membuka catatan. Kamu menggulir, mencari kata “satu rute”. Yang kamu temukan: “Pilih kursi sudah bisa dipakai.” Kamu menggulir lagi, berharap ada baris lain. Tidak ada.',
          'Ada jeda yang aneh di sini. Sebagian dirimu ingin menutup catatan itu dan tetap mengirim balasannya. Sebagian lagi mulai membaca ulang pesan rekan loket dan mendapati bahwa kalimatnya wajar.') +
        p('Jeda itu berharga, walaupun rasanya tidak nyaman. Beberapa detik lalu kamu mencari kemenangan, dan sekarang kamu memegang keterangan baru. Keterangan itu tidak memihak siapa pun. Ia hanya menunjukkan bahwa penjelasan yang kamu ingat memang pernah ada, kemungkinan besar diucapkan, dan tidak ikut tertulis.') },
      { id: 'balasan', title: 'Apa yang sebenarnya sedang kamu tulis', body:
        p('Balasan panjang biasanya lahir karena kamu merasa disalahkan. Isinya tampak seperti penjelasan, tetapi pembacanya merasakan sesuatu yang lain. Coba uji dengan menghitung: berapa kalimat yang menolong penumpang di loket, dan berapa kalimat yang menolong nama baikmu?') +
        table(['Kalimat di drafmu', 'Untuk siapa'],
          ['“Seperti yang sudah kusampaikan di rapat…”', 'Untukmu'],
          ['“Fitur ini memang dirancang bertahap.”', 'Untukmu'],
          ['“Rute lain dijadwalkan menyusul.”', 'Setengah untuk loket'],
          ['“Untuk rute lain, kursinya masih diatur di loket.”', 'Untuk penumpang']) +
        p('Sering kali hanya satu kalimat yang benar-benar diperlukan, dan ia terkubur di paragraf keempat. Itu kabar baik, karena balasanmu bisa menjadi jauh lebih pendek.') },
      { id: 'tanda', title: 'Tanda bahwa kamu sedang membela diri', body:
        ul('Kamu mengetik lebih cepat daripada biasanya.',
          'Ada kata “jelas”, “seharusnya”, atau “seperti yang sudah”.',
          'Kamu mencari catatan untuk membuktikan, dan belum untuk mengetahui.',
          'Kamu membayangkan orang ketiga yang ikut membaca dan memihakmu.',
          'Kamu sudah menulis kapan kejadiannya, tetapi belum menulis apa yang harus dilakukan sekarang.') +
        p('Tidak satu pun dari tanda itu membuatmu orang yang buruk. Mereka hanya memberi tahu bahwa keadaanmu saat ini kurang cocok untuk menekan tombol kirim.') +
        p('Kalau kamu mengenali tiga atau lebih, bangunlah dari kursi sebentar. Ambil minum, lihat ke luar jendela, lalu kembali. Jarak dua menit sering cukup untuk membuatmu membaca drafmu sendiri sebagai orang yang menerimanya, dan paragraf yang tadi terasa penting mendadak terlihat bisa dibuang.') },
      { id: 'menit', title: 'Sepuluh menit berikutnya', body:
        story('Dari draf ke balasan', 'Loket butuh jawaban cepat, jadi bagian menolong didahulukan.',
          { at: 'Menit 0–1', title: 'Pindahkan drafnya', text: 'Potong dari kolom balasan, simpan di catatan pribadi.' },
          { at: 'Menit 1–3', title: 'Kirim yang menolong', text: '“Untuk rute lain, kursinya masih diatur loket ya.”', tag: 'loket bisa kerja', mood: 'up' },
          { at: 'Menit 3–6', title: 'Baca ulang catatannya', text: 'Pura-pura kamu bekerja di loket dan tidak hadir.' },
          { at: 'Menit 6–8', title: 'Akui kalimatnya', text: '“Catatannya memang tidak menyebut baru satu rute.”', mood: 'up' },
          { at: 'Menit 8–10', title: 'Betulkan sumbernya', text: 'Tambahkan “baru rute pertama” di catatan itu.', mood: 'up' }) +
        p('Urutan ini sengaja menaruh pengakuan setelah pertolongan. Rekan yang sedang menghadapi penumpang belum punya ruang untuk membahas siapa menulis apa.') +
        p('Langkah keenam yang tidak tertulis di sana adalah berhenti. Setelah catatannya dibetulkan, kamu tidak perlu mengirim ringkasan kejadian ke grup besar. Loket sudah tahu harus berbuat apa, penumpang sudah dilayani, dan sumber salah pahamnya sudah tidak ada.') },
      { id: 'terkirim', title: 'Kalau drafnya sudah telanjur terkirim', body:
        p('Terjadi juga, dan masih bisa dibetulkan. Jangan menghapus pesannya diam-diam, karena rekanmu mungkin sudah membacanya. Kirim susulan yang pendek.') +
        chat('Susulan setelah pesan yang terlalu keras', 'Dua kalimat cukup. Penjelasan ketiga biasanya membuka perdebatan baru.',
          { who: 'Rekan loket', text: 'Panjang amat. Jadi salahku?' },
          { who: 'Kamu', text: 'Tidak. Barusan kubuka catatannya, dan di situ memang tertulis sudah bisa dipakai. Kalimatku yang kurang.', me: true },
          { who: 'Kamu', text: 'Sudah kubetulkan. Untuk rute lain, kursinya masih diatur di loket.', me: true }) +
        p('Koreksi seperti ini punya hasil samping yang menyenangkan. Pada kejadian berikutnya, rekan loket akan lebih cepat bertanya karena tahu pertanyaannya tidak akan dibalas dengan empat paragraf.') },
      { id: 'draf', title: 'Nasib draf yang tidak jadi dikirim', body:
        p('Simpan sampai besok, lalu baca sekali. Biasanya ada satu hal berharga di dalamnya, misalnya bahwa pemasangan fitur per rute memang belum pernah diumumkan. Angkat hal itu menjadi catatan tersendiri, tanpa nada membela diri, lalu hapus sisanya.',
          'Kalau setelah dibaca besok pagi kamu masih merasa ada yang perlu dibicarakan, bicarakan langsung. Hal yang masih penting setelah tidur semalam layak mendapat percakapan, dan percakapan hampir selalu lebih ramah daripada paragraf keempat.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w40-09-semua-orang-tahu-artinya-aku-tahu',
    title: '“Semua Orang Tahu” Sering Berarti “Aku Tahu”',
    excerpt: 'Pengetahuan yang sudah lama kita miliki terasa seperti milik umum. Cara kerjanya, akibatnya bagi orang baru, dan uji sederhana dengan menyebut nama.',
    tags: ['Pengetahuan tim', 'Orang baru'],
    lead: 'Ada kalimat yang terdengar seperti fakta tentang orang banyak, padahal isinya cuma tentang satu orang. “Semua orang tahu” termasuk yang paling sering kita ucapkan tanpa memeriksanya.',
    sections: [
      { id: 'uji', title: 'Uji dengan menyebut nama', body:
        p('Bayangkan warung makan yang ramai. Pegawai lama berkata, “Semua orang tahu kalau galon kosong ditaruh di belakang.” Pegawai yang baru masuk tiga hari menaruhnya di samping kasir, dan kena tegur.',
          'Sekarang jalankan satu uji. Ganti “semua orang” dengan daftar nama, lalu untuk setiap nama jawab: siapa yang memberi tahu, kapan, dan di mana tertulisnya. Untuk pegawai lama, jawabannya “aku melihat sendiri dua tahun lalu”. Untuk pegawai baru, kolomnya kosong.',
          `${b('Kalau ada satu nama yang kolomnya kosong, kalimat “semua orang tahu” sudah tidak benar.')} Dan nama yang kosong hampir selalu milik orang yang paling baru datang.`) },
      { id: 'lupa', title: 'Kita lupa pernah tidak tahu', body:
        p('Pengetahuan yang dipakai setiap hari kehilangan tanggal lahirnya. Kamu tidak ingat kapan pertama kali belajar bahwa versi baru dipasang hari Kamis. Rasanya sudah selalu begitu, seperti arah matahari terbit.',
          'Para peneliti punya nama untuk kecenderungan ini: kutukan pengetahuan. Setelah mengetahui sesuatu, orang kesulitan membayangkan seperti apa rasanya belum tahu. Guru yang mahir bisa melompati langkah yang baginya terlalu jelas, dan muridnya mengira diri mereka yang lambat.',
          'Itu sebabnya nasihat “ingatlah bahwa orang lain belum tentu tahu” sulit dijalankan. Kamu tidak bisa mengingat sesuatu yang tidak terasa hilang. Yang bisa kamu lakukan adalah memasang pemeriksaan dari luar, misalnya uji nama tadi.') },
      { id: 'aturan', title: 'Aturan yang dilanggar tanpa rasa melanggar', body:
        p('Akibat paling nyata muncul pada aturan. Orang yang melanggar aturan tertulis biasanya tahu ia sedang melanggar. Orang yang melanggar aturan tak tertulis merasa sedang bekerja dengan baik.') +
        vs('Aturan yang sama, dua keadaan', 'Hanya di kepala', 'Tertulis dan ditunjukkan',
          ['Orang baru tahu setelah ditegur', 'Orang baru tahu di hari pertama'],
          ['Tegurannya terasa pribadi', 'Yang dibahas adalah aturannya'],
          ['Alasannya sudah tidak ada yang ingat', 'Alasannya bisa dipertanyakan']) +
        p('Baris terakhir sering terlewat. Aturan yang ditulis lebih mudah diperbaiki, karena orang bisa bertanya mengapa galon harus di belakang. Mungkin dulu karena ada rak yang sekarang sudah dipindah. Selama aturan itu hanya hidup di kepala, tidak ada yang bisa memeriksanya.') +
        p('Rasa pribadi dalam baris kedua patut diperhatikan. Orang baru yang ditegur karena galon tidak hanya belajar tentang galon. Ia belajar bahwa di tempat ini ada jebakan yang tidak akan diberitahukan kepadanya. Sejak itu ia bekerja lebih pelan dan lebih banyak diam, dan pegawai lama mungkin membacanya sebagai kurang berinisiatif.') },
      { id: 'lain', title: 'Contoh di tempat yang jauh dari warung', body:
        p('Seorang pendaki yang hafal jalur berkata, “Dari pos dua tinggal ikuti jalur besar.” Baginya itu lengkap. Pendaki yang baru pertama kali datang tiba di pos dua dan melihat dua jalur yang sama besarnya. Pendaki lama sudah tidak melihat yang satunya, karena ia tidak pernah memakainya.',
          'Di sebuah kantor, “kirim ke bagian keuangan” terdengar sejelas itu juga, sampai orang baru mendapati ada tiga orang di sana dan hanya satu yang mengurus penggantian biaya. Di perpustakaan, “kembalikan ke rak” masuk akal bagi petugas, sedangkan pengunjung melihat rak pengembalian dan rak asal buku.',
          'Polanya sama: petunjuk ditulis dari ujung perjalanan oleh orang yang sudah sampai. Yang hilang adalah persimpangan yang tidak lagi terasa sebagai persimpangan.') },
      { id: 'cara', title: 'Memindahkannya keluar dari kepala', body:
        p('Kamu tidak perlu menulis buku panduan. Tiga kebiasaan ini sudah menangkap sebagian besar.') +
        ol('Setiap kali kamu hendak berkata “kan sudah jelas”, berhenti dan tanyakan di mana tertulisnya. Kalau tidak ada, tulis satu baris saat itu juga.',
          'Minta orang yang paling baru mencatat setiap hal yang membuatnya bingung selama dua pekan pertama. Matanya masih bisa melihat persimpangan yang sudah hilang dari pandanganmu.',
          'Kalau ada yang tersandung, perbaiki tempatnya dulu, baru bicarakan kejadiannya.') +
        p('Kebiasaan kedua punya tanggal kedaluwarsa. Setelah beberapa bulan, orang baru itu pun akan berkata “semua orang tahu”.') },
      { id: 'batas', title: 'Saat kalimat itu boleh dipakai', body:
        p('Ada pengetahuan yang memang wajar dianggap milik bersama. Kamu tidak perlu menulis di dinding warung bahwa piring harus dicuci. Menjelaskan hal yang benar-benar diketahui semua orang justru melelahkan, dan bisa terasa merendahkan.',
          'Garis pemisahnya bisa dicari dengan bertanya: “Apakah orang dari tempat kerja lain akan menebak hal yang sama?” Mencuci piring, ya. Galon di belakang, tidak. Fitur perlu diuji, kemungkinan besar ya. Dipasang setiap Kamis, jelas tidak, karena tempat lain bisa memakai hari Selasa atau setiap hari.',
          'Semakin khas kebiasaan itu bagi tempatmu, semakin besar peluangnya menjadi “aku tahu” yang menyamar. Mulailah mencatat dari sana.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w40-10-dia-yang-tidak-menyimak',
    title: 'Mitos: Dia Saja yang Tidak Mendengarkan',
    excerpt: 'Ketika hasilnya melenceng dari maksudmu, telinga orang lain menjadi tersangka pertama. Sering kali ia mendengar dengan baik dan menafsirkan secara wajar.',
    tags: ['Komunikasi tim', 'Empati kerja'],
    lead: 'Tuduhan “tidak menyimak” punya daya tarik yang kuat. Ia menjelaskan semuanya, tidak menuntut apa pun darimu, dan sulit dibantah oleh orang yang dituduh.',
    sections: [
      { id: 'menarik', title: 'Mengapa penjelasan ini laku', body:
        p('Kamu tahu apa yang kamu maksud. Bagimu, kalimat dan maksudnya terasa sebagai satu benda. Ketika orang bertindak berbeda, satu-satunya bagian yang tampak rusak adalah penerimanya.',
          'Selain itu, sesekali tuduhannya memang benar. Orang membaca pesan sambil berjalan, atau rapat sambil membalas obrolan lain. Satu dua kejadian seperti itu cukup untuk membuat penjelasan ini tersedia setiap saat, termasuk ketika tidak cocok.',
          'Ada juga kenyamanan kecil di dalamnya. Kalau masalahnya ada di telinga orang, kamu tidak perlu mengubah apa pun selain mengulang lebih keras.') +
        p('Coba ingat kapan terakhir kali kamu yang berada di posisi tertuduh. Barangkali kamu merasa sudah menyimak, sudah bekerja sesuai yang diminta, lalu dianggap lalai. Rasa heran yang kamu alami waktu itu sama persis dengan yang sedang dialami orang di hadapanmu sekarang.') },
      { id: 'wajar', title: 'Kemungkinan lain: ia menyimak dan menafsirkan', body:
        p('Seorang apoteker menulis di grup, “Obat batuk anak sudah masuk.” Petugas gudang memahami bahwa kardusnya sudah diterima. Petugas depan memahami bahwa obatnya sudah boleh dijual, jadi ia mengiyakan pelanggan yang menelepon. Ternyata kardus itu belum dicocokkan dengan faktur dan belum punya harga.',
          'Petugas depan mendengar setiap kata dengan benar. Ia lalu memberi arti yang paling berguna bagi pekerjaannya. Sepanjang hari pertanyaan yang ia terima adalah “ada obatnya?”, maka “sudah masuk” ia tangkap sebagai “ada”.') +
        vs('Dua tuduhan untuk kejadian yang sama', 'Tuduhan', 'Yang mungkin terjadi',
          ['“Tidak menyimak”', 'Menyimak, lalu mengartikan menurut pekerjaannya'],
          ['“Asal janji”', 'Berjanji berdasarkan kabar yang ia terima'],
          ['“Harusnya tanya dulu”', 'Tidak merasa ada yang perlu ditanya']) },
      { id: 'harga', title: 'Harga yang dibayar oleh tuduhan', body:
        p('Pertama, penyebabnya tetap tinggal. Kamu menegur petugas depan, ia minta maaf, dan besok apoteker kembali menulis “sudah masuk”. Orang yang ditegur sekarang lebih gugup, tetapi kalimatnya tidak berubah.',
          'Kedua, orang belajar menutupi. Setelah dianggap tidak menyimak, petugas depan akan menghindari pertanyaan yang membuatnya tampak lalai. Ia menebak, dan berharap tebakannya benar. Kejadian berikutnya justru lebih sulit terlihat.',
          'Ketiga, kamu kehilangan guru yang bagus. Orang yang salah menafsirkan kalimatmu sedang memperlihatkan bagaimana kalimat itu terdengar dari luar. Keterangan semacam itu tidak bisa kamu peroleh dengan membaca ulang tulisanmu sendiri.') +
        p('Ketiganya jarang terlihat pada hari kejadian. Yang terlihat hanyalah teguran yang tampak berhasil, karena orangnya meminta maaf dan suasana kembali tenang. Kalau dua pekan kemudian kejadian serupa muncul dengan orang yang berbeda, itu petunjuk kuat bahwa yang perlu diperbaiki sejak awal adalah kalimatnya.') },
      { id: 'periksa', title: 'Memeriksa kalimat sebelum telinga', body:
        p('Sebelum menyimpulkan apa pun, jalankan pemeriksaan pendek ini. Kerjakan berurutan dan berhenti begitu kamu menemukan jawabannya.') +
        ol(`${b('Salin kalimatmu persis.')} Jangan memakai versi yang kamu ingat.`,
          `${b('Tanyakan apa pekerjaan pembacanya.')} Apa yang sedang ia tunggu dari kabar itu?`,
          `${b('Cari arti yang wajar menurut pekerjaannya.')} Kalau ada satu saja arti lain yang masuk akal, kalimatmu memang terbuka.`,
          `${b('Baru periksa perhatiannya.')} Kalau kalimatnya hanya punya satu arti dan ia tetap keliru, kamu boleh menduga ia terlewat.`) +
        p('Untuk obat batuk tadi, pemeriksaan berhenti di langkah ketiga. Perbaikannya pun terlihat: “Obat batuk anak sudah diterima, bisa dijual setelah jam dua.”') },
      { id: 'ulang', title: 'Kalau orang yang sama terus keliru', body:
        p('Mungkin kamu berpikir, “Tapi ia sudah empat kali begini.” Baiklah, kumpulkan keempatnya dan cari persamaannya. Sering kali polanya ada pada jenis kabar, misalnya semua kejadian menyangkut kata “masuk” atau semuanya disampaikan lewat pesan yang menyebut lima hal sekaligus.',
          'Kalau polanya ada pada saluran, ganti salurannya. Kabar yang mengubah pekerjaan orang jangan diselipkan di tengah obrolan panjang. Kalau polanya memang ada pada perhatian, bicarakan berdua dengan contoh yang jelas, dan tanyakan apa yang membuatnya sulit mengikuti. Beban kerja yang terlalu padat sering terlihat dari luar sebagai kurang perhatian.') },
      { id: 'benar', title: 'Kapan tuduhannya tepat', body:
        p('Ada kalanya kalimatnya terang, artinya satu, dan orangnya memang tidak membaca. “Obat ini jangan dijual sebelum jam dua” tidak punya tafsir lain. Kalau tetap terjual jam sebelas, perhatiannya memang perlu dibahas.',
          'Bedanya, sekarang kamu sampai ke sana lewat pemeriksaan. Kamu bisa menunjukkan kalimatnya, menyebut akibatnya, dan bertanya apa yang terjadi. Percakapan seperti itu jauh lebih mudah diterima daripada “kamu tidak pernah mendengarkan”, dan peluangnya untuk mengubah sesuatu juga lebih besar.',
          'Urutannya yang perlu dijaga: periksa kalimatmu dulu, karena itu bagian yang sepenuhnya bisa kamu perbaiki sendiri.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w40-11-lima-langkah-sebelum-membela-diri',
    title: 'Lima Langkah Sebelum Mengirim Pesan Pembelaan',
    excerpt: 'Prosedur pendek untuk saat ada yang menulis “kan sudah sepakat” dan kamu merasa tidak. Dikerjakan pada satu contoh penuh, dari draf sampai balasan akhir.',
    tags: ['Pesan tertulis', 'Konflik kerja'],
    lead: 'Kamu boleh menulis pembelaan. Tulis saja sepanjang yang kamu mau. Latihan ini hanya mengatur apa yang terjadi di antara menulisnya dan mengirimnya.',
    sections: [
      { id: 'kasus', title: 'Kasus yang kita kerjakan', body:
        p('Kamu merawat aplikasi untuk usaha kurir. Dua hari lalu kamu menulis di grup, “Ongkir baru sudah kupasang.” Pagi ini koordinator kurir mengirim pesan: “Kenapa pelanggan masih kena tarif lama? Kan sudah sepakat berlaku.”',
          'Menurutmu tidak ada kesepakatan seperti itu. Tarif baru baru dipasang di lingkungan uji, dan tanggal berlakunya menunggu keputusan pemilik. Sekarang jalankan kelima langkahnya.') },
      { id: 'satu', title: 'Langkah 1 dan 2: tulis, lalu buka aslinya', body:
        p(`${b('Tulis balasanmu di tempat yang tidak punya tombol kirim.')} Aplikasi catatan sudah cukup. Dengan begitu tekanan untuk menjawab berkurang tanpa risiko salah pencet.`) +
        quote('“Aku tidak pernah bilang tarifnya berlaku. Itu masih di lingkungan uji dan semua juga tahu tanggalnya belum diputuskan. Tolong lain kali dicek dulu sebelum bilang ke kurir.”') +
        p(`${b('Buka pesan aslinya.')} Buka yang asli, karena ingatanmu tentang pesan itu sudah tercampur dengan maksudmu. Salin kalimatnya apa adanya: “Ongkir baru sudah kupasang.” Lihat juga pesan sebelum dan sesudahnya. Dalam kasus ini, koordinator membalas “mantap, makasih” dan tidak ada yang menanggapi.`) +
        p('Kalau pesan aslinya ternyata disampaikan lisan dan tidak ada catatannya, tulis dua versi: yang kamu ingat dan yang kemungkinan ia dengar. Perlakukan keduanya setara. Tanpa catatan, ingatanmu tidak lebih kuat daripada ingatannya, dan mengakui hal itu di awal percakapan akan membuat semuanya lebih mudah.') },
      { id: 'tiga', title: 'Langkah 3: baca tanpa isi kepalamu', body:
        p('Ini bagian yang paling menentukan. Coret semua keterangan yang hanya kamu yang tahu, lalu lihat apa yang tersisa untuk koordinator.') +
        table(['Yang kamu tahu', 'Apakah ada di pesan?'],
          ['Dipasang di lingkungan uji', 'Tidak'],
          ['Tanggal berlaku belum diputuskan', 'Tidak'],
          ['Pelanggan masih memakai tarif lama', 'Tidak'],
          ['Ongkir baru sudah dipasang', 'Ya']) +
        p('Setelah dicoret, koordinator memegang satu kalimat: ongkir baru sudah dipasang. Bagi orang yang setiap hari mengurus pengiriman, “dipasang” berarti berlaku. Apakah tafsir itu masuk akal? Ya.',
          'Kalau kamu sulit membayangkan posisinya, minta tolong orang yang tidak terlibat. Tunjukkan kalimatnya saja dan tanyakan apa artinya. Jangan menceritakan duduk perkaranya dulu, karena ceritamu akan ikut membentuk jawabannya.') +
        p('Perhatikan juga balasan “mantap, makasih” tadi. Kegembiraannya terlalu besar untuk kabar tentang lingkungan uji. Kalau waktu itu kamu sempat membalas “belum untuk pelanggan ya”, pagi ini tidak akan ada pesan apa pun. Catat hal itu sebagai pelajaran untukmu sendiri, dan jangan memasukkannya ke dalam balasan.') },
      { id: 'empat', title: 'Langkah 4 dan 5: akui kalimatnya, lalu jelaskan', body:
        p('Karena tafsirnya masuk akal, awali dengan pengakuan yang tepat ukurannya. Kamu mengakui kalimatnya bisa dibaca begitu. Kamu tidak perlu mengakui kesalahan yang tidak kamu lakukan. Sesudahnya sebutkan keadaan sebenarnya dan langkah berikutnya.') +
        anatomy('Balasan yang akhirnya dikirim', 'Empat potong. Tidak ada kalimat yang perlu ditarik besok pagi.',
          ['Kalimatku memang bisa dibaca seolah sudah berlaku.', 'Pengakuan sebatas kalimatnya.'],
          ['Tarif baru masih di tempat uji, jadi pelanggan tetap kena tarif lama.', 'Keadaan sebenarnya, tanpa menyalahkan.'],
          ['Tolong kurir pakai tarif lama dulu hari ini.', 'Yang bisa dikerjakan sekarang.'],
          ['Tanggal berlakunya kutanyakan ke pemilik siang ini, hasilnya kutulis di sini.', 'Langkah berikutnya, dengan waktu.']) +
        p('Bandingkan dengan draf pertama. Faktanya sama. Yang hilang adalah “semua juga tahu” dan nasihat di ujungnya, dua bagian yang akan mengundang balasan panjang.') +
        p('Setelah terkirim, tepati potong terakhirnya. Kalau siang itu pemilik belum menjawab, tetap tulis kabarnya: “Pemilik belum menjawab, kutanya lagi besok pagi.” Balasan yang rapi kehilangan gunanya kalau janji pertamanya langsung meleset.') },
      { id: 'tidak', title: 'Kalau tafsirnya ternyata tidak masuk akal', body:
        p('Langkah ketiga kadang memberi hasil lain. Misalnya pesan aslimu berbunyi, “Ongkir baru sudah kupasang di tempat uji, belum berlaku untuk pelanggan.” Kalau begitu, kamu tidak perlu berpura-pura mengakui apa pun. Kutip kalimatnya dan langsung ke keadaan sekarang: “Di pesan Selasa kutulis belum berlaku. Tarif lama masih dipakai ya.”',
          'Tanpa nada menang, kutipan seperti itu sudah cukup. Orang yang terlewat membaca biasanya langsung sadar sendiri, dan ia akan berterima kasih karena tidak dipermalukan di depan grup.') },
      { id: 'daftar', title: 'Daftar yang bisa ditempel', body:
        checks('Sebelum menekan kirim',
          'Drafku ada di luar kolom balasan.',
          'Aku sudah membuka pesan aslinya hari ini.',
          'Aku membacanya tanpa keterangan yang hanya ada di kepalaku.',
          'Kalimat pertamaku mengakui tafsir yang masuk akal.',
          'Ada satu hal yang bisa langsung ia kerjakan.',
          'Tidak ada “semua juga tahu” dan “lain kali”.') +
        p('Seluruhnya butuh kira-kira lima sampai sepuluh menit. Kalau ada pelanggan yang sedang dirugikan saat itu juga, balik urutannya: kirim petunjuk yang bisa dijalankan lebih dulu, lalu kerjakan langkah-langkah ini untuk pesan kedua.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w40-12-aturan-yang-ketahuan-setelah-dilanggar',
    title: 'Aturan yang Baru Kamu Tahu Setelah Melanggarnya',
    excerpt: 'Setiap tim punya kebiasaan yang tidak pernah ditulis. Ajakan mengingat aturan yang pernah menyandungmu dan memeriksa apakah orang berikutnya masih kena.',
    tags: ['Refleksi', 'Orang baru'],
    lead: 'Mungkin soal kursi yang ternyata “milik” seseorang. Mungkin soal orang yang harus diberi tahu lebih dulu. Kamu baru tahu aturannya ada ketika wajah di sekitarmu berubah.',
    sections: [
      { id: 'ingat', title: 'Kembali ke hari pertama tersandung', body:
        p('Ingatlah satu aturan di tempat kerjamu yang tidak pernah diberitahukan, dan baru kamu ketahui setelah melanggarnya. Tulis dengan bahasa sederhana, seolah untuk orang yang akan masuk besok.',
          'Contohnya bisa seperti ini: jangan mengubah data harga pada hari Senin pagi, karena toko-toko sedang mencetak label. Atau: kalau kepala gudang membalas “oke” tanpa titik, artinya ia belum setuju. Atau: surat ke dinas harus lewat satu orang tertentu, walaupun alamatnya terbuka untuk umum.',
          'Kalau tidak ada yang muncul, kemungkinannya ada dua. Tempatmu memang rajin menuliskan aturan, atau kamu sudah terlalu lama di sana sampai lupa pernah tersandung.') +
        p('Pancingannya bisa dari bulan pertamamu. Apa yang waktu itu membuatmu heran? Pertanyaan apa yang kamu telan karena takut tampak bodoh? Kalimat apa yang dimulai dengan “lain kali”? Biasanya salah satu dari ketiganya mengantar ke kejadian yang kamu cari.') },
      { id: 'jenis', title: 'Empat jenis aturan yang jarang ditulis', body:
        hub('Tempat aturan bersembunyi', 'Telusuri satu per satu. Hampir setiap tim punya isi di keempatnya.', 'Aturan tak tertulis', 'Semua patuh, tidak ada yang mencatat',
          ['Waktu', 'Hari pemasangan versi, jam yang tidak boleh diganggu.'],
          ['Orang', 'Siapa yang harus tahu lebih dulu.'],
          ['Bahasa', 'Arti “segera” atau “nanti” yang sebenarnya.'],
          ['Benda', 'Berkas, ruangan, atau alat yang tidak boleh disentuh.']) +
        p('Jenis “orang” biasanya paling menyakitkan kalau dilanggar, karena kesalahannya terasa seperti tidak menghormati. Padahal orang baru tidak mungkin menebak bahwa bendahara harus tahu sebelum ketua.') },
      { id: 'tanya', title: 'Pertanyaan tentang kejadianmu', body:
        ul(`${b('Bagaimana kamu diberi tahu?')} Ada yang mendatangi dengan ramah, ada yang menyindir di grup, ada yang diam lalu kamu menyimpulkan sendiri. Cara itu menentukan apakah setelahnya kamu lebih banyak bertanya atau lebih banyak menebak.`,
          `${b('Apakah ada yang menjelaskan alasannya?')} Aturan yang disertai alasan mudah diingat dan mudah diterapkan ke keadaan baru. Tanpa alasan, kamu hanya hafal larangannya.`,
          `${b('Apakah aturannya ditulis setelah itu?')} Kalau tidak, siapa yang seharusnya menulis? Jawaban jujurnya sering kali: kamu, karena kamu yang masih ingat.`,
          `${b('Siapa orang baru sesudahmu?')} Apakah ia tersandung di tempat yang sama? Apakah kamu termasuk yang sempat memperingatkannya?`) },
      { id: 'posisi', title: 'Sekarang lihat dari sisi seberang', body:
        p('Kemungkinan besar kamu sudah menjadi orang lama bagi seseorang. Ada hal yang kamu anggap wajar dan ia belum tahu. Pertanyaannya, aturan mana yang paling mendesak untuk dikeluarkan dari kepalamu? Peta ini bisa menolong memilih.') +
        quad('Aturan mana yang ditulis dulu', 'Mulai dari kotak yang disorot. Sisanya bisa menyusul atau dibiarkan.',
          ['Mudah ditebak', 'Sulit ditebak'], ['Akibat besar', 'Akibat kecil'],
          [['Sebut sekali', 'Orang cenderung berhati-hati.'], ['Tulis hari ini', 'Tidak ada petunjuk sampai terlambat.'],
            ['Biarkan', 'Akan dipelajari sambil jalan.'], ['Ceritakan santai', 'Lucu kalau dilanggar, cepat beres.']], 1) +
        p('Larangan mengubah harga pada Senin pagi masuk ke kotak kanan atas. Orang baru tidak punya cara menebaknya, sedangkan akibatnya mengenai semua toko. Kursi favorit rekanmu masuk ke kanan bawah.') +
        p('Kalau semua aturanmu terkumpul di satu kotak, periksa ulang penilaianmu. Orang lama cenderung menaruh terlalu banyak hal di kolom “mudah ditebak”. Cara mengujinya gampang: tanyakan pada teman yang bekerja di tempat lain, apakah ia akan menebak hal yang sama pada hari pertamanya.') },
      { id: 'baca', title: 'Apa yang terlihat dari jawabanmu', body:
        p('Kalau kejadianmu berakhir dengan teguran dan tidak ada yang menulis apa pun, tempatmu mengandalkan rasa tidak enak sebagai cara mengajar. Cara itu bekerja, tetapi setiap orang harus membayar biaya masuknya sendiri.',
          'Kalau aturannya ditulis tetapi orang baru tetap tersandung, tulisan itu mungkin berada di tempat yang hanya diketahui orang lama. Itu lelucon yang cukup sering terjadi: letak buku aturannya sendiri adalah aturan tak tertulis.',
          'Kalau alasannya tidak diketahui siapa pun, kamu menemukan sesuatu yang menarik. Bisa jadi aturannya masih penting. Bisa jadi ia tinggal kebiasaan yang bertahan karena tidak ada yang berani bertanya.') },
      { id: 'langkah', title: 'Satu langkah kecil', body:
        p('Pilih satu aturan dari kotak kanan atas. Tulis tiga hal: aturannya, alasannya, dan siapa yang bisa ditanya. Taruh di tempat yang pasti dilewati orang baru, misalnya di pesan sambutan atau di bagian atas halaman yang mereka buka setiap pagi.',
          'Setelah itu tanyakan kepada orang yang paling baru: “Apa hal di sini yang masih membuatmu menebak-nebak?” Pertanyaan ini lebih mudah dijawab daripada “ada yang belum paham?”, karena ia menganggap menebak sebagai hal yang wajar. Tulis satu jawabannya juga, dengan caranya sendiri.') },
    ],
  },
];
