import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, iceberg, anatomy, chat, stack, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w27-01-serah-terima-sembilan-menit',
    title: 'Serah Terima Sembilan Menit dan Ucapan “Semoga Lancar”',
    excerpt: 'Folder sudah dibagikan, README sudah ditunjuk, aplikasinya menyala. Lalu datang satu keluhan yang jawabannya tidak ada di mana pun.',
    tags: ['Serah terima', 'Kode lama'],
    lead: 'Hari pertama memegang proyek orang lain sering terasa mulus sampai siang. Yang mengubahnya biasanya satu telepon dari orang yang mengira kamu sudah tahu segalanya.',
    sections: [
      { id: 'sembilan', title: 'Pagi yang terlalu lancar', body:
        p('Bayangkan kamu baru menerima aplikasi pengelola rumah kos. Pemegang lamanya membagikan folder proyek, menunjukkan letak README, lalu berkata, “Semoga lancar, ya.” Sembilan menit, selesai. Siangnya ia sudah duduk bersama tim lain.',
          'Kamu memasang proyeknya, dan semuanya menyala. Daftar kamar muncul, tagihan bulan ini sudah terkirim. Wajar kalau kamu merasa siap.',
          'Lalu pengelola kos menelepon. Penghuni kamar 7 bertanya kenapa hanya ia yang belum mendapat tagihan. Pengelolanya sendiri baru bekerja sebulan, jadi ia tidak punya dugaan apa-apa. Pertanyaan itu sekarang milikmu.') },
      { id: 'baris', title: 'Baris yang kamu pahami dan tidak kamu mengerti', body:
        p('Mencari kodenya mudah. Pengirim tagihan hanya satu berkas, dan di tengah perulangan yang memeriksa semua kamar ada ini:') +
        pre('for (const room of rooms) {\n  if (room.number === 7) continue;\n  sendBill(room);\n}') +
        p('Tidak ada yang sulit di sana. Kalau kamar 7, lewati. Kamu bisa menerangkannya kepada siapa pun dalam lima detik.',
          'Namun pengelola kos tidak menanyakan cara kerjanya. Ia ingin tahu kenapa, dan apa yang harus ia katakan kepada penghuninya. Untuk pertanyaan itu, baris tadi diam. Tidak ada komentar di atasnya, tidak ada nama orang yang memintanya.',
          'Inilah jurang yang tidak kelihatan pada sembilan menit tadi pagi. ' + b('Kamu menerima perilaku sistemnya, tanpa sebabnya.')) },
      { id: 'isi', title: 'Apa saja yang sebenarnya berpindah', body:
        p('Sebuah proyek yang sudah dipakai orang menyimpan lebih banyak daripada berkas. Sebagian mudah dimasukkan ke folder. Sisanya tersebar di kepala pemegang lama, di percakapan, dan di kebiasaan orang yang memakainya.') +
        iceberg('Isi serah terima', 'Bagian atas pindah dengan satu tautan. Bagian bawah harus ditanyakan.', 'Folder, README, akses ke server',
          'Pengecualian yang dibuat karena satu orang atau satu kejadian', 'Kesepakatan lisan dengan pemilik usaha', 'Pekerjaan rutin yang masih dilakukan dengan tangan', 'Akun yang terdaftar atas nama pribadi', 'Hal yang membuat pemegang lama waswas') +
        p('Pemegang lama jarang menyembunyikannya. Ia sudah begitu lama hidup dengan pengecualian itu sampai lupa bahwa itu pengecualian. Bagi dirinya, kamar 7 memang begitu. Ia tidak menyebutnya karena tidak terpikir ada yang perlu disebut.') +
        p('Karena itu pertanyaan “ada lagi yang perlu kutahu?” jarang menolong. Jawabannya jujur dan kosong: “kayaknya sudah semua.” Pertanyaan yang lebih tajam baru lahir setelah kamu menemukan keganjilan pertamamu, seperti baris kamar 7 tadi. Dengan benda nyata di tangan, ingatan orang jauh lebih mudah terpancing.') },
      { id: 'jawab', title: 'Yang bisa kamu katakan di telepon', body:
        p('Tekanan pertama datang dari keinginan terlihat sanggup. Ada dua jawaban yang terasa meyakinkan dan sama-sama berbahaya: “Oh, itu bug, saya perbaiki sekarang” dan “Memang begitu aturannya, Bu.” Keduanya tebakan yang diucapkan dengan nada pasti.',
          'Jawaban yang jujur justru cukup singkat:') +
        quote('“Sistemnya memang sengaja melewati kamar 7, tetapi alasannya belum saya temukan. Saya tanyakan ke pemegang lama hari ini, dan sore nanti Ibu saya kabari. Sementara itu, tagihannya jangan ditarik manual dulu ya.”') +
        p('Pesan itu menyampaikan yang sudah kamu ketahui, yang belum, dan kapan kabar berikutnya datang. Kalimat terakhir mencegah orang lain bertindak di atas tebakannya sendiri. Kalau penghuninya sudah gelisah, pengelola juga punya sesuatu yang bisa diteruskan.') },
      { id: 'sore', title: 'Sebelum hari pertama selesai', body:
        p('Kamu tidak bisa menyusun ulang bertahun-tahun ingatan dalam satu sore. Yang bisa kamu lakukan adalah menjaga agar pintunya tidak tertutup.') +
        ol(b('Amankan satu waktu bicara.') + ' Kirim pesan kepada pemegang lama hari ini, selagi ia masih ingat rasanya memegang proyek ini.',
          b('Catat baris itu apa adanya.') + ' Nama berkas, nomor baris, dan pertanyaanmu. Belum perlu diubah.',
          b('Tanyakan siapa yang memakai sistem ini setiap hari.') + ' Orang yang menerima keluhan sering tahu sejarahnya lebih baik daripada orang yang menulis kodenya.',
          b('Baca tiga keluhan terakhir.') + ' Dari sana kamu melihat bagian mana yang paling sering dipertanyakan.') +
        p('Tidak satu pun dari langkah itu mengubah kode. Hari pertama adalah hari yang buruk untuk memperbaiki, karena kamu belum bisa membedakan kerusakan dari kesengajaan.') },
      { id: 'batas', title: 'Sembilan menit kadang memang cukup', body:
        p('Serah terima singkat tidak otomatis buruk. Kalau pemegang lama masih satu ruangan denganmu dan tetap ikut mengerjakan, bertanya sambil jalan lebih alami daripada rapat panjang. Kalau proyeknya halaman statis berisi jam buka toko, folder dan akses mungkin memang seluruh isinya.',
          'Yang perlu diwaspadai adalah gabungan tiga keadaan: orangnya benar-benar pindah, sistemnya dipakai setiap hari, dan ada uang atau data orang yang lewat di sana. Dalam keadaan itu, ucapan “semoga lancar” sebaiknya dijawab dengan hangat, lalu disambung satu kalimat: “Boleh minta satu jam besok?”') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w27-02-kursor-di-baris-yang-aneh',
    title: 'Saat Kursormu Berhenti di Satu Baris yang Aneh',
    excerpt: 'Satu baris tampak seperti sisa kode, dan tombol hapus hanya sejengkal. Kenali godaannya, lalu pakai sepuluh menit pertama untuk mencari jejak.',
    tags: ['Kode lama', 'Kebiasaan kerja'],
    lead: 'Loket 3 tidak pernah dipanggil oleh mesin antrean klinik. Kamu menemukan barisnya, kamu tahu cara menghapusnya, dan justru di situlah kamu perlu berhenti.',
    sections: [
      { id: 'momen', title: 'Situasinya', body:
        p('Ini hari pertamamu memegang aplikasi antrean sebuah klinik. Petugas pendaftaran melapor: pasien selalu dipanggil ke loket 1, 2, dan 4. Loket 3 menganggur, padahal petugasnya ada.',
          'Kamu membuka kode pembagi antrean. Di tengahnya ada syarat pendek yang melewati loket bernomor 3. Tidak ada komentar. Orang yang menulisnya sudah pindah.',
          'Kursormu berkedip di ujung baris itu. Ruangan tunggu sedang ramai, dan petugas menunggu kabar. Menghapusnya hanya butuh satu detik.') },
      { id: 'godaan', title: 'Kenapa tanganmu ingin menghapus', body:
        p('Ada kepuasan khusus saat menemukan penyebab secepat itu. Laporannya cocok dengan kodenya, jadi terasa seperti teka-teki yang sudah selesai. Padahal kamu baru menemukan ' + b('tempat') + ' keanehannya. Alasannya masih kosong.') +
        dots('Yang mendorongmu menekan hapus', 'Gambaran perbandingan, tanpa pengukuran.',
          ['Ada orang yang menunggu', 5, 'Diam terasa seperti tidak bekerja.'],
          ['Ingin cepat berguna', 4, 'Ini hari pertama, dan kemenangan kecil menggoda.'],
          ['Barisnya terlihat jelek', 3, 'Angka yang ditulis langsung mudah disangka sisa percobaan.'],
          ['Tahu sebab baris itu ada', 0, 'Satu-satunya alasan yang seharusnya menentukan.']) +
        p('Perhatikan baris terakhir. Selama titiknya masih nol, keyakinanmu datang dari suasana.') +
        p('Rasa puas itu juga menular. Petugas yang mendengar “sudah ketemu, Bu” akan langsung menganggap urusannya selesai, dan mungkin sudah menyuruh orang duduk di loket 3. Sejak saat itu, kamu merasa harus menepati sesuatu yang belum kamu pahami. Jadi pilih kata dengan hati-hati: “sudah ketemu tempatnya, sedang kucari alasannya.”') },
      { id: 'tanda', title: 'Tanda bahwa baris itu disengaja', body:
        p('Sisa kode dan pengecualian yang disengaja sering tampak serupa, tetapi keduanya meninggalkan jejak berbeda. Beberapa petunjuk mengarah ke kesengajaan:') +
        ul('Syaratnya sangat khusus: satu nomor, satu nama, satu tanggal. Orang jarang mengetik angka 3 tanpa sebab.',
          'Barisnya hidup di jalur utama yang dilalui setiap hari, sehingga pasti ada yang pernah melihat akibatnya.',
          'Perubahannya dikirim sendirian, tanpa ikut perubahan lain. Itu ciri permintaan mendadak.',
          'Bagian lain dari sistem ikut menyesuaikan diri, misalnya layar tunggu yang hanya menyediakan tiga kolom loket.') +
        p('Sebaliknya, fungsi yang tidak dipanggil dari mana pun atau blok yang dikomentari lebih mungkin benar-benar sisa. Itu pun tetap dugaan sampai kamu memeriksanya.') +
        p('Kamu juga bisa bertanya pada kalender. Kalau baris itu sudah berumur berbulan-bulan dan baru hari ini ada yang mengeluh, sesuatu di dunia nyata baru saja berubah. Mungkin petugas loket 3 baru dipindahkan ke sana pagi ini. Kodenya tetap sama, keadaannya yang bergeser, dan itu petunjuk tentang alasan lamanya.',
          'Perbedaan ini mengarahkan pertanyaanmu. Untuk keanehan yang baru dikeluhkan, tanyakan “apa yang berubah belakangan ini?” sebelum “siapa yang menulis ini?”. Orang di meja pendaftaran biasanya bisa menjawab yang pertama tanpa membuka catatan apa pun.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Dari kaget ke pertanyaan yang jelas', 'Pembagian menit ini contoh. Tidak ada langkah yang mengubah kode.',
          { at: 'Menit 0–2', title: 'Balas petugasnya', text: 'Sebutkan bahwa penyebabnya sudah ditemukan dan alasannya sedang dicari.' },
          { at: 'Menit 2–5', title: 'Buka riwayat barisnya', text: 'Lihat tanggal, pesan perubahan, dan perubahan lain pada hari itu.' },
          { at: 'Menit 5–7', title: 'Tanya orang di lapangan', text: '“Loket 3 dulu dipakai untuk apa?” sering terjawab saat itu juga.', tag: 'paling cepat', mood: 'up' },
          { at: 'Menit 7–9', title: 'Kirim satu pertanyaan ke pemegang lama', text: 'Sertakan barisnya supaya ia tidak perlu membuka proyek.' },
          { at: 'Menit 10', title: 'Tulis di catatanmu', text: 'Apa yang aneh, siapa yang ditanya, kapan dicek lagi.' }) +
        p('Untuk klinik ini, jawabannya mungkin sederhana: loket 3 pernah dikhususkan bagi pasien kursi roda dan dipanggil langsung oleh perawat. Kalau kebiasaan itu masih berjalan, menghapus barisnya akan mengirim pasien umum ke loket yang disediakan untuk orang lain.') },
      { id: 'mendesak', title: 'Kalau antreannya benar-benar menumpuk', body:
        p('Kadang keadaan tidak menunggu penyelidikan. Pilih jalan yang mudah ditarik kembali dan tidak menyentuh kode: minta petugas loket 3 memanggil pasien secara manual siang ini, atau pindahkan satu petugas ke loket lain. Operasional klinik lega, dan pertanyaanmu tetap hidup.',
          'Kalau perubahan kode memang tidak terhindarkan, batasi jamnya, beri tahu petugas, dan siapkan cara mengembalikannya. Kamu sedang melakukan percobaan, jadi perlakukan seperti percobaan.') },
      { id: 'setelah', title: 'Yang kamu bawa pulang', body:
        p('Setelah jawabannya datang, ada tiga kemungkinan. Alasannya masih berlaku, maka barisnya tinggal dan mendapat komentar. Alasannya sudah lewat, maka barisnya pergi dengan tenang. Alasannya tidak diketahui siapa pun, maka kamu mengujinya pelan-pelan dengan data tiruan.',
          'Ketiganya lebih baik daripada menghapus sambil berharap. Godaan itu akan datang lagi, mungkin besok, di berkas lain. Kenali rasanya: penyebab ketemu terlalu cepat, dan jarimu sudah bergerak lebih dulu daripada pertanyaanmu.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w27-03-folder-berisi-hasil-keputusan',
    title: 'Folder Proyek Berisi Hasil, Keputusannya Tertinggal',
    excerpt: 'Kode adalah sisa akhir dari ratusan pilihan. Memahami bedanya hasil dan keputusan membantumu tahu apa yang masih harus diminta saat serah terima.',
    tags: ['Serah terima', 'Pengetahuan tim'],
    lead: 'Mewarisi resep soto dari warung terkenal belum membuatmu bisa menjaga rasanya saat harga ayam naik. Resep mencatat takaran, dan takaran adalah akhir dari cerita yang panjang.',
    sections: [
      { id: 'prinsip', title: 'Dua hal yang tampak satu', body:
        p('Di resep itu tertulis kunyit dua ruas. Kamu bisa mengikutinya dengan tepat. Yang tidak tertulis adalah bahwa dulu tiga ruas dan pelanggan mengeluh pahit, atau bahwa dua ruas hanya cocok untuk kunyit dari pemasok tertentu.',
          'Kode bekerja dengan cara yang sama. Setiap baris adalah pilihan yang menang. Pilihan yang kalah, beserta alasan kekalahannya, tidak ikut disimpan. Ketika kamu menerima folder proyek, ' + b('kamu menerima daftar pemenang tanpa catatan pertandingannya.')) },
      { id: 'kenapa', title: 'Kenapa keputusannya tidak ikut', body:
        p('Alasannya cukup manusiawi. Komputer hanya membutuhkan hasil untuk berjalan. Program tidak akan gagal dibangun karena kamu lupa menulis sebabnya, jadi tidak ada alat yang menegur.',
          'Lalu, keputusan biasanya lahir di tempat lain: percakapan di lorong, telepon dari pelanggan, rapat yang tidak dicatat. Yang sampai ke proyek hanyalah angka atau syaratnya. Setelah beberapa bulan, bahkan penulisnya mulai menganggap pilihan itu sebagai sifat alami sistem.') +
        anatomy('Satu baris di aplikasi perpustakaan', 'Baris ini terlihat lengkap. Tiap potongannya menyimpan pertanyaan.',
          ['Maksimal pinjam', 'Kenapa dibatasi? Koleksi terbatas, atau buku sering tidak kembali?'],
          ['3 buku', 'Kenapa tiga? Pernah dicoba lima, atau menyalin aturan kartu lama?'],
          ['kecuali guru', 'Siapa yang meminta, dan berapa batas untuk guru?']) +
        p('Ambil contoh batas tiga buku itu. Mungkin dulu batasnya lima, lalu rak cerita anak kosong setiap libur sekolah. Mungkin ada yang mengusulkan masa pinjam lebih pendek, dan usul itu ditolak karena banyak anggota tinggal jauh. Kamu yang baru datang bisa mengusulkan hal yang sama besok, tanpa tahu bahwa perdebatannya pernah selesai. Tim mengulang rapat lama karena hasilnya tersimpan, sedangkan perdebatannya tidak.') },
      { id: 'tingkat', title: 'Lapisan pemahaman', body:
        p('Pengetahuan tentang sebuah sistem bertumpuk. Lapisan paling atas mudah dicapai pada hari pertama, dan karena itu sering disangka seluruhnya.') +
        stack('Empat lapisan pemahaman', 'Dari yang tercepat didapat sampai yang paling lama.',
          { name: 'Bisa menjalankan', does: 'Aplikasi menyala dan bisa dipakai', without: 'kamu belum bisa mulai' },
          { name: 'Bisa menerangkan', does: 'Tahu bagian mana melakukan apa', without: 'setiap keluhan jadi pencarian buta' },
          { name: 'Bisa mengubah', does: 'Tahu apa yang ikut bergerak', without: 'perbaikan melahirkan kerusakan baru' },
          { name: 'Bisa memutuskan', does: 'Tahu alasan dan kapan alasannya gugur', without: 'kamu hanya berani menambah, tidak berani menghapus' }) +
        p('Folder proyek mengantarmu sampai lapisan pertama, dan dengan membaca tekun sampai lapisan kedua. Dua lapisan sisanya memerlukan orang, atau catatan yang pernah dibuat orang.') },
      { id: 'akibat', title: 'Apa yang terjadi tanpa lapisan terakhir', body:
        p('Proyek yang kehilangan alasannya jarang langsung rusak. Ia mengeras. Pemegang baru tidak tahu apa yang aman dihapus, maka ia menambahkan syarat baru di samping syarat lama. Pemegang berikutnya melihat dua syarat yang saling bertentangan dan menambahkan yang ketiga.',
          'Di perpustakaan tadi, aturan “kecuali guru” bisa hidup bertahun-tahun setelah kartu guru dihapuskan. Tidak ada yang berani menyentuhnya. Orang berkata kodenya rumit, padahal sebagian besar kerumitannya adalah ' + b('keraguan yang menumpuk') + '.') +
        p('Tandanya bisa kamu dengar dalam percakapan sehari-hari. “Jangan disentuh, nanti rusak” adalah kalimat orang yang kehilangan alasan. “Jangan disentuh sebelum tanggal lima, karena laporan bulanan membacanya” adalah kalimat orang yang masih memilikinya. Kalimat kedua memberi batas, sehingga orang lain tahu kapan ia boleh bergerak.') },
      { id: 'luar', title: 'Berlaku juga di luar kode', body:
        p('Pergantian ketua RT memberi gambaran yang serupa. Buku kas dan daftar warga diserahkan dalam map yang rapi. Tiga bulan kemudian ada yang bertanya kenapa satu rumah tidak pernah ditarik iuran kebersihan. Mungkin rumah itu meminjamkan lahannya untuk tempat sampah. Mungkin juga tidak ada yang pernah menagih.',
          'Buku kasnya benar. Isinya hanya tidak membedakan kesepakatan dari kelalaian. Ketua baru yang langsung menagih bisa merusak hubungan baik, dan yang membiarkannya bisa meneruskan ketidakadilan. Keduanya baru bisa bertindak dengan tenang setelah tahu ceritanya.') },
      { id: 'batas', title: 'Tidak semua alasan perlu dikejar', body:
        p('Prinsip ini mudah berubah menjadi beban kalau diterapkan rata. Sebagian besar pilihan dalam kode memang tidak punya cerita penting. Nama variabel, urutan fungsi, dan warna garis bawah boleh saja terjadi begitu saja.',
          'Kejar alasannya ketika sebuah pilihan memenuhi salah satu dari ini: memperlakukan satu pihak secara berbeda, menyentuh uang atau data orang, atau membuatmu ragu untuk mengubahnya. Selebihnya boleh kamu anggap selera, dan selera boleh kamu ganti.',
          'Lain kali menerima folder, ucapkan terima kasih untuk hasilnya, lalu mintalah yang tidak muat di sana: “Dari semua ini, pilihan mana yang paling sering dipertanyakan orang?”') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w27-04-aplikasi-jalan-belum-tentu-beres',
    title: 'Mitos “Aplikasinya Jalan, Serah Terima Beres”',
    excerpt: 'Aplikasi yang menyala di laptop baru hanya membuktikan pemasangannya benar. Ada ujian yang jauh lebih jujur: satu keluhan lama dari pengguna.',
    tags: ['Serah terima', 'Mitos kerja'],
    lead: 'Terminal berhenti di tulisan “server berjalan”, halaman depan terbuka, dan semua orang bertepuk tangan kecil. Tidak ada yang bertanya apa yang baru saja dibuktikan.',
    sections: [
      { id: 'mitos', title: 'Keyakinannya', body:
        p('Kamu menerima sistem pemesanan tiket travel antarkota. Setelah setengah hari bergulat dengan versi pustaka dan kata sandi basis data, aplikasinya menyala. Kamu mengirim tangkapan layar ke grup: “Sudah jalan di tempatku.” Atasanmu membalas, “Mantap, berarti serah terima beres.”',
          'Semua orang tulus. Pekerjaan memasang memang melelahkan, dan ada garis akhir yang jelas. Masalahnya, garis itu milik pekerjaan lain.') },
      { id: 'terasa', title: 'Kenapa terasa benar', body:
        ul(b('Hasilnya kelihatan.') + ' Layar yang menyala bisa difoto. Pemahaman tidak bisa.',
          b('Usahanya nyata.') + ' Setelah berjam-jam melawan galat, otakmu ingin menganggap perjuangan itu sebagai bagian tersulit.',
          b('Tidak ada yang rusak.') + ' Selama belum ada keluhan, ketidaktahuan tidak terasa sebagai ketidaktahuan.',
          b('Pemegang lama ingin segera selesai.') + ' Ia sudah ditunggu pekerjaan baru, dan kata “beres” melegakan kedua pihak.') +
        p('Tidak ada niat buruk di daftar itu. Hanya empat dorongan yang kebetulan menunjuk ke arah yang sama.') },
      { id: 'bukti', title: 'Apa yang benar-benar terbukti', body:
        vs('Isi pembuktian “sudah jalan”', 'Yang terbukti', 'Yang belum',
          ['Pustakanya cocok', 'Kenapa versinya dikunci di sana'],
          ['Halaman terbuka', 'Apa yang terjadi saat dua orang memilih kursi yang sama'],
          ['Data contoh tampil', 'Dari mana data sungguhan datang setiap pagi'],
          ['Kamu bisa masuk', 'Siapa lagi yang punya akses, dan atas nama siapa']) +
        p('Kolom kiri menjawab pertanyaan tentang laptopmu. Kolom kanan menjawab pertanyaan tentang sistemnya. Penumpang yang kursinya terjual dua kali hanya peduli pada kolom kanan.') },
      { id: 'harga', title: 'Ongkos dari kata “beres”', body:
        p('Begitu serah terima dinyatakan selesai, perilaku semua orang berubah. Pemegang lama merasa bebas, dan menghubunginya mulai terasa seperti meminta tolong. Atasan menghitungmu sebagai orang yang siap menerima fitur baru. Pengguna mengira keluhannya akan ditangani secepat biasanya.',
          'Lalu suatu sore admin travel menulis: “Penumpang jurusan pagi tidak dapat pesan konfirmasi.” Kamu membuka proyeknya dan menemukan empat tempat yang mungkin mengirim pesan. Kamu tidak tahu yang mana yang dipakai. Menebak satu per satu memakan malam itu, sedangkan minggu lalu pertanyaan yang sama bisa dijawab dalam satu kalimat oleh orang yang masih duduk di sebelahmu.') +
        p('Yang membuatnya lebih mahal, kerugian itu tidak tercatat sebagai akibat serah terima. Di laporan, malam yang habis tadi akan tertulis sebagai “perbaikan konfirmasi pemesanan”. Tidak ada yang menghubungkannya dengan tangkapan layar yang dirayakan sebulan sebelumnya, jadi serah terima berikutnya akan berjalan dengan cara yang sama.') },
      { id: 'ganti', title: 'Ujian yang lebih jujur', body:
        p('Ganti pertanyaan “sudah jalan?” dengan ' + b('“bisakah kamu menjawab satu keluhan pengguna tanpa menebak?”') + ' Cara mengujinya murah. Ambil satu keluhan lama dari kotak masuk, yang jawabannya sudah diketahui, lalu telusuri sendiri selagi pemegang lama masih bisa dihubungi.') +
        table(['Yang terjadi', 'Artinya', 'Langkahmu'],
          ['Kamu tahu berkas pertama yang harus dibuka', 'Petanya sudah pindah', 'Coba keluhan yang lebih sulit'],
          ['Kamu menemukannya setelah berputar-putar', 'Petanya setengah jadi', 'Tanyakan jalan pintas pemegang lama'],
          ['Kamu tidak tahu mulai dari mana', 'Yang pindah baru berkasnya', 'Tunda kata “beres”, minta satu sesi lagi'],
          ['Jawabannya tidak ada di kode', 'Ada pekerjaan tangan atau kesepakatan', 'Catat sebagai temuan paling berharga']) +
        p('Tiga keluhan dengan jenis berbeda biasanya cukup untuk memperlihatkan bagian yang kosong. Pilih satu tentang uang, satu tentang pesan yang tidak sampai, dan satu tentang data yang terlihat salah.') +
        p('Pilih keluhan yang pernah selesai, jangan yang masih terbuka. Dengan begitu kamu punya kunci jawaban, dan pemegang lama bisa berkata, “Betul, tetapi biasanya aku mulai dari log pengiriman.” Satu kalimat seperti itu sering lebih berguna daripada satu halaman panduan, sebab ia memindahkan cara berpikir, lengkap dengan jalan pintasnya.',
          'Lakukan sambil bersuara. Ucapkan apa yang kamu cari dan kenapa kamu membuka berkas tertentu. Pemegang lama akan menyela tepat pada saat dugaanmu berbelok ke arah yang keliru, dan selaan itulah pengetahuan yang tadinya tidak akan pernah ia sebut.') },
      { id: 'benar', title: 'Kapan mitos ini ada benarnya', body:
        p('Menjalankan aplikasi tetap langkah pertama yang tidak bisa dilewati. Kalau itu saja belum berhasil, membicarakan alasan-alasan lama hanya akan menguap. Jadi rayakan tangkapan layarmu, dengan nama yang tepat: pemasangan selesai.',
          'Ada juga proyek yang memang nyaris selesai pada titik itu. Halaman promosi yang akan ditutup setelah musim liburan, misalnya, atau alat internal yang kamu ikut tulis sejak awal. Di sana tidak ada banyak hal tersembunyi untuk dipindahkan.',
          'Untuk sistem yang dipakai orang setiap hari, ubah saja kalimat di grup itu: “Sudah jalan di tempatku. Besok kucoba menjawab tiga keluhan lama, setelah itu baru kita sebut serah terimanya beres.” Hanya bertambah satu kalimat, dan pemegang lama tahu ia masih ditunggu.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w27-05-buku-tanya-hari-pertama',
    title: 'Membuat Buku Tanya di Hari Pertama Memegang Proyek',
    excerpt: 'Rasa heranmu paling tajam pada minggu pertama. Tangkap dengan satu catatan sederhana, lengkap dengan letak baris, lalu saring setelah tiga hari.',
    tags: ['Serah terima', 'Catatan kerja'],
    lead: 'Pada hari pertama, semua yang ganjil terlihat jelas. Dua minggu kemudian matamu sudah berdamai dengan semuanya, termasuk dengan yang memang salah.',
    sections: [
      { id: 'ide', title: 'Kenapa rasa heran perlu ditulis', body:
        p('Orang baru punya satu kelebihan yang cepat habis: ia belum terbiasa. Ia melihat tombol yang salah tempat, angka tanpa asal, dan folder bernama “baru2”. Orang lama sudah berhenti melihatnya.',
          'Sayangnya, orang baru juga sungkan. Setiap kali berpikir “lho, kok begini?”, ia menyimpannya karena takut terdengar bodoh. Buku tanya memberi tempat bagi pikiran itu tanpa harus mengucapkannya saat itu juga. Kamu mengumpulkan dulu, memilih kemudian.') +
        p('Ada manfaat lain yang baru terasa belakangan. Keheranan yang ditulis berkumpul menjadi pola. Kalau tujuh dari sebelas catatanmu berada di satu folder, kamu tahu bagian mana yang paling banyak menyimpan cerita, dan di sanalah kamu perlu paling berhati-hati saat mendapat tugas pertama.') },
      { id: 'format', title: 'Siapkan catatannya', body:
        p('Buka satu berkas kosong. Boleh di aplikasi catatan, boleh di kertas, asal satu tempat. Setiap keheranan mendapat satu baris dengan empat isian:') +
        table(['Isian', 'Contoh'],
          ['Yang kulihat', 'Nilai 74,5 dibulatkan jadi 75, tetapi 74,4 jadi 70'],
          ['Letaknya', c('nilai/hitung.js') + ' baris 88'],
          ['Dugaanku', 'Berhubungan dengan batas lulus'],
          ['Status', 'Belum terjawab']) +
        p('Isian ' + b('letaknya') + ' paling sering dilewatkan dan paling disesali. Tanpa nama berkas dan nomor baris, besok kamu akan mencari ulang hal yang sama. Kalau berkasnya sering berubah, salin juga potongan barisnya.',
          'Isian dugaan berguna untuk hal lain. Setelah jawabannya datang, kamu bisa melihat seberapa sering tebakanmu meleset.') },
      { id: 'contoh', title: 'Tiga hari di aplikasi nilai sekolah', body:
        p('Misalkan kamu menerima aplikasi rapor sebuah sekolah. Beginilah buku tanyamu bisa tumbuh:') +
        story('Isi buku tanya dari hari ke hari', 'Jumlah dan isinya contoh. Perhatikan bahwa tidak ada perbaikan di sepanjang jalan.',
          { at: 'Hari 1', title: 'Sebelas keheranan', text: 'Pembulatan nilai, kelas bernama “X-Lama”, tombol cetak yang muncul dua kali, dan delapan lainnya.' },
          { at: 'Hari 2', title: 'Empat terjawab sendiri', text: 'Tombol cetak ternyata untuk dua ukuran kertas. Tiga lainnya jelas setelah membaca modul sebelah.', mood: 'up' },
          { at: 'Hari 3', title: 'Tiga pertanyaan baru', text: 'Semakin paham, semakin tajam: kenapa rapor dikunci hari Kamis, padahal rapat wali kelas hari Jumat?' },
          { at: 'Sore ketiga', title: 'Penyaringan', text: 'Sepuluh yang tersisa dikelompokkan dan diurutkan menurut akibatnya.', tag: 'siap ditanyakan', mood: 'up' }) +
        p('Hari kedua dan ketiga sengaja diberi ruang. Banyak keheranan gugur sendiri begitu kamu melihat bagian lain dari sistemnya, dan kamu terhindar dari menanyakan hal yang jawabannya hanya berjarak satu berkas. Sebaliknya, pertanyaan yang bertahan sampai sore ketiga hampir pasti layak mengambil waktu orang lain.',
          'Selama tiga hari itu kamu tetap bekerja seperti biasa. Buku tanya hanya menampung yang lewat, beberapa detik setiap kali. Kalau kamu mendapati dirimu duduk khusus untuk mencari keanehan, berhentilah. Yang dicari muncul sendiri saat kamu memakai sistemnya untuk tugas nyata.') },
      { id: 'tahan', title: 'Jangan perbaiki apa pun dulu', body:
        p('Ini bagian tersulit. Menemukan pembulatan yang ganjil membuatmu ingin membetulkannya saat itu juga. Tahan. Bisa jadi rapat guru pernah sepakat bahwa selisih setengah angka dari batas lulus diberi kelonggaran. Kalau kamu “merapikannya”, sejumlah siswa berubah status tanpa ada yang memutuskan.',
          'Menunda perbaikan tiga hari juga membuat catatanmu tetap jujur. Begitu kamu mulai memperbaiki, perhatianmu menyempit ke satu baris dan sepuluh keheranan lain lewat begitu saja.',
          'Pengecualiannya jelas: kerusakan yang sedang merugikan orang. Kalau rapor siswa bisa dibuka siapa saja tanpa masuk, tidak ada gunanya menunggu hari ketiga.') },
      { id: 'saring', title: 'Menyaring yang tersisa', body:
        ol('Coret yang sudah terjawab, tetapi tulis jawabannya satu kalimat. Orang berikutnya akan heran pada hal yang sama.',
          'Gabungkan yang berasal dari sebab yang sama. Tiga pertanyaan tentang pembulatan adalah satu pertanyaan.',
          'Beri tanda pada yang menyentuh uang, nilai, atau data pribadi. Itu yang ditanyakan lebih dulu.',
          'Pisahkan selera dari kejanggalan. “Aku tidak suka nama variabelnya” boleh menunggu selamanya.',
          'Bawa sisanya ke pemegang lama sekaligus, dalam satu pertemuan.') +
        p('Kalimat pembukanya bisa seperti ini:') +
        quote('“Selama tiga hari aku mencatat hal yang bikin heran. Sebagian sudah terjawab. Tinggal [jumlah] yang tidak kutemukan di kode. Boleh kupinjam [durasi] untuk membahasnya?”') },
      { id: 'periksa', title: 'Tanda buku tanyamu berjalan', body:
        checks('Periksa di sore ketiga',
          'Setiap catatan punya letak yang bisa dibuka orang lain',
          'Pertanyaan ditulis netral, tanpa menyalahkan penulis lama',
          'Belum ada kode yang diubah gara-gara catatan ini',
          'Yang sudah terjawab menyimpan jawabannya',
          'Ada satu nama untuk setiap pertanyaan yang tersisa') +
        p('Catatan ini akan kehilangan tajinya setelah sebulan, dan itu wajar. Jangan memaksanya hidup terus. Jawaban yang penting dipindahkan ke dekat kodenya, sisanya boleh ditutup. Tugas buku tanya hanya satu: menyelamatkan pandangan orang baru sebelum kamu berhenti menjadi orang baru.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w27-06-serah-terima-tersingkat',
    title: 'Mengingat Lagi Serah Terima Tersingkat yang Kamu Alami',
    excerpt: 'Satu pesan, satu tautan, lalu sunyi. Lima pertanyaan untuk meninjau serah terima lamamu dan menemukan apa yang waktu itu lupa berpindah.',
    tags: ['Refleksi', 'Serah terima'],
    lead: 'Mungkin satu jam, mungkin satu pesan berisi tautan folder. Durasi terpendek yang pernah kamu alami menyimpan pelajaran yang lebih jujur daripada panduan mana pun.',
    sections: [
      { id: 'pilih', title: 'Pilih satu kejadian', body:
        p('Ingat satu saat ketika pekerjaan orang lain menjadi pekerjaanmu. Tidak harus aplikasi. Boleh lembar rekap piket, akun media sosial organisasi, atau jadwal katering kantor. Pilih yang paling singkat, lalu siapkan sepuluh menit dan selembar kertas.',
          'Tujuannya bukan mencari siapa yang salah. Orang yang menyerahkannya mungkin sedang dikejar hal lain, dan kamu sendiri mungkin menjawab “oke, paham” terlalu cepat. Yang dicari adalah pola tentang apa yang gampang tertinggal.') },
      { id: 'pertama', title: 'Apa yang kamu terima, dan apa yang kamu iyakan?', body:
        p('Tulis persis isi serah terimanya: tautan, kata sandi, beberapa kalimat. Lalu tulis jawabanmu waktu itu.') +
        chat('Barangkali mirip ini', 'Kedua pihak merasa percakapannya selesai dengan baik.',
          { who: 'Pemegang lama', text: 'Semua ada di folder ya. Kalau bingung kabari aja.' },
          { who: 'Kamu', text: 'Oke, aman. Makasih!', me: true }) +
        p('Kalau kamu menjawab “aman” sebelum membuka foldernya, catat itu. Artinya kesempatan bertanya kamu tutup sendiri, mungkin demi sopan santun. Kalau kamu sempat bertanya satu hal, ingat apa yang kamu tanyakan. Biasanya tentang cara memakai, jarang tentang sebabnya.') +
        p('Perhatikan juga apa yang tidak dikatakan siapa pun. Apakah ada yang menyebut kapan bantuan masih boleh diminta? Tawaran “kabari aja” terdengar terbuka, tetapi tanpa batas waktu orang jadi ragu. Seminggu kemudian kamu mungkin berpikir sudah terlambat untuk bertanya, padahal pemegang lama masih menunggu kabar dan mengira semuanya baik.') },
      { id: 'seminggu', title: 'Apa yang baru kamu tahu seminggu kemudian?', body:
        p('Inilah inti tinjauannya. Cari satu fakta yang datang terlambat, lalu cocokkan jenisnya:') +
        table(['Yang terlambat kamu tahu', 'Yang waktu itu hilang'],
          ['Ternyata tiap Jumat ada yang harus dikirim manual', 'Pekerjaan tangan'],
          ['Ternyata satu orang selalu dikecualikan', 'Pengecualian dan alasannya'],
          ['Ternyata tagihannya memakai kartu orang lain', 'Kepemilikan akun'],
          ['Ternyata cara ini dipilih karena yang lama pernah gagal', 'Sejarah kerusakan'],
          ['Ternyata ada orang yang menunggu hasilnya', 'Siapa yang bergantung']) +
        p('Kalau jawabanmu jatuh di baris yang sama lebih dari sekali dalam hidupmu, kamu sudah menemukan pertanyaan pertama yang wajib diajukan lain kali.') +
        p('Lalu tanyakan kelanjutannya: kalau fakta itu kamu ketahui sejak hari pertama, apa yang akan kamu lakukan berbeda? Kalau jawabannya “tidak ada”, serah terima singkat itu memang cukup. Kalau jawabannya “aku tidak akan menjanjikan tanggal itu” atau “aku akan menyiapkan akun baru”, kamu baru saja menaksir harga dari beberapa menit yang dihemat waktu itu.',
          'Tuliskan harganya dalam bentuk yang nyata: satu malam lembur, satu pelanggan yang menunggu, satu permintaan maaf. Lain kali seseorang berkata “singkat aja ya”, kamu punya pembanding yang lebih baik daripada rasa sungkan.') },
      { id: 'siapa', title: 'Siapa yang akhirnya memberi tahu?', body:
        p('Bedakan sumbernya. Kalau pemegang lama yang memberi tahu, berarti jalur bertanya masih terbuka, hanya terlambat dipakai. Kalau pengguna yang memberi tahu lewat keluhan, orang luar telah menanggung sebagian biaya serah terimamu. Kalau kamu menemukannya sendiri saat sesuatu rusak, kamu yang menanggung semuanya, kemungkinan pada jam yang tidak menyenangkan.',
          'Ada juga jawaban yang lebih menarik: rekan yang duduk di sebelahmu sudah tahu sejak awal. Ia tidak mengatakan apa-apa karena mengira kamu sudah diberi tahu. Itu petunjuk bahwa pengetahuannya sebetulnya ada di ruangan. Tidak ada yang tahu bahwa kamu belum memilikinya.') },
      { id: 'balik', title: 'Sekarang balik posisinya', body:
        p('Ingat serah terima terakhir ketika kamu yang pergi. Jawab dengan jujur:') +
        ul('Berapa lama yang kamu sediakan, dan siapa yang menentukan lamanya?',
          'Hal apa yang baru kamu ingat setelah pindah, lalu kamu sampaikan? Hal apa yang tidak jadi kamu sampaikan?',
          'Apakah penggantimu pernah bertanya, dan bagaimana nadamu saat menjawab?') +
        p('Kalau jawabanmu agak tidak nyaman, itu wajar. Dari kursi orang yang pergi, sembilan menit terasa cukup karena semua hal penting ada di kepalamu. Dari kursi yang ditinggali, sembilan menit yang sama terasa seperti pintu yang ditutup pelan-pelan.',
          'Kebanyakan orang pernah berada di kedua kursi, dan memakai ukuran berbeda untuk masing-masing. Menyadari perbedaan itu sudah separuh perbaikan.') },
      { id: 'langkah', title: 'Satu langkah kecil sekarang', body:
        p('Jangan berhenti pada kenangan. Pilih satu sesuai hasil tinjauanmu:') +
        ol('Kalau ada pekerjaan yang ' + b('kamu terima') + ' dan masih menyimpan lubang, kirim satu pertanyaan kepada pemegang lamanya. Terlambat setahun pun sering tetap dijawab.',
          'Kalau ada pekerjaan yang ' + b('kamu tinggalkan') + ', kirim satu fakta yang dulu lupa kamu sebut. Penggantimu mungkin sedang mencarinya.',
          'Kalau keduanya sudah rapi, tulis satu kalimat pembuka untuk serah terima berikutnya, supaya kamu tidak lagi menjawab “aman” secara otomatis.') +
        p('Contoh kalimatnya: “Sebelum kubilang aman, boleh kubuka dulu foldernya sebentar dan kutanya dua hal?” Terdengar biasa saja, dan karena biasa itulah orang mudah mengiyakannya.') },
    ],
  },
];
