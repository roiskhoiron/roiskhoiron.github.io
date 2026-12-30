import { p, ul, ol, b, c, pre, table, vs, checks, story, chat, cycle, range, receipt, anatomy, quad, fig, node, arr, row, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w28-31-menghormati-kode-yang-belum-dipahami',
    title: 'Menghormati Kode yang Belum Kamu Pahami',
    excerpt: 'Kamu boleh mengganti nama buruk dan membongkar fungsi kusut. Lakukan setelah tahu apa yang dijaganya. Ini kebiasaan lima langkah beserta batasnya.',
    tags: ['Kode lama', 'Kebiasaan kerja'],
    lead: 'Nama fixFinal2 akhirnya hilang dari sistem penggajian, dan kamu sendiri yang menggantinya. Menariknya, kamu melakukannya tepat setelah berhenti merasa kesal kepadanya.',
    sections: [
      { id: 'suka', title: 'Tidak perlu suka', body:
        p('Setelah semua yang kamu ketahui, ' + c('fixFinal2') + ' tetap nama yang buruk. Variabel ' + c('a') + ', ' + c('b') + ', dan ' + c('tmp') + ' tetap menyulitkan. Mengetahui bahwa penulisnya sedang mengejar hari gajian tidak membuat kodenya lebih mudah dibaca.',
          'Menghormati kode lama berarti menganggap ada sesuatu yang dijaganya, sampai kamu memeriksa dan tahu jawabannya. Sikap itu sementara dan bisa diuji. Kalau ternyata tidak ada yang dijaga, kamu bebas membuangnya tanpa upacara.',
          'Pada hari pertama kamu ingin mengganti fungsi itu karena jelek. Beberapa hari kemudian kamu menggantinya karena tahu ia menampung sisa pembulatan, dan tahu nama apa yang pantas untuk pekerjaan itu. Tangan yang sama, tombol yang sama, akibat yang jauh berbeda.') },
      { id: 'lima', title: 'Kebiasaan yang muat di kertas kecil', body:
        p('Dari perjalanan satu fungsi itu, ada lima langkah yang bisa dipakai untuk kode aneh berikutnya:') +
        cycle('Dari tebakan ke penjelasan', 'Langkah kelima menjadi bahan langkah kedua bagi orang berikutnya.', 'paham dulu',
          ['Tebak.', 'Tulis gunanya dalam satu kalimat, walaupun kamu ragu.'],
          ['Baca pesannya.', 'Teruskan melewati nama penulis sampai ke alasannya.'],
          ['Cari pemanggilnya.', 'Semua, termasuk laporan yang jalan setahun sekali.'],
          ['Bandingkan.', 'Hasil lama dan baru, dengan data nyata yang disamarkan.'],
          ['Tinggalkan jejak.', 'Tulis penjelasan yang tadi kamu cari-cari.']) +
        p('Langkah pertama sering dilewati karena terasa seperti basa-basi. Padahal tanpa tebakan tertulis, kamu tidak akan pernah tahu seberapa meleset dugaanmu. Ingatan suka merapikan diri: setelah tahu jawabannya, kita merasa sudah menduganya sejak awal.') },
      { id: 'urutan', title: 'Kenapa urutannya penting', body:
        p('Perubahan yang dibuat sebelum paham tidak selalu gagal. Itulah yang membuatnya berbahaya. Sering kali semuanya tampak beres, lalu akibatnya muncul berminggu-minggu kemudian di meja orang lain, ketika kamu sudah lupa pernah menyentuh bagian itu.',
          'Memahami lebih dulu membuat biayanya jatuh di tempat yang kelihatan: beberapa jam di mejamu, hari ini. Kamu juga bisa menyebutnya dalam perkiraan. Biaya yang muncul di bagian keuangan pada malam gajian tidak bisa dijadwalkan siapa pun.') },
      { id: 'batas', title: 'Tiga keadaan yang tidak butuh penggalian', body:
        p('Kebiasaan baik pun bisa berlebihan. Kamu dibayar untuk menghasilkan sesuatu, dan setiap jam di riwayat Git diambil dari pekerjaan lain. Ada saatnya langkah-langkah tadi dipotong atau dibalik.') +
        table(['Keadaannya', 'Yang dilakukan'],
          ['Tidak ada lagi yang memanggil kodenya', 'Pastikan sekali lagi, lalu hapus. Riwayat hidupnya tidak perlu diselidiki.'],
          ['Slip gaji sedang salah hari ini', 'Hentikan kerusakannya dulu. Sejarahnya menyusul.'],
          ['Satu jam mencari, alasannya tidak ketemu', 'Catat bahwa sudah dicari, lalu lanjutkan dengan hati-hati.']) +
        p('Untuk baris pertama, kata “pastikan” tetap penting. Fungsi bisa dipanggil lewat nama yang disusun saat program berjalan, dari berkas pengaturan, atau dari aplikasi lain. Pencarian teks di beberapa tempat itu cukup beberapa menit.',
          'Untuk baris kedua, jangan lupa bagian “menyusul”. Perbaikan darurat tanpa penjelasan adalah cara paling umum lahirnya fungsi berakhiran angka dua.') },
      { id: 'orang', title: 'Hormat kepada orangnya, tegas kepada kodenya', body:
        p('Kedua hal ini sering tercampur. Ada yang tidak berani mengkritik kode lama karena takut menyinggung penulisnya. Ada juga yang mengkritik kodenya sambil menyelipkan penilaian tentang orangnya. Dua-duanya membuat percakapan teknis jadi sulit.',
          'Coba pisahkan kalimatnya. “Nama ini tidak menjelaskan gunanya, aku usul diganti” berbicara tentang kode, dan bisa dijawab dengan setuju atau tidak. “Kok bisa namanya begini” berbicara tentang orang, dan hanya bisa dijawab dengan membela diri.',
          'Tim yang terbiasa dengan kalimat pertama akan lebih cepat merapikan kode lamanya, karena penulis aslinya ikut membantu. Ia tidak perlu menghabiskan tenaga untuk menjelaskan bahwa malam itu keadaannya memang sulit. Cerita lengkapnya pun biasanya keluar sendiri, tanpa diminta.') },
      { id: 'aneh', title: 'Kadang memang cuma aneh', body:
        p('Kamu akan menemukan kode ganjil yang ternyata tidak menjaga apa pun. Salah ketik yang kebetulan tidak merusak, sisa percobaan, atau kebiasaan yang dibawa dari proyek sebelumnya. Itu bukan kegagalanmu sebagai penyelidik.',
          'Yang membedakan pencarian berguna dan pencarian sia-sia adalah catatannya. Satu kalimat seperti “sudah dicek riwayat, pemanggil, dan bagian keuangan, tidak ditemukan alasan” menghentikan orang berikutnya dari mengulang jam yang sama. Ia juga memberi izin untuk mengubah kode itu tanpa rasa was-was.') },
      { id: 'coba', title: 'Lima belas menit untuk mencobanya', body:
        p('Pilih satu fungsi yang namanya membuatmu menghela napas. Jalankan perintah ini untuk berkasnya, lalu baca mundur dari perubahan terbaru:') +
        pre('git log -p --follow -- src/gaji/hitung.js') +
        p('Pilihan ' + c('--follow') + ' membuat riwayatnya tetap terbaca walaupun berkasnya pernah berganti nama. Pasang pengingat lima belas menit. Targetmu kecil: ' + b('satu alasan yang tidak terlihat dari kodenya.'),
          'Kalau ketemu, salin ke komentar di dekat baris itu hari ini juga. Siapa pun yang menulis kode lama tahu sesuatu pada hari ia menulisnya. Setelah kamu mengetahuinya juga, barulah kalian setara untuk berbeda pendapat.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w28-32-lima-belas-menit-ke-masa-lalu',
    title: 'Lima Belas Menit Mundur Sebelum Mengetik di Obrolan Tim',
    excerpt: 'Kalimat “siapa yang...” sudah setengah jadi di kolom obrolan. Hapus, pasang pengingat, dan pakai lima belas menit untuk membaca riwayat berkasnya.',
    tags: ['Git', 'Komunikasi'],
    lead: 'Jarimu berhenti di tengah kalimat. “Siapa yang...” Tiga titik itu belum terkirim. Kursornya masih berkedip, dan kamu masih punya pilihan.',
    sections: [
      { id: 'momen', title: 'Kalimat yang hampir terkirim', body:
        p('Sore itu kamu membuka kode aplikasi laundry kiloan. Pelanggan ingin melihat perkiraan selesai yang lebih akurat. Kamu menemukan baris yang menentukan harinya, dan di tengahnya ada ini:') +
        pre('if (berat > 7) hariSelesai += 1;') +
        p('Tujuh? Kenapa cucian 7,2 kilo butuh sehari lebih lama daripada cucian 7 kilo? Tidak ada komentar. Tanganmu sudah pindah ke obrolan tim dan mulai mengetik, dengan nada yang kamu tahu akan membuat beberapa orang menghentikan pekerjaannya.') },
      { id: 'terjadi', title: 'Apa yang akan terjadi kalau dikirim', body:
        p('Pertanyaan “siapa” di ruang berisi delapan orang jarang mendapat jawaban yang kamu butuhkan. Dua orang akan menebak. Satu orang akan membela diri. Penulis aslinya, kalau masih ada, membaca kalimat itu sebagai teguran di depan umum dan menjawab sependek mungkin.',
          'Padahal kamu hanya ingin tahu dari mana angka tujuh datang. Ada sumber yang bisa ditanya tanpa mengganggu siapa pun, dan sumber itu tidak pernah tersinggung.') +
        quad('Ke mana pertanyaanmu sebaiknya pergi?', 'Riwayat lebih dulu untuk hal yang bisa menunggu lima belas menit.',
          ['Bisa menunggu', 'Mendesak'], ['Ada di riwayat', 'Tidak ada di riwayat'],
          [['Baca sendiri', 'Lima belas menit, tanpa mengganggu orang'], ['Baca cepat, lalu tanya', 'Lima menit saja'], ['Tanya satu orang', 'Bawa hasil pencarianmu'], ['Telepon', 'Ada yang sedang rusak']], 0) },
      { id: 'tanda', title: 'Tanda kamu perlu mundur dulu', body:
        ul('Kalimatmu dimulai dengan “siapa”, sedangkan yang kamu butuhkan adalah “kenapa”.',
          'Kamu sudah punya jawaban di kepala dan ingin orang lain mengiyakan.',
          'Kamu belum membuka riwayat berkasnya sama sekali.',
          'Kamu berharap ada yang ikut kesal bersamamu.') +
        p('Butir terakhir manusiawi. Kode yang membingungkan memang melelahkan, dan mengeluh bersama terasa lega. Simpan saja untuk obrolan makan siang, setelah kamu tahu ceritanya.') },
      { id: 'menit', title: 'Isi lima belas menit itu', body:
        p('Hapus kalimatnya. Pasang pengingat di ponsel, supaya kamu tahu ini ada ujungnya. Lalu buka riwayat baris tersebut. Git bisa menampilkan perubahan untuk rentang baris tertentu saja, misalnya ' + c('git log -L 40,44:estimasi.js') + ', sehingga kamu tidak perlu membaca seluruh berkas.') +
        story('Satu penggalian singkat', 'Contoh. Hasilnya sering muncul ketika kamu mulai ingin berhenti.',
          { at: 'Menit 0', title: 'Tulis tebakan', text: '“Mungkin supaya karyawan tidak kewalahan.”' },
          { at: 'Menit 3', title: 'Perubahan terbaru', text: 'Hanya merapikan spasi. Lewati.' },
          { at: 'Menit 7', title: 'Berkas pindah folder', text: 'Hampir berhenti di sini. Teruskan ke versi sebelumnya.', mood: 'down' },
          { at: 'Menit 11', title: 'Pesan panjang', text: '“Mesin kami muat 7 kg. Lebih dari itu dicuci dua putaran, dan putaran kedua sering lewat jam tutup.”', tag: 'ketemu', mood: 'up' },
          { at: 'Menit 14', title: 'Lihat namanya', text: 'Penulisnya orang yang dulu juga menulis pesan bagus di berkas lain.' }) +
        p('Tebakanmu setengah benar, dan setengahnya lagi mengubah pekerjaanmu. Angka tujuh adalah ukuran mesin. Kalau laundry itu sudah membeli mesin yang lebih besar, angkanya memang perlu diganti, dan kamu tahu harus bertanya kepada siapa.') },
      { id: 'tanya', title: 'Kalau tetap harus bertanya', body:
        p('Riwayat memberi cerita lama. Keadaan sekarang tetap perlu ditanyakan. Bedanya, pertanyaanmu kini menunjukkan bahwa kamu sudah berusaha, dan orang bisa menjawabnya dalam satu kalimat.') +
        chat('Pertanyaan yang mudah dijawab', 'Tidak ada yang merasa dituduh, dan jawabannya langsung bisa dipakai.',
          { who: 'Kamu', text: 'Di perkiraan selesai, lebih dari 7 kg ditambah sehari karena kapasitas mesin. Mesinnya masih yang itu?', me: true },
          { who: 'Operasional', text: 'Sudah ada satu yang 12 kg sejak Maret!' },
          { who: 'Kamu', text: 'Pas. Berarti batasnya kuubah, kutulis alasannya sekalian.', me: true }) +
        p('Kalau pengingat berbunyi dan kamu belum menemukan apa pun, kirim pertanyaannya juga dengan bentuk yang sama: apa yang kamu lihat, apa yang sudah kamu cari, apa yang ingin kamu ketahui.') },
      { id: 'bekas', title: 'Tinggalkan jalan pintas untuk orang berikutnya', body:
        p('Kamu baru saja menghabiskan sebelas menit untuk menemukan satu kalimat. Orang berikutnya bisa mendapatkannya dalam sedetik kalau kalimat itu pindah ke tempat yang ia lihat lebih dulu. Beri angka tujuh sebuah nama, misalnya ' + c('KAPASITAS_MESIN_KG') + ', dan tulis di atasnya bahwa cucian yang melebihi kapasitas butuh dua putaran.',
          'Nama itu juga mengubah percakapan di masa depan. Ketika laundry membeli mesin baru, orang yang mencari “kapasitas” akan langsung sampai ke sana. Tidak ada lagi yang harus menebak arti angka tujuh, dan tidak ada lagi kalimat “siapa yang...” yang setengah terketik.') +
        p('Kalau kamu menemukan alasan yang bagus dan penulisnya masih mudah dihubungi, kirimi ia pesan singkat: penjelasannya tiga tahun lalu masih menolong hari ini. Jarang ada yang mendapat kabar seperti itu, dan ia akan menulis pesan berikutnya dengan lebih niat.') },
      { id: 'jangan', title: 'Kapan jangan menunggu', body:
        p('Lima belas menit ini untuk rasa penasaran dan perubahan yang direncanakan. Kalau pelanggan sedang menerima tanggal yang salah saat ini, langsung hubungi orang yang tahu. Menggali sendirian ketika ada yang dirugikan hanya terlihat mandiri.',
          'Orang baru di tim juga jangan memakai cara ini untuk menyembunyikan kebingungan. Mencari dulu itu baik. Mencari tiga hari tanpa bersuara membuat semua orang rugi, termasuk kamu.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w28-33-hormat-dulu-baru-bongkar',
    title: 'Pahami Dulu, Bongkar Kemudian',
    excerpt: 'Anggap penulis kode lama punya alasan sampai terbukti tidak. Prinsip ini tidak melarangmu membongkar, ia hanya menjaga urutan dan memindahkan beban bukti.',
    tags: ['Kode lama', 'Refactoring'],
    lead: 'Di rumah kontrakan barumu, keran belakang diikat kawat ke tiang jemuran. Jelek sekali. Tang sudah di tanganmu ketika kamu terpikir untuk membuka kerannya sedikit.',
    sections: [
      { id: 'kawat', title: 'Kawat di keran belakang', body:
        p('Pipanya bergetar keras begitu air mengalir. Sambungannya longgar di dalam dinding, dan kawat jelek itulah yang menahannya supaya tidak lepas. Penyewa sebelumnya mungkin sudah melapor, menunggu, lalu mengambil kawat jemuran.',
          'Kamu tetap tidak menyukai kawatnya. Kamu tetap akan menyingkirkannya. Hanya saja sekarang kamu tahu pekerjaan yang sebenarnya adalah membetulkan sambungan pipa, dan kawat itu dilepas paling akhir.',
          'Kode lama penuh kawat semacam ini. Sebuah jeda setengah detik, pengecekan yang tampak dobel, angka yang ditambah satu. Terlihat seperti kecerobohan, sampai kamu membuka kerannya.') },
      { id: 'prinsip', title: 'Memindahkan beban bukti', body:
        p('Prinsipnya bisa ditulis begini: ' + b('anggap ada alasannya, sampai pemeriksaan menunjukkan tidak ada.') + ' Yang diatur di sini adalah siapa yang harus membuktikan. Dalam keadaan biasa kita menuntut kode lama menjelaskan dirinya, dan kalau ia diam, kita menganggapnya bersalah. Prinsip ini membalik arahnya. Orang yang ingin mengubah yang perlu menunjukkan bahwa ia tahu apa yang diubahnya.') +
        fig('Urutan yang dijaga', 'Semua jalan boleh berakhir dengan membongkar. Yang tidak boleh hilang adalah pertanyaannya.',
          row(node('Kode aneh', 'terlihat tidak perlu'), arr(), ask('Apa yang dijaganya?'), arr('sudah tahu'), node('Ubah atau buang', 'sesuai temuan', true))) +
        p('Perhatikan bahwa kotak terakhir tetap terbuka lebar. Kamu boleh mengganti nama, memecah fungsi, bahkan menghapus semuanya. Prinsip ini tidak membela kode lama dari perubahan. Ia membela pemakainya dari perubahan yang dibuat sambil menebak.') },
      { id: 'alasan', title: 'Kenapa anggapan awalnya condong ke sana', body:
        p('Kode yang bertahan lama sudah melewati banyak keadaan: pelanggan aneh, akhir tahun, jaringan putus, data kotor. Setiap keadaan mungkin menambah satu baris kecil. Baris yang tidak berguna memang ada juga, tetapi dari luar keduanya kelihatan sama.',
          'Ongkos salah menebaknya juga tidak seimbang. Mengira sebuah baris penting padahal tidak, ruginya beberapa menit memeriksa. Mengira sebuah baris sampah padahal penting, ruginya bisa berupa tagihan ganda atau data yang hilang, ditambah waktu mencari sebabnya. Ketika satu jenis kesalahan jauh lebih mahal, wajar kalau kita memilih condong ke sisi yang murah.') },
      { id: 'contoh', title: 'Tiga kawat dalam kode', body:
        table(['Yang terlihat', 'Yang mungkin dijaga', 'Cara membuka kerannya'],
          ['Jeda setengah detik sebelum mengirim pesan', 'Batas jumlah kiriman dari penyedia', 'Baca aturan batas di dokumentasi penyedia'],
          ['Nomor telepon dicek dua kali', 'Data lama yang masuk lewat impor berkas', 'Lihat apakah ada jalur masuk selain formulir'],
          ['Daftar diurutkan ulang padahal sudah urut', 'Basis data tidak menjamin urutan tanpa diminta', 'Periksa apakah perintahnya menyebut urutan']) +
        p('Kolom ketiga yang membuat prinsip ini berguna. Menghormati tanpa memeriksa hanya menghasilkan kode yang tidak pernah berubah. Setiap anggapan “mungkin ada alasannya” harus diikuti tindakan kecil yang bisa menjawabnya, idealnya dalam hitungan menit.') },
      { id: 'batas', title: 'Kapan urutannya boleh dibalik', body:
        p('Ada kode yang jelas merugikan: kata sandi tersimpan tanpa perlindungan, atau data pasien yang tampil tanpa masuk akun. Tutup dulu lubangnya. Alasan apa pun yang nanti ditemukan tidak akan membenarkan keadaan itu, walaupun bisa membantumu memperbaikinya dengan rapi.',
          'Urutan ini juga boleh longgar di tempat yang salahnya murah. Pada cabang percobaan di laptopmu, membongkar justru cara cepat untuk paham. Cabut satu baris, jalankan, lihat apa yang jatuh. Selama tidak ada orang lain yang menerima akibatnya, kawat boleh dilepas untuk melihat pipa mana yang bergetar.',
          'Dan jangan memakainya untuk membungkam rekan. “Hormati kode lama” yang diucapkan tanpa bisa menyebut apa yang dijaga hanyalah cara sopan untuk berkata jangan sentuh.') },
      { id: 'tim', title: 'Prinsip yang sama di meja peninjauan', body:
        p('Memindahkan beban bukti juga membuat peninjauan kode lebih ringan. Ketika rekan menghapus sebuah pengecekan, kamu tidak perlu menebak apakah itu aman. Cukup tanyakan apa yang dulu dijaganya. Kalau ia bisa menjawab, kalian selesai dalam satu balasan.',
          'Kalau ia belum tahu, tidak ada yang sedang dihukum. Kalian berdua baru saja menemukan pertanyaan yang belum terjawab sebelum pelanggan menemukannya. Tawarkan bantuan mencari, jangan sekadar menolak.',
          'Cara ini juga adil bagi orang baru. Mereka paling sering melihat hal yang memang ganjil, karena matanya belum terbiasa. Dengan pertanyaan yang jelas, keraguan mereka berubah menjadi pemeriksaan singkat, dan sesekali hasilnya adalah kawat yang sudah bertahun-tahun tidak mengikat apa-apa.') },
      { id: 'pakai', title: 'Satu kalimat sebelum menghapus', body:
        p('Biasakan menyelesaikan kalimat ini sebelum membuang baris yang aneh: “Baris ini dulu ada karena ..., dan sekarang tidak diperlukan karena ....” Kalau kedua titik-titiknya terisi, hapuslah dengan tenang, lalu pakai kalimat itu sebagai pesan perubahanmu.',
          'Kalau hanya yang kedua yang terisi, kamu baru punya pendapat. Buka kerannya sebentar. Lima menit mendengarkan pipa lebih murah daripada mengepel dapur.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w28-34-setiap-keanehan-punya-alasan',
    title: 'Mitos: Setiap Keanehan Pasti Punya Alasan yang Dalam',
    excerpt: 'Setelah beberapa kali menemukan alasan tersembunyi, kamu mulai melihatnya di mana-mana. Kadang seseorang hanya salah ketik, dan pencarianmu perlu batas.',
    tags: ['Kode lama', 'Prioritas'],
    lead: 'Aplikasi apotek itu menunggu 1.370 milidetik sebelum memuat daftar obat. Kenapa bukan 1.000? Kenapa bukan 1.500? Sudah jam ketiga, dan kamu yakin angka seganjil itu pasti menyimpan sesuatu.',
    sections: [
      { id: 'menarik', title: 'Kenapa mitos ini menyenangkan', body:
        p('Sekali saja kamu menemukan alasan tersembunyi di balik kode jelek, rasanya sulit dilupakan. Ada teka-teki, ada petunjuk, ada jawaban yang membuat semuanya masuk akal. Wajar kalau kamu ingin mengalaminya lagi.',
          'Cerita seperti itu juga lebih sering diceritakan. Tidak ada yang bercerita di meja makan, “Tadi aku mencari dua jam dan ternyata orangnya cuma salah pencet.” Yang sampai ke telingamu hanya kisah dengan akhir yang bagus, sehingga kamu mengira semua keanehan berakhir begitu.',
          'Lalu ada rasa sopan. Setelah belajar untuk tidak meremehkan penulis lama, kita kadang bergeser terlalu jauh dan menganggap mereka tidak pernah keliru.') },
      { id: 'biasa', title: 'Asal-usul yang biasa saja', body:
        p('Angka 1.370 tadi, misalnya, bisa lahir dari seseorang yang mengetik angka acak saat mencoba-coba, melihat layarnya berhenti berkedip, lalu pulang. Tidak ada pertimbangan. Angka lain akan sama baiknya. Beberapa asal keanehan yang sering dan membosankan:') +
        ul('Salah ketik yang kebetulan tidak merusak apa pun.',
          'Potongan yang disalin dari proyek lain, lengkap dengan bagian yang tidak diperlukan.',
          'Sisa percobaan yang lupa dihapus.',
          'Alasan yang dulu nyata, tetapi pustaka atau layanannya sudah diganti.',
          'Kebiasaan pribadi penulisnya, seperti selalu menambah satu demi rasa aman.') +
        p('Dari luar, semua ini tampak persis seperti kode yang menjaga hal penting. Karena itu kamu tetap perlu memeriksa. Yang keliru adalah keyakinan bahwa pemeriksaan pasti membuahkan jawaban.') },
      { id: 'harga', title: 'Harga dari pencarian tanpa ujung', body:
        receipt('Nota satu teka-teki', 'Contoh. Tidak satu pun dari ini tertulis di tiket.', 'satu hari, tanpa jawaban',
          ['Membaca riwayat dua tahun', 'tiga jam'], ['Menghubungi mantan rekan', 'satu malam menunggu'], ['Menyusun teori soal jaringan', 'satu jam'], ['Tugas yang diminta', 'belum dimulai']) +
        p('Ada biaya lain yang lebih halus. Kalau tidak ketemu, kamu jadi takut menyentuh barisnya: “Pasti ada apa-apanya, aku saja yang belum tahu.” Baris itu kemudian menjadi keramat karena kegagalanmu mencari, dan orang berikutnya mewarisi rasa takut yang tidak punya dasar.') },
      { id: 'batas', title: 'Beri pencarianmu batas', body:
        p('Tentukan waktunya sebelum mulai, sesuai besarnya akibat kalau kamu salah. Angka jeda di layar daftar obat pantas mendapat lima belas menit. Hitungan dosis atau uang pantas mendapat lebih, dan pantas ditanyakan kepada apoteker.') +
        range('Berapa lama mencari alasannya?', 'Contoh takaran. Sesuaikan dengan akibatnya di tempatmu.', 'menit', 120,
          { name: 'Tampilan, mudah dikembalikan', from: 5, to: 15 },
          { name: 'Alur kerja sehari-hari', from: 20, to: 60 },
          { name: 'Uang, kesehatan, data pribadi', from: 60, to: 120, note: 'dan bertanya' }) +
        p('Di dalam waktu itu, ketuk tiga pintu: riwayat perubahan, pemanggil kodenya, dan orang yang memakai hasilnya. Tiga sumber ini saling menutupi kekurangan. Kalau ketiganya diam, kemungkinan besar memang tidak ada yang bisa dikatakan.',
          'Pasang pengingat sungguhan, sebab orang yang sedang asyik menebak tidak merasakan waktu lewat.') },
      { id: 'catat', title: 'Menutup pencarian yang kosong', body:
        p('Hasil kosong pun sebuah hasil, asalkan ditulis. Tinggalkan satu catatan pendek di dekat barisnya:') +
        pre('// 1370 ms: asal angkanya sudah dicari di riwayat dan ditanyakan\n// ke tim apotek (Juli 2027), tidak ditemukan alasannya.\n// Aman diubah, pantau apakah daftar obat berkedip lagi.') +
        p('Catatan ini menghemat waktu orang berikutnya sekaligus memberi izin. Kalimat terakhirnya memberi tahu apa yang perlu diperhatikan seandainya kesimpulanmu keliru. Setelah itu lanjutkan dengan hati-hati: ubah satu hal, lihat akibatnya, dan pastikan perubahan itu mudah dikembalikan.') },
      { id: 'adil', title: 'Dua kesalahan yang saling berhadapan', body:
        p('Mitos ini punya kembaran di seberangnya, yaitu anggapan bahwa kode aneh pasti sampah. Orang yang pernah celaka karena anggapan itu sering melompat ke mitos yang sekarang kita bahas. Perbedaannya bisa dilihat dari apa yang membuat masing-masing berhenti berpikir.') +
        table(['Anggapan', 'Kapan berhenti mencari', 'Yang terlewat'],
          ['“Pasti sampah”', 'Sebelum mulai', 'Kasus nyata yang dijaga'],
          ['“Pasti ada alasannya”', 'Tidak pernah', 'Tugas yang sedang menunggu'],
          ['“Mungkin ada, akan kuperiksa sebentar”', 'Saat waktunya habis', 'Sesekali ada yang lolos']) +
        p('Baris ketiga tidak menjanjikan kepastian. Sesekali kamu akan melewatkan alasan yang memang ada, dan karena itulah perubahannya dibuat kecil serta mudah dikembalikan. Kamu mengganti kepastian yang mahal dengan kesalahan yang murah.') },
      { id: 'benar', title: 'Kapan kecurigaanmu layak diteruskan', body:
        p('Beberapa tanda membuat pencarian pantas diperpanjang. Angkanya sangat spesifik dan muncul di lebih dari satu tempat. Barisnya pernah dihapus lalu dikembalikan. Ada tes yang khusus menjaganya, atau letaknya di jalur uang dan keselamatan. Orang jarang mengembalikan sesuatu yang tidak berguna.',
          'Tanpa tanda-tanda itu, izinkan dirimu berhenti. Peganglah kalimat yang lebih sederhana: ' + b('setiap keanehan layak ditanya, dan sebagian memang tidak punya jawaban.') + ' Mengubah 1.370 menjadi 1.000 pada sore yang tenang, sambil memperhatikan layarnya, sering lebih banyak mengajarimu daripada jam keempat.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w28-35-lima-langkah-arkeolog-kode',
    title: 'Lima Langkah Arkeolog Kode pada Satu Fungsi Sewa Mobil',
    excerpt: 'Dari tebakan satu kalimat sampai komentar penjelas. Ikuti satu permintaan ubah jam di aplikasi sewa mobil dan temukan siapa yang ikut terdampak.',
    tags: ['Kode lama', 'Praktik'],
    lead: 'Permintaannya: “Batas pengembalian pagi diubah dari jam 9 ke jam 10, ya.” Kamu mencari angka 9 di aplikasi sewa mobil dan menemukan fungsi bernama adjHari.',
    sections: [
      { id: 'kode', title: 'Bahan galiannya', body:
        pre('function adjHari(mulai, selesai) {\n  let h = selisihTanggal(mulai, selesai) + 1;\n  if (jam(selesai) < 9 && h > 1) h -= 1;\n  return h;\n}') +
        p('Mobil diambil Senin dan kembali Rabu pukul 08.30 dihitung dua hari. Kalau kembalinya pukul 09.15, tiga hari. Mengganti angka 9 menjadi 10 butuh dua detik. Sebelum itu, jalani lima langkah. Semua angka di bawah adalah contoh.') },
      { id: 'satu', title: 'Langkah 1: tebak, lalu tulis', body:
        p('Tulis satu kalimat di kertas atau di tiket: “Sepertinya ini potongan harga untuk pelanggan yang mengembalikan pagi-pagi.” Jangan membuka apa pun dulu dan jangan memperhalusnya. Tebakan ini akan dipakai lagi di akhir.') },
      { id: 'dua', title: 'Langkah 2: baca pesan perubahannya', body:
        p('Jalankan ' + c('git blame') + ' pada baris yang berisi angka 9, ambil kode perubahannya, lalu buka dengan ' + c('git show') + '. Pesannya berbunyi:') +
        pre('Hari terakhir tidak dihitung kalau mobil kembali sebelum jam 9.\n\nMobil masih sempat dicuci dan disewakan lagi hari itu.\nUpah sopir ikut hitungan yang sama, sudah disetujui pemilik.') +
        p('Dua hal baru muncul. Angka 9 berasal dari waktu mencuci mobil. Dan ada upah sopir yang ikut memakainya, sesuatu yang sama sekali tidak disebut dalam permintaan.') },
      { id: 'tiga', title: 'Langkah 3: cari semua pemanggilnya', body:
        table(['Pemanggil', 'Dipakai untuk', 'Ikut berubah?'],
          ['nota.js', 'Tagihan pelanggan', 'Ya, memang diminta'],
          ['upah-sopir.js', 'Bayaran harian sopir', 'Ya, tidak disebut siapa pun'],
          ['kalender.js', 'Kapan mobil tersedia lagi', 'Ya, perlu ditanyakan']) +
        p('Pencarian lewat editor menemukan dua yang pertama. Yang ketiga baru muncul lewat pencarian teks biasa di seluruh folder, karena fungsinya dipanggil dari templat. Lakukan keduanya.') },
      { id: 'empat', title: 'Langkah 4: bandingkan hasilnya', body:
        p('Salin data sewa satu bulan, buang nama dan nomor telepon, lalu hitung dengan batas 9 dan batas 10. Tampilkan hanya yang berbeda. Misalkan dari 180 sewa, ada 6 yang berubah, dan semuanya kembali antara pukul 09.00 dan 09.59. Persis seperti yang diharapkan untuk tagihan.',
          'Dari 6 sewa itu, 4 memakai sopir. Artinya empat sopir akan menerima upah satu hari lebih sedikit, padahal mereka bekerja sampai pukul sembilan lewat. Sekarang pertanyaanmu tidak lagi samar:') +
        anatomy('Pertanyaan untuk pemilik', 'Tiga potong, bisa dijawab dalam satu balasan.',
          ['“Dengan batas jam 10, bulan lalu ada 6 sewa yang tagihannya turun sehari.', 'Fakta yang diminta, beserta ukurannya.'],
          ['Empat di antaranya memakai sopir, dan upah sopir ikut turun.', 'Akibat yang belum terpikir.'],
          ['Upahnya tetap pakai jam 9, atau ikut jam 10?”', 'Pilihan yang jelas.']) +
        p('Misalkan jawabannya: upah tetap jam 9. Fungsinya perlu menerima batas jam sebagai masukan. Tagihan memakai 10, upah tetap 9. Jawaban soal kalender kamu minta sekalian, supaya tidak bolak-balik.') },
      { id: 'lima', title: 'Langkah 5: tulis temuanmu di dekat kodenya', body:
        pre('// Hari terakhir tidak dihitung kalau mobil kembali sebelum batasJam,\n// karena mobil masih sempat dicuci dan disewakan lagi.\n// Tagihan: 10. Upah sopir: tetap 9, supaya sopir tidak dirugikan.\nfunction hitungHariSewa(mulai, selesai, batasJam) { ... }') +
        p('Pesan perubahannya memuat hal yang sama ditambah siapa yang memutuskan dan kapan. Lalu ambil kertas dari langkah pertama dan sandingkan.') +
        vs('Tebakan dan temuan', 'Tebakan', 'Temuan',
          ['Potongan harga', 'Mobil bisa disewakan lagi hari itu'],
          ['Hanya soal pelanggan', 'Ikut menentukan upah sopir'],
          ['Ganti satu angka', 'Dua batas yang berbeda']) +
        p('Jarak antara kedua kolom itu menunjukkan ' + b('seberapa berbahaya seandainya tadi kamu langsung mengganti angkanya.') + ' Kalau jaraknya hampir selalu kecil di bagian kode tertentu, kamu boleh bergerak lebih cepat di sana.') },
      { id: 'harga', title: 'Berapa lama semua ini?', body:
        p('Untuk contoh tadi, kira-kira begini: tebakan satu menit, riwayat sepuluh menit, pencarian pemanggil lima belas menit, perbandingan data satu sampai dua jam, dan menulis temuan sepuluh menit. Menunggu jawaban pemilik mungkin makan setengah hari, dan selama itu kamu bisa mengerjakan hal lain.',
          'Bandingkan dengan jalan cepatnya. Angka 9 diganti dalam dua detik, tagihan benar, semua senang. Akhir bulan, empat sopir menghitung upahnya dan merasa ada yang kurang. Kamu akan mencari sebabnya di berkas upah, yang tidak pernah kamu ubah.',
          'Kalau waktumu benar-benar sempit, langkah ketiga yang paling sayang dilewati. Lima belas menit mencari pemanggil memberi tahu siapa saja yang harus diajak bicara sebelum perubahannya terpasang.') },
      { id: 'daftar', title: 'Salin untuk galian berikutnya', body:
        checks('Lima langkah',
          'Tebakanku sudah tertulis sebelum membuka riwayat.',
          'Aku sudah membaca pesan perubahannya, lebih dari sekadar nama.',
          'Pemanggilnya kucari lewat editor dan lewat pencarian teks.',
          'Setiap perbedaan hasil bisa kujelaskan.',
          'Alasannya sekarang tertulis di dekat kode.',
          'Tebakan dan temuan sudah kusandingkan.') +
        p('Fungsi kecil bisa selesai dalam setengah jam. Kalau riwayatnya kosong, langkah kedua diganti percakapan dengan orang yang memakai hasilnya. Langkah lainnya tetap jalan.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w28-36-kalau-kodemu-digali-nanti',
    title: 'Tiga Tahun Lagi, Bagian Mana dari Kodemu yang Membingungkan?',
    excerpt: 'Suatu hari ada orang yang menghela napas di depan kodemu. Beberapa pertanyaan untuk menemukan bagian itu sekarang, selagi kamu masih ingat alasannya.',
    tags: ['Refleksi', 'Dokumentasi'],
    lead: 'Orang itu mungkin sekarang masih duduk di bangku kuliah. Suatu sore ia akan membuka berkas yang kamu simpan kemarin, mengernyit, lalu mencari namamu.',
    sections: [
      { id: 'buka', title: 'Buka perubahan terakhirmu', body:
        p('Refleksi ini lebih berguna dengan bahan nyata. Buka beberapa perubahan yang kamu simpan dalam sepekan terakhir, misalnya dengan ' + c('git log -p --author="namamu" --since="7 days ago"') + '. Gulir pelan, dan pura-puralah kamu belum pernah melihatnya.',
          'Setiap kali muncul bagian yang akan membuat orang asing berhenti, beri tanda. Jangan diperbaiki dulu. Lima menit cukup untuk mendapat dua atau tiga tanda. Kalau tidak ada satu pun, kemungkinan besar kamu membacanya terlalu cepat.') },
      { id: 'mengernyit', title: 'Apa yang membuatnya mengernyit?', body:
        p('Lihat tanda-tandamu dan cocokkan dengan tabel ini. Setiap jenis kebingungan meminta jawaban yang berbeda.') +
        table(['Pertanyaan orang itu', 'Yang kamu tahu dan ia tidak'],
          ['“Kenapa angkanya segini?”', 'Asal angka: aturan, ukuran, atau hasil coba-coba'],
          ['“Kenapa tidak pakai cara biasa?”', 'Cara biasa sudah dicoba dan gagal di suatu tempat'],
          ['“Kenapa urutannya begini?”', 'Ada langkah yang bergantung pada langkah sebelumnya'],
          ['“Kapan keadaan ini terjadi?”', 'Kasus nyata yang pernah kamu lihat'],
          ['“Ini masih dipakai?”', 'Siapa pemakainya, atau bahwa kamu sendiri ragu']) +
        p('Kalau kamu sendiri tidak bisa menjawab salah satunya, itu temuan yang paling mendesak. Kodenya baru berumur beberapa hari dan alasannya sudah mulai kabur. Bayangkan tiga tahun.') },
      { id: 'diam', title: 'Kenapa waktu itu kamu tidak menuliskannya?', body:
        p('Jawab dengan jujur, karena obatnya mengikuti jawabannya.') +
        ul(b('“Kupikir sudah jelas.”') + ' Memang jelas, bagi orang yang baru seharian memikirkannya. Minta rekan yang tidak ikut mengerjakan untuk membaca lima menit.',
          b('“Aku sedang buru-buru.”') + ' Satu kalimat di pesan perubahan butuh kurang dari semenit. Kalau itu pun terasa mahal, sesuatu yang lain sedang tidak beres.',
          b('“Aku malu caranya kurang bagus.”') + ' Justru di situ penjelasan paling dibutuhkan. Mengaku “ini sementara karena layanannya belum siap” jauh lebih menolong daripada diam.',
          b('“Aku sendiri tidak yakin kenapa ini berhasil.”') + ' Tulis persis begitu. Orang berikutnya akan tahu bahwa ia boleh mencurigainya.') },
      { id: 'cerita', title: 'Apa yang akan ia simpulkan tentangmu?', body:
        p('Kamu tidak akan ada di sana untuk membela diri. Yang tersisa hanya kode, namamu, dan apa pun yang kamu tulis di sekitarnya. Misalkan ini aplikasi iuran warga, dan kamu membuat tagihan bulan Februari dikirim tiga hari lebih awal.') +
        chat('Dua pembacaan atas baris yang sama', 'Percakapan bayangan, tiga tahun dari sekarang. Yang membedakan hanyalah satu komentar.',
          { who: 'Tanpa catatan', text: 'Kok Februari dibedakan? Orang ini asal tempel, ya. Hapus saja.' },
          { who: 'Dengan catatan', text: 'Oh, Februari pendek dan bendahara butuh waktu sebelum tutup buku. Kubiarkan.' }) +
        p('Pada pembacaan pertama, kamu dituduh dan fungsinya rusak lagi. Pada yang kedua, tidak ada drama. Catatan itu melindungi bendahara, dan sekaligus sedikit menjaga nama baikmu.') },
      { id: 'penggali', title: 'Pernahkah kamu berada di posisinya?', body:
        p('Ingat terakhir kali kamu yang menggali. Apa satu kalimat yang waktu itu sangat kamu butuhkan? Barangkali “ini mengikuti format dari bank”, atau “jangan khawatir, tidak ada lagi yang memakainya”. Kalimat seperti itu pendek, dan orang yang mengetahuinya mungkin tidak pernah terpikir bahwa ada yang mencarinya.',
          'Sekarang balikkan. Kalimat apa yang kamu ketahui hari ini dan akan dicari orang lain nanti? Kalau tidak langsung terpikir, tanyakan apa yang paling sering kamu jelaskan secara lisan. Penjelasan yang sudah dua kali kamu ulang di meja rekan hampir pasti layak pindah ke dekat kodenya.',
          'Jawabanmu juga menunjukkan bagian mana yang hanya hidup di kepalamu. Kalau kamu cuti dua minggu dan bagian itu bermasalah, apakah ada orang lain yang bisa meneruskan?') },
      { id: 'pilih', title: 'Mana yang layak ditulis, mana yang tidak?', body:
        p('Jangan membalasnya dengan mengomentari setiap baris. Komentar yang mengulang isi kode membuat orang berhenti membaca komentar. Pakai ukuran sederhana: tulis apa yang tidak bisa diketahui dengan membaca kodenya lebih lama.') +
        anatomy('Catatan yang akan disyukuri', 'Contoh, untuk baris Februari tadi.',
          ['Februari dikirim tiga hari lebih awal', 'Keanehannya diakui.'],
          ['karena bendahara perlu waktu sebelum tutup buku.', 'Alasannya, dari dunia di luar kode.'],
          ['Hapus kalau tutup buku sudah otomatis.', 'Kapan ia tidak berlaku lagi.']) +
        p('Potongan ketiga paling jarang ditulis. Padahal itulah izin yang akan dicari orang berikutnya, supaya ia tidak perlu menggali seharian hanya untuk memastikan bahwa barisnya boleh dibuang.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Dari semua tandamu, pilih satu. Pilih yang akibatnya paling besar kalau dihapus orang yang tidak tahu. Tulis alasannya sekarang di komentar kode, dengan bentuk seperti contoh di atas, lalu simpan dengan pesan yang layak dibaca.',
          'Kalau ingin mengujinya, minta satu rekan membaca bagian itu dan tanyakan, “Menurutmu kenapa ini begini?” Jangan membantu. Kalau jawabannya mendekati alasanmu, orang di tiga tahun mendatang itu akan pulang tepat waktu.') },
    ],
  },
];
