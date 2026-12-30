import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, anatomy, quad, range, fig, node, arr, row, ask, loop } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w44-25-jawab-pertanyaannya-simpan-pembelaannya',
    title: 'Jawab Pertanyaannya, Simpan Pembelaannya',
    excerpt: 'Satu pertanyaan review bisa dibalas dengan tiga alasan yang tidak menjawab apa pun. Lihat apa yang terbuka ketika pembelaan diganti dengan pertanyaan balik.',
    tags: ['Code review', 'Komunikasi'],
    lead: '“Kenapa validasinya dijalankan setiap huruf diketik?” Pertanyaan itu butuh satu kalimat jawaban. Yang keluar dari jarimu tiga alinea, dan jawabannya tidak ada di dalamnya.',
    sections: [
      { id: 'kolom', title: 'Kolom yang kelihatannya paling mudah', body:
        p('Komentar untuk halaman donasi itu sudah dipilah. Ada tiga masalah yang harus diperbaiki, dan ada empat pertanyaan. Kamu memilih mulai dari pertanyaan, sebab tidak perlu mengubah kode. Cukup menulis.',
          'Pertanyaan teratas tentang validasi nominal. Kamu mengetik bahwa waktunya mepet. Lalu bahwa halaman lain juga begitu. Lalu bahwa sebenarnya kamu sudah tahu cara yang lebih baik. Sebelum menekan Kirim, kamu membacanya sekali lagi dan menyadari sesuatu yang agak memalukan: tidak satu pun menjelaskan kenapa validasinya berjalan di setiap huruf.') },
      { id: 'isi', title: 'Apa yang sedang dilindungi', body:
        p('Ketiga kalimat itu mungkin benar semuanya. Mereka hanya menjawab pertanyaan yang tidak diajukan, yaitu “apakah kamu orang yang payah?”') +
        table(['Yang kamu tulis', 'Yang ingin kamu sampaikan', 'Yang didengar pemeriksa'],
          ['“Waktunya mepet.”', 'Aku bisa lebih baik dari ini', 'Jangan dibahas'],
          ['“Halaman lain juga begitu.”', 'Aku tidak sendirian', 'Bukan urusanku'],
          ['“Sebenarnya aku sudah tahu.”', 'Jangan anggap aku bodoh', 'Lalu kenapa ditulis begini?']) +
        p('Pembelaan membuat percakapan berpindah dari kode ke dirimu. Pemeriksa yang tadinya hanya penasaran sekarang harus memilih: menenangkanmu, mendesakmu, atau berhenti. Kebanyakan orang berhenti. Kodenya tetap seperti semula, dan kamu tetap tidak tahu kapan validasi sebaiknya dijalankan.') },
      { id: 'ganti', title: 'Versi yang akhirnya dikirim', body:
        p('Kamu menghapus semuanya dan menulis yang lebih pendek.') +
        chat('Lima menit yang mengajari sesuatu', 'Jawaban pemeriksa tidak pernah tertulis di komentar awalnya.',
          { who: 'Kamu', text: 'Aku meniru halaman profil, belum memikirkan alasannya. Di halaman nominal lebih baik diperiksa kapan?', me: true },
          { who: 'Pemeriksa', text: 'Saat donatur selesai mengisi. Kalau tiap huruf, pesan “nominal kurang” muncul padahal ia baru mengetik angka pertama.' }) +
        p('Bayangkan orang yang ingin memberi lima puluh ribu. Ia mengetik angka 5, dan layar langsung menegurnya dengan tulisan merah. Sekarang kamu mengerti alasannya, dan alasan itu bisa kamu bawa ke setiap kolom isian yang akan kamu buat nanti. Perbaikannya sendiri hanya beberapa baris.') },
      { id: 'dua', title: 'Dua kalimat yang selalu cukup', body:
        p('Perhatikan susunannya. Kalimat pertama menjawab dengan jujur, walaupun jawabannya “aku meniru”. Kalimat kedua mengajukan pertanyaan yang memajukan kodenya.',
          'Kalau kamu memang punya alasan teknis, tuliskan di kalimat pertama. “Kupilih tiap huruf supaya tombol Lanjut langsung aktif” adalah jawaban yang sah. Alasan teknis berbicara tentang kode dan bisa diperiksa. Pembelaan berbicara tentang keadaanmu dan hanya bisa dimaklumi.') },
      { id: 'beda', title: 'Saat kamu tidak setuju', body:
        p('Di antara komentar kerapian, ada satu yang menurutmu keliru. Pemeriksa meminta fungsi bantu dipindah ke berkas terpisah, dan kamu merasa lebih mudah dibaca kalau berdekatan. Kamu menulis alasannya dalam dua kalimat, lalu bertanya, “Apakah tim punya kebiasaan tertentu soal ini?”',
          'Ternyata punya, dan ada sebabnya: berkas bantu dipakai juga oleh tim lain. Kamu mengikutinya. Tidak ada yang kalah. Kamu menyampaikan pendapat, mendapat informasi yang belum kamu miliki, lalu berubah pikiran dengan alasan yang jelas.') },
      { id: 'pemeriksa', title: 'Membantu orang lain agar tidak membela diri', body:
        p('Kalau kamu yang bertanya, satu tambahan kecil bisa mencegah tiga alinea pembelaan. Sebutkan kenapa kamu ingin tahu. “Kenapa di setiap huruf?” mudah terdengar sebagai teguran. “Kenapa di setiap huruf? Aku khawatir pesan salahnya muncul terlalu cepat” terdengar seperti orang yang sedang berpikir bersama.',
          'Dan ketika seseorang menjawab “aku belum tahu”, balaslah dengan penjelasan yang ramah. Cara kamu memperlakukan pengakuan pertamanya menentukan apakah akan ada pengakuan kedua.') },
      { id: 'harga', title: 'Harganya', body:
        p('Cara ini tidak gratis. Mengganti cara menyimpan nominal menyentuh tiga berkas dan memakan satu hari. Halaman yang dijanjikan hari Rabu baru masuk hari Jumat, dan kamu harus mengabarkan perubahan itu.',
          'Yang lebih berat, kamu menulis “belum memikirkan alasannya” di tempat yang bisa dibaca seluruh tim. Mungkin kalimat itulah yang paling lama kamu pandangi sebelum mengirim. Rasa itu wajar. Ada tim yang memang belum aman untuk kalimat seperti ini. Kalau pengakuan jujur di timmu biasa dipakai untuk mengejek, tanyakan lewat pesan pribadi kepada orang yang kamu percaya, dan bicarakan suasananya dengan ketua tim.') },
      { id: 'mulai', title: 'Mulai dari satu balasan', body:
        p('Buka satu pertanyaan review yang belum kamu jawab, lalu:') +
        ol('Tulis pertanyaannya kembali dengan kata-katamu sendiri.',
          'Jawab dalam satu kalimat, termasuk kalau jawabannya “belum tahu”.',
          'Tambahkan satu pertanyaan tentang apa yang sebaiknya dilakukan.',
          'Hapus semua kalimat tentang waktu, orang lain, dan perasaanmu, kecuali yang mengubah keputusan.') +
        p('Pengecualian di langkah terakhir itu penting. “Tenggatnya Kamis, jadi kuusulkan ini dikerjakan terpisah” menyebut waktu untuk membuat pilihan, dan itu berguna. Bedanya terletak pada ujungnya: ada usul yang bisa dijawab ya atau tidak, sehingga percakapannya bergerak maju.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w44-26-tiga-alasan-dan-kursor-berkedip',
    title: 'Tiga Alasan di Kotak Balasan, dan Kursor yang Berkedip',
    excerpt: 'Balasanmu sudah panjang, tinggal dikirim, dan ada sesuatu yang terasa salah. Kenali tanda pembelaan yang menyamar sebagai jawaban sebelum menekan Kirim.',
    tags: ['Code review', 'Komunikasi'],
    lead: 'Kotak balasan itu sudah enam baris. Kamu membacanya dari atas, mengangguk pada setiap kalimat, lalu sampai di ujung dan bertanya sendiri: tadi pertanyaannya apa, ya?',
    sections: [
      { id: 'situasi', title: 'Kejadiannya', body:
        p('Seseorang bertanya di review aplikasi parkir: “Kenapa tarifnya dihitung di aplikasi, tidak di server?” Kamu membalas dengan cepat. Tenggatnya kemarin. Fitur tiket masuk juga dihitung di aplikasi. Lagi pula ini baru versi pertama.',
          'Setiap kalimat terasa masuk akal saat diketik. Baru ketika dibaca sebagai satu balasan, ada yang janggal. Pertanyaannya masih berdiri di atas sana, utuh, belum tersentuh.') },
      { id: 'terjadi', title: 'Apa yang terjadi di jarimu', body:
        p('Kata “kenapa” punya dua makna yang bertabrakan. Di ruang kerja ia bisa berarti “ceritakan pertimbanganmu”. Di banyak ruang lain, misalnya di rumah waktu kecil, “kenapa gelasnya pecah?” berarti seseorang sedang dimarahi. Tanganmu menjawab makna yang kedua, karena makna itu dipelajari lebih dulu.',
          'Itu sebabnya balasannya datang begitu lancar. Kamu tidak sedang berpikir tentang tarif parkir. Kamu sedang keluar dari dapur dengan pecahan gelas di belakangmu.') +
        iceberg('Balasan enam baris', 'Yang terkirim adalah alasannya. Yang mendorongnya tinggal di bawah.', '“Tenggatnya kemarin, dan fitur lain juga begitu.”',
          'Aku kaget ditanya di depan semua orang', 'Aku tidak punya jawabannya', 'Aku takut dianggap asal-asalan', 'Aku capek dan ingin ini selesai') },
      { id: 'tanda', title: 'Tanda balasanmu adalah pembelaan', body:
        ul('Ada kata “soalnya”, “kan”, atau “lagi pula” lebih dari sekali.',
          'Kamu menyebut orang lain atau halaman lain sebagai teman.',
          'Balasannya jauh lebih panjang daripada pertanyaannya.',
          'Kalau pertanyaannya ditutup, orang tidak bisa menebaknya dari balasanmu.',
          'Kamu mengetiknya tanpa berhenti sekali pun.') +
        p('Tanda keempat paling bisa diandalkan. Tutup komentar aslinya dengan tangan, baca balasanmu, lalu tebak apa yang ditanyakan. Kalau tebakannya “kenapa terlambat?”, padahal yang ditanya soal tempat menghitung tarif, balasan itu salah alamat.') },
      { id: 'sepuluh', title: 'Sepuluh menit di depan kursor', body:
        story('Dari enam baris menjadi dua', 'Pembagian waktunya contoh. Tidak ada yang perlu dikirim sebelum menit kedelapan.',
          { at: 'Menit 1', title: 'Pindahkan', text: 'Potong seluruh balasan ke catatan pribadi. Kotaknya kosong lagi.', tag: 'aman' },
          { at: 'Menit 2–3', title: 'Baca lagi pertanyaannya', text: 'Garis bawahi kata yang benar-benar ditanyakan: “di aplikasi, tidak di server”.' },
          { at: 'Menit 4–6', title: 'Cari jawaban jujurnya', text: 'Pilihan yang disengaja, meniru, lupa, atau tidak tahu?' },
          { at: 'Menit 7', title: 'Tulis dua kalimat', text: 'Satu jawaban, satu pertanyaan atau rencana.', mood: 'up' },
          { at: 'Menit 8', title: 'Uji dengan tangan', text: 'Tutup komentar aslinya. Masih nyambung?' },
          { at: 'Menit 9–10', title: 'Kirim', text: 'Lalu tutup catatan yang tadi.', mood: 'up' }) +
        quote('“Aku meniru fitur tiket masuk, belum mempertimbangkan server. Risikonya apa kalau tarifnya dihitung di aplikasi?”') +
        p('Memindahkan lebih mudah daripada menghapus. Kamu tidak kehilangan alasan-alasanmu, dan sering kali setelah sepuluh menit kamu tidak lagi merasa perlu membukanya.') },
      { id: 'jawaban', title: 'Yang mungkin datang sesudahnya', body:
        p('Pemeriksa mungkin menjelaskan bahwa aplikasi lama bisa terus memakai tarif lama kalau tidak diperbarui, atau bahwa angka dari HP bisa diubah orang. Itu penjelasan yang tidak akan kamu dapatkan dengan menulis “tenggatnya kemarin”.',
          'Mungkin juga jawabannya, “Oh, untuk versi pertama tidak apa-apa, aku cuma ingin tahu.” Pertanyaannya ternyata memang pertanyaan. Kamu hampir mengirim enam baris pembelaan kepada orang yang tidak sedang menuduh.') },
      { id: 'terlanjur', title: 'Kalau sudah terkirim', body:
        p('Tidak perlu panik, dan tidak perlu menghapusnya diam-diam. Tambahkan satu balasan di bawahnya: “Maaf, tadi belum menjawab pertanyaannya. Aku meniru fitur tiket masuk. Menurutmu lebih aman dipindah ke server?”',
          'Kalimat itu biasanya langsung melonggarkan suasana. Orang jarang mengingat balasan pertama yang defensif kalau balasan keduanya membantu.') },
      { id: 'bacakan', title: 'Kalau kamu masih ragu', body:
        p('Kadang setelah sepuluh menit pun kamu tidak yakin apakah balasanmu terdengar ketus. Bacakan keras-keras dengan suara paling datar yang kamu bisa. Kalimat yang memuat sindiran biasanya terasa mengganjal di lidah, bahkan tanpa nada.',
          'Cara kedua adalah meminjam mata orang lain. Kirim ke rekan yang tidak terlibat: “Kalau kamu yang bertanya, jawaban ini menolong tidak?” Jangan tanya apakah kalimatnya sopan, karena hampir semua orang akan menjawab sopan. Tanyakan apakah pertanyaannya terjawab.') +
        p('Cara ketiga paling sederhana. Datangi mejanya, atau telepon. Pertanyaan tentang tarif parkir yang butuh enam baris tulisan sering selesai dalam satu menit obrolan. Setelahnya, tulis hasilnya di komentar supaya orang berikutnya tidak perlu bertanya lagi.') },
      { id: 'berguna', title: 'Alasan yang boleh tinggal', body:
        p('Ada bagian dari enam baris itu yang mungkin layak disimpan. Kalau tenggat memang memaksa kalian memilih, sebutkan sebagai pertimbangan: “Memindahkan ke server butuh dua hari. Boleh kubuat tiket terpisah, dan versi ini dipakai di satu lokasi dulu?”',
          'Alasannya sama, waktunya sama. Yang berubah adalah gunanya: sekarang orang lain bisa memutuskan sesuatu dengannya. Kalau sebuah alasan tidak bisa kamu ubah menjadi usul seperti itu, kemungkinan besar tempatnya memang di catatan pribadi.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w44-27-aku-belum-tahu-membuka-percakapan',
    title: '“Aku Belum Tahu” Membuka Percakapan',
    excerpt: 'Pembelaan membuat orang berhenti menjelaskan. Pengakuan yang spesifik membuat mereka mulai mengajar. Begini cara kerjanya dan kapan ia tidak cocok dipakai.',
    tags: ['Belajar', 'Komunikasi'],
    lead: 'Dua balasan untuk komentar yang sama. Yang pertama berakhir dengan emoji jempol. Yang kedua berakhir dengan penjelasan yang masih kamu pakai setahun kemudian.',
    sections: [
      { id: 'prinsip', title: 'Pintu yang kamu tutup sendiri', body:
        p('Orang yang memeriksa kodemu punya pengetahuan yang tidak tertulis: kejadian lama, kebiasaan tim, jebakan yang pernah mereka injak. Pengetahuan itu jarang keluar tanpa diminta, karena mereka mengira kamu sudah tahu.',
          'Prinsipnya: ' + b('orang menjelaskan ketika mereka melihat ada ruang kosong untuk diisi.') + ' Pembelaan memberi tanda bahwa ruangnya sudah penuh. “Aku belum tahu” memberi tanda sebaliknya.') +
        fig('Dua jalan dari satu komentar', 'Kotak yang disorot adalah tempat pengetahuannya berpindah.',
          row(node('Pembelaan', '“sudah kupertimbangkan”'), arr(), node('Jempol', 'percakapan selesai'), arr(), node('Bulan depan', 'komentar yang sama')),
          row(node('Pengakuan', '“aku belum tahu risikonya”'), arr(), node('Penjelasan', 'alasan dan contoh', true), arr(), node('Bulan depan', 'tidak perlu ditanya'))) },
      { id: 'kenapa', title: 'Kenapa penjelasannya lebih berharga', body:
        p('Sebuah perbaikan menyelesaikan satu tempat. Sebuah alasan bisa dipakai di mana-mana. Misalnya kamu diminta menambahkan urutan yang tetap saat mengambil daftar buku di aplikasi perpustakaan. Kalau kamu hanya menurutinya, daftar buku beres.',
          'Kalau kamu bertanya kenapa, mungkin kamu mendapat ini: tanpa urutan yang disebutkan, basis data boleh mengembalikan baris dalam urutan apa pun, sehingga buku bisa muncul dua kali atau hilang ketika orang membuka halaman berikutnya. Sekarang kamu tahu bahwa setiap daftar berhalaman membutuhkannya. Peminjaman, anggota, denda, semuanya.') },
      { id: 'spesifik', title: 'Yang membuka adalah bagian spesifiknya', body:
        p('“Aku belum tahu” yang berdiri sendirian kurang menolong. Orang harus menebak dari mana memulai. Pengakuan yang baik menunjukkan tepi pengetahuanmu: sampai di sini aku mengerti, dari sini gelap.') +
        anatomy('Pengakuan yang mudah dijawab', 'Tiga potongan, dan pemeriksa tahu persis harus menjelaskan apa.',
          ['Aku meniru dari halaman anggota.', 'Dari mana asalnya. Tanpa malu, tanpa hiasan.'],
          ['Aku mengerti urutannya bisa berubah,', 'Bagian yang sudah kamu pahami, supaya tidak dijelaskan ulang.'],
          ['tapi belum tahu kapan itu terjadi. Ada contohnya?', 'Tepi yang gelap, berbentuk pertanyaan.']) +
        p('Menulis potongan kedua sering membuatmu menemukan jawabannya sendiri. Kalau begitu, kamu cukup mengirim jawabannya dan meminta diperiksa.') },
      { id: 'catat', title: 'Simpan jawabannya di luar kepalamu', body:
        p('Penjelasan yang datang lewat kolom komentar akan terkubur begitu kodenya digabungkan. Pindahkan ke tempat yang bisa kamu temukan lagi, cukup dua baris: apa aturannya, dan apa yang terjadi kalau dilanggar.') +
        quote('“Daftar berhalaman selalu diberi urutan yang tetap. Kalau tidak, buku bisa muncul dua kali atau terlewat di halaman berikutnya.”') +
        p('Kalau aturannya berlaku untuk seluruh tim, usulkan masuk ke panduan bersama. Orang baru berikutnya akan membacanya di hari pertama, dan pemeriksamu tidak perlu menjelaskan hal yang sama untuk kesekian kali. Satu pengakuan kecil bisa menghemat waktu banyak orang.') },
      { id: 'lain', title: 'Di bengkel dan di dapur', body:
        p('Pemagang di bengkel yang berkata “sudah, sudah bisa” akan dibiarkan bekerja sendiri. Pemagang yang berkata “aku tahu bautnya harus kencang, tapi tidak tahu seberapa” akan dipegang tangannya, lalu diperlihatkan rasa berhenti yang tepat. Kepala bengkelnya sama. Ia hanya menanggapi apa yang diperlihatkan kepadanya.',
          'Pengetahuan yang paling berguna sering berbentuk seperti itu, yaitu rasa, kebiasaan, dan pengecualian. Tidak ada di buku panduan, dan keluar hanya ketika seseorang bertanya sambil menunjuk.') },
      { id: 'harga', title: 'Yang harus dibayar', body:
        p('Mengaku belum tahu memang membuka celah. Sebagian orang akan menilaimu dari sana, setidaknya sebentar. Kamu juga mungkin menerima penjelasan yang panjang ketika kamu hanya ingin selesai.') +
        table(['Yang kamu bayar', 'Yang kamu dapat'],
          ['Rasa kikuk beberapa menit', 'Alasan yang bisa dipakai berulang'],
          ['Terlihat belum menguasai satu hal', 'Dipercaya saat berkata “aku tahu”'],
          ['Waktu untuk membaca penjelasan', 'Lebih sedikit komentar serupa nanti']) +
        p('Baris kedua sering dilupakan. Kalau kamu tidak pernah mengaku belum tahu, orang tidak punya cara untuk membedakan keyakinanmu yang sungguhan dari yang pura-pura.') },
      { id: 'batas', title: 'Di mana ia meleset', body:
        ul(b('Pertanyaan yang bisa dijawab dalam semenit.') + ' Cari dulu di dokumentasi atau di kode sekitar. Lalu tanyakan sisanya, sambil menyebut apa yang sudah kamu baca.',
          b('Hal yang sama untuk ketiga kalinya.') + ' Pengakuan yang berulang tanpa catatan membuat orang lelah menjelaskan. Tulis jawabannya di tempat yang bisa kamu temukan lagi.',
          b('Saat keadaan genting.') + ' Ketika layanan sedang bermasalah, katakan “aku tidak tahu, tolong ambil alih” dan simpan pelajarannya untuk sesudahnya.',
          b('Kalau kamu sebenarnya tahu.') + ' Pura-pura bingung supaya terdengar rendah hati membuang waktu pemeriksa. Sampaikan alasanmu.') },
      { id: 'coba', title: 'Coba pada satu komentar', body:
        p('Pilih satu komentar yang sudah kamu turuti minggu lalu tanpa bertanya. Kirim pesan pendek: “Yang kemarin sudah kuubah, tapi aku belum paham alasannya. Boleh ceritakan apa yang bisa terjadi kalau tidak diubah?”',
          'Pertanyaan yang datang setelah perbaikannya selesai punya kelebihan. Tidak ada yang bisa mengiranya sebagai penolakan, dan penjelasnya tidak sedang dikejar waktu.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w44-28-orang-baru-harus-menurut',
    title: 'Mitos: “Orang Baru Harus Menuruti Semua Komentar”',
    excerpt: 'Menurut terasa aman di bulan pertama. Tetapi pemeriksa bisa keliru, dan kamu bisa mengulang hal yang sama tanpa pernah paham. Cara berbeda pendapat dengan sopan.',
    tags: ['Karier awal', 'Code review'],
    lead: 'Semua komentar kamu balas “siap”. Semua kamu kerjakan. Lalu satu perubahan yang kamu turuti ternyata merusak fitur, dan kamu sudah tahu akan begitu sejak membacanya.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa menurut terasa benar', body:
        p('Kamu baru bergabung. Mereka sudah bertahun-tahun di sana dan tahu hal yang belum kamu tahu. Dalam banyak kasus komentarnya memang tepat, jadi menurut sering menghasilkan kode yang lebih baik.',
          'Ada juga alasan yang lebih pribadi. Berbeda pendapat di minggu ketiga terasa seperti mengkritik masakan tuan rumah. Kamu tidak mau dikenal sebagai anak baru yang ngeyel, jadi keraguanmu disimpan di kepala.') },
      { id: 'biaya', title: 'Dua kerugian yang datang belakangan', body:
        p('Kerugian pertama: kamu tidak belajar. Menurut tanpa paham membuatmu hafal bentuk perbaikannya tanpa tahu kapan memakainya. Bulan depan keadaannya sedikit berbeda, dan komentar yang sama datang lagi.',
          'Kerugian kedua: tim kehilangan informasi. Kamu yang menulis kodenya dan membaca tiketnya baris demi baris. Pemeriksa mungkin hanya punya sepuluh menit. Kadang kamulah satu-satunya orang yang tahu bahwa sekolah rintisan pertama meminta pengecualian lewat telepon kemarin sore.') +
        chat('“Siap” yang mahal', 'Komentarnya masuk akal. Ada satu fakta yang tidak ia miliki.',
          { who: 'Pemeriksa', text: 'Kolom nomor induk sebaiknya wajib diisi.' },
          { who: 'Kamu', text: 'Siap, sudah kuubah.', me: true },
          { who: 'Sekolah', text: 'Murid pindahan tidak bisa didaftarkan. Nomor induknya baru keluar bulan depan.' }) },
      { id: 'keliru', title: 'Pemeriksa juga membaca dalam keterbatasan', body:
        p('Ia melihat potongan perubahan, bukan seluruh ceritanya. Ia mungkin baru selesai rapat. Ia mungkin mengingat aturan yang sudah diganti. Tidak satu pun membuatnya pemeriksa yang buruk. Itu hanya berarti komentarnya adalah usul dari orang yang kompeten dengan informasi yang tidak lengkap, sama seperti kodemu.',
          'Banyak pemeriksa justru berharap dibantah kalau mereka salah. Kalau tidak pernah ada bantahan, mereka tidak tahu apakah komentarnya memang tepat atau hanya ditakuti.') },
      { id: 'ganti', title: 'Keyakinan yang lebih berguna', body:
        p(b('Orang baru wajib memahami setiap komentar. Menyetujuinya adalah urusan terpisah.') + ' Dari pemahaman itu kamu bisa setuju, bertanya, atau berbeda pendapat, dan ketiganya sah sejak hari pertama.') +
        quad('Menurut atau membicarakan?', 'Mulai bicara di kotak yang disorot.',
          ['Akibatnya kecil', 'Akibatnya besar'], ['Kamu ragu', 'Kamu paham'],
          [['Tanya sambil jalan', 'Kerjakan, lalu minta alasannya'], ['Bicarakan dulu', 'Jangan ubah sebelum jelas'], ['Ikuti saja', 'Selera tim menang'], ['Sampaikan alasanmu', 'Sebut fakta yang belum ia lihat']]) +
        p('Untuk soal nama dan susunan, kebiasaan tim biasanya layak diikuti walaupun seleramu lain. Keseragaman punya nilainya sendiri. Simpan tenagamu untuk komentar yang bisa mengubah apa yang dialami pengguna.') },
      { id: 'cara', title: 'Berbeda pendapat dalam dua kalimat', body:
        p('Kalimat pertama menyebut fakta atau alasan. Kalimat kedua membuka kemungkinan bahwa kamu yang keliru.') +
        quote('“Nomor induk kubuat opsional karena murid pindahan baru mendapatnya bulan depan. Ada hal lain yang rusak kalau kosong?”') +
        p('Tidak ada kata “tapi”, tidak ada permintaan maaf yang berlebihan. Pemeriksa sekarang punya fakta yang tadinya hanya ada di kepalamu. Jawabannya mungkin, “Oh, kalau begitu tandai saja sebagai menyusul.” Usul ketiga seperti itu sering lebih baik daripada dua usul pertama.',
          'Kalau setelah dua putaran kalian masih berbeda, jangan berpanjang-panjang di kolom komentar. Ajak bicara langsung lima menit, atau minta orang ketiga memutuskan. Setelah diputuskan, kerjakan dengan sungguh-sungguh.') },
      { id: 'sungkan', title: 'Kalau rasa sungkannya masih besar', body:
        p('Mulailah dari bentuk yang paling ringan, yaitu bertanya sebelum mengubah: “Sebelum kuubah, aku mau pastikan murid pindahan tetap bisa didaftarkan. Bagaimana caranya?” Kamu tidak menolak apa pun. Kamu hanya menaruh fakta di atas meja, dan membiarkan orang yang lebih lama di sana melihatnya.',
          'Kamu juga bisa memilih salurannya. Pesan pribadi terasa lebih aman daripada kolom komentar yang dibaca semua orang. Setelah sepakat, tulis hasilnya di kolom komentar supaya alasannya tidak hilang.') +
        p('Setelah dua atau tiga kali, kamu akan melihat bagaimana tim itu menanggapi perbedaan. Kebanyakan akan menjawab biasa saja. Kalau setiap pertanyaan dibalas dengan “ikuti saja”, itu pun informasi penting tentang tempatmu bekerja, dan layak dibicarakan dengan atasanmu.') },
      { id: 'berubah', title: 'Siap juga untuk berubah pikiran', body:
        p('Keberanian berbeda pendapat datang satu paket dengan kesediaan untuk kalah. Kalau jawabannya masuk akal, katakan: “Oh, itu belum kepikiran. Kuubah sekarang.” Orang yang bisa mengatakan kalimat itu akan lebih mudah didengar pada kesempatan berikutnya.',
          'Hitung juga seberapa sering kamu membantah. Kalau hampir setiap komentar kamu debat, mungkin yang sedang bekerja adalah rasa tersinggung. Kalau tidak pernah sekali pun, mungkin ada yang sedang kamu telan.') },
      { id: 'benar', title: 'Kapan menurut memang pilihan yang tepat', body:
        ul('Aturan keamanan, hukum, atau privasi yang sudah ditetapkan. Kerjakan dulu, tanyakan alasannya sesudahnya.',
          'Gangguan sedang berlangsung, dan orang yang memimpin perbaikan meminta sesuatu.',
          'Gaya penulisan yang sudah disepakati tim sebelum kamu datang.') +
        p('Bahkan di sana, menurut tidak berarti diam. “Sudah kukerjakan. Nanti kalau sudah longgar, boleh ceritakan alasannya?” tetap bisa kamu kirim, dan biasanya disambut dengan senang.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w44-29-tiga-bentuk-balasan-review',
    title: 'Tiga Bentuk Balasan Review yang Bisa Langsung Dipakai',
    excerpt: 'Setuju, belum paham, atau tidak setuju. Tiga pola pendek dan enam komentar aplikasi antrean yang dibalas satu per satu, lengkap dengan pemeriksaan sebelum kirim.',
    tags: ['Code review', 'Praktik'],
    lead: 'Kamu tidak perlu mengarang gaya baru untuk setiap komentar. Hampir semuanya bisa dijawab dengan salah satu dari tiga bentuk, dan memilih bentuknya sudah separuh pekerjaan.',
    sections: [
      { id: 'pola', title: 'Tiga polanya', body:
        table(['Keadaanmu', 'Pola', 'Yang wajib ada'],
          ['Setuju', '“Sudah kuubah di [tempat].”', 'Di mana perubahannya'],
          ['Belum paham', '“Aku belum menangkap [bagian]. Boleh beri contoh kasusnya?”', 'Bagian yang gelap'],
          ['Tidak setuju', '“Kupilih [cara] karena [alasan]. Ada kasus yang terlewat?”', 'Alasan yang bisa diperiksa']) +
        p('Kolom ketiga adalah inti setiap pola. “Oke” menyatakan setuju tanpa memberi tahu apakah kodenya sudah berubah. “Maksudnya?” meminta penjelasan tanpa menunjukkan bagian mana. “Menurutku ini lebih baik” menolak tanpa bahan untuk dibahas.') },
      { id: 'pilih', title: 'Memilih bentuknya', body:
        fig('Dua pertanyaan sebelum mengetik', 'Jawab berurutan. Jangan melompat ke pertanyaan kedua.',
          row(ask('Aku paham maksud dan alasannya?'), arr('belum'), node('Belum paham', 'minta contoh kasus')),
          row(ask('Aku setuju?'), arr('ya'), node('Setuju', 'ubah, lalu sebut tempatnya'), arr('tidak'), node('Tidak setuju', 'alasan dan pertanyaan', true)),
          loop('Setelah dijelaskan, ulangi dari pertanyaan pertama.')) +
        p('Urutannya penting. Banyak perdebatan panjang terjadi karena seseorang menolak usul yang sebenarnya belum ia pahami. Kalau ragu antara belum paham dan tidak setuju, pilih belum paham. Pertanyaan lebih mudah diperbaiki daripada penolakan.') },
      { id: 'contoh', title: 'Enam komentar, enam balasan', body:
        p('Bahan contohnya aplikasi antrean puskesmas. Orang mengambil nomor dari HP, lalu datang saat gilirannya dekat.') +
        table(['Komentar', 'Bentuk', 'Balasan'],
          ['Nama <code>q</code> kurang jelas.', 'Setuju', '“Sudah jadi <code>nomorAntrean</code> di commit terakhir.”'],
          ['Nomor bisa diambil setelah loket tutup.', 'Setuju', '“Benar. Kini diperiksa di server memakai jam loket, plus satu tes.”'],
          ['Ini rawan kalau dipanggil bersamaan.', 'Belum paham', '“Bersamaan oleh dua orang, atau dua ketukan dari satu HP? Boleh beri contohnya?”'],
          ['Pakai pustaka tanggal saja.', 'Tidak setuju', '“Hanya satu format yang dipakai di sini, jadi kupakai bawaan. Ada kebutuhan lain yang terlewat?”'],
          ['Kenapa nomornya tidak direset tiap hari?', 'Setuju', '“Lupa kutangani. Kukerjakan siang ini, reset saat loket buka.”'],
          ['Suka tulisan “sebentar lagi giliranmu”.', 'Setuju', '“Makasih. Kupilih kata itu supaya orang tidak buru-buru naik motor.”']) +
        p('Perhatikan baris kelima. Bentuknya pertanyaan, dan jawabannya hanya satu kata jujur: lupa. Kamu tidak perlu mencari alasan yang lebih terhormat.') },
      { id: 'urut', title: 'Kapan mengirimnya', body:
        p('Balasan “belum paham” dan “tidak setuju” dikirim lebih awal, karena kamu menunggu jawabannya. Balasan “setuju” dikirim setelah kodenya benar-benar berubah. Menulis “sudah kuubah” sebelum mengirim perubahannya membuat pemeriksa mencari sesuatu yang belum ada.',
          'Kalau perbaikannya baru bisa dikerjakan nanti, sebutkan itu: “Setuju, kukerjakan besok pagi.” Dan kalau sengaja tidak dikerjakan di perubahan ini, tautkan tiketnya supaya tidak menguap.') },
      { id: 'uji', title: 'Satu pemeriksaan sebelum Kirim', body:
        p('Tanyakan: apakah pertanyaannya sudah terjawab? Kalau isinya hanya alasan, tulis ulang.') +
        checks('Balasanku siap dikirim kalau',
          'Orang yang belum membaca kodenya bisa mengerti isinya.',
          'Yang kusetujui memang sudah berubah, atau ada waktunya.',
          'Yang belum kupahami kusebut dengan jelas bagiannya.',
          'Penolakanku punya alasan yang bisa diperiksa orang lain.',
          'Aku tidak keberatan kalau seluruh tim membacanya.') },
      { id: 'lanjut', title: 'Kalau pemeriksa menjawab lagi', body:
        p('Satu balasan jarang menutup semuanya. Untuk komentar ketiga tadi, pemeriksa mungkin menulis, “Dua petugas loket yang memanggil nomor berikutnya pada detik yang sama.” Sekarang bagian gelapnya terang, dan kamu kembali ke pertanyaan pertama di gambar: apakah aku paham? Ya. Apakah aku setuju? Ya.',
          'Balasanmu berpindah bentuk: “Paham. Berarti nomor berikutnya harus diambil dan ditandai dalam satu langkah di basis data. Kukerjakan sekarang.” Menyebut ulang pemahamanmu seperti itu memberi pemeriksa kesempatan mengoreksi sebelum kamu menulis kodenya. Kalau ia menjawab “persis”, kamu bisa bekerja dengan tenang.') },
      { id: 'salah', title: 'Tiga balasan yang sebaiknya dihindari', body:
        vs('Perbaikan kecil pada balasan', 'Kurang menolong', 'Lebih menolong',
          ['“Done”, padahal baru separuh', '“Halaman ambil nomor selesai. Halaman loket besok.”'],
          ['“Di tempat lain juga begitu”', '“Pola ini kuambil dari halaman jadwal. Dua-duanya perlu diganti?”'],
          ['Diam, lalu menandai selesai', '“Tidak kuubah karena [alasan]. Keberatan?”']) +
        p('Baris ketiga paling merusak kepercayaan. Pemeriksa yang menemukan komentarnya ditutup tanpa jawaban akan memeriksa semua komentar lain dengan curiga.') },
      { id: 'batas', title: 'Kalau tiga bentuk ini tidak cukup', body:
        p('Kadang jawabannya “dua-duanya benar”. Kadang satu balasan butuh gambar. Kalau kamu sudah menulis lebih dari dua alinea, itu tanda untuk bicara langsung, lalu menuliskan keputusannya dalam satu kalimat di komentar supaya jejaknya ada.',
          'Dan untuk komentar kecil yang datang bersepuluh, kamu tidak perlu membalas semuanya. Satu pesan “semua soal nama sudah kuubah” sudah cukup, asalkan memang semuanya.') +
        p('Hari ini, ambil tiga komentar yang belum kamu balas dan beri huruf S, B, atau T di sampingnya sebelum mengetik. Kalau ketiganya mendapat S, periksa sekali lagi apakah kamu benar-benar paham yang kamu setujui, atau hanya ingin cepat selesai.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w44-30-balasan-yang-kamu-hapus',
    title: 'Balasan yang Kamu Hapus Sebelum Terkirim',
    excerpt: 'Setiap orang punya draf yang tidak pernah sampai ke siapa pun. Bandingkan versi pertama dan versi yang terkirim untuk mengenali apa yang biasanya memancingmu.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Draf yang dihapus tidak meninggalkan riwayat. Padahal di sana ada catatan paling jujur tentang apa yang kamu rasakan ketika pekerjaanmu dipertanyakan.',
    sections: [
      { id: 'ingat', title: 'Ingat satu draf', body:
        p('Pikirkan balasan panjang yang pernah kamu ketik lalu kamu hapus. Bisa untuk komentar review, pesan grup keluarga, atau email dari pelanggan. Tulis ulang versi pertamanya seingatmu, tanpa memperhalus.',
          'Di bawahnya, tulis apa yang akhirnya kamu kirim. Kalau kamu tidak mengirim apa pun, tulis “diam”. Itu juga sebuah jawaban.') +
        vs('Contoh pasangan draf', 'Yang dihapus', 'Yang terkirim',
          ['“Kalau dibaca tiketnya, sudah jelas kok.”', '“Ini mengikuti tiketnya. Mau kutambah catatan di kode?”'],
          ['“Dari dulu juga begini.”', '“Kuikuti cara lama. Sudah tidak dipakai ya?”'],
          ['Empat alinea tentang tenggat', '“Kukerjakan besok, hari ini belum sempat.”']) },
      { id: 'pancing', title: 'Apa yang memancing versi pertama?', body:
        p('Lihat lagi kalimat yang kamu balas. Bagian mana yang membuat jarimu bergerak?') +
        ul(b('Kata tertentu') + ', misalnya “kenapa”, “lagi”, atau “seharusnya”. Kamu mungkin membawa ingatan lama pada kata itu.',
          b('Orangnya.') + ' Kalimat yang sama dari orang lain mungkin tidak akan kamu balas sepanjang itu.',
          b('Waktunya.') + ' Pukul lima sore, perut kosong, komentar ketujuh belas.',
          b('Karena benar.') + ' Komentar yang tepat mengenai hal yang diam-diam sudah kamu ragukan sering memancing pembelaan paling panjang.') +
        p('Butir terakhir layak dipikirkan agak lama. Kalau kamu membela diri dengan sangat bersemangat, mungkin kamu sendiri belum sepenuhnya yakin.') },
      { id: 'tahan', title: 'Apa yang membuatmu berhenti?', body:
        p('Sesuatu menahan jarimu sebelum tombol Kirim. Mencari tahu apa itu berguna, karena kamu bisa memanggilnya lagi dengan sengaja. Barangkali kamu membaca ulang. Barangkali ada yang memanggil dan kamu harus berdiri. Barangkali kamu membayangkan orang itu membacanya.') +
        range('Seberapa lama jeda yang kamu perlukan?', 'Angka contoh. Isi dengan pengalamanmu sendiri.', 'menit', 60,
          { name: 'Soal selera', from: 1, to: 5 },
          { name: 'Pilihan yang kamu yakini', from: 10, to: 30 },
          { name: 'Terasa menyinggung', from: 30, to: 60, note: 'atau setelah tidur' }) +
        p('Kalau kamu tahu jeda yang biasanya cukup, kamu tidak perlu mengandalkan keberuntungan. Tulis drafnya, tutup, lalu kembali setelah waktu itu lewat.') },
      { id: 'sebaliknya', title: 'Atau justru terkirim', body:
        p('Mungkin yang kamu ingat adalah kejadian sebaliknya: versi pertama terkirim, dan kamu menyesal sebelum tulisannya selesai muncul. Apa yang terjadi sesudahnya?',
          'Kalau orangnya membalas dengan dingin, apakah kalian pernah membicarakannya lagi? Kalau ia tidak membalas, apakah kamu tahu kenapa? Banyak hubungan kerja menjadi kaku karena satu balasan yang tidak pernah diluruskan, dan kedua pihak mengira yang lain sudah lupa.') +
        quote('“Balasanku waktu itu ketus. Waktu itu aku sedang panik, dan komentarmu sebenarnya benar. Maaf ya.”') +
        p('Tiga kalimat itu boleh dikirim walaupun sudah lama. Jangan sertakan penjelasan panjang, nanti ia menjadi pembelaan babak kedua.') },
      { id: 'simpan', title: 'Tidak semua yang dihapus layak hilang', body:
        p('Ada draf yang dihapus karena kasar. Ada juga yang dihapus karena takut. Periksa punyamu termasuk yang mana.') +
        table(['Isi drafnya', 'Alasan menghapus', 'Sekarang'],
          ['Sindiran', 'Sadar itu menyakitkan', 'Biarkan hilang'],
          ['Alasan tentang keadaanmu', 'Tidak menjawab', 'Simpan kalau mengubah jadwal'],
          ['Fakta yang belum diketahui orang', 'Takut dianggap membantah', 'Sampaikan'],
          ['Pertanyaan yang terasa bodoh', 'Malu', 'Tanyakan']) +
        p('Dua baris terakhir adalah kerugian yang tidak terlihat. Tidak ada seorang pun yang tahu bahwa kamu punya informasi itu, jadi tidak ada yang akan menanyakannya.') },
      { id: 'penerima', title: 'Dan draf yang ditujukan kepadamu', body:
        p('Orang lain juga menghapus draf sebelum membalasmu. Kamu tidak akan pernah membacanya, tetapi kadang ada jejaknya: tanda “sedang mengetik” yang lama lalu hilang, atau jawaban “oke” yang terlalu pendek untuk pertanyaanmu.',
          'Kalau kamu melihat jejak itu, tanyakan apakah komentarmu tadi terdengar lebih keras daripada maksudmu. “Pertanyaanku tadi sungguh ingin tahu, ya, bukan teguran” sering membuat orang berani menulis versi yang tadinya ia hapus.') },
      { id: 'pola', title: 'Tulis polamu dalam satu kalimat', body:
        p('Setelah satu atau dua contoh, coba lengkapi: “Aku cenderung membela diri ketika [pancingan], dan yang menolongku adalah [penahan].” Misalnya, “Aku cenderung membela diri ketika ditanya di depan banyak orang, dan yang menolongku adalah membacanya sekali lagi dari HP.”',
          'Kalimat itu tidak perlu ditunjukkan kepada siapa pun. Kalau kamu nyaman, ia berguna juga untuk rekan dekatmu. Orang yang tahu bahwa kamu kaget ditanya di forum terbuka mungkin akan mengirim pertanyaannya langsung kepadamu.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        ol('Buat satu catatan bernama “draf”. Untuk satu pekan, ketik balasan yang membuatmu panas di sana, jauh dari tombol Kirim.',
          'Di akhir pekan baca semuanya. Garis bawahi fakta dan pertanyaan yang ternyata belum pernah kamu sampaikan.',
          'Kirim satu di antaranya, dalam dua kalimat.') +
        p('Kalau catatannya kosong sampai akhir pekan, mungkin komentar yang kamu terima memang baik-baik saja. Mungkin juga kamu langsung mengirim semuanya. Kotak keluarmu bisa memberi tahu yang mana, asalkan kamu membacanya sebagai penerima.') },
    ],
  },
];
