import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, iceberg, receipt, range, cycle, anatomy, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w36-07-perawat-diam-diam-dari-luar',
    title: 'Pustaka Itu Dirawat Diam-Diam, dan Perawatnya Kamu',
    excerpt: 'Pemasangan yang lancar bisa menutupi biaya sebenarnya. Setiap akalan di kodemu adalah pekerjaan perawatan yang tidak pernah masuk ke perkiraan siapa pun.',
    tags: ['Dependensi', 'Utang teknis'],
    lead: 'Sebuah pustaka bisa berhenti diperbaiki pembuatnya dan tetap membaik dari tahun ke tahun di aplikasimu. Ada yang mengerjakannya. Kamu hanya belum pernah mencatatnya sebagai pekerjaan.',
    sections: [
      { id: 'alasan', title: 'Alasan yang masuk akal untuk diam', body:
        p('Kamu merawat aplikasi kasir untuk beberapa warung makan. Struknya dibuat oleh pustaka pencetak yang sudah lama tidak dirawat, dan hari ini pemilik warung meminta logo di bagian atas. Logo itu tercetak terlalu rendah, menimpa nama menu pertama.',
          'Rekanmu bertanya, “Tapi masih bisa dipasang, kan?” Bisa. Pagi tadi kamu memasangnya di laptop baru tanpa satu pun peringatan. “Ya sudah, yang penting jalan.”',
          'Pertimbangan itu waras. Pustakanya bekerja selama tiga tahun. Menggantinya berarti menguji ulang belasan jenis printer struk. Warungnya buka lagi jam empat sore. Kalau kamu berada di posisi itu, kamu mungkin memilih hal yang sama, dan pilihan itu tidak salah untuk sore ini.') },
      { id: 'tengah', title: 'Jalan tengah yang terasa gratis', body:
        p(`Maka kamu menggeser logonya dua belas titik ke atas, lalu menulis komentar pendek: ${c('// geser manual, pustaka salah hitung tinggi gambar')}. Struknya rapi. Pemilik warung senang. Total waktu: dua puluh menit.`,
          'Lalu kamu menggulir sedikit ke atas dan menemukan saudara-saudaranya. Ada jeda setengah detik sebelum memotong kertas. Ada spasi tambahan supaya kolom harga lurus. Masing-masing ditulis orang berbeda, pada hari yang berbeda, dengan nada lelah yang sama.') +
        receipt('Struk untuk pustaka gratis', 'Contoh hitungan. Tidak ada satu baris pun yang pernah muncul di rencana kerja.', 'hampir tiga hari, dicicil',
          ['Pasang di awal proyek', '5 menit'],
          ['Akali jeda potong kertas', 'setengah hari'],
          ['Akali kolom harga', '3 jam'],
          ['Akali tinggi logo', '20 menit'],
          ['Orang baru bingung membaca ketiganya', 'sehari'],
          ['Uji ulang setiap printer baru', 'sehari']) +
        p('Struk seperti ini tidak pernah dicetak. Karena biayanya datang sedikit demi sedikit, pustaka itu tetap dikenang sebagai yang gratis dan tidak pernah merepotkan.') },
      { id: 'siapa', title: 'Siapa yang sebenarnya merawat', body:
        p('Merawat berarti menemukan perilaku yang salah, mencari sebabnya, lalu membuat hasilnya benar. Itu persis yang dilakukan ketiga akalan tadi. Bedanya dengan perawat sungguhan hanya letaknya: mereka bekerja di dalam pustaka, kamu bekerja di luarnya.',
          'Bekerja dari luar punya kelemahan. Kamu memperbaiki akibat, sebab penyebabnya ada di kode yang tidak kamu sentuh. Perbaikanmu hanya berlaku di tempat kamu menulisnya. Layar lain yang memanggil fungsi yang sama tetap menerima hasil yang salah. Dan kamu tidak punya tes yang menjaga anggapanmu tentang cara pustaka itu keliru.') +
        table(['', 'Merawat dari dalam', 'Merawat dari luar'],
          ['Yang diperbaiki', 'Penyebabnya', 'Akibatnya, satu tempat'],
          ['Yang ikut terbantu', 'Semua pemakai', 'Satu layar'],
          ['Terlihat sebagai', 'Pekerjaan', 'Komentar aneh'],
          ['Kalau pustaka berubah', 'Tesnya memberi tahu', 'Akalannya diam-diam jadi bug']) +
        p('Ada satu akibat lagi yang jarang diperhitungkan. Kalau suatu hari pustakanya diperbaiki, misalnya oleh penerus yang mengambil alih, pergeseran dua belas titikmu akan membuat logo yang sudah benar menjadi terlalu tinggi. Akalan yang menolong hari ini berubah menjadi bug pada hari penyebab aslinya hilang, dan gejalanya akan tampak seperti kesalahan versi baru.') },
      { id: 'akui', title: 'Mengakuinya mengubah keputusan', body:
        p('Selama perawatan itu tidak diakui, setiap pilihan terlihat timpang. Di satu sisi ada penggantian yang memakan seminggu. Di sisi lain ada akalan dua puluh menit. Tentu akalan selalu menang, untuk keempat kali, kelima kali, dan seterusnya.',
          `Begitu diakui, perbandingannya berubah menjadi ${b('seminggu sekali bayar, atau setengah hari setiap beberapa bulan tanpa ujung')}. Mungkin kamu tetap memilih yang kedua. Setidaknya kamu memilihnya sambil melihat angka yang sebenarnya.`,
          'Cara mengakuinya sederhana. Beri setiap akalan penanda yang sama, tulis di satu tempat berapa jumlahnya, dan sebutkan jumlah itu ketika seseorang meminta fitur baru di bagian yang sama. Tidak perlu presentasi. Satu kalimat di tiket sudah cukup.') +
        p('Untuk aplikasi kasir tadi, kalimatnya bisa seperti ini: “Logo bisa selesai hari ini. Ini akalan ketiga untuk pencetak struk, dan setiap printer baru perlu diuji ulang karenanya.” Pemilik produk tidak perlu mengerti soal titik dan jeda. Ia menangkap bahwa ada biaya berulang, dan bahwa suatu saat ia akan ditanya apakah mau membayarnya sekaligus.') },
      { id: 'batas', title: 'Akalan pertama tetap boleh', body:
        p('Akalan adalah alat yang sah. Ia membuat warung bisa berjualan sore ini. Pustaka yang dirawat dengan baik pun kadang perlu diakali sebentar sambil menunggu versi baru, dan akalan semacam itu punya hari pensiun yang jelas.',
          'Ada juga pustaka mati yang memang tidak layak diganti. Kalau aplikasinya akan dipensiunkan akhir tahun, menambal dari luar adalah keputusan yang hemat.',
          'Yang perlu dijaga adalah kesadarannya. Lain kali kamu menulis baris aneh untuk menutupi kesalahan pustaka, berhentilah sebentar sebelum menyimpannya. Lihat sekelilingnya. Kalau sudah ada baris aneh lain di sana, kamu sedang bekerja sebagai perawat. Sekarang tinggal memutuskan apakah pekerjaan itu mau kamu lanjutkan.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w36-08-komentar-ketiga-bernada-sama',
    title: 'Saat Kamu Menulis Akalan dan Menemukan Dua Lagi',
    excerpt: 'Akalanmu berhasil, lalu matamu menangkap komentar serupa beberapa baris di atasnya. Itu momen kecil yang layak dipakai selama sepuluh menit penuh.',
    tags: ['Utang teknis', 'Kebiasaan kerja'],
    lead: 'Hasilnya pas. Kursormu sudah berada di tombol simpan. Kemudian kamu menggulir ke atas untuk memastikan indentasinya rapi, dan di sana ada komentar yang rasanya seperti tulisanmu sendiri.',
    sections: [
      { id: 'layar', title: 'Yang terlihat di layar', body:
        p('Katakan kamu merawat aplikasi sewa lapangan futsal. Kalendernya memakai pustaka gratis yang menampilkan jam sewa salah satu baris setiap kali pergantian hari. Kamu menambah satu menit pada jam mulainya, dan tampilannya beres.') +
        pre(`// akali: kalender salah taruh jam 00.00
mulai = tambahMenit(mulai, 1)

// workaround kalender, jangan dihapus!!
await tunggu(300)

// kalendernya aneh, digambar dua kali biar muncul
gambarKalender()
gambarKalender()`) +
        p('Baris pertama milikmu, lima menit lalu. Dua lainnya milik orang lain. Yang satu pakai tiga ratus milidetik tanpa penjelasan, yang satu lagi terdengar menyerah. Tanda serunya mungkin ditambahkan setelah seseorang pernah menghapusnya.') },
      { id: 'artinya', title: 'Kenapa momen ini berharga', body:
        p('Sebentar lagi kamu akan lupa. Besok akalanmu sudah menyatu dengan pemandangan, sama seperti dua yang lain bagi orang sebelum kamu. Hari ini kamu masih ingat gejalanya, sudah mencoba beberapa jalan, dan tahu persis kenapa satu menit itu perlu.',
          'Pengetahuan itu mahal dan cepat menguap. Kedua pendahulumu mungkin juga memilikinya, lalu menyimpannya dalam satu komentar pendek yang kini tidak bisa kamu pahami.',
          'Tiga orang pernah berdiri di titik yang sama tanpa saling tahu. Kamu orang pertama yang melihat ketiganya sekaligus.') +
        p('Nilai lainnya ada pada perbandingan. Ketiga gejala itu mungkin berasal dari satu sebab, misalnya kalender yang menghitung waktu dengan zona berbeda dari server. Selama masing-masing dilihat terpisah, sebab itu tidak akan terlihat. Ketika ketiganya berada di satu layar, kamu punya kesempatan pertama untuk bertanya apakah mereka bersaudara.') },
      { id: 'dorongan', title: 'Dua dorongan yang perlu ditahan', body:
        p('Dorongan pertama adalah menyimpan dan pergi. Pekerjaannya selesai, orang lapangan sudah menunggu, dan komentar tua itu urusan orang lain.',
          'Dorongan kedua datang dari arah berlawanan: membongkar semuanya sore ini. Kamu kesal, jadi kamu ingin mengganti kalendernya sekarang juga. Penggantian yang dimulai dari rasa kesal biasanya berhenti di tengah, dan menyisakan dua kalender yang sama-sama setengah dipakai.') +
        vs('Tiga jawaban untuk momen yang sama', 'Reaksi spontan', 'Yang lebih menolong',
          ['Simpan, pura-pura tidak lihat', 'Simpan, lalu catat ketiganya'],
          ['Hapus akalan lama supaya bersih', 'Biarkan sampai tahu alasannya'],
          ['Ganti pustakanya hari ini', 'Usulkan waktu untuk menilainya']) +
        p('Kolom kanan memberi jarak antara menemukan dan bertindak, dan jarak itu cukup pendek untuk tidak dilupakan.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang cukup', body:
        ol(`${b('Kirim dulu perbaikanmu (2 menit).')} Pengguna menunggu hasilnya. Catatan bisa menyusul tepat sesudahnya.`,
          `${b('Lengkapi komentarmu (2 menit).')} Sebut nama pustaka, versinya, gejalanya, dan kapan akalan ini boleh dihapus.`,
          `${b('Cari asal dua yang lain (3 menit).')} Riwayat perubahan pada baris itu menunjukkan kapan ditulis dan pesan yang menyertainya. Kadang ada tautan ke tiket lama.`,
          `${b('Tulis satu catatan (3 menit).')} Tiga akalan, satu pustaka, tiga gejala. Taruh di tempat yang dilihat tim.`) +
        p('Untuk langkah kedua, bandingkan komentar tadi dengan versi yang bisa dipahami orang lain:') +
        pre(`// AKALAN kalender-mini 2.4.1
// Gejala: sewa mulai 00.00 tampil di hari sebelumnya.
// Hapus kalau: pustaka diganti, atau tes "sewa tengah malam"
// lulus tanpa baris ini.
mulai = tambahMenit(mulai, 1)`) +
        p('Empat baris itu memberi orang berikutnya sesuatu yang tidak kamu dapatkan dari pendahulumu: cara untuk tahu kapan akalannya sudah tidak perlu.') +
        p('Kalau riwayatnya tidak menolong karena pesan perubahannya hanya “fix”, jangan menggali lebih dari tiga menit. Tulis “asalnya belum diketahui” dan lanjutkan. Catatan yang mengakui bagian gelapnya tetap berguna. Orang berikutnya tahu bahwa jalan itu sudah kamu coba, sehingga ia bisa langsung bertanya kepada orangnya atau mencoba menghapusnya di mesin sendiri.') },
      { id: 'pesan', title: 'Mengabari tim tanpa terdengar mengeluh', body:
        chat('Pesan setelah perbaikan terkirim', 'Hitungan dan usulan kecil lebih mudah dijawab daripada keluhan.',
          { who: 'Kamu', text: 'Jam tengah malam sudah beres. Ini akalan ketiga untuk pustaka kalender, ketiganya kucatat di tiket.', me: true },
          { who: 'Rekan', text: 'Yang jeda 300 itu aku. Aku lupa kenapa.' },
          { who: 'Kamu', text: 'Boleh kita sisihkan satu jam hari Selasa untuk melihat pilihan lain? Hasilnya cukup satu paragraf.', me: true }) +
        p('Jawaban rekan itu sering muncul, dan tidak memalukan. Ia justru menunjukkan kenapa catatan lebih bisa dipercaya daripada ingatan.') },
      { id: 'tidak', title: 'Kalau ternyata tidak apa-apa', body:
        p('Mungkin setelah ditelusuri, dua akalan lama itu untuk versi yang sudah lewat dan bisa dihapus dengan aman. Coba hapus satu per satu di mesin sendiri, lihat apakah gejalanya kembali, lalu kirim secara terpisah dari perbaikanmu. Bila kelak ada yang salah, kamu tahu mana yang harus dikembalikan.',
          'Mungkin juga tim memutuskan kalendernya dibiarkan saja. Itu keputusan yang baik selama dibuat dengan mengetahui jumlahnya. Yang kamu ubah hari ini cukup satu hal: orang keempat nanti tidak perlu memulai dari nol.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w36-09-hitung-akalan-per-pustaka',
    title: 'Jumlah Akalan Adalah Harga Asli Sebuah Pustaka',
    excerpt: 'Satu akalan itu wajar, tiga untuk pustaka yang sama adalah pola. Menghitungnya membuat biaya yang tersebar bisa dilihat dan dibicarakan dengan tenang.',
    tags: ['Utang teknis', 'Pengukuran'],
    lead: 'Atap yang bocor di satu titik butuh ember. Atap yang bocor di tiga titik butuh percakapan lain, dan orang yang hanya melihat embernya satu per satu tidak akan pernah memulainya.',
    sections: [
      { id: 'prinsip', title: 'Hitungan mengubah makna', body:
        p('Akalan adalah kode yang kamu tulis untuk menutupi kesalahan kode lain. Satu akalan bercerita tentang satu bug. Tiga akalan untuk sumber yang sama bercerita tentang hubunganmu dengan sumber itu.',
          `Prinsipnya: ${b('jangan menilai akalan satu per satu, kumpulkan berdasarkan pustaka yang diakali.')} Setiap akalan, dilihat sendiri, hampir selalu masuk akal. Polanya baru muncul setelah dijumlahkan.`) },
      { id: 'kenapa', title: 'Kenapa jumlahnya jujur', body:
        p('Harga sebuah pustaka biasanya ditanyakan di awal: gratis atau berbayar, besar atau kecil. Biaya sesudahnya tersebar ke banyak orang, banyak bulan, dan banyak berkas. Tidak ada yang memegang totalnya.',
          'Akalan meninggalkan jejak yang bisa dicari. Ia ditulis di tempat kejadian, sering bersama komentar, dan jarang dihapus. Setiap jejak menandai satu kali ketika seseorang berhenti dari pekerjaannya untuk mengurus pustaka. Jumlahnya memang tidak sama dengan jam kerja, tetapi ia arah yang bisa dipegang.') +
        range('Waktu untuk satu pustaka dalam setahun', 'Angka contoh. Perkiraan awal hampir selalu berhenti di baris pertama.', 'jam', 40,
          { name: 'Memasang', from: 1, to: 2 },
          { name: 'Akalan pertama', from: 2, to: 6 },
          { name: 'Tiga akalan', from: 8, to: 20 },
          { name: 'Ditambah menjelaskan ke orang baru', from: 12, to: 32, note: 'paling sering terlupa' }) },
      { id: 'kata', title: 'Satu kata yang sama untuk semua', body:
        p('Hitungan hanya mungkin kalau akalannya bisa ditemukan. Kalau satu orang menulis “hack”, yang lain “sementara”, dan yang ketiga tidak menulis apa-apa, pencarianmu akan bolong.',
          `Sepakati satu bentuk. Misalnya ${c('AKALAN(nama-pustaka)')}, selalu dengan ejaan nama yang sama seperti di daftar pustaka. Sesudah itu satu perintah sudah cukup:`) +
        pre(`grep -rn "AKALAN(" src/ | grep -o "AKALAN([^)]*)" | sort | uniq -c | sort -rn`) +
        p('Keluarannya daftar pendek berisi angka dan nama. Pustaka yang paling sering diakali berada di atas. Tidak perlu alat khusus, dan tidak perlu orang yang rajin memperbarui dokumen terpisah.',
          'Kesepakatan ini murah untuk dimulai. Terapkan pada akalan baru saja. Akalan lama boleh diberi penanda ketika kebetulan ada yang menyentuhnya.') +
        p('Tambahkan pula satu kata tentang akibatnya kalau sempat, misalnya “uang”, “data”, atau “tampilan”. Hitungan memberi tahu seberapa sering, sedangkan kata itu memberi tahu seberapa parah. Dengan dua informasi pendek di satu baris komentar, kamu bisa mengurutkan daftar tanpa membuka satu per satu berkasnya lagi.') },
      { id: 'lain', title: 'Montir dan motor tua', body:
        p('Montir yang baik mencatat kunjungan. Motor yang datang sekali karena rantai kendur cukup dikencangkan. Motor yang datang tiga kali dalam setahun, selalu karena rantai, membuat montirnya memeriksa gir. Keluhannya sama persis setiap kali, tetapi kunjungan ketiga membawa informasi yang tidak dimiliki kunjungan pertama.',
          'Tanpa buku catatan, pemilik motor hanya merasa “motor ini agak rewel”. Dengan catatan, ia bisa memutuskan: ganti gir sekarang, atau terus mengencangkan rantai setiap empat bulan.',
          'Perhatikan bahwa kedua pilihan itu sah. Catatannya tidak memerintahkan apa pun. Ia hanya memastikan pilihan kedua diambil dengan sadar.') +
        p('Montir itu juga tidak menunggu sampai bukunya lengkap. Ia mulai mencatat dari kunjungan hari ini. Kamu bisa meniru sikapnya. Hitungan yang dimulai sekarang akan kurang lengkap selama beberapa bulan, lalu berangsur menjadi gambaran yang layak dipercaya. Menunggu waktu luang untuk mendata semua akalan lama biasanya berakhir tanpa hitungan sama sekali.') },
      { id: 'retak', title: 'Di mana hitungan ini menipu', body:
        table(['Keadaan', 'Kenapa angkanya menyesatkan', 'Yang dilakukan'],
          ['Pustaka besar dipakai di mana-mana', 'Wajar bila akalannya lebih banyak', 'Bandingkan dengan luas pemakaiannya'],
          ['Satu akalan sangat berbahaya', 'Jumlahnya hanya satu', 'Tandai yang menyentuh uang atau data'],
          ['Akalan disalin ke lima berkas', 'Tampak lima, masalahnya satu', 'Hitung gejala, jangan baris'],
          ['Tim malu menulis komentar', 'Angkanya nol', 'Buat penandanya terasa biasa']) +
        p('Baris terakhir berbahaya karena hasilnya terlihat bagus. Kalau menandai akalan membuat orang ditegur saat peninjauan kode, mereka akan berhenti menandai. Akalannya tetap ada, hanya tidak lagi terlihat. Sambutlah penandanya sebagai informasi, seperti buku servis tadi.',
          'Angka tiga juga bukan hukum. Ia titik yang enak untuk berhenti dan menengok. Pustaka yang mengurus pembayaran mungkin layak dibicarakan sejak akalan pertama.') },
      { id: 'pakai', title: 'Memakai angkanya', body:
        p('Hitungan paling berguna ketika ada pekerjaan baru di sekitar pustaka itu. Saat menaksir, sebutkan angkanya bersama taksiranmu.') +
        quote('“Fitur ini dua hari. Pustaka kalender di bawahnya sudah punya empat akalan, dan fitur ini mungkin menambah yang kelima. Kalau mau sekalian kita nilai penggantinya, tambah satu hari.”') +
        p('Orang yang mendengarnya mendapat pilihan yang konkret. Dan kalau jawabannya “nanti dulu”, kamu tetap punya catatan yang akan berbicara lagi di permintaan berikutnya, dengan angka yang mungkin sudah bertambah.') +
        p('Kalau angkanya tidak pernah bertambah selama setahun, itu juga kabar yang layak disampaikan kepada tim.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w36-10-berhasil-dipasang-belum-tentu-hidup',
    title: '“Masih Bisa Dipasang, Berarti Masih Hidup”',
    excerpt: 'Perintah pemasangan yang sukses hanya membuktikan berkasnya masih tersimpan di registri. Tidak ada satu pun pesan di terminal yang menyebut siapa perawatnya.',
    tags: ['Dependensi', 'Registri paket'],
    lead: 'Terminal menulis bahwa semuanya terpasang, warnanya hijau, dan tidak ada peringatan. Wajar kalau kamu merasa pustakanya sehat. Sayangnya terminal tidak pernah memeriksa hal itu.',
    sections: [
      { id: 'terasa', title: 'Kenapa hijau terasa seperti sehat', body:
        p('Dalam keseharian, perintah yang berhasil memang kabar baik. Tes lulus berarti perilakunya sesuai. Kompilasi berhasil berarti kodenya bisa dibaca mesin. Jadi ketika pemasangan berhasil, kita memperlakukannya sebagai tanda baik yang sama.',
          'Pengalaman juga mendukung. Pustaka yang bermasalah sering memang gagal dipasang: versinya bentrok, sistem operasinya tidak cocok, atau alamatnya hilang. Dari situ lahir kebalikannya, bahwa yang bisa dipasang berarti baik-baik saja. Logikanya melompat, tetapi lompatannya halus.') },
      { id: 'bukti', title: 'Yang benar-benar dibuktikan', body:
        p('Registri paket bekerja seperti gudang arsip. Pembuat mengirim sebuah versi, gudang menyimpannya, dan siapa pun boleh mengambil salinannya. Versi yang sudah terbit umumnya sengaja dipertahankan, karena menghapusnya akan merusak proyek orang lain yang bergantung padanya. Itu sifat yang bagus. Akibatnya, pustaka yang ditinggal bertahun-tahun tetap terunduh dengan mulus.') +
        vs('Apa kata perintah pemasangan', 'Yang terbukti', 'Yang tidak dijawab',
          ['Berkasnya masih tersimpan', 'Apakah ada yang masih merawat'],
          ['Versinya cocok dengan yang diminta', 'Apakah versi itu punya celah yang belum ditambal'],
          ['Salinannya utuh', 'Apakah laporan dibalas'],
          ['Alatmu bisa memasangnya', 'Apakah akan ada versi berikutnya']) +
        p('Bayangkan buku panduan lama di rak perpustakaan. Kamu bisa meminjamnya, halamannya lengkap, sampulnya bersih. Tidak satu pun dari itu memberi tahu apakah penerbitnya masih mencetak edisi yang diperbaiki.') +
        p('Hal yang sama berlaku untuk tes otomatis di mesin pembangun aplikasi. Setiap hari ia mengunduh pustaka itu, menyusun aplikasimu, dan melaporkan sukses. Ratusan laporan sukses berturut-turut terasa seperti bukti yang menumpuk, padahal semuanya mengulang satu fakta yang sama: berkasnya masih ada dan belum berubah.') },
      { id: 'mutakhir', title: 'Jebakan “sudah versi terbaru”', body:
        p(`Ada bentuk mitos ini yang lebih licin. Kamu menjalankan perintah pemeriksa versi, misalnya ${c('npm outdated')}, dan pustaka itu tidak muncul. Artinya kamu sudah memakai versi terbaru. Rasanya sangat sehat.`,
          'Padahal pustaka yang ditinggalkan akan selamanya terlihat mutakhir, karena tidak pernah ada versi baru yang membuatmu tertinggal. Alat itu membandingkan versimu dengan versi terakhir yang ada. Umur versi terakhir itu tidak ikut ditampilkan.',
          `Pemeriksa kerentanan seperti ${c('npm audit')} juga punya batas serupa. Ia mencocokkan daftar pustakamu dengan basis data celah yang sudah diumumkan. Laporan yang masih berupa obrolan di halaman proyek belum tentu ada di sana.`) +
        p('Karena itu, bacalah hasil bersih dari keduanya sebagai “belum ada kabar buruk yang tercatat”.') },
      { id: 'harga', title: 'Harga memercayainya', body:
        p('Sebuah aplikasi tiket bioskop memakai pustaka pembuat kode QR. Setiap laptop baru memasangnya tanpa masalah, jadi pustaka itu tidak pernah masuk pembicaraan. Suatu hari versi baru lingkungan pemrogramannya mengubah cara menangani data biner, dan pustaka itu gagal saat dijalankan.',
          'Barulah tim mengetahui perawatnya sudah lama pergi. Kini mereka punya tiga pekerjaan mendadak sekaligus: menahan pembaruan, mencari pengganti, dan menjelaskan mengapa pembaruan keamanan bahasa pemrogramannya harus tertunda. Semuanya bisa dikerjakan tenang setahun sebelumnya.') +
        story('Hijau, hijau, lalu merah', 'Urutan contoh. Tidak ada langkah yang memberi peringatan sampai terlambat.',
          { at: 'Tahun 1', title: 'Terpasang', text: 'Dipilih, dipakai, dilupakan.', mood: 'up' },
          { at: 'Tahun 2', title: 'Terpasang', text: 'Perawatnya sudah berhenti. Terminal tetap hijau.' },
          { at: 'Tahun 3', title: 'Terpasang', text: 'Laptop baru, tidak ada peringatan. Semua tenang.' },
          { at: 'Tahun 4', title: 'Lingkungannya berubah', text: 'Pustakanya tidak ikut berubah.', tag: 'mendadak', mood: 'down' }) },
      { id: 'ganti', title: 'Keyakinan yang lebih tepat', body:
        p(`Coba ganti dengan: ${b('bisa dipasang berarti aku bisa memulai, ada yang menjawab berarti aku bisa bertahan.')} Dua hal itu diperiksa di tempat berbeda. Yang pertama di terminal, yang kedua di halaman tempat manusia berbicara.`) +
        ul('Lihat siapa yang terakhir menjawab laporan, dan kapan.',
          'Baca peringatan yang muncul saat pemasangan. Pembuat yang sempat berpamitan bisa menandai paketnya usang, dan pesannya sering menyebut pengganti.',
          'Saat menyiapkan laptop baru, pilih satu pustaka dan tengok halamannya. Kamu toh sedang menunggu unduhan selesai.') +
        p('Kebiasaan ini tidak perlu menjadi upacara. Untuk aplikasi tiket tadi, menengok halaman pembuat QR sekali saat menyiapkan laptop baru sudah cukup untuk mengetahui bahwa perawatnya pergi. Timnya lalu bisa mencoba pengganti pada bulan yang sepi, ketika bioskop tidak sedang memutar film yang ditunggu semua orang.') },
      { id: 'benar', title: 'Kapan mitos ini cukup benar', body:
        p('Untuk percobaan akhir pekan, tugas kuliah, atau skrip sekali jalan, “masih bisa dipasang” memang satu-satunya syarat. Umur programnya lebih pendek daripada umur masalahnya.',
          'Mitos ini juga hampir benar untuk pustaka yang tugasnya sempit dan tidak bergantung pada apa pun di luarnya. Fungsi pengubah angka menjadi tulisan rupiah tidak perlu versi baru setiap tahun.',
          'Di luar itu, perlakukan warna hijau di terminal sebagai izin untuk mulai bekerja. Kabar tentang kesehatannya harus kamu jemput sendiri.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w36-11-berburu-komentar-yang-lelah',
    title: 'Berburu Komentar yang Lelah di Seluruh Kodemu',
    excerpt: 'Satu pencarian teks bisa menunjukkan pustaka mana yang paling banyak menyita waktu tim. Lengkap dengan perintah, cara memilah hasil, dan cara membawanya ke rapat.',
    tags: ['Utang teknis', 'Checklist'],
    lead: 'Programmer yang lelah meninggalkan jejak: “akali dulu”, “entah kenapa harus dua kali”, “JANGAN DIHAPUS”. Dikumpulkan di satu tempat, jejak itu menjadi peta.',
    sections: [
      { id: 'siap', title: 'Siapkan kata pencariannya', body:
        p('Contoh kita memakai kode aplikasi antrean sebuah puskesmas: beberapa ratus berkas, ditulis bergantian oleh empat orang selama tiga tahun. Kamu punya waktu sekitar empat puluh menit sebelum makan siang.',
          'Mulailah dari kata yang umum: akali, sementara, workaround, hack, TODO, FIXME. Lalu tambahkan kata khas timmu. Setiap tim punya ungkapannya sendiri untuk menyerah, misalnya “entah kenapa”, “jangan dihapus”, atau “biar jalan”.') +
        pre(`grep -rniE "akali|sementara|workaround|hack|todo|fixme|entah kenapa|jangan dihapus" src/`) +
        p(`Pilihan ${c('-i')} mengabaikan huruf besar dan kecil, ${c('-n')} menampilkan nomor baris, dan ${c('-E')} mengizinkan tanda garis tegak sebagai “atau”. Pastikan folder pustaka yang terunduh tidak ikut dicari. Kalau ikut, kamu akan menemukan kelelahan orang-orang yang tidak kamu kenal.`) },
      { id: 'pilah', title: 'Pilah dengan cepat', body:
        p('Anggap hasilnya empat puluh tiga baris. Jangan membaca semuanya dengan teliti. Putuskan kelompoknya dalam beberapa detik per baris:') +
        table(['Kelompok', 'Contoh komentar', 'Tindakan'],
          ['Akalan untuk pustaka', '“tunggu 200ms, pencetak nomor belum siap”', 'Masuk hitungan'],
          ['Rencana yang belum dikerjakan', '“TODO: tambah bahasa daerah”', 'Lewati'],
          ['Kata yang kebetulan sama', '“status sementara pasien”', 'Buang'],
          ['Tidak jelas', '“jangan dihapus!!”', 'Cari riwayatnya, maksimal tiga menit']) +
        p('Untuk kelompok terakhir, lihat siapa yang menulis baris itu dan pesan perubahan yang menyertainya. Kalau setelah tiga menit tetap gelap, catat sebagai “tidak diketahui”. Jumlah baris misterius juga informasi yang layak dibawa.') +
        p('Pada contoh puskesmas, tahap ini menghasilkan sebelas akalan, dua puluh dua rencana biasa, sembilan kata yang kebetulan sama, dan satu baris misterius. Perhatikan bahwa hampir tiga perempat hasil pencarian boleh dilewati. Karena itu jangan khawatir ketika angka pertamanya terlihat besar. Yang kamu cari hanyalah sebagian kecil di dalamnya.') },
      { id: 'kelompok', title: 'Kelompokkan per pustaka', body:
        p('Sekarang yang tersisa sebelas baris. Untuk setiap baris, tulis nama pustaka yang diakali, gejalanya, dan akibatnya kalau akalan itu hilang. Dari contoh puskesmas tadi, hasilnya begini:') +
        table(['Pustaka', 'Akalan', 'Kalau hilang'],
          ['Pencetak nomor antrean', '5', 'Nomor tercetak ganda'],
          ['Pemutar suara panggilan', '3', 'Nama pasien terpotong'],
          ['Tabel jadwal dokter', '2', 'Kolom bergeser di tablet'],
          ['Tidak diketahui', '1', 'Belum ada yang tahu']) +
        p('Kolom ketiga penting karena jumlah saja tidak cukup. Dua akalan yang mencegah nomor antrean ganda lebih mendesak daripada lima akalan yang merapikan garis tabel. Di sini kebetulan pustaka dengan akalan terbanyak juga yang akibatnya paling terasa.') +
        quad('Mana yang dibicarakan dulu', 'Letakkan setiap pustaka di salah satu kotak. Kotak yang disorot naik ke rapat.', ['Akalan sedikit', 'Akalan banyak'], ['Akibat besar', 'Akibat kecil'],
          [['Awasi', 'Tambahkan tes untuk akalannya'], ['Bicarakan', 'Bawa hitungan dan contoh'], ['Biarkan', 'Cukup diberi penanda'], ['Rapikan', 'Kerjakan saat senggang']]) },
      { id: 'rapat', title: 'Bawa ke rapat dalam empat kalimat', body:
        p('Rapat tidak butuh seluruh tabel. Pilih satu pustaka teratas dan sampaikan hitungannya, akibatnya, serta satu permintaan kecil.') +
        anatomy('Pesan yang bisa dijawab', 'Setiap bagian menutup satu pertanyaan yang biasanya muncul.',
          ['Pustaka pencetak nomor sudah kita akali lima kali.', 'Hitungan yang bisa diperiksa siapa pun.'],
          ['Dua di antaranya mencegah nomor ganda.', 'Akibatnya bagi orang yang datang berobat.'],
          ['Minta setengah hari untuk menilai penggantinya.', 'Permintaan kecil dengan batas waktu.']) +
        p('Bandingkan dengan “pustaka ini menyebalkan, kita harus ganti”. Isinya mungkin benar, tetapi orang yang mendengar tidak tahu harus berbuat apa, dan percakapannya berakhir di selera pribadi.') +
        p('Siapkan juga satu contoh yang bisa ditunjukkan, jangan lebih. Buka kodenya, tunjuk akalan yang mencegah nomor ganda, dan jelaskan apa yang dilihat pasien bila baris itu hilang. Satu contoh yang bisa dibayangkan akan diingat lebih lama daripada tabel lengkap, dan rekan yang bukan programmer pun bisa ikut menimbang.') },
      { id: 'jaga', title: 'Supaya perburuan berikutnya lebih mudah', body:
        p('Sesudah tahu bentuk akalan di timmu, sepakati satu penanda untuk seterusnya dan pakai nama pustaka yang konsisten. Pencarian berikutnya tidak lagi membutuhkan tebakan kata.') +
        checks('Daftar kerja perburuan',
          'Folder pustaka terunduh tidak ikut dicari.',
          'Kata khas tim sudah masuk ke pencarian.',
          'Rencana biasa sudah dipisahkan dari akalan.',
          'Setiap akalan punya nama pustaka dan akibatnya.',
          'Satu pustaka teratas punya permintaan yang jelas.',
          'Penanda untuk akalan baru sudah disepakati.') },
      { id: 'batas', title: 'Yang tidak akan kamu temukan', body:
        p('Pencarian ini hanya menangkap akalan yang diakui penulisnya. Pemanggilan fungsi dua kali tanpa komentar, atau angka ajaib tanpa penjelasan, akan lolos. Kalau rekanmu masih ada, tanyakan juga: “Bagian mana yang pernah bikin kamu mengakali sesuatu?” Jawabannya sering menambah satu atau dua baris yang tidak tertulis.',
          'Hindari mengubah hasilnya menjadi daftar kesalahan orang. Yang menulis “jangan dihapus” sudah menyelamatkan antrean pasien pada suatu sore yang sulit. Perburuan ini ada untuk meringankan orang berikutnya.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w36-12-akalan-yang-paling-kamu-ingat',
    title: 'Akalan Mana yang Masih Kamu Ingat Sampai Hari Ini?',
    excerpt: 'Baris aneh yang pernah kamu tulis menyimpan cerita tentang tekanan, pustaka, dan tim. Tinjau satu akalan dengan enam pertanyaan dan pilih nasibnya.',
    tags: ['Refleksi', 'Utang teknis'],
    lead: 'Menggeser tiga piksel. Menunggu setengah detik tanpa alasan yang bisa dijelaskan. Memanggil fungsi yang sama dua kali karena yang pertama entah ke mana. Kamu punya satu. Hampir semua orang punya.',
    sections: [
      { id: 'panggil', title: 'Panggil kembali satu baris', body:
        p('Pilih akalan yang pertama kali muncul di kepala, walaupun sudah lama dan ada di tempat kerja sebelumnya. Ingatan yang menempel biasanya punya alasan: kamu menghabiskan malam untuk menemukannya, atau kamu agak malu menyimpannya.',
          'Kalau kodenya masih bisa kamu buka, buka sekarang. Kalau tidak, tulis ulang dari ingatan. Tiga baris saja cukup. Menuliskannya memaksa detailnya kembali, dan dari sana refleksinya jadi jauh lebih jujur.') },
      { id: 'enam', title: 'Enam pertanyaan untuk baris itu', body:
        ol(`${b('Kesalahan siapa yang kamu tutupi?')} Pustaka, peramban, perangkat, atau kodemu sendiri yang waktu itu belum kamu pahami?`,
          `${b('Apa yang mendesak hari itu?')} Tenggat, pelanggan yang menunggu, atau rasa bosan setelah mencoba semuanya?`,
          `${b('Apakah kamu mencari penyebabnya?')} Sampai di mana, dan apa yang membuatmu berhenti?`,
          `${b('Siapa yang kamu beri tahu?')} Komentar, tiket, obrolan, atau tidak ada?`,
          `${b('Apakah ia masih ada di sana?')} Kalau masih, apakah masih dibutuhkan?`,
          `${b('Apa yang terjadi kalau orang lain menghapusnya?')} Ketahuan segera lewat tes, atau baru lewat keluhan?`) +
        p('Jawab dengan kalimat pendek. Kalau salah satu terasa tidak nyaman, tandai. Biasanya di sanalah pelajarannya.') +
        p('Untuk pertanyaan ketiga, jawaban “aku berhenti karena kehabisan waktu” sama sahnya dengan “aku sudah menemukan sebabnya”. Yang membantu adalah mengetahui yang mana. Pencarian yang terhenti bisa dilanjutkan orang lain, asalkan ia tahu di mana kamu berhenti.') },
      { id: 'baca', title: 'Apa yang terungkap dari jawabanmu', body:
        table(['Pola jawaban', 'Artinya mungkin'],
          ['Penyebabnya diketahui, tercatat, masih perlu', 'Akalan yang baik. Pertahankan.'],
          ['Penyebabnya diketahui, tidak tercatat', 'Pengetahuannya hanya ada di kepalamu. Pindahkan.'],
          ['Penyebabnya tidak pernah dicari', 'Mungkin salahnya di tempat lain, dan masih ada.'],
          ['Tidak ada yang tahu apakah masih perlu', 'Calon untuk diuji, satu per satu.'],
          ['Selalu ada tenggat di belakangnya', 'Yang perlu dilihat adalah cara kerja timnya.']) +
        p('Baris ketiga layak dipikirkan lebih lama. Jeda setengah detik yang “menyembuhkan” layar kosong sering menutupi dua proses yang saling mendahului. Di ponselmu setengah detik cukup. Di ponsel murah pengemudi ojek yang sinyalnya naik turun, mungkin tidak. Gejalanya hilang dari meja kerjamu dan pindah ke saku orang lain.') +
        iceberg('Satu baris: tunggu 500 milidetik', 'Bagian atas bisa dibaca siapa saja. Sisanya hanya ada pada orang yang menulisnya.', 'Sebuah jeda dengan komentar “biar muncul”',
          'Tiga jam mencoba cara lain', 'Dugaan penyebab yang tidak pernah dibuktikan', 'Perangkat yang dipakai saat itu', 'Tenggat yang membuatnya diterima') },
      { id: 'nasib', title: 'Tentukan nasibnya', body:
        p('Akalan yang sudah ditinjau punya tiga nasib yang wajar:') +
        ul(`${b('Dipertahankan dengan surat lengkap.')} Tambahkan nama pustaka, versinya, gejala, dan syarat kapan boleh dihapus.`,
          `${b('Dihapus dengan hati-hati.')} Matikan di mesin sendiri, coba di perangkat yang dulu bermasalah, lalu kirim sebagai perubahan tersendiri.`,
          `${b('Dinaikkan menjadi pembicaraan.')} Kalau pustakanya sudah lama tidak dirawat dan akalannya bukan yang pertama, masalahnya lebih besar daripada satu baris.`) +
        cycle('Hidup sebuah akalan yang sehat', 'Yang sering hilang adalah langkah ketiga, sehingga lingkarannya tidak pernah tertutup.', 'Akalan',
          ['Ditulis', 'untuk masalah hari ini'], ['Diberi nama', 'dan syarat hapusnya'], ['Ditengok', 'saat pustaka berubah'], ['Dihapus', 'atau dibicarakan']) +
        p('Kalau ragu di antara ketiganya, mulailah dengan yang pertama. Surat lengkap membuat dua pilihan lain lebih mudah diambil kemudian, karena orang yang datang belakangan sudah tahu apa yang harus diuji sebelum menghapusnya.') },
      { id: 'malu', title: 'Tentang rasa malu', body:
        p('Sebagian orang menyembunyikan akalannya. Mereka tidak memberi komentar, atau menulis pesan perubahan yang samar seperti “perbaikan tampilan”. Rasanya lebih aman daripada mengaku tidak menemukan jalan yang lebih baik.',
          'Akibatnya justru menimpa orang yang tidak bersalah. Rekan yang datang setahun kemudian melihat baris aneh itu, menganggapnya sisa ketidaksengajaan, dan menghapusnya dengan niat baik. Lalu ia menghabiskan malam yang sama dengan malam yang pernah kamu lewati.',
          'Komentar yang jujur menghentikan pengulangan itu. “Aku tidak tahu kenapa ini perlu, tetapi tanpa ini layarnya kosong di ponsel lama” adalah kalimat yang sangat berharga. Ia menandai batas pengetahuanmu dengan tepat.') },
      { id: 'langkah', title: 'Satu langkah kecil', body:
        p('Kalau akalanmu masih hidup di kode yang bisa kamu ubah, tambahkan satu komentar yang layak hari ini. Hanya komentar, tanpa mengubah perilakunya. Waktunya beberapa menit dan risikonya hampir tidak ada.',
          'Kalau kodenya sudah jauh darimu, ambil pelajarannya untuk yang berikut: pada saat kamu menulis akalan selanjutnya, sebutkan nama pustakanya dan satu syarat kapan ia boleh pergi.',
          'Coba juga ceritakan akalanmu kepada satu rekan. Cerita seperti ini hampir selalu dibalas dengan cerita lain, dan dari dua cerita kadang terlihat bahwa kalian selama ini mengakali pustaka yang sama.') },
    ],
  },
];
