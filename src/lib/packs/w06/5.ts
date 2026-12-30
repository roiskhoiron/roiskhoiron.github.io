import { p, ul, ol, b, table, fig, node, arr, row, pair, story, vs, checks, chat, range, receipt, quad, quote } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w06-25-memberi-tempat-di-rencana',
    title: 'Memberi Tempat pada Pekerjaan yang Selalu Ada',
    excerpt: 'Rencana tim sering disusun seolah setiap orang menulis kode empat puluh jam seminggu. Tiga perubahan kecil membuatnya mendekati kenyataan, beserta harganya.',
    tags: ['Perencanaan', 'Kerja tim'],
    lead: 'Rencana dua mingguan itu memuat dua belas tiket. Dua minggu lalu juga dua belas, dan empat di antaranya sekarang ada di daftar baru dengan tanggal yang digeser. Tidak ada yang menyebutnya. Semua orang sudah terbiasa.',
    sections: [
      { id: 'hitung', title: 'Hitungan yang tidak pernah ditulis', body:
        p('Ambil tim kecil yang membuat aplikasi pemesanan travel antarkota. Tiga pengembang, dua minggu, masing-masing delapan puluh jam. Di kertas, itu dua ratus empat puluh jam.',
          'Lalu lihat berapa yang benar-benar sampai ke kode. Dalam contoh ini sekitar tiga belas jam per orang per minggu. Sisanya terpakai untuk memeriksa kode, rapat, menunggu data dari pemilik armada, dan menjawab pertanyaan loket. Tiga orang, dua minggu, jadinya sekitar tujuh puluh delapan jam.',
          'Kalau satu tiket rata-rata butuh sepuluh jam menulis kode, yang muat adalah delapan. Angka dua belas tidak pernah punya dasar. Ia muncul karena tidak ada yang menuliskan hitungannya.') +
        fig('Dari jam hadir ke jumlah tiket', 'Angka contoh. Ganti dengan angka timmu, urutannya tetap sama.',
          row(node('240 jam', 'Tiga orang, dua minggu'), arr(), node('78 jam', 'Sampai ke kode', true), arr(), node('8 tiket', 'Sekitar 10 jam per tiket'))) },
      { id: 'tiga', title: 'Tiga perubahan', body:
        p('Memperbaikinya tidak butuh metode baru. Cari pekerjaan yang besar dan berulang, lalu beri masing-masing sebuah tempat.') +
        fig('Yang tadinya diam-diam, sekarang tertulis', 'Baris atas kejadiannya, baris bawah tempat barunya di rencana.',
          row(pair(node('Memeriksa kode', 'Diselipkan di sela-sela'), node('Jadi tugas', 'Ada nama pemeriksanya')),
            pair(node('Menunggu pihak lain', 'Baru ketahuan di tengah'), node('Baris “butuh dari siapa”', 'Diminta sehari sebelumnya')),
            pair(node('Pertanyaan loket', 'Memotong siapa saja'), node('Satu penerima', 'Bergiliran tiap minggu')))) +
        p(`${b('Pemeriksaan kode menjadi tugas.')} Tiket “pilih kursi” punya dua nama: pembuat dan pemeriksa. Saat menyusun rencana, pemeriksa sudah tahu ada pekerjaan yang menantinya, sehingga ia tidak membacanya sambil berjalan ke rapat.`,
          `${b('Tiket mencantumkan apa yang ditunggu.')} Kalau butuh jadwal terbaru dari pemilik armada, baris itu ditulis sejak awal dan permintaannya dikirim sebelum tiketnya dibuka.`,
          `${b('Pertanyaan punya pintu.')} Satu orang menerima, dua orang lain bekerja tanpa terpotong. Beban kode si penerima dikurangi untuk minggu itu.`) },
      { id: 'harga', title: 'Harganya langsung kelihatan', body:
        p('Rencana berikutnya memuat delapan tiket. Pihak bisnis akan bertanya, dan nadanya mungkin kecewa: “Kok berkurang sepertiga?”',
          'Pertanyaan itu wajar. Dari sisi mereka, tim baru saja mengumumkan akan bekerja lebih sedikit. Jawaban terbaik adalah menunjukkan catatan yang sudah ada:') +
        table(['Dua mingguan', 'Direncanakan', 'Selesai'],
          ['Pertama', '12', '8'], ['Kedua', '12', '7'], ['Ketiga', '12', '9'], ['Keempat', '12', '8']) +
        p('Yang selesai tidak turun. Yang hilang hanya empat tiket yang selama ini dijanjikan lalu digeser. Bedanya terasa pada orang yang menunggu: tim pemasaran sekarang tahu sejak awal bahwa fitur promo rombongan tidak ikut, dan bisa menata kampanyenya tanpa kejutan.',
          'Ada satu hal lagi yang perlu diakui dengan jujur. Delapan yang direncanakan pun kadang selesai tujuh. Rencana yang mendekati kenyataan tetap sebuah perkiraan.') },
      { id: 'giliran', title: 'Keberatan dari dalam tim', body:
        p('Tantangan berikutnya datang dari rekan sendiri. Orang yang mendapat giliran menerima pertanyaan akan merasa harinya kosong. “Hari ini aku tidak menulis kode sama sekali.”',
          'Perasaan itu nyata, karena ukuran lama masih melekat. Tanggapi dengan hal yang konkret: berkat gilirannya, dua orang lain mendapat pagi yang utuh, dan loket mendapat jawaban dalam hitungan menit. Pastikan juga gilirannya sungguh bergiliran. Kalau setiap kali orang yang sama yang kebagian, kamu hanya memindahkan pekerjaan tak terlihat ke satu punggung.') },
      { id: 'mulai', title: 'Mulai dari mana, dan sampai mana', body:
        p('Jangan memasang ketiganya sekaligus. Lihat catatan waktumu, pilih kelompok terbesar yang berulang, lalu coba selama dua putaran rencana. Kalau yang terbesar adalah menunggu, mulai dari baris “butuh dari siapa”. Itu perubahan paling murah karena tidak meminta siapa pun mengubah jadwalnya.',
          'Batasnya juga perlu dijaga. Kalau setiap menit kerja diberi kotak, papan rencana menjadi pekerjaan baru yang harus dirawat. Sisakan ruang tanpa nama untuk hal yang tidak bisa ditebak.',
          'Dan jangan berharap semua kebiasaan ikut berubah pada minggu pertama. Rencananya sudah masuk akal, tetapi kamu mungkin masih membuka laptop malam-malam karena merasa delapan itu terlalu sedikit. Beri waktu pada dirimu untuk percaya bahwa hitungannya benar.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w06-26-membawa-tabel-ke-atasan',
    title: 'Saat Tabel Jam Kerjamu Tergeletak di Meja Atasan',
    excerpt: 'Kamu datang siap membela diri, lalu muncul pertanyaan yang tidak kamu duga. Cara membaca suasana dan mengisi sepuluh menit pertama obrolan soal beban kerja.',
    tags: ['Komunikasi', 'Perencanaan'],
    lead: 'Semalam kamu sudah menyusun pembelaan. Soal rapat, soal izin, soal printer dapur yang selalu macet. Sekarang tabelnya di atas meja, atasanmu membacanya tanpa bicara, dan pembelaan itu mulai terasa salah alamat.',
    sections: [
      { id: 'momen', title: 'Dua orang membaca kertas yang sama', body:
        p('Kamu bekerja di tim aplikasi pesan antar makanan. Dari empat puluh jam, tiga belas jam menulis kode. Kamu membawa angka itu karena rencana dua mingguan meleset lagi, dan kamu ingin menjelaskan sebabnya.',
          'Di kepalamu, tabel ini menjawab tuduhan “kenapa lambat”. Padahal orang di seberang meja mungkin belum menuduh apa-apa. Ia melihat hal lain: seluruh rencananya selama ini disusun dari anggapan empat puluh jam kode per orang, dan kertas ini baru saja membantahnya.',
          'Diamnya bisa terasa seperti penilaian. Sering kali ia sedang menghitung ulang.') },
      { id: 'tanda', title: 'Tanda obrolannya mulai melenceng', body:
        p('Karena datang dengan sikap bertahan, kamu mudah tergelincir. Beberapa gelagat awal:') +
        ul(`${b('Kamu menjelaskan sebelum ditanya.')} Atasanmu masih di baris kedua, kamu sudah membahas baris kelima.`,
          `${b('Nama orang mulai muncul.')} “Ini gara-gara bagian dapur” mengubah obrolan tentang beban menjadi obrolan tentang kesalahan.`,
          `${b('Kamu meminta maaf untuk angkanya.')} “Memang cuma tiga belas, nanti kutambah” menawarkan janji yang justru melahirkan masalah ini.`,
          `${b('Kalian memperdebatkan menit.')} Apakah rapat itu 45 atau 60 menit tidak mengubah kesimpulan apa pun.`) +
        p('Kalau salah satunya terjadi, berhenti sebentar dan kembali ke satu kalimat: “Yang ingin kubahas rencananya, supaya yang kita janjikan bisa selesai.”') },
      { id: 'sepuluh', title: 'Sepuluh menit yang menentukan arah', body:
        chat('Obrolan yang berbelok ke tempat yang benar', 'Pertanyaan ketiga terdengar seperti ujian. Jawaban jujurnya: tidak ada yang pernah menghitung.',
          { who: 'Kamu', text: 'Ini catatan mingguku. Aku ingin rencana kita lebih pas. Boleh kubahas satu baris saja?', me: true },
          { who: 'Atasan', text: 'Tiga belas jam kode?' },
          { who: 'Kamu', text: 'Iya. Yang paling besar setelahnya rapat dan memeriksa kode.', me: true },
          { who: 'Atasan', text: 'Terus kenapa selama ini kita rencanakan empat puluh?' },
          { who: 'Kamu', text: 'Kayaknya belum pernah ada yang menghitung. Rencana kemarin 12, yang selesai 8.', me: true }) +
        p('Ada beberapa pilihan kecil yang membantu percakapan itu. Kamu menyebut tujuan di kalimat pertama. Kamu memberi tabelnya waktu untuk dibaca. Kamu membawa angka kedua, yaitu jumlah tiket yang direncanakan dan yang selesai, sehingga pembicaraan bergeser dari jam pribadimu ke rencana bersama.',
          'Kalau pertanyaannya tidak bisa kamu jawab, katakan begitu. “Aku belum tahu, tapi bisa kuperiksa sampai Kamis” jauh lebih kuat daripada alasan yang dikarang di tempat.') },
      { id: 'jawaban', title: 'Kalau tanggapannya tidak seramah itu', body:
        table(['Ia berkata', 'Coba jawab dengan'],
          ['“Berarti kamu harus kurangi bantu orang.”', '“Bisa. Pertanyaan dapur pindah ke siapa?”'],
          ['“Yang lain kok bisa?”', '“Aku belum tahu angka mereka. Rencana tim yang selesai juga 8 dari 12.”'],
          ['“Tiga belas itu terlalu sedikit.”', '“Mungkin. Mana dari baris ini yang boleh berhenti?”'],
          ['“Oke, nanti kita lihat.”', '“Boleh kita coba satu perubahan di rencana berikutnya?”']) +
        p('Polanya sama: jangan menolak, dan jangan langsung menyanggupi. Kembalikan ke pilihan. Setiap jam di tabel itu sedang dipakai untuk sesuatu, jadi menambah jam kode selalu berarti menghentikan hal lain. Biarkan pilihannya terlihat, lalu putuskan bersama.',
          'Perlu diakui juga bahwa tidak semua atasan aman diajak bicara dengan data sejujur ini. Kalau kamu ragu, bawa jumlah tiketnya saja dulu. Rincian jam pribadimu bisa menyusul setelah kamu melihat bagaimana ia menanggapi.') },
      { id: 'sesudah', title: 'Jangan pulang dengan tangan kosong', body:
        p('Obrolan yang hangat gampang menguap. Sebelum berdiri, sepakati satu perubahan kecil dan satu tanggal untuk melihatnya lagi. Misalnya, mulai rencana berikutnya pemeriksaan kode ditulis sebagai tugas, dan dua minggu kemudian kalian mengecek berapa tiket yang selesai.',
          'Kirim ringkasannya dalam dua baris sore itu juga: apa yang dicoba, kapan ditinjau. Kamu datang untuk menjelaskan kenapa minggumu tampak kecil. Kalau semuanya berjalan baik, kamu keluar dari ruangan itu dengan sesuatu yang lebih berguna daripada pemakluman, yaitu rencana yang mulai memperhitungkan kenyataan.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w06-27-rencana-jujur-tampak-kecil',
    title: 'Rencana yang Jujur Memang Tampak Lebih Kecil',
    excerpt: 'Turun dari dua belas ke delapan terlihat seperti kemunduran. Bandingkan dengan yang benar-benar selesai, dan kamu akan melihat apa yang sebenarnya dihapus.',
    tags: ['Perencanaan', 'Estimasi'],
    lead: 'Dua tim mengirim rencana di hari yang sama. Yang satu menjanjikan dua belas hal, yang satu delapan. Tanpa keterangan lain, kamu akan memilih tim pertama. Begitu juga semua orang.',
    sections: [
      { id: 'pembanding', title: 'Pembanding yang salah', body:
        p('Rencana delapan tiket selalu kalah kalau disandingkan dengan rencana dua belas tiket. Keduanya sama-sama belum terjadi, jadi yang lebih besar terlihat lebih rajin.',
          'Pembanding yang berguna adalah hasil. Berapa yang selesai pada beberapa putaran terakhir? Kalau jawabannya berkisar di angka delapan, maka rencana lama berisi delapan pekerjaan dan empat harapan. Rencana baru hanya melepas harapannya.') +
        range('Rencana dan kenyataan', 'Contoh lima putaran terakhir. Lihat jarak antara baris pertama dan kedua.', 'tiket', 14,
          { name: 'Rencana lama', from: 12, to: 12 },
          { name: 'Yang selesai', from: 7, to: 9 },
          { name: 'Rencana baru', from: 8, to: 8, note: 'di tengah kenyataan' }) },
      { id: 'harga', title: 'Mengapa empat harapan itu mahal', body:
        p('Mungkin kamu berpikir, apa salahnya menaruh target tinggi? Kalau yang selesai tetap delapan, bukankah hasilnya sama?',
          'Tiketnya sama, akibatnya berbeda. Setiap tiket di rencana dibaca orang lain sebagai kabar. Bagian pemasaran menyiapkan pengumuman, bagian layanan menyiapkan jawaban, pelanggan besar diberi tahu tanggalnya. Empat tiket yang bergeser meninggalkan empat rangkaian pekerjaan yang harus dibongkar.',
          'Lalu ada urutan. Ketika dua belas hal berjalan bersamaan dan waktu habis, yang tertinggal ditentukan oleh kebetulan: siapa yang sakit, data mana yang terlambat. Rencana yang lebih kecil memaksa keputusan itu dibuat di awal, ketika kamu masih bisa memilih yang penting.',
          'Harga ketiga paling lambat terasa. Kalau rencana selalu meleset, orang belajar mengabaikannya. Tanggal darimu didengar sambil diam-diam ditambah dua minggu. Setelah itu, rencana yang benar pun tidak dipercaya.') },
      { id: 'katering', title: 'Pemilik katering sudah tahu ini', body:
        p('Bayangkan dapur katering dengan dua kompor besar. Dalam sehari mereka sanggup menyiapkan sekitar tiga ratus kotak, dan itu sudah termasuk mencuci panci, menunggu nasi matang, serta mengantar.',
          'Suatu hari ada pesanan lima ratus kotak. Pemilik yang ingin menyenangkan semua orang akan menerima. Besok siangnya, dua ratus tamu di sebuah hajatan duduk di depan meja kosong. Tidak ada yang akan berkata, “Setidaknya targetnya tinggi.”',
          'Pemilik yang berpengalaman menjawab, “Tiga ratus aman. Untuk sisanya aku bisa carikan dapur lain, atau acaranya digeser ke sore.” Jawabannya terdengar lebih kecil. Pelanggannya bisa menyusun acara dari situ.') +
        vs('Bagi orang yang menunggu', 'Janji 500, datang 300', 'Janji 300, datang 300',
          ['Tahu siang itu juga', 'Tahu sejak kemarin'], ['Yang kurang ditentukan nasib', 'Yang kurang bisa dicarikan jalan'], ['Lain kali cari dapur lain', 'Lain kali menelepon lagi']) +
        p('Mencuci panci tidak pernah muncul di kuitansi. Tetapi tidak ada juru masak yang lupa menghitungnya.') },
      { id: 'patah', title: 'Kapan prinsip ini menyesatkan', body:
        p('Rencana kecil tidak otomatis jujur. Beberapa keadaan perlu dibedakan.') +
        ul(`${b('Riwayatnya terlalu pendek.')} Satu putaran buruk karena separuh tim sakit bukan alasan memangkas rencana. Lihat empat atau lima putaran sebelum menyimpulkan.`,
          `${b('Yang kecil menjadi nyaman.')} Kalau tim selalu selesai jauh sebelum waktunya, angka itu sudah menjadi bantalan. Naikkan pelan-pelan.`,
          `${b('Tanggalnya tidak bisa ditawar.')} Untuk aturan pajak yang berlaku awal tahun, jumlah pekerjaan ditentukan dari luar. Di sini kejujuran berarti mengatakan lebih awal apa yang harus dihentikan agar yang satu itu selesai.`,
          `${b('Ukuran tiketnya berubah.')} Delapan tiket raksasa dan delapan tiket kecil tidak bisa dibandingkan. Menghitung jumlah hanya masuk akal kalau ukurannya kurang lebih seragam.`) +
        p('Ada juga godaan untuk memakai angka selesai sebagai target yang harus terus naik. Begitu itu terjadi, tiket akan dipecah supaya jumlahnya bertambah, dan angkanya berhenti memberi tahu apa pun.') },
      { id: 'sampaikan', title: 'Menyampaikannya tanpa terdengar menyerah', body:
        p('Urutan bicara menentukan bagaimana rencana kecil diterima. Mulai dari hasil, baru rencana:') +
        quote('“Lima putaran terakhir kita menyelesaikan tujuh sampai sembilan. Kali ini kita rencanakan delapan. Yang tidak masuk ada empat, ini daftarnya. Kalau salah satunya lebih penting, kita tukar sekarang.”') +
        p('Kalimat terakhir membuka pintu. Orang yang kecewa mendapat sesuatu yang selama ini tidak pernah ia punya: kesempatan memilih sebelum terlambat. Dari situ rencana kecil mulai terlihat seperti yang sebenarnya, yaitu janji yang boleh dipegang.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w06-28-semua-hal-dibuatkan-tiket',
    title: 'Mitos: Semua Hal Kecil Harus Dibuatkan Tiket',
    excerpt: 'Setelah sadar banyak pekerjaan tidak tercatat, godaannya adalah mencatat semuanya. Kenapa papan yang terlalu lengkap justru menyembunyikan yang penting.',
    tags: ['Papan tugas', 'Perencanaan'],
    lead: 'Aturan barunya terdengar tegas: tidak ada tiket, tidak ada pekerjaan. Tiga minggu kemudian papan tugasmu berisi seratus empat puluh kartu, dan tidak ada seorang pun yang membacanya sampai bawah.',
    sections: [
      { id: 'asal', title: 'Dari mana aturan ini datang', body:
        p('Orang yang mengusulkannya biasanya punya niat baik, dan sering kali punya luka. Ia pernah menghabiskan seminggu untuk urusan yang tidak tercatat, lalu ditanya kenapa tugasnya belum selesai. Maka lahirlah kesimpulan: kalau semua ditulis, tidak akan ada lagi yang diremehkan.',
          'Kesimpulan itu separuh benar. Pekerjaan yang tidak punya tempat memang hilang dari pembicaraan. Kelirunya ada di kata “semua”. Aturan yang sama diterapkan pada migrasi data tiga hari dan pada pertanyaan “tombol cetaknya di mana ya?”.') },
      { id: 'kuitansi', title: 'Kuitansi untuk satu pertanyaan', body:
        p('Bayangkan tim aplikasi parkir gedung. Petugas pos bertanya cara mencetak ulang karcis yang sobek. Jawabannya butuh dua menit. Sekarang ikuti aturannya dengan patuh:') +
        receipt('Menjawab satu pertanyaan lewat papan', 'Angka contoh. Jawabannya sendiri hanya sebagian kecil dari tagihan.', 'sekitar 11 menit',
          ['Membuka papan, menulis judul', '2 menit'], ['Memilih kategori dan pemilik', '1 menit'], ['Menjawab pertanyaannya', '2 menit'], ['Memindahkan kartu ke Selesai', '1 menit'], ['Dibahas sekilas di rapat pagi, 5 orang', '5 menit']) +
        p('Kalikan dengan sepuluh pertanyaan sehari. Kamu baru saja menciptakan jenis pekerjaan tak terlihat yang baru, yaitu merawat papan.',
          'Orang juga menyesuaikan diri. Karena malas membuat kartu, mereka berhenti menjawab pertanyaan kecil. Petugas pos menunggu, antrean mobil memanjang, dan semuanya terjadi demi catatan yang rapi.') },
      { id: 'sembunyi', title: 'Papan penuh menyembunyikan isinya', body:
        p('Harga yang lebih besar terletak pada pembacanya. Papan tugas ada supaya orang bisa melihat sekilas: apa yang berjalan, apa yang macet, apa yang berikutnya. Seratus empat puluh kartu dengan ukuran tampilan yang sama membuat “perbarui sertifikat sebelum tanggal 20” duduk di samping “ganti warna ikon karcis”.',
          'Yang penting tidak hilang. Ia hanya terkubur. Bagi orang yang mencarinya di pagi yang sibuk, akibatnya nyaris sama.') },
      { id: 'saring', title: 'Yang perlu tempat, dan yang cukup ruang', body:
        p('Pakai dua pertanyaan untuk menyaring: seberapa besar, dan seberapa sering?') +
        quad('Ke mana sebuah pekerjaan pergi', 'Kotak yang disorot paling sering luput, karena setiap kejadiannya tampak remeh.',
          ['Jarang', 'Berulang'], ['Besar', 'Kecil'],
          [['Tiket biasa', 'Pindah penyedia pembayaran'], ['Tempat tetap', 'Memeriksa kode, rilis rutin'], ['Kerjakan saja', 'Satu salah ketik di layar pos'], ['Beri satu giliran', 'Pertanyaan petugas setiap hari']], 3) +
        p('Untuk hal kecil yang berulang, satu tempat menampung semuanya. “Giliran penerima pertanyaan minggu ini” cukup menjadi satu baris di rencana. Tidak perlu empat puluh kartu di bawahnya.',
          'Untuk hal kecil yang jarang, sediakan ruang kosong. Kalau kapasitas tim delapan tiket, rencanakan tujuh dan biarkan sisanya untuk apa pun yang datang. Kamu tidak perlu tahu isinya sekarang. Kamu hanya perlu jujur bahwa sesuatu pasti datang.',
          'Kalau ragu, tunggu sampai kejadian yang sama muncul tiga kali. Kejadian ketiga memberi tahu bahwa ia berulang, dan sejak itu layak mendapat tempat.') },
      { id: 'benar', title: 'Kapan “tulis semuanya” memang tepat', body:
        ul(`${b('Setiap perubahan harus bisa ditelusuri.')} Di sistem pembayaran atau rekam medis, perubahan kecil pun butuh jejak siapa, kapan, dan mengapa. Jejak itu bisa dibuat otomatis dari alat yang sudah dipakai.`,
          `${b('Pekerjaannya berpindah tangan.')} Begitu sebuah urusan dilempar ke orang lain atau ke besok pagi, tulis, sekecil apa pun. Ingatan bukan tempat serah terima yang baik.`,
          `${b('Tugasmu memang melayani permintaan.')} Tim bantuan yang menerima ratusan pertanyaan perlu mencatat setiap permintaan. Biasanya mereka punya alat yang membuatnya terjadi dalam satu klik.`,
          `${b('Kamu sedang meneliti sebentar.')} Mencatat setiap pertanyaan selama seminggu untuk mencari pola itu wajar, asal ada tanggal berhentinya.`) +
        p('Di luar itu, coba pegang ukuran ini: kalau mencatatnya lebih lama daripada mengerjakannya, dan tidak ada orang yang akan membaca catatannya, kerjakan saja.',
          'Minggu ini, buka papan timmu dan cari kartu yang umurnya lebih dari sebulan serta tidak pernah disebut siapa pun. Hapus lima di antaranya. Kalau tidak ada yang bertanya, kamu sudah mendapat jawaban tentang seberapa banyak yang sebenarnya perlu ada di sana.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w06-29-giliran-penerima-pertanyaan',
    title: 'Memasang Giliran Penerima Pertanyaan dalam Dua Minggu',
    excerpt: 'Satu orang menjaga pintu, yang lain bekerja utuh. Panduan memulai giliran penerima pertanyaan, dari pengumuman, aturan, sampai halaman jawaban bersama.',
    tags: ['Kerja tim', 'Template'],
    lead: 'Pertanyaan yang dilempar ke grup punya dua nasib: dijawab empat orang sekaligus, atau tidak dijawab siapa pun karena masing-masing mengira yang lain sudah. Keduanya bisa diperbaiki dengan satu nama.',
    sections: [
      { id: 'cocok', title: 'Pastikan dulu timmu butuh ini', body:
        p('Cara ini cocok untuk tim beranggota tiga orang atau lebih yang sering ditanya bagian lain. Contoh di sini adalah empat pengembang aplikasi servis motor. Bengkel cabang bertanya soal suku cadang yang tidak muncul, kasir bertanya soal nota, dan semuanya masuk ke satu grup percakapan.',
          'Kalau pertanyaannya hanya dua atau tiga sehari, giliran resmi terasa berlebihan. Kalau kamu bekerja sendirian, tetapkan saja dua jam tertentu untuk membalas pesan, misalnya pukul 11 dan 16, lalu umumkan.') },
      { id: 'aturan', title: 'Sepakati empat aturan di depan', body:
        ol(`${b('Panjang giliran.')} Sehari cocok kalau pertanyaannya padat dan melelahkan. Seminggu cocok kalau urusannya sering bersambung. Tim bengkel ini memilih satu minggu.`,
          `${b('Beban kode dikurangi.')} Penerima mengambil tugas yang boleh terpotong saja: dokumentasi, bug kecil, atau pemeriksaan kode. Kalau bebannya tetap penuh, giliran ini hanya hukuman dengan nama baru.`,
          `${b('Batas penyelidikan.')} Penerima mencoba sendiri selama tiga puluh menit. Setelah itu ia boleh memanggil orang yang paling paham, dan ikut melihat caranya.`,
          `${b('Jalur darurat.')} Bengkel tidak bisa mencetak nota sama sekali? Semua orang boleh dipotong. Tulis dua atau tiga contoh keadaan darurat supaya tidak diperdebatkan saat terjadi.`) +
        p('Aturan ketiga sering dianggap merepotkan. Justru di sana pengetahuan berpindah. Setelah beberapa putaran, orang yang dulu selalu memanggil bantuan soal suku cadang sudah bisa menjawab sendiri.') },
      { id: 'umum', title: 'Umumkan dengan pesan yang jelas', body:
        p('Sematkan pesan ini di grup, lalu ganti namanya setiap pergantian:') +
        quote('Minggu ini pertanyaan soal aplikasi dijawab oleh [nama], pukul 08.00–16.00. Tulis langsung di sini, sebut dia. Sertakan nama cabang, nomor nota, dan tangkapan layar kalau ada. Kalau kasir tidak bisa mencetak sama sekali, telepon [nomor]. Giliran berikutnya: [nama].') +
        p('Orang akan tetap menghubungi langsung rekan yang mereka kenal. Jangan dimarahi. Yang dihubungi cukup membalas, “Minggu ini lewat [nama] ya, sudah kuteruskan.” Setelah beberapa kali, kebiasaannya bergeser.') },
      { id: 'jalan', title: 'Dua minggu percobaan', body:
        story('Yang mungkin terjadi di tim bengkel', 'Contoh perjalanan, dihitung dalam hari kerja. Minggu pertama biasanya terasa canggung.',
          { at: 'Hari 1', title: 'Pesan disematkan', text: 'Separuh pertanyaan masih masuk ke orang lama.', mood: 'down' },
          { at: 'Hari 3', title: 'Pertanyaan kembar', text: '“Stok nol padahal barangnya ada” muncul ketiga kalinya.', tag: 'ditandai' },
          { at: 'Hari 5', title: 'Jawaban pertama ditulis', text: 'Langkah menyamakan stok masuk halaman bersama.', mood: 'up' },
          { at: 'Hari 6', title: 'Ganti giliran', text: 'Serah terima lima belas menit: apa yang masih terbuka.' },
          { at: 'Hari 10', title: 'Ditinjau', text: 'Tiga orang lain membandingkan pagi mereka dengan sebelumnya.', tag: 'putuskan', mood: 'up' }) +
        p('Halaman bersama tidak perlu indah. Untuk setiap pertanyaan yang muncul lebih dari sekali, tulis tiga hal:') +
        table(['Pertanyaan', 'Jawaban singkat', 'Kalau belum beres'],
          ['Stok nol padahal ada', 'Buka Stok, tekan Samakan', 'Kirim kode barang ke grup'],
          ['Nota tercetak dua kali', 'Cek antrean printer, hapus yang ganda', 'Sebut nomor nota'],
          ['Montir baru tidak muncul', 'Kepala cabang menambah di Pegawai', 'Minta admin pusat']) +
        p('Baris yang terus ditanyakan walau jawabannya sudah ada adalah petunjuk berharga. Mungkin tombol Samakan terlalu tersembunyi, dan yang perlu diperbaiki adalah aplikasinya.') },
      { id: 'nilai', title: 'Menilai hasilnya', body:
        p('Setelah dua minggu, tanyakan tiga hal. Apakah orang di luar giliran mendapat waktu yang lebih utuh? Apakah penanya mendapat jawaban secepat atau lebih cepat dari dulu? Apakah si penerima masih mau mengambil giliran berikutnya?',
          'Kalau jawaban ketiga “tidak”, bebannya terlalu berat atau tugas kodenya belum benar-benar dikurangi. Pendekkan gilirannya dan coba lagi.') +
        checks('Sebelum hari pertama',
          'Panjang giliran dan urutan nama sudah disepakati.',
          'Tugas kode si penerima sudah dikurangi di rencana.',
          'Batas penyelidikan sendiri sudah ditentukan.',
          'Contoh keadaan darurat sudah ditulis.',
          'Pesan pengumuman sudah disematkan.',
          'Halaman jawaban bersama sudah dibuat, walau masih kosong.',
          'Tanggal peninjauan sudah ada di kalender.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w06-30-pekerjaan-di-luar-rencana',
    title: 'Pekerjaan Apa yang Tidak Pernah Masuk Rencanamu?',
    excerpt: 'Setiap tim punya urusan yang selalu beres tanpa ada yang tahu siapa yang membereskan. Tinjauan terpandu untuk menemukannya sebelum orangnya cuti.',
    tags: ['Refleksi tim', 'Risiko'],
    lead: 'Bayangkan satu rekanmu cuti dua minggu, mulai besok, tanpa membawa laptop. Hari pertama aman. Hari kedua aman. Pada hari keberapa ada yang bertanya, “Lho, biasanya ini siapa yang urus?”',
    sections: [
      { id: 'beres', title: 'Urusan yang tampaknya beres sendiri', body:
        p('Ambil contoh tim aplikasi tiket museum. Di rencana mereka tertulis fitur baru: tiket rombongan, peta ruang, bahasa tambahan. Semuanya punya nama dan tanggal.',
          'Yang tidak tertulis: setiap Senin seseorang mencocokkan jumlah tiket terjual dengan uang masuk. Setiap beberapa bulan seseorang memperbarui sertifikat supaya situsnya tidak ditandai berbahaya oleh peramban. Setiap ada petugas baru, seseorang duduk satu jam menjelaskan cara memindai tiket yang layarnya retak.',
          'Tidak ada yang menyembunyikannya. Pekerjaan itu hanya terlalu lancar untuk diperhatikan. Ia baru terlihat ketika berhenti.') },
      { id: 'cari', title: 'Enam tempat untuk mencari', body:
        p('Jawab satu per satu untuk timmu. Tulis nama orangnya juga, kalau kamu tahu.') +
        ol('Apa yang dikerjakan seseorang setiap Senin pagi atau setiap akhir bulan?',
          'Apa yang punya tanggal kedaluwarsa: sertifikat, domain, langganan, kunci akses?',
          'Siapa yang pertama menjelaskan kepada orang baru, dan berapa lama?',
          'Pertanyaan apa yang selalu diarahkan ke orang yang sama?',
          'Apa yang diperiksa seseorang “sekalian lewat”, seperti sisa ruang penyimpanan atau hasil cadangan data?',
          'Pekerjaan apa yang dilakukan di luar jam kerja karena “lebih aman kalau malam”?') +
        p('Pertanyaan keempat dan keenam biasanya paling berisi. Dua-duanya menunjuk orang yang menanggung sesuatu tanpa pernah diminta secara resmi.') },
      { id: 'arti', title: 'Membaca jawabanmu', body:
        table(['Kalau jawabanmu...', 'Mungkin artinya', 'Pertimbangkan'],
          ['Satu nama muncul berkali-kali', 'Tim bergantung pada satu orang', 'Ajak orang kedua ikut mengerjakan'],
          ['Namamu sendiri yang muncul', 'Kamu menyimpan yang belum diceritakan', 'Sebut satu di rapat berikutnya'],
          ['“Tidak tahu siapa”', 'Bisa jadi tidak ada yang mengerjakan', 'Periksa hari ini juga'],
          ['Daftarnya kosong', 'Kamu belum bertanya ke orang lain', 'Tanya anggota paling lama']) +
        p('Baris ketiga patut didahulukan. “Tidak tahu siapa yang memeriksa cadangan data” kadang berarti ada orang pendiam yang rajin. Kadang berarti pemeriksaan itu berhenti sejak seseorang pindah kerja tahun lalu.') },
      { id: 'peta', title: 'Tidak semuanya perlu diurus', body:
        p('Setelah daftarnya jadi, jangan langsung membuat dua puluh tiket. Tempatkan setiap urusan menurut dua hal: berapa orang yang bisa, dan seberapa parah kalau terhenti.') +
        quad('Mana yang didahulukan', 'Mulai dari kotak yang disorot. Yang lain bisa menunggu giliran.',
          ['Banyak yang bisa', 'Satu orang saja'], ['Parah', 'Ringan'],
          [['Tulis jadwalnya', 'Mencocokkan uang masuk'], ['Urus sekarang', 'Memperbarui sertifikat'], ['Biarkan', 'Merapikan nama berkas'], ['Catat caranya', 'Membuat laporan pengunjung']], 1) +
        p('Untuk kotak yang disorot, menulis panduan saja sering tidak cukup. Panduan yang belum pernah dijalankan orang lain hampir selalu melewatkan satu langkah yang bagi penulisnya “sudah jelas”. Minta orang kedua mengerjakannya sekali, dengan orang pertama duduk di sebelahnya tanpa menyentuh keyboard.') },
      { id: 'tanya', title: 'Dua pertanyaan untuk dirimu', body:
        p('Pertama, adakah urusan yang kamu pegang sendiri dan diam-diam kamu senang karenanya? Menjadi satu-satunya yang bisa memang terasa penting. Harganya, kamu tidak pernah benar-benar cuti.',
          'Kedua, adakah pekerjaan rekanmu yang selama ini kamu anggap beres sendiri? Kalau kamu tidak bisa menjelaskan caranya terjadi, kemungkinan besar ada orang di baliknya.',
          'Tidak perlu merasa bersalah pada kedua jawaban itu. Pekerjaan yang lancar memang dirancang untuk tidak terasa. Yang perlu diubah hanya satu hal: ia berhenti menjadi rahasia.') },
      { id: 'langkah', title: 'Satu langkah untuk pekan kerja ini', body:
        p('Pilih satu urusan dari kotak paling mendesak. Tulis tiga baris di tempat yang bisa dibuka seluruh tim: apa, kapan, dan siapa orang keduanya. Lalu masukkan satu jam latihan ke rencana berikutnya, dengan nama dan tanggal, seperti tugas lain.',
          'Kalau kamu ingin menguji hasilnya, tunggu sampai orang pertamanya benar-benar libur. Dua minggu yang membosankan, tanpa satu pun telepon kepadanya, adalah tanda bahwa urusan itu akhirnya menjadi milik tim.') },
    ],
  },
];
