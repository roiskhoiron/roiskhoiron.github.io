import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, hub, receipt, range, anatomy, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w27-19-satu-jam-dengan-pemilik-lama',
    title: 'Satu Jam Bersama Pemilik Lama, Tanpa Membuka README',
    excerpt: 'Percakapan yang disiapkan bisa menggantikan berhari-hari menebak. Yang paling berharga sering muncul di akhir, dan tidak punya baris kode.',
    tags: ['Serah terima', 'Komunikasi'],
    lead: 'Pemilik lama datang membawa teh dan sedikit rasa bersalah. Kamu membawa selembar kertas. Apa yang tertulis di kertas itu menentukan apakah satu jam ini berguna.',
    sections: [
      { id: 'kertas', title: 'Mulai dari kertas, tinggalkan layar', body:
        p('Kalau pertemuan dibuka dengan README di layar, kalian akan membacanya bersama dari atas ke bawah. Pemilik lama menerangkan hal yang bisa kamu baca sendiri, dan waktunya habis di cara memasang basis data.',
          'Untuk aplikasi rumah kos yang kamu warisi, kertasmu hanya berisi lima baris. Kamar 7 yang dilewati saat penagihan. Tagihan pukul empat pagi. Denda sejak hari keenam. Satu tugas terjadwal yang namanya membingungkan. Dan satu pertanyaan terbuka yang sengaja kamu simpan di bawah.',
          'Empat yang pertama adalah hasil membaca. Kamu sudah menyaringnya sampai tersisa yang tidak bisa dijawab oleh kode. Itulah yang membuat pertemuan ini terasa ringan bagi orang yang ditanya.') },
      { id: 'cerita', title: 'Setiap keanehan punya cerita', body:
        p('Jawabannya keluar lebih cepat daripada dugaanmu:') +
        table(['Pertanyaan', 'Cerita di baliknya', 'Artinya sekarang'],
          ['Kenapa kamar 7 dilewati?', 'Ditempati penjaga kos, tinggal gratis', 'Penjaganya sudah pensiun, aturannya basi'],
          ['Kenapa pukul empat?', 'Pernah bertabrakan dengan pencadangan data', 'Masih berlaku, jangan digeser sembarangan'],
          ['Kenapa hari keenam?', 'Kesepakatan pemilik kos dengan penghuni', 'Hanya bisa diubah lewat pembicaraan'],
          ['Tugas bernama aneh itu?', 'Membersihkan berkas sementara', 'Aman, tinggal diganti namanya']) +
        p('Kolom ketiga lahir di dalam percakapan. Pemilik lama tahu sebabnya, kamu tahu keadaan hari ini, dan gabungan keduanya menghasilkan keputusan. Ia tidak tahu kamar 7 sudah disewakan kepada orang lain. Kamu tidak tahu siapa penghuni sebelumnya. ' + b('Masing-masing memegang separuh jawaban.')) },
      { id: 'kelima', title: 'Pertanyaan yang tidak berasal dari kode', body:
        p('Baris kelima di kertasmu berbunyi: “Apa yang paling kamu khawatirkan dari sistem ini?” Untuk pertama kalinya ia diam. Lalu tehnya ditaruh.') +
        chat('Menjelang menit kelima puluh', 'Masalah ini tidak akan pernah ditemukan dengan membaca kode.',
          { who: 'Kamu', text: 'Apa yang paling kamu khawatirkan setelah ini kupegang?', me: true },
          { who: 'Pemilik lama', text: 'Hmm. Layanan pesan pengingatnya masih pakai akunku. Kartunya juga kartuku. Aku lupa bilang.' }) +
        p('Tidak ada bug di sana. Programnya bekerja sempurna. Tetapi pada hari kartu itu diganti, semua penghuni berhenti menerima pengingat. Kamu akan membuka kode pengirim pesan, membacanya sampai larut, dan tidak menemukan apa-apa karena memang tidak ada yang salah di sana.') },
      { id: 'terhemat', title: 'Apa yang dibeli dengan satu jam', body:
        receipt('Kalau jam itu tidak pernah terjadi', 'Gambaran dalam kata, supaya bisa dibandingkan dengan satu jam mengobrol.', 'Jauh lebih dari satu jam',
          ['Menelusuri asal kamar 7', 'sehari berputar'], ['Menggeser jadwal tagihan', 'satu malam gagal'], ['Mengubah denda sepihak', 'penghuni marah'], ['Kartu berganti diam-diam', 'pengingat mati berhari-hari']) +
        p('Perhatikan jenis kerugiannya. Hanya baris pertama yang berupa waktumu sendiri. Tiga lainnya ditanggung orang yang tidak pernah ikut rapat: penghuni, pengelola, pemilik kos.',
          'Itulah alasan yang bisa kamu sampaikan ketika seseorang bertanya apakah pertemuan ini perlu. Kamu meminta satu jam dari satu orang untuk melindungi banyak orang lain.') },
      { id: 'sesudah', title: 'Lima belas menit setelah ia pergi', body:
        p('Percakapan yang bagus menguap dengan cepat. Sebelum membuka pekerjaan lain, lakukan tiga hal:') +
        ol(b('Rapikan catatannya selagi hangat.') + ' Tulis jawaban dengan kata-katamu sendiri, satu kalimat untuk setiap pertanyaan.',
          b('Kirim kembali kepadanya hari itu juga.') + ' Ia akan membetulkan yang keliru, dan sering menambahkan satu hal yang teringat di jalan.',
          b('Pilih satu yang mendesak.') + ' Dalam kasus ini akun layanan pesan, karena waktunya bergantung pada kartu orang lain.') +
        p('Kesalahan yang umum adalah langsung memperbaiki kamar 7 karena itu yang paling enak dikerjakan. Padahal kamar 7 sudah kamu pahami dan bisa menunggu sampai besok. Akun yang tagihannya dibayar orang lain bisa mati tanpa memberi tanda.') },
      { id: 'kalau', title: 'Kalau satu jam itu tidak tersedia', body:
        p('Tidak semua pemilik lama bisa ditemui. Ada yang sudah pindah perusahaan, ada yang memang sedang tenggelam di pekerjaan barunya. Kecilkan permintaannya: sepuluh menit panggilan suara, atau dua pertanyaan lewat pesan. Pilih pertanyaan terbuka tentang kekhawatiran dan satu keanehan yang menyangkut uang.',
          'Kalau orangnya benar-benar tidak terjangkau, alihkan pertanyaan yang sama kepada orang di sekitarnya: pengelola, bagian keuangan yang membayar tagihan, rekan yang pernah menggantikannya saat cuti. Jawabannya akan terpotong-potong, dan kamu harus menandai mana yang pasti serta mana yang dugaan. Itu tetap jauh lebih baik daripada menunggu sampai pengingatnya berhenti terkirim.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w27-20-ketika-ia-mendadak-diam',
    title: 'Ketika Pemilik Lama Mendadak Diam di Tengah Obrolan',
    excerpt: 'Empat pertanyaan dijawab sambil tertawa, lalu yang kelima membuatnya berhenti. Diam itu tanda baik, asalkan kamu tidak buru-buru mengisinya.',
    tags: ['Komunikasi', 'Serah terima'],
    lead: '“Ada satu hal,” katanya pelan, lalu berhenti. Kamu bisa mendengar kipas angin. Yang kamu lakukan dalam beberapa detik berikutnya menentukan apakah kalimat itu selesai.',
    sections: [
      { id: 'situasi', title: 'Situasinya', body:
        p('Kamu mengambil alih situs donasi sebuah yayasan. Obrolannya lancar. Pengurus lama menerangkan kenapa ada dua tombol donasi, kenapa kuitansi dikirim malam hari, dan kenapa satu program disembunyikan dari halaman depan. Semua dijawab sambil tertawa, karena semuanya sudah menjadi cerita lama.',
          'Lalu kamu bertanya apa yang paling ia khawatirkan. Senyumnya berhenti. Ia melihat ke meja, memutar gelas, dan berkata, “Ada satu hal.”',
          'Ruangan mendadak canggung. Naluri sopanmu ingin menolongnya keluar dari rasa tidak enak itu.') },
      { id: 'arti', title: 'Apa yang sedang ia lakukan', body:
        p('Pertanyaan tentang keanehan hanya meminta ia mengingat. Pertanyaan tentang kekhawatiran memintanya membayangkan sistem itu berjalan tanpa dirinya. Gambaran itu belum pernah ia susun, jadi butuh waktu.',
          'Bisa juga ia sedang menimbang apakah aman mengatakannya. Hal yang paling mengkhawatirkan sering menyangkut sesuatu yang belum sempat ia bereskan. Mengucapkannya terasa seperti mengaku lalai di depan orang yang baru dikenal.') +
        iceberg('Di balik “ada satu hal”', 'Contoh hal yang biasanya muncul setelah jeda, pada situs donasi seperti ini.', 'Jeda beberapa detik dan gelas yang diputar',
          'Laporan ke donatur besar masih disusun tangan', 'Rekening penerima pernah berganti dan satu halaman belum diperbarui', 'Nama domain dibayar dengan kartu pribadi', 'Hanya ia yang tahu kata sandi surel yayasan') },
      { id: 'jangan', title: 'Tiga cara menutup pintu tanpa sengaja', body:
        p('Kalimat-kalimat ini keluar dari niat baik, dan semuanya memberi jalan keluar tepat ketika ia hampir bicara:') +
        vs('Yang terucap dan yang terdengar', 'Kamu berkata', 'Ia mendengar',
          ['“Santai, nanti juga kelihatan”', 'Tidak perlu diceritakan'],
          ['“Soal server, ya?”', 'Cukup jawab iya, lalu selesai'],
          ['“Lho, kok belum dibereskan?”', 'Benar, ini memang memalukan']) +
        p('Yang kedua paling licin. Menawarkan tebakan terasa membantu, tetapi ia mengarahkan ingatannya ke tempat yang kamu pilih. Kalau yang mau ia katakan soal rekening, tebakanmu tentang server baru saja menggesernya.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah jeda', body:
        story('Menemani kalimat itu sampai selesai', 'Waktunya contoh. Langkah pertama yang tersulit, karena isinya tidak melakukan apa-apa.',
          { at: 'Detik 0–10', title: 'Diam bersama', text: 'Letakkan pena, jangan melihat layar. Hitung dalam hati kalau perlu.' },
          { at: 'Menit 1–3', title: 'Biarkan ia bercerita', text: 'Cukup “terus?” atau anggukan. Pertanyaan rinci disimpan dulu.' },
          { at: 'Menit 3–6', title: 'Tanya akibat dan waktunya', text: '“Kalau tidak diurus, kapan mulai terasa, dan siapa yang kena?”', tag: 'terpenting' },
          { at: 'Menit 6–8', title: 'Tanya langkah pertamanya', text: '“Kalau kamu di posisiku, apa yang kamu kerjakan lebih dulu?”' },
          { at: 'Menit 8–10', title: 'Tanya sekali lagi', text: '“Ada yang lain yang rasanya mirip?”', mood: 'up' }) +
        p('Pertanyaan terakhir sering menghasilkan temuan kedua. Setelah hal pertama terucap dan ternyata tidak ada yang marah, hal berikutnya keluar jauh lebih mudah.') },
      { id: 'balas', title: 'Kalimat yang menjaga pintu tetap terbuka', body:
        p('Begitu ia selesai, ucapkan terima kasih untuk hal yang tepat. Yang ia berikan adalah kejujuran, dan itulah yang perlu disebut.') +
        quote('“Makasih sudah bilang. Kalau tidak, aku pasti mencarinya di tempat yang salah. Kita bereskan bareng minggu ini, aku yang urus, kamu cukup kutanya kalau mentok.”') +
        p('Kalimat itu memindahkan beban ke pundakmu dengan jelas. Ia tidak lagi khawatir bahwa mengaku berarti mendapat pekerjaan tambahan. Orang yang merasa aman seperti ini biasanya masih mau dihubungi berbulan-bulan kemudian.',
          'Jangan menulis kekhawatirannya sebagai tuduhan di catatan rapat. “Domain dibayar dengan kartu pribadi, perlu dipindahkan sebelum [tanggal]” sudah cukup. Siapa yang lupa tidak perlu tercatat.') },
      { id: 'kosong', title: 'Kalau setelah jeda jawabannya “tidak ada”', body:
        p('Terima saja, lalu ubah sudutnya sedikit. “Kalau kamu cuti dua minggu, apa yang bakal bikin kamu dihubungi?” Pertanyaan ini lebih konkret dan tidak menyinggung kelalaian. Bila masih kosong, mungkin memang tidak ada, atau ia sedang lelah.',
          'Tinggalkan pintunya terbuka: “Kalau nanti teringat sesuatu, sekecil apa pun, kirim saja.” Banyak “aku lupa bilang” datang malam harinya lewat pesan pendek, saat ia sudah tidak lagi merasa sedang diperiksa.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w27-21-tanyakan-kekhawatirannya',
    title: 'Tanyakan Kekhawatirannya, Jangan Cuma “Ada Lagi?”',
    excerpt: '“Ada yang perlu aku tahu?” hampir selalu dijawab tidak. Satu pertanyaan lain memaksa orang membayangkan kerusakan, dan jawabannya jauh lebih kaya.',
    tags: ['Komunikasi', 'Risiko'],
    lead: 'Pertanyaan yang terlalu lebar membuat orang memeriksa ingatannya sekilas lalu berkata kosong. Pertanyaan yang tepat memberi ingatan itu sebuah tempat untuk berdiri.',
    sections: [
      { id: 'dua', title: 'Dua pertanyaan, dua cara mengingat', body:
        p('Bayangkan perawat senior yang akan pindah bagian. Kamu bertanya, “Ada yang perlu aku tahu?” Ia berpikir sebentar, melihat daftar tugas di papan, dan menjawab, “Kayaknya tidak, semua ada di papan.”',
          'Sekarang bertanyalah, “Apa yang paling kamu khawatirkan kalau malam ini kamu tidak ada?” Matanya berpindah dari papan ke lorong. “Lemari obat dingin. Pintunya kadang tidak rapat, aku selalu mendorongnya dua kali.”',
          'Pertanyaan pertama meminta daftar, jadi ia memeriksa daftar. Pertanyaan kedua meminta adegan. Untuk menjawabnya ia harus membayangkan malam tanpa dirinya, dan ' + b('di dalam bayangan itu muncul hal yang selama ini dikerjakan tangannya tanpa disebut.')) },
      { id: 'kenapa', title: 'Kenapa kekhawatiran menyimpan informasi', body:
        p('Rasa khawatir adalah ringkasan pengalaman. Orang tidak waswas pada bagian yang selalu berjalan baik. Ia waswas pada bagian yang pernah hampir gagal, yang bergantung pada satu orang, atau yang ia jaga dengan kebiasaan pribadi.',
          'Daftar tugas mencatat apa yang harus dikerjakan. Kekhawatiran mencatat di mana jarak antara aman dan celaka sangat tipis. Informasi jenis kedua jarang ditulis karena bentuknya perasaan, dan perasaan terdengar tidak pantas dimasukkan ke dokumen kerja.') +
        anatomy('Pertanyaan yang memancing adegan', 'Tiap bagian kalimat punya tugas. Kalau satu dihapus, jawabannya menyempit.',
          ['Apa yang paling', 'Memaksa memilih satu, sehingga ia tidak menjawab “banyak” atau “tidak ada”.'],
          ['kamu khawatirkan', 'Mengizinkan firasat. Ia tidak perlu punya bukti.'],
          ['setelah kamu pergi?', 'Mengeluarkan dirinya dari gambar, sehingga pekerjaan tangannya terlihat.']) },
      { id: 'keluar', title: 'Yang biasanya keluar', body:
        p('Pada sistem perangkat lunak, jawabannya cenderung jatuh ke beberapa kelompok. Hampir tidak ada yang berupa baris kode:') +
        hub('Isi kekhawatiran pemilik lama', 'Pakai sebagai telinga tambahan saat mendengarkan, jangan dibacakan sebagai daftar.', 'Kekhawatiran', 'hal yang dijaga diam-diam',
          ['Kepemilikan', 'Kartu, akun, atau nomor telepon pribadi'],
          ['Tanggal', 'Sertifikat, domain, atau kontrak yang habis masanya'],
          ['Pekerjaan tangan', 'Tugas akhir bulan yang tidak otomatis'],
          ['Satu titik rapuh', 'Bagian yang kalau mati menyeret yang lain'],
          ['Satu orang', 'Pemakai penting yang punya perlakuan khusus']) +
        p('Kalau jawabannya masih umum, misalnya “servernya agak rewel”, minta adegannya: “Terakhir kali rewel, apa yang terjadi?” Cerita satu kejadian selalu lebih berguna daripada penilaian.') },
      { id: 'lain', title: 'Dipakai di luar serah terima', body:
        p('Prinsip ini bekerja di mana pun seseorang menyimpan pengetahuan yang tidak ia sadari. Sebelum acara sekolah, tanyakan kepada panitia, “Bagian mana yang paling mungkin kacau besok?” Mereka akan menyebut colokan listrik di dekat panggung, dan masih ada waktu untuk membawa kabel panjang.',
          'Sebelum merilis fitur, tanyakan kepada setiap anggota tim hal yang sama. Ada latihan yang dikenal sebagai ' + b('pre-mortem') + ': bayangkan proyeknya sudah gagal, lalu ceritakan sebabnya. Cara kerjanya serupa. Dengan menganggap kegagalan sudah terjadi, orang tidak lagi merasa sedang bersikap pesimistis ketika menyebutkannya.') },
      { id: 'batas', title: 'Batas pertanyaan ini', body:
        ul('Kekhawatiran bukan ukuran bahaya yang tepat. Orang bisa cemas pada hal yang sudah lama diperbaiki, dan tenang pada hal yang sebenarnya rapuh.',
          'Ia hanya memunculkan risiko yang pernah terlintas. Yang sama sekali tidak diketahuinya tetap harus kamu cari sendiri.',
          'Kalau diajukan di menit pertama, ia terdengar seperti tuduhan. Dahului dengan pertanyaan ringan sampai suasananya hangat.',
          'Kalau atasan ikut duduk di sana, jawabannya cenderung menjadi sopan. Beri kesempatan bicara berdua.') +
        p('Karena itu, perlakukan setiap jawaban sebagai petunjuk arah. Periksa keadaannya hari ini sebelum mengubah apa pun. Lemari obat dingin mungkin sudah diganti minggu lalu, dan mendorong pintunya dua kali sudah tidak diperlukan.') },
      { id: 'pakai', title: 'Satu perubahan kecil dalam kebiasaan bertanya', body:
        p('Kamu tidak perlu membuang “ada lagi?”. Kalimat itu ramah dan cocok sebagai penutup. Cukup letakkan pertanyaan kekhawatiran sebelumnya, lalu diam sampai ada jawaban.',
          'Coba hari ini dengan orang yang pekerjaannya bersinggungan denganmu, tanpa menunggu ada yang pindah: “Dari yang kamu pegang sekarang, apa yang paling bikin kamu tidak tenang kalau ditinggal seminggu?” Kemungkinan besar kamu akan mendengar satu hal yang belum pernah muncul di rapat mana pun, dan masih ada waktu untuk membereskannya berdua.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w27-22-segan-mengganggu-pemilik-lama',
    title: 'Mitos “Tidak Enak Mengganggu Pemilik Lama”',
    excerpt: 'Menahan pertanyaan terasa sopan, tetapi berakhir dengan sebelas pesan pendek sepanjang minggu. Satu jam yang disiapkan justru lebih ringan untuk semua.',
    tags: ['Komunikasi', 'Mitos kerja'],
    lead: 'Kamu tidak mau merepotkan, jadi pertanyaanmu ditahan. Tiga hari kemudian semuanya bocor satu per satu, di sela pekerjaan barunya, tepat dalam bentuk yang paling mengganggu.',
    sections: [
      { id: 'segan', title: 'Kesopanan yang berbalik arah', body:
        p('Pemilik lama sudah pindah ke tim lain. Kamu melihatnya sibuk mengenal pekerjaan baru, sesekali tampak lelah. Menghubunginya terasa seperti menarik lengan orang yang baru berhasil keluar dari pintu.',
          'Maka kamu memutuskan untuk mencari tahu sendiri. Niatnya baik sekali. Sayangnya, kebutuhanmu akan jawaban tidak ikut hilang. Ia hanya menunggu sampai cukup mendesak, lalu keluar sebagai pesan: “Sori, cepet aja, ini kenapa ya?” Besoknya satu lagi. Lusanya dua.') +
        chat('Tidak mau mengganggu, versi nyatanya', 'Setiap pesan pendek. Setiap pesan juga memotong apa yang sedang ia kerjakan.',
          { who: 'Senin', text: 'Sori, tabel “rute_b” itu dipakai nggak?', me: true },
          { who: 'Selasa', text: 'Eh satu lagi, kenapa helm dihitung stok?', me: true },
          { who: 'Rabu', text: 'Maaf banget, kalau motor telat balik gimana ya?', me: true },
          { who: 'Pemilik lama', text: 'Bentar ya, lagi rapat.' }) },
      { id: 'terasa', title: 'Kenapa keyakinan ini terasa benar', body:
        ul(b('Pertemuan terlihat besar.') + ' Satu jam di kalender tampak seperti permintaan berat, sedangkan satu pesan tampak seperti tidak meminta apa-apa.',
          b('Bertanya terasa seperti mengaku kurang mampu.') + ' Rasa segan kepadanya kadang menyamarkan rasa malu pada dirimu.',
          b('Kamu membayangkan ia ingin melupakan proyek itu.') + ' Mungkin saja. Tetapi itu bayanganmu, dan ia belum pernah ditanya.',
          b('Budaya kita menghargai orang yang tidak merepotkan.') + ' Pujian itu membuat diam terasa seperti kebaikan.') },
      { id: 'hitung', title: 'Bandingkan bebannya', body:
        p('Yang melelahkan dari gangguan adalah perpindahannya. Setiap pesan membuatnya meninggalkan pekerjaan baru, mengingat kembali sistem lama, menjawab, lalu mencari lagi posisi terakhirnya. Lama jawabannya nyaris tidak penting.') +
        range('Waktu yang benar-benar terpakai', 'Angka contoh untuk membandingkan. Sebelas pesan dianggap masing-masing memotong 5 sampai 15 menit.', 'menit', 180,
          { name: 'Satu jam terjadwal', from: 50, to: 60, note: 'sekali berpindah' },
          { name: 'Sebelas pesan pendek', from: 55, to: 165, note: 'sebelas kali berpindah' }) +
        p('Dalam perhitungan paling murah hati pun keduanya setara. Bedanya, satu jam terjadwal bisa ia siapkan. Pesan pendek datang kapan saja, termasuk ketika ia sedang memperbaiki sesuatu yang genting. Kualitas jawabannya juga berbeda: “kayaknya nggak dipakai” yang diketik sambil rapat adalah bahan yang buruk untuk mengambil keputusan.') },
      { id: 'lega', title: 'Banyak orang justru lega ditanya', body:
        p('Coba berdiri di sisinya. Ia pergi dengan perasaan ada yang belum sempat diceritakan, hanya tidak ingat apa. Perasaan itu mengganjal. Ketika kamu datang membawa daftar, ingatannya terpancing dan ganjalannya keluar.',
          'Pertanyaan yang rapi juga menyampaikan pesan lain: pekerjaannya dibaca dengan sungguh-sungguh. Bagi orang yang merawat aplikasi rental motor itu bertahun-tahun, melihat penggantinya bertanya kenapa helm dihitung sebagai stok bisa terasa seperti penghargaan.',
          'Tentu tidak semua orang begitu. Kalau ia terlihat keberatan, kamu akan tahu setelah bertanya sekali, dengan sopan. ' + b('Itu lebih adil daripada memutuskan atas namanya bahwa ia tidak mau diganggu.')) },
      { id: 'minta', title: 'Cara meminta yang mudah diiyakan', body:
        quote('“Aku sudah baca kode dan dokumennya. Ada [jumlah] hal yang tidak kutemukan jawabannya, daftarnya kulampirkan. Boleh minta satu jam, [pilihan hari 1] atau [pilihan hari 2]? Setelah itu aku usahakan tidak mengirim pertanyaan satuan lagi.”') +
        p('Empat hal membuat pesan ini ringan. Ia menunjukkan bahwa kamu sudah berusaha. Daftarnya bisa dilihat, jadi tidak ada kejutan. Waktunya terbatas dan bisa dipilih. Dan ada janji yang menguntungkannya di ujung.',
          'Kalau pertanyaanmu melibatkan waktu kerja di tim barunya, beri tahu atasannya juga. Satu jam yang direstui terasa jauh berbeda dari satu jam yang harus ia curi.') },
      { id: 'benar', title: 'Kapan segan itu tepat', body:
        p('Rasa segan tetap punya tempat. Ada pertanyaan yang memang tidak pantas menghabiskan waktunya:') +
        table(['Keadaan', 'Sikap yang pas'],
          ['Jawabannya ada di halaman pertama dokumen', 'Cari dulu sendiri'],
          ['Kamu belum membuka kodenya', 'Tunda sampai punya daftar'],
          ['Ia sedang cuti atau berduka', 'Tunggu, kecuali ada yang benar-benar rusak'],
          ['Ia sudah pindah perusahaan', 'Minta sekali, singkat, dan terima kalau ditolak'],
          ['Sistem sedang mati dan hanya ia yang tahu', 'Hubungi sekarang, tidak perlu segan']) +
        p('Untuk keadaan di luar tabel itu, anggap rasa tidak enak sebagai pengingat untuk bersiap, dan bertanyalah setelah siap. Yang ia butuhkan darimu adalah pertanyaan yang sudah dipikirkan, dikirim satu kali.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w27-23-susunan-satu-jam-serah-terima',
    title: 'Susunan Satu Jam Serah Terima, Menit demi Menit',
    excerpt: 'Empat bagian dengan urutan yang sengaja: hari biasa, keanehan, kerusakan, lalu kekhawatiran. Lengkap dengan contoh catatan dan pesan penutupnya.',
    tags: ['Serah terima', 'Rapat'],
    lead: 'Satu jam bisa habis untuk nostalgia, atau untuk berkeliling folder. Dengan susunan sederhana, jam yang sama cukup untuk memindahkan hal-hal yang tidak tertulis.',
    sections: [
      { id: 'sebelum', title: 'Sebelum bertemu', body:
        p('Kita pakai contoh sistem pemesanan tiket sebuah bioskop kecil. Kamu akan memegangnya, dan pemegang lama memberimu satu jam pada hari Kamis.',
          'Sehari sebelumnya, kirim tiga hal: tujuan pertemuan dalam satu kalimat, daftar keanehan yang sudah kamu temukan, dan permintaan izin untuk mencatat atau merekam. Daftar yang dikirim lebih awal memberi ingatannya waktu untuk bekerja. Sebagian jawaban akan muncul saat ia sedang di perjalanan pulang.') +
        quote('“Besok aku mau memahami hal-hal yang tidak ada di dokumen. Daftarku ada [jumlah], terlampir. Boleh kucatat selama ngobrol? Hasilnya kukirim ke kamu dulu untuk dicek.”') },
      { id: 'susunan', title: 'Pembagian satu jam', body:
        story('Enam puluh menit yang dibagi empat', 'Menitnya patokan. Yang perlu dijaga adalah urutannya, dari yang ringan ke yang berat.',
          { at: 'Menit 0–10', title: 'Satu hari biasa', text: 'Ia bercerita dari pagi sampai malam: apa yang terjadi di sistem, siapa yang memakainya.' },
          { at: 'Menit 10–35', title: 'Daftar keanehan', text: 'Bahas satu per satu. Untuk setiap jawaban, tanyakan apakah alasannya masih berlaku.', tag: 'bagian terbesar' },
          { at: 'Menit 35–50', title: 'Rusak dan manual', text: 'Apa yang pernah gagal, dan apa yang masih dikerjakan dengan tangan.' },
          { at: 'Menit 50–60', title: 'Akun dan cemas', text: 'Kepemilikan, tagihan, dan apa yang paling ia khawatirkan.', mood: 'up' }) +
        p('Bagian pertama tampak seperti basa-basi, padahal di sana pekerjaan tersembunyi sering muncul. Cerita “pagi-pagi aku cek dulu kursi yang nyangkut” belum tentu masuk ke jawaban mana pun kalau kamu langsung membuka daftar.') },
      { id: 'catat', title: 'Cara mencatat supaya tetap mendengar', body:
        p('Jangan menyalin semua ucapannya. Siapkan tabel kosong dengan tiga kolom sejak awal, lalu isi dengan potongan pendek. Untuk bioskop tadi, hasilnya bisa seperti ini:') +
        table(['Hal', 'Alasan', 'Langkah'],
          ['Baris G tidak dijual', 'Kursinya rusak, menunggu suku cadang', 'Tanya bagian gedung, sudah diganti belum?'],
          ['Kursi dilepas setelah 7 menit', 'Pernah 5, banyak yang gagal bayar', 'Pertahankan, tulis alasannya'],
          ['Cek kursi nyangkut tiap pagi', 'Pembayaran kadang terputus', 'Otomatiskan, sementara masuk kalender'],
          ['Pesan tiket memakai nomor pribadinya', 'Dulu buru-buru', 'Pindahkan sebelum akhir bulan']) +
        p('Kolom langkah boleh kosong saat pertemuan. Yang tidak boleh kosong adalah alasan. Kalau ia menjawab “lupa”, tulis “lupa”. Itu tetap informasi, karena kamu jadi tahu bahwa pertanyaan itu harus dijawab dengan cara lain.') },
      { id: 'waktu', title: 'Kalau waktunya melenceng', body:
        p('Hampir selalu ada satu keanehan yang ceritanya panjang dan menyenangkan. Pada menit ke-30, lirik daftarmu. Kalau masih banyak yang tersisa, pilih yang menyangkut uang dan orang, lalu sisihkan yang lain untuk dijawab lewat tulisan.',
          b('Sepuluh menit terakhir jangan dikorbankan.') + ' Pasang pengingat di menit ke-50. Pertanyaan tentang akun pribadi dan kekhawatiran paling mudah tergusur, padahal hampir tidak ada cara lain untuk mengetahuinya.',
          'Kalau ia ingin menunjukkan sesuatu di layar, persilakan, tetapi batasi pada hal yang harus dilihat, misalnya cara memulihkan kursi yang tersangkut. Tur keliling folder bisa kamu lakukan sendiri nanti.') },
      { id: 'kirim', title: 'Kirim catatannya hari itu juga', body:
        p('Catatan yang dikirim pada hari yang sama akan dibaca selagi percakapannya masih segar. Buat pendek supaya ia benar-benar membacanya:') +
        quote('“Makasih untuk tadi. Ini catatanku, [jumlah] baris. Tolong lihat dua yang kutandai, aku tidak yakin menangkapnya dengan benar. Kalau ada yang teringat belakangan, balas saja di sini.”') +
        p('Menandai dua baris yang meragukan lebih efektif daripada meminta ia memeriksa semuanya. Permintaan “tolong dicek ya” yang terlalu umum biasanya dibalas “oke, bagus” tanpa dibuka. Setelah ia membetulkan, simpan catatan itu di dalam proyek supaya tidak tenggelam di percakapan.') },
      { id: 'periksa', title: 'Tanda pertemuannya berhasil', body:
        checks('Setelah satu jam itu',
          'Kamu bisa menceritakan satu hari biasa sistem itu tanpa melihat catatan',
          'Setiap keanehan punya alasan, atau tertulis “tidak ada yang ingat”',
          'Kamu tahu pekerjaan tangan apa yang harus dilakukan, dan tanggal terdekatnya',
          'Semua akun atas nama pribadi sudah masuk daftar',
          'Catatannya sudah dikirim dan dikoreksi') +
        p('Susunan ini bisa dipangkas. Untuk sistem yang jarang dipakai, dua puluh menit dengan bagian kedua dan keempat sudah memadai. Untuk sistem besar, jangan memperpanjang jadi tiga jam. Bagi menjadi beberapa pertemuan dengan jeda beberapa hari, karena pertanyaan terbaikmu biasanya muncul setelah kamu mencoba memakai jawaban dari pertemuan pertama.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w27-24-oh-iya-aku-lupa-bilang',
    title: '“Oh Iya, Aku Lupa Bilang”: Meninjau Kalimat Termahal',
    excerpt: 'Kalimat itu kadang datang sebelum kejadian, kadang sesudahnya. Telusuri apa isinya, kapan kamu mendengarnya, dan pertanyaan apa yang bisa memancingnya.',
    tags: ['Refleksi', 'Serah terima'],
    lead: 'Empat kata yang diucapkan sambil menepuk dahi. Bagi yang mengucapkan, itu hanya kelupaan kecil. Bagi yang mendengar, kadang itu penjelasan untuk satu minggu yang berantakan.',
    sections: [
      { id: 'ingat', title: 'Ingat satu yang paling mahal', body:
        p('Cari satu kejadian ketika seseorang mengucapkannya kepadamu. Mungkin tentang akun yang atas nama orang lain. Mungkin tentang laporan yang harus diunggah sebelum tanggal lima. Mungkin tentang tamu yang ternyata sudah diundang.',
          'Tulis kalimat lengkapnya seingatmu, lalu tulis apa yang terjadi karenanya. Jangan pilih yang paling dramatis. Pilih yang akibatnya masih kamu ingat dengan jelas, karena rinciannya yang akan kita pakai.') },
      { id: 'kapan', title: 'Kamu mendengarnya sebelum atau sesudah?', body:
        p('Waktu adalah pembeda terbesar. Kalimat yang sama bisa menjadi pertolongan atau penjelasan yang terlambat.') +
        fig('Kalimat yang sama di tiga waktu', 'Bagian yang disorot adalah waktu yang masih bisa kamu ciptakan dengan bertanya.',
          row(node('Saat serah terima', 'Jadi catatan biasa', true), arr(), node('Sebelum kejadian', 'Jadi peringatan mendadak'), arr(), node('Setelah kejadian', 'Jadi penjelasan'))) +
        p('Kalau kamu mendengarnya sebelum kejadian, ingat apa yang memancingnya. Apakah ia teringat sendiri, atau kamu kebetulan menanyakan hal di dekatnya? Kebanyakan orang menemukan bahwa ada pemicu kecil: sebuah nama yang disebut, layar yang dibuka, tagihan yang masuk.',
          'Kalau kamu mendengarnya setelah kejadian, tanyakan berapa lama jaraknya. Beberapa jam berarti orangnya mudah dihubungi. Beberapa hari berarti kamu lama mencari di tempat yang salah sebelum terpikir untuk bertanya kepadanya.') },
      { id: 'jenis', title: 'Termasuk jenis yang mana?', body:
        table(['Yang lupa dibilang', 'Kenapa terlupa', 'Pertanyaan pemancing'],
          ['Akun atau kartu pribadi', 'Selama lancar, tidak terlihat', '“Tagihannya masuk ke siapa?”'],
          ['Tugas akhir bulan', 'Tidak sedang akhir bulan', '“Apa yang kamu kerjakan tanggal satu?”'],
          ['Janji kepada seseorang', 'Hanya diucapkan', '“Siapa yang sedang menunggu sesuatu?”'],
          ['Langkah pemulihan', 'Sudah lama tidak rusak', '“Terakhir kali mati, kamu ngapain?”'],
          ['Perlakuan khusus', 'Sudah terasa wajar', '“Siapa yang tidak ikut aturan ini?”']) +
        p('Perhatikan kolom tengah. Hampir tidak ada yang terlupa karena ceroboh. Hal-hal itu sekadar tidak terlihat pada saat percakapan berlangsung. Kamu tidak bisa memperbaiki ingatan orang, tetapi kamu bisa menyebut saat dan keadaan yang membuatnya terlihat.') },
      { id: 'reaksi', title: 'Apa yang kamu katakan setelah mendengarnya?', body:
        p('Pertanyaan ini jarang diajukan, dan jawabannya menentukan apakah kalimat berikutnya akan sampai kepadamu. Coba ingat reaksimu: helaan napas, “ya ampun, kok baru bilang”, atau “oke, untung kamu ingat”?',
          'Kalau reaksimu cenderung yang pertama, ada kemungkinan orang di sekitarmu sudah belajar untuk menyimpan. Mereka teringat sesuatu, membayangkan wajahmu, lalu memutuskan menunggu. ' + b('Kabar yang terlambat sering lahir dari sambutan buruk terhadap kabar sebelumnya.')) +
        p('Kamu tetap boleh kecewa. Yang membantu adalah memisahkan urutannya: terima kabarnya dulu, bereskan akibatnya, lalu beberapa hari kemudian bicarakan bagaimana supaya hal serupa muncul lebih awal.') },
      { id: 'giliran', title: 'Kapan terakhir kali kamu yang mengucapkannya?', body:
        p('Balik lagi posisinya. Ingat saat kamu yang menepuk dahi. Apa isinya, dan apa yang akhirnya membuatmu ingat? Kalau yang memicunya adalah pesan panik dari orang lain, berarti kamu punya jenis pengetahuan yang hanya keluar ketika sudah ada kerusakan.',
          'Lalu pikirkan yang belum terucap. Adakah sesuatu yang baru saja terlintas saat kamu membaca daftar di atas? Kartu, tanggal, janji, seseorang yang menunggu? Kalau ada, kamu sedang berada di waktu terbaik untuk menyampaikannya, yaitu sebelum terjadi apa-apa.') },
      { id: 'langkah', title: 'Satu langkah sebelum hari berakhir', body:
        ol('Kirim satu “aku lupa bilang” kepada orang yang tepat. Tulis isinya, akibatnya kalau dibiarkan, dan tanggal terdekatnya.',
          'Kalau tidak ada yang terlintas, pilih satu pertanyaan pemancing dari tabel dan ajukan kepada orang yang pekerjaannya sedang kamu gantikan atau kamu bantu.',
          'Ketika jawabannya datang, balas dengan ucapan terima kasih sebelum hal lain.') +
        checks('Pesan “aku lupa bilang” yang menolong',
          'Menyebut hal yang terlupa dalam satu kalimat',
          'Menyebut kapan akibatnya mulai terasa',
          'Menyebut apa yang perlu dilakukan penerimanya',
          'Dikirim hari ini, walaupun terasa sepele') +
        p('Contohnya: “Aku lupa bilang, sertifikat situs pendaftaran diperpanjang manual tiap tiga bulan. Berikutnya tanggal [tanggal]. Caranya kutulis di bawah.” Kalimat itu tidak lagi mahal. Penerimanya mungkin hanya membalas “oke, makasih”, dan memang begitulah bunyi sebuah masalah yang batal terjadi.') },
    ],
  },
];
