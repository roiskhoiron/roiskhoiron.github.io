import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, iceberg, quad, halve, receipt, screens, stack, fig, row, node, arr, ask, loop, pre } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w05-13-hari-kedua-baru-setengah',
    title: 'Hari Kedua Hampir Habis, Pekerjaan Baru Setengah',
    excerpt: 'Tidak ada server mati dan tidak ada data hilang, tetapi rencana dua hari berhenti di tengah. Telusuri ke mana waktunya pergi dan apa yang dilakukan.',
    tags: ['Estimasi', 'Manajemen proyek'],
    lead: 'Pukul enam sore di hari terakhir. Setengah daftar sudah tercentang, setengahnya belum tersentuh. Yang paling mengganggu: kamu tidak bisa menunjuk satu pun kejadian besar.',
    sections: [
      { id: 'lancar', title: 'Pagi yang menipu', body:
        p('Kamu membuat fitur tagihan otomatis untuk pengelola rumah kos. Setiap tanggal satu, penghuni mendapat pesan berisi jumlah yang harus dibayar. Rencananya dua hari: hari pertama menyusun tagihan, hari kedua mengirimkannya.',
          'Hari pertama dimulai dengan indah. Sebelum makan siang, daftar tagihan muncul di layar. Kamu merasa sudah separuh jalan, bahkan sedikit di depan jadwal.',
          'Lalu kamu mencocokkannya dengan catatan pengelola. Kamar 7 dihuni dua orang yang membayar terpisah. Kamar 12 mendapat potongan karena keran bocor. Tiga penghuni masuk di pertengahan bulan, dan pengelola menghitungnya dengan cara yang berbeda untuk masing-masing orang.') },
      { id: 'urutan', title: 'Ke mana dua hari itu pergi', body:
        story('Catatan dua hari yang biasa', 'Contoh. Setiap baris wajar jika dilihat sendirian.',
          { at: 'Hari 1 pagi', title: 'Daftar tagihan jadi', text: 'Terasa separuh jalan.', mood: 'up' },
          { at: 'Hari 1 siang', title: 'Kamar berdua', text: 'Satu kamar ternyata bisa punya dua tagihan.', tag: '3 jam' },
          { at: 'Hari 2 pagi', title: 'Masuk tengah bulan', text: 'Menunggu pengelola menetapkan satu aturan.', tag: '2 jam' },
          { at: 'Hari 2 siang', title: 'Telepon gangguan', text: 'Penghuni tidak bisa masuk ke aplikasi.', tag: '1 jam' },
          { at: 'Hari 2 sore', title: 'Pengiriman belum dimulai', text: 'Akun layanan pesannya bahkan belum didaftarkan.', mood: 'down' }) +
        p('Bacalah kolom kanan sebagai orang luar. Tidak ada yang terdengar ceroboh. Kamu tidak bermalas-malasan dan tidak salah memilih teknologi. Rencananya habis dimakan oleh hal yang masing-masing terlalu kecil untuk dilaporkan.',
          'Itu sebabnya keterlambatan seperti ini sulit diceritakan. Orang menunggu penjelasan yang sebanding dengan akibatnya, sementara kamu hanya punya kamar nomor 7.') },
      { id: 'setengah', title: 'Setengah daftar tidak berarti setengah waktu', body:
        p('Ada jebakan lain di balik kata “setengah”. Bagian yang selesai lebih dulu umumnya bagian yang kamu pahami. Bagian yang tersisa adalah yang bergantung pada pihak luar, aturan yang belum diputuskan, dan pengujian menyeluruh.',
          'Karena itu, menghitung sisa waktu dari jumlah centang akan menipumu lagi. Kalau tiga langkah mudah memakan dua hari, tiga langkah berikutnya bisa memakan lebih lama.') +
        table(['Pertanyaan', 'Jawaban semu', 'Jawaban yang lebih jujur'],
          ['Sudah sampai mana?', '“Lima puluh persen”', '“Tagihan jadi, pengiriman belum dicoba”'],
          ['Sisanya berapa?', '“Sehari lagi”', '“Belum tahu sampai akunnya disetujui”'],
          ['Bisa dipakai kapan?', '“Besok”', '“Besok bisa dilihat, belum bisa dikirim”']) +
        p('Ukuran yang lebih baik adalah apa yang sudah terbukti berjalan dari ujung ke ujung. Satu tagihan yang benar-benar sampai ke HP penghuni memberi tahu lebih banyak daripada daftar lima puluh tagihan yang belum pernah dikirim.') },
      { id: 'sore', title: 'Apa yang dilakukan pukul enam sore', body:
        p('Pilihan yang menggoda adalah diam dan mencoba mengejar malam ini. Kadang berhasil. Lebih sering kamu menghasilkan kode lelah yang mengirim tagihan salah ke orang yang salah. Untuk urusan uang, itu lebih buruk daripada terlambat.',
          'Lakukan ini sebelum pulang:') +
        ol(b('Tulis keadaan nyata') + ' dalam tiga baris: yang sudah terbukti, yang belum dicoba, yang menunggu orang lain.',
          b('Mulai semua yang bisa berjalan tanpamu.') + ' Daftarkan akun layanan pesan malam ini, supaya prosesnya berjalan sementara kamu tidur.',
          b('Cari potongan yang sudah berguna.') + ' Mungkin pengelola bisa mengunduh daftar tagihan dan mengirimnya manual sekali ini.',
          b('Kabari sebelum ditanya,') + ' termasuk kapan kamu akan tahu lebih banyak.') +
        quote('“Daftar tagihannya sudah cocok dengan catatan Ibu. Pengiriman otomatisnya belum siap, karena akunnya baru didaftarkan. Untuk tanggal satu ini daftarnya bisa dipakai langsung. Besok siang saya kabari status akunnya.”') },
      { id: 'belajar', title: 'Baca ulang tanpa mencari tersangka', body:
        p('Setelah selesai, sisihkan sepuluh menit untuk memeriksa urutan tadi. Untuk tiap potongan waktu, tanyakan kapan hal itu ' + b('sebenarnya sudah bisa diketahui') + '. Kamar berdua terlihat dari data dalam lima menit pertama. Aturan tengah bulan bisa ditanyakan sebelum mulai. Lama pendaftaran akun tertulis di situs penyedianya. Hanya telepon gangguan yang benar-benar tidak bisa diduga isinya.',
          'Dari sini terlihat bahwa sebagian besar masalahnya adalah soal urutan. Hal-hal itu tetap harus dikerjakan, dan pekerjaannya tetap lebih dari dua hari. Bedanya, kamu akan mengetahuinya pada pagi pertama, ketika pengelola masih punya waktu untuk mengatur ulang.') },
      { id: 'batas', title: 'Kalau setengah jalan itu tidak apa-apa', body:
        p('Tidak semua keterlambatan perlu diperlakukan sebagai pelajaran besar. Kalau tidak ada yang menunggu, melanjutkan besok adalah keputusan yang baik. Pekerjaan penjelajahan juga sering berhenti di tengah dengan hasil yang berharga, yaitu tahu bahwa jalannya buntu.',
          'Yang perlu dihindari adalah kejutan. Hari kedua yang baru sampai setengah menjadi masalah besar ketika orang lain baru mengetahuinya pada hari ketiga. Sampai saat itu, ia hanyalah kabar, dan kabar yang datang lebih awal masih memberi semua orang pilihan.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w05-14-kolom-yang-tidak-kamu-duga',
    title: 'Saat Satu Kolom Berantakan Menghentikan Semuanya',
    excerpt: 'Fiturmu hampir jadi, lalu data asli muncul dengan isi yang tidak pernah kamu bayangkan. Ini cara memutuskan langkah dalam sepuluh menit pertama.',
    tags: ['Data', 'Pemecahan masalah'],
    lead: 'Dengan data contoh, semuanya lancar. Kamu mengganti sumbernya ke data asli, memuat ulang halaman, dan membaca satu baris berisi “sebelah masjid, pagar hijau”.',
    sections: [
      { id: 'layar', title: 'Layar yang membuatmu diam', body:
        p('Kamu sedang membuat fitur pengelompokan antaran untuk penjual sayur. Pesanan dari kecamatan yang sama akan dikirim bersama. Kamu hanya perlu membaca kolom alamat, mengambil kecamatannya, lalu mengurutkan. Begitu data asli masuk, inilah isinya:') +
        pre('Jl. Melati 14, Kec. Sukamaju\njl melati no.14 sukamaju\nSebelah masjid, pagar hijau\nsama kayak kemarin\n(kosong)\nRumah ibu, telp dulu ya') +
        p('Kurir selama ini mengantar dengan baik memakai catatan tersebut. Ia mengenal jalannya, dan ia bisa menelepon. Programmu tidak punya kedua kemampuan itu.',
          'Rencanamu memberi waktu nol menit untuk kolom ini. Sekarang jam menunjukkan pukul dua siang.') },
      { id: 'dorongan', title: 'Tiga dorongan pertama yang perlu ditahan', body:
        ul(b('Menulis aturan untuk setiap bentuk.') + ' Satu pola untuk “Kec.”, satu untuk huruf kecil, satu lagi untuk singkatan. Dua jam kemudian kamu masih menemukan bentuk baru.',
          b('Membersihkan data asli langsung.') + ' Catatan “telp dulu ya” terlihat seperti sampah, padahal kurir memerlukannya. Sekali tertimpa, informasinya hilang.',
          b('Menyembunyikannya.') + ' Baris yang gagal dibaca dilewati diam-diam, layarmu terlihat bersih, dan seseorang tidak mendapat sayurnya.') +
        p('Dorongan ketiga paling berbahaya karena hasilnya tampak seperti kemajuan. Kesalahan yang disembunyikan akan ditemukan oleh pelanggan.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama: hitung dulu', body:
        p('Jangan memperbaiki apa pun sebelum tahu ukurannya. Kamu sedang melihat beberapa baris aneh, dan mata cenderung membesar-besarkan yang aneh. Ambil seluruh kolom, kelompokkan kasar, dan hitung.') +
        table(['Bentuk isi', 'Contoh jumlah', 'Bisa dibaca program?'],
          ['Ada nama kecamatan yang dikenal', '412', 'Ya'],
          ['Ada nama jalan, tanpa kecamatan', '61', 'Mungkin, dengan daftar jalan'],
          ['Petunjuk untuk manusia', '19', 'Tidak'],
          ['Kosong', '8', 'Tidak']) +
        p('Angka di atas hanya contoh, tetapi lihat pengaruhnya. Sebelum menghitung, masalahnya terasa seperti “datanya hancur”. Setelah menghitung, masalahnya menjadi 27 baris yang perlu ditangani manusia dan 61 baris yang perlu dipikirkan.') +
        screens('Tiga cara menampilkan baris sulit', 'Pilihan terakhir jujur kepada petugas dan memberi jalan keluar.',
          { name: 'Disembunyikan', state: 'empty', text: 'Baris hilang tanpa jejak' },
          { name: 'Dibuat macet', state: 'error', text: 'Satu baris menghentikan semua' },
          { name: 'Dipisahkan', state: 'ok', text: '27 alamat perlu dicek', button: 'Pilih wilayah' }) },
      { id: 'putuskan', title: 'Putuskan dengan orang yang memakai', body:
        p('Pada titik ini kamu punya bahan untuk percakapan pendek. Hubungi penjual sayur atau kurirnya, bawa angkanya, dan tawarkan pilihan. Kamu tidak perlu menjelaskan pola teks atau basis data.') +
        chat('Percakapan lima menit', 'Dengan angka di tangan, keputusannya cepat.',
          { who: 'Kamu', text: 'Dari 500 alamat, 27 tidak menyebut lokasi yang jelas. Boleh petugas memilih wilayahnya sekali saja?', me: true },
          { who: 'Kurir', text: 'Boleh, saya hafal hampir semua. Tapi catatan pagarnya jangan dihapus ya.' },
          { who: 'Kamu', text: 'Siap, alamat aslinya tetap tampil.', me: true }) +
        p('Jawaban kurir menyelesaikan dua hal. Kamu tidak perlu membuat pembaca alamat yang pintar, dan kamu baru saja terhindar dari menghapus catatan yang berharga.',
          'Simpan hasil pilihan petugas di kolom baru, misalnya ' + c('wilayah') + ', dan biarkan kolom lama apa adanya. Untuk pesanan berikutnya, minta pembeli memilih wilayah dari daftar sejak awal.') },
      { id: 'jadwal', title: 'Lalu betulkan jadwalnya', body:
        p('Temuan ini mengubah perkiraan waktumu, jadi kabarkan hari itu juga. Sebut apa yang ditemukan, berapa banyak, dan apa akibatnya: “Ada 27 alamat yang harus dipilih manual. Aku perlu tambahan satu hari untuk layar pemilihannya.” Kalimat dengan jumlah jauh lebih mudah diterima daripada “datanya berantakan”.',
          'Kadang hitunganmu menunjukkan hal sebaliknya: hanya dua baris yang aneh. Betulkan dua baris itu bersama kurir dan lanjutkan. Tidak semua kolom berantakan pantas menjadi proyek.',
          'Tanda untuk lain kali juga sudah jelas. Kalau sebuah kolom selama ini diisi bebas dan hanya dibaca manusia, bukalah sebelum menulis baris kode pertama. Pagi hari pertama adalah waktu termurah untuk bertemu pagar hijau itu.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w05-15-terlambat-karena-hal-biasa',
    title: 'Rencana Lebih Sering Habis oleh Hal Biasa',
    excerpt: 'Kita bersiap menghadapi bencana, lalu kalah oleh lima hambatan kecil. Pahami cara hal wajar bertumpuk dan kenapa tempatnya perlu disediakan sejak awal.',
    tags: ['Estimasi', 'Risiko'],
    lead: 'Kalau ditanya kenapa mudik terlambat tiga jam, jarang ada yang menjawab “jembatan runtuh”. Jawabannya biasanya isi bensin, toilet, makan, dan salah keluar tol.',
    sections: [
      { id: 'prinsip', title: 'Prinsipnya: yang kecil datang berombongan', body:
        p('Saat memikirkan risiko, kepala kita menampilkan kejadian yang dramatis. Server mati, data hilang, orang kunci mengundurkan diri. Semuanya mungkin terjadi, tetapi jarang.',
          'Hal yang biasa punya sifat berbeda. Satu per satu ia ringan, dan ada banyak sekali peluang baginya untuk muncul. Rekan lupa memberi akses. Tampilan rusak di satu jenis HP. Sebuah istilah dipahami berbeda oleh dua orang. Kamu tidak tahu mana yang akan datang, sementara hampir pasti ada yang datang.',
          'Itulah prinsipnya: ' + b('kejadian tertentu sulit diramal, sedangkan jumlahnya cukup bisa diandalkan') + '. Rencana yang jujur menyediakan tempat untuk jumlah itu.') },
      { id: 'hitung', title: 'Hitungan sederhana yang mengejutkan', body:
        p('Misalkan pekerjaanmu punya lima langkah. Setiap langkah punya peluang 80 persen untuk berjalan tanpa hambatan. Angka itu terdengar bagus. Berapa peluang kelimanya mulus sekaligus?') +
        halve('Dari 100 rencana, berapa yang tetap mulus?', 'Contoh dengan peluang 80% per langkah yang saling lepas. Dibulatkan.',
          [100, 'sebelum mulai'], [80, 'setelah langkah pertama'], [64, 'setelah langkah kedua'], [51, 'setelah langkah ketiga'], [41, 'setelah langkah keempat'], [33, 'setelah langkah kelima']) +
        p('Hanya sekitar sepertiga yang tidak tersentuh hambatan. Artinya, dengan lima langkah yang masing-masing “kemungkinan besar lancar”, hambatan justru menjadi keadaan yang normal.',
          'Hitungan ini menganggap langkah-langkahnya tidak saling memengaruhi. Dalam kenyataan mereka sering berkaitan: data yang buruk mengganggu tiga langkah sekaligus. Jadi pakailah sebagai cara melihat, dan jangan mengutip 33 persen sebagai ramalan proyekmu.') },
      { id: 'searah', title: 'Kenapa tidak saling menutup', body:
        p('Kamu mungkin berharap langkah yang lebih cepat akan menebus langkah yang lambat. Kadang begitu. Sayangnya, ruang geraknya tidak seimbang. Tugas dua jam paling banter selesai satu jam lebih cepat. Tugas yang sama bisa molor sepuluh jam.',
          'Kelebihan waktu juga gampang menguap. Ketika sebuah langkah rampung lebih awal, sisanya terpakai untuk merapikan, membalas pesan, atau menunggu orang berikutnya siap. Keterlambatan sebaliknya diteruskan utuh, karena langkah selanjutnya memang belum bisa dimulai.',
          'Inilah alasan jumlah hambatan kecil hampir selalu mendorong ke satu arah.') },
      { id: 'lain', title: 'Contoh dari panitia lomba sekolah', body:
        p('Panitia lomba tujuh belasan menyusun acara dari pukul delapan sampai dua belas. Delapan lomba, masing-masing tiga puluh menit. Pas sekali.',
          'Pada harinya, pengeras suara perlu dicoba ulang. Peserta balap karung dipanggil dua kali. Kerupuk untuk lomba makan ditemukan masih di dapur. Seorang anak terjatuh dan butuh plester. Tidak ada yang akan menyebut ini kekacauan. Pukul dua belas, baru lima lomba selesai.') +
        receipt('Struk empat jam yang hilang', 'Contoh rincian. Harga tiap barang wajar, jumlahnya tidak kecil.', '1 jam 30 menit',
          ['Mencoba pengeras suara', '15 menit'],
          ['Memanggil peserta lima kali', '25 menit'],
          ['Berpindah lapangan', '30 menit'],
          ['Mencari kerupuk', '10 menit'],
          ['Plester dan air minum', '10 menit']) +
        p('Panitia tahun berikutnya tidak perlu meramal letak kerupuk. Cukup tahu bahwa setiap pergantian lomba memakan waktu, lalu menjadwalkan enam lomba. Dua lomba lagi dijadikan cadangan jika waktunya tersisa.') },
      { id: 'ruang', title: 'Bagaimana menyediakan tempatnya', body:
        p('Ada tiga cara yang bisa kamu campur, tergantung siapa yang menunggu:') +
        ol(b('Sediakan waktu tanpa nama khusus.') + ' Tulis terang-terangan di rencana sebagai waktu untuk hal yang belum diketahui, di satu tempat. Menyelipkannya sedikit di setiap langkah membuatnya habis tanpa disadari.',
          b('Kurangi jumlah langkah.') + ' Setiap serah terima dan setiap persetujuan adalah peluang hambatan. Dua langkah yang digabung memberi lebih banyak daripada satu langkah yang dipercepat.',
          b('Siapkan bagian yang boleh lepas.') + ' Seperti dua lomba cadangan tadi, pilih sejak awal apa yang akan ditinggalkan jika waktunya habis.') +
        p('Berapa besar ruangnya? Pekerjaan serupa yang pernah kamu selesaikan adalah petunjuk terbaik. Angka yang ditarik dari udara akan sulit kamu pertahankan ketika ada yang menawar.') },
      { id: 'retak', title: 'Batas prinsip ini', body:
        p('Jangan memakai prinsip ini untuk memaklumi segalanya. Kalau hambatan yang sama muncul setiap minggu, ia sudah menjadi masalah yang bisa diperbaiki. Akses yang selalu terlambat tidak butuh kelonggaran selamanya, ia butuh diurus sekali sampai beres.',
          'Bencana juga tetap ada. Menyediakan sehari untuk hal kecil tidak menolongmu ketika penyimpanan rusak. Cadangan data dan rencana pemulihan adalah pekerjaan yang terpisah.',
          'Untuk pekerjaan sehari-hari, cukup tanyakan ini sebelum menyebut waktu: “Kalau tiga hal kecil terjadi, apakah tanggalnya masih selamat?” Bila tidak, tanggal itu bergantung pada keberuntungan, dan sebaiknya orang yang menunggu mengetahuinya.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w05-16-datanya-sudah-ada',
    title: 'Mitos: “Datanya Sudah Ada, Tinggal Dipakai”',
    excerpt: 'Data yang cukup untuk satu keperluan belum tentu cukup untuk keperluan baru. Periksa isi, arti, dan izinnya sebelum kamu menyebut berapa hari.',
    tags: ['Data', 'Estimasi'],
    lead: 'Kolomnya ada, isinya ada, laporannya jalan setiap bulan. Lalu kamu memakainya untuk menghitung umur, dan ternyata banyak orang lahir pada 1 Januari.',
    sections: [
      { id: 'terasa', title: 'Kenapa terdengar masuk akal', body:
        p('Dibandingkan dengan membangun dari nol, data yang sudah tersimpan memang terasa seperti hadiah. Kamu tidak perlu membuat formulir atau menunggu orang mengisi. Kalimat “tinggal dipakai” terdengar sebagai kesimpulan yang wajar.',
          'Kepercayaan itu diperkuat oleh kenyataan bahwa data tersebut sudah bekerja. Petugas memakainya setiap hari tanpa keluhan. Kalau ada yang salah, bukankah sudah ketahuan?',
          'Di sinilah celahnya. Data itu terbukti cukup ' + b('untuk keperluan lamanya') + ', dengan manusia yang menambal kekurangannya. Kamu akan memberinya pekerjaan yang berbeda dan menghilangkan manusianya.') },
      { id: 'contoh', title: 'Contoh: mengundang donor darah', body:
        p('Sebuah tempat donor darah menyimpan data pendonor bertahun-tahun. Sekarang mereka ingin mengirim undangan otomatis ketika seseorang sudah boleh mendonor lagi. Tanggal donor terakhir ada, nomor kontak ada. Kedengarannya sehari selesai.') +
        table(['Yang terlihat di kolom', 'Yang ternyata berarti'],
          ['Tanggal lahir 01-01', 'Petugas tidak tahu tanggalnya, tetapi formulir mewajibkan isi'],
          ['Tanggal donor terakhir', 'Kadang tanggal datang, walau hari itu batal mendonor'],
          ['Dua nama yang mirip', 'Orang yang sama, didaftarkan di dua kegiatan'],
          ['Nomor telepon', 'Milik koordinator rombongan, dipakai untuk dua puluh orang']) +
        p('Tidak satu pun dari ini terlihat sebagai kesalahan di laporan bulanan. Laporan hanya menghitung jumlah kedatangan. Begitu dipakai untuk mengirim undangan, baris keempat berarti satu orang menerima dua puluh pesan pada pagi yang sama.') },
      { id: 'lapis', title: 'Tersedia punya beberapa lapis', body:
        p('Ganti pertanyaan “datanya ada?” dengan empat pertanyaan yang bertumpuk. Lapisan bawah harus kokoh sebelum yang di atasnya berarti.') +
        stack('Kapan data benar-benar siap dipakai', 'Dibaca dari bawah ke atas. Banyak perkiraan berhenti di lapisan terbawah.',
          { name: 'Boleh dipakai', does: 'Pemiliknya setuju untuk keperluan baru ini', without: 'pesan yang tidak diminta, dan masalah aturan' },
          { name: 'Artinya cocok', does: 'Isi kolom memang menjawab pertanyaanmu', without: 'hitungan benar dari angka yang salah' },
          { name: 'Isinya terbaca', does: 'Bentuknya seragam dan jarang kosong', without: 'program macet atau melewatkan orang' },
          { name: 'Kolomnya ada', does: 'Data tersimpan dan bisa diambil', without: 'tidak ada yang bisa dikerjakan' }) +
        p('Lapisan teratas sering terlupa karena tidak teknis. Orang memberi nomor telepon supaya bisa dihubungi soal hasil pemeriksaannya. Apakah itu termasuk menerima undangan rutin? Tanyakan kepada pihak yang bertanggung jawab atas data itu, dan masukkan waktu tunggunya ke perkiraanmu. Data kesehatan butuh kehati-hatian lebih.') },
      { id: 'periksa', title: 'Lihat seratus baris sebelum menyebut angka', body:
        p('Cara termurah untuk menguji mitos ini adalah melihat isinya dengan mata sendiri. Ambil seratus baris, sebaiknya campuran data lama dan baru, sebab kebiasaan mengisi berubah dari tahun ke tahun. Lalu cari empat hal:') +
        ul('nilai yang muncul terlalu sering, seperti 1 Januari atau nol;',
          'kolom kosong, dan siapa yang biasanya mengosongkannya;',
          'nilai paling kecil dan paling besar, misalnya umur 126 tahun;',
          'nilai sama yang seharusnya unik, seperti nomor telepon.') +
        p('Untuk yang terakhir, satu pertanyaan ke basis data sudah menolong:') +
        pre('SELECT telepon, COUNT(*) AS jumlah\nFROM pendonor\nGROUP BY telepon\nHAVING COUNT(*) > 1\nORDER BY jumlah DESC;') +
        p('Pastikan kamu memang berwenang melihat data tersebut, dan jangan menyalin data pribadi ke laptop atau percakapan grup. Kalau tidak punya akses, minta petugas yang berhak menjalankan hitungannya dan mengirim jumlahnya saja.',
          'Setelah melihat, tanyakan satu hal kepada orang yang mengisi: “Kalau tidak tahu jawabannya, biasanya diisi apa?” Jawabannya sering menjelaskan setengah dari keanehan yang kamu temukan.') },
      { id: 'benar', title: 'Kapan datanya memang tinggal dipakai', body:
        p('Mitos ini ada benarnya dalam beberapa keadaan. Data yang dihasilkan sistem, seperti waktu transaksi, biasanya lebih seragam daripada yang diketik manusia. Data yang sudah dipakai program lain untuk keperluan serupa juga sudah lulus ujian yang mirip dengan ujianmu.',
          'Kebutuhan yang longgar pun menolong. Kalau kamu hanya ingin melihat pola kasar kedatangan per bulan, beberapa tanggal yang keliru tidak mengubah kesimpulan. Tidak perlu membersihkan semuanya untuk pertanyaan sebesar itu.') },
      { id: 'ganti', title: 'Kalimat penggantinya', body:
        p('Simpan “datanya sudah ada” sebagai awal kalimat, lalu lengkapi. Bentuk yang lebih berguna berbunyi seperti ini:') +
        quote('“Datanya ada untuk laporan bulanan. Untuk undangan, aku perlu memeriksa nomor ganda dan izinnya dulu. Setelah melihat seratus baris, kukabari perkiraannya.”') +
        p('Kalimat itu tidak menakut-nakuti siapa pun. Ia menunjukkan keperluan baru, menyebut risiko yang spesifik, dan memberi langkah yang selesai hari ini. Semua orang tetap boleh senang bahwa datanya sudah ada.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w05-17-yang-paling-tidak-pasti-dulu',
    title: 'Kerjakan yang Paling Tidak Pasti Lebih Dulu',
    excerpt: 'Memulai dari yang mudah terasa produktif, tetapi menyimpan kabar buruk untuk hari terakhir. Susun ulang daftar tugasmu dengan metode empat langkah ini.',
    tags: ['Perencanaan', 'Risiko'],
    lead: 'Kabar buruk punya harga yang berubah setiap hari. Ditemukan pada pagi pertama, ia hanya mengubah rencana. Ditemukan pada sore terakhir, ia mengubah janji.',
    sections: [
      { id: 'kenapa', title: 'Kenapa urutan nyaman merugikanmu', body:
        p('Hampir semua orang memulai dari bagian yang dikuasai. Hasilnya cepat terlihat dan semangat naik. Tidak ada yang salah dengan rasa itu, kecuali bahwa bagian yang sudah kamu kuasai tidak mengajarkan apa pun tentang apakah rencananya akan berhasil.',
          'Bagian yang belum kamu ketahui melakukan hal sebaliknya. Satu jam di sana bisa membuktikan bahwa jalurnya terbuka, atau bahwa seluruh rancangan perlu diganti. Makin awal kamu tahu, makin sedikit pekerjaan yang terbuang.') +
        vs('Lima hari yang sama', 'Mudah dulu', 'Tidak pasti dulu',
          ['Hari 1: layar rapi', 'Hari 1: akun didaftarkan'],
          ['Hari 3: 80% terlihat jadi', 'Hari 3: satu transaksi uji berhasil'],
          ['Hari 5: pendaftaran ditolak', 'Hari 5: layar tinggal dirapikan']) },
      { id: 'langkah', title: 'Metode empat langkah', body:
        ol(b('Tulis semua bagian pekerjaan') + ' sebagai daftar pendek, lima sampai sepuluh baris. Sertakan yang bukan kode, misalnya pendaftaran dan persetujuan.',
          b('Beri dua nilai pada tiap baris.') + ' Seberapa tidak tahu kamu (rendah, sedang, tinggi), dan seberapa besar akibatnya kalau dugaanmu keliru.',
          b('Pisahkan yang harus menunggu orang lain.') + ' Mulai semuanya hari ini, walaupun kodenya belum ada, sebab waktu tunggu berjalan sendiri.',
          b('Buat percobaan terkecil') + ' untuk baris yang nilainya tinggi pada keduanya. Percobaan ini boleh jelek dan akan dibuang.') +
        quad('Menentukan urutan', 'Kerjakan mulai dari kanan atas. Kiri bawah boleh paling akhir.',
          ['Sudah tahu', 'Belum tahu'], ['Akibatnya besar', 'Akibatnya kecil'],
          [['Kerjakan teliti', 'Jalurnya jelas, uji baik-baik'], ['Buktikan dulu', 'Percobaan kecil hari pertama'], ['Taruh akhir', 'Sudah biasa kamu tulis'], ['Tanya sambil jalan', 'Boleh ditebak lalu dikoreksi']]) },
      { id: 'contoh', title: 'Contoh: bayar kantin lewat HP', body:
        p('Sebuah kantin karyawan ingin pembeli membayar dengan memindai kode dari HP. Kamu menulis daftar berikut, lalu memberi nilai:') +
        table(['Bagian', 'Belum tahu', 'Akibat', 'Urutan'],
          ['Daftar ke penyedia pembayaran', 'Tinggi', 'Besar', '1, hari ini'],
          ['Kabar “sudah dibayar” dari penyedia', 'Tinggi', 'Besar', '2'],
          ['Aturan uang kembali jika menu habis', 'Sedang', 'Besar', '3, tanyakan hari ini'],
          ['Bentuk data menu yang asli', 'Sedang', 'Sedang', '4'],
          ['Layar daftar menu', 'Rendah', 'Sedang', '5'],
          ['Warna dan ikon', 'Rendah', 'Kecil', '6']) +
        p('Urutan nyaman hampir terbalik: layar menu lebih dulu, pendaftaran belakangan. Dengan urutan baru, pagi pertamamu berisi formulir dan satu pertanyaan kepada pengelola. Memang tidak ada yang bisa dipamerkan. Namun waktu tunggu sudah berjalan.',
          'Untuk baris kedua, buat percobaan terkecil di lingkungan uji milik penyedia: satu halaman polos, satu nominal, satu catatan ketika kabar pembayaran masuk. Tidak perlu daftar menu. Pertanyaannya hanya satu: apakah sistemmu dapat mengetahui bahwa pembayaran benar-benar berhasil, tanpa bergantung pada pengakuan di layar pembeli?') },
      { id: 'hasil', title: 'Membaca hasil percobaan', body:
        p('Batasi percobaan dengan waktu, misalnya setengah hari. Lalu baca hasilnya sebagai informasi untuk memilih langkah.') +
        fig('Setelah percobaan terkecil', 'Ketiga jalur memberi kabar yang berguna pada hari pertama atau kedua.',
          row(node('Percobaan', 'setengah hari', true), arr(), ask('Terbukti jalan?'), arr('ya'), node('Bangun sungguhan', 'dengan perkiraan baru')),
          loop('Belum: perkecil pertanyaannya dan coba sekali lagi.'),
          loop('Tidak bisa: bicarakan jalan lain sekarang, selagi waktunya ada.')) +
        p('Kalau penyedia ternyata meminta dokumen usaha yang belum dimiliki kantin, kamu tahu pada hari pertama. Pengelola bisa mengurus dokumennya sambil kamu membangun pencatatan pesanan. Kalau ia baru tahu pada hari kelima, tidak ada yang bisa dilakukan selain meminta maaf.') },
      { id: 'jebakan', title: 'Yang sering membuat metode ini gagal', body:
        ul(b('Percobaannya membengkak.') + ' Kamu mulai merapikan kode yang seharusnya dibuang. Tulis pertanyaannya di atas layar, dan berhenti ketika terjawab.',
          b('Hari pertama terlihat kosong.') + ' Beri tahu orang yang menunggu: “Dua hari ini aku membuktikan pembayarannya bisa. Layarnya menyusul.” Tanpa penjelasan, mereka mengira kamu belum mulai.',
          b('Semua diberi nilai tinggi.') + ' Paksa dirimu memilih dua teratas. Kalau semuanya berisiko, tidak ada urutan.') +
        p('Metode ini tidak perlu untuk pekerjaan yang seluruhnya sudah kamu kenal. Kalau tidak ada baris bernilai tinggi, pakai saja urutan yang menyenangkan. Memulai dengan satu hal mudah selama dua puluh menit untuk memanaskan badan juga tidak dilarang, asalkan pendaftaran sudah dikirim.') },
      { id: 'daftar', title: 'Sebelum menulis baris pertama', body:
        checks('Periksa daftar tugasmu',
          'Semua yang menunggu pihak luar sudah dikirim atau didaftarkan hari ini.',
          'Aku sudah melihat contoh data asli.',
          'Aturan yang belum jelas sudah kutanyakan kepada orang yang berhak memutuskan.',
          'Dua ketidaktahuan terbesar punya percobaan kecil dengan batas waktu.',
          'Pekerjaan yang sudah biasa kutaruh paling akhir.') +
        p('Kalau hanya sempat satu, kerjakan centang pertama. Mengirim formulir pendaftaran sering cuma butuh beberapa menit, dan tidak ada kerja keras di hari terakhir yang bisa menggantikan hari-hari menunggu yang belum dimulai.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w05-18-hal-kecil-pemakan-hari',
    title: 'Hal Sepele Apa yang Pernah Memakan Harimu?',
    excerpt: 'Pilih satu hal kecil yang pernah menghabiskan satu hari kerjamu. Pertanyaan di sini membantumu melihat kapan ia bisa ditemukan lebih awal.',
    tags: ['Refleksi', 'Risiko'],
    lead: 'Satu spasi di ujung kata sandi. Izin yang kedaluwarsa kemarin. Tanggal 03/04 yang bisa berarti dua hari berbeda. Kamu pasti punya koleksi sendiri.',
    sections: [
      { id: 'pilih', title: 'Pilih yang paling tidak sebanding', body:
        p('Ingat satu kejadian ketika penyebabnya sangat kecil dan akibatnya sangat besar. Cari yang membuatmu tertawa getir ketika akhirnya ketemu. Tulis dalam satu kalimat dengan bentuk ini:') +
        quote('“Aku kehilangan ___ jam karena ___, padahal memperbaikinya hanya ___ menit.”') +
        p('Contohnya: “Aku kehilangan enam jam karena jam di server memakai zona waktu lain, padahal memperbaikinya hanya lima menit.” Jarak antara angka pertama dan terakhir adalah waktu untuk ' + b('menemukan') + '. Di situlah pelajarannya, karena perbaikannya sendiri jarang bermasalah.',
          'Kalau kamu tidak ingat satu pun, buka riwayat pesanmu dan cari kata “ternyata”. Kata itu biasanya menandai saat seseorang menemukan hal sepele.') },
      { id: 'kapan', title: 'Kapan kamu menyadarinya?', body:
        p('Tandai titik penemuanmu, lalu tandai titik paling awal ketika hal itu sebenarnya sudah bisa dilihat.') +
        story('Contoh: jadwal kapal di aplikasi tiket', 'Tanggal tertukar antara hari dan bulan. Setiap titik punya harga yang berbeda.',
          { at: 'Hari 1', title: 'Contoh data dikirim', text: 'Ada baris 05/06. Tidak ada yang bertanya mana bulannya.', tag: 'sudah bisa terlihat' },
          { at: 'Hari 3', title: 'Kode selesai', text: 'Diuji dengan 25/12, yang hanya punya satu arti.' },
          { at: 'Hari 5', title: 'Uji bersama petugas', text: 'Petugas melihat kapal Juni muncul di bulan Mei.', tag: 'ditemukan', mood: 'down' }) +
        p(b('Kalau kamu menemukannya di awal,') + ' cari tahu kebiasaan apa yang menolongmu, lalu pertahankan dengan sengaja. Keberhasilan semacam ini mudah terlewat karena tidak ada yang ribut.',
          b('Kalau ditemukan di jam terakhir,') + ' lihat apakah jam terakhir memang satu-satunya saat kamu memakai data asli atau melibatkan pengguna. Jika iya, masalahnya ada pada jadwal pertemuan itu.',
          b('Kalau ditemukan oleh orang luar,') + ' tanyakan apa yang mereka lihat dan kamu tidak. Biasanya mereka mengenal isi datanya, sedangkan kamu mengenal bentuknya.') },
      { id: 'cari', title: 'Di mana kamu mencari lebih dulu?', body:
        p('Hal sepele memakan hari sering kali karena kita mencarinya di tempat yang mengesankan. Kamu mencurigai pustaka, jaringan, atau bug di sistem orang lain. Pemeriksaan sederhana terasa terlalu remeh untuk dilakukan.') +
        iceberg('Enam jam mencari', 'Contoh isi dari kalimat “tadi debugging seharian”.', '“Kodenya sudah benar, kok masih salah?”',
          'Membaca ulang kode yang memang benar', 'Memasang ulang program', 'Tidak bertanya karena merasa hampir ketemu', 'Baru memeriksa isian pengaturan di jam kelima') +
        p('Tanyakan pada dirimu: berapa lama aku mencoba sendiri sebelum bertanya? Kalau jawabannya “sampai sore”, mungkin ada rasa malu yang ikut bekerja. Batas sederhana seperti empat puluh lima menit tanpa petunjuk baru dapat menghapus kebutuhan untuk menimbang harga diri setiap kali.',
          'Kalau kamu bertanya setelah lima menit, periksa arah sebaliknya. Mungkin ada pemeriksaan dasar yang bisa kamu lakukan dulu agar pertanyaanmu lebih tajam.') },
      { id: 'jenis', title: 'Ini termasuk jenis yang mana?', body:
        p('Satu kejadian bisa kebetulan. Golongannya lebih berguna, sebab golongan itulah yang akan datang lagi dengan wajah lain.') +
        table(['Golongan', 'Contoh', 'Pencegah yang murah'],
          ['Bentuk data', 'Tanggal, angka dengan koma, huruf besar', 'Lihat contoh asli sebelum mulai'],
          ['Izin dan akses', 'Kunci kedaluwarsa, akun belum aktif', 'Coba masuk di hari pertama'],
          ['Perbedaan lingkungan', 'Jalan di laptop, gagal di server', 'Kirim versi kosong lebih awal'],
          ['Arti kata', '“Aktif” menurut dua orang berbeda', 'Minta satu contoh nyata']) +
        p('Coba ingat dua kejadian lain dan masukkan ke tabel yang sama. Kalau ketiganya jatuh di golongan yang sama, kamu baru saja menemukan titik butamu. Kalau tersebar, perhatianmu cukup merata, dan yang kamu perlukan hanya waktu longgar di rencana.') },
      { id: 'cerita', title: 'Siapa yang masih bisa terkena?', body:
        p('Setelah selesai, apakah kamu memberi tahu orang lain? Banyak hal sepele memakan hari dua kali, dengan korban berbeda di tim yang sama. Orang pertama terlalu lega atau terlalu malu untuk menuliskannya.',
          'Catatannya cukup dua baris: gejala yang terlihat dan penyebabnya. Tulis gejalanya dengan kata yang akan dicari orang ketika panik, misalnya “jadwal muncul di bulan yang salah”. Judul seperti “catatan zona waktu” sulit ditemukan oleh orang yang belum tahu bahwa masalahnya zona waktu.',
          'Lebih baik lagi kalau hal itu dibuat tidak mungkin terulang. Format tanggal yang ditolak saat diisi mengalahkan sepuluh peringatan di dokumen.') },
      { id: 'langkah', title: 'Satu langkah untuk tugas berikutnya', body:
        p('Ambil golongan yang paling sering memakan harimu dan ubah menjadi satu pertanyaan yang kamu ajukan sebelum mulai. Untuk bentuk data: “Boleh lihat dua puluh baris yang asli?” Untuk akses: “Akunku sudah bisa masuk hari ini?” Untuk arti kata: “Contoh yang aktif itu seperti apa?”',
          'Tempelkan pertanyaan itu di templat tugasmu, hanya satu. Daftar panjang akan dilewati dalam seminggu.',
          'Lain kali ada hari yang habis oleh hal sepele, tambahkan ke tabelmu tanpa mengomeli diri. Kamu tidak akan bisa mencegah semuanya. Yang bisa kamu lakukan adalah memastikan hal sepele berikutnya setidaknya belum pernah kamu kenal.') },
    ],
  },
];
