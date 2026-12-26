import { p, ul, ol, b, h3, quote, table, vs, checks, story, chat, anatomy, halve, hub, fig, row, node, arr, dots, screens } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w01-19-satu-pertanyaan-mengubah-permintaan',
    title: 'Satu Pertanyaan yang Mengubah Isi Permintaan',
    excerpt: 'Menanyakan kejadian terakhir di balik sebuah permintaan bisa membuka masalah yang sebenarnya, dan kadang membuat fitur aslinya tidak diperlukan.',
    tags: ['Requirement', 'Product Thinking'],
    lead: 'Sebelum memikirkan bagaimana sebuah fitur dibuat, cari tahu hari apa ia mulai dibutuhkan. Cerita di balik hari itu sering lebih berguna daripada spesifikasi.',
    sections: [
      { id: 'pertanyaan', title: 'Pertanyaannya sederhana', body:
        p('Seseorang meminta tombol Batal di halaman pesanan. Kamu sudah melihat rumitnya: uang, stok, voucher, gudang. Naluri teknismu ingin membereskan semua itu satu per satu.',
          'Coba tunda, lalu tanyakan satu hal:') +
        quote('“Kejadian apa yang terakhir membuat tombol ini dibutuhkan?”') +
        p('Misalkan jawabannya begini. Setiap pagi layanan pelanggan menerima permintaan batal, dan sebagian besar datang dari pembeli yang salah menulis alamat. Mereka membatalkan pesanan, lalu memesan barang yang sama lagi dengan alamat yang benar.',
          'Dengarkan sekali lagi. Pembeli-pembeli itu tidak ingin batal. Mereka ingin paketnya sampai ke rumah yang tepat. Pembatalan kebetulan menjadi satu-satunya jalan yang disediakan.') +
        fig('Permintaan yang sama, dibaca mundur', 'Contoh. Bergerak dari solusi ke kejadian membuka jalan lain.',
          row(node('Tombol Batal', 'Yang diminta'), arr('mengapa'), node('Banyak yang batal', 'Yang terlihat'), arr('kejadiannya'), node('Alamat salah tulis', 'Masalahnya', true), arr('maka'), node('Ubah alamat', 'Pilihan baru'))) },
      { id: 'mengapa-manjur', title: 'Mengapa “kejadian terakhir” manjur', body:
        p('Pertanyaan umum mengundang jawaban umum. “Fitur ini untuk apa?” biasanya dijawab “supaya pembeli lebih mudah”. Benar, sopan, dan tidak membantu.',
          'Kejadian terakhir memaksa ingatan mengambil sesuatu yang nyata. Ada orangnya, ada waktunya, ada urutannya. Orang yang bercerita akan menyebut detail yang tidak ia anggap penting, seperti “terus dia pesan lagi barang yang sama”. Justru detail sampingan itu yang membuka masalahnya.',
          'Pertanyaan ini juga ringan dijawab. Peminta fitur tidak harus merancang apa pun atau membela idenya. Ia cukup mengingat.') },
      { id: 'pilihan', title: 'Masalah yang jelas membuka pilihan', body:
        p('Selama yang dibicarakan adalah tombol Batal, pilihannya cuma dua: dibuat atau tidak. Begitu yang dibicarakan adalah alamat yang salah, kamu bisa menawarkan beberapa jalan.') +
        table(['Pilihan', 'Yang diselesaikan', 'Harganya'],
          ['Tombol Batal penuh', 'Semua alasan batal', 'Uang, stok, voucher, gudang'],
          ['Tombol Ubah Alamat', 'Salah alamat setelah memesan', 'Perlu batas: sebelum dikemas'],
          ['Konfirmasi alamat saat checkout', 'Mencegah sebagian salah tulis', 'Satu langkah tambahan bagi pembeli'],
          ['Alamat utama yang tersimpan', 'Salah ketik berulang', 'Tidak menolong pembeli baru']) +
        p('Tidak satu pun otomatis menang. Konfirmasi saat checkout paling murah, tetapi menambah langkah untuk semua orang. Ubah Alamat lebih tepat sasaran, tetapi menuntut pemeriksaan status dan ongkos kirim. Perbandingan inilah yang tadinya tidak mungkin dilakukan, karena masalahnya belum bernama.') },
      { id: 'periksa', title: 'Satu cerita belum menjadi bukti', body:
        p('Hati-hati dengan kebalikannya. Setelah mendengar cerita yang meyakinkan, kamu bisa terlalu cepat membuang permintaan asli. Kejadian terakhir hanyalah kejadian yang paling segar di ingatan. Ia belum tentu yang paling sering.',
          'Lanjutkan dengan pemeriksaan kecil. Buka sejumlah permintaan batal dari beberapa hari terakhir, lalu kelompokkan alasannya. Dua puluh catatan sudah cukup untuk melihat apakah salah alamat memang mendominasi atau kebetulan muncul kemarin.',
          'Kalau ternyata separuhnya karena barang terlalu lama dikirim, Ubah Alamat tidak akan banyak menolong. Lebih baik kamu tahu sekarang.') },
      { id: 'tanpa-kejadian', title: 'Kalau kejadiannya ternyata tidak ada', body:
        p('Kadang jawabannya adalah jeda, lalu “belum ada sih, buat jaga-jaga”. Jawaban ini juga informasi. Permintaannya lahir dari kekhawatiran, dari melihat aplikasi lain, atau dari arahan atasan yang diteruskan tanpa konteks.',
          'Kekhawatiran tidak otomatis bisa diabaikan. Cadangan data dan batas akses memang harus disiapkan sebelum ada kejadian. Bedanya, kamu sekarang menimbang risiko, sehingga pertanyaannya berubah menjadi: seberapa buruk akibatnya kalau terjadi, dan adakah cara manual yang cukup sampai saat itu?',
          'Kalau permintaannya diteruskan dari orang lain, minta dihubungkan dengan orang pertama yang mengalaminya. Cerita yang sudah melewati dua orang biasanya tinggal berisi nama fitur, sedangkan detail yang kamu cari tertinggal di tangan pertama.') },
      { id: 'kembali', title: 'Kembali ke peminta dengan hormat', body:
        p('Orang yang meminta tombol Batal tidak salah. Ia melihat masalah nyata lalu menyampaikan jalan keluar yang terpikir, seperti yang kita lakukan saat meminta obat batuk di apotek. Karena itu, jangan datang dengan nada “sebenarnya yang Ibu butuhkan adalah…”.') +
        ul('Ulangi masalahnya dengan kata-kata mereka, lalu minta dikoreksi.',
          'Tunjukkan dua pilihan, termasuk permintaan aslinya, beserta harganya.',
          'Sebutkan apa yang tetap tidak terselesaikan oleh usulanmu.',
          'Biarkan mereka ikut memilih. Mereka yang akan hidup dengan hasilnya.') +
        p('Kadang setelah semua itu, jawabannya tetap tombol Batal. Tidak apa-apa. Kamu membuatnya dengan mengetahui siapa yang memakai dan mengapa, sehingga keputusan kecil di sepanjang jalan jadi lebih mudah.',
          'Pakai pertanyaan ini pada permintaan berikutnya yang mengubah data, uang, atau pekerjaan orang lain. Untuk salah ketik di halaman depan, perbaiki saja tanpa wawancara.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w01-20-dua-belas-pertanyaan-satu-dikirim',
    title: 'Dua Belas Pertanyaan Ditulis, Satu yang Dikirim',
    excerpt: 'Daftar pertanyaanmu panjang dan semuanya masuk akal. Sebelum menekan kirim, lihat apa yang akan terjadi di sisi penerima dan cara memilih satu.',
    tags: ['Komunikasi', 'Requirement'],
    lead: 'Jempolmu sudah di atas tombol kirim. Pesannya rapi, bernomor satu sampai dua belas, dan hampir pasti tidak akan dijawab lengkap.',
    sections: [
      { id: 'momen', title: 'Kamu baru saja teliti', body:
        p('Setelah menemukan bahwa tombol Batal menyentuh uang, stok, dan kurir, kamu menulis semua yang belum jelas. Voucher hangus atau kembali? Admin boleh membatalkan? Bagaimana kalau sebagian barang sudah dikirim? Dalam sepuluh menit, daftarnya penuh.',
          'Ada rasa puas di sini. Daftar itu bukti bahwa kamu berpikir. Mengirim semuanya terasa bertanggung jawab, dan diam-diam juga terasa aman: kalau nanti ada yang salah, kamu “sudah bertanya”.') },
      { id: 'penerima', title: 'Yang terjadi di layar seberang', body:
        p('Sekarang bayangkan penerimanya membuka pesan itu di sela rapat, lewat ponsel. Pertanyaan pertama butuh mengecek ke keuangan. Pertanyaan ketiga tidak ia pahami. Pertanyaan ketujuh belum pernah terpikir olehnya.',
          'Kemungkinan besar ia akan menjawab yang termudah, menunda sisanya, atau membalas “diatur saja, Mas”. Balasan terakhir terdengar seperti kebebasan, padahal kamu baru saja menerima dua belas keputusan bisnis untuk ditanggung sendiri.') +
        screens('Pesan yang sama di ponsel penerima', 'Contoh. Pesan yang bisa dijawab sambil berjalan lebih mungkin dijawab.',
          { name: '12 pertanyaan', state: 'error', text: 'Perlu waktu khusus. Dibaca, lalu ditunda.', button: 'Nanti saja' },
          { name: '1 pertanyaan', state: 'ok', text: 'Kejadian terakhirnya bagaimana?', button: 'Kirim suara' }) +
        p('Tanda bahwa pesanmu sedang menuju nasib itu cukup mudah dikenali: penerima harus menggulir layar, ada istilah yang perlu dijelaskan, atau kamu sendiri tidak tahu mana yang harus dijawab lebih dulu.') },
      { id: 'pertanyaan-induk', title: 'Cari pertanyaan induknya', body:
        p('Kedua belas pertanyaan itu punya kesamaan. Semuanya menganggap tombol Batal memang harus dibuat. Kalau anggapan itu goyah, sebagian besar daftar ikut gugur. Jadi pertanyaan terpenting adalah yang menguji anggapan tersebut.') +
        halve('Satu jawaban mengecilkan daftar', 'Contoh. Angkanya jumlah pertanyaan yang masih perlu dijawab.',
          [12, 'Semua menganggap tombol Batal pasti dibuat'],
          [5, 'Ternyata pembeli hanya ingin mengganti alamat'],
          [2, 'Dibatasi: sebelum dikemas, di kota yang sama']) +
        p('Cara menemukannya: ambil tiap pertanyaan dan tanyakan, “Kalau jawabannya mengejutkan, berapa pertanyaan lain yang hilang?” Yang menggugurkan paling banyak adalah induknya. Untuk permintaan fitur, pertanyaan induknya hampir selalu tentang kejadian yang memicunya.') },
      { id: 'sepuluh-menit', title: 'Sepuluh menit sebelum menekan kirim', body:
        ol(b('Pindahkan daftarnya ke catatan.') + ' Jangan dihapus. Kamu akan membutuhkannya lagi setelah masalahnya jelas.',
          b('Coret yang bisa kamu cari sendiri.') + ' Aturan voucher mungkin sudah tertulis di halaman bantuan atau terlihat di kode.',
          b('Tandai satu induk.') + ' Pilih yang paling banyak menggugurkan pertanyaan lain.',
          b('Tulis dalam satu tarikan napas.') + ' Kalau perlu membaca dua kali, sederhanakan.',
          b('Beri tahu ada lanjutannya.') + ' Penerima berhak tahu bahwa satu jawaban belum berarti pekerjaan dimulai.') +
        anatomy('Satu pesan yang mudah dijawab', 'Setiap bagian punya tugas. Tidak ada istilah teknis yang perlu diterjemahkan.',
          ['Soal tombol Batal, saya mau pastikan hasilnya pas.', 'Menunjukkan kamu berniat mengerjakan.'],
          ['Kejadian apa yang terakhir bikin Ibu butuh tombol ini?', 'Pertanyaan induk, dijawab dengan cerita.'],
          ['Pesan suara juga boleh.', 'Menurunkan usaha untuk menjawab.'],
          ['Setelah itu saya kabari pilihannya besok pagi.', 'Memberi waktu yang jelas untuk langkah berikutnya.']) },
      { id: 'tidak-dibalas', title: 'Kalau tetap tidak dibalas', body:
        p('Satu pertanyaan yang pendek pun bisa tenggelam. Tunggu sewajarnya, lalu ganti jalurnya: telepon lima menit, mampir ke mejanya, atau tanyakan kepada orang yang sehari-hari menangani keluhan pembeli. Orang terdekat dengan kejadian sering punya cerita yang lebih lengkap daripada orang yang mengirim permintaan.',
          'Hindari kalimat “kalau tidak dibalas, saya anggap setuju” untuk urusan uang atau data. Orang yang sibuk bisa saja belum sempat membaca. Untuk hal yang mudah diubah, kamu boleh jalan dengan usulan bawaan, asalkan ditulis jelas: “Saya mulai dari pesanan yang belum dibayar. Sisanya menunggu cerita dari Ibu.” Pekerjaan tetap bergerak, dan batasnya terlihat oleh semua orang.') },
      { id: 'setelah', title: 'Setelah jawabannya datang', body:
        p('Dengarkan atau baca dua kali. Pada kali pertama kamu cenderung mencari pembenaran untuk rencanamu. Pada kali kedua, perhatikan apa yang dilakukan orang di dalam cerita itu. Mereka membatalkan lalu memesan lagi? Berarti mereka masih menginginkan barangnya.',
          'Lalu buka lagi daftar dua belas tadi. Coret yang gugur, dan bawa sisanya dalam bentuk usulan, satu atau dua sekaligus.') +
        p('Ada keadaan ketika daftar lengkap memang tepat: rapat yang sengaja dijadwalkan untuk membahasnya, dokumen yang akan diisi beberapa pihak, atau pekerjaan yang masalahnya sudah disepakati dan tinggal detailnya. Pada keadaan itu, urutkan dari yang paling mengubah pekerjaan. Di chat, menjelang sore, kirim satu saja.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w01-21-permintaan-datang-berbentuk-solusi',
    title: 'Permintaan Datang Sudah Berbentuk Solusi',
    excerpt: 'Kebanyakan permintaan fitur sudah dibungkus sebagai jawaban. Memisahkan masalah dari solusinya memberimu ruang untuk mencari jalan yang lebih murah.',
    tags: ['Product Thinking', 'Problem Solving'],
    lead: '“Tambah tombol”, “buatkan laporan”, “kasih notifikasi”. Semuanya jawaban. Pertanyaannya tertinggal di kepala orang yang meminta.',
    sections: [
      { id: 'pola', title: 'Dengarkan kata bendanya', body:
        p('Coba ingat beberapa permintaan terakhir yang kamu terima. Hampir semuanya menyebut benda: tombol, kolom, laporan, halaman. Jarang yang berbunyi “kami sering kehilangan jejak pesanan yang terlambat”.',
          'Itu wajar. Orang yang terganggu oleh sesuatu setiap hari tidak akan berhenti di keluhan. Ia memikirkan jalan keluar, memilih satu yang bisa ia bayangkan, lalu meneruskannya kepadamu. Yang sampai di mejamu adalah hasil akhir dari proses berpikir yang tidak kamu saksikan.',
          'Masalahnya, pilihan itu dibuat dengan bahan yang terbatas. Peminta tahu sakitnya. Ia belum tentu tahu apa saja yang bisa dibuat, mana yang murah, dan mana yang sudah tersedia di sistem.') },
      { id: 'prinsip', title: 'Prinsipnya', body:
        p(b('Satu masalah punya banyak solusi. Satu solusi yang diminta menyembunyikan sisanya.') + ' Begitu kamu menemukan masalahnya, pilihan yang tadinya satu menjadi beberapa.') +
        hub('Satu masalah, beberapa jalan', 'Contoh. Permintaan aslinya adalah nomor 1. Ia tetap salah satu pilihan yang sah.', 'Alamat salah tulis', 'masalah yang ditemukan',
          ['Tombol Batal', 'pesan ulang dari awal'],
          ['Ubah alamat', 'sebelum barang dikemas'],
          ['Cek saat checkout', 'tampilkan alamat sekali lagi'],
          ['Alamat tersimpan', 'pilih, tidak mengetik']) +
        p('Prinsip ini berguna karena ongkos dan manfaat jarang berjalan seiring. Dua solusi untuk masalah yang sama bisa berbeda jauh pengerjaannya, sementara manfaatnya bagi pengguna hampir setara. Selisih itu hanya bisa kamu ambil kalau tahu masalah mana yang sedang dituju.') },
      { id: 'domain-lain', title: 'Dokter, bengkel, dan lubang di dinding', body:
        p('Pasien datang dan berkata, “Dok, saya minta antibiotik.” Dokter yang baik tidak langsung menulis resep, dan tidak pula menertawakannya. Ia bertanya sejak kapan sakitnya dan apa yang dirasakan. Antibiotik adalah solusi yang dibawa pasien, sedangkan gejala adalah bahan untuk memutuskan.',
          'Di bengkel, pemilik motor meminta ganti aki karena mesinnya susah hidup di pagi hari. Montir yang memeriksa bisa saja menemukan pengisiannya yang bermasalah. Mengganti aki akan terasa berhasil beberapa hari, lalu keluhannya kembali.',
          'Contoh kedua memperlihatkan jebakan yang halus. Solusi yang salah alamat sering tampak bekerja sebentar. Tanpa tahu masalahnya, kamu bahkan tidak tahu kapan harus curiga.') },
      { id: 'memisahkan', title: 'Memisahkan keduanya dalam praktik', body:
        p('Ambil permintaan apa adanya, lalu tulis ulang sebagai kalimat masalah. Isinya siapa, sedang melakukan apa, dan terhambat oleh apa. Kalimat itu tidak boleh menyebut fitur.') +
        table(['Permintaan', 'Masalah yang mungkin', 'Jalan lain'],
          ['Ekspor laporan ke Excel', 'Manajer perlu total per cabang tiap Senin', 'Kirim ringkasan otomatis'],
          ['Notifikasi untuk setiap tugas', 'Tugas mendesak terlewat', 'Tandai yang mendesak saja'],
          ['Tambah kolom catatan', 'Alasan retur tidak terekam', 'Pilihan alasan yang tetap'],
          ['Percepat halaman daftar', 'Orang mencari satu nama', 'Kotak pencarian']) +
        p('Kolom tengah berisi dugaan, dan dugaan harus dikonfirmasi. Bawa kembali ke peminta: “Kalau saya pahami, kesulitannya adalah total per cabang tiap Senin. Betul begitu?” Satu kata “bukan” dari mereka bisa menyelamatkan beberapa hari kerjamu.') +
        p('Cara menguji apakah kamu sudah sampai di masalah: coba sebutkan tiga solusi berbeda untuk kalimat itu. Kalau hanya satu yang masuk akal, kamu mungkin masih memegang solusi yang menyamar.') },
      { id: 'kebiasaan', title: 'Hal yang berubah setelah masalahnya bernama', body:
        p('Ketika masalahnya tertulis, obrolan tentang ukuran fitur menjadi lebih tenang. Kamu tidak lagi menawar jumlah tombol. Kalian membandingkan seberapa banyak kesulitan yang hilang dengan seberapa besar usaha yang dikeluarkan.',
          'Hasilnya juga bisa diperiksa. “Tombol Batal sudah rilis” hanya mengatakan bahwa sesuatu dibuat. “Permintaan ganti alamat ke layanan pelanggan berkurang” mengatakan apakah masalahnya mengecil. Tulis kalimat masalah itu di tiket, tepat di atas nama fiturnya. Orang yang mengerjakan enam bulan lagi akan tahu mengapa kode itu ada, dan kapan kode itu boleh dihapus.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti', body:
        p('Ada permintaan yang solusinya memang sudah tetap. Format faktur yang diwajibkan aturan, tulisan yang disepakati bagian hukum, atau integrasi yang ditentukan mitra tidak perlu dibongkar sampai akar. Pahami syaratnya, lalu kerjakan.',
          'Ada juga peminta yang sudah melalui prosesnya. Desainer yang menguji tiga versi ke pengguna membawa solusi yang telah dibayar dengan riset. Tanyakan apa yang mereka pelajari, dan jangan mengulang dari nol demi terlihat kritis.',
          'Terakhir, menggali masalah tidak memberimu hak veto. Kamu menambah pilihan dan memperjelas harganya. Kalau setelah semua itu yang dipilih tetap solusi pertama, pekerjaanmu tetap berguna: kini semua orang tahu solusi itu dipakai untuk apa, dan kalian bisa memeriksa apakah ia berhasil.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w01-22-pengguna-tidak-tahu-maunya',
    title: 'Benarkah Pengguna Tidak Tahu Apa yang Mereka Mau?',
    excerpt: 'Kalimat ini sering dipakai untuk menyudahi obrolan. Padahal pengguna tahu persis kesulitannya. Yang keliru biasanya pertanyaan yang kita ajukan.',
    tags: ['Riset Pengguna', 'Product Thinking'],
    lead: 'Fitur yang mereka minta sudah jadi, lalu tidak dipakai. Mudah sekali menyimpulkan bahwa mereka plin-plan. Coba lihat dulu apa yang sebenarnya kita tanyakan.',
    sections: [
      { id: 'asal', title: 'Dari mana kalimat ini mendapat tenaga', body:
        p('Hampir setiap orang yang membuat aplikasi pernah mengalaminya. Pengguna meminta filter lengkap, kamu membuatnya, lalu mereka tetap menggulir daftar dari atas. Pengguna berkata tampilan baru membingungkan, dan sebulan kemudian tidak mau kembali ke yang lama.',
          'Dari pengalaman seperti itu, kesimpulan “mereka tidak tahu maunya” terasa seperti kebijaksanaan. Ia juga nyaman, karena memindahkan kesalahan. Kalau pengguna tidak tahu, wajar bila hasilnya meleset, dan wajar pula kalau kita memutuskan sendiri.',
          'Di dalamnya ada pengamatan yang benar: orang memang buruk dalam meramal kebiasaannya sendiri. Tanyakan kepada siapa pun berapa kali ia akan berolahraga bulan depan. Kesimpulan yang ditarik dari situlah yang terlalu jauh.') },
      { id: 'tahu', title: 'Yang mereka tahu, dan yang tidak', body:
        p('Pengetahuan pengguna sangat kuat di satu sisi dan lemah di sisi lain. Kalau kamu bertanya di sisi yang lemah, jawabannya akan lemah juga.') +
        dots('Seberapa bisa diandalkan jawabannya', 'Perbandingan dalam kata, bukan hasil survei.',
          ['Apa yang terjadi kemarin', 5, 'Mereka mengalaminya'],
          ['Bagian yang merepotkan', 5, 'Mereka ahlinya'],
          ['Cara mengakalinya sekarang', 4, 'Bisa diperagakan'],
          ['Fitur yang dibutuhkan', 2, 'Tebakan yang sopan'],
          ['Akan sering dipakai?', 1, 'Meramal diri sendiri']) +
        p('Kasir tahu bahwa antrean macet setiap kali pelanggan membayar dengan dua cara. Ia mungkin tidak tahu bahwa sistem bisa menyimpan pembayaran terpisah. Bagian pertama adalah keahliannya. Bagian kedua adalah keahlianmu. Menuntut kasir merancang fiturnya sama anehnya dengan menuntutmu melayani antrean.') },
      { id: 'ongkos', title: 'Apa yang hilang kalau mitos ini dipercaya', body:
        p('Kerugian pertama: kamu berhenti mendengar tepat di sumber informasi terbaik. Tim mulai menebak, dan tebakan orang yang tidak pernah memakai aplikasinya setiap hari cenderung rapi sekaligus meleset.',
          'Kerugian kedua datang pelan-pelan. Pengguna yang berkali-kali merasa diremehkan akan berhenti bercerita. Mereka membuat catatan sendiri di kertas atau di spreadsheet, dan kamu baru mengetahuinya setelah data di sistem tidak lagi cocok dengan kenyataan.',
          'Kerugian ketiga menimpa diri sendiri. Selama penyebabnya selalu “mereka”, tidak ada alasan untuk memperbaiki cara bertanya. Fitur berikutnya meleset dengan pola yang sama.') },
      { id: 'ganti', title: 'Ganti arah pertanyaannya', body:
        p('Pertanyaan “maunya apa?” meminta orang merancang. Pertanyaan “terakhir kali repot, ceritanya bagaimana?” meminta orang mengingat. Lihat bedanya pada percakapan yang sama.') +
        chat('Dari keinginan ke kejadian', 'Contoh percakapan. Jawaban kedua memberi bahan untuk dirancang.',
          { who: 'Kamu', me: true, text: 'Laporannya mau dibuat seperti apa?' },
          { who: 'Kepala toko', text: 'Yang lengkap saja, semua ada.' },
          { who: 'Kamu', me: true, text: 'Terakhir kali buka laporan, sedang mencari apa?' },
          { who: 'Kepala toko', text: 'Kemarin mau tahu susu tinggal berapa. Akhirnya saya telepon gudang.' }) +
        p('Jawaban pertama akan menghasilkan halaman penuh angka yang jarang dibuka. Jawaban kedua menunjuk ke kebutuhan yang jauh lebih kecil: melihat sisa stok satu barang dengan cepat.',
          'Kalau memungkinkan, lihat juga mereka bekerja. Lima belas menit duduk di samping kasir memperlihatkan hal yang tidak akan ia ceritakan, karena baginya itu sudah biasa.') },
      { id: 'dipakai', title: 'Saat fitur yang diminta tidak dipakai', body:
        p('Kembali ke filter lengkap yang dibuat lalu diabaikan. Sebelum menyebut mereka plin-plan, periksa beberapa kemungkinan. Mungkin mereka tidak tahu filternya sudah ada. Mungkin letaknya jauh dari tempat mereka bekerja. Mungkin menggulir daftar memang lebih cepat untuk jumlah data yang mereka punya hari ini.',
          'Tanyakan dengan cara yang sama: “Terakhir kali mencari pesanan, langkahnya bagaimana?” Lalu lihat sendiri. Kalau ternyata mereka selalu mencari pesanan terbaru, urutan daftar yang benar sudah menyelesaikan masalahnya, dan filter itu boleh disederhanakan. Fitur yang tidak dipakai adalah cerita baru yang menunggu ditanyakan.') },
      { id: 'kapan-benar', title: 'Kapan kalimat itu ada benarnya', body:
        p('Untuk sesuatu yang belum pernah ada, pengguna memang sulit memberi pendapat. Mereka tidak punya kejadian terakhir untuk diingat. Dalam keadaan ini, wawancara panjang tidak banyak menolong. Buat contoh kasar yang bisa dicoba, lalu amati di mana mereka berhenti.',
          'Ada pula saat pengguna saling bertentangan. Admin ingin formulir lengkap, petugas lapangan ingin formulir singkat. Keduanya tahu maunya. Yang dibutuhkan adalah keputusan tentang siapa yang diutamakan, dan itu tugas tim produk.') +
        quote('Pegangan yang lebih adil: pengguna ahli dalam masalahnya, kita ahli dalam pilihan solusinya. Fitur yang tepat butuh kedua keahlian itu bertemu.') +
        p('Lain kali kalimat “mereka tidak tahu maunya” hampir terucap, tukar dengan pertanyaan untuk dirimu sendiri: “Bagian mana dari keseharian mereka yang belum aku lihat?”') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w01-23-ganti-kenapa-dengan-kapan-terakhir',
    title: 'Ganti “Kenapa” dengan “Kapan Terakhir”',
    excerpt: 'Tiga pertanyaan pengganti yang mengundang cerita dan angka, dipraktikkan dari pesan pertama sampai ringkasan pada satu permintaan notifikasi.',
    tags: ['Wawancara Pengguna', 'Komunikasi'],
    lead: '“Kenapa butuh ini?” adalah pertanyaan yang bagus dengan nada yang berisiko. Dengan sedikit perubahan, kamu mendapat jawaban yang lebih kaya tanpa membuat orang merasa diuji.',
    sections: [
      { id: 'nada', title: 'Masalahnya ada di nada', body:
        p('Kamu bertanya “kenapa” karena ingin mengerti. Di layar chat, tanpa wajah dan intonasi, kata yang sama bisa terbaca sebagai “buktikan dulu bahwa ini perlu”. Orang lalu menyiapkan pembelaan: “Soalnya diminta atasan”, atau “Di aplikasi lain juga ada”.',
          'Pembelaan jarang berisi informasi. Yang kamu perlukan adalah kejadian, kebiasaan, dan ukuran. Ketiganya bisa diminta dengan pertanyaan yang tidak menyuruh orang membela apa pun.') },
      { id: 'tiga', title: 'Tiga pertanyaan pengganti', body:
        table(['Tanyakan', 'Yang kamu dapat', 'Kalau jawabannya kosong'],
          ['“Kejadian terakhirnya bagaimana?”', 'Urutan nyata, orang, dan tempat macetnya', 'Mungkin masih kekhawatiran, belum kejadian'],
          ['“Sekarang diakalinya pakai cara apa?”', 'Solusi sementara dan harganya', 'Mungkin tidak terlalu mengganggu'],
          ['“Seberapa sering dalam seminggu?”', 'Ukuran untuk menentukan prioritas', 'Ajak menghitung beberapa hari']) +
        p('Urutannya penting. Cerita dulu, supaya kalian membicarakan hal yang sama. Lalu cara mengakali, karena di situ terlihat seberapa besar usaha yang rela mereka keluarkan. Terakhir jumlahnya. Kalau dibuka dengan angka, orang akan menebak agar terdengar meyakinkan.') +
        p('Pertanyaan kedua sering menjadi yang paling berharga. Orang yang menyalin data ke spreadsheet setiap sore sedang menunjukkan rancangan fiturnya kepadamu: kolom apa yang penting, urutannya, dan kapan dibutuhkan.') },
      { id: 'contoh', title: 'Dipraktikkan pada satu permintaan', body:
        p('Sebuah klinik kecil memakai aplikasi pendaftaran. Kamu menerima pesan: “Tolong tambahkan notifikasi WhatsApp ke semua pasien.” Berikut percakapan yang mungkin terjadi.') +
        chat('Tiga pertanyaan, satu percakapan', 'Contoh. Setiap jawaban mempersempit apa yang perlu dibuat.',
          { who: 'Kamu', me: true, text: 'Bisa saya pelajari. Kejadian terakhirnya bagaimana, Bu?' },
          { who: 'Admin klinik', text: 'Kemarin dokternya mendadak pulang jam 3. Pasien sore telanjur datang.' },
          { who: 'Kamu', me: true, text: 'Waktu itu mengabarinya pakai cara apa?' },
          { who: 'Admin klinik', text: 'Saya telepon satu-satu. Ada yang tidak terangkat.' },
          { who: 'Kamu', me: true, text: 'Dalam seminggu biasanya berapa kali begini?' },
          { who: 'Admin klinik', text: 'Satu dua kali. Tapi sekali kejadian, repotnya sesorean.' }) +
        p('Bandingkan dengan permintaan awalnya. “Semua pasien” menyusut menjadi pasien pada jadwal yang berubah. “Notifikasi” menjadi kabar pembatalan mendadak. Pilihannya pun bertambah: daftar pasien sore dengan tombol pesan siap kirim bisa jadi versi pertama yang cukup, tanpa pengiriman otomatis.',
          'Frekuensinya juga dibaca dengan utuh. Dua kali seminggu terdengar jarang, tetapi setiap kejadian menghabiskan satu sore dan mengecewakan pasien. Jumlah tanpa akibat bisa menyesatkan.') },
      { id: 'rangkum', title: 'Tutup dengan ringkasan', body:
        p('Setelah tiga jawaban, tulis ulang pemahamanmu dan kirim kembali. Langkah ini yang paling sering dilewati, padahal di sinilah salah paham tertangkap.') +
        quote('“Saya rangkum ya, Bu. Kalau dokter batal mendadak, admin perlu mengabari pasien di jadwal itu dengan cepat, dan tahu siapa yang belum terjangkau. Terjadi satu sampai dua kali seminggu. Ada yang kurang tepat?”') +
        p('Perhatikan tidak ada nama fitur di sana. Kalau ringkasannya disetujui, barulah tawarkan pilihan. Kalau dikoreksi, kamu baru saja menghemat pekerjaan yang salah arah.') },
      { id: 'macet', title: 'Kalau jawabannya mengambang', body:
        p('Orang tidak selalu langsung bercerita. Kalau jawabannya “ya sering lah, pokoknya repot”, persempit waktunya: “Yang minggu ini saja, hari apa?” Mengingat satu hari lebih mudah daripada merangkum satu bulan.',
          'Kalau ia kembali ke solusi, terima dulu, lalu belokkan pelan: “Baik, notifikasinya saya catat. Kemarin pasien pertama yang datang tahu dari mana kalau dokternya pulang?” Permintaannya tetap dihargai, dan obrolannya kembali ke kejadian. Dan kalau ia sedang terburu-buru, tawarkan pesan suara. Bercerita sambil berjalan jauh lebih ringan daripada mengetik penjelasan.') },
      { id: 'templat', title: 'Templat dan jebakannya', body:
        checks('Sebelum menutup obrolan',
          'Aku mendapat satu kejadian nyata, lengkap dengan urutannya.',
          'Aku tahu cara mereka mengakalinya hari ini.',
          'Aku punya perkiraan seberapa sering, dan apa akibatnya sekali terjadi.',
          'Ringkasanku tidak menyebut nama fitur.',
          'Peminta sudah membenarkan atau mengoreksi ringkasan itu.') +
        p('Beberapa jebakan yang perlu dihindari:') +
        ul('Menyelipkan jawaban di pertanyaan: “Pasti repot karena tidak ada notifikasi, ya?” Orang akan mengiyakan supaya sopan.',
          'Menembakkan ketiganya sekaligus. Kirim satu, baca, baru lanjut.',
          'Memakai kata-katanya seperti mantra. Kalau orangnya sudah bercerita sendiri, cukup dengarkan.') +
        p('Kata “kenapa” tidak perlu dilarang. Dengan rekan setim yang sudah akrab, atau saat berbicara langsung, ia baik-baik saja. Untuk permintaan yang datang lewat chat dari orang yang belum kamu kenal dekat, “kapan terakhir” memberi awal yang lebih ramah.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w01-24-diminta-a-ternyata-butuh-b',
    title: 'Diminta A, Ternyata yang Dibutuhkan B',
    excerpt: 'Ajakan meninjau satu permintaan yang berubah arah: kapan kamu menyadarinya, apa yang membukanya, dan bagaimana mengulangnya dengan sengaja.',
    tags: ['Retrospektif', 'Product Thinking'],
    lead: 'Ada permintaan yang berubah bentuk setelah satu obrolan, dan ada yang baru berubah setelah kodenya selesai. Keduanya menyimpan petunjuk tentang caramu mendengarkan.',
    sections: [
      { id: 'pasangan', title: 'Tulis pasangan A dan B-mu', body:
        p('Ingat satu kali ketika kamu diminta membuat sesuatu, lalu ternyata yang dibutuhkan berbeda. Tidak harus dari kantor. Tugas kelompok, situs untuk usaha keluarga, atau spreadsheet untuk panitia acara juga berlaku.',
          'Tulis dua baris pendek. A adalah permintaan dengan kata-kata aslinya. B adalah kebutuhan yang akhirnya terungkap. Beberapa contoh untuk memancing ingatan:') +
        vs('Permintaan dan kebutuhannya', 'Diminta (A)', 'Dibutuhkan (B)',
          ['Aplikasi absensi dengan foto', 'Tahu siapa yang menggantikan saat ada yang sakit'],
          ['Situs yang lebih ramai', 'Nomor yang bisa dihubungi mudah ditemukan'],
          ['Tombol cetak di setiap halaman', 'Satu bukti untuk ditandatangani'],
          ['Grup chat baru', 'Satu tempat untuk keputusan terakhir']) +
        p('Kalau B sulit kamu tulis tanpa menyebut fitur, mungkin kamu sedang menulis solusi kedua. Coba lagi dengan bentuk “siapa perlu bisa apa”.') },
      { id: 'kapan', title: 'Kapan kamu menyadarinya?', body:
        p('Letakkan momen sadarmu pada garis waktu berikut. Semakin ke bawah, semakin banyak pekerjaan yang harus dibuang.') +
        story('Lima titik ketika B terlihat', 'Cari satu titik yang paling mirip dengan pengalamanmu.',
          { at: 'Saat diminta', title: 'Terdengar janggal', text: 'Kamu bertanya balik dan arahnya langsung bergeser.', tag: 'paling murah', mood: 'up' },
          { at: 'Saat merancang', title: 'Sketsanya aneh', text: 'Peminta melihat gambar dan berkata “bukan begini maksudnya”.', mood: 'up' },
          { at: 'Saat mengerjakan', title: 'Aturannya tidak masuk akal', text: 'Terlalu banyak pengecualian untuk hal yang katanya sederhana.' },
          { at: 'Saat demo', title: 'Hening sebentar', text: 'Lalu seseorang bertanya apakah bisa dipakai untuk hal lain.', mood: 'down' },
          { at: 'Setelah rilis', title: 'Tidak ada yang memakai', text: 'Orang tetap memakai cara lama.', tag: 'paling mahal', mood: 'down' }) +
        p('Kalau momenmu ada di dua titik teratas, cari tahu apa yang kamu lakukan dengan benar, karena itu layak diulang. Kalau ada di tengah, kemungkinan ada rasa janggal yang sempat kamu abaikan. Kalau ada di bawah, tanyakan apakah hasilnya pernah diperlihatkan kepada pemakainya sebelum selesai.') },
      { id: 'pembuka', title: 'Apa yang membukanya?', body:
        p('Sekarang cari pemicunya. Apa yang membuat B akhirnya terlihat?') +
        ul(b('Sebuah pertanyaan.') + ' Tulis kalimat persisnya. Kamu baru menemukan alat yang cocok dengan gayamu.',
          b('Sebuah gambar atau contoh.') + ' Orang di sekitarmu mungkin lebih mudah mengoreksi daripada menjelaskan. Bawa sketsa lebih awal.',
          b('Melihat langsung.') + ' Kamu belajar dari mengamati. Mintalah duduk sebentar di samping pemakai pada proyek berikutnya.',
          b('Kebetulan.') + ' Seseorang nyeletuk di lorong. Artinya informasi itu ada, tetapi tidak punya jalan resmi untuk sampai kepadamu.',
          b('Kegagalan.') + ' Hasilnya ditolak atau tidak dipakai. Mahal, dan tetap berguna kalau penyebabnya kamu catat.') +
        p('Jawaban “kebetulan” patut dicurigai dengan ramah. Kebetulan yang sama bisa dibuat lebih sering, misalnya dengan menjadwalkan sepuluh menit mengobrol dengan pemakai sebelum mulai.') },
      { id: 'sisi-lain', title: 'Lihat juga dari sisi peminta', body:
        p('Lanjutkan dengan pertanyaan yang agak tidak nyaman: mengapa peminta tidak langsung menyebut B?',
          'Mungkin ia mengira B mustahil. Mungkin ia merasa harus datang membawa solusi supaya tidak dianggap mengeluh. Mungkin ia pernah menyebutnya, dan tidak ada yang menanggapi. Atau ia sendiri baru menyadarinya sambil bercerita kepadamu.',
          'Setiap jawaban meminta sikap yang berbeda. Kalau orang segan membawa masalah mentah, kamu bisa mengatakannya terang-terangan: “Tidak perlu bawa solusi. Ceritakan saja bagian yang bikin repot.” Satu kalimat seperti itu dapat mengubah jenis pesan yang kamu terima.') +
        h3('Bagaimana kalau A memang benar?') +
        p('Ingat juga permintaan yang ternyata persis seperti yang diminta. Kalau kamu terlalu bersemangat mencari B, peminta akan lelah menjelaskan hal yang sudah jelas. Bandingkan kedua pengalaman itu. Apa tanda yang membedakannya sejak awal? Mungkin yang satu datang bersama contoh kejadian, sedangkan yang lain hanya berisi nama fitur.') },
      { id: 'langkah', title: 'Satu langkah untuk diulang', body:
        p('Dari semua catatan tadi, ambil satu hal yang paling membantu B terlihat, lalu pasang di tempat yang tepat. Kalau pembukanya sebuah pertanyaan, simpan sebagai balasan cepat di aplikasi chat. Kalau pembukanya sketsa, jadikan sketsa langkah pertama sebelum menulis kode.') +
        quote('Isi dua kalimat ini: “Waktu itu aku sadar yang dibutuhkan adalah ____ karena ____.” Lalu: “Lain kali aku akan melakukannya sebelum ____.”') +
        p('Simpan pasangan A dan B-mu di satu catatan dan tambahkan setiap kali bertemu yang baru. Setelah terkumpul beberapa, kamu akan mengenali bentuknya. Permintaan dari orang tertentu, atau tentang laporan misalnya, mungkin hampir selalu menyimpan cerita lain. Saat permintaan serupa datang, kamu sudah tahu di mana harus mulai bertanya.') },
    ],
  },
];
