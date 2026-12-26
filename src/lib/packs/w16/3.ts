import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, hub, screens, dots, iceberg, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w16-13-memori-layar-baterai',
    title: 'Tiga Batas di Saku: Memori, Layar, dan Baterai',
    excerpt: 'Sinyal bagus pun belum menjamin aplikasimu bisa dipakai. HP sederhana punya tiga batas lain, dan pemakainya sering sudah belajar menghindarinya diam-diam.',
    tags: ['Perangkat', 'Pengguna'],
    lead: 'Teknisi AC itu menekan tombol kembali sebelum menekan Selesai, setiap kali, tanpa berpikir. Ia mengira begitulah cara kerja aplikasinya.',
    sections: [
      { id: 'telepon', title: 'Pertanyaan yang salah menghasilkan jawaban “lancar”', body:
        p('Andaikan kamu menelepon seorang teknisi yang memakai aplikasi laporan servis buatan timmu. Kamu bertanya, “Aplikasinya lancar, Pak?” Jawabannya “lancar”. Kamu hampir menutup telepon, lalu ia menambahkan kata “cuma”.',
          'Cuma, sehabis memotret unit AC, kadang aplikasinya balik ke halaman depan dan fotonya hilang. Cuma, tombol Selesai tertutup papan ketik. Cuma, setelah pukul tiga aplikasinya ia matikan supaya HP masih bisa dipakai menelepon pelanggan.',
          'Tiga masalah dalam satu tarikan napas, dan semuanya disampaikan sebagai tips. Orang ini tidak sedang mengeluh. Ia sedang mengajarimu cara memakai aplikasimu sendiri.') +
        table(['Yang ia lakukan', 'Batas yang ia hadapi'],
          ['Memotret ulang', 'Memori'],
          ['Menekan kembali sebelum Selesai', 'Layar'],
          ['Mematikan aplikasi pukul tiga', 'Baterai']) },
      { id: 'memori', title: 'Memori: rumah yang kamarnya sedikit', body:
        p('Semua aplikasi yang terbuka berbagi memori. Kamera termasuk tamu yang rakus. Ketika kamera dibuka di HP dengan memori kecil, sistem mencari ruang, dan aplikasi yang sedang tidak terlihat menjadi calon pertama untuk ditutup.',
          'Begitu teknisi selesai memotret dan kembali, sistem menyalakan ulang aplikasimu. Kalau isian dan foto hanya hidup di memori, semuanya mulai dari nol. Tidak ada pesan galat, karena dari sudut pandang sistem tidak ada yang rusak.',
          'Yang bisa kamu lakukan: simpan isian sedikit demi sedikit ke penyimpanan perangkat, dan kecilkan gambar sebelum ditampilkan. Dengan begitu aplikasimu lebih jarang ditutup, dan lebih tenang kalau tetap ditutup.') +
        p('Pada HP dengan memori lega, kejadian ini bisa tidak pernah muncul. Itu sebabnya kalimat “di HP-ku aman” sering jujur sekaligus tidak menolong.') },
      { id: 'layar', title: 'Layar: ruang yang direbut papan ketik', body:
        p('Di monitor, formulirmu tampil utuh. Di HP kecil, papan ketik bisa mengambil hampir separuh tinggi layar. Tombol yang menempel di bawah lenyap di belakangnya. Sebagian orang juga memperbesar huruf sistem, sehingga judul yang tadinya satu baris menjadi tiga.') +
        screens('Formulir servis di tiga keadaan', 'Rancangan yang sama. Hanya yang pertama biasa terlihat saat rapat.',
          { name: 'Di gambar rancangan', state: 'ok', text: 'Semua terlihat', button: 'Selesai' },
          { name: 'Papan ketik terbuka', state: 'empty', text: 'Tombolnya di balik papan ketik' },
          { name: 'Huruf diperbesar', state: 'error', text: 'Label terpotong, isian terdorong' }) +
        p('Aturan sederhananya: layar yang berisi isian harus bisa digulir sampai ujung ketika papan ketik terbuka, dan tindakan utamanya harus tetap terjangkau.') },
      { id: 'baterai', title: 'Baterai: anggaran untuk satu hari kerja', body:
        p('Bagi teknisi, baterai adalah jatah sampai pulang. Colokan ada di rumah pelanggan, dan meminjamnya terasa sungkan. Aplikasi yang meminta lokasi terus-menerus, menyalakan layar tanpa henti, atau bertanya ke server setiap beberapa detik mengambil jatah itu tanpa izin.',
          'Saat jatahnya menipis, orang memilih. Telepon ke pelanggan hampir pasti menang melawan aplikasimu. Maka tanyakan untuk setiap pekerjaan di belakang layar: siapa yang membutuhkannya, dan seberapa sering? Status kunjungan barangkali cukup dikirim saat tiba dan saat selesai.') +
        p('Layar yang terang juga memakan banyak daya, dan teknisi di atap rumah terpaksa menaikkan kecerahannya. Setiap langkah yang tidak perlu berarti layar menyala lebih lama. Memangkas tiga ketukan dari alur laporan bisa ikut menghemat baterai, tanpa kamu menyentuh satu pun pengaturan daya.') },
      { id: 'terhubung', title: 'Ketiganya saling menarik', body:
        p('Batas ini jarang datang sendirian. Foto yang hilang karena memori harus diulang, dan memotret ulang menguras baterai. HP yang dayanya menipis sering masuk mode hemat, yang membatasi pekerjaan di belakang layar, sehingga laporan tertunda terkirim. Laporan yang tertunda membuat admin menelepon, dan telepon itu memakan baterai yang tersisa.',
          'Karena saling menarik, satu perbaikan bisa menolong lebih dari satu tempat. Menyimpan foto begitu diambil menghemat pekerjaan ulang, daya, dan rasa malu di depan pelanggan.') },
      { id: 'mulai', title: 'Dari mana memulai', body:
        p('Ganti pertanyaan “lancar atau tidak” dengan “apa yang biasanya Bapak lakukan supaya aplikasinya tetap jalan?” Lalu diam dan catat. Jawabannya memuat daftar batas yang sudah lama dihafal orang.',
          'Dahulukan yang menghilangkan pekerjaan pemakai, seperti foto dan isian. Berikutnya yang menghalangi tindakan utama, seperti tombol tertutup. Penghematan baterai menyusul, kecuali aplikasimu memang dipakai seharian penuh. Untuk aplikasi yang dibuka dua menit seminggu, urusan baterai mungkin tidak pernah terasa, dan waktumu lebih baik dipakai di tempat lain.') +
        p('Setelah tahu daftarnya, coba sendiri setiap akalan yang disebutkan. Tekan kembali sebelum Selesai, potret dua kali, matikan pukul tiga. Rasa kesal pada percobaan kelima akan memberi urutan prioritas yang tidak bisa dihasilkan oleh diskusi di meja rapat.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w16-14-saya-ulang-lagi-saja',
    title: 'Saat Pengguna Bilang, “Nggak Apa-Apa, Saya Ulang Saja”',
    excerpt: 'Diucapkan ringan, terdengar sopan, dan mudah dilewatkan. Kenali kalimat yang menyembunyikan bug lama, lalu gunakan sepuluh menit pertamamu dengan baik.',
    tags: ['Pengguna', 'Bug'],
    lead: 'Kamu datang ke posyandu untuk membahas fitur baru. Di sela obrolan, seorang kader menyebut data timbangan yang suka hilang, dengan nada orang bercerita tentang cuaca.',
    sections: [
      { id: 'momen', title: 'Kalimat yang lewat begitu saja', body:
        p('Percakapannya santai. Tidak ada yang meminta tolong, dan tidak ada tanda seru.') +
        chat('Obrolan di sela penimbangan balita', 'Bagian terpenting datang di baris terakhir, setelah kamu bertanya sejak kapan.',
          { who: 'Kader', text: 'Kalau ada telepon masuk, isiannya kosong lagi. Saya ulang saja, nggak apa-apa.' },
          { who: 'Kamu', text: 'Sejak kapan begitu, Bu?', me: true },
          { who: 'Kader', text: 'Oh, dari dulu.' }) +
        p('Malamnya kamu mencari “isian hilang”, “kosong”, dan “telepon” di daftar laporan bug. Tidak ada hasil. Aplikasi itu sudah lama dipakai banyak kader, dan daftarnya bersih.') },
      { id: 'terjadi', title: 'Yang sedang kamu dengar', body:
        p('“Nggak apa-apa” di sini berarti masalahnya sudah dianggarkan. Kader itu tahu bahwa sesekali ia harus mengetik ulang berat, tinggi, dan nama anak. Ia sudah memasukkan pekerjaan tambahan itu ke dalam hitungan paginya.',
          'Kesantunan ikut berperan. Kamu tamu, kamu tampak bersemangat dengan fitur baru, dan mengeluh terasa tidak enak. Jadi masalahnya dibungkus sebagai cerita ringan. Kalau kamu membalas “oh begitu” lalu kembali ke agenda, ia akan menyimpulkan bahwa memang begitulah seharusnya.') +
        p('Ada akibat yang lebih jauh dari sekadar waktu terbuang. Berat anak yang diketik ulang dari ingatan bisa bergeser beberapa ons. Kader yang antreannya panjang mungkin memilih mengisi nanti, lalu lupa siapa yang tadi menangis paling keras. Kalimat ringan itu menutupi risiko terhadap mutu data yang dipakai orang lain untuk mengambil keputusan.') },
      { id: 'tanda', title: 'Kata-kata yang patut membuatmu berhenti', body:
        ul(b('“Biasanya saya…”') + ' lalu diikuti langkah yang tidak pernah kamu rancang.',
          b('“Asal jangan…”') + ' misalnya asal jangan ada telepon masuk, asal jangan terlalu cepat.',
          b('“Kadang-kadang saja.”') + ' Tanyakan berapa kali pagi ini. Jawabannya bisa mengejutkan kalian berdua.',
          b('“Sudah hafal, kok.”') + ' Yang dihafal biasanya sebuah lubang.') +
        p('Perhatikan juga tangannya. Kalau ia mencatat berat anak di kertas sebelum mengetik, kertas itu bekerja sebagai cadangan. Orang membuat cadangan karena pernah kehilangan.') +
        p('Tidak perlu menyela di tengah kalimat. Tulis kata-katanya apa adanya, tunggu jeda, lalu kembali ke sana: “Tadi Ibu bilang asal jangan ada telepon. Itu bagaimana ceritanya?” Mengulang kata mereka sendiri memberi tanda bahwa cerita kecil itu memang kamu dengar.') },
      { id: 'sepuluh', title: 'Sepuluh menit di tempat', body:
        p('Kamu sedang berada di lokasi yang tepat, bersama orang yang tepat. Itu lebih berharga daripada agenda semula, jadi pinjam sepuluh menit.') +
        story('Dari obrolan ke laporan', 'Waktunya contoh. Pakai data karangan, jangan data anak sungguhan.',
          { at: 'Menit 0–2', title: 'Minta diperagakan', text: '“Boleh saya lihat waktu kejadiannya?” Biarkan ia yang memegang HP.' },
          { at: 'Menit 2–5', title: 'Pancing pemicunya', text: 'Telepon HP itu saat formulir terisi separuh. Angkat, tutup, kembali.' },
          { at: 'Menit 5–7', title: 'Catat keadaannya', text: 'Jenis HP, versi sistem, versi aplikasi, dan isian yang hilang.' },
          { at: 'Menit 7–9', title: 'Tanya biayanya', text: '“Kalau hilang, berapa lama mengulangnya? Kalau antrean panjang bagaimana?”', tag: 'dampak' },
          { at: 'Menit 10', title: 'Akui', text: 'Katakan dengan jelas bahwa ini kesalahan aplikasi.', mood: 'up' }) +
        p('Kalau pancinganmu gagal memunculkan masalah, jangan menyimpulkan bahwa ceritanya keliru. Memori HP saat itu mungkin sedang lega. Catat keadaannya dan coba lagi di meja dengan cara yang lebih terkendali.') },
      { id: 'akui', title: 'Kenapa pengakuan perlu diucapkan', body:
        p('Selama kader itu mengira isian yang hilang adalah kesalahannya, ia tidak akan pernah melapor. Satu kalimat darimu mengubah kedudukan masalahnya:') +
        quote('“Bu, yang tadi itu kesalahan di aplikasinya, Ibu sudah benar memakainya. Saya catat sekarang. Kalau ada lagi yang harus Ibu ulang-ulang, kabari saya ya, walaupun kelihatannya sepele.”') +
        p('Jangan menjanjikan tanggal kalau kamu belum tahu penyebabnya. Janjikan kabar. Lalu tepati, termasuk ketika kabarnya hanya “masih kami cari”.') },
      { id: 'sesudah', title: 'Setelah kembali ke meja', body:
        p('Tulis laporan bug atas nama kejadian itu, lengkap dengan kalimat aslinya. Kemudian tanyakan hal yang sama kepada dua kader dari tempat lain, tanpa mengarahkan: “Apa yang biasanya Ibu lakukan kalau ada telepon masuk saat mengisi?”',
          'Tidak semua gumaman seperti ini layak menghentikan pekerjaan lain. Kalau hanya satu HP yang mengalaminya dan yang hilang satu angka, antrekan seperti biasa. Kalau tiga orang dari tiga tempat menceritakan ritual yang sama, kamu baru saja menemukan masalah lama yang umurnya setara dengan aplikasinya.') +
        p('Periksa juga kenapa masalah ini tidak pernah sampai. Barangkali tidak ada tombol lapor, atau tombolnya membuka formulir panjang yang meminta alamat surel. Barangkali ada yang pernah bercerita kepada pendamping lapangan, dan ceritanya berhenti di sana. Memperbaiki jalur itu akan menolongmu menemukan sepuluh gumaman berikutnya tanpa harus datang ke posyandu setiap kali.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w16-15-aplikasi-bisa-ditutup-kapan-saja',
    title: 'Aplikasimu Bisa Ditutup Kapan Saja, Tanpa Pamit',
    excerpt: 'Di HP, sistem berhak menghentikan aplikasi yang sedang di belakang. Pahami kontraknya, lalu rancang supaya pengguna kembali ke layar dan isian yang sama.',
    tags: ['Mobile', 'Penyimpanan'],
    lead: 'Pelamar kerja itu hanya pindah sebentar untuk menyalin nomor ijazah dari galeri. Ketika kembali, sembilan isian yang sudah ia lengkapi menyambutnya dalam keadaan kosong.',
    sections: [
      { id: 'kontrak', title: 'Kontrak yang jarang dibaca', body:
        p('Di laptop, program yang kamu buka umumnya tetap hidup sampai kamu menutupnya. Kebiasaan itu terbawa ketika kita membuat aplikasi HP, padahal aturannya lain.',
          'Sistem operasi HP mengelola memori yang terbatas atas nama pengguna. Aplikasi yang sedang dilihat dilindungi. Aplikasi yang berada di belakang boleh dihentikan kapan saja bila ruang dibutuhkan, dan kodemu sering tidak mendapat kesempatan berpamitan. Kamera, peta, atau panggilan telepon sudah cukup untuk memicunya.',
          'Dari situ lahir prinsipnya: ' + b('anggap setiap kali aplikasi ditinggalkan sebagai kemungkinan terakhir untuk menyimpan.') + ' Halaman web di HP pun terkena. Tab yang lama ditinggal bisa dibuang, lalu dimuat ulang ketika dibuka lagi.') },
      { id: 'ilusi', title: 'Yang diharapkan pengguna', body:
        p('Pelamar tadi tidak pernah merasa menutup aplikasi. Baginya, formulir itu masih terbuka di sana, sama seperti buku yang ditaruh telungkup di meja. Tugasmu adalah menjaga kesan tersebut, walaupun di baliknya prosesnya sudah mati dan dinyalakan kembali.') +
        vs('Sudut pandang yang berbeda', 'Yang terjadi', 'Yang harus terasa',
          ['Proses dihentikan sistem', 'Aplikasi menunggu di belakang'],
          ['Aplikasi dinyalakan dari awal', 'Kembali ke formulir yang sama'],
          ['Memori kosong', 'Sembilan isian masih ada'],
          ['Posisi gulir hilang', 'Layar berhenti di isian kesepuluh']) +
        p('Ukuran keberhasilannya sederhana: pelamar itu tidak pernah tahu. Ia menyalin nomor ijazah, kembali, dan melanjutkan mengetik. Kerja yang baik di bagian ini tidak akan dipuji siapa pun, karena tidak ada kejadian yang bisa diceritakan.') },
      { id: 'laci', title: 'Tiga tempat menyimpan, tiga umur', body:
        p('Kesalahan umum adalah memakai satu tempat untuk semua hal. Pilih berdasarkan seberapa lama data itu harus bertahan.') +
        table(['Tempat', 'Bertahan sampai', 'Cocok untuk'],
          ['Memori biasa', 'Proses berhenti', 'Hasil hitung yang mudah dibuat ulang'],
          ['Keadaan layar yang dititipkan ke sistem', 'Layar ditutup dengan sengaja oleh pengguna', 'Tab aktif, posisi gulir, isian pendek'],
          ['Penyimpanan perangkat', 'Dihapus aplikasi atau pengguna', 'Draf, foto, antrean kiriman']) +
        p('Di Android, baris kedua dikenal sebagai ' + c('SavedStateHandle') + ' atau ' + c('onSaveInstanceState') + '. Ia dibuat untuk data kecil dan ikut hilang ketika pengguna menggeser aplikasi dari daftar aplikasi terakhir. Draf lamaran sebaiknya masuk baris ketiga, sebab orang bisa melanjutkannya besok.',
          'Simpanlah saat isian berubah, dengan jeda singkat supaya tidak menulis pada setiap huruf. Menunggu peristiwa “aplikasi akan ditutup” berisiko, karena peristiwa itu tidak dijamin datang.') +
        p('Foto dan berkas perlu perhatian tersendiri. Ketika kamera dibuka dari aplikasimu, hasilnya bisa datang setelah prosesmu dinyalakan ulang. Tentukan lokasi berkasnya sebelum kamera dibuka, simpan lokasi itu, lalu periksa kembali saat aplikasi hidup lagi. Dengan begitu foto ijazah tetap ditemukan pemiliknya.') },
      { id: 'dapur', title: 'Kertas pesanan di dapur', body:
        p('Pelayan rumah makan yang hafal pesanan tampak mengesankan sampai seseorang menyenggol lengannya di tengah jalan. Karena itu banyak dapur memakai kertas. Pesanan ditulis di meja pelanggan, saat pelanggan masih bicara.',
          'Kertas itu membuat pelayannya boleh diganggu. Ia bisa membantu orang lain, menjawab telepon, bahkan bertukar giliran, dan pesanan meja tujuh tetap utuh. Penyimpanan perangkat memberi aplikasimu kebebasan yang sama. Tujuannya membuat gangguan menjadi murah, karena mencegah gangguan memang mustahil.') +
        p('Perhatikan juga kapan kertas itu ditulis. Pelayan tidak menunggu sampai semua orang selesai memesan, lalu mengingat-ingat sambil berjalan. Ia mencatat setiap hidangan begitu disebut. Draf yang baik bekerja dengan irama yang sama: sedikit, sering, dan dekat dengan saat isiannya diketik.') },
      { id: 'batas', title: 'Yang jangan ikut disimpan', body:
        p('Mengingat semuanya juga bisa salah. Pertimbangkan hal-hal ini:') +
        ul(b('Rahasia.') + ' Kata sandi, kode sekali pakai, dan nomor kartu tidak boleh tersimpan sebagai draf biasa.',
          b('HP yang dipakai bergantian.') + ' Draf berisi data pribadi perlu terikat pada akun dan dihapus saat keluar.',
          b('Draf yang sudah basi.') + ' Lowongannya mungkin sudah tutup. Tampilkan kapan draf dibuat dan sediakan pilihan memulai baru.',
          b('Tindakan yang sudah terkirim.') + ' Setelah lamaran masuk, bersihkan drafnya. Kalau tidak, orang bisa mengirimnya dua kali.') +
        p('Untuk formulir satu isian, misalnya kotak pencarian, kehilangan isi nyaris tidak terasa. Jangan membangun mesin draf untuk itu.') },
      { id: 'ukur', title: 'Kalimat untuk menguji rancanganmu', body:
        p('Pada setiap layar yang meminta isian, selesaikan kalimat berikut: “Kalau aplikasi berhenti tepat sekarang, pengguna kehilangan ___.” Jawaban “paling banyak satu kata terakhir” sudah baik. Jawaban “semua yang ia ketik sejak membuka layar” berarti kamu sedang menitipkan pekerjaan orang pada memori yang tidak pernah menjanjikan apa-apa.') +
        p('Kerjakan kalimat itu bersama orang yang merancang tampilannya. Sebagian jawabannya menyangkut kode, sebagian lagi menyangkut kata-kata di layar, misalnya cara memberi tahu pelamar bahwa drafnya masih ada.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w16-16-kalau-mengganggu-pasti-lapor',
    title: 'Mitos: Kalau Mengganggu, Pengguna Pasti Lapor',
    excerpt: 'Kotak laporan yang kosong terasa seperti kabar baik. Sering kali itu tanda orang sudah belajar menghindari masalahnya, atau diam-diam pergi.',
    tags: ['Pengguna', 'Kualitas'],
    lead: 'Tidak ada laporan sebulan penuh. Kamu bisa merayakannya, atau pergi ke gerbang pabrik pukul enam pagi dan melihat kenapa semua orang absen dua kali.',
    sections: [
      { id: 'terasa', title: 'Diam yang terdengar seperti pujian', body:
        p('Keyakinan ini punya logika. Kalau keran di rumahmu bocor, kamu memanggil tukang. Maka kalau aplikasi absensi karyawan bermasalah, karyawannya tentu akan bicara. Tidak ada yang bicara, jadi semuanya baik.',
          'Daftar laporan yang kosong juga menyenangkan dilihat. Ia rapi, bisa dipamerkan di rapat, dan tidak meminta apa-apa darimu. Jarang ada orang yang mencurigai kabar baik.') },
      { id: 'jalan', title: 'Lubang yang menjadi bagian dari jalan', body:
        p('Orang yang memakai aplikasi setiap hari menyesuaikan diri dengan cepat. Hari pertama, tombol absen yang tidak bereaksi membuat jengkel. Hari ketiga, mereka tahu harus menekannya dua kali. Bulan berikutnya, menekan dua kali menjadi cara absen, dan karyawan baru diajari begitu oleh seniornya.',
          'Pada tahap itu tidak ada lagi yang bisa dilaporkan. Di kepala mereka, aplikasinya bekerja.') +
        iceberg('Satu laporan dan yang tidak sampai', 'Setiap baris di bawah air punya alasan yang masuk akal.', 'Satu orang mengirim keluhan',
          'Yang tidak tahu harus melapor ke mana', 'Yang mengira dirinya salah tekan', 'Yang pernah melapor dan tidak dibalas', 'Yang takut dianggap mencari alasan terlambat', 'Yang sudah hafal cara mengakalinya') +
        p('Yang lebih rumit, akalan itu bisa ikut membentuk aturan. Bagian personalia mungkin sudah terbiasa menghapus absen ganda setiap akhir bulan. Kini ada dua kelompok orang yang bekerja tambahan karena satu tombol, dan keduanya menganggap itu bagian dari tugas.') },
      { id: 'harga', title: 'Harga melapor dari sisi pengguna', body:
        p('Coba lihat pekerjaannya. Pelapor harus menemukan formulir, menjelaskan kejadian dengan istilah yang tidak ia kuasai, menjawab pertanyaan susulan, lalu menunggu. Mengakalinya hanya butuh satu ketukan tambahan. Pada hampir semua pagi, mengakali lebih murah.') +
        dots('Kemungkinan orang melapor', 'Titik ini gambaran untuk membandingkan, tanpa pengukuran.',
          ['Gaji salah hitung', 5, 'Rugi besar, tidak bisa diakali'],
          ['Tidak bisa masuk sama sekali', 4, 'Pekerjaan berhenti'],
          ['Harus absen dua kali', 1, 'Sebal sebentar, lalu hafal'],
          ['Tulisan sulit dibaca', 1, 'Dikira matanya yang bermasalah']) +
        p('Akibatnya, kotak laporanmu condong ke satu jenis masalah: yang parah dan tidak punya jalan memutar. Gangguan kecil yang dialami semua orang setiap hari justru tidak terwakili. Kalau dijumlahkan, waktu yang dimakannya bisa lebih besar daripada satu kejadian heboh.') },
      { id: 'ganti', title: 'Pengganti yang lebih aman', body:
        p('Pakai keyakinan ini: ' + b('tidak ada laporan berarti belum ada informasi.') + ' Kemudian carilah informasinya lewat jalur yang tidak membebani pengguna.') +
        ol(b('Jejak perilaku.') + ' Dua absen dari orang yang sama dalam beberapa detik, formulir yang dibuka lalu ditinggalkan, atau halaman yang dimuat ulang berturut-turut.',
          b('Pertanyaan terbuka.') + ' “Tunjukkan bagaimana Ibu absen pagi ini” lebih banyak menghasilkan daripada “ada masalah?”',
          b('Orang yang mengajari orang baru.') + ' Nasihat senior kepada karyawan baru adalah daftar bug lisan.',
          b('Jalur lapor yang murah.') + ' Satu tombol yang menyertakan nama layar dan versi aplikasi, ditambah balasan yang benar-benar datang.') +
        p('Jejak perilaku bisa punya banyak arti. Dua absen beruntun mungkin juga dua orang yang memakai satu HP. Gunakan jejak untuk memilih tempat bertanya, lalu biarkan orangnya menjelaskan.') },
      { id: 'kapan-benar', title: 'Kapan diam memang kabar baik', body:
        p('Diam bisa dipercaya bila beberapa syarat terpenuhi: pemakainya tahu ke mana harus bicara, laporan lama mereka pernah dibalas, dan masalahnya mahal kalau dibiarkan. Tim kecil yang duduk satu ruangan dengan pemakainya sering berada dalam keadaan itu. Begitu ada yang aneh, seseorang akan menoleh dan berseru.',
          'Untuk pengguna yang bisa pindah ke aplikasi lain, diam mempunyai arti ketiga. Mereka tidak mengakali dan tidak melapor. Mereka pergi. Karena itu bacalah kotak laporan yang sepi bersama angka pemakaian. Laporan nol dengan pemakaian yang menurun layak membuatmu cemas.') },
      { id: 'coba', title: 'Satu percobaan kecil', body:
        p('Pilih fitur yang paling lama tidak punya laporan. Minta satu pemakai memperagakannya, dan hitung langkah yang tidak pernah kamu rancang: ketukan kedua, tangkapan layar jaga-jaga, jeda menunggu yang sudah menjadi kebiasaan. Kalau hitunganmu nol, kamu boleh menikmati diam itu dengan tenang.') +
        p('Sampaikan hasilnya kepada orang yang memperagakan, sekalipun perbaikannya baru bisa dikerjakan nanti. Karyawan yang melihat ceritanya berubah menjadi tindakan akan lebih mudah berbicara lagi. Kotak laporanmu mungkin menjadi lebih ramai setelah itu. Sambut keramaian tersebut sebagai tanda membaik, dan ingatkan atasanmu bahwa jumlah laporan yang naik bisa berarti orang mulai percaya.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w16-17-tiga-uji-hp-sederhana',
    title: 'Tiga Uji HP Sederhana untuk Formulir Terpentingmu',
    excerpt: 'Pindah aplikasi, perbesar huruf, lalu lihat pemakaian baterai. Tiga uji ini dikerjakan pada formulir laporan jalan rusak, lengkap dengan catatannya.',
    tags: ['Pengujian', 'Perangkat'],
    lead: 'Warga berdiri di tepi jalan berlubang, memotret, dan mengetik laporan dengan ibu jari. Mari periksa apakah formulirnya bertahan sampai tombol Kirim ditekan.',
    sections: [
      { id: 'siap', title: 'Yang perlu disiapkan', body:
        p('Pilih satu formulir yang paling merugikan kalau gagal. Contoh di sini formulir pengaduan jalan rusak: foto, lokasi, uraian, nomor telepon, dan tombol Kirim. Siapkan HP sungguhan. Semakin sederhana, semakin baik, dan versi aplikasinya harus sama dengan yang dipakai warga.',
          'Kerjakan ketiganya berurutan. Dua uji pertama butuh beberapa menit. Yang ketiga memerlukan satu jam, tetapi sebagian besar bisa kamu lewati sambil mengerjakan hal lain.') },
      { id: 'memori', title: 'Uji pertama: tinggalkan, lalu kembali', body:
        ol('Isi formulir sampai separuh, termasuk uraian yang agak panjang.',
          'Ambil foto lewat tombol kamera di formulir. Setelah itu buka peta, geser-geser sebentar, lalu buka dua aplikasi lain.',
          'Kembali ke formulir lewat daftar aplikasi terakhir.',
          'Periksa empat hal: layarnya sama, uraiannya ada, fotonya ada, dan lokasinya tidak berubah.') +
        p('HP yang memorinya lega mungkin tidak menutup apa pun, sehingga hasilnya terlihat bagus. Di Android, kamu bisa memintanya dengan sengaja saat aplikasi sedang di belakang. Sambungkan HP ke laptop dan jalankan ' + c('adb shell am kill nama.paket.aplikasi') + ', lalu kembali lewat daftar aplikasi terakhir.',
          'Jangan memakai tombol paksa berhenti untuk uji ini. Tombol itu meniru keadaan yang berbeda, karena sistem menganggap pengguna memang ingin mengakhiri aplikasinya.') +
        p('Kalau fotonya hilang tetapi uraiannya selamat, catat perbedaan itu. Ia menunjukkan bahwa sebagian data sudah disimpan dengan benar, dan orang yang memperbaiki tinggal mengikuti pola yang sama.') },
      { id: 'layar', title: 'Uji kedua: perbesar huruf, buka papan ketik', body:
        ol('Masuk ke setelan tampilan HP dan naikkan ukuran huruf mendekati yang terbesar.',
          'Buka formulir dari awal. Cari label yang terpotong dan tombol yang tulisannya hilang.',
          'Ketuk isian uraian sampai papan ketik muncul.',
          'Tanpa menutup papan ketik, coba gulir ke tombol Kirim. Bisa dijangkau?') +
        p('Perhatikan juga isian yang sedang diketik. Kadang tombolnya aman, tetapi kolomnya sendiri tertutup, sehingga orang mengetik tanpa melihat. Ulangi untuk isian paling bawah, sebab di sanalah masalah ini biasanya muncul.') +
        p('Setelah selesai, kembalikan ukuran huruf ke semula, atau lebih baik biarkan selama sehari. Banyak orang memakai huruf besar setiap hari, dan kamu akan menemukan layar-layar lain yang ikut berantakan tanpa sengaja mencarinya.') },
      { id: 'baterai', title: 'Uji ketiga: satu jam pemakaian wajar', body:
        p('Isi baterai sampai cukup, cabut kabelnya, lalu pakai aplikasi seperti warga atau petugas memakainya: buka, lapor, tutup, buka lagi. Setelah satu jam, buka setelan baterai dan lihat pemakaian per aplikasi. Cari dua hal, yaitu porsi aplikasimu dibanding layar dan aplikasi lain, serta waktu aktif di belakang layar.',
          'Untuk formulir pengaduan, aktivitas di belakang layar seharusnya nyaris tidak ada setelah laporan terkirim. Kalau tercatat puluhan menit, periksa apakah pencarian lokasi lupa dihentikan. Angka per aplikasi di setelan adalah perkiraan, jadi pakai sebagai petunjuk arah.') },
      { id: 'catatan', title: 'Contoh catatan yang jadi', body:
        table(['Uji', 'Hasil contoh', 'Akibat bagi warga'],
          ['Memori', 'Uraian ada, foto hilang', 'Harus memotret lagi di tepi jalan'],
          ['Layar', 'Tombol Kirim tertutup papan ketik', 'Bingung, mungkin mengira sudah terkirim'],
          ['Baterai', 'Lokasi aktif 48 menit di belakang', 'HP cepat habis, aplikasi dihapus']) +
        p('Ketiganya gagal, dan godaannya adalah mengerjakan semuanya. Pilih satu. Foto yang hilang memaksa orang mengulang di tempat berbahaya, sehingga ia layak didahulukan. Tombol yang tertutup menyusul karena perbaikannya mungkin singkat. Lokasi masuk antrean dengan catatan yang jelas.') +
        checks('Salin ke tiketmu',
          'Isian dan foto utuh setelah pindah ke kamera dan peta',
          'Isian utuh setelah proses dihentikan saat di belakang',
          'Tidak ada label terpotong pada huruf besar',
          'Tombol utama terjangkau saat papan ketik terbuka',
          'Isian yang sedang diketik selalu terlihat',
          'Tidak ada kerja di belakang layar setelah selesai',
          'Jenis HP dan versi aplikasi dicatat',
          'Satu kegagalan dipilih untuk diperbaiki dulu') },
      { id: 'batas', title: 'Seberapa sering dan sampai di mana', body:
        p('Ulangi dua uji pertama setiap kali formulirnya berubah. Uji baterai cukup setelah kamu menyentuh lokasi, sinkronisasi, atau pekerjaan berkala.',
          'Tiga uji ini tidak memeriksa pembaca layar, kontras warna, atau jaringan yang putus. Ia hanya menjawab satu pertanyaan: apakah formulir terpentingmu tahan dipakai di HP biasa oleh orang yang sedang berdiri? Kalau jawabannya ya, formulirmu sudah lebih siap untuk tepi jalan daripada kemarin.') +
        p('Kalau kamu bekerja bersama tim, gilir siapa yang memegang HP. Orang yang menulis formulirnya hafal jalan yang aman dan tanpa sadar menghindari bagian yang rapuh. Rekan yang belum pernah membukanya akan menekan hal-hal yang tidak kamu duga, persis seperti warga di tepi jalan.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w16-18-kebiasaan-aneh-demi-aplikasi',
    title: 'Kebiasaan Aneh yang Kamu Lakukan demi Sebuah Aplikasi',
    excerpt: 'Menyalin teks sebelum menekan kirim, memotret bukti transfer, membuka dua kali. Periksa ritualmu sendiri untuk memahami pengguna yang tidak melapor.',
    tags: ['Pengguna', 'Refleksi'],
    lead: 'Sebelum menekan Kirim pada pesan panjang, ibu jarimu otomatis memilih semua teks dan menyalinnya. Pernahkah kamu bertanya siapa yang mengajarimu begitu?',
    sections: [
      { id: 'ritual', title: 'Daftar ritualmu', body:
        p('Kita semua punya upacara kecil di depan layar. Memotret bukti transfer walaupun riwayatnya ada. Menunggu tiga detik sebelum mengetuk tombol tertentu. Membuka aplikasi dua kali karena yang pertama selalu kosong. Memutar HP supaya sebuah tombol muncul.',
          'Ambil kertas dan tulis tiga ritual yang kamu lakukan pada aplikasi buatan orang lain. Telusuri pemakaianmu sejak bangun pagi: pesan, kalender, bank, ojek, belanja. Kalau kamu merasa tidak punya satu pun, minta orang di sebelahmu memperhatikan. Ritual yang sudah matang tidak lagi terasa sebagai ritual.') },
      { id: 'asal', title: 'Dari mana asalnya?', body:
        p('Untuk setiap ritual, ingat kejadian pertama. Biasanya ada satu kehilangan: pesan panjang yang lenyap, transfer yang diperselisihkan, pesanan yang masuk dua kali.') +
        anatomy('Ritual dibongkar', 'Setiap bagian menyimpan informasi yang dicari pembuat aplikasinya.',
          ['Aku menyalin teksnya dulu', 'Tindakan tambahan yang tidak dirancang siapa pun.'],
          ['sebelum menekan Kirim', 'Tempat kepercayaan itu retak.'],
          ['karena pernah hilang semua.', 'Bug yang sebenarnya, tersimpan di ingatan pengguna.']) +
        p('Kalau kamu masih ingat kejadiannya, luka itu cukup dalam. Kalau sudah lupa, ada kemungkinan menarik: bug-nya mungkin telah lama diperbaiki, dan kamu tetap menjalankan ritualnya. Kepercayaan pulih jauh lebih lambat daripada kode.') },
      { id: 'lapor', title: 'Apakah kamu melaporkannya?', body:
        p('Jawab dengan jujur. Lalu tulis alasannya, karena alasan inilah inti latihannya.') +
        table(['Alasanmu diam', 'Yang bisa kamu pelajari untuk aplikasimu'],
          ['Malas mencari formulirnya', 'Jalur lapormu mungkin sama tersembunyinya'],
          ['Merasa tidak akan dibaca', 'Balasan kecil punya nilai besar'],
          ['Mengira HP-ku yang bermasalah', 'Pesan galatmu perlu mengaku lebih jelas'],
          ['Sudah ada cara mengakali', 'Pemakaimu pun sedang melakukannya'],
          ['Aku melapor', 'Ingat apa yang membuatmu mau repot']) +
        p('Kamu paham perangkat lunak, tahu cara menulis laporan bug yang baik, dan tetap diam. Bayangkan seorang nenek yang memakai aplikasi antrean rumah sakit buatanmu. Seberapa besar peluang ia akan melapor?') },
      { id: 'tahu', title: 'Menurutmu, apakah pembuatnya tahu?', body:
        p('Pilih satu ritual dan bayangkan tim di baliknya. Mungkin mereka tahu dan sedang menimbang prioritas. Mungkin mereka melihat angka janggal, seperti banyaknya tangkapan layar atau pembukaan berulang, tanpa mengerti artinya. Mungkin mereka sama sekali tidak tahu, dan di rapat mereka bangga karena tidak ada keluhan.',
          'Kalau kamu condong ke kemungkinan pertama, pikirkan kenapa mereka tidak memberitahumu. Kalau condong ke yang ketiga, kamu baru saja menggambarkan posisi yang barangkali sedang kamu tempati terhadap penggunamu sendiri.') +
        p('Ada cara halus untuk memeriksanya. Buka catatan rilis aplikasi itu dan cari kata yang berkaitan dengan ritualmu, seperti “draf” atau “riwayat”. Kalau pernah disebut, seseorang di sana barangkali sudah mendengar cerita yang mirip dengan ceritamu.') },
      { id: 'balik', title: 'Sekarang balikkan arahnya', body:
        p('Ritual apa yang mungkin dilakukan orang untuk aplikasi buatanmu? Tulis tebakanmu sebelum bertanya. Mulailah dari tempat yang pernah kehilangan data, tombol yang lambat menjawab, dan layar yang jarang disentuh sejak rilis pertama.') +
        hub('Tempat ritual biasanya tumbuh', 'Periksa bagian aplikasimu yang mirip salah satu dari empat ini.', 'Rasa ragu', 'pengguna tidak yakin',
          ['Kiriman', 'Sudah masuk atau belum?'],
          ['Isian panjang', 'Kalau hilang bagaimana?'],
          ['Uang', 'Buktinya mana?'],
          ['Tombol lambat', 'Tadi kena atau tidak?']) +
        p('Hampir semua ritual lahir dari keraguan. Kabar baiknya, sebagian bisa diredakan tanpa perombakan besar. Tanda “Draf tersimpan pukul 10.14” yang jujur bisa menghentikan kebiasaan menyalin teks.') +
        p('Ingat pula bahwa kepercayaan harus ditebus. Kalau kamu menulis “tersimpan” sebelum datanya benar-benar tersimpan, satu kejadian saja sudah cukup untuk melahirkan ritual baru yang lebih rumit dari sebelumnya.') },
      { id: 'langkah', title: 'Satu ritual, dua tindakan', body:
        p('Kerjakan dua hal kecil. Pertama, laporkan satu ritual dari daftarmu kepada pembuat aplikasinya, dengan susunan yang ingin kamu terima: apa yang kamu lakukan, sebelum langkah apa, dan karena kejadian apa. Rasakan sendiri seberapa repot prosesnya.',
          'Kedua, kirim pertanyaan ini kepada satu pemakai aplikasimu: “Ada nggak hal yang selalu kamu lakukan buat jaga-jaga waktu memakai aplikasi ini?” Kata “jaga-jaga” memberinya izin untuk bercerita tanpa merasa mengadu. Cocokkan jawabannya dengan tebakanmu. Selisih di antara keduanya menunjukkan seberapa jauh kamu dari meja, dapur, atau tepi jalan tempat aplikasimu hidup.') +
        p('Ulangi latihan ini beberapa bulan lagi. Ritual yang hilang dari daftarmu berarti seseorang di luar sana memperbaiki sesuatu dan berhasil meyakinkanmu. Cari tahu bagaimana mereka melakukannya, lalu tiru caranya.') },
    ],
  },
];
