import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, cycle, stack, quad, anatomy, receipt, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w29-31-membangun-rasa-aman-sedikit-demi-sedikit',
    title: 'Membangun Rasa Aman Sedikit Demi Sedikit',
    excerpt: 'Rasa aman terhadap kode lama tidak turun lewat keberanian. Ia dirakit dari catatan, langkah kecil, dan jalan mundur yang membuat kesalahan jadi murah.',
    tags: ['Kode lama', 'Kebiasaan kerja'],
    lead: 'Orang yang belajar berenang tidak diminta untuk berhenti takut air. Ia diberi kolam dangkal, papan pelampung, dan pinggiran yang bisa dipegang. Beberapa minggu kemudian, takutnya pergi tanpa pamit.',
    sections: [
      { id: 'murah', title: 'Targetnya kesalahan yang murah', body:
        p('Ketika tim ingin lebih berani menyentuh kode lama, percakapannya sering berbelok ke sikap. Jangan takut, percaya diri, ambil tanggung jawab. Nasihat itu tidak memberi tahu apa yang harus dilakukan besok pagi, dan diam-diam menyalahkan orang yang gugup.',
          `Coba ganti targetnya. Alih-alih membuat orang lebih berani, ${b('buat kesalahan mereka lebih murah')}. Kesalahan yang ketahuan dalam sepuluh detik dan ditarik dalam satu menit hampir tidak menakutkan bagi siapa pun. Keberaniannya menyusul sendiri, karena tubuh kita pandai menghitung akibat.`) },
      { id: 'lapis', title: 'Bahan penyusunnya', body:
        p('Bayangkan sistem pencatatan simpan pinjam di sebuah kampung. Rasa aman untuk mengubahnya berdiri di atas beberapa lapis, dan masing-masing bisa ditambah tanpa menunggu yang lain sempurna.') +
        stack('Yang menopang rasa aman', 'Lapis terbawah paling dulu dibangun. Tanpa itu, yang di atasnya mudah goyah.',
          { name: 'Jalan mundur', does: 'Perubahan bisa ditarik dengan cepat.', without: 'Setiap kesalahan harus diperbaiki di tempat.' },
          { name: 'Langkah kecil', does: 'Satu perubahan, satu tersangka.', without: 'Penyebab dicari di antara banyak hal.' },
          { name: 'Alasan tertulis', does: 'Bagian rapuh ditandai dan dijelaskan.', without: 'Semua terasa rapuh.' },
          { name: 'Tes yang mencatat kelakuan', does: 'Pergeseran ketahuan dalam hitungan detik.', without: 'Pengguna yang memberi tahu.' }) +
        p('Kamu tidak perlu menyelesaikan satu lapis untuk memulai lapis berikutnya. Tiga tes, satu komentar yang jelas, dan satu latihan membatalkan sudah memberi pijakan yang nyata.') },
      { id: 'empat', title: 'Urutan kerja yang bisa ditiru', body:
        ol(`${b('Catat kelakuan sekarang dengan tes, termasuk yang aneh.')} Bunga dibulatkan ke bawah? Tulis. Anggota tanpa nomor telepon tetap dihitung? Tulis juga.`,
          `${b('Ubah bentuknya tanpa mengubah hasil.')} Pisahkan, beri nama, satukan salinan. Tes dari langkah pertama harus tetap hijau tanpa disentuh.`,
          `${b('Ubah hasilnya sedikit, satu hal setiap kali.')} Sekarang sebuah tes memang harus berubah, dan kamu bisa menyebut yang mana sebelum mulai.`,
          `${b('Ketahui cara membatalkannya sebelum memasang.')} Tulis langkahnya di tiket. Kalau tidak bisa ditulis, perubahannya belum siap.`) +
        p('Urutan ini lebih lambat pada percobaan pertama. Percobaan kedua di tempat yang sama jauh lebih ringan, karena tes dan catatannya sudah ada. Di situlah tabungannya terlihat: yang kamu bangun untuk satu permintaan masih berdiri ketika permintaan berikutnya datang.') },
      { id: 'putaran', title: 'Putaran yang kini berbalik arah', body:
        cycle('Rasa aman yang memperkuat diri', 'Setiap putaran boleh sangat kecil. Yang penting ia selesai.', 'Aman',
          ['Catat', 'Satu kelakuan dikunci dengan tes.'],
          ['Ubah', 'Satu langkah kecil, bisa ditarik.'],
          ['Paham', 'Satu hal yang gelap menjadi jelas.'],
          ['Berani datang', 'Orang lain ikut membuka berkasnya.']) +
        p('Langkah keempat paling menentukan umur panjangnya. Selama hanya kamu yang nyaman di sana, tim masih bergantung pada satu orang. Ajak seseorang memegang putaran berikutnya. Biarkan ia yang mengetik, sementara kamu menjawab pertanyaan. Pertanyaannya akan menunjukkan bagian yang kamu kira sudah jelas.') },
      { id: 'tidur', title: 'Yang boleh dibiarkan tidur', body:
        p('Tidak semua kode layak mendapat perlakuan ini. Kalau tidak ada yang meminta perubahan dan tidak ada orang yang bekerja memutar karenanya, biarkan. Sistem yang akan dimatikan tiga bulan lagi juga tidak butuh tes baru.') +
        vs('Memilih tempat bekerja', 'Biarkan', 'Bangun',
          ['Tidak pernah diminta berubah', 'Ada tiga permintaan menunggu'],
          ['Tidak ada kerja tangan di sekitarnya', 'Bendahara menghitung ulang tiap bulan'],
          ['Akan segera diganti', 'Akan dipakai bertahun-tahun'],
          ['Isinya jelas walau tua', 'Hanya satu orang yang paham']) +
        p('Memilih seperti ini juga melindungi semangat tim. Program besar bertajuk “bereskan semua kode lama” biasanya berhenti di bulan kedua. Satu berkas yang benar-benar menjadi nyaman akan terus terasa manfaatnya.') },
      { id: 'jujur', title: 'Rasa aman yang palsu', body:
        p('Ada keadaan yang tidak ditolong oleh tes dan sakelar. Perubahan yang menghapus data butuh cadangan yang sudah pernah dicoba dipulihkan. Tes yang selalu hijau karena tidak memeriksa apa-apa memberi ketenangan yang berbahaya. Dan tim yang menghukum orang atas kesalahan kecil akan tetap penuh ketakutan, sebaik apa pun alatnya.',
          'Jadi periksa sesekali apakah pelampungnya masih menampung badan. Rusak satu baris di komputermu dan lihat apakah ada tes yang berteriak. Pulihkan satu cadangan ke tempat percobaan. Kalau keduanya bekerja, ketenanganmu punya alasan. Kalau tidak, kamu menemukannya pada hari yang baik, di kolam yang masih dangkal.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w29-32-mengganti-satu-komentar-terakhir',
    title: 'Pekerjaan Selesai, Tinggal Satu Komentar yang Harus Diganti',
    excerpt: 'Larangan lama sudah tidak berlaku dan kamu tinggal menghapusnya. Sebelum itu, pikirkan orang berikutnya yang akan berdiri di baris yang sama.',
    tags: ['Dokumentasi', 'Komentar kode'],
    lead: 'Semua tes hijau, fiturnya jalan, tiketnya siap ditutup. Di layar masih ada kalimat berhuruf besar yang dulu membuatmu mundur. Kamu memblok kalimat itu, menekan hapus, lalu merasa ada yang kurang.',
    sections: [
      { id: 'momen', title: 'Kursor yang berhenti untuk kedua kalinya', body:
        p('Dulu kamu berhenti di baris ini karena tidak tahu apa-apa. Sekarang kamu berhenti karena tahu terlalu banyak. Modul jadwal truk pengangkut susu itu sudah kamu pelajari selama dua minggu. Kamu tahu mengapa jadwal hari Minggu dihitung mundur, tahu siapa yang menelepon kalau urutannya tertukar, dan tahu dua keanehan yang sengaja belum dibetulkan.',
          'Semua itu ada di kepalamu, dan besok kamu akan mengerjakan hal lain. Kalau komentar lama dihapus begitu saja, orang berikutnya akan menemukan kode yang tampak polos. Ia tidak akan takut, dan itu bagus. Ia juga tidak akan tahu, dan itu masalahnya.') },
      { id: 'terjadi', title: 'Yang sedang terjadi', body:
        p('Ini adalah saat ketika pengetahuanmu paling lengkap dan paling murah untuk dituliskan. Seminggu lagi kamu masih ingat garis besarnya. Tiga bulan lagi kamu akan membuka berkas ini dan heran siapa yang menulisnya.',
          'Sayangnya, saat ini juga paling mudah dilewatkan. Tenagamu habis, permintaan berikutnya sudah menunggu, dan tidak ada yang akan menagih komentar yang tidak ditulis. Penulis larangan berhuruf besar dulu mungkin berada tepat di posisi ini, dengan kelelahan yang sama.') },
      { id: 'tanda', title: 'Tiga tulisan yang akan kamu coba dulu', body:
        p('Kamu mungkin mengetik, menghapus, lalu mengetik lagi. Itu normal. Percobaan pertama biasanya jatuh ke salah satu dari ini:') +
        table(['Percobaan', 'Yang kurang'],
          ['“Hati-hati di sini.”', 'Larangan lama dengan suara lebih lembut'],
          ['“Menghitung jadwal truk hari Minggu.”', 'Mengulang apa yang sudah terbaca di kode'],
          ['Tiga paragraf sejarah lengkap', 'Tidak akan dibaca sampai habis']) +
        p('Yang kamu cari ada di antaranya: satu hal yang tidak bisa diketahui dari membaca kode, dan yang akan mengubah tindakan pembacanya.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk satu kalimat', body:
        story('Mengganti larangan dengan penjelasan', 'Menitnya contoh. Menulis pendek memang butuh waktu.',
          { at: 'Menit 0–2', title: 'Ingat kejutanmu', text: 'Apa yang paling membuatmu kaget saat mempelajari kode ini?' },
          { at: 'Menit 2–4', title: 'Cek tesnya', text: 'Apakah kejutan itu sudah dijaga tes? Tunjuk namanya.' },
          { at: 'Menit 4–7', title: 'Tulis satu kalimat', text: 'Keadaan, sebab, dan akibat kalau diubah.', tag: 'inti' },
          { at: 'Menit 7–9', title: 'Uji ke orang lain', text: 'Minta satu rekan membaca. Apa yang ia pahami?' },
          { at: 'Menit 10', title: 'Hapus yang lama', text: 'Larangannya pergi, alasannya tinggal.', mood: 'up' }) +
        p('Hasilnya bisa sesederhana ini:') +
        pre('// Minggu dihitung mundur dari jam tutup pabrik (11.00), karena\n// susu yang tiba setelahnya ditolak. Dijaga oleh tes\n// "truk Minggu tiba sebelum pabrik tutup".') +
        p('Kalimat itu menyebut fakta dari dunia luar yang tidak mungkin ditebak dari kode, akibatnya, dan tempat pengamannya. Orang yang ingin mengubah hari lain bisa langsung bekerja.') },
      { id: 'uji', title: 'Uji dengan satu pembaca', body:
        chat('Tiga puluh detik yang menentukan', 'Kalau pembaca pertama masih bertanya, tambahkan jawabannya ke kalimat.',
          { who: 'Kamu', text: 'Baca komentar ini. Kalau pabrik pindah jam tutup, kamu bakal ubah apa?', me: true },
          { who: 'Rekan', text: 'Angka 11.00-nya? Tapi itu di mana?' },
          { who: 'Kamu', text: 'Nah. Kutambah nama pengaturannya.', me: true }) +
        p('Bertanya “jelas tidak?” akan dijawab “jelas” dengan sopan. Bertanya “kalau keadaannya begini, kamu akan melakukan apa?” memperlihatkan apakah kalimatmu benar-benar bekerja.') },
      { id: 'sisa', title: 'Yang tidak muat, dan kapan cukup dihapus', body:
        p('Dua keanehan yang belum dibetulkan sebaiknya masuk ke tiket, dengan satu contoh untuk masing-masing. Cerita lengkap tentang bagaimana kamu menemukannya bisa ditaruh di pesan commit. Orang yang penasaran akan sampai ke sana lewat riwayat baris, dan orang yang terburu-buru tidak terganggu.',
          'Kadang jawabannya memang menghapus tanpa pengganti. Kalau setelah dirapikan kodenya sudah bercerita sendiri, nama fungsinya jelas, dan tesnya menjaga kejutannya, komentar tambahan hanya akan menjadi hal lain yang harus dirawat. Tandanya mudah: bacalah berkasnya seolah baru pertama kali datang. Kalau tidak ada pertanyaan yang muncul, tutup tiketnya, dan nikmati sisa sorenya.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w29-33-berani-itu-soal-biaya-salah',
    title: 'Berani Mengubah Kode Itu Soal Biaya Salah',
    excerpt: 'Orang yang tampak tenang biasanya punya kabar yang cepat, perubahan yang kecil, dan jalan mundur yang teruji. Ketiganya bisa kamu bangun sendiri.',
    tags: ['Budaya tim', 'Manajemen risiko'],
    lead: 'Pemain akrobat berlatih putaran tersulitnya di atas jaring. Kalau jaringnya dilepas, orang yang sama dengan kemampuan yang sama akan memilih gerakan yang jauh lebih sederhana.',
    sections: [
      { id: 'prinsip', title: 'Nyali yang sama, keputusan yang berbeda', body:
        p('Kita suka menjelaskan tindakan orang dengan sifatnya. Ia berani, ia penakut. Untuk urusan mengubah kode, penjelasan itu sering keliru. Pindahkan orang yang paling tenang di timmu ke sistem tanpa tes, tanpa cadangan, dan dengan rilis sebulan sekali. Dalam beberapa hari ia akan sama ragunya dengan orang lain.',
          `Jadi prinsipnya: ${b('keberanian mengikuti biaya salah.')} Kalau salah itu murah, orang mencoba. Kalau mahal, orang menunggu. Yang tampak sebagai watak sering kali hanya hitungan yang masuk akal terhadap keadaan di sekitarnya.`) },
      { id: 'struk', title: 'Apa saja yang membentuk biayanya', body:
        p('Ambil contoh mengubah cara menghitung poin pelanggan di sebuah toko swalayan. Kesalahan kecil di sana punya tagihan yang bisa dirinci:') +
        receipt('Struk satu kesalahan hitung poin', 'Contoh. Setiap baris bisa diperkecil dengan cara yang berbeda.', 'Lebih dari harga barisnya sendiri',
          ['Lama tidak ketahuan', 'poin salah terus bertambah'],
          ['Mencari penyebab', 'setengah hari dua orang'],
          ['Menarik kembali', 'menunggu jadwal rilis'],
          ['Membetulkan poin', 'ribuan pelanggan'],
          ['Rasa malu di rapat', 'berbulan-bulan']) +
        p('Hanya sebagian kecil yang disebabkan oleh kesalahan itu sendiri. Sisanya disebabkan oleh sistem kerja di sekelilingnya. Itu kabar baik, sebab sistem kerja bisa diubah tanpa menuntut manusia menjadi sempurna.') },
      { id: 'tiga', title: 'Tiga hal di balik ketenangan', body:
        table(['Yang mereka punya', 'Bagian struk yang mengecil', 'Bentuk paling sederhana'],
          ['Kabar yang cepat', 'Lama tidak ketahuan', 'Satu tes yang jalan di setiap perubahan'],
          ['Perubahan yang kecil', 'Mencari penyebab', 'Satu maksud untuk satu rilis'],
          ['Jalan mundur teruji', 'Menarik kembali', 'Satu latihan membatalkan']) +
        p('Ketiganya saling menguatkan. Kabar cepat tidak banyak menolong kalau perubahannya raksasa, karena kamu tahu ada yang salah tanpa tahu di mana. Jalan mundur juga kurang berguna kalau kabar kesalahannya baru datang setelah datanya terlanjur menyebar.',
          'Lihat baris yang belum tertolong: rasa malu di rapat. Itu tidak bisa diperkecil dengan alat. Ia mengecil ketika orang yang melaporkan kesalahannya sendiri disambut dengan “terima kasih sudah cepat bilang”, dan pembahasannya beralih ke apa yang membuat kesalahan itu bisa lolos.') },
      { id: 'mulai', title: 'Membangunnya dari satu titik', body:
        p('Kamu tidak perlu menunggu proyek besar. Cari satu tempat yang paling sering membuatmu ragu, lalu tanyakan baris struk mana yang paling mahal di sana. Bekerjalah pada baris itu saja.') +
        ul('Takut karena baru tahu salah setelah lama? Buat satu pemeriksaan harian: jumlah poin yang diberikan hari ini dibandingkan dengan biasanya.',
          'Takut karena sulit mencari penyebab? Pecah perubahan berikutnya menjadi dua.',
          'Takut karena tidak bisa mundur? Coba membatalkan satu kali di lingkungan uji dan tulis langkahnya.',
          'Takut pada reaksi orang? Bicarakan dengan satu orang yang kamu percaya sebelum mulai, supaya kamu tidak memegangnya sendirian.') +
        p('Efeknya terasa di luar titik itu. Setelah satu bagian menjadi nyaman, kamu tahu rasanya, dan bagian lain tampak seperti pekerjaan yang bisa dicicil.') },
      { id: 'lain', title: 'Di dapur, di kelas, di jalan', body:
        p('Juru masak yang mencicipi setiap beberapa menit berani bereksperimen dengan bumbu, karena kesalahannya masih bisa ditolong. Guru yang memberi latihan tanpa nilai melihat lebih banyak murid mengangkat tangan. Pengemudi baru lebih tenang di lapangan kosong daripada di pasar, padahal kemampuannya persis sama pada pagi itu.',
          'Pada setiap contoh, tidak ada yang diceramahi soal keberanian. Seseorang mengatur tempatnya sehingga salah menjadi bagian yang wajar dari belajar.') },
      { id: 'patah', title: 'Batas gagasan ini', body:
        p('Ada kesalahan yang tidak bisa dibuat murah. Dosis obat, uang pensiun, data pribadi yang bocor. Untuk wilayah seperti ini, rasa takut dan langkah yang lambat memang pantas. Pemeriksaan berlapis di sana adalah bentuk hormat kepada orang yang akan terkena.',
          'Hati-hati juga dengan ketenangan yang berasal dari jarak. Orang yang tidak pernah bertemu pengguna bisa merasa biaya salahnya kecil, karena bukan ia yang membayar. Ketika menghitung struk, sertakan baris untuk orang di luar timmu. Kalau setelah itu jumlahnya masih kecil, silakan mengubah kode dengan santai. Ketenanganmu sudah lunas.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w29-34-semua-kode-lama-harus-diberi-tes',
    title: 'Mitos: Semua Kode Lama Harus Diberi Tes',
    excerpt: 'Mengejar tes untuk seluruh kode tua menghabiskan tenaga di tempat yang tidak pernah berubah. Taruh di bagian yang sebentar lagi akan disentuh.',
    tags: ['Pengujian', 'Prioritas'],
    lead: 'Setelah merasakan enaknya satu berkas yang terjaga, muncul semangat baru: mari beri tes ke semuanya! Semangat itu tulus. Tiga minggu kemudian, papan tugasnya masih panjang dan tidak ada yang merasa lebih aman.',
    sections: [
      { id: 'terasa', title: 'Mengapa terdengar bertanggung jawab', body:
        p('Kalau tes membuat satu bagian aman, tentu lebih banyak tes membuat lebih banyak bagian aman. Penalarannya lurus. Ada juga angka yang mudah dikejar, yaitu persentase baris kode yang dilewati tes. Angka itu naik setiap minggu, bisa dipajang, dan memberi rasa kemajuan.',
          'Mitos ini juga menenangkan rasa bersalah. Kode tanpa tes terasa seperti pekerjaan rumah yang menumpuk, dan menyelesaikan semuanya tampak seperti satu-satunya cara untuk lunas.') },
      { id: 'biaya', title: 'Ke mana tenaganya pergi', body:
        p('Bayangkan aplikasi administrasi sekolah yang sudah berumur sepuluh tahun. Di dalamnya ada modul alumni yang dibuka dua kali setahun, modul seragam yang tidak pernah berubah, dan modul tagihan yang aturannya berganti setiap semester. Kalau tim mulai dari modul yang paling mudah dites, mereka akan mulai dari alumni.',
          'Persentasenya naik. Modul tagihan, yang sebenarnya membuat orang takut, tetap gelap karena paling sulit. Lalu semester baru tiba, aturannya berubah, dan tidak ada satu pun tes yang relevan.') +
        ul('Waktu yang dipakai untuk kode yang tidak pernah berubah tidak pernah terbayar, karena tesnya tidak pernah menangkap apa pun.',
          'Tes yang ditulis tanpa tujuan cenderung dangkal. Ia memanggil fungsi, lalu tidak memeriksa hal yang penting.',
          'Setiap tes harus dirawat. Tes yang lambat dan rapuh membuat orang mulai mengabaikan warna merah.') },
      { id: 'peta', title: 'Dua pertanyaan untuk memilih', body:
        p('Sebelum menulis tes untuk sebuah bagian, tanyakan: apakah ini akan berubah, dan apa akibatnya kalau salah?') +
        quad('Di mana tes paling terasa gunanya', 'Kotak yang disorot didahulukan. Kiri bawah boleh dibiarkan tidur.',
          ['Jarang berubah', 'Sering berubah'], ['Akibat besar', 'Akibat kecil'],
          [['Satu atau dua tes', 'Jaga hasil akhirnya, misalnya nilai rapor'], ['Mulai di sini', 'Tagihan, potongan, tunggakan'],
            ['Biarkan tidur', 'Modul seragam, halaman sejarah'], ['Secukupnya', 'Tampilan pengumuman']]) +
        p('Riwayat git bisa membantu menjawab pertanyaan pertama tanpa menebak. Lihat berkas mana yang paling sering disentuh setahun terakhir:') +
        pre('git log --since="1 year ago" --name-only --format= \\\n  | grep . | sort | uniq -c | sort -rn | head -20') +
        p('Hasilnya sering mengejutkan. Biasanya hanya segelintir berkas yang terus bergerak, sementara sebagian besar proyek diam. Tenagamu mendapat alamat yang jelas.') },
      { id: 'kapan', title: 'Waktu terbaik: tepat sebelum perubahan', body:
        p(`Kepercayaan penggantinya: ${b('beri tes pada bagian yang sebentar lagi akan disentuh.')} Tes yang ditulis tepat sebelum perubahan punya tiga kelebihan. Kamu tahu kelakuan mana yang harus dijaga, kamu sedang membaca kodenya dengan sungguh-sungguh, dan hasilnya langsung dipakai hari itu juga.`) +
        fig('Tes yang tumbuh mengikuti kebutuhan', 'Tidak ada proyek terpisah bernama “menambah tes”.',
          row(node('Permintaan datang', 'Ubah aturan tunggakan'), arr(), node('Kunci sekitarnya', 'Beberapa tes di titik itu', true), arr(), node('Ubah', 'Dengan pengaman'), arr(), node('Tertinggal', 'Tesnya menjaga yang berikutnya'))) +
        p('Setelah setahun, bagian yang sering berubah akan terlindungi dengan sendirinya. Bagian yang tidak pernah disentuh tetap tanpa tes, dan tidak ada yang dirugikan. Petanya mengikuti kenyataan, tanpa perlu rapat untuk menentukan urutannya.') },
      { id: 'bicara', title: 'Kalau targetnya sudah terlanjur persentase', body:
        p('Mungkin timmu sudah punya target angka. Kamu tidak harus menentangnya. Usulkan ukuran tambahan yang lebih dekat dengan tujuan:') +
        quote('“Aku setuju tesnya ditambah. Boleh kita mulai dari berkas yang berubah lebih dari lima kali tahun ini? Tiap akhir bulan kita lihat dua hal: berapa kali tes menangkap sesuatu, dan berapa kali gangguan muncul di tempat yang belum dijaga.”') +
        p('Dua angka itu memberi tahu apakah tesnya bekerja. Persentase hanya memberi tahu apakah tesnya ada.') },
      { id: 'benar', title: 'Kapan semuanya memang perlu dites', body:
        ul('Pustaka yang dipakai banyak tim. Kamu tidak bisa tahu bagian mana yang diandalkan orang lain.',
          'Kode yang akan dipindah ke bahasa atau kerangka baru dan harus berlaku sama. Seluruh kelakuannya sedang berubah tempat, jadi seluruhnya layak direkam.',
          'Perhitungan yang menyangkut keselamatan atau kewajiban hukum, tempat kesalahan tidak bisa ditebus dengan rilis cepat.') +
        p('Selain itu, izinkan dirimu melewati sesuatu dengan sadar. Tuliskan saja, “modul alumni sengaja tanpa tes, jarang dipakai, ditinjau kalau ada permintaan.” Kalimat pendek itu mengubah pekerjaan rumah yang menghantui menjadi keputusan yang bisa kamu jelaskan. Tenaga yang tersisa pergi ke modul tagihan, tempat semester depan sudah menunggu.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w29-35-latihan-satu-tes-lalu-berhenti',
    title: 'Latihan Satu Tes: Tulis, Pasang, Lalu Berhenti',
    excerpt: 'Satu berkas yang paling dihindari, satu kelakuan yang terlihat dari luar, satu tes. Latihan kecil dengan aturan yang sulit: jangan diteruskan dulu.',
    tags: ['Pengujian', 'Kebiasaan tim'],
    lead: 'Instruksi tersulit dalam latihan ini ada di langkah kelima, dan bunyinya “berhenti”. Kamu akan ingin melanjutkan. Tahan, karena ukuran kecilnya itulah yang membuatnya bisa diulang.',
    sections: [
      { id: 'satu', title: 'Langkah 1: tanya timmu', body:
        p('Ajukan satu pertanyaan di obrolan tim: berkas mana yang paling kita hindari? Minta setiap orang menjawab sendiri sebelum membaca jawaban orang lain, supaya tidak saling mengikuti.') +
        quote('“Tanpa mikir lama: berkas mana yang kalau muncul di tugasmu, kamu berharap orang lain yang kebagian? Kirim satu nama berkas ke aku langsung ya, nanti kukumpulkan.”') +
        p('Kalau dua orang atau lebih menyebut berkas yang sama, itulah tempat latihannya. Kalau semua jawaban berbeda, pilih yang paling mungkin berubah dalam waktu dekat. Kerja sendirian? Pilih berkas yang membuatmu menghela napas saat membukanya.',
          'Sebagai contoh, tim aplikasi sewa kebaya dan jas menjawab hampir serempak: berkas penghitung denda keterlambatan.') },
      { id: 'dua', title: 'Langkah 2: pilih satu kelakuan dari luar', body:
        p('Kelakuan yang terlihat dari luar adalah sesuatu yang bisa diceritakan oleh pengguna. “Kebaya yang kembali dua hari terlambat didenda 50.000” termasuk. “Variabel ' + c('x') + ' bernilai 2 setelah putaran pertama” tidak termasuk, dan tes untuk itu akan patah setiap kali kodenya dirapikan.') +
        vs('Memilih kelakuan', 'Kurang cocok', 'Cocok',
          ['Isi variabel di tengah fungsi', 'Jumlah yang ditagih ke penyewa'],
          ['Urutan pemanggilan fungsi', 'Pesan yang muncul di nota'],
          ['Semua kemungkinan denda', 'Satu keterlambatan yang umum'],
          ['Yang seharusnya terjadi', 'Yang terjadi sekarang']) +
        p('Pilih yang biasa. Kasus langka memang menarik, tetapi hari ini kamu sedang membuka jalan. Satu keadaan sehari-hari sudah cukup untuk membuktikan bahwa berkas itu bisa dites.') },
      { id: 'tiga', title: 'Langkah 3: tulis tesnya', body:
        p('Panggil kodenya, lihat hasilnya, jadikan hasil itu harapan. Kalau hasilnya tampak keliru, tetap catat apa adanya, beri komentar di tesnya, lalu tanyakan kepada pemilik aturannya. Tes ini merekam kelakuan sekarang, belum menyatakan bahwa kelakuan itu benar. Untuk sewa kebaya:') +
        pre('test("telat 2 hari, kelakuan saat ini", () => {\n  const nota = hitungNota({\n    harga: 150000,\n    kembali: "2025-04-12",\n    batas: "2025-04-10",\n  });\n  expect(nota.denda).toBe(50000);\n});') +
        p('Mungkin sebagian besar waktumu habis untuk membuat kodenya bisa dipanggil. Itu wajar, dan justru itulah hasil latihannya. Orang yang menulis tes kedua tidak perlu mengulang perjuangan itu.',
          'Beri batas satu jam. Kalau belum berhasil, tulis apa yang menghalangi, misalnya “fungsi ini langsung membaca basis data”, lalu jadikan itu pekerjaan berikutnya. Kamu pulang dengan peta, dan peta juga hasil.') },
      { id: 'empat', title: 'Langkah 4: pastikan ia ikut jalan', body:
        p('Tes yang hanya hidup di laptopmu akan basi. Masukkan ke pemeriksaan otomatis yang berjalan pada setiap perubahan. Kalau proyekmu belum punya, satu perintah yang disepakati untuk dijalankan sebelum mengirim kode sudah lumayan sebagai awal.',
          'Lalu buktikan bahwa tesnya berjaga. Ganti angka denda di kodenya, jalankan, lihat warnanya merah. Kembalikan, lihat hijau. Tes yang tidak pernah kamu lihat merah belum memberimu bukti apa pun.') +
        anatomy('Kabar untuk tim', 'Satu pesan pendek supaya orang lain tahu pintunya sudah terbuka.',
          ['Berkas denda sekarang punya satu tes.', 'Kabar utama, tanpa berlebihan.'],
          ['Cara memanggilnya bisa disalin dari sana.', 'Menurunkan ongkos bagi orang kedua.'],
          ['Kodenya belum kuubah sama sekali.', 'Menenangkan yang khawatir.']) },
      { id: 'lima', title: 'Langkah 5: berhenti di situ', body:
        p('Setelah satu tes, tanganmu akan gatal. Ada nama variabel yang buruk, ada hitungan ganda, dan kamu sedang hangat-hangatnya. Berhentilah. Kalau latihan ini berubah menjadi perombakan sehari penuh, kamu tidak akan mengulanginya, dan orang lain akan menyimpulkan bahwa menyentuh berkas itu selalu berarti kehilangan satu hari.',
          'Tulis godaanmu sebagai catatan, tutup editornya, dan pasang pengingat tujuh hari lagi untuk tes yang kedua. Setelah lima atau enam kali, tanyakan ulang pertanyaan pertama kepada tim. Kalau berkas yang disebut sudah berbeda, latihannya bekerja.') +
        table(['Pekan', 'Yang ditambah', 'Yang dicatat'],
          ['1', 'Telat dua hari', 'Cara memanggil fungsi'],
          ['2', 'Kembali tepat waktu', 'Denda nol tetap tercetak'],
          ['3', 'Telat lewat akhir pekan', 'Hari Minggu ikut dihitung'],
          ['4', 'Dua barang, satu telat', 'Denda per barang']) },
      { id: 'cek', title: 'Daftar periksa', body:
        checks('Latihan ini selesai kalau',
          'Berkasnya dipilih dari jawaban tim, tidak dari seleraku.',
          'Tesnya memeriksa sesuatu yang bisa diceritakan pengguna.',
          'Harapannya disalin dari hasil nyata.',
          'Aku sudah melihatnya merah, lalu hijau kembali.',
          'Tesnya berjalan otomatis atau lewat perintah yang disepakati.',
          'Kode aslinya tidak berubah kelakuan.',
          'Pengingat untuk tes berikutnya sudah terpasang.') +
        p('Kalau berkas itu harus diubah besok pagi, satu tes jelas kurang. Tulis beberapa di sekitar titik yang akan kamu sentuh. Latihan ini untuk hari biasa, ketika tidak ada yang mendesak dan rasa takutnya bisa dicicil dengan bunga paling rendah.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w29-36-dulu-menakutkan-sekarang-biasa',
    title: 'Dulu Menakutkan, Sekarang Kamu Buka Sambil Minum Kopi',
    excerpt: 'Pasti ada bagian kode yang pernah membuatmu gugup dan kini terasa biasa. Telusuri apa yang mengubahnya, karena resep itu bisa dipakai lagi.',
    tags: ['Belajar', 'Kode lama'],
    lead: 'Kita rajin mengingat kode yang masih menakutkan, dan lupa pada yang sudah berhenti menakutkan. Padahal yang kedua menyimpan jawaban yang kita cari untuk yang pertama.',
    sections: [
      { id: 'cari', title: 'Cari satu tempat yang sudah jinak', body:
        p('Ingat hari-hari pertamamu di sebuah proyek. Mungkin ada modul pembayaran yang kamu hindari, skrip rilis yang membuatmu menahan napas, atau tabel besar yang tidak berani kamu ubah. Sekarang kamu membukanya tanpa berpikir. Tulis namanya.',
          'Kalau tidak ada yang teringat, perluas pencariannya. Bisa jadi perintah git tertentu, alat pemantau, atau cara membaca pesan kesalahan. Bahkan di luar kode pun boleh, misalnya pertama kali berbicara di depan rapat besar. Yang dicari adalah satu perpindahan dari tegang ke biasa.') },
      { id: 'tanya', title: 'Lima pertanyaan tentang perpindahan itu', body:
        ol('Apa yang persisnya kamu takutkan waktu itu? Tulis kejadiannya.',
          'Apakah ketakutan itu pernah benar-benar terjadi? Kalau ya, seburuk apa?',
          'Apa yang paling mengubahnya: tes, seseorang yang menjelaskan, latihan berulang, atau satu kejadian buruk yang ternyata bisa dilewati?',
          'Kapan kamu sadar bahwa takutnya sudah hilang?',
          'Kalau kamu harus membawa orang baru ke tempat yang sama, bagian mana dari pengalamanmu yang bisa kamu berikan langsung?') +
        p('Pertanyaan keempat biasanya sulit dijawab. Rasa takut jarang pergi dengan pengumuman. Suatu hari kamu hanya menyadari bahwa kamu sudah lama tidak memikirkannya.') },
      { id: 'arti', title: 'Jawaban ketiga adalah resepmu', body:
        table(['Yang mengubahnya', 'Artinya bagimu', 'Cara memakainya lagi'],
          ['Tes', 'Kamu tenang kalau ada yang memberi kabar', 'Mulai tempat baru dengan satu tes'],
          ['Teman yang menjelaskan', 'Kamu belajar lewat percakapan', 'Minta diajak berkeliling, jangan menunggu dokumen'],
          ['Pengulangan', 'Kamu butuh sering menyentuhnya', 'Ambil tugas kecil di sana beberapa kali'],
          ['Kejadian buruk yang selamat', 'Kamu tahu batas terburuknya', 'Latih pembatalan sebelum dibutuhkan'],
          ['Tidak tahu', 'Mungkin gabungan', 'Perhatikan pada perpindahan berikutnya']) +
        p('Tidak ada resep yang lebih hebat daripada yang lain. Orang yang belajar lewat percakapan tidak perlu memaksa diri membaca seribu baris sendirian. Orang yang tenang karena tes tidak perlu merasa kurang gaul karena lebih suka menulis kode daripada bertanya.') },
      { id: 'jarak', title: 'Bandingkan takutmu dengan kenyataannya', body:
        p('Lihat lagi jawaban pertama dan kedua. Letakkan berdampingan.') +
        story('Contoh: modul resep di aplikasi apotek', 'Isi dengan tempatmu sendiri. Yang menarik adalah jarak antara baris pertama dan ketiga.',
          { at: 'Dulu', title: 'Yang dibayangkan', text: '“Salah ubah, semua resep pasien hilang.”', mood: 'down' },
          { at: 'Lalu', title: 'Yang terjadi', text: 'Pernah salah sekali. Urutan resep terbalik selama dua puluh menit.' },
          { at: 'Kemudian', title: 'Yang dipelajari', text: 'Datanya disimpan terpisah, tampilan tidak bisa menghapusnya.', tag: 'titik balik', mood: 'up' },
          { at: 'Sekarang', title: 'Yang tersisa', text: 'Tetap hati-hati di satu fungsi, santai di sisanya.', mood: 'up' }) +
        ul(`${b('Bayangannya jauh lebih besar daripada kejadiannya.')} Lain kali, tanyakan lebih awal: apa yang sebenarnya bisa disentuh oleh kode ini? Mengetahui batasnya sering kali cukup.`,
          `${b('Kejadiannya sama buruk atau lebih buruk.')} Takutmu waktu itu benar. Yang berubah adalah pengamannya. Pastikan pengaman itu masih ada, dan tidak hanya kamu yang tahu.`,
          `${b('Tidak pernah terjadi apa-apa.')} Bisa berarti aman, bisa berarti belum diuji. Rasa biasa karena sering melihat berbeda dari rasa biasa karena mengerti.`) },
      { id: 'terlalu', title: 'Periksa kalau sudah terlalu biasa', body:
        p('Ada sisi lain dari kode yang jinak. Kamu mungkin melewati langkah yang dulu kamu lakukan dengan teliti. Tidak lagi membaca hasil tes, tidak lagi memberi tahu orang sebelum memasang. Biasanya tidak terjadi apa-apa, dan setiap kali tidak terjadi apa-apa, langkahnya makin mudah dilewati.',
          'Tanyakan dengan jujur: kalau orang baru meniru caraku bekerja di sini, apakah ia akan aman? Kalau jawabannya tidak, kenyamananmu bertumpu pada ingatanmu sendiri. Itu bisa diperbaiki dengan menulis dua atau tiga hal yang selalu kamu periksa tanpa sadar.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih satu tempat yang masih menakutkan hari ini, lalu terapkan resep dari tabel tadi, sekali saja, dalam ukuran terkecil. Kalau resepmu percakapan, minta lima belas menit kepada seseorang yang paham. Kalau resepmu tes, tulis satu.',
          'Kemudian lakukan satu hal lagi yang tidak kalah berguna: ceritakan perpindahanmu kepada orang yang lebih baru di tim. Katakan bahwa dulu kamu juga gugup di berkas itu, lalu sebutkan apa yang menolongmu. Bagi orang yang sedang menatap kode dengan telapak tangan dingin, mengetahui bahwa rasa itu ada ujungnya bisa lebih menenangkan daripada penjelasan teknis mana pun.') },
    ],
  },
];
