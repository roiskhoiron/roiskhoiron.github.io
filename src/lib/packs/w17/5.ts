import { p, ul, ol, b, c, pre, table, fig, node, arr, row, loop, story, vs, checks, chat, receipt, cycle, quad, anatomy, hub } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w17-25-langkah-bug-menjadi-penjaga',
    title: 'Dari Langkah Bug Menjadi Penjaga yang Tidak Lupa',
    excerpt: 'Langkah untuk memunculkan bug sudah di tangan. Sebelum membetulkan kodenya, ubah langkah itu menjadi tes yang akan berjaga setelah kamu lupa.',
    tags: ['Testing', 'Debugging'],
    lead: 'Pembetulannya mungkin sepuluh menit. Justru karena sependek itu, orang tergoda melewatkan satu pekerjaan yang nilainya bertahan jauh lebih lama.',
    sections: [
      { id: 'titik', title: 'Kamu berada di titik yang enak', body:
        p('Aplikasi laundry menandai cucian yang salah sebagai selesai. Setelah seharian mencari, urutannya ketemu: pilih pesanan, ganti urutan daftar dari “terbaru” ke “paling mendesak”, lalu tekan Tandai Selesai. Pesanan yang berubah adalah milik pelanggan lain.',
          'Kamu tahu penyebabnya, kamu bisa memunculkannya kapan saja, dan kamu bisa membayangkan baris yang harus diganti. Ini saat terbaik untuk menulis tes, karena semua bahannya sedang segar. Besok pagi sebagian detailnya sudah menguap.',
          'Tes yang dimaksud adalah program kecil yang melakukan ulang urutan tadi dan memeriksa hasilnya. Ia akan dijalankan setiap kali ada yang mengubah kode, oleh komputer yang tidak pernah bosan.') },
      { id: 'urutan', title: 'Tulis tesnya dulu, lihat ia gagal', body:
        p('Bentuknya mengikuti cerita bugnya: keadaan awal, tindakan, lalu satu pemeriksaan.') +
        pre(`const nama =
  'pesanan terpilih tetap sama setelah urutan diganti'
test(nama, () => {
  const layar = bukaDaftar([
    { id: 'L1', nama: 'Sari',  siapJam: 17 },
    { id: 'L2', nama: 'Tomo',  siapJam: 10 },
  ])
  layar.pilih('Sari')
  layar.urutkan('paling mendesak')
  layar.tandaiSelesai()

  expect(layar.yangSelesai()).toEqual(['L1'])
})`) +
        p(`Ini contoh ringkas. ${c('bukaDaftar')} dan kawan-kawannya adalah pembantu yang kamu tulis sendiri di atas alat tes pilihanmu. Jalankan sebelum mengubah kode aplikasi. Hasilnya harus merah, dan pesannya harus menyebut L2 di tempat yang mestinya L1.`,
          'Setelah itu barulah kodenya dibetulkan: simpan ID pesanan, jangan nomor barisnya. Jalankan lagi. Hijau.') +
        fig('Urutan kerjanya', 'Kotak yang disorot paling sering dilewati.',
          row(node('Tulis tes', 'Dari langkah bug'), arr(), node('Merah', 'Bug tertangkap', true), arr(), node('Betulkan', 'Simpan ID'), arr(), node('Hijau', 'Terbukti')),
          loop('Langsung hijau sebelum dibetulkan? Tesnya belum meniru bugnya.')) },
      { id: 'untung', title: 'Apa yang kamu dapat dari itu', body:
        p(`${b('Bukti.')} Tanpa tes merah, kamu hanya punya perasaan bahwa pembetulannya tepat. Dengan pasangan merah lalu hijau, perubahan hasilnya jelas disebabkan oleh perubahanmu.`,
          `${b('Dokumentasi yang bisa dijalankan.')} Orang yang setahun lagi bertanya mengapa pilihan disimpan dengan ID tidak perlu menebak. Ia bisa mengganti barisnya dan melihat sendiri apa yang rusak.`,
          `${b('Keberanian merapikan.')} Layar daftar pasti akan dirombak. Tes ini memberi tahu dalam hitungan detik kalau perombakan itu menghidupkan bug lama.`) },
      { id: 'saudara', title: 'Cari saudaranya', body:
        p('Bug ini lahir dari satu cara berpikir: mengingat pilihan lewat baris. Cara berpikir jarang dipakai sekali. Telusuri bagian lain yang bekerja dengan daftar yang sama. Mungkin tombol Batalkan Pesanan dan tombol Cetak Nota memakai catatan baris yang persis sama.',
          'Setiap saudara yang terbukti bermasalah berhak atas tesnya sendiri. Jangan dijejalkan ke satu tes raksasa, sebab saat gagal kamu tidak akan tahu tombol yang mana.',
          'Di sinilah taksiran sepuluh menit berubah. Membetulkan satu baris memang sepuluh menit. Menulis tes, menelusuri saudara, dan membetulkan semuanya bisa menjadi dua hari. Sampaikan perubahan itu lebih awal, lengkap dengan alasannya.') +
        receipt('Isi sebenarnya dari “sepuluh menit”', 'Contoh perkiraan. Angka di tempatmu akan berbeda.', 'Sekitar dua hari',
          ['Membetulkan satu baris', '10 menit'], ['Menulis tes pertama', 'Dua jam'], ['Menelusuri pola yang sama', 'Setengah hari'], ['Dua tombol lain', 'Setengah hari'], ['Memeriksa data yang telanjur salah', 'Setengah hari']) },
      { id: 'data', title: 'Yang tidak bisa diperbaiki oleh kode', body:
        p('Kode yang benar mulai berlaku sejak dirilis. Pesanan yang kemarin salah ditandai tetap salah. Ada pelanggan yang mendapat pesan “cucian siap diambil” padahal belum dicuci, dan ada cucian yang terlewat karena dianggap selesai.',
          'Cari data yang mungkin terkena, betulkan yang bisa dibetulkan, dan hubungi orang yang dirugikan. Cukup jelaskan apa yang terjadi, apa akibatnya bagi mereka, dan apa yang sudah kamu lakukan. Tes hijau tidak menggantikan percakapan itu.',
          'Kerjakan ini sebelum merayakan tes yang hijau. Data yang salah terus menua, dan pelanggan yang datang untuk mengambil cucian tidak peduli apakah kodenya sudah dijaga.') },
      { id: 'harga', title: 'Harga yang terus dibayar', body:
        p('Tes juga kode. Ia harus dibaca, dirawat, dan kadang patah tanpa ada bug, misalnya karena tulisan tombolnya diganti. Tes yang menekan layar sungguhan juga lebih lambat daripada tes yang memanggil satu fungsi.',
          'Kurangi bebannya dengan menulis di lapisan serendah mungkin yang masih bisa memunculkan bug. Kalau kesalahannya ada di fungsi pemilih, uji fungsinya. Kalau kesalahannya ada di pertemuan antara pencarian, daftar, dan tombol, tes layar memang diperlukan.',
          'Tidak setiap bug layak mendapat tes. Salah ketik di label cukup dibetulkan. Yang layak dijaga adalah bug yang menyentuh uang, data orang, atau yang pernah kembali. Untuk yang seperti itu, biasakan bertanya sebelum menutup tiket: kalau baris ini suatu hari dikembalikan seperti semula, siapa yang akan berteriak?') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w17-26-kenapa-belum-dibetulkan',
    title: '“Kenapa Belum Dibetulkan?”',
    excerpt: 'Kamu sudah tahu baris yang salah, dan rekan di sebelah heran kamu malah menulis tes. Begini membaca situasinya dan menjawab tanpa berceramah.',
    tags: ['Testing', 'Kerja Tim'],
    lead: 'Ada tatapan khas yang kamu terima ketika penyebab bug sudah ditemukan, tetapi yang terbuka di editormu malah berkas lain.',
    sections: [
      { id: 'adegan', title: 'Dua orang, satu layar, dua dugaan', body:
        p('Voucher ongkir di aplikasi belanja dipotong dua kali kalau pembeli mengganti alamat setelah memasangnya. Penyebabnya sudah jelas: potongan dihitung ulang tanpa menghapus yang lama. Pembetulannya tiga baris.',
          'Rekanmu melihat kamu mengetik di berkas tes dan bertanya, dengan tulus.') +
        chat('Percakapan di meja', 'Pertanyaannya wajar. Jawabannya cukup dua kalimat.',
          { who: 'Rekan', text: 'Itu kan sudah ketemu. Kenapa belum dibetulkan?' },
          { who: 'Kamu', text: 'Sebentar, mau lihat dia gagal dulu. Biar yakin yang kubetulkan memang yang ini.', me: true },
          { who: 'Rekan', text: 'Berapa lama?' },
          { who: 'Kamu', text: 'Dua puluh menit. Kalau lewat, aku kabari.', me: true }) },
      { id: 'sebenarnya', title: 'Apa yang sedang ditawar', body:
        p('Di permukaan, kalian berbicara tentang waktu. Di bawahnya, kalian memegang dua pengertian berbeda tentang “sudah ketemu”. Bagi rekanmu, penyebab yang masuk akal sudah cukup. Bagimu, penyebab itu masih dugaan sampai ada yang membuktikannya.',
          'Keduanya punya alasan. Voucher yang terpotong dua kali berarti toko rugi setiap jam, sehingga dorongan untuk segera menutupnya sehat. Di sisi lain, penjelasan yang masuk akal sering ternyata hanya sebagian dari cerita. Bisa saja mengganti kurir juga memotong dua kali, lewat jalur kode yang berbeda.',
          'Ada pula perbedaan yang tidak terucap. Rekanmu mungkin pernah melihat “mau bikin tes dulu” berubah menjadi tiga hari tanpa kabar. Kamu mungkin pernah membetulkan bug yang sama dua kali. Masing-masing membawa pengalaman yang masuk akal, dan sebutan waktu yang jelas menenangkan keduanya.',
          'Jadi sambutlah pertanyaan itu. Ia mengingatkanmu bahwa ada orang yang menunggu, dan bahwa langkah ini perlu dibatasi waktunya.') },
      { id: 'tanda', title: 'Tanda kamu perlu melihat merah dulu', body:
        ul('Bugnya pernah “dibetulkan” sebelumnya, lalu kembali.',
          'Kamu menjelaskan penyebabnya dengan kata “kayaknya” atau “mestinya”.',
          'Pembetulannya menyentuh perhitungan yang dipakai halaman lain.',
          'Untuk mencobanya dengan tangan, kamu harus melewati banyak langkah: masuk, isi keranjang, pasang voucher, ganti alamat.',
          'Kesalahannya diam-diam. Tidak ada layar error, hanya angka yang keliru.') +
        p('Kalau tidak satu pun cocok, misalnya hanya salah tulis nama kota, betulkan saja. Memaksakan ritual pada pekerjaan kecil membuat orang enggan melakukannya pada pekerjaan yang benar-benar perlu.') },
      { id: 'menit', title: 'Sepuluh menit pertama', body:
        story('Dari pertanyaan sampai layar merah', 'Contoh pembagian waktu untuk bug voucher.',
          { at: 'Menit 1', title: 'Cek kerugian', text: 'Masih terjadi sekarang? Kalau besar, matikan voucher dulu.', tag: 'aman dulu', mood: 'up' },
          { at: 'Menit 2', title: 'Sebut batas waktu', text: 'Beri tahu tim: tes dulu, dua puluh menit.' },
          { at: 'Menit 3–7', title: 'Tulis tes kecil', text: 'Ongkir 20.000, voucher 5.000, ganti alamat, periksa totalnya.' },
          { at: 'Menit 8', title: 'Jalankan', text: 'Harus merah dengan angka 10.000 padahal mestinya 15.000.', mood: 'down' },
          { at: 'Menit 10', title: 'Betulkan', text: 'Sekarang tiga baris itu punya sasaran.', mood: 'up' }) +
        p('Baca angka pada pesan kegagalannya, jangan hanya warnanya. Angka 10.000 berarti voucher memang dipotong dua kali. Kalau pesannya “alamat tidak ditemukan”, tesmu merah karena persiapannya kurang, dan itu belum membuktikan apa-apa.',
          'Kalau di menit kesepuluh tesnya masih belum berjalan, jangan diam-diam menambah waktu. Kabari, lalu pilih: lanjut sepuluh menit lagi, atau betulkan dulu dan coba dengan tangan. Batas yang kamu sebut di awal baru berguna kalau kamu sendiri yang menjaganya.') },
      { id: 'jawab', title: 'Kalimat yang bisa kamu pakai', body:
        table(['Situasi', 'Kalimat'],
          ['Rekan heran', '“Mau lihat dia gagal dulu, supaya tahu obatnya kena.”'],
          ['Atasan menunggu', '“Voucher sudah kumatikan. Pembetulannya siang ini, lengkap dengan penjaganya.”'],
          ['Ada yang mendesak rilis', '“Bisa rilis sekarang tanpa tes. Risikonya jalur ganti kurir belum terperiksa. Tesnya menyusul sore ini.”'],
          ['Kamu macet menulis tes', '“Tesnya lebih sulit dari dugaan. Kubetulkan dulu, kucoba dengan tangan, dan kucatat utangnya.”']) +
        p('Kalimat ketiga dan keempat mengakui bahwa urutan ini boleh dilanggar. Yang penting pelanggarannya disebutkan, berikut kapan utangnya dibayar. Utang yang tidak punya tanggal biasanya tidak pernah lunas.') },
      { id: 'sesudah', title: 'Setelah hijau', body:
        p('Tunjukkan hasilnya kepada rekan yang bertanya tadi. Niatnya berbagi pemandangan: ini tesnya sebelum dibetulkan, ini sesudahnya. Melihat satu contoh lebih meyakinkan daripada mendengar penjelasan panjang tentang pentingnya pengujian.',
          'Mungkin ia lalu bertanya, “Kalau voucher diskonnya bagaimana?” Pertanyaan itu bagus dan sekarang murah dijawab. Salin tesnya, ganti jenis vouchernya, jalankan.',
          'Simpan juga hasil percobaan itu di keterangan perubahan: jalur yang sudah diperiksa, dan jalur yang belum. Peninjau tidak perlu menebak, dan rekan yang tadi bertanya punya jawaban tertulis kalau suatu hari ia yang ditanya.',
          'Lain kali kamu yang berada di posisi melihat orang lain menunda pembetulan, coba tanyakan, “Sudah kelihatan gagalnya?” Pertanyaan itu membantu lebih banyak daripada “kapan selesai?”, dan jawabannya akan memberitahumu keduanya.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w17-27-tes-yang-belum-pernah-gagal',
    title: 'Tes yang Belum Pernah Gagal Belum Membuktikan Apa Pun',
    excerpt: 'Tes hijau bisa berarti kodenya benar, bisa juga berarti tesnya tidak memeriksa apa-apa. Melihatnya gagal sekali membedakan keduanya.',
    tags: ['Testing', 'Konsep'],
    lead: 'Alarm asap di dapurmu tidak pernah berbunyi sejak dipasang. Kabar baik, atau baterainya habis? Dari kesunyiannya saja, kamu tidak bisa tahu.',
    sections: [
      { id: 'sunyi', title: 'Sunyi punya dua arti', body:
        p('Karena itulah alarm asap punya tombol uji. Menekannya menjawab pertanyaan yang tidak bisa dijawab oleh kesunyian: kalau ada asap, apakah benda ini akan berbunyi?',
          'Tes otomatis persis sama. Warna hijau berarti “tidak ada pemeriksaan yang gagal”. Itu bisa terjadi karena kodenya benar. Bisa juga karena pemeriksaannya tidak pernah dijalankan, memeriksa hal lain, atau memakai data yang tidak pernah menyentuh bugnya.',
          'Melihat tes gagal ketika bugnya masih ada adalah cara menekan tombol uji itu.') +
        quad('Empat arti dari satu warna', 'Hanya melihat hijau tidak cukup untuk tahu kamu berada di kotak mana.',
          ['Tes hijau', 'Tes merah'], ['Bug ada', 'Bug tidak ada'],
          [['Tes buta', 'Bug lolos tanpa suara.'], ['Tes bekerja', 'Ini yang ingin kamu lihat dulu.'], ['Tujuan akhir', 'Dipercaya setelah pernah merah.'], ['Tes salah', 'Berteriak tanpa sebab.']], 1) },
      { id: 'prinsip', title: 'Prinsipnya dalam satu kalimat', body:
        p(`Untuk setiap bug, tulis tes ${b('sebelum')} membetulkannya, jalankan, dan pastikan ia gagal ${b('karena bug itu')}.`,
          'Bagian terakhir sering terlupa. Tes bisa merah karena nama berkas salah, server uji mati, atau datanya kurang satu kolom. Semua itu merah, dan tidak ada yang berhubungan dengan bugmu.',
          'Jadi baca pesannya. Misalkan bugnya adalah denda keterlambatan buku yang dihitung minus. Kegagalan yang benar berbunyi “seharusnya 0, didapat -2000”. Kegagalan yang berbunyi “tanggal tidak boleh kosong” memberi tahu bahwa persiapan tesmu belum beres.') },
      { id: 'hijau', title: 'Bagaimana tes bisa hijau padahal buta', body:
        p('Ini lebih mudah terjadi daripada yang dibayangkan. Contoh paling umum di JavaScript adalah lupa menunggu pekerjaan yang butuh waktu:') +
        pre(`test('denda tidak pernah minus', () => {
  hitungDenda(buku).then(d => {
    expect(d).toBe(0)   // terlambat diperiksa
  })
})                      // tes sudah dianggap selesai`) +
        p(`Tes itu selesai sebelum pemeriksaannya berjalan. Tambahkan ${c('async')} dan ${c('await')}, dan tiba-tiba ia bisa gagal. Bentuk lainnya:`) +
        ul('Data uji tidak memicu bug, misalnya semua buku dikembalikan terlambat sehingga dendanya memang positif.',
          'Bagian yang salah diganti tiruan. Kamu menguji tiruannya, sementara fungsi aslinya tidak tersentuh.',
          'Pemeriksaannya terlalu longgar, seperti “hasilnya berupa angka”. Minus dua ribu juga angka.',
          'Nilai yang diharapkan disalin dari keluaran program, lengkap dengan kesalahannya.') },
      { id: 'domain', title: 'Kebiasaan yang sama di tempat lain', body:
        p('Alat uji cepat yang memakai strip biasanya punya garis kontrol. Kalau garis itu tidak muncul, hasilnya tidak sah, apa pun yang terbaca di sebelahnya. Garis kontrol menjawab “apakah alat ini bekerja?”, terpisah dari “apa hasilnya?”.',
          'Tukang listrik yang teliti melakukan hal serupa. Sebelum mempercayai bahwa sebuah kabel mati, ia mencoba alat pengujinya pada sumber yang diketahui hidup. Kalau alatnya tidak menyala di sana, “tidak menyala” di kabel tadi tidak berarti apa-apa.') +
        vs('Bukti yang hilang tanpa uji alat', 'Yang terlihat', 'Yang belum terjawab',
          ['Alarm diam', 'Baterainya masih ada?'], ['Lampu penguji padam', 'Alatnya berfungsi?'], ['Tes hijau', 'Pernahkah ia merah?']) },
      { id: 'terlambat', title: 'Kalau kodenya telanjur dibetulkan', body:
        p('Kamu membaca ini setelah pembetulan masuk dan tesnya baru ditulis sesudahnya. Belum terlambat. Kembalikan sementara baris yang lama di komputermu, jalankan tes, lihat merahnya, lalu pasang lagi pembetulannya.',
          `Dengan Git, kamu bisa menyimpan tesnya lalu mengambil versi lama berkas yang dibetulkan lewat ${c('git restore --source')}. Jangan lupa mengembalikannya, dan periksa ${c('git diff')} sebelum menyimpan.`,
          'Cara ini juga berguna untuk tes lama yang kamu curigai. Rusak kodenya dengan sengaja di komputer sendiri: ganti tanda lebih besar menjadi lebih kecil. Kalau tidak ada tes yang protes, bagian itu ternyata tidak dijaga siapa pun.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti', body:
        p('Melihat merah membuktikan bahwa tesmu menangkap bug ini, dengan data ini. Ia tidak membuktikan bahwa semua bentuk bug serupa ikut tertangkap. Denda minus karena hari libur mungkin butuh tes tersendiri.',
          'Ada juga bug yang sulit dibuat merah secara konsisten, misalnya yang bergantung pada dua permintaan yang datang hampir bersamaan. Tes yang kadang merah kadang hijau malah membuat tim berhenti percaya. Untuk kasus seperti itu, kendalikan urutannya secara eksplisit di dalam tes, atau akui bahwa penjagaannya harus lewat batasan di basis data dan pemantauan.',
          'Saat kondisi darurat, menghentikan kerugian didahulukan. Pembetulan boleh masuk lebih awal, lalu tesnya menyusul dengan cara mengembalikan baris lama tadi.',
          'Mulai dari yang paling sederhana. Pada tes berikutnya yang kamu tulis, jangan puas dengan hijau pertama. Tanyakan kapan terakhir kali ia merah, dan kalau jawabannya “belum pernah”, tekan tombol ujinya.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w17-28-satu-tempat-beres-bug-selesai',
    title: '“Satu Tempat Sudah Dibetulkan, Berarti Selesai”',
    excerpt: 'Baris yang salah lahir dari cara berpikir, dan cara berpikir jarang dipakai sekali. Begini mencari saudaranya tanpa mengubah tiket kecil jadi proyek.',
    tags: ['Debugging', 'Kualitas Kode'],
    lead: 'Tiketnya berbunyi “jam berangkat salah di halaman tiket”. Kamu membetulkan halaman tiket, menutup tiketnya, dan tiga hari kemudian seseorang ketinggalan bus karena email pengingat.',
    sections: [
      { id: 'terasa', title: 'Mengapa terasa sudah selesai', body:
        p('Laporannya menyebut satu halaman. Kamu menemukan satu baris. Barisnya dibetulkan, halamannya benar, pelapornya berterima kasih. Semua bagian cerita sudah tertutup, jadi wajar kalau kepala ikut menutupnya.',
          'Ada juga alasan yang lebih mulia: kamu tidak ingin melebar. Kebiasaan menyelesaikan persis yang diminta adalah kebiasaan bagus. Mitos ini tumbuh dari situ, lalu melangkah satu kalimat terlalu jauh dengan menganggap pelapor sudah memeriksa semua tempat untukmu.',
          'Padahal pelapor hanya melaporkan tempat yang ia lihat.') },
      { id: 'sumber', title: 'Yang salah adalah sebuah anggapan', body:
        p('Kembali ke bus tadi. Jam berangkat disimpan di server dalam waktu universal, dan setiap tampilan harus mengubahnya ke waktu kota keberangkatan. Halaman tiket memakai waktu ponsel pembeli. Pembeli di Makassar yang memesan bus dari Surabaya melihat jam yang bergeser satu jam.',
          'Anggapannya: “waktu ponsel pembeli sama dengan waktu terminal”. Siapa pun yang menulis halaman tiket mungkin membawa anggapan itu ke email, ke pengingat, dan ke halaman ubah jadwal. Atau menyalin potongan kodenya, yang akibatnya sama saja.') +
        hub('Satu anggapan, banyak alamat', 'Contoh. Laporan yang masuk hanya menyebut nomor satu.', 'Jam ikut ponsel', 'anggapan yang keliru',
          ['Halaman tiket', 'Dilaporkan'], ['Email pengingat', 'Belum ada yang lapor'], ['Notifikasi', 'Dikirim satu jam meleset'], ['Ubah jadwal', 'Batas waktunya keliru'], ['Laporan harian', 'Penumpang tengah malam salah tanggal']) },
      { id: 'harga', title: 'Harga dari berhenti terlalu cepat', body:
        p(`${b('Akibatnya bisa lebih berat di tempat kedua.')} Jam yang salah di halaman tiket masih mungkin dicek ulang ke petugas. Pengingat yang datang terlambat satu jam berarti orangnya sudah ketinggalan.`,
          `${b('Aplikasi jadi tidak kompak.')} Setelah satu tempat dibetulkan, halaman tiket dan email kini menyebut jam berbeda. Sebelum dibetulkan, setidaknya keduanya salah bersama-sama. Penumpang sekarang tidak tahu mana yang harus dipercaya.`,
          `${b('Tiketnya datang lagi dengan nama lain.')} Orang berikutnya menerima laporan “email salah jam”, tidak tahu ada hubungannya dengan tiketmu, dan memulai pencarian dari nol.`,
          'Untuk penumpang, semua itu terlihat sebagai satu hal saja: aplikasi ini tidak bisa dipercaya soal jam. Setelah sekali ketinggalan, ia akan menelepon terminal setiap kali bepergian, walaupun kodenya sudah benar.') },
      { id: 'cari', title: 'Cara mencari saudaranya', body:
        ol(`${b('Tulis anggapannya dalam satu kalimat.')} Jangan menulis “salah di TicketPage”. Tulis “jam ditampilkan tanpa menyebut zona waktu kota”.`,
          `${b('Cari bentuk kodenya.')} Telusuri nama fungsi, nama kolom, dan potongan yang mirip. Cari ${c('toLocaleString')} tanpa pilihan ${c('timeZone')}, misalnya.`,
          `${b('Cari lewat datanya.')} Siapa saja yang membaca kolom jam berangkat? Termasuk laporan, ekspor, dan tugas terjadwal.`,
          `${b('Cari lewat sejarah.')} Lihat siapa yang menyalin baris itu dan kapan, untuk menemukan salinannya. Tujuannya menemukan kode, jangan mencari orang yang disalahkan.`,
          `${b('Urutkan menurut akibat.')} Mulai dari yang membuat orang rugi, baru yang sekadar tampak aneh.`) +
        table(['Tempat', 'Akibat kalau salah', 'Keputusan'],
          ['Email pengingat', 'Ketinggalan bus', 'Betulkan sekarang'],
          ['Ubah jadwal', 'Ditolak padahal masih boleh', 'Betulkan sekarang'],
          ['Laporan harian', 'Angka per tanggal bergeser', 'Tiket sendiri, pekan ini'],
          ['Halaman admin lama', 'Hampir tidak dibuka', 'Catat saja']) },
      { id: 'kapan', title: 'Kapan mitos ini benar', body:
        p('Kadang satu tempat memang satu-satunya. Salah ketik nama terminal di satu halaman tidak punya saudara. Kesalahan pada fungsi bersama yang dipakai semua halaman juga selesai di satu tempat, karena sumbernya memang satu.',
          'Mencari terlalu luas juga bisa merugikan. Pembetulan kecil yang mendesak tidak perlu menunggu seluruh aplikasi diperiksa. Rilis dulu yang membuat orang ketinggalan bus, lalu lanjutkan dengan sisanya sebagai pekerjaan terpisah.',
          'Hati-hati pula dengan “sekalian dirapikan”. Mengganti lima belas halaman dalam satu perubahan membuat peninjaunya lelah dan sulit dikembalikan kalau ada yang keliru. Pisahkan per tempat, masing-masing dengan alasan yang sama di pesannya.') },
      { id: 'pegang', title: 'Pegangan penggantinya', body:
        p('Ganti pertanyaan “barisnya sudah benar?” dengan “anggapan yang salah ini dipakai di mana lagi?”. Jawabannya boleh saja “tidak ada”, asalkan kamu sudah mencari.',
          'Batasi pencariannya, misalnya tiga puluh menit, lalu tulis hasilnya di tiket: tempat yang diperiksa, yang dibetulkan, dan yang sengaja ditinggal. Kalimat “email dan ubah jadwal ikut dibetulkan, laporan harian dibuatkan tiket sendiri” memberi orang berikutnya titik awal yang jelas.',
          'Kalau setelah dicari ternyata ada tiga salinan atau lebih, pertimbangkan membuat satu fungsi bersama untuk menampilkan jam keberangkatan. Dengan begitu anggapan yang benar tinggal di satu rumah, dan bug berikutnya cukup dibetulkan sekali.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w17-29-lima-baris-dari-langkah-ke-tes',
    title: 'Lima Langkah Mengubah Catatan Bug Menjadi Tes',
    excerpt: 'Ambil langkah untuk memunculkan bug, lalu terjemahkan sentuhan demi sentuhan menjadi tes otomatis. Contoh lengkap dari toko sayur online.',
    tags: ['Testing', 'Playwright'],
    lead: 'Di kiri ada catatan: cari, pilih, hapus pencarian, masukkan keranjang. Di kanan ada berkas tes yang masih kosong. Jarak keduanya lebih dekat daripada yang terlihat.',
    sections: [
      { id: 'bahan', title: 'Bahan awal: catatan bug yang sudah pasti', body:
        p('Contohnya toko sayur online. Pembeli mencari “bayam”, memilih Bayam Merah, menghapus pencarian, lalu menekan Masukkan Keranjang. Yang masuk ternyata Buncis. Urutan ini sudah dicoba lima kali dan selalu terjadi.',
          'Kalau urutanmu belum sekonsisten itu, tunda dulu bagian ini. Menulis tes untuk bug yang belum bisa diulang akan menghasilkan tes yang kadang merah kadang hijau, dan kamu tidak akan tahu siapa yang salah.') },
      { id: 'data', title: 'Langkah 1: sediakan data sekecil mungkin', body:
        p('Toko itu punya ratusan sayur. Tes tidak membutuhkannya. Cari jumlah terkecil yang masih memunculkan bug dengan mengurangi data sedikit demi sedikit.') +
        table(['Data', 'Bug muncul?', 'Pelajarannya'],
          ['300 sayur', 'Ya', 'Titik awal'],
          ['4 sayur', 'Ya', 'Jumlah besar tidak diperlukan'],
          ['Hanya 2 jenis bayam', 'Tidak', 'Daftar tidak berubah saat pencarian dihapus'],
          ['Buncis + 2 jenis bayam', 'Ya', 'Cukup satu sayur lain di atasnya']) +
        p('Tiga sayur: Buncis, Bayam Hijau, Bayam Merah, dalam urutan itu. Saat dicari, Bayam Merah ada di baris kedua. Di daftar penuh, baris kedua ditempati Bayam Hijau, jadi dengan data sekecil ini yang masuk keranjang adalah Bayam Hijau. Sayurnya berbeda dari laporan, penyebabnya sama. Itu wajar, karena yang kamu tiru adalah kesalahannya.') },
      { id: 'terjemah', title: 'Langkah 2: satu sentuhan, satu baris', body:
        p('Tulis setiap sentuhan sesuai urutan aslinya. Jangan menggabungkan atau merapikan. Contoh berikut memakai Playwright, dengan alamat dan tulisan tombol yang harus kamu sesuaikan.') +
        pre(`import { test, expect } from '@playwright/test'

const nama =
  'sayur terpilih tetap sama setelah pencarian dihapus'
test(nama, async ({ page }) => {
  await siapkanSayur([
    'Buncis', 'Bayam Hijau', 'Bayam Merah',
  ])
  await page.goto('/belanja')

  await page.getByLabel('Cari sayur').fill('bayam')
  await page.getByRole('radio',
    { name: 'Bayam Merah' }).check()
  await page.getByRole('button',
    { name: 'Hapus pencarian' }).click()
  await page.getByRole('button',
    { name: 'Masukkan Keranjang' }).click()

  await expect(page.getByTestId('isi-keranjang'))
    .toHaveText('Bayam Merah')
})`) +
        p(`${c('siapkanSayur')} adalah pembantu buatanmu untuk mengisi basis data uji. Elemen dicari lewat label dan tulisan yang dilihat pembeli, supaya tes tidak ikut patah hanya karena nama kelas CSS berubah.`) },
      { id: 'periksa', title: 'Langkah 3: periksa satu hasil saja', body:
        p('Kamu mungkin tergoda sekalian memeriksa harga total, jumlah barang, dan warna tombol. Tahan. Tes ini dibuat untuk satu kejadian, dan begitu gagal pesannya harus langsung menunjuk ke kejadian itu.',
          'Pilih hasil yang merugikan orang. Di sini yang merugikan adalah sayur yang salah masuk keranjang. Centang yang berpindah di layar hanyalah gejala antara.') +
        anatomy('Nama tes yang bisa dibaca sebagai kalimat', 'Saat gagal, nama inilah yang pertama kali dibaca orang.',
          ['sayur terpilih', 'Benda yang dijaga.'], ['tetap sama', 'Hasil yang diharapkan.'], ['setelah pencarian dihapus', 'Keadaan yang memicu bugnya.']) +
        p(`Bandingkan dengan ${c('test bug 482')}. Nomor tiket boleh ditaruh di komentar, tetapi nama tesnya harus menjelaskan diri sendiri ketika sistem tiketnya sudah berganti.`) },
      { id: 'jalan', title: 'Langkah 4 dan 5: gagal, betulkan, jalankan lagi', body:
        ol('Jalankan sebelum menyentuh kode aplikasi. Harus gagal, dengan pesan bahwa isi keranjang “Bayam Hijau”.',
          'Kalau malah lulus, bandingkan lagi dengan rekaman. Mungkin ada sentuhan yang belum tertulis atau urutan datanya berbeda.',
          'Kalau gagal dengan alasan lain, misalnya tombol tidak ditemukan, bereskan persiapannya dulu.',
          'Betulkan kode aplikasi, lalu jalankan lagi sampai hijau.',
          'Jalankan sepuluh kali berturut-turut. Tes baru yang goyah lebih baik ketahuan sekarang.') +
        p('Setelah hijau, tanyakan apakah tesnya bisa diturunkan ke lapisan yang lebih ringan. Kalau logika pemilihan sudah berada di satu fungsi, tes kecil terhadap fungsi itu berjalan jauh lebih cepat. Simpan versi layar bila yang rusak memang sambungan antarbagian.') },
      { id: 'templat', title: 'Templat dan batasnya', body:
        checks('Sebelum tes digabungkan',
          'Data ujinya sudah dikecilkan sampai tidak bisa dikurangi.',
          'Setiap sentuhan dari catatan bug punya barisnya sendiri.',
          'Hanya satu hasil yang diperiksa.',
          'Aku melihatnya gagal karena alasan yang benar.',
          'Lulus sepuluh kali berturut-turut setelah dibetulkan.',
          'Namanya bisa dimengerti orang yang tidak pernah membaca tiketnya.') +
        p('Hindari menambahkan jeda tetap seperti “tunggu tiga detik” agar tes lulus. Jeda membuat tes lambat dan tetap goyah di komputer yang lebih pelan. Tunggu keadaan tertentu muncul, seperti yang dilakukan pemeriksaan di atas.',
          'Cara ini paling cocok untuk bug dengan urutan sentuhan yang jelas. Bug tampilan yang meleset beberapa piksel, atau yang bergantung pada beban server, memerlukan alat lain. Untuk sisanya, ambil satu tiket lama yang langkahnya sudah lengkap dan coba terjemahkan. Yang pertama terasa lambat. Yang ketiga biasanya tinggal menyalin polanya.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w17-30-tes-dengan-nama-aneh',
    title: 'Tes dengan Nama Aneh dan Cerita di Baliknya',
    excerpt: 'Di banyak proyek ada satu tes yang tidak berani dihapus siapa pun. Telusuri asalnya, dan nilai apakah pelajaran timmu masih bisa dibaca orang baru.',
    tags: ['Refleksi', 'Testing'],
    lead: 'Cobalah menggulir daftar tes di proyekmu sampai menemukan nama yang membuat alis naik. Sesuatu seperti “tidak kirim surat kalau tanggal 29”.',
    sections: [
      { id: 'bekas', title: 'Bekas luka yang bisa dijalankan', body:
        p('Tidak ada orang yang bangun pagi lalu iseng menulis tes tentang tanggal 29. Ada kejadian di baliknya. Mungkin aplikasi koperasi pernah mengirim surat tagihan ke seluruh anggota karena Februari tahun itu punya satu hari lebih.',
          'Tes seperti itu menyimpan pengalaman tim dalam bentuk yang berguna: ia akan protes sendiri kalau kejadiannya hampir terulang. Yang sering hilang adalah ceritanya. Orang lama tahu, orang baru hanya melihat nama aneh dan bertanya-tanya apakah boleh dihapus.',
          'Lima pertanyaan berikut membantumu memeriksa seberapa baik pengalaman itu tersimpan.') +
        cycle('Perjalanan sebuah pengalaman pahit', 'Berputar terus selama ada yang menuliskannya. Terputus saat tinggal cerita lisan.', 'Ingatan tim',
          ['Kejadian.', 'Surat tagihan terkirim ke semua anggota.'], ['Pembetulan.', 'Perhitungan tanggal dirapikan.'], ['Tes.', 'Tanggal 29 dijaga.'], ['Lupa.', 'Orangnya pindah, tesnya tinggal.'], ['Terselamatkan.', 'Perubahan baru tertahan oleh tes itu.']) },
      { id: 'tahu', title: 'Tahukah kamu cerita dari satu tes saja?', body:
        ul(`${b('Tahu, karena kamu yang mengalaminya.')} Berarti cerita itu bergantung padamu. Kalau kamu cuti panjang, siapa yang bisa menjelaskannya?`,
          `${b('Tahu, karena tertulis.')} Itu keadaan yang paling sehat. Perhatikan bentuk catatannya dan tiru untuk tes berikutnya.`,
          `${b('Tahu, karena diceritakan saat makan siang.')} Menyenangkan, tetapi rapuh. Pindahkan ke dua baris komentar.`,
          `${b('Tidak tahu satu pun.')} Coba telusuri riwayat berkasnya. Perubahan pertama yang memunculkan tes itu biasanya menyebut tiket atau alasannya.`) },
      { id: 'kedua', title: 'Pernahkah ia menyelamatkanmu untuk kedua kali?', body:
        p('Pikirkan kapan terakhir tes lama gagal dan membuatmu berhenti. Lalu ingat reaksi pertamamu. Lega, atau kesal?',
          'Kalau lega, tesnya mungkin menunjuk masalah sungguhan. Kalau kesal, ada dua kemungkinan yang perlu dibedakan. Bisa jadi tesnya memang rewel dan patah karena hal sepele. Bisa jadi juga pesannya tidak jelas, sehingga peringatan yang benar terasa seperti gangguan.',
          'Jawaban “tidak pernah gagal” juga perlu dibaca pelan-pelan. Bagian itu mungkin jarang disentuh, dan itu baik-baik saja. Mungkin pula tesnya tidak lagi memeriksa apa pun setelah beberapa kali diubah. Rusak kodenya sebentar di komputermu untuk mengetahuinya.') },
      { id: 'hilang', title: 'Kejadian mana yang belum punya tes?', body:
        p('Sekarang balik arahnya. Ingat tiga gangguan terakhir yang membuat timmu sibuk, lalu periksa apakah masing-masing meninggalkan penjaga.') +
        table(['Kejadian', 'Yang tersisa', 'Artinya'],
          ['Iuran tercatat dua kali', 'Ada tes', 'Pelajarannya tersimpan'],
          ['Saldo minus setelah penarikan', 'Hanya catatan rapat', 'Bergantung pada orang yang membacanya'],
          ['Surat ke alamat lama', 'Tidak ada', 'Bisa terulang tanpa peringatan']) +
        p('Isi tabel itu contoh. Baris milikmu mungkin tidak semuanya perlu tes. Ada kejadian yang lebih tepat dijaga dengan aturan di basis data, batas akses, atau pemantauan. Yang mengkhawatirkan adalah baris “tidak ada” yang tidak pernah dibicarakan.') },
      { id: 'hapus', title: 'Beranikah timmu menghapus tes?', body:
        p('Kalau jawabannya “tidak berani, takut ada apa-apa”, tes itu sudah berubah dari penjaga menjadi jimat. Tidak ada yang mengerti, semua orang menghindarinya, dan waktu berjalannya terus bertambah.',
          'Tes boleh pensiun ketika fiturnya sudah tiada, ketika aturan bisnisnya resmi berubah, atau ketika tes lain menjaga hal yang sama dengan lebih jelas. Syaratnya, seseorang tahu alasan tes itu ada.',
          'Sebaliknya, kalau timmu terlalu mudah menghapus tes yang merah supaya bisa segera rilis, tanyakan apa yang dilakukan sebelum menghapusnya. Membaca nama dan riwayatnya hanya perlu beberapa menit.') },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        vs('Dua tanda yang bisa kamu bandingkan', 'Pengalaman menguap', 'Pengalaman tersimpan',
          ['“Tanya saja orang lama”', '“Baca komentar di atas tesnya”'], ['Nama tes berupa nomor', 'Nama tes berupa kejadian'], ['Tes merah dihapus diam-diam', 'Tes merah dibaca dulu'], ['Gangguan yang sama kembali', 'Gangguan lama tertahan']) +
        p('Kebanyakan tim berada di tengah. Tidak perlu merasa bersalah atas sisi kiri, sebab hampir semua pelajaran memang mula-mula berupa obrolan. Yang bisa diubah adalah apa yang terjadi setelah obrolannya selesai.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Pilih satu tes bernama aneh yang ceritanya kamu ketahui, atau yang bisa kamu telusuri hari ini. Tambahkan dua baris di atasnya: apa yang pernah terjadi, dan siapa yang dirugikan. Contohnya begini.') +
        pre(`// Pernah: tagihan terkirim ke semua anggota
// pada 29 Februari karena jatuh tempo dianggap lewat.`) +
        p('Kalau perlu, ganti namanya menjadi kalimat yang bisa dimengerti tanpa komentar itu. Lalu tunjukkan kepada orang paling baru di tim dan minta ia menceritakannya kembali. Kalau ceritanya utuh, satu pengalaman pahit sudah berpindah dari kepala ke tempat yang bisa ditemukan orang lain.') },
    ],
  },
];
