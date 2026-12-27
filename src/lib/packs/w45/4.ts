import { p, ul, ol, b, c, pre, table, vs, checks, story, chat, iceberg, dots, cycle, anatomy, quote, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w45-19-membaca-kode-sendiri-setahun-lalu',
    title: 'Membaca Kodemu Sendiri dari Setahun Lalu',
    excerpt: 'Kamu bisa menilai kode lamamu dengan tajam tanpa merasa sakit hati. Jarak itulah yang ingin dipinjam untuk membaca kode yang kamu tulis kemarin.',
    tags: ['Code review', 'Belajar'],
    lead: 'Ada satu penulis kode yang bisa kamu kritik sekeras apa pun tanpa membuat siapa pun tersinggung. Kamu mengenalnya dengan baik, hanya sudah setahun tidak bertemu.',
    sections: [
      { id: 'temuan', title: 'Pertemuan yang tidak direncanakan', body:
        p('Kamu sedang memperbaiki layar riwayat tagihan di aplikasi pengelola kos. Di tengah jalan kamu menemukan sebuah fungsi yang membuat dahimu berkerut. Ada variabel bernama ' + c('data2') + '. Ada tiga pemeriksaan bertumpuk yang menanyakan hal yang sama. Ada satu komentar: “sementara”, tanpa tanggal.',
          'Kamu langsung melihat masalahnya. Dua dari tiga pemeriksaan itu bisa dibuang. Namanya seharusnya ' + c('tagihanBelumLunas') + '. Kata “sementara” perlu keterangan sampai kapan. Penilaianmu cepat, jelas, dan cukup keras.',
          'Lalu kamu mencari tahu penulisnya, dan yang muncul namamu sendiri. Anehnya, tidak ada yang sakit. Kamu tertawa, menggeleng, lalu membetulkannya.') },
      { id: 'mengapa', title: 'Mengapa kritik yang ini tidak menyakitkan', body:
        p('Padahal isinya sama dengan yang bisa ditulis rekan mana pun: namanya buruk, logikanya mubazir, komentarnya tidak berguna. Kalau kalimat itu datang tadi pagi untuk kode kemarin, harimu mungkin sudah berantakan.',
          'Perbedaannya terletak pada cara kamu memandang penulisnya. Kamu tahu ia sedang belajar. Kamu ingat tenggatnya. Kamu tahu pasti bahwa setelah menulis itu ia masih berkembang, karena kamu adalah buktinya. Dari satu fungsi yang buruk, kamu sama sekali tidak menyimpulkan bahwa ia tidak mampu.') +
        vs('Kritik yang sama, dua jarak', 'Kode kemarin', 'Kode setahun lalu',
          ['“Namanya buruk” terasa menusuk', '“Namanya buruk” terasa lucu'],
          ['Kamu ingat usahanya', 'Kamu melihat hasilnya'],
          ['Kekurangan mengancam', 'Kekurangan menunjukkan kemajuan'],
          ['Ingin membela', 'Ingin membetulkan']) +
        p('Kolom kanan memperlihatkan bahwa kamu sudah bisa melakukannya. Kemampuan memisahkan hasil dari pembuatnya sudah ada di tanganmu. Selama ini ia hanya bekerja kalau dibantu waktu.') },
      { id: 'catatan', title: 'Kode minggu lalu juga sebuah catatan', body:
        p('Kode setahun lalu mencatat apa yang kamu ketahui saat itu. Kode minggu lalu mencatat apa yang kamu ketahui minggu lalu. Jaraknya lebih pendek, tetapi jenisnya sama. Sejak menulisnya kamu sudah tidur beberapa malam, membicarakan beberapa hal, dan mungkin membaca satu komentar yang mengganggu.',
          'Dilihat begitu, komentar rekan hanyalah cara mempercepat waktu. Tanpa komentar itu, kamu akan menemukan kekurangannya sendiri tahun depan, sambil berkerut dan tertawa. Dengan komentar itu, kamu melihatnya sekarang, saat memperbaikinya masih murah.') },
      { id: 'pinjam', title: 'Meminjam jarak tanpa menunggu setahun', body:
        p('Ada beberapa cara membuat kode baru terasa sedikit asing:') +
        ul(b('Ganti tempat membacanya.') + ' Buka lewat halaman perubahan di peramban, bukan di editor tempat kamu menulisnya. Susunan dan warnanya berbeda, jadi matamu berhenti di tempat lain.',
          b('Ganti urutannya.') + ' Mulai dari berkas terakhir, atau dari pengujiannya.',
          b('Ganti penulisnya.') + ' Bayangkan kode ini dikirim rekan baru. Komentar apa yang akan kamu tulis, dan senada apa?',
          b('Ganti hari membacanya.') + ' Satu malam sering cukup untuk melupakan sebagian alasan yang tadinya terasa jelas.') +
        p('Cara ketiga biasanya paling ampuh. Begitu kamu menulis “ini maksudnya tagihan yang sudah jatuh tempo atau semua?” untuk rekan khayalan itu, kamu tahu pemeriksa sungguhan akan menanyakan hal yang sama.') },
      { id: 'temukan', title: 'Yang terlihat setelah ada jarak', body:
        p('Kembali ke kode yang sedang kamu kerjakan minggu berjalan, misalnya fungsi pengingat jatuh tempo. Dibaca seperti milik orang lain, baris yang kemarin tampak wajar mulai memunculkan pertanyaan. Pengingat dikirim setiap tanggal 31. Bagaimana dengan bulan yang hanya sampai 30, atau bulan Februari?',
          'Pertanyaan itu sebenarnya tersedia sejak awal. Kemarin kamu sibuk memastikan pengingatnya terkirim, sehingga tidak ada ruang untuk menanyakan kapan ia tidak terkirim. Jarak memberi ruang itu, dan sering kali di sanalah kamu akhirnya mengerti maksud komentar pendek yang tadi pagi membuatmu kesal.') },
      { id: 'batas', title: 'Jangan berlebihan ke dua arah', body:
        p('Membaca kode lama bisa berubah menjadi hobi menghukum diri. Kalau kamu mendapati dirimu mengumpulkan bukti bahwa dulu kamu payah, tutup berkasnya. Tujuannya melihat kode dengan tenang, dan orang yang sedang menghukum tidak sedang tenang.',
          'Di arah lain, jangan menulis ulang semua yang terlihat jelek. Kode lama yang bekerja, jarang disentuh, dan tidak membingungkan siapa pun boleh dibiarkan. Rapikan bagian yang memang sedang kamu lewati.',
          'Setahun lagi kamu mungkin membuka kode hari ini dan berkerut lagi. Anggap saja itu janji temu. Kalau saat itu tidak ada yang membuatmu berkerut sama sekali, barulah ada alasan untuk sedikit khawatir.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w45-20-siapa-yang-menulis-begini',
    title: '“Siapa yang Menulis Begini?” Lalu Namamu Muncul',
    excerpt: 'Kamu menggerutu pada kode berantakan, menjalankan git blame, dan menemukan namamu sendiri. Beberapa detik setelahnya bisa jadi pelajaran yang mahal harganya.',
    tags: ['Git', 'Code review'],
    lead: 'Kamu sudah menyiapkan nada bicara untuk menegur penulisnya. Satu perintah kemudian, kamu sadar bahwa orangnya sedang duduk di kursimu.',
    sections: [
      { id: 'momen', title: 'Gerutuan sebelum Enter', body:
        p('Pembaruan aplikasi bank sampah di kelurahan seharusnya sederhana: menambah satu jenis plastik. Lalu kamu masuk ke fungsi penimbangan. Variabelnya bernama ' + c('tmp3') + '. Ada angka 0.85 yang muncul tiga kali tanpa penjelasan. Ada kondisi yang tidak akan pernah terpenuhi.',
          '“Siapa sih yang menulis begini,” gumammu. Kamu mengetik:') +
        pre('git blame -L 40,60 timbang.js') +
        p('Perintah itu menampilkan siapa yang terakhir mengubah setiap baris dari baris 40 sampai 60, beserta tanggalnya. Kamu menekan Enter dengan sedikit rasa puas, seperti petugas yang akan menemukan pelakunya. Namamu berderet dua puluh satu kali.') },
      { id: 'terjadi', title: 'Yang terjadi dalam lima detik', body:
        p('Detik pertama kamu tidak percaya. Detik berikutnya kamu mengecek tanggalnya. Lalu nada di kepalamu berubah dengan cepat. Tadi penulisnya “asal-asalan”. Sekarang ia “dikejar tenggat, dan aturan harganya waktu itu masih berubah-ubah”.') +
        table(['Sebelum tahu penulisnya', 'Sesudah tahu itu kamu'],
          ['Asal-asalan', 'Waktu itu buru-buru'],
          ['Tidak paham', 'Aturannya belum jelas'],
          ['Malas memberi nama', 'Rencananya mau dirapikan'],
          ['Harus ditegur', 'Ya sudah, sini kubetulkan']) +
        p('Kodenya tidak berubah satu huruf pun. Yang berubah adalah banyaknya konteks yang kamu berikan kepada penulisnya. Kepada diri sendiri kamu langsung menghadirkan keadaan. Kepada orang tak dikenal kamu langsung menghadirkan sifat.',
          'Lima detik ini berharga karena jarang ada kesempatan melihat dua penilaianmu terhadap benda yang sama secara berurutan. Selisih keduanya menunjukkan seberapa banyak kemurahan hati yang biasanya tidak kamu berikan kepada rekan.') },
      { id: 'tanda', title: 'Tanda kamu sedang mencari pelaku', body:
        ul('Kamu ingin tahu siapa penulisnya sebelum tahu apa yang dilakukan kodenya.',
          'Kamu memanggil rekan di sebelah untuk ikut melihat, dengan nada yang agak terlalu gembira.',
          'Kamu sudah menyusun kalimat teguran, sedangkan perbaikannya belum terpikir.',
          'Kamu kecewa ketika penulisnya sudah lama pindah kerja.') +
        p('Mencari nama tidak selalu buruk. Penulis baris itu mungkin satu-satunya yang ingat dari mana angka 0.85 berasal. Yang membedakan adalah pertanyaan yang kamu bawa: “siapa yang salah?” atau “siapa yang tahu?”.') },
      { id: 'sepuluh', title: 'Sepuluh menit sesudahnya', body:
        ol(b('Tertawalah kalau memang lucu.') + ' Ini salah satu sedikit kesalahan yang korbannya hanya kamu.',
          b('Cari konteksnya.') + ' Ambil kode perubahan dari hasil blame, lalu jalankan ' + c('git show') + ' dengan kode itu. Pesan perubahannya mungkin menjelaskan bahwa 0.85 adalah potongan untuk plastik basah.',
          b('Tulis penjelasan yang tadi kamu cari.') + ' Beri angka itu nama, misalnya ' + c('POTONGAN_PLASTIK_BASAH') + '. Orang berikutnya tidak perlu mengulang pencarianmu.',
          b('Rapikan sebatas yang kamu sentuh.') + ' Kondisi yang mustahil bisa dibuang setelah kamu yakin tidak ada yang bergantung padanya. Sisanya catat.',
          b('Kirim perapian terpisah dari penambahan jenis plastik.') + ' Pemeriksa jadi tahu mana yang mengubah perilaku.') +
        p('Kalau pesan perubahan setahun lalu itu hanya berbunyi “fix”, terima saja sebagai kartu pos dari masa lalu. Lalu tulislah pesan yang lebih baik hari ini, sebab kemungkinan besar pembacanya kamu juga.') },
      { id: 'lain', title: 'Kalau yang muncul nama orang lain', body:
        p('Pakai kemurahan hati yang sama. Sebelum mengirim apa pun, isi kolom kanan tabel tadi untuknya: mungkin waktu itu buru-buru, mungkin aturannya belum jelas. Kamu tidak harus yakin itu benar. Cukup akui bahwa kamu belum tahu.') +
        chat('Bertanya tanpa menuduh', 'Pertanyaannya mencari pengetahuan, dan penulisnya punya alasan untuk senang menjawab.',
          { who: 'Kamu', text: 'Aku lagi di fungsi timbang. Angka 0.85 ini dari mana ya? Mau kuberi nama.', me: true },
          { who: 'Rekan', text: 'Potongan plastik basah, dari petugasnya. Maaf ya, dulu lupa kutulis.' },
          { who: 'Kamu', text: 'Sip, kutulis sekarang. Makasih!', me: true }) +
        p('Ingat juga bahwa blame bisa menyesatkan. Ia menunjukkan pengubah terakhir, sehingga orang yang hanya merapikan spasi bisa tampil sebagai penulis. Opsi ' + c('-w') + ' membuatnya mengabaikan perubahan spasi. Sebelum bertanya kepada seseorang, pastikan ia memang mengubah isinya.',
          'Dan kalau gerutuan itu muncul lagi di lain hari, tahan sebentar sebelum menekan Enter. Tanyakan pada dirimu: kalau yang keluar nanti namaku, kalimat mana yang ingin kutarik kembali?') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w45-21-kode-mencatat-pengetahuan-hari-itu',
    title: 'Kode Mencatat Apa yang Kamu Tahu Hari Itu',
    excerpt: 'Melihat kode sebagai catatan pengetahuan mengubah arti kritik: ada hal baru yang belum tercatat. Kenapa cara pandang ini kuat, dan di mana batasnya.',
    tags: ['Belajar', 'Cara berpikir'],
    lead: 'Peta lama tidak malu karena belum memuat jalan tol. Ia digambar sebelum jalannya ada, dan siapa pun yang memakainya hanya perlu tahu tahun pembuatannya.',
    sections: [
      { id: 'peta', title: 'Kode seperti peta, bertanggal', body:
        p('Kita sering memperlakukan kode seperti ijazah: bukti kemampuan yang berlaku selamanya. Kalau ada cacatnya, seluruh kemampuan ikut diragukan. Cara pandang lain lebih cocok dengan kenyataan. Kode adalah ' + b('catatan pengetahuan pada satu tanggal') + '.',
          'Saat menulis fungsi tarif angkutan, kamu menuangkan apa yang kamu tahu hari itu: rutenya, aturan pelajar, cara bahasa pemrogramannya bekerja, dan kebiasaan timmu. Semua yang belum kamu ketahui otomatis tidak ikut tertulis. Tidak ada tanda kosong di tempatnya, karena kamu bahkan tidak tahu bahwa ada yang kurang.') },
      { id: 'lapisan', title: 'Apa saja yang ikut tercatat', body:
        anatomy('Membaca satu baris sebagai catatan', 'Baris contoh dari aplikasi tarif angkutan. Setiap potongan menyimpan pengetahuan yang berbeda.',
          ['if (umur < 12)'.replace('<', '&lt;'), 'Pengetahuan tentang aturan: waktu itu potongan anak berlaku di bawah 12 tahun.'],
          ['tarif * 0.5', 'Pengetahuan tentang angka: setengah harga, tanpa pembulatan.'],
          ['// sementara', 'Pengetahuan tentang diri sendiri: penulisnya sadar ada yang belum selesai.']) +
        p('Dari satu baris itu kamu bisa menebak keadaan penulisnya dengan cukup baik. Ia tahu aturan usia, belum bertemu masalah pembulatan, dan berniat kembali. Tidak ada satu pun yang menyatakan ia pintar atau bodoh. Yang terlihat hanyalah apa yang sudah dan belum ia temui.') },
      { id: 'kritik', title: 'Kritik sebagai tambahan catatan', body:
        p('Dengan cara pandang ini, arti sebuah komentar ikut berubah. “Tarif anak jadi Rp3.750, penumpang tidak punya uang receh begitu” memberi tahu bahwa ada pengetahuan yang belum masuk: di lapangan, tarif harus dibulatkan. Kemarin kamu tidak tahu, sekarang kamu tahu, dan catatannya bertambah satu.',
          'Bandingkan dengan cara pandang ijazah. Komentar yang sama akan terbaca sebagai pengurangan nilai. Reaksi yang wajar terhadap pengurangan adalah mempertahankan diri, sedangkan reaksi yang wajar terhadap tambahan adalah mencatat.') +
        cycle('Perjalanan satu pengetahuan', 'Kode, pemakaian, dan komentar saling memperbarui. Tidak ada putaran yang menghasilkan catatan terakhir.', 'Catatan',
          ['Tulis', 'yang diketahui hari ini'],
          ['Pakai', 'di keadaan nyata'],
          ['Temukan', 'hal yang belum tercatat'],
          ['Perbarui', 'kode dan alasannya']) },
      { id: 'mengapa', title: 'Mengapa prinsip ini kokoh', body:
        p('Ada alasan praktis di baliknya. Perangkat lunak hidup di dunia yang berubah. Aturan usia diganti, tarif naik, cara membayar bertambah. Bahkan kode yang ditulis dengan pengetahuan sempurna pada tanggal itu akan ketinggalan beberapa bulan kemudian. Kode yang tidak pernah perlu diubah biasanya adalah kode yang tidak lagi dipakai.',
          'Pengetahuanmu juga tidak bisa dipercepat dengan rasa malu. Kamu baru tahu soal uang receh setelah ada yang naik angkutan dan mengalaminya. Menyalahkan diri karena tidak mencatat hal yang belum pernah kamu temui sama anehnya dengan memarahi peta lama tadi.') },
      { id: 'pakai', title: 'Membuat catatannya mudah diperbarui', body:
        p('Kalau kode adalah catatan, rawatlah seperti catatan yang baik:') +
        ul(b('Beri alasan di tempat yang tidak jelas.') + ' “Dibulatkan ke Rp500 karena kondektur jarang punya receh” akan menolong pembaca lain, termasuk dirimu.',
          b('Beri tanggal atau syarat pada yang sementara.') + ' “Sementara, sampai aturan pelajar disahkan” bisa dicek. “Sementara” saja tidak bisa.',
          b('Simpan pengetahuan dari komentar.') + ' Tambahkan kasus Rp3.750 ke pengujian. Pengetahuan yang hanya hidup di percakapan akan hilang bersama percakapannya.') +
        p('Kebiasaan ini juga membuat kritik berikutnya lebih tepat sasaran. Pemeriksa bisa membantah alasannya, alih-alih menebak apakah kamu punya alasan.') },
      { id: 'lain', title: 'Berlaku untuk catatan lain juga', body:
        p('Buku resep keluarga penuh dengan coretan: garamnya dikurangi, apinya dikecilkan, santannya ditambah belakangan. Tidak ada yang menganggap resep pertamanya memalukan. Orang justru menyukai buku itu karena coretannya memperlihatkan bagaimana masakannya menjadi enak.') },
      { id: 'batas', title: 'Di mana cara pandang ini berhenti', body:
        p('“Waktu itu aku belum tahu” adalah penjelasan yang jujur untuk hal yang memang belum pernah kamu temui. Kalimat itu menjadi alasan yang lemah kalau pengetahuannya sudah tersedia dan kamu memilih tidak melihat: ada di dokumen, sudah disebut di komentar sebelumnya, atau sudah pernah merugikan penumpang.',
          'Untuk urusan yang bisa mencelakakan, seperti data pribadi, uang, atau keselamatan, mencari tahu lebih dulu adalah bagian dari tugas. “Baru belajar” tidak mengembalikan saldo orang.',
          'Di luar itu, coba perlakukan setiap berkas seperti peta tadi. Lihat tanggalnya, hargai apa yang sudah tergambar, lalu tambahkan jalan yang baru kamu temukan.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w45-22-kode-lama-jelek-berarti-payah',
    title: '“Kode Lamaku Jelek, Berarti Dulu Aku Payah”',
    excerpt: 'Meringis melihat kode lama sering dibaca sebagai bukti kekurangan. Padahal yang berubah adalah matamu, dan keadaan waktu itu jarang ikut tersimpan.',
    tags: ['Belajar', 'Cara berpikir'],
    lead: 'Foto masa sekolah membuatmu tertawa melihat potongan rambutnya. Kamu tidak lantas menyimpulkan bahwa anak di foto itu gagal menjadi manusia.',
    sections: [
      { id: 'rasa', title: 'Dari mana datangnya kesimpulan itu', body:
        p('Kamu membuka proyek lama, sebuah aplikasi antrean puskesmas yang dulu kamu banggakan. Dalam lima detik kamu melihat fungsi sepanjang tiga ratus baris, kata sandi basis data yang tertulis di kode, dan variabel bernama ' + c('x') + '. Perutmu mengencang. “Dulu aku separah ini?”',
          'Kesimpulannya terasa logis. Kodenya jelek, kamu yang menulis, berarti kamu yang jelek. Ditambah lagi, kamu melihatnya dengan standar hari ini, dan standar hari ini terasa seperti standar yang sudah ada sejak dulu. Kamu lupa bahwa ada masa ketika kata “fungsi” saja masih membingungkan.') },
      { id: 'mata', title: 'Yang berubah adalah matamu', body:
        p('Coba perhatikan kecepatannya. Lima detik untuk menemukan tiga masalah. Dulu kamu menatap layar yang sama selama berminggu-minggu tanpa melihat satu pun. Kode itu tidak memburuk selama disimpan. Penglihatanmu yang bertambah tajam.',
          'Meringis adalah tanda bahwa ada jarak antara kemampuanmu dulu dan sekarang. Orang yang tidak berkembang akan membuka kode lamanya dan berkata, “Bagus juga.”') +
        dots('Yang kamu lihat di berkas yang sama', 'Gambaran penglihatan penulis yang sama, dulu dan sekarang, tanpa pengukuran.',
          ['Dulu: jalan atau tidak', 4, 'Perhatian utamamu waktu itu.'],
          ['Dulu: mudah dibaca', 1, 'Belum pernah kembali ke kode lama.'],
          ['Sekarang: mudah dibaca', 5, 'Terlihat dalam beberapa detik.'],
          ['Sekarang: aman', 4, 'Kata sandi di kode langsung mengganggu.']) },
      { id: 'hilang', title: 'Yang tidak ikut tersimpan', body:
        p('Kode menyimpan hasil dan jarang menyimpan keadaannya. Fungsi tiga ratus baris itu tidak menceritakan bahwa permintaannya berubah empat kali, bahwa petugasnya butuh sistem itu hari Senin, atau bahwa kamu satu-satunya orang yang mengerjakannya sambil kuliah.') +
        iceberg('Satu fungsi yang membuatmu meringis', 'Penilaian yang adil butuh bagian bawahnya juga. Sebagian mungkin masih bisa kamu ingat.', 'Tiga ratus baris tanpa jeda',
          'Tenggat yang mepet', 'Permintaan yang berganti-ganti', 'Belum ada yang mengajarkan cara memecahnya', 'Tidak ada rekan untuk bertanya', 'Puskesmasnya tetap terbantu') +
        p('Baris terakhir sering terlupakan. Kode yang jelek itu mungkin membuat puluhan orang tidak perlu berdiri mengantre sejak subuh. Mutu kode dan manfaatnya adalah dua ukuran, dan kode lamamu berhak dinilai dengan keduanya.') },
      { id: 'biaya', title: 'Harga dari memercayai mitos ini', body:
        p('Kalau kode lama adalah bukti kepayahan, wajar kalau kamu menghindarinya. Perbaikan yang perlu dilakukan pun ditunda. Kamu menghapus proyek lama dari profilmu, padahal di sanalah kemajuanmu paling terlihat.',
          'Mitos ini juga merembet ke hari ini. Kalau yang dulu kamu banggakan ternyata jelek, mungkin yang sekarang juga. Kamu jadi takut mengirim apa pun yang kelak bisa membuat malu. Akibatnya kamu lebih jarang mengirim, lebih jarang dikoreksi, dan tumbuh lebih lambat.',
          'Terakhir, ia membuatmu keras kepada pemula. Orang yang tidak memaafkan dirinya dari setahun lalu cenderung tidak sabar kepada orang yang sedang berada di titik itu sekarang.') },
      { id: 'ganti', title: 'Cara membaca yang lebih adil', body:
        ol(b('Sebutkan apa yang kini kamu lihat.') + ' “Fungsinya terlalu panjang dan rahasianya terbuka.” Itu daftar hal yang sudah kamu pelajari.',
          b('Sebutkan keadaannya.') + ' Tulis dua atau tiga yang masih kamu ingat, tanpa menjadikannya pembelaan.',
          b('Sebutkan yang ternyata baik.') + ' Mungkin nama tabelnya jelas, atau kamu sempat menulis cara menjalankannya.',
          b('Putuskan satu tindakan.') + ' Untuk kata sandi yang tertulis di kode, tindakannya jelas: ganti kata sandinya. Menghapus barisnya saja tidak cukup, karena ia masih ada di riwayat Git.') +
        p('Langkah terakhir memisahkan malu dari bahaya. Fungsi panjang boleh dibiarkan kalau tidak ada yang akan mengubahnya. Rahasia yang bocor harus diurus hari itu juga, seberapa pun lucunya nama variabel di sekitarnya.') },
      { id: 'benar', title: 'Kapan mitos ini memberi petunjuk', body:
        p('Ada satu keadaan ketika kode lama memang patut membuatmu berpikir: kalau kode bulan lalu menunjukkan masalah yang persis sama dengan kode dua tahun lalu. Rahasia masih tertulis di kode, fungsi masih ratusan baris, dan kamu sudah tahu keduanya bermasalah.',
          'Itu pun belum menjadikanmu payah. Yang terlihat adalah satu kebiasaan yang belum ikut berubah bersama pengetahuanmu. Pilih satu, minta rekan mengingatkannya saat memeriksa, dan lihat lagi beberapa bulan kemudian.',
          'Selebihnya, perlakukan ringisan itu seperti saat melihat potongan rambut di foto. Boleh tertawa, boleh diceritakan kepada pemula di timmu. Mereka sering lega mengetahui bahwa orang yang memeriksa kodenya pernah menamai variabel dengan satu huruf.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w45-23-review-dirimu-setahun-lalu',
    title: 'Dua Puluh Menit Memeriksa Dirimu dari Setahun Lalu',
    excerpt: 'Latihan singkat dengan git log: cari berkas lama, tulis tiga komentar untuk penulisnya, lalu pakai nada yang sama untuk kode yang baru kamu tulis.',
    tags: ['Git', 'Code review'],
    lead: 'Kamu akan memeriksa dua kode dalam sekali duduk. Penulis yang pertama sudah lama pergi, dan yang kedua masih agak mudah tersinggung.',
    sections: [
      { id: 'siap', title: 'Menit 0 sampai 4: cari berkasnya', body:
        p('Buka repositori yang sudah kamu isi setidaknya setahun. Minta Git menampilkan perubahan yang kamu buat di sekitar waktu itu:') +
        pre('git log --author="namamu" \\\n  --since="13 months ago" --until="11 months ago" \\\n  --stat --oneline') +
        p('Opsi ' + c('--stat') + ' menampilkan berkas yang berubah beserta jumlah barisnya. Pilih satu perubahan berukuran sedang yang berisi logika, lalu lihat isinya seperti waktu itu dengan ' + c('git show') + ' diikuti kode perubahannya. Hindari berkas konfigurasi atau hasil buatan alat.',
          'Belum punya riwayat setahun? Tiga bulan pun boleh. Tidak memakai Git? Laporan, desain, atau naskah lama sama bergunanya.') },
      { id: 'tiga', title: 'Menit 4 sampai 10: tiga komentar', body:
        p('Tulis tepat tiga komentar, seolah penulisnya rekan yang baru bergabung minggu lalu dan kamu ingin ia betah. Contohnya, kamu menemukan fungsi pengingat minum obat di aplikasi kesehatan keluarga:') +
        pre('function cek(d) {\n  if (d.jam == 8 || d.jam == 20) {\n    kirim(d.nama + " minum obat");\n  }\n}') +
        ol('“Nama ' + c('cek') + ' belum memberi tahu apa yang dicek. Mungkin ' + c('kirimPengingatObat') + '?”',
          '“Jam 8 dan 20 cocok untuk obat dua kali sehari. Bagaimana kalau dokternya memberi tiga kali?”',
          '“Suka karena pendek dan mudah diikuti. Kalau pengirimannya gagal, apa yang terjadi?”') +
        p('Batas tiga itu disengaja. Kalau boleh sepuluh, kamu akan menuliskan semua yang mengganggu mata. Tiga memaksamu memilih yang paling berpengaruh bagi orang yang menunggu pengingat obatnya.') },
      { id: 'nada', title: 'Menit 10 sampai 12: dengarkan nadamu', body:
        p('Baca lagi ketiga komentar tadi dengan suara pelan. Perhatikan bentuknya. Apakah berupa pertanyaan? Apakah ada contoh kasus? Apakah kamu menyebut yang sudah baik? Apakah ada kata yang menilai orangnya?',
          'Kebanyakan orang mendapati nada yang lebih ramah daripada yang mereka pakai untuk diri sendiri sehari-hari. Catat dua ciri yang kamu suka. Misalnya “bertanya” dan “menyebut kasus”.') },
      { id: 'baru', title: 'Menit 12 sampai 18: kode terbaru', body:
        p('Sekarang buka kode yang kamu tulis beberapa hari terakhir, dan beri tiga komentar dengan ciri yang sama. Bagian ini lebih sulit. Kamu akan tergoda menulis “aduh, bodoh banget” atau, sebaliknya, melewatkan hal yang kamu tahu bermasalah.') +
        vs('Memindahkan nada', 'Komentar spontan', 'Dengan nada tadi',
          ['“Kok begini sih aku”', '“Bagaimana kalau jadwalnya diubah setelah pengingat terkirim?”'],
          ['“Ini jelek”', '“Dua fungsi ini melakukan hal yang mirip. Bisa disatukan?”'],
          ['“Nanti aja deh”', '“Kasus gagal kirim belum ditangani. Perlu sebelum rilis?”']) +
        p('Kalau kamu kesulitan menemukan tiga, coba tanyakan apa yang akan membuat dirimu tahun depan berkerut saat membacanya.') },
      { id: 'satu', title: 'Menit 18 sampai 20: pilih satu', body:
        p('Ambil satu temuan yang paling mudah dan perbaiki sekarang. Mengganti nama fungsi atau menambah satu kasus uji sudah cukup. Temuan lain masuk daftar tugas dengan alasan yang jelas.',
          'Memilih yang mudah membuat latihan ini selesai. Kalau kamu memilih yang paling penting tetapi butuh dua hari, dua puluh menitmu berakhir dengan pekerjaan menggantung, dan kamu tidak akan mengulanginya bulan depan.') +
        checks('Latihan dianggap selesai kalau',
          'Ada satu berkas lama yang kubaca, bukan kuhakimi.',
          'Tiga komentar untuk kode lama sudah tertulis.',
          'Aku mencatat dua ciri nada yang ingin kupertahankan.',
          'Tiga komentar untuk kode baru memakai ciri yang sama.',
          'Satu perbaikan kecil sudah kukerjakan.') },
      { id: 'batas', title: 'Yang perlu dihindari', body:
        ul(b('Memperbaiki kode lama tanpa alasan.') + ' Kalau fungsinya masih bekerja dan tidak sedang dikembangkan, komentarmu cukup menjadi bahan latihan.',
          b('Memakai kode rekan.') + ' Memeriksa kode lama orang lain tanpa diminta terasa seperti menggali kesalahan. Pakai milikmu sendiri.',
          b('Melakukannya saat suasana hati buruk.') + ' Di hari seperti itu tiga komentar mudah berubah menjadi tiga puluh.') +
        p('Kalau timmu cukup akrab, lakukan bersama. Setiap orang menunjukkan satu kode lamanya sendiri dan satu komentar untuknya. Biasanya ruangan jadi ramai oleh tawa, dan anggota baru mendapat bukti bahwa semua orang di sana pernah menulis ' + c('data2') + '.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w45-24-pernah-tertangkap-git-blame',
    title: 'Pernah Tertangkap oleh Git Blame?',
    excerpt: 'Ingat kode berantakan yang ternyata buatanmu sendiri. Pertanyaan pemandu untuk mengubah rasa malu itu menjadi peta tentang apa yang sudah kamu pelajari.',
    tags: ['Refleksi', 'Belajar'],
    lead: 'Rasa malunya biasanya hilang sebelum makan siang. Yang sayang kalau ikut hilang adalah keterangan tentang seberapa jauh kamu sudah berjalan.',
    sections: [
      { id: 'bukti', title: 'Kumpulkan barang buktinya', body:
        p('Pikirkan satu hasil kerja lama yang membuatmu bertanya “siapa yang membuat ini?”, lalu jawabannya kamu. Boleh kode, boleh juga lembar kerja dengan rumus yang tidak bisa dipahami, label kabel yang salah, atau folder bernama “final fix banget 2”.',
          'Kalau masih bisa dibuka, buka. Salin satu potongan yang paling khas: nama variabel teraneh, komentar paling misterius, atau rumus paling panjang. Potongan kecil lebih berguna daripada ingatan samar bahwa “dulu berantakan”.',
          'Belum pernah mengalaminya? Mungkin kamu belum cukup lama bekerja di tempat yang sama. Mungkin juga kamu jarang kembali ke hasil lama. Kalau yang kedua, pilih satu secara acak sekarang dan lihat apa yang terjadi.') },
      { id: 'dulu', title: 'Wawancarai penulisnya', body:
        p('Bayangkan dirimu yang dulu duduk di seberang meja. Ajukan pertanyaan ini dan jawab atas namanya, dengan pengetahuan yang ia punya waktu itu.') +
        ol(b('Apa yang sedang kamu kejar hari itu?') + ' Tenggat, nilai, pelanggan yang menunggu, atau rasa penasaran?',
          b('Apa yang paling kamu takutkan?') + ' Terlambat, ketahuan tidak bisa, atau merusak bagian lain?',
          b('Apa yang belum diajarkan siapa pun kepadamu?') + ' Sebutkan satu hal yang kini terasa biasa.',
          b('Bagian mana yang waktu itu membuatmu bangga?') + ' Pasti ada, dan sering kali justru bagian yang sekarang terlihat paling aneh.') +
        p('Pertanyaan keempat patut dijawab dengan sungguh-sungguh. Trik satu baris yang kini membuatmu bergidik mungkin dulu hasil dua malam belajar. Penulisnya layak mendapat sedikit hormat.') },
      { id: 'sekarang', title: 'Lalu lihat selisihnya', body:
        story('Garis pertumbuhan dari satu potongan', 'Contoh isian untuk rumus lembar kerja daftar hadir les. Ganti dengan milikmu.',
          { at: 'Dulu', title: 'Yang kutulis', text: 'Satu rumus dengan delapan syarat bertumpuk.' },
          { at: 'Di antaranya', title: 'Yang terjadi', text: 'Rumusnya salah saat ada murid pindah jadwal, dan aku butuh satu sore mencarinya.', mood: 'down' },
          { at: 'Sekarang', title: 'Yang kulihat', text: 'Rumus itu perlu dipecah ke beberapa kolom.', tag: 'pelajaran', mood: 'up' },
          { at: 'Berikutnya', title: 'Yang kulakukan', text: 'Setiap kolom kuberi judul yang bisa dibaca orang lain.', mood: 'up' }) +
        p('Bagian “di antaranya” sering kosong pada percobaan pertama. Orang ingat dulu buruk dan sekarang lebih baik, tetapi lupa apa yang mengubahnya. Padahal di situlah resepnya. Apakah kamu berubah karena kesalahan, karena komentar seseorang, atau karena membaca contoh yang bagus?') },
      { id: 'arti', title: 'Yang bisa disimpulkan dari jawabannya', body:
        table(['Yang mengubahmu', 'Artinya untuk langkah berikutnya'],
          ['Kesalahan yang menyakitkan', 'Kamu belajar dari akibat. Cari akibat yang lebih kecil dan lebih awal.'],
          ['Komentar seseorang', 'Masukan bekerja untukmu. Minta lebih sering.'],
          ['Contoh yang bagus', 'Sediakan waktu membaca karya orang lain.'],
          ['Harus menjelaskan ke orang lain', 'Mengajar mempertajammu. Tawarkan diri mendampingi pemula.'],
          ['Tidak ingat', 'Mulai catat satu pelajaran setiap selesai proyek.']) +
        p('Kalau komentar seseorang ternyata berperan, coba ingat reaksi pertamamu waktu itu. Bisa jadi kamu sempat kesal. Komentar yang dulu terasa menyebalkan dan kini terbukti berguna adalah pengingat yang bagus untuk komentar yang baru datang pagi ini.') },
      { id: 'bagi', title: 'Bagikan dengan ukuran yang pas', body:
        p('Cerita tertangkap basah oleh diri sendiri termasuk cerita yang paling mudah disukai rekan kerja. Kalau suasananya cocok, ceritakan potongannya beserta satu pelajaran. Orang yang baru bergabung akan lebih berani menunjukkan pekerjaannya setelah tahu yang senior pernah menulis folder “final fix banget 2”.',
          'Jaga dua hal. Jangan membagikan potongan yang memuat data pelanggan atau rahasia tempat kerja, dan jangan memakai cerita milik orang lain tanpa izinnya. Bahan tertawanya cukup dirimu.') +
        quote('Untuk diisi: “Dulu aku menulis [potongan]. Waktu itu aku belum tahu [hal]. Sekarang aku akan [cara baru].”') },
      { id: 'langkah', title: 'Kirim satu pesan ke depan', body:
        p('Terakhir, pilih satu bagian dari pekerjaanmu sekarang yang kemungkinan besar akan membingungkanmu tahun depan. Tambahkan satu kalimat penjelasan di sana hari ini: alasan sebuah angka, sebab sebuah pengecualian, atau syarat kapan bagian sementara itu boleh dibuang.',
          'Suatu saat kamu akan menggerutu lagi, menjalankan perintah yang sama, dan melihat namamu lagi. Kali ini penulisnya meninggalkan penjelasan.') },
    ],
  },
];
