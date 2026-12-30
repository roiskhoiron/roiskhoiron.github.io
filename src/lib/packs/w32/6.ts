import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, iceberg, receipt, stack, dots, cycle, anatomy, range } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w32-31-tanda-bunga-terlalu-besar',
    title: 'Empat Tanda Bunga Utang Teknismu Sudah Terlalu Besar',
    excerpt: 'Utang teknis selalu ada. Yang perlu diawasi adalah saat bunganya mulai mengatur apa yang boleh dikerjakan. Empat tanda ini muncul lebih dulu.',
    tags: ['Utang teknis', 'Tim'],
    lead: 'Pemilik kursus bahasa bertanya apakah jadwal bisa ditampilkan dalam dua zona waktu. Permintaannya masuk akal. Timmu saling melirik, lalu seseorang berkata, “Nanti dulu, ya.” Tidak ada yang menjelaskan kenapa.',
    sections: [
      { id: 'pokok', title: 'Dua angka yang sering dicampur', body:
        p('Setiap kali tim melewati suatu pekerjaan supaya cepat selesai, ada yang tertinggal: hitungan yang disalin, tes yang tidak ditulis, nama yang dibiarkan membingungkan. Itulah pokoknya. Ukurannya kira-kira sebesar waktu yang dibutuhkan untuk membereskannya sekarang.',
          'Bunganya adalah waktu tambahan yang kamu bayar pada setiap perubahan sesudahnya, selama pokok itu belum dibereskan. Tim biasanya sibuk membicarakan pokok, karena kode yang jelek mudah dilihat. Padahal yang membuat pekan-pekanmu terasa berat adalah bunganya.',
          'Bunga tidak mengirim surat tagihan. Ia muncul sebagai pola, dan empat pola berikut cukup mudah dikenali.') },
      { id: 'empat', title: 'Empat pola yang layak dicatat', body:
        ol(`${b('Permintaan kecil selalu menyentuh banyak berkas, dan berkasnya itu-itu saja.')} Menambah tingkat kelas, mengganti nama ruang, menampilkan foto pengajar: ketiganya melewati enam berkas yang sama.`,
          `${b('Perkiraan meleset dengan alasan yang serupa.')} “Ternyata ada di tempat lain juga” terucap untuk ketiga kalinya bulan ini.`,
          `${b('Orang baru yang cakap ikut melambat.')} Pekan pertama ia cepat di proyek contoh. Begitu masuk ke aplikasi utama, kecepatannya menyusut menjadi sama dengan yang lain.`,
          `${b('Tim mulai menolak permintaan kecil karena takut.')} Idenya bagus, semua setuju, dan tetap tidak dikerjakan.`) +
        p('Pola keempat yang paling serius. Tiga yang pertama membuatmu lambat. Yang keempat membuat aplikasinya berhenti tumbuh, dan orang di luar tim tidak pernah tahu bahwa ada ide yang mati di ruang rapat.') },
      { id: 'urut', title: 'Tanda muncul berurutan', body:
        story('Dari terasa ke terlihat', 'Garis waktu contoh di aplikasi kursus bahasa.',
          { at: 'Bulan 1', title: 'Berkas yang sama', text: 'Beberapa tiket melewati enam berkas serupa. Belum ada yang curiga.' },
          { at: 'Bulan 4', title: 'Perkiraan meleset', text: 'Dua hari menjadi empat. Dianggap kurang teliti.' },
          { at: 'Bulan 7', title: 'Orang baru melambat', text: 'Dianggap masih belajar.', mood: 'down' },
          { at: 'Bulan 10', title: 'Ide ditolak', text: 'Zona waktu ganda “nanti dulu”.', tag: 'baru terasa', mood: 'down' }) +
        p('Pada setiap titik ada penjelasan lain yang terdengar wajar. Karena itu tandanya jarang dihubungkan. Kalau dilihat berjejer, keempatnya menunjuk ke tempat yang sama, dan peringatan pertamanya sudah datang berbulan-bulan sebelumnya.') },
      { id: 'baca', title: 'Berapa tanda yang cukup untuk bertindak?', body:
        p('Satu tanda belum berarti apa-apa. Perkiraan bisa meleset karena permintaannya berubah. Orang baru bisa melambat karena tidak ada yang sempat menemani. Yang perlu diperhatikan adalah beberapa tanda di tempat yang sama.') +
        table(['Yang kamu lihat', 'Yang sebaiknya dilakukan'],
          ['Satu tanda, sekali', 'Catat di tiketnya, lanjut bekerja'],
          ['Satu tanda, berulang', 'Cari berkas yang terlibat'],
          ['Dua tanda, tempat sama', 'Bicarakan di tim, siapkan contoh tiket'],
          ['Tiga atau lebih, tempat sama', 'Usulkan perbaikan dengan ukuran dan waktu']) +
        p('Kata kuncinya adalah tempat, dan tempat itu harus bisa disebut namanya. Tiga tanda yang tersebar di tiga modul berbeda mungkin menunjuk ke hal lain, misalnya proses yang berubah atau tim yang kelelahan.') },
      { id: 'bukan', title: 'Penyebab lain yang memberi gejala mirip', body:
        p('Sebelum menyebut kata bunga di depan orang, singkirkan dulu tiga dugaan lain. Mungkin persetujuannya bertambah: tiket selesai dalam sehari, lalu menunggu tiga hari di meja seseorang. Mungkin pengujiannya sekarang lebih teliti, dan itu pilihan yang baik. Mungkin permintaannya sendiri yang membesar tanpa disadari.',
          'Cara membedakannya mudah. Lihat di mana waktunya habis. Kalau sebagian besar habis untuk mencari tempat, mengubah kembaran, dan memperbaiki hal yang ikut rusak, jejaknya menuju ke kode. Kalau habis untuk menunggu, merapikan kode tidak akan mengubah apa-apa.',
          'Pada aplikasi kursus bahasa tadi, menampilkan zona waktu hanya butuh satu perhitungan. Yang membuat tim mundur adalah enam layar yang masing-masing menulis jam dengan caranya sendiri. Itu bunga, dan sekarang kamu bisa menyebutkan tempatnya kepada pemilik kursus dengan tenang.') },
      { id: 'kecuali', title: 'Kode jelek yang tidak berbunga', body:
        p('Pola-pola tadi juga berguna untuk membebaskanmu dari rasa bersalah. Modul cetak sertifikat yang kusut tetapi tidak pernah disentuh tidak akan memunculkan satu tanda pun. Ia jelek dan gratis. Aplikasi yang akan dihentikan tahun depan juga tidak perlu dirapikan, walaupun keempat tandanya menyala, karena tidak banyak lagi perubahan yang akan membayar bunganya.',
          'Sebaliknya, kode yang tampak rapi bisa berbunga besar. Enam salinan yang masing-masing ditulis dengan indah tetap harus diubah enam kali.') },
      { id: 'mulai', title: 'Lima tiket terakhirmu', body:
        p('Ambil lima tiket kecil terakhir. Di samping masing-masing, tulis berkas apa saja yang tersentuh. Kalau ada berkas yang muncul di tiga tiket atau lebih, lingkari.',
          'Lalu tanyakan satu hal kepada timmu di pertemuan berikutnya: “Permintaan apa yang belakangan kita tolak atau kita tunda karena bagian ini?” Beri waktu diam beberapa detik. Kalau ada satu saja yang menyebut contoh, kamu sudah menemukan tempat bunganya dibayar, beserta alasan yang mudah dipahami oleh pemilik kursus.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w32-32-ide-bagus-ditolak-karena-takut',
    title: 'Idenya Bagus, Semua Mengangguk, Lalu Timmu Berkata “Jangan Dulu”',
    excerpt: 'Ada saat ketika penolakan tidak ada hubungannya dengan mutu ide. Kenali ketakutan di baliknya dan ubah menjadi jawaban yang bisa dipakai.',
    tags: ['Komunikasi', 'Utang teknis'],
    lead: 'Pengusulnya bertanya, “Kenapa?” Pertanyaan yang wajar. Kamu tahu jawabannya, dan jawabannya tidak enak diucapkan: kalian takut menyentuh bagian itu.',
    sections: [
      { id: 'rapat', title: 'Diam yang terlalu lama', body:
        p('Tempat penitipan hewan memakai aplikasi yang timmu rawat. Petugas depan mengusulkan sesuatu yang sederhana: tampilkan nama penjaga yang sedang bertugas di halaman titipan. Pemilik kucing sering menanyakannya lewat telepon, dan petugas harus berjalan ke belakang untuk memastikan.',
          'Semua orang mengangguk. Idenya murah, berguna, dan jelas pemakainya. Lalu tim teknis saling melirik. “Sebaiknya jangan dulu,” kata seseorang. “Kenapa?” tanya petugas itu. Tidak ada yang menjawab.',
          'Kamu ingat terakhir kali halaman titipan diubah. Jadwal makan tiga hewan hilang dari layar selama satu malam.') },
      { id: 'terjadi', title: 'Apa yang baru saja terjadi', body:
        p('Ide itu tidak dinilai. Yang dinilai adalah tempatnya. Timmu sudah belajar dari pengalaman bahwa menyentuh halaman titipan berarti malam yang panjang, dan pelajaran itu sekarang bekerja secara otomatis, bahkan sebelum ada yang membuka kode.',
          'Rasa takut semacam ini masuk akal. Ia lahir dari kejadian nyata. Masalahnya, dari luar ia terlihat seperti kemalasan atau ketidaksukaan. Petugas depan akan pulang dengan kesimpulan bahwa usulnya jelek, dan mungkin tidak akan mengusulkan apa pun lagi.') +
        iceberg('Di balik “jangan dulu”', 'Pengusul hanya mendengar bagian atasnya.', '“Sebaiknya jangan dulu”',
          'Kejadian buruk terakhir di halaman itu', 'Tidak ada tes untuk jadwal makan', 'Hanya satu orang yang paham susunannya', 'Malu mengakui kita takut pada kode sendiri') },
      { id: 'tanda', title: 'Bahasa yang dipakai untuk menutupi takut', body:
        table(['Yang terucap', 'Yang mungkin dimaksud'],
          ['“Nanti sekalian saja.”', 'Kami berharap ini dilupakan'],
          ['“Dampaknya besar.”', 'Kami tidak tahu apa saja yang tersentuh'],
          ['“Belum prioritas.”', 'Kami tidak ingin membuka berkas itu'],
          ['“Secara teknis sulit.”', 'Perubahannya mudah, akibatnya yang sulit ditebak']) +
        p('Setiap kalimat di kolom kiri kadang memang benar dan jujur. Ia menjadi tanda ketika diucapkan sebelum ada yang memeriksa apa pun.') },
      { id: 'sepuluh', title: 'Yang bisa dilakukan sebelum rapat berakhir', body:
        p('Kamu tidak perlu menyetujui usul itu saat ini juga. Cukup ubah penolakan yang kabur menjadi pekerjaan yang jelas.') +
        chat('Dua menit yang mengubah suasana', 'Kejujurannya spesifik, dan ada waktu untuk kabar berikutnya.',
          { who: 'Petugas', text: 'Kenapa jangan dulu?' },
          { who: 'Kamu', text: 'Idenya bagus. Halaman itu yang rapuh. Terakhir diubah, jadwal makan sempat hilang semalam.', me: true },
          { who: 'Petugas', text: 'Oh iya, aku ingat malam itu.' },
          { who: 'Kamu', text: 'Beri aku sampai Kamis. Aku cek apa saja yang tersentuh, lalu kubawa dua pilihan.', me: true }) +
        p('Mengaku bahwa sebuah halaman rapuh terasa seperti membuka aib. Kenyataannya petugas itu sudah tahu, karena malam itu ia yang menelepon para pemilik hewan. Yang belum ia tahu adalah bahwa kejadian tersebut masih mempengaruhi keputusan hari ini.') },
      { id: 'cek', title: 'Memeriksa sebelum hari Kamis', body:
        p('Rasa takut membesar di tempat yang gelap, jadi nyalakan lampunya. Sisihkan satu atau dua jam untuk menjawab hal yang sebenarnya bisa diketahui: berkas apa saja yang membentuk halaman titipan, apa yang terjadi pada malam jadwal makan hilang, dan apakah sebabnya sudah dibetulkan atau hanya ditambal.',
          'Hasilnya bisa mengejutkan ke dua arah. Mungkin sebabnya sudah lama beres, dan tim hanya mewarisi ketakutannya. Mungkin juga keadaannya lebih rapuh dari dugaan. Apa pun jawabannya, kamu sekarang membawa fakta. Kalimat “aku cek, ada dua hal yang bisa rusak” terdengar jauh berbeda dari “dampaknya besar”.',
          'Libatkan orang yang paling takut dalam pemeriksaan itu. Ia biasanya mengingat rincian yang tidak tertulis di mana pun, dan setelah melihatnya bersama, ketakutannya sering mengecil menjadi ukuran yang wajar.') },
      { id: 'kamis', title: 'Dua pilihan untuk hari Kamis', body:
        vs('Dari penolakan ke pilihan', 'Pilihan kecil', 'Pilihan yang membereskan',
          ['Nama penjaga di halaman terpisah', 'Nama penjaga di halaman titipan'],
          ['Setengah hari', 'Empat hari, termasuk tes jadwal makan'],
          ['Halaman rapuh tidak disentuh', 'Halaman itu aman untuk permintaan berikutnya'],
          ['Petugas membuka dua layar', 'Semuanya di satu layar']) +
        p('Angkanya contoh. Kedua pilihan itu jujur dan bisa dibandingkan oleh orang yang tidak membaca kode. Kalau yang dipilih adalah yang kecil, catat bahwa ini permintaan yang membelok karena halaman titipan. Setelah tiga catatan serupa, usul untuk membereskannya akan menjelaskan dirinya sendiri.') },
      { id: 'simpan', title: 'Buat daftar ide yang tertahan', body:
        p('Sebelum pulang, buka catatan tim dan tulis satu baris: tanggal, idenya, siapa yang akan terbantu, dan bagian kode yang membuat kalian mundur. Tanyakan kepada rekan apakah ada ide lain yang nasibnya sama.',
          'Daftar ini berbeda dari daftar utang teknis biasa. Isinya hal yang diinginkan orang dan belum mereka dapatkan. Ketika suatu hari kamu perlu menjelaskan kenapa satu halaman harus dibereskan, daftar itu berbicara dalam bahasa yang dimengerti pemilik usaha: nama penjaga, foto harian, pengingat vaksin, semuanya menunggu di depan pintu yang sama.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w32-33-pokok-dan-bunga',
    title: 'Pokok dan Bunga: Cara Membaca Utang Teknis dengan Tenang',
    excerpt: 'Perdebatan soal kode jelek sering buntu karena yang dibahas hanya pokoknya. Pisahkan dua angka, dan keputusannya menjadi jauh lebih mudah.',
    tags: ['Utang teknis', 'Konsep'],
    lead: 'Dua orang di timmu berdebat. Yang satu berkata modul ongkos harus dibereskan karena berantakan. Yang lain berkata masih jalan. Keduanya benar, dan keduanya sedang membicarakan angka yang keliru.',
    sections: [
      { id: 'pisah', title: 'Dua pertanyaan, dua jawaban', body:
        p('Pada pinjaman uang, kamu bisa bertanya berapa sisa pinjamannya dan berapa yang harus dibayar setiap bulan. Dua angka itu menjawab hal yang berbeda. Seseorang dengan pinjaman besar berbunga nyaris nol bisa tidur nyenyak. Orang dengan pinjaman kecil berbunga harian tidak.',
          'Kode punya dua pertanyaan yang sama. Pokoknya: berapa lama membereskan ini sekarang? Bunganya: berapa waktu tambahan yang kita keluarkan karena belum dibereskan? “Kodenya jelek sekali” menjawab pertanyaan pertama. Keputusan untuk bertindak bergantung pada yang kedua.') },
      { id: 'contoh', title: 'Toko bunga dengan dua utang', body:
        p('Aplikasi sebuah toko bunga punya dua masalah lama. Pencetak kartu ucapan ditulis dengan pustaka yang sudah ditinggalkan, dan membereskannya butuh sepuluh hari. Penghitung ongkos antar disalin di tiga tempat, dan menyatukannya butuh dua hari.') +
        table(['Ukuran', 'Kartu ucapan', 'Ongkos antar'],
          ['Pokok', '10 hari', '2 hari'],
          ['Disentuh', 'sekali setahun', 'dua kali sebulan'],
          ['Tambahan tiap kali', 'setengah hari', 'setengah hari'],
          ['Bunga setahun', 'setengah hari', '12 hari'],
          ['Balik modal', 'sekitar 20 tahun', 'sekitar 2 bulan']) +
        p('Angkanya contoh, dan baris terakhir yang paling menolong. Utang ongkos lunas dalam waktu yang bisa kamu rasakan. Utang kartu ucapan baru terbayar setelah tokonya mungkin sudah berganti aplikasi. Yang besar menunggu, yang kecil dilunasi sekarang.') },
      { id: 'kenapa', title: 'Kenapa kita cenderung melihat pokoknya', body:
        p('Pokok terlihat dalam satu kali pandang. Kamu membuka berkas, mengernyit, dan langsung punya pendapat. Bunga tersebar di puluhan tiket yang judulnya tidak pernah menyebut “ongkos antar disalin tiga kali”. Tanpa sengaja mencarinya, kamu hanya merasa sibuk.',
          'Ada juga soal bahasa. “Kode ini jelek” adalah penilaian, jadi orang membalasnya dengan penilaian lain. “Kita kehilangan setengah hari setiap kali tarif berubah, dan bulan ini berubah dua kali” adalah kejadian. Orang bisa memeriksa, membantah angkanya, dan akhirnya sepakat.') },
      { id: 'taksir', title: 'Menaksir bunga tanpa alat apa pun', body:
        p('Ambil dua tiket terakhir yang melewati bagian itu. Untuk masing-masing, tanyakan kepada pengerjanya: berapa lama seandainya hanya ada satu tempat yang harus diubah? Kurangi waktu nyatanya dengan jawaban itu. Rata-rata selisihnya adalah tambahan tiap kali.',
          'Lalu kalikan dengan seberapa sering bagian itu disentuh. Untuk toko bunga, tarif berubah menjelang hari raya dan setiap kali ada kecamatan baru, jadi dua kali sebulan terasa masuk akal. Sebutkan asal angkanya ketika menyampaikannya. Pendengar yang tahu dari mana sebuah taksiran datang akan membantu memperbaikinya, sedangkan angka tanpa asal hanya mengundang perdebatan baru.',
          'Kalau kedua jawaban itu berbeda jauh, simpan sebagai rentang. “Antara dua jam dan satu hari setiap kali” tetap cukup untuk menentukan urutan, dan jauh lebih jujur daripada angka rata-rata yang kelihatan rapi.') },
      { id: 'ubah', title: 'Bunga bisa berubah tanpa kodenya berubah', body:
        p('Inilah bagian yang sering luput. Pokok kartu ucapan tetap sepuluh hari, tahun ini maupun tahun depan. Tetapi seandainya toko itu mulai menjual kartu bergambar khusus dan desainnya berganti setiap pekan, bunganya melonjak dalam semalam.') +
        dots('Apa yang menaikkan bunga', 'Kesan kasar, dari paling lemah sampai paling kuat pengaruhnya.',
          ['Kodenya bertambah tua', 1, 'Umur saja jarang berpengaruh'],
          ['Orang yang paham pindah', 3, 'Setiap perubahan dimulai dari menebak'],
          ['Permintaan di sana makin sering', 5, 'Bunga dibayar setiap kali lewat'],
          ['Salinannya bertambah', 4, 'Setiap perubahan dikalikan']) +
        p('Karena itu keputusan “biarkan dulu” perlu ditinjau ketika arah usahanya berganti. Alasan yang tepat di bulan Januari bisa gugur di bulan Juni tanpa satu baris kode pun berubah.') },
      { id: 'lain', title: 'Atap yang bocor di dua rumah', body:
        p('Rumah pertama gentengnya tua, warnanya pudar, dan tidak pernah bocor. Rumah kedua hanya punya satu genteng retak, tepat di atas ranjang. Penghuni rumah kedua memindahkan ember setiap hujan, mengeringkan kasur, dan bangun tengah malam.',
          'Kalau hanya melihat atapnya, rumah pertama tampak lebih perlu diperbaiki. Kalau menghitung apa yang dilakukan penghuninya setiap hujan, satu genteng itu menang telak.') },
      { id: 'batas', title: 'Di mana perumpamaan ini berhenti', body:
        ul('Bunga pinjaman tertulis di perjanjian. Bunga kode hanya bisa ditaksir, jadi sebut rentangnya, jangan satu angka yang tampak pasti.',
          'Pinjaman boleh dicicil dengan jumlah berapa pun. Sebagian utang kode tidak bisa dibayar separuh, karena keadaan setengah jadi kadang lebih mahal.',
          'Ada kerugian yang tidak berbentuk waktu, misalnya kebocoran data atau salah tagih. Masukkan sebagai risiko tersendiri, dan jangan dipaksa menjadi jam kerja.') +
        p('Dengan catatan itu, coba pakai pada satu keluhan yang paling sering kamu dengar di tim. Isi tiga hal: berapa hari membereskannya, berapa kali disentuh setahun, dan berapa tambahan setiap kali.',
          'Kalau kamu tidak bisa mengisi angka kedua dan ketiga, berarti perdebatan selama ini berjalan tanpa bahan. Mengisinya dengan taksiran kasar pun sudah mengubah nada percakapan berikutnya.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w32-34-utang-teknis-harus-nol',
    title: 'Mitos: Tim yang Baik Tidak Punya Utang Teknis',
    excerpt: 'Mengejar nol terdengar disiplin, lalu pengguna menunggu tanpa akhir. Sasaran yang lebih sehat: tahu di mana utangnya dan mana yang dibayar dulu.',
    tags: ['Mitos', 'Utang teknis'],
    lead: 'Papan tugas timmu punya kolom khusus bernama “Utang”. Setiap kali satu kartu dipindahkan, dua kartu baru muncul. Seseorang mengusulkan berhenti membuat fitur sampai kolom itu kosong.',
    sections: [
      { id: 'tarik', title: 'Daya tarik angka nol', body:
        p('Nol mudah dimengerti. Kotak masuk kosong, piring kotor habis, utang lunas. Angka itu memberi rasa selesai yang jarang didapat dalam pekerjaan membuat perangkat lunak. Wajar kalau tim yang lelah mendambakannya.',
          'Ada juga keyakinan bahwa utang selalu berasal dari kecerobohan. Kalau semua orang cukup disiplin, pikir kita, utangnya tidak akan ada. Jadi kolom yang penuh terasa seperti rapor yang merah.') },
      { id: 'lahir', title: 'Sebagian utang lahir dari kode yang dulu benar', body:
        p('Aplikasi pelelangan ikan dibuat untuk satu pelabuhan. Kodenya bersih. Nama pelabuhan ditulis langsung, karena memang hanya ada satu. Dua tahun kemudian pelabuhan kedua ingin ikut memakai. Seketika itu puluhan baris yang tadinya wajar berubah menjadi utang.',
          'Tidak ada yang ceroboh. Kenyataannya yang bergerak, dan kode tertinggal di belakangnya. Selama aplikasinya masih dipakai orang, hal seperti ini akan terus terjadi. Satu-satunya aplikasi tanpa jarak dengan kenyataan adalah yang sudah tidak dipakai.') +
        cycle('Kenapa kolomnya terisi lagi', 'Lingkaran ini berjalan di tim yang teliti sekalipun.', 'Aplikasi hidup',
          ['Keputusan', 'cocok dengan keadaan hari itu.'], ['Pemakaian', 'membuka kebutuhan yang tidak terduga.'], ['Perubahan', 'membuat keputusan lama kurang pas.'], ['Penyesuaian', 'membereskan yang mengganggu saja.']) },
      { id: 'harga', title: 'Harga mengejar kolom kosong', body:
        receipt('Struk dua bulan tanpa fitur', 'Contoh untuk aplikasi lelang ikan. Kolom utangnya memang sempat kosong selama tiga hari.', 'pelabuhan kedua memilih aplikasi lain',
          ['Merapikan modul yang jarang dipakai', 'tiga pekan'],
          ['Mengganti pustaka yang masih berfungsi', 'dua pekan'],
          ['Kekeliruan baru akibat perubahan', 'satu pekan'],
          ['Permintaan pelabuhan kedua', 'ditunda dua bulan']) +
        p('Sebagian besar waktu itu dipakai untuk utang yang tidak pernah menagih. Sementara tim merapikan, orang yang membutuhkan sesuatu menunggu, dan menunggu juga punya batas.',
          'Kerugian lain lebih halus. Tim yang mengejar nol akan enggan mengambil jalan pintas yang sebenarnya masuk akal, misalnya versi sederhana untuk menguji apakah sebuah fitur diminati. Semua hal harus sempurna sejak awal, termasuk hal yang akan dibuang.') },
      { id: 'ganti', title: 'Sasaran pengganti: tiga jawaban', body:
        p('Ganti pertanyaan “berapa banyak utang kita?” dengan tiga pertanyaan ini. Tim yang sehat bisa menjawab semuanya dalam satu menit.') +
        ol(`${b('Di mana utang kita?')} Cukup beberapa tempat yang penting, disebut dengan nama berkas atau modulnya.`,
          `${b('Mana yang sekarang paling mahal?')} Dilihat dari tiket yang tertahan pekan-pekan terakhir.`,
          `${b('Mana yang sengaja kita biarkan, dan kenapa?')} Jawaban ini menunjukkan bahwa membiarkan adalah keputusan.`) +
        vs('Kolom yang sama, cara pakai yang berbeda', 'Mengejar nol', 'Mengelola',
          ['Semua kartu setara', 'Kartu diurutkan menurut gangguannya'],
          ['Penuh berarti gagal', 'Penuh berarti jujur'],
          ['Dikerjakan sekaligus', 'Dicicil bersama tiket yang lewat'],
          ['Kartu lama membuat malu', 'Kartu lama yang sepi dihapus']) },
      { id: 'jatah', title: 'Berapa yang wajar dikerjakan?', body:
        p('Tidak ada persentase yang cocok untuk semua tim. Pegangan yang lebih berguna adalah mengaitkan perapian dengan pekerjaan yang sudah ada di antrean. Pelabuhan kedua ingin ikut? Bereskan nama pelabuhan yang tertanam di kode, karena permintaan itu memang melewatinya. Modul lain yang tidak dilewati siapa pun tetap di tempatnya.',
          'Dengan cara ini, perapian selalu punya orang yang menunggu hasilnya, dan ukurannya terbatas dengan sendirinya. Kamu juga tidak perlu meminta izin untuk “bulan perapian” yang sulit dijelaskan. Cukup sebutkan bahwa taksiran fitur sudah memuat pekerjaan menyiapkan jalannya.',
          'Kalau setelah beberapa bulan bunganya tetap naik, barulah minta waktu khusus untuk satu tempat, dengan batas yang jelas dan satu tiket yang akan membuktikan hasilnya.') },
      { id: 'hapus', title: 'Hapus kartu yang tidak pernah menagih', body:
        p('Coba baca kolom utang di papanmu. Untuk setiap kartu, tanyakan kapan terakhir kali hal itu memperlambat seseorang. Kalau tidak ada yang ingat, pindahkan alasannya menjadi komentar singkat di kode, lalu hapus kartunya.',
          'Rasanya seperti curang. Sebenarnya kamu sedang membuat daftarnya bisa dipercaya lagi. Kolom berisi tujuh kartu yang sungguh mengganggu akan dibaca orang. Kolom berisi delapan puluh kartu hanya akan digulir.') },
      { id: 'benar', title: 'Bagian yang memang harus mendekati nol', body:
        p('Ada wilayah yang tidak boleh ditawar. Celah keamanan yang sudah diketahui, hitungan uang yang keliru, dan cadangan data yang tidak pernah diuji pemulihannya sebaiknya tidak menginap lama di kolom mana pun. Menyebutnya “utang” membuatnya terdengar bisa dicicil. Perlakukan sebagai kerusakan.',
          'Pada proyek kecil yang baru dimulai, menjaga semuanya rapi juga murah, dan kebiasaan itu layak dipelihara selama bisa. Hanya saja jangan menjadikannya ukuran harga diri ketika aplikasinya tumbuh.',
          'Hari ini, pilih tiga kartu tertua di kolom utangmu dan uji dengan pertanyaan tadi. Kemungkinan besar setidaknya satu bisa dihapus sebelum makan siang.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w32-35-periksa-empat-tanda',
    title: 'Memeriksa Empat Tanda pada Satu Bagian Aplikasi',
    excerpt: 'Pilih satu bagian, jawab empat pertanyaan dengan bukti, lalu tentukan: dibawa ke rapat, dicatat, atau dibiarkan. Contohnya dikerjakan sampai selesai.',
    tags: ['Praktik', 'Utang teknis'],
    lead: 'Siapkan tiga puluh menit, riwayat tiket, dan satu rekan yang jujur. Di akhir latihan kamu akan punya jawaban untuk satu bagian aplikasi, lengkap dengan kalimat untuk menyampaikannya.',
    sections: [
      { id: 'pilih', title: 'Batasi ke satu bagian', body:
        p('Memeriksa seluruh aplikasi akan menghasilkan jawaban “ya” untuk semuanya dan tidak berguna untuk apa pun. Pilih satu bagian yang bisa disebut dengan kata benda sehari-hari. Contoh yang dipakai di sini adalah pengajuan surat pada aplikasi kelurahan: warga mengisi permohonan, petugas memeriksa, surat dicetak.',
          'Tulis batasnya dalam satu baris, misalnya “semua yang terjadi sejak warga menekan Ajukan sampai suratnya tercetak”. Batas ini mencegah pembicaraan melebar ke halaman masuk atau laporan tahunan.') },
      { id: 'empat', title: 'Empat pertanyaan dan tempat mencari buktinya', body:
        table(['Pertanyaan', 'Cari di mana', 'Yang membuatnya “ya”'],
          ['Permintaan kecil selalu menyentuh banyak berkas?', 'Lima tiket kecil terakhir', 'Berkas yang sama muncul di tiga tiket'],
          ['Perkiraan meleset dengan alasan yang sama?', 'Komentar di tiket yang terlambat', 'Alasannya bisa ditulis dalam satu kalimat'],
          ['Orang baru yang cakap ikut melambat?', 'Tanya orang terakhir yang bergabung', 'Ia cepat di bagian lain'],
          ['Pernah menolak ide bagus karena takut?', 'Tanya orang yang biasa mengusulkan', 'Ada satu ide yang bisa disebut']) +
        p('Pertanyaan keempat sebaiknya dijawab oleh orang di luar tim teknis. Kamu mungkin sudah lupa pernah menolak. Pengusulnya biasanya masih ingat.') },
      { id: 'isi', title: 'Mengisi untuk pengajuan surat', body:
        p(`${b('Berkas yang sama.')} Lima tiket terakhir dibuka. Berkas pembentuk isi surat muncul di empat di antaranya, termasuk tiket yang hanya mengubah nama jabatan. Jawabannya ya.`,
          `${b('Perkiraan.')} Tiga tiket terlambat. Dua alasannya sama: “surat keterangan usaha ternyata punya susunan sendiri”. Yang ketiga karena menunggu tanda tangan contoh. Jawabannya ya, dengan catatan.`,
          `${b('Orang baru.')} Rekan yang bergabung dua bulan lalu lancar mengerjakan halaman antrean, dan butuh lima hari untuk menambah satu jenis surat. Ketika ditanya, ia berkata sebagian besar waktunya habis untuk mencari di mana kalimat suratnya disusun. Ya.`,
          `${b('Ide yang ditolak.')} Petugas loket pernah meminta tombol pratinjau sebelum cetak. Ditunda sejak lama, dan tidak ada yang bisa menjelaskan sebabnya. Ya.`) +
        p('Empat dari empat. Perhatikan bahwa setiap jawaban membawa satu contoh yang bisa diperiksa. Tanpa contoh, tulis “tidak tahu”, jangan “ya”.') },
      { id: 'putus', title: 'Dari jumlah ke keputusan', body:
        stack('Tangga tindakan', 'Dibaca dari bawah. Naik satu anak tangga hanya kalau buktinya ada.',
          { name: 'Tiga atau empat “ya”', does: 'Bawa ke rapat berikutnya dengan usul berukuran jelas.', without: 'bunganya terus dibayar tanpa keputusan' },
          { name: 'Dua “ya”', does: 'Kumpulkan dua contoh tiket lagi, lalu periksa ulang.', without: 'usulmu mudah dipatahkan' },
          { name: 'Satu “ya”', does: 'Catat, lihat lagi bulan depan.', without: 'pola yang baru tumbuh terlewat' }) +
        p('Batas tiga ini hanya kesepakatan praktis, jadi pakailah dengan akal sehat. Satu “ya” pada pertanyaan keempat, dengan ide yang sangat dibutuhkan warga, bisa lebih mendesak daripada tiga yang lain.') },
      { id: 'sampaikan', title: 'Menyampaikannya dalam satu menit', body:
        anatomy('Pembuka di rapat', 'Empat potong, tanpa istilah teknis.',
          ['Setiap perubahan pada surat sekarang makan tiga sampai lima hari, termasuk ganti nama jabatan.', 'Kejadian yang sudah dirasakan semua orang.'],
          ['Sebabnya kalimat surat disusun di enam tempat.', 'Satu sebab, satu kalimat.'],
          ['Akibatnya pratinjau yang diminta loket tertunda terus.', 'Menghubungkan ke orang yang menunggu.'],
          ['Aku minta empat hari untuk menyatukannya, lalu pratinjau dikerjakan sesudahnya.', 'Permintaan yang bisa dijawab ya atau tidak.']) +
        p('Hindari menyebut “kodenya jelek”. Kalimat itu mengundang pertanyaan siapa yang menulisnya, dan waktumu akan habis di sana.') },
      { id: 'jujur', title: 'Dua cara menguji jawabanmu', body:
        p('Pertama, isi lembar yang sama untuk satu bagian yang menurutmu sehat, misalnya halaman antrean. Kalau hasilnya juga empat “ya”, ukuranmu terlalu longgar, atau masalahnya ada pada cara kerja tim secara keseluruhan.',
          'Kedua, minta rekan yang tidak setuju denganmu untuk mengisi tanpa melihat jawabanmu. Bicarakan hanya baris yang berbeda. Perbedaan itu biasanya datang dari contoh yang belum kamu ketahui, dan setelah digabungkan lembarnya menjadi jauh lebih kuat untuk dibawa ke rapat.',
          'Kalau setelah dibicarakan kalian tetap berbeda pendapat, tulis kedua jawabannya. Rapat bisa memutuskan dengan perbedaan yang terbuka. Yang menyulitkan adalah perbedaan yang baru muncul setelah pekerjaannya dimulai.') },
      { id: 'salin', title: 'Lembar untuk disalin', body:
        checks('Periksa satu bagian: [nama bagian]',
          'Berkas yang sama muncul di tiga dari lima tiket kecil. Contoh: [tiket].',
          'Perkiraan meleset dengan alasan serupa. Alasannya: [satu kalimat].',
          'Orang baru yang cakap melambat di sini. Kata mereka: [kutipan].',
          'Ada ide bagus yang ditolak atau ditunda. Idenya: [ide], pengusulnya: [peran].',
          'Tanggal pemeriksaan berikutnya sudah ditulis.') +
        p('Ulangi untuk bagian yang sama tiga bulan setelah diperbaiki. Kalau jumlah “ya” turun, perbaikannya terbukti. Kalau tetap, kamu mungkin membereskan tempat yang keliru, dan lembar pertama akan membantu mencari yang benar.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w32-36-kapan-kamu-sadar-bunganya-besar',
    title: 'Kapan Kamu Sadar Kode Itu Sudah Tidak Bisa Ditunda?',
    excerpt: 'Biasanya ada satu kejadian yang membuat semua orang sepakat. Telusuri mundur dari sana, dan temukan tanda yang waktu itu kamu lewatkan.',
    tags: ['Refleksi', 'Utang teknis'],
    lead: 'Ingat hari ketika tidak ada lagi yang membantah. Mungkin tenggatnya terlewat, mungkin seorang rekan mengajukan pindah, mungkin kamu sendiri yang menutup laptop dan berkata, “Ini tidak bisa begini terus.”',
    sections: [
      { id: 'hari', title: 'Tuliskan hari itu', body:
        p('Pilih satu bagian kode yang akhirnya dibenahi, atau akhirnya disepakati harus dibenahi. Tulis kejadian yang mengubah pendapat semua orang. Siapa yang ada di sana? Apa kalimat yang diucapkan? Apa yang sedang ditunggu?',
          'Usahakan menulis adegan. “Kodenya sudah parah” adalah kesimpulan. “Jam sembilan malam, tiga orang mencari kenapa jadwal siaran ganda, dan penyiarnya sudah duduk di studio” adalah kejadian. Dari kejadian kamu bisa berjalan mundur.') },
      { id: 'mundur', title: 'Berjalan mundur dari sana', body:
        p('Sekarang tanyakan: tiga bulan sebelumnya, apa yang sudah terlihat? Enam bulan sebelumnya? Berikut contoh dari sebuah radio komunitas yang jadwal siarannya bentrok.') +
        story('Jejak ke belakang', 'Dibaca dari kejadian besar menuju tanda yang paling awal.',
          { at: 'Hari itu', title: 'Dua acara di jam yang sama', text: 'Semua orang sepakat jadwal harus dibenahi.', mood: 'down' },
          { at: '3 bulan', title: 'Tambah acara, tiga hari', text: 'Dianggap biasa karena sedang ramai.' },
          { at: '6 bulan', title: 'Usul siaran ulang ditolak', text: '“Nanti jadwalnya kacau,” kata seseorang.', tag: 'tanda jelas' },
          { at: '9 bulan', title: 'Kode jadwal disalin', text: 'Supaya halaman mitra selesai malam itu.' }) +
        p('Hampir selalu ada satu titik di tengah yang sekarang tampak terang benderang. Lingkari titik itu di ceritamu, lalu beri tanggal kira-kira.') },
      { id: 'kenapa', title: 'Kenapa waktu itu dilewatkan?', body:
        ul(`${b('Tidak ada yang mengucapkannya.')} Beberapa orang merasakan hal yang sama dan mengira hanya dirinya. Timmu butuh tempat rutin untuk keluhan kecil, lima menit saja.`,
          `${b('Sudah diucapkan, tetapi terdengar seperti mengeluh.')} Kalimatnya mungkin tidak membawa contoh. “Capek dengan modul jadwal” mudah diabaikan. “Dua tiket pekan ini tertahan di sana” lebih sulit.`,
          `${b('Didengar, lalu kalah oleh yang mendesak.')} Ini paling umum. Tandanya diakui dan tidak pernah mendapat tanggal.`,
          `${b('Kamu sendiri yang meredamnya.')} Mungkin karena kamu yang menulis kodenya, atau karena tidak ingin terlihat tidak sanggup.`) +
        p('Jawaban terakhir berat diakui. Kalau itu jawabanmu, kamu baru saja menemukan alasan kenapa orang lain mungkin juga diam.') },
      { id: 'siapa', title: 'Siapa yang tahu lebih dulu?', body:
        p('Dalam banyak cerita ada seseorang yang sudah merasakannya jauh sebelum rapat besar itu. Petugas yang membuat catatan tangan karena layarnya tidak dipercaya. Orang baru yang bertanya kenapa sesuatu dilakukan dua kali. Penguji yang selalu meminta tambahan waktu untuk satu halaman.',
          'Siapa orang itu dalam kejadianmu? Apa yang mereka lakukan, dan apakah ada yang bertanya? Nama peran mereka adalah alat peringatan dini yang sudah kamu miliki. Tidak perlu membangun apa pun, cukup menyapa mereka secara teratur.') },
      { id: 'pantas', title: 'Bagaimana kalau tandanya ternyata tidak ada?', body:
        p('Kadang kamu berjalan mundur dan tidak menemukan apa-apa. Kode itu tenang selama bertahun-tahun, lalu satu hari kebutuhan berubah mendadak dan semuanya macet. Itu juga cerita yang sah. Radio yang tiba-tiba harus bersiaran di dua kota memang akan menemukan banyak hal yang tidak dirancang untuk itu.',
          'Kalau begitu keadaannya, jangan memaksa diri menemukan kesalahan. Pelajarannya ada di tempat lain: seberapa cepat kabar tentang rencana dua kota itu sampai ke telingamu? Kalau kamu mendengarnya paling akhir, yang perlu dibenahi adalah jalur kabarnya. Menghadiri satu obrolan perencanaan setiap bulan bisa lebih berguna daripada satu pekan merapikan kode yang sebenarnya baik-baik saja.') },
      { id: 'ambang', title: 'Seberapa cepat kamu bereaksi?', body:
        range('Jarak dari tanda pertama ke tindakan', 'Contoh dari tiga kejadian di satu tim. Isi dengan kejadianmu sendiri.', 'bulan', 12,
          { name: 'Jadwal siaran', from: 0, to: 9, note: 'setelah bentrok' },
          { name: 'Daftar pendengar', from: 0, to: 4, note: 'setelah rekan mengeluh' },
          { name: 'Arsip rekaman', from: 0, to: 1, note: 'dibahas saat pertama melambat' }) +
        p('Kalau kamu bisa mengingat dua atau tiga kejadian, bandingkan jaraknya. Apa yang membedakan yang cepat dengan yang lambat? Sering kali jawabannya sederhana: pada yang cepat, ada satu orang yang menulis tandanya di tempat yang dibaca semua orang.',
          'Jangan menargetkan jarak nol. Bereaksi pada setiap gejala akan membuat timmu merapikan terus tanpa henti. Sasaran yang wajar adalah tidak perlu menunggu malam yang buruk.') },
      { id: 'sekarang', title: 'Lihat ke hari ini', body:
        p('Sekarang bagian yang paling berguna. Bayangkan setahun dari sekarang kamu menulis cerita serupa tentang bagian lain di aplikasimu. Bagian mana itu? Tanda apa yang sudah ada hari ini, yang nanti akan membuatmu berkata, “Sebenarnya waktu itu sudah kelihatan”?') +
        quote('Bagian: [nama]. Tanda yang sudah kulihat: [kejadian dan tanggal]. Yang akan membuatku mengusulkan perbaikan: [batas yang jelas]. Kubagikan kepada: [peran].') +
        p('Batasnya sebaiknya bisa dihitung, misalnya “kalau ada satu tiket lagi yang melewati tiga hari karena bagian ini”. Kirim catatan itu kepada satu orang sebelum hari berakhir.',
          'Kamu tidak sedang meramal bencana. Kamu hanya memastikan bahwa ketika tanda berikutnya datang, ada seseorang yang mengenalinya dan tahu apa yang sudah disepakati.') },
    ],
  },
];
