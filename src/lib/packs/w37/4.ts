import { p, ul, ol, b, quote, table, vs, checks, story, chat, fig, node, arr, row, receipt, stack, dots, halve } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w37-19-tenggat-luar-di-kalender-tim',
    title: 'Memindahkan Tenggat Luar ke Kalender Tim',
    excerpt: 'Surat dari luar hanya memberi satu tanggal, yaitu kapan harus selesai. Dua tanggal lain yang lebih berguna harus kamu hitung dan pasang sendiri.',
    tags: ['Perencanaan', 'Tenggat'],
    lead: 'Tanggal yang ada di surat adalah tanggal terakhir ketika kamu masih boleh terlambat. Untuk bekerja dengan tenang, kamu membutuhkan tanggal yang tidak ada di surat itu.',
    sections: [
      { id: 'satu', title: 'Satu tanggal yang menyesatkan', body:
        p('Sebuah rumah sakit daerah memakai aplikasi pendaftaran pasien yang terhubung ke layanan jaminan kesehatan. Suatu hari datang pemberitahuan: cara masuk ke layanan itu berganti, dan cara lama ditutup pada akhir bulan depan. Kamu menulis satu baris di kalender: “Batas ganti cara masuk”.',
          'Baris itu benar dan hampir tidak berguna. Ketika kalender mengingatkanmu, harinya adalah hari terakhir. Tidak ada lagi yang bisa dilakukan selain berharap semuanya sudah beres. Mengingatkan sepekan sebelumnya pun belum tentu menolong, sebab tidak ada yang tahu apakah sepekan itu cukup.',
          'Tenggat memberi tahu kapan pintunya ditutup. Ia tidak memberi tahu berapa lama perjalanan menuju pintu tersebut.') +
        p('Pihak luar juga tidak salah karena hanya mencantumkan satu tanggal. Mereka mengirim surat yang sama ke ribuan penerima dengan keadaan berbeda-beda. Rumah sakit yang satu butuh sepekan, yang lain tiga bulan. Hanya kamu yang tahu berapa panjang jalan di tempatmu.') },
      { id: 'mundur', title: 'Berjalan mundur dari pintu', body:
        p('Mulailah dari tanggal tenggat dan bergerak ke belakang. Pada setiap langkah, tanyakan: sebelum ini terjadi, apa yang harus sudah selesai, dan berapa lama?') +
        fig('Dibaca dari kanan ke kiri', 'Angka contoh, dalam hari kerja. Kotak yang disorot adalah hasil hitungannya.',
          row(node('Mulai', 'hari ke-0', true), arr(), node('Mengerjakan', '8 hari'), arr(), node('Menguji', '4 hari di loket'), arr(), node('Menunggu', '5 hari, disetujui'), arr(), node('Cadangan', '3 hari'), arr(), node('Tenggat', 'hari ke-20'))) +
        p('Untuk rumah sakit tadi, menguji berarti mencoba di loket sungguhan dengan pasien sungguhan, didampingi petugas. Menunggu berarti pihak layanan harus menyetujui akses baru. Kedua bagian ini tidak bisa dipercepat dengan lembur, karena bergantung pada jadwal orang lain.',
          'Jumlahnya dua puluh hari kerja, kira-kira sebulan. Kalau suratnya baru terbaca ketika sisa waktunya sebulan, artinya kamu harus mulai hari ini. Tidak ada yang menyebut hal itu di dalam surat.') },
      { id: 'tiga', title: 'Tiga tanggal yang perlu dipasang', body:
        p('Hasil hitungan mundur dipasang di kalender yang dilihat seluruh tim, sebagai tiga acara terpisah.') +
        table(['Tanggal', 'Pertanyaan pada hari itu', 'Kalau jawabannya tidak'],
          ['Mulai', 'Orangnya sudah bebas dari pekerjaan lain?', 'Pangkas cakupan atau geser janji lain'],
          ['Kirim', 'Sudah diuji dan siap diperiksa pihak luar?', 'Pakai cadangan, kabari yang terdampak'],
          ['Tenggat', 'Semua sudah berjalan dengan cara baru?', 'Jalankan rencana darurat']) +
        p('Beri warna paling mencolok pada tanggal ' + b('mulai') + '. Pada hari itu semua pilihan masih terbuka: menambah orang, mengurangi isi, meminta perpanjangan. Makin ke kanan, pilihannya makin sedikit. Warna merah di tanggal tenggat hanya menandai tempat pilihan sudah habis.',
          'Tulis setiap acara sebagai kalimat yang meminta tindakan. “Mulai ganti cara masuk, pemegang: [nama]” lebih baik daripada “Proyek SSO”.') },
      { id: 'lewat', title: 'Kalau tanggal mulainya sudah lewat', body:
        p('Ini hasil yang cukup sering, dan justru membuktikan bahwa menghitung itu berguna. Jangan memendekkan waktu uji agar kotaknya pas. Ada empat hal lain yang bisa kamu geser lebih dulu:') +
        ol('Kurangi isinya. Bagian mana yang benar-benar diwajibkan surat itu, dan mana yang kita tambahkan sendiri?',
          'Jalankan bersamaan. Permohonan persetujuan mungkin bisa diajukan sementara kodenya masih dikerjakan.',
          'Geser janji lain, dengan sepengetahuan orang yang menunggu janji itu.',
          'Tanyakan perpanjangan ke pihak luar sekarang juga, selagi permintaannya masih terdengar wajar.') +
        p('Waktu uji dan cadangan menjadi pilihan terakhir. Keduanya tampak seperti ruang kosong, sehingga selalu menjadi korban pertama, padahal di sanalah kesalahan ditangkap sebelum pasien yang menemukannya.') },
      { id: 'bersama', title: 'Kenapa harus di kalender bersama', body:
        p('Catatan pribadimu tidak bisa bertabrakan dengan rencana orang lain. Kalender tim bisa. Begitu tanggal mulai tampil di sana, seseorang akan berkata bahwa hari itu ada akreditasi atau libur panjang. Tabrakan semacam itu ingin kamu temukan sekarang.',
          'Kalender bersama juga mengubah nada pembicaraan. Kamu tidak lagi mengingatkan orang dengan cemas. Tanggalnya sudah ada, semua orang melihatnya, dan yang dibahas tinggal apa yang harus dilakukan ketika harinya datang.') +
        p('Satu hal kecil yang menolong: tempelkan tautan surat asli di setiap acara. Orang yang membukanya tidak perlu bertanya kepadamu dari mana tanggal itu berasal, dan kalau pihak luar mengubah tenggatnya, ada satu tempat yang jelas untuk memeriksa ulang.') },
      { id: 'batas', title: 'Secukupnya saja', body:
        p('Untuk perubahan yang selesai dalam sehari dan tidak menunggu siapa pun, satu tanggal sudah memadai. Kerjakan besok, tandai selesai. Tiga tanggal baru perlu ketika ada pihak yang harus memeriksa, ada pengujian yang butuh orang lain, atau pekerjaannya lebih dari beberapa hari.',
          'Angka-angkanya juga boleh kasar. Taksiran delapan hari yang ternyata sebelas masih memberi peringatan berpekan-pekan lebih awal daripada kalender yang hanya berisi tenggat. Perbaiki angkanya saat kamu tahu lebih banyak, dan geser tanggal mulainya secara terbuka.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w37-20-hitungan-mundur-melewati-hari-ini',
    title: 'Saat Hitungan Mundur Melewati Hari Ini',
    excerpt: 'Tenggatnya masih berpekan-pekan, tetapi hitungan di papan tulis berhenti di tanggal yang sudah lewat. Ini cara memakai sepuluh menit setelah menyadarinya.',
    tags: ['Perencanaan', 'Risiko'],
    lead: 'Spidolmu bergerak dari kanan ke kiri, kotak demi kotak. Lalu ujungnya menyentuh tanggal hari ini, dan masih ada dua kotak lagi yang belum digambar.',
    sections: [
      { id: 'momen', title: 'Hening di depan papan tulis', body:
        p('Tempatnya sebuah agen perjalanan umrah. Aplikasinya harus menyesuaikan cara menyimpan foto paspor sebelum aturan baru berlaku, lima pekan lagi. Kamu menggambar garis untuk menjelaskan rencana kepada tim, dengan keyakinan bahwa garis itu akan muat.') +
        halve('Pekan yang tersisa, dikurangi satu per satu', 'Angka contoh. Sisanya habis sebelum pekerjaan utamanya dimulai.',
          [5, 'pekan sampai tenggat'], [4, 'setelah cadangan kalau ditolak'], [3, 'setelah uji dengan petugas cabang'], [2, 'setelah menunggu persetujuan hukum'], [1, 'setelah libur panjang']) +
        p('Sisa satu pekan, sedangkan pengerjaannya ditaksir tiga. Tidak ada yang bersuara sebentar. Seseorang lalu mengusulkan agar taksirannya dihitung ulang, dan semua orang diam-diam berharap hasilnya berbeda.') +
        p('Perhatikan urutan pengurangannya. Tidak ada satu pun yang terasa besar. Sepekan untuk cadangan, sepekan untuk persetujuan, semuanya masuk akal ketika disebut sendiri-sendiri. Jumlahnya baru terlihat ketika digambar berjajar, dan itulah alasan papan tulis lebih jujur daripada percakapan.') },
      { id: 'arti', title: 'Yang sebenarnya baru terjadi', body:
        p('Keadaan proyekmu tidak memburuk pada detik itu. Kamu sudah terlambat sejak dua pekan lalu. Bedanya, sekarang kamu tahu, dan kamu mengetahuinya lima pekan sebelum orang luar merasakannya.',
          'Perbedaan ini penting karena reaksi alaminya adalah menyalahkan hitungan. Angka uji dipotong separuh, cadangan dihapus, lalu garisnya muat. Papan tulisnya jadi rapi, dan informasi berharga tadi hilang lagi.') +
        p('Katakan hal ini kepada tim, dengan kalimatmu sendiri: “Garis ini tidak membuat kita terlambat. Ia hanya memberi tahu lebih cepat.” Suasana yang tadinya tegang biasanya mengendur, dan orang berhenti mencari siapa yang lalai dan mulai membicarakan pilihan.') },
      { id: 'tanda', title: 'Tanda sebelum sampai ke papan tulis', body:
        ul('Orang menyebut tenggatnya dengan yakin, tetapi tidak ada yang bisa menyebut tanggal mulainya.',
          'Pekerjaannya disebut “tinggal” padahal belum ada yang membuka kodenya.',
          'Ada pihak yang harus menyetujui, dan belum ada yang menghubungi pihak itu.',
          'Rencananya hanya berisi pengerjaan. Uji dan tunggu tidak punya baris sendiri.') +
        p('Kalau kamu melihat tanda ketiga, hubungi pihak tersebut hari itu juga, bahkan sebelum menggambar garis apa pun. Antrean mereka berjalan terlepas dari kesiapanmu.') },
      { id: 'sepuluh', title: 'Sepuluh menit berikutnya', body:
        story('Dari hening ke keputusan', 'Semua dilakukan selagi garisnya masih tergambar dan orangnya masih di ruangan.',
          { at: 'Menit 0–1', title: 'Potret papannya', text: 'Sebelum ada yang menghapus kotak supaya muat.' },
          { at: 'Menit 1–3', title: 'Ucapkan apa adanya', text: '“Kita butuh dua pekan lebih banyak daripada yang ada.”', mood: 'down' },
          { at: 'Menit 3–6', title: 'Cari yang bisa dibuang', text: 'Tandai bagian yang tidak diminta aturan.', tag: 'mulai di sini' },
          { at: 'Menit 6–8', title: 'Cari yang bisa berbarengan', text: 'Apa yang bisa menunggu sambil hal lain dikerjakan?' },
          { at: 'Menit 8–10', title: 'Tentukan siapa dikabari', text: 'Satu nama, hari ini, dengan pilihan di tangan.', mood: 'up' }) +
        p('Pada contoh agen umrah, menit keempat biasanya sudah membuahkan hasil. Aturannya hanya mengatur foto paspor. Rencana timnya memuat perombakan seluruh halaman dokumen, karena “sekalian”. Kata itu saja bernilai sepekan.') },
      { id: 'kabar', title: 'Membawa kabar beserta pilihannya', body:
        p('Atasan yang menerima kabar “kita terlambat” akan bertanya apa yang kamu usulkan. Datanglah dengan dua atau tiga jalan beserta harganya.') +
        quote('“Menurut hitungan tadi, kita kurang dua pekan untuk aturan foto paspor. Pilihannya: (1) kerjakan yang wajib saja, halaman dokumen menyusul bulan depan; (2) tarik satu orang dari fitur cicilan, dan cicilan mundur dua pekan. Aku condong ke yang pertama. Boleh kita putuskan sore ini?”') +
        p('Kamu mungkin merasa pesan ini terlalu dini, mengingat tenggatnya masih lima pekan. Justru itu nilainya. Kedua pilihan tersebut masih ada hari ini. Tiga pekan lagi yang tersisa hanya lembur.') +
        p('Siapkan juga jawaban untuk pilihan ketiga yang hampir pasti ditanyakan, yaitu lembur. Kamu boleh menawarkannya dalam takaran yang jelas, misalnya satu hari Sabtu untuk pekerjaan tertentu. Lembur tanpa batas selama lima pekan akan menurunkan ketelitian tepat pada data yang paling sensitif, dan foto paspor termasuk di dalamnya.') },
      { id: 'cek', title: 'Pastikan hitungannya masuk akal', body:
        p('Sesekali garisnya memang salah. Seseorang menghitung libur dua kali, atau mengurutkan hal yang bisa berjalan bersamaan. Periksa sekali, dengan orang yang akan mengerjakannya, dan tanyakan dasar setiap angka. Kalau dasarnya “supaya aman”, bolehlah dipertipis sedikit.',
          'Batasi pemeriksaan itu pada satu putaran. Menghitung ulang untuk ketiga kalinya biasanya berarti kamu sedang mencari angka yang enak didengar. Kalau setelah satu putaran garisnya tetap melewati hari ini, percayai garis itu dan mulailah memilih.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w37-21-tanggal-mulai-paling-lambat',
    title: 'Tanggal Mulai Paling Lambat, Tenggatmu yang Sebenarnya',
    excerpt: 'Kalau tanggal ini lewat, tenggat resmi sudah gagal walau masih jauh di kalender. Kenali cara menghitungnya, alasannya bekerja, dan kapan ia menipu.',
    tags: ['Perencanaan', 'Konsep'],
    lead: 'Kereta berangkat pukul tujuh. Tidak ada orang yang mengatur alarmnya pada pukul tujuh, tetapi begitulah kebanyakan tim memperlakukan tenggat.',
    sections: [
      { id: 'definisi', title: 'Titik terakhir untuk berangkat', body:
        p('Tanggal mulai paling lambat adalah hari terakhir ketika sebuah pekerjaan masih bisa dimulai dan selesai tepat waktu, dengan syarat semuanya berjalan sesuai taksiran. Lewat sehari dari titik itu, tenggatnya sudah terlewat. Kalendernya saja yang belum memperlihatkannya.',
          'Rumusnya pengurangan sederhana: ' + b('tenggat dikurangi semua waktu yang harus dilalui sebelum selesai') + '. Yang sulit adalah mengingat apa saja yang harus dilalui, sebab orang cenderung hanya menghitung bagian yang ia kerjakan dengan tangannya sendiri.') +
        stack('Yang harus dilalui, dari ujung ke pangkal', 'Kurangi dari atas. Yang tersisa di dasar adalah tanggal mulaimu.',
          { name: 'Cadangan', does: 'ruang untuk satu kejutan', without: 'satu masalah kecil langsung menjadi keterlambatan' },
          { name: 'Menunggu', does: 'pihak luar memeriksa', without: 'rencana bergantung pada kecepatan orang lain' },
          { name: 'Menguji', does: 'orang sungguhan mencoba', without: 'pengguna yang menemukan kesalahannya' },
          { name: 'Mengerjakan', does: 'waktu tanganmu di papan ketik', without: 'tidak ada yang bisa diuji' }) +
        p('Kata “paling lambat” sengaja dipertahankan dalam namanya. Ia mengingatkan bahwa ada banyak hari lain yang lebih baik untuk memulai, dan semuanya terletak di sebelah kiri.') },
      { id: 'mengapa', title: 'Kenapa tanggal ini lebih berkuasa', body:
        p('Sebuah tanggal berguna kalau pada hari itu masih ada yang bisa diputuskan. Di hari tenggat, keputusan tinggal menerima akibat. Di tanggal mulai, kamu bisa memilih mengerjakan, memangkas, meminta bantuan, atau membatalkan.',
          'Tanggal mulai juga mengubah pekerjaan yang jauh menjadi pekerjaan yang dekat. “Aturan berlaku dua bulan lagi” tidak menggerakkan siapa pun. “Harus mulai Senin” langsung mengundang pertanyaan siapa, dan apa yang digeser untuk memberinya ruang. Pertanyaan itu yang selama ini hilang.',
          'Selain itu, ia bisa dibandingkan. Dua tenggat yang terpaut sebulan bisa punya tanggal mulai yang sama persis, karena yang satu butuh pemeriksaan panjang. Kalau hanya melihat tenggat, kamu akan mengerjakan yang lebih dekat dan kehilangan yang lebih jauh.') },
      { id: 'dapur', title: 'Dapur katering menghitungnya setiap hari', body:
        p('Pesanan makan siang untuk dua ratus orang harus tiba pukul sebelas. Juru masak tidak menulis “pukul sebelas” di dinding. Ia menulis pukul berapa beras dicuci, bumbu ditumis, kotak mulai diisi, dan mobil berangkat. Perjalanan setengah jam, mengisi kotak satu setengah jam, memasak tiga jam. Pukul enam pagi kompor sudah harus menyala, dan bahannya dibeli kemarin.',
          'Perhatikan bagian yang tidak bisa ditawar. Nasi butuh waktu matang sekian menit, berapa pun banyaknya orang yang berdiri di depannya. Pemeriksaan toko aplikasi, persetujuan bagian hukum, dan pergantian alamat domain bekerja seperti nasi itu. Menambah orang mempercepat pengisian kotak dan tidak berpengaruh apa pun pada berasnya.') +
        dots('Bisa dipercepat dengan menambah tangan?', 'Gambaran untuk membandingkan, tanpa pengukuran.',
          ['Mengisi formulir empat aplikasi', 4, 'Mudah dibagi.'],
          ['Menguji di beberapa HP', 4, 'Setiap orang memegang satu.'],
          ['Memahami kode lama', 2, 'Orang kedua harus belajar dulu.'],
          ['Menunggu pemeriksaan toko', 0, 'Jadwalnya milik orang lain.']) },
      { id: 'jalur', title: 'Hanya jalur terpanjang yang dihitung', body:
        p('Tidak semua pekerjaan berurutan. Mengisi formulir bisa dilakukan sambil kodenya ditulis orang lain. Yang menentukan tanggal mulai adalah rantai terpanjang dari hal-hal yang saling menunggu. Dalam manajemen proyek rantai ini dikenal sebagai ' + b('jalur kritis') + '.',
          'Gunanya dua. Pertama, kamu tidak menjumlahkan semua angka dan mendapat hasil yang menakutkan tanpa alasan. Kedua, kamu tahu di mana usaha tambahan berguna. Mempercepat pekerjaan di luar rantai itu tidak memajukan apa pun, walaupun terasa produktif.') +
        p('Contohnya, kalau pemeriksaan hukum butuh sepuluh hari dan penulisan kode butuh empat, menyuruh programmer lembur tidak akan memajukan apa-apa. Mengirim berkas ke bagian hukum dua hari lebih awal akan memajukan semuanya. Tindakannya tampak sepele, tetapi berada di rantai yang tepat.') },
      { id: 'tipu', title: 'Kapan angka ini menipu', body:
        ul(b('Taksirannya dari tebakan.') + ' Tanggal mulai yang dihitung dari angka karangan ikut menjadi karangan. Perlakukan sebagai perkiraan, dan majukan kalau isinya masih gelap.',
          b('Dianggap sebagai tanggal yang disarankan.') + ' Kata “paling lambat” berarti batas. Memulai tepat pada hari itu sudah menghabiskan semua kelonggaran.',
          b('Orangnya belum tersedia.') + ' Tanggalnya benar, tetapi programmernya masih terikat pekerjaan lain sampai sepekan kemudian.') +
        p('Untuk pekerjaan yang bisa diselesaikan hari ini, semua perhitungan ini tidak perlu. Dan kalau tenggatnya buatan sendiri serta mudah digeser, menggesernya mungkin lebih murah daripada menghitungnya.') },
      { id: 'coba', title: 'Coba pada satu hal kecil', body:
        p('Ambil sesuatu di luar pekerjaan: paspor yang harus jadi sebelum bepergian, atau seragam anak sebelum hari pertama sekolah. Hitung mundur sampai ketemu hari terakhir untuk mulai. Kemungkinan besar tanggalnya lebih dekat daripada perasaanmu. Setelah merasakannya sekali, kamu akan sulit melihat sebuah tenggat tanpa mencari pasangannya.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w37-22-kirim-di-hari-terakhir',
    title: 'Mitos: Kirim di Hari Terakhir Juga Masih Sempat',
    excerpt: 'Mengirim tepat di hari tenggat berarti bertaruh semuanya lolos pada percobaan pertama. Hitung dulu apa saja yang harus berjalan mulus di hari itu.',
    tags: ['Rilis', 'Risiko'],
    lead: 'Tugas kuliah bisa dikumpulkan pukul 23.58 dan tetap sah. Kebiasaan itu terbawa ke dunia kerja, tempat tombol Kirim ternyata baru permulaan.',
    sections: [
      { id: 'akar', title: 'Kebiasaan yang dulu memang berhasil', body:
        p('Selama sekolah, mengumpulkan berarti selesai. Begitu berkasnya masuk, tanggung jawabmu berakhir, dan penilaiannya terjadi kemudian tanpa memengaruhi ketepatan waktu. Banyak urusan lain bekerja serupa: membayar listrik di hari terakhir tetap dianggap lunas.',
          'Wajar bila pola itu terbawa ketika kamu mengirim aplikasi. Padahal, untuk banyak aturan toko, yang dihitung adalah versi yang sudah memenuhi syarat dan diterima. Mengirim hanya memasukkanmu ke antrean.') +
        vs('Dua arti kata “kirim”', 'Tugas kuliah', 'Aplikasi ke toko',
          ['Selesai saat dikirim', 'Mulai diperiksa saat dikirim'], ['Nilai jelek tetap tercatat', 'Ditolak berarti ulang dari antrean'], ['Bergantung pada dirimu', 'Bergantung pada pemeriksa juga']) },
      { id: 'mulus', title: 'Yang harus mulus pada satu hari', body:
        p('Bayangkan kamu merawat aplikasi pemesanan lapangan futsal, dan hari ini tenggatnya. Supaya rencana hari terakhir berhasil, semua ini harus terjadi berurutan tanpa meleset:') +
        ol('Versi rilisnya terbangun pada percobaan pertama.',
          'Orang yang memegang akun toko sedang ada dan bisa menerima kode verifikasi.',
          'Isian formulirnya dipahami pemeriksa tanpa pertanyaan balik.',
          'Pemeriksaannya selesai dalam hitungan jam, meskipun semua pengembang lain mengirim pada hari yang sama.',
          'Tidak ada kesalahan yang baru terlihat setelah versinya tayang.') +
        p('Masing-masing mungkin terjadi. Kemungkinan kelimanya terjadi sekaligus jauh lebih kecil, dan itulah taruhan yang sebenarnya kamu pasang. Butir keempat pantas digarisbawahi: antrean cenderung memanjang justru di sekitar tenggat bersama.') +
        p('Kelima syarat itu juga saling memperburuk. Kalau versi rilisnya baru terbangun pukul tiga sore, pemegang akun mungkin sudah pulang. Kalau pemegang akun baru bisa malam, formulirnya diisi dalam keadaan lelah. Satu keterlambatan kecil di pagi hari tiba di ujung hari dalam ukuran yang jauh lebih besar.') },
      { id: 'harga', title: 'Harga satu penolakan', body:
        receipt('Struk penolakan di hari terakhir', 'Contoh. Alasan penolakannya sepele, yaitu video penjelasan tidak bisa dibuka.', 'lima hari tanpa bisa merilis',
          ['Membaca alasan penolakan', 'satu malam'],
          ['Merekam ulang video', 'satu jam'],
          ['Menunggu pemegang akun', 'satu hari'],
          ['Antre pemeriksaan lagi', 'tiga hari'],
          ['Menjelaskan ke pemilik lapangan', 'dua telepon']) +
        p('Memperbaiki penyebabnya hanya butuh satu jam. Sisanya waktu menunggu, yang tidak bisa dibeli dengan lembur. Kalau penolakan yang sama terjadi sepekan sebelum tenggat, biayanya hanya sebuah sore yang menjengkelkan.') +
        p('Ada biaya yang tidak masuk struk, yaitu apa yang tidak bisa kamu lakukan selama tertahan. Kalau di hari kedua muncul kesalahan jadwal ganda pada lapangan yang sama, perbaikannya ikut mengantre di belakang urusan video tadi.') },
      { id: 'ganti', title: 'Rencanakan satu penolakan', body:
        p('Pegangan yang lebih aman: ' + b('anggap kiriman pertama akan ditolak sekali.') + ' Ini terdengar pesimistis, dan akibatnya malah menenangkan. Tanggal kirim pertamamu maju, dan ketika penolakan datang, tidak ada yang panik karena waktunya sudah disediakan.') +
        table(['Kejadian', 'Tanpa ruang', 'Dengan ruang satu putaran'],
          ['Lolos sekali kirim', 'Lega', 'Lega, dan dapat bonus beberapa hari'],
          ['Ditolak karena formulir', 'Terlambat', 'Perbaiki, kirim lagi'],
          ['Pemegang akun cuti', 'Terlambat', 'Tunggu sehari']) +
        p('Berapa lama satu putaran? Lihat riwayat kirimanmu sendiri di konsol toko, ambil yang paling lama, lalu tambahkan waktu untuk memperbaiki. Riwayatmu lebih bisa dipercaya daripada angka rata-rata yang kamu baca di forum.',
          'Untuk mengurangi kemungkinan ditolak, kirimkan formulir atau versi uji lebih awal kalau tokonya menyediakan jalur itu. Penolakan yang datang saat kodenya belum selesai adalah penolakan paling murah.') +
        p('Beri tahu pula orang yang menunggu hasilnya bahwa satu penolakan sudah diperhitungkan. Pemilik lapangan yang mendengar “ditolak” tanpa penjelasan akan mengira proyeknya gagal. Kalau sejak awal ia tahu ada ruang satu putaran, kabar yang sama hanya terdengar sebagai langkah berikutnya.') },
      { id: 'benar', title: 'Kapan hari terakhir memang cukup', body:
        p('Ada urusan yang sungguh selesai saat dikirim. Mengisi pendataan internal yang langsung tercatat, membayar perpanjangan domain dengan pembayaran instan, atau mengganti satu pengaturan di server milikmu sendiri. Tidak ada pemeriksa, tidak ada antrean, dan hasilnya bisa kamu lihat saat itu juga. Pernyataan di konsol toko tidak termasuk, karena bisa ikut diperiksa.',
          'Cara membedakannya satu pertanyaan: ' + b('setelah aku menekan tombol, siapa lagi yang harus bertindak?') + ' Kalau jawabannya tidak ada, hari terakhir masih sah, walaupun kartu pembayaran yang ditolak tetap bisa mengejutkan. Kalau ada satu nama saja, majukan.') },
      { id: 'tutup', title: 'Tanggal yang diucapkan', body:
        p('Ubah juga cara menyebutnya. Kalau tim berkata “tenggatnya tanggal 30”, semua orang akan membidik tanggal 30. Sebutlah tanggal kirim pertama sebagai sasaran bersama, dan simpan tanggal 30 sebagai keterangan di belakangnya: “Kirim tanggal 19, supaya masih ada ruang sampai 30.”',
          'Orang yang mendengarnya akan bertanya kenapa jaraknya sejauh itu. Bagus. Pertanyaan itu memberimu kesempatan menjelaskan soal antrean, sebelum antrean itu menjelaskan dirinya sendiri.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w37-23-hitung-mundur-di-papan-tulis',
    title: 'Hitung Mundur di Papan Tulis, Kotak demi Kotak',
    excerpt: 'Satu contoh lengkap dengan tanggal sungguhan: dari tenggat 1 Oktober mundur sampai ketemu hari mulai, termasuk yang dilakukan ketika harinya sudah lewat.',
    tags: ['Perencanaan', 'Rilis'],
    lead: 'Kamu butuh papan tulis, spidol dua warna, kalender yang memuat hari libur, dan orang yang akan mengerjakannya. Lima belas menit cukup untuk mengubah satu tanggal menjadi rencana.',
    sections: [
      { id: 'soal', title: 'Soalnya', body:
        p('Sebuah perusahaan air minum daerah punya dua aplikasi: Pelanggan untuk melihat tagihan, dan Petugas untuk mencatat meteran dari rumah ke rumah. Aturan baru soal akses foto berlaku mulai Jumat, 1 Oktober. Hari ini Rabu, 25 Agustus. Hanya satu programmer yang tersedia, dan tim menghitung lima hari kerja sepekan.',
          'Taksiran setelah kodenya dibuka: Pelanggan lima hari, Petugas sepuluh hari. Aplikasi Petugas lebih lama karena memotret angka meteran adalah seluruh pekerjaannya.') +
        p('Perhatikan dari mana angka itu berasal. Keduanya disebut oleh orang yang akan mengerjakan, setelah membuka kodenya. Kalau kamu menggambar garis dari angka yang diucapkan orang lain, hasilnya tetap berupa garis yang rapi, hanya saja tidak ada yang merasa memilikinya.') },
      { id: 'mundur', title: 'Langkah 1 sampai 4: bergerak ke kiri', body:
        ol('Tulis “Jumat 1 Oktober, tenggat” di ujung kanan papan.',
          'Mundur untuk satu kali penolakan, perbaikan, dan kirim ulang.',
          'Mundur untuk pemeriksaan kiriman pertama, lalu untuk pengujian di HP sungguhan.',
          'Mundur untuk pengerjaan, satu kotak per aplikasi.') +
        table(['Kotak', 'Lama', 'Tanggalnya'],
          ['Perbaiki dan kirim ulang', '5 hari', '24 sampai 30 September'],
          ['Pemeriksaan pertama', '5 hari', '17 sampai 23 September'],
          ['Uji bersama petugas meteran', '4 hari', '13 sampai 16 September'],
          ['Kerjakan Petugas', '10 hari', '30 Agustus sampai 10 September'],
          ['Kerjakan Pelanggan', '5 hari', '23 sampai 27 Agustus']) +
        p('Semua dihitung dalam hari kerja, jadi akhir pekan dilompati. Kalau ada libur nasional di antaranya, kotaknya bergeser lebih jauh ke kiri. Buka kalender saat menghitung, jangan mengira-ngira.') +
        p('Kenapa ujinya empat hari untuk dua aplikasi? Petugas meteran perlu membawa versi baru berkeliling setidaknya dua hari, lalu ada waktu untuk memperbaiki temuannya dan mencoba lagi. Kotak uji yang hanya memuat waktu mencoba, tanpa waktu memperbaiki, akan selalu melebar.') },
      { id: 'mulai', title: 'Langkah 5: lingkari ujung kiri', body:
        p('Ujung kirinya jatuh pada ' + b('Senin, 23 Agustus') + '. Hari ini Rabu tanggal 25. Artinya rencana ini sudah terlambat dua hari pada saat digambar, padahal tenggatnya masih lebih dari lima pekan.',
          'Lingkari tanggal itu dengan warna merah, dan tulis selisihnya di samping: “kurang 2 hari, belum termasuk hari ini”. Jangan dihapus. Selisih yang tertulis jelas membuat langkah berikutnya mudah dibicarakan.') },
      { id: 'pangkas', title: 'Kalau tidak muat, pangkas saat itu juga', body:
        p('Tunjuk setiap kotak dan ajukan tiga pertanyaan: boleh lebih kecil, boleh berbarengan, atau boleh hilang?') +
        fig('Garis sebelum dan sesudah dipangkas', 'Kotak yang disorot berubah. Uji dan ruang kirim ulang dibiarkan utuh.',
          row(node('Pelanggan', '5 hari'), arr(), node('Petugas', '10 hari'), arr(), node('Uji', '4 hari')),
          row(node('Pelanggan', 'fitur foto dicabut, 1 hari', true), arr(), node('Petugas', '10 hari'), arr(), node('Uji', '4 hari'))) +
        p('Setelah ditanya, aplikasi Pelanggan ternyata memakai foto hanya untuk gambar profil. Tidak ada yang membutuhkannya untuk membayar air. Fitur itu dicabut, lima hari menyusut menjadi satu, dan pengerjaan Pelanggan bisa dilakukan Kamis tanggal 26. Jumat menjadi hari longgar, lalu Petugas dimulai Senin tanggal 30 sesuai garis.',
          'Kalau tidak ada yang bisa dicabut, pertanyaan berikutnya adalah siapa yang bisa membantu, atau janji apa yang bisa digeser. Memotong kotak uji menjadi pilihan paling akhir, dan harus disebut dengan lantang beserta risikonya.') },
      { id: 'kalender', title: 'Langkah 6: pindahkan ke kalender', body:
        p('Papan tulis akan dihapus orang. Potret, lalu buat tiga acara di kalender yang dilihat semua orang:') +
        quote(b('Kamis 26 Agustus') + ': Mulai. Cabut foto profil di Pelanggan. Pemegang: [nama]',
          b('Jumat 17 September') + ': Kirim kedua aplikasi untuk diperiksa. Pemegang: [nama]',
          b('Jumat 1 Oktober') + ': Tenggat aturan foto. Versi baru harus sudah diterima.') +
        checks('Garismu siap dipakai kalau',
          'Setiap kotak punya lama dan tanggal.',
          'Ada ruang untuk satu kali penolakan.',
          'Uji dilakukan oleh orang yang sungguh memakai aplikasinya.',
          'Hari libur sudah dilompati.',
          'Orang yang mengerjakan setuju dengan taksirannya.',
          'Tiga tanggal sudah masuk kalender bersama.') },
      { id: 'rawat', title: 'Setelah garisnya berjalan', body:
        p('Lihat lagi setiap Senin selama beberapa menit. Kotak yang sedang dikerjakan masih sesuai, atau melebar? Kalau melebar dua hari, geser semua kotak di kanannya dan lihat apakah ruang kirim ulang mulai termakan. Begitu ruang itu tinggal separuh, waktunya memangkas lagi.',
          'Untuk pekerjaan yang hanya berisi satu kotak, papan tulis terlalu berlebihan. Hitung di kepala, pasang satu pengingat, lanjutkan. Garis semacam ini mulai terbayar ketika ada paling sedikit satu pihak lain yang harus kamu tunggu.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w37-24-saat-sadar-terlambat-mulai',
    title: 'Kapan Kamu Sadar Sudah Terlambat Memulai?',
    excerpt: 'Ada hari ketika tenggat masih jauh tetapi hitungannya sudah tidak cukup. Telusuri hari itu, apa yang kamu lakukan sesudahnya, dan apa yang berhasil.',
    tags: ['Refleksi', 'Perencanaan'],
    lead: 'Kesadaran itu jarang datang di rapat. Ia datang di kamar mandi, di lampu merah, atau pada malam ketika kamu tiba-tiba menghitung dengan jari.',
    sections: [
      { id: 'hari', title: 'Temukan harinya', body:
        p('Ingat satu pekerjaan yang ujungnya terburu-buru. Bisa rilis aplikasi, skripsi, pindahan rumah, atau acara keluarga. Cari hari ketika kamu pertama kali tahu waktunya tidak akan cukup.',
          'Tulis tanggal itu, lalu tulis satu tanggal lagi: kapan kamu pertama kali mengatakannya kepada orang lain. Kalau kedua tanggal itu sama, kamu termasuk orang yang jarang. Pada kebanyakan orang ada jarak, kadang beberapa hari, kadang sampai hari tenggatnya sendiri.') +
        story('Tiga titik di setiap keterlambatan', 'Isi dengan kejadianmu. Jarak antartitik lebih penting daripada tanggalnya.',
          { at: 'Titik 1', title: 'Seharusnya mulai', text: 'Baru bisa dihitung sekarang, setelah semuanya selesai.' },
          { at: 'Titik 2', title: 'Kamu menyadarinya', text: 'Di mana kamu waktu itu? Apa yang memicunya?', tag: 'sering sendirian' },
          { at: 'Titik 3', title: 'Orang lain tahu', text: 'Lewat ucapanmu, atau lewat akibatnya?', mood: 'down' }) +
        p('Kalau kamu tidak bisa mengingat hari kedua dengan jelas, cari jejaknya. Riwayat pencarian di HP, pesan ke teman dekat, atau catatan yang ditulis tengah malam sering lebih jujur daripada laporan resmi pada pekan yang sama.') },
      { id: 'jarak', title: 'Baca kedua jaraknya', body:
        p('Jarak dari titik pertama ke titik kedua menunjukkan seberapa baik kamu ' + b('melihat') + '. Kalau panjang, berarti selama itu tidak ada alat yang memperingatkanmu. Obatnya berupa hitungan mundur di awal, sesuatu yang bisa dipelajari dalam satu sore.',
          'Jarak dari titik kedua ke titik ketiga menunjukkan seberapa aman kamu ' + b('berbicara') + '. Kalau ini yang panjang, hitungan sehebat apa pun tidak akan menolong. Kamu sudah tahu, dan memilih diam. Pertanyaannya bergeser menjadi: apa yang kamu takutkan terjadi kalau waktu itu kamu bicara?') +
        ul('Takut dianggap tidak mampu.', 'Takut dimintai penjelasan kenapa baru sekarang.', 'Berharap masih bisa mengejar sendiri dengan lembur.', 'Pernah bicara, lalu tidak didengar.') +
        p('Jawaban keempat berbeda dari yang lain. Ia menunjuk ke lingkunganmu. Orang yang pernah diabaikan ketika memberi peringatan akan belajar menyimpan peringatan berikutnya.') },
      { id: 'lakukan', title: 'Apa yang kalian lakukan sesudahnya', body:
        p('Sekarang ingat tindakannya. Beri nilai setiap pilihan yang kalian ambil: menolong, tidak berpengaruh, atau memperparah.') +
        table(['Yang dilakukan', 'Biasanya menolong kalau…', 'Biasanya memperparah kalau…'],
          ['Memangkas isi', 'Dilakukan sebelum setengah jalan', 'Bagian yang dibuang sudah hampir jadi'],
          ['Menambah orang', 'Tugasnya mudah dipisah', 'Orang barunya harus diajari dulu'],
          ['Lembur', 'Pendek, dengan akhir yang jelas', 'Jadi rencana utama selama berpekan-pekan'],
          ['Meminta mundur', 'Diajukan jauh sebelum hari terakhir', 'Diajukan pada hari terakhir']) +
        p('Perhatikan kolom tengah. Hampir semuanya bergantung pada seberapa awal tindakan itu diambil. Pilihan yang kamu nilai “memperparah” mungkin sebenarnya pilihan yang tepat pada waktu yang salah.') +
        p('Catat juga tindakan yang waktu itu tidak terpikirkan. Banyak orang baru sadar belakangan bahwa mereka tidak pernah bertanya apakah tenggatnya bisa digeser. Mereka menganggapnya mustahil tanpa pernah mendengar jawabannya.') },
      { id: 'peran', title: 'Kalau kamu yang menerima kabarnya', body:
        p('Ada baiknya melihat dari kursi seberang. Pernahkah seseorang datang kepadamu dan berkata, “Kayaknya ini tidak akan sempat”? Ingat jawaban pertamamu.') +
        chat('Dua balasan untuk kabar yang sama', 'Balasan pertama akan membuat kabar berikutnya datang lebih lambat.',
          { who: 'Rekan', text: 'Kayaknya ini nggak akan sempat.' },
          { who: 'Balasan A', text: 'Lho, kemarin katanya aman?', me: true },
          { who: 'Balasan B', text: 'Oke, makasih bilang sekarang. Kurang berapa hari?', me: true }) +
        p('Balasan A sepenuhnya bisa dimengerti, dan kadang memang ada yang perlu ditanyakan soal janji sebelumnya. Tunda pertanyaan itu sehari. Yang kamu jaga adalah kesediaan orang untuk datang kepadamu saat masih ada waktu.') +
        p('Kalau dulu kamu pernah memberi Balasan A, masih ada cara memperbaikinya. Lain kali ada yang datang membawa kabar buruk lebih awal, ucapkan terima kasihnya di depan orang lain. Tim belajar lebih cepat dari satu contoh yang terlihat daripada dari pengumuman bahwa semua orang boleh jujur.') },
      { id: 'ulang', title: 'Seandainya harinya diulang', body:
        p('Tulis satu kalimat yang akan kamu ucapkan pada titik kedua, seandainya bisa kembali ke sana. Usahakan memuat angka dan satu usulan. Misalnya: “Menurutku kita kurang enam hari. Aku usul bagian laporan kita tinggalkan dulu.”',
          'Simpan kalimat itu. Suatu hari kamu akan berdiri lagi di titik yang sama, mungkin lebih cepat dari dugaanmu, dan kalimat yang sudah pernah ditulis jauh lebih mudah diucapkan daripada yang harus dicari sambil gugup.',
          'Terakhir, lihat pekerjaan yang sedang berjalan sekarang. Apakah ada yang diam-diam sudah melewati titik pertama? Kalau ada satu nama yang langsung muncul di kepalamu, titik keduamu adalah hari ini. Jarak ke titik ketiga masih sepenuhnya di tanganmu.') },
    ],
  },
];
