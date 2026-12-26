import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, screens, dots, quad, cycle, range } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w02-19-pengguna-menekan-dua-kali',
    title: 'Kenapa Orang Menekan Tombol yang Sama Dua Kali',
    excerpt: 'Tekanan kedua lahir dari layar yang tidak menjawab. Pahami apa yang dirasakan jempol, apa yang terjadi pada data, dan siapa yang ikut menanggungnya.',
    tags: ['UX', 'Data ganda'],
    lead: 'Tekanan kedua hampir tidak pernah direncanakan. Ia muncul dari jeda beberapa detik ketika layar tidak memberi tanda bahwa tekanan pertama sudah diterima.',
    sections: [
      { id: 'ruang', title: 'Ruang belajar yang penuh, tetapi kosong', body:
        p('Sebuah perpustakaan punya delapan ruang belajar yang bisa dipesan lewat aplikasi. Hari itu aplikasinya menampilkan semua ruang penuh. Kamu berjalan ke lantai dua dan mendapati tiga ruang gelap, kursinya rapi, tidak ada orang.',
          'Kamu memeriksa data pemesanan. Satu mahasiswa memegang tiga ruang pada jam yang sama. Ia tidak serakah. Ia menekan tombol Pesan di dekat tangga, tempat sinyalnya buruk, dan layarnya tidak berubah. Jadi ia menekan lagi, lalu sekali lagi.',
          'Dari kursinya, ia merasa belum berhasil memesan. Dari sisi data, ia sudah berhasil tiga kali. Orang yang paling dirugikan malah tidak ada dalam cerita itu: mahasiswa lain yang membuka aplikasi, melihat tulisan “penuh”, lalu pulang.') },
      { id: 'jeda', title: 'Apa yang terjadi selama jeda', body:
        p('Di dunia fisik, hampir semua tombol menjawab saat itu juga. Sakelar berbunyi klik, bel rumah terdengar dari luar, tuts keyboard turun di bawah jari. Tubuhmu terbiasa mendapat jawaban sebelum sempat memikirkannya.',
          'Tombol di layar kehilangan semua itu. Kaca tidak bergerak. Kalau aplikasi juga tidak mengubah apa pun, orang hanya punya satu cara untuk memeriksa apakah sentuhannya terbaca, yaitu menyentuh lagi.') +
        story('Lima detik di balik satu jempol', 'Angkanya contoh. Urutan perasaannya yang perlu dikenali.',
          { at: 'Detik 0', title: 'Menekan', text: 'Yakin. Ruangnya sebentar lagi didapat.' },
          { at: 'Detik 1', title: 'Menunggu', text: 'Mata mencari perubahan di sekitar tombol.' },
          { at: 'Detik 3', title: 'Ragu', text: 'Mungkin jarinya meleset.', mood: 'down' },
          { at: 'Detik 5', title: 'Menekan lagi', text: 'Rasanya seperti mengulang ucapan yang tidak terdengar.', tag: 'permintaan kedua', mood: 'down' }) +
        p('Tidak ada satu langkah pun di sana yang aneh. Kalau kamu memberi pertanyaan dan lawan bicaramu diam sambil menatap kosong, kamu juga akan mengulang pertanyaannya.') },
      { id: 'akibat', title: 'Satu jempol, banyak yang menanggung', body:
        p('Tekanan ganda mudah diremehkan karena kerusakannya tersebar. Pelakunya tidak tahu, pembuat aplikasinya tidak melihat error, dan korbannya mengira memang sedang tidak beruntung.') +
        table(['Tombol', 'Hasil tekanan kedua', 'Yang menanggung'],
          ['Pesan ruang', 'Ruang terkunci tanpa dipakai', 'Pemesan lain'],
          ['Bayar', 'Uang bisa terpotong dua kali', 'Pembeli dan bagian keuangan'],
          ['Kirim komentar', 'Kalimat yang sama dua kali', 'Penulisnya, sedikit malu'],
          ['Muat ulang daftar', 'Daftar yang sama dimuat lagi', 'Hampir tidak ada']) +
        p('Baris terakhir penting. Tekanan ganda sendiri tidak berbahaya. Bahayanya bergantung pada apa yang dikerjakan tombol itu. Tombol yang hanya mengambil data boleh ditekan berkali-kali, paling buruk ia menghabiskan kuota. Tombol yang membuat sesuatu akan membuat sesuatu lagi.') },
      { id: 'dua', title: 'Dua pekerjaan yang berbeda', body:
        p('Begitu paham sebabnya, terlihat bahwa ada dua hal yang harus dibereskan, dan keduanya sering dicampur.',
          b('Pertama, hilangkan alasan untuk menekan lagi.') + ' Tombol berubah tampilan begitu disentuh, tulisannya menjadi “Memesan ruang...”, dan kalau prosesnya lama ada kalimat yang menjelaskan. Ini urusan layar.',
          b('Kedua, pastikan tekanan berikutnya tidak merusak apa-apa.') + ' Orang bisa tetap menekan karena seribu alasan, misalnya aplikasinya tertutup di tengah jalan. Ini urusan server dan data.',
          'Mengerjakan yang pertama saja membuat kejadian berkurang, tetapi belum hilang. Mengerjakan yang kedua saja membuat data aman, sementara orang tetap gelisah di depan layar yang diam. Untuk tombol yang penting, kamu membutuhkan keduanya.') },
      { id: 'mulai', title: 'Mulai dari mana', body:
        p('Buka data yang sudah ada. Cari pasangan catatan dengan pemilik yang sama, isi yang sama, dan waktu dibuat yang hanya terpaut beberapa detik. Pasangan seperti itu biasanya jejak jempol yang gelisah. Kalau kamu menemukannya, kamu tahu tombol mana yang perlu didahulukan.',
          'Hati-hati membacanya. Dua catatan mirip belum tentu kesalahan. Orang bisa sengaja memesan dua ruang untuk dua kelompok, atau membeli dua cangkir kopi yang sama. Jadi jangan langsung menghapus. Tanyakan dulu ke beberapa pemiliknya.',
          'Sesudah itu, pegang ponselmu dan coba sendiri tombolnya dengan koneksi yang buruk. Perhatikan detik ketika jarimu mulai turun lagi. Pada detik itulah layarmu seharusnya sudah berbicara.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w02-20-jempolmu-sendiri-turun-lagi',
    title: 'Saat Jempolmu Sendiri Turun untuk Kedua Kalinya',
    excerpt: 'Kamu memperlambat koneksi, menekan tombol buatanmu, lalu hampir menekan lagi. Kenali momen itu dan gunakan sepuluh menit berikutnya dengan baik.',
    tags: ['Pengujian', 'UX'],
    lead: 'Kamu tahu alamat API-nya, tahu isi tabelnya, tahu persis permintaan sedang berjalan. Jempolmu tetap turun lagi.',
    sections: [
      { id: 'momen', title: 'Momen yang sedikit memalukan', body:
        p('Aplikasi kantin sekolah buatanmu sudah lama berjalan. Hari ini ada laporan bahwa seorang murid menerima dua porsi soto padahal merasa memesan satu. Kamu mengambil ponsel uji, sengaja memperlambat jaringannya, lalu menekan Pesan.',
          'Satu detik. Tiga detik. Di detik kelima kamu melihat jempolmu sendiri sudah bergerak ke arah tombol. Tidak ada keputusan sadar di sana. Kamu orang yang paling paham apa yang terjadi di balik layar itu, dan pengetahuan tersebut tidak menahan jarimu.',
          'Momen kecil ini berharga. Sebelum hari itu, laporan sang murid terdengar seperti cerita tentang orang yang ceroboh. Sekarang ceritanya tentang kamu juga.') },
      { id: 'terjadi', title: 'Kenapa selama ini tidak terlihat', body:
        p('Di meja kerjamu, server ada di komputer yang sama atau di ujung jaringan kantor yang cepat. Jawabannya kembali sebelum jempolmu terangkat penuh. Jeda yang dialami murid di belakang kantin tidak pernah muncul di sana.') +
        range('Lama menunggu setelah menekan Pesan', 'Angka contoh. Jeda yang menimbulkan bug tidak pernah terjadi di meja pembuatnya.', 'detik', 10,
          { name: 'Laptop pembuatnya', from: 0, to: 0.5 },
          { name: 'Wi-Fi ruang guru', from: 0.5, to: 1.5 },
          { name: 'Kantin saat istirahat', from: 3, to: 9, note: 'jempol turun lagi' }) +
        p('Jam istirahat memperburuk segalanya sekaligus. Ratusan ponsel berebut jaringan yang sama, antrean panjang membuat orang tergesa, dan server sedang paling sibuk. Tombolmu diuji di keadaan terbaik, lalu dipakai di keadaan terburuk.') },
      { id: 'tanda', title: 'Tanda bahwa tombolmu punya masalah ini', body:
        p('Kamu tidak harus menunggu laporan. Beberapa petunjuk sudah bisa dilihat dari kode dan data:') +
        ul('Tampilan tombol tidak berubah sampai jawaban server tiba.',
          'Perubahan tampilannya ada, tetapi letaknya jauh dari jari, misalnya garis tipis di ujung atas layar.',
          'Ada catatan kembar dengan selisih waktu beberapa detik, terutama pada jam ramai.',
          'Petugas di lapangan punya kebiasaan bertanya, “Ini pesannya dobel atau memang dua?”') +
        p('Petunjuk terakhir sering paling jujur. Kalau petugas kantin sudah hafal cara membedakan pesanan dobel, masalahnya sudah cukup lama ada. Mereka hanya berhenti melaporkannya.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Godaannya adalah langsung mengetik kode untuk mematikan tombol. Tahan sebentar, karena kamu sedang memegang keadaan yang bagus untuk mengamati.') +
        ol(b('Menit 1–2: biarkan jempolmu menekan.') + ' Tekan dua atau tiga kali seperti orang yang sungguh kesal. Pakai akun uji.',
          b('Menit 3–4: lihat datanya.') + ' Berapa pesanan yang tercatat? Inilah pembeda antara gangguan rasa dan kerusakan data.',
          b('Menit 5–6: rekam layarnya.') + ' Rekaman jeda kosong lima detik meyakinkan rekanmu lebih cepat daripada penjelasan panjang.',
          b('Menit 7–8: hitung pasangan yang sudah terjadi.') + ' Cari pesanan kembar beberapa hari terakhir supaya kamu tahu ukurannya.',
          b('Menit 9–10: kabari orang kantin.') + ' Beri tahu cara sementara untuk mengenali pesanan dobel sampai perbaikannya terbit.') +
        chat('Kabar yang bisa langsung dipakai', 'Penjelasannya pendek, dan ada yang bisa dilakukan siang ini.',
          { who: 'Kamu', text: 'Pesanan dobel memang bisa terjadi waktu sinyal lambat. Sedang kuperbaiki.', me: true },
          { who: 'Petugas kantin', text: 'Terus siang ini gimana?' },
          { who: 'Kamu', text: 'Kalau nama dan menunya sama, selisihnya di bawah semenit, tanya dulu sebelum dimasak.', me: true }) },
      { id: 'jangan', title: 'Yang sebaiknya ditunda', body:
        p('Jangan membersihkan semua data kembar hari itu juga. Sebagian mungkin memang dua porsi untuk dua orang. Kalau ada uang yang terlanjur terpotong, urusannya perlu melibatkan orang yang memegang keuangan, lengkap dengan daftar yang sudah diperiksa.',
          'Jangan pula menaruh tulisan “Tekan satu kali saja!” di atas tombol lalu menganggapnya beres. Peringatan itu memindahkan tugas ke orang yang justru tidak diberi informasi. Boleh dipakai untuk siang ini, dengan tanggal kapan ia dicopot.',
          'Kalau ternyata datanya hanya tercatat satu walaupun kamu menekan lima kali, tarik napas lega. Penjagaan di server sudah ada. Tugasmu tinggal membuat layar menjawab lebih cepat, dan itu pekerjaan yang jauh lebih ringan.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w02-21-tekanan-kedua-adalah-pertanyaan',
    title: 'Tekanan Kedua Itu Pertanyaan: “Kamu Dengar Aku?”',
    excerpt: 'Orang yang menekan tombol berulang sedang mencari jawaban. Pisahkan kabar “diterima” dari kabar “selesai”, dan layar yang lambat pun terasa bisa dipercaya.',
    tags: ['UX', 'Umpan balik'],
    lead: 'Perhatikan orang di depan lift yang lampu tombolnya mati. Ia menekan, menengok, lalu menekan lagi. Ia tidak sedang memerintah lift. Ia sedang bertanya.',
    sections: [
      { id: 'prinsip', title: 'Diterima dan selesai adalah dua kabar', body:
        p('Lift yang tombolnya menyala tidak datang lebih cepat. Waktu tunggunya sama persis. Namun lampu kecil itu menjawab pertanyaan yang paling mendesak, yaitu apakah panggilanmu tercatat. Setelah itu orang bisa menunggu sambil melihat ponsel.',
          'Dari situ muncul prinsip yang berguna untuk hampir semua tombol: ' + b('kabar bahwa sentuhan diterima harus datang jauh sebelum kabar bahwa pekerjaan selesai.') + ' Keduanya sering digabung menjadi satu, sehingga layar diam sampai semuanya beres.',
          'Kabar pertama murah. Ia tidak membutuhkan server karena ponsel sendiri sudah tahu tombolnya disentuh. Kabar kedua memang harus ditunggu. Menahan yang murah demi menunggu yang mahal adalah pilihan rancangan, dan pilihan itu bisa diubah.') },
      { id: 'kenapa', title: 'Kenapa jawaban sementara menenangkan', body:
        p('Selama belum ada jawaban, orang memegang tiga kemungkinan sekaligus: sentuhannya meleset, aplikasinya macet, atau prosesnya memang berjalan. Tindakan yang benar untuk ketiganya berbeda. Menekan lagi adalah cara termurah untuk mencari tahu.',
          'Begitu tombol berubah menjadi “Mengirim...”, dua kemungkinan pertama gugur. Yang tersisa hanya menunggu. Kamu tidak mempercepat apa pun, tetapi kamu menghapus alasan untuk bertindak.') +
        screens('Tombol Kirim yang menjawab bertahap', 'Tiap layar menjawab pertanyaan yang berbeda, dan yang pertama muncul seketika.',
          { name: 'Seketika', state: 'loading', text: 'Mengirim pesan...' },
          { name: 'Agak lama', state: 'loading', text: 'Masih dikirim. Sinyalmu sedang lemah.' },
          { name: 'Pasti', state: 'ok', text: 'Terkirim pukul 10.12' }) +
        p('Aplikasi percakapan sudah melatih kita dengan pola ini. Pesanmu langsung muncul di layar disertai tanda kecil yang berubah seiring perjalanannya. Orang jarang mengirim ulang pesan yang sudah terlihat di percakapan, walaupun tandanya belum lengkap.') },
      { id: 'domain', title: 'Prinsip yang sama di meja makan', body:
        p('Kamu memesan nasi goreng di warung yang ramai. Penjualnya mengangguk sambil berkata, “Nasi goreng satu, ya.” Masakannya baru datang seperempat jam kemudian, dan kamu tenang saja.',
          'Bandingkan dengan penjual yang tidak menoleh sama sekali. Dua menit kemudian kamu mengulang pesananmu, kali ini lebih keras. Kalau ia sebetulnya sudah mendengar sejak awal, sekarang ada kemungkinan dua piring dimasak.',
          'Anggukan itu juga mengulang isi pesanan. Jawaban yang baik berbunyi “nasi goreng satu”, sehingga kamu bisa mengoreksi kalau yang terdengar salah. Tulisan “Memesan kursi 7A...” lebih berguna daripada lingkaran berputar tanpa kata dengan alasan yang sama.') },
      { id: 'retak', title: 'Di mana prinsip ini bisa menyesatkan', body:
        p('Ada garis yang tidak boleh dilewati. Jawaban sementara hanya boleh menyatakan hal yang memang sudah kamu ketahui.') +
        ul(b('Jangan menyebut selesai saat baru diterima.') + ' Centang hijau sebelum server menjawab membuat orang menutup aplikasi, lalu datang ke loket tanpa tiket.',
          b('Jangan menampilkan kemajuan karangan.') + ' Garis yang berjalan sampai 99% lalu berhenti lama mengajari orang untuk tidak mempercayainya.',
          b('Jangan berputar selamanya.') + ' Lingkaran yang tidak punya batas waktu akhirnya sama saja dengan diam.') +
        p('Beberapa aplikasi memang sengaja menampilkan hasil lebih dulu, misalnya tanda suka yang langsung menyala. Pendekatan ini cocok kalau kegagalannya ringan dan mudah ditarik kembali. Untuk pembayaran atau pengajuan resmi, bersabarlah sampai ada kepastian.') +
        vs('Mengubah kalimat, bukan kecepatannya', 'Terlalu berani', 'Sesuai yang diketahui',
          ['Pembayaran berhasil!', 'Pembayaran sedang diproses'], ['Formulir terkirim', 'Mengirim formulir...'], ['Memuat 99%', 'Biasanya di bawah semenit']) },
      { id: 'pakai', title: 'Cara memakainya mulai hari ini', body:
        p('Ambil satu tombol, lalu tulis jawaban untuk tiga pertanyaan. Apa yang berubah tepat di bawah jari saat ditekan? Kalimat apa yang muncul kalau prosesnya lebih lama daripada biasanya? Apa yang dikatakan layar ketika kepastian tidak kunjung datang?',
          'Kalau kolom pertama kosong, kerjakan itu dulu. Sering kali cukup satu perubahan keadaan di sisi layar, tanpa menyentuh server sama sekali.',
          'Pastikan juga jawabannya bisa ditangkap oleh orang yang tidak melihat layar. Perubahan teks pada tombol perlu diumumkan ke pembaca layar. Tanpa itu, sebagian penggunamu tetap mendapat sunyi yang sama, dan mereka juga akan mengulang.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w02-22-mitos-pengguna-tidak-sabar',
    title: 'Mitos: “Penggunanya Saja yang Tidak Sabar”',
    excerpt: 'Menyalahkan kesabaran terasa masuk akal dan tidak membutuhkan perbaikan apa pun. Lihat berapa harganya, dan kapan tuduhan itu sesekali memang tepat.',
    tags: ['UX', 'Budaya kerja'],
    lead: 'Kalimat ini punya daya tarik yang besar: ia menjelaskan semua laporan, tidak menuntut kode baru, dan orang yang dituduh tidak sedang berada di ruangan.',
    sections: [
      { id: 'benar', title: 'Kenapa tuduhan ini terasa adil', body:
        p('Kamu mengelola aplikasi pengisian pulsa. Seorang pelanggan mengeluh pulsanya terisi dua kali. Kamu membuka catatan dan melihat dua permintaan dari akun yang sama, berjarak empat detik. Faktanya jelas: ia memang menekan dua kali.',
          'Dari fakta itu mudah sekali melompat ke kesimpulan tentang sifat orangnya. Catatan hanya menyimpan apa yang dilakukan pengguna. Ia tidak menyimpan apa yang dilihat pengguna selama empat detik itu, yaitu tombol yang tetap berwarna sama dan layar yang membeku.',
          'Ada satu alasan lain. Kamu membaca kejadian itu sambil duduk tenang dan sudah tahu akhirnya. Empat detik di tabel terlihat pendek. Empat detik di depan konter, dengan uang yang akan terpotong, terasa lain.') },
      { id: 'harga', title: 'Berapa harga mitos ini', body:
        p('Begitu penyebabnya dianggap sifat manusia, pencarian berhenti. Tidak ada tiket yang dibuat, dan tidak ada yang mengukur jedanya. Keluhan berikutnya langsung masuk ke laci yang sama.') +
        cycle('Lingkaran yang memelihara dirinya', 'Selama langkah kedua tidak berubah, langkah lainnya akan terus berulang.', 'Tidak sabar?',
          ['Layar diam', 'Pengguna menekan lagi dan transaksi menjadi dua.'],
          ['Pengguna disalahkan', 'Jawabannya: lain kali tekan sekali saja.'],
          ['Laporan berhenti', 'Orang malas melapor kalau disalahkan.'],
          ['Tim merasa aman', 'Angka keluhan turun, transaksi ganda tetap ada.']) +
        p('Langkah ketiga paling berbahaya. Menurunnya keluhan tampak seperti perbaikan. Padahal yang turun hanya kemauan orang untuk memberitahumu. Sebagian dari mereka pindah ke aplikasi lain tanpa pamit.',
          'Biayanya juga jatuh ke tim layanan pelanggan. Mereka harus mengurus pengembalian satu per satu, sambil menyampaikan kalimat yang mereka sendiri tidak percaya.') },
      { id: 'uji', title: 'Uji dulu pada orang yang paling sabar', body:
        p('Ada cara cepat untuk memeriksa tuduhan ini. Perlambat koneksi pada ponsel uji, lalu minta beberapa rekan mengisi pulsa tanpa memberi tahu apa yang sedang diamati. Pilih orang yang menurutmu telaten. Lihat jari mereka.',
          'Kalau hampir semua orang tergoda menekan lagi, sifat pribadi tidak lagi menjelaskan apa-apa. ' + b('Perilaku yang sama pada orang yang berbeda-beda biasanya datang dari benda yang mereka hadapi.')) +
        table(['Yang kamu temukan', 'Penjelasan yang lebih mungkin'],
          ['Hampir semua orang mengulang', 'Layar tidak memberi jawaban'],
          ['Hanya terjadi di satu halaman', 'Halaman itu berbeda dari yang lain'],
          ['Hanya terjadi pada jam ramai', 'Jawaban server melambat saat itu'],
          ['Satu akun, berulang, sangat cepat', 'Mungkin skrip, atau layar sentuh rusak']) +
        p('Perhatikan bahwa tidak satu baris pun membutuhkan penilaian tentang watak. Semuanya bisa diperiksa.') },
      { id: 'ganti', title: 'Kalimat pengganti yang lebih berguna', body:
        p('Cobalah menukar kalimat “penggunanya tidak sabar” dengan “apa yang dilihat pengguna saat itu?” Kalimat pertama menutup percakapan. Yang kedua membuka daftar kerja.') +
        quote('“Selama empat detik itu, layar kita menampilkan apa?” Satu pertanyaan ini biasanya cukup untuk membelokkan rapat dari menghakimi orang ke memperbaiki halaman.') +
        p('Jawaban untuk pelanggan pun ikut berubah. “Layarnya memang lambat memberi kabar, jadi wajar kalau ditekan lagi. Transaksi keduanya kami periksa sekarang” mengakui pengalaman mereka tanpa menjanjikan hal yang belum pasti. Orang yang merasa dipercaya akan memberi keterangan lebih lengkap, dan kamu memerlukannya.') },
      { id: 'kecuali', title: 'Kapan tuduhan itu ada benarnya', body:
        p('Ada orang yang terbiasa mengetuk semua hal dua kali, mungkin karena terbawa kebiasaan membuka ikon di komputer. Ada pula yang menekan cepat-cepat karena sedang berebut barang diskon. Dalam keadaan itu, layar yang menjawab seketika pun masih akan menerima dua sentuhan.',
          'Namun kesimpulan kerjanya tetap sama. Kebiasaan jutaan tangan tidak bisa kamu ubah lewat tulisan peringatan. Yang bisa kamu ubah adalah akibatnya: sentuhan kedua diterima dengan tenang, dan pulsanya tetap terisi satu kali.',
          'Jadi, sesekali penggunanya memang tidak sabar. Aplikasi yang baik sudah memperhitungkan hal itu sejak awal, sama seperti pintu toko yang tetap utuh walaupun didorong terlalu keras.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w02-23-uji-jempol-gelisah',
    title: 'Uji Jempol Gelisah: Lima Menit Sebelum Merilis Tombol',
    excerpt: 'Perlambat jaringan, tekan lima kali, lalu hitung datanya. Panduan lengkap menguji tombol penting, dengan contoh setoran koperasi dan cara membaca hasilnya.',
    tags: ['Pengujian', 'Data ganda'],
    lead: 'Pengujian ini tidak butuh alat mahal. Yang kamu perlukan hanya jaringan yang sengaja dibuat buruk, satu akun uji, dan kemauan untuk berlaku seperti orang yang sedang kesal.',
    sections: [
      { id: 'siapkan', title: 'Siapkan tempat yang aman', body:
        p('Contohnya aplikasi koperasi dengan tombol Simpan Setoran. Petugas mengisi nama anggota dan jumlah uang, lalu menekan tombol itu. Kalau tercatat dua kali, saldo anggota tampak lebih besar daripada uang di laci.',
          'Lakukan pengujian di lingkungan uji, dengan anggota buatan, dan pilih jumlah yang mudah dikenali seperti Rp12.345. Angka aneh membuat catatanmu gampang ditemukan di antara data lain.',
          'Catat saldo awalnya. Terdengar sepele, tetapi tanpa angka awal kamu akan menebak-nebak apakah saldo akhir itu benar.') },
      { id: 'lambat', title: 'Buat jaringannya buruk', body:
        ul(b('Di peramban:') + ' buka alat pengembang, masuk ke tab Network, lalu pilih profil lambat pada menu pembatasan. Chrome dan Firefox sama-sama menyediakannya.',
          b('Di emulator Android:') + ' buka pengaturan tambahan emulator, bagian Cellular, lalu ubah jenis jaringan dan kualitas sinyalnya.',
          b('Di perangkat Apple:') + ' gunakan Network Link Conditioner yang tersedia untuk pengembang.',
          b('Kalau semuanya merepotkan:') + ' tambahkan jeda beberapa detik di server lingkungan uji, sebelum jawaban dikirim.') +
        p('Pilihan terakhir sangat membantu karena jedanya terjadi sesudah data ditulis. Itulah keadaan yang paling sering menipu: pekerjaan sudah selesai, kabarnya belum tiba. Pastikan jeda itu tidak ikut terbawa ke rilis.') },
      { id: 'tekan', title: 'Jalankan empat putaran', body:
        p('Satu putaran belum cukup, sebab orang gelisah dengan berbagai cara. Kembalikan formulir ke keadaan awal sebelum tiap putaran, dan pakai jumlah setoran yang berbeda supaya hasilnya tidak tertukar.') +
        story('Empat gaya orang gelisah', 'Setiap putaran mewakili satu niat menyetor, jadi hasil yang diharapkan selalu satu catatan.',
          { at: 'Putaran 1', title: 'Ketukan cepat', text: 'Tekan lima kali secepat mungkin.' },
          { at: 'Putaran 2', title: 'Ketukan ragu', text: 'Tekan, tunggu empat detik, tekan lagi.' },
          { at: 'Putaran 3', title: 'Mundur lalu ulang', text: 'Tekan, kembali ke halaman sebelumnya, masuk, tekan lagi.' },
          { at: 'Putaran 4', title: 'Tutup paksa', text: 'Tekan, tutup aplikasi, buka, ulangi setoran yang sama.', tag: 'paling sering lolos', mood: 'down' }) +
        p('Selama putaran berjalan, amati juga layarnya. Tulis detik ke berapa ada perubahan pertama yang bisa dilihat. Hasil datamu bisa bagus sementara layarnya tetap membuat orang cemas.',
          'Untuk putaran ketiga dan keempat ada satu pertanyaan yang harus dijawab bersama pemilik produk: ketika formulir diisi ulang dari awal, apakah itu niat baru? Kalau aplikasi tidak bisa membedakannya, layar perlu menampilkan setoran terakhir supaya petugas bisa memutuskan.') },
      { id: 'baca', title: 'Baca hasilnya dari data', body:
        p('Jangan percaya pada pesan di layar. Buka tabel setoran atau halaman riwayat, lalu hitung catatan dengan jumlah yang kamu pilih tadi.') +
        table(['Layar', 'Data', 'Artinya'],
          ['Memberi kabar', 'Satu catatan', 'Lolos untuk putaran itu'],
          ['Diam', 'Satu catatan', 'Data aman, orang tetap bingung'],
          ['Memberi kabar', 'Lebih dari satu', 'Tampilannya menipu. Tahan rilis'],
          ['Diam', 'Lebih dari satu', 'Dua perbaikan sekaligus. Tahan rilis'],
          ['Menyatakan gagal', 'Satu catatan', 'Pesannya salah dan akan memancing pengulangan']) +
        p('Periksa pula hal yang mengikuti data utama. Setoran bisa tercatat sekali, sedangkan pesan pemberitahuan terkirim tiga kali atau struknya tercetak dua lembar. Bagi anggota koperasi, dua struk berarti dua setoran.') },
      { id: 'daftar', title: 'Daftar periksa yang bisa ditempel', body:
        checks('Sebelum tombol pengubah data dirilis',
          'Ada akun uji, jumlah yang mudah dikenali, dan catatan keadaan awal.',
          'Jaringan sudah diperlambat, atau jawaban server sudah diberi jeda.',
          'Keempat putaran dijalankan dan dihitung dari data.',
          'Tombol berubah tampilan segera setelah disentuh.',
          'Pemberitahuan, struk, dan saldo ikut diperiksa.',
          'Pembatas jaringan dan jeda buatan sudah dimatikan lagi.') +
        p('Pengujian ini punya batas. Kamu menekan dengan satu perangkat, sehingga dua ponsel yang memakai akun sama belum terwakili. Permintaan yang tiba hampir bersamaan juga sulit ditiru dengan jempol, dan untuk itu diperlukan skrip yang mengirim beberapa permintaan sekaligus.',
          'Untuk tombol yang hanya membuka halaman, lewati saja semuanya. Simpan lima menitmu untuk tombol yang membuat, membayar, mengirim, atau menghapus.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w02-24-pernah-terkirim-dua-kali',
    title: 'Pernah Terkirim Dua Kali? Ingat Lagi Rasanya',
    excerpt: 'Komentar kembar, pesanan dobel, transfer ganda. Telusuri pengalamanmu sebagai pengguna dan sebagai pembuat untuk menemukan tombol yang perlu dibenahi.',
    tags: ['Refleksi', 'Data ganda'],
    lead: 'Hampir semua orang pernah berada di kedua sisi: mengirim sesuatu dua kali tanpa sengaja, lalu suatu hari membuat tombol yang menyebabkan orang lain mengalaminya.',
    sections: [
      { id: 'cara', title: 'Siapkan secarik kertas', body:
        p('Bagi kertasnya menjadi dua kolom, “sebagai pengguna” dan “sebagai pembuat”. Kamu akan mengisinya lewat beberapa pertanyaan pendek. Sebaiknya tuliskan kejadian yang nyata, sekecil apa pun, karena jawaban umum seperti “kadang-kadang” tidak bisa ditindaklanjuti.',
          'Kalau kamu belum pernah membuat aplikasi, isi kolom pertama saja. Kolom itu akan menjadi bekal yang lebih baik daripada banyak buku ketika kelak kamu merancang tombol sendiri.') },
      { id: 'pengguna', title: 'Sebagai pengguna: apa yang kamu cari saat itu?', body:
        p('Ingat satu kejadian ketika sesuatu terkirim dua kali. Mungkin komentar di foto teman, mungkin pesanan makan siang. Lalu jawab: tepat sebelum menekan lagi, apa yang membuatmu yakin tekanan pertama tidak masuk?') +
        ul(b('“Tidak ada yang berubah.”') + ' Kamu kehilangan kabar bahwa sentuhan diterima. Ini penyebab paling umum dan paling murah dibereskan.',
          b('“Berputar terlalu lama.”') + ' Kabar pertama ada, tetapi tidak ada batasnya. Kamu butuh kalimat yang menjelaskan.',
          b('“Muncul tulisan gagal.”') + ' Layarnya menyimpulkan sesuatu yang belum ia ketahui, dan kamu mempercayainya.',
          b('“Aku tidak sadar menekan dua kali.”') + ' Tidak ada rancangan layar yang sepenuhnya mencegah ini. Datanya yang harus tahan.') +
        p('Kemudian tanyakan berapa lama kamu baru tahu ada dua. Komentar kembar ketahuan dalam hitungan detik. Transaksi kembar mungkin baru terlihat di akhir bulan. Semakin lambat ketahuan, semakin besar tanggung jawab pembuatnya untuk mencegah, sebab kamu sendiri tidak akan sempat membetulkannya.') },
      { id: 'pembuat', title: 'Sebagai pembuat: mana yang pernah kamu sebabkan?', body:
        p('Pertanyaan ini lebih tidak nyaman. Pilih satu aplikasi yang pernah kamu kerjakan, lalu tanyakan apakah kamu ' + b('tahu') + ' tidak ada data ganda di sana, atau hanya belum pernah mendengar laporannya.') +
        table(['Jawabanmu', 'Apa yang terungkap', 'Lanjutannya'],
          ['“Pernah, sudah diperbaiki”', 'Kamu punya contoh yang bisa diceritakan', 'Cek tombol lain dengan pola sama'],
          ['“Pernah, datanya saja yang dihapus”', 'Gejalanya hilang, pintunya masih terbuka', 'Cari jalan masuknya'],
          ['“Belum pernah ada laporan”', 'Kamu tidak punya bukti ke arah mana pun', 'Hitung catatan kembar'],
          ['“Tidak mungkin, tombolnya dikunci”', 'Penjagaanmu baru ada di layar', 'Uji dengan menutup paksa aplikasi']) +
        p('Jawaban ketiga paling sering muncul, dan ia bukan aib. Kebanyakan data ganda tidak meninggalkan pesan error. Ia tersimpan rapi dan terlihat sah.') },
      { id: 'peta', title: 'Letakkan di peta', body:
        p('Sekarang kumpulkan semua tombol yang muncul di kertasmu. Nilai masing-masing dengan dua pertanyaan. Seberapa berat akibatnya kalau terjadi dua kali? Seberapa mudah orang menyadari dan membatalkannya sendiri?') +
        quad('Tombol mana yang didahulukan', 'Contoh penempatan. Isi dengan tombol dari aplikasimu sendiri.',
          ['Mudah dibetulkan', 'Sulit dibetulkan'], ['Akibat berat', 'Akibat ringan'],
          [['Segera', 'Pesanan ganda yang masih bisa dibatalkan'], ['Paling dulu', 'Transfer, pembayaran, pengajuan resmi'], ['Biarkan', 'Komentar kembar yang bisa dihapus'], ['Jadwalkan', 'Email pemberitahuan yang terkirim dua kali']], 1) +
        p('Peta ini membebaskanmu dari keinginan membenahi semuanya. Komentar kembar yang bisa dihapus dalam dua ketukan tidak perlu mengambil waktu dari tombol pembayaran.') },
      { id: 'langkah', title: 'Satu langkah untuk dibawa', body:
        p('Pilih satu tombol dari kotak kanan atas. Kalau kotak itu kosong, ambil dari kiri atas. Tulis satu kalimat dengan bentuk seperti ini:') +
        quote('“Kalau tombol ___ ditekan dua kali, orang akan mengalami ___, dan baru sadar setelah ___.”') +
        p('Bawa kalimat itu ke rekan yang mengurus bagian servernya dan tanyakan apa yang akan terjadi sekarang. Percakapannya biasanya pendek. Hasilnya bisa berupa “sudah aman, begini caranya” atau jeda yang agak panjang di ujung sana.',
          'Jeda panjang itulah temuanmu. Simpan juga kolom pertama kertas tadi. Lain kali kamu tergoda menganggap pengguna ceroboh, baca lagi kejadianmu sendiri.') },
    ],
  },
];
