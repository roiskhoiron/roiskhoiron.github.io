import { p, ul, ol, b, quote, table, vs, checks, story, chat, anatomy, stack, quad, dots, fig, node, arr, row, halve } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w46-19-membuka-review-pertamamu-lagi',
    title: 'Buka Lagi Review Pertama yang Pernah Kamu Terima',
    excerpt: 'Sebelum memeriksa kode orang baru, tengok dulu saat kamu yang baru. Di sana ada komentar yang terlupa, dan mungkin satu yang masih kamu pakai.',
    tags: ['Code Review', 'Belajar'],
    lead: 'Ada satu dokumen tentang cara mereview yang ditulis khusus untukmu, lengkap dengan bukti mana yang berhasil. Kamu menyimpannya sejak awal bekerja dan mungkin tidak pernah membukanya lagi.',
    sections: [
      { id: 'cari', title: 'Dokumen yang terlupakan', body:
        p('Review pertamamu masih ada di riwayat proyek. Cari namamu, urutkan dari yang paling lama, dan buka. Mungkin fiturnya sederhana, misalnya tombol simpan resep favorit di aplikasi masak. Mungkin jumlah komentarnya membuatmu meringis.',
          'Tubuhmu kadang mengingat lebih dulu daripada kepalamu. Rasa panas di telinga, kebiasaan menyegarkan halaman, hitungan sisa masa percobaan. Semua itu terjadi pada orang yang sekarang dengan enteng menulis catatan di kode orang lain.',
          'Baca seluruhnya dengan tenang. Kali ini tidak ada yang perlu diperbaiki.') },
      { id: 'dua-tumpuk', title: 'Dua tumpukan', body:
        p('Setelah membaca, pisahkan komentar lama itu menjadi dua: yang sudah kamu lupakan, dan yang masih memengaruhi caramu bekerja. Tumpukan pertama hampir selalu lebih tebal.',
          'Yang terlupakan biasanya tentang nama, spasi, atau pendapat seseorang yang bahkan sudah pindah kerja. Kamu mengerjakannya sore itu, lalu hilang tanpa bekas. Yang tertinggal sering hanya satu atau dua, dan menariknya, jarang yang paling keras.') +
        anatomy('Contoh komentar yang bertahan', 'Kalimat seperti ini masih bisa dipakai bertahun-tahun kemudian.',
          ['Kalau tombol favorit ditekan saat sinyal hilang,', 'keadaan yang bisa dicoba sendiri'],
          ['hatinya merah tapi resepnya tidak tersimpan.', 'akibat yang akan dilihat pengguna'],
          ['Mungkin ditandai dulu sebagai “menunggu”?', 'usul, dengan ruang untuk menolak']) +
        p('Setelah menerima komentar semacam itu, kamu bukan hanya memperbaiki satu tombol. Kamu mulai bertanya “bagaimana kalau sinyalnya hilang?” pada setiap tombol berikutnya. Satu kalimat berubah menjadi kebiasaan.') },
      { id: 'mengapa', title: 'Mengapa yang satu itu tinggal', body:
        p('Komentar yang bertahan punya sesuatu yang bisa kamu lakukan dengan tanganmu. Kamu mematikan sinyal, menekan tombol, dan melihat sendiri hatinya merah. Pengetahuan yang datang lewat pengalaman seperti itu melekat jauh lebih kuat daripada aturan yang hanya dibaca.',
          'Ia juga memberi alasan. “Jangan lupa menangani kegagalan jaringan” adalah perintah yang mudah dilupakan. “Pengguna mengira resepnya tersimpan, padahal tidak” adalah cerita kecil, dan cerita bisa dipindahkan ke keadaan lain.') +
        vs('Terlupakan dan bertahan', 'Sudah hilang', 'Masih dipakai',
          ['“Jangan begini”', '“Kalau begini, ini yang terjadi”'],
          ['Berlaku untuk satu baris', 'Berlaku untuk banyak fitur'],
          ['Menyatakan aturan', 'Menunjukkan kejadian'],
          ['Menutup pembicaraan', 'Mengajak mencoba']) },
      { id: 'banding', title: 'Letakkan di sebelah tulisanmu', body:
        p('Sekarang ambil komentar terakhir yang kamu kirim, terutama kepada orang yang lebih baru. Letakkan di sebelah komentar yang bertahan itu. Mirip yang mana?',
          'Perbandingan ini bisa menyengat. Kamu mungkin melihat bahwa kalimatmu benar, tetapi tidak memuat keadaan, akibat, atau arah. Yang sampai ke penerimanya hanya kesan bahwa ia seharusnya sudah tahu. Padahal dulu, di tempat yang sama, kamu juga belum tahu.',
          'Jangan berhenti di rasa bersalah. Pertanyaan yang lebih berguna: bagian mana yang bisa kamu tambahkan sekarang juga? Sering kali kamu tahu jawabannya, hanya belum menuliskannya.') },
      { id: 'jujur', title: 'Ingatan perlu diperiksa', body:
        p('Ada alasan mengapa kamu perlu membuka dokumennya, tidak cukup mengingat-ingat. Ingatan tentang masa awal bekerja suka disunting. Kesulitan mengecil, waktu belajar memendek, dan bantuan orang lain menghilang dari cerita. “Dulu aku juga langsung bisa” sering runtuh begitu kamu membaca pertanyaan-pertanyaanmu sendiri.',
          'Kalau riwayatnya sudah tidak bisa dibuka, cari sumber lain: catatan harian, pesan lama kepada teman, atau rekan yang dulu duduk di sebelahmu. Tanyakan apa yang paling sering kamu tanyakan waktu itu. Bersiaplah tertawa.') +
        p('Hasilnya juga bisa sebaliknya. Mungkin review pertamamu buruk dan tidak ada satu komentar pun yang menolong. Itu pun berguna. Tulis apa yang kamu harapkan ada di sana, dan kamu punya daftar yang sama baiknya.') },
      { id: 'bawa', title: 'Yang dibawa pulang', body:
        p('Kegiatan ini hanya perlu dilakukan sesekali. Saat yang paling tepat adalah ketika kamu pertama kali diminta memeriksa kode orang baru, atau ketika kamu mendapati dirimu bergumam, “Begini saja kok tidak tahu.” Gumaman itu tanda bahwa jarakmu dengan masa awal sudah cukup jauh.') +
        ul('Pilih satu komentar yang bertahan, salin ke catatan.',
          'Tandai apa yang membuatnya bertahan.',
          'Tulis komentar berikutnya dengan susunan yang sama.') +
        quote('Orang yang akan membaca komentarmu sore ini sedang berada di tempat yang pernah kamu tinggalkan. Kamu masih menyimpan petanya.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w46-20-dua-jendela-berdampingan',
    title: 'Dua Jendela: Komentar yang Kamu Terima dan yang Kamu Kirim',
    excerpt: 'Di kanan, komentar lama yang masih kamu ikuti. Di kiri, komentarmu kemarin yang membuat orang diam. Begini memakai pemandangan yang tidak enak itu.',
    tags: ['Code Review', 'Belajar'],
    lead: 'Keduanya menunjuk bug yang nyata. Keduanya pendek. Yang satu membentuk caramu bekerja, yang lain membuat seseorang berhenti bertanya. Apa bedanya?',
    sections: [
      { id: 'malam', title: 'Malam yang agak sepi', body:
        p('Pekerjaan hari itu sudah selesai, tetapi ada satu utas yang masih mengganggumu. Kemarin kamu memeriksa halaman jadwal kereta milik rekan baru. Temuanmu tepat. Balasannya sangat sopan, dan sesudahnya sepi.',
          'Iseng kamu membuka review lama milikmu sendiri, dari masa kamu yang baru datang. Ada satu komentar di sana yang langsung kamu kenali, karena sampai sekarang masih kamu turuti setiap membuat formulir. Kamu menggeser jendelanya ke kanan, dan utas kemarin ke kiri.',
          'Dua kotak teks, dua orang baru, dan salah satu penulisnya adalah kamu.') },
      { id: 'banding', title: 'Apa yang terlihat kalau dijejerkan', body:
        table(['Yang dicari', 'Kiri: kirimanmu', 'Kanan: yang kamu terima'],
          ['Kata pertama', '“Ini”', '“Kalau”'],
          ['Yang dibicarakan', 'Kesalahan', 'Kejadian di layar'],
          ['Bisa dicoba?', 'Harus menebak dulu', 'Ya, dalam semenit'],
          ['Penutupnya', 'Tanda tanya heran', 'Tanda tanya menawarkan'],
          ['Perasaan sesudahnya', 'Ingin cepat selesai', 'Ingin mencoba']) +
        p('Baris keempat menarik. Tanda bacanya sama persis. “Masa jam keberangkatannya terbalik?” dan “Mungkin urutkan menurut jam berangkat?” sama-sama bertanda tanya. Yang pertama tidak menunggu jawaban. Yang kedua sungguh menunggu.') },
      { id: 'dorongan', title: 'Dorongan yang muncul', body:
        p('Pemandangan ini memancing beberapa reaksi cepat. Kenali supaya kamu tidak terseret.') +
        ul(b('Membela diri.') + ' “Dia saja yang terlalu perasa.” Mungkin, tetapi kamu tidak bisa mengubah perasaannya. Kalimatmu bisa.',
          b('Menghukum diri.') + ' “Aku reviewer yang buruk.” Kesimpulan sebesar itu tidak bisa ditarik dari satu utas, dan tidak memberi tahu apa yang harus dikerjakan besok.',
          b('Menghapus jejak.') + ' Mengedit atau menghapus komentar lama diam-diam. Penerimanya sudah membaca. Yang hilang hanya kesempatan untuk memperbaikinya dengan terbuka.') +
        p('Ketiganya punya kesamaan: perhatianmu berpindah kepada dirimu sendiri. Kembalikan pada dua kotak teks itu.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Memakai dua jendela itu', 'Tidak ada yang perlu dikirim malam ini.',
          { at: 'Menit 0', title: 'Salin yang kanan', text: 'Pindahkan ke catatan dan beri tanda pada setiap bagiannya.' },
          { at: 'Menit 3', title: 'Cari yang hilang', text: 'Lihat bagian mana yang tidak ada di kiri.', tag: 'inti latihan', mood: 'up' },
          { at: 'Menit 5', title: 'Tulis ulang yang kiri', text: 'Pakai susunan kanan, dengan fakta milikmu sendiri.' },
          { at: 'Menit 8', title: 'Baca sebagai penerima', text: 'Bayangkan kamu baru sebulan bekerja di sana.' },
          { at: 'Menit 10', title: 'Tutup laptop', text: 'Simpan sebagai draf. Besok pagi dibaca sekali lagi.' }) +
        p('Hasilnya mungkin seperti ini: “Kalau dibuka lewat tengah malam, kereta pukul 00.10 muncul paling bawah, setelah yang pukul 23.40. Mungkin urutkan memakai tanggal dan jam sekaligus?” Bandingkan dengan yang kemarin. Bugnya sama, dan sekarang ada jalan masuknya.',
          'Menunda pengiriman sampai pagi ada gunanya. Pesan yang tiba pukul sebelas malam bisa membuat penerimanya merasa harus menjawab saat itu juga, dan kalimat yang ditulis dengan rasa bersalah biasanya terlalu panjang.') },
      { id: 'pagi', title: 'Paginya, sampaikan dengan ringan', body:
        chat('Tidak perlu upacara', 'Pendek, mengakui, lalu langsung berguna.',
          { who: 'Kamu', text: 'Komentarku soal jadwal kemarin kurang membantu. Ini versi yang bisa dicoba.', me: true },
          { who: 'Kamu', text: 'Buka halamannya dengan jam ponsel 23.50. Kereta 00.10 turun ke paling bawah.', me: true },
          { who: 'Rekan baru', text: 'Oh, iya kelihatan! Aku kemarin mengubah bagian yang lain.' }) +
        p('Balasan semacam itu sekaligus menjelaskan kenapa perbaikannya kemarin meleset. Ia tidak malas dan tidak keras kepala. Ia membetulkan tempat yang salah, sebab petunjuknya memang tidak menyebut tempatnya.') },
      { id: 'kalau-tidak', title: 'Kalau jendela kanannya kosong', body:
        p('Tidak semua orang punya komentar lama yang menolong. Mungkin tidak ada yang pernah memeriksa kodemu, atau yang ada hanya centang tanpa kata. Kamu tetap bisa membuat jendela kanan sendiri. Cari komentar orang lain di riwayat tim yang membuatmu langsung mengerti, walaupun bukan ditujukan kepadamu.',
          'Bisa juga dari luar pekerjaan: catatan guru di pinggir karanganmu, atau pesan montir yang membuatmu paham kapan harus mengganti oli. Yang kamu butuhkan adalah satu contoh nyata tentang kalimat yang mengubah perbuatan.',
          'Dan kalau setelah dijejerkan ternyata kiri dan kananmu sama baiknya, diamnya rekanmu mungkin punya sebab lain. Tanyakan saja kabarnya besok. Itu juga hasil yang patut disyukuri dari sepuluh menit yang jujur.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w46-21-lupa-rasanya-jadi-orang-baru',
    title: 'Begitu Bisa, Kita Lupa Rasanya Belum Bisa',
    excerpt: 'Mengapa hal yang kamu pelajari tahun lalu kini terasa seperti pengetahuan umum, dan bagaimana jarak itu merusak penjelasanmu kepada orang baru.',
    tags: ['Belajar', 'Komunikasi'],
    lead: 'Coba lihat huruf di kalimat ini tanpa membacanya. Tidak bisa, kan? Kemampuan yang sudah dikuasai tidak bisa dimatikan, bahkan untuk membayangkan sebentar orang yang belum memilikinya.',
    sections: [
      { id: 'gejala', title: 'Gejalanya di pekerjaan sehari-hari', body:
        p('Kamu menulis di kolom review: “Ini rawan balapan data.” Bagimu kalimatnya lengkap. Kamu langsung membayangkan dua petugas loket yang menjual kursi bus yang sama pada detik yang sama.',
          'Rekan yang baru sebulan bekerja membaca kalimat itu dan membayangkan mobil balap. Ia mencari di internet, menemukan artikel panjang tentang prosesor, dan sejam kemudian masih belum tahu apa hubungannya dengan loket bus.',
          'Kamu tidak pelit penjelasan. Kamu hanya tidak melihat ada yang perlu dijelaskan. Gejala ini cukup dikenal sampai punya nama, kutukan pengetahuan: orang yang tahu sulit membayangkan pikiran orang yang belum tahu.') },
      { id: 'mengapa', title: 'Mengapa bisa begitu', body:
        p('Saat pertama belajar, kamu melewati banyak langkah kecil dengan sadar. Setelah sering diulang, langkah-langkah itu memadat menjadi satu gerakan. Pengemudi lama tidak lagi berpikir “injak kopling, pindah gigi, lepas perlahan”. Ia hanya “pindah gigi”.') +
        halve('Langkah yang memadat', 'Contoh gambaran, bukan hasil pengukuran: berapa langkah yang kamu sadari saat memeriksa satu pengurutan data.',
          [12, 'Pertama kali, semua dipikirkan'], [6, 'Setelah beberapa kali'], [3, 'Setelah berbulan-bulan'], [1, 'Sekarang: “kelihatan kok”']) +
        p('Pemadatan itu yang membuatmu cepat. Ia juga menyembunyikan langkah di tengahnya. Ketika kamu berkata “kelihatan kok”, kamu jujur. Yang hilang adalah kesadaran bahwa penglihatan itu dibangun dari belasan langkah, dan seseorang pernah menunjukkannya kepadamu.') },
      { id: 'domain', title: 'Memberi petunjuk jalan', body:
        p('Kamu paling mudah merasakannya saat menunjukkan arah. “Lurus saja, nanti di dekat rumah Pak RT belok kiri.” Penanyanya tidak tahu yang mana rumah Pak RT. Karena itulah ia bertanya.',
          'Orang yang baru pindah ke kampung itu tiga bulan lalu sering memberi petunjuk yang lebih baik daripada warga lama. Ia masih ingat patokan yang menolongnya: warung bercat hijau, tiang listrik miring, polisi tidur kedua. Ia belum cukup lama tinggal untuk menganggap semuanya biasa.') +
        vs('Petunjuk untuk orang yang belum tahu', 'Dari yang lupa', 'Dari yang masih ingat',
          ['“Dekat rumah Pak RT”', '“Setelah warung bercat hijau”'],
          ['“Rawan balapan data”', '“Dua petugas bisa menjual kursi yang sama”'],
          ['“Pakai transaksi, dong”', '“Pengecekan dan penyimpanannya harus jadi satu langkah”']) },
      { id: 'pakai', title: 'Memperpendek jaraknya', body:
        p('Kamu tidak bisa sungguh-sungguh melupakan yang sudah kamu tahu. Yang bisa dilakukan adalah memasang pengingat dari luar.') +
        ol(b('Tengok catatan lamamu.') + ' Pertanyaan yang kamu tulis pada bulan pertama adalah daftar hal yang tidak jelas bagi pendatang.',
          b('Ganti istilah dengan kejadian.') + ' Sebutkan siapa melakukan apa, lalu apa yang keliru. Istilahnya boleh menyusul di belakang supaya bisa dicari.',
          b('Sertakan satu langkah di tengah.') + ' Kalau kamu melompat dari A ke D, tulis B. Biasanya penerima bisa melanjutkan ke C sendiri.',
          b('Tanya dengan cara yang mudah dijawab jujur.') + ' “Sudah paham?” hampir selalu dijawab “sudah”. “Bagian mana yang paling tidak enak dibaca?” mengundang jawaban sungguhan.') +
        p('Butir kedua memberi keuntungan ganda. Saat kamu terpaksa menggambarkan kejadiannya, kadang ketahuan bahwa kamu sendiri belum yakin. “Rawan balapan data” ternyata tidak mungkin terjadi, karena loketnya hanya satu.') },
      { id: 'bertahan', title: 'Penjelasan yang bertahan', body:
        p('Ada petunjuk bagus tentang penjelasan mana yang bekerja: lihat apa yang masih kamu ikuti dari masa awalmu. Jarang berupa istilah, jarang pula berupa teguran. Yang tinggal biasanya contoh yang bisa kamu bayangkan lagi, seperti dua petugas loket tadi.',
          'Orang yang sabar menjelaskan kepadamu dulu mungkin tidak merasa sedang mengajar. Ia hanya berhenti sebentar dan memilih kata yang bisa kamu lihat. Kamu bisa meneruskannya dengan ongkos yang sama kecilnya.') },
      { id: 'batas', title: 'Batasnya', body:
        p('Kesadaran ini bisa kebablasan. Menjelaskan hal dasar kepada orang yang sudah menguasainya terasa merendahkan, dan komentar menjadi panjang tanpa perlu. Jangan mengira setiap rekan baru adalah pemula. Ia mungkin baru di timmu, tetapi sudah lama menangani masalah yang sama di tempat lain.',
          'Jalan tengahnya adalah bertanya, atau menulis penjelasan pendek dengan tautan untuk yang ingin lebih dalam. Dan di antara dua orang yang sudah berbagi istilah yang sama, “rawan balapan data” adalah kalimat yang efisien. Istilah menghemat waktu selama kedua ujungnya mengerti.',
          'Lain kali kamu mendengar suara di kepala berkata “masa begini saja tidak tahu”, perlakukan ia sebagai alarm. Bunyinya berarti ada langkah yang sudah memadat di dalam dirimu, dan orang di depanmu sedang menunggu langkah itu diuraikan kembali.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w46-22-digembleng-keras-makanya-bisa',
    title: '“Dulu Aku Digembleng Keras, Makanya Jadi Bisa”',
    excerpt: 'Cerita ini diucapkan dengan bangga dan terdengar masuk akal. Periksa apa yang sebenarnya mengajarimu, dan siapa yang tidak ikut bercerita.',
    tags: ['Budaya Tim', 'Belajar'],
    lead: 'Banyak orang hebat pernah dimarahi di awal kariernya. Banyak orang hebat juga pernah kehujanan. Kita jarang menyimpulkan bahwa hujanlah yang membuat mereka hebat.',
    sections: [
      { id: 'cerita', title: 'Cerita yang enak diceritakan', body:
        p('Kamu mungkin pernah mendengarnya di meja makan kantor, atau mengucapkannya sendiri. Dulu atasannya galak. Laporan dilempar, kode dicoret, salah satu huruf saja kena semprot. “Tapi lihat, sekarang jadi tahan banting.”',
          'Ceritanya memuaskan karena memberi arti pada masa yang berat. Kalau semua ketegangan itu ternyata ada gunanya, rasa sakitnya terasa terbayar. Tidak ada yang salah dengan mencari arti seperti itu.',
          'Masalahnya dimulai ketika cerita pribadi berubah menjadi metode. Seseorang yang percaya bahwa kerasnya yang mengajar akan meneruskan kerasnya, dan merasa sedang berbuat baik.') },
      { id: 'campur', title: 'Dua hal yang datang bersamaan', body:
        p('Coba ingat satu kejadian dengan rinci. Misalnya pengalaman pertama di dapur restoran. Juru masak kepala membentak karena pisaumu salah pegang, lalu mengambil pisau itu, menunjukkan letak jari, dan menyuruhmu mengiris satu kilo bawang sambil ia awasi.',
          'Di sana ada bentakan, ada peragaan, dan ada latihan yang diawasi. Bertahun-tahun kemudian yang paling mudah diingat adalah bentakannya, sebab emosi yang kuat menempel di ingatan. Padahal yang mengubah cara tanganmu memegang pisau adalah dua hal sesudahnya.') +
        dots('Apa yang mungkin mengajarimu', 'Taksiran untuk contoh dapur di atas, bukan hasil penelitian.',
          ['Peragaan letak jari', 5, 'Langsung bisa ditiru'],
          ['Latihan yang diawasi', 5, 'Kesalahan dibetulkan saat itu juga'],
          ['Standar yang tinggi', 4, 'Tahu seperti apa hasil yang baik'],
          ['Bentakan', 1, 'Diingat, jarang menjelaskan']) +
        p('Ada cara menguji ini di kepalamu. Hapus bentakannya dari cerita dan biarkan sisanya. Apakah kamu tetap belajar memegang pisau? Sekarang balikkan: bentakan saja, tanpa peragaan. Bagaimana?') },
      { id: 'tidak-hadir', title: 'Orang yang tidak ikut bercerita', body:
        p('Cerita ini juga hanya datang dari satu kelompok: mereka yang bertahan. Yang berhenti pada bulan ketiga tidak duduk di meja makan itu. Mereka pindah pekerjaan, pindah bidang, dan tidak ada yang mewawancarai mereka tentang metode atasannya.',
          'Bias semacam ini punya nama, bias penyintas. Kalau kamu hanya bertanya kepada orang yang selamat, setiap cara mendidik akan terlihat berhasil. Untuk menilainya, kamu perlu tahu juga berapa orang yang hilang dan mengapa.',
          'Bisa jadi sebagian dari yang pergi adalah orang yang berbakat dan tidak mau diperlakukan begitu. Bisa jadi mereka yang bertahan akan menjadi lebih hebat lagi dengan guru yang lebih sabar. Kita tidak tahu, dan justru ketidaktahuan itu yang disembunyikan oleh ceritanya.') },
      { id: 'harga', title: 'Harganya di kolom review', body:
        p('Di pekerjaan perangkat lunak, kerasnya punya biaya yang sangat praktis. Orang yang takut dimarahi mengirim kode lebih jarang, sehingga perubahannya menumpuk dan sulit diperiksa. Ia menyembunyikan bagian yang ia ragukan. Ia menunggu lebih lama sebelum melaporkan kesalahan.') +
        chat('Kesalahan yang sama, dua suasana', 'Yang berbeda adalah kapan kamu mendengarnya.',
          { who: 'Di tim yang galak, Kamis', text: 'Maaf, sebenarnya sejak Senin data nilainya ganda.' },
          { who: 'Di tim yang aman, Senin', text: 'Eh, kayaknya barusan aku bikin data nilai ganda. Boleh bantu lihat?' }) +
        p('Selisih tiga hari itu ditanggung sekolah yang nilainya kacau. Kecakapan teknis orangnya sama saja di kedua keadaan.') },
      { id: 'ganti', title: 'Yang layak diwariskan', body:
        p('Kalau kamu merasa berutang pada masa yang keras itu, wariskan bagian yang bekerja. Standar tinggi boleh tetap tinggi. Kode yang menagih dua kali tetap dikembalikan, dan disebut dengan terang. Tambahkan contoh yang bisa dicoba, dan sediakan waktu ketika orangnya mencoba memperbaiki.') +
        quote('Pegangan pengganti: ketat pada hasil, sabar pada orang, dan rajin memberi contoh. Tiga-tiganya bisa dilakukan tanpa menaikkan suara.') +
        p('Orang yang selama ini hanya mengenal cara keras kadang canggung ketika mencoba cara lain. Mulai dari satu komentar. Sampaikan dengan standar yang persis sama seperti biasanya, hilangkan nadanya, lalu lihat apakah perbaikannya lebih buruk. Biarkan hasilnya yang berbicara kepadamu.') },
      { id: 'benar', title: 'Sebagian yang memang benar', body:
        p('Mitos ini menyimpan satu butir yang patut diselamatkan. Orang tidak berkembang kalau semua pekerjaannya dipuji. Tantangan yang sedikit melebihi kemampuan dan umpan balik yang jujur memang diperlukan, dan keduanya tidak selalu nyaman. Atasan yang terlalu halus sampai tidak pernah menyebut masalah juga merugikan.',
          'Ada pula keadaan genting yang menuntut suara keras. “Jangan sentuh basis datanya!” yang diteriakkan ketika seseorang hampir menghapus data produksi itu wajar. Sesudah keadaannya aman, jelaskan mengapa kamu berteriak, supaya yang tertinggal adalah pelajarannya.',
          'Dan kalau kamu sendiri pernah digembleng keras lalu berhasil, hargai ketahanan itu sebagai milikmu. Kamu berhasil dengan membawa beban tambahan. Orang sesudahmu boleh berjalan tanpa beban yang sama, dan prestasimu tidak berkurang sedikit pun.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w46-23-simpan-komentar-yang-menolongmu',
    title: 'Membuat Koleksi Komentar yang Pernah Menolongmu',
    excerpt: 'Cara mengubah review lama menjadi contoh siap tiru dalam setengah jam, dikerjakan utuh pada komentar tentang formulir donor darah.',
    tags: ['Menulis', 'Code Review'],
    lead: 'Penulis menyimpan kalimat bagus, juru masak menyimpan resep. Reviewer jarang menyimpan apa pun, padahal bahan terbaiknya sudah tersedia di riwayat proyek sendiri.',
    sections: [
      { id: 'siapkan', title: 'Yang disiapkan', body:
        p('Kamu butuh setengah jam, akses ke riwayat review, dan satu berkas catatan kosong. Buat judulnya sederhana, misalnya “Komentar yang bekerja”. Koleksi ini untuk dirimu sendiri dulu, jadi tidak perlu rapi.',
          'Tujuannya mendapatkan tiga sampai lima contoh yang bisa kamu tiru susunannya. Contoh nyata lebih mudah ditiru daripada nasihat, terutama ketika kamu sedang lelah dan harus menulis komentar yang sulit pada sore hari.') },
      { id: 'pilih', title: 'Langkah 1 dan 2: buka tiga, pilih satu', body:
        p('Buka tiga review lama yang pernah kamu terima. Baca cepat semua komentarnya dan tanyakan satu hal: apakah saran ini masih kuikuti sampai sekarang, di proyek yang berbeda?') +
        table(['Komentar yang ditemukan', 'Masih diikuti?'],
          ['“Pakai huruf besar di awal nama komponen”', 'Ya, tetapi alat yang memeriksanya'],
          ['“Kurang rapi”', 'Tidak ingat lagi maksudnya'],
          ['“Kalau tanggal lahirnya dikosongkan, pendonor lolos sebagai umur 0 tahun...”', 'Ya, selalu kuperiksa'],
          ['“Bagus”', 'Senang, tidak ada yang bisa ditiru']) +
        p('Baris ketiga adalah calon yang tepat. Ia berasal dari formulir donor darah, dan sejak itu kamu selalu bertanya apa yang terjadi kalau sebuah isian dikosongkan. Saring terus sampai tersisa satu dari tiga review itu. Kalau ada dua yang sama kuat, simpan keduanya.') },
      { id: 'tandai', title: 'Langkah 3: tandai bagiannya', body:
        p('Salin komentarnya utuh ke catatan, lalu beri tanda pada setiap bagian: kejadian, akibat, dan usul.') +
        anatomy('Komentar lengkapnya', 'Contoh dari formulir donor darah.',
          ['Kalau tanggal lahirnya dikosongkan,', 'kejadian: langkah yang bisa diulang'],
          ['pendonor lolos sebagai umur 0 tahun dan ditolak di meja pemeriksaan.', 'akibat: siapa yang repot, dan di mana'],
          ['Mungkin tandai isian itu wajib sebelum tombol Lanjut aktif?', 'usul: satu arah, boleh dibantah']) +
        p('Perhatikan juga hal yang ' + b('tidak') + ' ada di sana. Tidak ada kata yang menilai penulisnya, tidak ada istilah teknis, tidak ada penjelasan panjang tentang pentingnya validasi. Tulis pengamatan ini di bawah contohnya. Yang tidak ditulis sering sama pentingnya.',
          'Kadang bagiannya tidak lengkap. Ada komentar bagus yang hanya berisi kejadian dan akibat, sebab usulnya sudah jelas dengan sendirinya. Catat apa adanya. Kamu mengumpulkan yang bekerja, tanpa keharusan mencocokkannya dengan pola tertentu.') },
      { id: 'tiru', title: 'Langkah 4 dan 5: simpan, lalu tiru', body:
        p('Pada review berikutnya, buka catatanmu di sebelah kolom komentar. Tiru susunannya dan ganti isinya. Misalnya kamu menemukan masalah di aplikasi parkir:') +
        fig('Meminjam susunan', 'Isinya baru, kerangkanya dari contoh lama.',
          row(node('Kejadian', 'Kalau pelat nomor diisi dengan spasi,'), arr(), node('Akibat', 'kendaraan tidak ketemu saat keluar'), arr(), node('Usul', 'buang spasinya sebelum disimpan?', true))) +
        p('Beberapa kali pertama akan terasa seperti menjiplak. Tidak apa-apa. Setelah sering dipakai, kerangkanya menjadi milikmu dan kalimatnya mulai terdengar seperti caramu bicara. Saat itu terjadi, kamu tidak perlu membuka catatan lagi untuk komentar yang biasa.') },
      { id: 'kabar', title: 'Beri tahu orang yang menulisnya', body:
        p('Kalau penulis komentar lama itu masih bisa dihubungi, kirim pesan pendek. “Dua tahun lalu kamu pernah menulis soal tanggal lahir yang kosong. Sampai sekarang aku selalu memeriksanya. Terima kasih.”',
          'Orang yang menulis komentar bagus jarang mendapat kabar tentang hasilnya. Dari kursi mereka, komentar itu tenggelam bersama ratusan yang lain. Pesanmu memberi tahu bahwa cara itu bekerja, dan kemungkinan besar ia akan melakukannya lagi untuk orang lain.') },
      { id: 'rawat', title: 'Merawat koleksinya', body:
        checks('Setengah jam pertamamu',
          'Aku membuka tiga review lama dan memilih paling sedikit satu komentar.',
          'Bagian-bagiannya sudah kutandai.',
          'Aku mencatat apa yang sengaja tidak ada di dalamnya.',
          'Berkasnya mudah dibuka saat aku sedang mereview.',
          'Aku sudah mengabari penulisnya, kalau masih bisa.') +
        p('Tambahkan contoh baru hanya ketika sebuah komentar membuatmu langsung paham. Lima contoh yang kamu kenal baik lebih berguna daripada lima puluh yang tidak pernah dibuka. Sesekali hapus yang sudah tidak kamu setujui.',
          'Sebelum membagikan koleksi ini ke tim, hilangkan nama dan rahasia proyek, serta minta izin kalau komentarnya mudah dikenali. Contoh yang baik kehilangan kebaikannya kalau seseorang merasa dipajang. Dan ingat batasnya: koleksi ini melatih cara menyampaikan. Menemukan masalahnya tetap menuntutmu menjalankan fitur itu sendiri.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w46-24-siapa-yang-dulu-sabar-menjelaskan',
    title: 'Siapa yang Dulu Sabar Menjelaskan kepadamu?',
    excerpt: 'Hampir setiap orang yang mahir pernah ditemani seseorang. Kenali apa yang orang itu lakukan, lalu lihat apakah kebiasaannya masih kamu teruskan.',
    tags: ['Refleksi', 'Kerja Tim'],
    lead: 'Pikirkan satu hal di pekerjaanmu yang sekarang terasa mudah. Lalu mundur ke hari ketika hal itu masih gelap. Biasanya ada seseorang di sana, duduk sedikit lebih lama daripada yang diwajibkan.',
    sections: [
      { id: 'orang', title: 'Temukan orangnya', body:
        p('Mungkin ia rekan di meja sebelah yang menunjukkan cara membaca pesan error. Mungkin kakak kelas, dosen pembimbing, atau orang asing di forum yang menjawab pertanyaanmu dengan rapi. Pilih satu.',
          'Tulis apa yang ia jelaskan, tempatnya, dan apa yang sedang kamu rasakan sebelum itu. Usahakan serinci mungkin. “Dia baik” belum cukup untuk dipelajari. “Dia menggambar tabel di belakang struk belanja” sudah bisa ditiru.',
          'Kalau tidak ada nama yang muncul, jangan memaksakan. Banyak orang belajar hampir sendirian. Ganti pertanyaannya: pada saat apa kamu paling membutuhkan seseorang, dan apa yang ingin kamu dengar?') },
      { id: 'cara', title: 'Apa persisnya yang ia lakukan?', body:
        p('Kesabaran sering dikira sifat bawaan. Kalau diuraikan, isinya perbuatan yang bisa dipelajari. Tandai mana yang dilakukan orang itu.') +
        checks('Yang ia lakukan waktu itu',
          'Ia bertanya dulu apa yang sudah kucoba.',
          'Ia memakai contoh dari pekerjaanku sendiri.',
          'Ia membiarkan aku yang memegang papan ketik.',
          'Ia mengulang dengan cara lain ketika aku belum mengerti.',
          'Ia mengaku tidak tahu, lalu mencari bersama.',
          'Ia menengok lagi beberapa hari kemudian.') +
        p('Lihat butir yang kamu centang. Biasanya tidak semuanya, dan tidak ada yang luar biasa. Orang itu mungkin hanya melakukan dua di antaranya, pada saat yang tepat.') },
      { id: 'lapisan', title: 'Yang ada di balik penjelasannya', body:
        stack('Mengapa penjelasannya masuk', 'Lapisan bawah menopang yang di atasnya.',
          { name: 'Contoh yang pas', does: 'Kamu bisa melihat maksudnya', without: 'penjelasan tetap berupa istilah' },
          { name: 'Tempo yang mengikutimu', does: 'Kamu sempat mencoba sendiri', without: 'kamu mengangguk tanpa paham' },
          { name: 'Rasa aman', does: 'Kamu berani bilang “belum mengerti”', without: 'pertanyaan disimpan, salahnya berulang' }) +
        p('Lapisan paling bawah jarang disebut orang ketika bercerita, padahal sering menjadi alasan mengapa kamu mengingatnya. Ada banyak orang yang lebih pandai di sekitarmu waktu itu. Kamu datang kepada yang satu ini karena tidak merasa bodoh sesudahnya.') },
      { id: 'cermin', title: 'Sekarang giliranmu', body:
        p('Jawab pertanyaan berikut dengan kejadian terakhir yang kamu ingat, jangan dengan niatmu.') +
        table(['Pertanyaan', 'Kalau jawabannya “tidak ingat”'],
          ['Kapan terakhir orang yang lebih baru bertanya kepadamu?', 'Mungkin mereka bertanya kepada orang lain. Cari tahu kenapa.'],
          ['Apa reaksi pertamamu saat itu?', 'Minta seseorang yang jujur menggambarkannya.'],
          ['Pernahkah kamu berkata “aku juga dulu bingung di sini”?', 'Coba sekali. Kalimat itu menurunkan bahu orang.'],
          ['Apakah kamu menengok lagi sesudahnya?', 'Pilih satu orang dan tanyakan hari ini.']) +
        p('Kamu mungkin menemukan bahwa kamu sudah meneruskan kebiasaan itu tanpa sadar. Bagus, dan sekarang kamu tahu dari mana asalnya. Kamu mungkin juga menemukan jarak: kamu ingin menjadi seperti orang itu, tetapi harimu habis untuk rapat dan tenggat. Jarak itu jujur, dan bisa dikecilkan tanpa mengubah seluruh jadwal.') },
      { id: 'halangan', title: 'Mengapa sulit diteruskan', body:
        p('Alasan yang paling umum adalah waktu. Menjawab dengan tergesa menghemat lima menit hari ini, lalu pertanyaan yang sama kembali besok dari orang yang sama, sedikit lebih malu-malu. Hitung juga ongkos itu sebelum memutuskan bahwa kamu terlalu sibuk.',
          'Alasan kedua lebih halus: kamu takut penjelasanmu tidak sempurna. Ingat lagi orang yang dulu menolongmu. Barangkali ia pun sempat salah menjelaskan, lalu membetulkannya sambil tertawa. Kamu tetap mengingatnya sebagai penolong.',
          'Ada juga batas yang sehat. Kamu tidak wajib tersedia sepanjang hari. “Aku sedang fokus sampai jam tiga, setelah itu aku ke mejamu” masih termasuk sabar. Yang menyakitkan adalah pertanyaan yang dibiarkan tanpa kabar.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih salah satu, yang mana pun lebih ringan. Pertama, kirim pesan kepada orang yang kamu tulis di awal tadi. Sebutkan hal rinci yang ia jelaskan, supaya ia tahu bagian mana yang berarti. Kedua, pilih satu orang yang lebih baru dan tiru satu perbuatan dari daftar centangmu dalam beberapa hari ke depan.') +
        quote('Orang yang sabar menjelaskan kepadamu mungkin juga pernah ditemani seseorang. Kamu berada di tengah rantainya. Mata rantai berikutnya sedang menunggu jawaban di kolom review.') +
        p('Kalau suatu hari orang yang kamu temani lupa bahwa kamulah yang mengajarinya, anggap itu tanda berhasil. Pengetahuannya sudah sepenuhnya menjadi miliknya.') },
    ],
  },
];
