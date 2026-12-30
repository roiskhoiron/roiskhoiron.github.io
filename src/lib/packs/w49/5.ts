import { p, ul, ol, b, pre, quote, table, vs, checks, story, fig, node, arr, ask, row, quad, range, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w49-25-membedakan-lelah-dan-tidak-cocok',
    title: 'Membedakan Lelah dan Tidak Cocok, Pelan-Pelan',
    excerpt: 'Keduanya berbunyi “aku ingin berhenti”. Catatan dua kolom membantu melihat apa yang sebenarnya memberatkan, sebelum kamu mengubah hal yang keliru.',
    tags: ['Kelelahan', 'Karier'],
    lead: 'Halaman kiri penuh sampai ke pinggir. Halaman kanan hanya berisi satu kalimat dari hari Rabu: “Lupa makan siang karena asyik.”',
    sections: [
      { id: 'dua', title: 'Dua kolom, tiga pekan', body:
        p('Caranya sederhana. Setiap pulang kerja kamu menulis satu hal yang membuat berat di kiri, dan satu yang masih menyenangkan di kanan. Kolom kiri cepat terisi: lembur, janji yang terlalu cepat diucapkan, pesan kantor jam sepuluh malam. Kolom kanan lebih sepi.',
          'Godaannya adalah menghitung baris. Kiri lima belas, kanan empat, berarti selesai sudah. Tahan dulu. Yang menjawab pertanyaanmu adalah isinya. Lima belas baris tentang satu grup obrolan yang berisik bercerita lain dengan lima belas baris tentang pekerjaan yang tidak lagi kamu pedulikan, walaupun panjangnya sama persis di atas kertas.') },
      { id: 'baca', title: 'Membaca isinya, baris demi baris', body:
        p('Misalkan kamu mengerjakan aplikasi untuk terminal bus. Setelah tiga pekan, sebagian catatanmu berbunyi begini.') +
        table(['Yang berat', 'Tentang apa?'],
          ['Membuka laptop lagi sehabis makan malam', 'Keadaan di sekitar pekerjaan'],
          ['Menjanjikan tiket selesai besok, padahal ragu', 'Keadaan, dan kebiasaan yang bisa dilatih'],
          ['Tiga rapat berturut-turut, kerja baru mulai sore', 'Keadaan'],
          ['Menulis laporan mingguan', 'Pekerjaannya']) +
        table(['Yang masih menyenangkan', 'Tentang apa?'],
          ['Membantu petugas terminal sampai lupa makan', 'Pekerjaannya'],
          ['Menemukan kenapa jadwal hari Jumat hilang', 'Pekerjaannya'],
          ['Bercanda dengan penguji di pantri', 'Orangnya']) +
        p('Pada contoh ini polanya terlihat. Hampir semua yang berat adalah keadaan, sedangkan yang menyenangkan justru pekerjaannya. Orang dengan catatan seperti ini mungkin sedang sangat lelah di pekerjaan yang masih ia sukai.') },
      { id: 'tafsir', title: 'Tiga pola yang sering muncul', body:
        vs('Dari pola ke percobaan', 'Yang terlihat', 'Yang masuk akal dicoba',
          ['Yang berat kebanyakan keadaan', 'Ubah satu keadaan, lihat lagi sebulan kemudian'],
          ['Pekerjaannya sendiri terasa hambar, juga setelah istirahat', 'Mulai melihat peran atau bidang lain'],
          ['Yang berat adalah perlakuan seseorang', 'Cari bantuan, jangan diselesaikan dengan jadwal tidur'],
          ['Semuanya berat, termasuk di luar kantor', 'Bicara dengan tenaga profesional']) +
        p('Pola bisa bercampur. Kamu boleh lelah dan tidak cocok sekaligus. Kalau begitu, kurangi lelahnya lebih dulu kalau keadaan mengizinkan, sebab orang yang kehabisan tenaga sulit menilai apa pun dengan adil. Makanan kesukaan pun terasa hambar ketika kamu demam.') },
      { id: 'coba', title: 'Mencoba sesuatu, dan harganya', body:
        p('Misalkan kamu memilih tiga perubahan: satu tiket dipindahkan, laptop ditutup setelah makan malam, cuti dua hari. Kedengarannya mudah. Kenyataannya ada ongkos yang perlu kamu tahu sebelum memulai.') +
        receipt('Harga menurunkan beban', 'Contoh. Milikmu bisa lebih murah, bisa juga lebih mahal.', 'Terasa, dan bisa dibayar',
          ['Fitur yang dilepas', 'Nama orang lain di catatan rilis'], ['Bicara dengan atasan', 'Satu pertanyaan yang tidak enak'], ['Kursus yang dibatalkan', 'Uangnya hangus'], ['Malam tanpa laptop', 'Cemas di beberapa hari pertama']) +
        p('“Kamu masih sanggup?” mungkin akan ditanyakan. Jawab dengan rencana: “Sanggup untuk dua tiket ini sampai akhir bulan. Yang ketiga akan membuat semuanya terlambat.”') },
      { id: 'isi', title: 'Supaya catatannya jujur', body:
        p('Kolom yang diisi asal-asalan akan memberi jawaban asal-asalan juga. Tiga hal kecil menjaganya tetap berguna.',
          b('Tulis kejadian, baru perasaan.') + ' “Kesal” tidak memberi tahu apa-apa tiga pekan kemudian. “Kesal karena tugasku diubah tanpa kabar” menunjuk ke sesuatu.',
          b('Jangan menyensor kolom kanan.') + ' Orang yang sedang ingin pergi kadang malu mengakui bahwa hari itu ia sempat menikmati pekerjaannya, seolah pengakuan itu melemahkan alasannya. Tulis saja. Kamu tidak sedang menyusun pembelaan di depan hakim.',
          b('Jangan memaksakan kolom kanan.') + ' Arah sebaliknya sama kelirunya. Kalau hari itu memang tidak ada yang menyenangkan, garis kosong lebih jujur daripada “untung masih punya pekerjaan” yang ditulis sambil menahan napas.') +
        p('Catatan ini hanya untukmu. Tidak ada orang yang perlu diyakinkan olehnya, jadi ia boleh berisi hal yang saling bertentangan dalam satu hari yang sama.') },
      { id: 'hasil', title: 'Hasilnya jarang berupa jawaban bulat', body:
        p('Sebulan kemudian, Minggu malam mungkin masih agak berat. Tetapi kolom pencarianmu dipakai untuk mencari resep. Itu kabar yang layak dicatat, meski belum menentukan apakah kamu akan bertahan setahun lagi.',
          'Kamu boleh berada di tengah tanpa keputusan untuk sementara. Bedanya dengan sebelumnya, sekarang kamu tahu apa yang sedang kamu amati. Tulis tanggal untuk membuka catatan itu lagi, supaya “sementara” tidak diam-diam menjadi setahun.') },
      { id: 'batas', title: 'Kapan catatan ini tidak perlu ditunggu', body:
        p('Tiga pekan adalah saran untuk keadaan yang masih tertahankan. Kalau kamu diperlakukan buruk, merasa tidak aman, atau hampir tidak bisa menjalani hari, cari bantuan sekarang dan biarkan kolomnya kosong. Catatan ini juga tidak bisa menggantikan pemeriksaan. Tubuh yang lelah terus-menerus kadang punya sebab yang perlu dilihat dokter.',
          'Kalau keadaanmu masih memberi waktu, tarik satu garis dari atas ke bawah di halaman kosong malam ini. Isi satu baris di kiri. Lalu cari dengan sabar satu baris untuk kanan, sekecil teh yang rasanya pas.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w49-26-hampir-menutup-buku-catatan',
    title: 'Kolom Kiri Penuh, dan Kamu Hampir Menutup Bukunya',
    excerpt: 'Setelah tiga pekan mencatat, sisi beratnya jauh lebih panjang. Sebelum menganggapnya sebagai jawaban, luangkan sepuluh menit untuk membacanya ulang.',
    tags: ['Refleksi', 'Kelelahan'],
    lead: 'Jarimu sudah di sampul belakang. “Ya sudah, jelas,” gumammu, sambil menatap kolom kiri yang tumpah sampai ke pinggir kertas.',
    sections: [
      { id: 'momen', title: 'Kesimpulan yang datang bersama panjangnya', body:
        p('Kamu bekerja di aplikasi peminjaman mobil. Tiga pekan ini kamu patuh mencatat, bahkan pada hari hujan. Sekarang hasilnya di depan mata. Yang memberatkan ada sembilan belas baris. Yang menyenangkan ada lima, dan satu di antaranya “AC nyala”.',
          'Secara visual, perkaranya selesai. Kolom yang satu berat, yang lain nyaris kosong. Mungkin ada rasa lega karena akhirnya punya bukti, dan ada sedih yang datang sesudahnya. Keduanya boleh tinggal. Bagaimanapun, kamu sudah tiga pekan memperhatikan dirimu sendiri dengan sabar, sesuatu yang mungkin lama tidak sempat kamu lakukan. Sayang kalau hasilnya hanya dibaca dari kejauhan.') },
      { id: 'kenapa', title: 'Kenapa kolom kiri hampir selalu lebih panjang', body:
        p('Hal yang mengganggu lebih mudah diingat pada jam pulang. Ia masih menempel. Hal yang berjalan lancar justru lewat tanpa meninggalkan bekas, karena memang tidak menuntut perhatian. Tidak ada yang menulis “hari ini semua tombol bekerja”.',
          'Waktu mencatat ikut berpengaruh. Kalau kamu selalu mengisi buku itu dalam keadaan lapar di dalam angkutan yang penuh, kolom kirinya mendapat keuntungan yang tidak adil. Panjang kolom menunjukkan ada yang berat. Ia belum menunjukkan apa.') },
      { id: 'tanda', title: 'Tanda kamu sedang menghitung, belum membaca', body:
        ul('Kamu tahu jumlah barisnya, tetapi tidak bisa menyebut tiga isinya.',
          'Beberapa baris menceritakan kejadian yang sama dengan kata berbeda.',
          'Kamu melewati kolom kanan dengan kalimat “ah, itu cuma…”.',
          'Kesimpulannya sudah ada sebelum bukunya dibuka.') +
        p('Butir terakhir manusiawi sekali. Kadang kita mencatat untuk mencari izin. Kalau itu yang terjadi, tidak apa-apa mengakuinya. Keinginan yang sudah sekuat itu juga keterangan.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum buku ditutup', body:
        story('Membaca ulang dengan pulpen', 'Contoh dari catatan sembilan belas baris tadi.',
          { at: 'Menit 0–2', title: 'Gabungkan yang kembar', text: '“Pesan malam”, “HP bunyi jam 10”, dan “ditanya hari Minggu” adalah satu hal. Sembilan belas menjadi delapan.', tag: 'lebih pendek' },
          { at: 'Menit 2–5', title: 'Tandai jenisnya', text: 'P untuk pekerjaannya, K untuk keadaan, O untuk orang, L untuk luar kantor.' },
          { at: 'Menit 5–7', title: 'Baca kolom kanan pelan-pelan', text: '“Pelanggan bilang fotonya sekarang jelas.” Kamu berhenti lebih lama di baris itu.', mood: 'up' },
          { at: 'Menit 7–9', title: 'Tulis satu kalimat', text: '“Yang paling berat: tidak pernah benar-benar selesai bekerja.”' },
          { at: 'Menit 10', title: 'Tutup bukunya', text: 'Sekarang boleh.', mood: 'up' }) },
      { id: 'terbaca', title: 'Apa yang mungkin kamu temukan', body:
        p('Delapan baris yang tersisa itu lebih mudah dihadapi daripada sembilan belas. Pada contoh ini, lima bertanda K, satu P, satu O, satu L. Artinya sebagian besar beban berasal dari jam kerja yang bocor ke malam dan akhir pekan.') +
        fig('Satu kalimat berat, diurai', 'Hasil akhirnya sebuah permintaan yang bisa diucapkan.',
          row(node('Sebelum', '“Aku nggak cocok kerja di sini”'), arr('dibaca ulang'), node('Sesudah', '“Aku tidak pernah selesai bekerja”', true), arr(), node('Permintaan', '“Boleh pesan malam dijawab besok pagi?”'))) +
        p('Hasilnya bisa saja berlawanan. Mungkin kebanyakan bertanda P: menulis kode terasa hambar, memeriksanya hambar, merilisnya pun hambar, padahal jam kerjamu wajar. Itu keterangan yang sama berharganya, dan mengarah ke percakapan yang berbeda.') },
      { id: 'ulang', title: 'Kalimat ringkas yang masih bisa dipertajam', body:
        p('Kalimat pada menit kesembilan sering keluar terlalu besar. “Semuanya kacau” atau “kantornya memang begitu” terasa benar, tetapi tidak bisa diapa-apakan. Coba tanyakan sekali lagi: kacau di bagian mana, pada jam berapa, melibatkan siapa?') +
        vs('Mengecilkan sampai bisa dipegang', 'Terlalu besar', 'Bisa ditindaklanjuti',
          ['“Semuanya kacau”', '“Prioritas berubah setelah aku mulai mengerjakan”'],
          ['“Aku memang lemah”', '“Tiga malam ini aku tidur kurang dari lima jam”'],
          ['“Kantornya begitu”', '“Tidak ada yang menggantikan saat aku libur”']) +
        p('Sisi kanan tidak membuat masalahnya lebih ringan. Ia membuat masalahnya punya pegangan. Kalau setelah dipertajam ternyata pegangannya ada di tangan orang lain, kamu tahu siapa yang perlu diajak bicara. Kalau tidak seorang pun mau memegangnya selama berbulan-bulan, itu pun jawaban, dan kamu mendapatkannya dari pembacaan yang tenang.') },
      { id: 'bawa', title: 'Jangan tafsirkan sendirian', body:
        p('Catatan pribadi punya satu kelemahan: penulis dan pembacanya orang yang sama. Tunjukkan ringkasannya kepada satu orang yang kamu percaya. Tidak perlu seluruh bukunya, cukup kalimat dari menit kesembilan dan tanda terbanyak. Tanyakan, “Menurutmu ini masuk akal?”',
          'Kalau ketika membaca ulang kamu menemukan banyak baris O tentang orang yang sama, atau baris yang membuat dadamu sesak, jangan paksakan sampai menit kesepuluh. Bawa bagian itu ke orang tepercaya atau ke tenaga profesional.',
          'Dan kalau sampai akhir kolom kananmu tetap hanya berisi AC, tulis itu dengan jujur juga. Kamu sudah tahu lebih banyak daripada tiga pekan lalu, dan tidak ada keputusan yang harus diambil malam ini. Simpan bukunya di laci yang mudah dibuka. Besok atau pekan depan, kamu bisa membacanya sekali lagi.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w49-27-dua-sebab-satu-kalimat',
    title: 'Dua Sebab di Balik Satu Kalimat “Aku Ingin Berhenti”',
    excerpt: 'Lelah dan tidak cocok terdengar sama dari dalam. Petunjuknya ada pada apa yang memberatkan dan apa yang terjadi setelah kamu cukup istirahat.',
    tags: ['Karier', 'Kesadaran diri'],
    lead: 'Sepatu yang menyakitkan bisa berarti dua hal. Kamu sudah berjalan terlalu jauh, atau ukurannya memang salah.',
    sections: [
      { id: 'sepatu', title: 'Keluhannya sama, sebabnya berbeda', body:
        p('Pada sore hari, kedua sepatu itu terasa identik. Tumitmu perih dan kamu ingin melepasnya. Bedanya baru tampak esok pagi. Kalau semalam kakimu beristirahat dan sepatunya nyaman lagi, jaraknya yang kelewatan. Kalau baru dipakai lima menit sudah menjepit, ukurannya yang perlu diganti.',
          'Prinsipnya untuk pekerjaan mirip: ' + b('lihat apa yang memberatkan, lalu lihat apa yang tersisa setelah kamu cukup istirahat') + '. Dari dalam, kalimatnya selalu berbunyi “aku ingin berhenti”. Kalimat itu tidak menyertakan alasannya.') },
      { id: 'petunjuk', title: 'Petunjuk untuk membedakan', body:
        table(['Perhatikan', 'Condong ke lelah', 'Condong ke tidak cocok'],
          ['Yang kamu keluhkan', 'Jam, jumlah, janji, tidur', 'Isi pekerjaannya sendiri'],
          ['Setelah libur beberapa hari', 'Rasa ingin tahu muncul lagi', 'Tetap hambar'],
          ['Saat mengobrol soal pekerjaan', 'Masih bersemangat, lalu ingat tumpukannya', 'Ingin ganti topik'],
          ['Yang kamu bayangkan saat pergi', 'Tidur sepekan', 'Mengerjakan hal yang lain sama sekali'],
          ['Hal yang masih asyik', 'Ada, hanya jarang sempat', 'Sulit diingat, juga dari bulan-bulan longgar']) +
        p('Tidak ada baris yang menentukan sendirian. Baca semuanya sebagai penunjuk arah angin saja, ya. Kalau empat dari lima condong ke sisi yang sama, dugaanmu cukup kuat untuk dicoba. Kalau terbagi rata, perhatikan dulu beberapa pekan lagi sebelum menamainya.') },
      { id: 'kenapa', title: 'Kenapa penting tidak tertukar', body:
        p('Kalau kelelahan dianggap ketidakcocokan, kamu bisa pindah ke tempat baru membawa pola yang sama: mudah berjanji, sulit menolak, bekerja sampai larut. Tiga bulan pertama terasa segar. Setelah itu tubuhmu mengenali jadwalnya.',
          'Kalau ketidakcocokan dianggap kelelahan, kamu akan beristirahat berkali-kali dan heran kenapa tidak pernah pulih. Setiap cuti menjadi bukti bahwa kamu kurang bersyukur, padahal yang kamu butuhkan adalah arah lain.') +
        quad('Empat kemungkinan', 'Kotak yang ditandai sering tertukar dengan tidak cocok.', ['Tenaga habis', 'Tenaga cukup'], ['Pekerjaan masih menarik', 'Pekerjaan hambar'],
          [['Lelah', 'Ubah beban dan jam lebih dulu.'], ['Baik-baik saja', 'Hari buruk tetap boleh datang.'], ['Belum bisa dinilai', 'Pulihkan tenaga, lalu lihat lagi.'], ['Mungkin tidak cocok', 'Waktunya melihat jalan lain.']], 0) },
      { id: 'dapur', title: 'Contoh di dapur katering', body:
        p('Seorang juru masak katering merasa ingin berhenti memasak. Setelah musim pernikahan lewat dan pesanan kembali normal, ia mendapati dirinya mencoba bumbu baru pada hari libur. Ia mencintai dapurnya. Yang nyaris menghabisinya adalah empat acara dalam satu akhir pekan.',
          'Rekannya melewati musim yang sama dan juga beristirahat. Pada bulan yang sepi ia tetap menghindari kompor, dan yang membuatnya berbinar justru menyusun jadwal kiriman. Ia lalu pindah mengurus logistik di perusahaan yang sama. Keduanya memulai dari kalimat “aku capek masak”, dan keduanya tidak gagal.') },
      { id: 'uji', title: 'Percobaan kecil yang memberi petunjuk', body:
        p('Daripada menebak dari kursi, ubah satu hal dan perhatikan tanggapan tubuhmu. Pilih yang paling mudah dibatalkan.') +
        ol(b('Kurangi beban, isi tetap.') + ' Selama dua pekan, minta satu tugas dipindahkan. Kalau rasa ingin tahumu muncul kembali, lelah adalah dugaan yang kuat.',
          b('Ganti isi, beban tetap.') + ' Tukar satu tugas dengan jenis lain: menguji, menulis panduan, menemani pengguna. Kalau tiba-tiba waktu terasa cepat, mungkin yang kurang pas adalah peranmu, sedangkan bidangnya masih cocok.',
          b('Ganti suasana.') + ' Kerjakan hal yang sama bersama rekan lain. Kalau bedanya besar, barangkali yang memberatkan adalah kesepian atau hubungan dengan seseorang.') +
        p('Lakukan satu per satu. Kalau ketiganya diubah bersamaan, kamu mungkin merasa lebih baik tanpa tahu karena apa, dan pengetahuan itulah yang nanti kamu perlukan ketika beratnya datang lagi.') },
      { id: 'batas', title: 'Di mana pembedaan ini kurang membantu', body:
        ul(b('Tidak semua orang bisa istirahat dulu.') + ' Cuti yang habis, tanggungan, atau kontrak bisa membuat pengujian “setelah cukup istirahat” sulit dilakukan. Pakai jeda sekecil apa pun yang ada, seperti satu hari Minggu tanpa layar.',
          b('Ada sebab ketiga.') + ' Diperlakukan buruk, dilecehkan, atau dibayar tidak semestinya bukan soal lelah atau cocok. Itu masalah yang perlu dibantu pihak lain.',
          b('Rasa hambar yang meluas.') + ' Kalau hampir semua hal kehilangan rasanya, termasuk hobi dan orang-orang yang kamu sayangi, jangan simpulkan soal karier dulu. Bicarakan dengan psikolog atau dokter.',
          b('Kecocokan bisa berubah.') + ' Pekerjaan yang pas tiga tahun lalu boleh tidak pas lagi sekarang, tanpa ada yang salah.') },
      { id: 'pakai', title: 'Satu cara memakainya hari ini', body:
        p('Lengkapi kalimat ini dengan jujur: “Kalau semua yang membuatku lembur hilang besok, aku akan … .” Kalau isinya “akhirnya bisa mengerjakan bagian yang kusuka”, kamu punya petunjuk pertama. Kalau isinya “tetap ingin pergi”, itu juga petunjuk pertama.',
          'Tuliskan tanggalnya dan ulangi beberapa pekan lagi. Jawaban yang sama pada hari yang baik dan hari yang buruk lebih layak dipercaya daripada satu jawaban pada malam yang melelahkan.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w49-28-mitos-cuti-dua-hari-pasti-beres',
    title: 'Mitos: Cuti Dua Hari Pasti Bikin Semuanya Beres',
    excerpt: 'Cuti menolong tubuh, tetapi tumpukan yang sama menunggu di hari ketiga. Agar istirahat lebih awet, ada satu hal yang perlu ikut berubah sebelum kamu kembali.',
    tags: ['Istirahat', 'Beban kerja'],
    lead: 'Hari pertama kembali, pukul sembilan pagi. Ada 146 pesan, dan rasa segar dari pantai kemarin menguap sebelum kopinya selesai diseduh.',
    sections: [
      { id: 'masuk', title: 'Kenapa kita percaya pada dua hari itu', body:
        p('Cuti memang terasa manjur. Sore pertama kamu tidur tanpa memasang alarm. Hari kedua kamu tertawa pada hal yang biasanya lewat begitu saja. Wajar kalau kamu menyimpulkan bahwa obatnya sudah ketemu.',
          'Kantor pun menyukai gagasan ini. “Ambil cuti saja dulu” terdengar peduli, mudah disetujui, dan tidak menuntut siapa pun mengubah pembagian kerja.') },
      { id: 'ember', title: 'Yang tidak ikut beristirahat', body:
        p('Selama kamu pergi, sumber bebannya tetap bekerja. Tiket yang sama masih atas namamu. Janji yang sama masih jatuh tempo. Bila tidak ada yang menggantikan, dua hari istirahat hanya memindahkan pekerjaan dua hari itu ke pekan berikutnya.') +
        range('Pekan sebelum, saat, dan sesudah cuti', 'Angka contoh untuk pekerjaan yang tidak dipindahkan ke siapa pun.', 'jam sehari', 14,
          { name: 'Sebelum cuti', from: 9, to: 11, note: 'mengejar supaya bisa pergi' },
          { name: 'Saat cuti', from: 0, to: 1, note: 'mengintip pesan' },
          { name: 'Sesudah cuti', from: 10, to: 12, note: 'melunasi yang tertinggal' }) +
        p('Kalau polanya begini, cuti berubah menjadi pinjaman. Kamu membayarnya sebelum berangkat, lalu membayarnya lagi setelah pulang.') },
      { id: 'harga', title: 'Akibat kalau mitos ini dipercaya', body:
        p('Saat rasa berat kembali pada hari ketiga, orang jarang menyalahkan tumpukannya. Mereka menyalahkan diri: “Sudah dikasih cuti kok masih begini.” Rasa bersalah lalu menjadi beban tambahan, dan meminta istirahat berikutnya terasa makin tidak pantas.',
          'Atasan pun bisa salah membaca. Dari sisinya, masalahmu sudah ditangani. Kalau kamu tidak menjelaskan apa yang belum berubah, ia mungkin sungguh mengira semuanya sudah selesai.') },
      { id: 'ubah', title: 'Satu hal yang ikut berubah', body:
        p('Istirahat lebih awet kalau ada satu keadaan yang berbeda ketika kamu kembali. Cukup satu, asal nyata.') +
        table(['Yang memberatkan', 'Perubahan sekecil ini', 'Dibicarakan dengan'],
          ['Terlalu banyak tugas berjalan', 'Satu tugas dipindah atau ditunda bertanggal', 'Atasan'],
          ['Janji yang mustahil', 'Satu tenggat ditinjau ulang', 'Yang menerima janji'],
          ['Pesan sepanjang malam', 'Pesan setelah jam tertentu dijawab besok', 'Tim'],
          ['Hanya kamu yang bisa', 'Satu orang belajar bagian itu', 'Rekan dan atasan']) +
        p('Bicarakan sebelum cutinya habis, kalau bisa sebelum cutinya dimulai. Pada hari pertama kembali, kepalamu akan sibuk dengan 146 pesan, dan percakapan itu akan tertunda lagi.') },
      { id: 'kalimat', title: 'Cara mengatakannya', body:
        quote('“Cutinya menolong, terima kasih. Supaya bulan depan tidak kembali ke titik yang sama, aku perlu satu hal berubah: laporan harian dipindah atau dijadikan mingguan. Mana yang lebih mungkin?”') +
        p('Kalimat ini mengakui bahwa istirahatnya bermanfaat, menyebut satu perubahan, dan memberi dua pilihan. Orang lebih mudah menyetujui pilihan daripada keluhan. Kalau jawabannya “nanti kita lihat”, tanyakan kapan, lalu tulis tanggalnya di depan kalian berdua.') },
      { id: 'contoh', title: 'Dua orang, dua hari yang sama', body:
        p('Bayangkan dua programmer di aplikasi reservasi vila. Keduanya mengambil cuti Kamis dan Jumat. Yang pertama menyelesaikan semuanya sampai Rabu tengah malam, membalas pesan dari kolam renang, lalu pulang ke tumpukan yang utuh. Pada Selasa berikutnya ia sudah kembali mencari contoh surat pengunduran diri.',
          'Yang kedua berbicara dengan atasannya pada hari Senin. Satu tiket dipindahkan ke rekan, satu lagi diundur sepekan dengan sepengetahuan bagian layanan. Ada catatan satu halaman tentang apa yang harus dilakukan kalau pemesanan gagal. Rekannya sempat mengeluh, dan ia berjanji menggantikan bulan depan.',
          'Cutinya sama panjang. Orang kedua membayar di muka dengan satu percakapan yang agak canggung. Setelah pulang, tumpukannya memang lebih pendek, dan ada seorang rekan yang kini juga paham bagian pemesanan. Manfaat terakhir itu tetap ada lama sesudah warna kulitnya kembali seperti semula.') },
      { id: 'benar', title: 'Kapan dua hari memang cukup', body:
        p('Mitos ini benar untuk lelah yang punya ujung. Setelah rilis besar yang sudah lewat, sesudah pindah rumah, atau selepas sakit ringan, dua hari bisa mengembalikan banyak hal, karena sebabnya sudah berhenti.',
          'Cuti juga berharga meskipun tidak menyelesaikan semuanya. Jangan menunda istirahat hanya karena beban kerjanya belum bisa diubah. Tubuh yang tidur cukup lebih sanggup membicarakan perubahan itu.',
          'Yang perlu diwaspadai adalah arah sebaliknya. Kalau kamu sudah beristirahat beberapa kali dan rasa beratnya tidak kunjung reda, atau istirahat pun terasa melelahkan, temui dokter, psikolog, atau konselor. Kamu tidak perlu mengumpulkan sepuluh kali cuti yang gagal dulu.') },
      { id: 'hari', title: 'Sebelum mengisi formulir cuti', body:
        p('Tambahkan satu baris di catatanmu, di bawah tanggalnya: “Ketika aku kembali, yang sudah berbeda adalah … .” Kalau baris itu masih kosong, cutinya tetap boleh diambil. Hanya, kamu tahu percakapan mana yang menunggu.',
          'Lalu matikan pemberitahuannya. Pantai kurang bisa bekerja kalau harus bersaing dengan 146 pesan. Kalau ada urusan yang sungguh darurat, titipkan satu nomor kepada satu orang, dan percayakan sisanya kepada mereka. Kantormu sudah berdiri sebelum kamu datang, kok.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w49-29-dua-kolom-selama-tiga-pekan',
    title: 'Panduan Catatan Dua Kolom Selama Tiga Pekan',
    excerpt: 'Satu baris berat, satu baris yang masih menyenangkan, setiap pulang kerja. Lengkap dengan contoh isi, cara menandai di akhir, dan kapan harus berhenti mencatat.',
    tags: ['Refleksi', 'Kebiasaan'],
    lead: 'Alatnya satu halaman dan satu garis lurus. Bagian yang agak sulit adalah jujur pada kolom kanan ketika harimu sedang jelek.',
    sections: [
      { id: 'dulu', title: 'Periksa dulu: apakah ini waktunya?', body:
        p('Latihan ini cocok untuk rasa berat yang datang berulang dan masih bisa kamu tanggung sambil mengamati. Kalau kamu sudah sulit makan, sulit tidur berhari-hari, merasa tidak aman, atau punya pikiran menyakiti diri, lewati halaman ini. Hubungi orang yang kamu percaya, tenaga profesional, atau layanan darurat 119 (ekstensi 8 untuk kesehatan jiwa). Mencatat bisa menyusul, atau tidak sama sekali.') },
      { id: 'siap', title: 'Langkah 1: siapkan halamannya', body:
        p('Bagi menjadi dua: “berat” dan “masih menyenangkan”. Kata “masih” sengaja ada di situ, supaya kamu tidak mencari kebahagiaan besar. Buku kecil atau catatan di HP sama baiknya, asal tidak tersimpan di perangkat atau akun kantor. Isinya pribadi. Kalau kamu tinggal serumah dengan orang lain dan khawatir bukunya terbaca, pakai singkatan yang hanya kamu pahami. Catatan yang ditulis dengan rasa takut ketahuan cenderung menjadi sopan, dan kesopanan akan menyembunyikan justru hal yang ingin kamu lihat.',
          'Tentukan pemicunya. Misalnya setelah melepas sepatu, sebelum menyalakan TV.') },
      { id: 'isi', title: 'Langkah 2: satu baris di tiap sisi', body:
        p('Tulis kejadian, lalu perasaannya kalau perlu. “Capek” belum banyak menolong. “Rapat ketiga hari ini, tidak ada yang mencatat hasilnya” jauh lebih berguna.') +
        pre('SENIN\n- rapat 3x, kerja baru mulai jam 4\n+ (kosong)\n\nSELASA\n- janji selesai besok, padahal ragu\n+ ketemu sebab nilai rapor dobel\n\nRABU\n- grup bunyi jam 22.10\n+ guru SD telepon, bilang "sudah enak"\n\nKAMIS\n- (lupa nyatat)\n\nJUMAT\n- laporan harian, lagi\n+ ngopi sama penguji') +
        p('Contoh itu milik seseorang yang mengerjakan aplikasi rapor. Kosong boleh, lupa boleh. Jangan mengisi yang terlewat dengan menebak. Perhatikan juga tanda kurangnya lebih sering muncul daripada tanda tambah. Itu lumrah dan belum berarti apa-apa sampai kamu membaca isinya.') },
      { id: 'contohbaik', title: 'Kalau bingung mau menulis apa', body:
        p('Pada hari yang datar, kedua kolom terasa sama-sama tidak punya bahan. Pertanyaan pendek ini bisa memancingnya.') +
        table(['Kolom', 'Pancingan'],
          ['Berat', 'Kapan bahuku mengeras hari ini? Apa yang kutunda sampai tiga kali?'],
          ['Berat', 'Kalimat siapa yang masih terngiang di jalan pulang?'],
          ['Menyenangkan', 'Kapan aku lupa melihat jam?'],
          ['Menyenangkan', 'Apa yang ingin kuceritakan kepada orang rumah?']) +
        p('Batasi dirimu satu baris untuk tiap sisi. Batas ini melindungi dua hal: kebiasaannya tetap ringan, dan malammu tidak berubah menjadi sidang. Kalau ada lima hal berat hari itu, pilih yang paling lama tinggal di kepala. Empat lainnya akan muncul lagi besok kalau memang penting.',
          'Untuk hari yang terasa biasa saja, tulis “biasa”. Kumpulan hari biasa di antara hari berat juga memberi tahu sesuatu, misalnya bahwa hari Selasa dan Kamis selalu lebih tenang karena tidak ada rapat pagi.') },
      { id: 'tandai', title: 'Langkah 3: setelah tiga pekan, beri tanda', body:
        p('Pilih pagi yang longgar. Gabungkan baris yang menceritakan hal sama, lalu beri satu huruf di setiap baris.') +
        table(['Tanda', 'Artinya', 'Contoh dari catatan tadi'],
          ['P', 'Pekerjaannya sendiri', 'Mencari sebab nilai dobel'],
          ['K', 'Keadaan di sekitarnya', 'Tiga rapat, pesan jam 22.10'],
          ['O', 'Orang dan perlakuannya', 'Ngopi dengan penguji'],
          ['L', 'Hal di luar pekerjaan', 'Orang tua sakit, kos berisik']) +
        p('Sekarang tulis dua kalimat saja. “Yang berat kebanyakan …” dan “Yang masih menyenangkan kebanyakan …”. Pada contoh ini hasilnya: yang berat kebanyakan K, yang menyenangkan kebanyakan P.') },
      { id: 'arah', title: 'Langkah 4: ubah menjadi satu percobaan', body:
        fig('Ke mana hasilnya membawamu', 'Pilih satu percobaan, beri waktu sebulan.',
          row(ask('Tanda apa yang paling banyak di sisi berat?')),
          row(node('K', 'Minta satu keadaan diubah'), node('P', 'Coba tugas atau peran lain'), node('O', 'Cari pendamping bicara'), node('L', 'Urus dulu yang di luar, minta kelonggaran'))) +
        p('Pemilik catatan rapor tadi memilih K. Ia meminta laporan harian menjadi mingguan dan menutup grup setelah jam delapan. Dua hal kecil, dan keduanya bisa diperiksa: sebulan lagi, apakah baris itu masih muncul?') },
      { id: 'bahas', title: 'Langkah 5: bahas dengan satu orang', body:
        p('Bacakan dua kalimat ringkasanmu. Tanyakan, “Menurutmu ada yang kulewatkan?” Orang dekat sering bisa menunjuk hal yang tidak pernah kamu tulis, misalnya bahwa kamu selalu menyebut satu nama sambil menghela napas.') +
        checks('Selesai kalau',
          'Ada catatan dari sedikitnya sepuluh hari kerja.',
          'Baris yang kembar sudah digabung.',
          'Setiap baris punya satu tanda.',
          'Aku bisa mengucapkan hasilnya dalam dua kalimat.',
          'Satu orang sudah mendengarnya.',
          'Ada satu percobaan dengan tanggal untuk melihatnya lagi.') },
      { id: 'berhenti', title: 'Kapan boleh berhenti di tengah', body:
        p('Kalau mencatat membuat malammu makin berat karena kamu memutar ulang semua yang tidak enak, kurangi menjadi dua kali sepekan, atau hentikan. Kalau pada pekan pertama polanya sudah terang benderang, kamu tidak wajib menggenapkan tiga pekan.',
          'Setelah selesai, buang atau simpan bukunya sesukamu. Yang perlu bertahan hanya dua kalimat dan satu percobaan itu.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w49-30-apa-isi-kolom-kananmu',
    title: 'Apa Isi Kolom Kananmu Pekan Ini, Sekecil Apa Pun?',
    excerpt: 'Cari bagian pekerjaan yang masih terasa enak, walau hanya lima menit. Isinya bercerita tentang hal yang ingin kamu jaga, dan kolom kosong pun punya arti.',
    tags: ['Refleksi', 'Kesadaran diri'],
    lead: 'Jangan mulai dari “apa yang kamu cintai dari pekerjaanmu”. Mulai dari ini: kapan terakhir kali kamu lupa melihat jam?',
    sections: [
      { id: 'cari', title: 'Cara mencarinya ketika hari terasa abu-abu', body:
        p('Kalau ditanya langsung, banyak orang menjawab “nggak ada”. Jawaban itu bisa benar, bisa juga karena yang dicari terlalu besar. Coba lewati pekanmu dengan pertanyaan yang lebih kecil.') +
        ul('Kapan kamu mengerjakan sesuatu tanpa membuka HP?',
          'Siapa yang membuatmu tertawa?',
          'Bagian mana yang kamu rapikan lebih dari yang diminta?',
          'Apa yang kamu ceritakan di rumah tanpa ditanya?',
          'Kapan kamu berpikir, “Oh, ternyata begitu”?') +
        p('Tulis apa pun yang muncul. Kursi dekat jendela boleh. Bunyi tes yang semuanya lolos juga boleh. Kamu tidak sedang diwawancarai, jadi tidak ada jawaban yang harus terdengar mengesankan. Jawaban yang membuatmu sedikit malu karena terlalu remeh biasanya justru yang paling jujur.') },
      { id: 'jenis', title: 'Apa yang diceritakan jawabanmu', body:
        table(['Isi kolom kananmu', 'Yang mungkin kamu hargai', 'Cara mendapat lebih banyak'],
          ['Memecahkan sesuatu yang sulit', 'Tantangan dan rasa ingin tahu', 'Minta satu masalah yang belum ada jawabannya'],
          ['Pengguna bilang terbantu', 'Melihat dampaknya', 'Ikut satu kunjungan atau sesi telepon'],
          ['Mengobrol dengan rekan', 'Kebersamaan', 'Kerjakan satu tugas berdua'],
          ['Merapikan yang berantakan', 'Keteraturan dan keindahan', 'Ambil satu sudut untuk dirawat'],
          ['Mengajari orang baru', 'Menumbuhkan orang lain', 'Tawarkan diri menemani satu orang']) +
        p('Lihat kolom tengahnya. Hal yang kamu hargai itu akan ikut denganmu ke mana pun, baik kamu bertahan di tempat ini maupun pindah. Kamu sedang menyusun petunjuk untuk keduanya.') },
      { id: 'porsi', title: 'Berapa porsinya?', body:
        p('Sekarang tanyakan yang lebih tajam: berapa banyak dari pekan kerjamu yang berisi hal itu? Angka kasarnya cukup.') +
        range('Waktu untuk hal yang disukai', 'Contoh dua orang dengan jawaban yang sama, “mencari sebab masalah”.', 'jam sepekan', 40,
          { name: 'Orang pertama', from: 1, to: 2, note: 'sisanya rapat dan laporan' },
          { name: 'Orang kedua', from: 12, to: 16, note: 'tetap merasa berat' }) +
        p('Orang pertama mungkin lapar akan pekerjaan yang ia sukai. Menambah porsinya layak dicoba. Orang kedua sudah punya cukup, jadi beratnya mungkin datang dari tempat lain: jam tidur, seseorang, atau urusan rumah. Isi kolomnya sama, langkahnya berbeda.') },
      { id: 'kosong', title: 'Kalau kolomnya tetap kosong', body:
        p('Tulis “kosong” beserta tanggalnya. Mengakuinya sudah berarti, terutama kalau selama ini kamu mengisinya dengan hal yang seharusnya kamu sukai.',
          'Lalu cari tahu seberapa luas kosongnya. Kalau pekerjaan terasa hambar, sementara memancing dan bermain dengan keponakan masih menyenangkan, petunjuknya mengarah ke pekerjaan. Kalau memancing pun terasa datar, dan ini sudah berlangsung cukup lama, jangan menyimpulkan soal karier dulu. Ceritakan kepada orang terdekat dan temui psikolog atau dokter. Itu keadaan yang bisa dibantu.',
          'Satu pekan kosong setelah masa yang berat belum tentu berarti banyak. Tubuh dan kepala sering baru merasa capek sesudah semuanya lewat. Beri waktu untuk pulih, lalu lihat lagi.') },
      { id: 'dulu', title: 'Bandingkan dengan kolom kanan yang lama', body:
        p('Kalau kamu sudah beberapa tahun bekerja, coba bayangkan kolom kanan dari tahun pertamamu. Mungkin isinya “akhirnya jalan!” atau “dipuji di rapat”. Lalu lihat yang sekarang.',
          'Bisa jadi isinya bergeser dan kamu belum menyadarinya. Dulu kamu senang menulis kode sendirian sampai malam. Kini yang membuatmu pulang dengan ringan adalah melihat rekan muda berhasil tanpa bantuanmu. Pergeseran seperti ini sering disangka kehilangan minat, padahal minatnya pindah alamat. Kamu mungkin perlu peran yang sedikit berbeda di tempat yang sama.',
          'Bisa pula isinya masih sama, hanya makin jarang. Orang yang dulu asyik mencari sebab bug kini mengisi harinya dengan persetujuan dan laporan. Yang berubah adalah pekerjaannya, dan itu bisa dibicarakan: bagian mana dari peran lama yang boleh kamu ambil kembali, meski hanya setengah hari dalam sepekan?') },
      { id: 'jebak', title: 'Dua cara keliru memakai kolom kanan', body:
        vs('Hati-hati dengan suara ini', 'Dipakai untuk menekan', 'Dipakai untuk mendengar',
          ['“Tuh, masih ada yang enak. Jangan mengeluh.”', '“Ada yang enak dan ada yang berat. Dua-duanya kucatat.”'],
          ['“Cuma lima menit, percuma.”', '“Lima menit ini tentang apa, ya?”']) +
        p('Kolom kanan tidak bertugas mengalahkan kolom kiri. Kamu boleh menemukan banyak hal menyenangkan dan tetap memutuskan pergi. Kamu juga boleh bertahan demi satu hal kecil, selama kamu tahu itu pilihanmu.') },
      { id: 'langkah', title: 'Satu langkah untuk pekan ini', body:
        p('Ambil satu isi kolom kananmu dan buat ia terjadi sekali lagi dengan sengaja. Kalau isinya telepon dari pengguna, telepon satu orang. Kalau isinya ngopi dengan penguji, ajak lebih dulu. Perhatikan apakah rasanya masih sama ketika kamu yang mengundangnya.') +
        quote('Tidak ada jumlah minimal. Satu baris yang jujur lebih berguna daripada lima baris yang sopan.') +
        p('Kalau kamu ingin, tanyakan hal yang sama kepada orang di sebelahmu: “Apa yang pekan ini masih menyenangkan?” Jawaban mereka bisa mengejutkan. Kadang jawabannya kamu.') },
    ],
  },
];
