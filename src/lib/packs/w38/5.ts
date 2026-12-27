import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, screens, iceberg, stack, fig, row, node, arr, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w38-25-pamit-pindahkan-lalu-tutup',
    title: 'Pamit, Pindahkan Isinya, Baru Tutup Pintunya',
    excerpt: 'Menutup aplikasi dengan baik adalah sebuah proyek: pengumuman jujur, unduhan data, pengingat, masa baca saja, lalu penghapusan. Ini rencananya dan harganya.',
    tags: ['Penutupan', 'Data'],
    lead: 'Sampai di titik ini keputusannya sudah bulat. Sisanya soal cara. Dua aplikasi bisa tutup pada tanggal yang sama, lalu yang satu dikenang dengan hangat dan yang satu diceritakan sebagai peringatan.',
    sections: [
      { id: 'halaman', title: 'Rencana satu halaman untuk semua orang', body:
        p('Bayangkan aplikasi jurnal baca milik sebuah klub buku. Anggotanya mencatat judul, kutipan kesukaan, dan kesan setelah membaca. Klubnya sudah lama bubar, beberapa orang masih menengok catatannya.',
          'Mulailah dengan menulis satu halaman yang akan dibaca semua orang, termasuk mereka yang sudah lama pergi. Datanya masih ada di tempatmu, jadi mereka berhak tahu. Isinya empat hal: tanggal tutup, alasannya, cara mengambil catatan, dan apa yang terjadi pada data setelah itu.') +
        quote('“Jurnal ini akan tutup pada [tanggal], dua bulan dari sekarang. Klub kita sudah tidak berkegiatan, dan saya tidak bisa lagi merawatnya dengan layak. Catatanmu bisa diunduh sampai hari itu lewat menu Unduh Data Saya. Pada [tanggal], semua data dan cadangannya saya hapus.”') +
        p('Alasan cukup beberapa kalimat. Penjelasan yang panjang terdengar seperti pembelaan, dan orang hanya ingin tahu apakah keputusannya wajar.') },
      { id: 'jalan', title: 'Perjalanan dua bulan', body:
        story('Dari pamit sampai lampu padam', 'Contoh jadwal untuk aplikasi kecil. Aplikasi yang dipakai bekerja butuh waktu lebih panjang.',
          { at: 'Hari 0', title: 'Umumkan', text: 'Pendaftaran baru dimatikan pada hari yang sama.' },
          { at: 'Pekan 1', title: 'Buka pintu keluar', text: 'Unduhan data siap, sudah dicoba dengan akun sungguhan.', mood: 'up' },
          { at: 'Bulan 1', title: 'Ingatkan', text: 'Lalu lagi sepekan dan sehari sebelum tutup.' },
          { at: 'Pekan akhir', title: 'Hanya bisa dibaca', text: 'Tidak ada catatan baru yang tertinggal.' },
          { at: 'Hari tutup', title: 'Hentikan server', text: 'Datanya masih disimpan.', tag: 'masih bisa kembali' },
          { at: '+14 hari', title: 'Hapus', text: 'Data beserta semua cadangannya.', tag: 'tidak bisa kembali', mood: 'down' }) },
      { id: 'keluar', title: 'Pintu keluar yang benar-benar bisa dilewati', body:
        p('Tombol unduh belum berarti orang bisa memakai isinya. Berkas cadangan basis data tidak berguna bagi anggota klub buku. Pilih bentuk yang bisa dibuka dengan alat yang sudah mereka punya: teks atau dokumen untuk catatan, lembar kerja untuk daftar, ' + c('GPX') + ' untuk rute, ' + c('ICS') + ' untuk jadwal.',
          'Coba sendiri di HP biasa. Buka berkasnya, cari satu catatan, baca. Pastikan nama judul dan tanggalnya ikut terbawa, sebab kutipan tanpa judul buku kehilangan separuh artinya. Pastikan pula setiap orang hanya menerima datanya sendiri.',
          'Untuk beberapa orang, tombol tidak cukup. Seorang anggota yang sudah sepuh mungkin butuh kamu duduk di sebelahnya, memindahkan catatannya, lalu mencobanya bersama sampai lancar. Kalau jumlahnya hanya segelintir, lakukan.') },
      { id: 'baru', title: 'Menutup pintu masuk lebih dulu', body:
        p('Pendaftaran dimatikan pada hari pengumuman. Kalau tidak, orang akan mendaftar pagi ini dan menerima kabar penutupan siang harinya. Begitu juga dengan pembayaran: hentikan langganan otomatis, dan pikirkan pengembalian untuk masa yang sudah dibayar tetapi tidak akan terpakai.') +
        screens('Yang dilihat orang selama masa pamit', 'Ketiga layar mengatakan hal yang sama, jadi tidak ada yang mendapat kejutan.',
          { name: 'Orang baru', state: 'empty', text: 'Jurnal ini akan tutup. Pendaftaran sudah berakhir.' },
          { name: 'Anggota', state: 'ok', text: 'Tutup dalam 23 hari', button: 'Unduh data' },
          { name: 'Setelah tutup', state: 'empty', text: 'Terima kasih sudah membaca bersama.' }) },
      { id: 'harga', title: 'Harganya nyata', body:
        p('Semua ini makan waktu. Membuat unduhan, menulis pengingat, menjawab pertanyaan, dan mendampingi orang bisa menghabiskan beberapa hari libur untuk sesuatu yang akan hilang. Terasa aneh menulis fitur yang umurnya dua bulan. Fitur itulah yang paling lama diingat orang.',
          'Rencana yang rapi pun tidak menjangkau semuanya. Kemungkinan ada seseorang yang baru membaca surelnya setelah data dihapus, lalu menulis dengan marah. Kamu tidak akan bisa mengembalikannya. Jawab dengan jujur, minta maaf, dan jangan berpura-pura masih ada harapan. Pengingat berulang dan jeda sebelum menghapus dibuat supaya orang seperti ini sesedikit mungkin.') },
      { id: 'sisa', title: 'Yang sengaja ditinggalkan', body:
        p('Setelah server mati, sisakan satu halaman sederhana di alamat lama. Beberapa baris cukup: aplikasi ini sudah tutup, datanya sudah dihapus pada tanggal sekian, terima kasih. Orang yang mengikuti tautan lama akan tahu bahwa mereka tidak salah alamat.',
          'Pertahankan domainnya setidaknya setahun. Domain yang dilepas bisa didaftarkan orang lain, dan alamat yang dulu dipercaya anggotamu bisa berubah menjadi halaman penipuan.',
          'Ukuran rencana ini mengikuti ukuran akibatnya. Proyek percobaan tanpa pengguna lain tidak butuh pamitan dua bulan. Periksa bahwa tidak ada data orang di dalamnya, lalu hapus.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w38-26-masih-ada-satu-titik-di-grafik',
    title: 'Hari Terakhir, dan Masih Ada Satu Titik di Grafik',
    excerpt: 'Tombol Hentikan sudah di depan mata, lalu kamu melihat seseorang masih memakai aplikasinya lima menit lalu. Apa yang sebaiknya dilakukan sebelum menekan.',
    tags: ['Penutupan', 'Pengguna'],
    lead: 'Pukul sembilan malam, tanggal yang sudah diumumkan dua bulan lalu. Kursor berada di atas tombol Hentikan. Di bawahnya, grafik kunjungan menunjukkan satu titik kecil dari lima menit yang lalu.',
    sections: [
      { id: 'titik', title: 'Seseorang masih di dalam', body:
        p('Aplikasi pemesanan travel antarkota itu sudah dua bulan berpamitan. Pengingat terkirim tiga kali. Pemesanan baru ditutup sejak lama, dan semua keberangkatan terakhir sudah lewat. Menurut rencana, tidak ada lagi alasan bagi siapa pun untuk membukanya malam ini.',
          'Tetapi ada titik itu. Tanganmu berhenti. Dalam beberapa detik kepalamu penuh: bagaimana kalau ia sedang di terminal? Bagaimana kalau tidak ada yang memberi tahunya? Bagaimana kalau aku menunggu sehari lagi saja?') },
      { id: 'arti', title: 'Mengapa satu titik terasa seberat itu', body:
        p('Selama dua bulan kamu menutup sebuah aplikasi. Malam ini, tiba-tiba kamu merasa akan menutup pintu di depan seseorang. Rasa itu tanda bahwa kamu peduli, dan pantas didengar sebentar.',
          'Titik tersebut sebenarnya belum tentu manusia. Mesin pencari, alat pemantau, dan HP yang menyegarkan data di latar belakang juga meninggalkan jejak yang sama. Bisa pula seseorang yang datang untuk berpamitan, membuka riwayat perjalanan lamanya sekali lagi.') +
        table(['Jejak yang terlihat', 'Kemungkinan'],
          ['Satu permintaan tiap 5 menit, teratur', 'Alat pemantau milikmu sendiri'],
          ['Membuka halaman utama saja', 'Mesin pencari atau tautan lama'],
          ['Masuk, membuka riwayat, mengunduh', 'Orang yang menyelamatkan datanya'],
          ['Mencoba memesan berkali-kali', 'Orang yang belum tahu']) },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum menekan', body:
        ol(b('Lihat apa yang dilakukan titik itu.') + ' Catatan server biasanya cukup untuk membedakan robot dan orang.',
          b('Kalau orang dan bisa dihubungi, sapa.') + ' Satu pesan pendek, tanpa membuatnya merasa tertangkap basah.',
          b('Kalau ia sedang mengunduh, tunggu selesai.') + ' Setengah jam tidak mengubah apa pun.',
          b('Kalau ia mencoba memesan, beri jalan lain.') + ' Nomor telepon agen, nama terminal, apa saja yang menolongnya malam ini.',
          b('Pastikan unduhan sudah tidak berjalan,') + ' lalu lanjutkan rencananya.') +
        chat('Kalau orangnya bisa disapa', 'Tawarkan bantuan yang spesifik, supaya mudah dijawab.',
          { who: 'Kamu', text: 'Selamat malam, saya pengelola aplikasi travel. Malam ini aplikasinya ditutup. Ada yang masih perlu diambil?', me: true },
          { who: 'Penumpang', text: 'Oh, ini lagi nyari bukti perjalanan bulan Maret buat kantor.' },
          { who: 'Kamu', text: 'Saya tunggu sampai Ibu selesai mengunduh.', me: true }) },
      { id: 'undur', title: 'Haruskah tanggalnya diundur?', body:
        p('Untuk satu orang yang kebutuhannya bisa dibereskan malam ini, tidak. Bereskan, lalu tutup. Menggeser tanggal terasa baik hati, tetapi mengajari orang bahwa tanggalmu tidak sungguh-sungguh. Pengumuman berikutnya akan dianggap ancaman kosong.',
          'Undurlah kalau kamu menemukan bahwa ada yang salah di pihakmu. Tombol unduhnya ternyata rusak di HP tertentu. Pengingatnya masuk ke folder sampah untuk sebagian besar penerima. Ada sepuluh titik, dan semuanya sedang memesan. Dalam keadaan begitu, tetapkan tanggal baru, jelaskan sebabnya, dan perbaiki dulu.') },
      { id: 'tekan', title: 'Menekan dengan tenang', body:
        p('Yang membuat malam ini lebih ringan adalah kenyataan bahwa tombol itu hanya menghentikan server. Datanya masih ada selama masa jeda. Kalau besok pagi seseorang menelepon dengan panik, kamu masih bisa menolongnya. Penghapusan baru terjadi beberapa hari lagi, dengan langkah terpisah.') +
        screens('Sebelum dan sesudah', 'Ganti halaman galat dengan halaman yang berbicara seperti manusia.',
          { name: 'Tanpa persiapan', state: 'error', text: 'Situs tidak dapat dijangkau' },
          { name: 'Dengan persiapan', state: 'empty', text: 'Layanan sudah tutup. Butuh bukti perjalanan? Hubungi kami sampai [tanggal].', button: 'Kontak' }) +
        p('Pasang halaman itu lebih dulu, periksa dari HP yang tidak terhubung ke jaringan kantormu, baru tekan Hentikan.') },
      { id: 'sesudah', title: 'Sesudah grafiknya datar', body:
        p('Beberapa menit berikutnya terasa sepi secara harfiah. Garisnya rata, tidak ada yang bergerak. Tuliskan jam penghentiannya, dan tanggal penghapusan yang sudah diumumkan. Kabari rekan yang ikut merawat, karena mungkin mereka juga sedang menatap grafik yang sama.',
          'Setelah itu tidurlah. Malam seperti ini buruk untuk mengambil langkah tambahan. Menghapus basis data karena “sekalian saja” adalah satu-satunya tindakan yang bisa merusak semua kehati-hatianmu selama dua bulan.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w38-27-hentikan-dulu-hapus-belakangan',
    title: 'Hentikan Dulu, Hapus Belakangan',
    excerpt: 'Mematikan layanan bisa dibatalkan, menghapus data tidak. Jarak di antara keduanya memberi waktu bagi kesalahan untuk muncul selagi masih bisa diperbaiki.',
    tags: ['Penutupan', 'Data'],
    lead: 'Kamu hendak pindah kos dan ragu apakah isi satu kardus masih diperlukan. Kardus itu kamu lakban, beri tanggal, dan taruh di sudut. Dua minggu tidak dibuka, baru ia boleh pergi.',
    sections: [
      { id: 'kardus', title: 'Dua tindakan yang sering disatukan', body:
        p('Melakban kardus dan membuangnya sama-sama membuat kamar terasa lega. Bedanya baru terasa ketika kamu teringat bahwa kartu keluarga ada di dalamnya. Dari kardus yang dilakban, kamu mengambilnya dalam satu menit. Dari truk sampah, tidak.',
          'Menutup aplikasi juga terdiri dari dua tindakan semacam itu. Menghentikan server membuat layanannya tidak bisa dipakai, sedangkan datanya masih utuh. Menghapus data mengakhiri segalanya. Karena keduanya tampak sama dari luar, orang sering melakukannya pada malam yang sama.') },
      { id: 'alasan', title: 'Mengapa jeda bekerja', body:
        p('Kesalahan dalam penutupan tidak terlihat selama semuanya masih menyala. Laporan bulanan yang diam-diam mengambil data dari server itu baru gagal pada tanggal satu. Orang yang jarang membuka surel baru sadar ketika aplikasinya tidak bisa dibuka. Mematikan layanan adalah cara paling jujur untuk bertanya, “Siapa yang masih bergantung?”',
          'Jawabannya butuh waktu untuk datang. Kalau datanya sudah hilang ketika jawaban itu tiba, pertanyaanmu sia-sia.') +
        fig('Tempat kesalahan masih bisa ditolong', 'Kotak yang disorot adalah satu-satunya masa ketika akibatnya terlihat dan masih bisa diperbaiki.',
          row(node('Menyala', 'Kesalahan belum terlihat'), arr('hentikan'), node('Jeda', 'Terlihat dan bisa diperbaiki', true), arr('hapus'), node('Terhapus', 'Terlihat, terlambat'))) },
      { id: 'lama', title: 'Berapa lama jedanya?', body:
        p('Panjangnya mengikuti irama pemakaian. Tanyakan, “Berapa lama sampai orang yang paling jarang datang menyadarinya?”') +
        table(['Irama pemakaian', 'Jeda yang masuk akal'],
          ['Harian atau mingguan', 'Sekitar dua minggu'],
          ['Tiap akhir bulan', 'Lebih dari satu bulan, melewati satu penutupan buku'],
          ['Tiap semester atau tahun', 'Simpan arsip khusus untuk keperluan itu'],
          ['Tidak ada yang tahu', 'Cari tahu dulu, jangan menebak']) +
        p('Dua minggu cocok untuk aplikasi komunitas. Untuk sistem gaji, dua minggu bisa selesai tepat sebelum orang pertama membutuhkannya.') },
      { id: 'tanggal', title: 'Jeda butuh akhir', body:
        p('Jeda tanpa tanggal berubah menjadi gudang. “Kita simpan dulu untuk jaga-jaga” terdengar bijaksana, dan lima tahun kemudian kamu masih menyimpan nomor telepon ribuan orang untuk layanan yang tidak ada. Karena itu umumkan tanggal penghapusan bersamaan dengan tanggal tutup, lalu patuhi.',
          'Mematuhi tanggal itu termasuk menepati janji kepada orang yang tidak pernah menghubungimu. Mereka membaca bahwa datanya akan dihapus tanggal dua puluh, dan mempercayainya.') +
        vs('Dua ujung yang sama buruknya', 'Terlalu cepat', 'Terlalu lama',
          ['Dihapus malam itu juga', 'Disimpan untuk jaga-jaga'],
          ['Orang terlambat tidak tertolong', 'Semua orang ikut berisiko'],
          ['Salah hapus tidak bisa kembali', 'Tidak ada yang ingat isinya'],
          ['Terasa tegas', 'Terasa hati-hati']) },
      { id: 'lain', title: 'Pola yang sama di pekerjaan sehari-hari', body:
        p('Setelah mengenalinya, kamu akan melihat pola ini di banyak tempat.') +
        ul(b('Kolom basis data.') + ' Berhenti menulis ke kolom lama, biarkan beberapa rilis, baru hapus kolomnya.',
          b('Akun karyawan keluar.') + ' Nonaktifkan pada hari terakhir, hapus setelah berkasnya diserahkan.',
          b('Fitur lama.') + ' Sembunyikan tombolnya lewat pengaturan, tunggu keluhan, baru bersihkan kodenya.',
          b('Tempat sampah di HP.') + ' Foto yang dihapus menunggu beberapa puluh hari sebelum benar-benar pergi.') +
        p('Intinya sama: letakkan langkah yang bisa dibatalkan di depan, dan beri ruang sebelum langkah yang tidak bisa.') },
      { id: 'batas', title: 'Saat jeda harus dipersingkat', body:
        p('Kalau server itu sedang dibobol atau berisi data yang seharusnya tidak pernah kamu simpan, keadaannya berubah. Putuskan sambungannya segera, dan mintalah nasihat orang yang paham sebelum menghapus, sebab catatan kejadiannya mungkin diperlukan. Permintaan seseorang agar datanya dihapus juga tidak perlu menunggu jadwal bersama.',
          'Selama masa jeda, datanya tetap harus dijaga. Layanan yang berhenti dengan basis data yang masih terbuka ke internet belum memberi keamanan apa pun. Cabut akses yang tidak perlu, dan pastikan hanya satu atau dua orang yang bisa membukanya.',
          'Terakhir, uji bahwa kamu memang bisa kembali. Menyalakan ulang server sekali pada hari pertama jeda, sebentar saja, membuktikan bahwa kardusnya masih bisa dibuka.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w38-28-mitos-ditarik-dari-toko',
    title: 'Mitos: “Ditarik dari Toko, Berarti Sudah Tutup”',
    excerpt: 'Menarik aplikasi dari toko hanya menutup satu dari beberapa pintu. Kenali pintu lain yang masih terbuka: server, data, cadangan, domain, dan akses pihak lain.',
    tags: ['Penutupan', 'Keamanan'],
    lead: 'Kamu mencari nama aplikasimu di toko, dan hasilnya kosong. Rasanya selesai. Sementara itu, di HP seorang karyawan, ikonnya masih ada, ditekan setiap pukul delapan pagi, dan masih bekerja.',
    sections: [
      { id: 'terasa', title: 'Mengapa rasanya sudah selesai', body:
        p('Dari luar, toko aplikasi adalah tempat aplikasimu ada. Di sanalah orang menemukannya dan di sanalah namamu tercantum. Ketika halamannya hilang, wajar kalau kepalamu menyimpulkan bahwa aplikasinya ikut hilang.',
          'Toko juga memberi tombol dan konfirmasi yang jelas. Server, cadangan, dan domain tidak pernah mengirim ucapan selamat karena sudah ditutup. Kita cenderung merasa tuntas pada langkah yang memberi tanda tuntas.') },
      { id: 'terjadi', title: 'Yang sebenarnya berhenti', body:
        p('Menarik aplikasi menghentikan orang baru menemukannya. Aplikasi yang sudah terpasang tetap di tempatnya. Bergantung pada tokonya, orang yang pernah mengunduh bahkan bisa saja masih memasangnya kembali.',
          'Ambil aplikasi absensi sebuah pabrik kecil. Sejak ditarik dari toko, karyawan lama tetap mencatat kehadiran di sana, sementara bagian personalia sudah membaca data dari sistem baru. Selama tiga pekan, sebagian orang tercatat bolos padahal mereka hadir dan menekan tombol setiap pagi.') +
        iceberg('Setelah halaman toko hilang', 'Semua yang di bawah tetap berjalan sampai seseorang mematikannya satu per satu.', 'Tidak muncul di pencarian toko',
          'Aplikasi terpasang di HP orang', 'Server yang menerima data', 'Tagihan yang terus datang', 'Cadangan harian yang terus dibuat', 'Domain dan alamat surel', 'Kunci layanan pihak ketiga') },
      { id: 'pintu', title: 'Pintu-pintu yang perlu dicoret', body:
        p('Bayangkan aplikasi sebagai gedung dengan banyak pintu. Toko adalah pintu depan. Daftar pintu lainnya kira-kira begini.') +
        table(['Pintu', 'Kalau terlewat'],
          ['Pendaftaran dan pembayaran', 'Orang membayar layanan yang akan mati'],
          ['Aplikasi yang terpasang', 'Orang memakai sesuatu yang tidak dibaca siapa pun'],
          ['Server dan tugas terjadwal', 'Pengingat terkirim dari layanan yang sudah tutup'],
          ['Data', 'Risiko tetap utuh'],
          ['Cadangan dan server uji', 'Data yang “sudah dihapus” masih ada'],
          ['Kunci dan akun pihak ketiga', 'Tagihan atau penyalahgunaan'],
          ['Domain dan subdomain', 'Alamat tepercaya jatuh ke orang lain']) +
        p('Baris cadangan paling sering terlewat. Kamu menghapus basis data dengan hati lega, dan salinan lengkapnya masih dibuat setiap malam di tempat lain. Periksa juga masa simpannya, karena beberapa penyedia baru membuang cadangan setelah sekian hari.') },
      { id: 'terpasang', title: 'Bicara kepada aplikasi yang sudah terpasang', body:
        p('Pintu ini tidak bisa kamu tutup dari jauh dengan menarik halaman toko. Kamu butuh cara agar aplikasi lama bisa menyampaikan pesan. Rencanakan sebelum penarikan, sebab setelah ditarik kamu mungkin sulit mengirim pembaruan.') +
        screens('Layar pada HP karyawan', 'Kalimat jelas dan arah tujuan mencegah tiga pekan absen yang hilang.',
          { name: 'Dibiarkan', state: 'ok', text: 'Kehadiran tersimpan', button: 'Absen' },
          { name: 'Diberi pesan', state: 'empty', text: 'Aplikasi ini sudah berhenti. Absen sekarang lewat [nama sistem].', button: 'Buka sistem baru' }) +
        p('Kalau aplikasinya memanggil server lewat antarmuka yang juga dipakai program lain, balas dengan jawaban tegas bahwa layanan sudah berakhir. Dalam HTTP, kode ' + c('410 Gone') + ' berarti sumbernya memang sudah tidak ada dan tidak perlu dicari lagi. Aplikasi lama yang tidak mengenali kode itu mungkin hanya menampilkan galat umum, jadi cobalah dengan versi yang benar-benar dipakai orang.') },
      { id: 'benar', title: 'Kapan menarik dari toko memang cukup', body:
        p('Ada aplikasi yang hidup sepenuhnya di HP. Permainan teka-teki tanpa akun, kalkulator, atau senter tidak punya server, tidak menyimpan data di tempatmu, dan tidak menjanjikan layanan. Untuk mereka, menarik dari toko hampir sama dengan menutup. Orang yang sudah memilikinya boleh terus memakainya selama HP-nya mendukung.',
          'Menarik juga berguna sebagai langkah sementara, misalnya saat ditemukan kesalahan serius dan kamu tidak ingin ada pemasangan baru. Hanya saja, sebut itu sebagai jeda.') },
      { id: 'ganti', title: 'Kalimat pengganti', body:
        quote('“Tutup berarti semua pintu di daftar sudah dicoret, dan setiap coretan punya tanggal.”') +
        p('Tulis daftarnya sebelum menutup, ketika kamu masih ingat ada apa saja. Mintalah rekan yang dulu ikut membangun untuk menambahkan pintu yang kamu lupa. Hampir selalu ada satu: akun peta, pengirim SMS, atau subdomain dari masa percobaan.',
          'Setelah semuanya dicoret, periksa tagihan dua bulan berikutnya. Tagihan yang masih datang adalah pintu yang tertinggal, dan kali ini ia berbaik hati memberi tahu alamatnya.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w38-29-delapan-langkah-menutup-aplikasi',
    title: 'Delapan Langkah Menutup Aplikasi, dengan Contoh',
    excerpt: 'Urutan lengkap dari pengumuman sampai halaman pamit, dikerjakan pada aplikasi bank sampah yang menyimpan saldo warga. Ada tanggal, urutan, dan daftar periksa.',
    tags: ['Praktik', 'Penutupan'],
    lead: 'Urutannya lebih penting daripada kecepatannya. Tertukar satu langkah saja, misalnya server mati sebelum unduhan siap, dan kamu akan menghabiskan malam memperbaiki akibatnya.',
    sections: [
      { id: 'awal', title: 'Sebelum langkah pertama: kewajiban', body:
        p('Contohnya aplikasi bank sampah di sebuah kampung. Warga menyetor botol dan kardus, petugas menimbang, lalu nilainya masuk sebagai saldo. Pengurus memutuskan kembali memakai buku tabungan karena tinggal sembilan belas warga yang aktif.',
          'Ada satu pertanyaan yang harus dijawab lebih dulu: apa yang tidak boleh hilang? Di sini jawabannya jelas, yaitu saldo warga dan catatan yang membuktikannya. Uang harus dibayarkan atau dipindahkan ke buku sebelum apa pun dimatikan. Untuk usaha resmi, catatan transaksi dan pajak biasanya punya masa simpan, jadi tanyakan kepada orang yang mengurusnya.') },
      { id: 'urutan', title: 'Delapan langkahnya', body:
        ol(b('Umumkan') + ' tanggal tutup, alasan, dan cara mengambil data.',
          b('Matikan') + ' pendaftaran dan transaksi baru.',
          b('Sediakan unduhan') + ' dalam format umum.',
          b('Ingatkan') + ' sebulan, seminggu, dan sehari sebelumnya.',
          b('Ubah menjadi hanya bisa dibaca.'),
          b('Tarik dari toko dan hentikan server.'),
          b('Tunggu dua minggu,') + ' lalu hapus data dan cadangannya.',
          b('Tinggalkan satu halaman pamit.')) +
        p('Langkah satu sampai lima masih bisa diulang tanpa kerugian. Langkah enam bisa dibatalkan dengan sedikit repot. Langkah tujuh tidak bisa. Kehati-hatianmu sebaiknya naik mengikuti urutan itu.') },
      { id: 'jadwal', title: 'Jadwal untuk bank sampah', body:
        p('Pilih tanggal tutup dulu, lalu hitung mundur. Dengan contoh tanggal tutup 30 Juni:') +
        table(['Tanggal', 'Langkah', 'Yang memegang'],
          ['1 Mei', 'Pengumuman di aplikasi, grup RT, dan papan pos', 'Ketua bank sampah'],
          ['1 Mei', 'Setoran baru dicatat di buku', 'Petugas timbang'],
          ['8 Mei', 'Unduhan saldo dan riwayat siap', 'Kamu'],
          ['31 Mei', 'Pengingat pertama, dengan daftar saldo yang belum diurus', 'Ketua'],
          ['23 dan 29 Juni', 'Pengingat kedua dan ketiga, hanya bisa dibaca sejak tanggal 23', 'Kamu'],
          ['30 Juni', 'Server berhenti, aplikasi ditarik', 'Kamu'],
          ['14 Juli', 'Data dan cadangan dihapus', 'Kamu, disaksikan ketua']) +
        p('Kolom ketiga mencegah kejadian klasik, ketika semua orang mengira orang lain yang mengirim pengingat.') },
      { id: 'unduh', title: 'Memeriksa unduhan dengan cara yang benar', body:
        p('Unduhan dianggap siap setelah seseorang selain pembuatnya berhasil memakainya. Minta satu warga mencoba di HP-nya sendiri. Perhatikan tiga hal: apakah ia menemukan tombolnya, apakah berkasnya terbuka, dan apakah angka saldonya cocok dengan yang ia ingat.') +
        fig('Saldo berpindah dengan bukti', 'Tidak ada yang dihapus sebelum dua catatan cocok dan pemiliknya setuju.',
          row(node('Saldo di aplikasi', 'Rp48.500'), arr(), node('Ditulis di buku', 'Rp48.500'), arr(), node('Dicocokkan', 'Petugas dan warga', true), arr(), node('Paraf', 'Selesai'))) +
        p('Jumlahkan juga seluruh saldo di aplikasi dan bandingkan dengan jumlah yang sudah dipindahkan. Kalau berbeda, cari selisihnya sekarang, selagi catatannya masih ada.') },
      { id: 'tutup', title: 'Hari tutup dan dua minggu sesudahnya', body:
        p('Pada hari tutup, pasang halaman pamit sebelum mematikan server, supaya tidak ada orang yang bertemu galat. Matikan tugas terjadwal seperti pengiriman pengingat, lalu cabut kunci layanan lain yang tidak lagi dipakai.',
          'Selama dua minggu berikutnya, buka kotak masuk setiap hari. Kalau ada yang datang terlambat, bantu dengan mengambil datanya secara manual. Tulis berapa orang yang datang, sebab itu memberi tahu apakah pengumumanmu menjangkau warga.',
          'Pada tanggal penghapusan, periksa daftar tempat data berada: basis data utama, cadangan, server uji, dan berkas ekspor di laptop. Hapus semuanya, lalu catat tanggal dan siapa yang mengerjakan.') },
      { id: 'cek', title: 'Daftar periksa untuk dicetak', body:
        checks('Boleh menghapus kalau',
          'Kewajiban menyimpan catatan sudah ditanyakan dan dijawab.',
          'Semua saldo atau hak orang sudah dibayar atau dipindahkan.',
          'Unduhan sudah dicoba oleh orang selain pembuatnya.',
          'Tiga pengingat sudah terkirim lewat jalur yang dibaca orang.',
          'Dua minggu sudah lewat sejak server berhenti.',
          'Daftar cadangan dan salinan sudah lengkap.') +
        p('Sesuaikan panjangnya. Untuk alat internal lima orang, dua bulan bisa menjadi dua pekan, dan pengumumannya cukup satu percakapan. Yang tidak boleh berubah adalah urutannya: orang tahu dulu, datanya keluar, layanan berhenti, lalu penghapusan paling akhir.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w38-30-aplikasi-yang-pernah-meninggalkanmu',
    title: 'Aplikasi yang Pernah Pergi Meninggalkanmu',
    excerpt: 'Pengalamanmu sebagai pengguna yang ditinggal adalah bahan terbaik untuk belajar berpamitan. Lima pertanyaan untuk mengubah kenangan itu menjadi standar kerja.',
    tags: ['Refleksi diri', 'Penutupan'],
    lead: 'Barangkali sebuah pemutar musik, permainan masa sekolah, atau tempat menyimpan foto. Suatu hari kamu menekan ikonnya, dan yang muncul hanya layar putih.',
    sections: [
      { id: 'cara', title: 'Bagaimana kamu mengetahuinya?', body:
        p('Pilih satu aplikasi dan ingat hari ketika kamu tahu bahwa ia akan pergi, atau sudah pergi. Dari mana kabarnya datang?') +
        table(['Cara kamu tahu', 'Yang diajarkannya'],
          ['Surel jauh-jauh hari', 'Waktu adalah pemberian yang nyata'],
          ['Spanduk sepekan sebelumnya', 'Memberi tahu tidak sama dengan memberi kesempatan'],
          ['Berita atau cerita teman', 'Pemberitahuannya tidak sampai kepadamu'],
          ['Tiba-tiba tidak bisa dibuka', 'Tidak ada yang memikirkan orang sepertimu']) +
        p('Tulis juga apa yang kamu rasakan. Banyak orang memaafkan penutupan. Yang sulit dimaafkan adalah tidak diberi tahu.') },
      { id: 'selamat', title: 'Apa yang sempat kamu selamatkan?', body:
        p('Ingat usahanya. Apakah ada tombol unduh, atau kamu mengambil gambar layar satu per satu sampai larut malam? Kalau ada berkas unduhan, pernahkah kamu membukanya lagi? Banyak orang punya berkas ' + c('.zip') + ' berisi kenangan yang tidak pernah bisa dibaca, karena formatnya hanya dimengerti oleh aplikasi yang sudah mati.',
          'Bandingkan dengan hal yang masih kamu pakai hari ini. Foto yang keluar sebagai foto biasa mungkin sudah berpindah HP tiga kali dan tetap terbuka. Bentuk yang sederhana bertahan paling lama. Ingat pelajaran ini ketika giliranmu memilih format unduhan.') },
      { id: 'hilang', title: 'Apa yang hilang, dan mengapa terasa berat?', body:
        stack('Lapisan kehilangan', 'Lapisan atas paling mudah dipindahkan. Yang paling bawah jarang disebut dalam pengumuman mana pun.',
          { name: 'Alatnya', does: 'Bisa diganti dengan yang sejenis.', without: 'repot beberapa hari' },
          { name: 'Datanya', does: 'Daftar lagu, foto, catatan.', without: 'harus mengulang bertahun-tahun' },
          { name: 'Orang-orangnya', does: 'Teman yang hanya bertemu di sana.', without: 'hubungan putus tanpa pamit' },
          { name: 'Masanya', does: 'Potongan hidup yang tersimpan di dalamnya.', without: 'kenangan kehilangan tempat' }) +
        p('Tandai lapisan yang paling kamu rindukan. Kalau jawabannya orang atau masa, kamu paham mengapa sebagian penggunamu terdengar begitu emosional tentang aplikasi yang menurutmu biasa saja.') },
      { id: 'surat', title: 'Kalimat apa yang ingin kamu terima?', body:
        p('Bayangkan kamu boleh menulis ulang pengumuman mereka. Tulis tiga kalimat yang seharusnya sampai kepadamu waktu itu. Biasanya yang muncul sangat sederhana: kapan persisnya, bagaimana mengambil barangku, dan sedikit pengakuan bahwa ini berarti bagi orang.') +
        vs('Dua pengumuman untuk kabar yang sama', 'Yang sering diterima', 'Yang ingin diterima',
          ['“Perjalanan baru yang seru”', '“Kami akan tutup”'],
          ['“Dalam waktu dekat”', '“31 Agustus pukul 18.00”'],
          ['“Data dikelola sesuai kebijakan”', '“Data dihapus 14 September”'],
          ['“Terima kasih atas dukungannya”', '“Unduh fotomu di sini”']) +
        p('Kolom kiri tidak ditulis oleh orang jahat. Ia ditulis oleh orang yang gugup dan ingin terdengar positif. Kamu pun bisa menulis seperti itu ketika giliranmu tiba, kecuali kamu menyimpan kolom kanan di dekatmu.') },
      { id: 'cermin', title: 'Sekarang balik cerminnya', body:
        p('Pikirkan sesuatu yang kamu rawat. Kalau ia berhenti bulan depan, apakah penggunamu akan mengalami hal yang sama seperti kamu dulu?') +
        ul(b('Mereka bisa mengambil datanya sendiri hari ini.') + ' Kamu sudah lebih baik daripada banyak layanan besar.',
          b('Mereka harus meminta kepadamu.') + ' Tulis caranya di tempat yang terlihat, sebelum ada yang panik.',
          b('Tidak ada cara sama sekali.') + ' Kamu menemukan perbaikan yang berguna sekalipun tidak ada rencana menutup.',
          b('Kamu tidak tahu.') + ' Coba keluarkan datamu sendiri dari buatanmu. Hasilnya sering mengejutkan.') },
      { id: 'langkah', title: 'Satu langkah', body:
        fig('Dari kenangan ke standar', 'Satu kejadian yang mengecewakan cukup untuk menghasilkan satu janji.',
          row(node('Kenangan', 'Fotoku hilang tanpa kabar'), arr(), node('Janji', 'Penggunaku diberi tahu 60 hari sebelumnya', true), arr(), node('Bukti', 'Tertulis di halaman bantuan'))) +
        p('Tulis satu janji yang lahir dari pengalamanmu, dalam bentuk yang bisa diperiksa orang lain. Simpan di catatan proyek atau halaman bantuan.',
          'Lalu lakukan satu hal untuk dirimu sebagai pengguna. Pilih satu layanan yang menyimpan sesuatu yang kamu sayangi, cari menu unduh datanya, dan coba malam ini. Lebih baik menemukan bahwa tombolnya tidak ada ketika layanannya masih hidup, sehingga kamu masih punya waktu untuk memindahkan isinya pelan-pelan.') },
    ],
  },
];
