// Bodies of "Seri Bertumbuh" (see meta.ts), written from the lessons of the owner's content plan and
// addressed to the reader. Numbers in the text and the illustrations are examples.
import type { DeckSlide, PostSlide } from '../../data';
import { p, ul, ol, b, c, h3, pre, quote, table, fig, node, arr, row, loop, story, stack, vs, checks, chat, iceberg, screens, range, halve, quad, cycle, anatomy, receipt, dots, type Full } from '../../blog-html';
import { parts } from './meta';

const [s0, s1, s2, s3] = parts.map((x) => x.slug);
const go = (slug: string, label: string) => `<a href="#blog/${slug}">${label}</a>`;
const next = (slug: string, text: string) => p(`${b('Berikutnya:')} ${text} ${go(slug, 'Lanjut baca →')}`);

// ───────────────────────────── Blog ─────────────────────────────

export const noteBodies: Record<string, Full> = {
  [s0]: {
    lead: 'Sebagian besar pekerjaan yang macet di tim software tertahan di antara dua orang, jauh dari baris kode mana pun.',
    sections: [
      { id: 'pagi-yang-macet', title: 'Tidak ada yang rusak, tetapi tidak ada yang bergerak', body:
        p('Kamu membuka laptop dengan perasaan ringan. Fitur yang kamu kerjakan sejak awal pekan sudah jalan. Tesnya hijau, kodenya rapi, dan kartunya sudah kamu geser ke kolom paling kanan.',
          'Lalu harinya berjalan seperti ini.') +
        story('Satu hari kerja tanpa bug', 'Cari baris kode yang salah di hari ini. Tidak ada satu pun.',
          { at: '09.00', title: 'Kartu digeser ke "selesai"', text: 'Kamu menulis satu kata di grup, lalu mengambil tugas berikutnya.', tag: 'lega', mood: 'up' },
          { at: '10.30', title: 'Pelanggan mencari tombolnya', text: 'Tim produk sudah mengumumkan fitur itu. Padahal versinya belum dirilis.', tag: 'salah paham', mood: 'down' },
          { at: '13.00', title: 'Tampilan pecah', text: 'Nama pengguna yang panjang menabrak tombol. Di gambar rancangan, namanya cuma dua kata.', tag: 'salah asumsi', mood: 'down' },
          { at: '15.00', title: 'Komentar "ini kurang tepat"', text: 'Tiga kata di review, tanpa penjelasan. Kamu memikirkannya sampai sore.', tag: 'salah dengar', mood: 'down' },
          { at: '21.00', title: 'Laptop dibuka lagi', text: 'Kamu merasa tertinggal dari semua orang, jadi kamu menambah jam kerja.', tag: 'lelah', mood: 'down' }) +
        p('Aneh, ya. Kompilernya tidak mengeluh. Server tidak mati. Kalau ada yang bertanya apa masalahnya, kamu mungkin menjawab "tidak ada", karena memang tidak ada pesan error yang bisa ditunjuk.',
          'Seri ini membahas hari-hari seperti itu.') },
      { id: 'yang-tidak-diajarkan', title: 'Soal latihan selalu lengkap, pekerjaan tidak', body:
        p('Kebanyakan dari kita belajar menulis kode lewat soal yang sudah selesai ditulis. Ada masukan, ada keluaran, dan ada satu jawaban yang bisa dicocokkan. Kalau hasilnya sama dengan kunci, kamu benar.',
          'Di tempat kerja, soalnya berbunyi, "Halamannya aneh, tolong dilihat ya." Halaman yang mana? Aneh bagi siapa? Sejak kapan? Sering kali separuh pekerjaan sudah lewat ketika tiga pertanyaan itu terjawab, dan jawabannya tidak ada di dalam editor. Jawabannya ada pada orang yang belum selesai bercerita.',
          'Karena itu wajar kalau kamu merasa jago menulis kode sekaligus canggung bekerja. Keduanya kemampuan yang berbeda. Yang satu dilatih bertahun-tahun, yang lain sering dianggap akan datang sendiri.',
          b('Kemampuan bekerja dengan orang bisa dipelajari dengan cara yang sama seperti kamu belajar debugging.') + ' Ada gejala yang bisa diamati, dugaan pertama yang biasanya keliru, dan langkah kecil yang bisa dicoba. Kamu tidak perlu berubah menjadi orang yang ramai di setiap rapat.') },
      { id: 'perjalanan', title: 'Tempat seri ini dalam perjalananmu', body:
        p('Kalau kamu mengikuti dari awal, ini seri terakhir dari empat. Masing-masing membahas satu tahap dalam umur sebuah software, dan tahap itu akan kamu lewati berulang kali dengan proyek yang berbeda.') +
        cycle('Empat tahap yang terus berputar', 'Tahap keempat membuat putaran berikutnya terasa lebih ringan, karena kamu yang menjalaninya sudah berubah.', 'Umur software',
          ['Membangun.', 'Mengubah permintaan satu kalimat menjadi fitur yang dirilis.'],
          ['Memperbaiki.', 'Mencari sebab ketika fitur itu rusak di tangan orang.'],
          ['Merawat.', 'Menjaga kode lama tetap bisa diubah.'],
          ['Bertumbuh.', 'Menjadi orang yang mampu melakukan semuanya bersama tim.']) +
        p(`Kamu boleh membaca seri ini tanpa tiga seri sebelumnya. Kalau ingin mundur, mulailah dari ${go('membangun-0-prolog', 'prolog Seri Membangun')}, lalu ${go('memperbaiki-0-prolog', 'Seri Memperbaiki')} dan ${go('merawat-0-prolog', 'Seri Merawat')}.`,
          'Ada alasan kenapa tahap ini ditaruh di belakang. Di awal, perhatianmu habis untuk membuat sesuatu jalan. Baru setelah beberapa kali rilis, kamu mulai melihat bahwa masalah yang sama datang lagi dengan baju berbeda: ada orang yang merasa sudah mengerti, dan tidak ada yang sempat memeriksanya.') },
      { id: 'dugaan-pertama', title: 'Dugaan pertama yang hampir selalu muncul', body:
        p('Saat pekerjaan macet karena orang, kepala kita cepat sekali menyediakan penjelasan. Penjelasannya pendek, terasa pasti, dan menunjuk seseorang.') +
        table(['Yang terjadi', 'Dugaan pertama', 'Yang layak diperiksa dulu'],
          ['Fitur diumumkan terlalu cepat', '"Dia tidak mendengarkan."', 'Apakah kata "selesai" punya arti yang sama bagi kalian?'],
          ['Tampilan rusak oleh data asli', '"Desainnya tidak realistis."', 'Apakah desainer pernah melihat data aslinya?'],
          ['Tiket dibuka lagi berkali-kali', '"QA cari-cari kesalahan."', 'Kapan QA pertama kali mendengar rencananya?'],
          ['Komentar review terasa tajam', '"Aku tidak cocok di sini."', 'Ada berapa masalah di dalam komentar itu?'],
          ['Pekerjaan terasa berat terus', '"Aku kurang pintar."', 'Seberapa cukup tidurmu beberapa pekan terakhir?']) +
        p('Dugaan di kolom tengah kadang benar. Ada rekan yang memang tidak mendengarkan, dan ada tempat kerja yang memang tidak sehat. Hanya saja dugaan itu menutup percakapan. Kolom kanan membukanya, dan ongkosnya cuma satu pertanyaan.',
          'Ambil baris pertama sebagai contoh. Kamu bisa menghabiskan malam dengan menyusun pesan panjang tentang siapa yang tidak membaca catatan rapat. Kamu juga bisa membuka catatan itu lebih dulu dan menemukan isinya cuma satu baris: "Tombol batal: selesai." Tidak ada keterangan soal pengujian, tidak ada tanggal rilis. Siapa pun yang membaca baris itu akan mengumumkannya ke pelanggan, termasuk kamu.',
          'Perhatikan apa yang terjadi pada kesalmu. Ia mungkin masih ada, tetapi sasarannya berpindah dari orang ke kalimat yang kurang lengkap. Kalimat jauh lebih gampang diperbaiki daripada orang, dan besok paginya kalian masih bisa bekerja bersama tanpa ada yang perlu dimenangkan.') },
      { id: 'tiga-lapisan', title: 'Tiga hal yang membuatmu tumbuh', body:
        p('Kalau semua gejala tadi dikelompokkan, jatuhnya ke tiga lapisan. Baca dari bawah, karena yang paling bawah menopang sisanya.') +
        stack('Tiga lapisan pertumbuhan', 'Setiap lapisan punya satu artikel lanjutan.',
          { name: 'Bahasa yang sama', does: 'Memastikan gambar di kepalamu dan di kepala orang lain cocok sebelum pekerjaan dimulai.', without: 'kamu membangun hal yang benar untuk pertanyaan yang salah.' },
          { name: 'Umpan balik yang tenang', does: 'Membuat koreksi mengalir ke dua arah tanpa ada yang merasa diadili.', without: 'kesalahan yang sama berulang, dan orang berhenti bertanya.' },
          { name: 'Diri yang terjaga', does: 'Menjaga tidur, rasa ingin tahu, dan alasanmu datang ke pekerjaan ini.', without: 'dua lapisan di atasnya terasa seperti beban tambahan.' }) +
        p('Urutan membacanya sengaja dibalik. Kita mulai dari bahasa, sebab hasilnya paling cepat terasa. Mungkin di rapat berikutnya. Lapisan diri dibahas terakhir karena butuh lebih banyak kejujuran, dan karena di sana juga kita membahas AI: alat yang mengubah cara mengetik kode, tetapi belum mengubah siapa yang harus menjawab telepon ketika hasilnya salah.',
          'Tesis seri ini sederhana. ' + b('Kariermu tumbuh secepat orang lain bisa bekerja denganmu, dan selama kamu sendiri masih sanggup menjalaninya.')) },
      { id: 'peta', title: 'Peta tiga artikel', body:
        h3('Part 1: Bahasa yang sama') +
        p(`Kamu akan membuat kamus kecil untuk kata "selesai", membawa data yang berantakan ke meja desainer, mengajak QA sebelum kode ditulis, dan menjelaskan hal teknis kepada pemilik usaha tanpa membuatnya merasa bodoh. Baca ${go(s1, b('Part 1: Satu Kata, Tiga Arti'))}.`) +
        h3('Part 2: Review tanpa drama') +
        p(`Isinya dua arah. Pertama, cara menghadapi dua puluh komentar di kodemu. Kedua, cara menulis komentar yang bisa dikerjakan orang lain. Ditutup dengan cara mengakhiri perdebatan panjang dan memilih kapan mengalah. Baca ${go(s2, b('Part 2: Kode Bukan Dirimu'))}.`) +
        h3('Part 3: Bertahan lama') +
        p(`Tentang hari-hari ingin berhenti, bedanya lelah dan tidak cocok, kerja dengan AI tanpa kehilangan pengertian, dan surat untuk kamu yang baru mulai. Kalau sekarang kamu sedang berat, boleh langsung ke sana. Baca ${go(s3, b('Part 3: Bertahan Lama'))}.`) },
      { id: 'cara-membaca', title: 'Cara membaca seri ini', body:
        p('Jangan coba semuanya sekaligus. Kebiasaan yang menyangkut orang lain butuh waktu supaya tidak terasa seperti teknik yang sedang dipraktikkan ke mereka.') +
        ol('Pilih satu gejala dari tabel di atas yang paling sering kamu alami.',
          'Baca bagian yang membahasnya, lalu ambil satu kebiasaan saja.',
          'Pakai pada satu kejadian nyata, dengan satu orang.',
          'Lihat apa yang berubah sebelum menambah yang lain.') +
        p('Ada batas yang perlu disebut dari awal. Seri ini menolong ketika orang-orang di sekitarmu pada dasarnya berniat baik. Kalau kamu bekerja di tempat yang menghukum orang karena bertanya, merendahkan, atau membuatmu merasa tidak aman, cara bicara yang lebih rapi tidak akan memperbaikinya. Mencari bantuan atau pindah adalah pilihan yang sah.',
          'Contoh angka dan situasi di seluruh seri ini hanya ilustrasi. Ganti dengan milikmu sendiri supaya terasa gunanya.') +
        next(s1, 'mulai dari satu kata yang paling sering bikin orang salah paham, yaitu "selesai".') }
    ]
  },

  [s1]: {
    lead: 'Kesepakatan baru ada ketika setiap orang bisa menyebutkan contoh yang sama. Anggukan saja belum cukup.',
    sections: [
      { id: 'selesai', title: 'Satu kata yang membuat semua orang mengangguk', body:
        p('Rapatnya singkat. Kamu menunjuk satu kartu, tombol batal untuk aplikasi pemesanan lapangan, dan berkata, "Ini selesai." QA mengangguk. Tim produk mengangguk. Semua kembali bekerja dengan perasaan enak.',
          'Malamnya, percakapan ini terjadi.') +
        chat('Satu kata, tiga arti', 'Tidak ada yang berbohong. Tiga orang memakai kata yang sama untuk tiga keadaan yang berbeda.',
          { who: 'Tim produk', text: 'Tombol batalnya di mana ya? Pengelola lapangan sudah pasang pengumuman.' },
          { who: 'Kamu', text: 'Lho, itu kan belum dirilis.', me: true },
          { who: 'Tim produk', text: 'Tadi pagi katanya sudah selesai?' },
          { who: 'QA', text: 'Aku malah baru mau mulai menguji besok.' },
          { who: 'Kamu', text: 'Maksudku kodenya yang selesai.', me: true }) +
        p('Refleks pertamamu mungkin menyusun pembelaan. Semua orang tahu fitur harus diuji dulu. Semua orang tahu rilisnya hari Kamis. Coba periksa kalimat "semua orang tahu" itu. Sering kali artinya hanya "aku tahu".',
          'Yang berbahaya dari salah paham jenis ini adalah ia bisa hidup lama tanpa ketahuan. Kalau jarak antara kode ditulis dan dirilis kebetulan pendek, tidak ada yang merasakannya. Begitu jaraknya melebar, yang pertama terkena biasanya orang luar.') },
      { id: 'kamus', title: 'Buat kamus kecil, minta contoh', body:
        p('Coba lihat jarak ketiga arti itu di garis waktu.') +
        range('Kapan fitur ini "selesai"?', 'Contoh garis waktu untuk satu fitur. Lebar batangnya adalah ketidakpastian yang tidak ikut terucap.', 'hari', 14,
          { name: 'Selesai ditulis', from: 2, to: 3, note: 'QA boleh mulai' },
          { name: 'Selesai diuji', from: 4, to: 7, note: 'pengumuman boleh disiapkan' },
          { name: 'Bisa dipakai', from: 6, to: 13, note: 'pelanggan boleh dihubungi' }) +
        p('Pertanyaan "sudah sepakat, ya?" tidak akan membongkar perbedaan ini, karena setiap orang memang setuju dengan gambar di kepalanya sendiri. Ganti dengan permintaan contoh: ' + b('"Kalau kartu ini selesai, apa satu hal yang bisa kita lihat saat itu juga?"') + ' Jawaban yang berbeda akan langsung kelihatan.',
          'Dari jawaban itu, tulis kamus sependek mungkin. Setiap baris cukup berisi dua hal: keadaan yang bisa dilihat, dan siapa yang boleh bergerak setelahnya. Bagian kedua sering terlupa, padahal itulah alasan orang bertanya "sudah selesai?".',
          'Untuk kata licin lain seperti "segera", "aman", atau "seperti yang lama", kamu tidak perlu kamus. Cukup satu orang mengulang kesepakatan dengan kalimatnya sendiri sebelum bubar, lengkap dengan orang, benda, dan waktu. Kalau ada yang menyahut "sebentar", kamu baru saja menghemat beberapa hari kerja.',
          'Ongkosnya ada. Papan tugas jadi punya lebih banyak kolom, dan jumlah kartu "selesai" di laporan akan turun sebelum orang terbiasa membacanya.') },
      { id: 'desainer', title: 'Mockup hanya menggambar hari yang cerah', body:
        p('Kamu menerima gambar rancangan halaman profil. Fotonya bagus, namanya dua kata, jabatannya pendek. Kamu membangunnya persis sampai ke jarak antarbagian. Lalu data asli masuk.') +
        screens('Layar yang sama, isi yang berbeda', 'Hanya layar pertama yang ada di gambar rancangan. Tiga lainnya tetap harus diputuskan seseorang.',
          { name: 'Di mockup', state: 'ok', text: 'Foto ada, nama dua kata' },
          { name: 'Data kosong', state: 'empty', text: 'Foto dan telepon belum diisi', button: 'Lengkapi' },
          { name: 'Sedang dimuat', state: 'loading', text: 'Mengambil data profil' },
          { name: 'Gagal dimuat', state: 'error', text: 'Sambungan terputus', button: 'Coba lagi' }) +
        p('Untuk setiap keadaan yang tidak digambar, keputusannya tetap dibuat. Kamu yang membuatnya, sendirian, sambil mengetik. Lingkaran abu-abu kosong adalah keputusan. Jabatan yang terpotong di tengah kata juga keputusan. Desainer tidak tahu bagian itu kosong, dan kamu tidak merasa sedang mendesain.',
          '"Desainnya tidak realistis" adalah penilaian, dan orang yang mendengarnya hanya bisa membela diri. Pertanyaan lebih berguna, apalagi kalau datang saat rancangannya masih coretan:') +
        ul('Kalau teksnya tiga kali lebih panjang, bagian mana yang mengalah?',
          'Kalau datanya kosong, apa yang tampil?',
          'Saat gagal dimuat, apa yang bisa dilakukan orang?',
          'Bagian mana di layar ini yang tidak boleh terpotong?') +
        p('Bawa pertanyaan bersama contohnya. Siapkan satu berkas data rekaan yang sengaja berantakan: nama satu kata, nama lima kata, tanpa foto, jabatan dua baris. Desainer memakainya saat menggambar, kamu memakainya saat menjalankan aplikasi. Kalian jadi melihat kerusakan yang sama sebelum orang lain melihatnya.',
          'Simpan daftar ini untuk layar yang isinya datang dari pengguna. Layar sambutan dengan teks tetap hampir tidak punya kejutan, dan coretan yang dibuat hanya untuk memilih arah tidak perlu dihujani pertanyaan soal data kosong.') },
      { id: 'qa', title: 'Kamu menguji yang kamu harapkan', body:
        p('Tiket vouchermu dibuka lagi oleh QA, untuk kelima kalinya. Gampang sekali menyimpulkan bahwa orang ini cari-cari kesalahan. Sebelum percaya, buka lagi kelima catatannya dan tanya: mana yang sebenarnya tidak akan pernah terjadi pada pengguna?',
          'Biasanya kamu akan menemukan pola lain. Saat menguji sendiri, setiap skenariomu dimulai dengan niat baik dan berjalan lurus sampai berhasil. Tidak ada yang mundur di tengah jalan, menekan tombol dua kali, atau memakai dua HP sekaligus. Kamu mengulang cerita yang sama dengan cerita yang kamu bayangkan saat menulis kode, jadi tentu saja hasilnya lolos.',
          'Contoh yang mahal: belanja Rp80.000, voucher Rp30.000, dibayar dari saldo Rp50.000. Pesanannya dibatalkan, dan sistem mengembalikan Rp80.000 karena kode pembatalan memakai harga pesanan. Kode itu ditulis jauh sebelum ada voucher. Kamu tidak menyentuhnya, jadi kamu juga tidak terpikir mengujinya.') +
        fig('Kapan pertanyaan QA datang', 'Pertanyaannya sama. Yang berbeda adalah berapa banyak yang harus dibongkar untuk menjawabnya.',
          row(node('Rencana', 'Ubah satu kotak di kertas', true), arr(), node('Kode ditulis', 'Ubah rancangan dan tes'), arr(), node('Menjelang rilis', 'Bongkar, uji ulang, tunda'), arr(), node('Di tangan pengguna', 'Tambah minta maaf')),
          loop('Setiap temuan yang terlambat mengirimmu kembali ke kotak kode.')) +
        p('Cobalah duduk dua puluh menit dengan QA sebelum menulis kode. Ceritakan rencananya, lalu catat pertanyaannya di tiket. Tiket itu mungkin tetap dibuka lagi, karena ada hal yang baru kelihatan setelah aplikasinya disentuh. Jumlahnya saja yang berkurang.',
          'Saat QA menemukan sesuatu, balas dengan akibat yang ia cegah: "Makasih, ini bisa membuat orang menggandakan saldo." Untuk menulis kalimat itu, kamu harus memahami bug-nya dulu. Kalau kamu tidak setuju bahwa itu bug, katakan dengan alasannya. Terima kasih yang pura-pura gampang tercium.') },
      { id: 'menerjemahkan', title: 'Menjelaskan tanpa merendahkan', body:
        p('Kamu presentasi di depan pemilik rumah makan tentang stok yang terlambat tersinkron. Ada gambar kotak dan panah, ada istilah ' + c('race condition') + '. Kamu bertanya, "Ada pertanyaan?" Ruangan hening. Kamu lega, dan itulah masalahnya.',
          'Hening berarti orang yang paling tahu soal jam ramai dan pembeli yang marah tidak sadar bahwa masalah merekalah yang sedang dibahas. Istilah teknis, tanpa kamu niatkan, melindungimu dari pertanyaan yang belum bisa kamu jawab.') +
        vs('Dari cara kerja sistem ke yang dialami orang', 'Untuk sesama programmer', 'Untuk pemilik usaha',
          ['Ada race condition pada stok rendah', 'Porsi terakhir bisa terjual dua kali'],
          ['Sinkronisasi tiap 15 menit', 'Kasir sebelah terlambat tahu sampai 15 menit'],
          ['Validasi hanya di sisi klien', 'Orang bisa mengubah harga sebelum mengirim'],
          ['Butuh migrasi data', 'Aplikasi tutup sebentar malam itu']) +
        p('Siapkan tiga hal saja. Satu gambar yang tidak butuh keterangan panjang. Satu akibat, lengkap dengan siapa yang mengalaminya. Satu pilihan yang harus diambil, beserta harga tiap jawabannya. Lalu ganti "ada pertanyaan?" dengan "kejadian seperti ini pernah terjadi di sini?". Orang lebih mudah bercerita daripada mengaku bingung.',
          'Sebelum rapat, coba dulu pada seseorang di rumah dan minta ia menceritakan ulang. Perumpamaan yang malah menambah penjelasan sebaiknya dibuang.',
          'Menyederhanakan ada batasnya. Jangan buang bagian yang mengubah keputusan, misalnya bahwa jual ganda masih mungkin terjadi dalam jeda yang lebih pendek. Dan jangan memakai nada bicara kepada anak kecil. Mereka ahli di bidangnya, hanya belum pernah mendengar istilahmu.') },
      { id: 'pola', title: 'Pola yang sama di keempat percakapan', body:
        p('Produk, desainer, QA, dan pemilik usaha tampak seperti empat masalah yang berbeda. Kalau diperhatikan, obatnya mirip: bawa sesuatu yang konkret, dan bawa lebih awal.') +
        table(['Dengan siapa', 'Yang kamu bawa', 'Waktu terbaiknya'],
          ['Tim produk', 'Satu contoh keadaan "selesai"', 'Sebelum tanggal diumumkan'],
          ['Desainer', 'Data rekaan yang berantakan', 'Saat rancangan masih coretan'],
          ['QA', 'Rencana dan daftar fitur yang tersentuh', 'Sebelum kode ditulis'],
          ['Pemilik usaha', 'Satu gambar, satu akibat, satu pilihan', 'Sebelum keputusan diambil']) +
        p('Contoh memaksa gambar di kepala keluar dan diletakkan di meja. Setelah ada di meja, berbeda pendapat pun jadi lebih mudah, karena kalian menunjuk benda yang sama.') },
      { id: 'telanjur', title: 'Kalau salah pahamnya sudah telanjur', body:
        p('Kamu tidak selalu sempat mencegah. Kadang pengumumannya sudah terpasang dan pesan bernada kesal sudah masuk ke grup. Urutan yang menolong dimulai dari orang yang terkena akibatnya: beri tahu pengelola lapangan apa yang bisa ia lakukan malam ini, baru bahas penyebabnya besok.',
          'Saat membahas penyebab, bacalah ulang apa yang benar-benar tertulis seolah kamu orang baru di tim. Sebutkan bagianmu lebih dulu, misalnya "aku menulis selesai tanpa bilang belum diuji". Kalimat itu biasanya membuat orang lain ikut menyebutkan bagiannya, dan dari sana kamus kecil tadi bisa ditulis bersama. Tahan keinginan untuk mengutip bukti di grup besar. Kamu mungkin menang di sana, lalu kehilangan rekan yang mau bertanya lebih awal.') },
      { id: 'batas', title: 'Kapan ini berlebihan', body:
        p('Semua kebiasaan tadi memakan waktu. QA yang kamu ajak berdiskusi kehilangan jam untuk menguji pekerjaan orang lain. Penjelasan sepuluh menit yang jernih bisa butuh dua jam persiapan.',
          'Jadi pakai seperlunya. Kalau salah pahamnya hanya memakan lima menit dan bisa diperbaiki sendiri, langsung kerjakan. Mengganti teks tidak perlu mengundang QA. Rekan yang sudah lama bekerja bersamamu sering cukup dengan setengah kalimat. Dan sesama programmer, istilah "race condition" lebih cepat dan lebih tepat daripada cerita porsi terakhir.',
          'Perlambat ketika kesepakatannya akan diteruskan ke orang luar, menyangkut tanggal atau uang, atau sulit ditarik kembali.') },
      { id: 'mulai', title: 'Mulai dari sini', body:
        checks('Pilih satu untuk dicoba pada pekerjaan yang sedang berjalan',
          'Minta tiga orang menyebutkan satu hal yang bisa dilihat ketika tugas ini selesai.',
          'Tulis kamus "selesai" dengan dua kolom: keadaannya, dan siapa yang boleh bergerak.',
          'Tempelkan nama terpanjang yang bisa kamu bayangkan ke satu gambar rancangan.',
          'Ajak QA dua puluh menit sebelum menulis fitur berikutnya.',
          'Tulis satu istilah yang sering kamu pakai sebagai kejadian yang dialami pengguna.',
          'Tutup satu rapat dengan mengulang hasilnya memakai kalimatmu sendiri.') +
        next(s2, 'setelah bahasanya sama, orang akan mulai mengomentari hasil kerjamu. Itu kabar baik, walau awalnya tidak terasa begitu.') }
    ]
  },

  [s2]: {
    lead: 'Review menjadi ringan ketika kedua pihak memandangi kode yang sama, bukan saling memandangi.',
    sections: [
      { id: 'dua-puluh', title: 'Notifikasi yang tidak berhenti', body:
        p('Kamu mengirim perubahan sepanjang seratus empat puluh baris. Setengah jam kemudian ada komentar pertama, soal nama variabel. Gampang. Lalu satu lagi, dan satu lagi. Sebelum makan siang jumlahnya dua puluh.',
          'Yang masuk ke kepala adalah angkanya. Dua puluh. Rekan di sebelahmu kemarin cuma dapat dua. Kesimpulan "aku tidak cocok di sini" terasa seperti hitungan matematika.',
          'Coba tes sederhana: tanpa melihat layar, sebutkan isi lima di antaranya. Kebanyakan orang hanya ingat satu atau dua. Kamu ternyata bereaksi terhadap jumlah, dan jumlah belum mengatakan apa-apa tentang isinya.') +
        halve('Dari vonis menjadi daftar kerja', 'Contoh hasil memilah dua puluh komentar pada satu review.',
          [20, 'Semua komentar, dengan ukuran kotak yang sama.'],
          [10, 'Setelah kerapian dan satu pujian dipisahkan.'],
          [6, 'Setelah pertanyaan sungguhan dijawab.'],
          [3, 'Setelah yang membahas hal sama digabung. Ini masalahnya.']) +
        p('Hitung masalahnya. Dari dua puluh, yang perlu dipikirkan serius cuma tiga.') },
      { id: 'memilah', title: 'Pilah dulu, baru kerjakan', body:
        p('Alat review menampilkan semua komentar dengan bentuk yang sama, diurutkan menurut nomor baris. Permintaan menghapus baris kosong bisa berdiri tepat di sebelah peringatan bahwa uang disimpan sebagai ' + c('double') + '. Kalau kamu mengerjakan dari atas, yang mudah selesai dulu dan yang penting tertinggal dengan alasan "nanti saja".',
          'Jadi baca semuanya sekali tanpa membalas. Tugasmu di putaran ini hanya memberi label.') +
        ul(b('Harus.') + ' Sesuatu akan rusak, bocor, atau membingungkan pengguna. Kerjakan pertama.',
          b('Tanya.') + ' Reviewer memang ingin tahu alasanmu. Jawab, atau akui belum memikirkannya.',
          b('Rapi.') + ' Nama, spasi, urutan. Kerjakan terakhir, sekaligus.') +
        p('Untuk label tanya, waspadai balasan panjang yang isinya alasan: waktunya mepet, halaman lain juga begitu, sebenarnya sudah tahu. Setelah tiga alasan, pertanyaannya sering masih belum terjawab. Balasan seperti ini lebih menolong: "Aku meniru halaman profil dan belum memikirkan alasannya. Di halaman ini sebaiknya diperiksa kapan?"',
          'Mengaku tidak tahu di tempat yang dibaca seluruh tim memang tidak nyaman. Itu harga yang nyata. Gantinya, kamu mendapat pengetahuan yang tidak akan muncul di komentar mana pun kalau kamu diam.',
          'Kalau komentarnya cuma tiga, lewati semua ini dan langsung kerjakan.') },
      { id: 'terasa-pribadi', title: 'Kenapa kritik kode terasa pribadi', body:
        p('Kode berisi keputusan: nama yang kamu pilih, urutan yang kamu susun, kasus yang kamu anggap mungkin terjadi. Ketika seseorang bilang keputusan itu keliru, telinga kita gampang menangkapnya sebagai "cara berpikirmu keliru". Makin lama kamu mengerjakannya, makin susah memisahkan keduanya.') +
        story('Perjalanan tiga kata', 'Yang tertulis tidak berubah sejak pagi. Yang terdengar berubah tiga kali.',
          { at: 'Tertulis', title: '"Ini kurang tepat."', text: 'Tanpa contoh dan tanpa alasan. Ada ruang kosong di sana.' },
          { at: 'Di jalan', title: '"Kamu kurang teliti."', text: 'Ruang kosongnya mulai kamu isi sendiri.', mood: 'down' },
          { at: 'Di meja', title: '"Kamu kurang mampu."', text: 'Lengkap dengan nada suara dan dugaan motifnya.', tag: 'tidak pernah ditulis', mood: 'down' },
          { at: 'Setelah bertanya', title: '"Soal tanggal UTC di baris 40?"', text: 'Komentarnya ternyata benar, dan ditulis buru-buru dari HP.', tag: 'bisa dikerjakan', mood: 'up' }) +
        p('Ada dua masalah yang menempel di sana. Reviewer menulis terlalu sedikit, dan kamu mendengar terlalu banyak. Bagian kedua bisa kamu perbaiki sendiri hari itu juga.',
          'Contohnya memang soal jam. Aplikasi menghitung hari olahraga memakai UTC. Seseorang di Jakarta berolahraga Senin pukul 19.00 WIB, lalu Selasa pukul 05.30 WIB. Di UTC keduanya jatuh pada hari Senin, sebab WIB tujuh jam lebih dulu. Dua hari dihitung satu. "Kurang tepat" adalah gambaran yang jujur, hanya kurang lengkap.') },
      { id: 'jarak', title: 'Memberi jarak antara kamu dan kodemu', body:
        p('Buka kode yang kamu tulis setahun lalu. Kemungkinan besar kamu akan mengernyit melihat variabel bernama ' + c('data2') + ' dan komentar "sementara" tanpa tanggal. Perhatikan apa yang terjadi: kamu menilainya dengan keras, dan tidak ada yang sakit. Kamu juga tidak menyimpulkan bahwa penulisnya bodoh. Waktu itu ia baru tahu segitu.',
          'Kode pekan lalu juga catatan tentang apa yang kamu tahu saat itu. Jaraknya saja yang lebih dekat. Tiga kebiasaan menolong memperlebarnya.') +
        ol(b('Tulis draf, tunggu, baca lagi.') + ' Setengah jam cukup. Kalau setelah itu masih bingung, langsung bertanya. Menunggu setengah hari hanya memindahkan keterlambatan.',
          b('Ganti "kodeku" dengan "kode ini".') + ' "Kode ini salah menghitung tanggal" terdengar seperti dua orang yang berdiri di sisi yang sama.',
          b('Tanyakan kasusnya.') + ' "Bagian mana, dan dengan data apa?" mengubah penilaian menjadi sesuatu yang bisa dicoba.') +
        p('Jangan pakai kebiasaan kedua untuk menghindar. Kalau kamu lupa menjalankan migrasi dan aplikasinya mati, katakan "aku lupa". Tanggung jawab tetap butuh kata "aku", dan pujian lebih enak kalau menyebut orangnya.') },
      { id: 'sebelum-mengirim', title: 'Review yang baik dimulai sebelum tombol kirim', body:
        p('Sebagian komentar bisa kamu cegah sendiri. Buka perubahanmu di halaman review, lalu baca dari atas seperti membaca milik orang lain. Pindah dari editor ke tampilan yang berbeda sering cukup untuk membuat baris yang tertinggal terlihat.',
          'Pisahkan perubahan kerapian dari perubahan perilaku. Kalau seratus baris spasi bercampur dengan tiga baris logika uang, reviewer akan melihat spasinya. Lalu tulis keterangan singkat: masalah apa yang diselesaikan, cara mencobanya, dan bagian mana yang kamu sendiri ragu. Kalimat "aku belum yakin dengan pengurutan di sini" mengarahkan perhatian orang ke tempat yang paling membutuhkannya, dan membuat komentar yang datang terasa seperti jawaban atas pertanyaanmu.') },
      { id: 'giliran', title: 'Lalu giliranmu yang memeriksa', body:
        p('Suatu hari namamu muncul di kolom reviewer. Kodenya terbaca, namanya jelas, dan kamu sampai di baris terakhir dalam empat menit tanpa menemukan apa-apa. Rasanya terlalu cepat. Maka kamu kembali ke atas dan mulai mencari.',
          'Hati-hati di titik ini. Dorongan "aku harus menemukan sesuatu" menghasilkan komentar yang alasannya cuma "aku biasanya begini". Sembilan komentar terlihat bertanggung jawab, sementara urutan jarak di layar masih kacau karena tidak ada yang menjalankan aplikasinya.',
          'Jalankan kodenya sebelum menulis apa pun. Lalu beri setiap komentar satu label di depan.') +
        table(['Label', 'Artinya bagi penulis', 'Contoh'],
          ['Wajib', 'Harus beres sebelum digabungkan.', 'Data pengguna lain ikut tampil.'],
          ['Saran', 'Boleh ditolak, cukup dengan alasan.', 'Fungsi ini bisa dipecah dua.'],
          ['Tanya', 'Aku memang ingin tahu.', 'Kenapa batasnya dipilih 50?'],
          ['(hapus)', 'Alasannya cuma selera.', 'Aku lebih suka nama lain.']) +
        p('Kalau setelah dipilah tidak ada yang tersisa, setujui saja dan sebutkan apa yang sudah kamu coba. Itu review yang baik.') },
      { id: 'rumus', title: 'Komentar yang bisa dikerjakan', body:
        p('Kamu bisa seratus persen benar dan tetap tidak menolong. "Ini jelas salah. Masa jarak diurutkan sebagai teks?" tidak memberi tahu apa yang terlihat di layar atau ke mana harus melangkah. Yang sampai cuma pesan "seharusnya kamu sudah tahu". Orang yang menerimanya akan menuruti semua komentarmu dan berhenti bertanya.',
          'Bandingkan dengan yang ini.') +
        anatomy('Membedah komentar yang menolong', 'Apa yang terjadi, kenapa, dan satu usul. Tidak ada kata "jelas" dan tidak ada kata "masa".',
          ['Wajib:', 'Penulis langsung tahu bobotnya.'],
          ['kalau ada tempat 12 km dan 3 km, yang 12 km muncul lebih dulu,', 'Kejadian yang bisa dicoba sendiri di layar.'],
          ['karena jaraknya diurutkan sebagai teks.', 'Penyebabnya, tanpa menyebut siapa yang salah.'],
          ['Mungkin urutkan angka meternya dulu, baru ubah jadi teks saat ditampilkan?', 'Satu usul, dengan pintu terbuka untuk cara lain.']) +
        p('Ini memang lebih lambat. Review yang biasanya setengah jam bisa menjadi satu jam, sebab setiap komentar harus kamu timbang. Untuk salah ketik, rumus ini berlebihan; tulis saja kata yang benar. Saat aplikasi sedang mati, telepon orangnya dan lihat kodenya berdua.',
          'Ingat juga review pertamamu. Komentar mana yang masih kamu pakai sampai sekarang? Kemungkinan besar bentuknya mirip dengan yang di atas.') },
      { id: 'berbeda', title: 'Ketika utasnya sudah empat puluh balasan', body:
        p('Kadang tidak ada yang salah. Kamu ingin menahan jam pesanan salon selama lima menit supaya pelanggan tenang mengisi formulir. Rekanmu ingin memeriksanya saat tombol Pesan ditekan supaya tidak ada jam kosong yang tampak penuh. Dua-duanya masuk akal, dan utasnya sudah empat puluh balasan.',
          'Di sekitar balasan kesepuluh biasanya yang dibela sudah bergeser, dari pelanggan menjadi gengsi. Tandanya: kamu membaca balasan lawan bicara untuk mencari celah. Tiga langkah ini bisa membelokkannya.') +
        ol('Tulis alasan lawan bicaramu sebaik mungkin, lalu sampaikan sampai ia berkata "iya, itu maksudku".',
          'Pindah ke obrolan lima belas menit. Raut wajah yang bingung menghemat tiga paragraf.',
          'Cari pertanyaan yang jawabannya ada di luar kalian. Di sini: mana yang lebih sering, orang berebut jam atau orang batal? Pemilik salon tahu jawabannya.') +
        p('Setelah itu tulis catatan pendek di bawah utas. Orang yang berhenti membaca di tengah jalan perlu tahu hasilnya.') +
        pre('Keputusan : jam diperiksa saat memesan, tidak ditahan.\nAlasan    : pembatalan lebih sering daripada rebutan.\nDikorbankan: sebagian pelanggan bisa kehilangan jam di langkah akhir.\nDitinjau  : kalau terjadi lebih dari 10 kali sepekan.') +
        quad('Kapan bertahan, kapan mengalah', 'Dua pertanyaan: siapa yang rugi kalau pilihan ini keliru, dan seberapa sulit mengubahnya nanti?',
          ['Mudah diubah', 'Sulit diubah'], ['Pengguna rugi', 'Cuma selera'],
          [['Coba dan ukur', 'Rilis kecil, pasang tanda, siap mundur.'],
            ['Bertahan', 'Bawa bukti. Contoh: nomor telepon tersimpan di log.'],
            ['Mengalah saja', 'Nama fungsi bisa diganti besok pagi.'],
            ['Catat bersama', 'Pola dan pustaka: tulis alasannya, lalu sepakati.']], 1) +
        p('Untuk tim yang jam kerjanya berjauhan, utas tertulis justru lebih adil daripada obrolan dadakan, asal ada yang merangkumnya.') },
      { id: 'batas-dan-mulai', title: 'Batasnya, dan langkah pertamamu', body:
        p('Semua cara tadi mengandaikan komentar yang membahas kode. Kalimat yang merendahkan orangnya tidak perlu diberi label dan dicari pelajarannya. Simpan buktinya dan bicarakan dengan atasan atau orang yang kamu percaya.') +
        checks('Untuk review berikutnya',
          'Baca semua komentar sekali tanpa membalas.',
          'Beri label harus, tanya, atau rapi, lalu gabungkan yang sama.',
          'Tunggu setengah jam sebelum mengirim balasan yang terasa panas.',
          'Saat memeriksa, jalankan kodenya sebelum menulis komentar pertama.',
          'Hapus komentar yang alasannya cuma selera.',
          'Tutup satu utas panjang dengan keputusan, alasan, dan yang dikorbankan.') +
        next(s3, 'kamu sudah bisa bekerja dengan orang lain. Tinggal satu orang yang sering terlewat, yaitu dirimu sendiri.') }
    ]
  },

  [s3]: {
    lead: 'Yang membuatmu bertahan lama di pekerjaan ini adalah tenaga yang kamu jaga dan hal yang benar-benar kamu mengerti.',
    sections: [
      { id: 'minggu-malam', title: 'Minggu malam yang berat', body:
        p('Pukul delapan malam, hari Minggu. Besok ada rapat pagi, dua bug yang belum ketemu sebabnya, dan satu tugas yang sudah beberapa kali kamu janjikan. Daftar yang mirip pernah kamu kerjakan sambil mendengarkan musik. Sekarang membayangkannya saja membuat bahumu pegal.',
          'Penjelasan pertama yang datang biasanya "aku tidak cukup pintar". Buktinya terasa banyak. Rekan yang masuk belakangan sudah memimpin fitur. Tugas orang lain berpindah ke kolom selesai, tugasmu menempel di tempat.',
          'Sebelum percaya pada bukti itu, periksa dari mana asalnya.') +
        iceberg('Etalase orang, dapur kamu', 'Dapur orang lain jarang kamu lihat. Dapurmu sendiri kamu lihat setiap jam.', '"Sudah beres ya" di grup kantor',
          'Fungsi dihapus tiga kali', 'Catatan "kenapa ini jalan"', 'Bertanya diam-diam ke senior', 'Dua jam salah arah', 'Istirahat supaya bisa berpikir') +
        p('Kamu tahu semua panci gosong di dapurmu. Dari orang lain, kamu hanya melihat kue di etalase. Perbandingan seperti itu tidak mungkin kamu menangkan. Kalau sempat, duduklah di sebelah rekan yang menurutmu paling cepat dan lihat cara ia bekerja selama satu jam.',
          'Tahu hal ini bisa melegakan, tetapi mungkin belum menghilangkan beratnya. Kadang ada yang lebih dasar di bawahnya.') },
      { id: 'struk', title: 'Yang dibayar ketika kamu mengejar', body:
        p('Reaksi yang wajar terhadap rasa tertinggal adalah menambah jam. Laptop dibuka lagi sesudah makan malam, kursus ditonton dengan kecepatan ganda, hari Sabtu dipakai membaca kode orang. Beberapa pekan kemudian kamu justru lebih lambat, dan setiap kesalahan kecil masuk ke daftar bukti bahwa kamu memang tidak berbakat.',
          'Padahal kelelahan punya struknya sendiri.') +
        receipt('Struk satu bulan mengejar', 'Tagihannya jarang datang dalam bentuk satu kejadian besar. Itu sebabnya mudah terlewat.', 'lebih lambat, lebih murung',
          ['Tidur yang dipotong', 'salah baca nama variabel sendiri'],
          ['Sabtu untuk mengejar', 'Senin sudah lelah'],
          ['Janji yang terlalu cepat', 'tiga tugas setengah jadi'],
          ['Menjawab "aman" terus', 'tidak ada yang tahu'],
          ['Kursus kecepatan ganda', 'sedikit yang menempel']) +
        p('Baris keempat sering yang paling mahal. Selama jawabanmu "aman", orang yang mau menolong akan berjalan melewati mejamu sambil berpikir syukurlah, yang ini lancar.') },
      { id: 'lelah-atau-tidak-cocok', title: 'Membedakan lelah dan tidak cocok', body:
        p('Keduanya terasa sama dari dalam: kamu ingin berhenti. Obatnya berbeda. Catatan dua kolom selama dua atau tiga pekan bisa menolong melihat bedanya. Kiri untuk yang membuat berat, kanan untuk yang masih menyenangkan.') +
        table(['Kalau isinya begini', 'Kemungkinan artinya', 'Yang bisa dicoba dulu'],
          ['Kiri berisi lembur, pesan larut malam, janji mustahil', 'Keadaannya yang melelahkan', 'Pindahkan satu tugas, ambil cuti, bicarakan beban'],
          ['Kanan masih punya saat lupa waktu', 'Pekerjaannya sendiri masih kamu suka', 'Cari lebih banyak pekerjaan jenis itu'],
          ['Kanan tetap kosong walau beban turun', 'Mungkin memang sudah saatnya bergeser', 'Coba peran lain sebelum pindah total'],
          ['Kiri berisi perlakuan buruk', 'Masalahnya ada pada tempatnya', 'Cari bantuan, tidak perlu menunggu catatan penuh']) +
        p('Tabel ini alat bantu, dan tidak bisa mendiagnosis siapa pun. Hidupmu juga punya hal di luar kantor yang ikut menentukan.',
          'Satu aturan praktis: ' + b('jangan memutuskan di Minggu malam sambil kurang tidur.') + ' Jawab pertanyaan besar pada pagi hari, setelah tidur cukup, dan setelah setidaknya satu orang tahu. Berhenti boleh, bertahan boleh. Mengurangi beban juga punya harga, misalnya fitur yang kamu lepas akan dikerjakan orang lain dengan namanya di sana.') },
      { id: 'satu-orang', title: 'Cerita kepada satu orang, dan kapan ke profesional', body:
        p('Pilih satu orang yang kamu percaya. Kalimat pembukanya tidak perlu bagus: "Aku sedang berat, boleh cerita?" Masalahnya mungkin tetap utuh setelah itu. Yang berubah, kamu tidak lagi menyimpannya sendirian.',
          'Kalau kamu berada di sisi pendengar, tanyakan sudah berapa lama dan dengarkan. Tahan dulu ceramah atau cerita bahwa zamanmu lebih susah.') +
        quote(b('Cari bantuan profesional') + ', misalnya psikolog, konselor, atau dokter, kalau beratnya tidak kunjung reda, tidurmu terus terganggu, atau rasa itu mulai merembet ke hari-harimu di luar pekerjaan. Kamu tidak harus menunggu sampai parah, dan datang ke sana tidak berarti kamu lemah.',
          'Kalau muncul pikiran untuk menyakiti diri, jangan menunggu dan jangan sendirian. Hubungi orang terdekat, layanan darurat, atau datang ke IGD rumah sakit terdekat sekarang juga.') +
        p('Artikel seperti ini bisa menemani, tetapi tidak menggantikan orang yang terlatih untuk menolongmu.') },
      { id: 'bermain', title: 'Menyimpan alasan pertama', body:
        p('Ingat program pertamamu yang berhasil jalan? Mungkin hanya satu kata di layar hitam, dan kamu membukanya belasan kali untuk memastikan. Waktu itu program yang jalan adalah kejutan. Sekarang ia kewajiban, dan orang baru memperhatikan ketika ia berhenti jalan.',
          'Rasa itu sering belum hilang. Ia cuma tidak kebagian tempat, karena semua yang kamu buat punya pemesan, tenggat, dan ukuran berhasil. Coba beri ia satu jam di waktu yang tetap untuk membuat sesuatu yang tidak berguna. Boleh jelek, boleh ditinggalkan, dan jangan dipoles untuk portofolio.',
          'Kalau penyebab lesumu adalah lembur berkepanjangan, lewati saran ini dan tidur dulu. Tambahan satu jam di depan layar bisa memperparah. Kalau bahagiamu ada di kebun atau lapangan futsal dan kode cukup menjadi pekerjaan, tidak ada yang perlu diperbaiki.') },
      { id: 'ai', title: 'Alat berganti, pekerjaannya bergeser', body:
        p('Kecemasan lain datang dari editormu sendiri. Kamu baru mengetik nama fungsi, dan sisanya sudah muncul. Kalau mengetik bisa diserahkan, apa yang tersisa untukmu?',
          'Ambil contoh aturan klaim asuransi: boleh diajukan sampai 30 hari setelah kejadian. Asisten AI menulis ini, lengkap dengan tes yang hijau.') +
        pre('function masihBolehKlaim(selisihHari: number) {\n  return selisihHari < 30; // hari ke-30 ikut ditolak\n}\n// tes yang ikut dibuat: hari ke-10 dan hari ke-45, tidak ada hari ke-30') +
        p('Syaratnya seharusnya ' + c('<=') + '. Kesalahan batas seperti ini sudah lama dibuat manusia juga. Bedanya, kode yang rapi tidak memberimu alasan untuk ragu, dan kamu melewatinya dalam satu ketukan tombol. Ada lapisan yang lebih dalam: hari pertama dihitung dari kejadian atau dari laporan? Alatnya bisa menjawab dengan lancar tanpa tahu kebiasaan di kantormu. Orang di bagian klaim yang tahu.') +
        dots('Seberapa jauh bisa kamu serahkan ke AI', 'Perkiraan kasar untuk memancing diskusi. Makin banyak titik, makin aman diserahkan.',
          ['Mengetik kode yang polanya umum', 5, 'Cepat, hasilnya mudah diperiksa.'],
          ['Menulis tes dari contoh yang kamu beri', 4, 'Kamu yang menentukan contohnya.'],
          ['Mencari kemungkinan penyebab bug', 3, 'Bahan dugaan, tetap perlu dibuktikan.'],
          ['Memutuskan aturan bisnis', 1, 'Jawabannya ada pada orang.'],
          ['Menanggung akibatnya', 0, 'Namamu yang ada di riwayat perubahan.']) +
        p('Daripada mematikan alatnya, ubah urutannya.') +
        cycle('Mengerti dulu, menerima kemudian', 'Kalau tersangkut di langkah tiga, kembali bertanya. Jangan tekan Tab.', 'Mengerti',
          ['Tanya orangnya.', 'Sepakati contoh: hari ke-29, 30, dan 31.'],
          ['Tulis contohnya jadi tes.', 'Sebelum meminta kode.'],
          ['Minta kode, lalu jelaskan.', 'Tolak baris yang tidak bisa kamu jelaskan ke rekan.'],
          ['Latih tanganmu.', 'Sesekali kerjakan tugas kecil tanpa bantuan.']) +
        p('Skrip sekali pakai dan purwarupa boleh longgar. Ketatkan ketika kodenya menyentuh uang, hak orang, data pribadi, atau hal yang sulit dibatalkan. Sebelum menempelkan data pelanggan ke alat apa pun, pastikan aturan kantormu membolehkannya.',
          `Tidak ada yang tahu persis bentuk pekerjaan ini beberapa tahun lagi. Kalau kamu ingin menyiapkan diri lebih jauh, ada ${go('engineer-ai-0-prolog', b('Seri Engineer di Era AI'))} yang membahas cara mengendalikan agent, menjaga keamanan, dan membawa hasilnya ke medan bisnis.`) },
      { id: 'surat', title: 'Surat untuk kamu di tahun pertama', body:
        p('Halo, kamu yang baru mulai.',
          'Suatu hari kamu diberi tugas mengganti tulisan di satu tombol. "Ini gampang kok," kata orang di sebelahmu. Kamu menemukan tulisan itu di empat belas tempat, dan sejam kemudian belum mengganti apa-apa. Simpan kalimat ini: gampang bagi orang yang sudah tahu tempatnya. Kamu belum tahu tempatnya. Itu saja bedanya.',
          'Kamu akan tergoda untuk terlihat pintar, menguasai semua alat, dan menjanjikan semuanya sore ini. Ketiganya membuat orang di sekitarmu tidak tahu kamu butuh bantuan. Jadi kalau mentok, tetapkan batas waktu, lalu bertanya dengan tiga kalimat: apa yang ingin kamu capai, apa yang sudah dicoba, dan di mana kamu berhenti.',
          'Pilih kebiasaan yang murah, karena yang besar sering tumbang ketika ada rilis. Baca pesan error sampai habis. Simpan perubahan dalam potongan kecil dengan alasan yang jelas. Tulis satu baris sebelum pulang tentang apa yang kamu pahami hari itu. Kalau terlewat, lanjutkan besok. Kebiasaan ini tidak menagih utang.',
          'Perhatikan juga siapa yang menolongmu. Sebagian dari mereka tidak menulis kode sama sekali. Ucapkan terima kasih dengan menyebut apa yang mereka lakukan.',
          'Nanti ada orang baru duduk di sebelahmu, mengangguk pada singkatan yang tidak ia kenal. ' + b('Tarik kursimu, dan katakan kamu juga pernah bingung.')) },
      { id: 'mulai', title: 'Yang bisa kamu lakukan sekarang', body:
        checks('Ambil satu atau dua saja',
          'Ceritakan keadaanmu yang sebenarnya kepada satu orang.',
          'Mulai catatan dua kolom: yang berat, dan yang masih menyenangkan.',
          'Pindahkan keputusan besar ke pagi hari setelah tidur cukup.',
          'Tulis tiga kalimat tentang program pertamamu yang jalan.',
          'Jelaskan satu fungsi buatan AI baris demi baris kepada rekan.',
          'Kirim satu pertanyaan yang sudah kamu simpan lebih dari sehari.') },
      { id: 'penutup', title: 'Penutup perjalanan', body:
        p('Empat seri ini dimulai dari permintaan satu kalimat dan berakhir pada orang yang mengerjakannya.') +
        fig('Dari tombol pertama sampai tahun kedua', 'Setiap tahap mewariskan sesuatu kepada tahap berikutnya.',
          row(node('Membangun', 'Bertanya sebelum menjawab "bisa"'), arr(), node('Memperbaiki', 'Membuktikan sebelum menyimpulkan'), arr(), node('Merawat', 'Meninggalkan alasan untuk penerusmu'), arr(), node('Bertumbuh', 'Mengajak orang lain sejak awal', true)),
          loop('Lalu ada permintaan baru, dan kamu mulai lagi dengan mata yang berbeda.')) +
        p('Kalau semuanya diperas, tersisa tiga kebiasaan. Tanyakan kejadian terakhirnya sebelum berkata "bisa". Minta contoh sebelum berkata "sepakat". Ajak orang lain melihat sebelum semuanya jadi. Ketiganya bisa kamu pakai besok, dengan framework apa pun.',
          `Kamu bisa kembali ke ${go('membangun-0-prolog', b('prolog Seri Membangun'))} dan membacanya lagi dengan pengalamanmu yang sekarang. Biasanya ada bagian yang dulu kamu lewati.`) +
        next('engineer-ai-0-prolog', 'kalau kamu siap melihat ke mana pekerjaan ini bergerak, teruskan ke Seri Engineer di Era AI.') }
    ]
  }
};

