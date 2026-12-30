import { p, ul, ol, b, c, pre, quote, table, checks, story, chat, iceberg, anatomy, vs, fig, node, arr, row, dots, screens } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w28-19-pesan-dari-tiga-tahun-lalu',
    title: 'Pesan Commit dari Tiga Tahun Lalu',
    excerpt: 'Nama penulis muncul dalam satu detik, sedangkan alasannya hanya berjarak satu perintah lagi. Begini rasanya membaca riwayat sampai ke dasarnya.',
    tags: ['Git', 'Kode lama'],
    lead: '“Maaf namanya jelek, besok gajian.” Kalimat itu sudah menunggumu selama tiga tahun, di tempat yang bisa dibuka siapa saja, dan baru kali ini ada yang menggulir sampai ke sana.',
    sections: [
      { id: 'mundur', title: 'Kali ini bacalah sampai ke dasar', body:
        p('Kamu sudah tahu apa yang dijaga fungsi ' + c('fixFinal2') + ': sisa pembulatan gaji harus ditampung supaya rincian slip cocok dengan totalnya. Yang belum terjawab, kenapa sisanya ditaruh di uang makan. Menurutmu gaji pokok lebih masuk akal.',
          'Kodenya tidak bisa menjawab, karena kode hanya memperlihatkan pilihan yang menang. Pilihan yang kalah tidak meninggalkan bekas di berkas. Ia hanya ada di riwayat, dan riwayat harus dibaca mundur.',
          'Jadi kamu membuka semua perubahan pada fungsi itu, satu demi satu, sampai ke yang paling lama.') },
      { id: 'versi-satu', title: 'Idemu sudah pernah dicoba', body:
        story('Hidup singkat sebuah ide bagus', 'Contoh riwayat. Bacalah dari atas, seperti urutan kejadiannya dulu.',
          { at: 'Awal', title: 'fixFinal lahir', text: 'Sisa pembulatan ditambahkan ke gaji pokok. Persis usulmu.' },
          { at: '1 bulan', title: 'Lembur berubah', text: 'Dasar hitungan lembur memakai gaji pokok, jadi ikut meleset.', mood: 'down' },
          { at: 'Pukul 23', title: 'fixFinal2 menggantikan', text: 'Sisa dipindah ke uang makan, malam sebelum gajian.', tag: 'alasannya ditulis' },
          { at: '3 tahun', title: 'Kamu datang', text: 'Melihat angka dua di belakang nama, tanpa tahu cerita angka satunya.' }) +
        p('Lihat baris pertama. Gagasan yang pagi tadi terasa segar sudah pernah dipasang, berjalan satu bulan, lalu dicabut. Kalau kamu menerapkannya hari ini, bulan depan ada orang lembur yang dibayar keliru, dan kamu akan menulis ' + c('fixFinal3') + '.') },
      { id: 'surat', title: 'Isi suratnya', body:
        p('Pesan perubahan yang menyertai ' + c('fixFinal2') + ' berbunyi begini:') +
        quote('“Pindahkan selisih pembulatan ke uang makan. Kalau ditaruh di gaji pokok, dasar hitungan lembur bulan depan ikut berubah. Percobaan pertama salah karena ini. Uang makan tidak dipakai hitungan lain. Maaf namanya jelek, besok gajian.”') +
        p('Baca dua kali. Di dalamnya ada perubahan yang dibuat, alasan memilih tempat baru, kegagalan sebelumnya, syarat yang membuat pilihan itu aman, dan bahkan pengakuan soal namanya. Semua pertanyaanmu sejak kemarin dijawab dalam lima kalimat.',
          'Kalimat “uang makan tidak dipakai hitungan lain” juga berfungsi sebagai peringatan untuk masa depan. Kalau suatu hari perusahaan memutuskan uang makan ikut menentukan hal lain, syarat itu gugur dan tempat penampungan sisa harus dipindah lagi.') },
      { id: 'orang', title: 'Tersangka yang ternyata tidak ada', body:
        p('Kemarin kamu membayangkan orang yang terburu-buru dan tidak berpikir. Dari pesan itu muncul orang yang berbeda. Ia mencoba cara yang wajar, melihatnya gagal, mencari satu komponen yang aman, lalu menuliskan sebabnya ketika sebagian besar orang sudah tidur.',
          'Kamu benar soal satu hal: ia memang sedang terburu-buru. Tetapi waktu yang sempit itu ia habiskan untuk hal yang penting. Ia memilih mengorbankan nama dan menyelamatkan alasannya. Banyak kode yang namanya cantik tidak meninggalkan setengah dari itu.') },
      { id: 'satu-perintah', title: 'Satu perintah yang tidak dijalankan', body:
        p('Bagian yang paling mengganggu adalah jaraknya. ' + c('git blame') + ' memberi nama dan kode perubahan dalam satu detik, dan kamu berhenti di nama. Padahal kode perubahannya tercetak di baris yang sama.') +
        fig('Tempat orang biasanya berhenti', 'Penjelasan ada di kotak ketiga. Banyak orang pulang setelah kotak pertama.',
          row(node('git blame', 'siapa dan kapan'), arr('satu langkah'), node('git show', 'pesan dan isi perubahan'), arr(), node('Alasan', 'percobaan yang gagal', true))) +
        p('Berhenti di nama terasa wajar karena namanya sudah cocok dengan kekesalanmu. Pertanyaan yang kamu bawa menentukan kapan kamu merasa selesai. Kalau yang dicari “siapa”, pencarian tamat di langkah pertama. Kalau yang dicari “kenapa”, nama hanyalah hal yang kamu lewati di jalan.') },
      { id: 'hapus', title: 'Menghapus versimu sendiri', body:
        p('Setelah itu keputusan menjadi mudah. Versi sebelas baris yang kemarin kamu banggakan dibuang, dan kali ini tanpa rasa sayang. Kamu tidak kalah berdebat dengan siapa pun. Kamu hanya tahu lebih banyak daripada kemarin.',
          'Tidak semua riwayat semurah hati ini. Kamu akan sering menemukan pesan “update” atau “fix bug” yang tidak menjelaskan apa-apa. Biasakan tetap membukanya, karena ' + b('memeriksa hanya butuh beberapa menit, dan melewatkan pesan yang bagus bisa memakan satu bulan.'),
          'Dan kalau yang kamu temukan kosong, setidaknya kamu tahu betapa berharganya lima kalimat. Tulislah lima kalimat itu untuk perubahanmu sendiri hari ini.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w28-20-ditulis-pukul-sebelas-malam',
    title: 'Pesan Ini Ditulis Pukul Sebelas Malam. Gulir ke Atas.',
    excerpt: 'Kamu kesal berhari-hari pada penulis kode, lalu melihat jam di riwayatnya. Apa yang sebaiknya kamu lakukan di menit-menit setelah kesal itu goyah.',
    tags: ['Git', 'Empati'],
    lead: 'Yang pertama kali kamu lihat adalah kalimat terakhirnya, sebuah permintaan maaf. Tanggalnya tiga tahun lalu. Jamnya 23.04. Rasa kesalmu tiba-tiba tidak tahu harus duduk di mana.',
    sections: [
      { id: 'goyah', title: 'Saat rasa kesalmu goyah', body:
        p('Bayangkan sistem pemesanan tiket travel antarkota. Sudah tiga hari kamu mengomel soal fungsi yang menahan satu kursi kosong di setiap keberangkatan pagi. Penulisnya kamu juluki macam-macam di dalam hati.',
          'Pagi ini kamu membuka riwayatnya, dan jendela terminal kebetulan menampilkan bagian paling bawah dari pesan yang panjang: “Maaf caranya kasar. Bus pertama berangkat jam 5.” Kamu belum membaca kalimat-kalimat di atasnya, tetapi sesuatu sudah berubah. Orang yang tiga hari ini hanya berupa nama mendadak punya malam, punya tenggat, dan punya rasa tidak enak.') },
      { id: 'terjadi', title: 'Apa yang sedang bergeser', body:
        p('Selama ini kamu membaca kode sebagai jawaban atas pertanyaan “seberapa baik penulisnya”. Jam dan kalimat maaf tadi menggeser pertanyaannya menjadi “apa yang terjadi malam itu”. Pergeseran ini terasa seperti urusan hati, dan ia punya manfaat yang sangat praktis: untuk pertama kalinya kamu penasaran.') +
        vs('Baris yang sama, dibaca dua kali', 'Saat masih kesal', 'Setelah melihat jamnya',
          ['Kursi ditahan tanpa alasan', 'Ada yang tidak kebagian kursi pagi itu?'], ['Angka 1 ditulis langsung', 'Tidak sempat membuat pengaturan'], ['Tidak ada tes', 'Bus berangkat enam jam lagi']) +
        p('Kolom kanan berisi pertanyaan dan dugaan yang bisa dicek. Kolom kiri hanya berisi vonis. Dari kolom kanan kamu bisa bekerja.') },
      { id: 'tanda', title: 'Petunjuk yang tersebar di riwayat', body:
        p('Sebelum menggulir ke atas, lihat dulu keterangan di sekitar pesannya. Banyak yang bisa dibaca:') +
        ul(b('Jam dan hari.') + ' Larut malam atau hari libur sering berarti ada gangguan yang sedang ditangani. Ingat bahwa jam yang tercatat mengikuti zona waktu komputer penulisnya.',
          b('Jarak dari perubahan sebelumnya.') + ' Dua perubahan pada baris yang sama dalam satu jam menandakan percobaan yang gagal.',
          b('Berkas lain yang ikut berubah.') + ' Kalau ada catatan operasional di sana, mungkin ada keputusan bersama tim lapangan.',
          b('Perubahan sesudahnya.') + ' Lihat apakah penulisnya sempat kembali merapikan, atau dipindahkan ke pekerjaan lain.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelahnya', body:
        ol(b('Baca pesannya dari atas, perlahan.') + ' Kalimat pertama biasanya menyebut perubahan, dan kalimat berikutnya menyebut sebab.',
          b('Salin kalimat yang menjelaskan sebab') + ' ke catatanmu, lengkap dengan kode perubahannya. Kamu akan membutuhkannya lagi.',
          b('Tandai syarat yang disebut.') + ' Misalnya “selama loket pagi belum bisa melihat kursi daring”. Itulah yang harus dicek hari ini.',
          b('Periksa apakah syarat itu masih berlaku.') + ' Mungkin loket sekarang sudah tersambung, sehingga kursi cadangan tidak dibutuhkan lagi.',
          b('Baru kemudian putuskan') + ' apakah kodenya dipertahankan, dirapikan, atau dihapus.') +
        p('Langkah keempat mudah terlewat karena kamu sedang terkesan. Pesan yang bagus menjelaskan alasan pada hari ia ditulis. Alasan itu bisa sangat masuk akal dan tetap sudah kedaluwarsa.') },
      { id: 'terlanjur', title: 'Kalau kamu sudah telanjur mengomel ke tim', body:
        p('Tiga hari mengomel biasanya meninggalkan jejak. Rekanmu mungkin sudah ikut percaya bahwa fungsi itu ngawur, dan salah satunya bisa menghapusnya pekan depan berdasarkan ceritamu. Meluruskannya adalah bagian dari pekerjaan.') +
        chat('Ralat singkat di obrolan tim', 'Tidak perlu panjang. Yang penting alasannya sampai.',
          { who: 'Kamu', text: 'Soal fungsi kursi kosong yang kukeluhkan kemarin, ternyata ada sebabnya.', me: true },
          { who: 'Kamu', text: 'Penumpang loket jam 5 pagi pernah tidak kebagian, karena kursinya sudah habis dari aplikasi.', me: true },
          { who: 'Rekan', text: 'Oh pantas. Kirain sisa percobaan.' },
          { who: 'Kamu', text: 'Sama, aku juga kira begitu. Kutulis di komentar kodenya, ya.', me: true }) +
        p('Mengakuinya dengan ringan memberi contoh yang baik. Orang lain jadi tahu bahwa berubah pikiran setelah membaca bukti adalah hal biasa di tim ini.') },
      { id: 'batas', title: 'Terkesan boleh, terpaku jangan', body:
        p('Pesan yang menyentuh bisa membuatmu segan mengubah kodenya, seolah-olah itu tidak menghormati penulisnya. Padahal ia sendiri meminta maaf atas bentuknya. Hampir pasti ia akan senang kalau ada yang akhirnya punya waktu untuk merapikan.',
          'Dan ingat, sebagian besar kode aneh tidak ditulis dengan drama seperti ini. Kalau setelah menggulir ke atas kamu hanya menemukan “perbaikan kecil”, tidak ada yang salah dengan caramu mencari. Lanjutkan ke tiket lama atau ke orang yang memakai sistemnya.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w28-21-pesan-commit-adalah-surat',
    title: 'Pesan Commit adalah Surat untuk Orang yang Belum Kamu Kenal',
    excerpt: 'Isi perubahan bisa dibaca kapan saja, sedangkan alasannya hanya ada kalau ditulis hari itu. Apa yang layak masuk ke surat pendek bernama commit.',
    tags: ['Git', 'Dokumentasi'],
    lead: 'Penerimanya mungkin baru lulus kuliah tahun depan. Ia akan membuka suratmu pada sore yang buruk, setelah satu jam mencari, dan ia hanya punya satu pertanyaan.',
    sections: [
      { id: 'prinsip', title: 'Dua hal dengan umur berbeda', body:
        p('Setiap kali menyimpan perubahan, kamu memegang dua informasi. Yang pertama adalah perubahan itu sendiri: baris mana ditambah, baris mana dihapus. Git menyimpannya dengan sempurna, dan siapa pun bisa melihatnya sepuluh tahun lagi.',
          'Yang kedua adalah alasannya. Kenapa cara ini yang dipilih, apa yang sudah dicoba, siapa yang meminta. Informasi ini hanya ada di kepalamu dan mulai memudar sejak kamu menutup laptop.',
          'Pesan commit adalah tempat memindahkan yang kedua sebelum hilang. ' + b('Kalau pesannya hanya mengulang isi perubahan, kamu menyimpan hal yang sudah tersimpan dan membuang yang tidak tergantikan.')) },
      { id: 'pembaca', title: 'Siapa yang membacanya', body:
        p('Hampir tidak ada orang membaca pesan commit untuk hiburan. Pembacanya datang dari sebuah baris kode yang membuatnya bingung. Ia tidak mengenalmu, tidak tahu proyek apa yang sedang ramai waktu itu, dan tidak bisa bertanya.',
          'Membayangkan pembaca ini mengubah cara menulis. Kamu berhenti melapor, dan mulai menjawab pertanyaan seseorang.') +
        table(['Pertanyaan pembaca', 'Contoh dari aplikasi jadwal dokter'],
          ['Apa yang berubah?', 'Jeda antarpasien menjadi 5 menit untuk poli gigi'],
          ['Kenapa perlu?', 'Alat harus disterilkan, dan jadwal lama selalu molor menjelang siang'],
          ['Apa yang sudah dicoba?', 'Menambah durasi tiap pasien, tetapi laporan lama tindakan jadi salah'],
          ['Kapan ini tidak berlaku lagi?', 'Kalau poli punya set alat kedua']) +
        p('Baris ketiga dan keempat jarang ditulis, padahal nilainya paling tinggi. Percobaan yang gagal mencegah orang mengulanginya. Batas berlaku memberi izin untuk menghapus kodenya kelak.') },
      { id: 'bentuk', title: 'Bentuk yang sudah lazim', body:
        p('Kebiasaan yang banyak dipakai di Git: satu baris judul yang pendek, satu baris kosong, lalu penjelasan. Judul muncul di daftar riwayat, jadi ia harus bisa dibaca sendirian.') +
        pre('Beri jeda 5 menit antarpasien poli gigi\n\nAlat harus disterilkan sebelum pasien berikutnya, dan\nselama ini jadwal selalu molor menjelang siang.\n\nSempat dicoba menambah durasi tiap pasien, tetapi\nlaporan lama tindakan ikut berubah. Karena itu jedanya\ndisimpan terpisah.\n\nBoleh dihapus kalau poli sudah punya set alat kedua.') +
        p('Tulisan ini butuh sekitar dua menit bagi orang yang baru saja mengerjakannya. Bagi orang yang datang tiga tahun kemudian, menyusunnya ulang bisa memakan sehari, dan mungkin tidak pernah berhasil.') },
      { id: 'domain-lain', title: 'Buku serah terima perawat', body:
        p('Di rumah sakit, pergantian jaga disertai serah terima. Perawat yang pulang tidak hanya menyebut “obat sudah diberikan”, karena itu sudah tercatat di lembar obat. Ia menambahkan hal yang tidak terlihat: pasien di kamar empat menolak makan sejak siang, keluarganya akan datang malam nanti, dan dokter minta dikabari kalau suhunya naik.',
          'Catatan itu ditulis untuk orang yang tidak ikut menyaksikan. Perawat berikutnya bisa mengambil keputusan yang tepat tanpa membangunkan perawat yang sudah pulang. Pesan commit bekerja dengan cara yang sama, hanya pergantian jaganya bisa berjarak bertahun-tahun.') },
      { id: 'retak', title: 'Kapan surat panjang tidak perlu', body:
        p('Memperbaiki salah ketik cukup dengan “Betulkan ejaan di halaman bantuan”. Tidak ada keputusan di sana, jadi tidak ada alasan yang perlu diselamatkan. Memaksakan tiga paragraf untuk setiap perubahan justru membuat orang berhenti membaca semuanya.',
          'Ada juga alasan yang seharusnya tidak hanya tinggal di riwayat. Kalau sebuah aturan mudah dilanggar oleh orang yang mengedit berkasnya, tulis pula sebagai komentar di dekat kodenya. Pesan commit hanya dibaca setelah seseorang curiga, sedangkan komentar menghadang sebelum ia mengubah.',
          'Perhatikan pula cara timmu menggabungkan perubahan. Kalau beberapa commit dilebur menjadi satu saat digabung, pesan yang bertahan adalah pesan gabungannya. Pastikan alasanmu ikut pindah ke sana.') },
      { id: 'pakai', title: 'Mulai dari satu kata', body:
        p('Kalau tidak tahu harus menulis apa, ketik judulnya, tambahkan baris kosong, lalu mulai dengan kata “karena”. Kata itu sulit dilanjutkan tanpa menyebut alasan.',
          'Lakukan untuk perubahan yang membuatmu ragu sebelum memilih. Rasa ragu berarti ada lebih dari satu jalan, dan orang berikutnya akan bertanya kenapa jalan yang lain tidak diambil. Dua menit sore ini, dan suratmu siap menunggu penerimanya.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w28-22-git-blame-mencari-yang-salah',
    title: 'Mitos: git blame Dipakai untuk Mencari Siapa yang Salah',
    excerpt: 'Namanya memang berarti menyalahkan, tetapi yang ditunjukkannya hanya perubahan terakhir pada sebuah baris. Begini memakainya sebagai pintu masuk.',
    tags: ['Git', 'Kerja tim'],
    lead: 'Salah satu perintah paling berguna di Git diberi nama yang terdengar seperti tudingan. Tidak heran kalau banyak orang memakainya persis seperti namanya.',
    sections: [
      { id: 'nama', title: 'Nama yang mengarahkan tangan', body:
        p('“Blame” berarti menyalahkan. Perintahnya mencetak nama orang di samping setiap baris kode. Digabungkan, keduanya seperti daftar tersangka yang sudah rapi, dan biasanya kita membukanya ketika ada yang rusak. Wajar kalau pertanyaan pertama yang muncul adalah “siapa”.',
          'Git sendiri menyediakan nama lain yang lebih netral, ' + c('git annotate') + ', dengan guna yang hampir sama. Beberapa editor menampilkan fitur ini sebagai “anotasi”. Isinya tidak berubah, tetapi kata yang dipilih mengubah apa yang kita cari di dalamnya.') },
      { id: 'isi', title: 'Apa yang sebenarnya dicetak', body:
        p('Ini satu baris hasil yang disederhanakan, dari aplikasi pemesanan lapangan futsal:') +
        anatomy('Satu baris dari git blame', 'Bagian yang paling banyak membuka jalan ada di depan, dan sering dilewati mata.',
          ['a41c9e02', 'Kode perubahan (hash commit). Dengan ini kamu bisa membuka semuanya.'],
          ['(R. Penulis', 'Orang yang menyimpan perubahan terakhir pada baris ini.'],
          ['2024-03-08 22:41', 'Waktunya. Berguna untuk mencari kejadian di sekitar tanggal itu.'],
          ['212)', 'Nomor baris.'],
          ['if (jam &lt; 6) return;', 'Isi barisnya sekarang.']) +
        p('Kata kuncinya “terakhir”. Orang yang tercatat adalah yang paling belakang menyentuh baris itu. Ia bisa saja hanya merapikan spasi, memindahkan potongan kode ke berkas lain, atau mengganti nama variabel di seratus tempat sekaligus. Penulis aturannya mungkin orang lain, bertahun-tahun sebelumnya.') },
      { id: 'biaya', title: 'Yang hilang saat kamu mencari nama', body:
        ul(b('Pencarian berhenti terlalu dini.') + ' Begitu nama muncul, pertanyaan “siapa” terjawab dan jendela ditutup.',
          b('Orang yang keliru ditanyai.') + ' Rekan yang bulan lalu menjalankan perapi kode otomatis mendadak dianggap penanggung jawab aturan jam futsal.',
          b('Orang mulai menjauhi kode rawan.') + ' Kalau nama di riwayat dipakai untuk menuding, membetulkan baris berisiko menjadi pilihan yang merugikan. Lebih aman tidak pernah menyentuhnya.') +
        p('Kerugian ketiga bekerja perlahan. Tim yang takut namanya tercatat akan membuat perubahan sekecil mungkin dan menulis pesan sesamar mungkin. Riwayat yang seharusnya menolong menjadi miskin justru karena cara membacanya.') },
      { id: 'ganti', title: 'Perlakukan sebagai pintu', body:
        p('Pakai ' + c('git blame') + ' untuk satu tujuan: mendapatkan kode perubahan. Setelah itu, tinggalkan daftarnya dan masuk ke perubahan yang dimaksud.') +
        table(['Yang kamu cari', 'Tempat melihatnya'],
          ['Alasan perubahan', 'Pesan lengkapnya, lewat ' + c('git show')],
          ['Apa lagi yang berubah hari itu', 'Berkas lain dalam perubahan yang sama'],
          ['Bentuk sebelum diubah', 'Baris yang dihapus di perubahan itu'],
          ['Diskusinya', 'Nomor tiket atau permintaan gabung (pull request) di pesan']) +
        p('Kalau ternyata perubahan itu hanya merapikan spasi, mundurlah satu langkah lagi dengan menjalankan blame pada keadaan sebelum perubahan tersebut: ' + c('git blame a41c9e02^ -- berkas') + '. Tanda ' + c('^') + ' berarti “tepat sebelum ini”.',
          'Untuk perubahan perapian besar, Git bisa mengabaikannya lewat ' + c('--ignore-rev') + '. Tim biasanya mengumpulkan hash semacam itu di berkas ' + c('.git-blame-ignore-revs') + '. GitHub membacanya otomatis, sedangkan di komputer masing-masing perlu dijalankan sekali: ' + c('git config blame.ignoreRevsFile .git-blame-ignore-revs') + '. Sesudah itu hasil blame langsung menunjuk ke perubahan yang bermakna.') },
      { id: 'benar', title: 'Kapan nama memang penting', body:
        p('Ada saatnya kamu benar-benar membutuhkan orangnya. Kalau pesannya kosong dan penulisnya masih di tim, bertanya langsung adalah jalan tercepat. Kamu mencari narasumber, dan cara bertanyanya akan memperlihatkan itu.') +
        chat('Bertanya kepada nama di riwayat', 'Sebutkan bahwa kamu ingin mengubah dan butuh ingatannya.',
          { who: 'Kamu', text: 'Aku mau ubah aturan jam buka lapangan. Kamu pernah menyentuh baris ini Maret lalu, masih ingat sebabnya?', me: true },
          { who: 'Rekan', text: 'Itu cuma kurapikan. Aturan aslinya dari pengelola, soal warga sekitar yang terganggu.' }) +
        p('Nama juga dibutuhkan pada pemeriksaan keamanan, misalnya saat ada dugaan akun yang disalahgunakan. Itu penyelidikan dengan prosedur sendiri, dan ' + c('blame') + ' saja tidak cukup sebagai bukti, karena nama penulis di Git bisa diisi apa saja oleh komputer yang membuatnya.') },
      { id: 'tim', title: 'Kebiasaan kecil di tim', body:
        p('Kalau kamu ingin mengubah suasananya, mulailah dari kalimat yang diucapkan saat layar dibagikan. “Siapa nih?” membuat semua orang mengecek namanya sendiri. “Kita lihat perubahan apa yang membawa baris ini” membuat semua orang mencondongkan badan ke layar yang sama.',
          'Perintahnya tetap ' + c('blame') + ', dan kamu tidak perlu menggantinya. Cukup ingat bahwa dari semua kolom yang ia cetak, ' + b('nama orang adalah yang paling sedikit menjelaskan.')) },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w28-23-tiga-perintah-menggali-riwayat',
    title: 'Tiga Perintah Git untuk Menggali Alasan Sebuah Baris',
    excerpt: 'Dari satu baris mencurigakan ke alasan aslinya dengan blame, show, dan log -S. Dikerjakan penuh pada satu contoh, termasuk saat jejaknya terputus.',
    tags: ['Git', 'Debugging'],
    lead: 'Di aplikasi pengiriman paket ada baris yang menambah tepat 300 gram pada setiap timbangan. Tidak ada komentar. Mari cari tahu dari mana 300 gram itu datang.',
    sections: [
      { id: 'mulai', title: 'Barisnya', body:
        pre('// ongkir.js, baris 48\nconst beratTagih = beratTimbang + 300;') +
        p('Sebelum menjalankan apa pun, tulis tebakanmu. Misalnya “300 gram untuk berat kardus”. Tebakan ini akan dibandingkan dengan temuan nanti, dan membuatmu lebih sadar kalau buktinya ternyata berkata lain.',
          'Tiga perintah berikut dipakai berurutan. Yang pertama mencari pintu, yang kedua membukanya, dan yang ketiga dipakai ketika pintunya ternyata mengarah ke tembok.') },
      { id: 'blame', title: 'Perintah 1: git blame -w', body:
        pre('git blame -w -L 40,55 ongkir.js') +
        p('Opsi ' + c('-L 40,55') + ' membatasi hasil ke sekitar baris yang kamu curigai, supaya layar tidak penuh. Opsi ' + c('-w') + ' mengabaikan perubahan spasi, sehingga orang yang hanya mengatur indentasi tidak muncul sebagai pengubah terakhir.',
          'Ambil kode di kolom paling kiri untuk baris 48, misalnya ' + c('7d20fb1') + '. Nama dan tanggal cukup dilirik.') },
      { id: 'show', title: 'Perintah 2: git show', body:
        pre('git show 7d20fb1') +
        p('Hasilnya memuat pesan lengkap dan semua baris yang berubah di seluruh berkas. Ada tiga kemungkinan yang akan kamu temui:') +
        screens('Isi yang mungkin muncul', 'Hanya layar pertama yang membuatmu bisa berhenti.',
          { name: 'Alasannya ada', state: 'ok', text: '“Tambah 300 g untuk kemasan kayu ...”' },
          { name: 'Pesan kosong makna', state: 'empty', text: '“perbaikan ongkir”' },
          { name: 'Hanya pindah berkas', state: 'loading', text: '“pecah hitung.js jadi beberapa berkas”' }) +
        p('Untuk layar kedua, lihat berkas lain yang ikut berubah dan cari nomor tiket. Sering kali tes atau catatan rilis di perubahan yang sama bercerita lebih banyak daripada pesannya.',
          'Contoh kita jatuh ke layar ketiga. Baris 48 sudah ada sebelum berkas dipecah, jadi ' + c('7d20fb1') + ' hanya memindahkannya. Asal-usulnya ada di tempat lain.') },
      { id: 'pickaxe', title: 'Perintah 3: git log -S', body:
        pre('git log -S"beratTimbang + 300" --oneline') +
        p('Perintah ini menelusuri seluruh riwayat dan menampilkan perubahan yang membuat jumlah kemunculan teks itu bertambah atau berkurang di sebuah berkas. Karena yang dicari adalah teksnya, ia tetap bekerja walaupun kodenya pernah berpindah berkas.') +
        pre('7d20fb1 pecah hitung.js jadi beberapa berkas\nc09e5a3 Tambah berat kemasan untuk kiriman antarpulau') +
        p('Baris paling bawah adalah yang paling lama. Jalankan ' + c('git show c09e5a3') + ', dan inilah pesannya dalam contoh kita:') +
        quote('“Ekspedisi laut menimbang ulang bersama palet. Rata-rata selisihnya sekitar 300 gram dan kita yang menanggung. Untuk sementara ditambah ke semua kiriman, nanti dipisah khusus antarpulau.”') +
        p('Tebakan “berat kardus” ternyata meleset. Lebih penting lagi, ada kata “sementara” dan “semua kiriman”. Pelanggan dalam kota ikut membayar 300 gram yang tidak ada hubungannya dengan mereka, dan “nanti” itu belum pernah datang.') },
      { id: 'cadangan', title: 'Kalau jejaknya masih terputus', body:
        table(['Keadaan', 'Yang dicoba'],
          ['Teksnya pernah berubah sedikit', c('git log -G"\\+ 300"') + ' mencari pola pada baris yang berubah'],
          ['Ingin riwayat satu fungsi', c('git log -L 40,55:ongkir.js') + ' menampilkan perubahan pada rentang baris itu'],
          ['Berkasnya pernah ganti nama', c('git log --follow -p ongkir.js')],
          ['Riwayat berhenti di “impor awal”', 'Cari repositori lama atau tanya orang yang memindahkannya']) +
        p('Pastikan juga riwayat yang kamu punya lengkap. Salinan yang diambil dengan ' + c('--depth') + ' hanya membawa beberapa perubahan terakhir, dan semua baris akan tampak berasal dari perubahan tertua yang ikut terbawa. Jalankan ' + c('git fetch --unshallow') + ' untuk mengambil sisanya.') },
      { id: 'tutup', title: 'Tutup penggaliannya dengan rapi', body:
        checks('Sebelum menutup terminal',
          'Aku menemukan perubahan yang pertama kali memasukkan baris itu.',
          'Alasannya sudah kusalin beserta kode perubahannya.',
          'Aku tahu syarat yang membuat alasan itu berlaku.',
          'Aku sudah memeriksa apakah syaratnya masih benar hari ini.',
          'Temuannya kutulis sebagai komentar di dekat baris tersebut.') +
        p('Alasan yang ditemukan tidak otomatis menjadi alasan untuk mempertahankan. Pada contoh ini, temuan justru memberi dasar kuat untuk mengusulkan perubahan: pisahkan 300 gram hanya bagi kiriman antarpulau, seperti niat awal penulisnya.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w28-24-pesan-commit-yang-kamu-ingat',
    title: 'Pesan Commit yang Paling Kamu Ingat, Termasuk Punyamu',
    excerpt: 'Ada pesan yang menyelamatkan sore kerjamu, ada yang hanya berbunyi “fix”. Bandingkan keduanya, lalu nilai sepuluh pesan terakhir yang kamu tulis.',
    tags: ['Git', 'Refleksi'],
    lead: '“fix lagi”, “beneran fix”, “semoga ini yang terakhir”. Riwayat Git kadang terbaca seperti buku harian orang yang kurang tidur. Punyamu bagaimana?',
    sections: [
      { id: 'dua', title: 'Ingat dua pesan', body:
        p('Yang pertama, pesan yang pernah menolongmu. Mungkin sebuah kalimat yang menjelaskan kenapa jadwal kereta di aplikasi harus diambil ulang setiap lewat tengah malam. Yang kedua, pesan yang membuatmu ingin menutup laptop karena sama sekali tidak menjelaskan apa-apa.',
          'Kalau hanya yang kedua yang muncul, itu juga jawaban. Bisa jadi timmu memang jarang menulis alasan. Bisa jadi juga kamu jarang membuka riwayat, sehingga pesan yang baik tidak pernah sempat menolongmu.') },
      { id: 'pembeda', title: 'Apa yang membedakan keduanya?', body:
        p('Jangan jawab dengan “lebih panjang”. Cari isinya. Coba beri tanda pada hal yang ada di pesan penolong tadi:') +
        dots('Yang biasanya membuat sebuah pesan menolong', 'Perkiraan untuk bahan berpikir. Urutan versimu boleh berbeda.',
          ['Menyebut sebab', 5, '“Karena jadwal baru terbit pukul 00.10.”'],
          ['Menyebut percobaan gagal', 4, '“Sempat dicoba tiap jam, server jadwal menolak.”'],
          ['Menyebut batas berlaku', 3, '“Sampai mereka menyediakan pemberitahuan.”'],
          ['Tata bahasa rapi', 1, 'Enak dibaca, jarang menentukan.']) +
        p('Pesan yang ditulis larut malam, dengan salah ketik dan permintaan maaf, tetap bisa mendapat nilai tinggi di tiga baris teratas. Kerapian menyenangkan mata. Sebab yang tertulis menghemat waktu orang.') },
      { id: 'sepuluh', title: 'Sekarang lihat sepuluh milikmu', body:
        p('Jalankan perintah ini di proyek yang paling sering kamu kerjakan. Ia menampilkan sepuluh perubahan terakhir yang tercatat atas namamu, lengkap dengan isi pesannya.') +
        pre('git log --author="namamu" -10') +
        p('Baca seolah-olah penulisnya orang lain, lalu kelompokkan:') +
        table(['Kelompok', 'Contoh', 'Jumlahmu'],
          ['Tidak menjelaskan apa pun', '“update”, “fix”', '...'],
          ['Menjelaskan apa yang berubah', '“ubah jam ambil jadwal”', '...'],
          ['Menjelaskan kenapa', '“ambil jadwal lewat 00.10 karena ...”', '...']) +
        p('Mayoritas di kelompok kedua adalah keadaan yang umum. Kamu sudah peduli pada pembaca, tinggal satu langkah lagi. Mayoritas di kelompok pertama biasanya menunjukkan kebiasaan menyimpan, dan belum kebiasaan bercerita. Dan tidak semua perubahan pantas masuk kelompok ketiga, jadi jangan mengejar angka sepuluh.') },
      { id: 'kapan', title: 'Kapan pesanmu paling buruk?', body:
        p('Lihat jam dan keadaannya. Pola yang sering muncul:') +
        ul(b('Menjelang pulang.') + ' Kamu menyimpan supaya pekerjaan aman, dan alasannya ditunda. Boleh, asalkan pesannya dibenahi sebelum digabung.',
          b('Saat gangguan.') + ' Tangan sibuk memadamkan api. Tulis alasannya setelah tenang, di catatan kejadian atau di komentar.',
          b('Setelah perubahan yang terlalu besar.') + ' Sulit menjelaskan lima hal dalam satu pesan. Yang perlu dikecilkan adalah perubahannya.',
          b('Saat kamu sendiri belum paham kenapa kodenya jalan.') + ' Pesan kosong di sini jujur dengan cara yang salah. Tulis saja, “Belum tahu pasti kenapa ini berhasil.”') +
        p('Keadaan terakhir paling patut diperhatikan. Kesulitan menulis alasan kadang menandakan bahwa alasannya memang belum ada.') },
      { id: 'penerima', title: 'Untuk siapa kamu ingin menolong?', body:
        p('Pikirkan satu orang yang akan bekerja di kode ini setelahmu. Mungkin rekan yang baru bergabung, mungkin kamu sendiri setelah libur panjang. Apa hal yang paling mungkin ia salah pahami dari pekerjaanmu pekan terakhir?',
          'Jawaban atas pertanyaan itu hampir selalu berupa satu kalimat. Kalimat itu layak ditulis hari ini, dan tempatnya tidak harus di pesan commit. Kalau perubahannya sudah digabung, jadikan komentar di kode.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Untuk perubahan berikutnya yang membuatmu sempat ragu di antara dua cara, tulis pesan dengan pola ini:') +
        quote('“[Yang berubah]. Karena [sebab]. Sempat dicoba [cara lain], tetapi [akibatnya].”') +
        p('Kalau tidak sempat mencoba cara lain, hapus kalimat terakhir dan jangan mengarangnya. Lakukan sekali saja dulu, lalu baca lagi pesan itu sebulan kemudian. Kalau kamu langsung ingat keadaannya, kamu sudah merasakan sendiri apa yang akan dirasakan orang lain.',
          'Dan simpan pesan lucu dari kawan-kawanmu. Riwayat yang manusiawi tetap menyenangkan dibaca. Menulis “maaf, ngantuk” tidak masalah sama sekali, asal satu kalimat sebelumnya menjelaskan apa yang sedang kamu selamatkan malam itu.') },
    ],
  },
];
