import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, iceberg, anatomy, dots, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w46-13-komentar-benar-yang-menyakiti',
    title: 'Isinya Benar, Hasilnya Berantakan',
    excerpt: 'Kamu menemukan bug sungguhan dan menuliskannya dengan yakin. Penerimanya menurut, bugnya tetap ada, dan ia berhenti bertanya. Apa yang terjadi?',
    tags: ['Code Review', 'Komunikasi'],
    lead: 'Temuanmu tepat. Kamu bisa membuktikannya. Lalu mengapa sehari kemudian kodenya lebih kacau daripada sebelum kamu memeriksanya?',
    sections: [
      { id: 'temuan', title: 'Temuan yang sah', body:
        p('Ambil contoh aplikasi pencari kos. Daftarnya seharusnya diurutkan menurut jarak dari kampus. Kamu menjalankannya dan melihat kos berjarak 12 km bertengger di atas kos berjarak 3 km. Setelah ditelusuri, jaraknya ternyata sudah diubah menjadi teks sebelum diurutkan.',
          'Ini bug yang akan dirasakan setiap mahasiswa yang membuka halaman itu. Kamu bersemangat, wajar saja, lalu mengetik: “Ini jelas salah. Masa jarak diurutkan sebagai teks?” Komentar itu kamu kirim bersama sembilan catatan lain tentang nama dan susunan kode.',
          'Satu jam kemudian datang balasan: “Baik, aku ubah semuanya.” Dan ia benar-benar mengubah semuanya. Nama diganti, fungsi dipecah, fungsi lain digabung. Pengurutannya disentuh paling akhir, dan kos 12 km masih duduk di atas.') },
      { id: 'dibaca', title: 'Yang kamu tulis dan yang ia baca', body:
        p('Dari tempat dudukmu, kalimat tadi membahas sebuah fungsi pengurutan. Dari tempat duduknya, kalimat itu membahas dirinya. Bacalah pelan-pelan seperti orang yang baru sebulan bergabung.') +
        anatomy('“Ini jelas salah. Masa jarak diurutkan sebagai teks?”', 'Hanya potongan terakhir yang membicarakan kode.',
          ['Ini jelas salah.', 'semua orang bisa melihatnya, kecuali kamu'],
          ['Masa', 'heran bahwa ada orang yang berbuat begini'],
          ['jarak diurutkan sebagai teks?', 'petunjuk teknis, tanpa akibat dan tanpa arah']) +
        p('Petunjuk teknisnya ada, tetapi tidak lengkap. Penerima tidak diberi tahu apa yang tampak di layar, jadi ia tidak tahu apa yang harus dicek setelah memperbaiki. Ia juga tidak diberi tahu bahwa komentar ini jauh lebih penting daripada sembilan yang lain.',
          'Akhirnya ia melakukan hal yang masuk akal dari posisinya: menghilangkan semua keberatan secepat mungkin supaya rasa tidak enaknya selesai. Memahami masalahnya menjadi urusan nomor dua.') },
      { id: 'tenggelam', title: 'Satu bug di antara sembilan selera', body:
        p('Ada dua kesalahan yang bertumpuk di sini, dan enak kalau dipisahkan. Yang pertama nada. Yang kedua kemasan.',
          'Kalaupun nadanya halus, sepuluh komentar sekaligus tetap menyulitkan. Tidak ada penanda mana yang menentukan. Orang akan mulai dari yang bisa selesai dalam semenit, sebab mencoret daftar terasa seperti kemajuan. Bug yang butuh dipikirkan tergeser ke belakang, dikerjakan saat tenaga sudah habis.') +
        dots('Bobot yang terlihat dan bobot aslinya', 'Contoh penilaian kasar. Di kolom review, semua komentar tampil sama besar.',
          ['Urutan jarak keliru', 5, 'Setiap pengguna melihatnya'],
          ['Nama variabel', 1, 'Hampir tidak ada akibatnya'],
          ['Baris kosong', 1, 'Urusan alat pemformat'],
          ['Fungsi agak panjang', 2, 'Mungkin terasa saat dirawat']) },
      { id: 'sunyi', title: 'Harga yang datang belakangan', body:
        p('Kode yang berantakan masih bisa dikembalikan ke versi sebelumnya. Yang lebih mahal adalah perubahan pada orangnya. Rekan yang kemarin rajin bertanya mulai menjawab pendek. Ia mengerjakan sendiri lebih lama, dan baru berbicara kalau sudah benar-benar buntu.',
          'Dari luar, ini tampak seperti kemajuan: orang baru sudah mandiri. Padahal informasi yang biasanya sampai kepadamu dalam lima menit sekarang tertahan dua hari. Tim kehilangan alarm paling murah yang dimilikinya, yaitu orang yang berani berkata “aku bingung”.',
          'Tidak semua orang bereaksi begini. Ada yang membalas dengan debat, ada yang tidak terganggu sama sekali. Karena kamu tidak bisa menebak dari layar, lebih aman menulis kalimat yang bekerja untuk semuanya.') },
      { id: 'perbaiki', title: 'Kalimat yang sama, ditulis untuk menolong', body:
        vs('Apa yang berubah', 'Versi pertama', 'Versi kedua',
          ['“Ini jelas salah.”', '“Kos 12 km muncul di atas kos 3 km.”'],
          ['Membicarakan penulisnya', 'Membicarakan layarnya'],
          ['“Masa...?”', '“Sepertinya karena jaraknya sudah menjadi teks.”'],
          ['Tidak ada arah', '“Mungkin urutkan angkanya dulu?”']) +
        p('Versi kedua tidak lebih lunak soal faktanya. Bugnya tetap disebut bug. Ia hanya memindahkan sorotan dari orang ke kejadian, dan memberi penerima sesuatu yang bisa dicoba sendiri dalam satu menit.',
          'Menulis begini butuh sedikit lebih lama. Imbalannya, kamu tidak perlu menjelaskan dua kali, dan perbaikannya mengenai sasaran pada percobaan pertama.') },
      { id: 'telanjur', title: 'Kalau sudah telanjur terkirim', body:
        p('Datangi orangnya, atau telepon. Katakan bahwa komentarmu kemarin tidak jelas, tunjukkan bugnya di layar, lalu sebutkan mana yang boleh ia abaikan. Kalau ada perubahan yang membuat kodenya memburuk karena menuruti catatanmu, akui dan bantu mengembalikannya.',
          'Permintaan maaf yang baik di sini pendek saja. Yang ia butuhkan adalah kejelasan, dan bukti bahwa bertanya kepadamu masih aman.') +
        quote('Kebenaran isi adalah syarat masuk. Setelah itu, komentar dinilai dari apa yang bisa dilakukan penerimanya sesudah membaca.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w46-14-rekan-yang-mendadak-diam',
    title: 'Ketika Rekan yang Biasa Bertanya Mendadak Diam',
    excerpt: 'Kemarin kamu mengirim banyak komentar. Pagi ini orangnya menjawab “tidak ada” saat ditanya kesulitan. Kenali diam itu dan ambil langkah pertama.',
    tags: ['Kerja Tim', 'Komunikasi'],
    lead: '“Ada kesulitan?” “Tidak ada.” Dua kata yang biasanya melegakan, kali ini membuatmu berhenti mencatat.',
    sections: [
      { id: 'pagi', title: 'Rapat pagi yang terlalu lancar', body:
        p('Biasanya orang ini punya beberapa pertanyaan setiap pagi. Soal akun uji, soal istilah yang belum ia mengerti, kadang soal hal kecil yang membuat semua orang tertawa. Rapat pagi ini gilirannya selesai dalam tiga detik.',
          'Tidak ada yang curiga. Rapat selesai lebih cepat, semua kembali ke meja. Hanya kamu yang tahu bahwa kemarin sore ia menerima sepuluh komentar darimu dan membalas dengan satu kalimat patuh.',
          'Kamu belum punya bukti apa-apa. Bisa saja pekerjaannya memang lancar. Namun perubahan mendadak dari ramai menjadi sunyi layak kamu perhatikan, sama seperti kamu akan memperhatikan server yang tiba-tiba berhenti mengirim log.') },
      { id: 'makna', title: 'Beberapa arti dari “tidak ada”', body:
        p('Kalimat yang sama bisa keluar dari keadaan yang sangat berbeda. Sebelum menyimpulkan, cocokkan dengan tanda lain di sekitarnya.') +
        table(['Kemungkinan', 'Tanda pendukung'],
          ['Memang lancar', 'Ada kemajuan yang bisa dilihat, balasannya santai'],
          ['Ada yang macet, malu mengaku', 'Pekerjaan tidak bergerak, tetapi tidak ada pertanyaan'],
          ['Masih memikirkan komentar kemarin', 'Balasan pendek dan patuh di semua utas'],
          ['Tidak ada hubungannya denganmu', 'Diam kepada semua orang, bukan hanya di review']) +
        p('Kemungkinan terakhir jangan dilupakan. Bisa jadi ia kurang tidur atau ada urusan di rumah. Tugasmu di sini membuka pintu, tanpa memaksa orang menjelaskan isi hatinya.') },
      { id: 'jejak', title: 'Periksa jejak yang kamu tinggalkan', body:
        p('Sebelum menemuinya, luangkan tiga menit membaca ulang apa yang kamu kirim. Bacalah tanpa mengingat maksudmu, seolah-olah surat itu tiba untukmu.') +
        ul('Berapa jumlahnya, dan adakah petunjuk mana yang penting?',
          'Adakah kata yang menilai orang, misalnya “masa” atau “jelas”?',
          'Adakah satu hal baik yang kamu sebut?',
          'Setelah ia membalas, apakah kamu menjawab atau membiarkannya menggantung?') +
        p('Pertanyaan terakhir sering luput. Orang yang mengubah semuanya lalu tidak mendapat kabar akan mengira hasilnya masih buruk. Keheninganmu ikut terbaca sebagai penilaian.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Jangan membahasnya di depan semua orang, dan jangan menunggu sampai pekan depan. Setelah rapat bubar, hampiri atau kirim pesan pribadi.') +
        story('Urutan yang bisa dicoba', 'Contoh langkah. Semuanya selesai sebelum kopi dingin.',
          { at: 'Menit 0', title: 'Datang membawa bahan', text: 'Buka layar yang memperlihatkan masalahnya.' },
          { at: 'Menit 2', title: 'Akui bagianmu', text: '“Komentarku kemarin kebanyakan dan tidak jelas.”', tag: 'membuka', mood: 'up' },
          { at: 'Menit 4', title: 'Tunjuk satu hal', text: 'Perlihatkan kejadiannya, lalu bilang yang lain bisa menunggu.' },
          { at: 'Menit 7', title: 'Diam sebentar', text: 'Beri waktu untuk pertanyaan yang tertahan sejak kemarin.', tag: 'penting', mood: 'up' },
          { at: 'Menit 9', title: 'Tawarkan waktu', text: '“Jam dua aku kosong. Mau dilihat berdua?”' }) +
        p('Langkah menit ketujuh paling sulit. Kita cenderung mengisi keheningan dengan penjelasan tambahan. Hitung sampai lima di dalam hati. Pertanyaan yang sesungguhnya sering keluar setelah jeda yang agak canggung.') },
      { id: 'kalimat', title: 'Pilihan kalimat', body:
        chat('Membuka tanpa menginterogasi', 'Mulai dari perbuatanmu sendiri, jangan dari perasaan yang kamu tebak.',
          { who: 'Kamu', text: 'Yang wajib dari komentarku kemarin cuma satu, soal urutan jadwal bus. Sisanya boleh dilewat.', me: true },
          { who: 'Rekan', text: 'Oh. Aku kira harus semuanya. Yang jadwal malah belum ketemu caranya.' },
          { who: 'Kamu', text: 'Pantas, aku tidak menjelaskan. Kita lihat bareng?', me: true }) +
        p('Hindari “Kamu tersinggung, ya?” Pertanyaan itu memaksanya memilih antara mengaku lemah atau berbohong dengan sopan. Hindari pula penjelasan panjang tentang niat baikmu. Niatmu sudah benar sejak awal, dan bukan itu yang ia perlukan.') },
      { id: 'sesudah', title: 'Kalau ia tetap diam', body:
        p('Satu obrolan belum tentu membalikkan semuanya. Kepercayaan kembali lewat kejadian kecil yang berulang. Pada review berikutnya, kirim sedikit komentar yang jelas. Saat ia bertanya sesuatu, jawab dengan cepat dan tanpa helaan napas. Bertanyalah juga kepadanya, tentang hal yang memang ia lebih tahu.',
          'Kalau setelah beberapa waktu ia masih menahan diri, mungkin sumbernya bukan kamu. Tanyakan apakah ada cara lain yang lebih nyaman baginya, misalnya bertanya lewat tulisan daripada di depan rapat. Kalau pekerjaannya sampai tertahan, ajak pimpinan tim membicarakan dukungan yang ia butuhkan, dengan sepengetahuan orangnya.',
          'Dan kalau ternyata pagi itu ia memang tidak punya kesulitan, kamu hanya kehilangan sepuluh menit. Ia tetap mendapat pesan yang berguna: pertanyaannya ditunggu.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w46-15-benar-saja-belum-cukup',
    title: 'Benar Itu Syarat, Berguna Itu Tujuannya',
    excerpt: 'Sebuah komentar bisa seratus persen benar dan tetap gagal. Pahami apa yang harus terjadi setelah komentar dibaca supaya kebenarannya ada gunanya.',
    tags: ['Komunikasi', 'Cara Berpikir'],
    lead: 'Papan bertuliskan “Anda tersesat” tidak pernah salah kalau dipasang di tengah hutan. Ia juga tidak pernah menolong siapa pun pulang.',
    sections: [
      { id: 'papan', title: 'Pesan yang benar dan buntu', body:
        p('Coba bandingkan dua komentar untuk formulir pendaftaran posyandu. Yang pertama: “Validasinya salah.” Yang kedua: “Bayi yang lahir hari ini ditolak, tertulis tanggal belum valid.”',
          'Keduanya benar dan menunjuk tempat yang sama. Setelah membaca yang pertama, penerima harus menyelidiki dulu apa yang salah. Setelah membaca yang kedua, ia bisa membuka formulir, memasukkan tanggal hari ini, dan melihat masalahnya dalam sepuluh detik.',
          'Perbedaannya tidak terletak pada kesopanan. Komentar pertama bisa saja diberi kata “maaf” dan “tolong”, dan ia tetap buntu.') },
      { id: 'prinsip', title: 'Prinsipnya', body:
        p(b('Komentar review adalah alat untuk mengubah keadaan kode, jadi nilainya diukur dari apa yang bisa dilakukan penerima setelah membacanya.') + ' Kebenaran adalah syarat supaya perubahannya ke arah yang tepat. Sesudah syarat itu terpenuhi, masih ada tiga hal yang harus sampai.') +
        fig('Dari benar menjadi berguna', 'Kalau satu kotak hilang, penerima harus menebak isinya.',
          row(node('Apa', 'Yang terlihat di layar'), arr(), node('Kapan', 'Keadaan yang memunculkannya'), arr(), node('Ke mana', 'Arah perbaikan', true))) +
        p('Prinsip ini bertahan karena pengetahuan di antara kalian timpang. Kamu baru saja melihat masalahnya, ia belum. Kamu tahu seberapa serius, ia tidak. Setiap hal yang tidak kamu tulis akan ia isi dengan dugaan, dan orang yang sedang cemas cenderung menduga yang terburuk.',
          'Dari sisi penulis komentar, celah itu nyaris tidak terlihat. Di kepalamu semuanya lengkap, sehingga “validasinya salah” terasa seperti kalimat yang utuh.') },
      { id: 'diam', title: 'Kerugian yang tidak tercatat', body:
        p('Komentar yang benar tetapi buntu punya akibat kedua. Penerimanya harus bertanya balik, dan bertanya balik kepada orang yang baru saja menyalahkannya membutuhkan keberanian. Sebagian orang memilih menebak.') +
        iceberg('Satu kalimat “ini jelas salah”', 'Yang di bawah air jarang dihubungkan kembali ke komentarnya.', 'Bug diperbaiki, mungkin',
          'Waktu habis untuk menebak', 'Bagian yang benar ikut diubah', 'Pertanyaan berikutnya ditahan', 'Bug berikutnya dilaporkan terlambat') +
        p('Baris terakhir yang membuat urusan ini menjadi urusan tim. Seseorang yang menemukan data ganda pada hari Senin, lalu baru berani menyebutnya pada hari Kamis, memberi masalah itu tiga hari untuk bertambah besar. Tidak ada laporan yang akan mencatat penyebabnya sebagai “komentar review bulan lalu”.') },
      { id: 'domain', title: 'Pelatih renang dan montir', body:
        p('Pelatih renang yang berteriak “Kakimu salah!” dari tepi kolam mengatakan hal yang benar. Anak di air sudah tahu ada yang tidak beres, karena ia tidak maju. Pelatih yang lebih baik berkata, “Lututmu menekuk terlalu dalam. Coba tendang dari pinggul, dua putaran.” Anak itu langsung punya sesuatu untuk dicoba.',
          'Montir melihatnya dari sisi sebaliknya. Pelanggan yang berkata “motornya tidak enak” membuat ia harus membongkar banyak hal. Pelanggan yang berkata “bunyi berdecit setiap rem depan ditekan saat hujan” hampir menyerahkan jawabannya.',
          'Di kedua tempat itu, orang tidak menuntut lawan bicaranya lebih sopan. Mereka menginginkan keterangan yang bisa dipakai. Kesopanan yang tulus sering ikut hadir dengan sendirinya, sebab menggambarkan kejadian membuatmu berhenti menggambarkan orangnya.') },
      { id: 'uji', title: 'Cara menguji komentarmu', body:
        p('Bacalah drafmu dan ajukan tiga pertanyaan dari kursi penerima:') +
        ol('Bisakah aku memunculkan masalah ini sendiri, tanpa bertanya lagi?',
          'Tahukah aku apa yang akan terlihat kalau sudah beres?',
          'Adakah kata di sini yang membicarakan aku, padahal seharusnya membicarakan kode?') +
        p('Kalau jawaban pertama “tidak”, tambahkan keadaan dan datanya. Kalau jawaban kedua “tidak”, sebutkan hasil yang kamu harapkan. Kalau jawaban ketiga “ya”, hapus katanya. Biasanya tidak ada informasi yang hilang.') },
      { id: 'batas', title: 'Batasnya', body:
        p('Kelengkapan ada takarannya. Untuk kekeliruan ejaan, menuliskan kata yang betul sudah cukup. Untuk rekan yang sudah bertahun-tahun bekerja bersamamu, tiga kata mungkin terbaca sempurna karena kalian berbagi latar yang sama. Tetap ingat bahwa orang lain juga membaca utas itu.',
          'Prinsip ini juga tidak meminta kamu menghaluskan fakta yang keras. Kunci rahasia yang ikut tersimpan di kode harus disebut dengan terang dan segera. Terang dan menghina adalah dua hal yang berbeda: “Kunci pembayaran ikut tersimpan di berkas ini, perlu dicabut hari ini” sangat tegas, dan tidak menyebut siapa pun ceroboh.',
          'Terakhir, ada orang yang akan merasa diserang oleh kalimat sebaik apa pun, dan ada hari ketika kamu yang sedang lelah. Kamu tidak bertanggung jawab atas setiap perasaan yang muncul. Tanggung jawabmu berhenti pada kalimat yang jelas, bisa dikerjakan, dan tertuju pada kodenya.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w46-16-angka-benar-urutan-keliru',
    title: 'Angkanya Benar, Urutannya Keliru',
    excerpt: 'Daftar jarak menampilkan angka yang tepat, jadi urutannya pasti tepat juga? Lihat bagaimana teks mengacaukan urutan, dan cara mengujinya cepat.',
    tags: ['Pengurutan', 'Pengujian'],
    lead: 'Dua belas kilometer lebih dekat daripada tiga kilometer. Begitu menurut komputer, kalau kamu menanyakannya dalam bentuk teks.',
    sections: [
      { id: 'layar', title: 'Layar yang meyakinkan', body:
        p('Buka daftar bengkel terdekat di sebuah aplikasi. Bengkel pertama tertulis 12 km, bengkel kedua 25 km, bengkel ketiga 3 km. Kamu mengecek ketiganya di peta. Semua jaraknya benar.',
          'Karena angkanya cocok, mudah sekali menandai fitur ini beres. Mata kita memeriksa isi setiap baris, padahal janji fitur ini ada pada hubungan antarbaris: yang terdekat harus paling atas.',
          'Anggapan “angkanya benar, berarti urutannya benar” terasa wajar karena bagi manusia keduanya memang satu paket. Kita melihat 12 dan 3, lalu langsung tahu mana yang lebih kecil. Komputer hanya tahu kalau yang dibandingkan adalah angka.') },
      { id: 'sebab', title: 'Apa yang dibandingkan komputer', body:
        p('Ketika jarak sudah menjadi teks, pembandingannya berlangsung seperti di kamus: karakter pertama dulu, dan kalau sama baru lanjut ke berikutnya. Pada “12 km” dan “3 km”, karakter pertamanya adalah 1 dan 3. Karena 1 datang sebelum 3, pertandingan selesai di sana. Angka 2 di belakangnya tidak sempat dilihat.') +
        pre('const jarak = ["3 km", "12 km", "25 km"];\njarak.sort();\n// ["12 km", "25 km", "3 km"]\n\n[3, 12, 25].sort();\n// [12, 25, 3]  juga keliru!\n\n[3, 12, 25].sort((a, b) => a - b);\n// [3, 12, 25]') +
        p('Contoh kedua sering mengejutkan. Di JavaScript, ' + c('sort()') + ' tanpa fungsi pembanding mengubah isinya menjadi teks lebih dulu, bahkan ketika semuanya angka. Banyak bahasa lain, misalnya Python, mengurutkan daftar angka sebagai angka. Jadi kebiasaan dari satu bahasa bisa menjebakmu di bahasa lain.') },
      { id: 'tempat', title: 'Tempat lain jebakan yang sama muncul', body:
        p('Jarak hanya salah satu korbannya. Setiap nilai yang dirapikan untuk manusia sebelum diurutkan punya risiko serupa.') +
        table(['Yang tampil', 'Kalau diurutkan sebagai teks'],
          ['Rp9.000 dan Rp15.000', 'Yang 15.000 dianggap lebih murah'],
          ['5 Maret dan 12 Januari', '12 Januari di depan karena angka 1'],
          ['Antrean 9 dan antrean 10', 'Nomor 10 dipanggil lebih dulu'],
          ['Versi 1.9 dan versi 1.10', '1.10 dianggap lebih lama'],
          ['800 m dan 3 km', '3 km dianggap lebih dekat']) +
        p('Baris terakhir perlu perhatian lebih. Membuang satuannya lalu membandingkan angkanya pun tetap keliru, karena 800 lebih besar daripada 3. Semua jarak harus dibawa ke satuan yang sama dulu, misalnya meter.') },
      { id: 'obat', title: 'Urutkan nilainya, baru hias teksnya', body:
        p('Obatnya berupa urutan kerja. Simpan nilai mentahnya sampai langkah terakhir, dan ubah menjadi teks hanya ketika akan ditampilkan.') +
        pre('const daftar = bengkel\n  .toSorted((a, b) => a.meter - b.meter)\n  .map((x) => ({ nama: x.nama, jarak: tulisJarak(x.meter) }));') +
        p('Kalau pengurutan terjadi di basis data, periksa jenis kolomnya. Kolom harga yang disimpan sebagai teks akan memberi masalah yang sama lewat ' + c('ORDER BY') + ', dan sebaiknya diperbaiki di kolomnya.',
          'Jika kamu menemukan ini di kode orang lain, sebutkan apa yang tampak di layar. Jebakannya halus dan banyak orang berpengalaman pernah jatuh ke dalamnya. “Yang 12 km muncul di atas yang 3 km” sudah menjelaskan hampir semuanya.') },
      { id: 'uji', title: 'Mengapa lolos dari percobaan', body:
        p('Bug ini pandai bersembunyi. Kalau data ujimu berisi 2 km, 5 km, dan 8 km, urutannya sempurna. Kalau berisi 11 km, 24 km, dan 37 km, juga sempurna. Kekacauan baru muncul saat jumlah digitnya bercampur.') +
        checks('Data uji untuk apa pun yang diurutkan',
          'Ada nilai satu digit dan dua digit sekaligus, misalnya 3 dan 12.',
          'Ada nilai yang melewati batas satuan, misalnya 800 m dan 3 km.',
          'Ada dua nilai yang sama persis.',
          'Ada nilai kosong atau tidak diketahui.',
          'Data masuknya sengaja diacak, supaya urutan bagus tidak terjadi karena kebetulan.') +
        p('Empat atau lima baris data sudah cukup. Simpan sebagai test, sebab kesalahan ini gemar kembali ketika seseorang merapikan kode dan memindahkan pengubahan teksnya ke atas.') },
      { id: 'benar', title: 'Kapan mengurutkan teks memang aman', body:
        p('Ada teks yang urutannya sama dengan urutan nilainya. Tanggal berbentuk ' + c('2027-03-05') + ' aman, karena tahunnya di depan dan setiap bagian punya panjang tetap. Nomor antrean yang ditulis ' + c('009') + ' dan ' + c('010') + ' juga aman selama jumlah digitnya tidak bertambah.',
          'Ada pula pembanding teks yang mengerti angka, misalnya ' + c('localeCompare') + ' dengan pilihan ' + c('numeric: true') + '. Ia berguna untuk nama berkas seperti “foto 2” dan “foto 10”. Untuk jarak dan harga, tetap pakai angkanya, sebab pembanding itu tidak mengerti satuan.',
          'Jadi periksa dua hal secara terpisah setiap kali melihat daftar yang terurut. Pertama, apakah nilainya benar. Kedua, apakah baris di atas memang mendahului baris di bawahnya. Pertanyaan kedua hanya butuh satu lirikan, asalkan kamu ingat menanyakannya.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w46-17-buang-empat-kata-dari-review',
    title: 'Empat Kata yang Dibuang Sebelum Menekan Kirim',
    excerpt: 'Latihan menyunting komentar review: cari “jelas”, “masa”, “cuma”, dan “seharusnya kamu”, hapus, lalu isi lubangnya dengan contoh yang nyata.',
    tags: ['Code Review', 'Menulis'],
    lead: 'Kamu tidak perlu menjadi orang yang lebih sabar untuk menulis komentar yang lebih baik. Cukup buka fitur pencarian teks dan cari empat kata.',
    sections: [
      { id: 'daftar', title: 'Empat kata dan kerjanya', body:
        p('Keempat kata ini jarang membawa informasi tentang kode. Yang mereka bawa adalah informasi tentang jarak antara kamu dan penerimanya.') +
        table(['Kata', 'Yang terdengar oleh penerima'],
          ['“jelas”', 'Semua orang sudah tahu, hanya kamu yang belum'],
          ['“masa”', 'Aku heran kamu bisa begini'],
          ['“cuma”, “tinggal”', 'Ini mudah, jadi kalau sulit bagimu, itu masalahmu'],
          ['“seharusnya kamu”', 'Kamu melanggar sesuatu yang tidak pernah kuberi tahu']) +
        p('Penulisnya hampir tidak pernah bermaksud begitu. “Tinggal” malah sering ditulis untuk menenangkan. Masalahnya, nada suara dan raut wajahmu tidak ikut terkirim, dan pembacanya mengisi sendiri dengan nada yang ia takuti.') },
      { id: 'langkah', title: 'Langkahnya', body:
        ol('Tulis semua komentar sebagai draf, sebebas-bebasnya.',
          'Cari keempat kata tadi satu per satu.',
          'Hapus katanya. Jangan diganti dulu dengan kata yang lebih halus.',
          'Baca kalimat yang tersisa. Apakah masih ada isinya?',
          'Kalau kosong, tambahkan contoh: data apa yang dimasukkan, dan apa yang muncul di layar.') +
        p('Langkah ketiga terdengar remeh, tetapi menentukan. Kalau kamu langsung mengganti “jelas salah” menjadi “kurang tepat”, kalimatnya memang lebih lembut, dan lubangnya tetap tidak terlihat. Dengan menghapusnya, kamu dipaksa melihat apa yang belum ada.') },
      { id: 'contoh', title: 'Dikerjakan pada empat komentar', body:
        p('Bahannya aplikasi pemesanan lapangan futsal. Kamu sudah mencoba fitur pembatalannya dan menulis empat komentar dengan cepat.') +
        vs('Setelah katanya dihapus dan lubangnya diisi', 'Draf', 'Yang dikirim',
          ['“Jelas salah jamnya.”', '“Pesanan pukul 19.00 tampil sebagai 12.00 di ponselku.”'],
          ['“Masa bisa batal setelah main?”', '“Pesanan kemarin masih bisa dibatalkan, dan uangnya kembali.”'],
          ['“Tinggal tambah indeks.”', '“Dengan 5.000 data uji, daftarnya terbuka sekitar 4 detik. Mungkin perlu indeks di kolom tanggal?”'],
          ['“Seharusnya kamu pakai komponen tombol kita.”', '“Kita punya komponen Tombol di folder ui, warnanya otomatis ikut tema.”']) +
        p('Lihat komentar pertama. Setelah “jelas” dihapus, yang tersisa hanya “salah jamnya”, dan kamu terpaksa menuliskan kejadiannya. Dari “19.00 menjadi 12.00” penerima bisa langsung menebak penyebabnya: selisih tujuh jam, kemungkinan besar zona waktu. Petunjuk itu tidak ada di draf.',
          'Komentar keempat berubah paling halus. Isinya sama, yaitu ada komponen yang sudah tersedia. Bedanya, versi baru memberi tahu tempatnya. Orang yang baru bergabung mungkin memang belum pernah mendengar komponen itu ada.') },
      { id: 'saudara', title: 'Saudara dekat keempat kata itu', body:
        p('Setelah terbiasa, kamu akan mulai mengenali kerabatnya. Beberapa yang sering lewat:') +
        ul(b('“Kenapa tidak...”') + ' yang sebenarnya perintah. Kalau memang ingin tahu, tulis “Aku ingin mengerti alasannya”.',
          b('“Lagi-lagi”') + ' dan “sudah kubilang”. Kalau masalahnya berulang, bicarakan langsung dan cari sebabnya bersama.',
          b('“Semua orang juga tahu”') + '. Tautkan dokumennya. Kalau dokumennya tidak ada, ternyata belum semua orang tahu.',
          b('Tanda tanya dan tanda seru ganda.') + ' Satu sudah cukup.') +
        p('Kamu tidak perlu menghafal daftar panjang. Setiap kata yang menilai orangnya, dan tidak menerangkan kodenya, adalah calon untuk dihapus.') },
      { id: 'cek', title: 'Pemeriksaan satu menit', body:
        checks('Sebelum menekan Kirim',
          'Aku sudah mencari “jelas”, “masa”, “cuma”, “tinggal”, dan “seharusnya kamu”.',
          'Setiap kalimat masih berisi setelah katanya dihapus.',
          'Paling tidak satu contoh data tertulis untuk setiap masalah.',
          'Kata “kamu” hanya muncul untuk bertanya atau berterima kasih.',
          'Aku mau membaca kalimat ini keras-keras di sebelah orangnya.') +
        p('Butir terakhir adalah saringan paling jujur. Kalau kamu membayangkan mengucapkannya sambil duduk bersebelahan dan terasa kikuk, tulisannya masih perlu disentuh.') },
      { id: 'takaran', title: 'Jangan sampai berputar-putar', body:
        p('Ada risiko di arah sebaliknya. Orang yang terlalu khawatir menyinggung menulis, “Maaf ya, mungkin aku yang salah, tapi kalau tidak keberatan barangkali bisa dipertimbangkan...” Penerimanya selesai membaca tanpa tahu bahwa ada uang yang bisa kembali setelah pertandingan selesai.',
          'Menghapus empat kata tadi justru membuat kalimatmu lebih pendek dan lebih tegas. “Pesanan kemarin masih bisa dibatalkan, dan uangnya kembali” tidak memakai pelembut sama sekali. Ia tajam karena faktanya, dan tidak melukai siapa pun.',
          'Kata-kata itu juga boleh hidup di tempat lain. “Cuma” dalam “tadi cuma kucoba di Android” adalah keterangan yang jujur tentang dirimu sendiri. Yang kamu cari adalah pemakaian yang mengecilkan orang lain atau pekerjaannya. Untuk itu, mesin pencari hanya menunjukkan tempatnya. Yang memutuskan tetap telingamu.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w46-18-kritik-benar-yang-masih-terasa',
    title: 'Kritik yang Benar, dan Masih Terasa sampai Sekarang',
    excerpt: 'Ingat satu kritik yang isinya tepat tetapi membuatmu malas bertanya lagi. Bongkar kalimatnya, lalu tulis ulang menjadi versi yang kamu butuhkan.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Orang jarang mengingat kritik yang salah, karena mudah dibantah. Yang menempel bertahun-tahun biasanya kritik yang benar, disampaikan dengan cara yang membuatmu ingin menghilang.',
    sections: [
      { id: 'pilih', title: 'Pilih satu kalimat', body:
        p('Cari satu kritik yang pernah kamu terima tentang pekerjaanmu. Syaratnya dua: isinya ternyata benar, dan setelah menerimanya kamu jadi enggan bertanya kepada orang itu. Boleh dari kolom review, boleh dari dosen, atasan, atau pelanggan.',
          'Tulis kalimatnya seingatmu. Tidak perlu persis. Kalau ada kata tertentu yang masih bisa kamu dengar nadanya, lingkari. Simpan untuk dirimu sendiri dan jangan sebut nama orangnya, supaya pikiranmu tetap di kalimat, bukan di dendam lama.',
          'Kalau ingatan itu masih sangat berat, pilih yang lebih ringan. Latihan ini berguna justru ketika kamu bisa memandangnya dengan agak santai.') },
      { id: 'bongkar', title: 'Pisahkan isinya dari lukanya', body:
        p('Bagi kalimat itu menjadi tiga bagian. Contoh berikut memakai kritik rekaan tentang laporan stok apotek, supaya terlihat cara mengisinya.') +
        table(['Pertanyaan', 'Contoh isian'],
          ['Fakta apa yang ada di dalamnya?', 'Obat yang kedaluwarsa masih dihitung sebagai stok'],
          ['Penilaian apa yang ikut menempel?', '“Kerja kok tidak dicek”'],
          ['Apa yang tidak kamu ketahui setelah membacanya?', 'Obat mana, dilihat di laporan mana, dan harus dibuang atau ditandai']) +
        p('Pada banyak kasus, bagian ketiga lebih panjang daripada dugaanmu. Kita mengingat rasa sakitnya dan lupa bahwa kalimat itu juga miskin informasi. Setelah menerimanya, kamu masih harus menebak-nebak sendirian, dan rasa sendirian itulah yang sering lebih lama tinggal.') },
      { id: 'baca', title: 'Apa kata hasilnya tentang dirimu', body:
        p('Lihat bagian mana yang paling mengganggumu. Jawabannya berbeda untuk setiap orang, dan menunjukkan apa yang perlu kamu jaga ketika giliranmu menulis.') +
        ul(b('Penilaian tentang dirimu.') + ' Kamu peka terhadap kata yang menyerang orang. Kemungkinan besar kamu sudah menghindarinya, tetapi periksa apakah kamu jadi terlalu berbelit.',
          b('Tempatnya di depan umum.') + ' Bagimu ruang sama pentingnya dengan kalimat. Biasakan menyampaikan hal besar secara pribadi, lalu catat keputusannya di utas.',
          b('Tidak ada arah.') + ' Kamu butuh jalan keluar. Pastikan komentarmu sendiri selalu membawanya.',
          b('Datang terlambat.') + ' Mungkin kritiknya muncul setelah semuanya selesai. Latih dirimu memberi kabar lebih awal, walaupun belum lengkap.',
          b('Kamu setuju, tetapi malu.') + ' Rasa malu itu mungkin tentang standarmu sendiri. Orang yang menulis barangkali tidak seketus yang kamu ingat.') +
        p('Butir terakhir layak dipikirkan tanpa tergesa. Mengakui bahwa sebagian luka datang dari dalam tidak membuat kalimatnya menjadi baik. Ia hanya membantumu melihat apa yang bisa kamu ubah dan apa yang tidak.') },
      { id: 'ulang', title: 'Tulis versi yang kamu butuhkan', body:
        p('Sekarang tulis ulang kritik itu. Faktanya harus tetap utuh, jangan dilunakkan. Bayangkan kamu membacanya pada hari itu, lalu bisa langsung bekerja.') +
        chat('Contoh dari kasus apotek', 'Versi kedua tidak lebih lembut soal masalahnya.',
          { who: 'Yang diterima', text: 'Obat kedaluwarsa masih dihitung stok. Kerja kok tidak dicek?' },
          { who: 'Yang dibutuhkan', text: 'Di laporan stok Mei, 40 obat kedaluwarsa masih ikut terhitung. Bisa dipisahkan sebelum rapat jam 3?', me: true }) +
        p('Bandingkan kedua kalimatmu. Hitung berapa kata yang berubah dan berapa fakta yang bertambah. Versi baru biasanya memang lebih panjang, tetapi tambahannya hampir semuanya fakta. Penulis aslinya mungkin sedang terburu-buru, dan kalimat yang menolong ternyata tidak meminta waktu sebanyak yang kita kira.') },
      { id: 'balik', title: 'Balikkan arahnya', body:
        p('Bagian ini kurang enak, dan paling berguna. Mungkinkah ada orang yang menyimpan kalimatmu dengan cara yang sama? Ingat rekan yang dulu sering bertanya kepadamu, lalu pelan-pelan berhenti. Buka utas terakhir di antara kalian.',
          'Kalau kamu menemukan kalimat yang sekarang membuatmu mengernyit, kamu punya pilihan. Untuk kejadian yang masih baru, satu pesan pendek sering cukup: “Komentarku tempo hari tidak membantu. Yang kumaksud ini.” Untuk kejadian yang sudah lama, tidak perlu menggali kembali demi melegakan dirimu sendiri. Perbaiki pada orang berikutnya.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Simpan dua versi kalimat tadi berdampingan di catatanmu. Saat hendak mengirim komentar yang berat, buka catatan itu dan tanyakan yang mana yang lebih mirip dengan drafmu.',
          'Kalau kamu punya rekan yang nyaman diajak bicara, ceritakan juga jenis kritik yang paling mudah kamu terima. Misalnya, “Kalau ada yang salah, langsung saja sebut contohnya, aku tidak apa-apa.” Orang yang bekerja denganmu tidak bisa membaca pikiranmu. Mereka biasanya senang diberi petunjuk.') +
        quote('Kritik lama yang masih terasa bisa menjadi alat ukur yang bagus. Ia mengingatkanmu, dengan sangat rinci, bagaimana rasanya berada di ujung lain kalimat.') },
    ],
  },
];
