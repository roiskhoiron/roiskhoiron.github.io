import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, screens, dots, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w16-01-lambat-di-tempat-sinyal-lemah',
    title: 'Di Mejamu Sekejap, di Tanjakan Tidak Pernah Muncul',
    excerpt: 'Daftar yang terbuka seketika di kantor bisa berputar tanpa akhir di lereng gunung. Begini cara memikirkan aplikasi untuk orang yang jauh dari Wi-Fi.',
    tags: ['Performa', 'Pengguna'],
    lead: 'Seorang kurir menyalin empat alamat ke punggung tangannya dengan pulpen, karena di tanjakan nanti aplikasi yang seharusnya menggantikan kertas tidak akan mau terbuka.',
    sections: [
      { id: 'dua-layar', title: 'Dua orang, satu daftar, dua kenyataan', body:
        p('Bayangkan kamu merawat aplikasi pengiriman paket. Pagi ini masuk pesan suara dari kurir di lereng, separuhnya suara angin: daftar paketnya berputar terus, alamatnya belum keluar juga. Kamu membuka daftar yang sama dari kantor. Dua puluh tiga paket muncul sebelum jarimu sempat lepas dari tetikus.',
          'Reaksi pertamamu mungkin mengira ada yang salah di HP kurir itu. Padahal kalian berdua melihat hal yang nyata. Aplikasinya memang cepat di tempatmu, dan memang lumpuh di tempatnya. Keduanya menjalankan kode yang sama di dunia yang berbeda.') +
        screens('Daftar paket pada pukul sembilan', 'Kode, akun, dan datanya sama. Yang berbeda hanya tempat berdirinya.',
          { name: 'Di kantor', state: 'ok', text: '23 paket siap diantar' },
          { name: 'Di tanjakan', state: 'loading', text: 'Memuat daftar…' },
          { name: 'Dua menit lagi', state: 'error', text: 'Gagal memuat', button: 'Coba lagi' })
        },
      { id: 'lemah', title: 'Sinyal lemah punya beberapa wajah', body:
        p('Kita sering membayangkan sinyal lemah sebagai unduhan yang pelan. Kenyataannya lebih berantakan, dan setiap bentuknya merusak aplikasi dengan cara sendiri.') +
        table(['Keadaannya', 'Yang dirasakan pengguna', 'Yang perlu dijaga'],
          ['Laju kecil', 'Isi datang sedikit demi sedikit', 'Ukuran data'],
          ['Jeda panjang', 'Setiap ketukan terasa macet dulu', 'Jumlah bolak-balik ke server'],
          ['Putus sebentar', 'Proses gagal di tengah jalan', 'Percobaan ulang'],
          ['Tersambung semu', 'Ikon sinyal ada, data tidak lewat', 'Batas waktu menunggu']) +
        p('Baris terakhir paling sering terlupa. Pada keadaan itu, HP melaporkan dirinya tersambung, sehingga pesan “Tidak ada internet” tidak pernah muncul. Aplikasi menunggu jawaban yang tidak datang, dan pengguna menunggu aplikasi.') },
      { id: 'berguna', title: 'Tentukan informasi pertama yang berguna', body:
        p('Kurir yang berdiri di pertigaan hanya butuh satu hal: alamat berikutnya. Nomor telepon penerima berguna sebentar lagi. Foto barang berguna ketika ia mencari paketnya di dalam tas. Riwayat pengiriman bulan lalu tidak berguna sama sekali di tempat itu.',
          'Aplikasi yang menunggu semuanya siap sebelum menggambar apa pun memperlakukan keempatnya sama penting. Akibatnya, bagian yang paling berat menentukan kapan bagian yang paling dibutuhkan boleh terlihat.',
          'Maka pertanyaan yang lebih tajam daripada “berapa lama halaman ini selesai dimuat” adalah ' + b('“berapa lama sampai pengguna bisa mulai bekerja”') + '. Dua angka itu bisa terpaut jauh. Halaman yang selesai dalam satu menit masih menolong kalau alamatnya sudah terbaca pada detik ketiga.') },
      { id: 'urutan', title: 'Empat perubahan yang biasanya paling terasa', body:
        ol(b('Dahulukan teks.') + ' Tampilkan alamat begitu datanya tiba, dengan ruang kosong untuk gambar yang menyusul. Ruang yang sudah disiapkan mencegah tulisan melompat saat gambar masuk.',
          b('Ambil di tempat yang sinyalnya baik.') + ' Kurir berangkat dari gudang yang punya Wi-Fi. Di sanalah daftar sehari penuh sebaiknya diunduh dan disimpan.',
          b('Tetap tampilkan yang lama.') + ' Daftar dari pukul tujuh jauh lebih berguna daripada layar kosong, asal jam pengambilannya tertulis.',
          b('Berhenti menunggu.') + ' Pasang batas waktu, lalu katakan apa yang terjadi dan sediakan tombol untuk mencoba lagi.') +
        p('Urutan ini sengaja dimulai dari yang murah. Mendahulukan teks kadang hanya soal memindahkan satu baris yang menunggu gambar. Menyimpan daftar di perangkat butuh pikiran lebih panjang, karena data yang disimpan bisa berubah di kantor setelah kurir berangkat.') },
      { id: 'harga', title: 'Harga yang tidak tampil di grafik server', body:
        p('Di sisi server, kejadian di tanjakan nyaris tidak meninggalkan bekas. Permintaan yang tidak pernah sampai tidak tercatat. Permintaan yang sampai dijawab dengan cepat, sehingga grafik waktu respons tampak sehat. Kelambatannya terjadi di perjalanan, di wilayah yang tidak dilihat siapa pun di kantor.',
          'Harganya dibayar di lapangan. Alamat disalin tangan, dan salinan bisa keliru satu angka. Paket yang alamatnya belum sempat tersalin ikut pulang. Penerima yang sudah menunggu di rumah mengira kurirnya malas. Semua itu muncul sebagai keluhan pengiriman, jauh dari meja orang yang menulis kodenya.') +
        p('Kalau kamu ingin melihatnya dari kantor, catat waktu di sisi perangkat: kapan layar dibuka dan kapan alamat pertama terbaca. Kirim catatan itu belakangan saat sinyal kembali. Dari sana kamu juga bisa menghitung layar yang dibuka lalu ditinggalkan sebelum isinya muncul, kejadian yang selama ini tidak punya jejak.') },
      { id: 'batas', title: 'Seberapa jauh kamu perlu melangkah', body:
        p('Tidak semua layar perlu bertahan di lereng gunung. Laporan bulanan untuk bagian keuangan boleh menunggu Wi-Fi. Pilih satu atau dua layar yang dibuka saat orang sedang berdiri dan bekerja, lalu rawat layar itu dengan serius.',
          'Kalau kamu belum tahu layar mana, tanyakan kepada pemakainya apa yang mereka siapkan sebelum berangkat. Orang yang memotret daftar, menyalin nomor, atau membuka halaman lebih dulu di tempat bersinyal sedang menunjukkan layar yang paling tidak bisa mereka tinggalkan.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w16-02-foto-yang-menjawab-pertanyaanmu',
    title: 'Kamu Bertanya Soal Aplikasi, yang Datang Foto Catatan',
    excerpt: 'Pengguna lapangan membalas pertanyaan teknismu dengan foto kertas lusuh. Kenali arti balasan itu dan apa yang layak dilakukan dalam sepuluh menit.',
    tags: ['Pengguna', 'Komunikasi'],
    lead: 'Kamu berharap mendapat tangkapan layar berisi pesan galat. Yang masuk ke HP-mu foto sobekan kardus dengan deretan angka dari pulpen yang hampir habis.',
    sections: [
      { id: 'momen', title: 'Balasan yang terasa tidak nyambung', body:
        p('Situasinya kira-kira begini. Kamu memegang aplikasi untuk petugas pencatat meteran air. Ada kabar bahwa daftar pelanggannya lama terbuka di perumahan ujung kota. Kamu bertanya dengan sopan, dan jawabannya membuatmu membaca dua kali.') +
        chat('Pertanyaan teknis, jawaban lapangan', 'Tidak ada kata “bug” di sini, tetapi laporannya sudah lengkap.',
          { who: 'Kamu', text: 'Kira-kira berapa detik sampai daftarnya muncul, Pak?', me: true },
          { who: 'Petugas', text: '[foto sobekan kardus berisi nomor meteran]' },
          { who: 'Petugas', text: 'Saya catat di pos satpam dulu, Mas. Di dalam sudah tidak bisa.' }) +
        p('Mudah sekali menganggapnya belum menjawab. Kamu minta angka detik, ia mengirim kardus. Lalu kamu menyiapkan pertanyaan yang sama dengan kalimat lebih sederhana. Tahan dulu.') },
      { id: 'arti', title: 'Apa yang sebenarnya ia sampaikan', body:
        p('Foto itu menjawab pertanyaan yang lebih penting daripada pertanyaanmu. Ia sudah berhenti menunggu. Baginya, jumlah detik tidak lagi relevan, sebab ia tidak pernah lagi membuka daftar di dalam perumahan.',
          'Kalimat pendeknya juga memuat petunjuk teknis. Ada tempat yang masih bisa, yaitu pos satpam. Ada tempat yang tidak bisa, yaitu di dalam. Ada kata “dulu”, tanda bahwa menyalin sudah menjadi langkah tetap sebelum bekerja. Kalau kamu hanya mengejar angka, ketiganya lewat begitu saja.') +
        p('Ada satu hal lagi yang mudah terlewat: ia repot-repot memotret. Orang yang sudah menyerah sepenuhnya akan menjawab “lama, Mas” lalu selesai. Petugas ini ingin kamu melihat keadaannya. Perlakukan foto itu sebagai undangan untuk bertanya lebih jauh, selagi ia masih mau bercerita.') },
      { id: 'tanda', title: 'Tanda serupa yang datang lebih awal', body:
        p('Sebelum foto kardus, biasanya ada isyarat kecil yang terlewat:') +
        ul('Pengguna meminta fitur cetak atau unduh, padahal pekerjaannya selalu di luar ruangan.',
          'Data masuk bergerombol pada sore hari, seolah semua orang bekerja serentak pada pukul empat.',
          'Ada yang bertanya apakah daftar bisa dikirim lewat pesan saja.',
          'Kesalahan ketik meningkat di satu wilayah, karena angkanya disalin dua kali.') +
        p('Tanda kedua bisa kamu periksa tanpa mengganggu siapa pun. Bandingkan jam pencatatan di lapangan dengan jam data diterima server. Jarak yang lebar berarti ada kertas di antaranya.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Dari foto menjadi pekerjaan', 'Pembagian menitnya contoh. Usahakan bertanya sebelum membuka kode.',
          { at: 'Menit 0–1', title: 'Simpan fotonya', text: 'Taruh di tiket apa adanya, bersama kalimat aslinya. Samarkan data pelanggan.' },
          { at: 'Menit 1–4', title: 'Tanya dua hal', text: '“Mulai kapan dicatat begini?” dan “Bagian mana yang dicatat, mana yang tidak?”' },
          { at: 'Menit 4–7', title: 'Baca pilihannya', text: 'Ia menyalin nomor meteran dan blok rumah. Nama pelanggan dilewati.', tag: 'isi penting' },
          { at: 'Menit 7–9', title: 'Buka layarnya', text: 'Cari posisi dua data itu. Muncul paling awal atau paling akhir?' },
          { at: 'Menit 10', title: 'Balas dengan jujur', text: 'Katakan apa yang sudah kamu pahami dan kapan kamu memberi kabar.', mood: 'up' }) +
        p('Menit keempat sampai ketujuh paling berharga. Orang yang menyalin dengan tangan tidak akan menulis hal yang tidak perlu. Tanpa rapat, kamu memperoleh daftar prioritas data yang sangat jujur: nomor meteran dan blok rumah, selebihnya boleh menyusul.') },
      { id: 'balasan', title: 'Balasan yang membuatnya mau bercerita lagi', body:
        p('Petugas itu mungkin khawatir dianggap salah karena tidak memakai aplikasi sesuai aturan. Kalau balasan pertamamu berbunyi “seharusnya dibuka di aplikasi, Pak”, foto berikutnya tidak akan pernah datang. Coba yang seperti ini:') +
        quote('“Terima kasih, Pak, fotonya sangat membantu. Berarti nomor meteran dan bloknya harus tetap terbaca di dalam perumahan. Untuk sekarang silakan lanjut mencatat dulu. Hari Kamis saya kabari hasil pemeriksaannya.”') +
        p('Kalimat ketiga penting. Jangan mencabut alat penggantinya sebelum aplikasimu benar-benar sanggup menggantikan. Pekerjaannya harus tetap jalan besok pagi.') },
      { id: 'hati-hati', title: 'Yang perlu dijaga', body:
        p('Satu foto berasal dari satu orang. Sebelum merombak layar, tanyakan kepada dua atau tiga petugas lain apakah mereka juga mencatat, dan di wilayah mana. Bisa jadi masalahnya hanya di satu perumahan, dan mengunduh daftar sebelum berangkat sudah cukup.',
          'Perhatikan juga isi catatannya. Sobekan kardus berisi nama dan alamat pelanggan bisa tercecer di jalan. Itu alasan tambahan untuk memperbaiki aplikasi, dan alasan untuk tidak meneruskan foto aslinya ke grup yang anggotanya banyak.') +
        p('Terakhir, tahan keinginan untuk langsung membuat fitur “unduh daftar”. Kamu tahu data apa yang dibutuhkan dan di mana, tetapi belum tahu apakah daftarnya berubah di tengah hari. Kalau ada pelanggan baru yang masuk pukul sepuluh, salinan dari pos satpam sudah ketinggalan. Tanyakan hal itu sebelum memilih cara. Satu kalimat jawaban bisa menghemat berhari-hari pekerjaan yang arahnya keliru.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w16-03-alat-pengganti-sebagai-laporan',
    title: 'Alat Pengganti Adalah Laporan Bug yang Paling Jujur',
    excerpt: 'Buku tulis, foto layar, dan nomor di telapak tangan muncul saat aplikasi berhenti menolong. Pelajari cara membacanya sebagai petunjuk rancangan.',
    tags: ['Pengguna', 'Pemecahan masalah'],
    lead: 'Di sebelah komputer pendaftaran sebuah klinik ada buku tulis bersampul batik. Buku itu tidak ada di diagram sistem mana pun, dan setiap pagi ia dibuka lebih dulu.',
    sections: [
      { id: 'prinsip', title: 'Orang memperbaiki harinya, lalu melanjutkan kerja', body:
        p('Ketika aplikasi gagal membantu, sebagian kecil pemakai mengeluh. Sisanya mencari jalan lain dengan benda terdekat. Perawat menulis antrean di buku. Kasir menempel kertas harga di laci. Sopir memotret layar sebelum masuk terowongan.',
          'Benda-benda itu disebut alat pengganti. Prinsipnya: ' + b('setiap alat pengganti menandai tempat aplikasi berhenti menolong, sekaligus menunjukkan bantuan seperti apa yang dicari orang') + '. Keluhan memberi tahu bahwa ada yang sakit. Alat pengganti ikut menunjukkan obat yang sudah dicoba pasiennya.') },
      { id: 'kenapa-jujur', title: 'Kenapa lebih jujur daripada survei', body:
        p('Dalam survei, orang menjawab apa yang mereka ingat dan apa yang terdengar sopan. “Aplikasinya bagus, cuma kadang lama.” Membuat alat pengganti menuntut tenaga setiap hari. Tidak ada yang rela menyalin tiga puluh nama setiap pagi untuk menyenangkan pewawancara.',
          'Karena ada biayanya, alat pengganti juga menyaring yang penting. Buku di klinik tadi mungkin hanya memuat nomor antrean, nama, dan keluhan singkat. Formulir di layar meminta empat belas isian. Selisih antara tiga dan empat belas adalah bahan diskusi yang sangat baik.') +
        iceberg('Buku antrean di meja pendaftaran', 'Bukunya mudah disuruh singkirkan. Yang di bawahnya akan tetap ada.', 'Buku tulis di sebelah komputer',
          'Halaman antrean terlambat terbuka saat pagi ramai', 'Petugas perlu melihat semua nama sekaligus', 'Dokter bertanya dari ruangan tanpa komputer', 'Pernah sekali data hilang, dan semua orang ingat') +
        p('Alat pengganti juga merekam perubahan dari waktu ke waktu. Halaman awal buku mungkin rapi dengan enam kolom, lalu makin ke belakang tinggal tiga. Kolom yang ditinggalkan adalah data yang ternyata tidak dibutuhkan siapa pun saat pendaftaran sedang ramai.') },
      { id: 'baca', title: 'Cara membaca sebuah alat pengganti', body:
        p('Bentuk bendanya memberi petunjuk tentang kekurangan yang ditutupnya. Tabel ini titik awal, dan tetap perlu dicocokkan dengan pemakainya.') +
        table(['Benda', 'Kemungkinan kebutuhannya'],
          ['Foto layar', 'Data harus terbaca saat jaringan hilang, atau dibutuhkan sebagai bukti'],
          ['Buku tulis', 'Perlu gambaran menyeluruh dan bebas mencoret'],
          ['Kertas tempel', 'Ada kode atau aturan yang harus dihafal'],
          ['Tabel hitung pribadi', 'Laporan yang ada tidak menjawab pertanyaan harian'],
          ['Grup percakapan', 'Kabar perubahan tidak sampai lewat aplikasi']) +
        p('Setelah menduga, ajukan dua pertanyaan: kapan mulai dipakai, dan untuk apa. Pertanyaan pertama sering menunjuk ke satu kejadian, misalnya rilis tertentu atau hari ketika sistem mati. Pertanyaan kedua mencegahmu salah mengira. Buku itu mungkin dibuat untuk serah terima antarpetugas, tanpa hubungan dengan kecepatan.') +
        p('Perhatikan pula siapa saja yang memegang benda itu. Buku yang hanya dibuka satu orang mungkin kebiasaan pribadi. Buku yang berpindah tangan setiap pergantian giliran sudah menjadi bagian dari cara kerja, dan aplikasi yang mengabaikannya akan selalu terasa kurang lengkap. Minta izin sebelum memotret isinya, terutama di klinik, karena halaman itu memuat keterangan pasien. Sering kali menyalin judul kolomnya saja sudah cukup untuk kebutuhanmu.') },
      { id: 'taman', title: 'Jalan tanah di tengah rumput', body:
        p('Pengelola taman mengenal gejala serupa. Mereka membangun jalan setapak yang rapi berbelok, lalu beberapa bulan kemudian muncul garis tanah gundul yang memotong rumput. Orang-orang memilih rute yang lebih pendek menuju gerbang.',
          'Pengelola bisa memasang pagar. Bisa juga memindahkan jalan setapaknya ke garis itu, karena ribuan kaki sudah menunjukkan arah yang dicari. Garis tanah tersebut tidak pernah ditulis sebagai saran, tetapi pesannya sulit dibantah.',
          'Melarang buku tulis di klinik sama dengan memasang pagar. Kebutuhannya akan pindah ke tempat lain, biasanya ke tempat yang lebih sulit kamu lihat.') },
      { id: 'batas', title: 'Saat alat pengganti jangan ditiru', body:
        p('Prinsip ini punya batas. Alat pengganti menunjukkan kebutuhan, dan bentuk solusinya masih perlu dirancang. Menyalin buku tulis menjadi layar kosong yang bisa dicoret mungkin hanya memindahkan masalah.') +
        ul(b('Kebiasaan lama.') + ' Sebagian orang menulis karena menulis membantu mereka mengingat. Itu tidak perlu diperbaiki.',
          b('Jalan memutar yang berbahaya.') + ' Kata sandi di kertas tempel menandakan proses masuk yang menyulitkan. Kebutuhannya sah, bendanya harus hilang.',
          b('Cadangan yang disengaja.') + ' Klinik memang patut punya cara kerja saat listrik padam. Buku untuk keadaan darurat adalah persiapan yang baik.') },
      { id: 'pakai', title: 'Mulai dari satu benda', body:
        p('Lain kali kamu berada di dekat pemakai aplikasimu, lihat mejanya sebelum melihat layarnya. Pilih satu benda yang tampak sering disentuh, tanyakan sejarahnya, dan tulis tiga data yang paling sering muncul di sana. Kalau ketiganya butuh lebih dari satu layar untuk ditemukan di aplikasimu, kamu sudah menemukan perbaikan yang layak didahulukan.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w16-04-cepat-di-kantor-cepat-di-mana-mana',
    title: 'Mitos: Di Kantor Cepat, Berarti Aplikasinya Cepat',
    excerpt: 'Meja kerja menyembunyikan jaringan, perangkat, dan data simpanan yang membuat aplikasimu tampak kencang. Lihat apa yang sebenarnya sedang kamu ukur.',
    tags: ['Performa', 'Pengujian'],
    lead: '“Barusan kubuka, setengah detik juga tidak sampai.” Kalimat itu jujur, dan hampir tidak mengatakan apa pun tentang guru yang sedang mengabsen di lapangan sekolah.',
    sections: [
      { id: 'terasa', title: 'Bukti yang kamu lihat dengan mata sendiri', body:
        p('Mitos ini kuat karena lahir dari pengalaman langsung. Kamu membuka halaman absensi sekolah puluhan kali sehari dan tidak pernah menunggu. Sulit meyakinkan diri bahwa sesuatu lambat kalau setiap hari kamu merasakannya cepat.',
          'Rekan-rekan di sekelilingmu juga setuju. Mereka memakai jaringan yang sama, laptop yang mirip, dan akun uji yang itu juga. Lima orang yang mengangguk di satu ruangan sebenarnya memberi satu pengukuran yang diulang lima kali.') },
      { id: 'tersembunyi', title: 'Bantuan yang tidak kamu sadari', body:
        p('Meja kerjamu diam-diam menolong aplikasi di beberapa titik. Bandingkan dengan keadaan guru olahraga yang mengabsen dari pinggir lapangan:') +
        vs('Halaman absensi yang sama', 'Di mejamu', 'Di lapangan',
          ['Wi-Fi stabil, dekat pemancar', 'Data seluler, banyak yang berbagi'],
          ['Berkas sudah tersimpan', 'Baru dibuka lagi setelah diperbarui'],
          ['Prosesor laptop yang kencang', 'HP lama yang mulai panas'],
          ['Akun uji, 5 siswa', 'Tiga kelas, ratusan nama'],
          ['Server uji di jaringan sendiri', 'Server jauh, lewat banyak jalur']) +
        p('Baris kedua paling sering mengecoh. Setelah kunjungan pertama, gambar, gaya, dan skrip biasanya disimpan peramban. Kunjungan berikutnya terasa ringan karena sebagian besar isi sudah ada di perangkatmu. Pengguna baru, atau pengguna yang baru menerima versi terbaru, harus mengunduh kembali.',
          'Baris ketiga juga jarang dibahas. Setelah skrip selesai diunduh, HP masih harus membacanya dan menjalankannya. Laptop melakukan itu tanpa terasa. Pada HP sederhana, halaman bisa sudah tampak tetapi belum menanggapi sentuhan.') },
      { id: 'biaya', title: 'Keputusan keliru yang lahir darinya', body:
        p('Mitos ini mahal karena menutup percakapan. Keluhan dijawab dengan “di sini lancar”, dan pelapor belajar bahwa melapor tidak ada gunanya. Tiketnya ditutup dengan catatan tidak bisa diulang.',
          'Ia juga merusak penambahan fitur. Setiap pustaka baru, huruf baru, atau gambar latar terasa gratis di mejamu. Satu per satu masuk tanpa ada yang keberatan. Ketika halaman akhirnya berat untuk semua orang, tidak ada satu perubahan yang bisa ditunjuk.',
          'Guru di lapangan menanggung hasilnya. Ia menunggu nama siswa muncul sementara tiga puluh anak mulai berpencar, lalu memutuskan mengabsen nanti saja dari ingatan.') +
        p('Ada biaya lain yang lebih halus. Karena kecepatan tidak pernah dianggap masalah, tidak ada yang mencatatnya. Ketika suatu hari kepala sekolah bertanya apakah versi baru lebih lambat daripada versi lama, tim hanya bisa menjawab dengan perasaan masing-masing.') },
      { id: 'ganti', title: 'Yang lebih layak dipercaya', body:
        p('Gantilah keyakinan itu dengan kalimat yang lebih sempit: ' + b('“di keadaan terbaik, halaman ini cepat.”') + ' Pernyataan itu benar dan berguna. Ia memberi batas bawah. Pengguna sungguhan hampir selalu menunggu lebih lama dari itu, dan pertanyaannya tinggal seberapa lama.',
          'Untuk mendekati jawabannya, sebutkan syarat setiap kali kamu mengucapkan angka. “Dua detik” belum cukup. “Dua detik di HP lama, data seluler, setelah data aplikasi dihapus, dengan tiga kelas” sudah bisa dibandingkan dengan pengukuran berikutnya.',
          'Kalau aplikasimu sudah dipakai banyak orang, kumpulkan waktu muat dari perangkat mereka dengan cara yang wajar dan diberitahukan. Lalu jangan berhenti di rata-rata. Contohnya, sembilan orang yang menunggu satu detik dan satu orang yang menunggu tiga puluh satu detik menghasilkan rata-rata empat detik. Tidak seorang pun mengalami empat detik itu. Lihat kelompok yang paling lambat secara terpisah.') },
      { id: 'kapan-benar', title: 'Kapan mejamu memang mewakili', body:
        p('Ada keadaan ketika ukuran dari meja sudah memadai. Aplikasi kepegawaian yang hanya dibuka staf dari laptop kantor memang hidup di lingkungan yang mirip mejamu. Mengukurnya di sana masuk akal, asal jumlah datanya setara dengan data sungguhan.',
          'Meja juga tempat yang baik untuk membandingkan. Kalau kemarin sebuah kueri butuh dua detik dan hari ini delapan detik pada mesin yang sama, ada yang memburuk, di mana pun pemakainya berada. Lebih lagi, sesuatu yang sudah lambat di kantor tidak mungkin membaik di lapangan. Perbaiki itu dulu sebelum pergi ke mana-mana.') },
      { id: 'uji-kalimat', title: 'Satu kebiasaan untuk rapat berikutnya', body:
        p('Saat ada yang berkata “sudah cepat”, tambahkan pertanyaan ringan: “Cepat di mana?” Ajukan juga kepada dirimu sendiri. Kalau jawabannya hanya satu tempat dan tempat itu punya kursi empuk, kamu masih punya satu pengukuran yang belum dilakukan.') +
        p('Lalu lakukan satu hal kecil: pinjam HP paling tua di ruangan, matikan Wi-Fi-nya, dan buka halaman absensi dengan akun yang berisi kelas sungguhan. Taruh HP itu di tengah meja saat rapat. Beberapa detik menunggu bersama-sama biasanya lebih meyakinkan daripada sepuluh menit penjelasan tentang jaringan.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w16-05-uji-lima-menit-di-parkiran',
    title: 'Uji Lima Menit di Parkiran Bawah Tanah',
    excerpt: 'Tanpa alat khusus, kamu bisa tahu berapa lama pengguna menunggu informasi pertama yang berguna. Ini langkah, contoh catatan, dan cara membacanya.',
    tags: ['Pengujian', 'Performa'],
    lead: 'Laboratorium terbaik untuk menguji aplikasimu mungkin ada tiga lantai di bawah mejamu, berbau karet ban, dan gratis selama kamu tidak membawa mobil.',
    sections: [
      { id: 'siapkan', title: 'Sebelum turun: pilih satu layar dan satu kalimat', body:
        p('Uji ini singkat supaya bisa diulang. Karena itu, persempit dulu. Pilih satu layar yang dibuka orang saat mereka terburu-buru, lalu tulis satu kalimat tentang hal pertama yang mereka cari.',
          'Contoh sepanjang tulisan ini adalah aplikasi tiket kereta. Layarnya halaman tiket. Kalimatnya: “Penumpang di depan gerbang perlu melihat kode QR dan nomor gerbongnya.” Peta stasiun, promo hotel, dan riwayat perjalanan tidak masuk hitungan.',
          'Kalimat itu menentukan kapan penghitung waktu dihentikan. Tanpanya, kamu akan tergoda berhenti saat kerangka halaman muncul, padahal belum ada yang bisa dipakai.') },
      { id: 'langkah', title: 'Lima langkahnya', body:
        ol(b('Bersihkan.') + ' Di HP uji, matikan Wi-Fi dan hapus data aplikasinya. Jangan lakukan di HP pribadi yang menyimpan pekerjaan belum terkirim, karena isinya ikut hilang.',
          b('Masuk dulu di tempat bersinyal.') + ' Kalau yang ingin diuji adalah halaman tiket, jangan sampai waktumu habis di proses masuk. Setelah itu tutup aplikasinya.',
          b('Pergi ke tempat yang buruk.') + ' Parkiran bawah tanah, tangga darurat, lift, atau pojok gudang. Cari yang sinyalnya masih ada tetapi payah.',
          b('Buka dan hitung.') + ' Mulai saat ikon ditekan. Hentikan ketika kode QR dan nomor gerbong terbaca. Rekam layar kalau bisa, supaya jarimu tidak perlu cekatan.',
          b('Ulangi tiga kali.') + ' Sinyal berubah-ubah, dan satu percobaan bisa kebetulan. Catat ketiganya.') +
        p('Lima menit berlaku setelah persiapannya beres. Kalau unduhannya tidak kunjung selesai, berhenti pada menit kedua dan tulis “lebih dari 120 detik”. Itu juga hasil.') +
        p('Satu catatan tentang keselamatan dan sopan santun. Jangan menguji di jalur mobil, dan jangan memakai tiket sungguhan milik penumpang. Siapkan akun uji dengan tiket contoh yang datanya selengkap tiket asli, termasuk nama yang panjang dan perjalanan dengan dua kali pindah kereta.') },
      { id: 'catatan', title: 'Contoh catatan dan cara membacanya', body:
        p('Angka berikut contoh untuk halaman tiket tadi:') +
        table(['Tempat', 'Detik sampai QR terbaca', 'Yang terlihat selama menunggu'],
          ['Meja, Wi-Fi', '1, 1, 1', 'Hampir tidak ada jeda'],
          ['Lobi, data seluler', '4, 3, 5', 'Kerangka halaman, lalu lengkap'],
          ['Parkiran, percobaan 1', '38', 'Spanduk promo tampil lebih dulu'],
          ['Parkiran, percobaan 2', '>120', 'Lingkaran berputar tanpa pesan'],
          ['Parkiran, percobaan 3', '41', 'Spanduk promo tampil lebih dulu']) +
        p('Kolom ketiga sama berharganya dengan kolom kedua. Dari sana kamu tahu dua hal: spanduk promo mendahului tiket, dan kegagalan tidak pernah diumumkan. Yang pertama soal urutan memuat. Yang kedua soal batas waktu. Keduanya bisa dikerjakan tanpa menyentuh menara pemancar.',
          'Jangan terpaku pada selisih 38 dan 41. Pengukuran ini kasar. Ia cocok untuk membedakan beberapa detik dari setengah menit, dan tidak cocok untuk membuktikan perbaikan kecil.') },
      { id: 'tindak', title: 'Ubah satu hal, lalu turun lagi', body:
        p('Pilih satu temuan yang paling langsung menghalangi kalimatmu. Pada contoh ini, tiket yang sudah dibeli sebaiknya disimpan di perangkat dan ditampilkan dulu, baru aplikasi mencari kabar terbaru. Setelah perubahan terpasang, kembali ke pojok parkiran yang sama dan ulangi tiga percobaan.',
          'Ambil tempat dan HP yang sama, pada jam yang mirip. Kalau semuanya berubah sekaligus, kamu tidak tahu apakah kodenya membaik atau kebetulan sedang sepi.') +
        checks('Bawa saat turun ke parkiran',
          'Satu layar dan satu kalimat “yang pertama dicari” sudah ditulis',
          'HP uji, Wi-Fi mati, data aplikasi sudah dihapus',
          'Akun sudah masuk dan berisi data yang wajar',
          'Perekam layar atau penghitung waktu siap',
          'Tiga percobaan dicatat, termasuk yang gagal',
          'Tempat, HP, dan jam ikut ditulis',
          'Satu perbaikan dipilih sebelum kembali ke meja') +
        p('Selama menunggu di parkiran, perhatikan juga apa yang kamu lakukan. Kalau tanganmu tergoda menekan layar berkali-kali atau menutup lalu membuka aplikasi, penumpang pasti melakukannya juga. Catat godaan itu. Mungkin tombol yang ditekan tiga kali mengirim tiga permintaan, dan itu temuan yang layak diperiksa sesudahnya.') },
      { id: 'batas', title: 'Yang tidak bisa dijawab parkiran', body:
        p('Uji ini memberi rasa dan angka awal. Ia sulit diulang persis, sebab sinyal parkiran berubah menurut jumlah mobil, pintu, dan jam. Untuk membandingkan dua versi kode dengan teliti, jaringan yang diperlambat lewat alat pengembang lebih cocok.',
          'Ia juga hanya mewakili satu operator dan satu gedung. Kalau penggunamu tersebar di kepulauan, parkiran adalah awal yang baik untuk menyadari masalah, dan mereka sendiri tetap sumber terbaik untuk mengetahui ukurannya. Simpan tabel pertamamu. Beberapa bulan lagi ia menjadi titik awal yang kamu syukuri.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w16-06-di-mana-aplikasimu-dipakai',
    title: 'Di Mana Sebenarnya Orang Membuka Aplikasimu?',
    excerpt: 'Tangan basah, lorong gelap, satu tangan memegang anak. Lima pertanyaan untuk memeriksa seberapa kamu mengenal tempat aplikasimu dipakai.',
    tags: ['Pengguna', 'Refleksi'],
    lead: 'Coba tutup mata dan bayangkan seseorang sedang memakai aplikasimu. Kalau orang itu duduk rapi di depan meja, tanyakan dari mana gambaran tersebut berasal.',
    sections: [
      { id: 'gambar', title: 'Gambar pertama di kepalamu', body:
        p('Saat merancang layar, kamu selalu membayangkan seseorang, walaupun tidak sadar. Biasanya orang itu mirip kamu: dua tangan bebas, perhatian penuh, lampu cukup terang.',
          'Sekarang pikirkan aplikasi pesanan katering. Pemakainya berdiri di dapur, tangannya basah, dan ia ingin tahu berapa porsi yang harus dibungkus sebelum pukul sebelas. Ia melihat layar dari jarak satu meter. Rancangan yang nyaman untuk orang pertama bisa gagal total untuk orang kedua.',
          'Pertanyaan-pertanyaan di bawah ini dikerjakan paling baik dengan kertas. Jawab yang kamu tahu, dan tulis “belum tahu” dengan jujur untuk sisanya.') +
        p('Sediakan sekitar lima belas menit. Kalau kamu mengerjakannya bersama rekan, isi kertas masing-masing dulu tanpa saling mengintip. Perbedaan jawaban antara perancang, programmer, dan orang layanan pelanggan sering lebih menarik daripada jawabannya sendiri.') },
      { id: 'tempat', title: 'Di mana, dan dari mana kamu tahu?', body:
        p('Tulis tiga tempat aplikasimu dibuka. Di samping masing-masing, tulis sumbernya: melihat sendiri, diberi tahu pengguna, membaca data, atau menebak.',
          'Kalau ketiganya “menebak”, kamu sedang merancang untuk tokoh rekaan. Itu keadaan awal yang umum dan mudah diperbaiki. Kalau sumbernya “data”, periksa apa yang data itu katakan. Kota dan jenis perangkat bisa terbaca, sedangkan tangan basah tidak. Kalau kamu pernah melihat sendiri, ingat kapan terakhir kalinya. Dapur yang kamu kunjungi dua tahun lalu mungkin sudah berganti orang.') },
      { id: 'tubuh', title: 'Apa yang sedang dilakukan tubuhnya?', body:
        p('Tempat memengaruhi tubuh, dan tubuh memengaruhi cara menyentuh layar. Letakkan pemakaianmu di peta ini:') +
        quad('Seberapa bebas orangnya', 'Kotak kanan atas butuh perhatian paling dulu.', ['Tenang', 'Terburu-buru'], ['Satu tangan', 'Dua tangan'],
          [['Bersandar', 'Membaca menu sambil antre'], ['Berdiri dan sibuk', 'Mengecek porsi saat membungkus'], ['Duduk santai', 'Menyusun menu mingguan'], ['Duduk dikejar waktu', 'Mengubah pesanan mendadak']], 1) +
        p('Aplikasi yang sama bisa menempati beberapa kotak. Menyusun menu mingguan boleh memakai tabel padat, sedangkan daftar porsi pagi hari butuh angka besar dan sedikit tombol. Kalau semua layarmu dirancang untuk kotak kiri bawah, kamu sudah menemukan ketimpangannya.') },
      { id: 'kejutan', title: 'Tempat mana yang pernah mengejutkanmu?', body:
        p('Ingat satu kali kamu mengetahui aplikasimu dipakai di tempat yang tidak terduga: lorong rumah sakit, sawah, di atas perahu, di kasir saat listrik padam. Lalu jawab lanjutannya: apa yang berubah pada kodemu setelah itu?',
          'Ada tiga jawaban yang sering muncul. Kalau ada yang berubah, tulis perubahannya, karena itu bukti bahwa kabar dari luar sampai ke meja kerjamu. Kalau tidak ada yang berubah, cari tahu di mana kabarnya berhenti. Mungkin menjadi bahan obrolan makan siang dan tidak pernah menjadi tiket. Kalau kamu tidak punya kejutan sama sekali, kemungkinan besar belum ada jalur bagi kejutan untuk sampai kepadamu.') +
        p('Kalau kamu punya beberapa kejutan, cari kesamaannya. Mungkin semuanya terjadi saat orang sedang berdiri, atau saat dua orang berbagi satu HP. Satu pola seperti itu lebih berguna bagi rancanganmu daripada sepuluh cerita lucu yang berdiri sendiri.') },
      { id: 'gangguan', title: 'Apa yang paling mungkin memutus pekerjaannya?', body:
        p('Pilih satu tugas penting, misalnya menandai pesanan sudah dikirim. Bayangkan gangguan yang wajar di tempat itu, lalu beri titik menurut dugaanmu. Contoh untuk dapur katering:') +
        dots('Gangguan di dapur pukul sepuluh', 'Titik ini dugaan untuk memulai percakapan. Biarkan pemakai mengoreksinya.',
          ['Tangan basah', 5, 'Sentuhan meleset atau tidak terbaca'],
          ['Dipanggil orang', 4, 'Layar ditinggal di tengah isian'],
          ['Sinyal lemah', 3, 'Dapur ada di belakang tembok tebal'],
          ['Silau', 1, 'Ruangannya teduh']) +
        p('Perhatikan bahwa sinyal hanya menempati urutan ketiga di sini. Untuk petugas ladang, urutannya bisa terbalik. Susunan inilah yang membedakan aplikasimu dari nasihat umum tentang aplikasi seluler.') +
        p('Setelah titiknya terisi, ambil gangguan tertinggi dan buka layar yang bersangkutan. Tanyakan apa yang sudah kamu lakukan untuk menghadapinya. Kalau jawabannya kosong, kamu baru saja menemukan ketidakcocokan antara yang kamu tahu dan yang kamu buat. Temuan semacam ini sering murah diperbaiki, misalnya dengan memperbesar tombol atau meminta konfirmasi hanya pada tindakan yang sulit dibatalkan.') },
      { id: 'langkah', title: 'Satu langkah sesudah membaca', body:
        p('Lihat kembali jawabanmu dan cari “belum tahu” yang paling mengganggu. Kirim satu pesan kepada satu pemakai: “Boleh cerita, terakhir kali membuka aplikasi kami, sedang di mana dan sambil apa?”',
          'Pertanyaan tentang kejadian terakhir lebih mudah dijawab daripada pertanyaan tentang kebiasaan. Jawabannya juga lebih bisa dipercaya. Taruh balasannya di tempat kamu biasa membuat rancangan. Lain kali kamu menggeser sebuah tombol, orang di kepalamu sudah punya dapur, punya jam, dan tangannya basah.') },
    ],
  },
];
