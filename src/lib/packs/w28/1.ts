import { p, ul, ol, b, c, pre, quote, table, checks, story, chat, iceberg, anatomy, range, receipt, vs } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w28-01-fungsi-bernama-fixfinal2',
    title: 'Saat Kamu Bertemu Fungsi Bernama “fixFinal2”',
    excerpt: 'Tiketnya cuma menambah satu baris di slip gaji, lalu kamu tersandung fungsi bernama aneh tanpa komentar. Begini cara membacanya sebelum menyentuhnya.',
    tags: ['Kode lama', 'Debugging'],
    lead: 'Dua kata dan satu angka: fix, final, 2. Nama itu tidak menjelaskan apa yang dikerjakan fungsinya, tetapi sudah cukup untuk membuatmu melepas tangan dari keyboard sebentar.',
    sections: [
      { id: 'tiket', title: 'Tiketnya satu baris', body:
        p('Permintaannya jelas: tambahkan uang transpor ke slip gaji. Komponen lain sudah ada, dari gaji pokok sampai uang makan, jadi kamu tinggal mengikuti polanya. Setengah hari, tulismu di tiket.',
          'Lalu kamu membuka berkas perhitungannya. Lembur, potongan, tunjangan, semua masih bisa diikuti. Di bawahnya ada ' + c('fixFinal2') + ', empat puluh baris, dengan variabel ' + c('a') + ', ' + c('b') + ', dan ' + c('tmp') + '. Komentarnya tidak ada. Kamu mencari ' + c('fixFinal') + ' dan ' + c('fixFinal1') + ', dan keduanya juga tidak ada.',
          'Uang transpor harus lewat fungsi itu. Artinya, tiket yang tadi kecil sekarang punya syarat: kamu perlu tahu apa yang dikerjakan empat puluh baris ini.') },
      { id: 'dua-pertanyaan', title: 'Pisahkan “apa” dari “kenapa”', body:
        p('Kode lama terasa menakutkan karena dua pertanyaan datang bersamaan. Apa yang dilakukan kode ini? Dan kenapa ada orang yang merasa perlu melakukannya?',
          'Pertanyaan pertama bisa dijawab oleh kodenya sendiri, asal kamu sabar. Pertanyaan kedua sering tidak ada di dalam berkas. Kalau dua-duanya dikejar sekaligus, kamu akan melompat dari baris ke dugaan, lalu percaya pada dugaanmu.',
          'Jadi kerjakan yang pertama dulu, dan tulis hasilnya dalam kalimat biasa tanpa istilah kode. Untuk ' + c('fixFinal2') + ', hasilnya kira-kira begini:') +
        quote('Jumlahkan semua komponen gaji yang sudah dibulatkan. Bandingkan dengan total. Kalau berbeda, tambahkan selisihnya ke uang makan.') +
        p('Tiga kalimat itu jauh lebih mudah dipegang daripada empat puluh baris. Perhatikan juga bahwa tidak ada pendapat di dalamnya. Kata “aneh”, “salah”, dan “mungkin maksudnya” belum boleh masuk.') },
      { id: 'bukti', title: 'Cocokkan dengan hasil yang sungguhan', body:
        p('Terjemahanmu masih bisa keliru. Cara paling murah untuk mengujinya adalah membuka hasil yang pernah keluar. Ambil beberapa slip bulan lalu dan lihat kolom uang makannya.') +
        table(['Slip', 'Seharusnya', 'Tertulis', 'Selisih'],
          ['Pertama', 'Rp440.000', 'Rp440.001', '+1'],
          ['Kedua', 'Rp440.000', 'Rp440.000', '0'],
          ['Ketiga', 'Rp440.000', 'Rp439.999', '−1']) +
        p('Angka di tabel ini contoh, tetapi polanya yang perlu dibaca. Selisihnya selalu sangat kecil dan arahnya bisa dua. Kesalahan ketik tidak berperilaku serapi itu. Ada orang yang sengaja menulis kode supaya uang makan boleh meleset satu rupiah.',
          'Kata “sengaja” mengubah pekerjaanmu. Kamu sekarang berhadapan dengan sebuah keputusan yang alasannya belum kamu ketahui, dan itu diperlakukan berbeda dari bug.',
          'Bug boleh langsung dibetulkan begitu ditemukan. Keputusan perlu dipahami dulu, karena mungkin ada orang yang selama ini terbantu olehnya tanpa pernah tahu bahwa kode itu ada.') },
      { id: 'isi-nama', title: 'Yang bisa dan tidak bisa dibaca dari namanya', body:
        p('Nama buruk tetap menyimpan informasi, asal kamu tidak memaksanya menjawab hal yang tidak ia tahu.') +
        anatomy('Membedah satu nama', 'Setiap potongan memberi petunjuk tentang kejadian, bukan tentang rumus di dalamnya.',
          ['fix', 'Pernah ada yang rusak, dan perbaikannya ditaruh di ujung perhitungan.'],
          ['Final', 'Penulisnya berharap urusan ini selesai hari itu.'],
          ['2', 'Harapan tadi tidak terpenuhi. Ada percobaan sebelumnya yang diganti.']) +
        p('Yang tidak ada di sana: apa yang rusak, kenapa percobaan pertama gagal, dan siapa yang dirugikan. Tiga lubang itulah yang akan kamu cari berikutnya, lewat riwayat perubahan, pemanggil fungsi, dan orang yang memakai slipnya.') },
      { id: 'jebakan', title: 'Dua jalan pintas yang menggoda', body:
        p('Jalan pintas pertama adalah mengabaikan fungsi itu. Uang transpor ditambahkan di tempat lain, setelah ' + c('fixFinal2') + ' berjalan, supaya kamu tidak perlu menyentuhnya. Slip akan tampak benar pada beberapa contoh, lalu jumlahnya meleset pada sebagian karyawan karena komponen baru tidak ikut dihitung dalam pencocokan.',
          'Jalan pintas kedua adalah menghapusnya, karena uang makan yang meleset jelas terlihat salah. Kamu mungkin benar. Masalahnya, saat ini kamu baru bisa menunjukkan bahwa hasilnya janggal, dan belum bisa menunjukkan apa yang terjadi kalau kejanggalan itu hilang.',
          'Kedua jalan itu punya sumber yang sama: ingin segera kembali ke tiket semula. Wajar sekali. Tetapi memahami fungsi ini sudah menjadi bagian dari tiketnya.',
          'Kalau ada yang bertanya kenapa belum ada kode baru sampai siang, kamu bisa menunjukkan tiga kalimat terjemahan tadi. Itu hasil kerja yang nyata, dan orang yang menangani slip berikutnya akan ikut memakainya.') },
      { id: 'mulai', title: 'Sebelum mengetik apa pun', body:
        p('Tutup bagian pertama ini dengan tiga catatan pendek di tiket: apa yang dikerjakan fungsinya dalam kalimat biasa, bukti dari hasil lama, dan hal yang belum kamu tahu. Lalu kabari bahwa perkiraan setengah hari sedang ditinjau ulang.',
          'Tidak semua fungsi bernama aneh butuh perlakuan ini. Kalau ia hanya mengatur warna baris tabel, coba ubah dan lihat hasilnya. Untuk kode yang menyentuh uang, stok, nilai, atau hak orang, luangkan waktu membacanya sampai kamu bisa menceritakannya kepada orang lain. ' + b('Kalau kamu belum bisa menceritakan apa yang dikerjakannya, kamu belum siap mengubahnya.')) },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w28-02-uang-makan-lebih-satu-rupiah',
    title: 'Uang Makan Lebih Satu Rupiah dan Tombol Hapus di Depanmu',
    excerpt: 'Kamu menemukan kode yang sengaja membuat angka meleset sedikit, dan tanganmu sudah di atas tombol hapus. Isi sepuluh menit berikutnya dengan ini.',
    tags: ['Kode lama', 'Kebiasaan kerja'],
    lead: 'Empat puluh baris kode, dan satu-satunya pekerjaannya adalah membuat uang makan orang berubah satu rupiah. Kursormu berkedip tepat di awal fungsi itu.',
    sections: [
      { id: 'rasa', title: 'Rasa yakin yang datang mendadak', body:
        p('Momen ini punya rasa yang khas. Beberapa menit sebelumnya kamu bingung, lalu tiba-tiba semuanya jelas: oh, ini kode yang salah. Uang makan mestinya Rp440.000, di slip tertulis Rp440.001, dan fungsi inilah pelakunya.',
          'Kebingungan yang berubah menjadi jawaban terasa menyenangkan. Karena itu, jarang ada yang memeriksa jawabannya dua kali. Kamu sudah lelah membaca variabel ' + c('tmp') + ', dan “hapus saja” adalah kalimat penutup yang sangat menarik.',
          'Ada juga sedikit rasa bangga di sana. Menemukan kesalahan yang dilewatkan semua orang membuatmu merasa teliti. Padahal kalau semua orang melewatinya selama bertahun-tahun, mungkin ada baiknya bertanya kenapa hal itu tidak pernah menjadi masalah.') },
      { id: 'terjadi', title: 'Yang sebenarnya baru kamu ketahui', body:
        p('Kalau ditulis jujur, pengetahuanmu saat itu lebih sedikit daripada rasa yakinmu.') +
        iceberg('Satu rupiah di slip gaji', 'Kamu baru melihat bagian atas. Keputusan menghapus butuh bagian bawah juga.', 'Uang makan meleset satu rupiah',
          'Kenapa ada yang repot menulisnya', 'Sejak kapan, dan setelah kejadian apa', 'Siapa yang bergantung pada hasil ini', 'Apa yang muncul kalau ia hilang') +
        p('Kamu tahu apa yang dilakukan kode itu. Kamu belum tahu masalah apa yang ia tahan. Selama daftar di bawah permukaan masih kosong, tombol hapus adalah tebakan dengan akibat di hari gajian.') },
      { id: 'tanda', title: 'Tanda bahwa ini disengaja', body:
        p('Bug dan keputusan aneh bisa tampak mirip. Beberapa ciri condong ke keputusan yang disengaja:') +
        ul('Perilakunya punya syarat. Ada ' + c('if') + ' yang memeriksa keadaan tertentu sebelum bertindak.',
          'Besarnya terkendali. Selisihnya selalu satu dua rupiah, tidak pernah liar.',
          'Letaknya aneh tetapi tepat, misalnya di langkah paling akhir setelah semua hitungan selesai.',
          'Usianya panjang dan tidak ada yang mengeluh. Kesalahan pada gaji biasanya cepat ditemukan pemiliknya.') +
        p('Tidak satu pun dari ini adalah bukti pasti. Kalau dua atau tiga muncul bersamaan, anggap ada orang yang pernah memikirkannya, sampai kamu menemukan alasan untuk berpendapat lain.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Tujuan sepuluh menit ini sederhana: mengubah rasa yakin menjadi pertanyaan yang bisa dicari jawabannya. Belum ada kode yang diubah.') +
        story('Dari ingin menghapus ke tahu harus bertanya apa', 'Pembagian waktunya contoh. Kalau menit kelima sudah memberi jawaban, berhenti di sana.',
          { at: 'Menit 0–2', title: 'Lepaskan tangan', text: 'Jangan menghapus “sekadar mencoba” di cabang yang sama dengan tiketmu.' },
          { at: 'Menit 2–4', title: 'Tulis perilakunya', text: 'Satu kalimat: kalau keadaan X, kode ini mengubah Y sebanyak Z.' },
          { at: 'Menit 4–7', title: 'Buka tiga hasil lama', text: 'Pilih yang lebih, yang pas, dan yang kurang. Jumlahkan semua rinciannya.', tag: 'petunjuk terbesar' },
          { at: 'Menit 7–9', title: 'Tulis satu pertanyaan', text: '“Apa yang rusak kalau selisih ini tidak ditaruh di mana pun?”', mood: 'up' },
          { at: 'Menit 10', title: 'Pilih tujuan berikutnya', text: 'Riwayat perubahan, pemanggil fungsi, atau orang yang memakai slipnya.', mood: 'up' }) +
        p('Menit keempat sampai ketujuh paling sering dilompati. Padahal ketika rincian slip dijumlahkan, kamu akan melihat bahwa jumlahnya selalu cocok dengan angka di bawah. Kalau satu rupiah itu dibuang, kecocokannya ikut hilang. Alasannya mulai kelihatan tanpa perlu membuka apa pun lagi.',
          'Kalau temanmu lewat dan bertanya sedang apa, ceritakan pertanyaan di menit kesembilan itu. Orang yang sudah lama di tim sering bisa menjawabnya sambil berdiri, dan kamu menghemat satu jam pencarian.') },
      { id: 'terlanjur', title: 'Kalau sudah telanjur dihapus', body:
        p('Selama perubahan itu masih di laptopmu, tidak ada masalah. Kembalikan, lalu jalankan versi dengan dan tanpa fungsi itu pada data yang sama. Kesalahanmu justru menjadi percobaan yang berguna.',
          'Kalau sudah ikut dirilis, jangan menunggu ada yang mengeluh. Kabari orang yang memakai hasilnya sebelum mereka menemukannya sendiri:') +
        chat('Kabar yang lebih baik datang lebih awal', 'Sebutkan yang berubah, akibatnya, dan kapan dipulihkan.',
          { who: 'Kamu', text: 'Bu, pagi tadi ada perubahan di hitungan slip. Sebagian rincian bisa beda satu rupiah dari totalnya.', me: true },
          { who: 'Kamu', text: 'Sudah saya kembalikan. Tolong slip yang dicetak sebelum jam 11 jangan dikirim dulu, ya.', me: true },
          { who: 'Keuangan', text: 'Oke, saya tahan. Untung belum saya bagikan.' }) },
      { id: 'pengecualian', title: 'Kapan boleh langsung menghapus', body:
        p('Kalau satu rupiah itu ada di halaman contoh yang tidak dipakai siapa pun, hapus saja. Begitu juga kode yang tidak pernah dipanggil dan masih tersimpan di riwayat Git, karena ia bisa diambil kembali kapan pun.',
          'Untuk angka yang sampai ke tangan orang lain, pegang satu kebiasaan: ucapkan dulu dugaan terkuatmu tentang alasan kode itu ada. Kalau yang keluar hanya “penulisnya salah”, kamu belum punya dugaan. Kamu baru punya rasa kesal, dan rasa kesal boleh ditunda sepuluh menit.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w28-03-nama-jelek-menyimpan-sejarah',
    title: 'Nama yang Jelek pun Menyimpan Sejarah',
    excerpt: 'Akhiran baru, lama, temp, dan angka dua sering muncul di tempat orang pernah kesulitan. Baca sebagai rambu, lalu sesuaikan kecepatanmu di sana.',
    tags: ['Penamaan', 'Kode lama'],
    lead: 'Nama yang baik memberi tahu apa isi sebuah kotak. Nama yang buruk sering memberi tahu hal lain yang sama berharganya: apa yang terjadi di sekitar kotak itu.',
    sections: [
      { id: 'prinsip', title: 'Nama ditulis oleh keadaan', body:
        p('Sebuah aplikasi nilai sekolah punya fungsi ' + c('hitungRapor') + ', lalu di bawahnya ' + c('hitungRaporBaru') + ', dan di berkas lain ' + c('hitungRaporBaruFix') + '. Tidak ada orang yang merancang nama seperti itu di papan tulis. Nama-nama itu tumbuh satu per satu, setiap kali ada keadaan yang memaksa.',
          'Prinsipnya begini: ' + b('nama yang tidak menjelaskan fungsi biasanya menjelaskan kejadian.') + ' Kata seperti “fix”, “baru”, “temp”, dan “jangan dihapus” muncul ketika orang bekerja sambil menjaga sesuatu yang sudah berjalan. Mereka menambah di samping karena tidak yakin aman mengubah yang di tengah.',
          'Ketidakyakinan itulah informasinya. Kalau penulis yang sedang memegang kodenya saja ragu, kamu yang baru datang punya alasan lebih besar untuk berjalan pelan.',
          'Berjalan pelan di sini artinya konkret: baca satu kali lebih banyak, uji satu keadaan lebih banyak, dan jangan menggabungkan perubahan di area itu dengan pekerjaan lain.') },
      { id: 'kamus', title: 'Kamus kecil nama yang tumbuh', body:
        table(['Pola nama', 'Kejadian yang mungkin di baliknya', 'Yang perlu dicek'],
          [c('...Baru') + ' dan ' + c('...Lama'), 'Ada perpindahan yang belum tuntas', 'Apakah versi lama masih dipanggil'],
          [c('...2') + ', ' + c('...Final'), 'Percobaan pertama tidak cukup', 'Pesan perubahan saat angka itu muncul'],
          [c('temp...') + ', ' + c('sementara...'), 'Tambalan yang tidak pernah dilepas', 'Apa yang dulu ditunggu'],
          [c('...JanganDihapus'), 'Pernah dihapus, lalu ada yang rusak', 'Siapa pemakainya di luar kode'],
          [c('cekKhususCabang3'), 'Satu pelanggan atau tempat punya aturan sendiri', 'Apakah aturannya masih berlaku']) +
        p('Kolom tengah berisi dugaan, dan kolom kanan mengubahnya menjadi pemeriksaan. Jangan berhenti di kolom tengah. Nama hanya menunjukkan arah untuk mulai mencari.') },
      { id: 'kenapa', title: 'Kenapa sinyalnya cukup bisa dipercaya', body:
        p('Memberi nama yang bagus butuh dua hal: pemahaman dan waktu. Saat salah satunya kurang, nama menjadi hal pertama yang dikorbankan, karena program tetap berjalan dengan nama apa pun. Jadi nama buruk menandai titik ketika pemahaman atau waktu sedang menipis.',
          'Titik seperti itu juga yang rawan menyimpan kasus khusus. Rapor harus dibagikan besok, satu kelas ternyata punya bobot ujian berbeda, lalu seseorang menambah cabang baru dan memberinya nama seadanya. Aturan bobot itu nyata. Hanya namanya yang tidak sempat dibuat layak.',
          'Karena itu, dugaan “ini pasti sampah” sering meleset. Semakin terdesak keadaannya, semakin besar kemungkinan yang ditambahkan adalah sesuatu yang benar-benar dibutuhkan orang pada hari itu.') +
        vs('Dua cara menanggapi nama yang sama', 'Reaksi pertama', 'Reaksi yang menolong',
          ['Penulisnya asal-asalan', 'Penulisnya sedang terdesak'], ['Ganti namanya sekarang', 'Cari tahu isinya, lalu ganti'], ['Lewati, bukan urusanku', 'Tandai sebagai area rawan']) },
      { id: 'domain-lain', title: 'Dapur, lemari arsip, dan stiker di pompa', body:
        p('Kamu pernah melihat hal serupa di luar kode. Di dapur sebuah warung ada toples berlabel “GARAM YANG BENAR”. Label itu tidak menjelaskan garamnya. Ia bercerita bahwa pernah ada garam yang salah, mungkin sampai masuk ke masakan.',
          'Di ruang mesin sebuah gedung, sakelar pompa ditempeli stiker “jangan dimatikan walau malam”. Orang baru bisa menganggapnya berlebihan. Orang yang bijak akan bertanya apa yang terjadi malam itu.',
          'Label semacam ini lahir dari kejadian. Itulah sebabnya ia terdengar canggung, terlalu spesifik, dan tidak bisa ditebak dari benda yang ditempelinya.',
          'Penjaga gedung yang mengganti stiker itu dengan tulisan “Sakelar Pompa” membuat ruangannya lebih rapi, sekaligus menghapus satu-satunya peringatan yang ada. Merapikan nama tanpa memindahkan ceritanya punya akibat yang sama.') },
      { id: 'retak', title: 'Kapan prinsip ini menipu', body:
        p('Ada nama buruk yang memang tidak menyimpan apa-apa. Kode hasil salinan contoh dari internet sering membawa nama ' + c('foo') + ' atau ' + c('test1') + ' yang tidak pernah diganti. Kode yang dihasilkan alat otomatis juga bisa bernama aneh tanpa cerita manusia di belakangnya.',
          'Arah sebaliknya lebih berbahaya. Nama yang rapi bisa menyembunyikan sejarah yang rumit. Fungsi bernama ' + c('hitungTotal') + ' terdengar bersih, padahal di dalamnya ada tujuh pengecualian. Ketiadaan nama aneh tidak berarti jalannya aman, jadi perlakukan nama sebagai satu rambu di antara rambu lain: panjang fungsi, banyaknya cabang, dan seberapa sering berkas itu diubah.') },
      { id: 'pakai', title: 'Memakainya di pekerjaan sehari-hari', body:
        p('Saat memulai tiket di area yang belum kamu kenal, cari dulu kata-kata seperti fix, baru, lama, temp, dan khusus di folder yang akan kamu sentuh.',
          'Pencarian teks biasa di editor sudah cukup, tanpa alat tambahan. Dalam satu menit kamu punya gambaran kasar tentang tempat orang pernah kesulitan.',
          'Setelah paham isinya, ganti nama itu dengan nama yang menjelaskan tugasnya, dan pindahkan sejarahnya ke komentar atau pesan perubahan. Nama untuk tugas, catatan untuk sejarah. Orang berikutnya tidak perlu lagi menebak dari label toples.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w28-04-tiket-kecil-kode-sederhana',
    title: 'Mitos: Tiketnya Kecil, Jadi Kodenya Pasti Sederhana',
    excerpt: 'Satu baris baru di struk ojek terlihat seperti kerja satu jam. Lihat kenapa waktu membaca tetangganya harus masuk ke perkiraanmu sejak awal.',
    tags: ['Estimasi', 'Kode lama'],
    lead: '“Tambahkan biaya parkir di struk perjalanan.” Satu baris teks dan satu angka. Kamu menulis dua jam di papan kerja, dan pada hari ketiga kamu masih membaca.',
    sections: [
      { id: 'masuk-akal', title: 'Dugaan yang wajar', body:
        p('Mitos ini lahir dari pengalaman yang baik. Di proyek yang baru kamu buat sendiri, baris baru di layar memang setara dengan sedikit kode. Kamu tahu di mana letak semuanya, jadi waktu mengetik hampir sama dengan waktu kerja.',
          'Lalu kamu pindah ke aplikasi ojek yang sudah berjalan bertahun-tahun, dan aturan itu ikut terbawa. Layarnya sederhana. Struk hanya berisi tarif, biaya layanan, dan total. Ukuran pekerjaan pun dihitung dari jumlah hal yang terlihat berubah.',
          'Yang tidak tampak di layar adalah pemahaman yang dulu kamu punya gratis. Di kode milik orang lain, pemahaman itu harus dibeli dengan waktu.',
          'Satu hal lagi membuat mitos ini awet: tiket kecil yang meleset jarang dibahas. Ia terlalu kecil untuk masuk evaluasi, jadi tidak ada yang sadar bahwa kejadiannya berulang setiap beberapa hari.') },
      { id: 'struk', title: 'Dua jam itu habis di mana', body:
        p('Mari bongkar tiket parkir tadi. Angkanya contoh, dan kamu bisa menyusun versi sendiri dari pekerjaan terakhirmu.') +
        receipt('Struk: “cuma tambah biaya parkir”', 'Mengetik adalah baris yang paling murah.', 'sekitar tiga hari',
          ['Mencari tempat total dihitung', '3 jam'],
          ['Memahami kenapa promo dihitung dua kali', '5 jam'],
          ['Bertanya apakah parkir ikut dipotong komisi', '1 hari menunggu'],
          ['Menulis kodenya', '1 jam'],
          ['Mengecek struk lama tetap sama', '4 jam']) +
        p('Pertanyaan soal komisi adalah kejutan yang khas. Tidak ada yang menyebutnya di tiket, sebab dari sisi peminta jawabannya “jelas”. Dari sisi kode, biaya parkir harus masuk ke salah satu dari dua jumlah, dan pilihannya menentukan uang yang diterima pengemudi.') },
      { id: 'biaya', title: 'Kerugian yang tidak tampak di papan', body:
        p('Perkiraan yang terlalu kecil menekan bagian yang paling mudah dikorbankan, yaitu membaca. Mengetik tidak bisa dilewati karena fiturnya tidak akan ada. Membaca bisa, dan tidak ada yang tahu sampai sesuatu rusak.',
          'Akibatnya kamu menambah baris di tempat pertama yang tampak cocok. Struknya benar, tetapi laporan pendapatan pengemudi tidak memasukkan parkir karena dihitung di jalur lain. Perbaikannya datang sebagai tiket baru, dan ongkosnya tidak pernah tercatat pada tiket yang pertama.',
          'Ada juga kerugian pada dirimu. Tiga hari untuk “tiket dua jam” terasa seperti ketidakmampuan, padahal yang keliru adalah angka dua jam itu.',
          'Kalau berulang, kamu mulai menambah angka diam-diam tanpa menjelaskan sebabnya. Timmu pun kehilangan kesempatan untuk tahu bagian kode mana yang paling mahal disentuh.') },
      { id: 'ganti', title: 'Hitung dari tetangganya', body:
        p('Gantinya: perkirakan dari tempat perubahan itu harus masuk. Sebelum menyebut angka, buka berkasnya selama lima belas menit dan jawab empat hal.') +
        ol('Pernahkah aku mengubah berkas ini sebelumnya?',
          'Bisakah aku menjelaskan fungsi di atas dan di bawah tempat perubahanku?',
          'Adakah tes atau contoh hasil yang bisa memberi tahu kalau aku merusak sesuatu?',
          'Adakah nama, cabang, atau angka yang tidak kupahami di jalurnya?') +
        p('Kalau jawabannya banyak yang kurang enak, tambahkan waktu membaca sebagai baris tersendiri. Menyebutnya terpisah lebih jujur daripada diam-diam melipatgandakan angka.') +
        range('Tiket yang sama, dua keadaan', 'Contoh rentang. Lebar batangnya menunjukkan seberapa banyak yang belum diketahui.', 'jam', 30,
          { name: 'Kode yang kamu kenal', from: 2, to: 4, note: 'hampir semuanya mengetik' },
          { name: 'Kode asing, setelah 15 menit melihat', from: 8, to: 28, note: 'lebih dari separuh membaca' }) },
      { id: 'benar', title: 'Saat mitosnya memang benar', body:
        p('Ada tiket kecil yang jujur. Mengganti teks “Biaya layanan” menjadi “Biaya aplikasi” di aplikasi yang teksnya terkumpul di satu berkas memang selesai dalam beberapa menit. Struktur yang rapi membuat ukuran di layar dan ukuran di kode saling mendekati.',
          'Kode yang baru kamu sentuh dua hari lalu juga termasuk. Pemahamannya masih hangat, jadi kamu tidak perlu membelinya lagi.',
          'Bedakan dengan satu tanda: apakah kamu bisa menyebut nama berkas dan fungsi yang akan berubah sebelum membuka editor? Kalau bisa, angka kecilmu punya dasar. Kalau tidak, kamu sedang mengukur layar.',
          'Pertanyaan itu juga enak dipakai saat tim menaksir bersama. Orang yang bisa menyebut nama berkasnya sebaiknya bicara lebih dulu, karena angkanya berdasar pada tempat yang ia kenal.') },
      { id: 'sampaikan', title: 'Mengatakannya tanpa terdengar mengeluh', body:
        p('Peminta tidak perlu mendengar betapa berantakannya kode lama. Ia perlu tahu bagian mana yang belum pasti dan kapan akan pasti.') +
        quote('“Menampilkan barisnya sebentar. Yang belum kutahu, apakah parkir ikut dihitung di pendapatan pengemudi, karena hitungannya ada di dua tempat. Beri aku setengah hari untuk memeriksa, sesudah itu kusebutkan tanggalnya.”') +
        p('Setengah hari untuk memeriksa hampir selalu disetujui, sebab hasilnya jelas: sebuah tanggal yang bisa dipegang. Dan kalau setelah diperiksa ternyata memang dua jam, kamu membawa kabar baik.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w28-05-ikuti-satu-angka',
    title: 'Ikuti Satu Angka Sungguhan sampai Fungsinya Bicara',
    excerpt: 'Variabel bernama a, b, dan tmp jadi jelas setelah kamu menjalankannya di kertas dengan satu data nyata. Contoh lengkap: fungsi denda perpustakaan.',
    tags: ['Debugging', 'Kode lama'],
    lead: 'Membaca kode kusut dari atas ke bawah membuat mata lelah dan kepala tetap kosong. Coba pegang satu angka saja, lalu ikuti ke mana ia pergi.',
    sections: [
      { id: 'bahan', title: 'Fungsi yang akan dibaca', body:
        p('Anggap kamu menemukan ini di aplikasi perpustakaan. Tidak ada komentar, dan namanya tidak menolong.') +
        pre('function hitung(a, b) {\n  let tmp = a - b;\n  if (tmp > 2) {\n    tmp = tmp - 2;\n    tmp = tmp * 500;\n  } else {\n    tmp = 0;\n  }\n  if (tmp > 20000) tmp = 20000;\n  return tmp;\n}') +
        p('Masalah terbesarnya ada pada ' + c('tmp') + '. Satu variabel itu berganti arti beberapa kali, jadi kalimat “tmp adalah ...” tidak pernah bisa kamu selesaikan. Metode ini memecahkannya dengan melihat nilai pada setiap titik.') },
      { id: 'langkah', title: 'Empat langkahnya', body:
        ol(b('Ambil satu data nyata yang sudah disamarkan.') + ' Cari pemanggil fungsinya untuk tahu apa yang masuk. Di sini, pemanggilnya mengirim jumlah hari buku dipinjam dan jumlah hari yang diizinkan. Nama peminjam tidak dibutuhkan, jadi jangan ikut disalin.',
          b('Tulis nilainya di kertas.') + ' Misalnya 12 dan 7.',
          b('Jalankan baris demi baris.') + ' Setiap baris yang mengubah nilai mendapat satu baris di kertas.',
          b('Beri nama dengan katamu sendiri') + ' setiap kali nilainya berubah. Nama itu boleh panjang dan boleh canggung.') +
        p('Kenapa kertas? Karena kertas memaksamu menulis nilai sebelum melompat ke baris berikutnya. Debugger juga bisa, asal kamu tetap menuliskan nama di langkah keempat. Tanpa nama, kamu hanya menonton angka lewat.',
          'Untuk fungsi sepuluh baris seperti ini, satu putaran makan waktu sekitar lima menit. Itu lebih singkat daripada membaca ulang kode yang sama lima kali sambil berharap artinya muncul sendiri.') },
      { id: 'putaran', title: 'Putaran pertama, ditulis penuh', body:
        table(['Baris', 'Nilai tmp', 'Nama versi kamu'],
          [c('tmp = a - b'), '12 − 7 = 5', 'hari terlambat'],
          [c('tmp > 2'), 'ya', 'melewati masa tenggang?'],
          [c('tmp - 2'), '3', 'hari yang kena denda'],
          [c('tmp * 500'), '1.500', 'denda dalam rupiah'],
          [c('tmp > 20000'), 'tidak', 'melewati batas atas?'],
          [c('return tmp'), '1.500', 'denda yang ditagih']) +
        p('Kolom kanan adalah hasil sebenarnya. Dari satu variabel ' + c('tmp') + ', kamu menemukan tiga hal berbeda: hari terlambat, hari kena denda, dan denda. Angka 2, 500, dan 20.000 juga mendapat arti: masa tenggang, tarif harian, dan batas atas.',
          'Sekarang bandingkan dengan kenyataan. Kalau catatan perpustakaan untuk peminjaman itu menunjukkan denda Rp1.500, pembacaanmu cocok. Kalau berbeda, ada langkah lain di luar fungsi ini, dan itu temuan yang penting.') },
      { id: 'tepi', title: 'Putaran kedua untuk bagian yang terlewat', body:
        p('Satu data hanya melewati satu jalur. Bagian ' + c('else') + ' dan batas atas belum pernah kamu injak. Pilih angka yang memaksa kode masuk ke sana:') +
        ul('Terlambat tepat 2 hari: hasilnya 0. Artinya, dua hari pertama gratis, termasuk hari kedua.',
          'Terlambat 3 hari: hasilnya 500. Yang didenda hanya satu hari, karena masa tenggang tetap dikurangkan.',
          'Terlambat 60 hari: 58 × 500 = 29.000, lalu dipotong menjadi 20.000.') +
        p('Angka di sekitar batas paling banyak bercerita. Pada hari ketiga, orang bisa menduga dendanya 1.500, padahal kodenya menagih 500. Apakah itu sesuai aturan perpustakaan? Kamu belum tahu, tetapi sekarang pertanyaannya bisa diajukan kepada petugas dalam satu kalimat.') },
      { id: 'pindahkan', title: 'Pindahkan nama dari kertas ke kode', body:
        p('Setelah paham, nama-nama tadi tinggal disalin. Hasil hitungannya harus sama persis.') +
        pre('const MASA_TENGGANG = 2;\nconst TARIF_HARIAN = 500;\nconst DENDA_MAKSIMAL = 20000;\n\nfunction hitungDenda(hariDipinjam, hariDiizinkan) {\n  const terlambat = hariDipinjam - hariDiizinkan;\n  const kenaDenda = Math.max(0, terlambat - MASA_TENGGANG);\n  return Math.min(kenaDenda * TARIF_HARIAN, DENDA_MAKSIMAL);\n}') +
        p('Jalankan keempat angka dari kertasmu pada versi baru: 5, 2, 3, dan 60 hari terlambat harus memberi 1.500, 0, 500, dan 20.000. Kertas itu baru saja berubah menjadi tes. Simpan sebagai tes sungguhan di repo supaya orang lain tidak perlu mengulang.') },
      { id: 'cek', title: 'Daftar periksa dan batasnya', body:
        checks('Sebelum bilang “aku paham fungsi ini”',
          'Aku memakai data nyata yang identitasnya sudah dihilangkan.',
          'Setiap perubahan nilai punya nama dengan kataku sendiri.',
          'Hasil di kertas cocok dengan hasil yang tercatat.',
          'Setiap cabang sudah dilewati minimal satu angka.',
          'Pertanyaan yang tersisa sudah kutulis untuk ditanyakan.') +
        p('Cara ini cocok untuk hitungan dan aturan. Untuk kode yang hasilnya bergantung pada urutan kejadian, seperti dua orang memesan kursi bersamaan, satu angka di kertas tidak cukup. Di sana kamu perlu garis waktu.',
          'Fungsi ratusan baris juga terlalu panjang untuk sekali jalan. Potong di titik ketika sebuah nilai selesai dihitung, ikuti potongan itu dulu, lalu lanjutkan. Biasanya potongan pertama sudah membuat potongan kedua lebih mudah ditebak.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w28-06-nama-teraneh-di-proyekmu',
    title: 'Nama Teraneh di Proyekmu, dan Apa yang Ia Ungkapkan',
    excerpt: 'Pilih satu fungsi, berkas, atau tabel yang namanya selalu kamu lewati sambil menghela napas. Lima pertanyaan ini membantumu melihat apa yang ditunda.',
    tags: ['Penamaan', 'Refleksi'],
    lead: 'Hampir setiap proyek punya satu nama yang membuat orang tersenyum kecut. Semua tahu letaknya, semua pernah melewatinya, dan jarang ada yang benar-benar masuk.',
    sections: [
      { id: 'pilih', title: 'Pilih satu nama dulu', body:
        p('Jangan membuat daftar. Ambil satu yang langsung muncul di kepalamu: tabel ' + c('data_new_old') + ', berkas ' + c('utilsLagi.js') + ', atau kolom ' + c('status3') + '. Nama yang muncul pertama biasanya nama yang paling sering mengganggumu.',
          'Tulis di kertas atau catatan. Lalu jawab pertanyaan berikut tanpa membuka editor. Yang ingin kamu lihat adalah apa yang sudah kamu ketahui sekarang, sebelum sempat mencari.',
          'Kalau kamu bekerja sendirian di proyek pribadi, latihan ini tetap berlaku. Nama aneh buatanmu enam bulan lalu sama misteriusnya dengan nama buatan orang lain, dan kamu tidak punya siapa pun untuk disalahkan selain dirimu yang waktu itu sedang mengantuk.') },
      { id: 'satu', title: 'Bisakah kamu menjelaskan gunanya dalam satu kalimat?', body:
        ul(b('Bisa, dan kamu yakin.') + ' Berarti kamu termasuk sedikit orang yang tahu, dan pengetahuan itu saat ini hanya tinggal di kepalamu. Satu komentar darimu bernilai lebih besar daripada yang kamu kira.',
          b('Bisa, tetapi diawali “kayaknya”.') + ' Kamu bekerja di atas dugaan. Mungkin selama ini tidak masalah karena kamu belum pernah harus mengubahnya.',
          b('Tidak bisa.') + ' Ini jawaban yang paling umum dan tidak memalukan. Pertanyaan berikutnya adalah seberapa sering kode yang kamu tulis lewat di dekatnya.') },
      { id: 'dua', title: 'Apa yang kamu lakukan setiap kali melewatinya?', body:
        p('Cara orang menghindar meninggalkan pola. Coba cocokkan dengan kebiasaanmu:') +
        table(['Kebiasaanmu', 'Yang mungkin terjadi'],
          ['Memutar lewat jalan lain', 'Kamu menambah jalur kedua, dan orang berikutnya akan bingung memilih'],
          ['Menyalin isinya ke tempat baru', 'Sekarang ada dua salinan dengan nasib berbeda'],
          ['Menitipkan perubahan kepada satu rekan tertentu', 'Tim bergantung pada satu orang tanpa pernah memutuskannya'],
          ['Bercanda tentangnya, lalu lanjut', 'Semua sepakat ada masalah, belum ada yang memiliki masalahnya']) +
        p('Tidak satu pun kebiasaan itu lahir dari kemalasan. Semuanya cara yang masuk akal untuk menyelesaikan pekerjaan hari ini. Harganya saja yang dibayar pelan-pelan oleh seluruh tim.',
          'Coba perhatikan juga berapa kali kejadiannya. Memutar sekali setahun masih murah. Memutar setiap kali ada tiket baru berarti nama itu sudah menjadi biaya tetap, dan setengah jam untuk memahaminya akan cepat terbayar.') },
      { id: 'tiga', title: 'Kejadian apa yang bisa melahirkan nama itu?', body:
        p('Karang tiga kemungkinan, dan usahakan ketiganya masuk akal. Untuk tabel ' + c('data_new_old') + ' misalnya: ada pemindahan data yang berhenti di tengah, ada laporan yang hanya bisa membaca bentuk lama, atau ada percobaan yang lupa dibersihkan.',
          'Latihan ini punya dua manfaat. Pertama, tiga kemungkinan membuatmu sulit terlalu percaya pada satu cerita. Kedua, setiap kemungkinan menunjuk ke tempat pencarian yang berbeda. Yang pertama dijawab oleh riwayat perubahan, yang kedua oleh pemakai laporan, dan yang ketiga oleh pencarian pemanggil.',
          'Kalau yang terpikir hanya “penulisnya ngawur”, coba ingat hari paling sibukmu tahun lalu. Nama seperti apa yang kamu buat hari itu?') },
      { id: 'empat', title: 'Apa akibatnya kalau besok ia hilang?', body:
        ul(b('“Tidak ada apa-apa.”') + ' Dugaan yang bagus dan bisa diuji. Cari pemanggilnya, periksa pekerjaan terjadwal, lalu hapus dengan tenang.',
          b('“Ada yang rusak, tapi aku tidak tahu apa.”') + ' Inilah kandidat terbaik untuk dipelajari. Rasa takut tanpa rincian adalah tanda pengetahuan yang hilang dari tim.',
          b('“Aku tahu persis apa yang rusak.”') + ' Tuliskan kalimat itu di dekat kodenya hari ini juga. Kamu sudah punya isi komentarnya.') +
        p('Perhatikan jawaban mana yang keluar paling cepat. Itulah yang sebenarnya kamu percaya, termasuk ketika kamu belum pernah memeriksanya.',
          'Kepercayaan seperti ini menentukan perilaku tim lebih kuat daripada dokumen mana pun. Kalau semua orang percaya sebuah tabel berbahaya, tabel itu akan hidup selamanya, entah kepercayaannya benar atau tidak.') },
      { id: 'langkah', title: 'Satu langkah untuk nama itu', body:
        p('Kamu tidak perlu membereskan semuanya. Pilih satu langkah sesuai jawabanmu, dan batasi setengah jam:') +
        checks('Pilih satu saja',
          'Tulis komentar satu kalimat tentang gunanya, kalau kamu tahu.',
          'Buka perubahan yang pertama kali memperkenalkan nama itu, lalu catat alasannya.',
          'Tanyakan kepada rekan yang paling lama di tim: “Ini dulu dibuat karena apa?”',
          'Ganti namanya, kalau gunanya sudah pasti dan pemakainya sudah kamu cari.') +
        p('Kalau setelah setengah jam gunanya masih gelap, tulis juga hal itu. “Belum jelas gunanya, sudah dicek riwayat dan pemanggil” tetap lebih berguna daripada nama aneh yang dibiarkan sendirian.',
          'Bandingkan hasilnya dengan tiga kemungkinan yang kamu karang tadi. Kadang salah satunya tepat. Sering kali jawabannya cerita keempat yang tidak terpikir sama sekali, dan di situlah kamu merasakan kenapa menebak saja tidak cukup.') },
    ],
  },
];
