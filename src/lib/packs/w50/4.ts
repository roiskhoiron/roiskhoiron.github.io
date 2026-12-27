import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, iceberg, stack, fig, node, arr, row, ask, quad, anatomy, hub } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w50-19-yang-tidak-bisa-didelegasikan',
    title: 'Bagian yang Tetap Tinggal Setelah Kodenya Ditulis Alat',
    excerpt: 'Menulis kodenya bisa diserahkan. Mencari tahu apa yang benar, memastikan kode melakukannya, dan menjawab saat ada yang bertanya tetap jadi milikmu.',
    tags: ['Asisten AI', 'Requirement'],
    lead: 'Memperbaiki satu karakter butuh sedetik. Mengetahui karakter mana yang benar bisa membutuhkan tangga, kursi pinjaman, dan seseorang yang menyimpan map tebal.',
    sections: [
      { id: 'berhenti', title: 'Pertanyaan di balik perbaikan kecil', body:
        p('Kamu tahu batas klaimnya harus mencakup hari ke-30. Tinggal mengganti ' + c('<') + ' menjadi ' + c('<=') + '. Tanganmu sudah di atas tombol kirim, lalu muncul pertanyaan lain: hari ke-30 dihitung dari mana?',
          'Dari tanggal kejadian? Dari tanggal rumah sakit mengeluarkan surat? Dari tanggal laporan pertama masuk? Kalau kejadiannya pukul sebelas malam, apakah besoknya sudah hari pertama? Setiap jawaban menghasilkan kode yang sama rapinya, dan hanya satu yang sesuai dengan cara kantor itu bekerja.',
          'Di titik ini, menulis kode sudah bukan masalahnya. Masalahnya adalah ' + b('tidak seorang pun di ruanganmu tahu') + '.') },
      { id: 'tiga', title: 'Tiga pekerjaan yang tersisa', body:
        p('Kalau kamu singkirkan semua yang bisa dituliskan alat dari tiket itu, tersisa tiga pekerjaan. Mereka saling menopang.') +
        stack('Yang menahan sebaris kode', 'Lapisan paling bawah menahan dua lapisan di atasnya.',
          { name: 'Berdiri di belakangnya', does: 'Menjawab ketika telepon berbunyi, dan memperbaiki akibatnya.', without: 'orang yang dirugikan dilempar ke sana kemari.' },
          { name: 'Memastikan kodenya melakukan itu', does: 'Mencocokkan perilaku dengan aturan, terutama di batas.', without: 'aturannya benar di kertas dan salah di layar.' },
          { name: 'Mencari tahu apa yang benar', does: 'Menemukan aturan, alasannya, dan siapa yang berhak memutuskan.', without: 'dua lapisan di atas menjaga tebakan.' }) +
        p('Alat bisa membantu di setiap lapisan. Ia bisa menyusun daftar pertanyaan, mencari tempat aturan itu dipakai, dan menulis tes. Yang tidak bisa ia lakukan adalah menjadi pihak yang tahu, yang berhak, atau yang dimintai jawaban.') +
        p('Lapisan paling bawah sering dianggap tugas orang lain, misalnya analis atau pemilik produk. Kalau timmu memang memiliki orang itu, syukurlah. Kamu tetap perlu memahami jawabannya, sebab kamulah yang akan menemukan kasus yang belum terpikir ketika aturan bertemu kode. Orang yang hanya menerima hasil akhir tidak tahu kapan harus kembali bertanya.') },
      { id: 'turun', title: 'Kenapa harus menemui orangnya', body:
        p('Kamu bisa bertanya kepada asisten dan mendapat jawaban lancar. Jawaban itu disusun dari pola umum, sebab kebiasaan kantormu tidak pernah kamu berikan kepadanya. Untuk pertanyaan “bagaimana biasanya”, itu berguna. Untuk pertanyaan “bagaimana di sini”, sumbernya ada di lantai dua.',
          'Satu jam duduk di samping orang bagian klaim memberimu hal yang tidak ada di editor:') +
        ul(b('Pengecualian.') + ' Kejadian di daerah bencana diberi waktu lebih panjang.',
          b('Alasan.') + ' Batas 30 hari dipilih karena rumah sakit butuh waktu mengeluarkan berkas.',
          b('Perselisihan.') + ' Kejadian lewat tengah malam ternyata masih diperdebatkan setiap bulan.',
          b('Pemilik keputusan.') + ' Kamu akhirnya tahu nama jabatan yang boleh memutuskan perdebatan itu.') +
        p('Butir ketiga adalah temuan terbesar. Kamu datang mencari jawaban dan menemukan bahwa jawabannya belum ada. Tidak ada alat yang bisa membacakan aturan yang belum disepakati.') +
        p('Percakapan itu juga membuka jalan untuk berikutnya. Orang yang pernah kamu datangi akan lebih mudah mengabari ketika aturannya berubah. Bulan depan ia mungkin mengirim pesan, “Batasnya mau jadi 45 hari untuk kasus rawat inap,” sebelum perubahan itu berlaku. Tanpa hubungan tersebut, kamu baru mengetahuinya dari keluhan. Alat tidak bisa membangun hubungan ini untukmu, dan ia juga tidak akan memberi tahu bahwa hubungan itu belum ada.') },
      { id: 'pembagian', title: 'Membagi kerja dengan sadar', body:
        table(['Tugas', 'Boleh diserahkan', 'Tetap di kamu'],
          ['Mencari aturan', 'Menyusun daftar pertanyaan', 'Bertanya kepada orangnya'],
          ['Menulis kode', 'Hampir semuanya', 'Menentukan contoh yang benar'],
          ['Menulis tes', 'Bentuk dan variasinya', 'Hasil yang diharapkan'],
          ['Meninjau', 'Menunjuk bagian yang janggal', 'Menyetujui'],
          ['Menangani keluhan', 'Merangkum log dan data', 'Memutuskan dan memberi kabar']) +
        p('Garis pemisahnya bisa dirangkum begini: serahkan pekerjaan yang hasilnya bisa kamu periksa, simpan pekerjaan yang menentukan arti “benar”. Kalau kamu menyerahkan penentuannya juga, tidak ada lagi yang bisa kamu pakai untuk memeriksa.') +
        p('Baca tabelnya dengan satu tiketmu di samping. Kalau ada baris yang kolom kanannya selama ini kosong, di sanalah penyebab kejutan berikutnya kemungkinan sedang menunggu.') },
      { id: 'batas', title: 'Batasnya bergerak, pertanyaannya tetap', body:
        p('Hati-hati menganggap daftar di atas kekal. Kalau suatu hari aturan klaim ditulis lengkap dan diberikan kepada alat, ia akan menjawab jauh lebih tepat. Sebagian kolom kanan akan pindah ke kolom tengah. Itu bagus, dan kamu yang membuatnya mungkin dengan menuliskan aturan itu.',
          'Tidak semua tiket juga butuh satu jam di lantai lain. Mengubah warna tombol tidak menyimpan aturan rahasia. Pergilah bertanya ketika kodenya memutuskan siapa mendapat apa.',
          'Jadi kalau ada yang bertanya bagian mana yang kamu kerjakan, jawabannya sudah lebih mudah. Kamu mencari tahu apa yang benar, memastikan kodenya begitu, dan tetap ada di tempat ketika seseorang menelepon. Pengetikannya boleh dikerjakan bersama.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w50-20-dua-jawaban-lancar-yang-berbeda',
    title: 'Ditanya Dua Kali, Alat Itu Memberi Dua Jawaban Berbeda',
    excerpt: 'Pertanyaannya sama, kalimatnya sedikit berubah, jawabannya bertolak belakang dan sama yakinnya. Itu sinyal berharga kalau kamu tahu cara membacanya.',
    tags: ['Asisten AI', 'Pemecahan masalah'],
    lead: 'Dua jendela terbuka berdampingan. Yang kiri berkata tanggal masuk, yang kanan berkata tanggal satu. Keduanya memakai kalimat yang sopan dan tanpa sedikit pun ragu.',
    sections: [
      { id: 'momen', title: 'Bagaimana ini terjadi', body:
        p('Kamu membuat aplikasi tagihan untuk rumah kos. Penghuni membayar sebulan sekali. Pertanyaannya terdengar sepele: penghuni yang masuk tanggal 17 jatuh temponya kapan?') +
        chat('Satu pertanyaan, dua kali', 'Kalimat kedua hanya diubah sedikit.',
          { who: 'Kamu', text: 'Kapan jatuh tempo sewa kos bulanan?', me: true },
          { who: 'Asisten', text: 'Jatuh tempo mengikuti tanggal masuk, yaitu tanggal 17 setiap bulan.' },
          { who: 'Kamu', text: 'Untuk tagihan kos, tanggal berapa penghuni harus bayar?', me: true },
          { who: 'Asisten', text: 'Tagihan jatuh tempo tanggal 1, dengan bulan pertama dihitung sebagian.' }) +
        p('Kedua cara itu memang dipakai orang. Yang ditanyakan tadi adalah cara kos yang ini, dan keterangan itu tidak pernah kamu sertakan.') },
      { id: 'arti', title: 'Yang dikatakan oleh perbedaan itu', body:
        p('Reaksi pertama biasanya kesal: alatnya tidak konsisten. Reaksi kedua lebih berbahaya, yaitu memilih jawaban yang paling enak dikerjakan. Coba baca perbedaan itu sebagai informasi tentang ' + b('pertanyaanmu') + '.',
          'Kalau fakta yang dibutuhkan sudah ada di dalam pertanyaan atau dikenal luas, mengubah susunan kata jarang mengubah jawaban. Kalau jawabannya berayun, ada celah yang sedang diisi dengan tebakan. Dua tebakan yang sama-sama wajar menandakan bahwa informasinya ada di tempat lain.') +
        fig('Membaca jawaban yang berayun', 'Kotak yang disorot adalah tempat keputusanmu.',
          row(node('Dua jawaban', 'sama lancar'), arr(), node('Ini kebiasaan setempat?', 'atau fakta umum?', true)),
          row(node('Fakta umum', 'cek dokumentasi resmi'), ask('atau'), node('Kebiasaan setempat', 'temui orangnya'))) +
        p('Sebaliknya juga perlu diingat. Dua jawaban yang sama tidak membuktikan kebenaran. Alat bisa mengulang tebakan yang paling lazim dengan sangat konsisten. Perbedaan memberi tahu kamu harus mencari. Kesamaan hanya berarti kamu belum menemukan celahnya dengan cara ini.') },
      { id: 'tanda', title: 'Tanda kecil sebelum kamu bertanya ulang', body:
        p('Sayangnya kamu jarang bertanya dua kali. Biasanya jawaban pertama langsung dipakai. Jadi kenali tanda bahwa satu jawaban saja sudah berisi tebakan:') +
        ul('Ada kata “biasanya” atau “umumnya” untuk hal yang menyangkut aturan tempatmu.',
          'Jawabannya menyebut angka yang tidak pernah kamu berikan.',
          'Kamu sendiri tidak bisa menyebut siapa yang akan membenarkannya.',
          'Jawabannya tidak bertanya balik, padahal informasimu jelas kurang.') +
        p('Tanda-tanda itu tidak membuktikan jawabannya salah. Mereka memberi tahu bahwa kebenarannya belum diperiksa siapa pun.') +
        p('Dalam contoh kos tadi, “dengan bulan pertama dihitung sebagian” adalah tandanya. Kamu tidak pernah menyebut hitungan sebagian. Keputusan itu disisipkan di ujung kalimat, dan mudah sekali ikut terbawa ke dalam kode.') },
      { id: 'sepuluh', title: 'Sepuluh menit berikutnya', body:
        story('Dari dua tebakan ke satu jawaban', 'Jangan bertanya untuk ketiga kalinya kepada alat yang sama. Suara terbanyak dari tebakan tetap tebakan.',
          { at: 'Menit 0–2', title: 'Sandingkan', text: 'Salin kedua jawaban. Garis bawahi bagian yang bertentangan.' },
          { at: 'Menit 2–4', title: 'Buat contoh', text: 'Masuk 17 Mei. Menurut cara A bayar 17 Juni, menurut cara B bayar 1 Juni.', tag: 'paling membantu' },
          { at: 'Menit 4–6', title: 'Cari pemilik aturan', text: 'Ibu kos, penjaga, atau orang yang menulis kuitansi setiap bulan.' },
          { at: 'Menit 6–9', title: 'Kirim contohnya', text: 'Tanyakan mana yang terjadi, dan pernahkah berbeda.', mood: 'up' },
          { at: 'Menit 10', title: 'Tandai tiketnya', text: 'Tulis “menunggu kepastian jatuh tempo” dan kerjakan bagian lain.', mood: 'up' }) +
        p('Pesan pada menit keenam bisa sesingkat ini:') +
        quote('“Bu, kalau ada yang masuk tanggal 17 Mei, bayaran berikutnya tanggal 17 Juni atau 1 Juni? Pernah ada yang aturannya lain?”') +
        p('Pertanyaan terakhir sering membuka pintu. Bisa jadi jawabannya, “Biasanya 17, tapi anak lantai dua semuanya tanggal 1 karena dulu masuk bareng.”') +
        p('Selama menunggu balasan, jangan membangun jatuh tempo dengan salah satu tebakan lalu berniat menggantinya nanti. Kode sementara punya kebiasaan menetap. Kerjakan daftar penghuni, tampilan kuitansi, atau hal lain yang tidak bergantung pada tanggal. Kalau terpaksa mengisi, buat tempatnya terang-terangan kosong, sehingga siapa pun yang membuka aplikasi tahu bahwa bagian itu memang belum diputuskan.') },
      { id: 'kembali', title: 'Kembali ke alat dengan bekal', body:
        p('Setelah aturannya di tangan, asistennya menjadi jauh lebih berguna. Tuliskan jawabannya di dalam permintaanmu: jatuh tempo mengikuti tanggal masuk, kecuali kamar yang ditandai tanggal 1, dan yang masuk tanggal 31 membayar pada hari terakhir bulan yang lebih pendek. Sekarang jawabannya berhenti berayun karena celahnya sudah kamu isi.',
          'Simpan juga aturannya di tiket atau dokumen proyek. Besok kamu akan bertanya hal lain, dan orang lain akan bertanya hal yang sama.') },
      { id: 'kecuali', title: 'Kapan dua jawaban boleh dibiarkan', body:
        p('Perbedaan tidak selalu berarti masalah. Kalau kamu meminta nama untuk sebuah fungsi atau cara menata halaman, dua jawaban berbeda hanyalah dua pilihan. Ambil yang kamu suka.',
          'Pembeda yang praktis: apakah ada orang yang akan rugi kalau pilihannya salah? Nama fungsi yang kurang manis bisa diganti kapan saja. Penghuni yang ditagih dua minggu lebih awal akan mengetuk pintu ibu kos malam itu juga.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w50-21-aturan-yang-hidup-di-kepala-orang',
    title: 'Alat Tidak Tahu Aturan yang Tidak Pernah Ditulis',
    excerpt: 'Banyak aturan kerja hidup di kepala orang, lengkap dengan pengecualian dan alasannya. Begini cara menemukannya sebelum celahnya diisi tebakan.',
    tags: ['Requirement', 'Asisten AI'],
    lead: 'Resep rendang nenekmu menyebut “santan secukupnya”. Buku resep lain bisa memberi angka. Hanya nenekmu yang tahu secukupnya itu sampai garis mana di panci yang mana.',
    sections: [
      { id: 'prinsip', title: 'Dua jenis pengetahuan di setiap tempat kerja', body:
        p('Ada pengetahuan yang tertulis: prosedur, kontrak, kode, spanduk di dinding. Ada pula yang hidup dalam kebiasaan. Orang bengkel tahu motor pelanggan tertentu harus dipanaskan dulu. Kasir tahu hari pasaran butuh uang receh lebih banyak. Tidak ada yang merahasiakannya. Mereka hanya tidak pernah punya alasan untuk menuliskannya.',
          'Asisten AI bekerja dengan apa yang diberikan kepadanya: pertanyaanmu, berkas yang kamu buka, dan pola umum yang pernah ia pelajari. Prinsipnya: ' + b('celah antara yang tertulis dan yang berlaku akan diisi dengan sesuatu yang wajar, tanpa selalu ditandai sebagai isian.')) },
      { id: 'kenapa', title: 'Kenapa celahnya sulit dilihat', body:
        p('Kalau bagian yang hilang meninggalkan lubang, semua orang akan memperhatikannya. Celah pengetahuan tidak begitu. Ia langsung tertutup oleh dugaan yang cocok bentuknya.') +
        iceberg('“Servis gratis dalam 6 bulan”', 'Contoh dari toko sepeda. Satu kalimat di nota, sisanya di kepala pemilik toko.', 'Tertulis di nota: gratis servis 6 bulan',
          'Dihitung dari tanggal beli atau tanggal sepeda diambil', 'Ban bocor tidak termasuk, kecuali dalam seminggu pertama', 'Pelanggan lama sering diberi kelonggaran', 'Kalau nota hilang, pemilik toko melihat nomor rangka') +
        p('Minta alat membuat fitur garansi dari kalimat di nota, dan kamu akan mendapat hasil yang lengkap. Semua keputusan di bawah garis air sudah diambil. Kamu hanya tidak diberi tahu bahwa keputusan itu ada.',
          'Orangnya pun jarang memberi tahu tanpa ditanya. Bagi pemilik toko, soal ban bocor terlalu jelas untuk disebut. Yang paling hafal justru paling mudah lupa bahwa orang lain tidak tahu.') },
      { id: 'jenis', title: 'Lima hal yang biasanya tidak tertulis', body:
        hub('Isi kepala orang lama', 'Jadikan ini daftar periksa ketika kamu menggali satu aturan.', 'Aturan yang berlaku', 'berbeda sedikit dari yang tertulis',
          ['Pengecualian', 'Siapa yang tidak kena aturan ini'],
          ['Alasan', 'Kejadian yang melahirkan angkanya'],
          ['Istilah', 'Kata yang artinya khusus di sini'],
          ['Urutan', 'Apa yang harus terjadi lebih dulu'],
          ['Kuasa', 'Siapa yang boleh berkata lain']) +
        p('Bagian “istilah” sering menjebak. Di satu toko, “lunas” berarti uang sudah masuk. Di toko lain, “lunas” berarti pembeli sudah berjanji dan dikenal baik.') +
        p('Kelima bagian itu jarang muncul sekaligus. Untuk satu aturan kecil, biasanya dua atau tiga saja yang berisi. Tanyakan kelimanya dengan cepat, lalu habiskan waktu pada bagian yang membuat orang itu mencondongkan badan dan berkata, “Nah, kalau itu ceritanya panjang.”') },
      { id: 'gali', title: 'Mencari, bertanya, menuliskan', body:
        p('Tugasmu di sini menyerupai penerjemah: memindahkan pengetahuan dari kepala ke tulisan supaya orang dan alat sama-sama bisa memakainya.') +
        ol('Mulai dari contoh, jangan dari aturan. “Ceritakan garansi terakhir yang ribet” menghasilkan lebih banyak daripada “apa aturan garansinya?”.',
          'Dengarkan kata “kecuali”, “tergantung”, dan “biasanya”. Setiap kata itu adalah pintu.',
          'Tanyakan alasannya dengan nada ingin tahu. Alasan membantumu menebak kasus yang belum pernah terjadi.',
          'Tulis dalam kalimat pendek dan kirim kembali untuk dikoreksi.') +
        p('Langkah keempat jangan dilewati. Orang jauh lebih pandai mengoreksi daripada mengingat dari nol. Tulisan yang agak salah sering memancing pengecualian yang tadi terlupa.',
          'Setelah tertulis, taruh di tempat yang bisa ditemukan: di dekat kodenya, di dokumen proyek, atau di berkas petunjuk yang dibaca asistenmu. Pengetahuan yang tersimpan di percakapan pribadi hanya pindah kepala.') +
        p('Beri tanggal pada tulisannya. Aturan yang hidup di kepala orang juga berubah, dan catatan tanpa tanggal akan terlihat sama segarnya walaupun sudah tiga tahun.') },
      { id: 'retak', title: 'Di mana prinsip ini perlu ditahan', body:
        p('Tidak semua kebiasaan layak menjadi aturan di dalam sistem. Kelonggaran untuk pelanggan lama mungkin memang harus tetap menjadi keputusan manusia. Kalau dituliskan mentah-mentah, ia bisa berubah menjadi hak yang ditagih, atau malah perlakuan yang tidak adil.',
          'Ada juga kebiasaan yang sebenarnya keliru, tetapi sudah lama dibiarkan. Ketika kamu menuliskannya, orang baru menyadari bahwa dua cabang memperlakukan pelanggan dengan cara berbeda. Jangan memutuskannya sendirian lewat kode. Bawa ke orang yang berhak.',
          'Dan jangan menuliskan rahasia. Nama pelanggan, kata sandi, atau kelemahan keamanan tidak boleh ikut masuk ke berkas yang diberikan kepada alat luar.') },
      { id: 'coba', title: 'Cara cepat mengetahui celahmu', body:
        p('Sebelum meminta kode, ajukan satu permintaan lain kepada asisten: “Dari aturan ini, hal apa saja yang belum jelas dan harus kutanyakan?” Ia cukup pandai menunjukkan lubang ketika diminta mencarinya.',
          'Bawa daftarnya kepada orang yang tepat. Kalau separuh pertanyaannya dijawab dengan “oh, itu sih semua orang tahu”, kamu sudah menggali di tempat yang benar.') +
        p('Kalau mereka terdiam lama, itu juga kabar baik. Kamu datang sebelum pelanggan yang menanyakannya.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w50-22-yakin-berarti-tahu',
    title: 'Mitos: Kalau Jawabannya Yakin, Pasti Memang Tahu',
    excerpt: 'Nada mantap mudah dibuat, di rapat maupun di layar. Tiga pertanyaan soal sumber lebih bisa diandalkan daripada mendengarkan seberapa yakin.',
    tags: ['Asisten AI', 'Berpikir kritis'],
    lead: 'Kamu bertanya arah ke stasiun. Orang itu menunjuk tanpa ragu: lurus, lampu merah kedua, belok kiri. Dua puluh menit kemudian kamu sampai di pasar ikan.',
    sections: [
      { id: 'terasa', title: 'Kenapa nada yakin begitu ampuh', body:
        p('Dalam pergaulan sehari-hari, nada bicara memang membawa petunjuk. Orang yang tahu biasanya menjawab cepat dan tanpa berputar. Orang yang tidak tahu menggaruk kepala. Kita belajar membaca tanda itu sejak kecil, dan cukup sering tepat.',
          'Tanda itu bekerja karena berpura-pura yakin ada ongkosnya: malu, atau dicap pembohong. Teks dari asisten AI tidak menanggung ongkos itu. Kalimat mantap dan kalimat ragu sama mudahnya dihasilkan. Beberapa alat memang berusaha menandai ketidakpastian, tetapi ketiadaan tanda ragu tidak membuktikan apa-apa.') +
        vs('Nada yakin, dari siapa?', 'Orang yang kamu kenal', 'Teks di layar',
          ['Raut mukanya bisa dibaca', 'Bentuk kalimatnya selalu rapi'],
          ['Ia malu kalau keliru', 'Tidak ada yang dipertaruhkan'],
          ['Kamu tahu rekam jejaknya', 'Tepat di satu topik, meleset di sebelahnya']) },
      { id: 'biaya', title: 'Harga mengikuti jawaban paling mantap', body:
        p('Bayangkan rapat menentukan cara mengirim undangan imunisasi di aplikasi puskesmas. Seseorang membacakan jawaban alat: “Undangan wajib dikirim tujuh hari sebelumnya sesuai ketentuan.” Kedengarannya resmi, jadi dibangunlah. Tidak ada yang bertanya ketentuan yang mana.',
          'Kerugiannya tidak berhenti pada kemungkinan salah angka. Begitu sebuah kalimat mantap masuk notulen, ia memperoleh sumber baru, yaitu notulen itu sendiri. Orang berikutnya akan berkata “kan sudah diputuskan di rapat”. Tebakan telah berganti pakaian menjadi keputusan.',
          'Ada biaya lain yang menimpa manusia. Rekan yang berkata “aku kurang yakin, coba kita cek” kalah oleh yang bersuara tegas, padahal ia yang paling berhati-hati.') +
        p('Bayangkan akibatnya di puskesmas tadi. Kalau ternyata undangan seharusnya dikirim tiga hari sebelumnya karena jadwal vaksin baru pasti saat itu, orang tua akan datang pada hari yang salah sambil menggendong bayi. Semua orang di rapat yakin, dan tidak seorang pun pernah membuka ketentuannya.') },
      { id: 'ganti', title: 'Tiga pertanyaan yang menggantikan nada', body:
        anatomy('Menguji satu kalimat mantap', 'Ajukan kepada alat, dokumen, maupun orang, dengan nada yang sama ramahnya.',
          ['Tertulis di mana?', 'Mencari sumber yang bisa kamu buka sendiri, dengan nama dan tanggal.'],
          ['Siapa yang memutuskan?', 'Mencari orang atau lembaga yang berhak menentukan.'],
          ['Bisa dicek ke siapa?', 'Mencari jalan kedua yang tidak bergantung pada jawaban pertama.']) +
        p('Jawaban yang benar tahan terhadap ketiganya, walaupun orangnya terdengar gugup. Jawaban yang hanya lancar mulai goyah pada pertanyaan pertama. Ia mengulang isinya dengan kata lain, atau menyebut sumber yang ketika dicari tidak ada.',
          'Kemungkinan terakhir itu perlu diawasi. Asisten AI bisa menyebut judul dokumen, nomor pasal, atau alamat laman yang kedengarannya nyata. Karena itu pertanyaan “tertulis di mana?” baru selesai ketika kamu ' + b('membuka') + ' sumbernya dan menemukan kalimatnya.') +
        p('Kalau sumbernya tidak bisa ditemukan dalam beberapa menit, turunkan statusnya menjadi dugaan. Dugaan tetap boleh dipakai untuk bekerja, asalkan semua orang tahu namanya dugaan.') },
      { id: 'beda', title: 'Pisahkan yakin dari tahu', body:
        quad('Empat jenis penjawab', 'Kotak yang disorot paling sering diikuti orang, dan paling jarang dicek.',
          ['Tidak tahu', 'Tahu'], ['Terdengar yakin', 'Terdengar ragu'],
          [['Penunjuk jalan', 'Lancar, sumbernya kosong'], ['Ahli yang tegas', 'Senang ditanya sumbernya'], ['Jujur', '“Aku tidak tahu, coba tanya loket”'], ['Ahli yang hati-hati', 'Menyebut pengecualian']], 0) +
        p('Perhatikan kotak kanan bawah. Orang yang benar-benar paham sering terdengar kurang tegas karena ia mengingat kasus yang menyimpang. “Biasanya tujuh hari, tapi untuk daerah kepulauan lain lagi” adalah suara orang yang tahu. Beri ia waktu bicara.') },
      { id: 'benar', title: 'Kapan boleh percaya pada nadanya', body:
        p('Kalau kamu sudah lama bekerja dengan seseorang dan tahu ia hanya tegas ketika sudah memeriksa, nadanya memang bernilai. Rekam jejaknya yang kamu percaya, dan nada hanya tandanya.',
          'Untuk urusan yang murah dicoba, sumber juga tidak perlu dikejar. Kalau alat berkata perintah tertentu akan menampilkan daftar berkas, jalankan saja dan lihat. Percobaan adalah sumber yang sangat baik. Pastikan dulu perintahnya hanya membaca, tidak menghapus atau mengubah.',
          'Dalam keadaan darurat, kadang kamu harus mengikuti suara paling tegas karena diam lebih berbahaya. Lakukan, lalu catat bahwa keputusan itu belum diperiksa, dan kembali memeriksanya setelah keadaan tenang.') },
      { id: 'mulai', title: 'Mulai dari kalimatmu sendiri', body:
        p('Cara termudah mengubah suasana adalah memberi label pada ucapanmu. “Aku sudah baca di pedoman halaman 12” berbeda dengan “seingatku begitu”, dan keduanya sah. Kalau kamu meneruskan jawaban alat, katakan demikian: “Ini dari asisten, belum kucek.”',
          'Label itu tidak membuatmu terdengar lemah. Ia memberi tahu orang lain di mana mereka masih harus melihat. Setidaknya tidak ada lagi yang berakhir di pasar ikan sambil membawa koper.') +
        p('Lama-lama kebiasaan ini menular, dan rapat menjadi lebih pendek karena orang tahu apa yang tinggal dicek.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w50-23-satu-jam-bersama-pemakai-aturan',
    title: 'Satu Jam Duduk Bersama Orang yang Menjalankan Aturannya',
    excerpt: 'Tiga pertanyaan, satu jam, dan hasilnya langsung masuk tiket. Panduan lengkap menggali aturan ganti rugi di sebuah binatu sebelum meminta kode.',
    tags: ['Requirement', 'Wawancara'],
    lead: 'Dokumennya tiga halaman. Orang di loket bisa menjelaskannya dalam sepuluh menit, lalu menghabiskan lima puluh menit berikutnya untuk semua hal yang tidak ada di dokumen itu.',
    sections: [
      { id: 'siap', title: 'Persiapan lima belas menit', body:
        p('Pilih satu aturan saja. Contoh yang akan dipakai: sebuah jaringan binatu ingin aplikasi menghitung ganti rugi pakaian rusak. Aturan tertulisnya satu baris: “Ganti rugi maksimal 10 kali ongkos cuci.”',
          'Temui orang yang menjalankannya setiap hari, yaitu petugas loket. Manajer tahu mengapa aturannya dibuat. Petugas tahu apa yang terjadi ketika seseorang datang membawa kemeja berlubang.') +
        checks('Sebelum berangkat',
          'Aturan tertulisnya sudah kubaca dan kubawa.',
          'Aku sudah menulis tiga contoh yang menurutku mudah, untuk memancing koreksi.',
          'Waktunya dipilih oleh narasumber, di luar jam ramai.',
          'Laptop tertutup, buku catatan terbuka.') +
        p('Sampaikan juga lamanya sejak awal. Orang lebih leluasa bercerita ketika tahu kapan percakapannya berakhir dan apa yang akan kamu lakukan dengan catatannya.') },
      { id: 'tiga', title: 'Tiga pertanyaan utama', body:
        table(['Pertanyaan', 'Yang dicari', 'Susulan'],
          ['Kasus apa yang paling sering bikin bingung?', 'Garis batas yang kabur', '“Terakhir kali terjadi, ujungnya bagaimana?”'],
          ['Kapan aturan ini dikecualikan?', 'Cabang yang tidak tertulis', '“Pernah ada yang minta tapi ditolak?”'],
          ['Siapa yang memutuskan kalau ada perselisihan?', 'Pemilik keputusan', '“Kalau beliau tidak ada?”']) +
        p('Kolom susulan sering lebih berharga daripada pertanyaan utamanya. Minta kejadian nyata setiap kali jawabannya terdengar seperti bunyi aturan. Orang mengingat kejadian dengan rinci, sedangkan aturan mereka ringkas.') +
        p('Hindari pertanyaan yang bisa dijawab “ya” saja, seperti “aturannya sudah jelas, kan?”. Orang akan mengiyakan karena sopan. Hindari juga menawarkan solusi di tengah cerita. Begitu kamu berkata “nanti kita buatkan tombol”, percakapan berpindah ke tombol, dan pengecualian yang belum disebut akan tertinggal.') },
      { id: 'jalan', title: 'Jalannya satu jam', body:
        story('Di belakang loket binatu', 'Contoh jalannya obrolan dan apa yang muncul di setiap bagian.',
          { at: 'Menit 0–5', title: 'Pembukaan', text: 'Jelaskan tujuannya: supaya aplikasi tidak menyulitkan loket. Tidak ada penilaian kerja.' },
          { at: 'Menit 5–25', title: 'Kasus membingungkan', text: 'Satu tas berisi 5 kg, satu kemeja rusak. Sepuluh kali ongkos sekilo, atau sekantong?', tag: 'celah pertama' },
          { at: 'Menit 25–40', title: 'Pengecualian', text: 'Kerusakan yang sudah dicatat saat pakaian diterima tidak diganti.', tag: 'celah kedua' },
          { at: 'Menit 40–50', title: 'Perselisihan', text: 'Sampai jumlah tertentu diputuskan kepala cabang. Di atasnya, pemilik.' },
          { at: 'Menit 50–60', title: 'Membacakan ulang', text: 'Kamu membacakan catatan, petugas membetulkan dua hal.', mood: 'up', tag: 'wajib' }) +
        p('Diam sejenak setelah setiap jawaban. Banyak pengecualian muncul pada detik ketiga, diawali dengan “oh ya, sama satu lagi”.',
          'Lihat juga apa yang ada di meja. Buku tulis berisi catatan kerusakan, stiker warna di kantong, atau kalkulator dengan tombol yang aus adalah bagian dari aturan, walau tidak ada yang menyebutnya.') +
        p('Kalau obrolannya melebar ke keluhan lain, catat di halaman terpisah dan kembali ke aturan yang sedang digali. Keluhan itu mungkin berharga untuk nanti. Sampaikan bahwa kamu sudah menuliskannya, supaya petugasnya tahu ia didengar, lalu lanjutkan dengan kalimat, “Boleh kembali ke kemeja yang tadi?”') },
      { id: 'tulis', title: 'Memindahkannya ke tiket hari itu juga', body:
        p('Ingatanmu tentang percakapan memudar cepat. Tulis sebelum pulang, dalam bentuk yang bisa diperiksa orang lain:') +
        quote(b('Aturan ganti rugi, hasil bicara dengan petugas loket [cabang], [tanggal]'),
          'Batas: 10 kali ongkos cuci ' + b('kantong') + ' yang memuat barang rusak.',
          'Tidak diganti: kerusakan yang sudah dicatat saat penerimaan.',
          'Contoh: kantong 5 kg, ongkos Rp35.000, batas ganti rugi Rp350.000.',
          'Pemutus: kepala cabang sampai [jumlah], di atas itu pemilik.',
          b('Belum jelas:') + ' barang hilang ikut aturan ini atau tidak. Menunggu jawaban pemilik.') +
        p('Bagian “belum jelas” harus selalu ada, walau isinya kosong. Ia mencegah orang mengira semua sudah beres, dan mencegah alat mengisinya untukmu.',
          'Kirim tulisan itu kembali kepada petugasnya. Balasan “betul, tapi…” adalah hadiah.') },
      { id: 'alat', title: 'Baru sekarang membuka asisten', body:
        p('Dengan catatan itu, permintaanmu berubah dari “buatkan fitur ganti rugi” menjadi aturan lengkap dengan contoh angka. Contoh tadi menjadi tes pertama. Bagian yang belum jelas kamu sebutkan juga, dengan perintah supaya sistem menolak dan mengarahkan ke kepala cabang.',
          'Jangan menyertakan nama pelanggan, nomor telepon, atau foto nota dari buku catatan loket. Aturannya sudah cukup.') },
      { id: 'batas', title: 'Kalau satu jam tidak tersedia', body:
        p('Petugas sering sibuk, dan kamu tidak selalu berada di kota yang sama. Lima belas menit lewat telepon dengan pertanyaan pertama saja sudah lebih baik daripada menebak. Mengirim tiga contoh lewat pesan dan meminta jawaban “betul atau salah” juga bisa.',
          'Satu narasumber juga punya sudut pandangnya sendiri. Kalau aturannya dipakai di sepuluh cabang, tanyakan setidaknya kepada dua. Ketika jawabannya berbeda, jangan pilih diam-diam. Bawa perbedaan itu kepada orang yang namanya kamu catat pada pertanyaan ketiga.',
          'Untuk perubahan kecil yang tidak memuat keputusan, lewati seluruh acara ini. Tidak ada petugas loket yang senang diwawancarai soal warna tombol.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w50-24-siapa-yang-hafal-pengecualian',
    title: 'Siapa yang Hafal Semua Pengecualian di Tempatmu?',
    excerpt: 'Hampir setiap kantor punya satu orang dengan map yang tidak ada di sistem mana pun. Kenali siapa, seberapa rapuh keadaannya, dan apa yang bisa kamu bantu.',
    tags: ['Refleksi', 'Pengetahuan tim'],
    lead: 'Setiap kali ada kasus aneh, semua kepala menoleh ke meja yang sama. Begitu orangnya cuti, kasus anehnya ikut menumpuk.',
    sections: [
      { id: 'temukan', title: 'Menemukan orangnya', body:
        p('Jabatannya jarang tinggi, dan namanya jarang ada di bagan organisasi sebagai pakar. Kamu menemukannya lewat kebiasaan orang lain. Jawab tiga pertanyaan ini dengan nama:') +
        ol('Kalau ada kasus yang tidak bisa diproses sistem, siapa yang dipanggil?',
          'Siapa yang sering berkata, “Dulu pernah ada yang begini”?',
          'Siapa yang ketika cuti membuat sebuah pekerjaan berhenti?') +
        p(b('Satu nama untuk ketiganya') + ' berarti pengetahuan pentingmu tinggal di satu kepala. ' + b('Tiga nama berbeda') + ' lebih sehat, asal mereka saling tahu. ' + b('Tidak ada nama') + ' mungkin berarti aturanmu sudah tertulis baik. Mungkin juga kasus anehnya diputuskan asal-asalan dan tidak ada yang sadar.') +
        p('Tanyakan juga kepada satu orang dari bagian lain. Nama yang mereka sebut bisa berbeda, karena setiap ruangan sering punya penjaga pengecualiannya sendiri, dan mereka belum tentu saling mengenal.') },
      { id: 'isi', title: 'Apa yang sebenarnya ia simpan', body:
        p('Orang mengira isinya hafalan. Kalau diperhatikan lebih dekat, yang ia simpan adalah hubungan antarkejadian: kenapa pelanggan ini boleh begini, dan apa yang terjadi terakhir kali orang memaksakan cara lain.') +
        table(['Yang ia katakan', 'Yang ia simpan'],
          ['“Kalau dari cabang utara, cek dulu tanggalnya.”', 'Format data yang berbeda sejak lama'],
          ['“Jangan diproses hari Jumat.”', 'Urutan kerja dengan bagian lain'],
          ['“Yang ini harus lewat Bu Kepala.”', 'Batas kewenangan yang tidak tertulis'],
          ['“Itu pengecualian lama, biarkan saja.”', 'Janji yang pernah dibuat kepada seseorang']) +
        p('Asisten AI yang kamu pasang di sebelahnya tidak akan tahu satu pun dari ini sampai ada yang menuliskannya. Hal yang sama berlaku untuk rekan yang baru masuk Senin lalu.') +
        p('Karena bentuknya hubungan, pengetahuan itu sulit dipindahkan lewat daftar. Daftar akan berisi seratus pengecualian tanpa penjelasan mana yang masih berlaku. Cerita singkat tentang satu kejadian justru membawa alasannya sekalian, sehingga orang yang membacanya bisa menilai sendiri ketika keadaannya sedikit berbeda.') },
      { id: 'rapuh', title: 'Seberapa rapuh keadaannya?', body:
        p('Bayangkan orang itu mendapat kabar baik dan pindah kota dengan pemberitahuan dua minggu. Jawab dengan jujur:') +
        ul('Berapa banyak pekerjaan yang tetap jalan tanpa bertanya kepada siapa pun?',
          'Di mana orang akan mencari jawaban, dan apakah tempat itu ada isinya?',
          'Pernahkah kamu melihat isi mapnya?') +
        p('Kalau jawabannya membuatmu gelisah, perhatikan bahwa keadaan itu juga berat baginya. Orang yang menjadi satu-satunya sumber jawaban sulit cuti dengan tenang. Ponselnya berbunyi saat ia sedang menunggui anaknya sakit.') +
        p('Coba juga lihat dari sisi pelanggan. Ketika orang itu tidak masuk, apakah pelanggan mendapat jawaban berbeda, atau diminta datang lagi besok? Kalau ya, kerapuhannya sudah terasa sampai ke luar kantor, walaupun di dalam semua orang menganggapnya biasa.') },
      { id: 'dekati', title: 'Mendekati tanpa membuatnya merasa dikuras', body:
        p('Permintaan “tolong tuliskan semua yang kamu tahu” hampir selalu gagal. Terlalu besar, dan terdengar seperti persiapan untuk menggantikannya. Mulailah dari yang kecil dan beri sesuatu sebagai balasan.') +
        chat('Pembuka yang lebih ringan', 'Satu kasus, satu waktu, dan kamu yang menulis.',
          { who: 'Kamu', text: 'Kasus kemarin yang dari cabang utara itu menarik. Boleh aku duduk sepuluh menit dan mencatat caranya?', me: true },
          { who: 'Orang lama', text: 'Boleh. Tapi itu cuma kebiasaan, tidak ada aturannya.' },
          { who: 'Kamu', text: 'Justru itu. Kutulis, nanti tolong dikoreksi. Biar besok mereka tidak perlu meneleponmu saat cuti.', me: true }) +
        p('Cantumkan namanya sebagai sumber di catatan itu. Pengakuan kecil semacam ini sering kali belum pernah ia terima.') +
        p('Lakukan satu kasus setiap kali, dan biarkan ia yang menentukan mana yang paling merepotkan. Setelah beberapa catatan terkumpul, tunjukkan bahwa seseorang sudah memakainya untuk menyelesaikan kasus tanpa menelepon. Bukti kecil itu lebih membujuk daripada ajakan mana pun.') },
      { id: 'hatihati', title: 'Yang perlu dijaga', body:
        p('Map berisi kasus ganjil biasanya memuat nama, alamat, dan cerita orang. Tulis polanya, tinggalkan identitasnya. Dan jangan menyalin isinya ke alat mana pun sebelum tahu kebijakan kantormu.',
          'Bersiaplah juga menemukan kebiasaan yang tidak sejalan dengan aturan resmi. Tugasmu mencatat dan membawanya kepada orang yang berwenang, dengan cara yang tidak menjebak orang yang sudah berbaik hati bercerita. Katakan kepadanya lebih dulu.') },
      { id: 'langkah', title: 'Kalau ternyata orangnya kamu', body:
        p('Mungkin saat menjawab tiga pertanyaan awal, nama yang muncul adalah namamu. Rasanya menyenangkan dibutuhkan, dan melepasnya bisa terasa mengancam. Tanyakan pada dirimu: apakah aku ingin dibutuhkan karena hafal, atau karena bisa menilai kasus yang belum pernah terjadi? Yang kedua tidak hilang ketika catatannya dibagikan.',
          'Langkah pertamanya sama untuk semua orang. Tunggu kasus aneh berikutnya, lalu tulis lima baris: kejadiannya, keputusannya, alasannya, siapa yang memutuskan, dan tanggalnya. Satu kasus sudah cukup untuk memulai map yang bisa dibuka orang lain.') },
    ],
  },
];
