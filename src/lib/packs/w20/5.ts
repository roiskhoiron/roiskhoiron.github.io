import { p, ul, ol, b, table, fig, node, arr, row, loop, vs, checks, chat, story, cycle, range, receipt, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w20-25-kabar-yang-berutang',
    title: 'Setiap Kabar Pertama Meninggalkan Utang Kabar Kedua',
    excerpt: 'Begitu kamu menulis “kabar lagi pukul 17.15”, ada orang yang menunggu jam itu. Cara menjaga jadwal kabar tanpa mengganggu orang yang sedang memperbaiki.',
    tags: ['Insiden', 'Kebiasaan kerja'],
    lead: 'Mengirim kabar pertama terasa seperti garis akhir. Sebenarnya kamu baru menandatangani jadwal, dan jadwal itu berjalan dengan atau tanpa kemajuan perbaikan.',
    sections: [
      { id: 'utang', title: 'Satu kalimat, satu kewajiban', body:
        p('Aplikasi klaim asuransi kesehatan tidak bisa menerima unggahan kuitansi. Kamu sudah mengirim kabar yang baik: apa yang gagal, ke mana kuitansi bisa dititipkan sementara, dan “kabar lagi pukul 10.30, selesai atau belum”. Pesan yang masuk mereda. Semua orang bernapas.',
          'Pada saat itulah kewajiban barunya mudah terlupa. Di luar sana ada orang yang benar-benar melihat jam. Ia menunda perjalanan ke kantor cabang karena percaya bahwa pukul 10.30 ia akan tahu sesuatu. Kalau pukul 10.31 kosong, ia kembali ke pertanyaan awal, kali ini dengan alasan untuk tidak percaya.') },
      { id: 'pembagian', title: 'Yang menjaga jam dan yang mencari penyebab', body:
        p('Jadwal kabar sulit dijaga oleh orang yang sedang memperbaiki. Kepalanya penuh, dan setiap menit terasa seperti menit yang hampir berhasil. Jadi pisahkan: satu orang memegang jam, yang lain memegang masalahnya.',
          'Kesepakatannya bisa sangat sederhana. Pemegang jam memasang alarm beberapa menit sebelum waktu yang dijanjikan. Saat alarm berbunyi, ia boleh menyela siapa pun dengan satu pertanyaan: ' + b('“Apa yang sudah pasti?”') + ' Di luar saat itu, ia tidak bertanya apa-apa.') +
        table(['Tanpa kesepakatan', 'Dengan kesepakatan'],
          ['Disela kapan saja', 'Disela pada jam yang diketahui'],
          ['Ditanya “sudah sampai mana?”', 'Ditanya “apa yang sudah pasti?”'],
          ['Setiap orang bertanya sendiri', 'Satu orang bertanya untuk semua'],
          ['Jawabannya bebas, sering panjang', 'Jawabannya satu atau dua fakta']) +
        p('Sela seperti ini tetap mengganggu. Bedanya, gangguannya pendek dan bisa diperkirakan, sehingga orang yang memperbaiki bisa bersiap menjawab.') },
      { id: 'tiga', title: 'Bentuk tiga kabar berturut-turut', body:
        story('Dari gangguan sampai penutup', 'Contoh untuk klaim asuransi. Isi setiap kabar hanya berupa hal yang sudah pasti pada menit itu.',
          { at: '10.05', title: 'Kabar pertama', text: 'Unggah kuitansi gagal sejak sekitar 09.30. Kirim fotonya lewat surel klaim. Kabar lagi 10.30.' },
          { at: '10.30', title: 'Kabar kedua', text: 'Kuitansi lewat surel sudah mulai diproses. Unggahan di aplikasi belum bisa. Kabar lagi 11.00.' },
          { at: '11.00', title: 'Kabar penutup', text: 'Unggahan sudah normal. Yang sudah mengirim lewat surel tidak perlu mengunggah lagi.', mood: 'up' }) +
        p('Lihat kabar kedua. Kerusakannya belum beres, tetapi pembaca mendapat sesuatu yang baru: jalan sementaranya terbukti bekerja. Hampir selalu ada satu fakta seperti itu kalau kamu menanyakannya dengan cara yang tepat.') },
      { id: 'penutup', title: 'Kabar terakhir punya tugas sendiri', body:
        p('Banyak tim rajin mengabari selama gangguan, lalu diam ketika sudah pulih. Dari dalam, pemulihan terasa jelas. Dari luar, orang masih mengirim kuitansi lewat surel karena tidak ada yang memberi tahu bahwa aplikasinya sudah bisa dipakai.',
          'Kabar penutup menjawab tiga hal: bahwa layanannya sudah normal, apa yang terjadi dengan orang yang memakai jalan sementara, dan apa yang masih tersisa. Kalau ada klaim yang tercatat dua kali dan perlu dirapikan, sebutkan, berikut kapan mereka akan dihubungi. Itu menjadi utang baru dengan jam yang baru.') },
      { id: 'harga', title: 'Harga dari menepati jadwal', body:
        p('Jadwal ini tidak gratis. Ada satu orang yang sebagian perhatiannya tersita sampai gangguan selesai. Kabar tetap harus dikirim saat isinya terasa memalukan karena belum ada kemajuan. Semua orang yang memperbaiki harus rela berhenti sebentar pada menit yang tidak mereka pilih.',
          'Sebagai gantinya, orang di luar belajar satu hal tentangmu: kalau kamu menyebut jam, jam itu berisi. Kepercayaan semacam ini tidak bisa dibangun dengan satu kabar yang indah. Ia tumbuh dari dua atau tiga kabar biasa yang datang tepat waktu.') },
      { id: 'batas', title: 'Kapan jadwalnya perlu diubah', body:
        p('Kamu tidak harus mempertahankan jarak yang sama sampai akhir. Kalau jelas bahwa perbaikannya memakan waktu semalam, kabar tiap setengah jam hanya akan mengulang kalimat. Umumkan perubahannya: “Perbaikan berlanjut sampai besok. Kabar berikutnya pukul 08.00.”',
          'Kalau ada perkembangan yang mengubah tindakan orang, jangan menunggu jamnya. Kabar tambahan boleh datang lebih awal. Yang tidak boleh adalah datang terlambat tanpa penjelasan.',
          'Kalau kamu bekerja sendirian dan jam yang dijanjikan terasa terlalu rapat, perpanjang jaraknya di kabar pertama. Menepati satu jam jauh lebih baik daripada melewatkan lima belas menit.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w20-26-alarm-di-ruangan-tegang',
    title: 'Alarm Berbunyi, dan Tidak Ada yang Senang Disela',
    excerpt: 'Lima menit sebelum kabar dijanjikan, kamu harus memotong konsentrasi orang yang sedang memperbaiki. Apa yang ditanyakan, dan apa yang dilakukan kalau semua diam.',
    tags: ['Insiden', 'Kerja tim'],
    lead: 'Bunyinya kecil, tetapi di ruangan yang sunyi terdengar seperti piring jatuh. Beberapa kepala terangkat bersamaan, dan semuanya menoleh kepadamu.',
    sections: [
      { id: 'momen', title: 'Lima menit sebelum jamnya', body:
        p('Sejak sore, pengantar galon air di aplikasi langganan tidak menerima daftar alamat. Kamu yang memegang kabar. Pelanggan sudah diberi tahu bahwa kabar berikutnya datang pukul 16.45, dan sekarang alarm pukul 16.40 berbunyi di sakumu.',
          'Tiga rekan sedang menatap layar yang sama. Salah satunya menghela napas. Kamu tahu pertanyaanmu akan memecah sesuatu yang sedang mereka pegang. Ada dorongan kuat untuk mematikan alarm dan memberi mereka sepuluh menit lagi.') },
      { id: 'terjadi', title: 'Yang sebenarnya sedang terjadi', body:
        p('Ruangan itu berisi dua kebutuhan yang sama sahnya. Mereka membutuhkan keheningan untuk berpikir. Ratusan orang di luar membutuhkan kalimat pada pukul 16.45. Hanya kamu yang bisa merasakan keduanya, sehingga hanya kamu yang tidak nyaman.',
          'Kalau kamu mengalah, ketidaknyamananmu hilang sekarang dan muncul lagi di kotak masuk. Rasa tidak enak karena menyela berlangsung semenit. Akibat dari jam yang terlewat berlangsung jauh lebih lama.') +
        range('Dua macam gangguan', 'Contoh untuk membayangkan perbandingannya. Angkanya ilustrasi.', 'menit', 30,
          { name: 'Menyela dengan satu pertanyaan', from: 0, to: 2, note: 'lalu selesai' },
          { name: 'Jam kabar terlewat', from: 5, to: 30, note: 'pesan dan telepon berdatangan' }) },
      { id: 'tanda', title: 'Tanda kamu akan melewatkan jamnya', body:
        ul('Kamu berpikir “sebentar lagi juga ketemu, sekalian saja”.',
          'Kamu mulai menulis kabar dari ingatan supaya tidak perlu bertanya.',
          'Seseorang berkata “jangan sekarang” dan kamu merasa lega karena punya alasan.',
          'Kamu mematikan alarm tanpa memasang yang baru.') +
        p('Tanda kedua diam-diam berbahaya. Kabar dari ingatan akan berisi keadaan dua puluh menit yang lalu, dan mungkin jalan sementaranya sudah berubah sejak itu.') },
      { id: 'sepuluh', title: 'Sepuluh menit di sekitar jam kabar', body:
        ol(b('Tunggu jeda satu tarikan napas.') + ' Kalau ada yang sedang mengetik perintah, biarkan selesai.',
          b('Ajukan satu pertanyaan saja.') + ' “Apa yang sudah pasti?” Jangan menambah “kira-kira kapan selesai?”, karena pertanyaan itu akan memulai diskusi.',
          b('Kalau semua diam, persempit.') + ' “Tadi aku menulis pelanggan bisa menelepon depo. Itu masih berlaku?” Pertanyaan ya atau tidak lebih mudah untuk kepala yang penuh.',
          b('Ulangi jawabannya dengan satu kalimat.') + ' “Jadi yang kutulis: daftar alamat dikirim lewat telepon ke pengantar, dan sudah separuh rute. Benar?”',
          b('Sebutkan jam berikutnya, lalu pergi.') + ' “Aku kembali 17.10.” Mereka tahu punya waktu tanpa gangguan sampai saat itu.',
          b('Kirim, dan pasang alarm lagi.') + ' Lakukan keduanya sebelum mengerjakan hal lain.') },
      { id: 'diam', title: 'Kalau jawabannya “belum ada”', body:
        chat('Menggali satu fakta dari “belum ada”', 'Hampir selalu ada yang sudah pasti, hanya tidak dianggap kabar.',
          { who: 'Kamu', text: 'Apa yang sudah pasti?', me: true },
          { who: 'Rekan', text: 'Belum ada.' },
          { who: 'Kamu', text: 'Pesanan hari ini ada yang hilang?', me: true },
          { who: 'Rekan', text: 'Nggak, semua ada. Cuma nggak sampai ke pengantar.' }) +
        p('Bagi rekanmu, itu bukan kemajuan karena sudah ia ketahui sejak awal. Bagi pelanggan yang galonnya kosong, “pesanan Anda tidak hilang” adalah kalimat terbaik sore itu.') },
      { id: 'hati', title: 'Saat menyela memang tidak boleh', body:
        p('Ada menit-menit ketika memecah perhatian orang bisa menimbulkan kerusakan baru, misalnya saat mereka sedang memindahkan data atau memasang versi lama. Kalau kamu melihat itu, jangan menyela. Kirim kabar dari yang terakhir kamu ketahui pasti, tandai jamnya, dan sebutkan bahwa pengerjaannya sedang berlangsung.',
          'Supaya tidak perlu menebak, buat isyarat sebelumnya. Orang yang sedang melakukan langkah berisiko bisa berkata “tahan dulu” dan semua orang menghormatinya sampai ia selesai.',
          'Setelah semuanya berlalu, tanyakan bagaimana rasanya disela seperti itu. Jawaban mereka akan membantu mengatur jarak alarm untuk gangguan berikutnya. Bisa jadi ternyata mereka lebih terganggu oleh kamu yang mondar-mandir di belakang kursi.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w20-27-janjikan-jam-kabar',
    title: 'Janjikan Jam Kabar, Jangan Menjanjikan Jam Selesai',
    excerpt: 'Satu janji bergantung pada nasib, satu lagi sepenuhnya di tanganmu. Kenapa menepati janji kecil membangun kepercayaan, dan kapan perkiraan selesai tetap perlu diberikan.',
    tags: ['Kepercayaan', 'Komunikasi'],
    lead: 'Semua orang menanyakan jam selesai. Kamu tidak punya jawabannya, dan justru di situlah godaan untuk mengarang muncul paling kuat.',
    sections: [
      { id: 'prinsip', title: 'Janji yang ada di tanganmu', body:
        p('Ada dua macam janji. Yang pertama bergantung pada dunia: “jam empat pasti beres”. Untuk menepatinya, penyebabnya harus ketemu, perbaikannya harus berhasil, dan tidak boleh ada kejutan. Yang kedua bergantung padamu: “jam empat kukabari lagi”. Untuk menepatinya, kamu hanya perlu mengirim pesan.',
          'Prinsipnya, ' + b('selama hasilnya belum bisa kamu kendalikan, janjikan tindakan yang bisa kamu kendalikan') + '. Orang tetap mendapat pegangan waktu, dan kamu tidak mempertaruhkan kepercayaan mereka pada keberuntungan.') +
        table(['Yang dijanjikan', 'Butuh apa saja supaya benar', 'Kalau penyebabnya ternyata lain'],
          ['Jam selesai', 'Penyebab, perbaikan, dan nasib baik', 'Janjinya gugur'],
          ['Jam kabar', 'Satu orang dan satu alarm', 'Janjinya tetap utuh']) },
      { id: 'kenapa', title: 'Kenapa janji kecil bekerja', body:
        p('Kepercayaan sering dibayangkan sebagai sesuatu yang dibangun lewat peristiwa besar. Selama gangguan, tidak ada kesempatan untuk itu. Yang tersedia hanya potongan kecil: kamu menyebut jam, jam itu datang, pesanmu ada di sana. Lalu sekali lagi.',
          'Setelah dua kali, sesuatu berubah pada pembaca. Ia tidak lagi memeriksa apakah kamu akan muncul. Kalimat berikutnya dibaca dengan prasangka baik, termasuk ketika isinya mengecewakan. Kebalikannya juga berlaku. Satu janji jam selesai yang meleset membuat semua kalimat sesudahnya dibaca dengan alis terangkat, bahkan yang benar.') +
        dots('Dampaknya pada kepercayaan', 'Gambaran untuk membandingkan, tanpa pengukuran.',
          ['Jam kabar ditepati dua kali', 4, 'Kalimat berikutnya lebih mudah diterima.'],
          ['Jam selesai yang kebetulan tepat', 3, 'Menyenangkan, tetapi mengundang harapan yang sama lain kali.'],
          ['Tidak menyebut jam apa pun', 1, 'Orang harus terus berjaga.'],
          ['Jam selesai yang meleset', 0, 'Kabar yang benar pun ikut diragukan.']) },
      { id: 'tekanan', title: 'Saat orang tetap menagih jam selesai', body:
        p('Pertanyaan “kira-kira saja, kapan?” terdengar tidak berbahaya. Kamu menyebut “mungkin satu jam”, dan kata “mungkin” sudah hilang sebelum pesannya sampai ke orang berikutnya. Di grup pelanggan bunyinya menjadi “katanya sejam lagi”.',
          'Jawaban yang jujur dan tetap berguna biasanya memuat tiga hal: apa yang belum diketahui, kapan akan ada kabar, dan keputusan apa yang bisa diambil sekarang. Untuk tempat penitipan anak yang sistem penjemputannya mati, bunyinya bisa begini: “Kami belum tahu kapan pulih. Untuk sore ini, anggap saja penjemputan memakai buku tamu. Pukul tiga kami kabari lagi.”',
          'Kalimat tengahnya penting. Orang meminta jam selesai karena ingin mengambil keputusan. Kalau kamu langsung membantu keputusannya, jam selesai sering tidak ditanyakan lagi.') },
      { id: 'lain', title: 'Di luar gangguan pun terpakai', body:
        p('Kamu melamar kerja dan pewawancara berkata, “Nanti kami kabari.” Dua minggu berlalu dan kamu tidak tahu apakah boleh menerima tawaran lain. Bandingkan dengan, “Keputusannya belum tentu keluar cepat, tetapi hari Jumat saya kabari sampai mana.” Kalimat kedua tidak menjanjikan hasil apa pun, dan kamu bisa mengatur minggumu.',
          'Hal serupa berlaku saat kamu sendiri mengerjakan sesuatu yang belum jelas ukurannya. Alih-alih menebak tanggal selesai untuk pekerjaan yang baru dibuka, janjikan tanggal kamu akan membawa perkiraan yang lebih baik.') },
      { id: 'batas', title: 'Kapan jam selesai tetap perlu', body:
        p('Prinsip ini tidak melarang perkiraan. Kadang orang harus mengambil keputusan yang benar-benar bergantung padanya: rumah sakit yang harus memutuskan menunda operasi atau tidak, toko yang harus memulangkan pegawai. Untuk mereka, beri rentang dan dasarnya. “Memulihkan data biasanya memakan dua sampai empat jam, dan baru dimulai pukul satu” memberi bahan tanpa berpura-pura pasti.',
          'Setelah perbaikannya jelas dan tinggal dijalankan, jam selesai juga boleh disebut, karena kamu sudah tahu langkah yang tersisa. Tambahkan jam kabar di sebelahnya sebagai pengaman.',
          'Lalu ada bahaya di sisi lain. Jam kabar yang selalu ditepati tetapi isinya tidak pernah bergerak akan menjadi kebiasaan kosong. Kalau sudah tiga kabar tanpa perubahan, sampaikan apa yang akan kamu lakukan berbeda, misalnya meminta bantuan atau memindahkan orang ke jalan sementara untuk seterusnya hari itu.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w20-28-belum-ada-perubahan-tetap-kabar',
    title: 'Mitos: Belum Ada Perubahan, Jadi Tidak Perlu Dikabari',
    excerpt: 'Bagi yang memperbaiki, tidak ada perubahan berarti tidak ada berita. Bagi yang menunggu, kalimat itu berisi tiga informasi sekaligus. Begini menulisnya.',
    tags: ['Komunikasi', 'Insiden'],
    lead: 'Jam kabar sudah tiba dan keadaannya sama persis seperti setengah jam lalu. Kamu menatap kotak teks yang kosong dan bertanya-tanya apa gunanya menulis bahwa tidak ada apa-apa.',
    sections: [
      { id: 'benar', title: 'Kenapa rasanya tidak pantas', body:
        p('Menulis “belum ada perubahan” terasa seperti mengaku gagal di depan orang banyak. Kamu membayangkan pembaca menggerutu, “kalau tidak ada apa-apa, buat apa menulis?” Jadi kamu menunggu sampai ada sesuatu yang layak.',
          'Ada juga kebiasaan yang ikut berperan. Dalam pekerjaan sehari-hari, laporan tanpa isi memang membuang waktu. Rapat yang hanya mengulang keadaan kemarin membuat semua orang mengeluh. Kamu membawa kebiasaan baik itu ke tempat yang aturannya berbeda.') },
      { id: 'isi', title: 'Isi dari kalimat yang tampak kosong', body:
        p('Bayangkan orang yang menunggu hasil pemeriksaan laboratorium di aplikasi rumah sakit. Hasilnya belum bisa ditampilkan sejak siang. Kalau pukul tiga ia membaca “belum ada perubahan, hasil masih bisa diambil di loket, kabar lagi pukul empat”, ini yang ia terima:') +
        vs('Yang ditulis dan yang diterima', 'Kalimat', 'Yang dipahami',
          ['Belum ada perubahan', 'Masih ada yang mengurus, aku tidak dilupakan'],
          ['Hasil tetap bisa diambil di loket', 'Jalan sementaranya masih berlaku'],
          ['Kabar lagi pukul empat', 'Aku boleh berhenti memeriksa sampai pukul empat']) +
        p('Ketiganya tidak ia ketahui sebelum pesan itu datang. Setengah jam yang lalu loket memang melayani, tetapi ia tidak tahu apakah sekarang masih. Informasi tentang keadaan bisa basi, dan kabar yang mengulangnya membuat informasi itu segar kembali.') },
      { id: 'biaya', title: 'Akibat satu jam yang dilewatkan', body:
        p('Kamu melewatkan pukul tiga dengan niat menulis pukul setengah empat bila ada kemajuan. Inilah yang terjadi di sisi lain layar:') +
        receipt('Nota untuk satu kabar yang dilewatkan', 'Contoh. Bandingkan dengan harga satu kalimat.', 'mulai lagi dari nol',
          ['Pertanyaan yang sudah reda', 'muncul lagi'],
          ['Loket rumah sakit', 'ditelepon untuk memastikan'],
          ['Jam pada kabar berikutnya', 'tidak lagi dipercaya'],
          ['Penjelasan kenapa terlambat', 'harus ditulis juga']) +
        p('Butir ketiga yang paling lama pulihnya. Kamu masih bisa menyebut jam di kabar selanjutnya, tetapi orang akan memperlakukannya sebagai hiasan.') },
      { id: 'tulis', title: 'Menulisnya supaya tidak terdengar malas', body:
        p('“Belum ada perubahan” yang berdiri sendiri memang tipis. Tambahkan satu dari bahan berikut, asalkan benar:') +
        ul(b('Yang masih berlaku.') + ' “Hasil tetap bisa diambil di loket sampai pukul delapan malam.”',
          b('Yang sudah gugur.') + ' “Kami sudah memastikan data hasil pemeriksaan tidak hilang.”',
          b('Yang berubah pada cara kerja.') + ' “Mulai sore ini loket ditambah satu petugas.”',
          b('Yang sebaiknya dilakukan kalau tidak bisa menunggu.') + ' “Kalau hasilnya diperlukan untuk dokter malam ini, ambil langsung di loket sekarang.”') +
        p('Bahan keempat paling sering dilupakan dan paling berguna. Setelah beberapa kabar tanpa perubahan, sebagian orang sudah tidak punya waktu lagi. Beri mereka jalan keluar yang jelas, jangan hanya jam berikutnya.') },
      { id: 'percaya', title: 'Yang lebih tepat dipercaya', body:
        p('Selama ada orang yang menunggu, kabar mengikuti jam dan tidak mengikuti kemajuan. Tugas kabar terjadwal adalah menjaga agar pegangan orang tetap berlaku. Kemajuan, kalau ada, adalah bonus yang ikut menumpang.',
          'Cara pandang ini juga membebaskanmu. Kamu tidak perlu menunggu ada hal yang membanggakan untuk ditulis. Kamu cukup menjawab satu pertanyaan: apa yang masih benar dari kabar terakhir?',
          'Kalau ternyata ada yang tidak lagi benar, misalnya loket tutup lebih awal, kamu menemukannya karena jadwal memaksamu memeriksa. Tanpa jadwal itu, orang akan mengetahuinya setelah tiba di depan pintu yang terkunci.') },
      { id: 'kecuali', title: 'Kapan mitosnya benar', body:
        p('Kalau kamu tidak pernah menjanjikan jam dan tidak ada yang sedang menunggu, laporan tanpa isi memang boleh dilewatkan. Pemantauan rutin yang baik-baik saja tidak perlu diumumkan setiap jam ke semua orang.',
          'Untuk gangguan yang sudah pasti berlangsung lama, mengulang kalimat setiap seperempat jam juga melelahkan pembaca. Jarangkan, dan umumkan jarak barunya. Yang penting, jarak itu dipilih dan diberitahukan. Jangan sampai ia melebar sendiri karena kamu merasa tidak punya apa-apa untuk ditulis.',
          'Jadi, kalau lima menit lagi jamnya tiba dan layarmu masih kosong, mulai dengan kata “masih”. “Hasil masih bisa diambil di loket.” Dari sana, sisanya akan menyusul.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w20-29-ritme-kabar-lima-langkah',
    title: 'Ritme Kabar Saat Gangguan, dari Alarm sampai Penutup',
    excerpt: 'Lima langkah menjaga jadwal kabar: siapa pengirimnya, seberapa rapat jaraknya, kapan alarmnya, apa yang ditanyakan. Dengan contoh penuh dari pembelian token listrik.',
    tags: ['Insiden', 'Template'],
    lead: 'Ritme yang baik terasa hampir membosankan bagi yang menjalankannya. Alarm, satu pertanyaan, satu pesan, alarm lagi. Bagi yang menunggu, kebosanan itu adalah ketenangan.',
    sections: [
      { id: 'putaran', title: 'Putarannya', body:
        cycle('Satu putaran kabar', 'Diulang sampai keadaan pulih, lalu ditutup dengan kabar terakhir.', 'Kabar',
          ['Alarm', 'Lima menit sebelum jam yang dijanjikan.'],
          ['Tanya', '“Apa yang sudah pasti?”'],
          ['Tulis', 'Yang masih berlaku, yang baru, jam berikutnya.'],
          ['Kirim', 'Tepat waktu, ke semua tempat yang sama.'],
          ['Pasang lagi', 'Alarm baru sebelum mengerjakan hal lain.']) },
      { id: 'langkah', title: 'Lima keputusan sebelum mulai', body:
        ol(b('Siapa pengirimnya?') + ' Satu orang, dan jangan orang yang sedang memperbaiki. Kalau gangguannya bisa berlangsung lama, tentukan juga penggantinya.',
          b('Seberapa rapat jaraknya?') + ' Sesuaikan dengan apa yang sedang orang tanggung, seperti di tabel di bawah.',
          b('Di mana alarmnya?') + ' Di ponsel pengirim, dengan bunyi yang tidak mungkin terlewat.',
          b('Siapa yang boleh disela?') + ' Sepakati satu orang di tim perbaikan yang akan menjawab “apa yang sudah pasti?”.',
          b('Kapan ritmenya berhenti?') + ' Setelah pulih dan dipastikan stabil, dengan kabar penutup.') +
        table(['Keadaan orang', 'Jarak yang bisa dicoba', 'Alasannya'],
          ['Tertahan dan tidak bisa pergi', '15 menit', 'Setiap menit terasa, keputusannya mendesak'],
          ['Terganggu tetapi punya jalan lain', '30–60 menit', 'Mereka hanya perlu tahu kapan kembali'],
          ['Menunggu hasil untuk besok', 'Pagi dan sore', 'Kabar terlalu rapat malah mengganggu']) +
        p('Angka di tabel hanya titik awal. Pilih yang benar-benar sanggup kamu tepati dengan orang yang ada.') },
      { id: 'contoh', title: 'Contoh penuh: token listrik yang tidak keluar', body:
        p('Pada malam hari, pembeli token listrik di sebuah aplikasi sudah membayar tetapi nomor tokennya tidak muncul. Sebagian rumah sudah gelap. Mereka termasuk kelompok pertama, jadi jaraknya lima belas menit.') +
        story('Empat kabar dalam satu jam', 'Contoh. Perhatikan bahwa setiap kabar memuat satu hal yang bisa dipakai pembaca.',
          { at: '20.10', title: 'Kabar pertama', text: 'Token belum muncul sejak sekitar 19.45. Jangan membeli ulang. Yang rumahnya gelap, balas pesan ini. Kabar lagi 20.25.' },
          { at: '20.25', title: 'Tidak ada kemajuan', text: 'Token belum muncul. Yang membalas sedang kami kirimi token satu per satu. Kabar lagi 20.40.' },
          { at: '20.40', title: 'Ada kemajuan', text: 'Pembelian baru sudah normal. Pembelian 19.45–20.35 sedang dikirim ulang. Kabar lagi 21.00.', mood: 'up' },
          { at: '21.00', title: 'Penutup', text: 'Semua token sudah terkirim, lihat di menu Riwayat. Yang membeli dua kali akan kami hubungi besok siang.', mood: 'up' }) +
        p('Kabar pukul 20.25 adalah yang paling mudah dilewatkan, dan paling banyak menolong. Tanpa kabar itu, orang yang rumahnya gelap tidak tahu bahwa membalas pesan benar-benar membuahkan hasil.') },
      { id: 'terlambat', title: 'Kalau kamu telanjur terlambat', body:
        p('Alarm bisa gagal, dan kamu bisa tertidur di kursi. Kalau jamnya sudah lewat, jangan menunggu sampai jam bulat berikutnya. Kirim sekarang: “Kabar ini terlambat sepuluh menit, maaf. Keadaannya: …” Lalu sebutkan jam berikutnya, dan pilih jarak yang lebih longgar kalau yang tadi ternyata terlalu berat.',
          'Mengakui keterlambatan yang kecil terasa canggung, tetapi menunjukkan bahwa kamu memperhatikan jamnya. Diam lalu muncul seolah tidak terjadi apa-apa memberi kesan sebaliknya.') },
      { id: 'cek', title: 'Lembar pengirim kabar', body:
        checks('Setiap putaran',
          'Alarm lima menit sebelum jam kabar sudah terpasang.',
          'Aku menanyakan apa yang sudah pasti, dan tidak menulis dari ingatan.',
          'Jalan sementara yang kusebut masih berlaku pada menit ini.',
          'Jam berikutnya tertulis di kabar.',
          'Teks yang sama terkirim ke semua tempat.') +
        checks('Saat menutup',
          'Kabar penutup menyebut bahwa layanan sudah normal.',
          'Orang yang memakai jalan sementara tahu nasib urusannya.',
          'Hal yang tersisa punya jam atau hari kabarnya sendiri.') },
      { id: 'sendiri', title: 'Kalau kamu sendirian', body:
        p('Langkah pertama meminta orang yang berbeda, dan mungkin kamu tidak punya. Kalau begitu, longgarkan jaraknya dan pasang alarm yang sama. Ketika berbunyi, berdiri dari layar kode, tulis dari catatan, kirim, lalu kembali. Berpindah posisi membantu kepalamu berpindah peran.',
          'Untuk gangguan yang selesai dalam beberapa menit, jangan jalankan ritme apa pun. Satu kabar bahwa sudah pulih, atau tidak sama sekali kalau tidak ada yang merasakannya, sudah cukup. Ritme dibuat untuk penantian, dan penantian yang pendek tidak memerlukannya.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w20-30-nanti-dikabari-tanpa-jam',
    title: '“Nanti Dikabari” dan Kabar yang Tidak Pernah Datang',
    excerpt: 'Dua kata yang diucapkan setiap hari dan sering tidak ditepati. Periksa berapa janji tanpa jam yang sedang kamu pegang, dan kepada siapa kamu berutang kabar.',
    tags: ['Refleksi', 'Kebiasaan kerja'],
    lead: '“Nanti dikabari ya.” Kalimat itu mungkin sudah kamu ucapkan hari ini. Coba ingat kepada siapa, dan apakah ia tahu “nanti” itu kapan.',
    sections: [
      { id: 'dua', title: 'Dua ingatan', body:
        p('Mulai dengan mengingat saat kamu yang menunggu. Mungkin pemilik kos berjanji mengabari kalau ada kamar kosong. Mungkin bengkel laptop berjanji menelepon setelah suku cadang datang. Pilih satu yang akhirnya tidak pernah datang.',
          'Lalu ingat saat kamu yang berjanji dan lupa. Ini lebih sulit, karena janji yang kita lupakan biasanya baru muncul di ingatan kalau ada yang menagih. Kalau tidak ketemu, buka percakapan lamamu dan cari kata “nanti”. Hampir pasti ada.') +
        chat('Kalimat yang sama, dua pemahaman', 'Tidak ada yang berbohong di sini. Hanya ada satu kata yang artinya berbeda.',
          { who: 'Kamu', text: 'Oke, nanti kukabari ya soal pinjam ruangannya.', me: true },
          { who: 'Pikiranmu', text: 'Kalau sudah ada keputusan. Mungkin sepuluh hari lagi.', me: true },
          { who: 'Temanmu', text: 'Siap.' },
          { who: 'Pikirannya', text: 'Berarti sore ini.' }) },
      { id: 'tanya', title: 'Lima pertanyaan', body:
        ol(b('Kapan kamu berhenti menunggu kabar yang tidak datang itu?') + ' Apa yang akhirnya kamu lakukan?',
          b('Apa kesimpulanmu tentang orangnya?') + ' Pelupa, tidak menghargai, atau sibuk?',
          b('Saat kamu yang lupa, apa alasannya?') + ' Bandingkan dengan jawaban sebelumnya. Kita sering memaafkan diri dengan alasan yang tidak kita berikan kepada orang lain.',
          b('Apakah waktu itu kabarnya memang belum ada?') + ' Atau sudah ada, tetapi isinya tidak enak disampaikan?',
          b('Kalimat apa yang seharusnya diucapkan?') + ' Tulis satu, untuk salah satu dari dua ingatan tadi.') },
      { id: 'arti', title: 'Yang mungkin kamu temukan', body:
        table(['Pola', 'Yang ada di baliknya', 'Pengganti “nanti dikabari”'],
          ['Lupa karena tidak dicatat', 'Janji lisan tidak punya tempat', 'Sebut harinya, lalu langsung tulis di kalender'],
          ['Menunggu keputusan orang lain', 'Kamu tidak memegang kendali', '“Jumat kukabari, sudah ada keputusan atau belum”'],
          ['Menghindari kabar buruk', 'Berharap ia lupa bertanya', '“Sepertinya tidak bisa. Kepastiannya besok siang”'],
          ['Sekadar menutup percakapan', 'Kamu tidak berniat mengabari', '“Belum bisa kujanjikan. Silakan cari yang lain dulu”']) +
        p('Baris terakhir terasa kasar ketika dibaca, tetapi itu yang paling meringankan bagi orang yang menunggu. Ia bebas mencari ruangan lain hari itu juga. “Nanti dikabari” yang diucapkan demi kesopanan menahannya tanpa alasan.') },
      { id: 'hitung', title: 'Hitung utang kabarmu', body:
        p('Buka catatan dan tulis semua orang yang sekarang sedang menunggu kabar darimu. Rekan yang menanyakan hasil pemeriksaan, pelanggan yang laporannya belum dibalas, saudara yang menunggu jawaban soal acara keluarga. Beri tanda pada yang tidak punya jam atau hari.') +
        fig('Dari utang samar menjadi janji yang bisa ditepati', 'Kotak yang disorot hanya memerlukan satu pesan pendek.',
          row(node('“Nanti dikabari”', 'Tanpa waktu'), arr(), node('Beri waktu', '“Kamis sore, ada hasil atau belum”', true), arr(), node('Catat', 'Pengingat di hari itu')),
          loop('Kalau Kamis belum ada hasil: kabari, lalu beri waktu baru.')) +
        p('Jangan kaget kalau daftarnya panjang. Kebanyakan bisa diselesaikan dengan satu kalimat, dan beberapa di antaranya ternyata sudah tidak dibutuhkan lagi. Untuk yang itu, beri tahu saja bahwa kamu menutupnya.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Pilih satu nama dari daftar itu, yang paling lama menunggu. Kirim kabar sekarang, apa pun isinya. “Maaf lama. Belum ada keputusan soal ruangannya. Kamis sore kukabari lagi, dan kalau kamu perlu kepastian sebelum itu, sebaiknya siapkan tempat lain.”',
          'Setelah itu, coba satu kebiasaan kecil selama beberapa hari. Setiap kali hampir mengucapkan “nanti dikabari”, tambahkan waktu. “Nanti sore.” “Besok sebelum makan siang.” Kalau kamu tidak sanggup menyebut waktunya, itu tanda bahwa kamu belum siap berjanji, dan lebih baik berkata begitu.',
          'Hal yang sama berlaku dari arah sebaliknya. Ketika seseorang berkata “nanti dikabari”, tanyakan dengan ringan, “Kira-kira kapan boleh kutagih?” Banyak orang senang dibantu menepati janjinya.') },
    ],
  },
];
