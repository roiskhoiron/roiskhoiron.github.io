import { p, ul, ol, b, c, quote, table, vs, checks, story, fig, node, arr, row, ask, receipt, chat, quad, screens } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w27-07-tinggal-baca-dokumentasinya',
    title: '“Tinggal Baca Dokumentasinya” dan Lubang di Tengahnya',
    excerpt: 'Empat belas halaman, semuanya benar, dan pertanyaanmu tetap tidak terjawab. Kesimpulan yang kamu tarik setelah itu bisa sangat mahal.',
    tags: ['Dokumentasi', 'Kode lama'],
    lead: 'Dokumen yang salah mudah ketahuan. Yang lebih licin adalah dokumen yang seluruh isinya benar, lalu membuatmu yakin bahwa yang tidak disebut pasti tidak penting.',
    sections: [
      { id: 'baca', title: 'Membaca dengan harapan penuh', body:
        p('“Tinggal baca dokumentasinya,” pesan pemegang lama sebelum pindah. Untuk aplikasi rumah kos sekecil itu, empat belas halaman terasa mewah. Kamu menyeduh kopi dan membaca dari awal, membawa satu pertanyaan: kenapa kode sengaja melewati kamar 7 saat mengirim tagihan?',
          'Halaman pemasangannya jelas. Gambar susunan foldernya cocok dengan kenyataan. Jadwal tagihannya sesuai dengan kode. Kamu mencari kata “kecuali” dan tidak menemukannya. Kamu mencari angka 7, dan yang muncul hanya nomor halaman.',
          'Dokumennya tidak berbohong sedikit pun. Ia hanya tidak pernah mendengar tentang kamar itu.') +
        p('Rasa lega saat menemukan dokumen serapi itu juga nyata. Kamu mungkin pernah mewarisi proyek tanpa satu halaman pun, jadi empat belas halaman terasa seperti kemewahan yang tidak pantas dipertanyakan. Perasaan bersyukur inilah yang diam-diam menurunkan kewaspadaanmu.') },
      { id: 'simpul', title: 'Kesimpulan yang terasa masuk akal', body:
        p('Di titik ini pikiranmu bergerak rapi. Dokumentasinya lengkap. Kamar 7 tidak ada di sana. Berarti kamar 7 tidak penting, dan baris itu sisa percobaan yang lupa dihapus.') +
        fig('Lompatan di tengah penalaran', 'Kotak yang disorot adalah tempat dugaan menyamar menjadi fakta.',
          row(node('Dokumennya benar', 'Sudah dicocokkan'), arr(), node('Berarti lengkap', 'Belum ada yang memeriksa', true), arr(), node('Yang tak disebut tak penting', 'Lahir dari kotak tengah'))) +
        p('Benar dan lengkap adalah dua sifat berbeda. Kamu memeriksa yang pertama dengan membandingkan isi dokumen dan kode. Untuk memeriksa yang kedua, kamu harus tahu semua hal yang seharusnya ada, padahal itulah yang sedang kamu cari. ' + b('Kelengkapan tidak bisa dibuktikan dari dalam dokumen itu sendiri.')) },
      { id: 'coba', title: 'Yang keluar saat barisnya dihapus', body:
        p('Untungnya kamu mencoba di laptop, dengan salinan data. Barisnya kamu hapus, pengiriman dijalankan, dan kamar 7 mendapat tagihan. Sekilas masalahnya beres.',
          'Lalu matamu turun ke nominalnya. Sistem menagih kamar 7 untuk empat belas bulan sekaligus. Penghuninya baru masuk tiga minggu lalu.') +
        receipt('Tagihan percobaan kamar 7', 'Angka bulan adalah contoh dalam cerita ini. Kerusakannya baru terlihat saat hasilnya dibaca, tidak saat kodenya berjalan.', 'Empat belas bulan milik orang lain',
          ['Bulan yang benar-benar dihuni', 'belum genap satu'], ['Bulan yang ikut ditagih', 'semua yang dulu dilewati'], ['Peringatan dari sistem', 'tidak ada']) +
        p('Program itu tidak keliru menghitung. Ia mencatat bulan yang belum tertagih, dan begitu pengecualiannya hilang, ia mengejar semuanya. Baris yang kamu sangka sampah ternyata menahan sebuah tumpukan.') +
        p('Bayangkan kalau percobaan itu dilewati. Perubahan sekecil satu baris biasanya disetujui dengan cepat, dan tagihan berikutnya berjalan pukul empat pagi saat semua orang tidur. Yang pertama menemukan kesalahannya adalah penghuni baru, sebelum sarapan, lewat pesan berisi utang yang tidak pernah ia buat.') },
      { id: 'lubang', title: 'Kenapa lubangnya selalu di tempat yang sama', body:
        p('Dokumentasi biasanya ditulis pada satu waktu yang tenang: saat proyek diluncurkan atau menjelang serah terima. Penulisnya menggambarkan bentuk umum sistem. Pengecualian lahir pada waktu lain, umumnya di sela kesibukan, dan jarang ada orang yang kembali membuka dokumen demi satu baris.',
          'Akibatnya bisa ditebak. Jalur biasa terdokumentasi dengan baik, sementara belokan yang aneh tidak. Padahal jalur biasa bisa kamu baca sendiri dari kode. Yang paling membutuhkan penjelasan justru belokannya.') +
        table(['Mudah ditemukan di dokumen', 'Sering hilang dari dokumen'],
          ['Cara memasang', 'Apa yang dikerjakan manual setiap bulan'],
          ['Jadwal pengiriman', 'Siapa yang tidak dikirimi'],
          ['Susunan folder', 'Folder mana yang sudah tidak dipakai'],
          ['Fitur yang ada', 'Fitur yang sengaja dimatikan']) },
      { id: 'cara', title: 'Cara membaca yang lebih aman', body:
        ol(b('Baca untuk mencari bentuknya.') + ' Dokumen sangat berguna untuk tahu bagian mana bekerja dengan bagian mana.',
          b('Catat yang ada di kode, tetapi tidak di dokumen.') + ' Daftar ini lebih berharga daripada ringkasan isinya.',
          b('Perlakukan setiap entri sebagai pertanyaan terbuka.') + ' Tulis “belum tahu”, jangan “tidak penting”.',
          b('Tambahkan jawabannya setelah ketemu.') + ' Satu kalimat di dokumen yang sama sudah menutup lubang untuk orang berikutnya.') +
        p('Cara ini tidak lebih lama. Kamu tetap membaca empat belas halaman yang sama. Bedanya, kamu selesai dengan daftar pertanyaan, dan tidak dengan rasa yakin yang palsu.') },
      { id: 'adil', title: 'Tetap hargai dokumennya', body:
        p('Tidak adil kalau pelajaran ini berubah menjadi sinisme terhadap dokumentasi. Empat belas halaman tadi menghematmu berhari-hari. Tanpanya kamu masih sibuk mencari cara memasang basis data.',
          'Pemegang lama pun tidak lalai. Ia menuliskan yang terpikir olehnya. Yang perlu kamu ubah hanya satu kebiasaan kecil di kepalamu sendiri: saat menemukan sesuatu yang tidak disebut di mana pun, jangan mengecilkannya. Hal itu sedang menunggu ditanyakan.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w27-08-hasil-percobaan-yang-mengejutkan',
    title: 'Ketika Hasil Percobaanmu Menagih Orang yang Salah',
    excerpt: 'Kodenya berjalan tanpa galat, tetapi angkanya tidak masuk akal. Apa yang perlu kamu lakukan dalam sepuluh menit setelah hampir mengirim perubahan.',
    tags: ['Pengujian', 'Kode lama'],
    lead: 'Jarimu sudah di tombol kirim. Lalu kamu melirik satu angka di hasil percobaan, dan punggungmu mendadak dingin.',
    sections: [
      { id: 'situasi', title: 'Situasinya', body:
        p('Kamu mewarisi aplikasi keanggotaan sebuah pusat kebugaran. Di kode penagihan ada syarat yang melewati anggota dengan tipe “B2”. Dokumentasi tidak pernah menyebut tipe itu, jadi kamu menyimpulkan bahwa itu peninggalan lama. Syaratnya kamu hapus, lalu kamu jalankan penagihan pada salinan data.',
          'Tidak ada galat. Semua pesan berwarna hijau. Di baris ke sekian tertulis seorang anggota ditagih untuk sebelas bulan iuran. Tanggal daftarnya dua minggu lalu.',
          'Kamu belum mengirim apa pun. Tidak ada orang yang dirugikan. Namun kamu tahu persis betapa dekatnya tadi.') },
      { id: 'arti', title: 'Arti angka yang ganjil itu', body:
        p('Reaksi pertama biasanya “datanya yang salah”. Bisa jadi. Tetapi ada pembacaan lain yang lebih sering terbukti: ' + b('syarat yang kamu hapus sedang menahan sesuatu.') + ' Selama syarat itu ada, bulan-bulan tak tertagih menumpuk diam-diam. Begitu hilang, tumpukannya tumpah.',
          'Angka ganjil juga memberi tahu bahwa kesimpulan awalmu keliru. Sisa kode yang benar-benar mati tidak akan mengubah hasil apa pun saat dihapus. Kalau hasilnya berubah, kode itu masih bekerja sampai pagi ini.') +
        fig('Membaca hasil percobaan', 'Pertanyaan kecil yang mengarahkan langkah berikutnya.',
          ask('Hasilnya berubah setelah baris dihapus?'),
          row(node('Tidak', 'Mungkin memang mati. Periksa lagi dengan data lain'), node('Ya', 'Baris itu masih bekerja. Cari alasannya', true))) +
        p('Dalam kasus lain, angkanya bisa ganjil ke arah sebaliknya: seseorang yang biasanya ditagih mendadak bernilai nol, atau satu cabang hilang dari laporan. Cara membacanya sama. Hasil percobaan sedang memberi tahu di mana baris itu bekerja, dan kepada siapa. Itu informasi yang sejak tadi tidak bisa diberikan oleh dokumentasi.') },
      { id: 'tanda', title: 'Tanda yang hampir terlewat', body:
        p('Yang membuat situasi ini licin adalah tampilannya yang sehat. Program berjalan, jumlah baris sesuai harapan, tidak ada tulisan merah. Beberapa hal kecil yang patut membuatmu melambat:') +
        ul('Nominal yang merupakan kelipatan rapi dari iuran biasa. Sebelas kali lipat jarang terjadi kebetulan.',
          'Tanggal yang tidak akur, misalnya tagihan untuk masa sebelum orangnya mendaftar.',
          'Total keseluruhan yang naik lebih banyak daripada yang bisa dijelaskan oleh satu anggota tambahan.',
          'Kamu merasa ingin cepat menutup hasilnya karena “intinya sudah jalan”.') +
        p('Poin terakhir paling sulit dilihat, karena ia terasa seperti efisiensi.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelahnya', body:
        story('Dari kaget ke kendali', 'Menitnya contoh. Dua langkah pertama selalu didahulukan.',
          { at: 'Menit 0–1', title: 'Lepaskan tombolnya', text: 'Jangan kirim, jangan gabungkan. Kembalikan barisnya di laptopmu.' },
          { at: 'Menit 1–3', title: 'Pastikan tidak ada yang keluar', text: 'Apakah percobaan tadi sempat mengirim surel atau menarik pembayaran sungguhan?', tag: 'terpenting' },
          { at: 'Menit 3–6', title: 'Simpan buktinya', text: 'Salin hasil sebelum dan sesudah. Nanti ini jadi bahan bertanya.' },
          { at: 'Menit 6–8', title: 'Cari satu kasus paling aneh', text: 'Ambil anggota yang ditagih sebelas bulan, telusuri kenapa hitungannya begitu.' },
          { at: 'Menit 8–10', title: 'Tulis pertanyaannya', text: '“B2 itu siapa, dan sejak kapan tidak ditagih?”', mood: 'up' }) +
        p('Kalau pada menit ketiga kamu menemukan bahwa surelnya sempat terkirim, urutannya berubah total. Beri tahu pengelola saat itu juga, lengkap dengan daftar penerima. Kabar buruk yang cepat jauh lebih mudah diperbaiki daripada anggota yang datang ke meja depan sambil membawa cetakan tagihan.') },
      { id: 'cerita', title: 'Ceritakan hampir-celakanya', body:
        p('Ada keinginan kuat untuk menyimpan kejadian ini sendiri. Toh tidak terjadi apa-apa. Sayangnya, kalau kamu diam, orang berikutnya akan menemukan baris yang sama, menarik kesimpulan yang sama, dan mungkin tidak melirik nominalnya.') +
        quote('“Info: aku hampir menghapus pengecualian tipe B2 karena kukira sisa. Di salinan data, hasilnya menagih anggota baru sampai sebelas bulan. Belum ada yang terkirim. Ada yang tahu B2 dulu untuk siapa?”') +
        p('Pesan seperti itu sering memancing jawaban dalam hitungan menit. Bisa jadi B2 adalah karyawan ruko sebelah yang mendapat akses gratis lewat perjanjian sewa.') +
        p('Perhatikan bahwa pesannya tidak meminta maaf panjang lebar dan tidak menyalahkan penulis lama. Isinya empat hal: apa yang hampir dilakukan, apa yang terlihat, keadaannya sekarang, dan satu pertanyaan. Orang yang membacanya langsung tahu bahwa tidak ada yang perlu dipadamkan, sehingga ia bisa memusatkan perhatian pada pertanyaannya.') },
      { id: 'bekal', title: 'Yang layak kamu ingat', body:
        p('Kamu tidak diselamatkan oleh keahlian khusus. Kamu diselamatkan oleh dua kebiasaan: mencoba di salinan, dan membaca angka sebelum mengirim. Keduanya murah, dan keduanya paling mudah dilewati saat kamu merasa yakin.',
          'Jadi jangan pulang dengan rasa malu. Kesimpulan yang salah pada data tiruan adalah cara belajar yang normal. Pulanglah dengan satu aturan pribadi: hasil percobaan dibaca sampai ke nominal dan tanggalnya, bahkan ketika semua lampunya hijau.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w27-09-tidak-tertulis-tetap-penting',
    title: 'Yang Tidak Tertulis Tetap Bisa Penting',
    excerpt: 'Dokumen hanya memuat hal yang sempat terpikir penulisnya. Pahami kenapa pengecualian tertinggal di luar, dan bagaimana memperlakukan kesunyian itu.',
    tags: ['Dokumentasi', 'Pengetahuan tim'],
    lead: 'Di sebuah apotek ada rak yang tidak boleh diisi penuh. Tidak ada tulisan di sana. Pegawai lama tahu bahwa papannya pernah patah, dan pegawai baru tahu setelah papan itu patah lagi.',
    sections: [
      { id: 'prinsip', title: 'Kesunyian adalah informasi yang kosong', body:
        p('Ketika dokumen tidak menyebut sesuatu, ada beberapa kemungkinan. Hal itu tidak penting. Penulisnya tidak tahu. Penulisnya tahu dan menganggapnya terlalu jelas. Hal itu baru muncul setelah dokumennya ditulis. Dari luar, keempatnya tampak persis sama: halaman yang diam.',
          'Kita cenderung memilih kemungkinan pertama karena paling ringan. Padahal kesunyian tidak memihak kemungkinan mana pun. ' + b('Tidak tertulis hanya berarti belum tertulis.') + ' Kesimpulan apa pun di luar itu harus datang dari bukti lain.') },
      { id: 'saring', title: 'Apa yang tersaring keluar', body:
        p('Dokumen lahir melalui saringan yang bentuknya khas. Yang lolos adalah hal yang terpikir pada saat menulis, terasa umum, dan enak dijelaskan. Tiga jenis pengetahuan hampir selalu tersangkut:') +
        ul(b('Yang terlalu akrab.') + ' Kasir apotek tidak akan menulis bahwa laci harus ditarik sambil diangkat sedikit. Tangannya sudah tahu, kepalanya tidak lagi memikirkannya.',
          b('Yang memalukan.') + ' Pengecualian yang dibuat terburu-buru jarang diumumkan, karena penulisnya berniat merapikannya nanti.',
          b('Yang datang belakangan.') + ' Dokumennya selesai bulan Januari, pengecualiannya lahir bulan Mei. Tidak ada yang kembali.') +
        p('Perhatikan bahwa ketiganya justru rawan. Pengetahuan yang tersaring keluar tidak acak. Ia condong ke arah hal-hal yang bisa mencelakakan orang baru.') +
        p('Saringan yang sama bekerja pada orang yang kamu wawancarai. Minta apoteker menceritakan semua aturan rak, dan ia akan menyebut suhu, tanggal kedaluwarsa, serta urutan abjad. Papan yang lemah baru teringat ketika kamu menunjuk rak yang setengah kosong dan bertanya, “Kenapa yang ini tidak diisi?” Benda yang ditunjuk membuka ingatan yang tidak bisa dibuka oleh pertanyaan umum.') },
      { id: 'empat', title: 'Empat hubungan kode dan dokumen', body:
        p('Supaya tidak mengira-ngira, letakkan setiap temuanmu di salah satu kotak ini:') +
        quad('Kode bertemu dokumen', 'Kotak yang disorot paling sering disalahartikan sebagai sampah.', ['Tidak ada di dokumen', 'Ada di dokumen'], ['Ada di kode', 'Tidak ada di kode'],
          [['Pertanyaan terbuka', 'Cari alasannya sebelum mengubah'], ['Cocok', 'Periksa apakah masih berlaku'], ['Tak terlihat', 'Mungkin dikerjakan dengan tangan'], ['Janji lama', 'Fitur batal atau pernah dihapus']], 0) +
        p('Kotak kiri bawah patut mendapat perhatian khusus. Ada pekerjaan yang tidak ada di kode maupun dokumen, misalnya seseorang yang setiap Senin mencocokkan stok obat dengan buku tulis. Satu-satunya jalan menemukannya adalah bertanya kepada orang yang bekerja di sana.') +
        p('Dua kotak di sebelah kanan pun perlu dibaca dengan hati-hati. Aturan yang tercatat di dokumen dan ada di kode memang cocok, tetapi keduanya bisa sama-sama ketinggalan zaman. Sementara itu, janji lama yang hanya hidup di dokumen sering menyesatkan orang baru: ia mencari fitur yang sudah lama dihapus dan mengira dirinya yang kurang teliti.') },
      { id: 'contoh', title: 'Contoh dari kasir apotek', body:
        p('Misalkan kamu memegang program kasirnya. Kode menolak penjualan obat batuk tertentu lebih dari dua botol. Dokumen diam soal itu. Kalau kamu menganggapnya sampah dan menghapusnya, kasir akan senang karena transaksi lancar.',
          'Lalu apoteker bertanya siapa yang mengubahnya. Batas dua botol mungkin berasal dari aturan pengendalian obat, mungkin dari kebijakan apotek setelah ada pembelian yang mencurigakan. Dua alasan itu berbeda bobotnya, dan keduanya jauh lebih berat daripada kenyamanan kasir.',
          'Kamu tidak perlu menebak yang mana. Cukup memperlakukan kesunyian dokumen sebagai alasan untuk bertanya kepada apoteker, dan waktunya sebelum mengubah.') },
      { id: 'berhenti', title: 'Di mana prinsip ini berhenti', body:
        p('Kalau semua yang tidak tertulis dianggap penting, kamu tidak akan pernah menghapus apa pun. Proyek akan menjadi gudang benda yang ditakuti. Prinsip ini memintamu menunda kesimpulan, lalu segera mencari bukti. Ia tidak memintamu menunda selamanya.') +
        table(['Petunjuk', 'Condong ke'],
          ['Tidak dipanggil dari mana pun dan tidak mengubah hasil', 'Boleh dihapus setelah diuji'],
          ['Menyebut satu orang, kamar, atau produk', 'Disengaja, tanyakan'],
          ['Berhubungan dengan uang, obat, atau data pribadi', 'Tanyakan walau tampak sepele'],
          ['Penulisnya sudah tidak bisa ditanya', 'Uji pelan-pelan, siapkan jalan mundur']) +
        p('Beri juga batas waktu pada pertanyaanmu. Kalau setelah dua minggu tidak ada seorang pun yang tahu, dan percobaan tidak menunjukkan perubahan, hapuslah dengan catatan. Itu keputusan yang sah.') },
      { id: 'bawa', title: 'Mengubah kebiasaan membaca', body:
        p('Mulai sekarang, ganti satu kata di kepalamu. Saat menemukan hal yang tidak dijelaskan, jangan berkata “sampah”, katakan “pertanyaan”. Kata pertama mengajakmu membuang, kata kedua mengajakmu mencari.',
          'Dan kalau kamu yang sedang menulis dokumen, pakai prinsip yang sama dari arah sebaliknya. Tanyakan pada dirimu: apa yang tidak kutulis karena terasa terlalu jelas? Tuliskan satu saja. Di apotek tadi, secarik kertas bertulisan “jangan penuhi rak ini, papannya lemah” sudah cukup menyelamatkan satu baris botol.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w27-10-dokumen-lengkap-tetap-bertanya',
    title: 'Mitos “Dokumentasinya Lengkap, Tidak Perlu Bertanya”',
    excerpt: 'Dokumen tebal memberi rasa aman yang agak menipu. Bertanya setelah membaca justru membuat pertanyaanmu tajam dan lebih dihargai orang.',
    tags: ['Dokumentasi', 'Komunikasi'],
    lead: 'Kamu sudah membaca semuanya dan masih bingung. Alih-alih bertanya, kamu membacanya sekali lagi, karena bertanya terasa seperti mengaku tidak membaca.',
    sections: [
      { id: 'keyakinan', title: 'Dari mana rasa segan itu', body:
        p('Hampir semua orang pernah mendengar balasan “kan sudah ada di dokumentasi”. Sekali saja mendengarnya, kamu belajar untuk memeriksa tiga kali sebelum membuka mulut. Kebiasaan itu baik. Lama-lama ia bergeser menjadi keyakinan lain: kalau dokumennya tebal, semua jawaban pasti ada di sana, dan kegagalan menemukannya adalah salahmu.',
          'Bayangkan kamu mewarisi sistem jadwal bus antarkota dengan panduan enam puluh halaman. Ada tabel rute, diagram alur, bahkan daftar istilah. Di hadapan benda serapi itu, siapa yang berani berkata, “Ada yang kurang”?') },
      { id: 'tebal', title: 'Tebal, benar, dan tetap tidak menjawab', body:
        p('Ketebalan menunjukkan banyaknya yang ditulis. Ia tidak menunjukkan apakah hal yang kamu cari termasuk di dalamnya. Panduan jadwal bus bisa memuat enam puluh halaman yang akurat, sementara pertanyaanmu hanya satu: kenapa bus pukul 13.00 tidak bisa dipesan pada hari Jumat?') +
        screens('Tiga pembaca panduan yang sama', 'Dokumennya satu. Yang membedakan adalah apa yang dilakukan setelah halaman terakhir.',
          { name: 'Membaca ulang', state: 'loading', text: 'Putaran ketiga, masih mencari' },
          { name: 'Menyimpulkan sendiri', state: 'error', text: '“Pasti salah atur,” lalu diubah' },
          { name: 'Bertanya', state: 'ok', text: 'Terjawab: sopirnya salat Jumat' }) +
        p('Orang ketiga tidak kurang rajin. Ia membaca sekali, menandai lubangnya, lalu mendatangi orang yang tahu.') +
        p('Alasan semacam itu jarang masuk panduan karena bagi orang lama ia terlalu biasa untuk disebut. Semua orang di terminal tahu. Yang tidak tahu hanyalah kamu dan mesin pemesanan, dan mesinnya tidak bisa kamu tanyai.') },
      { id: 'biaya', title: 'Biaya diam', body:
        p('Diam punya ongkos yang jarang dihitung, sebab tidak ada yang menagihnya secara langsung. Kamu kehilangan setengah hari untuk pertanyaan yang jawabannya satu kalimat. Kamu menebak, lalu tebakan itu masuk ke kode dan mulai diperlakukan sebagai aturan. Pemegang lama juga dirugikan. Ia tidak pernah tahu bahwa dokumennya berlubang, jadi lubang itu diwariskan lagi.',
          'Yang paling halus, tim belajar bahwa dokumen itu cukup karena tidak ada yang pernah bertanya. ' + b('Kesunyian pembaca disangka bukti kelengkapan.')) +
        p('Coba hitung untuk dirimu sendiri. Ingat satu pertanyaan yang pernah kamu simpan lebih dari sehari karena segan. Berapa lama kamu berputar-putar, dan berapa lama jawabannya ketika akhirnya ditanyakan? Selisih keduanya adalah harga rasa segan itu, dan kemungkinan besar kamu yang membayarnya sendirian, dalam bentuk waktu yang tidak pernah muncul di laporan mana pun.') },
      { id: 'tajam', title: 'Membaca dulu membuat pertanyaanmu bagus', body:
        p('Membaca dan bertanya sering diperlakukan seperti dua pilihan. Sebenarnya yang satu menyiapkan yang lain. Bandingkan:') +
        vs('Pertanyaan yang sama, dua persiapan', 'Belum membaca', 'Sudah membaca',
          ['“Jadwalnya gimana sih?”', '“Di halaman 9 tertulis bus 13.00 jalan setiap hari. Kenapa Jumat tidak bisa dipesan?”'],
          ['“Ini kenapa pukul empat?”', '“Pembaruan rute pukul 04.00, sebelum bus pertama. Ada alasan lain selain itu?”'],
          ['“Ada yang perlu kutahu?”', '“Aku menemukan tiga hal di kode yang tidak ada di panduan. Boleh kubacakan?”']) +
        p('Kolom kanan menunjukkan tiga hal sekaligus: kamu sudah berusaha, kamu tahu letak lubangnya, dan orang yang ditanya bisa menjawab tanpa menebak maksudmu. Pertanyaan seperti ini jarang dibalas dengan “baca dulu”.') +
        p('Pertanyaan yang tajam juga menguntungkan pemilik dokumen. Ia mendapat nomor halaman dan kalimat yang perlu diperbaiki, tanpa harus membaca ulang enam puluh halaman untuk mencari kekurangannya. Dari sudut pandangnya, kamu pembaca paling teliti yang pernah dimiliki panduan itu.',
          'Kalau kamu masih khawatir mengganggu, kumpulkan pertanyaanmu sampai siang dan kirim sekaligus dengan nomor. Orang bisa menjawab pertanyaan satu dan tiga saat itu juga, lalu mencari jawaban nomor dua nanti.') },
      { id: 'pola', title: 'Pola kalimat yang bisa dipakai', body:
        quote('“Aku sudah baca [bagian]. Di sana tertulis [isi]. Yang belum kutemukan: [pertanyaan]. Dugaanku [dugaan]. Betul begitu?”') +
        p('Bagian dugaan boleh dihapus kalau kamu benar-benar kosong. Tetapi bila ada, sertakan. Orang lebih cepat mengoreksi dugaan daripada menyusun penjelasan dari nol.',
          'Setelah dijawab, tutup lingkarannya. Tambahkan satu kalimat ke halaman yang kamu sebut, lalu kabari bahwa sudah ditambahkan. Dengan begitu pertanyaanmu tidak perlu diajukan lagi oleh orang berikutnya, dan yang menjawab merasa waktunya terpakai baik.') },
      { id: 'benar', title: 'Kapan sebaiknya memang tidak bertanya dulu', body:
        p('Mitos ini tumbuh dari nasihat yang benar. Bertanya sebelum membuka halaman pertama memang membebani orang lain dengan pekerjaan yang bisa kamu lakukan sendiri. Begitu juga dengan mengirim lima pesan terpisah dalam satu jam.') +
        table(['Keadaan', 'Langkah yang adil'],
          ['Belum membuka dokumennya', 'Baca dulu, beri batas waktu'],
          ['Tentang cara memasang atau istilah', 'Cari di panduan, hampir pasti ada'],
          ['Tentang alasan atau pengecualian', 'Tanyakan lebih awal'],
          ['Sudah dua kali membaca bagian yang sama', 'Berhenti membaca, tanyakan']) +
        p('Baris terakhir bisa kamu jadikan aturan pribadi. Pada putaran ketiga, kata-kata di halaman itu tidak akan berubah. Yang bisa berubah adalah keputusanmu untuk mengirim satu pesan.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w27-11-uji-hapus-di-salinan-data',
    title: 'Uji Hapus: Membuktikan Sebuah Baris Memang Tak Berguna',
    excerpt: 'Sebelum membuang kode yang tampak mati, jalankan dua kali di salinan data dan bandingkan hasilnya. Selisihnya sering bercerita lebih banyak.',
    tags: ['Pengujian', 'Kode lama'],
    lead: 'Kode yang tampak tidak berguna sebaiknya diberi kesempatan membela diri. Caranya sederhana: jalankan sekali bersamanya, sekali tanpanya, lalu lihat apa yang berubah.',
    sections: [
      { id: 'kasus', title: 'Kasusnya', body:
        p('Kita pakai aplikasi koperasi simpan pinjam sebagai contoh. Setiap akhir bulan program menghitung biaya administrasi anggota. Di tengahnya ada syarat: kalau tanggal gabung sebelum 2020, biayanya nol. Dokumen tidak menyebutnya, dan orang yang menulisnya sudah lama pindah.',
          'Kamu menduga syarat itu bekas promosi. Dugaan itu bisa diuji sebelum ada anggota yang merasakan akibatnya.') +
        p('Cara ini cocok ketika sebuah kode masih dilewati program dan kamu ragu apakah hasilnya masih dibutuhkan. Siapkan sekitar satu jam untuk putaran pertama. Putaran berikutnya jauh lebih cepat, karena salinan data dan pengaturan amannya sudah tersedia.') },
      { id: 'siapkan', title: 'Langkah 1 dan 2: siapkan tempat yang aman', body:
        p(b('Buat salinan data, lalu samarkan identitasnya.') + ' Ganti nama, nomor telepon, alamat, dan nomor identitas dengan isian palsu. Pertahankan hal yang memengaruhi hitungan: tanggal gabung, saldo, status. Kalau yang itu ikut diacak, hasil ujimu tidak berarti. Ikuti juga aturan tempatmu soal siapa yang boleh menyalin data.',
          b('Matikan semua pintu keluar.') + ' Ini langkah yang paling sering disepelekan. Salinan data tetap berisi alamat tujuan, dan program tidak tahu bahwa kamu sedang berlatih.') +
        checks('Pintu keluar yang harus tertutup',
          'Surel diarahkan ke kotak uji atau dimatikan',
          'Pesan singkat dan notifikasi tidak memakai kunci asli',
          'Pembayaran memakai mode uji',
          'Pengiriman data ke sistem lain dinonaktifkan',
          'Tugas terjadwal di salinan tidak ikut berjalan') +
        p('Cara termudah memastikannya adalah mencabut kunci aslinya dari lingkungan uji. Kunci yang tidak ada tidak bisa terpakai tanpa sengaja.') },
      { id: 'jalankan', title: 'Langkah 3 dan 4: jalankan dua kali', body:
        p('Jalankan perhitungan dengan kode apa adanya, simpan hasilnya sebagai ' + c('dengan.csv') + '. Kembalikan salinan data ke keadaan awal. Hapus syaratnya, jalankan lagi, simpan sebagai ' + c('tanpa.csv') + '.',
          'Mengembalikan data ke keadaan awal itu penting. Banyak program menulis sambil menghitung, sehingga putaran kedua bekerja di atas jejak putaran pertama. Kalau dilewati, kamu membandingkan dua hal yang titik mulanya berbeda.',
          'Kunci juga faktor lain yang bisa bergerak, terutama tanggal. Kalau program memakai tanggal hari ini, setel ke tanggal yang sama untuk kedua putaran.') +
        p('Catat pula versi kode yang dipakai pada setiap putaran. Dua berkas hasil tanpa keterangan akan membingungkanmu sendiri keesokan harinya.') },
      { id: 'banding', title: 'Langkah 5: bandingkan sampai ke nominal', body:
        p('Jangan berhenti pada “keduanya berhasil”. Bandingkan jumlah baris, lalu total, lalu baris yang berbeda. Hasilnya bisa tampak seperti ini:') +
        table(['Yang dibandingkan', 'Dengan', 'Tanpa'],
          ['Jumlah anggota', '320', '320'],
          ['Anggota berbiaya nol', '41', '3'],
          ['Total biaya', 'Rp1.395.000', 'Rp1.585.000'],
          ['Tertua yang berubah', '-', 'Gabung 2011']) +
        p('Angka di atas contoh, dengan biaya Rp5.000 per anggota. Jumlah anggotanya sama, jadi kalau kamu hanya melihat baris pertama, kamu akan menyimpulkan tidak ada bedanya. Baris berikutnya menunjukkan 38 anggota lama mendadak ditagih.',
          'Buka beberapa dari 38 itu. Apakah mereka punya kesamaan? Ternyata semuanya anggota pendiri dan keluarganya. Dugaan “bekas promosi” mulai goyah.') },
      { id: 'putuskan', title: 'Memutuskan dari selisihnya', body:
        table(['Selisih', 'Tafsir', 'Tindakan'],
          ['Tidak ada', 'Mungkin mati, mungkin datanya tidak menyentuhnya', 'Cari contoh yang memenuhi syarat, uji lagi'],
          ['Ada, bisa dijelaskan', 'Kamu tahu siapa yang terdampak', 'Tanyakan apakah masih diinginkan'],
          ['Ada, tak bisa dijelaskan', 'Baris itu menahan sesuatu', 'Jangan hapus, bawa ke pemegang lama']) +
        p('Untuk koperasi, kamu berada di baris kedua. Pertanyaanmu kepada pengurus sekarang sangat jelas:') +
        quote('“Anggota yang gabung sebelum 2020 tidak dikenai biaya administrasi. Ada 38 orang. Kalau aturan ini dicabut, mereka mulai ditagih bulan depan. Apakah pembebasannya memang masih berlaku?”') +
        p('Bandingkan dengan pertanyaan “syarat ini masih dipakai tidak?” yang mungkin dijawab dengan angkat bahu. Selisih memberi orang sesuatu yang bisa mereka putuskan.') },
      { id: 'batas', title: 'Batas cara ini', body:
        ul('Uji ini hanya melihat keadaan yang ada di salinanmu. Kasus yang muncul setahun sekali, seperti pembagian sisa hasil usaha, mungkin tidak tersentuh.',
          'Selisih nol tidak membuktikan baris itu mati. Pastikan dulu bahwa barisnya benar-benar dilewati, misalnya dengan mencatat ke log setiap kali syaratnya terpenuhi.',
          'Kode yang berjalan karena waktu bersamaan, seperti dua orang menyimpan pada detik yang sama, sulit terlihat dengan cara ini.',
          'Untuk pustaka tak terpakai yang tidak pernah dipanggil, alat pemeriksa kode biasanya lebih cepat.') +
        p('Setelah semua aman dan kamu memang menghapusnya, lakukan dalam satu perubahan tersendiri. Kalau ternyata ada yang luput, kamu bisa mengembalikan satu baris itu saja tanpa menyeret pekerjaan lain. Lalu hapus juga salinan datanya, karena tugasnya sudah selesai.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w27-12-yang-tak-pernah-masuk-readme',
    title: 'Apa yang Semua Orang Lama Tahu, tetapi Tak Ada di README?',
    excerpt: 'Setiap tim punya pengetahuan yang beredar lewat obrolan saja. Pakai enam pertanyaan ini untuk menemukannya sebelum orang baru tersandung.',
    tags: ['Refleksi', 'Pengetahuan tim'],
    lead: '“Oh, kalau yang itu jangan dijalankan hari Senin.” Kalimat semacam ini terdengar santai. Coba hitung berapa banyak yang beredar di timmu, dan berapa yang pernah ditulis.',
    sections: [
      { id: 'mulai', title: 'Cara memakai halaman ini', body:
        p('Ambil satu proyek yang sudah kamu pegang setidaknya beberapa bulan. Buka README di satu sisi layar dan kertas kosong di sisi lain. Jawab dari ingatan dulu, baru periksa ke README.',
          'Kalau kamu justru orang baru, ajak satu orang lama. Kamu bertanya, ia menjawab, kamu yang memeriksa. Gabungan ini sering menghasilkan lebih banyak, karena kamu masih bisa melihat hal yang sudah tidak ia lihat.') },
      { id: 'larangan', title: 'Larangan apa yang hanya diucapkan?', body:
        p('Cari kalimat yang diawali “jangan”. Jangan jalankan skrip itu dua kali. Jangan ubah nama kolom ini, laporan keuangan akan kosong. Jangan rilis saat kasir sedang tutup buku.',
          'Kalau kamu menemukan lebih dari satu, tanyakan apa yang terjadi seandainya orang baru melanggarnya besok pagi. Jika jawabannya “sistem akan menolak”, aman. Jika jawabannya “ya rusak”, kamu punya ranjau yang petanya hanya ada di beberapa kepala. Larangan seperti ini lebih baik ditegakkan oleh program, dan kalau belum bisa, ditulis di baris teratas.') +
        p('Dengarkan juga kalimat yang diawali “biasanya”. “Biasanya aku tunggu lima menit dulu sebelum klik lagi.” Kalimat itu menyembunyikan proses lambat yang tidak pernah diberi tanda di layar. Orang lama sudah menyerap jedanya ke dalam kebiasaan, sedangkan orang baru akan mengklik dua kali dan mendapat data ganda.') },
      { id: 'cara', title: 'Bagaimana orang baru biasanya mengetahuinya?', body:
        p('Ambil satu pengetahuan tak tertulis yang kamu temukan, lalu ingat orang terakhir yang bergabung. Bagaimana ia akhirnya tahu?') +
        table(['Cara ia tahu', 'Yang diungkapkannya tentang tim'],
          ['Diberi tahu di hari pertama', 'Ada orang yang peduli, tetapi bergantung pada ingatannya'],
          ['Diberi tahu setelah bertanya', 'Aman bertanya, asal tahu apa yang ditanyakan'],
          ['Mendengar saat makan siang', 'Pengetahuan menyebar lewat kebetulan'],
          ['Tersandung dulu', 'Kecelakaan berfungsi sebagai pelatihan'],
          ['Belum tahu sampai sekarang', 'Kamu baru menemukan tugas hari ini']) +
        p('Jawaban “tersandung dulu” sering disampaikan sambil tertawa, seolah tradisi. Perhatikan siapa yang menanggung ongkosnya. Kadang orang baru itu, kadang pengguna yang tidak tahu apa-apa soal tradisi tim.') },
      { id: 'tamu', title: 'Kalau kamu cuti seminggu, siapa yang ditelepon?', body:
        chat('Pesan yang datang saat cuti', 'Isi pertanyaannya adalah daftar isi README yang belum ditulis.',
          { who: 'Rekan', text: 'Maaf ganggu. Laporan stok kok kosong ya?' },
          { who: 'Kamu', text: 'Oh, harus diimpor manual dulu tiap awal bulan.', me: true },
          { who: 'Rekan', text: 'Lho, dari mana filenya?' }) +
        p('Buka riwayat pesanmu dan cari pertanyaan yang pernah masuk saat kamu tidak ada. Setiap pertanyaan menunjukkan satu lubang dengan ketepatan yang sulit dikalahkan metode lain.',
          'Kalau tidak pernah ada yang menghubungimu, ada dua kemungkinan. Catatanmu bagus, atau orang-orang menunggu sampai kamu kembali. Tanyakan langsung untuk mengetahui yang mana.') +
        p('Perhatikan kapan pertanyaan itu datang. Kalau semuanya muncul pada tanggal yang sama setiap bulan, pengetahuan yang hilang berkaitan dengan pekerjaan rutin. Kalau muncul hanya saat ada gangguan, yang hilang adalah langkah pemulihan. Dua jenis itu butuh tempat berbeda: yang pertama masuk kalender bersama, yang kedua masuk panduan darurat yang mudah dibuka dari ponsel.',
          'Hitung pula berapa orang yang bisa menjawab selain kamu. Kalau jumlahnya nol, cutimu sebenarnya hanya bekerja dari tempat yang lebih jauh.') },
      { id: 'malu', title: 'Apa yang tidak ditulis karena memalukan?', body:
        p('Pertanyaan ini butuh kejujuran lebih. Mungkin ada kata sandi yang dipakai bersama. Mungkin ada angka yang diketik asal supaya laporan cocok. Mungkin ada fitur yang tampak otomatis, padahal seseorang mengerjakannya setiap malam.',
          'Hal-hal ini tidak masuk README karena menuliskannya berarti mengakuinya. Justru karena itu penggantimu tidak akan pernah menduganya. ' + b('Yang membuatmu canggung biasanya yang paling perlu diketahui orang lain.') + ' Kata sandinya sendiri tentu jangan ditulis di README. Cukup sebutkan bahwa hal itu ada, di mana disimpan dengan aman, dan rencana membereskannya.') },
      { id: 'langkah', title: 'Satu langkah, hari ini juga', body:
        p('Kamu mungkin sekarang punya lima sampai sepuluh butir. Tahan keinginan untuk merapikan seluruh dokumentasi. Rencana sebesar itu biasanya berakhir sebagai rencana. Lakukan ini saja:') +
        ol('Lingkari satu butir yang akibatnya paling buruk kalau tidak diketahui.',
          'Tulis dua kalimat di README: apa yang harus diketahui, dan apa akibatnya kalau dilanggar.',
          'Tunjukkan kepada orang terbaru di tim, lalu tanya apakah ia memahaminya tanpa penjelasan tambahan.') +
        p('Kalau ia mengernyit, perbaiki kalimatnya selagi ia masih di depanmu. Kalau ia berkata “lho, ternyata begitu?”, kamu baru saja menghemat satu sandungan. Butir berikutnya bisa menyusul besok, atau pada saat seseorang bertanya lagi.') },
    ],
  },
];
