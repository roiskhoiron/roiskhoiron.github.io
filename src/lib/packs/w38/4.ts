import { p, ul, ol, b, quote, table, vs, checks, story, chat, anatomy, halve, dots, hub, fig, row, node, arr, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w38-19-menyapa-pengguna-yang-tersisa',
    title: 'Menyapa Sebelas Orang yang Masih Tinggal',
    excerpt: 'Sebelum memutuskan nasib aplikasi sepi, tanyai orang yang masih memakainya. Jawaban mereka sering memperkecil masalah sampai bisa diselesaikan dalam sehari.',
    tags: ['Pengguna', 'Percakapan'],
    lead: 'Punya sepuluh ribu pengguna berarti kamu harus menebak dari grafik. Punya sebelas berarti kamu bisa bertanya kepada semuanya, dan mendapat jawaban lengkap sebelum akhir pekan.',
    sections: [
      { id: 'angka', title: 'Angka kecil adalah kesempatan', body:
        p('Bayangkan aplikasi catatan panen untuk kelompok tani. Dulu ratusan petani mencatat hasil dan harga jual di sana. Sekarang tinggal sebelas. Dari dasbor, mereka terlihat sebagai satu garis datar yang hampir menyentuh dasar.',
          'Garis itu tidak bisa memberi tahu apa yang akan terjadi kalau servernya dimatikan. Mungkin tidak terjadi apa-apa. Mungkin seorang petani kehilangan catatan tiga musim yang ia perlukan untuk mengajukan pinjaman. Dua kemungkinan itu tampak persis sama di grafik, dan hanya berbeda ketika orangnya berbicara.',
          'Biasanya bertanya kepada semua pengguna itu mustahil. Kali ini bisa. Sayang kalau kesempatan langka itu dilewatkan demi menebak.') },
      { id: 'pesan', title: 'Pesan yang mengundang jawaban', body:
        p('Tulis dari satu orang kepada satu orang. Sebutkan siapa kamu, katakan apa yang sedang dipertimbangkan, lalu tanyakan untuk apa mereka memakainya.') +
        quote('“Selamat pagi, Pak. Saya [nama], yang membuat aplikasi catatan panen. Saya sedang mempertimbangkan untuk menutupnya. Boleh tahu, Bapak masih memakainya untuk apa?”') +
        p('Kata mempertimbangkan harus jujur. Kalau keputusannya sudah bulat, katakan sudah bulat dan tanyakan apa yang perlu diselamatkan. Orang bisa merasakan ketika pendapatnya hanya diminta sebagai hiasan.',
          'Pilih saluran yang memang mereka baca. Untuk petani yang jarang membuka surel, telepon sore hari atau titip pesan lewat ketua kelompok lebih masuk akal.') },
      { id: 'susut', title: 'Sebelas menyusut menjadi tiga kebutuhan', body:
        p('Jawaban datang dengan bentuk yang berbeda-beda. Jangan menghitung suara setuju dan tidak setuju. Kelompokkan menurut hal yang ingin mereka lakukan.') +
        halve('Berapa yang benar-benar bergantung', 'Contoh. Setiap langkah menyingkirkan orang yang tidak akan kehilangan apa pun.',
          [11, 'Pengguna aktif di dasbor'], [10, 'Setelah HP uji di laci dikeluarkan'], [7, 'Setelah yang hanya tersentuh notifikasi lama'], [5, 'Yang mencatat setiap panen'], [2, 'Yang membuka catatan lama untuk pinjaman']) +
        p('Sekarang masalahnya punya bentuk. Lima orang butuh tempat mencatat berat dan harga. Dua orang butuh salinan catatan musim lalu yang bisa dicetak. Tiga orang tidak butuh apa-apa, dan mungkin senang kalau notifikasinya berhenti.') },
      { id: 'kecil', title: 'Yang dipertahankan lebih kecil daripada aplikasinya', body:
        p('Lihat kembali daftar itu. Tidak ada yang menyebut halaman berita, ruang diskusi, atau peta lahan yang dulu menghabiskan berbulan-bulan. Aplikasinya besar, sementara yang ingin dipertahankan orang hanya sepotong.') +
        fig('Dari aplikasi ke kebutuhan', 'Kebutuhan sekecil ini sering bisa dipindahkan ke alat yang sudah ada.',
          row(node('Aplikasi', '14 layar, 1 server'), arr('tanya'), node('Kebutuhan', 'Mencatat dan mencetak', true), arr('pindah'), node('Pengganti', 'Buku kas atau lembar kerja'))) +
        p('Penemuan ini mengubah pilihanmu. Sebelum bertanya, pilihannya hanya dua: terus menyala atau mati. Setelah bertanya, muncul jalan ketiga, yaitu membawa keluar potongan yang penting. Kelompok yang berisi lima orang bahkan bisa dibantu dalam satu kali pertemuan.') },
      { id: 'dengar', title: 'Mendengar yang tidak diucapkan', body:
        p('Beberapa jawaban butuh pertanyaan susulan. “Jangan ditutup, Pak” belum memberi tahu apa yang akan hilang. Lanjutkan dengan, “Terakhir kali dibuka, Bapak sedang mencari apa?”',
          'Orang yang tidak menjawab juga perlu diperhatikan. Diam bisa berarti tidak peduli, bisa berarti pesannya tidak sampai. Coba sekali lagi lewat jalur lain, dan catat hasilnya. Untuk kelompok sekecil ini, “tidak terhubungi” sebaiknya ditulis dengan nama, supaya kamu tahu siapa yang mungkin terkejut nanti.') +
        ul('Tanyakan kejadian terakhir, supaya jawabannya konkret.',
          'Tanyakan apa yang akan mereka lakukan kalau aplikasinya tidak ada besok pagi.',
          'Jangan langsung menawarkan pengganti sebelum kebutuhannya jelas.') },
      { id: 'batas', title: 'Kalau jawabannya mempersulit', body:
        p('Bertanya punya risiko. Kamu bisa menemukan bahwa seseorang bergantung penuh, dan pengganti yang layak tidak ada. Misalnya seorang petani yang hanya bisa memakai aplikasimu karena tulisannya besar dan bisa dibacakan. Temuan itu merepotkan, dan justru karena itulah lebih baik kamu mengetahuinya sebelum menekan tombol.',
          'Cara ini juga tidak bisa dipakai apa adanya untuk ribuan orang. Dengan jumlah sebanyak itu, ajak bicara sebagian dan lengkapi dengan data pemakaian.',
          'Untuk sebelas orang, tidak ada alasan menundanya. Kirim pesan pertama kepada orang yang namanya paling kamu kenal, lalu lanjutkan ke bawah.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w38-20-notifikasi-dari-dalam-laci',
    title: 'Pengguna Pertama yang Menjawab Ada di Dalam Laci',
    excerpt: 'Kamu baru mengirim pesan kepada pengguna terakhir, dan sebuah HP uji berbunyi di dekatmu. Apa artinya, dan bagaimana membaca balasan yang datang berikutnya.',
    tags: ['Pengguna', 'Percakapan'],
    lead: 'Pesannya sudah terkirim ke sebelas orang. Kamu menaruh HP, menarik napas, lalu mendengar bunyi notifikasi pelan dari laci meja.',
    sections: [
      { id: 'laci', title: 'Sebelas menjadi sepuluh', body:
        p('Di dalam laci ada HP lama dengan layar retak. Dulu kamu memakainya untuk mencoba aplikasi latihan paduan suara: rekaman tiap suara, lirik, dan jadwal. HP itu terus terhubung ke pengisi daya dan setia membuka aplikasinya setiap kali ada pembaruan. Menurut dasbor, ia salah satu anggota paling rajin.',
          'Kamu tertawa sendiri, lalu agak malu. Selama berbulan-bulan kamu menghitung dirimu sebagai pengguna. Coret satu. Tinggal sepuluh, dan mereka manusia sungguhan yang sebentar lagi akan membaca pesanmu.') },
      { id: 'tunggu', title: 'Jam-jam menunggu yang tidak enak', body:
        p('Setelah pesan seperti ini terkirim, pikiranmu biasanya berlari ke dua arah. Kamu takut semua orang marah. Kamu juga takut tidak ada yang peduli. Keduanya jarang terjadi. Yang lebih umum adalah campuran jawaban pendek, diam, dan satu pesan yang panjang sekali.') +
        story('Bentuk balasan yang sering muncul', 'Contoh urutan dalam satu hari. Pesan panjang biasanya datang belakangan, karena orangnya perlu waktu untuk menulis.',
          { at: '1 menit', title: 'HP uji', text: 'Berbunyi di laci.', tag: 'bukan pengguna' },
          { at: '20 menit', title: 'Jempol', text: '“Oh iya, masih ada ya? Silakan ditutup saja.”' },
          { at: '2 jam', title: 'Pertanyaan', text: '“Rekamannya ikut hilang?”', mood: 'down' },
          { at: 'Sore', title: 'Pesan panjang', text: 'Tiga paragraf dari seseorang yang memakainya tiap pekan.', tag: 'baca pelan-pelan', mood: 'up' }) },
      { id: 'panjang', title: 'Membaca pesan yang panjang sekali', body:
        p('Pesan panjang itu datang dari seorang anggota alto. Ia bercerita bahwa ia dan tiga temannya berlatih setiap Kamis malam memakai rekaman di aplikasi. Penglihatannya menurun, sehingga ia menghafal lewat suara. Ia juga bercerita tentang dirigen lama, konser yang batal, dan cucunya.',
          'Godaannya adalah melompat ke bagian yang meminta sesuatu. Baca dulu seluruhnya. Di sela cerita itulah tersembunyi keterangan yang tidak akan muncul di formulir: berapa orang, hari apa, dan mengapa cara lain tidak cocok untuk mereka.',
          'Balas pada hari yang sama, walaupun singkat. Orang yang menulis tiga paragraf sedang menunggu tanda bahwa tulisannya dibaca.') +
        chat('Balasan hari itu juga', 'Belum ada janji. Yang ada hanya bukti bahwa ceritanya sampai.',
          { who: 'Kamu', text: 'Terima kasih sudah bercerita, Bu. Saya baca sampai habis.', me: true },
          { who: 'Kamu', text: 'Yang paling penting rekaman suara alto untuk Kamis malam, betul? Ada berapa lagu yang masih dipakai?', me: true },
          { who: 'Anggota alto', text: 'Betul. Delapan lagu saja.' }) },
      { id: 'sepuluh', title: 'Yang dikerjakan di sela menunggu', body:
        p('Pakai waktu ini untuk pekerjaan kecil yang pasti berguna.') +
        ol(b('Buat tabel sederhana.') + ' Nama, tanggal dihubungi, jawaban, kebutuhan. Sepuluh baris.',
          b('Matikan notifikasi otomatis') + ' yang hanya mengingatkan orang untuk membuka aplikasi tanpa isi baru.',
          b('Keluarkan HP uji dari hitungan,') + ' dan periksa apakah ada saudaranya di laci lain.',
          b('Catat pertanyaan yang muncul lebih dari sekali.') + ' “Rekamannya ikut hilang?” akan ditanyakan lagi, jadi siapkan jawabannya.') },
      { id: 'jangan', title: 'Tiga jawaban yang sebaiknya ditahan', body:
        table(['Dorongan', 'Akibatnya'],
          ['“Tenang, tidak jadi ditutup”', 'Kamu berjanji karena terharu, tanpa menghitung'],
          ['“Pakai aplikasi lain saja”', 'Terdengar seperti mengusir, dan belum tentu cocok'],
          ['“Nanti saya buatkan fitur baru”', 'Pekerjaan bertambah untuk hal yang belum jelas']) +
        p('Ketiganya lahir dari niat baik. Tahan sampai semua jawaban terkumpul. Cukup katakan kapan kamu akan memberi kabar lagi, misalnya hari Senin, lalu tepati.') },
      { id: 'malam', title: 'Pada akhir hari', body:
        p('Mungkin enam orang sudah menjawab. Kamu tahu bahwa delapan rekaman lagu lebih penting daripada seluruh menu yang lain. Kamu juga tahu bahwa satu anggota paling rajinmu adalah sebuah HP retak.',
          'Yang belum menjawab, hubungi lagi besok atau lusa lewat jalur lain. Seorang anggota paduan suara mungkin lebih mudah ditemui sebelum latihan daripada lewat pesan. Jangan menganggap diam sebagai persetujuan sampai kamu mencoba dua kali.',
          'Sebelum tidur, cabut HP itu dari pengisi dayanya. Mulai besok, angka di dasbor akan sedikit lebih kecil dan jauh lebih benar.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w38-21-di-balik-jangan-ditutup',
    title: 'Di Balik “Jangan Ditutup” Ada Sesuatu yang Lebih Kecil',
    excerpt: 'Saat pengguna meminta aplikasi dipertahankan, yang mereka lindungi biasanya satu daftar atau satu kebiasaan. Cara menemukan bentuk kebutuhan yang sebenarnya.',
    tags: ['Kebutuhan', 'Pengguna'],
    lead: 'Warung kopi di ujung jalan akan tutup, dan para pelanggannya protes. Setelah ditanya satu per satu, ternyata yang mereka cari adalah meja panjang dekat colokan, tempat mereka duduk bersama setiap Jumat.',
    sections: [
      { id: 'meja', title: 'Orang menyebut wadahnya', body:
        p('Tidak ada pelanggan yang berkata, “Tolong pertahankan mejanya.” Mereka berkata, “Jangan tutup warungnya.” Itu wajar. Dalam ingatan mereka, meja, kopi, dan teman-teman menyatu dalam satu nama. Ketika nama itu terancam, mereka membela seluruhnya.',
          'Pengguna aplikasi berbicara dengan cara yang sama. Mereka menyebut aplikasimu karena itulah kata yang tersedia. Tugasmu adalah membantu menemukan bagian yang benar-benar mereka pegang.') },
      { id: 'jenis', title: 'Empat hal yang biasanya dilindungi', body:
        hub('Isi di balik kalimat itu', 'Satu orang bisa memegang lebih dari satu. Masing-masing punya cara diselamatkan yang berbeda.', '“Jangan ditutup”', 'kalimat yang terdengar',
          ['Daftar', 'Kontak pemasok, resep, rute'], ['Riwayat', 'Catatan lama yang tidak ada di tempat lain'], ['Kebiasaan', 'Ritual tiap Senin pagi'], ['Hubungan', 'Orang yang hanya bertemu di sana']) +
        p('Daftar dan riwayat adalah data, dan data bisa dibawa keluar sebagai berkas. Kebiasaan lebih sulit, sebab orang harus belajar melakukan hal yang sama di tempat baru. Hubungan paling halus. Yang dibutuhkan mungkin sebuah grup dan seseorang yang mau mengumpulkan orang-orangnya.') },
      { id: 'contoh', title: 'Contoh dari meja kasir', body:
        p('Ambil aplikasi kasir kecil yang tinggal dipakai beberapa warung. Seorang pemilik warung berkeras agar aplikasinya tetap hidup. Kalau kamu berhenti di sana, kesimpulannya adalah merawat seluruh sistem kasir: stok, laporan, cetak struk, diskon.') +
        chat('Bertanya sampai bentuknya terlihat', 'Tiga pertanyaan pendek, semuanya tentang kejadian nyata.',
          { who: 'Pemilik warung', text: 'Jangan ditutup, saya butuh sekali.' },
          { who: 'Kamu', text: 'Kemarin dipakai untuk apa, Bu?', me: true },
          { who: 'Pemilik warung', text: 'Lihat utang pelanggan.' },
          { who: 'Kamu', text: 'Kalau jualannya sendiri dicatat di sana juga?', me: true },
          { who: 'Pemilik warung', text: 'Oh, itu di buku. Yang di HP cuma utang, soalnya sering lupa siapa.' }) +
        p('Yang ia butuhkan adalah daftar utang yang selalu ada di saku. Banyak alat sederhana bisa melakukan itu. Kamu baru saja mengganti pertanyaan “bagaimana mempertahankan aplikasi kasir?” dengan “bagaimana memindahkan satu daftar?”') },
      { id: 'alasan', title: 'Mengapa selisihnya begitu besar', body:
        p('Aplikasi dibuat untuk banyak orang sekaligus. Setiap kelompok membawa kebutuhannya, dan fitur bertambah untuk melayani semuanya. Ketika sebagian besar orang pergi, fitur mereka tetap tinggal. Yang bertahan hanya memakai satu sudut, sedangkan kamu merawat seluruh gedung.',
          'Dari sini terlihat sebuah aturan praktis: makin sepi sebuah aplikasi, makin besar kemungkinan bagian yang masih berguna sangat kecil dibandingkan ukurannya.') +
        vs('Ketika bentuknya sudah jelas', 'Mempertahankan aplikasi', 'Memindahkan kebutuhannya',
          ['Seluruh fitur', 'Satu daftar utang'],
          ['Server terus menyala', 'Satu berkas atau alat lain'],
          ['Kerja tanpa akhir', 'Selesai dalam satu sore'],
          ['Kamu tetap terikat', 'Mereka tidak bergantung padamu']) },
      { id: 'cara', title: 'Bertanya sampai konkret', body:
        p('Kamu tahu pertanyaannya sudah cukup ketika jawabannya bisa dihitung atau ditunjuk. “Saya suka aplikasinya” belum. “Dua belas nama pelanggan beserta jumlah utangnya” sudah.') +
        ul('“Terakhir kali dibuka, apa yang dicari?”',
          '“Kalau besok hanya boleh menyelamatkan satu hal, apa itu?”',
          '“Setelah mendapatkannya, dipakai untuk apa?”') +
        p('Ucapkan kembali dengan kata-katamu sendiri, lalu tunggu koreksinya. Koreksi adalah bagian paling berharga. “Iya, tapi juga tanggalnya, supaya saya tahu sudah berapa lama” menambahkan satu kolom yang akan sangat dirindukan kalau terlewat.') },
      { id: 'batas', title: 'Saat keseluruhannya memang dibutuhkan', body:
        p('Prinsip ini jangan dipakai untuk mengecilkan orang. Ada pengguna yang benar-benar memakai hampir semuanya, setiap hari, dan memecahnya menjadi empat alat berbeda akan menyiksa. Kalau tiga pertanyaan tadi menghasilkan sepuluh jawaban penting, percayalah pada jawabannya.',
          'Hati-hati juga dengan sesuatu yang tidak bisa dipindahkan dengan berkas. Rasa aman karena tahu ada orang yang menjawab, misalnya. Pemilik warung mungkin memilih aplikasimu karena kamu membalas pesannya. Sebutkan hal itu dengan jujur, dan cari tahu siapa yang akan ia tanyai setelah kamu tidak lagi merawatnya.',
          'Kebutuhan yang kecil tetap layak diperlakukan dengan sungguh-sungguh. Kecil berarti bisa diselamatkan seluruhnya.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w38-22-mitos-umumkan-saja-di-aplikasi',
    title: 'Mitos: “Cuma Sebelas Orang, Umumkan Saja di Aplikasi”',
    excerpt: 'Pengumuman terasa efisien dan adil, tetapi untuk segelintir orang ia menghilangkan hal terpenting: jawaban. Kapan cukup spanduk, kapan harus menyapa langsung.',
    tags: ['Komunikasi', 'Pengguna'],
    lead: 'Menulis satu pengumuman butuh lima menit. Menyapa sebelas orang butuh satu sore. Perhitungan itu benar, dan tetap menghasilkan keputusan yang keliru.',
    sections: [
      { id: 'terasa', title: 'Mengapa pengumuman terasa cukup', body:
        p('Kita belajar dari aplikasi besar. Mereka memasang spanduk di bagian atas layar, mengirim surel massal, lalu melanjutkan pekerjaan. Cara itu tampak profesional, dan menirunya terasa sebagai pilihan yang dewasa.',
          'Ada alasan yang lebih dalam. Spanduk tidak bisa membalas. Kamu tidak perlu mendengar kekecewaan, tidak perlu menjelaskan, tidak perlu merasa bersalah pada satu nama tertentu. Kata efisien kadang menjadi selimut untuk rasa sungkan.') },
      { id: 'terbalik', title: 'Logikanya sebenarnya terbalik', body:
        p('Pengumuman umum diciptakan sebagai jalan keluar ketika orangnya terlalu banyak untuk disapa. Jadi makin sedikit penggunanya, makin lemah alasan untuk memakainya. Bayangkan perpustakaan desa yang akan menghentikan aplikasi peminjamannya. Peminjam aktifnya sebelas, dan petugas mengenal separuhnya. Menempel kertas di pintu untuk sebelas orang yang bisa ditelepon terasa agak dingin.') +
        dots('Apa yang didapat dari tiap cara', 'Penilaian kasar untuk kelompok kecil. Untuk ribuan orang, urutannya akan berbeda.',
          ['Spanduk di aplikasi', 1, 'Hanya terlihat kalau dibuka, dan mudah ditutup.'],
          ['Surel massal', 2, 'Sampai ke kotak masuk, sering tanpa dibaca.'],
          ['Pesan pribadi', 4, 'Dibaca, dan sering dibalas.'],
          ['Telepon atau bertemu', 5, 'Membuka hal yang tidak terpikir untuk ditulis.']) },
      { id: 'harga', title: 'Yang hilang tanpa kamu sadari', body:
        p('Setelah pengumuman dipasang, keadaan biasanya hening. Kamu membacanya sebagai tanda bahwa semua orang setuju. Hening bisa juga berarti tiga hal lain: spanduknya tidak terbaca, kalimatnya tidak dipahami, atau orangnya tidak tahu bahwa ia boleh keberatan.',
          'Di perpustakaan tadi, seorang guru TK meminjam dua puluh buku bergambar setiap awal bulan lewat aplikasi, karena jam buka perpustakaan bertabrakan dengan jam mengajarnya. Ia melihat spanduk, mengira hanya tampilannya yang akan berganti, lalu menutupnya. Kejutannya datang di awal bulan berikutnya, di depan dua puluh anak.') +
        vs('Dua arah informasi', 'Pengumuman', 'Percakapan',
          ['Mereka tahu rencanamu', 'Kamu tahu keadaan mereka'],
          ['Hening dianggap setuju', 'Diam bisa ditanyakan'],
          ['Satu kalimat untuk semua', 'Penjelasan sesuai orangnya'],
          ['Masalah muncul setelah tutup', 'Masalah muncul sebelum tutup']) },
      { id: 'sore', title: 'Sebelas orang dalam satu sore', body:
        p('Pekerjaan ini lebih ringan daripada bayangannya. Siapkan satu pesan dasar, lalu ubah satu kalimat untuk tiap orang. “Saya lihat Ibu rutin meminjam buku bergambar tiap awal bulan” membuktikan bahwa pesannya memang untuk dia.') +
        ol('Urutkan dari orang yang paling sering memakai.',
          'Kirim pesan, lalu tulis tanggalnya di samping nama.',
          'Telepon mereka yang tidak terbiasa membaca pesan.',
          'Dua hari kemudian, hubungi lagi yang belum menjawab.',
          'Setelah semua tersapa, barulah pasang pengumuman untuk umum.') +
        p('Perhatikan bahwa pemberitahuan pribadi dikirim lebih dulu. Orang yang paling terdampak sebaiknya tidak mengetahui kabar ini dari spanduk.',
          'Pakailah kontak hanya untuk urusan ini. Data pemakaian boleh membantumu menyapa dengan tepat, tetapi jangan membuat orang merasa diawasi. Sebutkan kebiasaan yang memang wajar kamu ketahui sebagai pengelola, dan tinggalkan rincian seperti jam berapa mereka biasa membuka aplikasi.') },
      { id: 'benar', title: 'Kapan pengumuman memang tepat', body:
        p('Pengumuman tetap dibutuhkan, dan dalam beberapa keadaan ia satu-satunya jalan.') +
        ul(b('Orangnya terlalu banyak.') + ' Untuk ribuan orang, umumkan secara luas dan sapa langsung mereka yang paling sering memakai.',
          b('Kamu tidak punya kontaknya.') + ' Aplikasi tanpa akun hanya bisa berbicara lewat layarnya sendiri. Sertakan cara menghubungimu.',
          b('Ada orang lama yang mungkin kembali.') + ' Mereka tidak aktif, tetapi datanya masih ada di tempatmu. Surel kepada mereka tetap wajar dan perlu.',
          b('Kewajiban resmi.') + ' Beberapa layanan harus memberi tahu secara tertulis dengan tenggang waktu tertentu.') +
        p('Jadi keduanya saling melengkapi. Pengumuman memastikan semua orang punya kesempatan tahu. Percakapan memastikan kamu tahu apa yang akan terjadi pada mereka.') },
      { id: 'ganti', title: 'Aturan yang lebih berguna', body:
        quote('“Kalau semua namanya muat di satu halaman, sapa satu per satu.”') +
        p('Aturan ini berlaku di luar urusan menutup aplikasi. Mengubah jadwal pelatihan untuk delapan orang, memindahkan arisan, atau menghapus laporan yang dibaca lima manajer, semuanya lebih baik dimulai dengan sapaan.',
          'Satu sore terasa mahal hanya kalau dibandingkan dengan lima menit. Bandingkan dengan guru TK yang kebingungan di depan kelasnya, dan sore itu menjadi murah.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w38-23-pesan-untuk-pengguna-terakhir',
    title: 'Pesan untuk Pengguna Terakhir, Siap Disalin',
    excerpt: 'Template pesan dengan tiga pertanyaan, cara mengirimnya, dan cara mengelompokkan balasan. Dikerjakan pada contoh aplikasi catatan tumbuh kembang anak.',
    tags: ['Praktik', 'Komunikasi'],
    lead: 'Bagian tersulit adalah kalimat pertama. Berikut kalimat pertama yang bisa kamu pinjam, lengkap dengan apa yang dilakukan setelah balasannya mulai berdatangan.',
    sections: [
      { id: 'pesan', title: 'Pesannya', body:
        anatomy('Satu pesan, empat tugas', 'Sesuaikan sapaan dan ganti isi dalam kurung siku.',
          ['Saya [nama], yang merawat aplikasi ini.', 'Orang sungguhan yang menulis, dan bisa dibalas.'],
          ['Saya sedang mempertimbangkan untuk menutupnya, dan belum ada tanggalnya.', 'Jujur soal keadaan, tanpa membuat panik.'],
          ['Boleh saya tahu tiga hal? Anda memakainya untuk apa, seberapa sering, dan apa yang paling ingin Anda simpan?', 'Pertanyaan yang bisa dijawab sambil berdiri.'],
          ['Balas di sini saja, saya baca semuanya.', 'Menghapus rasa sungkan untuk menulis panjang.']) +
        p('Bagian kedua hanya boleh dipakai kalau benar. Kalau tanggalnya sudah ditentukan, tulis tanggalnya dan ubah pertanyaannya menjadi apa yang perlu diselamatkan sebelum hari itu.') },
      { id: 'tiga', title: 'Mengapa tiga pertanyaan itu', body:
        table(['Pertanyaan', 'Yang kamu cari'],
          ['Untuk apa?', 'Kebutuhan di balik pemakaian'],
          ['Seberapa sering?', 'Tingkat ketergantungan'],
          ['Apa yang paling ingin disimpan?', 'Bentuk yang harus dipindahkan']) +
        p('Tidak ada pertanyaan “setujukah Anda kalau ditutup?” Pertanyaan itu mengubah percakapan menjadi pemungutan suara, dan orang yang tidak pernah membukanya pun akan memilih tidak. Tidak ada juga formulir. Formulir menghasilkan data yang rapi dan cerita yang tipis, sementara untuk belasan orang kamu lebih butuh cerita.') },
      { id: 'kirim', title: 'Contoh: aplikasi tumbuh kembang anak', body:
        p('Misalkan kamu merawat aplikasi untuk mencatat berat dan tinggi balita, dibuat bersama sebuah posyandu. Pemakai aktifnya tinggal dua belas ibu. Pesan dikirim pada hari kerja, sekitar pukul sepuluh, lewat aplikasi pesan yang biasa mereka pakai.') +
        quote('“Assalamualaikum, Bu. Saya [nama], yang merawat aplikasi catatan tumbuh kembang. Saya sedang mempertimbangkan untuk menutupnya, dan belum ada tanggalnya. Boleh saya tahu tiga hal? Ibu memakainya untuk apa, seberapa sering, dan apa yang paling ingin Ibu simpan? Balas di sini saja, saya baca semuanya.”') +
        p('Kirim satu per satu. Jangan membuat grup berisi semua penerima, karena itu membagikan nomor mereka satu sama lain, dan jawaban orang pertama akan memengaruhi yang lain.',
          'Sapaannya mengikuti kebiasaan setempat. Yang penting, pilih sapaan yang memang akan kamu ucapkan kalau bertemu orangnya. Terlalu resmi membuat orang menjawab dengan sopan dan pendek, terlalu akrab membuat orang mengira nomormu disalahgunakan.') },
      { id: 'kelompok', title: 'Mengelompokkan balasan', body:
        p('Setelah beberapa hari, salin jawabannya ke tabel dan abaikan dulu nada setuju atau tidak setujunya. Cari kesamaan pada hal yang ingin mereka lakukan. Hasil contoh:') +
        table(['Kebutuhan', 'Jumlah', 'Bentuk yang harus dibawa'],
          ['Menunjukkan riwayat ke bidan', '5 ibu', 'Tabel berat dan tinggi, bisa dicetak'],
          ['Mengingat jadwal imunisasi', '3 ibu', 'Pengingat di kalender HP'],
          ['Menyimpan foto tiap bulan', '2 ibu', 'Berkas foto dengan tanggal'],
          ['Tidak membutuhkan apa pun', '2 ibu', 'Tidak ada']) +
        p('Dua belas orang berubah menjadi tiga pekerjaan yang jelas. Beri nama kelompok dengan kata kerja mereka, seperti menunjukkan dan mengingat. Nama fitur seperti “pengguna grafik” akan menggiringmu untuk membangun ulang grafik yang sama.') },
      { id: 'susul', title: 'Kalau jawabannya kabur atau tidak ada', body:
        fig('Langkah susulan', 'Cukup dua kali mencoba, lewat dua jalur berbeda.',
          row(ask('Jawabannya kabur?'), arr('tanya'), node('Kejadian terakhir', '“Terakhir dibuka, sedang mencari apa, Bu?”')),
          row(ask('Tidak ada jawaban?'), arr('dua hari'), node('Jalur lain', 'Telepon, atau titip kader posyandu', true)),
          row(ask('Tetap tidak ada?'), arr('catat'), node('Tulis namanya', 'Ia masuk daftar yang diberi kabar lagi nanti'))) +
        p('Setelah semuanya terkumpul, kirim kabar balik. Ceritakan apa yang kamu pelajari dan kapan keputusannya diambil. Orang yang sudah meluangkan waktu bercerita berhak tahu bahwa ceritanya dipakai.',
          'Kabar itu juga menjadi kesempatan terakhir untuk koreksi. Seorang ibu mungkin membalas, “Imunisasinya juga perlu dibawa, saya lupa bilang.”') },
      { id: 'cek', title: 'Sebelum menekan kirim', body:
        checks('Pesan siap kalau',
          'Namamu tertulis, dan nomornya benar-benar kamu pegang.',
          'Kalimat tentang rencana penutupan sesuai kenyataan.',
          'Hanya ada tiga pertanyaan, dan ketiganya tentang mereka.',
          'Penerima tidak bisa melihat nomor penerima lain.',
          'Kamu punya tabel untuk mencatat jawaban, dan waktu untuk membalasnya.') +
        p('Untuk data kesehatan anak, satu tambahan: jangan menyebut isi catatannya di dalam pesan. HP sering dipinjam orang serumah. Cukup sebutkan nama aplikasinya, dan biarkan pemiliknya yang membuka pembicaraan lebih jauh.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w38-24-satu-orang-yang-tetap-bertahan',
    title: 'Mengingat Satu Orang yang Tetap Memakai Buatanmu',
    excerpt: 'Renungan terpandu tentang pengguna paling setia: untuk apa ia bertahan, cara pakainya yang tidak kamu rancang, dan apa yang seharusnya berubah karenanya.',
    tags: ['Refleksi diri', 'Pengguna'],
    lead: 'Ada yang memakai aplikasi daftar tugasmu untuk mencatat nama kucing liar di kompleksnya. Ada yang membuka kalkulator buatanmu setiap malam hanya karena bunyi tombolnya. Orang seperti ini jarang muncul di laporan.',
    sections: [
      { id: 'siapa', title: 'Siapa orangnya?', body:
        p('Pikirkan satu buatanmu yang umurnya lebih dari setahun, lalu cari orang yang paling lama bertahan. Kalau namanya langsung muncul, tulis. Kalau tidak, buka data pemakaian dan lihat siapa yang masih datang setelah yang lain berhenti.',
          'Kalau kamu benar-benar tidak tahu, catat itu sebagai jawaban pertama. Artinya hubungan dengan penggunamu selama ini berlangsung lewat angka. Tidak ada yang salah dengan angka, hanya saja angka tidak akan pernah bercerita tentang kucing.') },
      { id: 'cara', title: 'Bagaimana ia memakainya, dan apakah itu rencanamu?', body:
        p('Tulis dua kolom: apa yang kamu rancang, dan apa yang ia lakukan. Semakin jauh jaraknya, semakin menarik ceritanya.') +
        vs('Rancangan bertemu kehidupan', 'Yang kamu rancang', 'Yang ia lakukan',
          ['Daftar tugas kerja', 'Daftar kucing dan jadwal makannya'],
          ['Pengingat rapat', 'Pengingat minum obat ibunya'],
          ['Ruang diskusi kelas', 'Buku harian yang dibaca sendiri'],
          ['Peta cabang toko', 'Peta masjid yang ramah kursi roda']) +
        p('Cara pakai yang tidak direncanakan biasanya menunjuk pada kebutuhan yang belum dilayani siapa pun. Orang tidak repot-repot membengkokkan sebuah alat kalau ada alat lain yang lurus.') },
      { id: 'mengapa', title: 'Apa alasannya bertahan?', body:
        table(['Alasan yang mungkin', 'Artinya untukmu'],
          ['Sudah terbiasa', 'Pindah butuh bantuan, walaupun ada yang lebih bagus'],
          ['Datanya terkumpul di sana', 'Kunci utamanya adalah cara membawa data keluar'],
          ['Tidak ada yang cocok', 'Kamu melayani sesuatu yang langka'],
          ['Tidak tahu ada pilihan lain', 'Memberi tahu saja sudah menolong'],
          ['Karena kamu yang membuatnya', 'Hubungannya dengan orang, jaga dengan jujur']) +
        p('Jangan berhenti pada tebakan pertama. Kita senang menebak “karena aplikasinya bagus”, dan mungkin memang benar. Tebakan itu juga yang paling enak didengar, jadi beri ujian tambahan: apa yang akan ia lakukan kalau besok aplikasinya hilang?') },
      { id: 'bicara', title: 'Pernahkah kalian berbicara?', body:
        ul(b('Pernah, dan kamu belajar sesuatu.') + ' Tulis satu keputusan yang berubah setelahnya. Kalau tidak ada, ceritanya menyenangkan tetapi belum bekerja.',
          b('Pernah, tetapi hanya soal gangguan.') + ' Umum sekali. Kamu mengenal masalahnya dan belum mengenal harinya.',
          b('Belum, karena takut.') + ' Takut ia meminta banyak hal, atau takut mendengar kekecewaan. Pengguna setia biasanya lebih sabar daripada bayanganmu.',
          b('Belum, karena tidak terpikir.') + ' Kabar baik, kamu baru saja memikirkannya.') +
        chat('Pembuka yang tidak canggung', 'Tidak perlu survei. Rasa ingin tahu yang jujur sudah cukup.',
          { who: 'Kamu', text: 'Halo, saya yang membuat aplikasi daftar ini. Saya lihat Anda termasuk yang paling lama memakainya. Boleh cerita, dipakai untuk apa?', me: true },
          { who: 'Pengguna', text: 'Wah. Jangan ketawa ya. Buat nyatet kucing.' }) },
      { id: 'ubah', title: 'Apa yang seharusnya berubah?', body:
        p('Mengetahui cerita satu orang tidak berarti seluruh aplikasi harus berputar mengelilinginya. Pertanyaan yang lebih tepat: keputusan mana yang akan kamu ambil dengan cara berbeda?',
          'Mungkin kamu akan mengingatkannya lebih awal sebelum mengubah tampilan. Mungkin kamu menyediakan unduhan daftar, supaya nama-nama kucing itu tidak tersandera. Mungkin kamu menunda penutupan sampai ia punya pengganti. Atau keputusanmu tetap sama, dan kini kamu tahu kepada siapa kabarnya harus disampaikan dengan hati-hati.',
          'Ada kemungkinan lain yang patut dijaga. Cerita yang menyentuh bisa membuatmu merawat sesuatu selama bertahun-tahun karena tidak tega. Kasih sayang boleh menentukan caramu memperlakukan orangnya. Anggaran waktumu tetap perlu dihitung.') },
      { id: 'langkah', title: 'Satu pesan', body:
        story('Langkah yang muat dalam seperempat jam', 'Berhenti setelah pesannya terkirim. Balasannya datang dengan waktunya sendiri.',
          { at: 'Menit 1', title: 'Pilih orangnya', text: 'Satu nama, yang paling lama bertahan.' },
          { at: 'Menit 5', title: 'Tulis tebakanmu', text: 'Menurutmu ia memakainya untuk apa?' },
          { at: 'Menit 10', title: 'Kirim', text: 'Satu pertanyaan, tanpa menjanjikan fitur.', mood: 'up' }) +
        p('Simpan tebakanmu. Setelah jawabannya datang, bandingkan keduanya. Jarak antara tebakan dan jawaban memberi tahu seberapa jauh pengetahuanmu tentang orang yang kamu layani.',
          'Kalau ia tidak membalas, tidak apa-apa. Tidak semua orang ingin mengobrol dengan pembuat alatnya, dan memakai sesuatu dengan tenang juga bentuk penghargaan.') },
    ],
  },
];