// ───────────────────────────── Decks ─────────────────────────────

const cover = (label: string, title: string, message: string, points: string[]): DeckSlide =>
  ({ layout: 'cover', subtitle: `Seri Bertumbuh · ${label}`, title, message, points });

export const deckSlides: Record<string, DeckSlide[]> = {
  [s0]: [
    cover('Prolog', 'Kodenya Jalan, Pekerjaannya Macet', 'Tentang kemampuan yang jarang ada di tutorial: bekerja dengan manusia, termasuk dirimu sendiri.', ['Tiga lapisan pertumbuhan.', 'Tiga part lanjutan membahasnya.']),
    { layout: 'bullets', subtitle: 'Gejalanya', title: 'Satu Hari Tanpa Bug', message: 'Tes hijau, server sehat, dan tidak ada yang bergerak.', points: ['Fitur diumumkan sebelum dirilis.', 'Nama panjang memecahkan tampilan.', 'Tiga kata di review dipikirkan sampai sore.', 'Laptop dibuka lagi pukul sembilan malam.'] },
    { layout: 'split', subtitle: 'Yang tidak diajarkan', title: 'Soal Latihan dan Soal Kerja', leftTitle: 'Di latihan', leftPoints: ['Masukan dan keluaran lengkap.', 'Satu jawaban yang dicocokkan.', 'Mulai dari berkas kosong.'], rightTitle: 'Di pekerjaan', rightPoints: ['"Halamannya aneh, tolong dilihat."', 'Jawabannya ada pada orang.', 'Mulai dari kode orang lain.'] },
    { layout: 'cards', subtitle: 'Perjalanan', title: 'Empat Tahap yang Berputar', message: 'Seri ini tahap keempat. Kamu boleh mulai dari sini.', cards: [
      { title: 'Membangun', desc: 'Dari permintaan satu kalimat sampai rilis.', icon: '1' },
      { title: 'Memperbaiki', desc: 'Mencari sebab ketika fitur rusak.', icon: '2' },
      { title: 'Merawat', desc: 'Menjaga kode lama tetap bisa diubah.', icon: '3' },
      { title: 'Bertumbuh', desc: 'Mampu melakukan semuanya bersama tim.', icon: '4' }] },
    { layout: 'bullets', subtitle: 'Dugaan pertama', title: 'Penjelasan yang Datang Terlalu Cepat', message: 'Pendek, terasa pasti, dan menunjuk seseorang.', points: ['"Dia tidak mendengarkan."', '"Desainnya tidak realistis."', '"QA cari-cari kesalahan."', '"Aku kurang pintar."'] },
    { layout: 'split', subtitle: 'Ganti pertanyaannya', title: 'Menutup atau Membuka', leftTitle: 'Menutup percakapan', leftPoints: ['Siapa yang salah?', 'Kenapa tidak bilang?', 'Memang susah dijelaskan.'], rightTitle: 'Membuka percakapan', rightPoints: ['Apa arti "selesai" bagimu?', 'Data apa yang kamu pakai?', 'Kapan kamu pertama mendengar rencana ini?'] },
    { layout: 'cards', subtitle: 'Tesis', title: 'Tiga Lapisan Pertumbuhan', message: 'Kariermu tumbuh secepat orang lain bisa bekerja denganmu.', cards: [
      { title: 'Bahasa yang sama', desc: 'Gambar di kepala cocok sebelum mulai.', icon: '1' },
      { title: 'Umpan balik tenang', desc: 'Koreksi mengalir ke dua arah.', icon: '2' },
      { title: 'Diri yang terjaga', desc: 'Tidur, rasa ingin tahu, dan alasanmu.', icon: '3' }] },
    { layout: 'bullets', subtitle: 'Cara membaca', title: 'Satu Kebiasaan Dulu', message: 'Pilih satu gejala yang paling sering kamu alami.', points: ['Ambil satu kebiasaan dari bagian yang membahasnya.', 'Pakai pada satu kejadian nyata, dengan satu orang.', 'Lihat hasilnya sebelum menambah yang lain.'] },
    { layout: 'bullets', subtitle: 'Batas dan langkah berikutnya', title: 'Kapan Seri Ini Menolong', message: 'Saat orang di sekitarmu pada dasarnya berniat baik.', points: ['Tempat yang menghukum pertanyaan butuh solusi lain.', 'Sedang berat? Boleh langsung ke Part 3.', 'Selebihnya mulai dari satu kata: "selesai" → Part 1.'] }
  ],
  [s1]: [
    cover('Part 1 dari 3', 'Satu Kata, Tiga Arti', 'Sepaham dengan tim produk, desainer, QA, dan pemilik usaha sebelum terlambat.', ['Bawa contoh yang konkret.', 'Bawa lebih awal.']),
    { layout: 'cards', subtitle: 'Selesai yang mana?', title: 'Tiga Gambar di Kepala', message: 'Tidak ada yang berbohong. Kata yang sama menunjuk keadaan yang berbeda.', cards: [
      { title: 'Selesai ditulis', desc: 'Kode digabungkan. QA boleh mulai.', icon: '1' },
      { title: 'Selesai diuji', desc: 'Skenario lolos. Pengumuman disiapkan.', icon: '2' },
      { title: 'Bisa dipakai', desc: 'Sudah di tangan pengguna. Pelanggan boleh dihubungi.', icon: '3' }] },
    { layout: 'split', subtitle: 'Cara bertanya', title: 'Minta Contoh, Jangan Anggukan', leftTitle: 'Selalu dijawab ya', leftPoints: ['"Sudah sepakat, ya?"', '"Jelas, kan?"', '"Ada pertanyaan?"'], rightTitle: 'Membongkar perbedaan', rightPoints: ['"Apa yang bisa dilihat kalau ini selesai?"', '"Aku ulang dengan kalimatku, ya."', '"Kejadian ini pernah terjadi di sini?"'] },
    { layout: 'bullets', subtitle: 'Desainer', title: 'Mockup Menggambar Hari yang Cerah', message: 'Keadaan yang tidak digambar tetap diputuskan. Biasanya olehmu, sendirian, sambil mengetik.', points: ['Teks tiga kali lebih panjang: bagian mana mengalah?', 'Data kosong: apa yang tampil?', 'Gagal dimuat: apa yang bisa dilakukan orang?', 'Bagian mana yang tidak boleh terpotong?'] },
    { layout: 'code', subtitle: 'Alat bersama', title: 'Data Rekaan yang Berantakan', message: 'Satu berkas, dipakai desainer saat menggambar dan programmer saat menjalankan aplikasi.', code: `[
  { "nama": "Sri", "foto": null, "telepon": "" },
  { "nama": "Anastasia Permatasari Kusumawardhani Hadiningrat",
    "jabatan": "Koordinator Pengadaan Barang dan Jasa",
    "foto": null }
]` },
    { layout: 'bullets', subtitle: 'QA', title: 'Kamu Menguji yang Kamu Harapkan', message: 'Skenario buatan sendiri dimulai dengan niat baik dan berjalan lurus.', points: ['Yang terlewat: mundur, ketuk dua kali, dua HP.', 'Fitur lama yang ikut tersentuh juga perlu diuji.', 'Duduk 20 menit dengan QA sebelum menulis kode.', 'Berterima kasih dengan menyebut akibat yang dicegah.'] },
    { layout: 'split', subtitle: 'Orang bisnis', title: 'Dari Sistem ke Akibat', leftTitle: 'Istilahmu', leftPoints: ['Race condition stok rendah.', 'Sinkronisasi tiap 15 menit.', 'Butuh migrasi data.'], rightTitle: 'Yang mereka alami', rightPoints: ['Porsi terakhir terjual dua kali.', 'Kasir sebelah terlambat tahu.', 'Aplikasi tutup sebentar malam itu.'] },
    { layout: 'cards', subtitle: 'Resep rapat', title: 'Satu Gambar, Satu Akibat, Satu Pilihan', message: 'Coba dulu ke orang di rumah, lalu minta ia menceritakan ulang.', cards: [
      { title: 'Gambar', desc: 'Tidak butuh keterangan panjang.', icon: '1' },
      { title: 'Akibat', desc: 'Siapa yang mengalaminya, dan kapan.', icon: '2' },
      { title: 'Pilihan', desc: 'Yang diputuskan, dengan harga tiap jawaban.', icon: '3' }] },
    { layout: 'bullets', subtitle: 'Batas', title: 'Kapan Ini Berlebihan', message: 'Semua kebiasaan ini memakan waktu orang lain juga.', points: ['Salah paham lima menit: langsung kerjakan.', 'Ganti teks tidak perlu mengundang QA.', 'Perlambat kalau menyangkut orang luar, tanggal, atau uang.'] },
    { layout: 'bullets', subtitle: 'Mulai dari sini', title: 'Satu Percakapan Berikutnya', message: 'Pilih satu pekerjaan yang sedang berjalan.', points: ['Minta tiga orang memberi contoh "selesai".', 'Tempel nama terpanjang ke satu gambar rancangan.', 'Ulangi hasil rapat dengan kalimatmu sendiri.', 'Berikutnya: Part 2, review tanpa drama.'] }
  ],
  [s2]: [
    cover('Part 2 dari 3', 'Kode Bukan Dirimu', 'Menerima review, memberi review, dan berbeda pendapat tanpa ada yang merasa diadili.', ['Hitung masalahnya, jangan komentarnya.', 'Catat keputusannya.']),
    { layout: 'bullets', subtitle: 'Menerima', title: 'Dua Puluh Komentar, Tiga Masalah', message: 'Kamu bereaksi terhadap jumlahnya. Isinya sering belum terbaca.', points: ['20 komentar masuk.', '10 tersisa setelah kerapian dan pujian dipisah.', '6 tersisa setelah pertanyaan dijawab.', '3 masalah setelah yang sama digabung.'] },
    { layout: 'cards', subtitle: 'Pilah dulu', title: 'Harus, Tanya, Rapi', message: 'Baca semuanya sekali tanpa membalas. Kerjakan menurut urutan ini.', cards: [
      { title: 'Harus', desc: 'Sesuatu akan rusak atau membingungkan pengguna.', icon: '1' },
      { title: 'Tanya', desc: 'Jawab, atau akui belum memikirkannya.', icon: '2' },
      { title: 'Rapi', desc: 'Nama dan spasi. Terakhir, sekaligus.', icon: '3' }] },
    { layout: 'split', subtitle: 'Kenapa terasa pribadi', title: 'Tertulis dan Terdengar', leftTitle: 'Yang tertulis', leftPoints: ['"Ini kurang tepat."', 'Tanpa contoh.', 'Ditulis buru-buru dari HP.'], rightTitle: 'Yang terdengar', rightPoints: ['"Kamu kurang teliti."', '"Kamu kurang mampu."', 'Lengkap dengan nada suaranya.'] },
    { layout: 'bullets', subtitle: 'Memberi jarak', title: 'Tiga Kebiasaan Kecil', message: 'Kode pekan lalu adalah catatan tentang apa yang kamu tahu saat itu.', points: ['Tulis draf, tunggu setengah jam, baca lagi.', '"Kodeku" menjadi "kode ini".', 'Tanya: bagian mana, dengan data apa?', 'Kalau kamu lupa, tetap katakan "aku lupa".'] },
    { layout: 'cards', subtitle: 'Memberi', title: 'Label Sebelum Kalimat', message: 'Jalankan kodenya dulu. Hapus komentar yang alasannya cuma selera.', cards: [
      { title: 'Wajib', desc: 'Beres sebelum digabungkan.', icon: '1' },
      { title: 'Saran', desc: 'Boleh ditolak dengan alasan.', icon: '2' },
      { title: 'Tanya', desc: 'Memang ingin tahu.', icon: '3' }] },
    { layout: 'split', subtitle: 'Rumus', title: 'Benar Saja Belum Menolong', leftTitle: 'Benar, tidak menolong', leftPoints: ['"Ini jelas salah."', '"Masa diurutkan sebagai teks?"', 'Pesannya: seharusnya kamu tahu.'], rightTitle: 'Bisa dikerjakan', rightPoints: ['12 km muncul sebelum 3 km.', 'Karena jaraknya diurutkan sebagai teks.', 'Mungkin urutkan angka meternya dulu?'] },
    { layout: 'code', subtitle: 'Berbeda pendapat', title: 'Tutup Utas dengan Catatan', message: 'Sebutkan maksud lawan bicara, mengobrol 15 menit, lalu tulis hasilnya.', code: `Keputusan  : jam diperiksa saat memesan
Alasan     : batal lebih sering dari rebutan
Dikorbankan: ada yang kehilangan jam di akhir
Ditinjau   : kalau > 10 kali sepekan` },
    { layout: 'cards', subtitle: 'Kapan mengalah', title: 'Siapa Rugi, Seberapa Sulit Diubah?', message: 'Dua pertanyaan yang memisahkan prinsip dari selera.', cards: [
      { title: 'Bertahan', desc: 'Pengguna rugi dan sulit diubah.', icon: 'B' },
      { title: 'Coba dan ukur', desc: 'Pengguna bisa rugi, mudah dibatalkan.', icon: 'C' },
      { title: 'Catat bersama', desc: 'Selera, tetapi mahal diganti.', icon: 'T' },
      { title: 'Mengalah', desc: 'Selera, besok pun bisa diganti.', icon: 'M' }] },
    { layout: 'bullets', subtitle: 'Batas dan langkah', title: 'Review Berikutnya', message: 'Kalimat yang merendahkan orang tidak perlu dicari pelajarannya. Bicarakan dengan atasan.', points: ['Baca semua sekali, beri label, gabungkan.', 'Jalankan kode sebelum berkomentar.', 'Tutup satu utas panjang dengan keputusan.', 'Berikutnya: Part 3, bertahan lama.'] }
  ],
  [s3]: [
    cover('Part 3 dari 3', 'Bertahan Lama', 'Menjaga tenaga, rasa ingin tahu, dan pengertian ketika alatnya terus berganti.', ['Penutup empat seri.', 'Boleh dibaca lebih dulu kalau sedang berat.']),
    { layout: 'split', subtitle: 'Merasa tertinggal', title: 'Etalase Orang, Dapur Kamu', leftTitle: 'Yang kamu lihat dari orang', leftPoints: ['"Sudah beres ya."', 'Kartu yang berpindah.', 'Jempol di grup.'], rightTitle: 'Yang tidak kamu lihat', rightPoints: ['Fungsi dihapus tiga kali.', 'Dua jam salah arah.', 'Bertanya diam-diam ke senior.'] },
    { layout: 'bullets', subtitle: 'Struk kelelahan', title: 'Mengejar Juga Ada Tagihannya', message: 'Datang sedikit-sedikit, jadi mudah terlewat.', points: ['Tidur dipotong → salah baca kode sendiri.', 'Sabtu dipakai mengejar → Senin sudah lelah.', 'Janji terlalu cepat → tugas setengah jadi.', 'Selalu bilang "aman" → tidak ada yang tahu.'] },
    { layout: 'cards', subtitle: 'Catatan dua kolom', title: 'Lelah atau Tidak Cocok?', message: 'Tulis yang berat dan yang masih menyenangkan selama dua atau tiga pekan.', cards: [
      { title: 'Keadaan yang berat', desc: 'Kurangi beban, ambil cuti, bicarakan.', icon: '1' },
      { title: 'Masih ada yang asyik', desc: 'Cari lebih banyak pekerjaan jenis itu.', icon: '2' },
      { title: 'Tetap kosong', desc: 'Coba peran lain sebelum pindah total.', icon: '3' },
      { title: 'Diperlakukan buruk', desc: 'Cari bantuan, tidak perlu menunggu.', icon: '4' }] },
    { layout: 'bullets', subtitle: 'Tidak sendirian', title: 'Mulai dari Satu Orang', message: '"Aku sedang berat, boleh cerita?" Kalimat pembukanya tidak perlu bagus.', points: ['Jangan memutuskan di Minggu malam sambil kurang tidur.', 'Tidak kunjung reda? Temui psikolog, konselor, atau dokter.', 'Ada pikiran menyakiti diri? Hubungi orang terdekat atau IGD sekarang.'] },
    { layout: 'bullets', subtitle: 'Alasan pertama', title: 'Beri Tempat untuk Bermain', message: 'Dulu program yang jalan adalah kejutan. Sekarang ia kewajiban.', points: ['Satu jam di waktu yang tetap.', 'Boleh jelek, boleh ditinggalkan.', 'Kalau sedang kurang tidur, tidur dulu.'] },
    { layout: 'code', subtitle: 'Kerja dengan AI', title: 'Rapi, Hijau, dan Salah', message: 'Klaim boleh sampai hari ke-30. Tesnya hanya memeriksa hari ke-10 dan ke-45.', code: `// usulan AI: hari ke-30 ditolak
return selisihHari < 30;

// yang benar, setelah bertanya
return selisihHari <= 30;` },
    { layout: 'split', subtitle: 'Alat berganti', title: 'Yang Diserahkan, yang Ditahan', leftTitle: 'Boleh diserahkan', leftPoints: ['Mengetik pola umum.', 'Tes dari contohmu.', 'Mencari dugaan penyebab.'], rightTitle: 'Tetap di kamu', rightPoints: ['Mencari tahu aturan yang benar.', 'Menjelaskan setiap baris.', 'Menjawab ketika hasilnya salah.'] },
    { layout: 'bullets', subtitle: 'Surat tahun pertama', title: 'Gampang bagi yang Sudah Tahu', message: 'Kamu belum tahu tempatnya. Itu saja bedanya.', points: ['Baca pesan error sampai habis.', 'Simpan perubahan kecil dengan alasannya.', 'Bertanya: tujuan, yang dicoba, tempat berhenti.', 'Nanti, tarik kursimu untuk orang baru.'] },
    { layout: 'bullets', subtitle: 'Penutup empat seri', title: 'Tiga Kebiasaan yang Tersisa', message: 'Membangun, memperbaiki, merawat, bertumbuh. Lalu mulai lagi dengan mata yang berbeda.', points: ['Tanya kejadian terakhir sebelum bilang "bisa".', 'Minta contoh sebelum bilang "sepakat".', 'Ajak orang melihat sebelum semuanya jadi.', 'Teruskan ke Seri Engineer di Era AI.'] }
  ]
};

