import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, cycle, anatomy, dots, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w31-01-komentar-yang-berulang-tahun',
    title: 'Komentar “Sementara” yang Diam-Diam Berulang Tahun',
    excerpt: 'Satu baris kode sementara bisa bertahan bertahun-tahun tanpa ada yang salah. Begini cara membaca umurnya, dan apa yang perlu kamu cari di baliknya.',
    tags: ['Utang teknis', 'Git'],
    lead: 'Kode sementara tidak punya tanggal kedaluwarsa di kemasannya. Ia terus bekerja, dan karena terus bekerja, tidak ada yang bertanya kapan ia seharusnya pergi.',
    sections: [
      { id: 'baris', title: 'Satu baris di tengah tugas ringan', body:
        p('Tugasmu hari ini terdengar mudah: tambahkan pilihan depot di aplikasi pesan antar galon, karena depot kedua akan dibuka di seberang sungai. Kamu membuka berkas pembuatan pesanan, mencari kata “depot”, dan menemukan ini:') +
        pre('depotId = 1 // TODO: sementara, nanti ambil dari alamat pelanggan') +
        p('Reaksi pertama biasanya senyum kecut. Siapa yang menulis begini? Kamu menjalankan ' + c('git blame') + ', perintah yang menunjukkan siapa terakhir mengubah sebuah baris dan kapan. Namamu sendiri yang keluar, dengan tanggal tiga tahun lalu.',
          'Setelah kagetnya lewat, ingatan sore itu kembali. Kurir harus memakai aplikasinya besok pagi. Depotnya memang cuma satu. Menulis angka 1 butuh beberapa detik, sedangkan membuat aturan pemilihan depot butuh dua hari. Kamu memilih yang beberapa detik, dan pilihan itu masuk akal.') +
        p('Membuka riwayat seperti ini kadang terasa seperti membaca buku harian lama. Orang yang menulisnya adalah kamu, dengan informasi yang lebih sedikit dan waktu yang lebih sempit.') },
      { id: 'umur', title: 'Tiga tahun tanpa keluhan', body:
        p('Hal yang menarik dari baris ini adalah betapa tenang hidupnya. Tidak pernah ada bug yang menunjuk ke sana. Setiap pesanan masuk ke depot 1, dan setiap pesanan memang seharusnya masuk ke depot 1.',
          'Di situlah letak kesulitannya. Kode yang rusak akan berteriak. Kode yang ' + b('benar untuk sementara') + ' diam saja sampai keadaan di sekelilingnya berubah.') +
        story('Hidup satu baris sementara', 'Barisnya tidak pernah berubah. Yang berubah adalah dunia di luarnya.',
          { at: 'Hari 1', title: 'Ditulis dengan alasan', text: 'Depot satu, kurir butuh aplikasi besok pagi.', tag: 'keputusan wajar', mood: 'up' },
          { at: 'Bulan 2', title: 'Alasannya mulai pudar', text: 'Kamu sibuk dengan fitur lain. Aplikasi berjalan baik.' },
          { at: 'Tahun 1', title: 'Rekan baru lewat', text: 'Ia membaca kata “sementara” dan mengira ada yang mengurus.' },
          { at: 'Tahun 3', title: 'Depot kedua datang', text: 'Baris yang selalu benar mendadak salah untuk separuh pesanan.', tag: 'jatuh tempo', mood: 'down' }) +
        p('Bandingkan dengan lampu dapur yang mati. Kamu akan menggantinya malam itu juga, karena gelapnya terasa. Baris sementara lebih mirip pipa tua di dalam tembok: baru dipikirkan ketika seseorang ingin menambah keran.') },
      { id: 'jatuh', title: 'Tagihannya datang dari luar kode', body:
        p('Perhatikan siapa yang akhirnya membangunkan baris itu. Tidak ada programmer yang tiba-tiba rajin. Seseorang di operasional menyewa tempat baru, lalu mengirim pesan, “Depot baru buka tiga minggu lagi ya. Tinggal tambah pilihan, kan?”',
          'Dari kursinya, pertanyaan itu wajar. Ia melihat aplikasi yang sudah bisa mencatat pesanan. Ia tidak tahu bahwa di dalamnya ada anggapan “depot cuma satu”, karena tidak pernah ada yang memberitahunya.',
          'Jadi umur TODO bukan sekadar angka lucu. Makin lama sebuah anggapan disimpan sendirian oleh kode, makin banyak rencana orang lain yang dibuat tanpa mengetahuinya. Ada yang menyewa tempat, mencetak spanduk, dan menjanjikan tanggal kepada pelanggan.') },
      { id: 'baca', title: 'Cara membaca TODO tua', body:
        p('Saat bertemu baris seperti ini, tahan dulu keinginan untuk langsung memperbaikinya. Ada empat hal yang lebih berguna untuk dicari.') +
        table(['Yang dicari', 'Di mana', 'Gunanya'],
          ['Kapan ditulis', c('git blame') + ' dan riwayat berkas', 'Tahu keadaan apa yang berlaku waktu itu'],
          ['Kenapa ditulis', 'Pesan commit, tiket, atau penulisnya', 'Memisahkan keputusan sadar dari kelalaian'],
          ['Sampai kapan benar', 'Biasanya tidak tertulis, harus disimpulkan', 'Tahu kejadian yang akan membuatnya salah'],
          ['Siapa yang bergantung', 'Halaman dan laporan yang memakai hasilnya', 'Tahu ukuran pekerjaan yang sebenarnya']) +
        p('Baris ketiga sering kosong, dan justru paling penting. Untuk baris depot tadi jawabannya pendek: benar selama depotnya satu. Andai kalimat itu ditulis di samping angkanya, pesan dari operasional bisa kamu jawab dengan tepat dalam semenit.') },
      { id: 'jawab', title: 'Jangan buru-buru mengetik “iya”', body:
        p('Pertanyaan “tinggal tambah pilihan, kan?” menggoda untuk disetujui, apalagi kalau baris itu buatanmu sendiri dan kamu merasa sedikit malu. Kamu ingin menebusnya dengan bergerak cepat.',
          'Balasan yang lebih menolong menyebut apa yang sudah kamu temukan dan kapan kamu punya jawaban yang utuh:') +
        quote('“Aplikasinya dulu dibuat dengan anggapan depot cuma satu. Aku periksa dulu bagian mana saja yang ikut beranggapan begitu. Besok sore kukabari berapa lama pengerjaannya, sebelum tanggal buka diumumkan.”') +
        p('Tidak perlu drama pengakuan dosa. Cukup faktanya, langkah berikutnya, dan satu waktu yang jelas.') },
      { id: 'tenang', title: 'Tidak semua yang tua itu masalah', body:
        p('Ada TODO berumur lima tahun yang aman sampai sekarang. “Nanti tambahkan animasi” di halaman yang jarang dibuka tidak akan merugikan siapa pun. Umur hanya memberi alasan untuk menengok. Bahayanya ditentukan oleh hal lain: apakah keadaan yang dianggap tetap itu bisa berubah, dan siapa yang terkena kalau berubah.',
          'Jadi kalau hari ini kamu menemukan satu komentar tua, ucapkan selamat ulang tahun, lalu ajukan satu pertanyaan: ' + b('keadaan apa yang membuat baris ini masih benar?') + ' Tulis jawabannya di sana, saat itu juga. Orang yang membukanya tahun depan mungkin kamu lagi, dan ia akan berterima kasih.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w31-02-git-blame-menyebut-namamu',
    title: 'Saat Git Blame Menyebut Namamu Sendiri',
    excerpt: 'Kamu mencari siapa penulis kode aneh itu, lalu nama yang muncul adalah namamu. Ini yang sebaiknya dilakukan dalam sepuluh menit setelah kagetnya reda.',
    tags: ['Git', 'Kebiasaan kerja'],
    lead: 'Ada jeda ganjil di antara menekan Enter dan membaca hasilnya. Sedetik lalu kamu sedang mencari tersangka. Sedetik kemudian kamu sedang bercermin.',
    sections: [
      { id: 'momen', title: 'Momennya', body:
        p('Kamu sedang membetulkan sistem antrean di sebuah klinik gigi. Pengelola ingin membuka loket pendaftaran kedua. Di tengah kode kamu menemukan nomor loket yang ditulis langsung, lengkap dengan komentar “sementara”.',
          'Mulutmu sudah setengah jalan mengeluh. Lalu riwayatnya terbuka.') +
        pre('$ git blame --date=short -L 88,88 antrean.js\n4f1c2ab (Namamu 2024-08-02 88) const loket = \'A\'; // TODO: sementara') +
        p('Kebanyakan orang tertawa, menutup jendela itu, dan berharap tidak ada yang melihat layarnya. Padahal beberapa menit berikutnya adalah kesempatan yang langka. Kamu bertemu penulis kodenya, dan penulisnya bisa langsung ditanya.') },
      { id: 'terjadi', title: 'Yang sedang terjadi di kepalamu', body:
        p('Lihat betapa cepat penilaianmu bergeser. Waktu penulisnya masih anonim, penjelasannya adalah sifat: malas, ceroboh, tidak paham. Begitu namamu muncul, penjelasannya berubah menjadi keadaan: waktu itu buru-buru, loketnya memang satu.',
          'Kedua penjelasan itu untuk baris yang sama. Yang kedua hampir selalu lebih akurat, karena kali ini kamu punya konteksnya. Simpan pelajaran kecil itu untuk nama lain yang akan kamu temukan di riwayat berikutnya.') +
        vs('Baris yang sama, dua penilaian', 'Sebelum namanya muncul', 'Sesudahnya',
          ['“Siapa sih yang malas begini?”', '“Oh iya, besoknya klinik buka.”'],
          ['“Kenapa tidak dibuat benar?”', '“Loketnya memang cuma satu.”'],
          ['“Tidak pernah dirapikan pula.”', '“Setelah itu ada tiga tugas lain.”']) +
        p('Ada keuntungan lain dari namamu yang muncul. Kamu tidak perlu menebak siapa yang bisa ditanya, tidak perlu menyusun kalimat yang sopan, dan tidak perlu menunggu balasan. Penyelidikan yang biasanya makan setengah hari bisa selesai sebelum kopimu dingin.') },
      { id: 'tanda', title: 'Dua reaksi yang perlu ditahan', body:
        p('Reaksi pertama adalah ' + b('menghapus jejak') + '. Kamu cepat-cepat mengganti barisnya, sekalian merapikan format, dan mengirim commit bernama “perbaikan kecil”. Rasa malunya hilang, tetapi informasi bahwa seluruh alur antrean dibangun untuk satu loket ikut terkubur.',
          'Reaksi kedua adalah ' + b('menghukum diri') + '. Kamu berjanji akan membongkar semuanya malam ini. Keputusan yang lahir dari malu biasanya terlalu besar. Loket kedua baru dibuka bulan depan, dan tidak ada yang membutuhkanmu lembur.',
          'Tandanya mudah dirasakan: kamu ingin bergerak sebelum tahu apa saja yang terkena.') +
        p('Dua reaksi itu sama-sama berpusat pada perasaanmu, sementara loket kedua butuh informasi.') },
      { id: 'sepuluh', title: 'Isi sepuluh menit pertama', body:
        ol(b('Tulis ingatanmu.') + ' Dua atau tiga kalimat tentang keadaan saat baris itu dibuat. Ingatan ini aset yang tidak dimiliki siapa pun, dan akan makin kabur.',
          b('Buka commit-nya.') + ' Jalankan ' + c('git show') + ' dengan kode commit tadi. Lihat apa saja yang berubah bersamaan. Sering ada saudara dari baris itu di berkas lain.',
          b('Tanyakan syaratnya.') + ' Selesaikan kalimat “ini benar selama…”. Untuk contoh kita: selama hanya ada satu loket.',
          b('Cari yang ikut percaya.') + ' Layar panggilan, suara pengumuman, cetakan nomor antrean. Cukup didaftar, belum perlu diperbaiki.',
          b('Kabari orang yang menunggu.') + ' Satu pesan pendek kepada pengelola, berisi temuan dan kapan perkiraannya siap.') +
        chat('Kabar yang cukup', 'Tidak ada pembelaan dan tidak ada janji yang belum diperiksa.',
          { who: 'Pengelola', text: 'Loket kedua bisa jalan bulan depan?' },
          { who: 'Kamu', text: 'Sistemnya dulu kubuat untuk satu loket. Layar panggilan dan cetakan nomor kemungkinan ikut berubah.', me: true },
          { who: 'Kamu', text: 'Kuperiksa hari ini, besok siang kukabari lamanya.', me: true }) +
        p('Perhatikan bahwa kamu belum menyentuh kodenya sama sekali. Sepuluh menit itu dipakai untuk memindahkan isi kepalamu ke tempat yang bisa dibaca orang lain. Memperbaikinya adalah pekerjaan terpisah, dengan ukuran yang baru akan kamu ketahui setelah daftar di langkah keempat lengkap.',
          'Kalau ternyata kamu tidak ingat apa-apa, tulis itu juga. “Penulisnya aku, alasannya sudah lupa” masih menghemat waktu orang berikutnya, karena ia tidak perlu mencari orang yang bisa ditanya.') },
      { id: 'orang-lain', title: 'Kalau yang muncul nama orang lain', body:
        p('Langkahnya sama, hanya sumber ingatannya berbeda. Kalau orangnya masih bisa dihubungi, tanyakan keadaannya dengan nada ingin tahu: “Aku ketemu baris ini. Waktu itu pertimbangannya apa, ya?” Kata “kenapa kamu” membuat orang bersiap membela diri, sedangkan yang kamu butuhkan adalah cerita.',
          'Perlu diingat pula bahwa nama di blame adalah orang yang ' + b('terakhir mengubah') + ' baris itu. Ia bisa jadi cuma merapikan spasi atau memindahkan berkas. Periksa isi commit-nya sebelum menganggap ia pembuat keputusannya.') },
      { id: 'tutup', title: 'Yang layak ditinggalkan', body:
        p('Sebelum menutup berkas, ganti komentar lamanya walaupun kodenya belum kamu sentuh. “TODO: sementara” menjadi “Benar selama loket cuma satu. Kalau bertambah, periksa layar panggilan dan cetakan nomor.”',
          'Perubahan itu cuma satu baris dan tidak mengubah perilaku apa pun. Namun kalau besok kamu sakit dan orang lain yang melanjutkan, ia memulai dari temuanmu. Itu penebusan yang jauh lebih berguna daripada lembur semalam.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w31-03-kata-sementara-menidurkan',
    title: 'Kata “Sementara” Menidurkan Orang yang Membacanya',
    excerpt: 'Label “sementara” membuat penulis merasa sudah mencatat dan pembaca merasa sudah ada yang mengurus. Akibatnya, tidak ada yang bergerak sama sekali.',
    tags: ['Utang teknis', 'Dokumentasi'],
    lead: 'Di lift perpustakaan tertempel kertas: “Sedang diperbaiki”. Kertasnya sudah menguning. Setiap hari puluhan orang membacanya, lalu naik tangga tanpa bertanya.',
    sections: [
      { id: 'kertas', title: 'Kertas yang menjawab pertanyaan terlalu dini', body:
        p('Tanpa kertas itu, pengunjung pertama yang menekan tombol dan tidak mendapat jawaban akan mencari petugas. Keluhan datang di hari pertama. Dengan kertas itu, semua orang mengira petugas sudah tahu dan teknisi sudah dipanggil.',
          'Kertasnya jujur. Lift itu memang rusak. Namun ia menjawab satu pertanyaan yang seharusnya tetap terbuka: apakah ada orang yang sedang mengerjakannya?',
          'Komentar “TODO: sementara” bekerja dengan cara yang sama. Ia mengakui ada yang kurang, dan pengakuan itu terdengar seperti jaminan.') },
      { id: 'tenang', title: 'Dua orang yang sama-sama tenang', body:
        p('Kata itu menenangkan dua pihak sekaligus, dengan alasan berbeda.') +
        cycle('Lingkaran ketenangan', 'Tidak ada yang lalai di sini. Setiap langkah terasa masuk akal bagi orang yang menjalaninya.', 'TODO',
          ['Penulis mencatat.', 'Bebannya pindah dari kepala ke berkas.'],
          ['Penulis lega.', 'Ia merasa urusannya sudah setengah selesai.'],
          ['Pembaca menemukan.', 'Ia melihat bahwa masalahnya sudah diketahui.'],
          ['Pembaca lewat.', 'Ia tidak ingin mengganggu pekerjaan orang.'],
          ['Barisnya menua.', 'Makin lama, makin terasa seperti bagian resmi.']) +
        p('Bagi penulis, mencatat memberi rasa selesai yang mirip dengan mengerjakan. Bagi pembaca, catatan itu tanda bahwa ada pemilik. Dan ketika banyak orang melihat hal yang sama, masing-masing makin yakin bahwa orang lain yang akan bertindak.',
          'Prinsipnya: ' + b('catatan tanpa pemilik memindahkan tanggung jawab dari satu orang ke tidak seorang pun.')) +
        p('Tidak ada yang bisa disalahkan dalam lingkaran itu, dan justru karena itulah ia awet. Setiap orang melakukan hal yang masuk akal dari tempatnya berdiri. Yang keliru adalah bentuk catatannya, sebab catatan itu tidak pernah meminta siapa pun untuk melakukan apa pun.') },
      { id: 'kata', title: 'Kenapa kata ini terasa berisi', body:
        p('“Sementara” terdengar seperti keterangan waktu, padahal tidak menyebut waktu. Dua jam itu sementara. Sepuluh tahun juga. Setiap pembaca mengisinya dengan dugaan sendiri, dan dugaan itu hampir selalu lebih pendek daripada kenyataan.') +
        anatomy('Satu komentar, tiga lubang', 'Tiap potongan terdengar menjelaskan sesuatu. Coba cari jawabannya.',
          ['TODO:', 'Ada yang harus dikerjakan. Oleh siapa? Tidak disebut.'],
          ['sementara,', 'Ini tidak permanen. Sampai kapan? Tidak disebut.'],
          ['nanti diperbaiki', 'Ada cara yang lebih benar. Apa akibatnya kalau tidak? Tidak disebut.']) +
        p('Kata seperti “dulu”, “nanti”, dan “untuk saat ini” punya lubang yang sama. Semuanya memberi kesan ada rencana, dan membiarkan pembaca menebak isinya.') +
        p('Coba uji pada dirimu. Ketika membaca “sementara” di kode orang, berapa umur yang langsung terbayang? Kebanyakan orang membayangkan hitungan minggu. Jarang ada yang menduga baris itu lebih tua daripada masa kerjanya sendiri di tim tersebut.') },
      { id: 'isi', title: 'Membangunkan pembaca', body:
        p('Obatnya ringan: beri ujung pada kata itu. Ujungnya bisa berupa tanggal, dan bisa juga berupa kejadian.') +
        table(['Menidurkan', 'Membangunkan'],
          ['Sementara, nanti dirapikan', 'Sampai 30 September, dipegang tim peminjaman'],
          ['Untuk saat ini pakai daftar manual', 'Daftar manual cukup sampai 50 judul baru per bulan'],
          ['Sedang diperbaiki', 'Teknisi datang Kamis. Lewat Jumat belum jalan? Hubungi meja depan']) +
        p('Baris terakhir menunjukkan bagian yang sering terlewat. Kertas di lift itu sekarang memberi tahu pembaca kapan ia ' + b('berhak curiga') + '. Begitu hari Jumat lewat, orang yang membaca punya alasan untuk bertanya, dan tidak lagi merasa mengganggu.') +
        p('Pilih kejadian kalau pemicunya jelas, misalnya jumlah judul atau pembukaan cabang. Pilih tanggal kalau pemicunya kabur dan kamu hanya ingin memastikan ada yang menengok lagi. Kalau ragu, tulis dua-duanya. Tambahannya cuma beberapa kata.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Kalau kamu bekerja sendirian pada berkas yang akan selesai sore ini, “TODO: sementara” sudah cukup. Kamu penulis sekaligus pembaca, dan konteksnya masih hangat. Catatan semacam itu lebih mirip pembatas buku. Buang sebelum kodenya digabungkan.',
          'Tanggal juga tidak otomatis menyembuhkan. Di tim yang terbiasa melihat tanggal terlewat, ujung waktu akan kehilangan daya bangunnya, persis seperti kertas yang menguning. Ujung yang berbentuk kejadian sering lebih awet, sebab orang yang membuat kejadian itulah yang akan mencarinya.') },
      { id: 'pakai', title: 'Dipakai di luar kode', body:
        p('Begitu kamu peka terhadap kata ini, kamu akan menemukannya di mana-mana. “Untuk sementara absen lewat grup.” “Sementara kuncinya dititip di satpam.” “Laporan sementara pakai spreadsheet dulu.” Semuanya mungkin keputusan bagus, dan semuanya bisa hidup lebih lama daripada orang yang memutuskannya.',
          'Kamu tidak perlu melarang kata itu. Setiap kali mendengarnya, cukup tanyakan dengan ramah, “Sampai apa?” Jawaban lima detik saat itu lebih murah daripada menyelidiki asal-usulnya dua tahun kemudian.') +
        p('Kalau jawabannya “belum tahu”, itu pun berguna. Setidaknya semua orang yang mendengar sekarang sadar bahwa belum ada ujungnya, dan salah satu dari mereka mungkin mau mencarikannya.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w31-04-penulis-todo-itu-pemalas',
    title: 'Mitos: Orang yang Menulis TODO Itu Pemalas',
    excerpt: 'Kode sementara yang sudah tua mudah dibaca sebagai bukti kemalasan. Sering kali alasannya wajar, dan yang hilang hanyalah catatan tentang alasan itu.',
    tags: ['Budaya tim', 'Utang teknis'],
    lead: '“Kok bisa ada yang menulis begini?” Kalimat itu nyaman diucapkan, karena menempatkan kita di pihak yang lebih rajin. Sayangnya ia jarang membantu memperbaiki apa pun.',
    sections: [
      { id: 'terasa', title: 'Kenapa tuduhan ini terasa benar', body:
        p('Ambil sistem pengisian rencana studi di sebuah kampus. Di dalamnya ada baris yang menulis kode semester langsung, dengan catatan “TODO: ambil dari kalender akademik”. Setiap awal semester seseorang harus mengubahnya dengan tangan. Tahun ini orang itu kamu, dan sistemnya telanjur menampilkan mata kuliah semester lalu selama satu jam.',
          'Kamu melihat akibatnya dengan jelas. Kamu juga tahu cara yang benar, dan dari kursimu cara itu tampak mudah. Yang tidak kelihatan adalah hari ketika baris itu ditulis. Karena alasannya tidak tampak, otak menyediakan penjelasan paling gampang: penulisnya malas.') +
        iceberg('Yang dibaca dan yang tidak', 'Bagian bawah pernah ada. Hanya saja tidak ada yang menuliskannya.', 'Kode semester ditulis langsung',
          'Pengisian rencana studi dibuka besok pagi', 'Kalender akademik waktu itu masih berupa PDF', 'Hanya ada satu program studi yang memakai', 'Penulisnya pindah ke proyek lain bulan berikutnya') +
        p('Ada sebabnya penjelasan itu begitu cepat datang. Menilai kode lama selalu dilakukan dengan pengetahuan masa kini. Kamu tahu sistemnya akan dipakai seluruh kampus. Penulisnya waktu itu mungkin hanya diminta menyiapkan uji coba untuk satu angkatan.') },
      { id: 'balik', title: 'Orang malas jarang menulis TODO', body:
        p('Pikirkan lagi apa yang dilakukan komentar itu. Penulisnya tahu caranya belum ideal, dan ia memilih memberi tahu orang berikutnya. Orang yang benar-benar tidak peduli akan menulis angkanya dan pergi. Kamu baru akan tahu ketika sistemnya salah.',
          'Jadi TODO yang janggal adalah jejak kepedulian yang belum lengkap. Ia menyebut ' + b('apa') + ' yang kurang, dan lupa menyebut ' + b('mengapa') + ' waktu itu dibiarkan.') },
      { id: 'biaya', title: 'Harga yang dibayar tim karena mitos ini', body:
        p('Menyebut orang malas terasa tidak merugikan, apalagi kalau orangnya sudah tidak di sana. Akibatnya muncul pelan-pelan.') +
        ul(b('Orang berhenti mencatat.') + ' Kalau TODO dijadikan bahan ejekan, cara teraman adalah mengambil jalan pintas tanpa meninggalkan komentar.',
          b('Perbaikannya salah sasaran.') + ' “Lain kali lebih rajin” tidak mengubah apa pun. Tekanan tenggat dan bentuk catatannya tetap sama.',
          b('Kendala lama terlupa.') + ' Kalau kalender akademiknya ternyata masih berupa PDF, penulis ulang yang yakin pendahulunya malas akan menabrak tembok yang sama.') +
        p('Kerugian ketiga sering paling mahal. Kamu membongkar kode lama dengan percaya diri, lalu dua hari kemudian menemukan alasan mengapa ia berbentuk seperti itu.') +
        p('Ada juga harga untuk rekan baru. Ia mendengar bagaimana tim membicarakan orang yang sudah pergi, lalu menyimpulkan bagaimana ia sendiri akan dibicarakan nanti. Sejak hari itu ia berhenti bertanya tentang hal yang tidak ia pahami.') },
      { id: 'ganti', title: 'Pertanyaan yang lebih berguna', body:
        p('Ganti pertanyaan tentang orangnya dengan pertanyaan tentang keadaannya. Hasil yang kamu dapat akan langsung bisa dipakai.') +
        vs('Mengubah arah pertanyaan', 'Tentang orangnya', 'Tentang keadaannya',
          ['Siapa yang menulis ini?', 'Apa yang sedang dikejar waktu itu?'],
          ['Kenapa tidak dibuat benar?', 'Apa yang belum tersedia waktu itu?'],
          ['Kok dibiarkan saja?', 'Apa yang membuatnya kalah dari tugas lain?'],
          ['Dia paham tidak, sih?', 'Apakah alasannya sekarang masih berlaku?']) +
        p('Pertanyaan terakhir adalah yang paling praktis. Kalau alasannya sudah tidak berlaku, kamu bisa memperbaikinya dengan tenang. Kalau masih berlaku, kamu baru saja menghemat waktu sendiri.',
          'Petunjuknya ada di tempat yang murah untuk diperiksa: pesan commit, tiket yang disebut di sana, perubahan lain di hari yang sama, dan penulisnya kalau masih bisa dihubungi.') +
        p('Coba juga sebutkan alasan yang kamu temukan di depan tim, dengan kalimat datar: “Waktu itu kalendernya masih PDF.” Sekali dua kali mendengar penjelasan seperti itu, orang mulai mencari alasannya lebih dulu sebelum mencari pelakunya.') },
      { id: 'benar', title: 'Kapan mitosnya ada benarnya', body:
        p('Kadang jalan pintas memang diambil tanpa pertimbangan. Tandanya pola, dan tidak bisa dilihat dari satu baris. Orang yang sama berulang kali meninggalkan hal serupa, tidak pernah bisa menjelaskan alasannya, dan tidak kembali walaupun sudah diberi waktu.',
          'Kalau itu terjadi, bicarakan langsung dengan orangnya, berdua, dengan contoh yang jelas. Komentar sinis di ruang obrolan tim tidak akan mengubah kebiasaannya, dan membuat rekan lain ikut berhati-hati menyembunyikan catatan mereka.',
          'Ada juga kemungkinan yang jarang diakui: timnya memang tidak pernah menyediakan waktu untuk kembali. Dalam keadaan begitu, orang serajin apa pun akan meninggalkan tumpukan yang sama.') },
      { id: 'giliran', title: 'Giliranmu nanti', body:
        p('Suatu hari orang lain akan membuka kodemu, dan mereka tidak akan melihat hujan deras, permintaan mendadak, atau server uji yang mati hari itu. Mereka hanya melihat barisnya.',
          'Kamu bisa menolong mereka dengan satu kalimat alasan: “Kalender akademik masih PDF, jadi kode semester diisi tangan setiap Agustus dan Februari.” Kalimat itu melindungimu dari sebutan pemalas. Manfaat yang lebih besar, pembacanya tahu harus berbuat apa.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w31-05-cari-umur-satu-todo',
    title: 'Cari Tahu Umur Satu TODO dalam Lima Menit',
    excerpt: 'Panduan membaca riwayat satu komentar TODO dengan git grep dan git blame, termasuk cara menembus commit yang cuma merapikan format atau spasi.',
    tags: ['Git', 'Praktik'],
    lead: 'Kamu tidak perlu membersihkan apa pun hari ini. Pilih satu komentar yang tidak kamu kenali, lalu cari tahu kapan ia lahir dan apakah ia masih berlaku.',
    sections: [
      { id: 'siap', title: 'Yang kamu butuhkan', body:
        p('Sebuah proyek yang memakai Git, terminal, dan lima menit. Kita akan memakai aplikasi pembayaran sekolah sebagai contoh. Semua nama berkas dan tanggal di bawah ini contoh, jadi ganti dengan milikmu.',
          'Hasil akhirnya satu keputusan kecil untuk satu baris: masih berlaku, sudah basi, atau perlu ditanyakan.') +
        p('Kalau kamu baru bergabung di sebuah tim, latihan ini juga cara yang baik untuk berkenalan dengan proyeknya. Satu TODO sering membuka cerita tentang aturan bisnis yang tidak tertulis di dokumentasi mana pun.') },
      { id: 'temukan', title: 'Langkah 1 dan 2: temukan, lalu pilih satu', body:
        pre('git grep -n TODO') +
        p('Perintah ini mencari di berkas yang dilacak Git, sehingga folder pustaka yang kamu abaikan tidak ikut terbaca. Opsi ' + c('-n') + ' menampilkan nomor baris. Hasilnya kira-kira begini:') +
        pre('src/tagihan.js:40:const denda = 5000; // TODO: tanya bendahara\nsrc/kuitansi.js:12:// TODO: logo versi baru\nsrc/siswa.js:203:// TODO: hapus setelah migrasi') +
        p('Pilih yang ' + b('tidak kamu kenali') + '. Baris yang kamu ingat alasannya tidak mengajarkan hal baru. Di sini kita ambil baris pertama, karena menyangkut uang dan menyebut orang yang harus ditanya.') +
        p('Kalau daftarnya ratusan baris, persempit ke satu folder dengan menambahkan namanya di belakang, misalnya <code>git grep -n TODO src/</code>. Kamu hanya butuh satu calon yang menarik, jadi tidak perlu membaca semuanya.') },
      { id: 'umur', title: 'Langkah 3: lihat umurnya', body:
        pre('git blame --date=short -L 40,40 src/tagihan.js') +
        p('Angka ' + c('40,40') + ' berarti dari baris 40 sampai baris 40. Keluarannya memuat kode commit, nama, tanggal, dan isi barisnya:') +
        pre('9c03e7d1 (Rekan 2025-11-14 40) const denda = 5000; // TODO: tanya bendahara') +
        p('Sebelum percaya pada tanggal itu, ingat bahwa blame menunjukkan perubahan ' + b('terakhir') + ' pada baris tersebut. Kalau seseorang pernah merapikan indentasi seluruh berkas, namanya yang muncul, padahal TODO-nya jauh lebih tua. Dua perintah ini membantu menembusnya:') +
        table(['Perintah', 'Gunanya'],
          [c('git blame -w -L 40,40 src/tagihan.js'), 'Mengabaikan perubahan yang hanya menyangkut spasi'],
          [c('git log --reverse --oneline -S\'tanya bendahara\' -- src/tagihan.js'), 'Mencari commit yang menambah atau menghapus teks itu, dari yang paling awal']) +
        p('Baris teratas dari perintah kedua biasanya kelahiran komentarnya. Kalau berkasnya pernah berganti nama, jalankan tanpa bagian ' + c('-- src/tagihan.js') + ' supaya pencariannya mencakup seluruh proyek.') },
      { id: 'alasan', title: 'Langkah 4: baca keadaan waktu itu', body:
        p('Buka commit yang kamu temukan dengan ' + c('git show') + ' diikuti kodenya. Perhatikan tiga hal: pesan commit, berkas lain yang ikut berubah, dan tiket yang disebut.') +
        story('Riwayat baris denda', 'Contoh hasil penyelidikan. Tanggal di blame ternyata menutupi satu tahun lebih.',
          { at: 'Jul 2024', title: 'TODO lahir', text: 'Pesan commit: “denda keterlambatan versi pertama untuk uji coba kelas 7”.' },
          { at: 'Nov 2025', title: 'Format dirapikan', text: 'Seluruh berkas diubah spasinya. Nama di blame ikut berganti.', tag: 'jejak palsu', mood: 'down' },
          { at: 'Hari ini', title: 'Kamu membacanya', text: 'Seluruh sekolah sudah memakai angka yang tadinya untuk uji coba satu kelas.', mood: 'up' }) +
        p('Sekarang barisnya punya arti. Angka 5000 bukan keputusan bendahara. Ia angka uji coba yang ikut terbawa.') +
        p('Perhatikan bahwa tidak ada orang yang sengaja menjadikan angka itu aturan resmi. Ia naik pangkat sendiri, karena uji cobanya berhasil dan tidak ada yang membuka lagi baris tersebut saat pemakaiannya diperluas.') },
      { id: 'tanya', title: 'Langkah 5: tanyakan satu hal', body:
        p('Kalau penulisnya masih ada, kirim pesan pendek yang mudah dijawab. Sertakan tempat, isi, dan dugaanmu, supaya ia tidak perlu membuka kode untuk mengingat:') +
        quote('“Di src/tagihan.js ada denda 5000 dengan catatan ‘tanya bendahara’, dari uji coba kelas 7. Kamu ingat ini sudah pernah dikonfirmasi? Kalau belum, aku yang tanyakan hari ini.”') +
        p('Kalau penulisnya sudah tidak bisa dihubungi, tanyakan kepada pemilik aturannya. Dalam contoh ini bendahara, yang tidak perlu tahu soal kode sama sekali: “Denda telat bayar sekarang Rp5.000. Betul begitu?”') },
      { id: 'putus', title: 'Tutup dengan keputusan', body:
        checks('Sebelum menutup terminal',
          'Aku tahu kapan komentar ini pertama kali muncul.',
          'Aku tahu keadaan yang membuatnya ditulis, atau sudah mencatat bahwa alasannya tidak ditemukan.',
          'Aku tahu siapa yang bisa memastikan isinya.',
          'Komentarnya sudah kuhapus, kuperjelas, atau kuberi nama dan tanggal.') +
        p('Tahan godaan untuk lanjut ke baris kedua. Satu baris yang benar-benar selesai diperiksa memberimu rasa tentang berapa lama satu TODO butuh dipahami. Rasa itu berguna ketika nanti kamu ingin mendata semuanya sekaligus.') +
        p('Untuk contoh denda tadi, hasil akhirnya bisa sesederhana ini: “Rp5.000, dikonfirmasi bendahara. Berlaku untuk semua kelas. Kalau dendanya dibedakan per jenjang, pindahkan ke tabel tarif.” Kata TODO-nya hilang, karena tidak ada lagi yang harus dikerjakan. Yang tersisa adalah keterangan yang bisa dipercaya pembaca berikutnya.',
          'Kalau setelah lima menit alasannya tidak ketemu juga, berhenti dulu. Catat sampai mana kamu mencari, lalu tanyakan ke satu orang. Menggali lebih lama sendirian jarang sebanding dengan satu pertanyaan pendek.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w31-06-todo-tertua-yang-kamu-temui',
    title: 'TODO Tertua yang Pernah Kamu Temui, Apa Ceritanya?',
    excerpt: 'Ajakan mengingat satu catatan “sementara” yang sudah bertahun-tahun, lalu membaca apa yang dikatakannya tentang cara kerja tim dan dirimu sendiri.',
    tags: ['Refleksi', 'Utang teknis'],
    lead: 'Hampir setiap proyek yang cukup umur menyimpan satu catatan legendaris. Semua orang pernah melihatnya, semua orang pernah tersenyum, dan ia masih di sana.',
    sections: [
      { id: 'ingat', title: 'Panggil satu dari ingatan', body:
        p('Coba ingat satu catatan sementara paling tua yang pernah kamu temui. Boleh di kode, boleh juga di tempat lain: kolom “sementara” di spreadsheet arisan, map bernama “final_dulu”, kabel yang dijepit selotip di belakang kasir.',
          'Tulis tiga hal: apa bunyinya, kira-kira berapa umurnya, dan apa yang kamu lakukan saat menemukannya. Jawab yang ketiga dengan jujur. Pura-pura tidak melihat juga jawaban yang sah, dan justru paling banyak bahannya.') +
        p('Kalau tidak ada yang teringat, buka saja proyek atau spreadsheet yang paling sering kamu pakai dan cari kata “sementara”, “dulu”, atau “nanti”. Biasanya tidak perlu waktu lama sampai ada yang muncul.') },
      { id: 'reaksi', title: 'Apa yang kamu lakukan waktu itu?', body:
        p('Reaksi terhadap catatan tua lebih banyak bercerita tentang keadaan di sekitarmu daripada tentang karaktermu.') +
        table(['Reaksimu', 'Yang mungkin terjadi', 'Yang bisa dicoba'],
          ['Pura-pura tidak lihat', 'Kamu sedang mengejar tugas lain, atau takut jadi pemiliknya', 'Tinggalkan satu kalimat temuan tanpa mengambil alih'],
          ['Langsung dikerjakan', 'Kamu punya ruang, atau sulit membiarkan yang janggal', 'Periksa dulu apakah masih ada yang membutuhkannya'],
          ['Dihapus komentarnya saja', 'Terasa mengganggu, padahal masalahnya tetap', 'Pastikan keadaannya memang sudah tidak berlaku'],
          ['Ditanyakan ke orang', 'Kamu merasa aman untuk bertanya', 'Tulis jawabannya di tempat catatan itu berada'],
          ['Tertawa lalu lanjut', 'Catatannya sudah jadi bagian dari pemandangan', 'Hitung berapa kali ia ditertawakan tanpa disentuh']) +
        p('Kalau kamu berpura-pura tidak lihat karena takut “siapa yang menemukan, dia yang mengerjakan”, itu temuan penting. Di tim dengan aturan tak tertulis seperti itu, orang belajar untuk tidak melihat.') +
        p('Coba bandingkan juga reaksimu dulu dan sekarang. Orang yang baru bergabung cenderung bertanya, sebab baginya semuanya aneh. Setelah setahun, hal yang sama tidak lagi terlihat. Kalau kamu termasuk yang sudah lama, mintalah rekan terbaru menunjukkan tiga hal yang membuatnya heran. Daftarnya biasanya jujur sekali.') },
      { id: 'penulis', title: 'Bagaimana kalau penulisnya kamu?', body:
        p('Kalau catatan itu buatanmu sendiri, ada pertanyaan tambahan. Bisakah kamu mengingat keadaan ketika menulisnya?') +
        ul(b('Ingat dengan jelas.') + ' Tuliskan sekarang, sebelum pudar. Alasan yang cuma ada di kepalamu tidak menolong rekan yang membaca.',
          b('Samar-samar.') + ' Buka riwayatnya. Pesan commit dan tugas lain di pekan yang sama sering membangunkan ingatan.',
          b('Sama sekali tidak ingat.') + ' Ini pengalaman yang berharga, karena begitulah posisi semua pembaca lain sejak hari pertama.') +
        p('Jawaban ketiga layak direnungkan sebentar. Penulis selalu merasa catatannya jelas, sebab ia membaca dengan bantuan ingatannya. Begitu ingatannya hilang, ia baru melihat apa yang sebenarnya tertulis.') },
      { id: 'selamat', title: 'Kenapa ia bisa bertahan?', body:
        p('Pertanyaan yang lebih tajam daripada “kenapa tidak dirapikan” adalah “apa yang membuatnya selamat selama ini?” Beri nilai kasar untuk tiap kemungkinan di kasusmu. Titik di bawah ini hanya contoh dari satu catatan.') +
        dots('Penyebab satu catatan bertahan', 'Contoh penilaian untuk kolom “sementara” di spreadsheet. Isi versimu sendiri.',
          ['Tidak ada yang dirugikan', 4, 'Hasilnya selalu benar sampai sekarang.'],
          ['Tidak jelas milik siapa', 5, 'Pembuatnya sudah tidak mengurus.'],
          ['Takut merusak', 3, 'Ada rumus lain yang membacanya.'],
          ['Memang tidak penting', 1, 'Kalau hilang, orang akan mencari.']) +
        p('Skor tertinggi menunjukkan apa yang perlu dibenahi. Kalau soal pemilik, cari satu nama. Kalau soal takut merusak, kamu butuh cara mencoba perubahan dengan aman. Kalau tidak ada yang dirugikan dan memang tidak penting, hapus saja dan nikmati ruang kosongnya.') },
      { id: 'pola', title: 'Baca polanya', body:
        p('Sekarang ingat dua catatan lain. Tidak harus setua yang pertama. Apakah ketiganya punya kesamaan? Barangkali semuanya lahir menjelang tenggat. Barangkali semuanya berada di bagian yang tidak punya pengurus tetap, atau semuanya menunggu keputusan dari orang di luar tim.',
          'Pola seperti itu mengubah pertanyaannya. Kamu tidak lagi berhadapan dengan tiga baris yang lupa dirapikan. Kamu melihat satu kebiasaan yang terus menghasilkan baris baru.') +
        p('Tuliskan polanya dalam satu kalimat, misalnya “catatan kami menua kalau jawabannya harus datang dari vendor”. Kalimat seperti itu bisa dibawa ke obrolan tim tanpa menyinggung siapa pun, karena yang dibahas adalah alurnya.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih catatan tertua yang masih bisa kamu jangkau hari ini. Jangan memperbaikinya. Tambahkan satu kalimat di sampingnya: “Masih benar selama…”, lalu isi titik-titiknya.',
          'Kalau kamu bisa mengisinya, pembaca berikutnya tidak lagi menghadapi teka-teki. Kalau tidak bisa, kamu tahu siapa yang harus kamu ajak bicara lebih dulu. Dua-duanya kemajuan, dan cukup untuk satu sore.') +
        p('Lain kali kamu bertemu catatan legendaris berikutnya, coba perhatikan apakah reaksimu sudah berbeda. Dari tertawa lalu lanjut, menjadi berhenti semenit untuk menambah satu kalimat.') },
    ],
  },
];
