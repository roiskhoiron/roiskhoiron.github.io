import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, iceberg, receipt, fig, row, node, arr } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w32-13-lima-tempat-yang-sama',
    title: 'Dua Permintaan Berbeda, Lima Tempat yang Sama',
    excerpt: 'Ganti label dan tambah maskapai transit tidak ada hubungannya. Kalau berkas yang berubah ternyata sama persis, kamu baru menemukan tempat utangmu.',
    tags: ['Utang teknis', 'Desain kode'],
    lead: 'Cetak daftar berkas dari tiket pertama, tempel di dinding. Cetak daftar dari tiket lain yang temanya jauh berbeda, tempel di sampingnya. Kadang kamu akan membaca daftar yang sama dua kali.',
    sections: [
      { id: 'daftar', title: 'Daftar yang seharusnya berbeda', body:
        p('Kembali ke aplikasi agen perjalanan. Tiket pertama mengganti sebutan kode pesanan. Tiket kedua menambahkan nama maskapai kedua untuk penerbangan transit. Yang satu urusan kata, yang satu urusan data penerbangan. Wajar kalau kamu mengira keduanya menyentuh bagian yang berlainan.') +
        table(['Tempat', 'Ganti label', 'Maskapai transit'],
          ['Layar pesanan', 'Berubah', 'Berubah'],
          ['Email konfirmasi', 'Berubah', 'Berubah'],
          ['E-tiket PDF', 'Berubah', 'Berubah'],
          ['Berkas ekspor', 'Berubah', 'Berubah'],
          ['Skrip laporan keuangan', 'Berubah', 'Berubah']) +
        p('Satu daftar panjang bisa saja kebetulan. Dua daftar yang kembar dari dua urusan berbeda menunjukkan bahwa ada satu pengetahuan yang tersebar di lima tempat, yaitu cara menyusun data pesanan.') },
      { id: 'asal', title: 'Bagaimana lima salinan lahir', body:
        p('Mudah membayangkan seseorang yang ceroboh di masa lalu. Kenyataannya lebih biasa daripada itu.') +
        story('Setiap langkah masuk akal pada harinya', 'Urutan waktunya contoh, tetapi alurnya umum.',
          { at: 'Awal', title: 'Layar pesanan dibuat', text: 'Data penumpang, maskapai, dan harga disusun langsung di halaman.' },
          { at: 'Bulan ke-3', title: 'Email dibutuhkan besok', text: 'Kode penyusunnya disalin dari layar. Hemat sehari.', mood: 'up', tag: 'terasa cerdas' },
          { at: 'Bulan ke-6', title: 'E-tiket menyusul', text: 'Disalin dari email, ditambah sedikit aturan cetak.' },
          { at: 'Tahun ke-1', title: 'Ekspor dan skrip', text: 'Keuangan butuh berkas, dan skripnya menebak bentuk data dari berkas itu.' },
          { at: 'Tahun ke-2', title: 'Permintaan kecil datang', text: 'Lima tempat harus diubah, lima tempat harus diperiksa.', mood: 'down' }) +
        p('Pada bulan ketiga, menyalin adalah pilihan yang bisa dipertanggungjawabkan. Belum ada yang tahu apakah email itu akan bertahan. Yang tidak pernah terjadi adalah momen kembali: tidak ada satu hari pun ketika seseorang berkata, sekarang sudah ada tiga, mari disatukan.') },
      { id: 'utang', title: 'Itulah utangnya', body:
        p('Utang teknis adalah pekerjaan yang sengaja atau tidak sengaja dilewati demi sampai lebih cepat. Di sini, pekerjaan yang dilewati adalah membuat satu penyusun data pesanan yang dipakai bersama. Hari-hari yang dihemat dulu nyata. Sekarang setiap perubahan pada pesanan dikerjakan lima kali, diperiksa lima kali, dan bisa terlupa di lima tempat.',
          'Bagian terlupa itu yang paling mahal. Lima salinan jarang tetap kembar. Seseorang memperbaiki pembulatan harga di layar, lupa di PDF, dan pelanggan menerima dua angka yang selisihnya seribu rupiah. Sejak hari itu kelimanya tidak lagi sama, dan tidak ada yang tahu mana yang benar.') },
      { id: 'satu', title: 'Bentuk yang dituju', body:
        fig('Satu penyusun, banyak pemakai', 'Perubahan data terjadi di kotak yang disorot. Setiap pemakai hanya mengatur tampilannya sendiri.',
          row(node('Penyusun data pesanan', 'Penumpang, maskapai, harga', true), arr('dipakai oleh')),
          row(node('Layar'), node('Email'), node('PDF'), node('Ekspor'))) +
        p('Dengan bentuk ini, maskapai transit ditambahkan sekali. Layar dan email mungkin masih perlu disentuh untuk menentukan letaknya, dan itu memang urusan masing-masing. Yang hilang adalah keharusan menulis ulang cara menggabungkan dua maskapai di lima bahasa yang berbeda.',
          'Perhatikan bahwa jumlah berkas yang berubah tidak otomatis menjadi satu. Menampilkan data baru di empat tempat tetap butuh empat keputusan tampilan. Yang berkurang adalah logika yang harus dijaga tetap sama.') },
      { id: 'hati', title: 'Sebelum bersemangat menyatukan', body:
        p('Dua daftar kembar memberi tahu tempatnya. Ia belum memberi tahu seberapa sering tempat itu dilewati dan apakah perbaikannya sepadan. Dua tiket dalam setahun yang sama-sama menyentuh lima berkas mungkin tidak layak mengorbankan sepekan kerja.',
          'Berkas yang ikut berubah juga belum tentu bermasalah. Berkas terjemahan, daftar rute, dan berkas tes memang sepantasnya muncul di banyak tiket. Mereka berubah karena tugasnya mencatat, dan satu baris tambahan di sana tidak menyulitkan siapa pun.',
          'Jadi, tempel dua daftar itu di tempat yang bisa dilihat tim, lingkari yang sama, dan tulis satu pertanyaan di bawahnya: kenapa dua urusan yang tidak berhubungan harus lewat sini? Biarkan orang yang lewat ikut menjawab. Sering kali sejarahnya muncul dari anggota lama dalam satu kalimat, dan kalimat itu menjelaskan lebih banyak daripada berjam-jam membaca kode.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w32-14-rasanya-pernah-ke-sini',
    title: 'Tiketnya Baru, tetapi Rasanya Kamu Pernah ke Sini',
    excerpt: 'Berkas yang sama terbuka lagi untuk urusan yang sama sekali lain. Rasa pernah mengalami itu berguna, asal kamu menangkapnya sebelum tiketnya selesai.',
    tags: ['Utang teknis', 'Kebiasaan kerja'],
    lead: 'Jarimu membuka lima berkas berurutan tanpa berpikir. Baru di berkas kelima kamu sadar: pekan lalu urutannya persis begini, padahal tiketnya tentang hal lain.',
    sections: [
      { id: 'rasa', title: 'Rasa yang sering diabaikan', body:
        p('Umpamakan aplikasi klinik gigi. Pekan lalu kamu menambahkan nomor antrean. Hari ini kamu diminta menampilkan nama perawat pendamping. Halaman jadwal, pesan pengingat, lembar cetak, layar ruang tunggu, laporan harian. Kamu tahu ke mana harus pergi bahkan sebelum mencari.',
          'Hafal seperti ini terasa menyenangkan, seolah kamu makin mahir. Memang benar kamu makin mahir. Tetapi hafal lima tempat untuk satu perubahan juga berarti tempat itu sudah meminta terlalu banyak dari ingatanmu, dan rekan yang belum hafal akan melewatkan yang keempat.') },
      { id: 'terjadi', title: 'Apa yang sedang terjadi', body:
        p('Dua tiket yang tidak berhubungan bertemu di berkas yang sama karena ada pengetahuan bersama yang tidak punya rumah. Di klinik tadi, pengetahuan itu adalah “apa saja isi sebuah janji temu”. Setiap layar menyusunnya sendiri, maka setiap keterangan baru harus diantar ke rumah masing-masing.') +
        chat('Obrolan di depan layar', 'Pertanyaan orang yang baru melihat sering paling tajam.',
          { who: 'Rekan baru', text: 'Itu berkas yang kemarin kita ubah buat nomor antrean, kan?' },
          { who: 'Kamu', text: 'Iya. Semua yang soal janji temu memang lewat lima ini.', me: true },
          { who: 'Rekan baru', text: 'Kok masing-masing menyusun sendiri?' }) +
        p('Tahan keinginan untuk menjawab “memang dari dulu begitu”. Itu benar sebagai sejarah, dan tidak menjawab pertanyaannya.') },
      { id: 'tanda', title: 'Tanda bahwa ini lebih dari kebetulan', body:
        ul('Kamu menyalin perubahan dari berkas pertama ke berkas berikutnya, lalu mengganti sedikit nama variabelnya.',
          'Kamu punya daftar tempat di kepala atau di catatan pribadi, dan takut lupa salah satunya.',
          'Pesan perbaikan susulan berbunyi “ketinggalan yang di cetakan”.',
          'Pemeriksa kode bertanya “yang di laporan sudah?” sebelum membaca isinya.') +
        p('Catatan pribadi yang berisi daftar tempat adalah tanda yang paling jelas. Ia ada karena kode tidak bisa memberitahumu sendiri.') },
      { id: 'sepuluh', title: 'Sepuluh menit selagi masih terasa', body:
        story('Tangkap sebelum hilang', 'Setelah tiketnya ditutup, rasa ini biasanya lenyap sampai bulan depan.',
          { at: 'Menit 0–2', title: 'Tulis dua nama tiket', text: '“Nomor antrean” dan “perawat pendamping”. Cukup judulnya.' },
          { at: 'Menit 2–5', title: 'Salin dua daftar berkas', text: 'Ambil dari riwayat perubahan, jangan dari ingatan.' },
          { at: 'Menit 5–7', title: 'Tandai yang kembar', text: 'Garis bawahi berkas yang ada di keduanya.' },
          { at: 'Menit 7–9', title: 'Tebak pengetahuan yang tersebar', text: 'Lengkapi: “kelimanya sama-sama tahu tentang …”', tag: 'temuan' },
          { at: 'Menit 10', title: 'Tempel dan lanjut kerja', text: 'Di papan, di saluran tim, atau di tiket perbaikan.', mood: 'up' }) +
        p('Langkah keempat yang membedakan catatan ini dari keluhan. “Kelimanya sama-sama tahu isi janji temu” menunjuk satu benda yang bisa dibuatkan rumah. “Kodenya berantakan” tidak menunjuk apa pun.') },
      { id: 'tahan', title: 'Jangan merapikan di tiket ini', body:
        p('Setelah melihat polanya, tanganmu akan gatal. Mungkin terpikir untuk menyatukan kelimanya sekarang, sekalian menambahkan nama perawat. Hasilnya biasanya satu perubahan raksasa yang sulit diperiksa, dan kalau pengingat pasien berhenti terkirim, tidak ada yang tahu perubahan mana penyebabnya.',
          'Selesaikan nama perawat dengan cara lama, di lima tempat. Sampaikan terus terang:') +
        quote('“Perawat pendamping sudah tampil di lima tempat. Ini daftar yang sama dengan tiket nomor antrean pekan lalu. Isi janji temu disusun ulang di masing-masing. Kalau tiket ketiga juga begini, aku usul kita sisihkan waktu untuk menyatukannya.”') +
        p('Dengan menyebut tiket ketiga sebagai ambang, kamu memberi tim aturan yang mudah diingat dan memberi dirimu alasan untuk berhenti merasa bersalah hari ini.') },
      { id: 'kecuali', title: 'Kalau tiket berikutnya sudah antre', body:
        p('Ada keadaan yang membalik nasihat tadi. Kalau kamu melihat di papan bahwa tiga tiket berikutnya semua tentang isi janji temu, menyatukan lebih dulu akan lebih murah daripada mengerjakan tiga kali dengan cara lama. Pisahkan pengerjaannya: satu perubahan khusus untuk menyatukan tanpa mengubah tampilan apa pun, lalu satu perubahan kecil untuk setiap keterangan baru.',
          'Rasa “pernah ke sini” tidak menuntut tindakan besar. Ia hanya meminta dicatat, sekali, dengan dua daftar yang bisa dibaca orang lain. Rekan baru yang bertanya tadi akan senang melihat pertanyaannya ada di papan.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w32-15-bunga-yang-tak-tertulis',
    title: 'Bunga yang Tidak Pernah Muncul di Laporan',
    excerpt: 'Menyalin kode menghemat sehari, lalu menagih setengah jam di setiap tiket sesudahnya. Karena tak pernah dicatat sebagai biaya, namanya berganti jadi lambat.',
    tags: ['Utang teknis', 'Estimasi'],
    lead: 'Kalau tagihannya datang sekaligus, semua orang akan kaget dan segera bertindak. Tagihan ini datang seperti tarif parkir: kecil, sering, dan tidak pernah kamu jumlahkan.',
    sections: [
      { id: 'cicil', title: 'Dibayar receh, setiap hari', body:
        p('Seorang pemilik warung bisa menyebutkan harga kulkasnya sampai ke rupiah terakhir. Tanyakan berapa ia habiskan untuk kantong plastik setahun, dan ia akan tertawa. Pengeluaran yang kecil dan sering memang luput dari perhatian, padahal jumlahnya bisa menyaingi yang besar.',
          'Kode yang disalin bekerja seperti kantong plastik itu. Penghematannya terjadi sekali dan terasa jelas: fitur selesai sehari lebih cepat. Biayanya tersebar ke puluhan tiket sesudahnya, masing-masing terlalu kecil untuk diperdebatkan.') },
      { id: 'hitung', title: 'Coba jumlahkan sekali', body:
        p('Aplikasi penitipan anak menyimpan aturan jam jemput di tiga tempat: halaman orang tua, pengingat, dan tagihan. Berikut hitungan contoh selama enam bulan.') +
        receipt('Struk menyalin aturan jam jemput', 'Semua angka contoh, untuk menunjukkan cara menjumlahkannya.', 'hemat 1 hari, bayar sekitar 5 hari',
          ['Penghematan di hari penyalinan', 'minus 1 hari'],
          ['Delapan tiket, masing-masing setengah hari lebih lama', '4 hari'],
          ['Satu tagihan salah karena salinannya terlupa', 'setengah hari'],
          ['Menjelaskan aturan yang mana yang benar', 'setengah hari']) +
        p('Tidak ada satu baris pun yang tampak gawat. Tiket yang terlambat setengah hari tidak pernah masuk rapat. Hanya jumlahnya yang menarik perhatian, dan tidak ada orang yang tugasnya menjumlahkan.') },
      { id: 'nama', title: 'Biaya tanpa nama mencari nama sendiri', body:
        p('Sesuatu yang dirasakan semua orang pada akhirnya akan diberi nama. Kalau kamu tidak memberinya nama yang tepat, orang akan memakai yang paling dekat: “timnya lambat”, “estimasinya ngawur”, “programmernya kurang teliti”.',
          'Nama itu menentukan obatnya. Kelambatan diobati dengan tekanan. Estimasi yang ngawur diobati dengan rapat perencanaan. Ketidaktelitian diobati dengan teguran. Tidak satu pun menyentuh tiga salinan aturan jam jemput, sehingga tagihannya terus berjalan sementara semua orang sibuk mengobati hal lain.') +
        vs('Kejadian yang sama, dua catatan', 'Yang biasa tertulis', 'Yang membuat biayanya terlihat',
          ['Terlambat setengah hari', 'Setengah hari untuk menyamakan tiga salinan'],
          ['Bug tagihan, sudah beres', 'Tagihan salah karena salinan ketiga terlupa'],
          ['Estimasi meleset', 'Tempat ketiga baru ketemu sore hari']) },
      { id: 'cara', title: 'Memberinya nama tanpa repot', body:
        p('Kamu tidak perlu sistem pencatatan baru. Tambahkan satu kalimat saat menutup tiket, hanya kalau ada pekerjaan tambahan yang disebabkan oleh susunan kode. Pakai awalan yang seragam supaya mudah dicari:') +
        pre('bunga: +3 jam, aturan jam jemput ada di 3 tempat') +
        ol('Tulis waktunya kasar saja, dalam jam atau setengah hari.',
          'Sebut tempatnya, jangan orangnya.',
          'Setelah sebulan, cari kata “bunga:” dan kelompokkan berdasarkan tempat.') +
        p('Setelah sebulan, kamu mungkin mendapati bahwa separuh catatan menunjuk ke satu nama. Pada saat itu biaya tadi berhenti menjadi perasaan. Ia punya alamat.') },
      { id: 'lain', title: 'Pola yang sama di dapur restoran', body:
        p('Sebuah restoran menyimpan bumbu di gudang belakang karena rak dapur penuh. Setiap kali kehabisan, juru masak berjalan ke belakang. Tidak ada yang mencatat langkah itu. Yang tercatat adalah pesanan yang keluar lebih lama di jam makan siang, lalu juru masak dianggap kurang gesit.',
          'Memindahkan bumbu ke dekat kompor butuh satu sore untuk mengatur ulang rak. Sulit dibenarkan kalau alasannya “biar rapi”. Mudah dibenarkan kalau ada yang menghitung berapa kali orang berjalan ke gudang dalam satu hari sibuk.') },
      { id: 'batas', title: 'Di mana perbandingan ini retak', body:
        p('Bunga bank berjalan terus walaupun kamu tidur. Bunga utang teknis hanya ditagih saat seseorang ' + b('mengubah') + ' bagian itu. Tiga salinan aturan yang tidak pernah berubah selama dua tahun hampir tidak berbiaya, sejelek apa pun kelihatannya.',
          'Ukurannya juga tidak pernah pasti. “Setengah hari lebih lama” dibandingkan dengan apa? Dengan bayanganmu tentang kode yang rapi, dan bayangan itu bisa terlalu indah. Perlakukan angkanya sebagai perkiraan yang cukup baik untuk memilih tempat, dan jangan menyajikannya sebagai laporan keuangan.',
          'Meski begitu, perkiraan kasar yang tertulis masih jauh lebih berguna daripada keluhan yang akurat tetapi hilang di udara. Kalau besok kamu hanya sempat melakukan satu hal, tutup satu tiket dengan satu baris yang menyebut waktu tambahan dan tempatnya.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w32-16-kode-kembar-wajib-digabung',
    title: 'Mitos: Setiap Kode Kembar Harus Digabung',
    excerpt: 'Dua potong kode bisa mirip karena kebetulan. Menggabungkannya terlalu cepat menghasilkan fungsi penuh pengecualian yang lebih sulit diubah daripada salinannya.',
    tags: ['Desain kode', 'Refactoring'],
    lead: 'Editor menandai dua blok yang identik, dan tanganmu langsung ingin membuat satu fungsi. Tunggu sebentar. Dua orang yang memakai baju sama di angkot belum tentu bersaudara.',
    sections: [
      { id: 'terasa', title: 'Nasihat baik yang dipakai berlebihan', body:
        p('Hampir semua programmer belajar untuk tidak mengulang diri sendiri. Nasihatnya bagus, dan setelah kamu merasakan repotnya mengubah lima salinan, nasihat itu terdengar seperti hukum alam. Apa pun yang tampak kembar harus dilebur.',
          'Yang sering terlupa: prinsip aslinya berbicara tentang ' + b('pengetahuan') + ' yang berulang. Satu aturan sebaiknya punya satu rumah. Dua aturan berbeda yang kebetulan ditulis dengan huruf serupa tetaplah dua aturan.') },
      { id: 'bioskop', title: 'Dua diskon yang kebetulan sama', body:
        p('Sebuah aplikasi bioskop memberi potongan dua puluh persen untuk pelajar dan dua puluh persen untuk anggota. Kodenya identik sampai ke tanda kurung. Seseorang menggabungkannya menjadi satu fungsi bernama ' + c('hitungDiskon') + '. Bersih.',
          'Bulan berikutnya, diskon pelajar tidak berlaku di akhir pekan. Fungsi itu mendapat satu parameter. Lalu diskon anggota naik menjadi dua puluh lima persen untuk film lokal. Satu parameter lagi. Kemudian pelajar yang juga anggota.') +
        vs('Nasib fungsi yang lahir terlalu cepat', 'Harapannya', 'Enam bulan kemudian',
          ['Satu tempat untuk diubah', 'Satu tempat yang ditakuti dua tim'],
          ['Dua pemakai, satu perilaku', 'Dua pemakai, empat pengecualian'],
          ['Nama yang jelas', c('hitungDiskon(harga, true, false, true)')],
          ['Perubahan pelajar aman', 'Perubahan pelajar merusak harga anggota']) +
        p('Baris terakhir adalah biaya sesungguhnya. Dua hal yang dulu bebas berubah sendiri-sendiri kini saling menyandera.') },
      { id: 'uji', title: 'Pertanyaan yang memisahkan', body:
        p('Ganti “apakah keduanya sama?” dengan ' + b('“kalau yang satu berubah, apakah yang lain wajib ikut?”') + ' Perhatikan kata wajib. Jawabannya datang dari aturan bisnis, dan kadang kamu perlu bertanya kepada orang yang membuat aturannya.') +
        table(['Dua kode yang mirip', 'Wajib ikut berubah?', 'Keputusan'],
          ['Harga tiket di layar dan di struk', 'Ya, harus selalu sama', 'Satukan'],
          ['Diskon pelajar dan diskon anggota', 'Tidak, aturannya milik dua program', 'Biarkan terpisah'],
          ['Format tanggal di email dan di layar', 'Belum tentu, tergantung keputusan', 'Tanyakan dulu'],
          ['Pajak di penjualan tiket dan makanan', 'Mungkin, tetapi aturannya bisa berbeda', 'Tanyakan ke keuangan']) +
        p('Baris pertama dan kedua terlihat sama di editor. Hanya pertanyaan tadi yang membedakannya.') },
      { id: 'tunggu', title: 'Tidak apa-apa menunggu', body:
        p('Kalau jawabannya “belum tahu”, biarkan keduanya terpisah dan perhatikan apa yang terjadi. Banyak programmer memakai kebiasaan menunggu sampai kemunculan ketiga sebelum menyatukan. Angkanya tidak keramat. Gunanya memberi waktu supaya bentuk yang benar-benar sama terlihat.',
          'Selama menunggu, tinggalkan jejak agar salinannya tidak terlupa:') +
        pre('// Mirip diskonAnggota(), sengaja dipisah: aturannya milik bagian pendidikan.\n// Kalau keduanya selalu berubah bersama, satukan.') +
        p('Komentar dua baris itu menjawab pertanyaan pembaca berikutnya dan mencegahnya “membantu” dengan menggabungkan.') },
      { id: 'benar', title: 'Kapan mitos ini benar', body:
        p('Ada kode kembar yang memang harus disatukan tanpa menunggu kemunculan ketiga. Cirinya: perbedaan sekecil apa pun di antara keduanya adalah kesalahan.') +
        ul('Perhitungan uang yang tampil di dua tempat dan harus menghasilkan angka yang sama.',
          'Aturan hak akses, karena salinan yang terlupa menjadi pintu terbuka.',
          'Cara membaca satu format berkas, yang dipakai beberapa bagian sekaligus.') +
        p('Kalau kamu pernah memperbaiki satu bug dua kali di dua salinan, itu juga bukti yang cukup. Kejadiannya sudah menjawab pertanyaan “wajib ikut berubah” untukmu.') },
      { id: 'telanjur', title: 'Kalau sudah telanjur digabung', body:
        p('Fungsi dengan banyak penanda benar dan salah boleh dipisah kembali. Rasanya seperti mundur, padahal kamu hanya mengakui bahwa dugaan lama tidak terbukti. Salin fungsinya ke masing-masing pemakai, buang cabang yang tidak pernah dilewati di sana, lalu lihat berapa baris yang tersisa.',
          'Sering kali masing-masing menjadi pendek dan jelas, dan ada satu bagian kecil yang benar-benar sama, misalnya cara membulatkan rupiah. Bagian itulah yang layak punya rumah bersama. Kamu mendapatkannya dengan membongkar, setelah dulu gagal mendapatkannya dengan menggabung.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w32-17-tempel-dua-daftar-berkas',
    title: 'Menempel Dua Daftar Berkas Berdampingan',
    excerpt: 'Ambil dua perubahan yang temanya berbeda, bandingkan berkasnya, lingkari yang kembar. Lengkap dengan perintah Git dan satu contoh aplikasi sekolah.',
    tags: ['Git', 'Utang teknis'],
    lead: 'Latihan ini butuh dua tiket lama, dua perintah Git, dan sebuah spidol. Dalam dua puluh menit kamu bisa tahu apakah dua urusan berbeda di proyekmu ternyata melewati pintu yang sama.',
    sections: [
      { id: 'pilih', title: 'Pilih dua perubahan yang tidak bersaudara', body:
        p('Mutu latihan ini ditentukan oleh pilihannya. Kalau kedua tiket sama-sama tentang rapor, tentu berkasnya sama, dan kamu tidak belajar apa-apa. Cari dua tiket yang akan membuat orang bertanya “apa hubungannya?”.',
          'Sebagai contoh, aplikasi sekolah punya dua tiket ini: “tampilkan foto siswa di kartu ujian” dan “ubah batas nilai lulus menjadi 75”. Yang satu urusan gambar, yang satu urusan angka.') },
      { id: 'ambil', title: 'Ambil daftar berkasnya', body:
        p('Kalau setiap tiket selesai dalam satu commit, cukup satu perintah. ' + c('--stat') + ' menampilkan berkas beserta ukuran perubahannya:') +
        pre('git show --stat 4f2a91c') +
        p('Kalau satu tiket terdiri dari beberapa commit dan timmu menulis nomor tiket di pesannya, kumpulkan sekaligus. Perintah ini mengambil semua commit yang menyebut nomor itu dan membuang nama yang berulang:') +
        pre('git log --grep="SKL-118" --name-only --pretty=format: | grep . | sort -u > foto.txt\ngit log --grep="SKL-131" --name-only --pretty=format: | grep . | sort -u > nilai.txt') +
        p('Berhati-hatilah dengan nomor yang menjadi awalan nomor lain. Mencari “SKL-11” akan ikut menemukan “SKL-118”. Baca daftar commit-nya sekilas sebelum percaya pada hasilnya.') },
      { id: 'banding', title: 'Bandingkan dan lingkari', body:
        p('Untuk menampilkan hanya berkas yang ada di keduanya:') +
        pre('comm -12 foto.txt nilai.txt') +
        p('Mesin menjawab cepat, tetapi tetap salin hasilnya ke kertas atau papan. Melihat dua kolom berdampingan memancing pertanyaan yang tidak muncul di terminal. Untuk aplikasi sekolah tadi, misalkan hasilnya:') +
        table(['Berkas', 'Foto siswa', 'Nilai lulus', 'Lingkari?'],
          ['kartu-ujian', 'Ya', 'Ya', 'Ya'],
          ['rapor-cetak', 'Ya', 'Ya', 'Ya'],
          ['data-siswa', 'Ya', 'Ya', 'Ya'],
          ['unggah-gambar', 'Ya', 'Tidak', 'Tidak'],
          ['pengaturan-nilai', 'Tidak', 'Ya', 'Tidak']) +
        p('Dua baris terakhir sehat. Urusan gambar tinggal di tempat gambar, urusan nilai di tempat nilai. Tiga baris pertama yang perlu ditanyai.') },
      { id: 'tanya', title: 'Tanyai setiap lingkaran', body:
        p('Buka perubahan pada berkas yang dilingkari dan tulis satu kalimat: kenapa urusan ini harus lewat sini? Contoh jawabannya:') +
        ol(b('kartu-ujian') + ': wajar untuk foto. Untuk nilai lulus, ternyata ada tulisan “batas lulus 70” yang diketik langsung. Seharusnya dibaca dari pengaturan.',
          b('rapor-cetak') + ': menghitung sendiri apakah siswa lulus, padahal pengaturan nilai sudah punya fungsinya.',
          b('data-siswa') + ': satu berkas besar yang memuat foto, nilai, absensi, dan alamat. Semua urusan siswa pasti lewat sini.') +
        p('Tiga lingkaran, tiga penyakit berbeda. Dua yang pertama bisa sembuh dalam satu jam. Yang ketiga perlu dibicarakan dulu, karena memecahnya menyentuh banyak orang.') },
      { id: 'ketiga', title: 'Pastikan dengan perubahan ketiga', body:
        p('Dua daftar masih bisa kebetulan. Ambil satu tiket lagi dari tema lain, misalnya “tambah kolom wali murid”, dan lihat apakah lingkaranmu bertahan. Berkas yang muncul tiga kali layak dicatat. Berkas yang gugur boleh dilupakan.',
          'Abaikan berkas yang memang selalu ikut: berkas lock, catatan perubahan, terjemahan, dan hasil buatan mesin. Mereka muncul di mana-mana dan tidak pernah menyulitkan siapa pun.') },
      { id: 'daftar', title: 'Templat hasil dan daftar periksa', body:
        quote('“Dua tiket yang tidak berhubungan, ' + b('[tiket A]') + ' dan ' + b('[tiket B]') + ', sama-sama mengubah ' + b('[berkas]') + '. Sebabnya: ' + b('[satu kalimat]') + '. Sudah kucek dengan tiket ketiga, hasilnya ' + b('[tetap atau gugur]') + '.”') +
        checks('Latihanmu selesai kalau',
          'Kedua tiket berasal dari tema yang berbeda',
          'Daftar berkas diambil dari Git, tidak dari ingatan',
          'Berkas otomatis sudah dicoret',
          'Setiap lingkaran punya satu kalimat alasan',
          'Tiket ketiga sudah dipakai untuk memastikan') +
        p('Kalau tidak ada satu pun lingkaran, simpan hasilnya juga. Itu kabar baik yang jarang dirayakan: urusan yang berbeda di proyekmu tinggal di tempat yang berbeda. Kelambatan yang kamu rasakan, kalau ada, kemungkinan berasal dari hal lain seperti pengujian atau persetujuan.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w32-18-berkas-yang-selalu-terbuka',
    title: 'Berkas yang Namanya Dihafal Semua Orang',
    excerpt: 'Hampir setiap proyek punya satu berkas yang ikut berubah apa pun tiketnya. Kenali isinya, sejarahnya, dan alasan semua urusan akhirnya bermuara ke sana.',
    tags: ['Refleksi', 'Desain kode'],
    lead: 'Tanpa membuka editor, sebutkan satu nama berkas yang paling sering kamu ubah. Kalau namanya keluar dalam dua detik, tulisan ini untukmu.',
    sections: [
      { id: 'nama', title: 'Tulis namanya, lalu perkenalkan', body:
        p('Tulis nama berkas itu di atas halaman. Di bawahnya, perkenalkan seperti memperkenalkan seseorang di acara keluarga: berapa kira-kira umurnya, siapa yang pertama membuatnya, dan apa pekerjaannya.',
          'Bagian terakhir biasanya paling sulit. Coba selesaikan kalimat “tugas berkas ini adalah …” tanpa memakai kata “dan”. Kalau kamu butuh tiga kali “dan”, kamu sudah menemukan alasan pertama mengapa semua orang datang ke sana. Kalau kalimatnya bersih, simpan dulu rasa herannya. Mungkin berkas itu memang pusat yang sehat.') },
      { id: 'isi', title: 'Apa yang sebenarnya tinggal di dalamnya?', body:
        p('Sekarang buka berkasnya dan gulir dari atas ke bawah, pelan. Jangan memperbaiki apa pun. Catat penghuni yang kamu temui dalam bahasa sehari-hari. Untuk aplikasi pemesanan lapangan futsal, daftarnya bisa seperti ini:') +
        iceberg('booking.ts', 'Dari namanya, orang mengira isinya satu hal.', 'Mengurus pemesanan lapangan',
          'Aturan harga malam dan akhir pekan', 'Teks pesan WhatsApp', 'Pengecualian untuk satu klub langganan', 'Cara menghitung bagi hasil pemilik lapangan', 'Sisa fitur turnamen yang tidak jadi dipakai') +
        p('Beri tanda pada penghuni yang mengejutkanmu. Kejutan berarti ada orang lain yang juga tidak akan menemukannya saat dibutuhkan.') },
      { id: 'kenapa', title: 'Kenapa semuanya ke sana?', body:
        p('Berkas tidak tumbuh karena niat buruk. Biasanya ada daya tarik tertentu. Cocokkan dengan punyamu:') +
        table(['Daya tariknya', 'Kalimat yang dulu mungkin terucap'],
          ['Datanya sudah tersedia di sana', '“Sekalian saja, variabelnya sudah ada”'],
          ['Berkas itu yang paling dipahami', '“Aku hafalnya yang ini”'],
          ['Membuat tempat baru terasa berlebihan', '“Cuma tiga baris, masa bikin berkas”'],
          ['Tidak ada yang tahu tempat yang benar', '“Taruh sini dulu, nanti dipindah”']) +
        p('Setiap kalimat itu pernah benar pada harinya. Tanyakan mana yang paling sering kamu ucapkan sendiri. Anggap ini kejujuran kecil yang akan berguna di langkah terakhir.') },
      { id: 'rasa', title: 'Bagaimana rasanya mengubahnya?', body:
        p('Berkas yang sering berubah belum tentu masalah. Yang menentukan adalah rasanya. Ingat tiga perubahan terakhirmu di sana, lalu jawab:') +
        ul('Apakah kamu tahu persis baris mana yang harus diubah, atau perlu mencari lama?',
          'Apakah kamu tenang setelah merilis, atau menunggu telepon?',
          'Apakah rekanmu mengubahnya di pekan yang sama, dan perubahan kalian bertabrakan?',
          'Kalau orang baru mendapat tiket di sana besok, apakah kamu akan ikut duduk di sampingnya?') +
        p('Tiga jawaban yang tidak nyaman menandakan tempat ini memungut biaya setiap kali dilewati. Kalau semuanya nyaman, biarkan saja. Pintu depan rumah juga sering dibuka, dan tidak ada yang menyebutnya rusak.') },
      { id: 'satu', title: 'Seandainya satu penghuni boleh pindah', body:
        p('Bayangkan kamu hanya boleh memindahkan satu hal keluar dari berkas itu. Yang mana? Pilih berdasarkan seberapa sering ia membuatmu datang ke sana, tanpa memikirkan mana yang paling jelek.',
          'Di contoh futsal, sisa fitur turnamen memang mengganggu pemandangan, tetapi tidak pernah berubah. Aturan harga berubah setiap musim liburan. Kalau harga punya rumah sendiri, sebagian besar tiket harga tidak perlu lagi melewati pesan WhatsApp dan bagi hasil.',
          'Tulis pilihanmu beserta alasannya dalam satu kalimat. Kamu belum berjanji mengerjakannya. Kamu hanya menyimpan jawaban untuk hari ketika seseorang bertanya, “kalau ada waktu dua hari, apa yang mau kamu bereskan?”') },
      { id: 'bagi', title: 'Bandingkan dengan jawaban rekan', body:
        p('Terakhir, tanyakan pertanyaan pertama tadi kepada dua rekan, tanpa menyebut jawabanmu. “Berkas apa yang paling sering kamu ubah?” Tiga jawaban yang sama adalah temuan yang kuat, dan kamu memperolehnya tanpa alat apa pun.',
          'Tiga jawaban berbeda juga menarik. Bisa jadi pembagian kerja kalian memang rapi. Bisa jadi pula masing-masing sedang berjuang dengan berkas raksasanya sendiri dan belum pernah saling bercerita.',
          'Apa pun hasilnya, ingat kembali kalimat yang tadi kamu akui paling sering kamu ucapkan. Lain kali kalimat itu muncul di kepalamu, berhenti sebentar sebelum menambahkan tiga baris lagi ke tempat yang sudah penuh.') },
    ],
  },
];
