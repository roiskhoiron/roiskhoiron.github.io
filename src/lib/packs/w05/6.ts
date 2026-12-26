import { p, ul, ol, b, quote, table, fig, node, ask, arr, row, story, vs, checks, chat, iceberg, quad, cycle, receipt, dots, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w05-31-apa-yang-bisa-salah',
    title: 'Tahan Angkanya, Tanyakan Dulu “Apa yang Bisa Salah?”',
    excerpt: 'Satu pertanyaan pendek mengubah cara kamu melihat pekerjaan sebelum menyebut waktu. Lengkap dengan empat pertanyaan lanjutan dan batas pemakaiannya.',
    tags: ['Estimasi', 'Kebiasaan kerja'],
    lead: 'Mengetahui bahwa tebakan cepat itu berbahaya belum cukup untuk menghentikannya. Mulutmu perlu kalimat pengganti, dan kepalamu perlu pertanyaan pengganti.',
    sections: [
      { id: 'ganti', title: 'Satu kalimat ditahan, satu kalimat disiapkan', body:
        p('Pemilik bengkel yang dulu meminta pengingat servis kini punya ide baru: pelanggan memesan antrean dari ponsel. Ia bertanya sambil berjalan ke pintu, dan sebuah angka langsung muncul di kepalamu.',
          'Munculnya angka itu tidak bisa dicegah. Otak memang bekerja begitu. Yang bisa kamu atur adalah apa yang keluar dari mulut. Gantinya cukup satu kalimat: “Saya cek dulu, sore ini saya kabari.”',
          'Kalimat tersebut membeli beberapa jam. Pertanyaannya, dipakai untuk apa? Kalau waktu itu hanya dihabiskan dengan memikirkan ulang angka yang sama, sorenya kamu akan mengirim tebakan yang sama dengan bahasa lebih rapi.') },
      { id: 'balik', title: 'Kenapa pertanyaannya perlu dibalik', body:
        p('“Berapa lama?” mengajak kamu membayangkan pekerjaan dari awal sampai jadi. Bayangan semacam itu hampir selalu mulus: data dibaca, layar dibuat, tombol ditekan, selesai. Adegan yang tersendat tidak ikut terbayang karena tidak ada yang memintanya.',
          '“Apa yang bisa salah?” memberi tugas yang berlawanan. Sekarang kamu dianggap berhasil kalau menemukan hambatan. Dengan pengetahuan yang sama, hasil pencariannya jauh berbeda.') +
        vs('Pesan antrean dari ponsel', 'Berapa lama?', 'Apa yang bisa salah?',
          ['Buat halaman pilih jam', 'Dua orang memilih jam yang sama'],
          ['Simpan pesanannya', 'Pelanggan memesan lalu tidak datang'],
          ['Tampilkan di kasir', 'Montir libur, tetapi jamnya masih terbuka']) +
        p('Kolom kanan memuat pekerjaan yang sama nyatanya dengan kolom kiri. Bedanya, ia baru terlihat setelah ditanya.') },
      { id: 'empat', title: 'Empat pertanyaan sebelum memberi kabar', body:
        ol(b('Apa yang bisa salah?') + ' Tulis tiga. Batas ini menjaga supaya kamu memilih yang masuk akal dan tidak tenggelam dalam kekhawatiran.',
          b('Bagian mana yang belum pernah kubuka kodenya?') + ' Bagian asing adalah tempat perkiraanmu paling lemah.',
          b('Siapa di luar tim yang harus kutunggu?') + ' Orang lain punya antreannya sendiri, dan semangatmu tidak mempercepatnya.',
          b('Pekerjaan terakhir yang mirip, kenyataannya berapa lama?') + ' Ini memaksamu membuka catatan.') +
        p('Pertanyaan keempat paling sulit ditipu. Tiga yang pertama masih bergantung pada daya bayangmu, dan daya bayang bisa ikut optimis. Catatan hanya berisi apa yang sudah terjadi.',
          'Ketika jawabannya saling bertentangan, dengarkan yang keempat. Misalnya tiga pertanyaan pertama terasa aman, tetapi fitur serupa dulu makan dua minggu. Kemungkinan ada hal yang belum kamu tulis.') },
      { id: 'hasil', title: 'Dari jawaban ke angka', body:
        p('Jawaban keempat pertanyaan itu langsung bisa dipakai untuk menyusun rentang. Hambatan yang mungkin terjadi menentukan ujung panjang. Pihak yang ditunggu menentukan kapan kamu bisa memberi kepastian. Kode yang asing menunjukkan apa yang harus dibuka lebih dulu.') +
        fig('Pertanyaan yang menghasilkan kalimat', 'Tidak ada jawaban yang terbuang. Masing-masing mengisi satu bagian dari kabar sore ini.',
          row(ask('Apa yang bisa salah?'), arr(), node('Ujung panjang', '“8 hari kalau jadwal montir harus diatur juga”')),
          row(ask('Siapa yang ditunggu?'), arr(), node('Hari kepastian', '“Kamis, setelah cabang mengirim jadwalnya”')),
          row(ask('Yang mirip berapa lama?'), arr(), node('Titik awal', '“Pengingat servis dulu tujuh hari”', true))) },
      { id: 'berlebihan', title: 'Kapan ini berlebihan', body:
        p('Jangan membawa empat pertanyaan ke semua percakapan. Ada tiga keadaan yang lebih baik diperlakukan lain.') +
        ul(b('Pekerjaannya sekitar satu jam') + ', atau sudah puluhan kali kamu lakukan. Kerjakan saja.',
          b('Penanya hanya ingin tahu besar atau kecil.') + ' Ia sedang menyusun urutan. Jawab dengan satu kata itu.',
          b('Tanggalnya tidak bisa bergeser') + ', misalnya hari pembukaan cabang. Perkiraan yang teliti tidak akan memundurkan pembukaan. Pertanyaannya berubah menjadi: apa yang bisa kita kurangi?') +
        p('Keadaan ketiga sering salah ditangani. Orang menghabiskan tenaga untuk membuktikan bahwa waktunya tidak cukup, sementara keputusan yang dibutuhkan adalah memilih isi yang paling penting.') },
      { id: 'mulai', title: 'Meletakkan charger kembali di meja', body:
        p('Kebiasaan ini tidak butuh alat. Ambil tiga tugas terakhirmu, tulis perkiraan dan kenyataannya, lalu simpan di tempat yang bisa dibuka sambil berdiri.',
          'Perkiraanmu masih akan meleset sesekali. Bedanya, kamu akan meleset dengan alasan yang tertulis, dan alasan yang tertulis bisa diperbaiki. Lain kali seseorang bertanya sambil berjalan ke pintu, kamu sudah tahu dua hal: angka mana yang harus ditahan, dan pertanyaan mana yang harus diajukan kepada dirimu sendiri.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w05-32-pertanyaan-yang-sama-lagi',
    title: 'Pertanyaan yang Sama, Sebulan Kemudian',
    excerpt: 'Kamu sudah pernah menyesal menyebut angka terlalu cepat, dan kini angka itu ada di ujung lidah lagi. Ini yang bisa dilakukan sebelum ia terucap.',
    tags: ['Kebiasaan kerja', 'Komunikasi'],
    lead: 'Orang mengira pengalaman pahit otomatis mengubah kebiasaan. Lalu situasinya terulang, lengkap dengan kursi yang digeser dan tas yang terbuka, dan mulutmu bergerak lebih dulu.',
    sections: [
      { id: 'ulang', title: 'Adegan yang terasa pernah terjadi', body:
        p('Bulan lalu kamu menjanjikan notifikasi “cucian selesai” untuk aplikasi sebuah usaha laundry dalam dua hari. Kenyataannya seminggu lebih, dan kamu harus menelepon untuk meminta maaf.',
          'Hari ini rapat dengan orang yang sama baru bubar. Ia sudah berdiri. “Eh, kalau pelanggan bisa minta dijemput cuciannya lewat aplikasi, kira-kira berapa lama?”',
          'Angkanya langsung ada. Bulat, menyenangkan, dan entah kenapa terasa berbeda dari angka bulan lalu. “Yang ini kan lebih gampang,” bisik kepalamu.') },
      { id: 'terjadi', title: 'Kenapa pelajaran bulan lalu tidak muncul', body:
        p('Pengetahuan dan kebiasaan disimpan dengan cara yang berbeda. Kamu tahu bahwa menebak cepat itu berisiko, tetapi pengetahuan itu baru datang saat kamu punya waktu untuk mengingat. Dalam tiga detik sambil berdiri, yang menang adalah gerakan yang paling sering diulang.',
          'Ada juga soal suasana. Semua tekanan bulan lalu hadir lagi: orang menunggu, ruangan mulai kosong, dan kamu ingin memperbaiki citra setelah terlambat kemarin. Keinginan terakhir itu licik. Ia mendorongmu menyebut angka yang bagus justru kepada orang yang paling perlu mendapat angka yang benar.') +
        dots('Yang bersaing dalam tiga detik', 'Gambaran kekuatan tarikan, bukan hasil pengukuran.',
          ['Kebiasaan menjawab', 5, 'Sudah dilatih bertahun-tahun.'],
          ['Ingin menebus kesalahan', 4, 'Angka pendek terasa seperti hadiah.'],
          ['Ingatan bulan lalu', 2, 'Baru datang di parkiran.'],
          ['Kalimat yang sudah dilatih', 4, 'Bisa menang, asal disiapkan.']) },
      { id: 'tanda', title: 'Tanda di badan dan di kalimat', body:
        p('Karena waktunya sangat sempit, tanda yang berguna adalah yang bisa dirasakan tanpa berpikir:') +
        ul('Kamu sedang melakukan hal lain, seperti menggulung kabel atau membuka pintu.',
          'Kalimatmu akan dimulai dengan “paling” atau “cuma”.',
          'Kamu belum tahu satu pun kata benda dari fitur itu. Siapa yang menjemput? Dari alamat mana?',
          'Kamu merasa lega karena ditanya hal yang terdengar mudah.') +
        p('Pilih satu tanda yang paling khas untukmu. Banyak orang selalu memegang sesuatu saat menebak. Kalau itu kamu, jadikan ia isyarat: ' + b('letakkan barangnya dulu, baru bicara.')) },
      { id: 'menit', title: 'Dari detik pertama sampai menit kesepuluh', body:
        story('Jeda yang bisa dilatih', 'Contoh urutan. Bagian tersulit selesai dalam sepuluh detik pertama.',
          { at: 'Detik 1–3', title: 'Letakkan barang di tangan', text: 'Gerakan kecil ini memberi mulutmu waktu menunggu kepalamu.' },
          { at: 'Detik 4–10', title: 'Ucapkan kalimat yang sudah hafal', text: '“Saya belum lihat. Jam empat saya kabari.”', tag: 'sudah dilatih' },
          { at: 'Menit 1–3', title: 'Tanya satu hal', text: '“Yang menjemput karyawan sendiri atau ojek online?”' },
          { at: 'Menit 3–5', title: 'Tulis angka naluri', text: 'Simpan untuk diri sendiri. Nanti dibandingkan.' },
          { at: 'Menit 5–10', title: 'Buka tugas bulan lalu', text: 'Lihat berapa hari notifikasi itu sebenarnya makan waktu.', mood: 'up' }) +
        p('Menulis angka naluri mungkin terasa aneh. Tujuannya agar ia berhenti berputar di kepala, dan sekaligus menjadi bahan belajar. Setelah penjemputan cucian selesai, kamu bisa melihat seberapa jauh nalurimu dari kenyataan.') },
      { id: 'desak', title: 'Kalau ia mendesak', body:
        chat('Ketika “kira-kira saja” menyusul', 'Beri ukuran tanpa memberi tanggal, lalu kembali ke jam yang dijanjikan.',
          { who: 'Pemilik laundry', text: 'Kira-kira saja, sekadar gambaran.' },
          { who: 'Kamu', text: 'Ukurannya lebih besar dari notifikasi kemarin. Angkanya jam empat ya, supaya tidak meleset seperti bulan lalu.', me: true },
          { who: 'Pemilik laundry', text: 'Oh iya. Ya sudah, saya tunggu.' }) +
        p('Menyebut kejadian bulan lalu dengan ringan ternyata membantu. Kamu mengakui bahwa kamu ingat, dan ia melihat bahwa caramu berubah. Perbandingan ukuran juga memberi cukup gambaran untuk obrolan di pintu.',
          'Kalau angka tetap terlanjur keluar, susul sebelum ia pulang: “Yang tadi masih tebakan, jangan dipakai dulu.” Kalimat pendek itu jauh lebih murah daripada telepon permintaan maaf berikutnya.') },
      { id: 'latih', title: 'Melatihnya saat tenang', body:
        p('Kebiasaan baru dibentuk sebelum dibutuhkan. Ucapkan kalimat penahanmu keras-keras beberapa kali, sampai terdengar seperti caramu berbicara. Latih pada pertanyaan ringan, misalnya ketika teman bertanya kapan kamu bisa mengembalikan buku.',
          'Jangan memakainya untuk hal yang memang sudah kamu tahu. Kalau ditanya berapa lama mengganti nomor telepon di halaman kontak, jawab saja. Jeda itu untuk pekerjaan yang belum kamu lihat, dan terasa tulus justru karena tidak dipakai setiap saat.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w05-33-satu-pertanyaan-sebelum-angka',
    title: 'Satu Pertanyaan yang Mengubah Isi Kepalamu',
    excerpt: 'Pertanyaan menentukan ingatan mana yang dipanggil. Kenapa membayangkan kegagalan lebih dulu bisa menghasilkan perkiraan waktu yang lebih masuk akal.',
    tags: ['Cara berpikir', 'Estimasi'],
    lead: 'Kamu bisa mengetahui sebuah risiko dan tetap tidak memasukkannya ke dalam perkiraan. Pengetahuannya ada. Hanya saja tidak ada yang memanggilnya.',
    sections: [
      { id: 'hajatan', title: 'Coba dengan acara keluarga', body:
        p('Tanyakan kepada paman yang memimpin panitia syukuran, “persiapannya berapa lama?” Ia menjawab, “sehari cukup.” Tenda, kursi, makanan, selesai.',
          'Lalu ubah pertanyaannya: “Bayangkan acaranya sudah lewat dan berantakan. Kira-kira karena apa?” Paman yang sama, dengan pengetahuan yang sama, tiba-tiba lancar bercerita. Hujan dan tendanya kurang. Listrik turun ketika penanak nasi dan pengeras suara menyala bersamaan. Tamu datang sebelum lauk matang.',
          'Semua itu sudah ia ketahui sejak awal, sebab ia pernah mengalaminya di acara lain. Pertanyaan pertama tidak memintanya, jadi ia tidak menyebutkannya.') },
      { id: 'prinsip', title: 'Pertanyaan adalah kata kunci pencarian', body:
        p('Ingatan bekerja kira-kira seperti kotak pencarian. Yang keluar bergantung pada kata yang dimasukkan. “Berapa lama” memanggil urutan pekerjaan. “Apa yang bisa salah” memanggil kejadian tersendat, kasus aneh, dan orang yang pernah membuatmu menunggu.') +
        iceberg('Apa yang ikut terpanggil', 'Bagian bawah sudah ada di kepalamu. Ia menunggu pertanyaan yang tepat.', 'Langkah kerja yang berurutan',
          'Data yang dulu ternyata kotor', 'Izin yang terlambat keluar', 'Kasus ganda yang lupa ditanyakan', 'Orang yang sedang cuti') +
        p('Ada teknik terkenal dengan gagasan ini, biasa disebut ' + b('premortem') + '. Tim membayangkan proyeknya sudah gagal, lalu menuliskan sebabnya. Kata “sudah” di situ penting. Menjelaskan sesuatu yang dianggap telah terjadi terasa lebih mudah daripada mengira-ngira apakah ia akan terjadi.') },
      { id: 'izin', title: 'Pertanyaan ini juga memberi izin', body:
        p('Dalam kelompok, ada alasan kedua kenapa cara ini bekerja. Orang yang menyebut masalah di tengah rencana yang sedang disukai semua orang mudah dicap pesimis. Jadi ia diam.',
          'Begitu masalah diminta secara terang-terangan, perannya berubah. Rekan paling pendiam bisa berkata “cadangan datanya belum pernah dicoba dipulihkan” tanpa merasa merusak suasana. Ia sedang menjawab pertanyaan.') +
        quote('“Anggap hari rilis sudah lewat dan kita terlambat seminggu. Tulis satu sebab yang paling masuk akal, masing-masing, lalu baru kita baca bersama.”') +
        p('Menulis sebelum berbicara penting. Kalau orang paling senior bicara lebih dulu, jawaban berikutnya cenderung mengikuti arahnya.') },
      { id: 'tiga', title: 'Kenapa cukup tiga', body:
        p('Kalau dibiarkan tanpa batas, daftar kekhawatiran bisa memanjang sampai meteor. Batas tiga memaksamu memilih, dan memilih itulah pekerjaan yang sesungguhnya.') +
        table(['Kemungkinan', 'Masuk tiga besar?', 'Alasannya'],
          ['Data alamat tidak seragam', 'Ya', 'Pernah terjadi, dan makan waktu berhari-hari'],
          ['Persetujuan kepala bagian terlambat', 'Ya', 'Di luar kendali, antreannya nyata'],
          ['Aturan khusus baru muncul di tengah', 'Ya', 'Belum ada yang ditanya'],
          ['Warna tombol diperdebatkan', 'Tidak', 'Mungkin terjadi, akibatnya kecil'],
          ['Pusat data terbakar', 'Tidak', 'Akibatnya besar, tetapi tidak dihitung dalam estimasi fitur']) +
        p('Saringannya dua: cukup mungkin terjadi, dan cukup besar untuk menggeser tanggal. Yang hanya memenuhi salah satu boleh dilepas dari perkiraan ini. Kebakaran pusat data tetap perlu dipikirkan, hanya saja di rencana pemulihan, tempat ia mendapat perhatian yang layak.') },
      { id: 'lanjut', title: 'Setelah daftar ditulis', body:
        p('Kekhawatiran yang hanya ditulis akan membuatmu cemas tanpa hasil. Untuk masing-masing, pilih satu dari tiga perlakuan:') +
        ul(b('Periksa sekarang.') + ' Lima menit melihat contoh alamat bisa menghapusnya dari daftar.',
          b('Beri tempat.') + ' Kalau persetujuan biasanya dua hari, masukkan dua hari itu.',
          b('Sebutkan sebagai syarat.') + ' “Angka ini berlaku kalau tidak ada aturan khusus untuk pelanggan lama.”') +
        p('Perlakuan pertama paling menguntungkan. Risiko yang diperiksa lebih awal kadang ternyata tidak ada, dan perkiraanmu boleh memendek. Pertanyaan ini tidak selalu membuat angka bertambah.') },
      { id: 'batas', title: 'Yang tidak bisa dilakukan pertanyaan ini', body:
        p('Ia hanya memanggil apa yang pernah kamu ketahui atau bisa kamu bayangkan. Pada bidang yang benar-benar baru, daftarmu akan pendek dan terlihat menenangkan. Anggap daftar pendek di wilayah asing sebagai peringatan, lalu ajak bicara orang yang pernah ke sana.',
          'Perkiraanmu juga tetap bisa meleset. Pertanyaan ini tidak menghapus ketidakpastian. Ia memastikan bahwa kamu sudah melihat jalannya sebelum menyebut jam tiba, dan bahwa lubang yang sudah kamu kenal tidak mengejutkanmu untuk kedua kalinya.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w05-34-semua-harus-diestimasi-teliti',
    title: 'Mitos “Semua Pekerjaan Harus Diestimasi dengan Teliti”',
    excerpt: 'Setelah kapok menebak, orang mudah melompat ke sisi lain dan menghitung segalanya. Ketelitian juga punya harga, dan sering tidak ada yang membutuhkannya.',
    tags: ['Mitos', 'Prioritas'],
    lead: 'Tim yang pernah terbakar oleh tebakan asal biasanya bersumpah untuk lebih teliti. Beberapa bulan kemudian, mereka rapat satu jam untuk memperkirakan pekerjaan empat puluh menit.',
    sections: [
      { id: 'asal', title: 'Dari mana keyakinan ini datang', body:
        p('Niatnya baik. Tebakan asal pernah merugikan, jadi lawannya pasti ketelitian. Kalau meleset sedikit, tambahkan rincian. Kalau masih meleset, tambahkan lagi.',
          'Ketelitian juga terasa seperti kerja. Tabel berisi dua puluh baris dengan angka setengah jam tampak meyakinkan, dan tidak ada yang bisa menuduhmu ceroboh. Padahal kalau tiap barisnya tebakan, menjumlahkannya hanya menghasilkan tebakan yang lebih panjang dengan angka di belakang koma.') },
      { id: 'harga', title: 'Harga ketelitian yang tidak perlu', body:
        p('Bayangkan toko roti yang meminta satu perubahan di aplikasi pesanannya: teks “Stok habis” diganti menjadi “Habis hari ini, ada lagi besok pagi”. Beginilah kalau semuanya diestimasi dengan teliti.') +
        receipt('Nota mengganti satu kalimat', 'Angka contoh. Biaya memperkirakan sudah melampaui biaya mengerjakannya.', 'jauh lebih dari satu jam, untuk teks sepanjang enam kata',
          ['Menulis tiket lengkap', '20 menit'],
          ['Rapat estimasi, empat orang', '15 menit per orang'],
          ['Membahas kenapa bukan 30 menit', '10 menit'],
          ['Mengganti teksnya', '15 menit']) +
        p('Biaya yang lebih besar tidak ada di nota. Orang jadi malas mengusulkan perbaikan kecil karena prosesnya melelahkan. Aplikasi pun penuh dengan hal yang mengganggu, yang semua orang tahu, dan yang tidak pernah cukup penting untuk dirapatkan.') },
      { id: 'untuk-apa', title: 'Tanyakan dulu keputusannya', body:
        p('Keyakinan penggantinya: ' + b('ketelitian mengikuti keputusan yang akan diambil.') + ' Sebuah angka berguna sejauh ia bisa mengubah pilihan seseorang. Kalau dua jawaban berbeda menghasilkan tindakan yang sama, kamu tidak perlu membedakannya.') +
        table(['Keputusan yang ditunggu', 'Ketelitian yang cukup'],
          ['Mana yang dikerjakan lebih dulu?', 'Kecil, sedang, atau besar'],
          ['Layak dikerjakan bulan ini?', 'Hitungan minggu'],
          ['Kapan pelanggan diberi tahu?', 'Rentang hari, lengkap dengan syaratnya'],
          ['Berapa nilai kontraknya?', 'Pecah, periksa, lalu hitung sungguh-sungguh'],
          ['Tidak ada keputusan', 'Tidak perlu angka']) +
        p('Baris terakhir muncul lebih sering dari yang kamu kira. Kadang angka diminta karena kolomnya ada di formulir. Bertanya “angka ini nanti dipakai untuk apa?” dengan nada penasaran bisa menghemat waktu banyak orang.') },
      { id: 'peta', title: 'Kapan harus teliti, kapan langsung jalan', body:
        quad('Seberapa teliti?', 'Dua ukuran saja: seberapa mahal akibatnya kalau meleset, dan seberapa asing pekerjaannya.', ['Sudah biasa', 'Masih asing'], ['Mahal kalau meleset', 'Murah kalau meleset'],
          [['Lihat catatan', 'Pakai kenyataan dari tugas serupa. Cepat dan cukup.'], ['Periksa sungguhan', 'Luangkan waktu, buka kode, tanya pihak luar.'],
            ['Kerjakan saja', 'Tidak perlu angka. Kabari kalau selesai.'], ['Batasi waktunya', '“Kucoba setengah hari, lalu kukabari.”']], 1) +
        p('Hanya satu dari empat kotak yang layak mendapat pemeriksaan penuh. Kotak kanan bawah juga menarik. Untuk pekerjaan asing yang akibatnya kecil, mencoba lebih informatif daripada membahas. Setengah hari kemudian kamu tahu lebih banyak daripada hasil rapat mana pun.') },
      { id: 'pasti', title: 'Kalau tanggalnya sudah terkunci', body:
        p('Toko roti itu membuka gerai baru pada tanggal yang sudah dicetak di spanduk. Aplikasi pesanannya harus siap. Di keadaan ini, menghitung sampai setengah hari tidak akan memindahkan spanduknya.',
          'Yang menolong adalah daftar isi yang diurutkan. Apa yang harus ada saat pintu dibuka? Pemesanan dan pembayaran. Apa yang bisa menyusul? Poin pelanggan dan foto roti yang lebih cantik. Perkiraan kasar cukup untuk melihat apakah kelompok pertama muat. Kalau tidak muat, kurangi lagi.') +
        ul('Kunci tanggalnya, lalu longgarkan isinya.',
          'Kerjakan yang wajib lebih dulu, termasuk pengujiannya.',
          'Sepakati sejak awal apa yang dilepas pertama kali kalau waktunya menipis.') },
      { id: 'benar', title: 'Kapan mitos ini benar', body:
        p('Ada pekerjaan yang memang pantas dihitung dengan sungguh-sungguh: kontrak dengan denda keterlambatan, pemindahan data yang mengharuskan toko tutup, atau rilis yang ditunggu beberapa tim. Di sana satu hari meleset bisa sangat mahal, dan jam yang dipakai untuk memeriksa akan kembali berkali-kali lipat.',
          'Kebiasaan yang sehat bisa membedakannya. Ketika diminta memperkirakan, habiskan setengah menit untuk bertanya apa akibatnya kalau meleset. Jawabannya akan memberi tahu apakah kamu butuh satu kata, satu rentang, atau satu sore penuh.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w05-35-empat-pertanyaan-di-tiket',
    title: 'Empat Pertanyaan yang Ditulis di Atas Angka',
    excerpt: 'Cara mengisi empat pertanyaan langsung di tiket sebelum menyebut estimasi, dikerjakan penuh pada satu contoh, dari permintaan sampai evaluasi.',
    tags: ['Estimasi', 'Panduan'],
    lead: 'Angka di tiket biasanya sendirian. Beberapa minggu kemudian tidak ada yang ingat dari mana asalnya. Empat baris di atasnya membuat angka itu bisa dipelajari.',
    sections: [
      { id: 'kasus', title: 'Permintaannya', body:
        p('Kamu mengerjakan aplikasi koperasi simpan pinjam. Pengurus meminta: “Anggota bisa mengunduh riwayat simpanan setahun dalam bentuk PDF.” Nalurimu langsung menyebut satu setengah hari.',
          'Jangan hapus angka itu. Tulis di pojok, lalu kerjakan empat pertanyaan di bawah ini. Waktunya kira-kira dua puluh menit, sebagian besar dipakai untuk membuka kode dan mengirim satu pesan.') },
      { id: 'satu', title: 'Pertanyaan 1 dan 2: hambatan dan wilayah asing', body:
        p(b('Apa tiga hal yang bisa salah?') + ' Bayangkan fiturnya terlambat, lalu tulis sebabnya sebagai kejadian. “Data bermasalah” terlalu kabur untuk ditindaklanjuti. Bandingkan dengan daftar ini:') +
        ol('Ada koreksi saldo yang dicatat manual, sehingga jumlah di PDF tidak cocok dengan buku pengurus.',
          'Anggota lama punya ratusan transaksi, dan PDF-nya menjadi puluhan halaman.',
          'Pengurus ingin kop surat dan tanda tangan, yang belum disebut di permintaan.') +
        p(b('Bagian mana yang belum pernah kubuka kodenya?') + ' Tulis nama bagiannya. Di contoh ini: modul koreksi saldo. Setelah menulisnya, buka sekarang juga selama sepuluh menit. Kamu tidak perlu memahami semuanya. Cukup lihat apakah koreksi disimpan sebagai transaksi biasa atau di tempat terpisah.',
          'Ternyata terpisah. Temuan kecil ini langsung menaikkan hambatan pertama dari “mungkin” menjadi “pasti”. Bayangkan kalau kamu menemukannya di hari kedua.') },
      { id: 'dua', title: 'Pertanyaan 3 dan 4: orang lain dan kenyataan', body:
        p(b('Siapa di luar tim yang harus kutunggu?') + ' Bendahara koperasi, untuk memastikan format resminya. Tulis juga kebiasaannya: ia biasanya membalas keesokan hari. Kirim pertanyaannya saat ini juga, supaya waktu menunggunya berjalan bersamaan dengan waktumu berpikir.',
          b('Pekerjaan mirip yang terakhir, kenyataannya berapa lama?') + ' Laporan pinjaman bulanan: perkiraan dua hari, kenyataan lima. Penyebabnya format yang berubah dua kali setelah dilihat bendahara.',
          'Kalau tidak punya pekerjaan yang mirip, tulis “belum pernah”. Itu jawaban yang sah dan penting, karena memberi tahu pembaca bahwa angkanya berdiri tanpa pijakan.') },
      { id: 'tiket', title: 'Bentuk akhirnya di tiket', body:
        table(['Pertanyaan', 'Jawaban'],
          ['Tiga yang bisa salah', 'Koreksi saldo terpisah (pasti terjadi). Transaksi terlalu banyak. Kop dan tanda tangan.'],
          ['Belum pernah dibuka', 'Modul koreksi saldo. Sudah dilihat 10 menit.'],
          ['Harus ditunggu', 'Bendahara, soal format. Ditanyakan hari ini, biasanya besok.'],
          ['Yang mirip', 'Laporan pinjaman: 2 menjadi 5 hari.'],
          [b('Estimasi'), b('3 sampai 6 hari. Dipastikan besok sore.')]) +
        p('Angka naluri tadi satu setengah hari. Sekarang tiga sampai enam, dan kamu bisa menjelaskan setiap harinya. Tiga hari kalau formatnya disetujui sekali lihat. Enam kalau bendahara merevisinya seperti laporan yang lalu.',
          'Ada bonusnya. Karena pengalaman lama menunjukkan bahwa format yang berubah itu mahal, kamu bisa mengirim gambar contoh kepada bendahara sebelum menulis kode. Pertanyaan keempat menghasilkan perubahan cara kerja, selain perubahan angka.') },
      { id: 'evaluasi', title: 'Menutup lingkarannya', body:
        cycle('Tiket yang mengajari tiket berikutnya', 'Langkah keempat hanya butuh dua menit, dan paling sering dilewatkan.', 'Estimasi',
          ['Jawab', 'Empat pertanyaan ditulis sebelum angka.'],
          ['Sebut', 'Rentang dan hari kepastian dikirim.'],
          ['Kerjakan', 'Mulai dari yang paling tidak pasti.'],
          ['Bandingkan', 'Tandai jawaban mana yang keliru.']) +
        p('Misalkan pekerjaan ini akhirnya makan tujuh hari. Buka lagi keempat jawabannya. Mungkin bendahara tepat waktu dan koreksi saldo sesuai dugaan, tetapi huruf pada PDF berantakan di ponsel tertentu. Hambatan itu tidak ada di daftar. Tulis satu baris: “Unduhan: selalu coba di ponsel lama.”',
          'Baris tersebut akan menjadi isi pertanyaan pertama di tiket unduhan berikutnya. Beginilah daftar hambatanmu pelan-pelan berubah dari imajinasi menjadi pengalaman.') },
      { id: 'cek', title: 'Pemeriksaan cepat', body:
        checks('Sebelum angka dikirim',
          'Tiap hambatan ditulis sebagai kejadian, dan paling banyak tiga.',
          'Bagian kode yang asing sudah dibuka walau sebentar.',
          'Pesan ke pihak luar sudah terkirim hari ini.',
          'Ada satu pekerjaan pembanding, atau tertulis “belum pernah”.',
          'Angka naluri tetap disimpan untuk dibandingkan nanti.') +
        p('Untuk perbaikan kecil yang selesai sebelum makan siang, lewati semuanya. Pakai empat pertanyaan ketika angkanya akan dipegang orang lain, atau ketika kamu menyadari bahwa kamu belum pernah membuka bagian itu.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w05-36-ritual-sebelum-estimasi',
    title: 'Apa Kebiasaanmu Tepat Sebelum Menyebut Angka?',
    excerpt: 'Membuka kode, bertanya ke senior, atau mengalikan tiga sambil berharap? Telusuri asal kebiasaanmu, lalu pilih satu perubahan yang masuk akal.',
    tags: ['Refleksi', 'Kebiasaan kerja'],
    lead: 'Setiap orang punya ritual kecil sebelum menjawab “berapa lama”. Banyak yang tidak menyadarinya, termasuk mereka yang ritualnya adalah langsung menjawab.',
    sections: [
      { id: 'rekam', title: 'Putar ulang satu kejadian', body:
        p('Ingat estimasi terakhir yang kamu berikan. Putar pelan-pelan seperti rekaman: pertanyaannya datang, lalu apa yang kamu lakukan sebelum angkanya keluar? Ke mana matamu bergerak? Siapa yang kamu hubungi? Berapa lama jedanya?',
          'Tulis tindakannya, jangan penilaiannya. “Aku membuka folder proyek, melihat jumlah berkasnya, lalu menyebut empat hari” jauh lebih berguna daripada “aku kurang teliti”.') },
      { id: 'jenis', title: 'Ritual mana yang mirip dengan punyamu?', body:
        table(['Ritualmu', 'Yang sudah kamu lindungi', 'Yang mungkin lolos'],
          ['Membuka kode dulu', 'Kejutan teknis', 'Orang yang harus ditunggu'],
          ['Bertanya ke yang senior', 'Hal yang pernah terjadi', 'Kecepatanmu berbeda dengannya'],
          ['Mengalikan angka', 'Rasa cemas', 'Alasan di balik angkanya'],
          ['Meniru angka orang lain', 'Hubungan baik di rapat', 'Pendapatmu yang sebenarnya'],
          ['Langsung menjawab', 'Suasana percakapan', 'Hampir semuanya']) +
        p('Tidak ada baris yang sepenuhnya salah. Tiap ritual melindungi sesuatu, dan itulah sebabnya ia bertahan. Pertanyaannya, apakah yang ia lindungi masih menjadi masalah terbesarmu?',
          'Perhatikan baris kedua. Rekan senior bisa menyelesaikan sesuatu dalam dua hari karena ia menulis bagian itu tahun lalu. Angkanya jujur untuk dirinya. Tanyakan saja apa yang dulu mengejutkannya, lalu susun angkamu sendiri.') },
      { id: 'asal', title: 'Dari kejadian apa ia lahir?', body:
        p('Kebiasaan yang kuat biasanya punya tanggal lahir. Mungkin kamu selalu memeriksa data asli karena pernah dipermalukan oleh sebuah kolom kosong. Mungkin kamu selalu menggelembungkan angka karena pernah dimarahi saat terlambat sehari.') +
        dots('Kebiasaan ini lahir dari...', 'Titiknya menunjukkan seberapa layak dipertahankan. Pakai sebagai bahan berpikir.',
          ['Temuan yang nyata', 5, 'Pernah menemukan masalah lewat cara ini. Simpan.'],
          ['Contoh dari orang lain', 3, 'Bagus kalau kamu tahu alasannya.'],
          ['Aturan lama tim', 2, 'Periksa apakah keadaannya masih sama.'],
          ['Takut dimarahi', 1, 'Yang dilindungi adalah dirimu, bukan rencananya.']) +
        p('Kalau jawabanmu jatuh di baris terakhir, jangan buru-buru menyalahkan diri. Rasa takut itu mungkin respons yang masuk akal terhadap lingkungan yang menghukum kabar buruk. Hanya saja, solusinya kemungkinan ada di percakapan dengan orang tersebut, dan tidak akan ditemukan di rumus estimasi mana pun.') },
      { id: 'kurang', title: 'Pertanyaan apa yang tidak pernah kamu ajukan?', body:
        p('Lihat kembali tiga keterlambatan terakhirmu. Kelompokkan penyebabnya secara kasar, lalu cocokkan dengan ritualmu.') +
        ul(b('Kebanyakan karena kode.') + ' Tambahkan sepuluh menit membuka bagian yang belum kamu kenal.',
          b('Kebanyakan karena menunggu.') + ' Mulai dengan bertanya siapa yang harus dihubungi, dan hubungi hari itu juga.',
          b('Kebanyakan karena aturan baru.') + ' Minta satu contoh kasus yang tidak biasa sebelum menyebut angka.',
          b('Campur aduk.') + ' Mungkin tugasmu terlalu besar untuk ditebak sekaligus. Pecah dulu.') +
        p('Lubangnya hampir selalu ada di tempat yang tidak disentuh ritualmu. Orang yang rajin membuka kode jarang terlambat karena kode. Ia terlambat karena menunggu balasan surel.') },
      { id: 'titip', title: 'Satu kalimat untuk dirimu yang dulu', body:
        p('Bayangkan kamu bisa menitipkan satu kalimat kepada dirimu pada hari pertama ditanya “berapa lama?”. Tulis sebelum membaca contoh di bawah.') +
        anatomy('Contoh sebuah titipan', 'Titipan yang baik berisi tindakan, dan cukup pendek untuk diingat saat gugup.',
          ['Kamu boleh menjawab nanti sore.', 'Izin. Ini yang biasanya tidak diketahui pemula.'],
          ['Buka dulu tugas yang mirip,', 'Tindakan pertama yang jelas.'],
          ['dan tepati jamnya.', 'Syarat supaya izin itu diberikan lagi lain kali.']) +
        p('Sekarang baca kalimatmu sendiri sekali lagi, dan tanyakan apakah kamu yang hari ini sudah mengikutinya. Sering kali nasihat untuk masa lalu ternyata masih berlaku untuk besok pagi.') },
      { id: 'langkah', title: 'Satu tambahan kecil', body:
        p('Jangan mengganti seluruh ritualmu. Kebiasaan lama akan kembali begitu kamu lelah. Tempelkan satu tindakan pada yang sudah ada: “Setelah membuka kode, aku menulis siapa yang harus kutunggu.”',
          'Coba untuk lima estimasi berikutnya. Setelah itu, periksa apakah tambahan tadi pernah mengubah angka yang akan kamu sebutkan. Kalau pernah, walau sekali, pertahankan. Kalau tidak pernah, ganti dengan pertanyaan lain. Ritual yang tidak pernah mengubah apa pun hanya membuatmu merasa sudah berhati-hati.',
          'Bila ada rekan baru di timmu, bagikan juga kalimat titipanmu tadi. Ia mungkin sedang mencari izin untuk menjawab nanti sore, dan belum berani memintanya.') },
    ],
  },
];