// ───────────────────────────── Carousels ─────────────────────────────

const slide = (label: string, title: string, body: string, extra: Partial<PostSlide> = {}): PostSlide =>
  ({ num: '', label, title, body, theme: 'white', ...extra });

export const postSlides: Record<string, PostSlide[]> = {
  [s0]: [
    slide('Bertumbuh · Prolog', 'Kodenya jalan, pekerjaannya macet', 'Tes hijau, server sehat, dan fiturmu tetap tertahan. Masalahnya ada di antara dua orang. Geser →'),
    slide('Satu hari tanpa bug', 'Tidak ada error yang bisa ditunjuk', 'Tetapi semua ini terjadi.', { bullets: ['Fitur diumumkan sebelum dirilis.', 'Nama panjang menabrak tombol.', 'Tiga kata di review dipikirkan sampai sore.'] }),
    slide('Yang jarang diajarkan', 'Soal latihan selalu lengkap', 'Di tempat kerja soalnya berbunyi, "Halamannya aneh, tolong dilihat ya." Jawabannya ada pada orang yang belum selesai bercerita.'),
    slide('Dugaan pertama', 'Cepat, pasti, dan menunjuk orang', 'Kadang benar. Tetapi ia menutup percakapan.', { bullets: ['"Dia tidak mendengarkan."', '"QA cari-cari kesalahan."', '"Aku kurang pintar."'] }),
    slide('Kabar baik', 'Ini bisa dipelajari seperti debugging', 'Ada gejala yang diamati, dugaan yang diperiksa, dan langkah kecil yang dicoba. Kamu tidak perlu jadi orang paling ramai di rapat.'),
    slide('Tiga lapisan', 'Yang membuatmu tumbuh', 'Masing-masing punya satu artikel.', { bullets: ['Bahasa yang sama.', 'Umpan balik yang tenang.', 'Diri yang terjaga.'] }),
    slide('Simpan ini', 'Mulai dari satu gejala', 'Pilih yang paling sering kamu alami, lalu ambil satu kebiasaan. Baca prolog lengkap dan tiga part-nya di blog.', { theme: 'black' })
  ],
  [s1]: [
    slide('Bertumbuh · 1/3', '"Ini selesai." Selesai yang mana?', 'Tiga orang mengangguk pada kata yang sama, lalu pulang membawa tiga gambar yang berbeda. Geser →'),
    slide('Kamus kecil', 'Satu kata, tiga keadaan', 'Tulis keadaannya, dan siapa yang boleh bergerak.', { bullets: ['Selesai ditulis: QA boleh mulai.', 'Selesai diuji: pengumuman boleh disiapkan.', 'Bisa dipakai: pelanggan boleh dihubungi.'] }),
    slide('Cara bertanya', 'Minta contoh, jangan anggukan', '"Sudah sepakat, ya?" selalu dijawab ya. Coba: "Kalau ini selesai, apa satu hal yang bisa kita lihat saat itu juga?"'),
    slide('Dengan desainer', 'Mockup menggambar hari yang cerah', 'Bawa data berantakan saat rancangan masih coretan.', { bullets: ['Nama lima kata.', 'Foto belum diunggah.', 'Data gagal dimuat.'] }),
    slide('Dengan QA', 'Kamu menguji yang kamu harapkan', 'Skenariomu berjalan lurus sampai berhasil. Pengguna mundur, mengetuk dua kali, dan berubah pikiran. Ajak QA bicara sebelum menulis kode.'),
    slide('Dengan orang bisnis', 'Ceritakan akibatnya', '"Race condition" membuat ruangan hening. "Porsi terakhir bisa terjual dua kali" membuat orang bercerita, dan ceritanya sering berisi solusinya.'),
    slide('Simpan ini', 'Bawa yang konkret, bawa lebih awal', 'Daftar pertanyaan untuk desainer, contoh kamus, dan resep rapatnya ada di catatan lengkap di blog. Berikutnya: review.', { theme: 'black' })
  ],
  [s2]: [
    slide('Bertumbuh · 2/3', 'Dua puluh komentar di kodemu', 'Yang masuk ke kepala adalah jumlahnya. Coba sebutkan isi lima di antaranya tanpa melihat layar. Geser →'),
    slide('Pilah dulu', 'Hitung masalahnya', 'Dari dua puluh, contohnya bisa tersisa tiga.', { bullets: ['Harus: kerjakan pertama.', 'Tanya: jawab, jangan membela diri.', 'Rapi: terakhir, sekaligus.'] }),
    slide('Kenapa terasa pribadi', 'Yang tertulis dan yang terdengar', '"Ini kurang tepat" berubah di kepala menjadi "kamu kurang mampu". Kalimat kedua tidak pernah ditulis siapa pun. Tanyakan kasusnya.'),
    slide('Memberi jarak', '"Kodeku" menjadi "kode ini"', 'Tulis draf balasan, tunggu setengah jam, baca lagi, baru kirim. Kalau memang kamu yang lupa, tetap katakan "aku lupa".'),
    slide('Giliranmu memeriksa', 'Komentar yang bisa dikerjakan', 'Jalankan kodenya dulu, lalu tulis ini.', { bullets: ['Label: wajib, saran, atau tanya.', 'Apa yang terjadi di layar, dan kenapa.', 'Satu usul, dengan tanda tanya.'] }),
    slide('Berbeda pendapat', 'Kapan bertahan, kapan mengalah', 'Tanya dua hal: siapa yang rugi kalau keliru, dan seberapa sulit mengubahnya? Data pengguna layak dibela. Nama fungsi bisa diganti besok.'),
    slide('Simpan ini', 'Tutup debat dengan catatan', 'Keputusan, alasan, yang dikorbankan, kapan ditinjau. Contoh dan checklist-nya ada di catatan lengkap di blog.', { theme: 'black' })
  ],
  [s3]: [
    slide('Bertumbuh · 3/3', 'Lelah, atau memang tidak cocok?', 'Dari dalam rasanya sama: ingin berhenti. Obatnya berbeda. Geser →'),
    slide('Merasa tertinggal', 'Etalase orang, dapur kamu', 'Dari orang lain kamu melihat "sudah beres ya". Dua jam salah arahnya tidak ikut terkirim ke grup. Perbandingan itu memang tidak adil.'),
    slide('Catatan dua kolom', 'Yang berat, yang masih asyik', 'Isi selama dua atau tiga pekan, lalu lihat polanya.', { bullets: ['Berat karena keadaan? Kurangi bebannya.', 'Masih ada yang asyik? Cari lebih banyak.', 'Diperlakukan buruk? Cari bantuan sekarang.'] }),
    slide('Jangan sendirian', '"Aku sedang berat, boleh cerita?"', 'Mulai dari satu orang yang kamu percaya. Kalau tidak kunjung reda, temui psikolog, konselor, atau dokter. Tidak harus menunggu parah.'),
    slide('Era AI', 'Mengetik boleh diserahkan', 'Mengerti jangan. Tanya ini sebelum menerima kode AI.', { bullets: ['Bisakah kujelaskan setiap barisnya?', 'Apa yang terjadi tepat di batasnya?', 'Siapa yang bisa memastikan aturannya?'] }),
    slide('Untuk tahun pertama', 'Gampang bagi yang sudah tahu', 'Kamu belum tahu tempatnya, itu saja bedanya. Tanyakan satu hal yang sudah kamu simpan lebih dari sehari. Tiga kalimat cukup.'),
    slide('Simpan ini', 'Tarik kursi untuk orang berikutnya', 'Ini penutup empat seri: membangun, memperbaiki, merawat, bertumbuh. Baca catatan lengkapnya di blog.', { theme: 'black' })
  ]
};
