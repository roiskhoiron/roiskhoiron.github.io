import { p, ul, ol, b, quote, table, fig, node, arr, row, vs, checks, story, chat, iceberg, screens, quad, dots, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w04-19-duduk-di-samping-pemakai',
    title: 'Satu Jam Duduk di Samping Orang yang Memakai Fiturmu',
    excerpt: 'Fitur tanpa error masih bisa meninggalkan pekerjaan untuk orang lain. Pekerjaan itu baru terlihat ketika kamu duduk di samping pemakainya dan diam.',
    tags: ['Pengujian', 'Pengguna'],
    lead: 'Log bersih, grafik tenang, tiket sudah pindah kolom. Lalu kamu melihat seseorang memotret layar aplikasimu, dan kamu sadar ada yang belum beres.',
    sections: [
      { id: 'meja', title: 'Dari balik meja sirkulasi', body:
        p('Bayangkan kamu membuat fitur perpanjangan pinjaman untuk perpustakaan kampus. Setelah beberapa perbaikan, semua pengujian hijau. Kamu minta izin duduk satu jam di belakang meja petugas, dengan satu janji pada diri sendiri: tidak memberi petunjuk.',
          'Seorang mahasiswa berdiri di depan meja, membuka aplikasi, dan menekan Perpanjang. Ia berhenti. Ia kembali ke daftar pinjaman, masuk lagi, membaca tanggalnya, lalu mengambil tangkapan layar. Saat ditanya, jawabannya ringan: buat jaga-jaga kalau nanti ditagih.',
          'Di kursi sebelahmu, petugas mengurus pengembalian dengan dua jendela terbuka dan secarik kertas berisi nama. Kertas itu daftar orang yang mengaku sudah memperpanjang. Ia menyalinnya dengan tangan karena layarnya tidak memberi tahu apa-apa.') },
      { id: 'arti', title: 'Dua benda yang menjelaskan semuanya', body:
        p('Tangkapan layar dan secarik kertas. Keduanya tidak akan muncul di laporan bug, karena bagi pemakainya memang tidak ada yang rusak. Mahasiswa itu berhasil memperpanjang. Petugas itu berhasil bekerja. Mereka hanya menambal sendiri celah yang kamu tinggalkan.') +
        table(['Yang kamu lihat', 'Yang sebenarnya kurang'],
          ['Masuk lagi untuk membaca tanggal', 'Hasilnya tidak disebut setelah tombol ditekan'],
          ['Tangkapan layar', 'Tidak ada bukti yang bisa dibuka lagi nanti'],
          ['Kertas berisi nama', 'Perpanjangan tidak tampak di layar petugas']) +
        p('Setiap baris di kolom kiri adalah pekerjaan. Kecil, beberapa detik sampai beberapa menit, tetapi diulang oleh setiap orang dan setiap hari. Fitur yang tampak menghemat waktu ternyata memindahkan sebagian waktunya ke tempat yang tidak kamu ukur.') },
      { id: 'buta', title: 'Kenapa kamu tidak bisa melihatnya dari kursimu', body:
        p('Kamu tahu terlalu banyak. Kamu tahu tombol itu mengirim perintah ke server, tahu perintahnya dijawab dalam sekejap, dan tahu datanya tersimpan. Saat layar diam, kamu membaca diam itu sebagai “berhasil”. Orang lain membacanya sebagai “entahlah”.',
          'Pengetahuan itu tidak bisa kamu matikan. Kamu bisa berpura-pura menjadi pemakai baru, dan jarimu tetap akan langsung menuju tombol yang benar. Itulah alasan pengujian oleh pembuatnya sendiri selalu punya batas, seberapa pun telitinya.',
          'Log juga tidak menolong di sini. Log mencatat apa yang diterima sistem. Orang yang ragu selama sepuluh detik di depan layar tidak mengirim apa pun.') +
        dots('Seberapa jelas keraguan terlihat dari tempat ini?', 'Perbandingan kasar untuk membantu memilih, tanpa pengukuran.',
          ['Log server', 1, 'Hanya merekam yang sempat dikirim.'],
          ['Laporan bug', 2, 'Orang jarang melapor kalau akhirnya berhasil.'],
          ['Wawancara', 3, 'Orang lupa langkah kecil yang sudah jadi kebiasaan.'],
          ['Duduk di sampingnya', 5, 'Jeda, dahi berkerut, dan kertas tampak langsung.']) },
      { id: 'cara', title: 'Yang perlu dan tidak perlu kamu lakukan', body:
        p('Kehadiranmu di sana sederhana. Datang, jelaskan bahwa yang sedang diperiksa aplikasinya, lalu perhatikan. Bagian tersulitnya adalah menahan tangan. Ketika orang menekan tempat yang salah, dorongan untuk berkata “yang di atas, Kak” akan sangat kuat.',
          'Begitu kamu menunjuk, pengamatannya selesai. Kamu tidak akan pernah tahu apakah ia bisa menemukannya sendiri, dan berapa lama. Biarkan heningnya bekerja.') +
        ul('Catat tindakan, jangan tafsirannya. “Kembali ke daftar, dua kali” lebih berguna daripada “bingung”.',
          'Lihat sekeliling layar juga: kertas, buku catatan, HP kedua, rekan yang dipanggil.',
          'Simpan pertanyaan untuk akhir, supaya alurnya tidak terputus.') },
      { id: 'setelah', title: 'Mengubah catatan menjadi perbaikan', body:
        p('Dari satu jam itu kamu mungkin pulang dengan belasan catatan. Jangan mengubah semuanya menjadi tiket. Pilih yang paling sering terulang, atau yang akibatnya paling mahal ketika salah.',
          'Untuk contoh tadi, dua perbaikan sudah menghapus hampir semua pekerjaan tambahan. Layar mahasiswa menampilkan kalimat pasti: “Berhasil. Tanggal kembali yang baru: 12 Februari.” Layar petugas mendapat tanda “diperpanjang lewat aplikasi”. Keduanya kecil di kode, dan tidak satu pun tertulis di permintaan awal.',
          'Beberapa hari kemudian, kembali sebentar ke meja itu. Kalau kertasnya sudah tidak ada, perbaikanmu tepat. Kalau kertasnya masih ada, bacalah lagi. Mungkin ada kolom yang belum kamu perhatikan.') },
      { id: 'batas', title: 'Batas dari satu jam pengamatan', body:
        p('Satu mahasiswa dan satu petugas tidak mewakili semua orang. Dari mereka kamu bisa menyimpulkan bahwa keraguan itu ' + b('ada') + ', dan belum bisa menyimpulkan seberapa banyak yang mengalaminya. Kalau keputusannya mahal, misalnya merombak seluruh alur, carilah bukti tambahan.',
          'Orang juga sedikit berubah ketika ditonton. Sebagian menjadi lebih hati-hati, sebagian ingin terlihat pintar. Karena itu, tindakan di pinggir layar sering lebih jujur daripada jawaban mereka.',
          'Dengan semua batas itu, satu jam tersebut tetap memberimu sesuatu yang tidak bisa diberikan oleh pengujian mana pun: gambaran tentang apa yang dikerjakan orang setelah fiturmu berkata selesai.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w04-20-tangkapan-layar-buat-jaga-jaga',
    title: '“Buat Jaga-Jaga”: Saat Orang Memotret Layar Aplikasimu',
    excerpt: 'Tombolnya berhasil, tetapi orang tetap mengambil tangkapan layar. Kenali tanda kurangnya kepastian dan pakai sepuluh menit pertama untuk mencarinya.',
    tags: ['Pengguna', 'Tampilan'],
    lead: 'Seseorang membayar tiket travel lewat aplikasi buatanmu. Pembayarannya masuk. Ia tidak menutup aplikasi. Jempolnya mencari tombol daya dan tombol volume.',
    sections: [
      { id: 'momen', title: 'Sebuah kejadian yang mudah terlewat', body:
        p('Kamu sedang menemani saudara memesan kursi travel ke kota sebelah. Ia menekan Bayar, layar berputar sebentar, lalu kembali ke halaman utama. Tidak ada pesan merah. Di sistemmu, kursi nomor empat sudah tercatat atas namanya.') +
        chat('Setelah pembayaran berhasil', 'Tidak ada yang mengeluh di percakapan ini. Justru itu yang membuatnya gampang dilewatkan.',
          { who: 'Kamu', text: 'Kok difoto?', me: true },
          { who: 'Penumpang', text: 'Buat jaga-jaga. Nanti kalau sopirnya bilang belum bayar.' },
          { who: 'Kamu', text: 'Kan sudah masuk.', me: true },
          { who: 'Penumpang', text: 'Tahunya dari mana?' }) +
        p('Pertanyaan terakhir itu layak kamu simpan. Kamu tahu dari basis data. Penumpang hanya punya layar, dan layar itu tidak mengatakan apa-apa.') },
      { id: 'terjadi', title: 'Yang sedang terjadi di kepala pemakai', body:
        p('Orang memotret layar ketika ia membayangkan pertengkaran di kemudian hari. Ada pihak lain yang mungkin menagih, menolak, atau lupa. Ia mengumpulkan bukti karena menduga aplikasimu tidak akan membelanya.',
          'Jadi ada dua hal yang bisa kurang. Yang pertama ' + b('kepastian sekarang') + ': apakah tindakanku berhasil? Yang kedua ' + b('bukti nanti') + ': bisakah aku menunjukkannya ketika diminta? Pesan sukses yang muncul dua detik lalu hilang hanya menjawab yang pertama, itu pun kalau sempat terbaca.') +
        screens('Tiga akhir untuk tombol Bayar', 'Contoh teks. Layar ketiga membuat foto menjadi pilihan, karena tiketnya bisa dibuka lagi.',
          { name: 'Diam', state: 'empty', text: 'Kembali ke beranda' },
          { name: 'Sekejap', state: 'ok', text: 'Berhasil!' },
          { name: 'Pasti', state: 'ok', text: 'Kursi 4, Sabtu 07.00. Lunas.', button: 'Lihat tiket' }) },
      { id: 'tanda', title: 'Tanda lain dari keraguan yang sama', body:
        p('Tangkapan layar hanya satu bentuk. Keraguan yang sama bisa muncul dengan wajah berbeda, dan sebagian bisa kamu temukan tanpa keluar ruangan:') +
        ul('Orang menekan tombol yang sama dua kali, karena tekanan pertama terasa tidak didengar.',
          'Halaman riwayat dibuka tepat setelah transaksi, lalu langsung ditutup.',
          'Layanan pelanggan menerima pesan “sudah masuk belum ya?” untuk transaksi yang sebenarnya berhasil.',
          'Petugas di lapangan meminta pelanggan “kirim buktinya lewat chat saja”.') +
        p('Baris terakhir paling serius. Kalau petugas ikut mengandalkan foto, artinya foto sudah menjadi bagian resmi dari cara kerja, padahal gambar mudah diubah dan tidak ada yang memeriksanya.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah kamu melihatnya', body:
        p('Tahan dulu keinginan untuk menjelaskan bahwa sistemnya aman. Penjelasanmu hanya menenangkan satu orang. Pakai waktunya untuk mencari celahnya.') +
        story('Dari foto ke perbaikan', 'Waktunya contoh. Mulai dari orangnya, baru ke kodenya.',
          { at: 'Menit 0–2', title: 'Tanya siapa yang ditakutkan', text: '“Kalau nanti dipermasalahkan, biasanya oleh siapa?”' },
          { at: 'Menit 2–4', title: 'Lihat isi fotonya', text: 'Bagian yang ia potret adalah informasi yang ia anggap penting. Kalau fotonya kosong, tanyakan apa yang ia harapkan ada di sana.', tag: 'petunjuk utama' },
          { at: 'Menit 4–7', title: 'Ulangi alurnya', text: 'Baca layar terakhir seolah kamu tidak tahu isi basis data.' },
          { at: 'Menit 7–10', title: 'Tulis satu kalimat pengganti', text: 'Sebutkan benda, waktu, dan keadaannya.', mood: 'up' }) +
        p('Untuk travel tadi, fotonya hanya berisi halaman utama, jadi tidak membuktikan apa pun. Yang ingin ia tunjukkan kepada sopir adalah nomor kursi, jam berangkat, dan tanda lunas. Maka kalimatnya memuat ketiganya, dan tombol di bawahnya membuka tiket yang sama kapan pun dibutuhkan.') },
      { id: 'periksa', title: 'Memastikan kalimatmu cukup', body:
        p('Baca kalimat itu keras-keras kepada orang yang tidak memegang HP-nya. Lalu tanyakan tiga hal: apa yang baru saja terjadi, kapan berlakunya, dan ke mana mencarinya lagi. Kalau ia bisa menjawab ketiganya, kepastian itu sudah sampai.',
          'Periksa juga keadaan yang belum pasti. Pembayaran yang masih diproses jangan diberi kata “berhasil” supaya terlihat ramah. “Pembayaran sedang diperiksa bank. Kursimu ditahan sampai 15.30” jauh lebih menenangkan, karena jujur dan punya batas waktu.') },
      { id: 'wajar', title: 'Kapan foto itu wajar saja', body:
        p('Ada orang yang memotret karena ingin mengirim jadwal kepada keluarga, atau karena sudah terbiasa sejak lama. Ada juga urusan yang memang sebaiknya punya salinan pribadi, seperti transfer dalam jumlah besar.',
          'Kamu tidak perlu memberantas kebiasaan itu. Perhatikan alasannya saja. Foto untuk berbagi menandakan informasinya berguna, dan mungkin kamu bisa menambah tombol Bagikan. Foto untuk membela diri menandakan ada yang belum kamu selesaikan.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w04-21-kertas-di-samping-layar',
    title: 'Kertas di Samping Layar dan Pekerjaan yang Tidak Tercatat',
    excerpt: 'Catatan tempel, buku tulis, dan pesan konfirmasi adalah pekerjaan yang diciptakan aplikasi tanpa sengaja. Pahami asalnya dan cara membacanya di lapangan.',
    tags: ['Pengguna', 'Proses kerja'],
    lead: 'Di loket klinik, monitor menampilkan antrean digital yang rapi. Di bawahnya ada buku tulis bergaris, terbuka, dengan pulpen yang tidak pernah jauh.',
    sections: [
      { id: 'prinsip', title: 'Pekerjaan tidak hilang, ia pindah', body:
        p('Ketika sebuah aplikasi tidak memberi informasi yang dibutuhkan, orang tetap harus menyelesaikan pekerjaannya. Ia mencari jalan lain: menulis di kertas, bertanya lewat chat, mengingat-ingat, atau menghitung ulang.',
          'Jalan lain itu disebut ' + b('pekerjaan bayangan') + ' di tulisan ini. Ia nyata, memakan waktu, dan bisa salah. Bedanya dengan pekerjaan resmi, tidak ada satu pun sistem yang mencatat bahwa ia terjadi.',
          'Prinsipnya: setiap alat bantu di samping layar sedang menggantikan sesuatu yang tidak diberikan oleh layar.') +
        iceberg('Antrean digital di klinik', 'Laporan hanya memuat bagian atas. Petugas loket mengerjakan semuanya.', 'Pasien terdaftar dan dipanggil berurutan',
          'Buku tulis untuk pasien yang datang ulang', 'Catatan tempel berisi jadwal dokter pengganti', 'Chat ke ruang periksa: “sudah masuk belum?”', 'Ingatan tentang siapa yang butuh kursi roda') },
      { id: 'kenapa', title: 'Kenapa tidak ada yang melaporkannya', body:
        p('Kalau kamu bertanya, “Ada masalah dengan aplikasinya?”, petugas loket mungkin menjawab tidak ada. Jawaban itu jujur. Baginya buku tulis sudah menjadi bagian dari cara kerja, sama wajarnya dengan kursi dan stempel.',
          'Orang juga cenderung bangga pada akalnya sendiri. Buku itu solusi buatannya, dan solusinya berhasil. Melaporkannya sebagai masalah terasa aneh.',
          'Lalu ada alasan yang lebih getir. Bila keluhan sebelumnya tidak pernah ditanggapi, orang berhenti mengeluh dan mulai mengakali. Pada saat itu, sepinya laporan bug mudah disalahartikan sebagai kepuasan.') },
      { id: 'jenis', title: 'Membaca jenis kertasnya', body:
        p('Bentuk catatan memberi petunjuk tentang celahnya. Kamu bisa memakainya seperti peta:') +
        table(['Yang kamu temukan', 'Yang biasanya kurang'],
          ['Daftar nama yang disalin', 'Layar tidak bisa menyaring atau menandai'],
          ['Angka yang dijumlah manual', 'Ringkasan atau total tidak tersedia'],
          ['Catatan tempel berisi aturan', 'Pengecualian hidup di kepala orang'],
          ['Kode atau sandi di pinggir monitor', 'Akses terlalu merepotkan, dan ini soal keamanan'],
          ['Pesan konfirmasi ke rekan', 'Status tidak sampai ke bagian lain']) +
        p('Perhatikan juga seberapa usang kertasnya. Catatan yang baru ditulis bisa berarti kejadian khusus. Buku yang sudah hampir habis berarti kebutuhan itu sudah lama ada, dan orang yang memegangnya sangat mengerti isinya.') },
      { id: 'warung', title: 'Contoh dari luar dunia aplikasi', body:
        p('Sebuah warung makan punya papan menu besar di dinding. Setiap siang pelayan tetap menjawab pertanyaan yang sama: “Yang pedas yang mana?” Papan itu lengkap memuat nama dan harga. Tingkat pedasnya tidak ada.',
          'Pertanyaan berulang itu setara dengan buku tulis di loket. Pelayan menjadi bagian dari papan menu tanpa pernah ditugaskan. Satu tanda cabai di samping tiga nama masakan akan mengembalikan waktunya.',
          'Pola yang sama muncul di kantor pos, bengkel, dan sekolah. Kalau seseorang terus menjelaskan hal yang sama di sebelah sebuah papan, formulir, atau layar, benda itu belum menyelesaikan tugasnya.') },
      { id: 'retak', title: 'Tidak semua kertas perlu dihapus', body:
        p('Prinsip ini mudah kebablasan. Setelah melihat buku tulis, kamu mungkin ingin memindahkan semua isinya ke aplikasi. Tunggu dulu.') +
        ul(b('Kertas bisa menjadi cadangan yang sehat.') + ' Klinik tetap harus melayani saat listrik padam. Catatan manual untuk keadaan itu patut dipertahankan.',
          b('Kertas bisa lebih cepat.') + ' Mencoret nama dengan pulpen butuh satu detik. Kalau penggantinya butuh empat ketukan, orang akan kembali ke pulpen.',
          b('Sebagian catatan hanya untuk satu orang.') + ' Kebiasaan pribadi tidak perlu menjadi fitur untuk semua.') +
        p('Tanyakan akibatnya: apa yang terjadi kalau kertas ini hilang? Bila jawabannya “ada pasien yang terlewat”, celah itu perlu ditutup. Bila jawabannya “tidak apa-apa, cuma kebiasaan”, biarkan.') },
      { id: 'pakai', title: 'Cara memasukkannya ke pekerjaanmu', body:
        p('Sebelum menyatakan sebuah fitur beres, ajukan satu pertanyaan kepada orang yang bekerja di hilirnya: “Setelah fitur ini ada, apa yang masih kamu catat sendiri?” Kata “masih” menolong, karena ia menganggap catatan itu wajar dan tidak menyudutkan.',
          'Kalau jawabannya menarik, mintalah melihat satu halaman yang benar-benar terpakai. Perhatikan kolom yang dibuat orang itu. Ia sudah merancang tampilan yang ia butuhkan, lengkap dengan urutannya. Kamu tinggal belajar darinya.',
          'Tentu jaga kerahasiaannya. Buku di klinik memuat data pasien, jadi lihat bentuk kolomnya di tempat dan jangan memotret isinya.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w04-22-menonton-pengguna-tugas-orang-riset',
    title: 'Mitos: Menonton Pengguna Itu Urusan Tim Riset Saja',
    excerpt: 'Riset yang rapi memang keahlian tersendiri. Namun duduk tiga puluh menit di samping satu pemakai bisa dilakukan programmer, asal tahu batas kesimpulannya.',
    tags: ['Pengguna', 'Kebiasaan kerja'],
    lead: '“Itu bagian tim riset.” Kalimatnya terdengar menghormati keahlian orang. Sering kali ia juga menjadi alasan yang nyaman untuk tidak pernah melihat hasil kerja sendiri dipakai.',
    sections: [
      { id: 'terasa', title: 'Bagian yang benar dari mitos ini', body:
        p('Riset pengguna memang sebuah keahlian. Memilih peserta yang tepat, menyusun pertanyaan yang tidak menggiring, dan menarik kesimpulan dari data yang berantakan butuh latihan. Programmer yang asal bertanya “bagus, kan?” akan pulang dengan jawaban yang tidak berarti.',
          'Ada juga pembagian kerja yang masuk akal. Kalau setiap orang mewawancarai pelanggan sesukanya, pelanggan akan lelah dan catatannya tercerai-berai.',
          'Jadi rasa segan itu punya dasar. Kelirunya terletak pada lompatan berikutnya: karena riset butuh ahli, maka melihat orang memakai aplikasi pun harus menunggu ahli.') },
      { id: 'beda', title: 'Dua kegiatan yang namanya tertukar', body:
        vs('Riset dan menengok', 'Riset pengguna', 'Menonton satu orang',
          ['Mencari pola di banyak orang', 'Mencari satu momen ragu'],
          ['Butuh rancangan dan peserta', 'Butuh izin dan kursi'],
          ['Menjawab “apa yang sebaiknya dibuat?”', 'Menjawab “di mana orang tersendat?”'],
          ['Hasilnya memandu produk', 'Hasilnya memperbaiki satu layar']) +
        p('Ambil contoh aplikasi izin tidak masuk sekolah. Riset akan menyelidiki bagaimana orang tua berkomunikasi dengan sekolah, siapa yang biasanya mengurus izin, dan apakah aplikasi itu cara yang tepat. Pekerjaannya berminggu-minggu.',
          'Menonton satu wali murid mengisi formulirnya butuh setengah jam. Kamu melihat ia berhenti di kolom “Kategori ketidakhadiran”, lalu bertanya, “Anak saya demam, ini masuk sakit atau darurat?” Kamu tidak perlu laporan untuk memperbaiki dua pilihan yang tumpang-tindih itu.') },
      { id: 'biaya', title: 'Yang dibayar kalau kamu tidak pernah menonton', body:
        p('Tanpa pernah melihat pemakainya, kamu mengerjakan tiket berdasarkan orang khayalan. Orang itu membaca semua petunjuk, punya layar sebesar milikmu, dan tidak pernah dipanggil anaknya di tengah pengisian formulir.') +
        receipt('Struk: “itu tugas orang riset”', 'Contoh rincian, dengan harga dalam kata-kata.', 'lebih mahal dari setengah jam',
          ['Label ambigu yang lolos rilis', 'pertanyaan tiap hari'],
          ['Tata usaha menjawab lewat telepon', 'waktu orang lain'],
          ['Tiket perbaikan setelah rilis', 'beberapa putaran'],
          ['Debat soal selera di rapat', 'satu sore'],
          ['Menunggu jadwal tim riset', 'berminggu-minggu']) +
        p('Baris keempat sering luput. Tanpa kejadian nyata, perdebatan tentang tata letak dimenangkan oleh orang yang paling yakin. Dengan satu kejadian, “wali murid tadi berhenti di sini” langsung mengubah arah obrolan.') },
      { id: 'ganti', title: 'Keyakinan yang lebih berguna', body:
        p('Coba ganti mitosnya dengan ini: ' + b('riset mencari arah, menonton membuka mata.') + ' Keduanya saling membutuhkan, dan yang kedua boleh dilakukan siapa saja yang ikut membuat.',
          'Supaya tidak tergelincir, pegang tiga batas ketika kamu menonton:') +
        ul('Tulis temuan sebagai kejadian: “satu wali murid berhenti di kolom kategori”. Jangan menulis “pengguna bingung”.',
          'Perbaiki langsung hal yang jelas keliru, seperti label bertumpuk atau tombol yang tertutup papan ketik.',
          'Bawa hal yang lebih besar, seperti mengubah seluruh alur izin, ke orang riset atau pemilik produk sebagai bahan pertanyaan.') +
        p('Kalau timmu punya periset, kabari sebelum menonton. Umumnya mereka senang melihat programmer tertarik. Mereka bisa memberi tahu siapa yang sudah terlalu sering dihubungi, dan mungkin punya catatan lama yang menjawab pertanyaanmu tanpa perlu mengganggu siapa pun.') },
      { id: 'benar', title: 'Kapan sebaiknya serahkan kepada ahlinya', body:
        p('Ada keadaan ketika mitos ini benar sepenuhnya. Kalau pemakainya anak-anak, pasien, korban kekerasan, atau orang yang sedang berada dalam tekanan, pengamatan yang ceroboh bisa merugikan mereka. Izin dan perlindungan datanya harus diurus oleh orang yang mengerti.',
          'Begitu pula ketika hasilnya akan dipakai untuk keputusan mahal. Menutup sebuah layanan karena tiga orang tampak bingung adalah kesimpulan yang tidak kuat. Di sana kamu butuh jumlah, keragaman peserta, dan cara bertanya yang benar.') },
      { id: 'mulai', title: 'Mulai dari orang yang paling dekat', body:
        p('Kamu tidak harus menemukan wali murid sungguhan besok pagi. Rekan dari bagian keuangan yang belum pernah melihat fiturmu sudah bisa memperlihatkan label yang membingungkan. Setelah itu baru cari orang yang keadaannya lebih mirip pemakai asli, karena rekan kantor tetap punya kebiasaan yang berbeda.',
          'Untuk izinnya, satu kalimat sudah cukup:') +
        quote('“Boleh aku lihat kamu mengisi formulir ini sekitar sepuluh menit? Yang sedang kuperiksa formulirnya. Kalau ada yang bikin berhenti, itu justru yang kucari.”') +
        p('Setelah satu kali mencoba, perhatikan cara kamu menulis kode berikutnya. Saat mengetik label tombol, kemungkinan besar wajah orang yang berhenti tadi ikut muncul. Tidak ada dokumen yang bisa menggantikan bayangan itu.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w04-23-menonton-tanpa-mengganggu',
    title: 'Lima Langkah Menonton Orang Memakai Aplikasi Tanpa Mengganggu',
    excerpt: 'Panduan sesi pengamatan dua puluh menit: meminta izin, memberi satu tugas, menahan diri, mencatat jeda, lalu memilih satu perbaikan yang layak dikerjakan.',
    tags: ['Pengujian', 'Pengguna'],
    lead: 'Kamu butuh satu orang, satu tugas, dan kesanggupan untuk diam. Contohnya memakai aplikasi penjemputan laundry, dan bisa kamu ganti dengan fiturmu sendiri.',
    sections: [
      { id: 'siapkan', title: 'Sebelum orangnya datang', body:
        p('Tulis satu tugas dalam bahasa sehari-hari. Hindari kata yang tertulis di layar, sebab itu sama saja dengan memberi contekan. Kalau tombolnya bertuliskan “Jadwalkan Penjemputan”, jangan memberi tugas “coba jadwalkan penjemputan”.') +
        vs('Memperbaiki kalimat tugas', 'Memberi contekan', 'Memberi keadaan',
          ['“Tekan Jadwalkan Penjemputan”', '“Cucianmu menumpuk, besok kamu di rumah sampai jam 9”'],
          ['“Pilih layanan Ekspres”', '“Kemeja itu mau dipakai lusa”'],
          ['“Cek menu Status”', '“Kamu mau tahu cucianmu sampai mana”']) +
        p('Siapkan juga HP yang berisi data wajar dan matikan notifikasi pribadimu. Kalau ada langkah pembayaran, gunakan lingkungan uji supaya orang itu tidak khawatir uangnya terpotong.') },
      { id: 'izin', title: 'Langkah 1 dan 2: izin, lalu satu tugas', body:
        p('Buka dengan tiga hal: apa yang akan dilakukan, siapa yang dinilai, dan haknya untuk berhenti. Contohnya: “Aku mau lihat aplikasi ini dipakai, sekitar sepuluh menit. Yang dinilai aplikasinya. Kalau mau berhenti, bilang saja.”',
          'Kalau kamu ingin merekam layar, minta izinnya terpisah dan jelaskan untuk apa rekamannya. Catatan tangan biasanya sudah cukup.',
          'Berikan tugasnya satu kali, lalu serahkan HP-nya. Tambahkan permintaan kecil: “Kalau bisa, sambil bilang apa yang sedang kamu cari.” Sebagian orang akan lupa bicara setelah beberapa detik, dan itu tidak apa-apa. Jarinya tetap bercerita.') },
      { id: 'diam', title: 'Langkah 3: diam dengan sopan', body:
        p('Orang akan menoleh kepadamu saat ragu. Diam total membuatnya merasa diuji, jadi siapkan jawaban yang hangat tetapi kosong dari petunjuk.') +
        chat('Menjawab tanpa menunjukkan jalan', 'Jawabannya mengembalikan keputusan kepada pemakai.',
          { who: 'Pemakai', text: 'Ini ditekan?' },
          { who: 'Kamu', text: 'Menurutmu, kalau ditekan apa yang terjadi?', me: true },
          { who: 'Pemakai', text: 'Harusnya milih jam. Tapi kok tulisannya “Slot”?' },
          { who: 'Kamu', text: 'Coba saja seperti kalau kamu sendirian.', me: true }) +
        p('Dari dua jawaban netral, kamu mendapat temuan yang sangat jelas: kata “Slot” tidak dipahami sebagai jam. Kalau tadi kamu menjawab “iya, tekan saja”, temuan itu hilang.',
          'Ada batasnya. Bila orang itu sudah tersangkut sekitar dua menit dan mulai kesal, bantu ia melewati bagian itu dan catat bahwa di situ ia butuh bantuan. Kamu sudah mendapat jawabannya.') },
      { id: 'catat', title: 'Langkah 4: catat jeda, bukan pendapatmu', body:
        p('Buat tiga kolom sebelum mulai. Kolom terakhir dibiarkan kosong sampai sesi berakhir, supaya kamu tidak sibuk menafsirkan ketika seharusnya memperhatikan.') +
        table(['Di layar mana', 'Yang dilakukan', 'Dugaan (isi nanti)'],
          ['Pilih waktu', 'Berhenti, membaca “Slot” dua kali', 'Istilahnya asing'],
          ['Alamat', 'Mengetik “pagar hijau” di kolom nomor', 'Tidak ada tempat untuk patokan'],
          ['Selesai', 'Kembali, membuka lagi pesanannya', 'Belum yakin sudah tersimpan']) +
        p('Tulis cepat dan apa adanya. Jangan mencatat “tidak teliti” atau “gaptek”, karena kata seperti itu menutup kasusnya. Kalau orang mengetik patokan di kolom nomor, ia sedang memberi tahu cara kurir menemukan rumahnya.') },
      { id: 'tutup', title: 'Langkah 5: satu pertanyaan, satu perbaikan', body:
        p('Setelah tugasnya rampung, tanyakan: “Bagian mana yang membuatmu ragu?” Lalu dengarkan sampai habis. Pertanyaan ini lebih baik daripada “gampang, kan?”, yang hampir pasti dijawab “gampang” demi kesopanan.',
          'Ucapkan terima kasih, dan jangan membela rancanganmu. Begitu kamu menjelaskan kenapa dulu dibuat begitu, orang akan berhenti jujur.',
          'Dari tiga catatan tadi, pilih satu yang akan dibereskan lebih dulu. Mengganti “Slot” menjadi “Jam jemput” selesai dalam beberapa menit. Kolom patokan butuh perubahan data dan layar kurir, jadi masuk ke tiket tersendiri. ' + b('Satu perbaikan yang benar-benar tayang') + ' membuat orang mau ditonton lagi lain kali.') },
      { id: 'daftar', title: 'Lembar yang bisa kamu bawa', body:
        checks('Sesi menonton, dua puluh menit',
          'Tugas ditulis sebagai keadaan, tanpa kata yang ada di tombol.',
          'Izin diminta dan hak untuk berhenti disebut.',
          'Tidak menunjuk layar selama tugas berlangsung.',
          'Jeda, langkah mundur, dan tangkapan layar dicatat.',
          'Satu pertanyaan penutup diajukan tanpa membela diri.',
          'Satu perbaikan dipilih dan dijadwalkan.') +
        p('Metode ini cocok untuk menemukan sandungan. Untuk membandingkan dua rancangan atau mengukur kecepatan, kamu butuh lebih banyak orang dan cara yang lebih ketat. Untuk mengetahui apakah kata “Slot” membingungkan, dua atau tiga orang sudah cukup membuatmu yakin untuk mengubahnya.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w04-24-saat-ingin-merebut-hp',
    title: 'Momen Ketika Kamu Ingin Merebut HP-nya',
    excerpt: 'Rasa gemas saat melihat orang salah menekan tombol menyimpan petunjuk tentang rancanganmu. Telusuri lewat empat pertanyaan dan akhiri dengan satu langkah.',
    tags: ['Refleksi', 'Pengguna'],
    lead: '“Bukan yang itu, Bu. Yang kanan.” Kalau kalimat seperti itu pernah hampir keluar dari mulutmu, ada bahan belajar yang bagus di sana.',
    sections: [
      { id: 'ingat', title: 'Panggil satu momen', body:
        p('Pilih satu kejadian nyata. Mungkin ibumu mencoba aplikasi arisan yang kamu buat untuk warga. Mungkin teman kos memakai halaman pembayaran buatanmu, atau rekan dari divisi lain membuka laporan yang kamu rancang.',
          'Ingat bagian ketika tanganmu ingin maju. Tombol apa yang ia tekan? Apa yang ia cari? Tulis dalam satu kalimat, tanpa kata “seharusnya”. Contohnya: “Ibu menekan gambar celengan, padahal daftar iuran ada di garis tiga di pojok.”',
          'Kalau kamu belum pernah mengalaminya sama sekali, catat itu sebagai jawaban. Artinya semua yang kamu ketahui tentang pemakaimu masih berasal dari cerita atau perkiraan.') },
      { id: 'gemas', title: 'Pertanyaan 1: apa yang kamu rasakan pertama kali?', body:
        p('Perasaan pertama sering menunjukkan siapa yang kamu anggap salah.') +
        table(['Yang terlintas', 'Yang mungkin sedang terjadi'],
          ['“Kok begitu saja tidak tahu?”', 'Kamu mengukur orang lain dengan pengetahuanmu'],
          ['“Aduh, malu”', 'Kamu menyamakan aplikasi dengan harga dirimu'],
          ['“Oh, dia melihatnya begitu”', 'Kamu sedang belajar'],
          ['“Dia memang gaptek”', 'Kamu menutup kasus sebelum diperiksa']) +
        p('Semua reaksi itu manusiawi. Yang penting adalah apa yang kamu lakukan sesudahnya. Rasa malu bisa berubah menjadi perbaikan, dan bisa juga berubah menjadi alasan untuk tidak menonton siapa pun lagi.') },
      { id: 'alasan', title: 'Pertanyaan 2: apa alasan masuk akal di balik tindakannya?', body:
        p('Orang jarang menekan sembarangan. Gambar celengan tampak seperti tempat uang, dan iuran adalah uang. Dari sudut itu, pilihan ibumu sangat logis. Garis tiga di pojok tidak mengatakan apa pun tentang iuran.',
          'Coba susun kalimat pembelaan untuk orang itu: “Ia menekan ___ karena di layar terlihat seperti ___.” Kalau kamu bisa mengisinya, kamu sudah memegang usulan perbaikan. Kalau kamu belum bisa, masih ada yang perlu ditanyakan kepadanya.',
          'Latihan ini juga mengurangi rasa gemasmu. Sulit merasa kesal pada tindakan yang alasannya sudah kamu tulis sendiri.') },
      { id: 'ubah', title: 'Pertanyaan 3: setelah itu, apa yang berubah?', body:
        p('Letakkan kejadianmu pada peta kecil ini. Sumbu datarnya tentang kamu, sumbu tegaknya tentang aplikasinya.') +
        quad('Setelah momen itu', 'Kotak yang disorot adalah tujuan: orangnya terbantu, dan orang berikutnya juga.',
          ['Kamu membantu langsung', 'Kamu menahan diri'], ['Aplikasi diubah', 'Aplikasi tetap'],
          [['Terbantu dua kali', 'Orangnya lancar, tetapi kamu tidak tahu ia bisa sendiri atau tidak'], ['Belajar', 'Sandungannya jelas dan sudah dibereskan'], ['Jadi pemandu', 'Kamu akan ditelepon lagi'], ['Hanya tahu', 'Catatan ada, belum dipakai']], 1) +
        p('Banyak orang mendarat di kiri bawah, dan itu wajar. Ketika keluarga kesulitan, membantu adalah hal yang baik. Masalahnya hanya satu: bantuanmu tidak ikut terpasang di HP warga lain yang memakai aplikasi yang sama.') },
      { id: 'ulang', title: 'Pertanyaan 4: siapa lagi yang mengalaminya diam-diam?', body:
        p('Ibumu bisa memanggilmu dari ruang sebelah. Anggota arisan yang lain tidak. Mereka mungkin bertanya kepada tetangga, mencatat iuran di buku, atau berhenti memakai aplikasinya tanpa pamit.',
          'Sebutkan dua orang yang keadaannya mirip dengan orang yang kamu tonton, dan perkirakan jalan memutar yang mereka pakai. Kamu boleh salah menebak. Tujuannya membuatmu sadar bahwa satu momen yang kamu lihat punya saudara yang tidak kelihatan.',
          b('Kalau jawabanmu “tidak ada, hanya dia”') + ', uji dengan satu orang lagi sebelum percaya. Dua orang dengan sandungan yang sama sudah cukup kuat untuk mengubah label atau letak tombol.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Pilih sesuai jawabanmu tadi:') +
        ol('Belum pernah menonton siapa pun: minta satu orang terdekat mencoba satu tugas, sepuluh menit, tanpa kamu beri petunjuk.',
          'Pernah menonton dan selalu membantu: ulangi, dan kali ini letakkan kedua tanganmu di bawah meja.',
          'Punya catatan yang belum dipakai: ubah satu label sekarang juga.',
          'Sudah mengubahnya: tunjukkan hasilnya kepada orang yang sama, lalu perhatikan apakah jarinya masih berhenti.') +
        fig('Dari gemas ke perbaikan', 'Satu putaran penuh bisa selesai dalam satu sore untuk perubahan sekecil label.',
          row(node('Gemas', 'tangan ingin maju'), arr(), node('Alasan', 'terlihat seperti apa?', true), arr(), node('Ubah', 'satu hal saja'), arr(), node('Tonton lagi', 'masih berhenti?'))) +
        p('Simpan juga kalimat pertama yang kamu tulis tadi. Suatu hari, saat rancanganmu sendiri terasa sudah jelas, kalimat itu mengingatkan bahwa celengan pernah terlihat jauh lebih masuk akal daripada menu buatanmu.') },
    ],
  },
];
