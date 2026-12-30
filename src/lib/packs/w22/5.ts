import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, cycle, fig, node, ask, arr, row, anatomy, receipt, halve } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w22-25-satu-perubahan-satu-pengamatan',
    title: 'Satu Perubahan, Satu Pengamatan, Lalu Kembalikan',
    excerpt: 'Aturan yang menyebalkan ini membuat satu jam kerja hanya berisi empat percobaan. Namun setelahnya kamu punya empat jawaban yang tidak perlu diulang besok.',
    tags: ['Debugging', 'Praktik kerja'],
    lead: 'Pukul empat sore, bugnya belum ketemu, dan kamu baru saja berjanji untuk bekerja lebih pelan. Janji itu akan terasa salah selama kira-kira dua puluh menit.',
    sections: [
      { id: 'aturan', title: 'Aturan yang membuat tangan gatal', body:
        p('Laporan toko masih kurang seribu rupiah. Kode sudah kembali ke versi pagi, dan angka salahnya selalu sama. Sekarang kamu memakai satu aturan: ubah satu hal, jalankan laporan, catat angkanya, kembalikan. Baru setelah itu boleh mencoba yang berikutnya.',
          'Bagian yang menyebalkan ada di ujung. Kamu melihat percobaan pertama tidak menolong, dan tanganmu ingin langsung mencoba yang kedua di atasnya. “Nanti saja dikembalikan sekalian.” Kalimat itulah yang tadi pagi melahirkan tujuh perubahan yang tidak bisa dijelaskan.') },
      { id: 'jalan', title: 'Satu jam dengan aturan itu', body:
        p('Beginilah catatannya. Angka yang benar menurut buku tulis pemilik toko adalah 2.347.000.') +
        table(['Yang diubah', 'Laporan', 'Dibaca sebagai'],
          ['Tidak ada (titik awal)', '2.346.000', 'Kurang 1.000'],
          ['Diskon dibulatkan ke bawah', '2.346.150', 'Naik 150, seribunya tetap hilang'],
          ['Tipe angka di hitungan pajak', '2.346.000', 'Tidak berpengaruh'],
          ['Cache laporan dikosongkan', '2.346.000', 'Tidak berpengaruh']) +
        p('Baris kedua langsung menjawab misteri siang tadi. Selisih yang mengecil menjadi 850 ternyata datang dari pembulatan. Diskon yang dibulatkan ke bawah menjadi sedikit lebih kecil, sehingga totalnya naik 150. Perubahan itu tidak pernah menyentuh uang yang hilang. Ia menambah kesalahan baru ke arah berlawanan, dan dari jauh terlihat seperti kemajuan.',
          'Jawaban ini tidak mungkin muncul ketika enam perubahan lain masih menempel.') },
      { id: 'tegas', title: 'Percobaan yang jawabannya lebih tegas', body:
        p('Percobaan pertama mengatakan bahwa cara membulatkan yang baru tidak menolong. Ia belum membebaskan diskon sepenuhnya. Mungkin ada kesalahan lain di sekitar diskon yang belum terpikir.',
          'Karena itu percobaan keempat memakai cara lain. Di salinan data, semua diskon hari itu dijadikan nol, baik di daftar struk maupun di laporan. Kodenya tidak disentuh. Kalau bugnya tinggal di diskon, jarak antara keduanya harus lenyap.') +
        fig('Menyingkirkan satu bagian sekaligus', 'Angka contoh. Totalnya boleh berubah. Yang diperhatikan adalah jaraknya.',
          row(node('Dengan diskon', '2.347.000 lawan 2.346.000'), arr('nolkan'), node('Tanpa diskon', '2.391.000 lawan 2.390.000'), arr(), node('Jarak tetap 1.000', 'diskon dicoret', true))) +
        p('Tanpa satu pun diskon, seribu rupiah itu tetap hilang. Sekarang seluruh urusan diskon boleh dicoret, termasuk kesalahan diskon yang belum sempat kamu bayangkan.') },
      { id: 'kenapa', title: 'Kenapa harus satu', body:
        p('Sebuah percobaan menjawab pertanyaan “apa yang membuat hasilnya berubah?”. Kalau hanya ada satu hal yang berbeda dari titik awal, jawabannya sudah tersedia. Kalau ada dua, kamu mendapat angka tanpa pemilik.',
          'Mengembalikan perubahan punya alasan yang sama. Tanpa langkah itu, percobaan ketiga diam-diam berisi tiga perubahan, walaupun kamu merasa hanya mengubah satu.',
          'Aturan ini juga berlaku untuk hal di luar kode. Kalau di antara dua percobaan kamu menyalin data baru, mengganti tanggal laporan, atau memperbarui versi pustaka, itu perubahan juga. Bug sering “hilang sendiri” karena salah satunya bergeser tanpa dicatat.') },
      { id: 'urutan', title: 'Tersangka mana yang didahulukan', body:
        p('Karena setiap percobaan memakan waktu, urutannya layak dipikirkan. Tiga pertimbangan biasanya cukup.') +
        ul(b('Seberapa murah diuji.') + ' Mengosongkan cache butuh semenit. Dugaan seperti ini boleh didahulukan walaupun kamu tidak terlalu yakin.',
          b('Seberapa luas yang tercoret kalau gugur.') + ' Menolkan diskon membebaskan seluruh urusan diskon. Mengganti cara membulatkan hanya membebaskan satu baris.',
          b('Seberapa cocok dengan buktinya.') + ' Selisih yang tepat seribu lebih cocok dengan satu barang yang hilang daripada recehan yang menumpuk.') +
        p('Kalau dua tersangka terasa setara, ambil yang mana saja. Menimbang terlalu lama lebih mahal daripada mengujinya.') },
      { id: 'harga', title: 'Harganya memang terasa', body:
        p('Dalam satu jam kamu menguji empat hal. Tadi pagi, dalam waktu yang sama, kamu bisa mengubah tiga berkas. Dan ketika jam pulang datang, bugnya belum juga ketemu.',
          'Namun coba tulis kabar untuk pemilik toko:') +
        quote('“Belum selesai, Bu. Buku Ibu yang benar. Yang sudah pasti, ini tidak ada hubungannya dengan diskon.”') +
        p('Pesan itu lebih pendek daripada yang kamu harapkan pagi tadi. Bedanya, setiap katanya bisa kamu pertanggungjawabkan, dan besok pagi tidak ada satu pun yang perlu diperiksa ulang.',
          'Ada juga yang tidak terlihat dari luar. Empat percobaan pagi tadi membuatmu makin lelah dan makin ragu. Empat percobaan sore ini membuatmu lelah juga, tetapi setiap kali selesai kamu bisa meletakkannya. Pikiranmu tidak perlu terus memegang “tadi yang mana ya” sambil mengerjakan percobaan berikutnya.') },
      { id: 'longgar', title: 'Kapan boleh dilonggarkan', body:
        p('Dua perubahan boleh berjalan bersama kalau memang satu kesatuan, misalnya mengganti nama fungsi beserta semua pemanggilnya. Itu satu gagasan yang kebetulan tersebar di beberapa berkas.',
          'Ada juga bug yang butuh dua penyebab sekaligus. Kalau setiap perubahan tunggal tidak berpengaruh, padahal kamu yakin keduanya terlibat, cobalah berpasangan. Tetap dengan sengaja, dan tetap ditulis: “A dan B bersama”.',
          'Untuk hari ini, pilih satu tersangka dari bug yang sedang kamu pegang. Ubah, jalankan, tulis, kembalikan. Rasakan betapa ringannya percobaan kedua ketika kamu tahu persis dari mana ia berangkat.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w22-26-jadikan-nol-lalu-lihat',
    title: 'Jadikan Nol, Lalu Lihat Apakah Bugnya Ikut Pergi',
    excerpt: 'Kamu curiga pada satu bagian, tetapi kodenya rumit untuk ditelusuri. Ada cara menanyainya langsung tanpa mengubah satu baris pun: hilangkan bahannya.',
    tags: ['Debugging', 'Data uji'],
    lead: 'Jarimu sudah menuju berkas ongkos antar. Lalu kamu berhenti, membuka salinan data, dan mengetik angka nol di sana. Tinggal menekan tombol hitung.',
    sections: [
      { id: 'momen', title: 'Beberapa detik sebelum angkanya muncul', body:
        p('Pemilik laundry kiloan melapor bahwa rekap hariannya tidak cocok. Jumlah semua nota hari Selasa 1.284.500, sedangkan rekap di aplikasi 1.280.000. Kurang 4.500. Kamu curiga pada ongkos antar, karena aturannya paling berbelit: ada jarak, ada gratis ongkir di atas jumlah tertentu, ada tarif malam.',
          'Kebiasaan lama menyuruhmu membuka kodenya dan mulai membetulkan. Kali ini kamu mengambil jalan lain. Di salinan data hari Selasa, semua ongkos antar kamu jadikan nol. Kalau ongkos antar memang biangnya, selisihnya harus lenyap, karena tidak ada lagi ongkos yang bisa salah dihitung.',
          'Kamu menekan tombol hitung. Ada jeda kecil sebelum hasilnya keluar, dan rasanya berbeda dari percobaan sebelumnya. Kali ini kamu tahu persis apa arti setiap angka yang mungkin muncul.') },
      { id: 'terjadi', title: 'Apa yang sedang kamu lakukan', body:
        p('Saat mengubah kode, kamu bertanya, “Apakah perbaikan versiku benar?” Saat menolkan bahannya, kamu bertanya, “Apakah bagian ini terlibat?” Pertanyaan kedua lebih dulu, dan jauh lebih murah dijawab.') +
        fig('Tiga jawaban yang mungkin', 'Angka contoh. Ketiganya berguna, tidak ada hasil yang mubazir.',
          row(ask('Ongkos antar = 0, selisihnya?')),
          row(node('Tetap 4.500', 'ongkos antar dicoret', true), node('Menjadi 0', 'cari di ongkos antar'), node('Menjadi 2.000', 'mungkin ada dua penyebab'))) +
        p('Misalkan total nota tanpa ongkos menjadi 1.164.500 dan rekapnya 1.160.000. Kedua angka turun, jaraknya tetap 4.500. Ratusan baris aturan jarak dan tarif malam tidak perlu kamu baca hari ini.',
          'Kebalikannya juga berguna. Seandainya selisihnya lenyap, kamu tahu ke mana sisa sore ini akan dihabiskan, dan kamu membaca aturan ongkos itu dengan alasan yang jelas. Bandingkan dengan membacanya sejak awal hanya karena bagian itu terlihat paling rumit. Kode yang rumit memang sering dicurigai, padahal bug juga betah di baris yang kelihatannya sederhana.') },
      { id: 'tanda', title: 'Tanda kamu bisa memakai cara ini', body:
        ul('Yang kamu curigai adalah satu bahan yang bisa dihilangkan: diskon, pajak, ongkos, lampiran, foto, filter.',
          'Kode di bagian itu panjang, atau ditulis orang lain.',
          'Kamu punya dua angka untuk dibandingkan, seperti nota lawan rekap.',
          'Dugaanmu terasa kuat, dan kamu mulai ingin membuktikannya benar.') +
        p('Butir terakhir adalah alasan yang bagus untuk memilih percobaan yang tegas. Mengutak-atik kode memberi banyak ruang untuk berkata “mungkin kurang sedikit lagi”. Angka nol tidak memberi ruang itu.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        ol(b('Salin datanya.') + ' Jangan pernah menolkan apa pun di data asli pelanggan. Kalau salinannya berisi nama dan alamat, samarkan dulu.',
          b('Pastikan bugnya ikut tersalin.') + ' Hitung sekali tanpa mengubah apa-apa. Selisihnya harus 4.500 juga.',
          b('Tulis tebakanmu.') + ' “Kalau ongkos antar terlibat, selisihnya hilang atau berubah.”',
          b('Nolkan di kedua sisi.') + ' Daftar nota dan rekap harus memakai bahan yang sama. Kalau hanya satu sisi yang dinolkan, jaraknya pasti berubah dan kamu akan menuduh orang yang salah.',
          b('Hitung, catat, kembalikan.') + ' Salinan yang sudah diubah jangan dipakai untuk percobaan berikutnya.') +
        chat('Kabar ke rekan setelahnya', 'Pendek, dan rekanmu bisa langsung melanjutkan.',
          { who: 'Rekan', text: 'Jadi ongkos antarnya yang salah?' },
          { who: 'Kamu', text: 'Sudah kunolkan semua. Selisihnya tetap 4.500, jadi bukan dari sana.', me: true },
          { who: 'Rekan', text: 'Berarti sisa kiloan dan layanan kilat?' },
          { who: 'Kamu', text: 'Iya. Kiloan dulu.', me: true }) },
      { id: 'jebakan', title: 'Kalau selisihnya benar-benar hilang', body:
        p('Kegembiraannya wajar, tetapi baca hasilnya dengan hati-hati. Selisih yang hilang berarti ongkos antar diperlukan agar bug muncul. Belum tentu rumus ongkosnya yang keliru. Bisa saja nota berongkos disimpan lewat jalur berbeda, lalu jalur itu yang melewatkan satu nota.',
          'Langkah lanjutannya masih sejenis: kembalikan ongkos hanya untuk separuh nota, atau isi semua ongkos dengan angka bulat yang sama. Dengan begitu kamu mendekati nota yang bermasalah tanpa menebak rumusnya.') },
      { id: 'cocok', title: 'Kenapa nol lebih baik daripada angka lain', body:
        p('Kamu juga bisa mengganti semua ongkos dengan 10.000. Itu tetap percobaan yang sah, tetapi ongkosnya masih ikut dijumlahkan, masih melewati aturan jarak, dan masih bisa salah. Dengan nol, pengaruhnya pada total benar-benar hilang.',
          'Ada satu hal yang perlu dicek. Sebagian kode memperlakukan nol secara istimewa, misalnya melompati nota tanpa ongkos. Kalau selisihnya malah membesar setelah dinolkan, jangan panik. Coba ulangi dengan ongkos seribu rupiah untuk semua nota, lalu bandingkan. Bedanya akan menunjukkan apakah nol itu sendiri punya jalur khusus.') },
      { id: 'lain', title: 'Bentuk lain dari angka nol', body:
        p('Tidak semua bagian punya angka. Untuk halaman yang lambat, “nol” bisa berarti menampilkan halaman tanpa gambar. Untuk email yang gagal terkirim, mengirimnya tanpa lampiran. Untuk tampilan yang berantakan, membuka halaman dengan satu komponen dimatikan.',
          'Cara ini kurang cocok ketika bagian yang dicurigai tidak bisa dilepas, misalnya proses masuk yang dibutuhkan semua halaman. Di sana lebih baik mengganti bahannya dengan nilai paling sederhana yang kamu tahu benar.',
          'Lihat bug yang sedang terbuka di layarmu. Bahan mana yang paling kamu curigai, dan apa bentuk nolnya?') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w22-27-dugaan-gugur-adalah-hasil',
    title: 'Dugaan yang Gugur Juga Termasuk Hasil Kerja',
    excerpt: 'Sehari mencari tanpa menemukan terasa seperti hari yang hilang. Lihat catatannya: kalau tiga dugaan benar-benar gugur, besok wilayahnya jauh lebih sempit.',
    tags: ['Debugging', 'Cara berpikir'],
    lead: 'Orang yang alergi makanan jarang langsung tahu penyebabnya. Ia menghentikan udang seminggu, dan masih gatal. Minggu itu tidak sia-sia: udang boleh kembali ke piring.',
    sections: [
      { id: 'piring', title: 'Yang didapat dari minggu yang gagal', body:
        p('Seminggu tanpa udang tidak menjawab “apa penyebabnya”. Ia menjawab pertanyaan lain yang sama pentingnya: “apa yang tidak perlu kucurigai lagi?” Dengan jawaban itu, minggu berikutnya bisa dipakai untuk kacang.',
          'Mencari bug berjalan dengan cara yang sama, tetapi kita jarang merayakannya. Pada akhir hari kita hanya punya dua kotak, “ketemu” dan “belum”. Semua yang terjadi di antaranya hilang dari cerita.') },
      { id: 'prinsip', title: 'Kenapa kegagalan bisa bernilai', body:
        p('Setiap bug punya daftar kemungkinan penyebab. Awalnya daftar itu panjang dan sebagian besar tidak kamu ketahui. Menemukan bug berarti menyusutkan daftar sampai tersisa satu. Ada dua cara menyusutkannya: menunjuk pelaku, atau mencoret yang tidak terlibat.',
          'Cara pertama lebih menyenangkan. Cara kedua lebih sering terjadi, dan coretannya bersifat menetap selama titik awalnya tidak berubah.') +
        halve('Pengingat imunisasi yang tidak terkirim', 'Angka contoh: jumlah tempat yang masih mungkin menyimpan bug di akhir tiap percobaan.',
          [12, 'Awal: 12 langkah antara jadwal dan HP orang tua'],
          [8, 'Nomor HP tersimpan benar, 4 langkah dicoret'],
          [5, 'Penjadwal berjalan tepat waktu, 3 dicoret'],
          [3, 'Pesan uji ke nomor yang sama sampai, 2 dicoret']) +
        p('Pada contoh di atas, bugnya belum ditemukan sampai sore. Meski begitu, orang yang melanjutkan besok hanya punya tiga tempat untuk diperiksa. Itulah hasil kerja hari ini.') },
      { id: 'syarat', title: 'Dua syarat supaya boleh dicoret', body:
        p('Coretan yang salah lebih berbahaya daripada tidak mencoret sama sekali, karena kamu akan mengelilingi tempat yang benar tanpa pernah menengoknya lagi. Jadi periksa dua hal.') +
        ul(b('Diuji sendirian.') + ' Kalau dua dugaan diuji bersamaan dan hasilnya campur aduk, keduanya tetap di daftar. Besok keduanya harus diulang.',
          b('Ujinya sanggup menangkap.') + ' Tanyakan: seandainya dugaan ini benar, apakah percobaanku pasti memperlihatkannya? Kalau jawabannya “belum tentu”, tulis “belum terbukti”, jangan dicoret.') +
        p('Contoh untuk syarat kedua: kamu mengirim pesan uji pukul dua siang dan sampai. Keluhannya terjadi pukul enam pagi, ketika ribuan pesan dikirim bersamaan. Percobaanmu mencoret “nomornya salah”, tetapi tidak mencoret “antreannya penuh”.') },
      { id: 'tulis', title: 'Cara menulis coretan', body:
        p('Coretan yang hanya tersimpan di kepala akan diragukan lagi besok pagi. Tulis dengan bentuk yang bisa diperiksa orang lain.') +
        vs('Dua catatan tentang percobaan yang sama', 'Akan diulang besok', 'Boleh dipercaya besok',
          ['“Nomor HP kayaknya aman.”', 'Nomor 40 orang tua dicocokkan dengan formulir, semua sama.'],
          ['“Penjadwal sudah dicek.”', 'Penjadwal jalan 06.00 pada tanggal 3, 4, dan 5. Ada di log.'],
          ['“Bukan jaringan.”', 'Pesan uji 14.05 sampai. Pukul 06.00 belum diuji.']) +
        p('Kolom kanan menyebut apa yang dilakukan dan sejauh mana ia berlaku. Baris terakhir bahkan mengakui bagian yang belum tertutup, dan justru di sanalah percobaan besok sebaiknya dimulai.') },
      { id: 'lain', title: 'Di luar kode', body:
        p('Tukang ledeng yang mencari kebocoran menutup keran satu per satu dan memperhatikan meteran. Setiap keran yang ditutup tanpa menghentikan putaran meteran adalah satu ruangan yang tidak perlu dibongkar lantainya. Pemilik rumah mungkin tidak melihat hasil apa pun sampai siang. Tukangnya tahu bahwa dapur dan kamar mandi depan sudah selamat.',
          'Hal serupa terjadi saat kamu mencari kunci motor. Orang yang tergesa memeriksa meja, tas, meja lagi, lalu tas lagi. Orang yang tenang mengosongkan tas sekali sampai dasar, lalu tidak kembali ke sana. Keduanya sama-sama belum menemukan kunci pada menit kelima, tetapi hanya satu yang sedang mendekat.') },
      { id: 'hari', title: 'Menghitung hari dengan cara lain', body:
        p('Kalau kamu bekerja dalam tim, gagasan ini mengubah cara melaporkan kemajuan. “Belum ketemu” terdengar sama pada hari Selasa dan Rabu, sehingga orang mengira kamu berjalan di tempat. Bandingkan dengan “Selasa tersisa lima tempat, Rabu tersisa dua”. Isinya sama-sama belum selesai, tetapi arahnya terlihat.',
          'Laporan seperti itu juga memudahkan orang menolong. Rekan yang punya waktu setengah jam bisa mengambil salah satu dari dua tempat yang tersisa. Ia tidak perlu mulai dari pertanyaan “sudah dicek belum ini?” untuk dua belas hal, dan kamu tidak perlu menjawabnya satu per satu dengan nada yang makin pendek.',
          'Untuk dirimu sendiri, daftar yang menyusut memberi alasan untuk berhenti pada jam pulang. Pekerjaannya bisa diletakkan, karena besok kamu tahu persis harus mengangkatnya dari sebelah mana.') },
      { id: 'batas', title: 'Batasnya', body:
        p('Gagasan ini bisa disalahgunakan untuk menghibur diri. Mencoret hal yang tidak pernah dicurigai siapa pun memang menambah coretan, tetapi hampir tidak menyempitkan apa-apa. Dugaan yang baik adalah yang kalau gugur pun membuang wilayah luas.',
          'Coretan juga bisa kedaluwarsa. Setelah ada rilis baru, perubahan pengaturan, atau data yang berbeda, yang dulu bersih belum tentu masih bersih. Karena itu tanggal dan versi ikut ditulis.',
          'Sebelum pulang nanti, coba akhiri hari dengan satu kalimat: “Hari ini aku jadi tahu bahwa penyebabnya tidak ada di ….” Kalau kalimat itu bisa kamu lengkapi dengan jujur, harimu berisi.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w22-28-mitos-satu-per-satu-itu-lambat',
    title: 'Mitos: Mengubah Satu per Satu Itu Lambat',
    excerpt: 'Lambat dihitung dari apa? Dari berkas yang diubah per jam, memang iya. Dari hal yang kamu ketahui per jam, hitungannya berbalik. Ini perbandingannya.',
    tags: ['Debugging', 'Praktik kerja'],
    lead: 'Halaman pencarian jadwal kapal butuh delapan detik untuk terbuka. Kamu punya lima ide untuk mempercepatnya, satu jam sebelum rapat, dan godaan untuk memasang kelimanya sekaligus.',
    sections: [
      { id: 'benar', title: 'Kenapa anggapan ini terasa benar', body:
        p('Lima ide dipasang bersama hanya butuh satu kali menjalankan aplikasi. Lima ide dipasang bergantian butuh lima kali, ditambah lima kali membatalkan. Hitungan di atas kertas jelas memenangkan cara pertama.',
          'Ada juga soal penampilan. Orang yang mengubah lima berkas dalam satu jam terlihat bergerak. Orang yang mengubah satu baris, menunggu, menulis angka, lalu menghapus lagi barisnya terlihat ragu-ragu. Kalau atasanmu lewat, kamu lebih suka terlihat seperti yang pertama.') },
      { id: 'hitung', title: 'Hitungan yang ikut memasukkan akhirnya', body:
        p('Mari teruskan ceritanya. Kamu memasang kelima ide, dan halaman itu sekarang terbuka dalam tujuh detik. Lebih cepat sedikit. Lalu apa? Satu ide mungkin menolong tiga detik, sementara ide lain memperlambat dua detik. Mungkin keempat ide lain tidak berguna, dan kini kodemu memuat empat kerumitan tanpa manfaat.') +
        receipt('Struk untuk “sekalian saja”', 'Angka contoh, satu percobaan dihitung delapan menit.', 'sekitar 85 menit',
          ['Memasang lima ide', '25 menit'],
          ['Sekali menjalankan dan mengukur', '8 menit'],
          ['Menebak mana yang berpengaruh', '12 menit'],
          ['Membongkar dan menguji satu per satu', '40 menit']) +
        p('Baris terakhir adalah pekerjaan yang ingin kamu hindari sejak awal. Ia hanya pindah ke belakang, dan dikerjakan ketika kamu sudah lelah. Kalau dikerjakan di depan, tiga baris pertama sebagian besar tidak perlu ada.') },
      { id: 'ongkos', title: 'Ongkos yang datang belakangan', body:
        p('Struk itu belum memuat semuanya. Lima ide yang dibiarkan menempel akan ikut masuk ke aplikasi, dan orang lain harus membacanya. Beberapa bulan lagi seseorang ingin mengubah halaman jadwal, menemukan cache di sana, lalu bertanya untuk apa. Kamu sudah lupa. Ia tidak berani menghapusnya, dan kerumitan itu tinggal selamanya.',
          'Ada juga ongkos pada pelajaran. Setelah sore yang serba sekaligus, kamu tahu halaman itu sekarang sedikit lebih cepat. Kamu tidak tahu kenapa. Ketika halaman lain melambat bulan depan, tidak ada yang bisa kamu bawa ke sana selain lima ide yang sama.') },
      { id: 'ukuran', title: 'Ganti ukurannya', body:
        p('Pekerjaan mencari bug menghasilkan pengetahuan. Jadi satuannya pun seharusnya pengetahuan: berapa hal yang sekarang kamu tahu pasti, yang satu jam lalu belum?') +
        table(['Dalam satu jam', 'Sekaligus', 'Satu per satu'],
          ['Berkas yang disentuh', '5', '1 sampai 4, lalu dikembalikan'],
          ['Hal yang diketahui pasti', 'Hampir nol', '4 sampai 5'],
          ['Kode yang tersisa', 'Semua ide, berguna atau tidak', 'Hanya yang terbukti menolong'],
          ['Bisa diceritakan ke orang lain', '“Agak mendingan”', '“Indeks menghemat 3 detik, cache malah memperlambat”']) +
        p('Pada contoh jadwal kapal, misalkan pengukuran bergantian menunjukkan bahwa menambahkan indeks memangkas waktu dari delapan menjadi lima detik, sedangkan cache yang kamu banggakan malah menambah dua detik karena salah tempat. Cache dan tiga ide lain bisa dibuang sebelum masuk ke kode. Rekan yang meninjau perubahanmu membaca satu baris, dan tidak seorang pun bertanya setahun lagi kenapa ada cache yang tidak jelas gunanya.') },
      { id: 'kadang', title: 'Kapan mitos ini ada benarnya', body:
        p('Ada keadaan ketika satu percobaan memang mahal. Membangun ulang aplikasi butuh empat puluh menit, atau bugnya hanya muncul di perangkat yang dipinjam sampai sore. Di sini pengelompokan masuk akal, asal dilakukan dengan sengaja.',
          'Caranya: gabungkan beberapa tersangka dalam satu percobaan untuk ' + b('mencoret') + ', lalu pecah hanya kalau hasilnya berubah. Kalau lima hal diganti sekaligus dan bugnya tidak bergeser sama sekali, kelimanya hampir pasti tidak terlibat, kecuali pengaruhnya kebetulan saling meniadakan. Kalau bugnya bergeser, bagi kelompoknya menjadi dua dan ulangi.') +
        vs('Sekaligus yang sembrono, sekaligus yang sengaja', 'Berharap', 'Mencoret',
          ['Semoga salah satunya kena', 'Mari lihat apakah kelompok ini bersih'],
          ['Tidak ada catatan isinya', 'Isi kelompok ditulis dulu'],
          ['Hasil membaik, lalu berhenti', 'Hasil berubah, lalu dipecah']) +
        p('Satu pengecualian lagi: ketika layanan sedang mati dan banyak orang terdampak. Memulihkan lebih penting daripada memahami. Lakukan yang paling mungkin memulihkan, catat semuanya, dan pahami setelah keadaan tenang.') },
      { id: 'ganti', title: 'Yang lebih baik dipercaya', body:
        p('Percepat putarannya, jangan pertebal isinya. Kalau satu percobaan butuh delapan menit, tanyakan apa yang membuatnya delapan. Mungkin kamu memuat data setahun padahal sehari cukup. Mungkin kamu mengklik enam layar padahal satu perintah bisa memanggil bagian itu langsung.',
          'Memotong percobaan dari delapan menit menjadi satu menit membuat cara satu per satu terasa lebih cepat daripada cara apa pun. Jadi hari ini, sebelum mencoba ide berikutnya, pakai sepuluh menit untuk memperpendek jarak antara “ubah” dan “lihat hasilnya”.') +
        ul('Perkecil datanya sampai bugnya masih muncul, lalu berhenti mengecilkan.',
          'Panggil bagian yang dicurigai langsung dari skrip atau tes, tanpa lewat layar.',
          'Cetak angka yang kamu butuhkan di baris terakhir, supaya tidak perlu dicari.') +
        p('Sebagai patokan, kalau kamu sempat membuka media sosial sambil menunggu hasil, percobaannya masih terlalu panjang.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w22-29-putaran-empat-langkah',
    title: 'Putaran Empat Langkah, dari Bug sampai Biangnya',
    excerpt: 'Ubah, jalankan, catat, kembalikan. Kita jalankan putaran ini tiga kali pada nilai rapor yang keliru, lengkap dengan perintah dan catatan setiap putarannya.',
    tags: ['Debugging', 'Git'],
    lead: 'Nilai akhir seorang siswa tertulis 78. Guru yang menghitung dengan kalkulator mendapat 79,5. Kita akan mencari satu setengah poin itu dalam tiga putaran.',
    sections: [
      { id: 'putaran', title: 'Bentuk putarannya', body:
        cycle('Satu percobaan utuh', 'Berhenti hanya di antara putaran, jangan di tengahnya.', 'Titik awal',
          ['Ubah satu hal', 'di kode atau di salinan data'],
          ['Jalankan', 'langkah yang sama yang memunculkan bug'],
          ['Catat', 'termasuk kalau tidak ada yang berubah'],
          ['Kembalikan', 'lalu pastikan sudah kembali']) +
        p('Langkah keempat paling sering dilewati. Tanpanya, percobaan berikutnya menguji dua hal sekaligus dan kamu tidak menyadarinya.') },
      { id: 'siap', title: 'Persiapan: lima menit', body:
        p('Kumpulkan bahan bug ini di satu tempat. Siswa itu punya nilai tugas 90, ujian tengah semester 70, dan ujian akhir 75. Bobot yang berlaku tahun ini 40, 30, dan 30 persen. Jadi hitungan guru benar: 36 + 21 + 22,5 = 79,5.',
          'Lalu pastikan kodenya bersih dan catat titik awalnya:') +
        pre('git status            # harus: nothing to commit\nnode hitung-nilai.js  # siswa contoh -> 78') +
        p('Berkas ' + c('hitung-nilai.js') + ' di sini hanyalah skrip kecil yang memanggil fungsi nilai akhir untuk satu siswa. Membuatnya makan beberapa menit, dan setelah itu setiap putaran berlangsung dalam hitungan detik. Kamu tidak perlu masuk sebagai guru, memilih kelas, lalu mencari nama siswanya berulang kali.') },
      { id: 'satu', title: 'Putaran 1: pembulatan', body:
        ol(b('Ubah:') + ' tampilkan dua angka di belakang koma, tanpa pembulatan.',
          b('Jalankan:') + ' keluar 78,00.',
          b('Catat:') + ' “Tanpa pembulatan tetap 78,00. Bukan pembulatan.”',
          b('Kembalikan:') + ' batalkan perubahan, jalankan lagi, muncul 78.') +
        p('Untuk mengembalikan, kamu bisa memakai Git kalau tidak ada pekerjaan lain yang belum disimpan:') +
        pre('git restore .         # membuang ubahan di berkas yang dilacak\ngit diff              # harus kosong') +
        p('Hati-hati, ' + c('git restore .') + ' menghapus ubahan yang belum di-commit tanpa bertanya. Itu sebabnya persiapan tadi meminta kode yang bersih. Kalau ubahannya mungkin berguna, simpan dulu dengan ' + c('git stash') + '.') },
      { id: 'dua', title: 'Putaran 2: nilai tugas', body:
        p('Dugaan berikutnya, nilai tugas yang terbaca bukan 90. Daripada menelusuri dari mana angkanya datang, ganti bahannya di skrip contoh: tugas 90 menjadi 100. Kalau bobotnya 40 persen, hasilnya harus naik 4 poin.',
          'Yang keluar 81. Naiknya hanya 3.',
          'Hasil ini tidak sesuai dugaan mana pun, dan justru paling berharga. Nilai tugasnya terbaca, sebab hasilnya ikut bergerak. Yang salah adalah seberapa besar pengaruhnya. Kenaikan 3 dari 10 poin berarti bobot tugas yang dipakai 30 persen.') +
        quote('Catatan putaran 2: tugas +10 membuat hasil +3, seharusnya +4. Nilai tugas terbaca. Curiga bobot.') },
      { id: 'tiga', title: 'Putaran 3: bobot', body:
        p('Kembalikan nilai tugas ke 90, lalu pastikan keluar 78 lagi. Sekarang ubah satu hal: masukkan bobot 40, 30, 30 langsung ke fungsi, tanpa mengambilnya dari pengaturan. Hasilnya 79,5. Cocok dengan kalkulator guru.',
          'Kembalikan juga perubahan ini, karena bobot yang diketik langsung hanyalah alat uji. Baru setelah itu lihat pengaturannya. Ternyata kelas ini masih memakai bobot tahun lalu, yaitu 30, 30, 40. Periksa: 27 + 21 + 30 = 78. Angka yang salah pun kini punya penjelasan yang pas.') +
        table(['Putaran', 'Ubahan', 'Hasil', 'Kesimpulan'],
          ['0', 'Tidak ada', '78', 'Titik awal'],
          ['1', 'Tanpa pembulatan', '78,00', 'Pembulatan dicoret'],
          ['2', 'Tugas 90 jadi 100', '81', 'Bobot tugas 30%'],
          ['3', 'Bobot 40/30/30', '79,5', 'Bobot lama masih dipakai']) },
      { id: 'belajar', title: 'Yang membuat tiga putaran cukup', body:
        p('Perhatikan bahwa kamu tidak menebak dengan tepat sejak awal. Dugaan pertama meleset, dan dugaan kedua terbantah separuhnya. Putarannya tetap maju karena setiap hasil dibaca terhadap titik awal yang sama, yaitu 78.',
          'Bayangkan putaran kedua dijalankan tanpa mengembalikan putaran pertama. Kamu akan melihat 81,00, lalu bertanya-tanya apakah kenaikan tiga poin itu datang dari nilai tugas atau dari pembulatan yang tadi dimatikan. Petunjuk paling penting di seluruh pencarian ini akan tenggelam dalam keraguan kecil.',
          'Perbaikannya sendiri tinggal satu langkah: bobot kelas itu diperbarui. Setelahnya periksa kelas lain, karena pengaturan lama jarang tertinggal di satu tempat saja. Kalau ada tiga kelas dengan bobot tahun lalu, tiket ini sebenarnya milik lebih dari satu siswa.') },
      { id: 'pakai', title: 'Bawa ke bugmu sendiri', body:
        checks('Sebelum masuk putaran berikutnya',
          'Hanya satu hal yang berbeda dari titik awal.',
          'Hasilnya sudah kutulis, walaupun membosankan.',
          'Ubahannya sudah dikembalikan.',
          'Aku menjalankan ulang dan melihat angka salah yang semula.') +
        p('Pada bug yang muncul sesekali, langkah “jalankan” berarti menjalankan berkali-kali, dan catatannya berupa kekerapan. Pada percobaan yang mengubah data, langkah “kembalikan” berarti memuat ulang salinan data, karena Git tidak menyentuh basis datamu.',
          'Mulailah dari skrip kecil yang memunculkan bugnya dalam satu perintah. Tanpa itu putaran ini terasa berat, dan kamu akan kembali menumpuk perubahan.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w22-30-kabar-saat-bug-belum-ketemu',
    title: 'Apa yang Kamu Tulis Saat Bugnya Belum Ketemu?',
    excerpt: 'Hari sudah sore dan pelapor menunggu kabar. Lima pertanyaan untuk menengok pesan yang biasa kamu kirim, dan satu susunan yang tidak akan kamu sesali besok.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Buka aplikasi pesanmu dan cari kata “besok”. Di antara janji makan siang dan jadwal futsal, mungkin ada satu janji perbaikan yang kamu tulis ketika sebenarnya belum tahu apa-apa.',
    sections: [
      { id: 'layar', title: 'Kotak pesan yang masih kosong', body:
        p('Bendahara RT memakai aplikasimu untuk mencatat iuran. Siang tadi ia menulis bahwa tiga warga yang sudah membayar masih ditandai menunggak. Sekarang pukul lima kurang sepuluh. Kamu sudah mencari sejak siang dan belum menemukan sebabnya.',
          'Kamu mengetik satu kalimat, menghapusnya, mengetik lagi. Apa yang kamu tulis pada saat seperti ini bercerita banyak tentang caramu menghadapi ketidaktahuan. Mari menengoknya tanpa menghakimi.') },
      { id: 'pertanyaan', title: 'Lima pertanyaan', body:
        ol(b('Seperti apa bunyi pesan terakhirmu saat belum selesai?') + ' Cari yang asli, jangan mengandalkan ingatan. Biasanya ingatan kita lebih rapi daripada pesannya.',
          b('Apakah ada tanggal atau jam di dalamnya?') + ' Kalau ada, dari mana angka itu berasal? Dari rencana, atau dari keinginan supaya orang itu tenang?',
          b('Apa yang bisa dilakukan penerima setelah membacanya?') + ' Bendahara tadi harus memutuskan malam ini apakah surat tagihan jadi dibagikan. Apakah pesanmu menolongnya memutuskan?',
          b('Pernahkah kamu memilih diam?') + ' Berapa lama, dan apa yang akhirnya membuatmu bicara?',
          b('Kalau pesan itu dibacakan keras besok pagi, bagian mana yang ingin kamu ralat?')) },
      { id: 'cermin', title: 'Apa yang terungkap', body:
        table(['Kalau kamu biasa menulis...', 'Kemungkinan artinya', 'Yang bisa digeser'],
          ['“Sebentar lagi beres”', 'Kamu menenangkan dengan perkiraan yang belum ada dasarnya', 'Ganti dengan waktu kabar berikutnya'],
          ['“Masih dicek ya”', 'Jujur, tetapi kosong. Penerima tidak tahu harus apa', 'Tambahkan satu hal yang sudah pasti'],
          ['Tiga paragraf istilah teknis', 'Kamu ingin usahamu terlihat', 'Pindahkan rinciannya ke tiket'],
          ['Tidak menulis apa-apa', 'Kamu menunggu sampai punya kabar baik', 'Kabar belum selesai tetaplah kabar']) +
        p('Tidak ada pola yang memalukan di sini. Semuanya lahir dari niat yang baik: menenangkan, tidak mengganggu, menunjukkan kerja keras. Hanya saja penerima di seberang biasanya butuh sesuatu yang lebih sederhana, yaitu tahu apa yang boleh ia percaya malam ini.') },
      { id: 'susunan', title: 'Satu pesan, empat bagian', body:
        anatomy('Kabar yang aman dikirim sore ini', 'Contoh untuk bendahara RT. Tidak ada bagian yang berisi harapan.',
          ['Belum selesai, Bu.', 'Keadaan sebenarnya, di kalimat pertama. Penerima tidak perlu mencarinya.'],
          ['Uang ketiga warga itu tercatat masuk, yang salah hanya tandanya.', 'Satu hal yang sudah pasti, dalam bahasa penerima.'],
          ['Tolong surat tagihannya jangan dibagikan dulu.', 'Yang bisa ia lakukan malam ini.'],
          ['Besok sebelum pukul 10 saya kabari lagi, selesai atau belum.', 'Janji yang sanggup kamu tepati, karena isinya kabar.']) +
        p('Perhatikan bagian keempat. Kamu tidak tahu kapan bugnya ketemu, tetapi kamu tahu kapan bisa mengirim pesan. Janji tentang kabar ada dalam kendalimu. Janji tentang perbaikan belum.',
          'Bagian kedua pun hanya mungkin ditulis kalau hari itu ada yang benar-benar kamu pastikan. Kalau kamu kesulitan mengisinya, itu petunjuk tentang cara mencarimu. Barangkali siang tadi banyak hal yang diubah, tetapi tidak satu pun diperiksa sampai pasti.') },
      { id: 'penerima', title: 'Baca dari kursi penerima', body:
        p('Sekarang tukar tempat duduk. Kamu bendahara itu, sedang memasak, dan HP bergetar. Kamu membaca “masih dicek ya, sabar”. Pikiranmu langsung penuh: apakah uangnya hilang, apakah harus menelepon tiga warga, apakah buku kas perlu dihitung ulang malam ini?',
          'Lalu bayangkan membaca pesan dengan empat bagian tadi. Kabarnya sama-sama belum selesai. Namun kamu bisa meletakkan HP dan kembali memasak, karena semua pertanyaan yang muncul sudah punya jawaban.',
          'Itulah ukuran yang bisa kamu pakai sebelum menekan kirim: setelah membaca ini, apakah ia bisa meletakkan HP-nya?') },
      { id: 'sulit', title: 'Saat jujur terasa berisiko', body:
        p('Mungkin kamu bekerja di tempat yang tidak ramah pada kata “belum”. Pesan jujur dibalas dengan “kok lama?”. Di sana kamu bisa tetap jujur sambil memberi pegangan: sebutkan apa yang sudah dicoret dan apa yang diperiksa berikutnya. Orang lebih sabar menghadapi “belum” yang jelas arahnya.',
          'Ada juga keadaan yang butuh lebih dari satu pesan sore. Kalau uang orang terus terpotong atau data terus rusak selama kamu mencari, jangan menunggu pukul lima. Kabari seketika, dan minta bantuan untuk menghentikan kerusakannya dulu.') },
      { id: 'langkah', title: 'Satu langkah kecil', body:
        p('Ambil pesan “belum selesai” terakhir yang kamu temukan tadi. Tulis ulang dengan empat bagian di atas, walaupun tidak akan dikirim. Simpan sebagai catatan di HP dengan judul “kabar sore”.',
          'Lain kali, ketika jarum jam mendekati lima dan kepalamu penuh, kamu tinggal mengisi bagian yang kosong. Bendahara RT itu mungkin tetap kecewa karena belum beres. Tetapi ia tahu surat tagihan tidak perlu dibagikan, dan tiga warganya tidak perlu tersinggung.') },
    ],
  },
];
