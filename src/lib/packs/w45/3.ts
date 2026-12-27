import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, dots, hub, fig, node, arr, row, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w45-13-mengapa-kritik-kode-terasa-pribadi',
    title: 'Mengapa Kritik pada Kode Terasa Seperti Kritik padamu',
    excerpt: 'Kode menyimpan keputusan, waktu, dan perhatian pembuatnya. Saat disebut salah, ada dua masalah yang menempel jadi satu, dan hanya satu yang bisa kamu urus.',
    tags: ['Code review', 'Cara berpikir'],
    lead: 'Meja buatan tukang kayu berdiri di ruangan lain begitu selesai. Kode yang kamu tulis masih terasa berada di dalam kepalamu, bahkan setelah dikirim.',
    sections: [
      { id: 'dekat', title: 'Jarak yang terlalu dekat', body:
        p('Kalau seseorang berkata kaki meja itu goyang, tukang kayu bisa berjongkok, memegang kakinya, dan melihat goyangannya. Bendanya ada di sana, terpisah dari tubuhnya. Percakapan berlangsung tentang kayu dan sekrup.',
          'Kode tidak punya kaki untuk dipegang. Isinya hampir seluruhnya pikiran: nama yang kamu pilih, urutan yang kamu susun, kasus yang kamu anggap mungkin, dan kasus yang kamu anggap mustahil. Ketika rekanmu berkata “urutannya keliru”, yang ia tunjuk adalah susunan logika di layar. Yang kamu dengar adalah cara berpikirmu.',
          'Kedekatan itu nyata, jadi rasa tersengatnya juga masuk akal. Kamu tidak perlu malu karenanya. Yang perlu dipelajari hanyalah cara memberi jarak setelah sengatannya lewat.') },
      { id: 'lem', title: 'Tiga hal yang mempererat lemnya', body:
        hub('Yang membuat hasil kerja menempel pada diri', 'Semakin banyak yang hadir sekaligus, semakin sulit memisahkan komentar dari pembuatnya.', 'Kodemu', 'terasa seperti kamu',
          ['Keputusan', 'Setiap baris adalah pilihan yang kamu buat.'],
          ['Waktu', 'Enam hari sulit diperlakukan sebagai lampiran.'],
          ['Kesendirian', 'Tidak ada yang ikut memutuskan bersamamu.'],
          ['Harapan', 'Kamu sudah membayangkan reaksinya.']) +
        p('Waktu bekerja paling kuat. Kode yang kamu tulis dalam sepuluh menit bisa dibuang tanpa beban. Kode yang lahir dari beberapa hari, satu di antaranya sampai larut, sudah menjadi bagian dari harimu. Mengatakan ada yang salah di sana terdengar seperti mengatakan hari-hari itu sia-sia.',
          'Kesendirian sering tidak disadari. Kalau sebuah keputusan diambil berdua, kritik terhadapnya terbagi dua. Kalau semuanya kamu putuskan sendiri tanpa sempat bertanya, seluruh beratnya jatuh ke satu orang.') },
      { id: 'dua', title: 'Dua masalah yang menempel jadi satu', body:
        p('Ambil contoh aplikasi pencatat stok bengkel. Kamu mengurangi stok oli saat mekanik membuat catatan servis. Rekanmu berkomentar: “Urutannya kurang tepat.” Kamu kesal sepanjang siang.',
          'Ada dua hal yang terjadi, dan keduanya benar. Komentar itu terlalu pendek. Tanpa alasan, ia meninggalkan ruang kosong yang harus kamu isi. Di sisi lain, kamu mengisi ruang itu dengan penilaian terhadap dirimu, yang tidak pernah ditulis siapa pun.') +
        vs('Memisahkan yang menempel', 'Bagian rekanmu', 'Bagianmu',
          ['Menulis terlalu sedikit', 'Mendengar terlalu banyak'],
          ['Tidak menyebut kasusnya', 'Mengarang kasus tentang dirimu'],
          ['Bisa diminta berubah', 'Bisa kamu ubah siang ini']) +
        p('Selama keduanya tercampur, kamu akan berputar. Setiap kali hendak memeriksa kode, kamu teringat betapa menyebalkannya komentar itu. Setiap kali hendak menegur rekanmu, kamu ragu karena mungkin kodenya memang salah. Begitu dipisah, masing-masing punya jalan sendiri.') },
      { id: 'urut', title: 'Mulai dari yang bisa kamu gerakkan', body:
        p('Cara rekanmu menulis berada di tangannya. Kamu bisa memintanya berubah, tetapi hasilnya bergantung padanya dan tidak akan terjadi siang ini. Cara kamu membaca berada di tanganmu sekarang.') +
        ol(b('Beri nama rasanya.') + ' “Aku tersinggung karena bagian ini kukerjakan paling lama.” Menyebut penyebabnya sering sudah menurunkan volumenya.',
          b('Kembalikan komentar ke bendanya.') + ' Ubah menjadi pertanyaan tentang bengkel: kalau servisnya dibatalkan, apakah stok olinya kembali?',
          b('Periksa.') + ' Bisa jadi kamu menemukan bahwa stok berkurang sebelum servis benar-benar dikerjakan, dan pembatalan tidak mengembalikannya.',
          b('Baru sampaikan soal cara menulisnya.') + ' “Ketemu, soal pembatalan. Lain kali tolong sebut kasusnya, ya, supaya aku lebih cepat menangkap.”') +
        p('Urutan ini penting. Permintaan supaya komentar lebih jelas terdengar jauh lebih meyakinkan setelah kamu menunjukkan bahwa masukannya sudah dipakai.') },
      { id: 'cegah', title: 'Melonggarkan lemnya sejak awal', body:
        p('Sebagian jarak bisa dibangun sebelum kritiknya datang. Untuk keputusan besar, tanyakan pendapat satu orang saat masih berupa rencana. Keputusan itu menjadi milik berdua, dan koreksi terhadapnya terasa seperti melanjutkan obrolan.',
          'Untuk bagian yang kamu ragukan, tulis keraguannya sendiri di deskripsi: “Aku belum yakin soal stok saat servis dibatalkan.” Komentar rekanmu kini menjawab undanganmu. Isinya mungkin sama persis, tetapi ia datang lewat pintu yang kamu buka sendiri.',
          'Untuk pekerjaan yang panjang, tunjukkan potongannya lebih sering. Kritik atas pekerjaan sehari lebih mudah dilepas daripada kritik atas pekerjaan enam hari.') },
      { id: 'harga', title: 'Kedekatan itu juga ada gunanya', body:
        p('Jangan terburu-buru ingin menjadi orang yang tidak peduli. Kedekatan dengan hasil kerja membuatmu mengecek ulang sebelum mengirim, memikirkan nama yang jujur, dan merasa terganggu oleh kasus yang belum tertangani. Orang yang tidak merasakan apa pun terhadap kodenya jarang menghasilkan kode yang enak dirawat orang lain.',
          'Yang kamu cari adalah sambungan yang bisa dilepas saat diperlukan. Seperti sarung tangan mekanik: dipakai rapat saat bekerja, dilepas saat memeriksa apakah tangannya terluka.',
          'Jadi kalau suatu siang sebuah komentar terasa terlalu dekat, coba tanyakan dengan tenang: dari berat yang kurasakan ini, berapa bagian yang tertulis dan berapa bagian yang kutambahkan? Kamu tidak perlu angka yang tepat. Begitu dua bagian itu terlihat terpisah, kamu sudah bisa mulai bekerja pada yang pertama.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w45-14-ketika-satu-tombol-terasa-segalanya',
    title: 'Ketika Kritik soal Satu Tombol Terbawa sampai Rumah',
    excerpt: '“Warnanya terlalu gelap.” Itu cuma soal tombol, tetapi rasanya seluruh dirimu yang dinilai. Kenali saat satu kritik kecil meluber ke mana-mana.',
    tags: ['Kerja tim', 'Kebiasaan kerja'],
    lead: 'Makan malam sudah tersaji dan orang rumah sedang bercerita. Kamu mengangguk di saat yang tepat, sementara di kepalamu masih ada satu tombol berwarna hijau tua.',
    sections: [
      { id: 'meluber', title: 'Dari tombol ke seluruh hidup', body:
        p('Siang tadi kamu menunjukkan rancangan layar untuk aplikasi toko tanaman. Ada delapan layar, dan orang-orang mengangguk. Lalu seseorang berkata, “Tombol belinya terlalu gelap.” Rapat berlanjut ke topik lain.',
          'Rapat memang berlanjut, sedangkan kamu berhenti di situ. Di perjalanan pulang kamu mempertanyakan seleramu. Saat makan malam kamu mempertanyakan apakah layar lain juga buruk dan orang hanya sungkan mengatakannya. Sebelum tidur kamu membuka lowongan kerja di bidang yang sama sekali berbeda.') +
        dots('Ukuran kritik di setiap tempat', 'Gambaran bagaimana hal yang sama membesar. Yang diucapkan hanya baris pertama.',
          ['Di ruang rapat', 1, 'Satu tombol, satu warna.'],
          ['Di jalan pulang', 3, 'Seluruh seleramu.'],
          ['Di meja makan', 4, 'Semua layar yang pernah kamu buat.'],
          ['Sebelum tidur', 5, 'Pilihan kariermu.']) },
      { id: 'terjadi', title: 'Yang sedang terjadi', body:
        p('Kritik itu jatuh di tempat yang tidak punya dinding. Ketika sebuah hasil kerja terasa menyatu dengan dirimu, satu titik yang basah merembes ke mana-mana. Tidak ada batas yang menahan “tombol ini gelap” supaya tetap menjadi urusan tombol.',
          'Ada juga soal perbandingan. Tujuh layar yang tidak dikomentari tidak menghasilkan suara apa pun. Orang jarang berkata “layar keranjangnya baik-baik saja”. Satu-satunya kalimat yang terdengar adalah kekurangannya, sehingga di ingatanmu rapat itu seratus persen berisi kritik.',
          'Rembesan ini menimpa siapa saja yang membuat sesuatu. Juru masak yang ditegur soal garam, guru yang dikomentari soal tulisan di papan, dan pemrogram yang ditanya soal satu fungsi bisa pulang dengan beban yang sama besarnya.') },
      { id: 'tanda', title: 'Tanda kritik sudah keluar dari tempatnya', body:
        ul('Kamu memakai kata “selalu”, “semua”, atau “memang” untuk membicarakan satu kejadian.',
          'Kamu memeriksa ulang pekerjaan lama yang tidak ada hubungannya.',
          'Kamu ingin membatalkan bagian yang sudah disetujui, untuk berjaga-jaga.',
          'Kamu tidak bisa lagi menyebut kalimat aslinya dengan tepat, sementara rasanya masih lengkap.') +
        p('Dua saja yang cocok sudah cukup menjadi alasan untuk berhenti sebentar. Tanda pertama paling mudah ditangkap karena berupa kata. Begitu mendengar dirimu berkata “aku memang selalu begini”, kamu tahu tombolnya sudah tidak ada di dalam kalimat.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk memasang dinding', body:
        ol(b('Tulis bendanya.') + ' “Tombol beli di layar detail tanaman.” Sebut layar dan bagiannya. Semakin spesifik, semakin rapat dindingnya.',
          b('Tulis yang tidak dikritik.') + ' Tujuh layar lain, susunan informasi, foto, alur pembayaran. Ini catatan keadaan, jadi tidak perlu dilebih-lebihkan.',
          b('Tulis satu hal yang bisa dicek besok.') + ' Apakah tulisan di atas tombol itu cukup kontras? Apakah tombolnya masih terlihat di bawah sinar matahari? Dua-duanya bisa dijawab dengan alat dan HP.',
          b('Ceritakan kepada satu orang.') + ' Pilih yang pernah membuat sesuatu. Sering kali ia punya cerita serupa, dan mendengarnya membuat ukuranmu kembali wajar.') +
        p('Langkah terakhir bekerja karena alasan yang sederhana. Saat orang lain bercerita bahwa ia pernah gelisah semalaman gara-gara ukuran huruf, kamu langsung melihat betapa kecil hurufnya. Pandangan yang sama lalu bisa kamu pinjam untuk tombolmu.') +
        chat('Obrolan yang mengecilkan ukuran', 'Yang membantu adalah melihat kejadian serupa dari luar.',
          { who: 'Kamu', text: 'Tadi ada yang bilang tombolku kegelapan. Kepikiran terus.', me: true },
          { who: 'Teman', text: 'Aku pernah begitu gara-gara judul laporan. Sampai mau ganti jurusan.' },
          { who: 'Kamu', text: 'Judul doang?', me: true },
          { who: 'Teman', text: 'Judul doang. Punyamu juga tombol doang, kan?' }) },
      { id: 'pendengar', title: 'Kalau kamu yang mendengarkan', body:
        p('Suatu hari temanmu yang datang dengan tombolnya. Hindari dua jawaban yang tampak menolong: “ah, cuma tombol” yang membuatnya merasa konyol, dan “tim itu memang jahat” yang membuat lukanya makin besar.',
          'Lebih baik tanyakan kalimat aslinya: “Persisnya mereka bilang apa?” Pertanyaan itu membuatnya mencari kembali kata yang diucapkan, dan sering kali ia sendiri yang lebih dulu tertawa. Setelah itu tanyakan apa yang disukai orang dari rancangannya. Kemungkinan besar ia belum sempat mengingatnya.') },
      { id: 'besok', title: 'Besok paginya', body:
        p('Buka lagi tombolnya sebelum membuka yang lain. Ukur kontrasnya, coba dua warna yang lebih terang, lalu kirim keduanya: “Kemarin ada masukan tombolnya terlalu gelap. Mana yang lebih jelas menurutmu?” Dengan begitu kritik semalam sudah berubah menjadi pilihan antara dua gambar.',
          'Mungkin juga setelah diukur warnanya ternyata sudah baik, dan yang gelap adalah proyektor ruang rapat. Sampaikan temuan itu dengan data yang kamu punya. Kritik boleh ditolak, asalkan ia diperiksa sebagai kritik tentang tombol.',
          'Kalau rembesan seperti ini terjadi hampir setiap kali dan mengganggu tidurmu berhari-hari, bicarakan dengan orang yang kamu percaya atau dengan tenaga profesional. Urusan sebesar itu layak mendapat perhatian lebih dari sekadar trik mencatat.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w45-15-satu-keputusan-bisa-keliru',
    title: 'Satu Keputusan Bisa Keliru, Pembuatnya Tetap Cakap',
    excerpt: 'Setiap fungsi menyimpan pilihan: nama, urutan, dan kasus yang dianggap mustahil. Memisahkan keputusan dari pembuatnya membuat kritik bisa dibicarakan.',
    tags: ['Cara berpikir', 'Code review'],
    lead: 'Dokter yang baik pernah salah menduga penyakit. Sopir yang berpengalaman pernah salah memilih jalan. Kita menilai mereka dari caranya menanggapi, dan jarang dari satu belokan.',
    sections: [
      { id: 'isi', title: 'Kode adalah tumpukan keputusan', body:
        p('Buka satu fungsi pendek, misalnya yang menghitung ongkos laundry kiloan. Berapa keputusan di dalamnya? Nama <i>totalHarga</i>, dan kenapa tidak <i>tagihan</i>. Berat dibulatkan ke atas. Berat minimum tiga kilogram. Potongan pelanggan dihitung sebelum biaya antar. Berat nol dianggap tidak mungkin.',
          'Lima keputusan dalam belasan baris, dan sebagian besar kamu buat tanpa merasa sedang memutuskan. Itulah sebabnya kode terasa pribadi. Ia merekam cara kamu memandang dunia kecil bernama laundry.',
          'Konsep yang membantu adalah ini: ' + b('keputusan adalah benda yang bisa diperiksa sendiri') + '. Ia punya bahan, alasan, dan akibat. Kamu bisa menilainya tanpa menilai orang yang membuatnya.') },
      { id: 'anatomi', title: 'Bagian-bagian sebuah keputusan', body:
        fig('Tempat kekeliruan bisa masuk', 'Keputusan bisa meleset di titik mana pun, dan perbaikannya berbeda-beda.',
          row(node('Bahan', 'Apa yang diketahui waktu itu'), arr(), node('Pertimbangan', 'Apa yang dianggap penting'), arr(), node('Keputusan', 'Baris yang ditulis', true), arr(), node('Akibat', 'Yang dialami pengguna'))) +
        p('Misalkan ada yang berkomentar bahwa potongan pelanggan seharusnya dihitung setelah biaya antar. Dari mana kekeliruannya? Mungkin bahannya kurang, karena pemilik laundry tidak pernah menyebutkan aturan itu. Mungkin pertimbangannya berbeda, karena kamu mengira biaya antar milik kurir.',
          'Tidak satu pun dari kemungkinan itu berbunyi “pembuatnya tidak cakap”. Bahkan orang yang sangat cakap akan menghasilkan keputusan keliru kalau bahannya salah. Mencari titik masuknya juga jauh lebih berguna, karena di sanalah pencegahannya dipasang.') },
      { id: 'mengapa', title: 'Mengapa pemisahan ini berlaku', body:
        p('Kecakapan terlihat dari pola yang panjang: bagaimana seseorang mencari bahan, seberapa sering ia memeriksa, apa yang ia lakukan setelah tahu dirinya salah. Satu keputusan hanyalah satu titik pada pola itu.',
          'Hasil juga tidak selalu mencerminkan mutu keputusannya. Kamu bisa menyetir dengan hati-hati lalu tetap terjebak macet karena pohon tumbang. Kamu bisa menebak dan kebetulan sampai lebih cepat. Kalau penilaian terhadap orang selalu mengikuti hasil terakhir, orang yang sama akan terlihat pintar hari Senin dan bodoh hari Selasa.',
          'Pemisahan ini juga membuat percakapan menjadi mungkin. Orang bisa berubah pikiran tentang keputusan dalam lima menit. Tidak ada orang yang bisa mengubah siapa dirinya dalam lima menit, sehingga kritik terhadap diri hanya menyisakan dua pilihan: menyerang balik atau tenggelam.') },
      { id: 'pakai', title: 'Memakainya saat kritik datang', body:
        p('Terjemahkan setiap kritik menjadi kalimat tentang keputusan, lengkap dengan bahannya:') +
        table(['Yang terdengar', 'Terjemahan ke keputusan'],
          ['“Namanya membingungkan”', 'Aku memilih nama ini karena sudah hafal isinya. Pembaca baru belum.'],
          ['“Kok tidak dicek kalau kosong?”', 'Aku menganggap berat nol mustahil. Ternyata timbangan bisa gagal terbaca.'],
          ['“Terlalu rumit”', 'Aku menyiapkan tiga jenis layanan. Yang ada sekarang baru satu.']) +
        p('Kolom kanan membuka jalan. Setiap kalimatnya menyebut bahan yang kurang atau berubah, dan dari sana langkah berikutnya hampir selalu jelas. Kolom kiri hanya menyisakan rasa.',
          'Kebiasaan ini paling mudah kalau alasanmu tertulis sejak awal. Satu baris di deskripsi perubahan, “berat nol kuanggap tidak mungkin karena timbangannya otomatis”, membuat rekanmu mengkritik asumsi itu secara langsung.') },
      { id: 'puji', title: 'Berlaku juga untuk pujian', body:
        p('Pemisahan yang sama berguna saat hasilnya bagus. “Kamu jenius” menyenangkan, tetapi tidak memberi tahu apa yang perlu diulang. “Membulatkan berat di satu tempat saja membuat kodenya gampang dicek” menunjuk keputusan yang bisa dipakai lagi. Orang yang terbiasa mendengar pujian tentang keputusannya juga lebih siap mendengar kritik dengan bentuk serupa.') },
      { id: 'lain', title: 'Contoh di luar layar', body:
        p('Bayangkan panitia lomba tujuh belasan memindahkan lomba ke pukul satu siang karena pagi ada kerja bakti. Pesertanya sedikit, sebab terlalu panas. Evaluasi yang sehat berbunyi: “Jam satu ternyata terlalu panas. Tahun depan kerja baktinya yang digeser.” Tidak ada yang perlu membahas apakah ketuanya becus.',
          'Panitia yang membahas becus atau tidaknya sang ketua akan kesulitan mencari ketua tahun berikutnya, dan soal jam satu mungkin malah lupa dicatat.') },
      { id: 'batas', title: 'Batas pemisahan ini', body:
        p('Ada saat ketika pola memang perlu dibicarakan. Kalau keputusan yang keliru berulang karena sebab yang sama, misalnya aturan tidak pernah ditanyakan meski sudah diingatkan, topiknya adalah kebiasaan orang itu. Kebiasaan masih bisa diubah, jadi bicarakan sebagai kebiasaan, lengkap dengan contoh dan tanggalnya.',
          'Pemisahan ini juga tidak menghapus tanggung jawab. Keputusan yang keliru tetap punya pembuat, dan pembuatnya yang paling tahu cara membetulkannya.') +
        quote('Cara mengujinya: kalau orang paling cakap di timmu punya bahan yang sama dengan yang kamu punya saat itu, mungkinkah ia memilih hal yang sama?') +
        p('Kalau jawabannya ya, perbaiki bahannya. Kalau jawabannya tidak, kamu menemukan sesuatu yang layak dipelajari. Kedua jawaban memberimu pekerjaan yang jelas untuk besok pagi.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w45-16-programmer-profesional-tidak-baper',
    title: '“Programmer Profesional Tidak Baper”',
    excerpt: 'Kalimat ini sering dipakai untuk menutup obrolan. Orang berpengalaman pun bisa tersengat komentar, dan sikap profesional terlihat dari langkah sesudahnya.',
    tags: ['Kerja tim', 'Code review'],
    lead: 'Coba perhatikan kapan kalimat itu diucapkan. Jarang sekali oleh orang yang baru dikritik, dan hampir selalu oleh orang yang baru mengkritik.',
    sections: [
      { id: 'laku', title: 'Mengapa kalimat ini laku', body:
        p('Pekerjaan teknis punya citra dingin. Mesin menjalankan perintah tanpa peduli suasana hati, program lulus atau gagal, angka cocok atau tidak. Dari sana muncul harapan bahwa orang yang mengurus mesin juga sebaiknya seperti mesin.',
          'Kalimat ini juga punya sisi yang masuk akal. Bekerja dengan orang yang meledak setiap kali dikoreksi memang melelahkan. Tim butuh ruang di mana kekurangan bisa disebut tanpa upacara panjang. Kalau “tidak baper” dimaksudkan begitu, tujuannya baik.',
          'Sayangnya, kalimat itu jarang dipakai untuk membangun ruang tersebut. Ia lebih sering dipakai untuk mengakhiri percakapan yang mulai tidak nyaman.') },
      { id: 'campur', title: 'Merasa dan bertindak itu dua hal', body:
        p('Mitos ini menganggap profesional berarti tidak merasakan apa-apa. Padahal orang yang belasan tahun menulis kode pun masih bisa tersengat komentar tiga kata, terutama di bagian yang ia banggakan. Rasa itu datang sebelum sempat diatur.') +
        story('Dua orang menerima komentar yang sama', 'Bedanya baru terlihat setelah sengatannya lewat.',
          { at: 'Detik 1', title: 'Tersengat', text: 'Terjadi pada keduanya, pemula maupun senior.' },
          { at: 'Menit 1', title: 'Yang satu membalas', text: 'Langsung menjelaskan mengapa ia benar.', mood: 'down' },
          { at: 'Menit 1', title: 'Yang lain menunggu', text: 'Berdiri, mengambil minum, membuka barisnya.', mood: 'up' },
          { at: 'Menit 20', title: 'Membalas isinya', text: '“Betul, gagal kalau meja sudah dipesan. Kuperbaiki.”', tag: 'terlihat tenang', mood: 'up' }) +
        p('Dari luar, orang kedua tampak seperti tidak merasa apa-apa. Yang kamu lihat hanyalah menit kedua puluh. Kalau kamu menyimpulkan “seharusnya aku tidak merasakan ini”, kamu membandingkan detik pertamamu dengan menit kedua puluh orang lain.') },
      { id: 'biaya', title: 'Siapa yang membayar kalimat ini', body:
        p('Penerima kritik membayar lebih dulu. Ia belajar menyembunyikan rasa, lalu berhenti bertanya, sebab bertanya terlihat seperti tersinggung. Komentar yang kabur tetap kabur.',
          'Pemberi kritik ikut rugi tanpa sadar. Kalimat itu membebaskannya dari tugas menulis alasan. “Kurang tepat” sudah dianggap cukup, dan siapa pun yang meminta penjelasan dianggap lembek. Lama-lama mutu komentarnya sendiri menurun karena tidak ada yang menagih.',
          'Tim membayar paling belakang. Bayangkan sistem pemesanan meja di sebuah restoran. Seorang anggota baru melihat ada celah pada pemesanan ganda, tetapi ia ragu menyampaikannya karena takut dianggap terlalu sensitif soal kode orang. Celah itu tetap di sana sampai dua keluarga datang untuk meja yang sama.') +
        table(['Yang diucapkan', 'Yang dipelajari pendengarnya'],
          ['“Jangan baper, ya”', 'Lebih aman diam'],
          ['“Biasa aja kali”', 'Pertanyaanku mengganggu'],
          ['“Di sini memang keras”', 'Cara menulis tidak perlu diperbaiki']) },
      { id: 'ganti', title: 'Ukuran profesional yang lebih adil', body:
        p('Ukur dari hal yang bisa dilihat, di kedua sisi. Penerima yang profesional memeriksa isi komentar meski caranya tidak enak. Ia bertanya ketika tidak jelas dan memperbaiki yang memang salah. Pemberi yang profesional menyebut kasus, alasan, dan tingkat kepentingannya, lalu menanggapi pertanyaan dengan sungguh-sungguh.',
          'Dengan ukuran ini, tersinggung tidak membatalkan apa pun. Kamu boleh menggerutu ke dinding pantri selama lima menit. Yang dinilai adalah balasan yang akhirnya kamu kirim.') +
        vs('Mengganti kalimat penutup obrolan', 'Menutup', 'Membuka',
          ['“Jangan baper”', '“Komentarku kependekan, ini maksudnya”'],
          ['“Itu kan cuma kode”', '“Bagian ini kelihatannya lama kamu kerjakan”'],
          ['“Aku memang begini orangnya”', '“Lain kali kutulis kasusnya”']) },
      { id: 'hadapi', title: 'Kalau kalimat itu ditujukan kepadamu', body:
        p('Berdebat tentang apakah kamu baper atau tidak hampir pasti buntu. Kembalikan ke pekerjaan: “Mungkin iya. Aku tetap butuh tahu kasus yang gagalnya supaya bisa kuperbaiki. Yang mana?” Kamu tidak membantah, dan percakapannya kembali ke meja restoran.',
          'Kalau kamu yang mendengar kalimat itu diarahkan ke orang lain, kamu bisa menolong dengan cara serupa. Tanyakan kasusnya. Pertanyaan teknis dari pihak ketiga sering mengubah arah obrolan tanpa mempermalukan siapa pun.') },
      { id: 'latihan', title: 'Mengurus rasa tanpa menyembunyikannya', body:
        p('Kalau pura-pura tidak merasa itu melelahkan, apa gantinya? Cobalah memberi rasa itu tempat dan batas waktu. “Aku kesal, dan aku akan membalas setelah makan siang.” Rasa itu diakui, sementara jarimu tidak bergerak dulu.',
          'Kepada orang yang dekat, kamu bahkan bisa mengatakannya terus terang: “Komentar yang tadi agak menusuk, tapi isinya benar. Makasih.” Kalimat seperti itu menunjukkan bahwa tersengat dan bekerja dengan baik bisa terjadi pada orang yang sama, di hari yang sama. Anggota baru yang mendengarnya belajar lebih banyak daripada dari seratus nasihat agar bermental baja.') },
      { id: 'benar', title: 'Kapan ada benarnya', body:
        p('Kadang rasa tersinggung memang mengambil alih pekerjaan. Setiap koreksi berubah menjadi perdebatan, rekan mulai menghindari menyentuh kodemu, dan komentar yang jelas serta sopan pun dibaca sebagai serangan. Kalau beberapa orang yang kamu percaya mengatakan hal yang sama, dengarkan.',
          'Pesan yang mereka maksud bisa diucapkan dengan lebih berguna: “Kami jadi ragu memberi masukan karena balasanmu biasanya panjang dan membantah.” Itu menyebut perilaku yang bisa diubah. Kata “baper” hanya menyebut perasaan, dan menyuruh perasaan pergi jarang berhasil.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w45-17-kirim-draf-di-hari-kedua',
    title: 'Kirim Drafnya di Hari Kedua, Sebelum Terlalu Sayang',
    excerpt: 'Makin lama kode disimpan sendiri, makin berat menerima koreksinya. Cara mengirim kerangka lebih awal, dengan satu pertanyaan yang mengarahkan pemeriksa.',
    tags: ['Code review', 'Kebiasaan kerja'],
    lead: 'Mengubah letak dapur di atas gambar butuh penghapus. Mengubahnya setelah ubin terpasang butuh palu, uang, dan suasana hati yang kuat.',
    sections: [
      { id: 'mengapa', title: 'Rasa sayang tumbuh bersama waktu', body:
        p('Di hari pertama, kode hanyalah coretan. Kamu bisa membuang setengahnya tanpa merasa kehilangan. Di hari keenam sudah ada nama-nama yang kamu sukai, trik yang kamu banggakan, dan malam yang kamu korbankan. Koreksi yang sama akan terasa berbeda, padahal kalimatnya tidak berubah.',
          'Biaya teknisnya ikut naik. Keputusan awal menjadi tumpuan keputusan berikutnya. Mengganti cara menyimpan data di hari kedua berarti mengubah dua berkas. Di hari keenam mungkin sudah dua belas.') +
        receipt('Harga mengganti satu keputusan awal', 'Contoh perkiraan untuk satu tugas berukuran enam hari.', 'Naik setiap hari',
          ['Hari kedua', 'dua berkas, satu jam'],
          ['Hari keempat', 'enam berkas, setengah hari'],
          ['Hari keenam', 'dua belas berkas, dua hari'],
          ['Setelah rilis', 'ditambah memindahkan data lama']) },
      { id: 'langkah', title: 'Empat langkah', body:
        ol(b('Bangun kerangkanya dulu.') + ' Alur dari ujung ke ujung, meski isinya masih dangkal. Tampilan boleh jelek, pesan kesalahan boleh kosong.',
          b('Kirim sebagai draf di hari kedua.') + ' Banyak layanan kode menyediakan status draf supaya orang tahu ini belum siap digabung. Kalau tidak ada, tulis “DRAF” di judulnya.',
          b('Batasi apa yang perlu dilihat, lalu ajukan satu pertanyaan.') + ' Tanpa batas, orang akan mengomentari spasi dan nama.',
          b('Kerjakan bagian yang tidak bergantung pada jawabannya.') + ' Lanjutkan sisanya setelah arah disepakati.') },
      { id: 'contoh', title: 'Contoh lengkap: jadwal ronda', body:
        p('Kamu membuat aplikasi jadwal ronda untuk satu RT. Warga mendapat giliran malam, boleh bertukar, dan menerima pengingat. Perkiraanmu enam hari.',
          'Hari pertama kamu habiskan untuk alur dasar: daftar warga, tanggal, dan siapa yang bertugas. Di hari kedua muncul keputusan yang akan memengaruhi semuanya. Ronda dimulai pukul 22.00 dan selesai pukul 04.00. Apakah satu giliran disimpan sebagai satu tanggal, atau sebagai jam mulai dan jam selesai?',
          'Kamu condong ke tanggal karena sederhana. Sebelum membangun lebih jauh, kamu mengirim draf ini:') +
        quote(b('DRAF: jadwal ronda, baru kerangkanya'),
          'Belum selesai. Tolong lihat arahnya saja, tampilan dan pesan kesalahan belum kukerjakan.',
          'Satu pertanyaan: giliran kusimpan sebagai tanggal (misalnya “12 Mei”), padahal rondanya lewat tengah malam. Apakah ini akan menyulitkan saat bertukar giliran?',
          'Yang kulihat perlu dibaca hanya berkas penyimpanan giliran. Butuh sekitar sepuluh menit.') +
        p('Balasannya datang siang itu: “Yang bertugas malam 12 Mei pulang tanggal 13. Kalau ada kejadian pukul dua pagi, warga akan mencari di tanggal berapa? Simpan jam mulai dan selesainya saja.” Kamu mengganti dua berkas. Sedikit kecewa, lalu lanjut.',
          'Bayangkan balasan yang sama datang di hari keenam, setelah pengingat, penukaran, dan laporan bulanan bertumpu pada satu tanggal. Isinya tetap benar. Hatimu yang tidak siap.') },
      { id: 'terima', title: 'Saat jawabannya mengubah rencana', body:
        p('Masukan pada draf tetap bisa mengecewakan. Bedanya, kamu masih punya empat hari untuk menyesuaikan. Catat keputusan barunya di deskripsi: “Giliran disimpan sebagai jam mulai dan selesai, karena ronda melewati tengah malam.” Pemeriksa di hari keenam tidak akan menanyakan hal yang sama, dan kamu punya jejak alasannya beberapa bulan lagi.') },
      { id: 'tulis', title: 'Pertanyaan yang memancing jawaban berguna', body:
        table(['Terlalu lebar', 'Lebih terarah'],
          ['“Ada masukan?”', '“Aman tidak kalau giliran disimpan sebagai tanggal?”'],
          ['“Sudah benar belum?”', '“Kasus apa yang membuat penukaran ini gagal?”'],
          ['“Tolong dicek ya”', '“Tolong lihat satu berkas ini, sisanya belum siap”']) +
        p('Pilih pertanyaan tentang keputusan yang paling mahal diubah nanti. Biasanya itu cara menyimpan data, batas antara dua bagian sistem, atau aturan yang melibatkan orang lain. Warna tombol bisa menunggu.') },
      { id: 'hambat', title: 'Hambatan yang mungkin muncul', body:
        ul(b('Malu menunjukkan yang belum rapi.') + ' Sebutkan sendiri apa yang belum rapi. Orang jarang mengomentari kekurangan yang sudah kamu akui.',
          b('Rekan tetap mengomentari hal kecil.') + ' Ucapkan terima kasih, simpan untuk nanti, dan ulangi pertanyaanmu.',
          b('Tidak ada yang menjawab draf.') + ' Sebutkan waktunya: “Aku lanjut dengan cara ini besok siang kalau tidak ada keberatan.”',
          b('Tugasnya hanya sehari.') + ' Lewati drafnya. Cukup tanyakan arahnya lewat pesan sebelum mulai.') +
        p('Ada juga tim yang terganggu oleh terlalu banyak draf. Satu draf per tugas besar, pada keputusan paling mahal, sudah memberi sebagian besar manfaatnya.') },
      { id: 'periksa', title: 'Sebelum draf dikirim', body:
        checks('Draf yang siap ditanggapi',
          'Judulnya menyebut bahwa ini draf.',
          'Aku menulis apa yang belum dikerjakan.',
          'Ada satu pertanyaan tentang keputusan yang mahal diubah.',
          'Aku menunjukkan berkas mana yang perlu dibuka.',
          'Aku menyebut perkiraan waktu membacanya.',
          'Ada pekerjaan lain yang bisa kulanjutkan sambil menunggu.') +
        p('Draf pertama biasanya terasa seperti membuka pintu dengan rambut masih berantakan. Setelah satu keputusan mahal terselamatkan di hari kedua, kamu akan lebih mudah melakukannya lagi.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w45-18-kritik-paling-menyengat',
    title: 'Kritik Mana yang Paling Cepat Menyengatmu?',
    excerpt: 'Setiap orang punya bagian yang peka dan bagian yang kebal. Peta sederhana untuk menemukan keduanya, lalu memakai temuannya saat meminta masukan.',
    tags: ['Refleksi', 'Code review'],
    lead: 'Ada orang yang santai saat logikanya dibantah, tetapi membeku saat tulisannya dikoreksi. Letak bagian peka itu bercerita banyak tentang apa yang kamu jaga.',
    sections: [
      { id: 'peta', title: 'Gambar petanya dulu', body:
        p('Bayangkan lima komentar ini datang ke pekerjaanmu hari ini. Baca satu per satu, beri jeda, dan perhatikan reaksi pertamamu sebelum sempat dirapikan.') +
        table(['Bagian', 'Komentar yang dibayangkan', 'Reaksimu (0-5)'],
          ['Nama', '“Nama ini membingungkan”', '...'],
          ['Susunan', '“Strukturnya sulit diikuti”', '...'],
          ['Ketepatan', '“Hitungannya salah”', '...'],
          ['Tampilan', '“Layarnya kurang enak dilihat”', '...'],
          ['Tulisan', '“Penjelasanmu berputar-putar”', '...']) +
        p('Angka 0 berarti lewat begitu saja, 5 berarti kamu akan memikirkannya sampai malam. Isi dengan jujur. Tidak ada jawaban yang lebih dewasa daripada yang lain, dan tabel ini tidak perlu diperlihatkan kepada siapa pun.',
          'Kalau pekerjaanmu tidak berhubungan dengan kode, ganti barisnya. Guru bisa memakai cara menjelaskan, papan tulis, penilaian, dan cara menertibkan kelas. Perajin bisa memakai bahan, kerapian, dan harga.') },
      { id: 'tinggi', title: 'Tengok angka tertinggimu', body:
        p('Ambil satu baris dengan angka paling besar, lalu jawab tiga pertanyaan:') +
        ol(b('Kapan bagian ini mulai penting bagimu?') + ' Mungkin ada orang yang pernah memujimu di situ, atau mempermalukanmu.',
          b('Apa yang kamu takutkan kalau kritiknya benar?') + ' Lanjutkan sampai menemukan kalimat yang agak tidak nyaman ditulis.',
          b('Apakah orang lain tahu bagian ini penting untukmu?') + ' Kebanyakan tidak tahu, dan mereka mengomentarinya sambil lalu.') +
        p('Pola jawabannya bisa dibaca dari dua arah. Bagian yang peka kadang adalah bagian yang ' + b('kamu banggakan') + '. Kamu merawatnya, sehingga goresan kecil pun terlihat. Kadang ia adalah bagian yang ' + b('kamu ragukan') + '. Kritik di sana terasa seperti rahasia yang terbongkar.',
          'Bedanya berpengaruh pada langkah berikutnya. Untuk yang dibanggakan, kamu mungkin perlu belajar melonggarkan genggaman. Untuk yang diragukan, kamu mungkin perlu belajar bagiannya, dan masukan justru jalan tercepatnya.') },
      { id: 'rendah', title: 'Lalu tengok angka terendahmu', body:
        p('Baris dengan angka kecil sering dilewati, padahal isinya berharga. Kritik apa yang bisa kamu terima tanpa berkedip? Mengapa?',
          'Beberapa orang menemukan bahwa mereka tenang pada bagian yang sudah berkali-kali dikoreksi. Hitungan yang salah pernah terjadi, diperbaiki, dan dunia tidak runtuh. Mereka punya bukti bahwa kritik di sana bisa dilewati.') +
        iceberg('Di balik “santai saja”', 'Ketenangan pada satu bagian biasanya punya sejarah. Sejarah itu bisa ditiru untuk bagian lain.', 'Menerima koreksi tanpa berkedip',
          'Pernah salah dan selamat', 'Tahu cara memperbaikinya', 'Tidak menggantungkan harga diri di sana', 'Sudah biasa membicarakannya') +
        p('Bisa juga angka rendah berarti kamu tidak peduli. Kalau semua kritik soal tampilan lewat begitu saja, periksa apakah pengguna juga santai. Kebal dan abai terlihat mirip dari dalam. Cara membedakannya: apakah kamu tetap memperbaiki setelah dikritik?') },
      { id: 'pembawa', title: 'Siapa yang mengatakannya juga berpengaruh', body:
        p('Ambil lagi komentar dengan angka tertinggimu, lalu bayangkan diucapkan oleh tiga orang: teman dekat, atasan, dan rekan yang baru bergabung. Apakah angkanya sama?',
          'Kalau melonjak pada atasan, yang kamu jaga mungkin penilaian terhadap masa depanmu di sana. Kalau melonjak pada rekan baru, yang tersentuh mungkin kedudukanmu sebagai orang yang lebih tahu. Kalau angkanya rata, bagian itu memang peka dengan sendirinya.',
          'Temuan ini berguna saat memilih kepada siapa kamu meminta masukan lebih dulu. Mulailah dari orang yang membuat angkanya paling rendah. Begitu kekurangan yang sama sudah pernah kamu dengar dari teman, mendengarnya lagi dari atasan tidak akan terlalu mengejutkan.') },
      { id: 'hubungkan', title: 'Pindahkan ketenangan dari satu ke yang lain', body:
        p('Pilih satu unsur dari bagian yang kebal dan pinjamkan ke bagian yang peka. Misalnya, kamu tenang soal hitungan karena selalu ada contoh angka yang bisa dicek. Coba minta hal serupa untuk tulisanmu: “Kalimat mana yang membuatmu harus membaca dua kali?” Kritiknya menjadi sesuatu yang bisa ditunjuk.',
          'Atau kamu tenang karena sering dikoreksi. Maka cari koreksi kecil dan lebih sering untuk bagian yang peka. Satu paragraf hari ini lebih ringan daripada seluruh dokumen di akhir proyek.') },
      { id: 'beritahu', title: 'Satu langkah: bantu orang lain membantumu', body:
        p('Susun satu kalimat yang memberi tahu rekan terdekat cara mengkritik bagian itu dengan paling berguna. Contohnya:') +
        ul('“Aku lagi belajar menulis dokumentasi. Kalau ada yang membingungkan, tunjuk kalimatnya, ya.”',
          '“Untuk susunan kode, aku lebih cepat paham kalau diberi contoh pembandingnya.”',
          '“Soal hitungan langsung saja, tidak perlu basa-basi.”') +
        p('Kalimat seperti ini tidak meminta diperlakukan lembut. Kamu sedang memberi petunjuk pemakaian, dan sebagian besar orang senang mendapatkannya.',
          'Setelah itu balikkan pertanyaannya. Tanyakan kepada rekan yang sering kamu beri komentar: “Bagian mana yang sebaiknya kusampaikan dengan lebih jelas kepadamu?” Mungkin petanya sangat berbeda dari petamu. Komentar yang bagimu biasa bisa jadi jatuh tepat di angka limanya.',
          'Simpan tabel tadi, dan isi lagi beberapa bulan ke depan. Angkanya biasanya bergeser, dan pergeseran itu menunjukkan bagian mana yang sudah mulai kamu percayai.') },
    ],
  },
];
