import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, anatomy, receipt, cycle, fig, row, node, arr, loop } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w04-01-selesai-tiga-kali-seminggu',
    title: 'Fitur yang Dinyatakan Selesai Tiga Kali dalam Seminggu',
    excerpt: 'Kamu menulis “sudah selesai” dengan jujur, lalu tiketnya kembali dengan alasan baru. Begini cara membaca apa yang sebenarnya kamu nyatakan selesai.',
    tags: ['Kualitas', 'Kerja tim'],
    lead: 'Memindahkan tiket ke kolom Selesai itu menyenangkan. Yang membingungkan adalah melihat tiket yang sama duduk lagi di kolom Dikerjakan keesokan harinya, seolah kemarin tidak pernah terjadi.',
    sections: [
      { id: 'seminggu', title: 'Satu tiket, tiga kepulangan', body:
        p('Kamu membuat fitur perpanjang peminjaman untuk aplikasi perpustakaan kampus. Mahasiswa menekan satu tombol, tanggal kembali bukunya mundur seminggu, dan mereka tidak perlu lagi datang ke meja petugas. Senin pagi kamu mencobanya, hasilnya benar, tiketnya kamu pindahkan.') +
        story('Riwayat tiket “Perpanjang peminjaman”', 'Contoh perjalanan satu tiket. Setiap kepulangan membawa alasan yang berbeda.',
          { at: 'Senin', title: 'Selesai yang pertama', text: 'Tombol bekerja dan tanggal di server sudah berubah.', mood: 'up' },
          { at: 'Selasa', title: 'Layar masih tanggal lama', text: 'Tanggal baru muncul hanya setelah aplikasi dibuka ulang.', tag: 'tampilan', mood: 'down' },
          { at: 'Rabu', title: 'Buku pesanan ikut diperpanjang', text: 'Orang yang sudah memesan datang dan pulang tanpa buku.', tag: 'aturan', mood: 'down' },
          { at: 'Jumat', title: 'Petugas salah menagih', text: 'Layar petugas tidak menandai buku yang diperpanjang lewat aplikasi.', tag: 'orang lain', mood: 'down' }) +
        p('Setiap kali, kamu memperbaikinya dengan cepat dan kembali menulis “sudah selesai”. Kalau riwayat itu dibaca orang luar, kamu tampak asal bicara. Padahal ketiga pernyataan itu kamu tulis dengan keyakinan penuh.') },
      { id: 'jujur', title: 'Jujur, dan tetap keliru', body:
        p('Kunci kebingungannya ada pada isi pernyataan itu. Pada hari Senin, yang kamu ketahui adalah ini: ketika satu orang menekan tombol, satu tanggal di basis data berubah. Itu benar. Kalimat “fitur perpanjangan selesai” terdengar jauh lebih luas daripada itu.',
          'Pembaca tiketmu mendengar bahwa mahasiswa sudah bisa mengandalkan tanggalnya, pemesan tetap terlindungi, dan petugas tahu apa yang terjadi. Kamu tidak pernah memeriksa ketiganya, dan kamu juga tidak sadar bahwa kamu belum memeriksanya. Tidak ada satu pun baris di tiket yang mengingatkan.',
          'Jadi yang meleset adalah ' + b('jarak antara apa yang kamu periksa dan apa yang kamu nyatakan') + '. Kecepatan mengetik dan kemampuan teknis tidak banyak menolong di sini, karena keduanya bekerja pada bagian yang memang sudah kamu lihat.') },
      { id: 'lingkaran', title: 'Tiga lingkaran di sekitar satu tombol', body:
        p('Perhatikan bahwa ketiga laporan tadi bergerak keluar secara teratur. Yang pertama tentang orang yang menekan tombol. Yang kedua tentang orang lain yang terkena aturan. Yang ketiga tentang orang yang bekerja dengan akibatnya.') +
        table(['Lingkaran', 'Pertanyaan', 'Pada fitur perpanjangan'],
          ['Pemakai langsung', 'Apa yang ia lihat setelah menekan?', 'Tanggal baru, saat itu juga'],
          ['Orang yang berbagi', 'Siapa yang haknya ikut bergeser?', 'Pemesan buku yang sama'],
          ['Orang yang melayani', 'Siapa yang harus tahu supaya tidak salah bertindak?', 'Petugas di meja depan']) +
        p('Kebanyakan fitur punya ketiga lingkaran ini. Pengembang paling sering berhenti di dalam lingkaran pertama, itu pun hanya separuhnya: data yang berubah, belum tampilan yang berubah. Lingkaran kedua dan ketiga ditemukan oleh pengguna, dengan cara yang tidak enak.') },
      { id: 'biaya', title: 'Yang ikut terpakai setiap kali tiket kembali', body:
        p('Perbaikan hari Selasa mungkin hanya satu jam. Namun jam itu tidak berdiri sendiri. Kamu berhenti dari tugas lain, membuka lagi kode yang sudah kamu lupakan, menguji, merilis, dan mengabari pelapor. Orang yang melapor juga kehilangan waktunya.',
          'Ada biaya yang lebih pelan datangnya. Setelah beberapa kali, orang berhenti memercayai kata selesai darimu. Mereka mulai bertanya “sudah benar-benar selesai?” atau mengecek sendiri diam-diam. Petugas yang pernah salah menagih akan menyimpan catatan pribadinya, walaupun layarnya sudah kamu perbaiki.',
          'Catatan pribadi semacam itu sulit dihapus. Selama petugas masih menyimpannya, ia bekerja dua kali, dan manfaat fiturmu berkurang tanpa ada satu pun laporan bug yang mencatatnya.') },
      { id: 'cara', title: 'Sebelum menulis selesai yang berikutnya', body:
        p('Kamu tidak perlu menguji seluruh dunia. Cukup ubah cara menutup tiket dengan tiga gerakan kecil:') +
        ol(b('Tulis apa yang kamu periksa.') + ' “Tanggal di server dan di layar berubah, dicoba dengan satu buku yang tidak dipesan.” Kalimat ini langsung memperlihatkan lubangnya.',
          b('Jalan keluar satu lingkaran.') + ' Tanyakan siapa yang berbagi barang yang sama, lalu siapa yang melayani mereka.',
          b('Sebutkan yang belum.') + ' “Tampilan petugas belum kusentuh.” Lebih baik petugas membacanya di tiket daripada menemukannya di depan mahasiswa.') +
        p('Pada contoh ini, gerakan pertama saja sudah cukup untuk memunculkan pertanyaan soal buku yang dipesan. Kata-kata “yang tidak dipesan” terdengar janggal begitu ditulis.') },
      { id: 'batas', title: 'Tiket yang kembali tidak selalu buruk', body:
        p('Beberapa hal memang baru bisa diketahui setelah dipakai. Mahasiswa mungkin meminta perpanjangan dua minggu, atau petugas mendapat ide laporan baru. Itu keinginan baru yang lahir dari pemakaian, jadi buatlah tiket baru dan jangan mencatatnya sebagai kegagalan.',
          'Merilis bertahap juga sah. Kamu boleh membuka fitur tanpa tampilan petugas asalkan petugasnya diberi tahu dan sudah setuju dengan cara sementaranya. Yang membuat kepulangan terasa menyakitkan adalah kejutannya.',
          'Jadi ketika satu tiket kembali, baca lagi kalimat penutupmu yang lama. Tanyakan: bagian mana dari kalimat itu yang sebenarnya belum pernah kulihat sendiri? Jawabannya adalah hal pertama yang perlu kamu periksa pada tiket sesudahnya.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w04-02-tiket-pulang-jumat-sore',
    title: 'Tiketmu Kembali Lagi: Sepuluh Menit Sebelum Memperbaiki',
    excerpt: 'Notifikasi muncul: tiket yang sama dibuka lagi, ketiga kalinya. Tahan tangan dari editor sebentar, karena perbaikan tercepat sering memancing pulang keempat.',
    tags: ['Kebiasaan kerja', 'Kualitas'],
    lead: '“Dibuka kembali.” Dua kata kecil di notifikasi, dan perutmu langsung tidak enak. Tanganmu sudah bergerak ke editor sebelum laporannya selesai kamu baca.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Misalkan kamu mengerjakan pendaftaran antrean untuk sebuah klinik. Pasien memilih dokter dan jam dari HP. Tiketnya sudah kembali dua kali: pertama karena jam praktik yang lewat masih bisa dipilih, kedua karena nomor antrean ganda. Keduanya sudah beres.',
          'Jumat sore tiket itu muncul lagi. Kali ini bagian pendaftaran menulis bahwa pasien yang mendaftar lewat HP tidak membawa kartu berobat, dan mereka harus mencari datanya satu per satu.') +
        chat('Balasan yang biasanya keluar', 'Percakapan contoh. Nada balasannya sopan, tetapi isinya menutup pintu terlalu cepat.',
          { who: 'Pendaftaran', text: 'Pasien dari aplikasi datang tanpa nomor kartu. Kami cari manual, antrean jadi panjang.' },
          { who: 'Kamu', text: 'Maaf, siap, kutambah kolom nomor kartu sekarang.', me: true },
          { who: 'Pendaftaran', text: 'Banyak yang lupa nomornya juga sih…' }) +
        p('Baris terakhir memperlihatkan masalahnya. Kamu sudah menyebut solusi, dan solusinya sudah goyah sebelum dibuat.') },
      { id: 'dorongan', title: 'Kenapa kamu ingin buru-buru', body:
        p('Tiket yang kembali terasa seperti nilai merah. Semakin cepat ia pindah lagi ke Selesai, semakin cepat rasa itu hilang. Dorongan ini wajar, dan ia membuatmu mengerjakan gejala yang disebut pelapor tanpa melihat sekelilingnya.',
          'Di hari Jumat dorongannya berlipat. Kamu ingin menutup minggu dengan papan yang bersih. Padahal perbaikan yang dirilis terburu-buru menjelang libur adalah perbaikan yang paling sedikit ditemani orang kalau ternyata salah.',
          'Ada pula rasa sungkan kepada pelapor. Kamu ingin membalas gangguannya dengan kecepatan. Coba ingat apa yang sebenarnya ia inginkan: petugas pendaftaran tidak membutuhkan perbaikan Jumat malam, sebab klinik sudah tutup. Ia membutuhkan Senin pagi yang tidak kacau. Dua kebutuhan itu memberimu waktu yang berbeda jauh, dan kamu baru tahu setelah menanyakannya.') },
      { id: 'tanda', title: 'Tanda bahwa ini akan berulang', body:
        p('Sebelum menyentuh kode, cek apakah kamu mengenali salah satu dari ini:') +
        ul('Alasan kembalinya selalu berbeda. Berarti yang bocor adalah pemahaman tentang fitur, sedangkan kodenya hanya ikut terbawa.',
          'Pelapornya selalu orang yang tidak pernah diajak bicara saat fitur dirancang.',
          'Kamu bisa menebak perbaikannya dalam lima detik, tetapi tidak bisa menjelaskan kenapa orang itu membutuhkannya.',
          'Kalimat penutup tiketmu yang lama hanya berbunyi “sudah selesai”, tanpa keterangan apa yang dicoba.') +
        p('Dua tanda saja sudah cukup untuk memperlambat langkah. Sepuluh menit tambahan masih lebih murah daripada satu putaran lagi.') },
      { id: 'sepuluh', title: 'Isi sepuluh menitnya', body:
        table(['Menit', 'Yang kamu lakukan', 'Hasilnya'],
          ['0–2', 'Balas bahwa laporan diterima dan sedang kamu baca', 'Pelapor tenang'],
          ['2–4', 'Baca semua alasan kembali, dari yang pertama', 'Terlihat polanya'],
          ['4–7', 'Tanyakan satu kejadian nyata kepada pelapor', 'Konteks, tanpa solusi'],
          ['7–9', 'Tulis satu kalimat: “fitur ini beres bagi mereka kalau…”', 'Syarat yang hilang'],
          ['9–10', 'Putuskan: diperbaiki sekarang atau butuh jalan sementara', 'Janji yang realistis']) +
        p('Pada klinik tadi, menit keempat biasanya membuka mata. Ternyata petugas mencari pasien berdasarkan tanggal lahir, dan data itu sudah kamu minta di aplikasi. Hanya tidak ditampilkan di layar pendaftaran. Kolom baru untuk nomor kartu malah menambah beban pasien tanpa mempercepat siapa pun.',
          'Perhatikan juga menit kedua. Kalau ketiga alasan kembalinya dijajarkan, dua yang pertama berbicara tentang aturan jadwal, sedangkan yang ketiga tentang orang di balik meja. Fitur ini belum pernah dilihat dari kursi petugas, jadi wajar bila laporan keempat akan datang dari sana juga.') },
      { id: 'balasan', title: 'Balasan yang menahan tanpa menolak', body:
        quote('“Laporannya sudah kubaca. Boleh ceritakan satu pasien tadi: apa yang petugas ketik untuk menemukan datanya? Untuk sementara, daftar pasien aplikasi hari Senin kukirim sebelum pulang supaya bisa disiapkan. Perbaikannya kukerjakan Senin pagi.”') +
        p('Balasan ini memuat tiga hal sekaligus: pertanyaan tentang kejadian, pertolongan sementara, dan waktu yang jelas. Tidak ada permintaan maaf panjang, dan tidak ada solusi yang dijanjikan sebelum dipahami.') },
      { id: 'kecuali', title: 'Kalau sepuluh menit terlalu lama', body:
        p('Urutannya berubah bila kerusakannya sedang berjalan. Kalau dua pasien terus mendapat jam yang sama, atau data orang lain ikut terlihat, matikan dulu fiturnya atau kembalikan ke versi sebelumnya. Membaca riwayat tiket bisa dilakukan setelah keadaan berhenti memburuk.',
          'Di luar itu, ingat satu hal saat melihat kata “dibuka kembali”: tiket ini sudah pernah kamu tutup dengan cepat, dan kecepatan itu tidak menolong. Coba tutup yang ini dengan satu kalimat syarat baru di dalamnya. Kalau minggu depannya tidak ada yang menghubungimu, kemungkinan besar kalimat itulah yang selama ini kurang.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w04-03-tiket-kembali-membawa-syarat',
    title: 'Setiap Tiket yang Kembali Membawa Syarat yang Tertinggal',
    excerpt: 'Alasan sebuah tiket dibuka lagi adalah syarat selesai yang ditulis terlambat. Baca alasannya dengan cara itu, dan pekerjaan berikutnya jadi lebih jelas.',
    tags: ['Requirement', 'Kualitas'],
    lead: 'Laporan yang masuk setelah rilis sering dibaca sebagai keluhan. Coba baca sekali lagi sebagai dokumen: di dalamnya ada kalimat yang seharusnya sudah ada di tiket sejak hari pertama.',
    sections: [
      { id: 'prinsip', title: 'Syarat yang tiba terlambat', body:
        p('Prinsipnya begini: ' + b('sebuah tiket kembali ketika seseorang menemukan syarat yang tidak pernah dibicarakan') + '. Syarat itu sudah ada sejak awal, di kepala orang yang akan memakai hasilnya. Ia hanya belum sampai kepadamu.',
          'Pengemudi ojek melapor bahwa catatan penumpang terpotong di layar. Di balik laporan itu ada syarat: catatan harus terbaca utuh saat motor berhenti sebentar. Pengemudi menganggapnya begitu jelas sehingga tidak ada yang menyebutnya waktu fitur catatan dibuat.',
          'Dengan cara baca ini, alasan kembali berubah menjadi bahan. Kamu tidak lagi bertanya siapa yang salah. Kamu bertanya kalimat apa yang kurang.') },
      { id: 'sekali-banyak', title: 'Sekali kebetulan, berkali-kali pola', body:
        p('Satu kepulangan belum mengatakan banyak. Bisa saja kamu salah ketik, atau servernya sedang bermasalah saat dicoba. Yang bernilai adalah deretannya.') +
        table(['Pola kembalinya', 'Kemungkinan artinya'],
          ['Alasan sama, berulang', 'Perbaikannya menutup gejala, akar masalahnya tertinggal'],
          ['Alasan selalu berbeda', 'Bayangan hasil akhirnya belum pernah disamakan'],
          ['Pelapor selalu dari bagian yang sama', 'Ada kelompok yang tidak ikut ditanya di awal'],
          ['Kembali hanya setelah rilis besar', 'Bagian lama yang ikut tersentuh tidak dicoba ulang']) +
        p('Baris kedua paling sering disalahpahami. Tiga alasan yang berbeda tampak seperti tiga nasib buruk, sehingga masing-masing diperbaiki sendiri. Kalau dijajarkan, ketiganya menunjuk ke satu rapat yang tidak pernah terjadi.') },
      { id: 'kenapa', title: 'Kenapa syaratnya tidak muncul di depan', body:
        p('Orang pandai mengenali hasil yang salah dan kesulitan menyebutkan hasil yang benar secara lengkap. Kamu mungkin mengalaminya saat memesan makanan. Kamu lupa berkata “jangan terlalu asin”, lalu langsung tahu ada yang salah pada suapan pertama.',
          'Pengguna fiturmu juga begitu. Ketika ditanya “ada kebutuhan lain?”, mereka menjawab tidak. Mereka tidak menyembunyikan apa pun. Pengetahuan itu melekat pada pekerjaannya dan baru muncul ketika ada sesuatu yang bisa dipegang.') +
        iceberg('Fitur catatan untuk pengemudi', 'Bagian bawah hanya muncul bila seseorang memancingnya dengan contoh.', '“Penumpang bisa menulis catatan”',
          'Terbaca utuh tanpa menggulir', 'Muncul sebelum pengemudi berangkat', 'Tetap ada saat sinyal hilang', 'Perubahan catatan memberi tanda') },
      { id: 'penjahit', title: 'Contoh dari meja penjahit', body:
        p('Penjahit langganan punya kebiasaan yang menarik. Pada pesanan pertama, pelanggan sering kembali: lengan kepanjangan, kancing terlalu rapat, saku terlalu dalam. Setiap kali ada yang kembali, penjahit mencatat ukurannya di buku, di samping nama pelanggan itu.',
          'Pada pesanan ketiga, buku itu sudah berisi hal-hal yang tidak pernah disebut pelanggan di depan. “Suka longgar di bahu.” “Selalu membawa HP di saku kiri.” Pakaiannya pas karena keluhan lama tidak dibuang.',
          'Penjahit yang tidak mencatat akan memperbaiki lengan yang sama setiap tahun. Keterampilan tangannya bisa saja sama bagusnya. Yang membedakan adalah apa yang terjadi pada alasan setelah pakaiannya diperbaiki.') },
      { id: 'retak', title: 'Saat prinsip ini tidak pas', body:
        p('Tidak semua kepulangan membawa syarat. Tiga jenis ini perlu diperlakukan berbeda:') +
        ul(b('Kesalahan biasa.') + ' Syaratnya tertulis jelas dan kamu melewatkannya. Perbaiki, lalu cari cara agar pemeriksaannya otomatis.',
          b('Keinginan baru.') + ' Sekarang catatan sudah terbaca, pengemudi ingin catatan suara. Itu permintaan baru dengan ukuran sendiri.',
          b('Dunia yang berubah.') + ' Aturan atau layanan pihak lain berganti setelah rilis. Tidak ada percakapan awal yang bisa menebaknya.') +
        p('Memaksa ketiganya masuk ke daftar syarat akan membuat daftarnya gemuk dan tidak dibaca lagi. Uji cepatnya satu pertanyaan: kalau kalimat ini sudah ada di tiket sejak awal, apakah hasilnya akan berbeda? Bila tidak, jangan jadikan syarat.') },
      { id: 'pakai', title: 'Mengubah keluhan menjadi kalimat syarat', body:
        p('Kalimat keluhan berbicara tentang yang sudah terjadi. Kalimat syarat berbicara tentang yang harus benar lain kali, dan cukup jelas untuk dicoba.') +
        vs('Dari laporan ke syarat', 'Laporan', 'Syarat',
          ['Catatannya kepotong', 'Catatan terpanjang terbaca utuh di layar kecil'],
          ['Aku tidak tahu catatannya berubah', 'Perubahan memberi tanda yang terlihat'],
          ['Hilang waktu masuk basement', 'Catatan tersimpan saat tanpa sinyal']) +
        p('Tempelkan syarat itu pada fitur yang mirip berikutnya, misalnya instruksi untuk kurir. Di sanalah nilainya terasa: laporan lama dari satu fitur mencegah laporan baru di fitur lain yang bahkan belum dibuat.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w04-04-tiket-kembali-karena-ceroboh',
    title: 'Mitos: Tiket Kembali Karena Programmernya Ceroboh',
    excerpt: '“Lain kali lebih teliti” terdengar seperti solusi, padahal tidak menyebut teliti terhadap apa. Lihat apa yang hilang ketika orang disalahkan lebih dulu.',
    tags: ['Budaya tim', 'Kualitas'],
    lead: '“Lain kali tolong lebih teliti ya.” Semua mengangguk, tiket ditutup, rapat selesai. Coba tanyakan kepada orang yang ditegur: besok pagi, apa persisnya yang harus ia lakukan dengan cara berbeda?',
    sections: [
      { id: 'terasa-benar', title: 'Kenapa tuduhan ini terasa masuk akal', body:
        p('Setelah masalahnya terlihat, jalan menuju masalah itu tampak terang. Promo “beli dua gratis satu” di aplikasi kasir ternyata menghitung barang gratis sebagai penjualan. Begitu laporan harian warung tidak cocok, semua orang berkata, “Masa itu tidak dicek?”',
          'Kamu merasa kesalahan itu mudah dicegah karena kamu sekarang tahu harus melihat ke mana. Saat fitur dibuat, ada puluhan hal lain yang sama-sama mungkin salah, dan tidak satu pun menyala merah.',
          'Menyalahkan orang juga memberi penutup yang rapi. Ada nama, ada teguran, ada janji. Mencari syarat yang tidak pernah ditulis menghasilkan jawaban yang lebih kabur dan melibatkan lebih banyak orang, termasuk yang sedang menegur.',
          'Ada alasan yang lebih halus: kalau masalahnya hanya soal satu orang yang kurang hati-hati, yang lain boleh merasa aman. Mengakui bahwa syaratnya tidak pernah ditulis berarti mengakui bahwa siapa pun yang mengerjakan tiket itu bisa tersandung di tempat yang sama.') },
      { id: 'teliti', title: 'Teliti terhadap apa?', body:
        p('Ketelitian adalah kemampuan membandingkan hasil dengan sesuatu. Kasir bisa teliti menghitung uang karena ada angka yang harus dicocokkan. Tanpa pembandingnya, perintah untuk teliti hanya berarti “cemaslah lebih banyak”.') +
        chat('Dua pertanyaan, dua percakapan', 'Contoh percakapan setelah laporan harian warung meleset.',
          { who: 'Pimpinan tim', text: 'Kenapa barang gratis bisa masuk penjualan?' },
          { who: 'Programmer', text: 'Di tiket hanya tertulis “gratis satu”. Kukira stoknya saja yang berkurang.', me: true },
          { who: 'Pimpinan tim', text: 'Berarti kita belum pernah menulis bagaimana promo muncul di laporan.' }) +
        p('Kalimat ketiga adalah titik beloknya. Begitu diucapkan, pekerjaan berikutnya menjadi jelas: tulis cara setiap jenis promo muncul di laporan. Itu bisa dikerjakan siang ini juga. “Lebih teliti” tidak bisa.') },
      { id: 'biaya', title: 'Harga yang dibayar tim', body:
        receipt('Struk dari kalimat “lebih teliti ya”', 'Gambaran akibat yang sering muncul, dalam kata-kata.', 'masalah yang sama kembali',
          ['Syarat yang hilang', 'tetap hilang'],
          ['Laporan berikutnya', 'disampaikan diam-diam'],
          ['Programmer yang ditegur', 'minta kepastian untuk segalanya'],
          ['Orang yang tahu risikonya', 'memilih tidak bicara']) +
        p('Baris kedua dan keempat paling mahal. Ketika tiket yang kembali dianggap aib, orang mulai menghindari kata itu. Masalah diperbaiki lewat pesan pribadi, tanpa catatan. Papan tugasmu terlihat bersih, dan tidak ada yang bisa belajar darinya.',
          'Penguji juga ikut serba salah. Membuka kembali sebuah tiket terasa seperti melaporkan teman, jadi temuan kecil disimpan sendiri sampai menjadi besar.') },
      { id: 'ganti', title: 'Pertanyaan yang menggantikannya', body:
        p('Ganti “siapa yang kurang teliti?” dengan ' + b('“syarat apa yang baru kita ketahui setelah tiket ini kembali?”') + ' Pertanyaan ini masih menuntut tanggung jawab. Orang yang mengerjakan tetap memperbaiki fiturnya, dan ditambah satu tugas: meninggalkan kalimat yang bisa dipakai orang setelahnya.') +
        ol('Tulis kejadiannya tanpa nama: “Barang gratis tercatat sebagai penjualan.”',
          'Tulis syaratnya: “Barang gratis mengurangi stok dan bernilai nol di laporan.”',
          'Cari tempat lain yang mungkin melanggar syarat itu, misalnya bonus untuk pelanggan tetap.',
          'Putuskan siapa yang perlu ditanya lebih awal pada fitur semacam ini. Untuk promo, pemilik warung yang membaca laporan setiap malam.') +
        p('Seluruhnya bisa muat dalam sepuluh menit, dan hasilnya tetap berguna walaupun orang yang mengerjakan promo berikutnya adalah orang lain.') },
      { id: 'benar', title: 'Kapan mitos ini memang benar', body:
        p('Kecerobohan ada, dan pura-pura tidak melihatnya juga tidak adil bagi rekan yang rapi. Beberapa tanda membantu membedakannya:') +
        ul('Syaratnya tertulis jelas di tiket, dan hasilnya tidak pernah dibuka sebelum dinyatakan selesai.',
          'Pemeriksaan ditandai sudah dilakukan padahal belum.',
          'Kejadian yang sama berulang setelah penyebab dan caranya sudah dibahas bersama.') +
        p('Untuk keadaan seperti ini, bicaralah empat mata dan sebutkan perilakunya secara spesifik. “Tiket ini ditandai sudah dicoba, tetapi halamannya kosong saat kubuka” jauh lebih bisa ditindaklanjuti daripada cap ceroboh. Kadang di baliknya ada beban kerja yang tidak masuk akal, dan itu juga perlu diketahui.') },
      { id: 'mulai', title: 'Kalau kamu yang sedang ditegur', body:
        p('Kamu bisa membelokkan percakapan tanpa membela diri. Akui bagianmu, lalu tawarkan kalimatnya: “Betul, ini lolos dariku. Supaya tidak terulang, aku mau menambahkan syarat ini ke tiket promo. Ada jenis promo lain yang perlu dimasukkan?”',
          'Pertanyaan di ujungnya mengajak si penegur ikut mengisi. Begitu ia menyebut satu jenis promo yang belum terpikir olehmu, kalian berdua akan melihat hal yang sama: memang ada pengetahuan yang belum pernah berpindah.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w04-05-bedah-tiga-tiket-lama',
    title: 'Bedah Tiga Tiket Lama, Temukan Syarat yang Berulang',
    excerpt: 'Dua puluh menit, tiga tiket yang pernah dibuka lagi, dan satu tabel kecil. Hasilnya beberapa syarat yang lahir dari pengalaman timmu sendiri.',
    tags: ['Retrospektif', 'Requirement'],
    lead: 'Daftar praktik terbaik dari internet ditulis untuk tim yang tidak mengenal penggunamu. Papan tugasmu punya bahan yang lebih cocok, terkubur di riwayat tiket yang pernah dibuka lagi.',
    sections: [
      { id: 'siapkan', title: 'Yang kamu perlukan', body:
        p('Cukup akses ke papan tugas, satu lembar catatan, dan sekitar dua puluh menit. Kerjakan sendiri dulu. Membawa hasil yang sudah jadi ke tim lebih mudah daripada mengajak semua orang menggali bersama dari nol.',
          'Contoh di bawah memakai aplikasi pembayaran iuran sekolah. Orang tua membayar lewat HP, bagian tata usaha memantau dari komputer, dan wali kelas kadang ditanya soal tunggakan.') +
        fig('Alur latihannya', 'Empat langkah pendek. Yang dibawa pulang hanya kotak terakhir.',
          row(node('Pilih', '3 tiket'), arr(), node('Alasan', '1 kalimat'), arr(), node('Balik', 'jadi syarat'), arr(), node('Berulang?', 'simpan', true)),
          loop('Ulangi beberapa bulan sekali dengan tiket yang baru')) },
      { id: 'pilih', title: 'Langkah 1: pilih tiga tiket', body:
        p('Cari tiket yang pernah pindah dari Selesai ke Dikerjakan. Banyak alat papan tugas menyimpan riwayat perpindahan ini. Kalau punyamu tidak, cari komentar dengan kata “masih”, “lagi”, atau “ternyata”. Tiga kata itu jejak yang cukup andal.',
          'Pilih tiket yang berbeda fitur supaya polanya tidak hanya bercerita tentang satu halaman. Lewati tiket yang kembali karena gangguan server, sebab alasannya tidak menjelaskan apa-apa tentang fiturnya.',
          'Kalau kamu menemukan lebih dari tiga, dahulukan yang alasannya masih kamu ingat atau yang komentarnya lengkap. Tiket tanpa keterangan memaksa kamu menebak, dan syarat yang lahir dari tebakan mudah dibantah. Catat saja jumlah tiket yang tanpa keterangan itu; kalau banyak, kamu sudah menemukan kebiasaan lain yang perlu dibenahi.') },
      { id: 'tulis', title: 'Langkah 2 dan 3: alasan, lalu balik', body:
        p('Untuk setiap tiket, tulis satu kalimat tentang kenapa ia kembali. Pakai bahasa kejadian, tanpa istilah kode. “Cache tidak dibersihkan” menjelaskan penyebab teknis, sedangkan “orang tua melihat tagihan yang sudah dibayar” menjelaskan apa yang tidak boleh terjadi.',
          'Setelah itu, balik kalimatnya menjadi keadaan yang harus benar.') +
        table(['Tiket', 'Kenapa kembali', 'Syaratnya'],
          ['Bayar iuran', 'Setelah membayar, layar masih menulis “belum lunas”', 'Status baru tampil di layar segera setelah pembayaran diterima'],
          ['Cicilan uang gedung', 'Tata usaha tidak tahu ada yang mencicil lewat aplikasi', 'Tata usaha melihat setiap pembayaran beserta caranya'],
          ['Ubah nomor HP wali', 'Nomor berganti, tetapi layar tetap menampilkan nomor lama', 'Data yang baru disimpan langsung terlihat di halaman yang sama']) +
        p('Uji setiap syarat dengan pertanyaan: bisakah orang lain mencobanya dan menjawab ya atau tidak? “Tampilannya jelas” gagal. “Status baru tampil segera setelah pembayaran diterima” lolos, terutama kalau kamu menambahkan batas wajar untuk kata segera.') },
      { id: 'pola', title: 'Langkah 4: cari yang muncul dua kali', body:
        p('Baca kolom ketiga dari atas ke bawah. Baris pertama dan ketiga membicarakan hal yang sama walaupun fiturnya berbeda: ' + b('orang menyimpan sesuatu, lalu layar tidak mengakuinya') + '. Itu syarat yang layak dibawa ke tiket mana pun yang punya tombol simpan atau bayar.',
          'Baris kedua baru muncul sekali. Jangan dibuang. Simpan di catatan, dan lihat apakah ia muncul lagi pada latihan berikutnya. Kalau tiga tiket belum memperlihatkan pengulangan, tambah dua lagi. Bila tetap tidak ada, ambil syarat yang akibatnya paling menyakitkan bagi pengguna.') },
      { id: 'pakai', title: 'Tempelkan pada pekerjaan yang nyata', body:
        p('Syarat yang tinggal di catatanmu tidak mencegah apa pun. Buka satu tiket yang akan kamu kerjakan besok dan tulis syarat berulang tadi di bagian atasnya. Lalu jalankan daftar ini sebelum menutup latihan:') +
        checks('Hasil bedah tiketmu',
          'Tiga tiket dari fitur yang berbeda sudah kubaca riwayatnya',
          'Setiap alasan ditulis sebagai kejadian, tanpa nama orang',
          'Setiap syarat bisa dijawab ya atau tidak oleh orang lain',
          'Ada satu syarat berulang yang kupilih',
          'Syarat itu sudah tertulis di satu tiket yang akan datang') +
        p('Kalau mau membawanya ke tim, bawa tabelnya sekalian. Orang lebih mudah menerima syarat baru ketika melihat tiga kejadian yang melahirkannya.') },
      { id: 'hati', title: 'Jebakan kecil dalam latihan ini', body:
        ul('Memilih tiket milik satu orang saja. Latihan ini akan terbaca sebagai pengadilan. Mulailah dari tiketmu sendiri.',
          'Mengumpulkan terlalu banyak syarat. Satu yang dipakai besok lebih berharga daripada sepuluh yang disimpan.',
          'Menulis syarat terlalu sempit. “Status iuran bulan Juli tampil” hanya berguna sekali. Naikkan sedikit supaya berlaku untuk fitur sejenis.') +
        p('Tim yang baru berdiri mungkin belum punya tiket yang kembali. Pakailah pesan keluhan pengguna atau pertanyaan yang sering masuk ke admin. Bahannya sama: orang yang memberi tahu bahwa ada sesuatu yang belum selesai bagi mereka.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w04-06-fitur-yang-paling-sering-pulang',
    title: 'Fitur Mana yang Paling Sering Pulang ke Mejamu?',
    excerpt: 'Hampir setiap tim punya satu fitur langganan yang tidak pernah benar-benar selesai. Lima pertanyaan ini membantumu membaca kenapa ia terus kembali.',
    tags: ['Refleksi diri', 'Kualitas'],
    lead: 'Ada fitur yang namanya saja sudah membuatmu menghela napas. Kamu hafal letak filenya, hafal siapa yang akan melapor, dan setiap perbaikan terasa seperti menutup ember bocor dengan jari.',
    sections: [
      { id: 'pilih', title: 'Sebut namanya dulu', body:
        p('Ambil satu fitur saja. Pilih yang pertama kali muncul di kepalamu saat membaca kalimat pembuka tadi, karena ingatan yang datang cepat biasanya membawa alasan yang kuat.',
          'Sebagai pembanding, bayangkan jadwal kelas di aplikasi pusat kebugaran. Anggota memesan tempat, pelatih melihat daftar hadir, admin mengganti jadwal saat pelatih berhalangan. Fitur itu sudah dinyatakan selesai entah berapa kali. Jawab pertanyaan berikut untuk fiturmu sendiri, tertulis, masing-masing satu atau dua kalimat.') },
      { id: 'pertanyaan', title: 'Lima pertanyaan untuk fitur itu', body:
        ol(b('Berapa kali ia kembali, dan apakah alasannya sama?') + ' Kalau kamu tidak ingat jumlahnya, itu pun sebuah jawaban: kepulangannya tidak pernah dicatat.',
          b('Siapa yang biasanya memberi tahu?') + ' Pengguna, admin, atasan, atau kamu sendiri yang menemukannya?',
          b('Alasan mana yang paling tidak kamu duga?') + ' Pilih yang membuatmu berkata “oh, ada yang memakainya seperti itu?”',
          b('Apa yang kamu ubah selain kodenya?') + ' Mungkin tiketnya, cara mengujinya, atau orang yang diajak bicara. Boleh jadi tidak ada.',
          b('Kalau ia berhenti kembali, apa penyebabnya?') + ' Benar-benar beres, atau orang sudah menyerah melapor?') +
        p('Pertanyaan terakhir perlu dijawab pelan-pelan. Sepi laporan bisa berarti pengguna puas. Bisa juga berarti admin pusat kebugaran sudah kembali memakai grup percakapan untuk mengatur kelas.',
          'Kalau kamu ragu memilih jawaban untuk salah satu nomor, tulis keraguannya. Misalnya, “kukira admin, tetapi mungkin pelatih yang menitip pesan lewat admin.” Keraguan seperti itu sering menunjuk ke orang yang belum pernah kamu ajak bicara secara langsung.') },
      { id: 'membaca', title: 'Apa arti jawabanmu', body:
        table(['Kalau jawabanmu…', 'Kemungkinan besar…'],
          ['Alasannya sama terus', 'Kamu menambal di tempat gejalanya muncul. Cari satu lapis lebih dalam.'],
          ['Alasannya selalu baru', 'Fitur ini dipakai lebih banyak peran daripada yang kamu bayangkan.'],
          ['Pelapornya selalu admin', 'Admin menanggung bagian yang belum kamu kerjakan.'],
          ['Tidak ada yang berubah selain kode', 'Pengetahuan dari setiap laporan ikut hilang saat tiket ditutup.'],
          ['Tidak tahu kenapa laporannya berhenti', 'Kamu perlu bertanya kepada satu pemakai, minggu ini.']) +
        p('Tabel ini memberi dugaan, belum putusan. Gunanya untuk memilih ke mana kamu melihat lebih dulu.') },
      { id: 'putaran', title: 'Gambar putarannya', body:
        p('Fitur langganan biasanya bertahan karena ada putaran yang tidak pernah diputus. Bentuknya kira-kira seperti ini:') +
        cycle('Putaran fitur yang terus kembali', 'Setiap putaran terasa produktif, karena selalu ada yang diperbaiki.', 'Lagi',
          ['Laporan masuk.', 'Disampaikan sebagai satu gejala.'],
          ['Ditambal cepat.', 'Tujuannya menutup tiket hari itu.'],
          ['Ditutup tanpa catatan.', 'Alasannya hilang bersama tiket.'],
          ['Peran lain memakainya.', 'Kebutuhan berikutnya muncul.']) +
        p('Tandai di bagian mana kamu paling mungkin memutusnya. Banyak orang menunjuk langkah kedua dan ingin menulis ulang seluruh kodenya. Langkah ketiga sering lebih mudah dan lebih murah: satu kalimat alasan sebelum tiket ditutup.') },
      { id: 'jujur', title: 'Bagian yang mungkin kurang nyaman', body:
        p('Lihat lagi jawabanmu untuk pertanyaan ketiga. Alasan yang mengejutkan itu, apakah benar-benar tidak bisa diketahui sebelumnya? Atau ada seseorang yang pernah menyebutnya, dan waktu itu kamu menganggapnya kasus langka?',
          'Tidak ada yang perlu dihukum di sini. Kamu hanya sedang mencari sumber informasi yang selama ini kamu lewatkan. Kalau admin sudah dua kali menyebut pelatih pengganti dan kamu baru mendengarnya pada laporan kelima, berarti kamu sudah menemukan siapa yang perlu dihubungi lebih awal.',
          'Ada juga kemungkinan yang meringankan: fitur itu memang berada di tempat yang ramai. Jadwal, harga, dan hak akses disentuh banyak pihak, jadi wajar bila lebih sering berubah. Beri ruang lebih dalam rencanamu, dan jangan berharap ia setenang halaman profil.',
          'Bedakan ramai dengan bocor. Fitur yang ramai kembali membawa permintaan baru yang masuk akal. Fitur yang bocor kembali membawa hal yang sudah pernah kamu perbaiki. Yang pertama butuh jatah waktu, yang kedua butuh dibongkar sebentar.') },
      { id: 'langkah', title: 'Satu langkah setelah ini', body:
        p('Pilih satu saja, sesuai yang kamu temukan:') +
        ul('Alasannya berulang: buka laporan pertama dan terakhir berdampingan, lalu cari penyebab yang menjelaskan keduanya.',
          'Alasannya selalu baru: tulis semua peran yang menyentuh fitur itu, lalu tanyai peran yang belum pernah kamu ajak bicara.',
          'Laporannya berhenti tanpa sebab jelas: tanyakan kepada satu pemakai, “Sekarang kamu mengurusnya lewat mana?”') +
        p('Lakukan sebelum fitur itu pulang lagi. Percakapan tentang fitur bermasalah terasa jauh lebih ringan pada hari ketika tidak ada yang sedang marah.') },
    ],
  },
];
