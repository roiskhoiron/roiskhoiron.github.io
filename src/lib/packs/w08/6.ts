import { p, ul, ol, b, quote, table, vs, checks, story, chat, anatomy, quad, dots, fig, node, ask, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w08-31-kalimat-pembuka-kabar-buruk',
    title: 'Kalimat Pertama yang Membuka Kabar Buruk',
    excerpt: 'Kabar terlambat butuh empat isi dan satu urutan. Kenali aturan waktunya, cara menaruh tanggal di depan, dan geseran yang tidak perlu diumumkan.',
    tags: ['Komunikasi', 'Menulis'],
    lead: 'Kamu sudah tahu harus bicara, dan tahu harus cepat. Tetap saja, jarimu berhenti di kalimat pertama. Bagian itu bisa disiapkan sebelum kamu membutuhkannya.',
    sections: [
      { id: 'empat', title: 'Empat isi yang harus ada', body:
        p('Kabar terlambat biasanya ditulis dalam keadaan gugup. Dalam keadaan itu kamu akan melupakan sesuatu, dan yang terlupa hampir selalu hal yang paling dibutuhkan pembaca. Simpan empat baris berikut di tempat yang mudah terlihat, misalnya di kertas kecil dekat layar.') +
        ol(b('Apa yang mundur, dan ke kapan.'), b('Apa yang baru kuketahui.'), b('Pilihan yang masih kita punya.'), b('Kapan aku memberi kabar lagi.')) +
        p('Contohnya untuk aplikasi pengaduan warga di sebuah kelurahan, dengan fitur unggah foto yang dijanjikan Jumat:') +
        anatomy('Empat baris dalam satu pesan', 'Contoh pesan. Pembaca yang berhenti di baris pertama pun sudah tahu hal terpenting.',
          ['Unggah foto kemungkinan tidak selesai Jumat, perkiraanku sekarang Kamis depan.', 'Tanggal lama dan tanggal baru, berdampingan.'],
          ['Foto dari ponsel lama ternyata terlalu besar dan gagal terkirim.', 'Satu temuan, tanpa istilah teknis.'],
          ['Kita bisa mundur, atau buka Jumat dengan foto dikirim lewat nomor pesan kelurahan.', 'Dua jalan yang bisa dipilih.'],
          ['Besok jam tiga kukabari hasil percobaannya.', 'Jam yang bisa dipegang.']) },
      { id: 'kenapa-tanggal', title: 'Mengapa tanggal mendapat tempat pertama', body:
        p('Petugas kelurahan yang membaca pesanmu mungkin sedang berdiri di loket. Ia punya beberapa detik. Kalau kalimat pertamamu tentang ukuran berkas gambar, ia harus menahan napas sampai akhir untuk tahu apakah ini urusannya. Kalau kalimat pertamamu tentang Jumat dan Kamis, ia langsung tahu bahwa spanduk pengumuman harus ditahan.',
          'Urutan ini juga menolongmu. Setelah hal terberat keluar, sisa pesannya terasa lebih ringan ditulis. Orang yang menyimpan tanggal di akhir biasanya menulis pembuka semakin panjang, sebab setiap kalimat tambahan menunda momen yang tidak enak itu.') },
      { id: 'hari-itu', title: 'Aturan waktu: hari itu juga', body:
        p('Kapan pesan itu dikirim? Pakai satu pemicu yang bisa kamu rasakan sendiri: ' + b('begitu kamu tidak lagi percaya pada tanggalnya, kabarnya keluar hari itu juga') + ', walaupun perkiraan barunya masih kasar.',
          'Pemicu ini sengaja dibuat pribadi. Ia tidak menunggu persentase, rapat, atau bukti. Kalau kamu ditanya teman dekat di luar kantor, “Jadi Jumat kelar?”, dan kamu tertawa getir, pemicunya sudah menyala.',
          '“Hari itu juga” berarti sebelum orang yang bersangkutan pulang, bukan pukul sebelas malam ketika pesanmu baru dibaca besok. Kalau sudah telanjur malam, kirim tetap boleh, lalu pastikan pagi berikutnya kabarnya sampai lewat suara atau tatap muka.') },
      { id: 'saring', title: 'Geseran yang tidak perlu diumumkan', body:
        p('Setelah belajar bicara lebih awal, ada risiko baru: mengumumkan segalanya. Saringannya satu pertanyaan.') +
        fig('Perlu dikabarkan atau tidak', 'Yang diperiksa adalah rencana orang lain, bukan besarnya rasa bersalahmu.',
          row(node('Ada geseran', 'sekecil apa pun'), arr(), ask('Adakah orang yang akan mengubah rencananya kalau tahu?'), arr('ya'), node('Kabari hari ini', 'empat baris', true)),
          row(node('Kalau tidak ada', 'dan tanggal akhir tetap'), arr(), node('Kerjakan saja', 'catat untuk dirimu'))) +
        p('Mundur dua jam pada pekerjaan yang baru dipakai minggu berikutnya tidak menggerakkan siapa pun. Mundur dua jam pada pagi peluncuran bisa menggerakkan semua orang. Besarnya geseran tidak menentukan, yang menentukan adalah siapa yang bersandar padanya.') },
      { id: 'sesudah', title: 'Yang terjadi setelah tombol kirim', body:
        p('Pesan yang baik tetap bisa dibalas dengan kekecewaan. Jangan buru-buru menambah penjelasan untuk meredakannya. Balas yang ditanya, lalu kembali ke pilihan. Kalau seseorang bertanya “kok bisa?”, jawab satu kalimat dan tawarkan waktu untuk membahas lengkapnya.',
          'Setelah itu, janji keempat menunggu. Besok jam tiga kamu harus muncul, bahkan ketika belum ada kemajuan. Bagi pembacamu, jam tiga yang ditepati adalah bukti pertama bahwa tanggal barumu lebih kuat daripada yang lama.',
          'Coba lihat pekerjaan yang sedang kamu pegang sekarang. Apakah kamu masih percaya pada tanggalnya? Kalau tidak, empat baris tadi bisa selesai sebelum kamu pulang.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w08-32-kursor-berkedip',
    title: 'Pukul Tiga Sore, Kursor Berkedip, Pesan Masih Kosong',
    excerpt: 'Kamu tahu harus mengabarkan keterlambatan hari ini, tetapi kalimat pertamanya terus dihapus. Kenali jebakannya dan kirim dalam sepuluh menit.',
    tags: ['Menulis', 'Kebiasaan kerja'],
    lead: 'Kotak pesannya sudah terbuka. Kamu mengetik satu paragraf tentang basis data, menghapusnya, lalu mengetik lagi. Tujuh menit berlalu dan layarnya kembali putih.',
    sections: [
      { id: 'momen', title: 'Kali ini kamu datang lebih awal', body:
        p('Situasinya lebih baik daripada yang lalu-lalu. Kamu sedang membuat jadwal janji temu untuk klinik hewan, baru hari kedua, dan kamu sudah melihat pekerjaannya membengkak. Tidak ada yang marah, tidak ada yang mepet. Kamu hanya perlu mengirim beberapa baris.',
          'Justru karena itu, macetnya terasa aneh. Pada hari kelima, keadaan memaksamu bicara. Pada hari kedua, tidak ada yang memaksa. Selalu ada alasan untuk menutup kotak pesan dan “coba dulu sejam lagi”.') },
      { id: 'draf', title: 'Tiga draf yang biasanya dihapus', body:
        table(['Draf', 'Yang sedang kamu lakukan'],
          ['“Jadi gini, struktur basis data kita ternyata…”', 'Mencari pengertian sebelum menyebut kabarnya.'],
          ['“Maaf ganggu, mau info dikit soal jadwal…”', 'Mengecilkan kabar supaya kamu tidak terlihat merepotkan.'],
          ['“Halo, lagi sibuk nggak?”', 'Memindahkan beban membuka percakapan ke penerimanya.']) +
        p('Ketiganya manusiawi, dan ketiganya menunda hal yang sama: sebuah tanggal. Setelah membaca draf mana pun, penerimanya masih harus bertanya, “Jadi kenapa?”') },
      { id: 'gejala', title: 'Tanda kamu mulai menghindar', body:
        ul('Kamu merapikan pilihan kata pada kalimat yang belum memuat kabarnya.',
          'Kamu membuka kode lagi “untuk memastikan”, padahal temuannya sudah jelas sejak siang.',
          'Kamu berpikir bahwa besok pagi waktunya lebih enak, tanpa bisa menyebut enaknya di mana.',
          'Kamu membayangkan balasan terburuk dan mulai menulis jawaban untuknya.') +
        p('Yang terakhir paling menguras tenaga. Kamu sedang berdebat dengan orang yang belum membaca apa pun.') },
      { id: 'sepuluh', title: 'Mulai dari tanggal, lalu mundur ke atas', body:
        p('Jangan mencari kalimat pembuka yang bagus. Ketik dua tanggal lebih dulu, bahkan sebagai coretan: Jumat, lalu Selasa. Sesudah itu bangun kalimat di sekelilingnya.') +
        story('Dari layar putih ke terkirim', 'Menit contoh. Pesan yang agak kaku tetap jauh lebih berguna daripada pesan indah yang tidak terkirim.',
          { at: 'Menit 0–1', title: 'Ketik dua tanggal', text: 'Jumat. Selasa. Hanya itu dulu.' },
          { at: 'Menit 1–3', title: 'Jadikan kalimat', text: '“Jadwal janji temu kemungkinan tidak selesai Jumat, perkiraanku Selasa.”', tag: 'terberat lewat' },
          { at: 'Menit 3–6', title: 'Tambah dua baris', text: 'Temuannya, lalu apa yang masih bisa jalan hari Jumat.' },
          { at: 'Menit 6–8', title: 'Pasang jam', text: '“Besok jam sebelas kukabari lagi.” Langsung buat pengingatnya.' },
          { at: 'Menit 8–9', title: 'Baca sekali', text: 'Hapus permintaan maaf kedua dan istilah teknis yang tidak dikenal penerima.' },
          { at: 'Menit 10', title: 'Kirim', text: 'Tutup kotaknya. Kembali bekerja.', mood: 'up' }) },
      { id: 'jadi', title: 'Bentuk akhirnya', body:
        chat('Percakapan yang akhirnya terkirim', 'Tidak dramatis. Kebanyakan kabar yang datang awal berakhir seperti ini.',
          { who: 'Kamu', text: 'Jadwal janji temu kemungkinan tidak selesai Jumat, perkiraanku Selasa. Ternyata satu dokter bisa praktik di dua ruangan, dan itu belum dihitung. Jumat kita bisa buka untuk dokter satu ruangan dulu. Besok jam 11 kukabari.', me: true },
          { who: 'Pemilik klinik', text: 'Dokter satu ruangan dulu saja. Yang lain tetap telepon.' },
          { who: 'Kamu', text: 'Siap.', me: true }) +
        p('Perhatikan bahwa keputusannya datang dalam satu balasan. Itu terjadi karena pemilik klinik tidak perlu bertanya apa pun untuk memulai.') },
      { id: 'kabur', title: 'Kalau tanggal penggantinya belum ada', body:
        p('Ada macet jenis lain: kursornya berkedip karena kamu memang belum punya tanggal kedua. Misalnya, pengingat vaksin untuk hewan peliharaan bergantung pada penyedia layanan pesan, dan mereka belum menjawab pertanyaanmu. Mengarang hari Selasa hanya akan membuatmu menulis pesan yang sama lagi pada hari Selasa.',
          'Untuk keadaan ini, ganti tanggal kedua dengan dua hal yang kamu tahu: apa yang sedang ditunggu, dan jam berapa kamu akan memutuskan. Tulis juga apa yang sebaiknya dilakukan penerima sementara itu.') +
        quote('“Pengingat vaksin kemungkinan tidak siap Jumat. Tanggal barunya belum ada karena penyedia pesan belum menjawab. Besok jam empat kukabari, dengan atau tanpa jawaban mereka. Sampai saat itu, tolong jangan dulu dijanjikan ke pemilik hewan.”') +
        p('Pesan itu mengaku tidak tahu, tetapi pembacanya tetap mendapat batas waktu dan satu tindakan. Kalau besok penyedianya masih diam, kabarmu berubah menjadi usul: resepsionis menelepon pemilik hewan yang jadwalnya paling dekat.') },
      { id: 'kecuali', title: 'Kalau pesannya tetap tidak keluar', body:
        p('Mungkin tulisan memang jalan yang salah. Bila kabarnya berat, orangnya mudah salah paham lewat teks, atau hubungan kalian sedang tegang, telepon atau datangi. Kamu bisa membaca dua tanggal tadi dari layar. Setelahnya, kirim ringkasan pendek supaya ada catatan.',
          'Kalau yang menahanmu adalah ragu apakah kabarnya perlu, tanyakan siapa yang akan bertindak berbeda setelah membacanya. Untuk klinik hewan ini jawabannya jelas: orang yang menjawab telepon pada hari Jumat. Selama ada satu nama seperti itu, pesan ini layak keluar sore ini.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w08-33-mulai-dari-tanggal',
    title: 'Taruh Tanggal di Depan, Ceritanya Menyusul',
    excerpt: 'Pembaca kabar buruk menahan napas sampai tahu akibatnya bagi dirinya. Menaruh kesimpulan di kalimat pertama adalah sopan santun yang sangat praktis.',
    tags: ['Menulis', 'Komunikasi'],
    lead: '“Aku mau jelaskan dulu dari awal ya.” Kalimat sesopan itu bisa membuat orang lebih cemas daripada kabar buruknya sendiri.',
    sections: [
      { id: 'pengeras', title: 'Belajar dari pengeras suara stasiun', body:
        p('Bayangkan kamu berdiri di peron. Pengeras suara berbunyi: “Sehubungan dengan perbaikan rel di lintas utara yang dilakukan sejak dini hari dan masih menunggu pemeriksaan petugas…” Kamu memegang tas lebih erat. Keretaku dibatalkan? Terlambat berapa lama? Sempat beli minum tidak?',
          'Bandingkan dengan: “Kereta pukul 14.10 berangkat pukul 14.50, dari jalur yang sama.” Semua orang di peron langsung bergerak. Sebagian membeli minum, sebagian menelepon penjemput. Siapa pun yang penasaran soal rel masih bisa mendengarkan lanjutannya.',
          'Prinsipnya: ' + b('kalimat pertama harus cukup untuk bertindak, seandainya kalimat berikutnya tidak pernah dibaca.')) },
      { id: 'beban', title: 'Apa yang terjadi saat kesimpulan ditahan', body:
        p('Ketika seseorang menerima penjelasan tanpa tahu ujungnya, ia harus menyimpan setiap potongan sambil menebak ke mana arahnya. Tebakannya biasanya lebih buruk daripada kenyataan. Setelah ujungnya tiba, ia perlu mengulang dari awal karena baru sekarang ia tahu potongan mana yang penting.',
          'Kalau ujungnya diberikan lebih dulu, setiap kalimat sesudahnya punya tempat. “Mundur ke Kamis” menjadi kait, dan “karena formatnya berbeda” tinggal digantungkan di sana.') +
        vs('Isi sama, urutan dibalik', 'Cerita dulu', 'Tanggal dulu',
          ['Kemarin aku coba sambungkan kursi bioskop ke peta studio…', 'Pilih kursi mundur dari Jumat ke Rabu.'],
          ['…ternyata studio tiga nomornya dibalik…', 'Nomor kursi di studio tiga ternyata terbalik.'],
          ['…jadi harus dipetakan ulang…', 'Dua studio lain tetap bisa Jumat.'],
          ['…makanya mungkin Jumat agak berat.', 'Besok siang kukabari hasil pemetaannya.']) +
        p('Versi kiri menaruh kabarnya di tempat orang paling mungkin sudah berhenti membaca, lalu membungkusnya dengan “agak berat”. Seseorang bisa membacanya sampai habis dan tetap mengira Jumat masih aman.') },
      { id: 'kenapa-sulit', title: 'Kenapa kita terbiasa membaliknya', body:
        p('Urutan bercerita mengikuti urutan mengalami. Kamu mencoba, menemukan, menghitung, lalu menyimpulkan. Menuliskannya dengan urutan itu terasa alami karena begitulah kejadiannya bagimu. Pembaca tidak mengalami apa pun, jadi ia hanya butuh hasil akhirnya.',
          'Ada pula kebiasaan sekolah: jawaban yang baik menunjukkan caranya lebih dulu. Di kelas, guru sudah tahu jawabannya dan ingin melihat prosesmu. Di kantor, pembaca belum tahu jawabannya dan sedang menunggunya.') },
      { id: 'judul', title: 'Bagian yang muat di layar terkunci', body:
        p('Banyak pesan kerja pertama kali dibaca sebagai pemberitahuan di ponsel yang terkunci. Hanya beberapa kata pertama yang tampak. Bayangkan apa yang dilihat penerimamu di sana.') +
        table(['Yang terlihat', 'Yang dipikirkan penerimanya'],
          ['“Halo, mau update soal yang kemarin…”', 'Nanti saja kubuka.'],
          ['“Maaf banget sebelumnya, jadi…”', 'Waduh, apa yang terjadi?'],
          ['“Pilih kursi mundur Jumat → Rabu.”', 'Oke, iklan studio harus kutahan.']) +
        p('Ujian ini bisa kamu lakukan sebelum mengirim: tutup semua kecuali sepuluh kata pertama. Kalau yang tersisa belum memuat perubahan, geser isinya ke depan. Untuk surel, tempat yang sama adalah baris judul.') },
      { id: 'hangat', title: 'Langsung tetap bisa hangat', body:
        p('Ada kekhawatiran bahwa menyebut tanggal di awal terdengar dingin. Nada datang dari kalimat di sekitarnya. “Aku tahu iklannya sudah siap, jadi kukabari sekarang” menunjukkan perhatian tanpa menunda isi. Satu kalimat maaf di akhir juga cukup.',
          'Yang membuat pesan terasa dingin biasanya tidak adanya jalan keluar, atau kesan bahwa penulisnya tidak menyadari repotnya orang lain. Memutar-mutar pembuka tidak memperbaiki keduanya.') },
      { id: 'retak', title: 'Saat urutannya perlu dilonggarkan', body:
        p('Kabar yang menyentuh kehidupan pribadi seseorang, misalnya posisinya dihapus atau kerabatnya sakit, perlu jeda pembuka yang singkat agar ia bisa duduk dulu. Jeda itu satu kalimat, bukan lima.',
          'Ada juga percakapan yang memang bertujuan mencari sebab bersama. Di sana urutan kejadian adalah bahan utamanya. Dan bila pembaca belum tahu pekerjaan apa yang kamu maksud, sebutkan namanya sebelum tanggal. “Fitur pilih kursi” cukup, tanpa sejarah lengkapnya.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w08-34-tidak-semua-geseran-dilaporkan',
    title: 'Tidak Semua Geseran Layak Jadi Pengumuman',
    excerpt: 'Sesudah pernah dimarahi karena diam, orang mudah berubah melaporkan segalanya. Kabar penting lalu tenggelam bersama kabar yang tidak mengubah apa pun.',
    tags: ['Komunikasi', 'Fokus tim'],
    lead: 'Ruang percakapan tim berbunyi untuk kelima kalinya sejak pagi. “Label harga mundur dua jam ya.” Tidak ada yang membalas, karena sejak kabar ketiga orang sudah berhenti membaca.',
    sections: [
      { id: 'terasa-benar', title: 'Dari diam ke terlalu ramai', body:
        p('Keyakinan bahwa setiap keterlambatan harus dilaporkan biasanya tumbuh dari luka. Kamu pernah diam, akibatnya besar, dan seseorang berkata, “Lain kali bilang.” Kamu mengambil pelajaran itu dan menerapkannya pada segala hal, karena melapor terlalu banyak terasa lebih aman daripada terlalu sedikit.',
          'Ada benarnya: tidak ada yang akan memarahimu karena mengabarkan geseran dua jam. Karena tidak ada yang marah, kamu juga tidak pernah tahu bahwa kabar itu mulai diabaikan.') },
      { id: 'ongkos', title: 'Harga dari kabar yang tidak perlu', body:
        p('Ambil contoh tim aplikasi kasir untuk warung. Dalam seminggu, ada dua belas kabar mundur di ruang percakapan. Sebelas di antaranya tidak mengubah hari siapa pun. Satu di antaranya berbunyi: cetak struk belum siap untuk pelatihan pemilik warung besok pagi.') +
        dots('Perhatian pembaca sepanjang minggu', 'Contoh gambaran dalam titik, tanpa pengukuran.',
          ['Kabar pertama', 5, 'Dibuka, dibaca, dibalas.'],
          ['Kabar kelima', 3, 'Dibaca sekilas dari pemberitahuan.'],
          ['Kabar kesebelas', 1, 'Ditandai sudah dibaca.'],
          ['Kabar soal pelatihan', 1, 'Yang penting, dan bernasib sama.']) +
        p('Penulisnya merasa sudah melapor, dan secara harfiah memang begitu. Tetapi kabar yang tidak dibaca sama hasilnya dengan kabar yang tidak dikirim. Bedanya, sekarang ada dua orang yang merasa benar: yang sudah menulis, dan yang merasa wajar tidak membaca.',
          'Ada biaya lain untukmu. Setiap pengumuman kecil memotong konsentrasi dan mengundang pertanyaan. Kamu bisa menghabiskan lebih banyak waktu mengabarkan geseran dua jam daripada mengejarnya.') },
      { id: 'saringan', title: 'Satu saringan', body:
        p('Sebelum menulis, tanyakan: ' + b('apakah ada orang yang akan mengubah rencananya kalau tahu?') + ' Cobalah menyebut namanya. Kalau yang muncul hanya “ya biar pada tahu saja”, belum ada orangnya.') +
        quad('Ke mana kabarnya pergi', 'Kotak yang disorot adalah satu-satunya yang perlu mengganggu orang hari ini.',
          ['Tanggal akhir tetap', 'Tanggal akhir berubah'], ['Ada yang menunggu', 'Tidak ada yang menunggu'],
          [['Sebut di rapat rutin', 'Satu kalimat, tanpa pesan khusus.'], ['Kabari hari ini', 'Langsung ke orangnya.'], ['Kerjakan saja', 'Tidak perlu dibahas.'], ['Perbarui tiket', 'Tersedia bagi yang mencari.']], 1) +
        p('Kotak kanan bawah sering terlupa. Tanggal yang berubah tanpa ada yang menunggu tetap perlu dicatat di tempat yang bisa dicari, supaya orang yang datang belakangan tidak menyusun rencana di atas tanggal usang.') },
      { id: 'uji', title: 'Uji dengan beberapa kejadian', body:
        table(['Kejadian di tim kasir', 'Keputusannya'],
          ['Ubah warna tombol selesai sore, bukan siang', 'Kerjakan saja'],
          ['Laporan harian mundur sehari, dipakai bulan depan', 'Perbarui tiket'],
          ['Cetak struk belum siap, pelatihan besok pagi', 'Telepon penyelenggaranya sekarang'],
          ['Lima pekerjaan kecil masing-masing mundur dua jam', 'Kabari sebagai satu kabar, karena jumlahnya sudah satu hari lebih']) +
        p('Baris terakhir adalah jebakan saringan ini. Geseran kecil bisa menumpuk. Masing-masing lolos dari saringan, tetapi totalnya menggeser tanggal akhir. Karena itu, periksa jumlahnya sekali sehari, jangan hanya menilai satu per satu.') },
      { id: 'benar', title: 'Kapan melaporkan semuanya masuk akal', body:
        ul(b('Pada jam-jam kritis.') + ' Saat memindahkan data semalam suntuk dengan urutan kerja yang saling menunggu, mundur sepuluh menit pun penting bagi orang berikutnya.',
          b('Saat kepercayaan sedang dipulihkan.') + ' Kalau orang baru saja kaget karenamu, kabar yang lebih rapat untuk sementara membantu. Sepakati kapan kerapatannya dikurangi lagi.',
          b('Kalau diminta.') + ' Ada pekerjaan yang diatur kontrak atau aturan pelaporan. Ikuti, dan pakai satu tempat khusus agar tidak bercampur dengan percakapan harian.',
          b('Ketika kamu masih baru.') + ' Kamu belum tahu siapa bersandar pada apa. Tanyakan langsung: “Hal seperti ini perlu kukabari tidak?”') },
      { id: 'pegang', title: 'Jangan jadikan saringan tempat sembunyi', body:
        p('Pertanyaan tadi bisa disalahgunakan. “Kayaknya nggak ada yang terpengaruh” adalah kalimat yang enak diucapkan oleh orang yang takut bicara. Bedakan antara tahu dan berharap: kalau kamu belum pernah memeriksa siapa yang memakai hasilmu, jawabanmu masih harapan.',
          'Dalam keadaan ragu, pilih kabar kecil kepada satu orang daripada pengumuman ke semua orang. “Ini mundur sampai besok siang, ada yang terganggu di tempatmu?” Biayanya beberapa detik bagi satu orang, dan ruang ramai tetap tenang untuk kabar yang memang membutuhkannya.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w08-35-templat-empat-baris',
    title: 'Templat Empat Baris untuk Kabar Terlambat',
    excerpt: 'Salin templat ini, isi bagian dalam kurung, dan kirim hari itu juga. Lengkap dengan contoh terisi, versi pendek, dan cara menepati baris keempat.',
    tags: ['Templat', 'Menulis'],
    lead: 'Saat gugup, kemampuan menulis turun drastis. Templat mengambil alih urusan susunan supaya tenagamu tersisa untuk urusan isi.',
    sections: [
      { id: 'templat', title: 'Templatnya', body:
        quote('1. “[Pekerjaan] kemungkinan tidak selesai [tanggal lama], perkiraanku [tanggal baru].”',
          '2. “Yang baru kuketahui: [satu kalimat].”',
          '3. “Pilihan kita: [A] atau [B].”',
          '4. “Kukabari lagi [hari dan jam].”') +
        p('Simpan di tempat yang bisa kamu buka dalam dua ketukan: catatan yang disematkan, balasan cepat di aplikasi pesan, atau kertas di dekat layar. Templat yang harus dicari dulu akan kalah oleh dorongan untuk menunda.') },
      { id: 'isi', title: 'Isi satu contoh dari awal', body:
        p('Kasusnya: hitungan lembur otomatis untuk sebuah pabrik garmen. Janjinya siap Jumat, supaya gaji akhir bulan bisa memakainya. Rabu siang kamu menemukan bahwa lembur pada hari libur dihitung dengan aturan berbeda untuk pekerja borongan.') +
        ol(b('Pekerjaan dan tanggal.') + ' Pakai nama yang dikenal penerima. Bagian penggajian menyebutnya “hitungan lembur”, jadi jangan menulis nama modul. Tanggal barunya Selasa.',
          b('Temuan.') + ' Coba ucapkan kepada orang yang tidak bisa memprogram. “Pekerja borongan ternyata punya aturan lembur hari libur sendiri” lolos ujian itu.',
          b('Pilihan.') + ' Mundurkan hitungan otomatis, atau pakai otomatis untuk pekerja bulanan dan hitung borongan secara manual bulan ini.',
          b('Kabar berikutnya.') + ' Pilih saat kamu pasti tahu sesuatu yang baru. Besok siang kamu akan selesai mencocokkan contoh bulan lalu, jadi besok jam dua.') +
        anatomy('Hasil akhirnya', 'Contoh terisi. Seluruhnya terbaca dalam waktu kurang dari semenit.',
          ['Hitungan lembur kemungkinan tidak selesai Jumat, perkiraanku Selasa.', 'Baris 1. Cukup untuk bertindak.'],
          ['Yang baru kuketahui: pekerja borongan punya aturan lembur hari libur sendiri.', 'Baris 2. Satu sebab, bahasa penerima.'],
          ['Pilihan kita: mundur semua ke Selasa, atau pekerja bulanan otomatis Jumat dan borongan dihitung manual.', 'Baris 3. Dua jalan yang nyata.'],
          ['Kukabari lagi besok jam 14.00.', 'Baris 4. Jam, tanpa kata “nanti”.']) },
      { id: 'sulit', title: 'Kalau ada baris yang belum bisa diisi', body:
        table(['Yang kosong', 'Tulis begini'],
          ['Tanggal baru', '“Perkiraan barunya belum ada, kuhitung malam ini.”'],
          ['Sebab', '“Penyebabnya masih kucari, gejalanya: [yang terlihat].”'],
          ['Pilihan', '“Aku belum melihat jalan lain. Ada yang pernah mengalami?”'],
          ['Jam kabar berikutnya', 'Tidak boleh kosong. Pilih jam, lalu tepati.']) +
        p('Tiga baris pertama bergantung pada apa yang kamu ketahui, dan pengetahuanmu bisa belum lengkap. Baris keempat hanya bergantung pada kemauanmu, jadi tidak ada alasan untuk mengosongkannya.') },
      { id: 'kirim', title: 'Kirim ke mana, kapan', body:
        p('Kirim pada hari yang sama ketika kamu berhenti percaya pada tanggal lama. Penerima pertama adalah orang yang meminta pekerjaan itu. Kalau ia punya kebiasaan lambat membaca pesan, telepon dulu, lalu kirim teksnya sebagai catatan.',
          'Bila ada ruang percakapan bersama, taruh di sana setelah penerima pertama tahu. Orang tidak suka mengetahui kabar yang menyangkut janjinya di depan umum. Setelah pilihannya diputuskan, balas pesan yang sama dengan satu baris: “Diputuskan: borongan manual bulan ini.” Pembaca yang datang belakangan tidak perlu menggali percakapan panjang.') },
      { id: 'tepati', title: 'Menepati baris keempat', body:
        p('Besok jam dua tiba dan pencocokanmu belum beres. Godaannya adalah menunggu sampai ada hasil. Tetap kirim, dan pakai versi pendek dari templat:') +
        quote('“Kabar jam dua: belum selesai. 40 dari 60 contoh sudah cocok, perkiraan Selasa masih sama. Kabar berikutnya besok jam sepuluh.”') +
        p('Pesan seperti itu terasa kosong bagi pengirimnya. Bagi penerima, isinya banyak: kamu masih memegang pekerjaan ini, tanggalnya bertahan, dan ia tidak perlu mengejarmu.') },
      { id: 'periksa', title: 'Periksa sebelum mengirim', body:
        checks('Lima detik per baris',
          'Tanggal lama dan tanggal baru ada di kalimat pertama.',
          'Tidak ada istilah yang harus dijelaskan kepada penerima.',
          'Pilihannya bisa dijawab dengan “yang pertama” atau “yang kedua”.',
          'Jam kabar berikutnya sudah masuk pengingatku.',
          'Permintaan maafnya paling banyak satu kalimat.') +
        p('Sesuaikan nadanya dengan tempatmu bekerja. Kalau timmu memakai sapaan, tambahkan. Kalau pelanggan yang menerima, ganti “kemungkinan tidak selesai” dengan kalimat yang sudah disetujui orang yang bertanggung jawab atas hubungan itu. Urutannya yang perlu dijaga. Untuk geseran yang tidak menyentuh rencana siapa pun, templat ini tidak perlu keluar sama sekali.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w08-36-kalimat-pertamamu',
    title: 'Tulis Kalimat Pertamamu Sebelum Membutuhkannya',
    excerpt: 'Latihan singkat: tulis kabar terlambat untuk pekerjaan yang sedang kamu pegang, lalu baca apa yang diungkapkan kalimat pembukamu tentang dirimu.',
    tags: ['Refleksi', 'Menulis'],
    lead: 'Pemadam kebakaran tidak belajar memakai selang di tengah kobaran. Kalimat untuk kabar buruk juga lebih mudah ditemukan saat tidak ada yang terbakar.',
    sections: [
      { id: 'tulis', title: 'Tulis dulu, baru lanjut membaca', body:
        p('Ambil satu pekerjaan yang sedang kamu pegang. Anggap hari ini kamu tahu ia akan terlambat tiga hari. Tulis kalimat pertama yang akan kamu kirim, persis seperti yang akan kamu ketik kepada orang yang menunggunya. Jangan diperbaiki.',
          'Kalau kebetulan kamu tidak sedang memegang apa pun, pakai janji di luar kantor: mengembalikan buku pinjaman, menyelesaikan desain undangan sepupu, atau mengirim iuran warga. Mekanismenya sama.') },
      { id: 'baca', title: 'Apa yang muncul paling depan', body:
        p('Sekarang lihat beberapa kata pertamanya. Kata-kata itu biasanya menunjukkan apa yang paling kamu khawatirkan saat menulis.') +
        table(['Pembukamu dimulai dengan', 'Yang mungkin sedang kamu jaga'],
          ['Permintaan maaf', 'Perasaan orang itu terhadapmu'],
          ['Sebab teknis', 'Nama baikmu sebagai orang yang cakap'],
          ['Sapaan panjang', 'Suasana, dan waktu untuk menunda'],
          ['Kabar baik lebih dulu', 'Harapan bahwa buruknya tidak terlihat'],
          ['Pekerjaan dan tanggal', 'Rencana orang yang membacanya']) +
        p('Tidak ada pembuka yang membuatmu menjadi orang buruk. Semua kekhawatiran itu wajar. Hanya saja, baris terakhir adalah satu-satunya yang langsung bisa dipakai pembacanya.') },
      { id: 'balik', title: 'Pindah ke kursi penerima', body:
        p('Ingat satu kabar buruk yang pernah kamu terima dan menurutmu disampaikan dengan sangat baik. Mungkin panitia yang mengabarkan acara pindah hari, atau penjual yang mengaku barangnya habis sebelum kamu menagih. Jawab tiga hal:') +
        ol('Pada kalimat keberapa kamu tahu apa yang berubah?', 'Apa yang bisa kamu lakukan segera setelah membacanya?', 'Apakah kamu perlu membalas untuk bertanya?') +
        p('Kemudian bacalah kalimatmu tadi seolah kamu penerimanya, sedang antre di kasir, dengan ponsel di satu tangan. Ajukan tiga pertanyaan yang sama. Kalau jawabannya jauh berbeda, kamu sudah menemukan apa yang perlu dipindahkan.') },
      { id: 'ulang', title: 'Tulis versi kedua', body:
        vs('Contoh perbaikan', 'Kalimat pertama', 'Setelah ditulis ulang',
          ['“Maaf ya, akhir-akhir ini lagi padat banget…”', '“Desain undangan mundur dari Sabtu ke Selasa.”'],
          ['“Sebenarnya sudah hampir jadi sih…”', '“Halaman depan siap Sabtu, halaman dalam Selasa.”'],
          ['“Kayaknya agak susah kalau besok…”', '“Besok tidak selesai. Perkiraanku Kamis.”']) +
        p('Versi keduamu mungkin terasa telanjang. Beri satu hari, lalu baca lagi. Yang terasa kasar bagi penulis sering terbaca jelas bagi penerima. Kalau tetap terlalu dingin, tambahkan satu kalimat yang menunjukkan bahwa kamu tahu repotnya mereka, dan letakkan setelah tanggal.') },
      { id: 'hambatan', title: 'Kalau kalimatnya mudah, apa yang tersisa?', body:
        p('Setelah latihan ini, menulisnya mungkin tidak sesulit yang kamu kira. Jadi tanyakan: mengapa dulu tidak terkirim?') +
        ul(b('“Aku tidak sadar tanggalnya sudah lepas.”') + ' Yang kamu perlukan adalah pemeriksaan rutin, bukan keberanian.',
          b('“Aku sadar, tetapi takut reaksinya.”') + ' Pilih penerima yang paling aman dan mulai dari kabar yang kecil.',
          b('“Aku tidak tahu harus bilang ke siapa.”') + ' Tanyakan saat menerima pekerjaan: siapa yang paling dulu terganggu kalau ini mundur?',
          b('“Kupikir tidak penting.”') + ' Kadang benar. Pastikan dengan bertanya, sekali, kepada orang yang memakai hasilnya.') +
        p('Pisahkan masalah kalimat dari masalah keadaan. Kalau setiap kabar buruk di tempatmu dibalas dengan kemarahan, kalimat sebaik apa pun hanya menolong sebagian. Itu layak dibicarakan di waktu tenang, dengan contoh kejadian yang jelas.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Simpan kalimat keduamu sebagai catatan, dengan nama yang mudah dicari seperti “kalau telat”. Ganti nama pekerjaan dan tanggalnya dengan kurung kosong. Di hari ketika kamu membutuhkannya, kamu tinggal mengisi.',
          'Lalu lihat sekali lagi pekerjaan yang tadi kamu pakai untuk berlatih. Tiga hari terlambat itu, benar hanya pengandaian? Kalau kamu ragu sedikit lebih lama daripada seharusnya, latihanmu mungkin sudah menjadi pesan yang siap dikirim.') },
    ],
  },
];
