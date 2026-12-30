import { p, ul, ol, b, quote, table, vs, checks, story, chat, quad, dots, cycle, hub, fig, node, arr, row, pre } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w37-31-satu-kalender-tanggal-orang-lain',
    title: 'Satu Kalender Khusus untuk Tanggal Milik Orang Lain',
    excerpt: 'Jadwal rilis berisi rencana kalian. Aturan toko, sertifikat, dan kontrak punya jadwal sendiri. Pisahkan keduanya agar tabrakannya terlihat sejak awal.',
    tags: ['Perencanaan', 'Kerja Tim'],
    lead: 'Setelah satu tenggat luar nyaris terlewat, tim biasanya berjanji akan lebih waspada. Janji itu bertahan sampai pekan sibuk berikutnya. Kalender bertahan lebih lama.',
    sections: [
      { id: 'dua-jenis', title: 'Dua jenis tanggal yang sering dicampur', body:
        p('Bayangkan tim kecil yang merawat aplikasi jaringan bioskop. Di jadwal mereka ada “fitur pesan camilan, 12 Mei” dan “sertifikat server habis, 14 Mei”. Keduanya tampil dengan kotak yang sama besar.',
          'Padahal sifatnya berlawanan. Fitur camilan bisa mundur sepekan lewat satu obrolan. Sertifikat tidak bisa diajak bicara. Ketika keduanya dicampur, orang memperlakukan semua tanggal seperti jenis pertama, karena jenis itulah yang mereka temui setiap hari.') +
        vs('Kenali pemilik tanggalnya', 'Tanggal kalian', 'Tanggal orang lain',
          ['Bisa digeser lewat obrolan', 'Tetap berjalan tanpa kalian'],
          ['Ramai dibahas di rapat', 'Datang lewat surat atau dasbor'],
          ['Terlambat berarti fitur tertunda', 'Terlambat bisa berarti layanan berhenti']) +
        p('Maka pisahkan. Buat satu kalender yang isinya hanya tanggal yang ditentukan pihak luar, lalu tampilkan bertumpuk dengan jadwal rilis. Kebanyakan aplikasi kalender bisa menampilkan beberapa kalender sekaligus dengan warna berbeda.') },
      { id: 'isi', title: 'Lima sumber yang hampir selalu ada', body:
        hub('Yang memutuskan tanggal tanpa bertanya', 'Kalau salah satunya kosong di kalendermu, periksa lagi. Mungkin memang tidak ada, mungkin belum ditanyakan.', 'Aplikasimu', 'Bergantung pada jadwal mereka',
          ['Toko aplikasi', 'Aturan izin, formulir data, syarat versi sistem'],
          ['Sistem operasi', 'Versi baru dan perilaku yang berubah'],
          ['Sertifikat dan domain', 'Punya tanggal habis yang pasti'],
          ['Layanan pihak ketiga', 'Kontrak, kuota, versi API yang dipensiunkan'],
          ['Hari libur besar', 'Tidak ada yang bisa memperbaiki apa-apa']) +
        p('Hari libur sering terlupa karena tidak terasa seperti tenggat. Coba perhatikan akibatnya. Domain yang habis pada hari Rabu biasa merepotkan selama satu jam. Domain yang habis pada hari kedua libur panjang, ketika pemegang akunnya sedang di kampung tanpa sinyal, bisa merepotkan berhari-hari.') },
      { id: 'pasangan', title: 'Setiap tanggal membawa pasangan dan nama', body:
        p('Kalender yang hanya memuat tenggat akan memberi tahu kalian tepat ketika sudah terlambat. Karena itu setiap baris membutuhkan dua tambahan: tanggal paling lambat untuk mulai, dan satu nama yang akan membunyikannya.') +
        table(['Tenggat', 'Mulai', 'Nama', 'Kalau lewat'],
          ['14 Mei, sertifikat server', '30 April', '[nama]', 'Aplikasi menolak tersambung'],
          ['1 Juli, kontrak layanan SMS', '20 Mei', '[nama]', 'Kode masuk tidak terkirim'],
          ['31 Agustus, syarat versi sistem', '6 Juli', '[nama]', 'Pembaruan tidak bisa dikirim']) +
        p('Semua tanggal di tabel itu contoh. Perhatikan kolom terakhirnya. Tanpa akibat, orang yang sedang sibuk tidak punya alasan untuk mendahulukan baris tersebut, dan ia harus mencari surat aslinya untuk menilai.',
          'Nama di sana tidak harus mengerjakan semuanya. Tugasnya memastikan pekerjaannya dimulai pada tanggal mulai, atau mengangkatnya di rapat ketika tidak bisa.') },
      { id: 'tabrakan', title: 'Manfaat terbesarnya baru terlihat saat ditumpuk', body:
        p('Kalender ini dibuat supaya tidak ada yang terlupa. Kegunaan keduanya sering lebih besar: kalian melihat tabrakan berbulan-bulan lebih awal.',
          'Di contoh bioskop tadi, tanggal mulai untuk syarat versi sistem jatuh pada 6 Juli, sementara tim berencana memindahkan basis data sepanjang Juli. Kalau baru ketahuan di bulan Juli, salah satunya dikerjakan lembur. Kalau ketahuan di bulan April, pemindahannya bisa digeser ke September dengan satu kalimat di rapat.') +
        quote('“Juli sudah ada yang punya. Kalau basis datanya mulai September, dua-duanya muat.”') },
      { id: 'percakapan', title: 'Percakapan yang ikut berubah', body:
        p('Selama tanggal dari luar tersembunyi, orang yang mengingatkannya selalu tampak seperti pengganggu. Ia datang di tengah pekan sibuk, membawa pekerjaan yang tidak diminta siapa pun, dan harus meyakinkan semua orang bahwa ini penting.',
          'Setelah tanggalnya terpampang sejak awal tahun, ia tidak perlu meyakinkan siapa pun. Pekerjaan itu sudah menempati tempatnya sebelum fitur lain datang. Yang harus menjelaskan diri sekarang adalah permintaan baru yang ingin menempati pekan yang sama.',
          'Atasan juga terbantu. Ketika ditanya kenapa kapasitas bulan Juli lebih kecil, jawabannya bisa ditunjuk di layar. Untuk tim kecil, pergeseran ini terasa besar, karena pekerjaan perawatan akhirnya terlihat sebagai pekerjaan.') },
      { id: 'terawat', title: 'Supaya tidak berakhir seperti kotak surel', body:
        p('Kalender baru biasanya bagus selama sebulan. Dua kebiasaan kecil menjaganya. Pertama, siapa pun yang membaca pemberitahuan langsung menulis barisnya saat itu juga, sebelum suratnya ditutup. Kedua, buka kalendernya bersama saat menyusun rencana bulanan, sebelum fitur pertama disebut.',
          'Hal yang bisa diotomatiskan sebaiknya tetap diotomatiskan. Sertifikat yang memperbarui dirinya sendiri lebih baik daripada pengingat manual. Barisnya pun boleh berubah menjadi “periksa bahwa pembaruan otomatisnya berjalan”.') },
      { id: 'batas', title: 'Kapan kalender ini berlebihan', body:
        p('Kalau kamu merawat satu aplikasi kecil sendirian dan perubahannya selesai dalam satu jam, kerjakan saja hari itu juga. Pengingat biasa di HP sudah memadai untuk domain dan sertifikat.',
          'Kalender terpisah mulai berguna saat ada lebih dari satu aplikasi, lebih dari satu orang, atau jadwal rilis yang padat. Untuk memulai hari ini, cukup satu baris: cari tanggal habis domainmu, tulis tanggal mulainya, lalu bubuhkan sebuah nama.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w37-32-dua-tanggal-di-pekan-promo',
    title: 'Dua Tenggat Luar Jatuh Tepat di Pekan Promo Besar',
    excerpt: 'Kalender barumu selesai diisi, lalu dua tanggal milik orang lain ternyata mendarat di pekan tersibuk. Ini cara memakai sepuluh menit pertamanya.',
    tags: ['Perencanaan', 'Prioritas'],
    lead: 'Kamu mengira akan mengisi tiga baris. Setengah jam kemudian layarnya penuh warna, dan matamu berhenti di satu pekan yang sudah punya nama.',
    sections: [
      { id: 'pekan', title: 'Pekan yang sudah punya nama', body:
        p('Kamu bekerja di toko buku daring. Pekan kedua bulan November sudah lama ditandai sebagai Promo Besar. Semua orang tahu, spanduknya sudah digambar, dan stoknya sudah dipesan.',
          'Lalu kamu menumpuk kalender baru di atasnya. Hari Selasa di pekan itu, sertifikat untuk notifikasi habis. Hari Jumatnya, versi lama layanan ongkos kirim dimatikan oleh penyedianya. Tidak satu pun dari mereka tahu tentang promo kalian.',
          'Reaksi pertama biasanya campuran antara cemas dan sedikit malu, seolah kamu yang menyebabkan tabrakannya. Tahan dulu perasaan itu. Kedua tanggal tersebut sudah ada di sana sejak berbulan-bulan lalu. Yang baru hanyalah bahwa ada orang yang melihatnya.') },
      { id: 'terjadi', title: 'Kenapa tabrakan begini wajar', body:
        p('Pihak luar menyusun jadwal dengan pertimbangan mereka sendiri. Sertifikat habis sekian bulan setelah diterbitkan, jadi tanggalnya mengikuti hari ketika seseorang di timmu dulu membuatnya. Penyedia layanan memilih akhir kuartal karena cocok untuk mereka.',
          'Promo juga punya polanya sendiri: akhir bulan, akhir tahun, hari raya. Semakin banyak tanggal di kedua lapisan, semakin besar peluang ada yang bertumpuk. Kalender yang tidak pernah memperlihatkan tabrakan mungkin memang beruntung, atau mungkin isinya belum lengkap.') },
      { id: 'pilah', title: 'Tidak semua yang bertumpuk itu bertabrakan', body:
        p('Dua hal di pekan yang sama baru menjadi masalah kalau memperebutkan sesuatu. Biasanya yang diperebutkan adalah orang, atau ketenangan sistem. Pilah dulu setiap tanggal dengan dua pertanyaan.') +
        quad('Boleh dimajukan, atau harus dijaga?', 'Letakkan tiap tenggat luar di salah satu kotak sebelum membicarakannya.', ['Akibat ringan', 'Akibat berat'], ['Bisa dimajukan', 'Tidak bisa dimajukan'],
          [['Majukan saat senggang', 'Misalnya formulir tahunan'], ['Majukan sekarang', 'Sertifikat, pindah versi layanan'], ['Biarkan', 'Catat, lalu lanjut'], ['Siapkan penjaga', 'Geser rencana sendiri, atau tunjuk orang siaga']], 1) +
        p('Kabar baiknya, kebanyakan tenggat luar melarangmu terlambat dan sama sekali tidak melarangmu lebih awal. Sertifikat bisa diganti sebulan sebelum habis. Versi baru layanan ongkos kirim biasanya sudah tersedia lama sebelum versi lamanya dimatikan.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Dari cemas ke usul', 'Contoh pembagian waktu untuk dua tenggat di satu pekan.',
          { at: 'Menit 0–2', title: 'Pastikan tanggalnya', text: 'Buka sumbernya. Periksa tahun dan zona waktunya.' },
          { at: 'Menit 2–4', title: 'Tulis akibatnya', text: 'Notifikasi pesanan berhenti. Ongkos kirim tidak muncul.', tag: 'keduanya berat', mood: 'down' },
          { at: 'Menit 4–6', title: 'Cari yang bisa maju', text: 'Dua-duanya bisa dikerjakan bulan Oktober.', mood: 'up' },
          { at: 'Menit 6–8', title: 'Pilih tanggal beku', text: 'Setelah hari itu, tidak ada perubahan sampai promo usai.' },
          { at: 'Menit 8–10', title: 'Kirim usulnya', text: 'Satu pesan, lengkap dengan harga dan pilihan.', mood: 'up' }) +
        p('Tanggal beku pantas mendapat perhatian lebih. Memindahkan pekerjaan ke hari Senin sebelum promo hanya mengganti jenis risikonya. Sisakan jarak, misalnya dua pekan, supaya kesalahan akibat penggantian itu sempat terlihat di hari biasa.') },
      { id: 'pesan', title: 'Pesan yang mudah disetujui', body:
        chat('Kepada penanggung jawab promo', 'Kabarnya, usulnya, dan harganya ada di satu pesan.',
          { who: 'Kamu', text: 'Ada dua tenggat luar di pekan promo: sertifikat notifikasi (Selasa) dan versi lama ongkir (Jumat). Kalau lewat, pesanan tetap masuk tapi ongkirnya kosong.', me: true },
          { who: 'Kamu', text: 'Usulku keduanya selesai 20 Oktober. Harganya: halaman daftar keinginan mundur empat hari. Setuju?', me: true },
          { who: 'Produk', text: 'Setuju. Daftar keinginan memang tidak wajib ada sebelum promo.' }) +
        p('Bandingkan dengan “teman-teman, pekan promo kita ada masalah”. Kalimat itu memancing belasan pertanyaan dan membuat semua orang menunggu jawabanmu. Sebutkan akibatnya dengan bahasa pembeli, karena yang membaca belum tentu tahu apa itu sertifikat.') },
      { id: 'keliru', title: 'Dua reaksi yang membuatnya lebih buruk', body:
        p('Reaksi pertama adalah diam sambil berniat mengurusnya sendiri. Niatnya baik, dan sering lahir dari rasa malu tadi. Akibatnya, tim terus menambah pekerjaan ke bulan Oktober tanpa tahu bahwa sebagian waktunya sudah terpakai. Ketika kamu akhirnya butuh bantuan, tidak ada lagi yang longgar.',
          'Reaksi kedua adalah meminta promonya digeser saat itu juga. Promo melibatkan stok, iklan yang sudah dibayar, dan janji kepada penerbit. Usul semacam ini wajar kalau pilihan lain sudah habis. Kalau diajukan di menit pertama, orang akan sibuk membela tanggal promo dan tidak sempat membahas dua pekerjaan kecil yang sebetulnya bisa dimajukan.') },
      { id: 'mentok', title: 'Kalau memang tidak bisa dimajukan', body:
        p('Sesekali ada tanggal yang benar-benar terkunci, misalnya aturan yang baru berlaku mulai hari itu. Pilihannya tinggal menyiapkan perubahannya lebih dulu dalam keadaan mati, lalu menyalakannya pada hari itu, atau menggeser promonya.',
          'Apa pun pilihannya, tunjuk satu orang yang hari itu hanya menjaga hal tersebut. Tuliskan juga langkah untuk kembali ke keadaan semula, dan coba sekali sebelum pekannya tiba. Orang itu juga perlu tahu siapa yang boleh memutuskan untuk mundur.',
          'Sebagai penutup hari, geser layar kalendermu ke tiga pekan tersibuk tahun depan. Lihat apakah ada tanggal orang lain yang sudah menunggu di sana.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w37-33-lama-menuju-yang-mana',
    title: 'Lama Menuju Selesai, atau Lama Menuju Mulai?',
    excerpt: 'Dua orang bisa sama-sama berkata “masih lama” dan memikirkan tanggal yang berbeda. Satu pertanyaan pendek membuat keduanya melihat tanggal yang sama.',
    tags: ['Komunikasi', 'Perencanaan'],
    lead: 'Hari raya masih empat bulan lagi. Bagi pembeli cabai itu lama sekali. Bagi petaninya, benih harus disemai pekan ini.',
    sections: [
      { id: 'cabai', title: 'Tanggal yang sama, dua jarak', body:
        p('Pembeli dan petani melihat hari raya yang sama di kalender yang sama. Pembeli mengukur jarak sampai hari ia belanja. Petani mengurangi lebih dulu waktu menyemai, memindahkan bibit, menunggu berbunga, lalu memanen. Setelah dikurangi, yang tersisa mungkin hanya beberapa hari.',
          'Kalau pembeli berkata “masih lama”, ia benar. Kalau petani berkata “sudah mepet”, ia juga benar. Berdebat tentang siapa yang benar tidak akan selesai, karena keduanya mengukur jarak ke titik yang berlainan.',
          'Rapat tim bekerja dengan cara serupa. Manajer produk mendengar tenggat dua bulan lagi. Orang yang akan mengerjakannya mendengar bahwa ia harus berhenti dari pekerjaan sekarang Senin depan. Lalu keduanya mengangguk pada kata yang sama.') },
      { id: 'pertanyaan', title: 'Satu pertanyaan yang memisahkannya', body:
        p('Saat kata “masih lama” muncul, tanyakan dengan nada biasa: ' + b('lama menuju selesai, atau lama menuju mulai?')) +
        fig('Dua jarak dari hari ini', 'Contoh untuk satu tenggat luar. Ruas pertama yang menentukan kapan orang harus bergerak.',
          row(node('Hari ini', '2 Maret'), arr('7 hari'), node('Mulai', '9 Maret', true), arr('7 pekan'), node('Selesai', '27 April'))) +
        p('Dari kiri ke kanan, jarak menuju selesai hampir dua bulan. Jarak menuju mulai cuma sepekan. Gambar sesederhana ini kerap lebih meyakinkan daripada penjelasan panjang, dan bisa dicoretkan di kertas selama rapat berlangsung.') },
      { id: 'arah', title: 'Mengapa obrolannya berubah arah', body:
        p('“Masih lama” adalah perasaan, jadi balasannya cenderung berupa perasaan juga. “Enggak kok, itu mepet.” Setelah itu orang tarik-menarik soal siapa yang terlalu santai dan siapa yang terlalu cemas.',
          'Pertanyaan tadi meminta sebuah tanggal. Untuk menjawabnya orang terpaksa menyebut apa saja yang harus terjadi sebelum selesai: menguji, menunggu pemeriksaan, meminta tanda tangan. Tanpa disadari, mereka sudah mulai menyusun rencana.') +
        vs('Bahan obrolan sebelum dan sesudah ditanya', 'Seberapa jauh ujungnya', 'Apa yang harus lebih dulu',
          ['“Dua bulan itu lama.”', '“Pengujian butuh berapa hari?”'],
          ['“Kamu terlalu khawatir.”', '“Siapa yang pegang pekan depan?”'],
          ['“Nanti kita bahas lagi.”', '“Kalau mulai 9 Maret, apa yang digeser?”']) +
        p('Ada keuntungan lain. Pertanyaan ini tidak menuduh siapa pun. Kamu memberi lawan bicara dua pilihan yang sama-sama terhormat, sehingga ia tidak perlu membela kalimat sebelumnya.') },
      { id: 'contoh', title: 'Contoh lengkap dalam satu rapat', body:
        p('Sebuah aplikasi pemesanan lapangan futsal memakai peta dari penyedia luar. Penyedia itu akan mematikan versi lamanya pada 27 April. Di rapat tanggal 2 Maret, seseorang berkata bahwa itu masih lama, lalu pembicaraan hendak berpindah.',
          'Kamu mengajukan pertanyaannya. Programmer menyebut empat pekan untuk mengganti layar peta di dua aplikasi. Penguji meminta sepekan. Pemeriksaan toko dan satu kemungkinan ditolak memakan sepekan lagi. Ditambah sepekan cadangan, jumlahnya tujuh pekan. Tanggal mulainya 9 Maret.',
          'Rapat yang tadinya hampir selesai mendapat satu keputusan baru: halaman turnamen ditunda, dan orangnya pindah ke peta mulai Senin. Tidak ada yang perlu dimarahi, dan semuanya terjadi dalam beberapa menit.') },
      { id: 'tidak-tahu', title: 'Ketika jawabannya “tidak tahu”', body:
        p('Cukup sering orang terdiam, lalu mengaku belum pernah menghitung tanggal mulainya. Itu hasil yang berguna. Kamu baru menemukan bahwa rasa tenang di ruangan itu belum punya dasar.',
          'Jangan memaksa angka saat itu juga. Minta satu orang menghitungnya sebelum hari berakhir, dengan bekal daftar hal yang harus dilewati. Sampai hitungannya ada, perlakukan tanggal mulainya sebagai hari ini. Anggapan yang agak pesimis ini murah, sebab paling buruk kamu hanya memeriksa sesuatu terlalu cepat.') },
      { id: 'lain', title: 'Berlaku juga di luar pekerjaan', body:
        ul('Paspor yang habis delapan bulan lagi terasa aman, padahal banyak negara meminta sisa masa berlaku enam bulan saat kamu masuk. Untuk perjalanan bulan ketiga, urusannya dimulai sekarang.',
          'Pendaftaran sekolah dibuka Juni. Surat yang dibutuhkan harus diminta dari kantor yang libur separuh Mei.',
          'Pajak kendaraan jatuh tempo akhir bulan, dan berkasnya sedang dipegang saudara di kota lain.') +
        p('Pada ketiganya, tanggal akhir diingat semua orang. Yang sering mengejutkan adalah hal yang harus selesai sebelum tanggal akhir itu.') },
      { id: 'batas', title: 'Kapan pertanyaannya tidak perlu', body:
        p('Kalau pekerjaannya selesai dalam satu duduk dan tidak menunggu siapa pun, jarak menuju mulai dan menuju selesai hampir sama. Menanyakannya hanya terdengar rewel. Begitu pula untuk rencana yang tanggalnya memang bebas digeser.',
          'Hindari juga mengucapkannya sebagai jebakan di depan banyak orang. Kalau kamu sudah tahu tanggal mulainya Senin depan, katakan saja. Pertanyaan ini bekerja paling baik ketika kamu sungguh ingin tahu.',
          'Untuk mencobanya hari ini, cari satu kalimat “masih lama” di riwayat obrolan tim. Balas dengan dua tanggal, lalu lihat apa yang ditanyakan orang sesudahnya. Kalau pertanyaannya mulai menyebut nama dan urutan kerja, arahnya sudah berubah.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w37-34-mitos-semua-masuk-kalender',
    title: 'Mitos: Masukkan Saja Semuanya ke Kalender',
    excerpt: 'Setelah satu tenggat terlewat, tim ingin mencatat segala hal. Kalender yang memuat semuanya cepat dilewati mata. Dua syarat ini menjaganya tetap dibaca.',
    tags: ['Prioritas', 'Kebiasaan'],
    lead: 'Kalender barumu punya tujuh puluh baris dan semua orang memuji kelengkapannya. Tiga pekan kemudian, seseorang mematikan notifikasinya karena berbunyi terus.',
    sections: [
      { id: 'masuk-akal', title: 'Reaksi yang sangat bisa dimengerti', body:
        p('Pengurus aplikasi sebuah koperasi simpan pinjam pernah kelabakan karena satu surat terlewat. Pelajaran yang terasa paling jelas: catat semuanya, supaya tidak ada lagi yang lolos. Pengumuman fitur, buletin bulanan, jadwal pemeliharaan, undangan webinar, semua masuk.',
          'Mencatat memang murah. Satu baris hanya butuh beberapa detik, dan menolak satu baris menuntut keberanian. Bagaimana kalau ternyata penting? Jadi setiap keraguan diselesaikan dengan menambah, dan tidak seorang pun merasa sedang membuat masalah.',
          'Ada rasa aman juga di sana. Kalau suatu hari ada yang terlewat, kamu bisa berkata bahwa hal itu sudah tercatat.') },
      { id: 'harga', title: 'Tagihannya jatuh pada pembaca', body:
        p('Biaya mencatat dibayar sekali oleh penulisnya. Biaya membaca dibayar setiap kali oleh semua orang. Ketika sembilan dari sepuluh pengingat berakhir dengan “oh, tidak perlu apa-apa”, tangan belajar menutupnya sebelum dibaca. Pengingat kesepuluh ikut tertutup.') +
        cycle('Bagaimana kalender yang lengkap menjadi bisu', 'Putaran ini berjalan tanpa keputusan siapa pun.', 'Terlalu ramai',
          ['Semua dicatat', 'Setiap pengumuman mendapat baris.'],
          ['Pengingat berbunyi', 'Sebagian besar tidak menuntut tindakan.'],
          ['Orang berhenti membaca', 'Menutupnya jadi gerakan otomatis.'],
          ['Satu tenggat lolos', 'Padahal ada di baris ke-43.'],
          ['Tim makin takut', 'Lalu mencatat lebih banyak lagi.']) +
        p('Anak panah terakhir yang membuatnya sulit dihentikan. Kegagalan akibat keramaian dijawab dengan menambah keramaian. Kamu sedang membangun ulang kotak surel yang dulu tidak terbaca, kali ini dengan warna-warni.') },
      { id: 'dua-syarat', title: 'Dua syarat untuk mendapat tempat', body:
        p('Pegangan yang lebih tahan lama: sebuah pengumuman masuk kalender hanya kalau punya ' + b('tenggat') + ' dan punya ' + b('akibat') + '. Tenggat berarti ada tanggal setelahnya sesuatu berubah. Akibat berarti ada yang rusak, tertahan, atau harus dibayar kalau kalian diam.') +
        table(['Pengumuman', 'Tenggat', 'Akibat', 'Ke mana'],
          ['Versi lama layanan mutasi dimatikan 30 Juni', 'Ada', 'Saldo tidak tampil', 'Kalender'],
          ['Dasbor pembayaran punya warna baru', 'Tidak', 'Tidak', 'Abaikan'],
          ['Diskon paket tahunan sampai Jumat', 'Ada', 'Tidak ada yang rusak', 'Putuskan hari ini'],
          ['Pustaka peta tidak lagi dirawat', 'Belum', 'Menumpuk pelan-pelan', 'Daftar kerja'],
          ['Isi ulang satu formulir, sepuluh menit', 'Ada', 'Akun dibatasi', 'Kerjakan sekarang']) +
        p('Baris keempat dan kelima sering diperdebatkan. Hal penting tanpa tanggal lebih cocok tinggal di daftar kerja, tempat ia dibandingkan dengan pekerjaan lain. Hal yang selesai dalam sejam atau kurang lebih baik langsung diselesaikan, karena mencatat, mengingat, lalu membukanya lagi bisa lebih lama daripada mengerjakannya.') },
      { id: 'takut', title: '“Kalau ternyata penting bagaimana?”', body:
        p('Pertanyaan itu akan muncul, dan jawabannya jujur saja: sesekali kamu akan salah menyaring. Sebuah pengumuman yang tampak sepele bisa ternyata berpengaruh. Karena itu buang barisnya dari kalender dan simpan surat aslinya. Arsip masih bisa dicari saat dibutuhkan.',
          'Bandingkan juga kedua jenis kesalahannya. Salah membuang satu baris berisiko pada satu hal. Membiarkan kalender penuh berisiko pada setiap hal di dalamnya, termasuk tenggat yang paling berat. Dalam contoh koperasi tadi, tanggal matinya layanan mutasi tercatat dengan benar. Ia lolos karena tetangganya terlalu banyak.',
          'Kalau tetap ragu, tulis pertanyaannya ke penyedia layanan. “Apakah akun kami terdampak?” biasanya lebih cepat menyelesaikan keraguan daripada menyimpan barisnya selama enam bulan.') },
      { id: 'pangkas', title: 'Memangkas kalender yang telanjur penuh', body:
        ol('Salin seluruh barisnya ke satu tabel, supaya tidak ada yang hilang sungguhan.',
          'Untuk tiap baris, isi satu kalimat: “kalau kita diam sampai tanggal ini, maka…”.',
          'Baris yang kalimatnya tidak bisa kamu selesaikan, keluarkan.',
          'Baris yang kembar, gabungkan. Cukup satu orang dan satu pengingat.',
          'Lihat sisanya dalam satu layar. Kalau masih perlu menggulir jauh, ulangi dari langkah kedua dengan lebih tega.') +
        p('Lakukan berdua. Penulis barisnya cenderung membela, orang kedua cenderung bertanya “lalu kenapa?”. Percakapan singkat itu menghasilkan saringan yang lebih baik daripada aturan tertulis, dan keduanya jadi tahu alasan setiap baris yang bertahan.',
          'Untuk ragu yang tersisa, sediakan satu tempat bernama “dibaca, tidak ditindak”. Pengumuman tetap bisa dicari, dan tidak pernah membunyikan apa pun.') },
      { id: 'benar', title: 'Saat mencatat semuanya memang tepat', body:
        p('Beberapa bidang wajib menyimpan setiap pemberitahuan, misalnya karena audit atau aturan industri. Di sana catatan lengkap diperlukan. Simpan sebagai arsip, dan biarkan kalender tetap menjadi daftar pendek yang diambil dari arsip itu.',
          'Pada pekan pertama membangun kebiasaan, menampung semuanya juga berguna supaya kamu mengenal sumbernya. Pasang tanggal untuk memangkasnya, paling lama sebulan sesudahnya.',
          'Sekarang buka kalender timmu dan pilih tiga pengingat terakhir yang berbunyi. Kalau tidak satu pun membuat orang bergerak, kamu sudah tahu dari mana pemangkasannya dimulai.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w37-35-kalender-perubahan-setengah-jam',
    title: 'Susun Kalender Perubahan Setahun dalam Setengah Jam',
    excerpt: 'Enam langkah dari kotak surel yang berantakan sampai kalender berisi tenggat, tanggal mulai, dan nama. Dicontohkan lengkap pada aplikasi klinik gigi.',
    tags: ['Perencanaan', 'Template'],
    lead: 'Siapkan minuman, akses ke kotak surel yang terdaftar di akun layanan, dan pengatur waktu. Kamu akan berhenti di menit ketiga puluh, selesai atau belum.',
    sections: [
      { id: 'bahan', title: 'Kasus: aplikasi janji temu klinik gigi', body:
        p('Contohnya aplikasi untuk membuat janji di klinik gigi dengan tiga cabang. Ada aplikasi Android dan iOS, satu server, satu domain, layanan pengirim SMS, dan layanan pembayaran. Timnya dua orang. Semua tanggal di bawah ini contoh.',
          'Hasil akhirnya tabel berisi enam kolom: apa, tenggat, akibat, mulai, nama, dan bentrok. Buat kepala tabelnya lebih dulu, supaya kamu tidak tergoda membaca surat sampai habis.') },
      { id: 'cari', title: 'Langkah 1 dan 2: buka pintunya, lalu cari', body:
        p('Alokasikan sepuluh menit. Buka kotak surel yang terdaftar di toko aplikasi, domain, server, dan setiap layanan. Kalau ada yang tidak bisa dibuka, itu temuan pertama. Tulis dan lanjutkan.',
          'Jangan menggulir. Pakai kotak pencarian, batasi setahun terakhir, dan ulangi dalam bahasa Inggris karena kebanyakan penyedia menulis dengan bahasa itu.') +
        pre('sebelum tanggal    before / by [bulan]\ntindakan           action required\nperubahan          upcoming changes\nberakhir           expires / expiring\ndihentikan         deprecated / sunset / end of support') +
        p('Kunjungi juga dasbor toko aplikasi dan layanan pembayaran. Sebagian pemberitahuan hanya muncul di sana. Untuk domain dan sertifikat, periksa tanggal habisnya langsung di panel penyedia atau lewat peramban, tanpa menunggu surat.') },
      { id: 'catat', title: 'Langkah 3: saring dengan tenggat dan akibat', body:
        p('Pencarian di kasus ini menghasilkan sembilan surat. Lima di antaranya gugur: tiga promosi, satu pengumuman fitur, satu perubahan yang sudah lewat dan sudah dikerjakan. Empat sisanya ditulis.') +
        table(['Apa', 'Tenggat', 'Akibat'],
          ['Domain', '18 Juni', 'Situs dan API tidak ditemukan'],
          ['Versi lama layanan SMS', '30 Juni', 'Pengingat janji tidak terkirim'],
          ['Syarat versi Android dari toko', '31 Agustus', 'Pembaruan aplikasi tidak diterima'],
          ['Sertifikat server', 'berulang, otomatis', 'Aplikasi gagal tersambung']) +
        p('Sertifikatnya diperbarui otomatis, jadi barisnya diganti menjadi pemeriksaan: pastikan ada peringatan kalau pembaruan otomatisnya gagal. Masa berlaku sertifikat publik juga makin dipendekkan, sehingga mengandalkan ingatan untuk menggantinya semakin tidak masuk akal.') },
      { id: 'mundur', title: 'Langkah 4 dan 5: hitung mundur dan beri nama', body:
        p('Ambil layanan SMS. Mengganti kodenya ditaksir tiga hari kerja. Mengujinya ke beberapa operator dua hari. Ruang untuk kejutan lima hari. Totalnya sepuluh hari kerja, jadi dari 30 Juni kamu mundur ke sekitar 16 Juni, lebih awal lagi kalau ada hari libur di antaranya.') +
        table(['Apa', 'Mulai', 'Nama'],
          ['Domain', '18 Mei, atau perpanjang hari ini', 'Orang A'],
          ['Layanan SMS', '16 Juni', 'Orang B'],
          ['Syarat versi Android', '6 Juli', 'Orang B'],
          ['Periksa pembaruan sertifikat', 'Setiap awal kuartal', 'Orang A']) +
        p('Satu nama untuk setiap baris, walaupun dikerjakan berdua. Untuk domain, kamu mungkin sadar bahwa memperpanjangnya hanya lima menit. Kerjakan sekarang, lalu ubah barisnya menjadi pemeriksaan tahun depan.') },
      { id: 'bentrok', title: 'Langkah 6: tumpuk dengan jadwal rilis', body:
        p('Buka jadwal rilis di sebelahnya. Di kasus ini, klinik cabang keempat dibuka 20 Juni. Pekerjaan SMS mulai 16 Juni, dengan orang yang sama. Tandai kolom bentrok, lalu tulis usulnya sekalian: penggantian SMS dimajukan ke 25 Mei.',
          'Kamu belum perlu menyelesaikan bentroknya di dalam setengah jam ini. Tugasmu membuatnya terlihat, lengkap dengan satu jalan keluar yang bisa dibahas.') +
        quote('“16 Juni bentrok dengan pembukaan cabang. Usul: SMS dikerjakan 25 Mei, halaman promo mundur sepekan. Butuh keputusan sebelum tanggal 15.”') },
      { id: 'macet', title: 'Tempat orang biasanya macet', body:
        p('Ada tiga jebakan yang memakan waktu. Yang pertama, membaca satu surat sampai habis lalu mulai memperbaikinya. Tahan. Setengah jam ini untuk melihat keseluruhan, dan perbaikan yang lebih dari lima menit mendapat tanggal mulai seperti yang lain.',
          'Yang kedua, tenggat yang ditulis samar, misalnya “pada kuartal ketiga”. Pakai tanggal paling awal dari rentang itu, yaitu 1 Juli, dan tambahkan catatan “tanggal pasti belum ada”. Lebih aman mundur dari tanggal yang terlalu cepat.',
          'Yang ketiga, akibat yang tidak jelas. Kalau suratnya hanya berkata “layanan mungkin terpengaruh”, tulis pertanyaannya di kolom akibat dan tunjuk siapa yang akan bertanya kepada penyedia. Kolom kosong mudah dilupakan, sedangkan kolom berisi pertanyaan mengajak orang menjawabnya.') },
      { id: 'periksa', title: 'Sebelum pengatur waktunya berbunyi', body:
        checks('Kalender ini siap dipakai kalau',
          'Setiap baris punya tenggat dan akibat, atau berupa pemeriksaan rutin.',
          'Tanggal mulai ditulis sebagai acara tersendiri, dengan pengingat.',
          'Setiap baris punya satu nama yang tahu bahwa namanya ada di sana.',
          'Akun yang tidak bisa dibuka sudah dicatat sebagai pekerjaan.',
          'Ada acara tiga bulan lagi untuk mengulang enam langkah ini.') +
        p('Kalau waktunya habis di langkah ketiga, simpan apa adanya dan jadwalkan sisanya. Empat tenggat yang tercatat setengah lengkap tetap lebih berguna daripada kotak surel yang rapi di dalam rencana.',
          'Putaran berikutnya jauh lebih cepat, karena kamu hanya mencari surat yang datang sejak putaran terakhir. Tim dengan satu aplikasi tanpa layanan luar boleh melewati tabelnya dan cukup menyimpan dua pengingat: domain dan syarat toko.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w37-36-siapa-yang-memantau-perubahan',
    title: 'Siapa di Timmu yang Tahu Lebih Dulu Saat Aturan Berubah?',
    excerpt: 'Ada tim yang tahu dari pemantauan, ada yang tahu dari pengguna yang marah. Lima pertanyaan untuk mengetahui timmu berada di mana, dan langkah berikutnya.',
    tags: ['Refleksi', 'Kerja Tim'],
    lead: 'Ingat perubahan terakhir dari luar yang memengaruhi aplikasimu. Siapa orang pertama di tim yang tahu, dan dari mana ia mendengarnya?',
    sections: [
      { id: 'pertama', title: 'Mulai dari kabar terakhir', body:
        p('Tulis jawabannya dalam satu kalimat, dengan peran dan salurannya. “Programmer Android, dari grup komunitas.” “Layanan pelanggan, dari keluhan.” “Tidak ingat.” Jangan menulis yang seharusnya terjadi. Yang kamu cari adalah jalur yang sungguh dilewati kabar itu.',
          'Saluran pertama itu memberi tahu banyak hal. Kalau kabarnya datang dari komunitas, kalian bergantung pada kebetulan seseorang sedang membuka HP. Kalau dari pengguna, artinya perubahannya sudah berlaku sebelum kalian mendengarnya.') },
      { id: 'lima', title: 'Lima pertanyaan', body:
        ol('Kalau orang yang biasa membawa kabar itu cuti sebulan, siapa yang menggantikannya?',
          'Apakah tugas memantau tertulis di suatu tempat, atau semua orang hanya tahu sama tahu?',
          'Berapa lama jarak antara kabar terbit dan kabar dibicarakan di timmu?',
          'Perubahan mana yang kalian sangka dipantau pihak lain, misalnya vendor atau tim server?',
          'Kapan terakhir kali seseorang berterima kasih kepada orang yang memantau?') +
        p('Pertanyaan kelima terdengar ringan, tetapi jawabannya sering menjelaskan yang lain. Pemantauan yang berhasil tidak menghasilkan apa-apa yang bisa dilihat. Tidak ada kejadian, tidak ada penyelamatan, jadi tidak ada yang sadar bahwa pekerjaan itu dilakukan.') },
      { id: 'baca', title: 'Membaca keadaan timmu', body:
        dots('Empat pola yang umum', 'Titik menunjukkan ketahanan menurut perkiraan, saat orang kuncinya tidak ada.',
          ['Menunggu rusak', 1, 'Murah sampai hari pertama terjadi sesuatu'],
          ['Satu pahlawan', 2, 'Sangat baik selama ia masih di sini'],
          ['Bergantian', 4, 'Kuat kalau gilirannya tercatat'],
          ['Dibagi per sumber', 4, 'Tiap orang memegang satu penyedia']) +
        p('Pola pahlawan paling mudah disalahartikan. Dari luar, tim tampak punya pemantauan yang hebat. Coba bayangkan orang itu pindah kerja besok. Kalau yang ikut pergi adalah seluruh pengetahuan tentang apa yang harus dibaca dan di mana, yang kalian punya sebenarnya hanyalah orang yang rajin.',
          'Pola bergantian juga punya titik lemah. Setiap pergantian adalah celah, dan pemegang baru belum tahu mana kabar yang penting. Catatan pendek dari pemegang sebelumnya menutup sebagian besar celah itu.') },
      { id: 'gagal', title: 'Cara yang pernah dicoba, lalu berhenti', body:
        p('Mungkin timmu pernah membuat saluran khusus pengumuman, tabel, atau rapat bulanan, lalu semuanya sepi. Sebelum mencoba yang baru, tanyakan apa yang membuatnya berhenti.') +
        ul(`${b('Terlalu ramai.')} Salurannya memuat semua pengumuman. Sempitkan ke kabar yang punya tenggat dan akibat.`,
          `${b('Tidak ada tindak lanjut.')} Kabar dibagikan, diberi jempol, lalu hilang. Setiap kabar perlu berakhir sebagai baris kalender atau keputusan untuk mengabaikannya.`,
          `${b('Bergantung pada semangat.')} Pembuatnya pindah tim dan tidak ada yang melanjutkan. Cantumkan tugasnya di daftar tanggung jawab, bersama pengganti.`,
          `${b('Tidak diberi waktu.')} Memantau dianggap sambilan. Dua puluh menit setiap Senin perlu diakui sebagai pekerjaan.`) +
        p('Kalau kamu menemukan sebabnya, cara lama itu mungkin cukup diperbaiki sedikit. Cara baru yang mengulangi sebab yang sama akan berhenti juga, hanya dengan nama yang lebih segar.') },
      { id: 'contoh', title: 'Contoh satu jawaban yang dibaca jujur', body:
        p('Misalkan kamu bekerja untuk aplikasi pemesanan gedung pertemuan. Kabar terakhirnya: cara masuk dengan akun media sosial berubah, dan kalian tahu dari tiga penyewa yang tidak bisa masuk. Jaraknya dari pengumuman sekitar dua bulan.',
          'Setelah ditelusuri, pengumumannya ternyata pernah dibaca oleh seorang programmer. Ia mengira tim server sudah tahu, dan tim server mengira itu urusan aplikasi. Jadi kalian punya pembaca. Yang belum ada adalah kebiasaan menyerahkan kabar kepada orang yang harus bertindak. Menambah satu pemantau lagi tidak akan memperbaiki bagian itu.') },
      { id: 'sendiri', title: 'Kalau orang itu ternyata kamu', body:
        p('Bisa jadi selama ini kamulah yang diam-diam membaca semuanya. Dua hal layak dilakukan. Tulis daftar sumber yang kamu buka, karena kemungkinan besar belum ada di mana pun. Lalu ceritakan pekerjaan itu ketika membahas beban kerjamu.') +
        quote('“Selama ini aku yang membaca pengumuman toko dan layanan pembayaran, sekitar dua puluh menit sepekan. Aku ingin ada satu orang lagi yang bisa, supaya aman kalau aku cuti. Siapa yang mau kutemani dua kali?”') +
        p('Kalau kamu bekerja sendirian, penggantimu bisa berupa pengingat di kalender dan surel yang diteruskan ke alamat pribadimu. Yang penting, kabarnya tetap sampai saat kamu sedang tidak mencarinya.') },
      { id: 'langkah', title: 'Satu langkah dari jawabanmu', body:
        ul('Tidak ingat siapa yang pertama tahu: tunjuk dua orang untuk satu sumber saja, misalnya toko aplikasi.',
          'Selalu orang yang sama: minta ia menuliskan sumber bacaannya, lalu dampingi pengganti sekali.',
          'Bergantian tanpa catatan: tambahkan satu paragraf serah terima pada tiap pergantian.',
          'Sudah tertata: uji dengan bertanya kepada anggota terbaru ke mana ia akan melihat.') +
        p('Lakukan satu, lalu berhenti dulu. Tiga bulan lagi, ajukan ulang pertanyaan pembukanya: siapa yang pertama tahu, dan dari mana? Kalau jawabannya bergeser dari “pengguna” ke “kami sendiri”, kebiasaannya sedang tumbuh.',
          'Dan kirimkan satu ucapan terima kasih kepada orang yang selama ini membacakan surat-surat membosankan untuk kalian semua. Ia mungkin belum pernah menerimanya.') },
    ],
  },
];
