import { p, ul, ol, b, quote, table, vs, checks, story, chat, dots, stack, quad, fig, node, arr, row, pair, iceberg, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w47-13-dua-rancangan-yang-sama-benarnya',
    title: 'Dua Rancangan yang Sama Benarnya, dengan Harga Berbeda',
    excerpt: 'Menahan jam pesanan atau memeriksanya di akhir? Keduanya masuk akal. Pelajari cara membandingkan pilihan lewat kejadian buruk yang ingin dicegah masing-masing.',
    tags: ['Rancangan', 'Pengambilan keputusan'],
    lead: 'Kamu berharap salah satu kolom di kertas itu terlihat bodoh. Setelah dibaca ulang, keduanya masuk akal, dan di situlah pembahasan yang sebenarnya bisa dimulai.',
    sections: [
      { id: 'kertas', title: 'Kertas yang tidak mau memihak', body:
        p('Ada satu latihan yang tidak enak dan sangat berguna: tulis alasan orang yang kamu debat, sebaik mungkin, seolah itu pendapatmu sendiri. Ambil contoh aplikasi pemesanan salon. Kamu ingin jam yang dipilih pelanggan ditahan lima menit. Rekanmu ingin jam itu baru diperiksa saat tombol Pesan ditekan.',
          'Kolom rekanmu ternyata terisi dengan mudah. Tidak ada jam yang tampak penuh padahal pelanggannya sudah menutup aplikasi. Tidak ada hitungan mundur yang harus dijaga dan dibersihkan. Untuk salon dengan tiga kursi, satu jam yang tertahan percuma bisa berarti satu pelanggan pergi ke tempat lain.',
          'Kolommu juga terisi. Pelanggan mengisi nama, memilih penata rambut, menulis catatan, dan jamnya tidak hilang di langkah terakhir. Ia merasa aman sejak sentuhan pertama.') },
      { id: 'sama', title: 'Benar menurut kejadian yang mana?', body:
        p('Kedua cara bisa dibuat dengan baik. Kedua cara juga pasti mengecewakan seseorang. Yang membedakan adalah siapa yang kecewa, kapan, dan seberapa sering.') +
        vs('Apa yang kamu beli, apa yang kamu bayar', 'Tahan lima menit', 'Periksa saat memesan',
          ['Pelanggan tenang mengisi formulir', 'Jam yang tampil selalu apa adanya'],
          ['Jam kosong bisa terlihat penuh', 'Jam bisa hilang di langkah terakhir'],
          ['Perlu membersihkan tahanan yang basi', 'Perlu menangani penolakan dengan ramah'],
          ['Terasa merugikan saat banyak yang batal', 'Terasa merugikan saat banyak yang berebut']) +
        p('Baris terakhir adalah kuncinya. Kedua cara punya musim buruknya sendiri. Kalian selama ini berdebat tentang cara yang lebih baik, padahal belum ada yang tahu musim mana yang sering datang ke salon itu.') },
      { id: 'takut', title: 'Dua ketakutan di balik dua cara', body:
        p('Coba baca lagi kedua kolom, lalu cari kejadian yang ingin dihindari. Rekanmu takut kursi kosong terlihat penuh. Kamu takut pelanggan kecewa di ujung. Begitu ditulis seperti itu, tidak ada lagi yang terdengar salah. Siapa yang mau membela kursi kosong atau pelanggan yang kecewa?',
          'Ketakutan juga membuka pilihan baru. Selama yang dibahas “tahan atau tidak”, jawabannya cuma dua. Setelah yang dibahas “jangan sampai pelanggan kecewa di ujung”, muncul jalan lain: periksa di akhir, simpan isian formulirnya, lalu tawarkan jam terdekat. Kekecewaannya mengecil tanpa ada jam yang ditahan.',
          'Itu sebabnya mundur dari cara menuju ketakutan hampir selalu layak dicoba. Kamu tidak kehilangan pendapatmu. Kamu hanya menyebut alasan terdalamnya.') },
      { id: 'server', title: 'Bagian yang tidak bisa ditawar', body:
        p('Di tengah semua pilihan itu, ada satu hal yang harus dijaga oleh cara mana pun: dua pelanggan tidak boleh mendapat kursi yang sama di jam yang sama. Ini tidak bergantung pada selera.',
          'Memeriksa di layar tidak cukup, sebab dua orang bisa menekan tombol hampir bersamaan. Kode yang bertanya “masih kosong?” lalu menyimpan pesanan juga belum cukup, karena ada celah waktu di antara keduanya. Penjagaannya harus ada di basis data, misalnya aturan unik untuk pasangan kursi dan jam mulai pada pesanan yang masih aktif. Kalau lama layanannya berbeda-beda, yang harus dicegah adalah jadwal yang bertumpuk, dan aturannya perlu disesuaikan.',
          'Memisahkan bagian yang wajib dari bagian yang bisa dipilih membuat diskusi lebih pendek. Kalian bisa langsung setuju pada yang wajib, lalu menghabiskan tenaga untuk sisanya.') },
      { id: 'jawab', title: 'Siapa yang bisa menjawab', body:
        p('Sekarang pertanyaannya sudah bisa diajukan ke luar ruangan: mana yang lebih sering terjadi di salon ini, dua orang berebut jam yang sama, atau orang batal di tengah jalan? Pemilik salon tahu jawabannya tanpa membuka laptop.') +
        table(['Pertanyaan', 'Siapa yang tahu', 'Cara mendapatkannya'],
          ['Seberapa sering rebutan jam?', 'Pemilik atau resepsionis', 'Telepon lima menit'],
          ['Berapa yang berhenti di formulir?', 'Catatan penggunaan aplikasi', 'Lihat datanya kalau sudah direkam'],
          ['Mana yang lebih menyakitkan?', 'Pemilik, dari sisi usaha', 'Minta ia bercerita tentang satu hari Sabtu'],
          ['Mana yang lebih mudah dirawat?', 'Kalian berdua', 'Bandingkan bagian yang harus dijaga']) +
        p('Perhatikan bahwa hanya baris terakhir yang bisa dijawab di dalam utas. Tiga lainnya butuh satu telepon atau satu kueri.') },
      { id: 'batas', title: 'Tidak semua perbedaan seimbang', body:
        p('Hati-hati menggunakan kalimat “dua-duanya benar” untuk menghindari keputusan. Kadang salah satu pilihan memang keliru: kata sandi disimpan apa adanya, atau uang dihitung dengan bilangan pecahan yang membulat diam-diam. Untuk hal seperti itu, tidak perlu dua kolom.',
          'Sebelum memakai cara ini, tanyakan apakah kedua pilihan sudah memenuhi syarat wajibnya. Kalau ya, kalian sedang memilih harga, dan harga paling enak dipilih oleh orang yang tahu isi dompetnya.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w47-14-kolom-kanan-yang-ternyata-kuat',
    title: 'Saat Kolom Alasan Lawanmu Ternyata Tidak Lemah',
    excerpt: 'Kamu menulis alasan rekanmu dengan jujur sambil berharap ia terlihat rapuh. Harapan itu tidak terkabul. Inilah yang sedang terjadi dan langkah sesudahnya.',
    tags: ['Pola pikir', 'Rancangan'],
    lead: 'Pulpenmu berhenti di baris keempat kolom kanan. Ada perasaan aneh di sana, separuh kesal, separuh lega.',
    sections: [
      { id: 'dua', title: 'Selembar kertas, satu garis di tengah', body:
        p('Kalian sudah dua hari berselisih soal aplikasi kantin sekolah. Kamu ingin siswa membayar saat memesan. Rekanmu ingin mereka membayar saat mengambil makanan. Pagi ini kamu membagi kertas menjadi dua kolom dan memaksa diri mengisi kolomnya dulu.',
          '“Anak yang sakit atau dijemput pulang tidak perlu mengurus uang kembali.” Hmm. “Orang tua yang belum mengisi saldo tidak membuat anaknya lapar.” Kamu menulis lebih pelan. “Penjaga kantin sudah hafal wajah anak-anak.”',
          'Kamu bersandar dan membaca ulang. Yang kamu harapkan adalah daftar yang mudah dicoret. Yang ada di depanmu adalah daftar yang ingin kamu tanda tangani.') },
      { id: 'sebenarnya', title: 'Apa yang baru saja terjadi', body:
        p('Selama dua hari kamu tidak pernah berhadapan dengan alasan rekanmu yang sebenarnya. Kamu berhadapan dengan versi yang ada di kepalamu, dan versi itu sudah kamu lemahkan tanpa sadar setiap kali menyiapkan jawaban.') +
        vs('Alasan yang sama, dua versi', 'Versi di kepalamu', 'Versi di kertas',
          ['“Ia malas membuat pembayaran”', 'Uang kembali untuk anak itu merepotkan'],
          ['“Ia takut hal baru”', 'Saldo kosong bisa membuat anak tidak makan'],
          ['“Ia terlalu percaya orang”', 'Penjaga kantin memang mengenal mereka']) +
        p('Rasa kesal yang muncul wajar. Kamu kehilangan lawan yang nyaman. Rasa leganya juga wajar, karena ternyata kamu tidak sedang bekerja dengan orang yang tidak masuk akal.') },
      { id: 'tanda', title: 'Tanda kamu masih mengisinya setengah hati', body:
        p('Kolom yang jujur dan kolom yang pura-pura jujur berbeda tipis. Periksa milikmu:') +
        ul('Ada kata seperti “katanya”, “mungkin dia pikir”, atau tanda kutip yang menyindir.',
          'Setiap baris di kolomnya langsung punya bantahan di kolommu.',
          'Kolommu berisi tujuh alasan, kolomnya dua.',
          'Kamu tidak akan mau ia membacanya.') +
        p('Kalau dua di antaranya cocok, ambil kertas baru. Kali ini bayangkan kamu ditugaskan menjelaskan pendapatnya di depan kepala sekolah, dan ia sendiri tidak bisa hadir. Kamu akan heran betapa cepat baris kelimanya muncul.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah pulpen berhenti', body:
        story('Dari kertas ke orangnya', 'Waktunya perkiraan. Jangan langsung menulis balasan di utas.',
          { at: 'Menit 0–2', title: 'Biarkan saja dulu', text: 'Jangan mencari bantahan untuk baris keempat.' },
          { at: 'Menit 2–4', title: 'Lingkari satu baris terkuat', text: 'Dalam contoh ini: anak yang tidak makan karena saldo kosong.', tag: 'paling berat' },
          { at: 'Menit 4–6', title: 'Lakukan hal yang sama padamu', text: 'Baris terkuatmu: antrean pendek karena tidak ada urusan uang.' },
          { at: 'Menit 6–8', title: 'Tulis satu pertanyaan', text: 'Adakah cara yang menjaga keduanya?', mood: 'up' },
          { at: 'Menit 8–10', title: 'Bawa kertasnya', text: 'Tunjukkan kolomnya dulu, baru kolommu.', mood: 'up' }) +
        p('Pertanyaan pada menit keenam tidak harus langsung punya jawaban. Kadang ternyata ada, misalnya pembayaran di muka yang tetap melayani anak dengan saldo kosong dan menagihkannya ke orang tua kemudian. Kadang memang harus memilih. Dalam dua kemungkinan itu, kamu datang dengan pemahaman yang lebih utuh.') },
      { id: 'ucap', title: 'Cara menyodorkannya', body:
        p('Menyerahkan kertas tanpa pengantar bisa membingungkan. Mulailah dengan sesuatu seperti ini:') +
        chat('Di samping mesin kopi', 'Percakapan contoh. Perhatikan siapa yang mendapat giliran memperbaiki.',
          { who: 'Kamu', text: 'Aku coba tulis alasanmu, takutnya selama ini aku salah tangkap. Yang kurang apa?', me: true },
          { who: 'Rekan', text: 'Hampir semua benar. Kurang satu: jaringan di kantin sering putus.' },
          { who: 'Kamu', text: 'Wah, itu aku tidak tahu sama sekali.', me: true }) +
        p('Kekurangan itu hadiah. Selama dua hari utas berjalan, soal jaringan tidak pernah tertulis, karena rekanmu mengira semua orang sudah tahu.') },
      { id: 'kalau', title: 'Kalau kolomnya memang lemah', body:
        p('Bisa juga setelah diisi dengan jujur, kolom kanan tetap kosong. Jangan buru-buru merayakannya. Kosong bisa berarti alasannya memang tidak ada, atau kamu belum pernah mendengarnya. Tanyakan sekali: “Selain ini, apa lagi yang membuatmu memilih cara itu?”',
          'Setelah ditanya dengan tulus dan tetap tidak ada, kamu boleh melanjutkan dengan pilihanmu. Bedanya sekarang, kamu tahu kenapa, dan rekanmu tahu bahwa ia sudah ditanya.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w47-15-cari-kejadian-yang-ditakuti',
    title: 'Di Balik Cara yang Dipertahankan Ada Kejadian yang Ditakuti',
    excerpt: 'Dua orang yang ngotot soal cara sering sedang mencegah dua masalah berbeda. Satu pertanyaan bisa memunculkan keduanya dan membuat pilihannya lebih mudah.',
    tags: ['Rancangan', 'Pemecahan masalah'],
    lead: '“Pakai antrean!” “Jangan, langsung saja!” Kalau didengar dari luar, mereka bertengkar soal teknologi. Kalau didengar pelan-pelan, mereka sedang bercerita tentang dua malam buruk yang berbeda.',
    sections: [
      { id: 'prinsip', title: 'Cara adalah jawaban, takut adalah soalnya', body:
        p('Ketika seseorang mempertahankan sebuah cara dengan gigih, biasanya ia pernah mengalami, atau bisa membayangkan dengan jelas, kejadian yang dicegah oleh cara itu. Ia melihat cara dan kejadiannya sebagai satu paket. Yang diucapkan hanya caranya.',
          'Kamu lalu menilai cara itu dengan kejadian yang ada di kepalamu sendiri. Tentu saja tidak cocok. Kalian memeriksa dua kunci dengan dua gembok yang berbeda, lalu saling menyalahkan kuncinya.',
          'Pertanyaan pembukanya sederhana: ' + b('“Kejadian buruk apa yang ingin kamu cegah?”') + ' Tanyakan kepada rekanmu, lalu jawab untuk dirimu sendiri.') },
      { id: 'contoh', title: 'Contoh: mengirim uang di aplikasi bank', body:
        p('Kalian membahas apa yang ditampilkan setelah nasabah menekan Kirim, sementara jawaban dari bank tujuan belum datang. Kamu ingin tombolnya langsung mati dan layarnya menunggu. Rekanmu ingin layarnya segera berkata “sedang diproses” supaya nasabah bisa pergi.') +
        fig('Dua cara, dua kejadian', 'Baris atas yang diperdebatkan. Baris bawah yang seharusnya dibahas.',
          row(pair(node('Caramu', 'Layar menunggu'), node('Kamu takut', 'Uang terkirim dua kali', true)), pair(node('Cara rekanmu', '“Sedang diproses”'), node('Ia takut', 'Nasabah panik melihat layar beku', true)))) +
        p('Setelah dua kotak bawah tertulis, terlihat bahwa keduanya bisa ditangani bersama. Uang terkirim dua kali dicegah di server: setiap permintaan membawa nomor unik, dan permintaan bernomor sama tidak diproses lagi. Dengan penjagaan itu, layar bebas berkata “sedang diproses” tanpa risiko yang kamu khawatirkan.',
          'Perselisihan tentang layar ternyata separuhnya soal server. Tidak ada yang menyadarinya selama kalian hanya menyebut cara.') },
      { id: 'timbang', title: 'Setelah kedua takut ada di meja', body:
        p('Kadang kedua ketakutan tidak bisa ditangani sekaligus, dan kalian harus memilih. Dua pertanyaan lanjutan ini mempermudahnya: seberapa sering kejadiannya, dan seberapa mahal kalau terjadi?') +
        quad('Menimbang dua kejadian buruk', 'Letakkan kedua kejadian di peta ini. Yang jatuh di pojok kanan atas ditangani lebih dulu.',
          ['Jarang', 'Sering'], ['Mahal', 'Murah'],
          [['Siapkan jalan keluar', 'Contoh: transfer nyangkut saat bank tujuan mati.'], ['Cegah sekarang', 'Contoh: kiriman ganda karena tombol ditekan dua kali.'], ['Biarkan', 'Contoh: teks terpotong di ponsel yang sangat kecil.'], ['Buat ringan', 'Contoh: nasabah menunggu sepuluh detik.']], 1) +
        p('Peta ini tidak memutuskan sendiri, tetapi mengubah bahan pembicaraan. Sekarang kalian bertanya apakah sebuah kejadian masuk kiri atau kanan, dan itu bisa dicari jawabannya.') },
      { id: 'kenapa', title: 'Kenapa orang jarang menyebutnya', body:
        ul('Baginya sudah jelas. Orang yang pernah begadang membereskan data ganda merasa tidak perlu menjelaskan kenapa data ganda itu buruk.',
          'Terdengar seperti ketakutan pribadi, dan orang ingin tampil rasional. Maka ia menyebut “praktik terbaik”.',
          'Tidak ada yang bertanya. Pertanyaan yang biasa muncul adalah “kenapa pakai cara itu?”, dan jawabannya cenderung berupa kelebihan caranya.') +
        p('Perhatikan bedanya dua pertanyaan itu. “Kenapa pakai cara itu” mengundang pembelaan. “Kejadian apa yang ingin kamu cegah” mengundang cerita, dan cerita jauh lebih sulit untuk disangkal atau disalahpahami.') },
      { id: 'lain', title: 'Berlaku di luar rancangan', body:
        p('Orang tua melarang anaknya pulang lewat pukul sembilan. Si anak ingin pukul sebelas. Tawar-menawar menghasilkan pukul sepuluh, dan keduanya tidak puas. Kalau ditanya, orang tua takut anaknya pulang sendirian lewat jalan gelap. Si anak takut melewatkan acara penutup bersama temannya.',
          'Dijemput pukul sebelas menyelesaikan kedua hal itu. Angka sepuluh tidak menyelesaikan satu pun. Dalam rancangan pun begitu: angka tengah antara dua cara sering menjawab nol dari dua ketakutan.') },
      { id: 'batas', title: 'Kapan pertanyaan ini tidak menolong', body:
        p('Ada kalanya jawabannya, “Tidak ada, aku hanya lebih suka begini.” Bagus, itu jawaban jujur, dan artinya kalian bisa melempar koin. Ada juga yang menjawab dengan kejadian yang hampir mustahil. Catat saja kejadian itu, tentukan apa yang dilakukan bila ia muncul, lalu lanjutkan.',
          'Dan jangan memakainya dengan nada menyelidik. “Memangnya apa sih yang kamu takutkan?” adalah kalimat yang sama dalam bentuk paling buruk. Kalau nadamu sedang tidak ramah, tunggu sampai besok.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w47-16-mitos-satu-cara-paling-benar',
    title: 'Mitos: Pasti Ada Satu Cara yang Paling Benar',
    excerpt: 'Soal hitungan punya kunci jawaban, rancangan punya daftar harga. Lihat kenapa kita terus mencari kuncinya, dan apa yang lebih berguna untuk ditanyakan.',
    tags: ['Rancangan', 'Pengambilan keputusan'],
    lead: 'Belasan tahun di bangku sekolah melatih kita mencari jawaban yang ada di halaman belakang buku. Pekerjaan ini tidak punya halaman belakang.',
    sections: [
      { id: 'asal', title: 'Kenapa rasanya pasti ada', body:
        p('Sebagian pekerjaanmu memang punya jawaban benar. Hasil penjumlahan belanja harus tepat. Tanggal lahir tidak boleh bergeser sehari karena zona waktu. Tes otomatis berwarna hijau atau merah, tidak ada warna di antaranya. Wajar kalau kebiasaan itu terbawa ke pertanyaan lain.',
          'Internet ikut menguatkannya. Kamu mencari “cara terbaik menyimpan gambar”, dan muncul sepuluh tulisan yang masing-masing terdengar sangat yakin. Kalau mereka berbeda, kesimpulan yang muncul adalah sembilan di antaranya keliru, dan tugasmu menemukan yang satu.',
          'Kemungkinan yang jarang terpikir: kesepuluhnya benar, untuk sepuluh keadaan yang berbeda.') },
      { id: 'harga', title: 'Rancangan datang dengan label harga', body:
        p('Ambil satu contoh. Aplikasi parkir perlu menampilkan jumlah tempat kosong di sebuah mal. Ada dua cara yang sama-sama jalan.') +
        table(['', 'Selalu dihitung langsung', 'Diperbarui tiap menit'],
          ['Yang kamu dapat', 'Angkanya paling segar', 'Halaman terbuka cepat dan server ringan'],
          ['Yang kamu bayar', 'Berat saat ribuan orang membuka bersamaan', 'Angkanya bisa ketinggalan semenit'],
          ['Cocok kalau', 'Tempatnya sedikit dan cepat penuh', 'Tempatnya banyak, angka kira-kira cukup'],
          ['Menyakitkan kalau', 'Akhir pekan panjang', 'Tinggal dua tempat dan sepuluh mobil berebut']) +
        p('Tidak ada kolom tanpa baris “yang kamu bayar”. Kalau seseorang menunjukkan cara yang hanya punya kelebihan, kemungkinan ia belum menemukan harganya, atau lupa menyebutkannya.') },
      { id: 'biaya', title: 'Akibat terus mencari kuncinya', body:
        receipt('Biaya mencari cara yang sempurna', 'Setiap baris terasa seperti ketelitian saat sedang dijalani.', 'Keputusan yang tertunda',
          ['Perbandingan alat', 'dua minggu, tetap ragu'],
          ['Debat tim', 'menjadi soal siapa benar'],
          ['Pengguna', 'menunggu versi yang belum ada'],
          ['Setelah memilih', 'cemas karena kelemahannya muncul']) +
        p('Baris terakhir paling merusak. Orang yang percaya pada satu cara terbaik akan menganggap setiap kelemahan sebagai bukti bahwa ia salah pilih. Ia pun mengganti arah di tengah jalan, menemukan kelemahan baru di pilihan berikutnya, dan mengulang dari awal.',
          'Orang yang tahu sedang membayar harga melihat kelemahan yang sama dengan tenang. “Ya, ini yang sudah kita perkirakan.”') },
      { id: 'ganti', title: 'Pertanyaan yang lebih berguna', body:
        p('Coba ganti “mana yang paling benar?” dengan tiga pertanyaan berikut. Jawabannya bisa ditemukan, dan bisa disepakati.') +
        ol(b('Mana yang memenuhi syarat wajib?') + ' Yang tidak memenuhi langsung gugur, tanpa perlu diperdebatkan.',
          b('Harga mana yang sanggup kita bayar?') + ' Untuk mal dengan lima ratus tempat, angka yang terlambat semenit hampir tidak terasa.',
          b('Kalau ternyata salah pilih, seberapa mahal berpindah?') + ' Kalau murah, pilih yang paling sederhana dan mulai.') +
        dots('Yang layak menentukan pilihanmu', 'Perbandingan dalam titik, tanpa pengukuran.',
          ['Keadaan nyata penggunamu', 5, 'Berapa banyak, kapan, di perangkat apa.'],
          ['Kemampuan tim merawatnya', 4, 'Yang canggih dan tidak dipahami akan ditinggalkan.'],
          ['Mudah diganti nanti', 4, 'Memberi izin untuk tidak sempurna.'],
          ['Yang sedang ramai dibicarakan', 1, 'Dibuat untuk keadaan orang lain.']) },
      { id: 'debat', title: 'Efeknya pada perdebatan', body:
        p('Selama kalian percaya ada satu kunci jawaban, perbedaan pendapat berarti salah satu dari kalian salah. Tidak ada yang mau menjadi orang itu, maka keduanya bertahan.',
          'Setelah kalian sepakat bahwa yang dipilih adalah harga, kalimatnya berubah: “Aku lebih rela angkanya telat semenit daripada halamannya macet di hari Sabtu.” Rekanmu bisa menjawab, “Aku juga, asal ada tulisan kapan terakhir diperbarui.” Tidak ada yang salah dalam percakapan itu, dan keputusannya sudah jadi.') },
      { id: 'benar', title: 'Kapan mitos ini benar', body:
        p('Untuk beberapa hal, pegang teguh satu jawaban. Kata sandi disimpan dengan fungsi hash khusus kata sandi. Isian pengguna tidak digabungkan mentah ke dalam perintah basis data. Uang tidak dihitung dengan bilangan pecahan biner yang bisa meleset sekian sen.',
          'Bidang-bidang itu sudah membayar mahal untuk menemukan jawabannya, dan mengulang eksperimennya dengan data penggunamu tidak bijak. Ciri umumnya: kesalahan di sana merugikan orang lain dan sulit ditarik kembali. Di luar wilayah itu, longgarkan peganganmu. Dua orang cerdas bisa memilih berbeda, dan keduanya pulang dengan aplikasi yang bekerja.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w47-17-kertas-dua-kolom',
    title: 'Kertas Dua Kolom untuk Perbedaan Pendapat yang Macet',
    excerpt: 'Lima langkah dengan selembar kertas: isi kolom lawan bicaramu dulu, tulis kejadian yang ditakuti, minta koreksi, lalu cari orang yang tahu jawabannya.',
    tags: ['Rancangan', 'Komunikasi'],
    lead: 'Alatnya selembar kertas bekas dan pulpen. Yang sulit adalah urutannya, karena kamu harus mulai dari kolom yang tidak kamu sukai.',
    sections: [
      { id: 'langkah', title: 'Lima langkahnya', body:
        ol('Bagi kertas menjadi dua kolom, satu untuk tiap pilihan.',
          'Isi kolom lawan bicaramu lebih dulu, sampai kamu sendiri hampir setuju.',
          'Di bawah tiap kolom, tulis satu kejadian buruk yang ingin dicegah.',
          'Tunjukkan kepada orangnya dan tanyakan, “Sudah pas?”',
          'Cari orang yang tahu mana dari dua kejadian itu yang lebih sering terjadi.') +
        p('Sediakan sekitar dua puluh menit untuk tiga langkah pertama. Kerjakan sendirian, sebelum bertemu siapa pun.') },
      { id: 'isi', title: 'Contoh yang diisi: jadwal posyandu', body:
        p('Kalian membuat aplikasi untuk kader posyandu. Data timbangan bayi diisi di lapangan, dan sinyalnya sering hilang. Kamu ingin data disimpan di ponsel dulu lalu dikirim saat ada sinyal. Rekanmu ingin aplikasi hanya bisa dipakai saat terhubung. Sudah dua hari kalian berputar di sana.') +
        table(['Hanya saat terhubung (rekanmu)', 'Simpan dulu di ponsel (kamu)'],
          ['Data langsung ada di satu tempat', 'Kader tetap bisa bekerja tanpa sinyal'],
          ['Tidak perlu menggabungkan dua catatan', 'Bayi tidak perlu menunggu jaringan'],
          ['Ponsel hilang tidak membawa data bayi', 'Tidak perlu mencatat di kertas lalu menyalin'],
          ['Lebih sedikit bagian yang bisa rusak', 'Kader tidak menyerah memakai aplikasinya'],
          [b('Takut: ') + 'berat bayi yang sama tercatat dua versi', b('Takut: ') + 'kader kembali ke buku tulis']) +
        p('Baris ketiga di kolom kiri baru muncul setelah kamu mengisinya selama sepuluh menit. Kalau berhenti di menit kedua, kamu akan melewatkan soal ponsel hilang, padahal itu data kesehatan anak-anak.') },
      { id: 'keempat', title: 'Langkah keempat tidak boleh dilewati', body:
        p('Godaannya besar: kolomnya sudah lengkap, kenapa tidak langsung memutuskan? Karena yang kamu tulis masih tebakanmu tentang isi kepala orang lain. Tunjukkan kertasnya.') +
        chat('“Sudah pas?”', 'Percakapan contoh. Satu koreksi mengubah baris paling bawah.',
          { who: 'Kamu', text: 'Ini alasanmu versi tulisanku. Sudah pas?', me: true },
          { who: 'Rekan', text: 'Tiga di atas pas. Yang kutakutkan bukan dua versi, tapi data lama menimpa yang baru.' },
          { who: 'Kamu', text: 'Oh. Itu beda, dan lebih gampang dicegah.', me: true }) +
        p('Dua versi data dan data lama yang menimpa data baru terdengar mirip, tetapi penanganannya lain. Yang kedua bisa dikurangi dengan menyimpan setiap penimbangan sebagai catatan baru yang punya waktu pengukuran, sehingga tidak ada yang perlu ditimpa. Tanpa pertanyaan “sudah pas?”, kamu akan memecahkan soal yang keliru.') },
      { id: 'kelima', title: 'Mencari orang yang tahu', body:
        p('Pertanyaan untuk langkah kelima harus menyebut kejadian, bukan pilihan teknis. Jangan bertanya kepada kader, “Lebih suka penyimpanan lokal atau selalu terhubung?” Tanyakan hal yang ia alami:') +
        quote('“Bu, dalam sebulan terakhir, pernah tidak bisa mengisi data karena sinyal? Kalau terjadi, biasanya Ibu bagaimana?”') +
        p('Misalkan jawabannya, “Hampir setiap jadwal. Saya tulis di buku, nanti malam disalin di rumah.” Selesai sudah. Kejadian yang kamu takutkan ternyata berlangsung setiap bulan, dan pilihannya condong ke penyimpanan di ponsel. Sebagai imbangannya, kalian memasang dua syarat dari kolom kiri: data di ponsel dienkripsi, dan dihapus setelah berhasil terkirim.') },
      { id: 'macet', title: 'Kalau tetap macet', body:
        ul(b('Kedua kejadian sama seringnya.') + ' Lihat mana yang lebih sulit diperbaiki setelah terjadi, lalu cegah yang itu.',
          b('Tidak ada yang tahu jawabannya.') + ' Coba cara paling sederhana di satu tempat, dan sepakati kapan hasilnya dilihat.',
          b('Kolomnya terus bertambah.') + ' Batasi lima baris. Alasan keenam jarang mengubah keputusan.',
          b('Pilihannya ternyata tiga.') + ' Tambah kolom. Cara ini tetap jalan sampai tiga, lebih dari itu saring dulu dengan syarat wajib.') },
      { id: 'cek', title: 'Sebelum kertasnya dilipat', body:
        checks('Kertasnya sudah bekerja kalau...',
          'Kolom lawan bicaraku sama panjangnya dengan kolomku.',
          'Ia sudah membacanya dan mengoreksi setidaknya sekali, atau berkata “pas”.',
          'Tiap kolom punya satu kejadian buruk yang bisa diceritakan.',
          'Ada satu orang di luar kami yang bisa menjawab mana yang lebih sering.',
          'Syarat dari kolom yang kalah tetap ikut masuk ke rancangan.') +
        p('Butir terakhir membuat kertas ini berharga walau pilihannya sudah jelas. Kolom yang tidak terpilih tetap berisi peringatan yang benar, dan rancangan akhirnya hampir selalu lebih baik setelah meminjam satu atau dua baris darinya.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w47-18-harga-mana-yang-kamu-pilih',
    title: 'Tiket Konser, Lima Menit, dan Harga yang Kamu Pilih',
    excerpt: 'Pilih satu dari dua cara menjual tiket, lalu periksa kenapa kamu memilihnya. Latihan kecil untuk mengenali ketakutan yang biasa mengemudikan rancanganmu.',
    tags: ['Refleksi', 'Rancangan'],
    lead: 'Tidak ada jawaban salah di latihan ini. Yang menarik adalah kecepatan jawabanmu, dan alasan yang datang sesudahnya.',
    sections: [
      { id: 'soal', title: 'Soalnya', body:
        p('Kamu merancang penjualan tiket konser dengan kursi bernomor. Seseorang menyentuh kursi B12, lalu masuk ke halaman isian: nama, nomor telepon, cara bayar. Apa yang terjadi pada kursi B12 selama ia mengetik?') +
        ul(b('Cara A.') + ' Kursi ditahan beberapa menit untuknya. Orang lain melihatnya terisi.',
          b('Cara B.') + ' Kursi tetap terbuka. Siapa yang lebih dulu selesai membayar, dia yang dapat.') +
        p('Pilih sekarang, sebelum membaca lanjutannya. Tulis hurufnya, lalu satu kalimat berisi alasannya. Jangan menulis “tergantung”, walaupun kamu benar bahwa memang tergantung.') },
      { id: 'takut', title: 'Apa yang kamu hindari?', body:
        p('Baca alasanmu, lalu ubah menjadi kejadian buruk. Kebanyakan jawaban masuk ke salah satu baris berikut.') +
        table(['Yang kamu hindari', 'Mungkin kamu orang yang...', 'Titik buta yang perlu dijaga'],
          ['Pembeli kecewa di langkah akhir', 'Membayangkan diri sebagai pengguna', 'Kursi yang tertahan percuma'],
          ['Kursi kosong yang tampak penuh', 'Memikirkan penjual', 'Rasa dicurangi pada pembeli'],
          ['Kode yang rumit', 'Pernah merawat kode seperti itu', 'Kerumitan yang pindah ke pengguna'],
          ['Calo yang menahan banyak kursi', 'Memikirkan penyalahgunaan', 'Aturan yang menyusahkan pembeli jujur']) +
        p('Kolom ketiga jangan dibaca sebagai teguran. Setiap kepekaan membawa bayangannya sendiri. Rekan yang memilih huruf lain kemungkinan sedang berdiri tepat di titik butamu, dan itu menjadikannya teman diskusi yang berharga.') },
      { id: 'geser', title: 'Ubah keadaannya', body:
        p('Sekarang periksa apakah pilihanmu bertahan ketika keadaannya berganti. Jawab satu per satu.') +
        story('Pilihan yang sama, panggung yang berbeda', 'Angkanya contoh. Catat di beat mana kamu mulai ragu.',
          { at: 'Panggung 1', title: 'Konser besar', text: 'Sepuluh ribu orang membuka halaman di menit yang sama.' },
          { at: 'Panggung 2', title: 'Pentas sekolah', text: 'Dua ratus kursi, terjual pelan selama sebulan.' },
          { at: 'Panggung 3', title: 'Kursi tidak bernomor', text: 'Yang dibeli hanya hak masuk, siapa pun duduk di mana saja.' },
          { at: 'Panggung 4', title: 'Bayar lewat transfer', text: 'Pembayarannya bisa butuh waktu satu jam.' }) +
        ul(b('Pilihanmu tidak pernah berubah.') + ' Coba tanyakan apakah kamu memegang prinsip atau kebiasaan. Panggung kedua biasanya tidak membutuhkan penjagaan seketat panggung pertama.',
          b('Berubah di setiap panggung.') + ' Kamu peka pada keadaan. Pastikan kamu juga bisa berhenti menimbang dan memilih.',
          b('Berubah di satu titik.') + ' Titik itu menunjukkan faktor yang paling kamu hargai. Tuliskan, karena itu bagian penting dari cara berpikirmu.') },
      { id: 'pengalaman', title: 'Dari mana kepekaan itu datang?', body:
        p('Ingat kejadian yang mungkin membentuk pilihanmu. Pernahkah tiketmu direbut orang ketika tinggal menekan Bayar? Pernahkah kamu begadang karena kursi yang tertahan tidak pernah lepas lagi? Pengalaman seperti itu membuatmu ahli dalam satu jenis masalah, dan cenderung melihat masalah itu di mana-mana.') +
        iceberg('Sebuah pendapat tentang kursi', 'Saat rapat, yang terdengar hanya bagian atasnya.', '“Menurutku harus ditahan”',
          'Kejadian yang pernah kamu alami', 'Pengguna yang kamu bayangkan', 'Bagian yang nanti harus kamu rawat sendiri', 'Aplikasi lain yang kamu jadikan patokan') +
        p('Coba lakukan hal yang sama untuk satu rekan yang sering berbeda pendapat denganmu. Kejadian apa yang mungkin ada di bawah permukaan pendapatnya? Kalau kamu tidak bisa menebak satu pun, kamu baru saja menemukan bahan obrolan makan siang.') },
      { id: 'nyata', title: 'Bawa ke rancanganmu sendiri', body:
        p('Pikirkan satu pilihan yang sudah berjalan di aplikasi yang kamu rawat, boleh soal stok, antrean, jadwal, atau kuota. Jawab dengan tiga baris: siapa yang diuntungkan pilihan itu, siapa yang sesekali dirugikan, dan apakah yang dirugikan mendapat penjelasan yang layak di layarnya.',
          'Baris ketiga sering kosong. Kita memilih harga dengan sadar, lalu lupa memberi tahu orang yang membayarnya. Pembeli yang membaca “Kursi B12 baru saja terjual, ini tiga kursi terdekat” membayar harga yang sama dengan pembeli yang melihat “Terjadi kesalahan”, tetapi rasanya sangat berbeda.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Buka fitur tadi, cari pesan yang dilihat orang yang kalah cepat, dan perbaiki kalimatnya. Sebutkan apa yang terjadi, lalu tawarkan jalan berikutnya. Perubahan sekecil itu bisa selesai sebelum makan siang.',
          'Kalau kamu tidak punya fitur seperti itu, ajak satu rekan mengerjakan soal B12 bersamamu. Tulis huruf masing-masing secara terpisah, buka bersamaan, dan tahan dulu keinginan untuk meyakinkannya. Tanyakan saja kejadian apa yang ia bayangkan.') },
    ],
  },
];
