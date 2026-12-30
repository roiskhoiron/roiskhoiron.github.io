import { p, ul, ol, b, quote, table, vs, checks, story, chat, quad, dots, hub, screens, receipt, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w41-31-pertanyaan-yang-ditunggu-desainer',
    title: 'Lima Pertanyaan yang Membuat Rancangan Lebih Kuat',
    excerpt: 'Pertanyaan yang tepat memberi desainer bahan untuk memutuskan, dan memberimu pegangan untuk keputusan kecil. Kenali lima yang paling sering berguna.',
    tags: ['Desain', 'Komunikasi'],
    lead: 'Rancangan baru masuk ke mejamu. Kamu punya waktu sepuluh menit sebelum mulai mengetik, dan cara memakainya menentukan seberapa sering kamu kembali ke gambar itu.',
    sections: [
      { id: 'kartu', title: 'Sebuah kartu kamar kos', body:
        p('Gambarnya menampilkan kartu di aplikasi pencari kos. Ada foto kamar yang terang, nama “Kos Melati”, label putra atau putri, harga per bulan, dan tiga fasilitas. Semuanya jelas dan enak dilihat. Kalau kamu langsung membangunnya, sore ini selesai.',
          'Lalu kamu teringat isi basis datanya. Ada pemilik yang menamai kosnya “Kos Putri Muslimah Bu Haji Aminah Belakang Kampus Dekat Masjid”. Ada yang tidak pernah mengunggah foto. Ada yang mengisi delapan belas fasilitas, termasuk “boleh bawa kucing”.',
          'Kamu bisa menebak semuanya sendiri. Kamu juga bisa bertanya, asalkan pertanyaannya mudah dijawab oleh orang yang menggambar.') },
      { id: 'lima', title: 'Lima yang layak dihafal', body:
        hub('Yang ditanyakan pada satu kartu', 'Nomor lima sering ditanyakan paling dulu, karena jawabannya membantu menjawab yang lain.', 'Satu rancangan', 'Isinya datang dari pengguna',
          ['Kalau panjang', 'Teksnya tiga kali lipat, bagian mana yang mengalah?'],
          ['Kalau kosong', 'Datanya tidak ada, apa yang tampil?'],
          ['Kalau menunggu', 'Saat dimuat, apa yang dilihat orang?'],
          ['Kalau gagal', 'Tidak bisa dimuat, apa yang bisa mereka lakukan?'],
          ['Yang dijaga', 'Bagian mana yang tidak boleh terpotong?']) +
        p('Kelimanya punya arah yang sama. Empat yang pertama menyebut satu keadaan nyata, yang kelima menyebut prioritas, dan semuanya meminta desainer memakai keahliannya: menentukan urutan penting, menenangkan orang yang menunggu, memberi jalan keluar ketika sesuatu gagal. Tidak satu pun menanyakan apakah gambarnya bagus.') },
      { id: 'kelima', title: 'Mengapa yang kelima begitu berharga', body:
        p('Tanyakan pada kartu kos tadi: apa yang tidak boleh terpotong? Misalkan desainernya menjawab, “Harga dan jenis kosnya, putra atau putri. Orang menyaring dari situ. Nama boleh terpotong, toh mereka akan membukanya.”',
          'Jawaban sepanjang tiga kalimat itu menyelesaikan banyak hal sekaligus. Nama boleh berhenti di dua baris. Fasilitas boleh diringkas menjadi tiga ditambah angka sisanya. Pada layar sempit, harga dan jenis kosnya tetap utuh dan fotonya yang mengecil. Besok, ketika muncul keadaan yang belum pernah dibahas, kamu bisa menebak arahnya karena tahu apa yang ia anggap penting.',
          b('Empat pertanyaan pertama menghasilkan jawaban. Yang kelima menghasilkan pegangan.') + ' Itu sebabnya, kalau waktumu hanya cukup untuk satu, ambil yang ini.') },
      { id: 'bukti', title: 'Datang membawa contohnya', body:
        p('Pertanyaan tanpa contoh memaksa desainer membayangkan. Ia akan membayangkan nama yang agak panjang, mungkin empat kata, lalu menjawab bahwa itu muat. Tempelkan nama Bu Haji Aminah ke gambarnya, dan kalian langsung membicarakan hal yang sama.') +
        chat('Satu gambar, satu pertanyaan', 'Contoh percakapan. Yang mengirim gambar tidak perlu menulis penjelasan panjang.',
          { who: 'Kamu', text: '[gambar kartu dengan nama terpanjang] Yang begini enaknya bagaimana?', me: true },
          { who: 'Desainer', text: 'Wah, sampai mendorong harga ke bawah. Nama mentok dua baris saja, sisanya titik-titik.' },
          { who: 'Kamu', text: 'Oke. Harganya kukunci di posisi yang sama untuk semua kartu ya, biar gampang dibandingkan.', me: true },
          { who: 'Desainer', text: 'Nah, itu yang paling penting.' }) +
        p('Pakai nama karangan yang meniru bentuk aslinya, terutama kalau datanya menyangkut orang. Yang dibutuhkan desainer hanyalah panjang dan bentuknya.') },
      { id: 'empat', title: 'Empat keadaan yang menunggu di belakang', body:
        p('Pada kartu kos, pertanyaan tentang kekosongan segera bercabang. Kamar tanpa foto bisa menampilkan gambar pengganti, dan bisa juga menampilkan ajakan “minta foto ke pemilik”. Pilihan kedua mengubah kekosongan menjadi sesuatu yang berguna bagi pencari kos. Kamu mungkin tidak akan memikirkannya, karena bagimu foto yang tidak ada hanyalah kolom yang kosong.',
          'Pertanyaan tentang menunggu dan gagal terasa lebih teknis, padahal keduanya soal perasaan orang. Pencari kos yang membuka aplikasi di angkot dengan sinyal timbul tenggelam perlu tahu apakah ia harus menunggu, mencoba lagi, atau pindah ke hasil yang sudah tersimpan. Kamu tahu apa saja yang mungkin secara teknis. Desainer tahu mana yang paling menenangkan.') },
      { id: 'kapan', title: 'Layar yang tidak membutuhkannya', body:
        p('Layar sambutan dengan teks tetap hampir tidak punya kejutan. Halaman syarat dan ketentuan juga begitu. Untuk layar seperti ini, satu pemeriksaan pada ukuran huruf besar sudah memadai.',
          'Coretan yang dibuat untuk memilih arah juga sebaiknya dibiarkan dulu. Mungkin besok coretan itu dibuang, dan pertanyaan tentang data kosong hanya membebani orang yang sedang mencari bentuk. Pakai kelima pertanyaan ketika arahnya sudah dipilih dan isinya datang dari pengguna.') },
      { id: 'sesudah', title: 'Simpan jawabannya, lalu pakai lagi', body:
        p('Jawaban desainer berlaku lebih jauh daripada satu kartu. “Harga selalu utuh” bisa menjadi aturan untuk halaman pencarian, halaman favorit, dan pesan pemberitahuan. Tulis di tempat yang kalian berdua buka, dalam satu kalimat, bersama tanggalnya.',
          'Setelah beberapa layar, kamu akan bertanya lebih sedikit karena sebagian jawabannya sudah ada di catatan. Desainernya pun mulai menggambar keadaan kosong tanpa diminta.',
          'Untuk memulai hari ini, ambil satu rancangan yang belum kamu bangun. Tempelkan isi terpanjang yang bisa kamu bayangkan, kirim gambarnya, dan tanyakan apa yang harus tetap utuh.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w41-32-kalimat-yang-kamu-hapus',
    title: '“Ini Tidak Akan Muat,” Ketikmu, Lalu Kamu Menghapusnya',
    excerpt: 'Rancangan baru masuk sore hari dan kamu langsung melihat masalahnya. Sepuluh menit antara mengetik dan mengirim bisa mengubah seluruh percakapan.',
    tags: ['Komunikasi', 'Kerja tim'],
    lead: 'Pukul empat sore, satu tautan rancangan muncul di obrolan. Dalam tiga detik kamu sudah tahu bagian mana yang akan rusak, dan jarimu bergerak lebih cepat daripada pikiranmu.',
    sections: [
      { id: 'sore', title: 'Kolom yang terlalu sempit', body:
        p('Rancangannya untuk lembaga kursus bahasa. Ada tabel jadwal dengan kolom kecil bernama “Cabang”, dan di gambar isinya “Depok”. Kamu hafal daftar cabangnya. Salah satunya “Ruko Taman Galaxy Lantai 2, Seberang Stasiun Bekasi Barat”.',
          'Kamu mengetik, “Ini tidak akan muat.” Kalimatnya benar. Kursormu berkedip di ujungnya. Ada sesuatu yang terasa kurang enak, dan kamu menekan tombol hapus tanpa benar-benar tahu alasannya.',
          'Rasa kurang enak itu layak didengarkan. Kamu baru saja menulis kesimpulan, sementara bukti dan alasannya masih tertinggal di kepalamu.') },
      { id: 'penerima', title: 'Dibaca dari kursi sebelah', body:
        p('Coba baca pesan yang nyaris terkirim itu sebagai desainernya. Ia baru menyelesaikan tabel tersebut setelah dua hari. Pesan pertama yang datang berisi empat kata dan sebuah penolakan. Apa yang tidak muat? Seluruh tabelnya? Di HP atau di laptop?') +
        vs('Empat kata yang sama', 'Yang kamu maksud', 'Yang terbaca',
          ['Satu nama cabang terlalu panjang', 'Seluruh tabelnya gagal'],
          ['Aku kenal datanya', 'Kamu tidak kenal datanya'],
          ['Ayo cari jalan keluar', 'Silakan perbaiki sendiri']) +
        p('Tidak ada yang berniat buruk di kedua kolom. Jaraknya muncul karena tulisan pendek tidak membawa nada suaramu, dan pembaca mengisi kekosongannya dengan kekhawatirannya sendiri.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang menggantikannya', body:
        story('Dari kalimat yang dihapus ke pesan yang dikirim', 'Contoh urutan. Kalau alatnya sudah terbuka, kamu bisa selesai lebih cepat.',
          { at: 'Menit 0–1', title: 'Hapus, jangan simpan di hati', text: 'Tulis masalahnya di catatan sendiri: “kolom cabang, nama panjang”.' },
          { at: 'Menit 1–4', title: 'Tempelkan buktinya', text: 'Salin gambar, ganti “Depok” dengan nama cabang terpanjang.', mood: 'up' },
          { at: 'Menit 4–6', title: 'Lihat hasilnya dengan jujur', text: 'Kadang ternyata muat. Kadang yang rusak justru kolom sebelahnya.' },
          { at: 'Menit 6–8', title: 'Tulis satu pertanyaan', text: 'Sebut keadaannya, tanyakan apa yang sebaiknya mengalah.' },
          { at: 'Menit 8–10', title: 'Kirim bersama gambarnya', text: 'Tambahkan kapan kamu membutuhkan jawabannya.', mood: 'up' }) +
        p('Menit keempat sampai keenam paling mudah dilewati, dan di sanalah kamu bisa terselamatkan dari malu. Dugaan tentang ukuran sering meleset. Huruf di tabel mungkin lebih kecil daripada bayanganmu, atau kolomnya memang dirancang bisa melebar.') },
      { id: 'hasil', title: 'Pesan yang akhirnya terkirim', body:
        chat('Pukul 16.12', 'Masalahnya sama persis dengan kalimat yang dihapus tadi.',
          { who: 'Kamu', text: '[potret tabel dengan nama cabang terpanjang] Nama cabang kita ada yang sepanjang ini. Kolomnya sebaiknya turun baris, atau namanya disingkat?', me: true },
          { who: 'Desainer', text: 'Ya ampun, panjang sekali. Disingkat saja, tapi alamat lengkapnya muncul saat diketuk. Aku tidak punya daftar cabangnya, boleh kirim?' },
          { who: 'Kamu', text: 'Boleh, ini daftarnya. Santai, aku mulai tabelnya Kamis.', me: true }) +
        p('Perhatikan permintaan di balasannya. Desainer meminta daftar cabang, sesuatu yang tidak akan ia minta kalau sedang sibuk membela tabelnya. Satu gambar membuat ia melihat celah yang sama, dan daftar itu akan memperbaiki rancangan berikutnya juga.',
          'Kalimat terakhirmu juga bekerja diam-diam. Dengan menyebut hari Kamis, kamu memberi ruang untuk berpikir tanpa membuat ia menebak seberapa mendesak urusannya. Pertanyaan tanpa batas waktu pada pukul empat sore mudah dibaca sebagai permintaan lembur.') },
      { id: 'ternyata', title: 'Kalau ternyata dugaanmu keliru', body:
        p('Ada kemungkinan nama terpanjang itu muat setelah ditempel. Berarti sepuluh menitmu menghasilkan ketenangan, dan desainernya terhindar dari teguran yang salah alamat. Kamu tidak perlu mengirim apa pun, atau cukup menulis, “Sudah kucoba dengan nama cabang terpanjang, aman.” Kabar baik seperti itu jarang diterima desainer, dan membuat pertanyaanmu berikutnya lebih mudah diterima.',
          'Ada juga kemungkinan yang rusak ternyata hal lain. Kolom cabangnya baik-baik saja, tetapi nama pengajar di sebelahnya terdesak. Seandainya kalimat pertamamu telanjur terkirim, kalian akan sibuk membahas kolom yang keliru. Bukti yang ditempel sebelum bicara menjaga pembicaraan tetap di tempat yang benar.') },
      { id: 'tanda', title: 'Tanda bahwa kalimatmu perlu dihapus dulu', body:
        ul('Panjangnya kurang dari satu baris dan isinya sebuah vonis.',
          'Kamu memakai kata “jelas”, “pasti”, atau “masa”.',
          'Pembaca harus membalas dengan “yang mana?” sebelum bisa berbuat apa-apa.',
          'Kamu merasa sedikit puas saat mengetiknya.') +
        p('Tanda terakhir agak menyakitkan, dan jujur. Menemukan kesalahan orang lain memang memberi rasa pintar sebentar. Nikmati di catatanmu sendiri, lalu kirim versi yang bisa ditindaklanjuti.') },
      { id: 'cepat', title: 'Saat kalimat pendek sudah cukup', body:
        p('Kalau kalian duduk bersebelahan dan sudah lama bekerja bersama, menunjuk layar sambil berkata “ini kepanjangan nggak, ya?” sudah memadai. Kedekatan membawa semua keterangan yang hilang dari tulisan. Begitu juga untuk keadaan genting, misalnya halaman yang sudah tayang dan menutupi tombol bayar. Sebut masalahnya langsung, lalu susulkan gambarnya.',
          'Di luar itu, coba periksa pesan terakhir yang kamu kirim ke desainer. Kalau ia harus bertanya balik sebelum bisa menjawab, simpan pesan itu sebagai bahan latihan dan tulis ulang malam ini.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w41-33-siapa-yang-memegang-keputusan',
    title: 'Pertanyaan yang Baik Menyerahkan Keputusan ke Ahlinya',
    excerpt: 'Penilaian hanya bisa diterima atau dibantah. Pertanyaan yang tulus memindahkan keputusan ke orang yang paling paham. Bedakan juga dari vonis berbaju tanya.',
    tags: ['Komunikasi', 'Desain'],
    lead: 'Di kursi pangkas rambut, “kependekan” dan “kalau besok disisir ke samping, bagian ini jatuhnya bagaimana?” membahas rambut yang sama. Hanya satu yang membuat tukang cukurnya berpikir.',
    sections: [
      { id: 'dua-jawaban', title: 'Berapa jawaban yang tersedia?', body:
        p('Cara termudah membedakan penilaian dan pertanyaan adalah menghitung jawaban yang mungkin. “Kolom ini terlalu sempit” menyediakan dua: setuju atau tidak. Kalau desainer setuju, ia mengaku salah. Kalau tidak, ia membantahmu. Kedua jalannya tidak nyaman.',
          '“Kalau nama dokternya tiga kali lebih panjang, bagian mana yang mengalah?” membuka banyak jalan. Namanya turun baris. Gelarnya dihilangkan. Kolom jam menyempit. Tabelnya berubah menjadi kartu. Desainer memilih dengan pengetahuannya, dan tidak perlu mengaku apa pun.') +
        table(['Kalimat', 'Jawaban yang tersedia', 'Siapa yang memutuskan'],
          ['“Ini terlalu sempit.”', 'Setuju atau bantah', 'Tidak jelas'],
          ['“Lebarkan jadi 200.”', 'Turuti atau tolak', 'Kamu'],
          ['“Kalau panjang, apa yang mengalah?”', 'Beberapa rancangan', 'Desainer']) },
      { id: 'mengapa', title: 'Mengapa penyerahan itu penting', body:
        p('Kamu tahu bentuk datanya. Desainer tahu bagaimana layar dibaca: ke mana mata jatuh pertama kali, apa yang dibandingkan orang, apa yang boleh hilang tanpa terasa. Keputusan yang baik membutuhkan kedua pengetahuan itu.',
          'Penilaian hanya mengirim separuh milikmu, lalu berhenti. Perintah lebih berani lagi, sebab ia mengambil separuh milik desainer dan mengisinya dengan tebakanmu. Pertanyaan mengirim pengetahuanmu dalam bentuk keadaan, kemudian meminta pengetahuannya dalam bentuk pilihan.',
          'Ada manfaat bagimu juga. Ketika suatu hari pemilik produk bertanya kenapa gelar dokter tidak ditampilkan, ada alasan yang bisa disebut, dan alasan itu datang dari orang yang memang bertugas memikirkannya.') },
      { id: 'samaran', title: 'Hati-hati dengan vonis berbaju tanya', body:
        p('Tanda tanya di ujung kalimat tidak otomatis menjadikannya pertanyaan. Orang bisa merasakan ketika jawabannya sudah kamu tentukan.') +
        vs('Bunyi yang mirip, niat yang berbeda', 'Vonis yang menyamar', 'Pertanyaan yang tulus',
          ['“Kenapa nggak dibikin lebih besar aja?”', '“Ukuran ini dipilih supaya apa yang menonjol?”'],
          ['“Memangnya ini bisa dibaca?”', '“Kalau hurufnya diperbesar 200 persen, susunannya jadi bagaimana?”'],
          ['“Sudah coba pakai data asli belum?”', '“Aku punya contoh yang panjang, boleh kutempel?”']) +
        p('Ujiannya sederhana: apakah ada jawaban yang bisa mengubah pikiranmu? Kalau tidak ada, kamu sedang menyampaikan pendapat. Itu boleh saja. Ucapkan terus terang sebagai pendapat, misalnya “aku khawatir hurufnya terlalu kecil untuk pasien lansia”, lengkap dengan alasannya. Pendapat yang jujur lebih mudah diterima daripada pertanyaan yang menjebak.') },
      { id: 'balasan', title: 'Setelah jawabannya datang', body:
        p('Menyerahkan keputusan berarti siap menerima jawaban yang tidak kamu sukai. Misalkan desainernya memilih gelar dokter tetap utuh dan kolom jam yang menyempit, padahal menurutmu sebaliknya. Tanyakan alasannya satu kali. Mungkin pasien memang memilih dokter berdasarkan spesialisasi yang tertulis di gelar itu.',
          'Kalau setelah mendengar alasannya kamu tetap melihat risiko, sampaikan akibat yang kamu ketahui: “Dengan lebar segitu, jam praktik ganda tidak muat. Ada tiga dokter yang seperti itu.” Kamu menambahkan keadaan baru, dan ia bisa memutuskan ulang. Yang merusak kepercayaan adalah mengangguk di obrolan, lalu diam-diam membangun versimu sendiri.') },
      { id: 'dapur', title: 'Hal yang sama di tempat lain', body:
        p('Pemilik rumah berkata kepada tukang, “Dapurnya jelek.” Tukangnya hanya bisa tersinggung atau membongkar semuanya. Pemilik rumah lain berkata, “Kalau dua orang memasak bersamaan, mereka lewat mana?” Tukangnya langsung mengeluarkan meteran, menggeser letak kompor di gambar, dan menyebut dua pilihan beserta biayanya.',
          'Pemilik kedua tidak lebih sopan karena basa-basi. Ia membawa keadaan yang hanya ia ketahui, yaitu kebiasaan memasak berdua, dan membiarkan ahlinya bekerja. Kamu memegang peran yang sama ketika membawa nama terpanjang ke meja desainer.') },
      { id: 'susun', title: 'Menyusunnya dari sebuah keluhan', body:
        ol('Tulis keluhanmu apa adanya, untuk dirimu sendiri: “tabel jadwal dokternya sempit”.',
          'Cari keadaan yang memicunya: ada nama dengan tiga gelar.',
          'Ubah menjadi kalimat “kalau…”: kalau namanya memakai tiga gelar.',
          'Akhiri dengan hal yang harus dipilih: bagian mana yang mengalah?',
          'Tempelkan contohnya, lalu kirim.') +
        p('Setelah beberapa kali, langkah pertama sampai keempat terjadi dalam satu tarikan napas. Kamu akan mulai melihat rancangan sebagai kumpulan keadaan, dan kalimat “kalau” muncul dengan sendirinya. Rancangan yang dulu terasa salah pun mulai terbaca sebagai rancangan yang belum lengkap.') },
      { id: 'batas', title: 'Kapan sebaiknya menyatakan saja', body:
        p('Ada fakta yang tidak perlu dibungkus tanya. Kalau sebuah animasi tidak didukung perangkat yang kalian layani, katakan demikian. Kalau teksnya kurang kontras menurut pedoman yang kalian ikuti, sebutkan angkanya. Mengubah fakta menjadi pertanyaan membuat orang menebak-nebak apakah hal itu masih bisa ditawar.',
          'Bertanya juga bisa menjadi cara menghindari tanggung jawab. Kalau pilihannya kecil dan mudah diubah, ambil sendiri dan kabarkan.',
          'Hari ini, cari satu kalimatmu yang diakhiri titik dalam percakapan tentang desain. Hitung ada berapa jawaban yang ia sediakan. Kalau hanya dua, ubah menjadi kalimat “kalau” dan lihat apa yang datang.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w41-34-mitos-bertanya-sebanyaknya',
    title: 'Mitos: Semakin Banyak Bertanya, Semakin Bagus',
    excerpt: 'Begitu merasakan manfaat bertanya, kita mudah berlebihan. Lima belas pertanyaan pada coretan pertama bisa menghentikan ide yang baru tumbuh.',
    tags: ['Komunikasi', 'Desain'],
    lead: 'Kamu mengirim lima belas pertanyaan tentang satu coretan, rapi bernomor. Dua hari berlalu. Balasannya satu baris: “Nanti aku lihat, ya.”',
    sections: [
      { id: 'rasa', title: 'Kenapa terasa seperti kebaikan', body:
        p('Kepercayaan ini tumbuh dari pengalaman yang benar. Kamu pernah diam, lalu layarnya rusak di tangan pengguna. Sekali bertanya, kerusakan itu tercegah. Wajar kalau kesimpulannya: tambah lagi.',
          'Daftar panjang juga terlihat rajin. Ia menunjukkan bahwa kamu sudah berpikir tentang huruf besar, layar kecil, sinyal lemah, dan bahasa lain. Ada pula rasa aman di dalamnya, karena kalau nanti ada yang terlewat, kamu sudah pernah menanyakannya.',
          'Yang jarang terlihat adalah keadaan orang di ujung sana ketika daftar itu tiba.') },
      { id: 'harga', title: 'Biaya yang ditanggung penerimanya', body:
        p('Bayangkan coretan halaman tiket sebuah museum. Desainer sedang menimbang dua arah: memilih tanggal dulu, atau memilih pameran dulu. Pertanyaanmu tentang tulisan saat tiket habis, warna tombol mati, dan nama pameran yang panjang semuanya masuk akal. Tidak satu pun menolong ia memilih arah.') +
        receipt('Struk: lima belas pertanyaan pada satu coretan', 'Contoh perkiraan. Sebagian besar baris dibayar sebelum satu keputusan pun terjadi.', 'mahal, dan coretannya mungkin dibuang',
          ['Membaca dan memilah daftarnya', 'setengah jam'],
          ['Menjawab untuk arah yang belum dipilih', 'setengah hari'],
          ['Kehilangan alur berpikir', 'sulit dihitung'],
          ['Pertanyaan terpenting', 'terselip di nomor sebelas'],
          ['Ragu memperlihatkan coretan lagi', 'dibayar bulan depan']) +
        p('Baris terakhir paling merugikan. Kamu ingin melihat rancangan lebih awal, dan kebiasaan ini mengajari desainer untuk memperlihatkannya lebih lambat.') },
      { id: 'waktu', title: 'Pertanyaan punya musimnya', body:
        p('Pegangan yang lebih tepat: cocokkan pertanyaannya dengan keputusan yang sedang diambil. Dua pertanyaan pada saat yang pas lebih menolong daripada lima belas pada saat yang salah.') +
        table(['Tahap', 'Yang sedang diputuskan', 'Pertanyaan yang membantu'],
          ['Coretan beberapa arah', 'Bentuk besar', 'Orang datang ke sini untuk apa? Datanya memang tersedia?'],
          ['Arah sudah dipilih', 'Susunan dan prioritas', 'Apa yang tidak boleh terpotong? Kalau panjang bagaimana?'],
          ['Rancangan rinci', 'Setiap keadaan', 'Kosong, menunggu, gagal, tiket habis?'],
          ['Sedang dibangun', 'Sisa kecil', 'Satu per satu, bersama potretnya']) +
        p('Ada satu pertanyaan yang boleh datang sangat awal: hal yang bisa menggugurkan seluruh arah. Kalau sistem museum tidak menyimpan sisa tiket per jam, desainer perlu tahu sebelum menggambar pemilih jam. Sampaikan itu segera, sendirian, tanpa ditemani empat belas yang lain.') },
      { id: 'saring', title: 'Menyaring sebelum mengirim', body:
        p('Kamu tetap boleh menulis semua pertanyaan yang muncul. Tulis di catatanmu, lalu pilah dengan empat keranjang.') +
        quad('Ke mana perginya setiap pertanyaan', 'Dua sumbu: apakah jawabannya mengubah rancangan, dan apakah kamu bisa mencari tahu sendiri.', ['Bisa kuperiksa sendiri', 'Hanya desainer yang tahu'], ['Mengubah rancangan', 'Tidak mengubahnya'],
          [['Periksa, lalu bawa hasilnya', 'Contoh: sisa tiket per jam ada atau tidak'], ['Tanyakan sekarang', 'Maksimal dua atau tiga'], ['Jawab sendiri', 'Contoh: warna saat ditekan'], ['Simpan untuk nanti', 'Tanyakan saat rancangan rinci']], 1) +
        p('Kotak kiri atas sering diremehkan. “Apakah kita punya data sisa tiket per jam?” sebenarnya pertanyaan untukmu. Memeriksanya lebih dulu mengubah satu beban menjadi satu kabar yang berguna.') },
      { id: 'contoh', title: 'Contoh: dari lima belas menjadi dua', body:
        p('Kembali ke halaman tiket museum. Setelah dipilah, tiga pertanyaan ternyata bisa kamu periksa sendiri di sistem. Empat menyangkut warna dan jarak yang sudah diatur di panduan tampilan. Enam baru bermakna setelah arahnya dipilih. Sisanya dua: orang datang membawa tanggal atau membawa nama pameran, dan bolehkah satu pesanan berisi dua pameran?',
          'Kedua pertanyaan itu membantu desainer memilih arah hari itu juga. Kalau kebanyakan orang datang dengan tanggal yang sudah pasti, arah pertama menang, dan pertanyaan soal pameran yang panjang bisa berubah bentuk sama sekali.') },
      { id: 'susul', title: 'Yang disimpan jangan sampai hilang', body:
        p('Kekhawatiran yang tersisa: bagaimana kalau pertanyaan yang ditunda terlupakan? Tempelkan catatannya pada layar yang bersangkutan, dan sebutkan keberadaannya kepada desainer.') +
        quote('“Untuk sekarang aku cuma punya dua pertanyaan. Ada enam lagi yang lebih kecil, kusimpan sampai arahnya terpilih. Kabari kalau sudah, ya.”') +
        p('Kalimat ini menenangkan kedua pihak. Desainer tahu bahwa rinciannya akan dibahas, dan kamu tidak perlu mengingat semuanya. Sering kali, setelah arahnya dipilih, separuh catatan itu gugur sendiri karena bagiannya sudah tidak ada.') },
      { id: 'benar', title: 'Saat bertanya banyak memang tepat', body:
        p('Layar yang memindahkan uang, menyimpan data kesehatan, atau dipakai dalam keadaan darurat pantas ditanyai habis-habisan sebelum dibangun. Begitu pula rancangan yang akan diserahkan ke tim lain tanpa kesempatan bertanya lagi. Untuk keadaan semacam ini, jadwalkan satu pertemuan khusus dan bahas daftarnya bersama, supaya tidak menjadi surat panjang.',
          'Anggota baru juga boleh bertanya lebih banyak, karena ia sedang belajar cara tim berpikir.',
          'Sebelum mengirim pesan berikutnya, hitung pertanyaannya. Kalau lebih dari tiga, tanyakan pada dirimu mana yang harus dijawab hari ini. Kirim yang itu saja.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w41-35-lima-pertanyaan-dipraktikkan',
    title: 'Lima Pertanyaan untuk Desainermu, dari Gambar sampai Catatan',
    excerpt: 'Ikuti satu rancangan layar donor darah melewati lima pertanyaan, mulai dari nomor lima. Lengkap dengan pesan, jawaban, dan catatan yang bisa kamu tiru.',
    tags: ['Desain', 'Template'],
    lead: 'Kamu butuh rancangan yang arahnya sudah dipilih, beberapa contoh isi yang sulit, dan sekitar dua puluh menit. Sisanya tinggal mengikuti urutan.',
    sections: [
      { id: 'layar', title: 'Layar yang dikerjakan', body:
        p('Contohnya layar jadwal donor darah. Setiap kegiatan tampil sebagai kartu: nama tempat, tanggal dan jam, golongan darah yang sedang dibutuhkan, sisa kuota, dan tombol Daftar. Di gambar, tempatnya “Balai Kota”, kebutuhannya “O”, kuotanya “24”.',
          'Sebelum bertanya, siapkan tiga isi yang meniru data sungguhan. Tempat bernama “Gedung Serbaguna Kelurahan Sukamaju Lantai Dasar Pintu Timur”. Kegiatan tanpa informasi kebutuhan. Kegiatan yang kuotanya sudah nol. Semuanya karangan, dan bentuknya wajar.') },
      { id: 'lima', title: 'Langkah 1: mulai dari nomor lima', body:
        p('Kirim atau ucapkan satu pertanyaan ini lebih dulu: ' + b('bagian mana yang tidak boleh terpotong?')) +
        chat('Pembuka', 'Satu jawaban yang akan dipakai berulang kali di langkah berikutnya.',
          { who: 'Kamu', text: 'Di kartu ini, bagian mana yang harus selalu utuh, apa pun isinya?', me: true },
          { who: 'Desainer', text: 'Tanggal, jam, dan tempatnya. Orang bisa salah datang kalau itu terpotong. Kebutuhan golongan darah boleh ringkas.' }) +
        p('Catat apa adanya. Dari sini kamu sudah bisa menebak jawaban untuk teks panjang: nama tempat akan turun baris dan tidak dipotong. Tebakan itu tetap kamu bawa sebagai usulan, supaya desainernya tinggal membenarkan atau mengoreksi.') },
      { id: 'empat', title: 'Langkah 2: empat keadaan, dengan usulan', body:
        p('Buat empat potret cepat. Salin gambarnya, ganti isinya, dan jangan pusing soal kerapian. Lalu tulis satu pertanyaan untuk setiap potret, bersama usulan kalau kamu punya.') +
        screens('Empat potret untuk dibawa', 'Isi layar ini adalah usulan awal. Desainer boleh mengubah semuanya.',
          { name: 'Panjang', state: 'ok', text: 'Nama tempat tiga baris. Kartunya boleh lebih tinggi?', button: 'Daftar' },
          { name: 'Kosong', state: 'empty', text: 'Belum ada jadwal di kotamu', button: 'Lihat kota lain' },
          { name: 'Menunggu', state: 'loading', text: 'Kerangka tiga kartu' },
          { name: 'Gagal', state: 'error', text: 'Jadwal belum bisa dimuat', button: 'Coba lagi' }) +
        p('Pada potret kosong, ada dua kekosongan yang berbeda. Seluruh daftar bisa kosong, dan satu bagian kartu juga bisa kosong, yaitu kebutuhan golongan darah. Tanyakan keduanya. Kosong yang kedua lebih sering terlewat karena kartunya tetap tampak normal.') },
      { id: 'jawaban', title: 'Langkah 3: catat jawabannya sebagai aturan', body:
        p('Setelah obrolan selesai, ubah jawabannya menjadi kalimat yang bisa langsung dibangun. Contoh hasil untuk layar donor:') +
        table(['Pertanyaan', 'Keputusan', 'Alasannya'],
          ['Tidak boleh terpotong', 'Tanggal, jam, tempat', 'Orang bisa salah datang'],
          ['Teks panjang', 'Tempat turun baris, kartu meninggi', 'Mengikuti baris pertama'],
          ['Kebutuhan kosong', 'Tulis “Semua golongan”, setelah dipastikan ke petugas', 'Kosong bisa disangka tidak butuh'],
          ['Daftar kosong', 'Tawarkan kota terdekat', 'Orang sudah berniat donor'],
          ['Menunggu', 'Kerangka kartu', 'Tinggi layar tidak melompat'],
          ['Gagal', 'Tombol coba lagi dan nomor petugas', 'Ada jalan lain untuk mendaftar']) +
        p('Baris ketiga memperlihatkan sesuatu yang penting. Desainer mengusulkan “Semua golongan”, tetapi arti data kosong itu tidak bisa diputuskan oleh kalian berdua. Mungkin artinya memang semua, mungkin petugas lupa mengisi. Pertanyaan yang baik kadang berakhir dengan nama orang ketiga.') },
      { id: 'macet', title: 'Kalau jawabannya “terserah kamu”', body:
        p('Jawaban ini cukup sering muncul, terutama untuk keadaan gagal. Artinya bisa dua: desainer percaya kepadamu, atau ia belum sempat memikirkannya. Ajukan usulan yang jelas dan mintalah satu kata. “Kalau gagal, aku tampilkan tombol coba lagi dan nomor petugas. Setuju?” Dengan begitu keputusannya tetap milik berdua.',
          'Kalau dua jawaban saling bertabrakan, kembalikan ke jawaban nomor lima. Pada layar donor, tempat harus utuh dan tombol Daftar diminta selalu terlihat tanpa menggulir. Dengan nama tiga baris di HP kecil, keduanya bisa berebut ruang. Tanyakan mana yang menang, lalu tulis pemenangnya.') },
      { id: 'pesan', title: 'Kalau tidak bisa bertemu', body:
        p('Untuk tim yang bekerja berjauhan, satu pesan bisa memuat semuanya. Susun seperti ini:') +
        anatomy('Satu pesan untuk satu layar', 'Tempel keempat potret di bawah pesannya.',
          ['Layar jadwal donor, arah B yang sudah dipilih.', 'Menyebut layar dan versinya, supaya tidak tertukar.'],
          ['Yang tidak boleh terpotong apa saja?', 'Pertanyaan pembuka, dijawab lebih dulu.'],
          ['Di bawah ada empat potret beserta usulanku.', 'Desainer cukup membenarkan atau mengoreksi.'],
          ['Aku mulai membangunnya Rabu.', 'Memberi batas waktu tanpa mendesak.']) },
      { id: 'periksa', title: 'Sebelum mulai mengetik kode', body:
        checks('Layar ini siap dibangun kalau',
          'Bagian yang harus utuh sudah disebut oleh desainernya sendiri.',
          'Isi terpanjang sudah ditempel di gambar dan dilihat berdua.',
          'Kekosongan seluruh daftar dan kekosongan satu bagian dijawab terpisah.',
          'Keadaan gagal memberi orang sesuatu untuk dilakukan.',
          'Pertanyaan untuk pihak ketiga punya nama orang yang akan bertanya.',
          'Semua keputusan tertulis di dekat rancangannya.') +
        p('Untuk kartu kecil yang mirip dengan kartu lain di aplikasimu, lewati potretnya dan pakai aturan yang sudah ada. Untuk layar baru yang isinya datang dari pengguna, dua puluh menit ini biasanya layak.',
          'Simpan kelima pertanyaannya di catatan yang mudah kamu buka. Rancangan berikutnya mungkin datang sore ini, ketika kamu sudah lelah dan paling tergoda untuk menebak.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w41-36-pertanyaan-yang-ingin-didengar',
    title: 'Pertanyaan Apa yang Paling Ingin Didengar Desainermu?',
    excerpt: 'Kamu punya dugaan, dan desainermu punya jawabannya. Refleksi untuk dua kursi, dengan cara menanyakannya tanpa canggung dan satu langkah lanjutan.',
    tags: ['Refleksi', 'Kerja tim'],
    lead: 'Tebak dulu sebelum bertanya kepada orangnya. Dari semua hal yang pernah kamu tanyakan tentang rancangannya, mana yang membuat ia berhenti sebentar lalu berkata, “Wah, bagus itu”?',
    sections: [
      { id: 'tebak', title: 'Tebakanmu, ditulis dulu', body:
        p('Ambil kertas dan tulis tiga pertanyaan terakhir yang kamu ajukan kepada desainermu. Salin persis dari riwayat obrolan kalau perlu. Ingatan cenderung memperhalus kalimat kita sendiri.',
          'Beri tanda pada setiap kalimat: apakah jawabannya mengubah sesuatu di rancangan, mengubah sesuatu di kodemu, atau tidak mengubah apa-apa. Kalau ketiganya jatuh ke golongan terakhir, kamu mungkin lebih banyak meminta konfirmasi daripada bertanya. Itu informasi, dan kamu tidak perlu malu karenanya. Konfirmasi juga dibutuhkan, asalkan ada ruang untuk jenis yang lain.') },
      { id: 'jenis', title: 'Jenis pertanyaan dan rasanya di seberang', body:
        dots('Seberapa banyak ruang yang diberikan', 'Gambaran untuk bercermin. Desainermu bisa punya urutan yang berbeda, dan justru itu yang perlu kamu dengar.',
          ['“Ini berapa piksel?”', 1, 'Perlu, tetapi sering sudah tertulis di berkasnya'],
          ['“Ini sudah final?”', 1, 'Terdengar seperti pintu yang mau ditutup'],
          ['“Kalau datanya begini bagaimana?”', 4, 'Membawa kabar yang belum ia punya'],
          ['“Apa yang paling penting di sini?”', 5, 'Mengundang ia menjelaskan alasannya'],
          ['“Bagian mana yang masih kamu ragukan?”', 5, 'Mengajak berpikir bersama']) +
        p('Pertanyaan terakhir jarang diucapkan programmer, padahal hampir setiap rancangan punya bagian yang dibuat dengan ragu. Kadang keraguannya menyangkut hal yang bisa kamu jawab dalam semenit, misalnya apakah sebuah data tersedia. Tanpa ditanya, ia mungkin menyimpannya karena mengira itu urusannya sendiri.') },
      { id: 'kejutan', title: 'Jawaban yang pernah mengejutkanmu', body:
        p('Sekarang ingat satu jawaban yang tidak kamu duga. Mungkin kamu bertanya apakah boleh memendekkan sebuah teks kecil berwarna abu-abu, dan ternyata teks itulah alasan seluruh halaman dibuat.',
          'Bayangkan contoh dari aplikasi antrean kantor kelurahan. Programmer mengira angka antrean besar di tengah adalah pusat layarnya. Desainernya menjelaskan bahwa yang paling dijaga adalah baris kecil “perkiraan dipanggil pukul 10.40”, karena orang ingin tahu apakah sempat pergi memfotokopi berkas. Setelah tahu, programmer itu memilih memperbarui perkiraan lebih sering, dan membiarkan hiasannya belakangan.') +
        quote('Tulis versimu: “Kukira yang penting [bagian A]. Ternyata [bagian B], karena [alasan orangnya].”') +
        p('Kalau kamu tidak menemukan satu pun kejutan, ada dua kemungkinan. Kalian memang sudah sangat sepaham, atau pertanyaanmu selama ini hanya menanyakan hal yang jawabannya sudah kamu tebak.') },
      { id: 'desainer', title: 'Untuk kamu yang duduk di kursi desainer', body:
        ul('Pertanyaan apa dari programmer yang pernah memperbaiki rancanganmu? Sudahkah ia tahu bahwa pertanyaannya berguna?',
          'Pertanyaan apa yang membuatmu lelah? Apakah jawabannya sebenarnya bisa kamu tuliskan sekali di berkas rancangan?',
          'Hal apa yang selalu ingin kamu tanyakan tentang datanya, tetapi terasa terlalu teknis untuk diucapkan?') +
        p('Pertanyaan kedua layak ditindaklanjuti berdua. Kalau setiap layar memancing pertanyaan yang sama tentang jarak atau warna, masalahnya ada pada cara informasi itu disimpan. Satu perbaikan di sana membebaskan percakapan kalian untuk hal yang lebih menarik.') },
      { id: 'cara', title: 'Menanyakannya tanpa canggung', body:
        p('Bertanya “apa pertanyaan favoritmu?” di tengah rapat memang aneh. Selipkan setelah satu layar selesai, ketika kalian berdua masih ingat kejadiannya.') +
        chat('Setelah layar antrean dirilis', 'Contoh obrolan singkat yang hasilnya bisa dipakai di layar berikutnya.',
          { who: 'Kamu', text: 'Dari semua yang kutanyakan waktu bikin layar ini, mana yang paling membantu kamu?', me: true },
          { who: 'Desainer', text: 'Yang soal nomor antrean lewat tengah malam. Aku sama sekali tidak kepikiran.' },
          { who: 'Kamu', text: 'Kalau yang paling mengganggu?', me: true },
          { who: 'Desainer', text: 'Pertanyaan warna yang datang satu-satu. Kalau dikumpulkan sekalian, aku lebih enak.' }) +
        p('Jawaban kedua sama berharganya. Isinya murah untuk diubah, dan kamu mungkin tidak akan pernah mengetahuinya kalau tidak bertanya. Terima tanpa membela diri, lalu perlihatkan perubahannya pada layar berikutnya.') },
      { id: 'diam', title: 'Pertanyaan yang tidak jadi diucapkan', body:
        p('Ada satu golongan lagi yang tidak tercatat di riwayat obrolan, yaitu pertanyaan yang sempat terpikir lalu kamu simpan. Apa yang menahannya? Takut terdengar bodoh, takut terlambat, atau takut menambah pekerjaan? Pilih satu yang masih relevan dan kirim dengan pengantar jujur, misalnya “mungkin ini sudah kamu pikirkan”.') },
      { id: 'langkah', title: 'Satu langkah sesuai jawabanmu', body:
        ul(`${b('Kamu hampir tidak pernah bertanya.')} Mulai dengan satu untuk rancangan berikutnya: apa yang tidak boleh terpotong?`,
          `${b('Kamu bertanya, tetapi terlambat.')} Pindahkan pertanyaannya ke hari rancangan diterima, sebelum baris kode pertama.`,
          `${b('Kamu bertanya banyak dan jawabannya pendek.')} Kurangi jumlahnya, tambahkan contoh yang bisa dilihat.`,
          `${b('Percakapannya sudah hidup.')} Kumpulkan lima pertanyaan terbaik kalian di satu catatan dan berikan kepada anggota baru.`) +
        p('Kalau kamu bekerja tanpa desainer, pertanyaannya tetap berlaku. Ajukan kepada dirimu sendiri dengan jeda satu malam antara menggambar dan membangun, atau kepada satu orang yang akan memakai layarnya.',
          'Tulis pertanyaan yang kamu temukan persis seperti waktu diucapkan. Kalimat yang pernah berhasil di antara dua orang sungguhan biasanya lebih enak dipakai lagi daripada kalimat yang disusun dari teori.') },
    ],
  },
];
