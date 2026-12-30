import { p, ul, ol, b, quote, table, vs, checks, story, fig, node, arr, row, iceberg, range, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w21-25-menyusun-urutan-kejadian',
    title: 'Satu Hari, Lima Ingatan: Menyusun Urutan Kejadian Bersama',
    excerpt: 'Tidak ada satu orang pun yang melihat gangguan secara utuh. Begini cara menggabungkan ingatan, pesan, dan catatan sistem menjadi satu urutan yang jujur.',
    tags: ['Insiden', 'Dokumentasi'],
    lead: 'Tanyakan kepada lima orang apa yang terjadi hari itu, dan kamu akan mendapat lima cerita yang semuanya benar. Pekerjaan sesungguhnya dimulai ketika kelimanya ditaruh di papan yang sama.',
    sections: [
      { id: 'kejadian', title: 'Dua orang di kursi 7A', body:
        p('Sebuah perusahaan bus antarkota punya aplikasi pemesanan. Menjelang libur, dua penumpang naik dengan tiket sah untuk kursi yang sama. Kemudian terjadi lagi di bus berikutnya. Sorenya, belasan kursi bentrok di tiga terminal.',
          'Esoknya, orang yang terlibat duduk bersama. Masing-masing yakin tahu ceritanya. Programmer ingat perubahan yang ia buat. Petugas terminal ingat penumpang yang marah. Bagian penjualan ingat promo yang dibuka siang hari. Tidak seorang pun ingat semuanya, dan tidak seorang pun sadar bahwa ada bagian yang ia lewatkan.') },
      { id: 'aturan', title: 'Satu aturan untuk papan tulis', body:
        p('Sebelum menulis, sepakati aturannya: ' + b('tulis apa yang terjadi dan apa yang diketahui orang saat itu, tanpa kata “seharusnya”.') + ' Dua hal dalam aturan ini sama pentingnya.',
          'Bagian pertama menjaga kalian tetap pada kejadian. Bagian kedua, soal apa yang diketahui orang, menjelaskan kenapa langkah yang sekarang tampak keliru terasa wajar pada waktunya. Petugas terminal menyuruh penumpang kedua menunggu bus berikutnya karena ia mengira ini salah cetak biasa. Tanpa keterangan itu, tindakannya terlihat ceroboh. Dengan keterangan itu, kalian melihat bahwa ia tidak punya cara membedakan salah cetak dari kursi ganda.') },
      { id: 'papan', title: 'Isi papannya', body:
        story('Hari ketika kursi terjual dua kali', 'Jamnya contoh. Mulainya jauh sebelum penumpang pertama marah.',
          { at: 'Senin', title: 'Penyimpanan kursi diubah', text: 'Supaya pencarian lebih cepat, status kursi disalin dan disegarkan tiap satu menit.' },
          { at: 'Selasa', title: 'Perubahan disetujui', text: 'Yang terlihat di layar pemeriksa: hasil pencarian memang lebih cepat.', mood: 'up' },
          { at: 'Rabu 12.00', title: 'Promo dibuka', text: 'Penjualan tidak tahu ada perubahan. Teknis tidak tahu ada promo.', tag: 'dua kabar tidak bertemu', mood: 'down' },
          { at: 'Rabu 12.04', title: 'Kursi pertama terjual ganda', text: 'Tercatat di basis data. Tidak ada yang diberi tahu.', mood: 'down' },
          { at: 'Rabu 14.30', title: 'Penumpang pertama bentrok', text: 'Petugas mengira salah cetak.' },
          { at: 'Rabu 16.10', title: 'Terminal ketiga menelepon', text: 'Baru di sini ada yang menghubungkan semuanya.' },
          { at: 'Rabu 16.25', title: 'Promo dihentikan', text: 'Kursi dicek langsung ke sumbernya.', mood: 'up' }) +
        p('Baca baris Rabu 12.00 sekali lagi. Itu bukan kesalahan siapa pun, dan tidak ada di ingatan siapa pun. Dua bagian baru tahu soal satu sama lain ketika keduanya menulis di papan yang sama.') },
      { id: 'celah', title: 'Yang dicari ada di antara baris', body:
        p('Setelah papan penuh, mundur dua langkah dan lihat jaraknya. Dari 12.04 sampai 16.10 ada empat jam lebih. Selama itu basis data sudah menyimpan dua nama untuk satu kursi. Sistemnya tahu, manusianya belum.',
          'Jarak seperti ini biasanya lebih berharga daripada baris mana pun. Perubahan hari Senin bisa diperbaiki, dan bulan depan akan ada perubahan lain dengan kesalahan lain. Memperpendek jarak antara “sistem tahu” dan “orang tahu” menolong kalian pada semua kejadian berikutnya, termasuk yang belum terbayang.') },
      { id: 'biaya', title: 'Berapa harganya', body:
        p('Kegiatan ini tidak gratis. Lima orang selama satu atau dua jam adalah satu hari kerja lebih. Ada juga harga yang tidak tertulis: beberapa menit yang tidak nyaman, ketika seseorang melihat barisnya sendiri dan ingin menulis “aku ceroboh”.',
          'Kalau itu terjadi, mintalah ia mengganti dengan apa yang ia ketahui hari itu. “Senin: aku mengira satu menit cukup singkat, karena di hari biasa jarang ada dua orang memilih kursi yang sama.” Kalimat itu lebih jujur, dan jauh lebih berguna. Sekarang semua orang tahu bahwa anggapan soal hari biasa itulah yang patah ketika promo dibuka.') },
      { id: 'secukupnya', title: 'Sesuaikan dengan ukuran kejadiannya', body:
        p('Untuk gangguan yang hanya melibatkan satu orang dan sepuluh menit, tulis tiga baris dan selesai. Papan penuh baru sepadan ketika ada beberapa bagian yang bersinggungan, ketika pengguna dirugikan, atau ketika semua orang merasa sudah tahu tetapi ceritanya tidak cocok.',
          'Simpan hasilnya di tempat yang mudah dicari, dengan bahasa yang bisa dipahami orang di luar tim. Suatu hari seseorang akan mengusulkan menyimpan salinan status kursi supaya lebih cepat. Ia akan menemukan halaman ini, membaca baris Rabu 12.04, dan mengajukan satu pertanyaan tambahan sebelum mulai mengetik.') }
    ]
  },
  {
    no: 26, kind: 'Situasi', slug: 'w21-26-jarak-kosong-di-papan',
    title: 'Dua Baris di Papan, dan Jarak Kosong di Antaranya',
    excerpt: 'Papan sudah penuh jam dan panah, lalu seseorang menunjuk ruang kosong di tengah. Kenali momen paling berharga dalam rapat insiden, dan cara mengikutinya.',
    tags: ['Insiden', 'Pemantauan'],
    lead: 'Mata kita tertarik pada tulisan. Butuh orang yang agak jauh dari papan untuk bertanya soal bagian yang tidak ada tulisannya.',
    sections: [
      { id: 'papan', title: 'Orang yang menunjuk ruang kosong', body:
        p('Layanan air galon langganan tidak mengirim pesanan ke satu kecamatan selama seharian. Tim teknis sudah menulis urutannya dengan lengkap. Mereka berdebat soal baris perubahan rute, saling menambah panah, dan makin asyik.',
          'Di belakang, petugas yang menerima telepon pelanggan belum bersuara. Ia berdiri, berjalan ke papan, dan menaruh jarinya di antara dua baris. Baris atas: 07.10, pesanan pertama gagal mendapat kurir. Baris bawah: 09.45, telepon pertama masuk.',
          '“Di antara dua ini,” katanya, “siapa yang sudah tahu?”',
          'Perdebatan berhenti. Itulah pertanyaan terbaik hari itu, dan datang dari orang yang paling jarang diajak bicara soal sistem.') },
      { id: 'arti', title: 'Kenapa jarak itu begitu penting', body:
        p('Selama dua setengah jam, sistem sudah mencatat kegagalan. Pelanggan sudah menunggu galonnya. Satu-satunya pihak yang belum tahu adalah orang yang bisa memperbaikinya.') +
        range('Pagi itu, dilihat sebagai pita waktu', 'Menit dihitung sejak pesanan pertama gagal. Angkanya contoh.', 'menit', 240,
          { name: 'Sistem tahu', from: 0, to: 240, note: 'tercatat sejak awal' },
          { name: 'Pelanggan tahu', from: 60, to: 240, note: 'galon tidak datang' },
          { name: 'Layanan tahu', from: 155, to: 240, note: 'telepon pertama' },
          { name: 'Teknis tahu', from: 190, to: 240, note: 'setelah diteruskan' }) +
        p('Pita keempat paling pendek dan paling terlambat. Memperbaiki salah rute mungkin hanya butuh lima belas menit. Hampir seluruh kerugian pagi itu terjadi karena tidak ada yang tahu bahwa lima belas menit tersebut perlu dimulai.') },
      { id: 'tanda', title: 'Tanda kamu sedang melihat jarak yang berarti', body:
        ul('Baris sebelum jarak berasal dari mesin, baris sesudahnya berasal dari manusia.',
          'Kabar pertama datang dari pelanggan, dan bukan dari alat pemantaumu.',
          'Ada orang yang berkata, “Oh, aku sempat lihat itu, kukira biasa.”',
          'Tidak ada yang bisa menceritakan apa yang terjadi di sela itu, dan semua orang menganggapnya tidak penting.') +
        p('Tanda ketiga menunjukkan bahwa jaraknya tidak sepenuhnya kosong. Ada yang melihat, tetapi tidak punya patokan kapan “biasa” berubah menjadi “tidak biasa”.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah jari itu menunjuk', body:
        ol(b('Hentikan pembahasan lain.') + ' Perdebatan soal rute bisa dilanjutkan nanti. Lingkari jaraknya di papan.',
          b('Tulis lamanya.') + ' “155 menit” membuat ruang kosong menjadi benda yang bisa dibicarakan.',
          b('Tanyakan siapa atau apa yang sudah tahu.') + ' Mulai dari mesin: catatan apa yang tersimpan? Lalu manusia: siapa yang sempat melihat sesuatu?',
          b('Cari tempat kabar itu berhenti.') + ' Mungkin tercatat di berkas yang tidak dibaca. Mungkin dikirim ke alamat surel orang yang sudah pindah. Mungkin tidak pernah diminta untuk dikirim.',
          b('Rumuskan satu kalimat harapan.') + ' “Kalau lima pesanan berturut-turut gagal mendapat kurir, orang yang bertugas tahu dalam lima menit.”') +
        p('Kalimat terakhir belum tentu menjadi perbaikan yang dipilih, tetapi sudah cukup jelas untuk ditimbang bersama usul yang lain.') },
      { id: 'undang', title: 'Pastikan orangnya ada di ruangan', body:
        p('Momen ini hanya terjadi kalau orang yang dekat dengan pelanggan ikut diundang. Tim teknis cenderung membaca papan dari sudut sebab: apa yang rusak, di baris mana. Orang layanan membacanya dari sudut waktu: berapa lama orang menunggu.',
          'Kalau rekan itu hadir tetapi diam, jangan menunggu ia berdiri sendiri. Tanyakan langsung, “Dari tempatmu, bagian mana dari papan ini yang terasa paling lama?” Ia mungkin menunjuk tempat yang tidak terpikirkan oleh siapa pun, karena ia yang menghabiskan pagi itu menjawab telepon.') },
      { id: 'hati', title: 'Hati-hati dengan obat yang berlebihan', body:
        p('Setelah melihat jarak sepanjang itu, muncul keinginan memasang alarm untuk segala hal. Tahan. Alarm yang berbunyi dua puluh kali sehari akan dibisukan dalam sepekan, dan kamu kembali ke jarak yang sama, kali ini dengan rasa aman palsu.',
          'Pilih satu tanda yang hampir pasti berarti ada pelanggan yang dirugikan, lalu kirim ke orang yang benar-benar bisa bertindak. Sisanya cukup dicatat.',
          'Tidak semua jarak perlu dipendekkan juga. Kalau yang gagal adalah laporan bulanan yang bisa diulang besok pagi, selisih dua jam tidak merugikan siapa pun. Simpan tenaga untuk jarak yang di ujungnya ada orang menunggu air minum.') }
    ]
  },
  {
    no: 27, kind: 'Konsep', slug: 'w21-27-celah-saat-serah-terima',
    title: 'Masalah Sering Tinggal di Celah Saat Pekerjaan Berpindah',
    excerpt: 'Setiap orang mengerjakan bagiannya dengan benar, tetapi hasilnya tetap rusak. Kenali kenapa perpindahan tangan begitu rapuh, dan cara membuatnya terlihat.',
    tags: ['Kerja Tim', 'Desain Sistem'],
    lead: 'Ada jenis gangguan yang membingungkan. Kamu memeriksa pekerjaan setiap orang dan tidak menemukan yang keliru. Yang belum kamu periksa adalah ruang di antara mereka.',
    sections: [
      { id: 'potong', title: 'Setiap orang memegang satu potong', body:
        p('Satu perubahan perangkat lunak melewati banyak tangan. Ada yang menulis, ada yang menyetujui, ada yang memasang, ada yang menjawab pertanyaan pelanggan. Pembagian ini masuk akal. Tidak ada orang yang sanggup melakukan semuanya dengan baik setiap hari.',
          'Akibatnya, pengetahuan tentang perubahan itu ikut terbagi. Penulis tahu alasannya, tetapi tidak tahu keadaan server. Pemasang tahu server, tetapi tidak tahu asumsi penulis. Petugas layanan tahu apa yang dirasakan pelanggan, dan sering tidak tahu bahwa ada perubahan sama sekali. Masing-masing bisa bekerja dengan sempurna di dalam potongannya, sementara sesuatu jatuh di perbatasan.') },
      { id: 'rapuh', title: 'Kenapa perbatasan begitu rapuh', body:
        p('Pertama, orang tidak tahu apa yang tidak ia sampaikan. Ketika kamu menyerahkan pekerjaan, hal yang paling jelas bagimu justru yang paling mudah lupa disebut. Kedua, penerima jarang bertanya, karena ia tidak tahu ada yang kurang. Dari dalam, serah terima yang bolong terasa sama saja dengan yang lengkap.') +
        table(['Yang terlintas pada pengirim', 'Yang terlintas pada penerima', 'Yang jatuh'],
          ['“Pasti sudah tahu, kan kemarin dibahas”', '“Kalau penting, pasti disebut”', 'Langkah wajib'],
          ['“Sudah kutulis di catatan”', '“Catatannya panjang, intinya sudah paham”', 'Baris terakhir'],
          ['“Bagianku selesai”', '“Aku mulai dari sini”', 'Pekerjaan yang tidak dimiliki siapa pun']) +
        p('Ketiga, tidak ada yang merasa memiliki perbatasan. Kalau atap rumahmu bocor, kamu tahu harus memperbaikinya. Kalau talang di antara dua rumah yang bocor, masing-masing pemilik mengira itu urusan sebelah.') },
      { id: 'pindah', title: 'Coba lihat pindahan rumah', body:
        p('Bayangkan kamu pindah rumah. Kamu mengemas dengan rapi dan menandai satu kardus dengan spidol: “pecah belah”. Tandanya hanya ada di satu sisi. Saat petugas angkut datang, sisi itu menghadap ke dinding, jadi ia menumpuk kardus lain di atasnya seperti biasa. Petugas bongkar menurunkannya tanpa tahu isinya. Ketika kardusnya dibuka di rumah baru, gelasnya sudah pecah.') +
        fig('Tiga orang bekerja benar', 'Yang disorot adalah perpindahan, tempat tandanya berhenti terlihat.',
          row(node('Pengemas', 'memberi tanda di satu sisi'), arr('ditumpuk'), node('Tanda tertutup', 'tidak ada yang melihat', true), arr('dibongkar'), node('Petugas bongkar', 'menurunkan seperti biasa'))) +
        p('Menegur salah satu dari mereka tidak menolong pindahan berikutnya. Menempel tanda di keempat sisi kardus menolong. Perbaikannya murah, dan letaknya persis di titik perpindahan.') },
      { id: 'lihat', title: 'Cara membuat celahnya terlihat', body:
        p('Celah di perbatasan tidak akan muncul kalau kamu mewawancarai orang satu per satu, sebab setiap wawancara menghasilkan cerita yang utuh menurut pemiliknya. Ia muncul ketika cerita-cerita itu disandingkan. Karena itulah menulis urutan kejadian, dari awal sampai gangguan muncul, sebaiknya dilakukan bersama, di permukaan yang sama.',
          'Setelah urutannya ada, tandai setiap baris yang pelakunya berganti. Di setiap tanda, ajukan tiga hal:') +
        ul(b('Apa yang diserahkan?') + ' Barang, kode, atau informasi.',
          b('Apa yang diketahui pengirim tetapi tidak ikut terkirim?') + ' Tanyakan kepada pengirim, sekarang.',
          b('Bagaimana penerima akan tahu kalau ada yang kurang?') + ' Kalau jawabannya “tidak akan tahu”, kamu menemukan celah.') },
      { id: 'patah', title: 'Batas prinsip ini', body:
        p('Tidak setiap gangguan terjadi di perpindahan. Rumus yang salah tetap salah walaupun ditulis dan dipasang oleh orang yang sama. Kalau kamu hanya mencari di perbatasan, kesalahan di dalam satu potongan bisa luput. Mulailah dari urutannya, dan biarkan buktinya yang menunjuk tempat.',
          'Obatnya juga punya efek samping. Reaksi umum terhadap serah terima yang buruk adalah menambah formulir. Formulir panjang diisi asal-asalan dan menambah satu hal lagi yang tidak dibaca. Lebih baik kurangi jumlah perpindahannya, misalnya dengan membiarkan penulis ikut memasang perubahannya sendiri. Kalau perpindahan tidak bisa dihindari, minta penerima mengulang dengan kalimatnya sendiri apa yang ia pahami. Selisih antara dua versi itu akan langsung terdengar.') },
      { id: 'mulai', title: 'Tempat memulai', body:
        p('Pilih satu perpindahan yang terjadi setiap pekan di timmu. Duduklah di sebelah penerima saat pekerjaan itu datang, dan perhatikan pertanyaan apa yang ia tanyakan kepada dirinya sendiri sebelum mulai. Setiap pertanyaan yang ia jawab dengan menebak adalah satu keterangan yang tertinggal di pengirim.',
          'Kamu mungkin hanya menemukan dua atau tiga. Bawa ke pengirimnya, dan minta keduanya sepakat menaruhnya di tempat yang tidak bisa terlewat, seperti tanda di keempat sisi kardus tadi.') }
    ]
  },
  {
    no: 28, kind: 'Mitos', slug: 'w21-28-seharusnya-kan-kelihatan',
    title: 'Mitos: Tandanya Jelas, Seharusnya Sudah Kelihatan',
    excerpt: 'Setelah tahu akhirnya, semua petunjuk tampak terang benderang. Kenali jebakan melihat ke belakang, dan cara menulis kejadian dari mata orang yang mengalaminya.',
    tags: ['Berpikir Jernih', 'Insiden'],
    lead: 'Menonton ulang film misteri membuatmu merasa pintar. Pelakunya jelas sejak adegan pertama. Rapat insiden adalah tontonan ulang yang sering lupa bahwa pemainnya waktu itu belum membaca naskah.',
    sections: [
      { id: 'jelas', title: 'Kenapa “seharusnya” terasa benar', body:
        p('Sebuah kampus memindahkan kelas daringnya ke server baru. Pada hari pertama, video kuliah tidak bisa diputar. Saat catatannya dibuka, ada peringatan yang muncul tiga hari sebelumnya: ruang penyimpanan tersisa sedikit. “Tuh, kan, sudah ada peringatannya. Seharusnya kelihatan.”',
          'Kalimat itu terasa kuat karena buktinya nyata. Peringatannya memang ada, jamnya tercatat, isinya tepat. Yang tidak ikut terbawa ke ruang rapat adalah keadaan di sekelilingnya. Sekarang kamu membaca satu baris yang sudah disorot. Tiga hari lalu, baris itu berada di antara ratusan baris lain.') +
        iceberg('Peringatan tiga hari sebelumnya', 'Yang dilihat rapat, dan yang dilihat petugas pada hari itu.', 'Satu baris: “ruang penyimpanan tersisa sedikit”',
          'Puluhan peringatan lain yang ternyata tidak berarti', 'Peringatan yang sama muncul dan hilang bulan lalu', 'Server lama yang juga sedang dipindahkan', 'Pesan dosen yang tidak bisa masuk kelas') },
      { id: 'harga', title: 'Apa yang rusak oleh kata itu', body:
        p('“Seharusnya” menghentikan penyelidikan, karena ia sudah berisi jawaban: orangnya kurang memperhatikan. Tidak ada lagi alasan untuk bertanya kenapa peringatan penting terlihat sama dengan yang tidak penting.',
          'Ia juga membuat orang yang bertugas hari itu berhenti bercerita. Bagaimana ia membela diri dari sesuatu yang kini memang tampak jelas? Ia sendiri melihatnya sekarang dan merasa bodoh. Padahal keterangannya paling kamu perlukan: apa yang memenuhi layarnya, apa yang ia dahulukan, dan kenapa.',
          'Kerugian terbesarnya berada di masa depan. Kalau rapat menyimpulkan bahwa tandanya sudah jelas, tidak ada yang akan membuat tanda itu lebih jelas.') },
      { id: 'ganti', title: 'Tulis dari mata orang yang ada di sana', body:
        p('Setiap kali kata “seharusnya” muncul, hapus dan ganti dengan dua keterangan: apa yang terlihat di layarnya pada menit itu, dan kenapa langkahnya masuk akal baginya.') +
        vs('Menulis ulang satu baris', 'Dari kursi hari ini', 'Dari kursi hari itu',
          ['“Seharusnya peringatan ditindaklanjuti”', '“Ada 60 peringatan pagi itu. Yang ini tidak ditandai berbeda.”'],
          ['“Harusnya sadar videonya besar”', '“Yang disalin berkas materi. Ukuran video tidak tertulis di rencana.”'],
          ['“Mestinya bertanya dulu”', '“Orang yang tahu sedang cuti, dan jadwal pindah tidak bisa mundur.”']) +
        p('Angka di tabel itu contoh. Yang penting perubahannya: setiap kalimat di kolom kanan menunjuk sesuatu yang bisa diperbaiki. Tanda yang dibedakan. Rencana yang memuat ukuran. Orang kedua yang tahu.') },
      { id: 'uji', title: 'Cara menguji dirimu sendiri', body:
        p('Sulit melupakan sesuatu yang sudah kamu tahu. Coba tiga cara kecil ini supaya kamu lebih adil.') +
        ol('Buka catatan sistem hari itu tanpa penyaring. Gulir beberapa menit dan rasakan ramainya.',
          'Tunjukkan catatan itu kepada rekan yang tidak tahu ceritanya, lalu minta ia menunjuk baris yang berbahaya. Lihat apa yang ia pilih.',
          'Buka catatan hari ini. Mana di antara barisnya yang akan disebut “jelas” kalau besok ada gangguan? Kalau kamu tidak bisa menjawab, kamu sedang duduk di kursi yang sama dengan petugas itu.') +
        p('Cara ketiga biasanya paling ampuh. Ia memindahkan pertanyaan dari “kenapa dia tidak melihat” menjadi “apa yang sedang tidak kita lihat sekarang”.') },
      { id: 'benar', title: 'Kapan tandanya memang jelas', body:
        p('Kadang peringatannya sungguh terang: berwarna merah, dikirim ke orang yang tepat, dengan petunjuk yang sudah disepakati, dan tetap dilewati. Dalam keadaan seperti itu kamu boleh bertanya lebih jauh, dan pertanyaannya masih sama. Apa yang membuat orang yang wajar melewati tanda seterang ini? Mungkin tanda itu sudah terlalu sering bohong. Mungkin ia sendirian menjaga empat sistem.',
          'Kalau setelah ditelusuri memang ada kelalaian yang berulang, bicarakan berdua di waktu lain.',
          'Kata “seharusnya” juga tetap punya tempat yang sah, yaitu ketika kalian merancang masa depan. “Peringatan ruang penyimpanan seharusnya sampai ke orang yang memimpin pemindahan” adalah kalimat yang bagus. Letakkan ia di bagian rencana, dan jauhkan dari bagian yang menceritakan hari itu.') }
    ]
  },
  {
    no: 29, kind: 'Praktik', slug: 'w21-29-urutan-kejadian-satu-jam',
    title: 'Menulis Urutan Kejadian dalam Satu Jam, Langkah demi Langkah',
    excerpt: 'Panduan lengkap dengan pembagian menit dan contoh terisi: dari mengumpulkan jam, menandai jarak kosong, sampai menemukan siapa yang sudah tahu lebih dulu.',
    tags: ['Dokumentasi', 'Insiden'],
    lead: 'Satu jam cukup, asalkan kamu datang dengan bahan. Yang membuat kegiatan ini molor biasanya perdebatan tentang jam berapa sesuatu terjadi, dan perdebatan itu bisa dicegah sejak pagi.',
    sections: [
      { id: 'kasus', title: 'Kejadian yang kita susun', body:
        p('Sebuah situs donasi menampilkan total yang salah untuk satu penggalangan dana. Donatur melihat angka turun tiba-tiba dan mengira uangnya hilang. Dananya aman, hanya hitungannya yang keliru, tetapi kepercayaan sudah telanjur goyah. Yang terlibat empat orang: pembuat perubahan, pemasang, pengelola media sosial, dan petugas yang menghubungi pihak yayasan.') },
      { id: 'siap', title: 'Sebelum jamnya mulai: kumpulkan bukti waktu', body:
        p('Ingatan manusia bagus untuk alasan dan buruk untuk jam. Hampir semua orang akan memendekkan waktu yang sibuk dan memanjangkan waktu yang tegang. Jadi ambil jam dari tempat yang tidak bisa lupa:') +
        ul('Riwayat perubahan kode dan catatan pemasangan.',
          'Catatan server, terutama kesalahan pertama yang muncul.',
          'Percakapan grup dan pesan pelanggan, lengkap dengan jam kirimnya.',
          'Riwayat panggilan telepon dan tangkapan layar.') +
        p('Periksa zona waktunya. Banyak server mencatat dalam UTC, tujuh jam di belakang WIB. Tim yang lupa soal ini bisa menghabiskan setengah rapat bertanya kenapa kesalahan muncul sebelum perubahannya dipasang. Ubah semuanya ke satu zona dan tulis zona itu di judul.') },
      { id: 'jam', title: 'Pembagian satu jam', body:
        story('Dari papan kosong ke jarak kosong', 'Pembagiannya boleh digeser. Jangan menukar urutannya.',
          { at: 'Menit 0', title: 'Tulis aturannya', text: 'Kejadian dan apa yang diketahui orang. Tanpa kata “seharusnya”.' },
          { at: 'Menit 5', title: 'Mulai dari hulu', text: 'Mundur beberapa hari, saat perubahan dibuat.' },
          { at: 'Menit 15', title: 'Isi dengan bukti', text: 'Tempel jam dari catatan dan pesan.' },
          { at: 'Menit 30', title: 'Tambahkan mata orang', text: 'Di tiap baris: apa yang terlihat saat itu?', mood: 'up' },
          { at: 'Menit 45', title: 'Tandai jarak panjang', text: 'Lingkari, tulis lamanya.', tag: 'inti latihan', mood: 'up' },
          { at: 'Menit 50', title: 'Tanya tiap jarak', text: 'Siapa atau apa yang sudah tahu?' },
          { at: 'Menit 60', title: 'Berhenti', text: 'Usul perbaikan dibahas terpisah.' }) +
        p('Mulai dari hulu adalah langkah yang paling sering dilompati. Orang ingin langsung ke momen seru ketika angka turun. Padahal keputusan yang menjelaskan momen itu dibuat berhari-hari sebelumnya, dengan tenang, oleh orang yang sedang tidak panik.') },
      { id: 'isi', title: 'Papan yang sudah terisi', body:
        table(['Waktu (WIB)', 'Kejadian', 'Yang diketahui saat itu'],
          ['Senin', 'Hitungan total diganti agar mengabaikan donasi uji coba', 'Donasi uji ditandai “test”'],
          ['Rabu 10.05', 'Versi baru dipasang', 'Semua pemeriksaan hijau'],
          ['Rabu 10.07', 'Total satu kampanye turun', 'Tidak ada yang diberi tahu'],
          ['Rabu 11.20', 'Komentar pertama di media sosial', 'Dikira salah lihat'],
          ['Rabu 12.40', 'Yayasan menelepon', 'Petugas belum tahu ada versi baru'],
          ['Rabu 12.55', 'Versi lama dikembalikan', 'Penyebab belum pasti']) +
        p('Ada dua jarak besar. Dari 10.07 ke 11.20, hanya sistem yang tahu. Dari 11.20 ke 12.40, pengelola media sosial sudah melihat, tetapi tidak punya jalur untuk bertanya kepada tim teknis. Jarak kedua tidak akan pernah terlihat dari catatan server saja. Penyebab teknisnya sendiri ternyata sederhana: nama kampanyenya mengandung kata “test”.') },
      { id: 'cek', title: 'Periksa sebelum disimpan', body:
        checks('Urutan ini layak dibagikan kalau...',
          'Dimulai sebelum gangguan terasa.',
          'Setiap jam berasal dari catatan, atau diberi tanda “perkiraan”.',
          'Zona waktunya ditulis.',
          'Setiap baris penting memuat apa yang diketahui orang saat itu.',
          'Tidak ada kata “seharusnya”, “ceroboh”, atau “lupa” tanpa penjelasan keadaannya.',
          'Jarak yang panjang sudah ditandai dan ditanya.',
          'Semua yang terlibat sudah membaca dan membetulkan bagiannya.') },
      { id: 'sulit', title: 'Kalau ada yang tidak cocok', body:
        p('Kadang dua orang ingat urutan yang berbeda dan tidak ada catatan untuk memutuskannya. Tulis keduanya, beri tanda tanya, lalu lanjutkan. Mendamaikan ingatan di tengah rapat menghabiskan waktu dan jarang mengubah hasil.',
          'Kalau kamu menyusunnya sendirian karena tim tersebar, kirim rancangan dengan kalimat pembuka: “Ini dari catatan sistem. Tolong tambahkan apa yang kalian lihat.” Orang lebih mudah membetulkan daripada mengisi halaman kosong.',
          'Dan patuhi menit ke-60. Kalau pembahasan solusi dibiarkan masuk, urutan kejadian akan berhenti diperbaiki, sebab semua orang mulai membela usulnya masing-masing.') }
    ]
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w21-30-ternyata-waktu-itu-kamu',
    title: '“Oh, Ternyata Waktu Itu Kamu Sedang Mengerjakan Itu”',
    excerpt: 'Satu keterangan yang datang belakangan bisa mengubah seluruh cerita. Lewat beberapa pertanyaan, cari tahu potongan siapa yang paling sering terlambat sampai.',
    tags: ['Refleksi', 'Kerja Tim'],
    lead: 'Ada kalimat yang selalu diucapkan dengan nada pelan setelah sebuah gangguan selesai dibahas. Kalimat itu dimulai dengan “oh, ternyata”. Di belakangnya tersimpan peta tentang siapa yang tidak saling mendengar.',
    sections: [
      { id: 'ingat', title: 'Kumpulkan “ternyata” milikmu', body:
        p('Ingat satu kejadian yang pemahamanmu berubah setelah mendengar cerita orang lain. Kamu mengira rekanmu mengabaikan pesanmu, ternyata ia sedang di jalan membawa anaknya ke dokter. Kamu mengira gudang lambat, ternyata listriknya padam sejak subuh. Kamu mengira pelanggan rewel, ternyata ia sudah menelepon empat kali.',
          'Tulis dalam dua baris: apa yang kamu kira, dan apa yang ternyata. Kalau bisa, kumpulkan tiga. Satu “ternyata” adalah kebetulan. Tiga mulai membentuk pola.') +
        vs('Contoh catatan', 'Yang kukira', 'Ternyata',
          ['Tim gudang malas membalas', 'Grup pesannya sudah pindah, aku tidak diundang'],
          ['Perubahan itu tiba-tiba', 'Sudah diumumkan di rapat yang tidak kuhadiri'],
          ['Dia tidak peduli', 'Dia menunggu jawaban dariku']) },
      { id: 'tanya', title: 'Pertanyaan yang membuka polanya', body:
        ol(b('Siapa yang membawa potongan itu?') + ' Kalau peran yang sama terus muncul, misalnya petugas lapangan, orang itu perlu diajak bicara lebih awal.',
          b('Berapa lama potongan itu sudah ada sebelum sampai kepadamu?') + ' Beberapa menit itu wajar. Beberapa pekan berarti tidak ada jalurnya.',
          b('Bagaimana akhirnya kamu tahu?') + ' Dari pertanyaan, dari dokumen, atau dari obrolan kebetulan di parkiran? Tim yang mengandalkan parkiran akan kehilangan banyak hal ketika orang bekerja dari rumah.',
          b('Cerita apa yang sempat kamu karang untuk mengisi kekosongan?') + ' Biasanya karangan itu tentang sifat orang. Kita jarang mengisi kekosongan dengan dugaan baik.') +
        p('Pertanyaan keempat paling tidak enak, dan paling berguna. Ia menunjukkan bahwa jarak informasi berubah menjadi prasangka dengan sangat cepat, sering hanya dalam beberapa jam.') },
      { id: 'arti', title: 'Apa kata jawabanmu', body:
        p('Kalau “ternyata”-mu kebanyakan soal ' + b('apa yang sedang dikerjakan orang') + ', timmu kekurangan cara ringan untuk saling melihat pekerjaan. Satu papan sederhana atau kabar singkat setiap pagi mungkin sudah menutupnya.',
          'Kalau kebanyakan soal ' + b('alasan di balik keputusan') + ', keputusan disampaikan tanpa latar belakang. Biasakan menambah satu kalimat yang diawali “karena” setiap kali mengumumkan sesuatu.',
          'Kalau kebanyakan soal ' + b('keadaan pribadi') + ', berhati-hatilah. Orang tidak berutang cerita itu kepadamu. Yang bisa kamu ubah adalah dugaan pertamamu. Pesan yang tidak dibalas cukup dibaca sebagai pesan yang tidak dibalas, sampai ada keterangan lain.') },
      { id: 'harga', title: 'Hitung yang sudah kamu bayar', body:
        p('Lihat lagi satu kejadian dan bayangkan potongannya sampai sehari lebih cepat.') +
        receipt('Nota satu potongan yang terlambat', 'Isi dengan kejadianmu sendiri. Contoh ini tentang grup pesan yang berpindah.', 'Dua hari dan sedikit rasa kesal',
          ['Pesanan salah kirim', 'satu truk kembali'],
          ['Pekerjaan diulang', 'setengah hari'],
          ['Prasangka ke tim gudang', 'dua hari'],
          ['Undangan ke grup baru', 'sepuluh detik']) +
        p('Baris terakhir selalu paling murah. Di situlah letak ironinya, dan juga harapannya.') },
      { id: 'balik', title: 'Mungkin kamu juga pemegang potongan', body:
        p('Sekarang tukar posisinya. Adakah orang yang mungkin sedang mengarang cerita tentangmu karena kamu belum memberi kabar? Pekerjaan yang kamu tunda dengan alasan bagus, permintaan yang kamu tolak dalam hati, atau perubahan yang sudah kamu mulai tetapi belum kamu umumkan.',
          'Pilih satu dan kirim kabarnya hari ini:') +
        quote('“Biar tidak menebak-nebak: laporanmu belum kusentuh karena aku masih menunggu data cabang. Perkiraanku Kamis. Kalau itu terlambat buatmu, bilang ya.”') +
        p('Pesan ini memakan waktu kurang dari semenit. Bagi penerimanya, ia menghapus beberapa kemungkinan cerita yang semuanya tidak menyenangkan.') },
      { id: 'lanjut', title: 'Jadikan pertanyaan tetap', body:
        p('Kamu bisa membawa hasil refleksi ini ke pertemuan tim berikutnya, tanpa membahas masa lalu. Cukup tambahkan satu pertanyaan di akhir: “Ada yang sedang mengerjakan sesuatu yang mungkin belum diketahui orang lain di sini?”',
          'Awalnya mungkin tidak ada jawaban. Coba beri contoh dari dirimu sendiri. Setelah beberapa pertemuan, orang mulai menyebut hal-hal kecil, dan sesekali akan ada yang menoleh cepat dan berkata, “Tunggu, itu menyentuh pekerjaanku.” Kalimat itu adalah “oh, ternyata” yang datang tepat waktu.') }
    ]
  }
];
