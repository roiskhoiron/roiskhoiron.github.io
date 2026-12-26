import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, cycle, range, stack, iceberg, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w29-13-ketakutan-yang-makin-mahal',
    title: 'Ketakutan pada Kode yang Harganya Naik Setiap Bulan',
    excerpt: 'Satu bagian yang dihindari melahirkan salinan, kerja tangan, dan laporan pincang. Tidak ada yang rusak, tetapi setiap kebutuhan baru berjalan makin jauh.',
    tags: ['Utang teknis', 'Kode lama'],
    lead: 'Pada bulan pertama, menghindari kode itu gratis. Tagihannya baru terasa ketika ada kebutuhan ketiga, dan kamu sadar dua kebutuhan sebelumnya juga pernah memutar di tikungan yang sama.',
    sections: [
      { id: 'awal', title: 'Mulanya cuma satu tikungan', body:
        p('Ambil contoh penyewaan mobil. Di dalam aplikasinya ada satu fungsi yang menghitung biaya sewa harian. Isinya padat, tidak ada yang yakin memahami semuanya, dan semua orang sepakat untuk tidak mengusiknya.',
          'Lalu datang permintaan sewa bulanan. Seseorang menyalin fungsi itu, mengganti beberapa angka, dan memberinya nama lain. Setelahnya datang permintaan potongan untuk pelanggan tetap. Karena sekarang ada dua fungsi, potongannya dipasang di salah satu saja, dan untuk yang lain staf menguranginya dengan tangan sebelum mencetak nota.',
          'Tidak ada yang rusak. Semua mobil keluar dan kembali. Kalau ditanya, tim akan bilang sistemnya jalan, dan itu benar.') },
      { id: 'anak', title: 'Anak-anak dari satu larangan', body:
        p('Kalau ditelusuri, hampir semua keganjilan di sekitar fungsi tadi punya induk yang sama.') +
        iceberg('Fungsi biaya sewa', 'Yang terlihat di laporan tim hanya satu kalimat pendek.', '“Bagian itu stabil, tidak pernah diubah”',
          'Salinan untuk sewa bulanan', 'Potongan harga yang dihitung staf', 'Laporan bulanan yang harus dirapikan', 'Tiga permintaan ditolak karena “berisiko”', 'Tidak ada lagi yang hafal isinya') +
        p('Setiap butir muncul pada waktu yang berbeda, dengan alasan yang masuk akal pada harinya. Karena itu jarang ada yang melihatnya sebagai satu masalah. Staf mengira laporan memang harus dirapikan. Programmer mengira memang ada dua macam perhitungan. Masing-masing merawat gejalanya sendiri.') },
      { id: 'naik', title: 'Mengapa harganya naik, tidak diam', body:
        p('Biaya sekali bayar biasanya masih bisa diterima. Yang membuat penghindaran menjadi mahal adalah caranya memperkuat diri.') +
        cycle('Putaran penghindaran', 'Setiap putaran membuat putaran berikutnya sedikit lebih masuk akal, dan sedikit lebih mahal.', 'Takut',
          ['Hindari', 'Kebutuhan baru dikerjakan di samping, tidak di tempatnya.'],
          ['Bercabang', 'Muncul salinan, pengecualian, atau kerja tangan.'],
          ['Makin gelap', 'Hubungan antarbagian bertambah, orang yang paham berkurang.'],
          ['Makin takut', 'Perubahan berikutnya terasa lebih berbahaya daripada sebelumnya.']) +
        p('Ada tiga hal yang tumbuh sekaligus. Jumlah tempat yang harus diubah bertambah. Jumlah orang yang mengerti berkurang. Dan jumlah orang yang bergantung pada jalan memutar terus naik, sehingga membongkarnya pun kelak butuh pemberitahuan. Kamu bisa menawar salah satunya, tetapi sulit menawar ketiganya.') },
      { id: 'hari', title: 'Hari ketika ia harus diubah juga', body:
        p('Kode yang dihindari hampir tidak pernah dihindari selamanya. Suatu hari aturan pajak berubah, penyedia pembayaran mengganti cara kerjanya, atau pemilik usaha membuka cabang di kota dengan tarif lain. Pada hari itu perubahan bukan lagi pilihan.',
          'Yang menentukan adalah keadaanmu ketika hari itu tiba. Kalau datangnya sekarang, mungkin masih ada satu orang yang ingat mengapa akhir pekan dihitung berbeda. Kalau datangnya tahun depan, kamu mengerjakan hal yang sama dengan tenggat dari luar, salinan yang lebih banyak, dan tanpa orang itu.',
          `Dengan kata lain, menghindar tidak menghapus perubahan. ${b('Ia menukar perubahan yang bisa kamu jadwalkan dengan perubahan yang menjadwalkan dirimu.')}`) },
      { id: 'putus', title: 'Memutus putarannya dengan langkah kecil', body:
        p('Kamu tidak perlu membongkar semuanya. Putaran bisa dilemahkan di salah satu titik, dan sebagian caranya sama sekali tidak menyentuh kode yang ditakuti.') +
        table(['Titik', 'Langkah yang bisa dilakukan segera'],
          ['Hindari', 'Catat setiap kali tim memilih memutar, satu baris saja'],
          ['Bercabang', 'Beri tanda di kedua salinan bahwa mereka kembar'],
          ['Makin gelap', 'Minta orang yang paham bercerita, lalu tulis'],
          ['Makin takut', 'Buat satu tes yang mencatat hasilnya sekarang']) +
        p('Baris pertama tampak sepele dan hasilnya sering paling meyakinkan. Setelah dua bulan, daftar itu memperlihatkan bahwa enam kejadian yang tampak terpisah ternyata mengitari fungsi yang sama. Dari sana mudah menjelaskan kepada siapa pun mengapa bagian itu layak diberi waktu.') },
      { id: 'jujur', title: 'Tidak semua kode tua berbunga', body:
        p('Hati-hati memakai gagasan ini untuk membenarkan pembongkaran apa pun yang kamu tidak suka. Kode yang jelek dan tidak pernah dikunjungi tidak menambah biaya setiap bulan. Ia seperti barang lama di gudang: tidak indah, tidak menagih.',
          'Yang harganya naik adalah kode yang terus didatangi kebutuhan baru dan terus dielakkan. Cara mengeceknya sederhana. Kalau dalam setengah tahun terakhir tidak ada satu pun permintaan yang memutar karenanya, simpan tenagamu. Kalau ada tiga, kamu sudah tahu ke mana tagihan berikutnya akan dikirim.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w29-14-menemukan-berkas-kembar',
    title: 'Ada Berkas Lain di Sebelahnya, dan Isinya Hampir Sama',
    excerpt: 'Kamu membuka folder kode yang ditakuti dan menemukan kembarannya. Jangan langsung digabung. Kenali dulu bedanya, dan mana yang disengaja.',
    tags: ['Kode ganda', 'Kode lama'],
    lead: 'Namanya hargaTiket dan hargaTiket2. Kamu membuka keduanya berdampingan, menyipitkan mata, dan selama beberapa detik tidak menemukan bedanya. Lalu kamu melihat satu angka.',
    sections: [
      { id: 'momen', title: 'Momen “kok ada dua?”', body:
        p('Kamu sedang menelusuri mengapa laporan sebuah bioskop kecil selalu selisih di hari libur. Kode harga tiketnya sudah lama dianggap keramat, jadi kamu datang hanya untuk membaca. Di folder yang sama, tepat di bawahnya, ada berkas dengan nama hampir serupa.',
          'Ada campuran rasa di titik ini. Senang, karena misterinya mulai terbuka. Kesal, karena seseorang menyalin kode alih-alih memperbaikinya. Dan tergoda, karena menggabungkan dua berkas kembar kelihatannya pekerjaan setengah jam yang memuaskan.') },
      { id: 'terjadi', title: 'Yang sebenarnya kamu temukan', body:
        p('Kembaran itu adalah jejak rasa takut. Seseorang pernah berdiri di tempatmu, diminta menambah harga untuk studio kedua, dan memilih tidak menyentuh yang asli. Ia mungkin punya waktu satu sore. Dalam batas itu, menyalin adalah cara agar permintaan selesai tanpa mengganggu penjualan malam itu.',
          'Sejak hari tersebut, dua berkas itu hidup terpisah. Setiap perubahan setelahnya masuk ke salah satu, ke keduanya, atau ke yang keliru. Jadi perbedaan yang kamu lihat sekarang punya beberapa asal, dan semuanya terlihat sama di layar.') +
        table(['Perbedaan', 'Kemungkinan asal', 'Tanda pembantu'],
          ['Harga studio kedua lebih tinggi', 'Memang disengaja', 'Ada sejak salinan dibuat'],
          ['Hari libur hanya dikenali yang asli', 'Perbaikan yang terlupa', 'Masuk belakangan, hanya di satu berkas'],
          ['Pembulatan berbeda', 'Belum jelas', 'Perlu ditanyakan ke bagian tiket'],
          ['Nama variabel dan spasi', 'Tidak berarti', 'Hasil hitungnya sama']) },
      { id: 'tanda', title: 'Tanda kamu akan bergerak terlalu cepat', body:
        ul('Kamu sudah menyebut salah satunya “yang benar” sebelum tahu mana yang dipakai layar mana.',
          'Kamu menghapus satu berkas untuk melihat apa yang memerah di editor, lalu lupa bahwa kode bisa dipanggil lewat jalan yang tidak terlihat editor.',
          'Kamu berpikir, “Sekalian saja kubetulkan pembulatannya.”',
          'Kamu belum memberi tahu siapa pun bahwa ada dua.') +
        p('Tanda ketiga paling licin. Membetulkan selisih akan mengubah harga yang dibayar orang. Itu mungkin perlu, tetapi harus menjadi keputusan bagian tiket, dan mereka belum tahu ada pertanyaan.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Biarkan kedua berkas tetap ada. Yang kamu buat adalah peta kecil.') +
        story('Dari kaget ke catatan', 'Menitnya contoh. Tidak ada kode yang berubah sampai langkah terakhir.',
          { at: 'Menit 0–2', title: 'Bandingkan', text: 'Pakai alat pembanding, jangan mata telanjang.' },
          { at: 'Menit 2–5', title: 'Cari pemakainya', text: 'Layar kasir memakai yang mana? Laporan memakai yang mana?' },
          { at: 'Menit 5–7', title: 'Lihat hari lahirnya', text: 'Kapan salinan dibuat, dan apa yang berubah sesudahnya?' },
          { at: 'Menit 7–9', title: 'Beri label tiap beda', text: 'Disengaja, terlupa, atau belum tahu.', tag: 'hasil utama' },
          { at: 'Menit 10', title: 'Tinggalkan tanda', text: 'Satu komentar di kedua berkas bahwa mereka kembar.', mood: 'up' }) +
        p('Untuk membandingkan dua berkas di komputer, perintah berikut mengabaikan perbedaan spasi:') +
        pre('git diff --no-index -w hargaTiket.js hargaTiket2.js') +
        p('Kalau dalam sepuluh menit itu kamu menemukan bahwa laporan memakai berkas asli dan kasir studio kedua memakai salinannya, selisih di hari libur sudah punya tersangka yang kuat.') },
      { id: 'tanya', title: 'Bawa selisihnya, jangan bawa kodenya', body:
        p('Orang di bagian tiket tidak perlu tahu soal berkas ganda. Tanyakan dengan contoh yang mereka kenal:') +
        chat('Bertanya dengan satu contoh', 'Satu keadaan nyata jauh lebih mudah dijawab daripada “aturannya apa?”.',
          { who: 'Kamu', text: 'Kalau tanggal merah jatuh hari Selasa, harga studio dua ikut harga akhir pekan?', me: true },
          { who: 'Bagian tiket', text: 'Harusnya iya. Selama ini kasir yang mengganti manual.' },
          { who: 'Kamu', text: 'Berarti di sistem belum ikut. Kucatat dulu, ya. Belum kuubah apa-apa.', me: true }) +
        p('Satu label berpindah dari “belum tahu” ke “terlupa”. Kamu juga baru saja menemukan pekerjaan tangan yang tidak pernah dilaporkan.') },
      { id: 'lanjut', title: 'Kapan digabung, kapan dibiarkan', body:
        p('Kalau semua perbedaan sudah berlabel dan aturannya memang sama, penggabungan menjadi pekerjaan yang jelas: samakan dulu hasilnya, dengan tes yang membandingkan keduanya, lalu alihkan pemakainya satu per satu. Kalau ternyata dua studio itu dikelola dengan aturan yang akan terus menjauh, biarkan dua. Beri nama yang menjelaskan perbedaannya, karena angka 2 di ujung nama tidak bercerita apa-apa.',
          'Dan kalau ada penjualan tiket besar malam ini, tutup saja berkasnya setelah meninggalkan tanda. Kembaran itu sudah menunggu lama. Ia bisa menunggu sampai besok pagi.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w29-15-kode-yang-dihindari-makin-gelap',
    title: 'Kode yang Dihindari Makin Sulit Dipahami',
    excerpt: 'Berkasnya tidak berubah satu huruf pun, tetapi pengetahuan tentangnya menguap. Mengapa hari ini hampir selalu hari termurah untuk mulai membaca.',
    tags: ['Pengetahuan tim', 'Kode lama'],
    lead: 'Resep turun-temurun yang tidak pernah dimasak lagi masih bisa dibaca. Yang hilang adalah orang yang tahu maksud “garam secukupnya” dan mengapa apinya harus kecil.',
    sections: [
      { id: 'prinsip', title: 'Kode diam, pengetahuannya bergerak', body:
        p('Sebuah berkas yang tidak pernah diubah tampak seperti benda yang awet. Isinya sama dengan dua tahun lalu, hasilnya juga sama. Wajar kalau kita mengira tingkat kesulitannya pun tetap.',
          `Padahal kemudahan mengubah kode ditentukan oleh dua hal: isi berkasnya dan isi kepala orang di sekitarnya. Yang kedua terus berkurang kalau tidak dipakai. ${b('Kode yang dihindari kehilangan orang yang mengerti, walaupun hurufnya utuh.')}`) },
      { id: 'lapis', title: 'Apa saja yang menguap', body:
        p('Pengetahuan tentang sebuah modul terdiri dari beberapa lapis, dan mereka hilang dengan kecepatan yang berbeda.') +
        stack('Lapisan pemahaman sebuah modul', 'Dari atas ke bawah makin jarang ditulis, dan makin sulit dicari kembali.',
          { name: 'Apa yang dikerjakan', does: 'Bisa dibaca dari kodenya.', without: 'Kamu masih bisa mencobanya langsung.' },
          { name: 'Siapa yang bergantung', does: 'Layar, laporan, pihak luar yang memakainya.', without: 'Perubahan mengejutkan orang yang tidak kamu duga.' },
          { name: 'Keadaan yang aneh', does: 'Kasus langka yang pernah ditemui.', without: 'Kamu menemukannya lagi dengan cara yang mahal.' },
          { name: 'Mengapa begitu', does: 'Alasan di balik pilihan yang tampak ganjil.', without: 'Yang disengaja dan yang salah terlihat serupa.' }) +
        p('Lapis terbawah paling rapuh, karena hampir selalu hanya hidup dalam ingatan. Ketika lapis itu hilang, kode yang sama berubah sifat. Baris yang dulu berarti “ini untuk mengatasi jadwal truk Sabtu” sekarang hanya berarti “entah kenapa ada angka 6 di sini”.') },
      { id: 'contoh', title: 'Contoh di sebuah gudang', body:
        p('Bayangkan modul penempatan barang di gudang sembako. Saat baru selesai, dua orang memahaminya karena mereka yang membuatnya. Tidak ada kebutuhan untuk mengubahnya, jadi tidak ada yang membukanya lagi. Satu orang pindah kerja. Yang satu lagi mengerjakan aplikasi lain, dan ingatannya memudar seperti ingatan kita semua.') +
        fig('Berkas yang sama pada empat waktu', 'Gambaran saja. Kecepatannya berbeda di setiap tim, arahnya jarang berbalik sendiri.',
          row(node('Saat rilis', 'Dua orang paham'), arr(), node('Setahun', 'Satu orang, separuh ingat'), arr(), node('Dua tahun', 'Semua orang menebak', true), arr(), node('Saat harus diubah', 'Mulai dari nol, dengan tenggat'))) +
        p('Pada kotak ketiga tidak terjadi apa-apa yang bisa dilaporkan. Tidak ada alarm untuk “orang terakhir yang paham baru saja lupa”. Tim baru menyadarinya di kotak keempat.') },
      { id: 'akibat', title: 'Akibatnya pada cara menghitung waktu', body:
        p('Dari sini ada kesimpulan yang agak melawan perasaan. Ketika takut mengubah sesuatu, naluri kita berkata: tunggu sampai lebih siap. Untuk kode yang tidak dirawat, menunggu biasanya membuat kita kurang siap. Orang yang bisa ditanya hari ini belum tentu ada bulan depan.',
          'Jadi hari ini cenderung menjadi hari termurah untuk mulai memahami. Kata kuncinya ' + b('memahami') + '. Kamu tidak harus mengubah apa pun. Satu jam membaca sambil mencatat, atau satu obrolan yang direkam dengan izin, sudah menahan penguapannya.') +
        ul('Tanya “mengapa” lebih dulu, karena “apa” masih bisa kamu baca sendiri kapan saja.',
          'Tulis di dekat kodenya. Catatan yang tersimpan di folder lain ikut dilupakan.',
          'Minta orang yang belum paham mencoba menjelaskan ulang. Bagian yang tersendat menunjukkan apa yang belum tertulis.') },
      { id: 'lain', title: 'Hal serupa di luar perangkat lunak', body:
        p('Genset kantor yang tidak pernah dinyalakan akan mengejutkan semua orang pada malam listrik padam. Mesinnya mungkin masih baik, tetapi tidak ada yang ingat urutan tombolnya. Karena itu pengelola gedung yang teliti menyalakannya secara berkala, walau listrik sedang baik-baik saja. Yang dirawat lewat latihan itu ada dua: mesinnya, dan orangnya.',
          'Bahasa daerah, lagu keluarga, dan prosedur evakuasi mengikuti pola yang sama. Pemakaian adalah cara pengetahuan memperbarui diri.') },
      { id: 'patah', title: 'Di mana prinsip ini berhenti', body:
        p('Ada kode yang pengetahuannya memang boleh hilang. Modul untuk program yang sudah selesai, misalnya, tidak perlu ahli waris. Merawat pemahaman butuh waktu, dan waktu itu lebih baik dipakai untuk kode yang kemungkinan besar akan disentuh.',
          'Ada juga kode yang tetap mudah dipahami setelah lama ditinggalkan, karena ditulis jelas, punya tes, dan alasannya dicatat. Di sana penguapannya jauh lebih lambat. Itu petunjuk yang menyenangkan: kecepatan menguap bisa kamu pengaruhi.',
          'Satu hal lagi, menunggu kadang memang lebih murah. Kalau orang yang paling paham baru kembali dari cuti minggu depannya, tunggulah. Prinsip ini tentang menunggu tanpa ada yang ditunggu.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w29-16-salin-saja-fungsinya-lebih-aman',
    title: 'Mitos: Salin Saja Fungsinya, Itu Lebih Aman',
    excerpt: 'Menyalin membuat kode asli tidak tersentuh, dan itu terasa aman hari ini. Bahayanya datang saat aturan berubah dan hanya satu salinan yang ikut.',
    tags: ['Kode ganda', 'Utang teknis'],
    lead: 'Salin, tempel, ganti nama. Yang lama masih utuh, yang baru sudah jalan, dan kamu bisa tidur nyenyak malam ini. Pertanyaannya adalah malam mana yang kamu pinjam untuk itu.',
    sections: [
      { id: 'terasa', title: 'Mengapa terasa aman', body:
        p('Karena untuk hari ini memang aman. Kalau kode lama tidak berubah, pemakai lama tidak mungkin terganggu oleh perubahanmu. Peninjau juga senang, sebab yang ia lihat hanya berkas baru. Tidak ada baris merah yang membuatnya bertanya-tanya.',
          'Menyalin juga memberi rasa kendali. Di berkas salinan kamu bebas menghapus bagian yang tidak kamu mengerti tanpa akibat ke mana-mana. Setelah tegang membaca kode orang lain, kebebasan itu terasa seperti udara segar.') },
      { id: 'contoh', title: 'Aturan yang berubah di satu tempat', body:
        p('Sebuah rumah makan punya fungsi menghitung total tagihan, lengkap dengan pajak dan biaya layanan. Ketika membuka jasa katering, seseorang menyalin fungsi itu dan mengganti biaya layanannya. Dua fungsi, dua usaha, semua lancar.',
          'Suatu hari cara membulatkan tagihan diubah. Orang yang mengerjakannya mencari di kode, menemukan fungsi rumah makan, memperbaikinya, mencobanya, dan menutup tiket. Ia tidak tahu ada kembaran, karena tidak ada satu pun petunjuk di berkas yang ia buka.') +
        story('Umur sebuah salinan', 'Setiap langkah tampak benar bagi orang yang mengerjakannya.',
          { at: 'Bulan 0', title: 'Disalin', text: 'Katering jalan, rumah makan tidak terganggu.', mood: 'up' },
          { at: 'Bulan 4', title: 'Aturan berubah', text: 'Satu fungsi diperbarui, satu lagi terlupa.', tag: 'mulai berbeda' },
          { at: 'Bulan 5', title: 'Selisih kecil', text: 'Laporan gabungan tidak cocok, dikira salah input.', mood: 'down' },
          { at: 'Bulan 9', title: 'Pelanggan bertanya', text: 'Nota katering dibandingkan dengan nota makan di tempat.', mood: 'down' }) +
        p('Jarak antara sebab dan akibat itulah yang mahal. Ketika keluhan datang, tidak ada yang menghubungkannya dengan keputusan menyalin sekian bulan sebelumnya.') },
      { id: 'pindah', title: 'Risikonya bergeser waktu', body:
        vs('Dua jenis risiko', 'Mengubah yang asli', 'Menyalin',
          ['Terasa hari ini', 'Terasa berbulan-bulan lagi'],
          ['Kamu yang sedang ingat konteksnya', 'Orang lain, tanpa konteks'],
          ['Kerusakan muncul di tempat yang baru diubah', 'Kerusakan muncul di tempat yang tidak diubah'],
          ['Bisa ditahan dengan tes', 'Sulit ditebak oleh tes mana pun']) +
        p('Baris ketiga layak dibaca dua kali. Kita terlatih mencari penyebab pada perubahan terakhir. Salinan yang tertinggal rusak justru karena tidak ada perubahan di sana, sehingga semua kebiasaan mencari kita menunjuk ke arah yang keliru.') },
      { id: 'ganti', title: 'Kepercayaan pengganti', body:
        p(`Yang lebih berguna untuk dipegang: ${b('menyalin adalah meminjam, dan pinjaman perlu dicatat.')} Kalau kamu memang harus menyalin, tinggalkan tanda di kedua sisi:`) +
        pre('// KEMBAR dengan totalKatering() di katering/tagihan.js\n// Disalin 12 Mei karena belum ada tes untuk fungsi ini.\n// Beda yang disengaja: hanya biaya layanan.\n// Rencana disatukan: Agustus, tiket #481.') +
        p('Empat baris itu menutup lubang terbesar. Orang yang mengubah pembulatan di bulan keempat akan membacanya sebelum bekerja. Baris “beda yang disengaja” menolong orang yang kelak menyatukan, karena ia tahu perbedaan lain adalah kecelakaan.',
          'Tanda di satu sisi saja tidak cukup. Kamu tidak tahu dari pintu mana orang berikutnya akan masuk, dan biasanya mereka masuk lewat fungsi yang lebih terkenal.') +
        p('Kalau kamu punya sedikit waktu lebih, ada jalan yang lebih baik daripada menyalin: jadikan perbedaannya masukan. Fungsi total menerima biaya layanan dari pemanggilnya, dan kedua usaha memakai fungsi yang sama. Sebelumnya, catat dulu hasil fungsi lama dengan tes agar kamu tahu kelakuannya tidak bergeser.') },
      { id: 'benar', title: 'Kapan menyalin memang tepat', body:
        ul(`${b('Dua hal yang hanya kebetulan mirip.')} Aturan ongkos kirim dan aturan biaya parkir bisa sama persis hari ini, padahal alasannya tidak berhubungan. Menyatukannya akan memaksa keduanya berubah bersama. Biarkan terpisah.`,
          `${b('Percobaan singkat.')} Kalau kateringnya hanya uji coba sebulan, salinan lebih mudah dibuang.`,
          `${b('Menjelang tenggat yang tidak bisa digeser.')} Salin, beri tanda kembar, dan masukkan penyatuannya ke jadwal, bukan ke niat baik.`) +
        p('Pertanyaan pembedanya: kalau aturan di sini berubah, apakah yang di sana harus ikut berubah? Jika ya, mereka satu pengetahuan yang kebetulan tertulis dua kali. Jika tidak, mereka dua pengetahuan yang kebetulan berwajah sama, dan menyalin tidak menimbulkan utang.') },
      { id: 'cek', title: 'Sebelum menekan tempel', body:
        checks('Salinan yang bertanggung jawab',
          'Aku tahu apakah kedua bagian harus selalu berubah bersama.',
          'Aku sudah mempertimbangkan menjadikan perbedaannya masukan.',
          'Kedua sisi menyebut kembarannya, lengkap dengan lokasinya.',
          'Beda yang disengaja tertulis.',
          'Rencana menyatukan punya tanggal dan tiket.') +
        p('Kalau daftar itu terasa lebih merepotkan daripada mengubah fungsi aslinya, kamu baru saja mendapat jawaban yang jujur tentang mana yang lebih murah.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w29-17-hitung-biaya-jalan-memutar',
    title: 'Menghitung Biaya Jalan Memutar di Satu Halaman',
    excerpt: 'Kata “berantakan” jarang mengubah prioritas. Tiga angka dari kode, meja pengguna, dan daftar tiket lebih mudah dibawa ke rapat perencanaan.',
    tags: ['Utang teknis', 'Prioritas'],
    lead: 'Kamu yakin satu bagian kode perlu dibenahi. Orang yang membagi waktu tim tidak melihat apa yang kamu lihat. Halaman ini membantu mereka melihatnya dalam dua menit.',
    sections: [
      { id: 'pilih', title: 'Pilih satu bagian, jangan satu sistem', body:
        p('Contoh yang akan kita kerjakan: jadwal kelas di sebuah kursus bahasa. Kode yang mengatur bentrok jadwal sudah lama dihindari. Setiap kelas baru yang bentuknya tidak biasa, misalnya kelas akhir pekan atau kelas hibrida, diurus di luar aplikasi.',
          'Batasi pada bagian itu. “Aplikasi kursus kita tua” tidak bisa dihitung. “Aturan bentrok jadwal” bisa, karena kamu tahu siapa yang tersentuh olehnya.') },
      { id: 'kumpul', title: 'Kumpulkan tiga hal', body:
        ol(`${b('Salinan.')} Cari potongan kode yang mirip. Ambil baris yang khas, misalnya cara menghitung jam selesai, lalu cari di seluruh proyek. Untuk contoh kita, ditemukan dua tempat lain yang menghitung bentrok dengan caranya sendiri.`,
          `${b('Pekerjaan tangan.')} Tanya pengguna apa yang mereka catat di luar aplikasi. Minta ditunjukkan. Bagian akademik ternyata menyimpan lembar kerja kelas akhir pekan dan mencocokkannya setiap Jumat.`,
          `${b('Permintaan tertunda.')} Cari tiket yang ditutup dengan alasan seperti “terlalu berisiko”, “nanti saja”, atau “dikerjakan manual”. Tiga ditemukan dalam setahun terakhir.`) +
        p('Beri batas waktu, misalnya dua jam untuk semuanya. Kamu sedang membuat perkiraan yang jujur, dan ketelitian sampai menit terakhir tidak akan mengubah keputusannya.') },
      { id: 'angka', title: 'Ubah menjadi angka yang bisa diperiksa', body:
        p('Untuk pekerjaan tangan, jangan hanya menulis satu angka. Orang akan menyebut angka berbeda pada minggu sepi dan minggu ramai, dan keduanya benar. Tulis sebagai rentang.') +
        range('Waktu di luar aplikasi per minggu', 'Contoh angka, dari pengakuan orang yang mengerjakannya.', 'menit', 200,
          { name: 'Mencocokkan kelas akhir pekan', from: 60, to: 120, note: 'tiap Jumat' },
          { name: 'Menghubungi pengajar bentrok', from: 20, to: 90, note: 'tergantung musim' },
          { name: 'Membetulkan laporan', from: 30, to: 40, note: 'cukup tetap' }) +
        p('Totalnya antara 110 dan 250 menit seminggu. Dalam sebulan kira-kira tujuh sampai tujuh belas jam. Tulis juga caramu menghitung, supaya orang yang ragu bisa menunjuk bagian mana yang ia pertanyakan. Itu jauh lebih baik daripada meragukan semuanya.',
          'Jangan menambahkan nilai rupiah kalau kamu tidak tahu tarifnya. Angka tebakan di kolom paling mencolok bisa menjatuhkan seluruh halaman.') },
      { id: 'halaman', title: 'Susun halamannya', body:
        table(['Bagian', 'Isi untuk jadwal kelas'],
          ['Yang dihindari', 'Aturan bentrok jadwal, satu fungsi'],
          ['Salinan', '2 tempat lain, salah satunya tidak mengenal hari libur'],
          ['Kerja tangan', '110–250 menit per minggu, bagian akademik'],
          ['Tertunda', '3 permintaan dalam setahun, termasuk kelas hibrida'],
          ['Kejadian terakhir', 'Dua kelas memakai ruang yang sama pada satu Sabtu'],
          ['Yang diminta', 'Tiga hari untuk mencatat kelakuan sekarang dengan tes, lalu ditinjau']) +
        p('Perhatikan baris terakhir. Kamu tidak meminta izin membenahi semuanya. Kamu meminta langkah pertama yang ukurannya jelas dan hasilnya berguna walaupun pekerjaan berhenti di sana.',
          'Baris kejadian terakhir memberi wajah pada angka. Satu kejadian cukup. Kalau kamu menumpuk lima cerita, halamannya berubah menjadi keluhan.') },
      { id: 'bawa', title: 'Bawa ke rapat dengan nada yang tepat', body:
        p('Orang yang membagi prioritas sedang menimbang banyak hal yang sama pentingnya. Bantu mereka membandingkan:') +
        quote('“Bagian jadwal ini tidak rusak. Tapi setiap minggu ada dua sampai empat jam kerja tangan di akademik, dan tiga permintaan kita tolak karenanya. Aku butuh tiga hari untuk langkah pertama. Kalau dibanding pekerjaan lain bulan ini belum layak, tidak apa-apa, kita simpan halaman ini dan lihat lagi bulan depan.”') +
        p('Kalimat terakhir bukan basa-basi. Kadang memang ada yang lebih penting. Halaman yang sudah jadi bisa diperbarui dalam sepuluh menit pada kesempatan berikutnya, dan perubahan angkanya akan bercerita sendiri.') },
      { id: 'cek', title: 'Periksa sebelum dibagikan', body:
        checks('Halaman biaya yang siap dibawa',
          'Hanya membahas satu bagian kode.',
          'Angka menit berasal dari orang yang mengerjakannya, dan mereka tahu angkanya dikutip.',
          'Cara menghitungnya tertulis.',
          'Tidak ada kata “berantakan”, “kacau”, atau nama orang yang dulu menulis kodenya.',
          'Permintaannya kecil, berbatas waktu, dan berguna walau tidak dilanjutkan.') +
        p('Kalau setelah dihitung ternyata biayanya hanya sepuluh menit sebulan, bersyukurlah. Kamu baru saja menghemat tiga hari kerja untuk sesuatu yang mengganggu matamu tetapi tidak mengganggu siapa pun. Metode ini berguna ke dua arah.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w29-18-akal-akalan-pengguna',
    title: 'Akal-Akalan Pengguna Adalah Permintaan yang Tak Terkirim',
    excerpt: 'Buku tulis, lembar kerja rahasia, nama pelanggan yang diberi tanda bintang. Lima pertanyaan untuk membaca kreativitas yang lahir dari kekurangan.',
    tags: ['Pengguna', 'Riset lapangan'],
    lead: 'Seseorang mengetik “ZZ JANGAN KASIH KAMAR 7” di kolom nama tamu. Itu terlihat seperti data kotor. Coba baca sebagai pesan, dan kolom itu mendadak sangat jelas.',
    sections: [
      { id: 'ingat', title: 'Ingat satu akal-akalan', body:
        p('Di sebuah penginapan kecil, aplikasi pemesanannya tidak punya cara menandai kamar yang sedang diperbaiki. Resepsionis membuat tamu palsu bernama ZZ, lalu memesankan kamar itu untuknya selama seminggu. Kamarnya terblokir, tamu sungguhan tidak salah masuk, dan pekerjaannya selesai dalam satu menit.',
          'Hampir semua aplikasi punya cerita semacam ini. Ingat satu yang pernah kamu lihat, paling bagus dari aplikasi yang kamu kerjakan. Lembar kerja yang hanya diketahui satu orang, kertas di pinggir monitor, tanggal mustahil seperti 1 Januari 1900, atau tanda titik di depan nama. Tulis satu kalimat: siapa melakukan apa, di mana.',
          'Kalau tidak ada yang teringat, itu pun jawaban. Bisa jadi aplikasimu benar-benar cocok. Lebih mungkin, kamu belum sempat duduk di sebelah orang yang memakainya.') },
      { id: 'lima', title: 'Lima pertanyaan untuk dibaca pelan', body:
        ol(`${b('Apa yang ingin ia capai?')} Untuk ZZ, jawabannya “kamar 7 jangan dijual dulu”. Tidak ada kata tamu di sana.`,
          `${b('Dari mana kamu mengetahuinya?')} Kebetulan, dari laporan, atau karena sengaja mengamati?`,
          `${b('Apa yang rusak diam-diam karenanya?')} Laporan jumlah tamu, misalnya, kini memuat orang yang tidak pernah ada.`,
          `${b('Apa yang cerdas dari caranya?')} Cari sungguh-sungguh. Biasanya ada.`,
          `${b('Apa reaksi pertamamu waktu itu?')} Geli, kesal, malu, atau kagum?`) },
      { id: 'baca', title: 'Yang terungkap dari jawabanmu', body:
        vs('Dua cara membaca hal yang sama', 'Sebagai pelanggaran', 'Sebagai permintaan',
          ['Data tamu dikotori', 'Butuh status kamar “diperbaiki”'],
          ['Pakai lembar kerja sendiri', 'Butuh melihat sepekan sekaligus'],
          ['Nama diberi tanda bintang', 'Butuh menandai tamu yang alergi'],
          ['Tanggal diisi asal', 'Kolom wajib yang jawabannya belum ada']) +
        p('Kalau jawabanmu untuk pertanyaan kedua adalah kebetulan, saluran umpan balikmu mungkin tidak menjangkau orang ini. Kalau untuk pertanyaan ketiga kamu menjawab “tidak ada”, periksa sekali lagi laporannya, karena data pura-pura jarang tinggal diam di satu layar.',
          'Pertanyaan kelima paling jujur. Reaksi kesal biasanya berarti kita melihat akal-akalan itu sebagai serangan terhadap rancangan kita. Reaksi geli bisa berhenti di lelucon. Rasa kagum paling sering berujung pada perbaikan, karena ia membuat kita bertanya lebih lanjut.') },
      { id: 'jangan', title: 'Jangan buru-buru menutup lubangnya', body:
        p('Godaan yang umum adalah menambah validasi: nama tamu tidak boleh diawali ZZ. Lubangnya tertutup, dan resepsionis kehilangan satu-satunya cara menahan kamar 7. Malam itu juga ia akan menemukan cara lain, kali ini yang lebih sulit kamu lihat.') +
        fig('Urutan yang lebih ramah', 'Kotak yang disorot harus ada sebelum cara lama ditutup.',
          row(node('Pahami', 'Tujuan di balik ZZ'), arr(), node('Sediakan', 'Tombol “kamar diperbaiki”', true), arr(), node('Pindahkan', 'Data ZZ lama dirapikan bersama'), arr(), node('Tutup', 'Baru pasang validasi'))) +
        p('Ada kalanya kamu tidak bisa menyediakan pengganti dalam waktu dekat. Kalau begitu, setidaknya sepakati bentuk akal-akalannya. Kalau semua orang memakai ZZ dengan ejaan yang sama, laporan bisa mengabaikannya, dan pemindahannya kelak jauh lebih mudah.') },
      { id: 'batas', title: 'Tidak semua perlu dibuatkan fitur', body:
        p('Sebagian akal-akalan sudah menjadi solusi terbaik. Buku tamu kertas di meja depan mungkin tetap ada walau kamu membuat versi digitalnya, karena orang senang menulis di sana. Sebagian lagi hanya dipakai satu orang untuk satu kebiasaan pribadi.',
          'Ada pula yang harus segera dihentikan, misalnya kata sandi bersama yang ditempel di monitor, atau nomor identitas tamu yang disimpan di ponsel pribadi. Untuk yang ini, pahami tetap perlu, tetapi waktunya hari itu juga.',
          'Pembedanya bisa kamu cari lewat dua hal: berapa orang yang melakukannya, dan apa akibat terburuknya. Yang dilakukan banyak orang memberi tahu arah produkmu. Yang akibatnya buruk memberi tahu urutannya.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Hubungi orang di balik akal-akalan yang kamu ingat tadi, dan ajukan satu kalimat: “Cara yang kamu pakai itu cerdas. Boleh ceritakan apa yang dulu membuatmu memakainya?” Pujian di depan penting. Banyak orang menyembunyikan akalnya karena mengira itu salah, dan mereka akan menutup diri kalau kamu datang dengan nada memeriksa.',
          'Catat jawabannya sebagai permintaan, dengan bahasa mereka. Lalu lihat apakah bagian kode yang mereka hindari sama dengan bagian yang dihindari timmu. Kalau keduanya bertemu di titik yang sama, kamu baru menemukan tempat terbaik untuk mulai bekerja.') },
    ],
  },
];
