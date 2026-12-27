import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, iceberg, halve, anatomy, dots, fig, row, node, arr, ask, stack } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w51-13-soal-yang-ikut-bergerak',
    title: 'Di Kelas Soalnya Diam, di Tempat Kerja Soalnya Bergerak',
    excerpt: 'Soal yang belum lengkap, kode peninggalan orang, salah yang berakibat, rencana yang batal. Empat hal yang mengejutkan setelah lulus dan cara menghadapinya.',
    tags: ['Karier', 'Belajar'],
    lead: '“Halamannya aneh, tolong dilihat ya.” Tidak ada masukan, tidak ada keluaran yang diharapkan, dan tidak ada kunci jawaban di halaman belakang.',
    sections: [
      { id: 'lengkap', title: 'Soalnya datang belum jadi', body:
        p('Di kelas, seseorang sudah bekerja keras sebelum soal sampai ke mejamu. Ia memilih angkanya, membuang yang membingungkan, dan memastikan ada satu jawaban. Kamu hanya menerima bagian yang sudah bersih.',
          'Di tempat kerja, pembersihan itu menjadi bagianmu. Halaman mana yang aneh? Aneh karena kosong, lambat, atau angkanya salah? Terjadi pada semua orang atau hanya satu petugas loket? Begitu pertanyaan-pertanyaan itu terjawab, sering kali perbaikannya tinggal dua baris.',
          'Banyak orang baru merasa bersalah pada pagi yang habis untuk bertanya. Padahal di sanalah sebagian besar pekerjaannya berlangsung.') +
        p('Kemampuan ini bisa dilatih seperti yang lain. Mula-mula kamu butuh daftar pertanyaan di samping papan ketik. Lama-lama kamu mendengar lubang dalam sebuah laporan seperti orang mendengar nada yang sumbang, dan pertanyaannya keluar dengan sendirinya.') },
      { id: 'warisan', title: 'Berkasnya sudah penuh tulisan orang', body:
        p('Latihan biasanya dimulai dari berkas kosong. Kamu memilih nama variabel, kamu tahu alasan setiap barisnya. Di kantor, kamu masuk ke rumah yang sudah lama dihuni. Ada fungsi berumur empat tahun, ada nama yang tidak lagi cocok dengan isinya, dan ada komentar yang ditulis oleh orang yang sudah pindah kerja.',
          'Membaca lalu menjadi keterampilan utama. Caranya mirip mengenali kota: ikuti satu jalan dari ujung ke ujung dulu. Pilih satu kejadian, misalnya warga menekan tombol “Ambil Antrean”, lalu telusuri dari layar sampai datanya tersimpan. Abaikan cabang yang lain. Satu jalan yang kamu pahami lebih berguna daripada sepuluh berkas yang dibaca sekilas.') +
        p('Tahan juga keinginan untuk menulis ulang semuanya pada pekan pertama. Kode yang tampak berantakan sering menyimpan jawaban atas masalah yang belum pernah kamu temui. Rapikan bagian yang memang sedang kamu sentuh, dan biarkan sisanya sampai kamu tahu mengapa ia berbentuk begitu.') },
      { id: 'salah', title: 'Salah punya nomor telepon', body:
        p('Nilai yang berkurang hanya terasa olehmu. Di aplikasi antrean kantor kecamatan, salah berarti ada orang yang sudah menunggu sejam dan nomornya hilang. Lalu petugas menelepon. Lalu kalian memperbaikinya bersama-sama.') +
        vs('Yang berubah setelah lulus', 'Di kelas', 'Di tempat kerja',
          ['Soal lengkap sejak awal', 'Soal dilengkapi sambil bertanya'], ['Mulai dari berkas kosong', 'Mulai dari kode orang lain'], ['Salah mengurangi nilai', 'Salah mengganggu urusan seseorang'], ['Dikumpulkan lalu selesai', 'Dipakai, dirawat, diubah lagi'], ['Bekerja sama kadang dilarang', 'Bekerja sendirian justru berisiko']) +
        p('Terdengar menakutkan, tetapi baris terakhir membawa kabar baik. Kamu tidak menanggung akibatnya sendirian. Ada orang yang memeriksa kodemu, ada lingkungan percobaan, ada cara mengembalikan versi lama. Pakai semuanya. Pengaman itu dibuat karena semua orang bisa salah, termasuk yang paling lama di sana.') },
      { id: 'batal', title: 'Benar, dan tetap dibatalkan', body:
        p('Ini yang paling jarang diceritakan. Kamu mengerjakan fitur cetak nomor antrean selama dua pekan. Kodenya rapi, tesnya hijau. Lalu kantor memutuskan memakai layar panggilan, dan fiturmu tidak jadi dirilis.',
          'Di kelas, jawaban yang benar selalu dihargai. Di sini, jawaban yang benar bisa kehilangan pertanyaannya. Kecewa itu wajar, dan tidak perlu buru-buru kamu tutupi dengan kata “tidak apa-apa”.',
          'Sesudah kecewanya reda, ambil yang masih bisa dibawa. Kamu sekarang tahu bagaimana data antrean disimpan. Kamu tahu petugas mana yang paling mengerti alurnya. Tanyakan pula kapan arah itu mulai berubah, sebab lain kali kamu mungkin bisa mendengarnya lebih cepat dan berhenti pada hari ketiga.') },
      { id: 'terpakai', title: 'Lalu apa gunanya semua pelajaran itu', body:
        p('Kalau ditimbang dari potongan kode yang dipakai ulang, pelajaranmu tampak menganggur. Coba timbang dari kebiasaan berpikirnya.') +
        table(['Yang dilatih dulu', 'Muncul lagi sebagai'],
          ['Memecah soal menjadi langkah', 'Memecah tugas menjadi perubahan kecil yang bisa diperiksa'],
          ['Mencari kasus yang menggagalkan jawaban', 'Bertanya “bagaimana kalau antreannya kosong?”'],
          ['Menelusuri program di kertas', 'Membaca kode warisan tanpa menjalankannya'],
          ['Menjelaskan cara, bukan hanya hasil', 'Menulis alasan di balik perubahan']) +
        p('Ini berlaku untuk jalur mana pun: kuliah, sekolah kejuruan, kursus, atau belajar sendiri dari video. Tidak ada jalur yang mengajarkan semuanya, sebab sebagian hanya bisa dipelajari ketika ada orang sungguhan di ujung sana.') },
      { id: 'mulai', title: 'Kalau besok kamu menerima soal yang kabur', body:
        ol('Tahan tanganmu dari kode selama beberapa menit.',
          'Minta satu contoh kejadian: siapa, di halaman mana, kapan.',
          'Ulangi kejadiannya di layarmu. Kalau tidak bisa diulang, sampaikan itu.',
          'Tulis dalam satu kalimat apa yang seharusnya terjadi, dan minta pengirimnya membenarkan.') +
        p('Sesudah itu soalmu sudah mirip soal di kelas: ada masukan, ada keluaran yang diharapkan. Bedanya, kali ini kamu ikut menyusunnya, dan pengirim soalnya duduk dua meja dari tempatmu.',
          'Bagian yang paling sulit sering berupa manusia yang belum selesai bercerita. Beri mereka waktu.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w51-14-kursor-di-atas-jangan-dihapus',
    title: 'Kursor Berkedip di Atas Komentar “Jangan Dihapus”',
    excerpt: 'Fungsinya seperti tidak dipanggil siapa pun, komentarnya tanpa alasan, penulisnya sudah pindah kerja. Yang perlu diperiksa sebelum jarimu menekan hapus.',
    tags: ['Kode lama', 'Refactoring'],
    lead: 'Dua kata, tanpa nama, tanpa tanggal. Bisa jadi peringatan sungguhan, bisa jadi sisa ketakutan seseorang empat tahun lalu.',
    sections: [
      { id: 'temuan', title: 'Kamu cuma ingin merapikan', body:
        p('Tugasmu membersihkan kode laporan di aplikasi sekolah. Semuanya berjalan enak sampai kamu bertemu ini:') +
        pre(`// JANGAN DIHAPUS
export function bulatkanNilaiLama(nilai) {
  return Math.floor(nilai + 0.5);
}`) +
        p('Penyuntingmu tidak menemukan satu pun pemanggil. Riwayatnya menunjuk seseorang yang sudah lama keluar. Jarimu sudah di tombol hapus, dan ada kepuasan kecil yang menunggu di sana.') +
        p('Kepuasan menghapus itu wajar. Kode yang berkurang berarti lebih sedikit yang harus dibaca orang. Hanya saja penghapusan ini berbeda dari menghapus baris kosong, sebab seseorang pernah meluangkan waktu untuk memintamu, siapa pun kamu, supaya tidak melakukannya.') },
      { id: 'dua', title: 'Dua kemungkinan yang sama masuk akal', body:
        table(['Kemungkinan', 'Ceritanya', 'Kalau kamu salah menebak'],
          ['Peringatan sungguhan', 'Dulu pernah dihapus, lalu rapor semester lama tidak bisa dicetak', 'Masalah lama terulang, mungkin baru ketahuan akhir semester'],
          ['Peninggalan', 'Ditulis saat pekerjaan setengah jadi, lalu terlupa', 'Kode mati terus dibaca orang selama bertahun-tahun']) +
        p('Dari dua kata itu kamu tidak bisa membedakannya. Komentar tersebut memberi tahu bahwa seseorang pernah khawatir. Ia tidak memberi tahu apakah kekhawatirannya masih berlaku.',
          'Maka pertanyaannya bergeser. Jangan bertanya “berani atau tidak?”, sebab itu soal keberanian. Tanyakan “apa yang bisa kuperiksa?”') +
        p('Dua kemungkinan itu juga tidak seimbang. Membiarkan kode mati selama sepekan lagi hampir tidak merugikan siapa pun. Menghapus kode yang ternyata dipakai bisa merepotkan satu sekolah. Ketidakseimbangan inilah yang membuat penyelidikan singkat layak dilakukan.') },
      { id: 'tersembunyi', title: 'Kenapa “tidak ada yang memanggil” bisa keliru', body:
        p('Pencarian di penyunting hanya melihat pemanggilan yang tertulis jelas di proyek yang sedang terbuka. Ada beberapa cara sebuah fungsi dipakai tanpa terlihat di sana:') +
        ul('Namanya disusun saat program berjalan, misalnya ' + c('aturan["bulatkan" + jenis]') + '.',
          'Dipanggil dari proyek lain yang mengimpor paket ini.',
          'Disebut di berkas pengaturan, templat, atau tugas terjadwal.',
          'Dipakai oleh skrip yang dijalankan petugas setahun sekali, seperti saat kenaikan kelas.') +
        p('Yang terakhir paling licik. Semua tampak baik selama berbulan-bulan, kemudian gagal pada hari ketika semua orang sedang terburu-buru.') +
        p('Karena itu, hasil pencarian yang kosong sebaiknya dibaca sebagai “belum ketemu”. Ia memperbesar dugaan bahwa fungsinya mati, tanpa membuktikannya. Semakin dinamis cara proyekmu memanggil sesuatu, semakin kecil arti pencarian kosong itu.') },
      { id: 'sepuluh', title: 'Penyelidikan singkat', body:
        halve('Menyempitkan kecurigaan', 'Angkanya contoh jumlah tempat yang masih mungkin memakai fungsi itu.',
          [8, 'Cari namanya sebagai teks biasa di seluruh proyek, termasuk pengaturan dan templat.'],
          [4, 'Buka riwayat barisnya. Baca pesan perubahan ketika komentar itu ditambahkan.'],
          [2, 'Cari di proyek lain milik tim yang memakai kode ini.'],
          [1, 'Tanya orang yang sudah bekerja sejak masa itu.']) +
        p('Langkah kedua sering diremehkan. Perintah ' + c('git log -S "bulatkanNilaiLama"') + ' menampilkan perubahan yang menambah atau mengurangi kemunculan nama itu. Pesannya mungkin berbunyi “kembalikan fungsi, cetak rapor 2019 error”, dan teka-tekimu selesai dalam semenit.',
          'Untuk langkah keempat, kirim pertanyaan yang mudah dijawab: “Ada fungsi pembulatan nilai lama yang ditandai jangan dihapus. Seingatmu, ada yang masih mencetak rapor lama?” Orang tata usaha mungkin lebih tahu daripada programmer mana pun.') +
        p('Catat temuanmu sambil berjalan, walaupun hanya di tiket. Kalau penyelidikan ini terputus oleh pekerjaan lain, kamu tidak perlu mengulang dari langkah pertama, dan rekan yang penasaran bisa meneruskannya.') },
      { id: 'putus', title: 'Setelah itu, pilih salah satu', body:
        ul(b('Ada pemakainya.') + ' Biarkan fungsinya, perbaiki komentarnya. Sebut siapa yang memakai dan kapan boleh dihapus.',
          b('Tidak ada pemakainya, dan kamu yakin.') + ' Hapus dalam perubahan tersendiri, terpisah dari pekerjaan lain, supaya mudah dikembalikan.',
          b('Masih ragu.') + ' Biarkan dulu, tambahkan pencatat sederhana untuk mengetahui apakah ia pernah dipanggil, lalu tentukan tanggal memeriksanya. Kalau ada pekerjaan tahunan, tunggu sampai pekerjaan itu lewat.') +
        quote('// Dipakai saat mencetak ulang rapor sebelum 2021, aturan pembulatannya berbeda.<br>// Boleh dihapus setelah arsip lama dipindah ke PDF. Tanya: tata usaha.') +
        p('Bandingkan dengan dua kata tadi. Panjangnya bertambah dua baris, dan orang berikutnya tidak perlu mengulang penyelidikanmu.') +
        p('Kalau kamu memilih menghapus, sebutkan alasannya di pesan perubahan: apa saja yang sudah diperiksa dan siapa yang sudah ditanya. Seandainya kelak ada yang rusak, orang akan segera tahu harus melihat ke mana, dan versi lamanya masih tersimpan di riwayat.') },
      { id: 'ukuran', title: 'Seberapa jauh harus menyelidiki', body:
        p('Sesuaikan dengan akibatnya. Fungsi yang mengatur warna hiasan bisa dicoba hapus di lingkungan percobaan lalu dilihat hasilnya. Fungsi yang menyentuh nilai siswa, uang, atau hak akses layak mendapat semua langkah di atas.',
          'Dan ingat pekerjaan aslimu. Kalau tugasmu hanya merapikan laporan, kamu boleh mencatat temuan ini, membuat tiket kecil, lalu melanjutkan. Meninggalkan satu fungsi yang belum jelas dengan catatan yang baik sudah lebih rapi daripada keadaan ketika kamu datang.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w51-15-melengkapi-soal-adalah-kerja',
    title: 'Pagi yang Habis untuk Bertanya Tetap Dihitung Bekerja',
    excerpt: 'Soal di tempat kerja jarang tiba dalam keadaan lengkap. Mengapa melengkapinya termasuk pekerjaan, apa yang perlu dicari, dan kapan harus berhenti bertanya.',
    tags: ['Requirement', 'Pemecahan masalah'],
    lead: 'Tukang servis AC tidak langsung membuka mesin. Ia bertanya dulu: tidak dingin sejak kapan, semua kamar atau satu, menetes atau tidak.',
    sections: [
      { id: 'prinsip', title: 'Mencari soalnya adalah separuh pekerjaan', body:
        p('Laporan “halamannya aneh” sebenarnya kesimpulan. Di belakangnya ada pengamatan yang tidak ikut dikirim: apa yang dilihat orang itu, apa yang ia harapkan, dan apa yang ia tekan sebelumnya. Tugasmu yang pertama adalah mengembalikan kesimpulan itu menjadi pengamatan.',
          'Selama belum kembali, setiap perbaikan hanya tebakan. Tebakanmu bisa benar, dan itulah bahayanya. Sekali beruntung, kamu akan mengira cara itu bisa diandalkan.') +
        stack('Yang menopang sebuah perbaikan', 'Baca dari bawah. Lapisan atas tidak lebih kuat daripada yang menyangganya.',
          { name: 'Kode yang diubah', does: 'Menghilangkan sebabnya.', without: 'masalahnya tetap ada' },
          { name: 'Sebab yang ditemukan', does: 'Menunjuk baris yang harus diubah.', without: 'kamu menambal gejala' },
          { name: 'Kejadian yang bisa diulang', does: 'Memberi cara memeriksa dugaan.', without: 'kamu tidak tahu apakah sudah beres' },
          { name: 'Soal yang lengkap', does: 'Menjelaskan apa yang terjadi pada siapa.', without: 'kamu memperbaiki halaman lain' }) +
        p('Bayangkan kamu mengubah satu baris, lalu halaman itu tampak baik ketika kamu buka. Kamu melapor sudah beres. Besok paginya pesan yang sama datang lagi, sebab sejak awal halaman itu memang baik di layarmu. Yang aneh ada di layar orang lain, dan kamu belum pernah melihatnya.') },
      { id: 'empat', title: 'Apa saja yang biasanya hilang', body:
        p('Ambil contoh laporan dari admin toko bunga: “Halaman pesanan aneh.” Setelah tiga pertanyaan, bentuknya berubah jauh.') +
        table(['Yang hilang', 'Pertanyaannya', 'Jawabannya'],
          ['Tempat', 'Halaman yang mana?', 'Daftar pesanan, di HP'],
          ['Bentuk', 'Anehnya seperti apa?', 'Pesanan hari ini ada di paling bawah'],
          ['Orang', 'Siapa saja yang mengalami?', 'Hanya admin baru, admin lama tidak'],
          ['Waktu', 'Mulai kapan?', 'Sejak akunnya dibuat hari Senin']) +
        p('Dua baris terakhir hampir menyelesaikan masalahnya. Akun baru berbeda dari akun lama. Mungkin urutan pesanan disimpan sebagai pilihan tiap akun, dan akun baru belum punya pilihan itu. Kamu belum membuka kode, tetapi sudah tahu berkas mana yang akan dibuka.') +
        p('Bandingkan ongkosnya: satu foto layar dan dua pesan pendek. Tanpa itu, kamu mungkin membuka halaman pesanan dengan akunmu yang sudah lama, melihat urutan yang rapi, dan membalas, “Di tempatku normal.” Balasan seperti itu jujur, tetapi tidak menolong admin toko sama sekali.') },
      { id: 'kenapa', title: 'Mengapa bertanya lebih cepat daripada menebak', body:
        p('Setiap jawaban membuang banyak kemungkinan sekaligus. “Hanya admin baru” menyingkirkan masalah server, masalah jaringan, dan kesalahan tampilan yang akan menimpa semua orang. Untuk menyingkirkan ketiganya lewat kode, kamu mungkin butuh setengah hari.',
          'Yang membuat orang enggan adalah soal penampilan. Menatap kode terlihat seperti bekerja. Mengirim pesan kepada admin toko bunga terlihat seperti menunggu. Karena itu berguna untuk menuliskan hasilnya di tiket: “Hanya terjadi pada akun baru, sejak Senin, di HP.” Satu baris itu memperlihatkan kemajuan yang sebelumnya tidak kelihatan.') +
        p('Ada keuntungan lain yang baru terasa belakangan. Orang yang pernah kamu tanyai mulai mengirim laporan yang lebih lengkap. Sesudah dua atau tiga kali, admin toko itu akan menyertakan foto layar tanpa diminta, karena ia melihat sendiri betapa cepat masalahnya selesai.') },
      { id: 'manusia', title: 'Pelapor tidak sedang malas', body:
        p('Mudah sekali kesal pada laporan yang pendek. Coba lihat dari kursinya. Ia sedang melayani pembeli, layarnya berbeda dari biasa, dan ia sempat-sempatnya mengirim pesan. Ia tidak tahu informasi mana yang kamu butuhkan, sama seperti kamu tidak tahu harus menyebut apa kepada tukang AC.',
          'Karena itu pilih pertanyaan yang bisa dijawab sambil lalu. Minta foto layarnya. Tawarkan pilihan: “Pesanannya hilang, atau urutannya yang berubah?” Hindari istilahmu sendiri. “Coba hapus cache-nya” mungkin tidak berarti apa-apa baginya.') +
        chat('Dari keluhan ke pengamatan', 'Dua balasan sudah cukup.',
          { who: 'Admin toko', text: 'Halaman pesanan aneh, tolong dilihat ya.' },
          { who: 'Kamu', text: 'Siap. Boleh kirim foto layarnya? Yang aneh pesanannya hilang atau urutannya?', me: true },
          { who: 'Admin toko', text: 'Urutannya. Yang hari ini malah di bawah.' }) },
      { id: 'henti', title: 'Kapan berhenti melengkapi', body:
        p('Bertanya juga punya titik jenuh. Tandanya, jawaban berikutnya tidak lagi mengubah apa yang akan kamu lakukan. Kalau kamu sudah bisa mengulang kejadiannya di layar sendiri, warna HP pelapor tidak penting.',
          'Ada pula keadaan ketika bertanya harus mengalah. Kalau pesanan tidak bisa dibayar sama sekali, hentikan dulu kerusakannya, misalnya dengan mengembalikan versi kemarin. Soalnya dilengkapi setelah orang bisa berbelanja lagi.',
          'Untuk tugas yang sudah jelas, jangan mencari-cari. “Ganti nomor telepon di kaki halaman” tidak menyembunyikan apa pun. Bertanya lima hal tentangnya hanya menunda pekerjaan dua menit.',
          'Di luar itu, izinkan dirimu menghabiskan sebagian pagi untuk memahami soal. Orang yang melihatmu mengobrol dengan admin toko bunga mungkin mengira kamu sedang santai. Tiketnya akan bercerita lain.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w51-16-mitos-ilmu-sekolah-sia-sia',
    title: 'Mitos: Pelajaranmu Dulu Tidak Ada yang Terpakai',
    excerpt: 'Tiga bulan bekerja dan belum sekali pun menulis algoritma pengurutan. Sebelum menyebutnya sia-sia, lihat kapan cara berpikir lama itu diam-diam kembali.',
    tags: ['Belajar', 'Pendidikan'],
    lead: 'Pekerjaanmu hari ini memindahkan tombol tiga piksel dan mengganti label. Di rak, buku struktur data menatapmu dengan sedikit kecewa.',
    sections: [
      { id: 'terasa', title: 'Alasan keyakinan ini begitu mudah dipercaya', body:
        p('Buktinya tampak di depan mata. Tidak ada yang memintamu membalik daftar berantai. Pengurutan sudah tersedia dalam satu baris. Yang ditanyakan sepanjang hari justru hal-hal yang tidak pernah diujikan: siapa yang bisa memberi akses, kenapa tesnya merah, bagaimana menulis pesan ke pelanggan.',
          'Ditambah lagi, orang yang lebih senior suka berkelakar bahwa semua ilmunya didapat di tempat kerja. Kelakar itu separuh benar. Mereka sudah lama lupa bagian mana yang dibawa dari sebelumnya, sebab bagian itu telah menyatu dengan cara mereka berpikir.') +
        p('Media sosial menambah bumbunya. Cerita “aku lulus dan ternyata tidak ada yang berguna” lebih ramai dibagikan daripada “tadi pagi aku memecah masalah dengan rapi”. Yang kedua terjadi jauh lebih sering, hanya saja tidak ada yang merasa perlu menuliskannya.') },
      { id: 'kembali', title: 'Suatu hari ada halaman yang melambat', body:
        p('Aplikasi arisan yang kamu rawat punya halaman untuk mencocokkan pembayaran dengan anggota. Dengan data percobaan, halamannya muncul seketika. Setelah dipakai banyak kelompok, ia mulai membuat orang menunggu.') +
        pre(`// untuk setiap pembayaran, telusuri semua anggota
for (const bayar of pembayaran) {
  const orang = anggota.find((a) => a.id === bayar.anggotaId);
  tampilkan(orang, bayar);
}`) +
        p('Kalau ada 50 pembayaran dan 50 anggota, paling banyak 2.500 kali periksa. Kalau masing-masing 5.000, angkanya bisa mencapai 25 juta. Datanya bertambah seratus kali lipat, pekerjaannya bertambah sepuluh ribu kali lipat.',
          'Pada saat itu, sesuatu dari kelas lama bergerak. Kamu ingat ada cara menyimpan data supaya bisa langsung dicari lewat kuncinya. Kamu membuat ' + c('Map') + ' dari id anggota satu kali, lalu setiap pembayaran cukup sekali ambil. Tidak ada soal ujian di sana. Hanya kebiasaan bertanya: apa yang terjadi kalau datanya membesar?') +
        p('Kamu juga mungkin memilih menyerahkan pencocokan itu ke basis data. Pilihannya bergantung pada keadaan. Yang penting, kamu mengenali bentuk masalahnya dan tidak sekadar menambah gambar berputar supaya orang lebih sabar menunggu.') },
      { id: 'bentuk', title: 'Yang berubah hanya kostumnya', body:
        table(['Dulu namanya', 'Sekarang menyamar sebagai'],
          ['Kompleksitas algoritma', '“Kenapa lambat kalau datanya banyak?”'],
          ['Logika dan tabel kebenaran', 'Syarat diskon yang saling bertabrakan'],
          ['Normalisasi basis data', 'Alamat pelanggan yang berbeda di dua halaman'],
          ['Jaringan komputer', '“Di kantor bisa, di rumah tidak”'],
          ['Menulis laporan praktikum', 'Catatan langkah untuk mengulang masalah']) +
        p('Perhatikan bahwa kolom kanan tidak pernah menyebut nama pelajarannya. Tidak akan ada tiket berjudul “soal normalisasi”. Kalau kamu menunggu soal itu datang memakai seragam sekolahnya, kamu akan mengira ia tidak pernah datang.') },
      { id: 'semua', title: 'Berlaku juga kalau kamu belajar sendiri', body:
        p('Kelas bukan satu-satunya sumber dasar. Orang yang belajar lewat kursus, video, atau membongkar proyek orang lain membawa bekal yang sama nilainya. Mungkin namanya saja yang tidak ia kenal. Ia sudah tahu bahwa mencari satu per satu itu lambat, tanpa pernah mendengar istilah resminya.',
          'Orang yang pindah dari pekerjaan lain juga membawa sesuatu. Mantan kasir paham kenapa selisih seribu rupiah harus dicari sampai ketemu. Mantan guru tahu cara menjelaskan satu hal kepada tiga orang yang berbeda. Kemampuan seperti itu tidak diajarkan di kelas pemrograman, dan timmu membutuhkannya.') },
      { id: 'benar', title: 'Bagian yang memang benar', body:
        p('Ada pelajaran yang mungkin tidak pernah kamu sentuh lagi, dan tidak perlu dibela. Sebagian materi memang sudah ketinggalan zaman. Sebagian dipelajari hanya untuk lulus, lalu hilang esoknya, sehingga praktis tidak ada yang bisa dipakai.',
          'Benar pula bahwa banyak hal penting di tempat kerja jarang masuk kelas: membaca kode orang, menerima masukan, bekerja dengan rencana yang berubah. Kamu boleh mengeluhkannya. Kekurangan itu nyata, hanya saja ia alasan untuk menambah, dan tidak membatalkan yang sudah ada.') +
        dots('Seberapa sering dasar terasa', 'Gambaran kasar untuk pekerjaan aplikasi sehari-hari. Bidangmu bisa sangat berbeda.',
          ['Hafalan sintaks', 1, 'Selalu bisa dicari.'],
          ['Menulis algoritma dari nol', 1, 'Jarang, kecuali di bidang tertentu.'],
          ['Menduga sebab sebelum mengubah', 5, 'Hampir setiap hari.'],
          ['Memikirkan data yang membesar', 3, 'Diam lama, lalu tiba-tiba penting.']) },
      { id: 'pakai', title: 'Cara membuatnya bangun lebih cepat', body:
        p('Lain kali kamu selesai memperbaiki sesuatu yang rumit, luangkan dua menit untuk bertanya: ini mirip apa dari yang pernah kupelajari? Tulis namanya di catatan, sebelah perbaikannya. Lama-lama kamu punya jembatan antara buku dan pekerjaan, dan jembatan itu dua arah.',
          'Kalau kamu bertemu lubang yang dasarnya belum pernah kamu pelajari, itulah saat terbaik membuka bukunya. Kamu datang dengan pertanyaan, dan halaman yang dulu terasa kering mendadak menjawab sesuatu.',
          'Jadi turunkan buku itu sebentar dari rak kalau halamanmu mulai lambat. Kalau hari ini tugasmu memindahkan tombol tiga piksel, biarkan ia beristirahat.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w51-17-empat-pertanyaan-tugas-kabur',
    title: 'Empat Pertanyaan untuk Tugas yang Terlalu Pendek',
    excerpt: 'Siapa yang mengalami, apa yang dilihat, bagaimana mengulangnya, dan kapan disebut selesai. Dikerjakan utuh pada satu keluhan di aplikasi parkir.',
    tags: ['Tiket', 'Requirement'],
    lead: 'Judul tiketnya “Struk parkir salah”. Isinya kosong. Pengirimnya petugas gerbang yang gilirannya berakhir jam dua siang.',
    sections: [
      { id: 'alat', title: 'Empat pertanyaan yang dibawa', body:
        p('Simpan daftar ini di tempat yang mudah dibuka. Urutannya disengaja: tiga yang pertama melengkapi soal, yang terakhir menentukan garis akhir.') +
        ol(b('Siapa yang mengalami masalahnya?') + ' Peran, tempat, dan perangkatnya.',
          b('Apa yang ia lihat, dan apa yang seharusnya ia lihat?') + ' Dua hal, selalu berpasangan.',
          b('Bagaimana cara mengulanginya?') + ' Langkah yang bisa diikuti orang yang belum tahu apa-apa.',
          b('Dari mana kita tahu ini sudah selesai?') + ' Sesuatu yang bisa diperiksa.') +
        p('Waktu petugas itu tinggal sebentar, jadi mulailah sebelum ia pulang. Kamu tidak harus menanyakan keempatnya dengan bahasa formal. Obrolan di depan gerbang malah lebih baik.') +
        p('Kalau hanya sempat satu pertanyaan sebelum ia pulang, dahulukan yang kedua. Pasangan “terlihat” dan “seharusnya” paling sulit direka ulang tanpa orangnya. Cara mengulang masih bisa kamu cari sendiri di aplikasi percobaan.') },
      { id: 'satu', title: 'Mengisi yang pertama dan kedua', body:
        p('Kamu berjalan ke gerbang dan bertanya, “Struk yang salah tadi seperti apa?” Ia menunjukkan satu lembar.') +
        anatomy('Satu lembar struk, tiga petunjuk', 'Petugas hanya menyebut “salah”. Struknya bercerita lebih banyak.',
          ['Masuk 23.50', 'Kendaraan datang menjelang tengah malam.'],
          ['Keluar 00.20', 'Hanya setengah jam kemudian, tetapi tanggalnya sudah berganti.'],
          ['Tarif: 2 hari', 'Yang diharapkan petugas: satu jam pertama.']) +
        p('Sekarang pertanyaan pertama terjawab: petugas gerbang malam, dan pengendara yang melewati tengah malam. Yang kedua juga terjawab, lengkap dengan pasangannya. Tertulis dua hari, seharusnya satu jam.',
          'Bagian “seharusnya” perlu kamu konfirmasi ke pengelola. Bisa saja ada aturan tarif inap yang tidak diketahui petugas. Kalau itu benar, yang salah adalah pengumumannya, dan kodenya tidak perlu disentuh.') +
        p('Simpan foto struknya di tiket. Tutup dulu nomor kendaraannya, karena yang dibutuhkan untuk memperbaiki masalah ini hanya jam dan tarif. Kebiasaan kecil ini melindungi pengendara tanpa menghilangkan satu pun petunjuk.') },
      { id: 'ulang', title: 'Mengisi yang ketiga', body:
        p('Tuliskan langkah yang bisa dijalankan siang hari, tanpa menunggu tengah malam.') +
        pre(`1. Buka aplikasi gerbang versi percobaan.
2. Buat kendaraan masuk 10 Mei, 23.50.
3. Proses keluar 11 Mei, 00.20.
4. Lihat tarif di struk.

Hasil      : 2 hari
Seharusnya : 1 jam pertama
Pembanding : masuk 10.00 keluar 10.30, tarif benar`) +
        p('Baris pembanding sangat membantu. Lamanya sama, setengah jam, tetapi hasilnya berbeda. Satu-satunya yang membedakan adalah pergantian tanggal. Siapa pun yang membuka kodenya kini tahu harus mencari bagian yang menghitung hari dari tanggal.',
          'Kalau kamu gagal mengulangnya, tulis juga. “Sudah dicoba dengan jam yang sama, tarifnya benar” berarti ada syarat lain yang belum ketemu, misalnya jenis kendaraan atau versi aplikasi di gerbang itu.') },
      { id: 'selesai', title: 'Mengisi yang keempat', body:
        p('Garis akhir yang lemah berbunyi “struknya sudah benar”. Garis akhir yang kuat bisa dicentang orang lain.') +
        vs('Mempertajam garis akhir', 'Lemah', 'Kuat',
          ['Struk sudah benar', 'Masuk 23.50, keluar 00.20: tarif satu jam pertama'],
          ['Sudah dites', 'Dicoba juga untuk 25 jam dan pergantian bulan'],
          ['Petugas sudah tahu', 'Satu petugas malam mencoba dan mengiyakan']) +
        p('Pertanyaan ini kerap memunculkan kasus tambahan. Bagaimana dengan kendaraan yang benar-benar menginap? Kamu perlu memastikan perbaikanmu tidak membuat mereka hanya membayar satu jam.') +
        p('Untuk kasus tambahan itu, tanyakan aturan yang berlaku sebelum menulis angka. Pengelola parkir mungkin punya tarif maksimum per hari yang belum pernah kamu dengar. Lebih enak mengetahuinya sekarang daripada saat petugas malam menolak hasil perbaikanmu.') },
      { id: 'tiket', title: 'Tiketnya setelah diisi', body:
        quote('<strong>Struk parkir menghitung 2 hari untuk kendaraan yang melewati tengah malam</strong>',
          'Dialami: petugas gerbang malam. Terlihat: tarif 2 hari untuk parkir 30 menit. Seharusnya: tarif satu jam pertama (sudah dikonfirmasi pengelola).',
          'Cara mengulang: masuk 23.50, keluar 00.20. Selesai bila: kasus itu benar, parkir 25 jam tetap benar, dan satu petugas malam sudah mencoba.') +
        p('Bandingkan dengan “Struk parkir salah”. Orang yang mengambil tiket ini besok tidak perlu mencari petugas gerbang. Kalau orang itu ternyata kamu sendiri sesudah libur panjang, kamu akan sangat berterima kasih.') },
      { id: 'batas', title: 'Pakai seperlunya', body:
        p('Tugas dua menit tidak butuh empat jawaban tertulis. Untuk permintaan fitur baru, pertanyaan ketiga bisa diganti menjadi “bagaimana mereka mengerjakannya sekarang?”, sebab belum ada masalah yang bisa diulang.',
          'Kalau ada pertanyaan yang tidak terjawab, tuliskan “belum diketahui” dan siapa yang mungkin tahu. Kolom kosong yang diakui jauh lebih aman daripada tebakan yang ditulis dengan percaya diri.') +
        checks('Sebelum membuka kode',
          'Aku tahu siapa yang mengalaminya dan di mana.',
          'Yang terlihat dan yang seharusnya sudah ditulis berpasangan.',
          'Orang lain bisa mengulang kejadiannya dari langkah yang kutulis.',
          'Ada satu kasus pembanding yang hasilnya benar.',
          'Tanda selesainya bisa diperiksa orang selain aku.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w51-18-pelajaran-yang-kamu-susun-sendiri',
    title: 'Kalau Kamu Boleh Menambahkan Satu Mata Pelajaran',
    excerpt: 'Bayangkan kamu menyusun kelas untuk calon programmer. Pilihan judul dan pertemuan pertamanya bisa memberi tahu apa yang sedang kamu butuhkan sekarang.',
    tags: ['Refleksi', 'Pendidikan'],
    lead: 'Ruang kelasnya ada, mahasiswanya duduk, papan tulisnya bersih. Kamu punya sembilan puluh menit dan bebas menentukan judulnya.',
    sections: [
      { id: 'judul', title: 'Pilih judul sebelum berpikir terlalu lama', body:
        p('Tulis judul pertama yang muncul. “Membaca Kode Orang Lain.” “Bertanya Tanpa Merasa Kecil.” “Bertahan Ketika Rencana Berubah.” “Menulis Pesan yang Tidak Ditanya Balik.” Judul yang keluar pertama biasanya berasal dari tempat yang pernah sakit.',
          'Tulis juga judul kedua dan ketiga. Sesudah tiga, berhenti. Kita akan memakai yang pertama, sedangkan dua lainnya berguna di akhir.') +
        p('Kalau judulmu terdengar terlalu sederhana, pertahankan. “Cara Membaca Pesan Error” mungkin terlihat remeh di brosur, tetapi kelas seperti itu bisa menyelamatkan banyak malam. Judul yang gagah justru sering sulit diisi ketika tiba waktunya menyusun latihan.') },
      { id: 'asal', title: 'Kejadian apa di baliknya', body:
        p('Sekarang ingat satu kejadian yang membuatmu memilih judul itu. Kamu mungkin pernah menatap berkas dua ribu baris tanpa tahu harus mulai dari mana. Mungkin pesanmu disalahpahami dan seharian orang mengerjakan hal yang keliru.',
          'Tuliskan kejadiannya dalam tiga kalimat, lalu cocokkan dengan tabel berikut.') +
        table(['Judulmu tentang', 'Yang mungkin sedang kamu rasakan', 'Tempat berlatih yang dekat'],
          ['Membaca kode', 'Sering tersesat di proyek besar', 'Ikuti satu tombol dari layar sampai tersimpan'],
          ['Menulis pesan', 'Sering ditanya balik atau salah dipahami', 'Tambahkan contoh di setiap laporan'],
          ['Bertanya', 'Masih menahan pertanyaan', 'Satu pertanyaan setiap hari kepada satu orang'],
          ['Rencana yang berubah', 'Pekerjaanmu pernah dibatalkan', 'Tanyakan arah tiap beberapa hari'],
          ['Mengelola waktu dan lelah', 'Sudah lama tidak pulang tepat waktu', 'Bicarakan beban dengan atasan']) +
        p('Tabel ini tidak mendiagnosis siapa pun. Ia hanya mengajakmu memperhatikan kemungkinan bahwa kelas itu, untuk saat ini, muridnya adalah kamu.') +
        p('Kejadian itu juga bisa berupa sesuatu yang berjalan baik. Barangkali seseorang pernah menunjukkan cara membaca kode dari ujung ke ujung, dan sejak itu pekerjaanmu terasa lebih ringan. Judul yang lahir dari rasa terima kasih sama sahnya dengan yang lahir dari luka.') },
      { id: 'pertemuan', title: 'Isi pertemuan pertamanya', body:
        p('Judul mudah dibuat. Pertemuan pertama lebih sulit, dan lebih banyak bercerita. Coba rancang sembilan puluh menit itu tanpa ceramah.') +
        story('Contoh: “Membaca Kode Orang Lain”', 'Rancangan khayalan untuk memancing milikmu. Pembagian menitnya hanya perkiraan.',
          { at: '15 menit', title: 'Jalankan tanpa membaca', text: 'Pakai aplikasinya dulu. Kode belum boleh dibuka.' },
          { at: '20 menit', title: 'Tebak di kertas', text: 'Gambar kira-kira bagian apa saja yang ada di dalamnya.' },
          { at: '30 menit', title: 'Telusuri satu jalan', text: 'Dari satu tombol sampai datanya tersimpan. Berdua.', tag: 'berpasangan', mood: 'up' },
          { at: '15 menit', title: 'Cocokkan gambar', text: 'Mana tebakan yang meleset?' },
          { at: '10 menit', title: 'Tulis satu kalimat', text: 'Penjelasan untuk orang yang akan membacanya sesudahmu.', mood: 'up' }) +
        p('Ketika menyusun milikmu, perhatikan bagian mana yang langsung bisa kamu isi. Itu berarti kamu sudah lebih menguasainya daripada yang kamu kira. Bagian yang kosong menunjukkan apa yang masih ingin kamu pelajari dari orang lain.') +
        p('Lihat bahwa tidak ada penjelasan panjang di sana. Orang belajar membaca kode dengan membacanya, lalu mengetahui di mana dugaannya meleset. Pakai ukuran yang sama untuk rancanganmu: di menit keberapa muridnya mulai mengerjakan sesuatu?') },
      { id: 'jawaban', title: 'Apa yang terbaca dari rancanganmu', body:
        ul(b('Isinya penuh latihan.') + ' Kamu percaya keterampilan itu bisa dilatih. Kamu sendiri mungkin sudah menemukan caranya. Bagikan ke satu orang.',
          b('Isinya penuh nasihat.') + ' Kamu tahu apa yang penting, tetapi belum tahu cara mencapainya. Cari orang yang melakukannya dengan baik dan amati langkahnya.',
          b('Isinya penuh peringatan.') + ' Ada pengalaman yang masih mengganjal. Menceritakannya kepada orang yang kamu percaya mungkin lebih menolong daripada membuat kelas.',
          b('Kamu tidak menemukan judul apa pun.') + ' Bisa jadi jalurmu memang sudah cukup lengkap. Bisa juga kamu masih terlalu dekat dengan masa itu. Coba lagi beberapa bulan kemudian.') },
      { id: 'dua', title: 'Lalu dua judul sisanya', body:
        p('Lihat kembali judul kedua dan ketiga. Apakah ketiganya punya benang yang sama? “Bertanya”, “menulis pesan”, dan “rapat” semuanya tentang bercakap-cakap. “Membaca kode”, “mencari bug”, dan “memahami data” semuanya tentang mengenali sesuatu yang sudah ada.',
          'Benang itu bisa menjadi arah belajarmu untuk beberapa bulan. Lebih enak dijalani daripada daftar panjang yang disusun orang lain, sebab asalnya dari kejadianmu sendiri.') },
      { id: 'langkah', title: 'Adakan kelasnya, versi paling kecil', body:
        p('Pilih satu latihan dari rancanganmu dan kerjakan dalam sepekan ini. Kalau bisa, ajak satu orang. Dua orang yang menelusuri satu tombol sambil minum kopi sudah merupakan kelas yang sah.',
          'Kalau kamu sedang mengajar atau membimbing orang, bawa pertanyaan ini kepada mereka: “Apa yang ingin kamu pelajari, tetapi tidak ada mata pelajarannya?” Jawabannya mungkin jauh dari dugaanmu. Kalau kamu masih sekolah, tanyakan pertanyaan yang sama kepada kakak tingkat yang baru setahun bekerja. Ingatan mereka masih segar.') +
        quote('“Mata pelajaran yang kubutuhkan sekarang: ____. Pertemuan pertamanya hari ____, bersama ____.”') +
        p('Isi tiga garis kosong itu sebelum halaman ini kamu tutup.') },
    ],
  },
];
