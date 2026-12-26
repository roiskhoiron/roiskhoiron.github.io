import { p, ul, ol, b, c, pre, table, fig, node, arr, row, story, vs, checks, chat, iceberg, screens, anatomy, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w17-19-sentuhan-yang-tidak-masuk-catatan',
    title: 'Satu Sentuhan yang Tidak Pernah Masuk Catatan',
    excerpt: 'Semua langkah sudah ditulis, tetapi bugnya tidak mau muncul. Sering kali yang hilang adalah satu gerakan kecil yang dianggap terlalu sepele untuk disebut.',
    tags: ['Debugging', 'Testing'],
    lead: 'Petugas pendaftaran klinik memanggil pasien yang salah, padahal ia yakin sudah memilih nama yang benar. Ia memang memilih nama yang benar. Yang terjadi sesudahnya yang tidak ia ceritakan.',
    sections: [
      { id: 'laporan', title: 'Laporan yang jujur dan tidak lengkap', body:
        p('Laporannya rapi: buka daftar pasien, cari “sit”, pilih Siti, tekan Panggil. Layar tunggu malah menampilkan nama Joko. Kamu mengikuti empat langkah itu sepuluh kali dan Siti selalu terpanggil.',
          'Di titik ini mudah sekali menyimpulkan bahwa petugasnya salah tekan. Tahan dulu. Mintalah rekaman layar, atau duduklah di sebelahnya selama beberapa pasien. Yang kamu cari adalah selisih antara cerita dan kejadian.',
          'Begitu ditonton pelan, selisihnya terlihat. Setelah memilih Siti dan sebelum menekan Panggil, jarinya menyentuh tanda silang di kotak pencarian. Daftar kembali penuh. Baru kemudian ia menekan Panggil.') +
        story('Lima sentuhan, empat yang dilaporkan', 'Contoh. Langkah keempat tidak ada di laporan karena pelakunya sendiri tidak sadar.',
          { at: '1', title: 'Buka daftar', text: 'Ada 60 pasien hari itu.' },
          { at: '2', title: 'Cari “sit”', text: 'Tersisa tiga nama, Siti di baris kedua.' },
          { at: '3', title: 'Pilih Siti', text: 'Centang muncul.', mood: 'up' },
          { at: '4', title: 'Hapus pencarian', text: 'Daftar kembali berisi 60 nama.', tag: 'tidak dilaporkan', mood: 'down' },
          { at: '5', title: 'Tekan Panggil', text: 'Yang terpanggil baris kedua: Joko.' }) },
      { id: 'mengapa', title: 'Mengapa langkah itu luput', body:
        p('Mengosongkan pencarian terasa seperti merapikan meja. Tujuannya sudah tercapai, namanya sudah dicentang, jadi sisa ketikan dibersihkan. Di kepala petugas itu tidak dihitung sebagai langkah, sama seperti kamu tidak menyebut “mematikan lampu kamar” saat bercerita tentang perjalanan ke kantor.',
          'Gerakan semacam ini banyak jenisnya: menutup papan ketik, menggulir sebentar, menarik layar untuk memuat ulang, berpindah ke aplikasi lain lalu kembali. Semuanya mengubah keadaan layar. Tidak satu pun terasa seperti pekerjaan.',
          'Karena itu, saat bertanya kepada pelapor, jangan berhenti di “langkahnya apa saja?”. Tanyakan juga “apa yang biasanya dilakukan di antara memilih dan menekan tombol?”. Pertanyaan tentang celah menghasilkan jawaban yang berbeda dari pertanyaan tentang urutan.') },
      { id: 'penyebab', title: 'Apa yang terjadi di dalam layar', body:
        p('Setelah langkah kelima ketemu, penyebabnya cepat terbaca. Saat Siti dipilih, aplikasi menyimpan posisinya: baris kedua. Posisi itu benar selama daftar berisi tiga nama. Begitu pencarian dihapus, baris kedua diisi orang lain, sementara catatan aplikasinya tetap “baris kedua”.') +
        pre(`// saat dipilih
barisTerpilih = 1        // hitungan mulai dari 0

// saat tombol Panggil ditekan
panggil(daftarTampil[barisTerpilih])`) +
        p(`Tidak ada baris yang terlihat keliru kalau dibaca sendiri-sendiri. Kesalahannya ada pada waktu. ${c('daftarTampil')} saat memilih dan ${c('daftarTampil')} saat memanggil adalah dua daftar yang berbeda, dan angka satu dibawa dari yang pertama ke yang kedua.`,
          'Pembetulannya adalah menyimpan tanda pengenal pasien, misalnya nomor rekam medis, lalu mencari pasien itu berdasarkan tanda pengenalnya ketika tombol ditekan.') },
      { id: 'data', title: 'Mengapa kamu tidak menemukannya lebih awal', body:
        p('Lihat data ujimu. Kalau isinya lima pasien, kamu tidak pernah perlu mencari. Kalau tidak mencari, tidak ada yang perlu dihapus. Seluruh jalur itu tertutup oleh daftar yang terlalu pendek.',
          'Ukuran data mengubah kebiasaan orang. Dengan lima nama mereka melihat. Dengan enam puluh nama mereka mencari. Dengan enam ribu nama mereka mulai menyaring per dokter dan mengurutkan menurut jam. Setiap kebiasaan membawa sentuhan tambahan yang tidak pernah terjadi di komputermu.',
          'Maka sebelum mencoba meniru bug, samakan dulu dua hal dengan keadaan pelapor: banyaknya data dan caranya bekerja. Memakai data palsu dengan jumlah yang mirip sudah cukup. Data pasien asli tidak perlu dan tidak pantas disalin ke laptopmu.') },
      { id: 'cara', title: 'Cara memburu langkah yang hilang', body:
        ol(`${b('Rekam dari awal.')} Nyalakan perekam sebelum percobaan pertama, dan aktifkan penanda sentuhan di layar kalau ponselmu punya pilihan itu.`,
          `${b('Putar sangat pelan.')} Berhenti setiap kali ada yang berubah di layar, lalu tulis apa yang menyebabkannya.`,
          `${b('Bandingkan dengan catatan.')} Lingkari sentuhan yang ada di video dan tidak ada di laporan.`,
          `${b('Ulangi dengan sentuhan itu.')} Kalau bugnya muncul beberapa kali berturut-turut, kamu punya kandidat kuat.`,
          `${b('Ulangi tanpa sentuhan itu.')} Kalau bugnya lenyap, hubungannya terbukti.`) +
        p('Langkah terakhir sering dilewati karena rasa lega datang terlalu cepat. Padahal tanpa perbandingan itu, kamu baru tahu bahwa bugnya bisa muncul. Kamu belum tahu sentuhan mana yang memicunya.') },
      { id: 'batas', title: 'Ketika rekaman tidak menolong', body:
        p('Sebagian pemicu tidak kelihatan di layar. Sambungan yang terputus sesaat, tugas latar yang berjalan pukul dua belas, atau dua petugas yang mengubah data yang sama dari komputer berbeda. Untuk kasus seperti itu, cocokkan jam di rekaman dengan catatan di server.',
          'Rekaman juga bisa memuat nama, nomor telepon, atau keluhan pasien. Minta izin, rekam dengan data contoh bila bisa, dan hapus setelah selesai.',
          'Untuk bug lain yang bergantung pada tangan manusia, rekaman beberapa detik sering lebih banyak bercerita daripada laporan satu halaman. Kalau hari ini ada tiket yang kamu tandai “tidak bisa ditiru”, buka lagi dan cari celahnya: apa yang dilakukan orang itu di antara dua langkah yang ia tulis?') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w17-20-setengah-detik-sebelum-tombol',
    title: 'Setengah Detik Sebelum Tombol Ditekan',
    excerpt: 'Kamu menonton rekaman bugmu sendiri dan melihat jempolmu melakukan sesuatu yang tidak kamu ingat. Begini memanfaatkan sepuluh menit setelah momen itu.',
    tags: ['Debugging', 'Rekaman Layar'],
    lead: 'Videonya cuma dua puluh detik. Kamu sudah menontonnya tiga kali tanpa menemukan apa pun, lalu di putaran keempat jempol di layar bergerak ke arah yang tidak kamu duga.',
    sections: [
      { id: 'momen', title: 'Jempol itu milikmu', body:
        p('Kasusnya aplikasi pemesanan kursi bioskop. Kamu memilih kursi C7, membayar, dan tiket yang keluar bertuliskan C9. Kejadiannya sekali saja, dan untungnya sedang direkam.',
          'Menurut catatanmu, urutannya jelas: pilih jam tayang, pilih kursi, bayar. Di video, ada satu gerakan lagi. Setelah kursi C7 berwarna hijau, dua jarimu mencubit layar untuk mengecilkan denah. Baru setelah itu kamu menekan Bayar.',
          'Rasanya aneh. Kamu yang melakukannya, kamu pula yang bersumpah tidak melakukan apa-apa. Rasa aneh ini berharga karena menunjukkan tepat di mana catatanmu berlubang.') +
        screens('Tiga potongan dari video yang sama', 'Contoh. Potongan tengah tidak ada di catatanmu.',
          { name: 'Detik 8', state: 'ok', text: 'C7 dipilih, warnanya hijau.' },
          { name: 'Detik 9', state: 'loading', text: 'Denah dicubit sampai mengecil.' },
          { name: 'Detik 11', state: 'error', text: 'Tiket terbit untuk C9.' }) },
      { id: 'sebenarnya', title: 'Yang sebenarnya sedang terjadi', body:
        p('Tangan bekerja lebih cepat daripada niat. Mengecilkan denah adalah cara melihat keseluruhan ruangan sebelum yakin. Kamu tidak memutuskan melakukannya, jadi kamu juga tidak mencatatnya.',
          'Ada godaan untuk menganggap gerakan itu tidak penting. “Masa cuma dicubit?” Justru kalimat dengan kata “cuma” patut diperiksa lebih dulu. Mengecilkan denah berarti aplikasi menggambar ulang, dan menggambar ulang berarti menghitung lagi letak setiap kursi. Kalau ada yang disimpan menurut letak di layar, di situlah ia bisa bergeser.',
          'Perhatikan bahwa ini masih dugaan. Video menunjukkan urutan kejadian. Hubungan sebab akibatnya harus dibuktikan lewat percobaan.') },
      { id: 'tanda', title: 'Tanda bahwa ada langkah yang hilang', body:
        p('Kamu tidak perlu menunggu sampai putaran keempat. Beberapa petunjuk biasanya muncul lebih awal:') +
        ul('Mengikuti catatan sendiri menghasilkan hal yang berbeda dari rekaman.',
          'Bug muncul saat kamu bekerja cepat dan menghilang saat kamu bekerja hati-hati.',
          'Rekan kerja bisa memunculkannya, sedangkan kamu tidak, padahal langkah tertulisnya sama.',
          'Ada jeda di video yang tidak bisa kamu jelaskan, misalnya tiga detik antara memilih dan membayar.',
          'Tampilan layar sebelum tombol ditekan sedikit berbeda dari yang kamu bayangkan.') +
        p('Petunjuk kedua paling sering menipu. Orang yang sedang memburu bug menekan layar dengan sangat tertib. Ketertiban itu menghapus kebiasaan yang justru memicunya.') },
      { id: 'menit', title: 'Sepuluh menit pertama', body:
        ol(`${b('Menit 1: simpan aslinya.')} Salin video ke folder tiket dengan jam dan versi aplikasinya. Jangan memotong atau menimpanya.`,
          `${b('Menit 2 sampai 4: tonton seperempat kecepatan.')} Tulis semua sentuhan, juga yang terasa konyol, seperti menggulir dua sentimeter.`,
          `${b('Menit 5: tandai yang baru.')} Beri bintang pada sentuhan yang belum ada di catatan.`,
          `${b('Menit 6 sampai 8: tiru dengan sentuhan itu.')} Pakai jam tayang dan kursi yang sama. Lakukan tiga kali.`,
          `${b('Menit 9: tiru tanpa sentuhan itu.')} Tiga kali juga, dengan hal lain tetap sama.`,
          `${b('Menit 10: tulis hasilnya.')} Dua baris sudah cukup.`) +
        chat('Dua baris di kanal tim', 'Contoh. Fakta dan dugaan dipisahkan supaya tidak ada yang salah mengutip.',
          { who: 'Kamu', text: 'C7 jadi C9 bisa diulang 3 dari 3 kalau denah dicubit setelah memilih. Tanpa dicubit: 0 dari 3.', me: true },
          { who: 'Kamu', text: 'Penyebabnya belum tahu. Dugaan: kursi disimpan menurut letak di layar. Aku cek sekarang.', me: true },
          { who: 'Rekan', text: 'Aku coba di tablet ya, denahnya lebih besar.' }) },
      { id: 'jebakan', title: 'Tiga jebakan setelah merasa menemukan', body:
        p(`${b('Langsung membuka kode.')} Kamu sudah punya petunjuk, tangan gatal. Kalau tiruan belum berhasil beberapa kali, kamu bisa menghabiskan sore untuk membetulkan bagian yang tidak bersalah.`,
          `${b('Mengira hanya cubitan yang memicu.')} Memutar ponsel, membuka panel promo, atau mengganti ukuran huruf mungkin menggambar ulang denah juga. Coba satu dua saudaranya sebelum menulis kesimpulan.`,
          `${b('Menghapus rekaman.')} Setelah langkahnya diketahui, video terasa tidak perlu. Simpan sampai perbaikannya dirilis, karena ia bukti seperti apa keadaan sebelum diperbaiki.`,
          'Ketiganya datang dari rasa lega yang sama. Kamu sudah lama mencari, jadi petunjuk pertama terasa seperti jawaban terakhir. Beri jarak lima menit, ambil minum, lalu baca lagi dua baris yang kamu tulis tadi.') },
      { id: 'kalau-kosong', title: 'Kalau tidak ada yang aneh di video', body:
        p('Kadang kamu menonton sampai mata pegal dan setiap sentuhan cocok dengan catatan. Itu juga hasil. Pemicunya kemungkinan berada di luar layar: jaringan, waktu, akun, atau orang lain yang memesan kursi di saat yang sama.',
          'Catat jam kejadiannya sampai ke detik, lalu cari di catatan server pada jam itu. Kursi yang diambil dua orang bersamaan punya jejak di sana, dan tidak akan pernah terlihat di ponselmu.',
          'Entah berisi kejutan atau tidak, rekaman itu sudah bekerja. Ia memindahkan pencarianmu dari ingatan ke sesuatu yang bisa diputar ulang. Lain kali, tekan tombol rekam sebelum percobaan pertama, supaya setengah detik itu tidak lewat begitu saja.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w17-21-posisi-berubah-identitas-tetap',
    title: 'Posisi Bisa Berubah, Identitas Tetap',
    excerpt: 'Menyimpan pilihan sebagai “baris kedua” terlihat aman sampai daftarnya disaring. Kenali beda posisi, nama, dan ID, serta kapan masing-masing boleh dipakai.',
    tags: ['Identitas Data', 'Frontend'],
    lead: '“Tolong ambilkan buku ketiga dari kiri.” Kalimat itu berfungsi dengan baik, asalkan tidak ada yang menyentuh rak sebelum temanmu sampai di sana.',
    sections: [
      { id: 'rak', title: 'Rak buku dan nomor panggil', body:
        p('Perpustakaan menyelesaikan masalah ini jauh sebelum ada aplikasi. Setiap buku diberi nomor yang ditempel di punggungnya. Rak boleh digeser, buku boleh dipinjam dan dikembalikan, tetapi nomornya ikut ke mana pun buku itu pergi.',
          '“Ketiga dari kiri” menjelaskan sebuah tempat pada suatu saat. Nomor di punggung buku menjelaskan bukunya. Keduanya bisa menunjuk benda yang sama hari ini, dan benda yang berbeda satu jam lagi.',
          'Daftar di layar adalah rak yang jauh lebih sibuk. Ia berubah setiap kali seseorang mengetik di kotak pencarian, mengganti urutan, atau ketika data baru masuk dari server.') },
      { id: 'prinsip', title: 'Prinsipnya', body:
        p(`Kalau sebuah pilihan harus bertahan lebih lama daripada tampilan yang melahirkannya, simpan ${b('identitas')} bendanya. Posisi hanya boleh dipakai selama kamu yakin susunannya tidak berubah di antara “dipilih” dan “dipakai”.`) +
        pre(`// rapuh: arti angkanya bergantung pada isi daftar
const terpilih = 1
pinjam(daftarTampil[terpilih])

// tahan: dicari dari data lengkap
const terpilihId = 'BK-0417'
const buku = semuaBuku.find(b => b.id === terpilihId)
if (buku) pinjam(buku)`) +
        p('Ada dua perubahan di potongan kedua. Yang disimpan adalah ID, dan pencariannya dilakukan di data lengkap. Kalau kamu mencari ID di daftar yang sedang disaring, bukunya bisa “tidak ditemukan” hanya karena sedang tersembunyi.',
          `Baris ${c('if')} juga penting. Dengan posisi, hampir selalu ada sesuatu di baris kedua, jadi kesalahan berjalan mulus tanpa suara. Dengan ID, buku yang sudah dihapus akan menghasilkan kosong, dan kamu mendapat kesempatan untuk berhenti serta memberi tahu pengguna.`) },
      { id: 'tiga', title: 'Posisi, nama, dan ID', body:
        p('Setelah meninggalkan posisi, banyak orang tergoda memakai nama. Nama lebih baik, tetapi punya kelemahan sendiri.') +
        table(['Penanda', 'Bertahan saat', 'Gagal saat'],
          ['Posisi', 'Susunan daftar tidak berubah', 'Disaring, diurutkan, ditambah'],
          ['Nama atau judul', 'Disaring dan diurutkan', 'Ada dua yang sama, atau namanya diperbaiki'],
          ['Nomor telepon, email', 'Selama pemiliknya tidak ganti', 'Diganti, atau dipakai bersama'],
          ['ID buatan sistem', 'Semua perubahan di atas', 'Datanya dihapus lalu dibuat ulang']) +
        p('ID yang baik tidak punya arti selain menunjuk satu benda. Begitu ia memuat makna, misalnya kode kelas di nomor siswa, seseorang suatu hari akan meminta nomornya diganti karena siswanya pindah kelas.') },
      { id: 'tempat', title: 'Tempat posisi diam-diam menyelinap', body:
        ul(`${b('Kunci baris di antarmuka.')} Memakai urutan sebagai ${c('key')} di React atau kerangka sejenis bisa membuat isi kolom ketikan menempel ke baris yang salah setelah daftar berubah.`,
          `${b('Tautan dan pemberitahuan.')} Tautan “pesanan ke-3” membuka pesanan lain setelah ada pesanan baru di atasnya.`,
          `${b('Halaman berikutnya.')} Meminta “lewati 20 data pertama” bisa mengulang atau melompati baris ketika data masuk di sela dua permintaan.`,
          `${b('Impor lembar kerja.')} “Kolom keempat adalah harga” runtuh begitu seseorang menyisipkan kolom.`,
          `${b('Aksi massal.')} Baris yang dicentang disimpan sebagai angka, lalu dihapus setelah daftar dimuat ulang.`) +
        p('Yang terakhir paling mahal, sebab tindakannya sering tidak bisa dibatalkan.') },
      { id: 'domain-lain', title: 'Contoh dari luar layar', body:
        p('Titipan di stasiun memakai karcis bernomor. Petugas tidak mengingat “koper milik orang yang berdiri kedua di antrean”, sebab antrean bergerak. Di rumah sakit, identitas pasien dicocokkan lewat gelang, tidak cukup lewat nomor ranjang, karena pasien bisa dipindahkan.') +
        vs('Cara menunjuk yang sama maksudnya', 'Menurut tempat', 'Menurut bendanya',
          ['Pasien di ranjang 4', 'Nama dan nomor di gelang'], ['Mobil di petak B12', 'Nomor polisi'], ['Koper paling atas', 'Karcis titipan'], ['Baris kedua', 'ID data']) +
        p('Di semua contoh itu, tempat tetap berguna untuk menemukan bendanya dengan cepat. Kepastiannya datang dari pencocokan identitas sebelum bertindak.',
          'Aplikasi bisa meniru pembagian kerja itu. Biarkan orang menunjuk baris dengan jarinya, lalu begitu ditunjuk, segera terjemahkan menjadi ID sebelum disimpan ke mana pun.') },
      { id: 'batas', title: 'Kapan posisi justru benar', body:
        p('Posisi tidak selalu salah. Tombol “foto berikutnya” memang bicara tentang urutan. “Tiga teratas” di papan peringkat memang tentang tempat, siapa pun yang mengisinya. Dan pada daftar tetap yang tidak pernah berubah selama layar terbuka, angka urutan sama amannya.',
          'ID pun punya batas. Ia menjamin bendanya sama, dan tidak berjanji apa pun tentang isinya. Harga buku bisa berubah di antara memilih dan membayar. Server tetap perlu memeriksa ulang harga, stok, dan hak akses ketika tindakan sampai.',
          'Cara mengujinya cepat. Untuk setiap angka urutan yang disimpan di kodemu, tanyakan: apa yang terjadi kalau satu data masuk di baris paling atas sekarang juga? Kalau jawabannya “yang terpilih jadi orang lain”, kamu sudah menemukan tempat yang perlu dibetulkan.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w17-22-aku-ingat-persis-langkahnya',
    title: '“Aku Ingat Persis Langkahnya”',
    excerpt: 'Ingatan menyimpan tujuan dan membuang gerakan. Itulah mengapa langkah yang ditulis dengan yakin sering gagal memunculkan bug yang sama untuk kedua kali.',
    tags: ['Debugging', 'Laporan Bug'],
    lead: 'Coba tulis urutan sentuhan yang kamu lakukan terakhir kali mengirim uang lewat ponsel. Setelah itu lakukan lagi sambil direkam, lalu bandingkan keduanya.',
    sections: [
      { id: 'terasa', title: 'Mengapa keyakinan ini terasa wajar', body:
        p('Kejadiannya baru semenit yang lalu. Kamu sendiri yang melakukannya, dengan tanganmu sendiri, sambil memperhatikan layar. Kalau ada orang yang tahu urutannya, tentu kamu.',
          'Daftar yang kamu tulis juga terdengar meyakinkan: buka menu Transfer, pilih penerima, isi nominal, masukkan PIN. Setiap langkah mengantar ke langkah berikutnya. Tidak ada lubang yang terasa.',
          'Kerapian itulah masalahnya. Yang kamu tulis adalah rencana yang masuk akal, dan otak dengan senang hati menyajikan rencana sebagai ingatan.') +
        iceberg('Laporan empat langkah', 'Contoh dari satu transfer. Bagian bawah baru terlihat saat rekamannya diputar.', 'Transfer, penerima, nominal, PIN',
          'Salah pilih bank, lalu kembali', 'Menempel nominal dari obrolan', 'Pindah ke aplikasi pesan sebentar', 'Menutup papan ketik', 'Menekan Lanjut dua kali') },
      { id: 'kerja', title: 'Yang dibuang oleh ingatan', body:
        p('Gerakan yang sudah menjadi kebiasaan tidak meminta perhatian. Karena tidak diperhatikan, gerakan itu jarang tersimpan. Coba ingat, pintu mana yang kamu kunci lebih dulu pagi tadi, atau apakah kamu menggulir layar sebelum menekan tombol.',
          'Ada tiga jenis langkah yang paling mudah hilang. Pertama, pembatalan: kembali, menghapus ketikan, memilih ulang. Karena sudah “dibetulkan”, ia terasa tidak pernah terjadi. Kedua, perpindahan: membuka aplikasi lain lalu kembali. Ketiga, menunggu: layar dibiarkan beberapa menit karena ada yang mengajak bicara.',
          'Ketiganya mengubah keadaan aplikasi. Formulir yang ditinggal lama bisa kehabisan sesi. Nominal yang ditempel bisa membawa spasi atau titik. Pilihan bank yang lama bisa masih menempel setelah tombol kembali.') },
      { id: 'harga', title: 'Harga dari percaya pada ingatan', body:
        p(`${b('Pelapor tersinggung.')} Kamu mengikuti langkahnya, tidak terjadi apa-apa, lalu menulis “di sini normal”. Di telinga pelapor itu terdengar seperti tuduhan mengarang.`,
          `${b('Waktu habis di jalur yang salah.')} Kamu mengulang empat langkah itu dengan berbagai ponsel, berbagai akun, dan berbagai nominal, sementara pemicunya ada pada langkah kelima yang tidak tertulis.`,
          `${b('Pembetulan salah alamat.')} Setelah lama tidak ketemu, orang mulai menambal apa saja yang terlihat mencurigakan. Bugnya kebetulan tidak muncul selama beberapa hari, tambalannya mendapat pujian, dan penyebab aslinya tetap tinggal di sana.`,
          `${b('Tiket ditutup dengan alasan keliru.')} “Tidak bisa ditiru” lalu dibaca orang sebagai “tidak ada”. Padahal yang terbukti hanya bahwa daftar langkahnya belum lengkap.`) +
        dots('Seberapa lengkap tiap sumber', 'Gambaran kasar untuk membandingkan, tidak diukur.',
          ['Ingatan setelah sehari', 1, 'Tujuan ingat, gerakan hilang.'],
          ['Ingatan setelah semenit', 2, 'Urutan utama ada, pembatalan hilang.'],
          ['Ditemani sambil mencoba', 3, 'Terlihat, tetapi pelakunya jadi lebih tertib.'],
          ['Catatan kejadian aplikasi', 4, 'Rapi, sebatas yang dipasang untuk dicatat.'],
          ['Rekaman layar', 5, 'Semua yang tampak, termasuk yang konyol.']) },
      { id: 'ganti', title: 'Yang lebih berguna untuk dipegang', body:
        p('Anggap setiap daftar langkah sebagai draf, termasuk milikmu sendiri. Orang yang melewatkan langkah tidak sedang berbohong. Ia melaporkan apa yang ia tahu, dan sebagian memang tidak ia ketahui.',
          'Sikap ini mengubah kalimatmu kepada pelapor. Bandingkan dua balasan berikut.') +
        vs('Membalas laporan transfer gagal', 'Menguji orangnya', 'Melengkapi langkahnya',
          ['“Yakin langkahnya begitu?”', '“Boleh diulang sambil direkam?”'], ['“Di saya normal.”', '“Langkah ini belum memunculkannya di saya.”'], ['“Pasti salah tekan.”', '“Sempat kembali atau pindah aplikasi?”']) +
        p('Ketika meminta rekaman dari aplikasi yang menyangkut uang, ingatkan untuk menutup PIN, kode sekali pakai, dan saldo. Beberapa aplikasi keuangan sengaja memblokir perekaman layar demi keamanan. Kalau begitu, minta diceritakan pelan-pelan sambil benar-benar mengulanginya, lalu tanyakan setiap jeda. Untuk menguji, gunakan akun percobaan dan jangan pernah meminta PIN siapa pun.') },
      { id: 'kapan-benar', title: 'Kapan ingatan sudah cukup', body:
        p('Kalau bugnya muncul setiap kali tombol ditekan, tidak perlu ritual apa pun. Tombol Simpan yang selalu menampilkan error bisa dilaporkan dalam satu kalimat, dan kamu akan melihatnya di percobaan pertama.',
          'Begitu juga ketika pesan errornya sudah menyebut baris kode yang bermasalah. Mengejar rekaman di situ hanya menunda pekerjaan.',
          'Rekaman mulai sepadan pada saat langkah tertulis diikuti dan hasilnya tidak sama. Ketidakcocokan itu tanda yang jelas. Daripada mengulang daftar yang sama lebih keras, cari dari mana daftar itu berasal, lalu ganti sumbernya dengan yang tidak punya kebiasaan melupakan.',
          'Sebagai latihan ringan, rekam dirimu sendiri memakai fitur yang baru kamu buat selama satu menit. Tulis langkahnya dari ingatan lebih dulu, baru putar videonya. Selisih di antara keduanya adalah ukuran seberapa banyak yang bisa hilang dari laporan orang lain.',
          'Lakukan latihan itu bersama satu rekan kalau bisa. Orang yang menonton videomu akan menunjuk gerakan yang bahkan setelah diputar ulang pun masih kamu anggap biasa.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w17-23-periksa-daftar-yang-bisa-disaring',
    title: 'Memeriksa Daftar yang Bisa Dicari dan Disaring',
    excerpt: 'Pemeriksaan lima belas menit untuk halaman yang punya daftar, kotak pencarian, dan tombol aksi, lengkap dengan contoh kasir toko dan tabel hasilnya.',
    tags: ['Testing', 'UI'],
    lead: 'Pilih satu halaman di aplikasimu yang punya daftar, kotak pencarian, dan tombol yang melakukan sesuatu. Kemungkinan besar halaman itu belum pernah diuji dengan urutan yang dipakai orang sungguhan.',
    sections: [
      { id: 'contoh', title: 'Bahan uji: layar stok toko kelontong', body:
        p('Kita pakai layar stok sebuah toko kelontong sebagai contoh. Isinya daftar barang, kotak pencarian, pilihan urutan (nama atau stok), dan dua tombol: Ubah Harga dan Hapus.',
          'Pertanyaan yang ingin dijawab hanya satu: setelah daftar berubah bentuk, apakah tombol masih mengenai barang yang tadi dipilih? Kalau tidak, pemilik toko bisa menaikkan harga gula padahal yang ia pilih adalah garam.',
          'Kesalahan seperti itu jarang langsung dilaporkan. Harganya tersimpan tanpa pesan error, dan baru ketahuan ketika pembeli memprotes di kasir beberapa hari kemudian. Saat itu tidak ada lagi yang ingat pernah menyentuh kotak pencarian.') },
      { id: 'siapkan', title: 'Langkah 1: siapkan data yang menjebak', body:
        p('Daftar tiga barang tidak cukup. Buat sekitar tiga puluh barang di lingkungan uji, dengan sifat berikut:') +
        ul('Beberapa nama mengandung potongan kata yang sama, misalnya “Gula Pasir”, “Gula Merah”, “Gula Batu”.',
          'Dua barang bernama persis sama dengan ukuran berbeda, supaya kamu tahu apakah aplikasi mengandalkan nama.',
          'Barang yang akan kamu pilih tidak berada di posisi yang sama antara daftar lengkap dan hasil pencarian.',
          'Ada stok kosong dan harga yang belum diisi.') +
        p('Syarat ketiga paling penting. Kalau “Gula Merah” kebetulan berada di baris kedua pada kedua daftar, bug posisi akan lolos tanpa kelihatan.') },
      { id: 'jalankan', title: 'Langkah 2: jalankan urutan dasarnya', body:
        ol('Ketik “gula” di kotak pencarian.', 'Pilih Gula Merah, yang tampil di baris kedua.', 'Hapus tulisan di kotak pencarian.', 'Tekan Ubah Harga.', 'Baca nama barang di jendela yang terbuka.') +
        fig('Titik rawannya ada di tengah', 'Contoh. Daftar berganti isi di antara memilih dan menekan tombol.',
          row(node('Cari', '3 barang tampil'), arr(), node('Pilih', 'Gula Merah, baris 2'), arr(), node('Hapus pencarian', '30 barang tampil', true), arr(), node('Ubah Harga', 'Barang yang mana?'))) +
        p('Jangan berhenti di jendela yang terbuka. Isi harga baru, simpan, muat ulang halaman, lalu periksa barang mana yang harganya berubah. Kadang judul jendelanya benar sementara data yang dikirim ke server salah.',
          'Kalau urutan dasar ini sudah gagal, catat dan tetap lanjutkan ke langkah berikutnya. Kamu perlu tahu seluas apa kerusakannya sebelum mulai membetulkan. Kalau lulus, jangan buru-buru tenang, karena baru satu cara daftar berubah yang kamu coba.') },
      { id: 'variasi', title: 'Langkah 3: ganti satu hal', body:
        p('Pencarian hanya salah satu cara daftar berubah. Ulangi pola yang sama, dengan langkah ketiga diganti. Catat hasilnya seperti ini.') +
        table(['Setelah memilih', 'Seharusnya', 'Hasil contoh'],
          ['Hapus pencarian', 'Gula Merah', 'Garam (salah)'],
          ['Urutkan menurut stok', 'Gula Merah', 'Minyak (salah)'],
          ['Pindah halaman lalu kembali', 'Gula Merah atau kosong', 'Gula Merah'],
          ['Tab lain menambah barang', 'Gula Merah', 'Belum dicoba'],
          ['Ganti kata pencarian', 'Gula Merah atau kosong', 'Tetap tercentang, tak terlihat']) +
        p('Baris terakhir menarik. Barangnya benar, tetapi pengguna tidak bisa melihat apa yang sedang terpilih. Menekan Hapus dalam keadaan itu berbahaya walaupun datanya tepat.') },
      { id: 'putuskan', title: 'Langkah 4: putuskan perilaku yang benar', body:
        p('Beberapa hasil menuntut keputusan lebih dulu, sebab “benar” belum pernah ditulis. Saat barang yang dipilih tersembunyi oleh pencarian baru, pilihannya kira-kira ada dua.') +
        ul(`${b('Batalkan pilihan.')} Sederhana dan aman. Cocok untuk toko yang mengubah barang satu per satu.`,
          `${b('Pertahankan dan tampilkan.')} Cocok untuk memilih banyak barang dari beberapa pencarian. Layar harus menulis “4 barang dipilih, 3 tidak tampil” dan memberi jalan untuk melihatnya.`) +
        p('Apa pun yang dipilih, sebutkan nama bendanya di jendela konfirmasi. “Hapus Gula Merah 500 g?” memberi kesempatan terakhir bagi mata pengguna. “Hapus barang terpilih?” tidak memberi apa-apa.') },
      { id: 'daftar', title: 'Daftar periksa yang bisa disalin', body:
        checks('Untuk setiap halaman dengan daftar',
          'Data uji cukup panjang sampai orang perlu mencari.',
          'Pilih, hapus pencarian, jalankan aksi: bendanya tetap sama.',
          'Pilih, ganti urutan, jalankan aksi: bendanya tetap sama.',
          'Data baru masuk saat ada yang terpilih: bendanya tetap sama.',
          'Dua benda bernama sama tidak tertukar.',
          'Hasil diperiksa setelah halaman dimuat ulang.',
          'Konfirmasi menyebut nama bendanya.') +
        p('Mulailah dari halaman yang tombolnya paling merugikan kalau salah sasaran: hapus, bayar, kirim, ubah harga. Halaman yang hanya menampilkan detail bisa menunggu.',
          'Pemeriksaan ini punya batas. Ia tidak menguji hak akses, kecepatan, atau dua kasir yang bekerja bersamaan. Kalau ada baris yang gagal, tulis urutan terpendeknya di tiket sebelum menutup halaman. Besok, urutan itulah yang akan kamu ubah menjadi tes otomatis.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w17-24-kebiasaan-jempol-yang-tidak-kamu-sadari',
    title: 'Kebiasaan Jempol yang Tidak Kamu Sadari',
    excerpt: 'Menutup papan ketik, menekan simpan dua kali, menggulir lalu kembali. Tinjau kebiasaanmu sendiri dan lihat bug apa yang ia buka atau sembunyikan.',
    tags: ['Refleksi', 'Kebiasaan'],
    lead: 'Letakkan ponselmu sebentar dan bayangkan membuka aplikasi yang paling sering kamu pakai. Jempolmu sudah punya rencana sebelum kamu selesai membayangkannya.',
    sections: [
      { id: 'mengapa', title: 'Mengapa kebiasaanmu perlu diperiksa', body:
        p('Sebagai pembuat aplikasi, kamu memakai buatanmu sendiri puluhan kali sehari. Lama-lama tanganmu menemukan jalur yang selalu berhasil dan berhenti mencoba jalur lain. Tanpa sengaja, kamu menghindari bug.',
          'Pengguna datang membawa kebiasaan dari tempat lain. Mereka menarik layar untuk memuat ulang karena terbiasa di aplikasi berita. Mereka menekan tombol kembali milik ponsel, padahal kamu menyediakan tombol sendiri di pojok kiri atas.',
          'Pertanyaan di bawah ini mengajakmu melihat jarak antara dua kebiasaan itu. Jawab dengan contoh yang nyata, walau kecil.') },
      { id: 'satu', title: 'Apa yang kamu lakukan sebelum menekan simpan?', body:
        p('Ambil satu formulir, misalnya mengisi jurnal kelas di aplikasi sekolah. Rekam dirimu mengisinya sekali, lalu perhatikan beberapa detik terakhir.') +
        ul(`${b('Kamu menutup papan ketik dulu.')} Mungkin karena tombol Simpan pernah tertutup olehnya. Pengguna baru belum tahu trik itu dan bisa mengira tombolnya tidak ada.`,
          `${b('Kamu menggulir ke atas untuk mengecek.')} Kamu tidak sepenuhnya percaya isiannya bertahan. Dari mana keraguan itu datang?`,
          `${b('Kamu langsung menekan simpan.')} Bagus. Sekarang coba dengan sengaja menutup papan ketik, memutar layar, dan kembali sekali sebelum menyimpan.`) },
      { id: 'dua', title: 'Tombol apa yang kamu tekan dua kali?', body:
        p('Menekan dua kali biasanya berarti yang pertama tidak memberi tanda. Kalau kamu sendiri melakukannya, pengguna dengan sambungan lambat pasti melakukannya lebih sering.',
          'Lihat apa akibatnya. Kalau jurnal kelas tersimpan dobel, kebiasaanmu sudah menemukan bug yang belum dilaporkan. Kalau tidak terjadi apa-apa, cari tahu alasannya: apakah tombolnya memang dikunci selama menyimpan, atau kamu hanya beruntung karena jaringan kantormu cepat?') +
        anatomy('Satu kebiasaan, dibaca sebagai laporan', 'Contoh kalimat tentang diri sendiri yang ternyata berisi informasi untuk tim.',
          ['Aku selalu', 'Terjadi terus, jadi mudah diulang.'],
          ['menekan simpan dua kali', 'Tindakan yang tidak ada di skenario uji.'],
          ['karena tidak yakin', 'Layar kurang memberi tanda.'],
          ['yang pertama masuk', 'Akibat yang harus diperiksa: data dobel.']) },
      { id: 'tiga', title: 'Jalur apa yang sengaja kamu hindari?', body:
        p('Setiap aplikasi punya bagian yang diam-diam dijauhi pembuatnya. Kamu tahu daftar murid lambat kalau disaring per angkatan, jadi kamu mencari lewat nama. Kamu tahu tombol kembali kadang mengosongkan isian, jadi kamu memakai menu.',
          'Kebiasaan ini berharga karena ia adalah daftar bug yang belum pernah ditulis. Orang yang baru bergabung biasanya menemukannya di hari pertama, lalu diberi tahu, “Oh, jangan lewat situ.” Kalimat itu patut dicatat setiap kali terdengar.',
          'Kalau kamu merasa tidak menghindari apa pun, tanyakan kepada rekan yang duduk di dekatmu. Kebiasaan sendiri sulit dilihat, sedangkan kebiasaan orang lain langsung kelihatan aneh.') },
      { id: 'empat', title: 'Kapan terakhir kamu melihat orang lain memakainya?', body:
        p('Jawaban atas pertanyaan ini menunjukkan seberapa banyak yang mungkin belum kamu ketahui.') +
        table(['Jawabanmu', 'Yang mungkin terjadi', 'Coba lakukan'],
          ['Pekan ini', 'Kamu punya bahan segar', 'Tulis dua gerakan yang mengejutkan'],
          ['Beberapa bulan lalu', 'Kebiasaan mereka mungkin sudah berubah', 'Minta satu orang memakainya sepuluh menit'],
          ['Saat demo saja', 'Kamu melihat jalur yang sudah dilatih', 'Diam dan jangan menuntun'],
          ['Belum pernah', 'Semua dugaanmu berasal dari tanganmu', 'Mulai dari satu guru atau satu kasir']) +
        p('Saat mengamati, tahan keinginan untuk membantu. Begitu kamu berkata “tekan yang biru”, kebiasaan aslinya hilang dan yang tersisa adalah kepatuhan.') },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        p('Kalau jawabanmu penuh trik kecil, aplikasimu sedang dititipi beban yang seharusnya ia tanggung sendiri. Setiap trik adalah calon perbaikan, atau paling tidak calon catatan.',
          'Urutkan trik itu dari yang paling sering kamu ajarkan kepada orang baru. Yang berada di urutan pertama biasanya sudah menghabiskan waktu paling banyak orang, hanya saja tidak pernah tercatat sebagai masalah.',
          'Kalau kamu sulit menemukan contoh, jangan simpulkan bahwa semuanya mulus. Rekam satu menit pemakaian biasa, lalu hitung sentuhan yang tidak akan kamu sebut kalau diminta bercerita. Angkanya hampir tidak pernah nol.',
          'Ada juga batas yang wajar. Tidak semua kebiasaan harus dilayani, dan tidak semua gerakan aneh berujung bug. Yang layak diperiksa lebih dulu adalah kebiasaan yang terjadi tepat sebelum tindakan penting: menyimpan nilai, mengirim pesan ke orang tua murid, menghapus data.') },
      { id: 'langkah', title: 'Satu langkah untuk hari ini', body:
        p('Pilih satu kebiasaanmu dari daftar di atas, lalu lakukan kebalikannya. Kalau kamu selalu menutup papan ketik, biarkan terbuka. Kalau kamu selalu mencari lewat nama, saringlah per angkatan. Kalau kamu selalu memakai tombol di layar, tekan tombol kembali milik ponsel.',
          'Lakukan selama lima menit dengan perekam menyala. Hal pertama yang membuatmu berkata “lho” adalah tiket berikutnya. Tulis langkahnya selagi videonya masih ada, dan serahkan urusan mengingat kepada rekaman itu.') },
    ],
  },
];
