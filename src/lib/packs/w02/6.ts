import { p, ul, ol, b, quote, table, vs, checks, story, chat, fig, row, node, arr, loop, hub, halve, quad, receipt, range, cycle, screens } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w02-31-menggambar-alur-sebelum-kode',
    title: 'Empat Kotak dan Panah Pulang: Menggambar Sebelum Menulis Kode',
    excerpt: 'Gambar sederhana dengan satu pertanyaan di tiap panah bisa menunjukkan tempat aplikasi akan membingungkan orang, sebelum ada satu baris kode pun.',
    tags: ['Perancangan', 'Alur sistem'],
    lead: 'Kode memaksamu memikirkan satu baris pada satu waktu. Selembar kertas memperlihatkan seluruh perjalanan sekaligus, termasuk bagian yang belum kamu pikirkan.',
    sections: [
      { id: 'tagihan', title: 'Tombol Bayar Tagihan Air', body:
        p('Kamu akan membuat tombol untuk membayar tagihan air. Di kepalamu alurnya sudah jelas: pelanggan menekan, uang terpotong, tagihan lunas. Tanganmu sudah gatal membuka editor.',
          'Tahan lima menit. Ambil kertas, gambar empat kotak, dan beri nama: layar, jaringan, server, basis data. Tarik panah dari kiri ke kanan. Sampai di sini gambarnya persis seperti yang ada di kepalamu.',
          'Sekarang tarik panah kembali, dari basis data sampai ke layar. Panah inilah yang biasanya tidak ikut terbayang. Kita mengingat perintahnya berangkat, lalu melompat ke “lunas”, seolah kabarnya pasti tiba.') +
        fig('Gambar minimum untuk satu tombol', 'Dua baris, dan baris kedua sama pentingnya dengan yang pertama.',
          row(node('Layar', 'Bayar ditekan'), arr('pergi'), node('Jaringan', 'bisa putus'), arr('pergi'), node('Server', 'periksa'), arr('tulis'), node('Basis data', 'lunas')),
          loop('Pulang lewat jalan yang sama: basis data, server, jaringan, layar')) },
      { id: 'pertanyaan', title: 'Satu pertanyaan untuk setiap panah', body:
        p('Kotak dan panah saja belum menghasilkan apa-apa. Nilainya datang dari pertanyaan yang kamu tulis di atas setiap panah:') +
        quote('Kalau putus di sini, apa yang dilihat pengguna, dan apa yang sudah berubah di data?') +
        p('Pertanyaan itu sengaja berisi dua bagian. Bagian pertama mewakili orang yang memegang ponsel. Bagian kedua mewakili catatan yang akan bertahan setelah ponselnya dimatikan. Masalah lahir ketika keduanya tidak cocok.') +
        table(['Putus di', 'Yang dilihat', 'Data'],
          ['Layar ke server', 'Menunggu', 'Belum berubah'],
          ['Saat server memeriksa', 'Menunggu', 'Belum berubah'],
          ['Setelah data ditulis', 'Menunggu', 'Tagihan sudah lunas'],
          ['Server ke layar', 'Menunggu', 'Tagihan sudah lunas']) +
        p('Lihat kolom tengahnya. Empat keadaan yang berbeda memberi tampilan yang sama persis. Pelanggan di dua baris terakhir akan menekan lagi, dan kali ini ada uang yang dipertaruhkan.') },
      { id: 'temuan', title: 'Dari gambar menjadi daftar kerja', body:
        p('Baris yang berbunyi “tidak terlihat apa-apa, tetapi data sudah berubah” adalah temuan utamamu. Lingkari. Setiap lingkaran membutuhkan dua keputusan: apa yang akan dikatakan layar, dan bagaimana server memperlakukan permintaan yang diulang.',
          'Untuk tagihan air, keputusannya bisa sesederhana ini. Layar berkata, “Belum ada kepastian, periksa status tagihan dulu.” Server menolak pembayaran untuk tagihan yang sudah lunas dan mengirimkan bukti yang lama.',
          'Kamu menemukan keduanya sebelum mengetik kode. Kalau ditemukan setelah rilis, percakapannya akan melibatkan pelanggan yang marah dan bagian keuangan yang harus mengembalikan uang.') },
      { id: 'bersama', title: 'Gambar juga menyatukan kepala', body:
        p('Ada manfaat kedua yang sering tidak disangka. Ketika kamu berkata “nanti dicek di server”, rekanmu mungkin membayangkan pemeriksaan yang berbeda. Kalimat bisa disetujui dua orang dengan dua arti. Gambar lebih sulit disalahpahami, karena seseorang bisa menunjuk satu panah dan bertanya, “Ini siapa yang mengerjakan?”',
          'Ajak orang yang tidak menulis kode juga. Petugas loket pembayaran akan langsung melihat kotak yang hilang, misalnya struk yang harus dicetak atau laporan yang harus cocok di akhir hari.') },
      { id: 'mana', title: 'Tombol mana yang pantas digambar', body:
        p('Tidak semuanya. Tombol yang hanya membuka halaman boleh ditekan sepuluh kali tanpa akibat. Menggambar semuanya akan membuatmu bosan, lalu berhenti menggambar justru pada saat yang penting.',
          'Pakai gambar untuk tombol yang ' + b('membuat, membayar, mengirim, atau menghapus.') + ' Tambahkan kotak kelima bila ada pihak luar, seperti layanan pembayaran atau pengirim SMS. Setiap pihak luar membawa sepasang panah baru yang juga bisa putus.',
          'Gambar ini juga tidak membuktikan bahwa kodemu benar. Ia hanya memastikan kamu menulis kode untuk keadaan yang tepat. Pengujian tetap diperlukan sesudahnya.') },
      { id: 'coba', title: 'Coba pada tombol yang sudah ada', body:
        p('Kamu tidak perlu menunggu fitur baru. Pilih satu tombol penting di aplikasimu, gambar perjalanannya, lalu tebak apa yang akan terjadi kalau jaringan dimatikan tepat setelah tombol ditekan.',
          'Kemudian lakukan sungguhan di lingkungan uji. Kalau tebakanmu cocok, kamu memahami tombol itu. Kalau berbeda, gambarmu baru saja menunjukkan bagian yang selama ini hanya kamu kira-kira.',
          'Tombol yang baik mengerjakan tugasnya sekaligus memberi tahu bahwa ia sedang bekerja. Keduanya lebih mudah dirancang ketika jalan pulangnya sudah terlihat di atas kertas.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w02-32-coretan-yang-tidak-dibuang',
    title: 'Bug-nya Sudah Beres. Jangan Buang Dulu Kertasnya',
    excerpt: 'Coretan yang membantumu memahami bug bisa dipakai untuk tombol berikutnya. Kenali momen setelah masalah selesai dan ubah coretan menjadi kebiasaan.',
    tags: ['Kebiasaan kerja', 'Perancangan'],
    lead: 'Ada kertas kusut di samping keyboard, penuh kotak miring dan panah yang dicoret. Bug-nya sudah selesai. Tanganmu sudah menuju tempat sampah.',
    sections: [
      { id: 'momen', title: 'Lega, lalu lupa', body:
        p('Kamu mengerjakan aplikasi untuk kurir. Setengah hari habis untuk memahami kenapa satu paket tercatat diterima dua kali. Kamu akhirnya paham setelah menggambar perjalanan permintaannya di kertas bekas. Perbaikannya sudah dirilis dan semuanya kembali hijau.',
          'Pada saat seperti ini dorongan terkuat adalah membersihkan meja. Kertas itu tampak seperti sisa pekerjaan, sama seperti gelas kopi di sebelahnya. Padahal di atasnya ada sesuatu yang belum tertulis di mana pun: cara berpikir yang akhirnya berhasil.',
          'Kode menyimpan jawabannya. Kertas itu menyimpan pertanyaannya, dan pertanyaan tadi berlaku untuk tombol lain.') },
      { id: 'terjadi', title: 'Apa yang sebenarnya kamu pegang', body:
        p('Lihat lagi coretanmu. Isinya mungkin empat kotak, beberapa panah, dan satu tanda silang di jalan pulang. Kalau nama tombolnya dihapus, gambar itu cocok untuk separuh fitur di aplikasimu. Tombol Paket Diterima, Bayar, Ajukan Retur, dan Selesai Bertugas menempuh perjalanan yang sama.',
          'Artinya kamu sedang memegang cetakan. Setengah hari yang kamu habiskan tadi bisa menghemat waktu berkali-kali, asalkan cetakannya masih ada ketika tombol berikutnya datang.') +
        hub('Satu coretan, banyak tombol', 'Pertanyaan di tengah tetap sama. Hanya nama tombolnya yang berganti.', 'Putus di sini?', 'Apa yang terlihat, apa yang berubah',
          ['Paket Diterima', 'Status bisa tercatat dua kali'], ['Ajukan Retur', 'Dua kurir bisa ditugaskan'], ['Setor Uang', 'Jumlahnya bisa berlipat'], ['Selesai Bertugas', 'Jam kerja bisa salah']) },
      { id: 'tanda', title: 'Tanda coretanmu layak disimpan', body:
        ul('Kamu baru memahami masalahnya setelah menggambar, padahal sudah lama membaca kodenya.',
          'Rekanmu mengangguk ketika melihat gambarnya, sesudah dua kali penjelasan lisan gagal.',
          'Ada panah yang semula tidak kamu gambar, dan panah itulah penyebabnya.',
          'Kamu bisa menyebut minimal satu tombol lain dengan perjalanan serupa.') +
        p('Kalau tidak ada satu pun yang cocok, buang saja tanpa rasa bersalah. Sebagian besar coretan memang hanya alat bantu berpikir untuk satu sore.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah bug-nya selesai', body:
        story('Dari kertas kusut ke cetakan', 'Lakukan selagi ceritanya masih segar. Besok sebagian besar detailnya sudah menguap.',
          { at: 'Menit 0–2', title: 'Foto kertasnya', text: 'Lampirkan ke tiket apa adanya, termasuk yang dicoret.' },
          { at: 'Menit 2–4', title: 'Lingkari sumbernya', text: 'Tulis satu kalimat: putus di sini, akibatnya itu.', tag: 'inti cerita' },
          { at: 'Menit 4–6', title: 'Gambar ulang versi kosong', text: 'Empat kotak, panah pergi, panah pulang. Tanpa nama tombol.' },
          { at: 'Menit 6–8', title: 'Tempel di tempat terlihat', text: 'Dinding, papan, atau halaman pertama buku catatan.', mood: 'up' },
          { at: 'Menit 8–10', title: 'Tulis tombol berikutnya', text: 'Pilih satu yang akan kamu kerjakan dalam waktu dekat.', mood: 'up' }) +
        p('Kalau kamu bekerja jarak jauh, dindingnya bisa berupa pesan yang disematkan di kanal tim. Yang penting, ia muncul di hadapanmu tanpa harus dicari.') },
      { id: 'berikut', title: 'Pagi ketika cetakannya bekerja', body:
        p('Beberapa hari kemudian kamu diminta membuat tombol Setor Uang untuk kurir yang membawa pembayaran tunai. Kamu mengambil kertas baru dan mengisi cetakannya. Di panah pulang, kamu berhenti. Kalau jawabannya hilang, kurir akan melihat layar kosong sambil memegang uang orang lain.',
          'Masalah itu belum pernah terjadi. Kodenya bahkan belum ada. Kamu menemukannya dengan lima menit dan sebuah pulpen, lalu menuliskannya di tiket sebelum menyebut perkiraan waktu.') +
        chat('Percakapan yang berubah karena gambar', 'Masalahnya dibahas ketika semua pilihan masih terbuka.',
          { who: 'Kamu', text: 'Kalau sinyal putus setelah setor, kurir lihat apa?', me: true },
          { who: 'Pemilik produk', text: 'Wah, belum kepikiran.' },
          { who: 'Kamu', text: 'Usulku: tampilkan setoran terakhir dari server, lengkap dengan jamnya.', me: true }) },
      { id: 'batas', title: 'Jangan sampai menjadi upacara', body:
        p('Kebiasaan yang bagus bisa mati karena terlalu diformalkan. Begitu ada aturan bahwa setiap tiket wajib melampirkan gambar, orang akan menempelkan gambar asal-asalan demi memenuhi kolom.',
          'Biarkan kertas itu menjadi alat pribadi dulu. Kalau berguna, rekanmu akan bertanya itu gambar apa. Pada saat itulah kamu menyodorkan pulpen dan kertas kosong.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w02-33-bug-termurah-ada-di-kertas',
    title: 'Bug Termurah Adalah yang Masih Berupa Garis di Kertas',
    excerpt: 'Menghapus panah hanya butuh dua detik. Lihat kenapa kesalahan makin mahal seiring perjalanannya, dan kapan prinsip ini sebaiknya tidak dipakai.',
    tags: ['Perancangan', 'Biaya perubahan'],
    lead: 'Kesalahan yang sama bisa berharga satu coretan atau satu akhir pekan. Perbedaannya terletak pada tempat kamu menemukannya.',
    sections: [
      { id: 'prinsip', title: 'Harga kesalahan mengikuti tempatnya', body:
        p('Bayangkan kamu merancang alur pendaftaran pasien di sebuah puskesmas. Di kertas, nomor antrean diberikan setelah data tersimpan. Kamu sadar urutan itu membuat pasien menunggu tanpa kepastian. Kamu menghapus satu panah dan menggambarnya di tempat lain. Selesai.',
          'Kalau kesadaran yang sama datang setelah kodenya jadi, kamu mengubah dua layar, satu alamat API, dan beberapa pengujian. Kalau datangnya setelah petugas memakainya sebulan, kamu juga harus mengubah kebiasaan orang dan data yang telanjur tersimpan.',
          'Prinsipnya: ' + b('kesalahan menjadi mahal karena ada hal lain yang bertumpu di atasnya.') + ' Di kertas belum ada yang bertumpu.') },
      { id: 'kenapa', title: 'Apa saja yang ikut bertumpu', body:
        receipt('Struk memindahkan satu langkah setelah rilis', 'Contoh rincian. Di atas kertas, semua baris ini belum ada.', 'jauh melebihi satu coretan',
          ['Mengubah kode di layar dan server', 'yang terlihat'],
          ['Memperbaiki pengujian', 'ikut berubah'],
          ['Menyesuaikan data lama', 'perlu hati-hati'],
          ['Mendukung aplikasi versi lama', 'selama masih dipakai'],
          ['Menjelaskan ulang ke petugas', 'berkali-kali'],
          ['Menahan gengsi', 'tidak pernah ditulis']) +
        p('Baris terakhir nyata pengaruhnya. Setelah tiga hari menulis kode, kamu mulai menyukai rancanganmu. Kritik kecil terasa seperti serangan. Coretan dua menit tidak menimbulkan perasaan itu. Kamu bisa meremasnya dan mulai lagi sambil tertawa.',
          'Jadi kertas murah dalam dua arti. Perubahannya cepat, dan hatimu masih longgar untuk mengubahnya.') },
      { id: 'domain', title: 'Dapur yang dipindah dengan selotip', body:
        p('Orang yang merenovasi dapur sering menempelkan selotip di lantai untuk menandai letak lemari dan kompor. Mereka lalu berjalan di antara garis itu, berpura-pura membawa panci. Baru ketahuan bahwa pintu kulkas akan menabrak meja.',
          'Memindahkan selotip hanya butuh membungkuk. Memindahkan pipa gas butuh tukang, izin, dan debu selama berhari-hari. Selotip itu tidak indah dan tidak akurat sampai milimeter. Ia hanya perlu cukup mirip dengan kenyataan supaya tabrakannya kelihatan.',
          'Menggambar alur bekerja dengan cara yang sama. Berjalanlah di dalamnya. Berpura-puralah menjadi pasien dengan sinyal satu garis, lalu lihat di mana kamu tersangkut.') },
      { id: 'geser', title: 'Memindahkan, tanpa menghilangkan', body:
        p('Menggambar tidak membuatmu berhenti salah. Ia memindahkan sebagian kesalahan ke tempat yang lebih murah. Harapan ini perlu tepat ukurannya, supaya kamu tidak kecewa ketika bug tetap muncul setelah menggambar.') +
        table(['Terlihat di kertas', 'Baru terlihat saat dijalankan'],
          ['Langkah yang urutannya terbalik', 'Kueri yang lambat'],
          ['Jalan pulang yang terlupakan', 'Salah ketik nama kolom'],
          ['Pihak yang tidak diberi tahu', 'Pustaka yang berperilaku aneh'],
          ['Data berubah tanpa kabar', 'Tampilan rusak di ponsel tertentu']) +
        p('Kolom kiri berisi kesalahan pemahaman, sedangkan kolom kanan berisi kesalahan pelaksanaan. Kertas hanya mampu menangkap yang kiri. Untungnya, yang kiri biasanya paling merepotkan bila lolos, karena kode yang ditulis dengan rapi untuk alur yang keliru tetap akan lulus semua pengujian buatanmu sendiri.') },
      { id: 'retak', title: 'Kapan kertas justru lebih mahal', body:
        ul(b('Saat kamu belum mengenal alatnya.') + ' Kalau kamu tidak tahu apakah pemindai di loket mengirim data dengan benar, sambungkan dan coba. Menggambar tebakan hanya menghasilkan tebakan yang rapi.',
          b('Saat perubahannya kecil dan mudah dibatalkan.') + ' Mengganti urutan dua kolom lebih cepat dicoba langsung di layar.',
          b('Saat gambarnya tidak lagi mengubah keputusan.') + ' Kalau dua putaran terakhir tidak menemukan apa-apa, letakkan pulpennya.') +
        p('Ada juga cara di tengah. Prototipe kasar yang siap dibuang adalah kertas yang bisa ditekan. Ia sedikit lebih mahal, dan bisa menjawab pertanyaan yang tidak dapat dijawab oleh gambar.') },
      { id: 'pakai', title: 'Satu aturan untuk dibawa', body:
        p('Sebelum mulai mengetik, tanyakan: kesalahan apa yang akan paling mahal kalau baru ketahuan setelah dipakai orang? Gambarlah bagian itu saja.',
          'Untuk puskesmas tadi, jawabannya mungkin nomor antrean yang ganda. Tidak perlu menggambar halaman masuk atau pengaturan bahasa. Satu alur, satu kekhawatiran, dan sebuah penghapus yang masih murah untuk dipakai.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w02-34-mitos-diagram-harus-rapi',
    title: 'Mitos: Menggambar Alur Harus Pakai Diagram yang Rapi',
    excerpt: 'Banyak orang tidak menggambar karena membayangkan simbol baku dan setengah hari kerja. Kotak miring di belakang struk pun cukup, asal panah pulangnya ada.',
    tags: ['Perancangan', 'Alur sistem'],
    lead: 'Kotaknya miring, panahnya bergelombang, ada noda sambal di sudutnya. Gambar itu tetap bisa menyelamatkan rilismu.',
    sections: [
      { id: 'asal', title: 'Dari mana anggapan ini datang', body:
        p('Diagram yang pernah kamu lihat biasanya sudah jadi. Ia ada di buku, presentasi, atau dokumen resmi, dengan bentuk seragam dan warna senada. Tidak ada yang menunjukkan tujuh kertas remuk sebelum gambar itu lahir.',
          'Di sekolah, simbol yang salah mengurangi nilai. Belah ketupat harus untuk keputusan, garis harus lurus. Pelajaran itu berguna untuk berkomunikasi dalam bahasa baku. Efek sampingnya, kita mengira gambar yang tidak baku berarti tidak sah.',
          'Akibatnya, saat seseorang berkata “gambar dulu alurnya”, yang terbayang adalah membuka aplikasi, memilih templat, merapikan garis, lalu mengekspornya. Wajar kalau kamu memilih langsung menulis kode.') },
      { id: 'biaya', title: 'Harga dari mengejar kerapian', body:
        p('Ongkos paling besar adalah gambar yang tidak pernah dibuat. Alur penting lolos tanpa diperiksa karena tidak ada waktu setengah hari, padahal yang dibutuhkan hanya beberapa menit.') +
        range('Waktu untuk satu alur', 'Angka contoh. Pertanyaan yang terjawab hampir sama banyaknya.', 'menit', 240,
          { name: 'Coretan di kertas', from: 5, to: 15 },
          { name: 'Papan tulis bertiga', from: 15, to: 40 },
          { name: 'Diagram rapi', from: 90, to: 240, note: 'sebagian besar untuk merapikan' }) +
        p('Ongkos kedua muncul ketika diagramnya memang jadi. Gambar yang rapi tampak final, sehingga orang segan mengoreksinya. Mereka akan mengomentari warna kotak dan melewatkan panah yang hilang. Coretan kasar mengundang orang mengambil pulpen dan ikut mencoret.',
          'Lalu ada perawatan. Diagram cantik di dokumen akan ketinggalan dari kodenya. Sesudah beberapa bulan, ia menjelaskan sistem yang sudah tidak ada dengan sangat meyakinkan.') },
      { id: 'inti', title: 'Yang benar-benar bekerja di dalam gambar', body:
        p('Ambil contoh aplikasi sekolah dengan tombol Terbitkan Rapor. Sekali ditekan, ratusan orang tua menerima pemberitahuan. Bandingkan dua gambar untuk tombol itu.') +
        vs('Dua gambar untuk satu tombol', 'Rapi, kurang berguna', 'Kasar, sangat berguna',
          ['Dua belas simbol baku', 'Empat kotak miring'],
          ['Panah pergi saja', 'Ada panah pulang'],
          ['Tidak ada pertanyaan', 'Tiap panah: kalau putus?'],
          ['“Kirim pemberitahuan”', '“Separuh terkirim, lalu mati?”']) +
        p('Gambar kanan memancing pembicaraan tentang orang tua yang mendapat dua pemberitahuan atau tidak mendapat sama sekali. Bentuk kotaknya tidak berperan apa-apa. ' + b('Yang bekerja adalah pertanyaan di setiap panah.')) +
        p('Karena itu, kalau harus memilih satu hal untuk dibuat rapi, rapikan pertanyaannya. Tulis dengan kata yang jelas, sebutkan siapa yang melihat dan data apa yang berubah.') },
      { id: 'minimum', title: 'Batas terendah yang masih berguna', body:
        p('Coretanmu sudah cukup bila memenuhi tiga syarat berikut:') +
        ol('Orang lain bisa menunjuk satu tempat di gambar dan bertanya tentangnya.',
          'Jalan pulangnya tergambar, sampai kembali ke layar.',
          'Paling sedikit ada satu tempat yang ditandai sebagai masalah atau belum diketahui.') +
        p('Syarat ketiga sering dilupakan. Gambar yang semuanya baik-baik saja biasanya tidak lebih dari ilustrasi. Tanda tanya di pinggirnya justru bagian yang paling layak dibicarakan.',
          'Kalau tulisan tanganmu sulit dibaca, ucapkan sambil menunjuk. Kalau kamu bekerja jarak jauh, foto dengan ponsel. Pinggiran meja yang ikut terfoto tidak mengurangi isinya.') },
      { id: 'benar', title: 'Kapan kerapian memang diperlukan', body:
        p('Ada saatnya gambar harus bertahan lama dan dibaca oleh orang yang tidak bisa bertanya kepadamu. Dokumen untuk auditor, panduan bagi tim yang baru bergabung, atau kesepakatan antara dua perusahaan termasuk di dalamnya. Di sana simbol baku membantu, sebab pembacanya tidak ikut hadir ketika kamu menggambar.',
          'Jika banyak orang akan memakainya, pertimbangkan alat yang menyimpan diagram sebagai teks, seperti Mermaid. Perubahannya bisa ditinjau bersama kode, sehingga gambarnya tidak terlalu cepat basi.') +
        quote('Pakai coretan untuk menemukan. Pakai diagram rapi untuk mewariskan.') +
        p('Urutannya tetap sama. Coret dulu, temukan masalahnya, perbaiki alurnya. Kalau setelah itu masih ada orang yang perlu membacanya tahun depan, barulah luruskan garisnya. Sisanya boleh berakhir di tempat sampah, bersama struk belanja di baliknya.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w02-35-gambar-lima-menit',
    title: 'Gambar Lima Menit: Memeriksa Satu Tombol dari Awal ke Pulang',
    excerpt: 'Langkah demi langkah memeriksa tombol Kirim Pesanan katering di atas kertas, dari empat kotak sampai daftar pekerjaan yang siap ditulis di tiket.',
    tags: ['Perancangan', 'Panduan'],
    lead: 'Siapkan kertas, pulpen, dan satu tombol yang mengubah data. Kita akan berjalan melewati setiap panahnya dan mencatat di mana orang bisa tersesat.',
    sections: [
      { id: 'pilih', title: 'Menit pertama: pilih tombol dan tulis janjinya', body:
        p('Contoh kita adalah aplikasi katering kantor. Seorang admin memilih menu untuk 40 orang, lalu menekan Kirim Pesanan. Dapur menerima daftar dan mulai belanja sore itu.',
          'Di bagian atas kertas, tulis janji tombol itu dalam satu kalimat: “Setelah ditekan, dapur menerima satu pesanan dan admin tahu pesanannya diterima.” Kalimat tersebut punya dua ujung. Ujung dapur berbicara tentang data, ujung admin tentang kabar. Kalau salah satunya tidak terpenuhi, tombolnya belum bekerja.') },
      { id: 'kotak', title: 'Menit kedua: empat kotak, dua arah', body:
        p('Gambar kotak layar, jaringan, server, dan basis data. Tarik panah pergi di atas dan panah pulang di bawah. Beri nomor pada setiap panah agar mudah disebut.') +
        fig('Kirim Pesanan di atas kertas', 'Tambahkan kotak dapur karena ada pihak lain yang harus tahu.',
          row(node('Layar', 'admin'), arr('1'), node('Server', 'periksa menu'), arr('2'), node('Basis data', 'simpan', true), arr('3'), node('Dapur', 'pemberitahuan')),
          row(node('Basis data', 'tersimpan'), arr('4'), node('Server', 'susun jawaban'), arr('5'), node('Layar', '“diterima”'))) +
        p('Pada gambar di atas, jaringan diwakili oleh panah 1 dan 5 supaya muat di layar kecil. Di kertasmu, boleh digambar sebagai kotak sendiri.') },
      { id: 'tanya', title: 'Menit ketiga dan keempat: putuskan setiap panah', body:
        p('Letakkan jarimu di panah nomor 1 dan bayangkan jaringan mati di situ. Jawab dua hal: apa yang dilihat admin, dan apa yang sudah berubah? Lanjutkan sampai panah terakhir. Tulis jawaban pertama yang muncul, jangan diperhalus.') +
        table(['Putus di panah', 'Admin melihat', 'Yang sudah berubah'],
          ['1. Menuju server', 'Berputar terus', 'Belum ada'],
          ['2. Menyimpan', 'Pesan error', 'Belum ada'],
          ['3. Memberi tahu dapur', '“Pesanan diterima”', 'Tersimpan, dapur tidak tahu'],
          ['4. Kembali ke server', 'Error atau berputar', 'Tersimpan'],
          ['5. Pulang ke layar', 'Berputar terus', 'Tersimpan, dapur mulai belanja']) +
        p('Kalau kamu tidak tahu jawabannya, tulis “tidak tahu”. Itu jawaban yang sah dan sering kali paling berharga. Jangan mengisinya dengan harapan tentang bagaimana seharusnya sistem bekerja.') },
      { id: 'lingkari', title: 'Menit kelima: lingkari yang tidak cocok', body:
        p('Sekarang cari baris yang layar dan datanya bercerita berbeda. Pada contoh ini ada tiga.') +
        ul(b('Panah 5.') + ' Pesanan sudah masuk, admin tidak tahu, dan kemungkinan besar akan mengirim lagi. Dapur berbelanja untuk 80 orang.',
          b('Panah 4.') + ' Akibatnya sama. Bila layar menampilkan error, dorongan untuk mengulang lebih kuat lagi.',
          b('Panah 3.') + ' Kebalikannya. Admin tenang, sementara dapur tidak pernah mendengar kabar. Masalahnya baru ketahuan saat jam makan siang.') +
        p('Panah 3 adalah contoh bagus tentang manfaat menggambar. Orang biasanya mencari pesanan ganda, lalu lupa pada pesanan yang tersimpan rapi tanpa ada yang membacanya. Layarnya bahkan menampilkan centang hijau.') },
      { id: 'tiket', title: 'Ubah lingkaran menjadi pekerjaan', body:
        p('Setiap lingkaran harus berakhir sebagai kalimat yang bisa dikerjakan seseorang. Tuliskan keadaan yang diinginkan, siapa yang mengerjakan, dan cara mengujinya.') +
        ol('Pesanan yang dikirim ulang dengan niat yang sama tidak membuat catatan baru. Uji dengan memutus jaringan setelah data tersimpan.',
          'Saat jawaban tidak datang, layar mengajak admin membuka Riwayat Pesanan. Uji dengan jaringan lambat.',
          'Pemberitahuan dapur yang gagal dicoba lagi, dan pesanan yang belum dibaca dapur terlihat di sebuah daftar. Uji dengan mematikan layanan pemberitahuan.') +
        checks('Kertasmu sudah siap dibawa ke tim bila',
          'Janji tombolnya tertulis dalam satu kalimat dengan dua ujung.',
          'Semua panah pergi dan pulang punya nomor.',
          'Setiap panah punya jawaban, termasuk “tidak tahu”.',
          'Semua ketidakcocokan antara layar dan data sudah dilingkari.',
          'Setiap lingkaran punya satu kalimat pekerjaan dan cara mengujinya.') },
      { id: 'batas', title: 'Kalau lima menit tidak cukup', body:
        p('Lima menit adalah ukuran untuk satu tombol dan alur yang sederhana. Bila gambarmu melewati sepuluh panah, mungkin kamu menggambar beberapa tombol sekaligus. Pecah menjadi beberapa kertas.',
          'Jika jawaban “tidak tahu” lebih banyak daripada yang terisi, hentikan gambarnya dan pergilah bertanya. Kertas itu sudah melakukan tugasnya dengan menunjukkan siapa yang harus kamu ajak bicara. Setelah jawabannya terkumpul, gambar ulang. Putaran kedua biasanya jauh lebih cepat.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w02-36-kertas-atau-langsung-kode',
    title: 'Kertas Dulu atau Langsung Kode? Periksa Kebiasaanmu',
    excerpt: 'Dua cara memulai sama-sama bisa benar. Telusuri tiga pekerjaan terakhirmu untuk melihat kapan pilihanmu membantu dan kapan ia membuatmu mengulang.',
    tags: ['Refleksi', 'Kebiasaan kerja'],
    lead: 'Ada orang yang berpikir dengan pulpen dan ada yang berpikir dengan mengetik. Pertanyaan yang lebih berguna: apakah cara memulaimu dipilih, atau terjadi begitu saja?',
    sections: [
      { id: 'kumpul', title: 'Kumpulkan tiga pekerjaan terakhir', body:
        p('Tulis tiga fitur atau perbaikan terakhir yang kamu kerjakan. Di sebelahnya, catat bagaimana kamu memulainya: menggambar, menulis catatan, berdiskusi, atau langsung membuka editor. Kemudian catat satu hal yang harus kamu ulang di tengah jalan.',
          'Misalnya, kamu membuat fitur tukar jadwal jaga untuk perawat. Kamu langsung menulis kode, lalu di hari ketiga baru sadar bahwa perawat yang diajak bertukar harus menyetujui dulu. Tuliskan apa adanya: “langsung kode, mengulang alur persetujuan”.',
          'Tiga baris sudah cukup untuk memperlihatkan pola. Ingatan umum tentang diri sendiri sering terlalu ramah.') },
      { id: 'ulang', title: 'Apa yang biasanya kamu ulang?', body:
        p('Lihat kolom pengulangannya. Jenis pengulangan memberi tahu apakah cara memulaimu cocok dengan pekerjaannya.') +
        table(['Yang diulang', 'Artinya', 'Coba lain kali'],
          ['Urutan langkah atau pihak yang terlupa', 'Alurnya belum terlihat saat mulai', 'Gambar dulu, lima menit'],
          ['Cara memakai pustaka atau perangkat', 'Kamu belajar lewat mencoba, dan itu wajar', 'Buat percobaan kecil lebih awal'],
          ['Tampilan dan jarak', 'Memang perlu dilihat di layar', 'Tetap langsung di layar'],
          ['Hampir tidak ada', 'Cara memulaimu pas, atau pekerjaannya mudah', 'Pertahankan'],
          ['Gambarnya sendiri, berkali-kali', 'Kamu merancang terlalu lama', 'Mulai dari potongan terkecil']) +
        p('Mengulang tidak selalu berarti gagal. Pengulangan yang mengajarkan sesuatu tentang alat adalah biaya belajar. Yang patut dikurangi adalah mengulang karena lupa pada hal yang sebenarnya bisa terlihat sejak hari pertama.') },
      { id: 'kenapa', title: 'Kenapa kamu memilih cara itu?', body:
        p('Sekarang pertanyaan yang lebih dalam. Saat memulai, apa yang membuatmu mengambil cara tersebut?') +
        ul(b('“Sudah kebayang di kepala.”') + ' Coba jelaskan ke orang lain selama satu menit tanpa layar. Kalau kamu tersendat, gambarannya belum selengkap yang terasa.',
          b('“Menggambar terasa seperti tidak bekerja.”') + ' Kode memang memberi bukti yang terlihat. Perhatikan apakah kamu mengejar kemajuan atau rasa sibuk.',
          b('“Takut salah kalau langsung mulai.”') + ' Kertas bisa menjadi tempat bersembunyi. Kalau gambarmu sudah tidak berubah, ia sudah selesai.',
          b('“Atasan ingin cepat melihat hasil.”') + ' Tunjukkan gambarnya sebagai hasil pertama. Banyak orang senang bisa ikut mengoreksi sedini itu.') +
        p('Tidak ada jawaban yang memalukan di sini. Kamu hanya sedang memisahkan alasan yang datang dari pekerjaan dan alasan yang datang dari perasaan.') },
      { id: 'pilih', title: 'Peta untuk memilih dengan sadar', body:
        p('Dua hal biasanya cukup untuk menentukan cara memulai. Seberapa banyak yang berubah kalau kamu salah? Dan apa yang belum kamu ketahui, alurnya atau alatnya?') +
        quad('Mulai dari mana', 'Contoh penempatan. Kotak yang disorot paling diuntungkan oleh kertas.',
          ['Alurnya belum jelas', 'Alatnya belum jelas'], ['Salah = mahal', 'Salah = murah'],
          [['Gambar dulu', 'Tukar jadwal jaga, pembayaran, persetujuan'], ['Percobaan kecil', 'Alat pemindai atau layanan luar yang baru'], ['Catatan singkat', 'Tiga baris langkah, lalu kode'], ['Langsung coba', 'Tampilan, animasi, perintah baru']], 0) +
        p('Kalau alur dan alatnya sama-sama belum jelas, kerjakan bergantian. Gambar sebentar untuk menemukan pertanyaan, buat percobaan kecil untuk menjawabnya, lalu perbarui gambarnya. Kertas dan kode tidak sedang bertanding.') },
      { id: 'sesal', title: 'Kapan terakhir kali kamu menyesalinya?', body:
        p('Ingat satu kejadian ketika cara memulaimu membuat repot. Lengkapi kalimat ini: “Andai saja aku tahu ___ sebelum mulai.” Isian itu menunjukkan pertanyaan yang perlu kamu ajukan lebih awal.',
          'Pada contoh jadwal perawat, isinya “bahwa rekan yang diajak bertukar harus setuju”. Pertanyaan yang lahir darinya: siapa lagi yang harus tahu atau menyetujui? Pertanyaan itu bisa ditulis di pojok kertas untuk pekerjaan apa pun.',
          'Kalau kamu tidak menemukan satu pun penyesalan, periksa dari sisi lain. Tanyakan kepada rekan yang meninjau kodemu, bagian mana yang paling sering ia minta ubah. Kadang orang lain yang menanggung pengulangannya.') },
      { id: 'langkah', title: 'Percobaan kecil untuk pekerjaan berikutnya', body:
        p('Pada pekerjaan berikutnya, mulai dengan cara yang berlawanan dari kebiasaanmu. Kalau biasanya langsung mengetik, gambar dulu lima menit. Kalau biasanya menggambar lama, tulis satu potongan kode terkecil lebih dulu.') +
        cycle('Belajar dari cara memulai', 'Tiga putaran biasanya sudah memberi petunjuk yang cukup.', 'Pilih sadar',
          ['Catat', 'cara memulai yang kamu ambil dan alasannya.'],
          ['Kerjakan', 'sampai bagian pertamanya bisa dicoba.'],
          ['Lihat', 'apa yang harus diulang, dan kenapa.'],
          ['Sesuaikan', 'cara memulai pekerjaan sesudahnya.']) +
        p('Rasanya akan sedikit canggung, dan itu tanda percobaannya berjalan. Sesudahnya kamu bebas kembali ke cara lama. Bedanya, kali ini kamu kembali karena tahu cara itu cocok.') },
    ],
  },
];
