import { p, ul, ol, b, quote, table, vs, checks, story, chat, fig, node, arr, row, ask, anatomy, quad, dots, receipt, hub, range } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w20-31-pola-dampak-tindakan-waktu',
    title: 'Dampak, Tindakan, Waktu: Pola untuk Setiap Kabar Gangguan',
    excerpt: 'Tiga kata yang cukup untuk menyusun kabar gangguan apa pun, dari peminjaman sepeda sampai layanan besar. Lengkap dengan alasan penyebab sengaja ditinggalkan.',
    tags: ['Insiden', 'Komunikasi'],
    lead: 'Kabar yang baik jarang lahir dari bakat menulis. Ia lahir dari susunan yang sama, dipakai berulang, sampai orang yang sedang panik pun bisa mengisinya.',
    sections: [
      { id: 'sepeda', title: 'Dari satu kabar menjadi pola', body:
        p('Misalkan kamu mengurus aplikasi sepeda sewa di pinggir danau. Suatu Minggu pagi, sepeda yang dikembalikan ke rak tidak tercatat selesai. Penyewa melihat argonya terus berjalan, padahal sepedanya sudah terkunci. Kamu menulis kabar, orang-orang tenang, dan masalahnya beres sebelum siang.',
          'Kabar itu akan hilang di riwayat percakapan. Sayang sekali, sebab bagian tersulitnya sudah kamu kerjakan: memutuskan apa yang perlu disebut dan apa yang tidak. Kalau susunannya disimpan, kamu tidak perlu memutuskannya lagi pada gangguan berikutnya.') +
        ol(b('Dampak.') + ' Apa yang tidak bisa dilakukan orang, dan sejak kapan.',
          b('Tindakan.') + ' Apa yang bisa mereka lakukan sekarang, dan apa yang sedang kalian kerjakan.',
          b('Waktu.') + ' Kapan kabar berikutnya datang, selesai atau belum.') +
        anatomy('Kabar untuk penyewa sepeda', 'Contoh. Setiap bagian menjawab satu pertanyaan yang ada di kepala orang yang argonya masih berjalan.',
          ['Sejak sekitar pukul 08.20, sepeda yang sudah dikunci di rak masih tercatat disewa.', 'Dampak: orang mengenali masalahnya sendiri.'],
          ['Tinggalkan saja sepedanya di rak. Biaya setelah sepeda terkunci tidak akan ditagihkan.', 'Tindakan mereka, sekaligus menjawab rasa takut soal uang.'],
          ['Kami sedang menanganinya. Kabar berikutnya pukul 09.00, selesai atau belum.', 'Tindakan kalian dan waktunya.']) },
      { id: 'urutan', title: 'Kenapa urutannya begitu', body:
        p('Orang membaca kabar gangguan sambil bertanya, “ini soal aku atau bukan?” Dampak menjawabnya di kalimat pertama. Penyewa yang belum mengembalikan sepeda tahu bahwa ia akan kena. Orang yang baru mau menyewa tahu apa yang mungkin terjadi nanti.',
          'Begitu yakin bahwa ini soal dirinya, pertanyaan berikutnya adalah “lalu aku harus apa?” Baru sesudah itu ia sanggup memikirkan kapan. Kalau kamu membuka dengan jam kabar berikutnya, pembaca belum tahu kenapa ia harus menunggu.',
          'Urutan ini juga menolong ketika pesannya terpotong. Di layar kunci HP, sering hanya baris pertama yang tampil. Baris itu sebaiknya berisi kejadian, dan salam pembukanya boleh menyusul.') },
      { id: 'penyebab', title: 'Kursi kosong bernama penyebab', body:
        p('Tidak ada tempat untuk penyebab dalam pola ini, dan itu disengaja. Pada menit-menit awal, penyebab yang kamu miliki hampir selalu berupa dugaan. Kalau kamu menulis “gangguan jaringan operator” lalu ternyata kodemu sendiri yang salah, kamu harus menarik ucapan itu di depan orang yang sama. Kabar berikutnya, sebenar apa pun, akan dibaca dengan curiga.',
          'Menunda penyebab hampir tidak ada ruginya bagi penyewa sepeda. Pengetahuan tentang server tidak membuat argonya berhenti. Setelah terbukti, ceritakan dengan bahasa yang dimengerti, terutama kalau ada uang atau data orang yang terlibat.') },
      { id: 'sulit', title: 'Kalau salah satu bagiannya kosong', body:
        table(['Yang kosong', 'Tulis saja'],
          ['Tidak tahu persis siapa yang kena', '“Sebagian penyewa”, lalu sebut tandanya'],
          ['Tidak ada yang bisa dilakukan pengguna', '“Untuk sementara belum ada jalan lain”'],
          ['Tidak tahu kapan selesai', 'Jam kabar berikutnya, tanpa jam selesai'],
          ['Belum pasti sejak kapan', '“Sejak sekitar”, atau jam laporan pertama']) +
        p('Baris kedua terasa berat untuk dikirim. Kirim saja. Orang yang tahu tidak ada jalan lain bisa pergi mencari sarapan. Orang yang tidak diberi tahu akan berdiri di samping rak dan mencoba mengunci sepedanya berulang-ulang.') },
      { id: 'ulang', title: 'Pola yang sama untuk kabar kedua dan penutup', body:
        p('Tiga kata ini tetap berlaku sampai gangguannya selesai, hanya isinya yang bergeser. Di kabar kedua, dampak berubah menjadi keadaan terbaru: “sepeda yang dikembalikan sejak 08.45 sudah tercatat, yang sebelumnya masih kami bereskan”. Di kabar penutup, tindakan berubah menjadi hal yang boleh diabaikan: “tidak perlu mengajukan pengembalian, biayanya sudah kami koreksi”.',
          'Bagian waktu pun tetap ada di kabar terakhir kalau masih ada urusan yang tersisa, misalnya jam saldo penyewa kembali. Kalau tidak ada lagi yang tersisa, katakan bahwa itu kabar terakhir. Orang jadi tahu bahwa mereka boleh berhenti menunggu.') },
      { id: 'batas', title: 'Kapan pola ini tidak cukup', body:
        p('Gangguan semenit yang tidak dirasakan siapa pun tidak perlu diumumkan. Kalau yang kena hanya satu penyewa, balas orangnya langsung dengan namanya.',
          'Di ujung yang lain, ada kejadian yang terlalu berat untuk tiga kalimat. Kalau data pribadi bocor atau ada orang yang bisa terluka, misalnya rem sepeda yang terbukti rusak, hentikan layanannya dan libatkan orang yang berwenang sebelum menyusun pengumuman. Ada kewajiban hukum yang mungkin berlaku, dan pola ini tidak mengetahuinya.') },
      { id: 'mulai', title: 'Simpan satu contoh milikmu', body:
        p('Ambil satu gangguan yang pernah terjadi di aplikasimu dan tulis ulang kabarnya dengan pola ini. Letakkan di tempat yang bisa dibuka orang yang menjawab pesan. Di bawahnya tulis satu nama: siapa yang boleh mengirim tanpa menunggu izin.',
          'Contoh yang nyata lebih mudah ditiru daripada aturan. Orang bisa menunggu cukup lama kalau tahu sedang menunggu apa, dan sekarang kamu punya cara tetap untuk memberi tahu mereka.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w20-32-kok-tidak-ada-penyebabnya',
    title: '“Kok Tidak Ada Penyebabnya?” Tanya Rekanmu',
    excerpt: 'Kamu menempel tiga kata di tepi layar, dan rekan yang lewat merasa ada yang kurang. Cara menjawabnya dengan bukti dari kotak masukmu sendiri, tanpa berdebat.',
    tags: ['Komunikasi', 'Kerja tim'],
    lead: 'Kertasnya kecil, lemnya sudah mulai lepas di satu sudut. Rekanmu membaca tiga kata di sana, lalu menunjuk ruang kosong di bawahnya seolah-olah kamu lupa menulis sesuatu.',
    sections: [
      { id: 'momen', title: 'Percakapan di tepi meja', body:
        p('Kemarin aplikasi tebus resep milik jaringan apotek menolak semua resep dari satu rumah sakit. Kabarnya sudah terkirim, gangguannya sudah lewat. Kamu menempel tiga kata di monitor supaya lain kali tidak mulai dari nol: dampak, tindakan, waktu.') +
        chat('Pertanyaan yang masuk akal', 'Bagi pembuat aplikasi, penyebab memang bagian yang paling menarik.',
          { who: 'Rekan', text: 'Kok nggak ada penyebabnya?' },
          { who: 'Kamu', text: 'Memang sengaja nggak ada.', me: true },
          { who: 'Rekan', text: 'Bukannya itu yang paling ingin orang tahu?' },
          { who: 'Kamu', text: 'Coba kita lihat apa yang mereka tanyakan kemarin.', me: true }) +
        p('Kalimat terakhir itu mengubah segalanya. Kamu tidak mengajak berdebat soal selera menulis. Kamu mengajak membuka kotak masuk.') },
      { id: 'terjadi', title: 'Apa yang sebenarnya sedang terjadi', body:
        p('Kalian berdua membayangkan pembaca yang berbeda. Rekanmu membayangkan dirinya: orang yang membaca “resep ditolak” dan langsung ingin tahu layanan mana yang gagal. Kamu membayangkan seseorang di kursi tunggu apotek dengan anak yang demam di pangkuannya.',
          'Dua pembaca itu sama-sama ada. Hanya saja, yang pertama duduk di ruanganmu dan bisa bertanya langsung. Yang kedua hanya menerima satu pesan. Kabar untuk umum ditulis bagi orang kedua, sedangkan orang pertama dilayani lewat catatan teknis tim. Kalau keduanya dipaksa berbagi satu pesan, yang kalah biasanya orang yang sedang terburu-buru, karena kalimat untuknya terkubur di bawah istilah yang tidak ia kenal. Padahal pesan itu dikirim terutama untuk dirinya.') },
      { id: 'hitung', title: 'Hitung pertanyaannya bersama', body:
        p('Buka percakapan kemarin dan golongkan setiap pertanyaan. Kegiatan ini hanya butuh beberapa menit, dan hasilnya lebih meyakinkan daripada pendapat siapa pun.') +
        table(['Yang ditanyakan', 'Contoh jumlah', 'Dijawab oleh'],
          ['Apakah resep saya hilang?', '9', 'Dampak'],
          ['Saya harus ke mana?', '7', 'Tindakan'],
          ['Masih lama?', '5', 'Waktu'],
          ['Rusaknya karena apa?', '1', 'Penyebab']) +
        p('Angka di atas hanya contoh. Hitung milikmu sendiri dan bersiaplah menerima hasil yang berbeda. Kalau penggunamu adalah sesama programmer, misalnya pemakai API, pertanyaan tentang penyebab bisa jauh lebih sering muncul, dan kabarmu memang perlu menyesuaikan.') },
      { id: 'tanda', title: 'Tanda penyebab sedang menyelinap masuk', body:
        p('Meski sudah sepakat, penyebab punya banyak cara untuk kembali ke dalam draf. Kenali bentuk-bentuknya:') +
        ul('Kata “karena” muncul sebelum kata “bisa”.',
          'Ada nama layanan yang tidak pernah dilihat pengguna.',
          'Ada kata “sepertinya”, “kemungkinan”, atau “diduga”.',
          'Kalimat pertama menjelaskan sistem, dan orangnya baru disebut di kalimat ketiga.') +
        p('Penyebabnya sering dimasukkan dengan niat baik: supaya terlihat terbuka. Keterbukaan yang berguna bagi orang di kursi tunggu adalah kejujuran tentang keadaannya. “Kami belum tahu penyebabnya” juga terbuka, dan kalimat itu tidak perlu ditarik kembali.') },
      { id: 'hak', title: 'Rekanmu tetap punya alasan yang bagus', body:
        p('Jangan memenangkan percakapan ini terlalu telak. Di balik pertanyaannya ada kepedulian yang benar: orang berhak tahu apa yang terjadi, dan perusahaan yang selalu berkata “ada kendala teknis” memang pantas dicurigai.',
          'Jadi tawarkan tempat untuk kepeduliannya. Sepakati bahwa setelah penyebabnya terbukti, akan ada satu penjelasan pendek bagi yang ingin tahu, misalnya di halaman bantuan: apa yang terjadi, siapa yang kena, dan apa yang kalian ubah. Rekanmu bisa menjadi penulisnya. Dengan begitu, kabar pertama tetap ringan dan rasa ingin tahu orang tetap dilayani, pada saat kalian sudah punya jawaban yang tidak akan berubah.') },
      { id: 'sepuluh', title: 'Kalau pertanyaan ini muncul saat gangguan', body:
        p('Hari ini kalian punya waktu untuk mengobrol. Saat gangguan berjalan, kamu hanya punya beberapa menit. Pakai urutan ini supaya kabarnya tidak tertahan oleh debat kalimat.') +
        story('Dari usul sampai terkirim', 'Usul rekanmu tetap dihargai, di tempat yang tepat.',
          { at: 'Menit 0', title: 'Dengarkan usulnya', text: '“Tambahkan bahwa ini gara-gara data rumah sakit.”' },
          { at: 'Menit 1', title: 'Tanyakan buktinya', text: 'Sudah terbukti, atau masih dugaan?' },
          { at: 'Menit 2', title: 'Pindahkan ke catatan tim', text: 'Dugaannya berguna bagi yang memperbaiki.', tag: 'jangan dibuang' },
          { at: 'Menit 3', title: 'Kirim tiga bagian', text: 'Dampak, tindakan, waktu.', mood: 'up' },
          { at: 'Nanti', title: 'Ceritakan sebabnya', text: 'Setelah terbukti, kepada yang membutuhkan.' }) +
        p('Ada alasan tambahan untuk berhati-hati di sini. Menyebut “data rumah sakit” sebagai biang berarti menunjuk pihak lain di depan umum. Kalau kelak ternyata keliru, kamu punya satu pengguna yang kesal dan satu mitra yang marah.') },
      { id: 'kertas', title: 'Kertasnya biarkan tetap pendek', body:
        p('Setelah melihat daftar pertanyaan itu, rekanmu mungkin mengusulkan kata keempat: maaf, tautan, nomor tiket. Semuanya boleh ada di pesan. Tetap saja, kertas di monitor sebaiknya berisi hal yang tidak boleh ketinggalan, dan jumlahnya harus cukup sedikit untuk diingat saat tanganmu gemetar.',
          'Kalau kalian masih belum sepakat, uji pada gangguan berikutnya. Kirim tiga bagian, lalu hitung berapa orang yang membalas dengan bertanya sebabnya. Biarkan kotak masuk yang menjadi wasit.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w20-33-tiga-hal-yang-dibutuhkan-penunggu',
    title: 'Tiga Hal yang Dibutuhkan Orang yang Sedang Tertahan',
    excerpt: 'Diakui, bisa bertindak, dan tahu kapan mendengar lagi. Kenapa tiga kebutuhan ini cukup, dan kenapa dugaan yang dikirim terlalu cepat merusak kabar sesudahnya.',
    tags: ['Komunikasi', 'Pengguna'],
    lead: 'Pesawat berguncang. Pilot yang baik tidak menjelaskan aliran udara di atas pegunungan. Ia berkata ada guncangan, tetap duduk dan pasang sabuk, dan akan bicara lagi setelah melewatinya.',
    sections: [
      { id: 'kebutuhan', title: 'Tiga kebutuhan di balik tiga kata', body:
        p('Dampak, tindakan, dan waktu mudah dihafal. Yang membuatnya bertahan adalah kebutuhan manusia di belakangnya. Kalau kamu memahami kebutuhannya, kamu bisa menyusun kabar yang bagus bahkan tanpa mengingat polanya.') +
        table(['Kata', 'Kebutuhan orang yang tertahan', 'Tanpa itu, ia akan'],
          ['Dampak', 'Diakui: “ini memang terjadi, bukan salahku”', 'Mencoba lagi berkali-kali'],
          ['Tindakan', 'Punya kendali atas langkahnya sendiri', 'Diam di tempat atau menebak'],
          ['Waktu', 'Bisa merencanakan sisa harinya', 'Mengecek layar tiap menit']) +
        p('Bayangkan orang yang sedang mengajukan perpanjangan paspor lewat aplikasi, lalu unggahan fotonya selalu gagal. Selama belum ada pengakuan, ia mengira fotonya yang salah. Ia memotret ulang, ganti baju, mencari dinding putih. Satu kalimat tentang dampak menghentikan semua usaha yang sia-sia itu.') },
      { id: 'kendali', title: 'Kendali kecil di tengah hal yang tidak bisa diatur', body:
        p('Kebutuhan kedua sering diremehkan. Orang yang tertahan tidak bisa memperbaiki sistemmu. Ia bisa menentukan apa yang ia lakukan sekarang, asal diberi pilihan yang nyata.',
          'Pilihannya tidak perlu hebat. “Data yang sudah diisi tersimpan, kamu bisa menutup aplikasi dan melanjutkan nanti” adalah tindakan. “Kalau berangkat dalam tiga hari, datang langsung ke kantor dengan berkas asli” juga tindakan, dan ditujukan kepada orang yang paling terdesak. Bahkan “tidak ada yang perlu dilakukan” menenangkan, karena mengizinkan orang untuk berhenti berusaha. Pilihan yang ditulis dengan jelas juga membagi orang dengan sendirinya: yang santai menunggu di rumah, yang terdesak berangkat ke kantor, dan antrean di loket tetap masuk akal.') },
      { id: 'dugaan', title: 'Kenapa dugaan merusak kabar berikutnya', body:
        p('Setiap kabar yang kamu kirim melakukan dua hal: menyampaikan isi, dan mengajari orang seberapa bisa kamu dipercaya. Pelajaran kedua ini bertahan lebih lama.') +
        dots('Kepercayaan setelah beberapa kabar', 'Titik menggambarkan arah perubahannya, bukan hasil pengukuran.',
          ['Kabar pendek yang benar', 3, 'orang menunggu kabar berikutnya'],
          ['Dua kabar tepat jam', 4, 'jam yang kamu sebut mulai dipegang'],
          ['Dugaan yang ternyata benar', 4, 'beruntung, tidak bisa diandalkan'],
          ['Dugaan yang ditarik kembali', 2, 'kabar benar pun ikut diragukan'],
          ['Dua kali menarik ucapan', 1, 'orang mencari sumber lain']) +
        p('Baris ketiga adalah jebakannya. Dugaan yang kebetulan tepat memberi pujian yang sama dengan fakta yang sudah diperiksa, sehingga kamu terdorong mengulanginya. Bedakan keduanya dengan bertanya, “bagaimana aku tahu ini?” Kalau jawabannya “rasanya begitu”, simpan untuk catatan tim.') },
      { id: 'satu', title: 'Kalau hanya sempat memenuhi satu', body:
        p('Kadang kamu cuma punya setengah menit. Kebutuhan mana yang didahulukan? Tergantung akibat terburuk yang mungkin dilakukan orang sambil menunggu.',
          'Kalau mereka bisa merugikan diri sendiri, misalnya membayar biaya paspor dua kali, dahulukan tindakan: “jangan membayar ulang, pembayaranmu tercatat”. Kalau mereka sedang menyalahkan diri sendiri, dahulukan pengakuan. Kalau mereka sudah tahu masalahnya dan sudah punya jalan sementara, yang tersisa hanya waktu.',
          'Pertanyaan “apa hal terburuk yang bisa mereka lakukan dalam sepuluh menit ke depan?” sering menghasilkan kalimat paling berguna di seluruh pesan.') },
      { id: 'lain', title: 'Di luar aplikasi', body:
        p('Prinsipnya berlaku di mana pun ada orang yang menunggu tanpa bisa ikut memperbaiki. Montir yang baik berkata: motor ini belum aman dipakai, tinggalkan di sini dan pulanglah dengan angkutan lain, saya telepon jam tiga. Ia tidak menyebut “kayaknya pompa bensin” sebelum membukanya, sebab pelanggan akan langsung mencari harga pompa bensin.',
          'Dokter jaga melakukan hal serupa kepada keluarga pasien. Keadaan sekarang, yang sedang dikerjakan, dan kapan ia akan keluar lagi menemui mereka. Diagnosis yang belum terbukti disebut sebagai belum terbukti.',
          'Polanya sama karena orang yang menunggu di ketiga tempat itu mempunyai kebutuhan yang sama.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti', body:
        p('Ada keadaan ketika penyebab termasuk hal yang dibutuhkan. Kalau sebabnya mengubah tindakan orang, sebutkan. “Kata sandi beberapa akun dicoba oleh pihak lain, segera ganti kata sandimu” tidak masuk akal tanpa sebabnya. Ukurannya sederhana: ' + b('apakah orang akan bertindak berbeda kalau mengetahuinya?'),
          'Pembaca teknis juga berbeda. Tim lain yang memakai layananmu mungkin perlu tahu bagian mana yang bermasalah supaya bisa mengalihkan lalu lintasnya sendiri. Bagi mereka, itu termasuk tindakan.',
          'Terakhir, tiga kebutuhan ini berlaku selama orang masih tertahan. Setelah pulih, muncul kebutuhan keempat, yaitu mengerti apa yang terjadi dan yakin bahwa itu tidak mudah terulang. Penyebab mendapat tempatnya di sana.') },
      { id: 'coba', title: 'Ujian satu menit', body:
        p('Ambil pesan gangguan terakhir yang kamu terima dari layanan apa pun: bank, operator, sekolah. Baca sebagai orang yang tertahan. Setelah selesai, bisakah kamu berkata “ini memang terjadi”, “aku akan melakukan ini”, dan “aku akan mengecek lagi jam sekian”? Kalimat yang tidak bisa kamu lengkapi menunjukkan bagian yang hilang. Lalu lakukan hal yang sama pada pesan terakhir yang kamu kirim sendiri.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w20-34-setiap-gangguan-harus-diumumkan',
    title: 'Mitos: Setiap Gangguan Harus Diumumkan ke Semua Orang',
    excerpt: 'Setelah belajar terbuka, mudah sekali mengumumkan semuanya kepada semua orang. Padahal kabar yang tidak menyangkut penerimanya mengikis perhatian pada kabar penting.',
    tags: ['Komunikasi', 'Insiden'],
    lead: 'Alarm mobil tetangga berbunyi tiap kali kucing lewat. Minggu pertama kamu menengok ke jendela. Minggu ketiga, mobil itu bisa dibawa pergi pencuri dan kamu hanya akan menaikkan volume televisi.',
    sections: [
      { id: 'masuk-akal', title: 'Dari niat yang baik', body:
        p('Kebiasaan ini biasanya tumbuh setelah pengalaman buruk. Timmu pernah diam terlalu lama, orang marah, lalu dibuat aturan: apa pun yang terjadi, umumkan. Aturan yang tegas terasa aman, karena tidak ada lagi yang harus menimbang.',
          'Sekarang bayangkan aplikasi perpustakaan daerah dengan puluhan ribu anggota. Selasa malam, pencarian katalog melambat selama tiga menit pada pukul 23.40. Pagi harinya semua anggota menerima pemberitahuan: “Kami mengalami gangguan pada layanan pencarian. Layanan sudah normal. Mohon maaf atas ketidaknyamanan ini.”',
          'Hampir semua penerimanya sedang tidur pada jam itu. Bagi mereka, pesan ini justru kabar pertama bahwa ada sesuatu yang rusak. Sebagian bertanya-tanya apakah pinjamannya ikut terhapus, lalu menelepon petugas yang baru membuka pintu dan belum tahu apa-apa soal semalam.') },
      { id: 'harga', title: 'Yang ikut terkirim bersama pengumuman', body:
        receipt('Biaya satu pengumuman yang tidak perlu', 'Tidak satu pun tampak di hari pengirimannya.', 'kabar penting berikutnya tidak dibaca',
          ['Orang yang tidak kena ikut cemas', 'pertanyaan baru di kotak masuk'],
          ['“Dataku aman?”', 'petugas menjawab hal yang tidak terjadi'],
          ['Notifikasi dimatikan', 'jalur daruratmu mengecil'],
          ['Orang yang kena ikut tenggelam', 'tidak tahu pesan mana untuk dirinya']) +
        p('Baris ketiga paling sulit diperbaiki. Orang yang sudah mematikan pemberitahuan tidak akan menyalakannya lagi hanya karena kali ini kabarnya sungguh penting. Perhatian mereka adalah persediaan yang terbatas, dan kamu memakainya untuk tiga menit pada tengah malam.') },
      { id: 'ukuran', title: 'Pertanyaan yang lebih baik', body:
        p('Ganti “apakah ada gangguan?” dengan ' + b('“siapa yang sedang menunggu?”') + ' Jawabannya langsung menunjukkan penerima kabar, dan sering kali jauh lebih sempit daripada “semua orang”.') +
        fig('Siapa yang perlu dikabari', 'Kabar mengikuti orang yang menunggu, dan berhenti di sana.',
          row(ask('Ada yang tertahan atau dirugikan?'), arr('tidak'), node('Catat untuk tim', 'Tidak perlu pengumuman')),
          row(ask('Hanya beberapa orang?'), arr('ya'), node('Balas langsung', 'Sebut urusan mereka')),
          row(ask('Satu kelompok?'), arr('ya'), node('Kabari kelompok itu', 'Misalnya satu cabang', true)),
          row(ask('Hampir semua?'), arr('ya'), node('Umumkan', 'Di tempat yang mereka lihat'))) +
        p('Kalau di perpustakaan itu ada sebelas anggota yang gagal memperpanjang pinjaman dan terkena denda, kabari kesebelas orang itu. Tulis bahwa perpanjangannya gagal di pihak kalian dan dendanya sudah dihapus. Kabar seperti ini jauh lebih berarti daripada permintaan maaf massal, dan puluhan ribu orang lain bisa menikmati paginya.') },
      { id: 'cakupan', title: 'Lebar yang salah ke arah sebaliknya', body:
        p('Mempersempit penerima juga bisa kebablasan. Kamu mengabari sebelas anggota yang gagal memperpanjang pinjaman, dan lupa kepada petugas di meja depan. Siang harinya seorang anggota datang membawa pesanmu, dan petugas itu tidak tahu apa yang dibicarakan.',
          'Jadi setelah menemukan siapa yang tertahan, tanyakan sekali lagi: siapa yang akan ditemui atau dihubungi oleh orang-orang ini? Petugas depan, pustakawan cabang, atau rekan yang menjawab telepon perlu mendapat kabar yang sama, lebih dulu kalau bisa. Dengan dua pertanyaan itu, kabarmu menjangkau orang yang tepat tanpa membangunkan seluruh kota.') },
      { id: 'catat', title: 'Tidak diumumkan berbeda dengan disembunyikan', body:
        p('Memilih untuk tidak mengumumkan harus meninggalkan jejak. Tulis di catatan tim: jam, gejala, siapa yang kena, dan alasan kabarnya tidak dikirim. Kalau tiga gangguan tiga menit terjadi dalam sepekan, catatan itulah yang menunjukkan bahwa ada masalah yang sedang tumbuh.',
          'Banyak layanan juga memiliki halaman status. Halaman itu dibaca oleh orang yang memang mencarinya, sehingga gangguan kecil boleh tercatat di sana tanpa mengusik siapa pun. Ini jalan tengah yang bagus: informasinya tersedia, perhatiannya tidak dipaksa.') },
      { id: 'benar', title: 'Kapan memang semua orang perlu tahu', body:
        ul('Ada data pribadi yang mungkin terbuka. Di sini aturan hukum bisa mewajibkan pemberitahuan, jadi libatkan orang yang memahaminya.',
          'Orang harus melakukan sesuatu, misalnya mengganti kata sandi atau memeriksa tagihan.',
          'Kamu tidak bisa memastikan siapa yang kena, dan akibatnya cukup serius.',
          'Kalian sudah berjanji, misalnya dalam kontrak, untuk melaporkan setiap gangguan.') +
        p('Pada butir ketiga, akui batas pengetahuanmu: “kami belum bisa memastikan siapa saja yang terkena, karena itu kami mengabari semua anggota”. Kalimat ini menjelaskan kenapa orang yang merasa baik-baik saja ikut menerima pesannya.',
          'Hati-hati juga dengan alasan yang nyaman. “Tidak perlu diumumkan” kadang diucapkan karena malu. Ujilah dengan membayangkan salah satu orang yang kena mengetahuinya sendiri pekan depan. Kalau ia berhak merasa dibohongi, kabari sekarang.') },
      { id: 'coba', title: 'Periksa tiga kabar terakhirmu', body:
        p('Buka tiga pengumuman terakhir dari aplikasimu. Untuk masing-masing, perkirakan berapa penerimanya dan berapa yang sungguh terkena. Kalau jaraknya sangat jauh, cari tahu apakah alatmu bisa mengirim kepada satu kelompok saja. Kalau belum bisa, kemampuan itu mungkin lebih berguna daripada templat pengumuman yang lebih indah.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w20-35-siapkan-kabar-sebelum-gangguan',
    title: 'Menulis Kabar untuk Gangguan yang Belum Terjadi',
    excerpt: 'Satu jam di hari tenang untuk menyiapkan tiga draf kabar: memilih gangguan yang mungkin, menulis dampak dan tindakan, dan menentukan siapa yang boleh mengirim.',
    tags: ['Komunikasi', 'Templat'],
    lead: 'Kalimat paling sulit ditulis adalah kalimat yang ditunggu orang marah. Jadi tulislah sekarang, selagi tidak ada yang marah dan kamu masih sempat mengganti kata.',
    sections: [
      { id: 'pilih', title: 'Lima belas menit pertama: pilih tiga gangguan', body:
        p('Contoh di sini memakai aplikasi panggil teknisi pendingin ruangan. Pelanggan memilih jam, teknisi menerima tugas, dan pembayaran dilakukan setelah selesai. Kumpulkan semua hal yang pernah atau bisa macet, lalu letakkan di peta.') +
        quad('Gangguan mana yang disiapkan dulu', 'Mulai dari kanan atas. Yang jarang dan ringan tidak perlu draf.', ['Jarang', 'Cukup sering'], ['Berat bagi orang', 'Ringan'],
          [['Data pelanggan terbuka', 'Bukan urusan templat, libatkan yang berwenang'], ['Tugas tidak sampai ke teknisi', 'Pelanggan menunggu di rumah'], ['Foto profil tidak tampil', 'Lewati'], ['Pemberitahuan terlambat', 'Satu draf pendek cukup']], 1) +
        p('Pilih menurut apa yang dialami orang, dan jangan menurut bagian sistem. “Basis data mati” tidak bisa dijadikan kabar, karena akibatnya bermacam-macam. “Pelanggan sudah memesan tetapi teknisinya tidak datang” bisa. Untuk contoh ini, tiga pilihannya adalah tugas yang tidak sampai, pembayaran yang gagal, dan jadwal yang tampil kosong.') },
      { id: 'tulis', title: 'Tiga puluh menit berikutnya: tulis drafnya', body:
        p('Isi dampak dan tindakan sekarang. Biarkan jamnya kosong, karena hanya itu yang belum bisa kamu ketahui.') +
        quote(b('Tugas tidak sampai ke teknisi.') + ' “Sejak sekitar pukul [jam], sebagian pesanan servis tidak diterima teknisi, sehingga teknisi mungkin tidak datang sesuai jadwal. Kalau teknisimu belum datang 30 menit setelah jamnya, balas pesan ini dengan nomor pesanan dan kami jadwalkan ulang tanpa biaya. Kabar berikutnya pukul [jam], selesai atau belum.”',
          b('Pembayaran gagal.') + ' “Sejak sekitar pukul [jam], pembayaran di aplikasi gagal. Servis tetap berjalan. Jangan mengulang pembayaran, tagihannya bisa dilunasi besok. Kabar berikutnya pukul [jam], selesai atau belum.”') +
        p('Menulis draf pertama biasanya memunculkan pertanyaan yang lebih besar daripada kalimatnya. Betulkah penjadwalan ulang boleh gratis? Siapa yang akan membaca balasan berisi nomor pesanan? Bolehkah teknisi pulang tanpa dibayar hari itu? Semua itu keputusan usaha, dan sekarang ada waktu untuk menanyakannya kepada orang yang berhak.') },
      { id: 'uji', title: 'Uji drafnya pada orang lain', body:
        p('Berikan drafnya kepada seseorang di luar tim dan tanyakan satu hal: “kalau kamu menerima ini, kamu akan ngapain?”') +
        vs('Hasil uji untuk draf pertama', 'Yang tertulis', 'Diperbaiki menjadi',
          ['“Sebagian order gagal di-assign”', '“Sebagian pesanan tidak diterima teknisi”'],
          ['“Hubungi CS kami”', '“Balas pesan ini dengan nomor pesanan”'],
          ['“Harap menunggu”', '“Kalau lewat 30 menit, ...”']) +
        p('Kalau jawabannya “aku akan menelepon”, sedangkan kamu ingin orang membalas pesan, kalimat tindakannya belum bekerja. Ganti dan coba lagi kepada orang yang lain.') },
      { id: 'sulit', title: 'Draf ketiga: ketika tidak ada yang bisa dilakukan', body:
        p('Jadwal yang tampil kosong lebih sulit ditulis, karena pelanggan tidak bisa berbuat apa-apa dan teknisi pun tidak tahu harus ke mana. Tahan keinginan untuk mengisi kekosongan itu dengan kalimat yang manis. Tulis keadaannya:') +
        quote('“Sejak sekitar pukul [jam], jadwal servis tidak tampil di aplikasi. Pesananmu tetap tersimpan, tetapi untuk sementara belum ada cara melihatnya. Kamu tidak perlu memesan ulang. Kabar berikutnya pukul [jam], selesai atau belum.”') +
        p('Kalimat “pesananmu tetap tersimpan” hanya boleh ada kalau seseorang memeriksanya saat gangguan terjadi. Tandai kalimat semacam itu di drafmu dengan catatan kecil, misalnya “periksa dulu di basis data”. Draf yang jujur menunjukkan bagian mana yang harus dibuktikan sebelum dikirim.') },
      { id: 'izin', title: 'Lima belas menit terakhir: tempat dan izin', body:
        p('Draf terbaik pun tidak berguna kalau pengirimnya harus menunggu persetujuan. Karena drafnya sudah dibaca dan disetujui hari ini, izinnya bisa diberikan sekaligus: siapa pun yang bertugas boleh mengisi jam dan mengirimkannya. Perubahan di luar itu baru perlu ditanyakan.') +
        checks('Selesai dalam satu jam',
          'Tiga gangguan dipilih menurut apa yang dialami orang.',
          'Tiap draf punya dampak, tindakan, dan tempat kosong untuk jam.',
          'Janji di dalamnya, misalnya tanpa biaya, sudah disetujui yang berwenang.',
          'Satu orang di luar tim memahami apa yang harus dilakukan.',
          'Drafnya tersimpan di tempat yang bisa dibuka tim layanan dari HP.',
          'Nama yang boleh mengirim tertulis di atasnya, beserta satu cadangan.') },
      { id: 'batas', title: 'Bahaya draf yang terlalu siap', body:
        p('Draf yang rapi menggoda orang untuk mengirim tanpa membaca. Padahal gangguannya mungkin mirip tetapi tidak sama. Misalnya pembayaran sebenarnya berhasil tetapi tertagih dua kali. Dalam keadaan itu, kalimat “jangan mengulang pembayaran” sudah terlambat. Tulis satu baris peringatan di atas setiap draf: ' + b('“Baca keras-keras sekali. Apakah setiap kalimatnya benar sekarang?”'),
          'Drafnya juga bisa basi. Ketika cara membayar berubah, tindakan yang dianjurkan mungkin ikut berubah. Tinjau tiga draf itu setiap kali alurnya diubah, dan hapus yang tidak lagi berlaku.') },
      { id: 'mulai', title: 'Kalau tidak punya satu jam', body:
        p('Siapkan satu draf saja, untuk gangguan yang terakhir kali terjadi. Kamu sudah tahu apa yang ditanyakan orang waktu itu dan apa yang akhirnya menolong mereka. Salin keduanya ke dalam kalimat dampak dan tindakan, kosongkan jamnya, lalu simpan. Sepuluh menit itu akan menghapus satu perdebatan kalimat pada saat semua orang paling sibuk.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w20-36-siapa-yang-boleh-menekan-kirim',
    title: 'Siapa yang Boleh Menekan Tombol Kirim?',
    excerpt: 'Kabarnya sudah jadi, orangnya sudah menunggu, dan pesannya diam di kotak persetujuan. Telusuri jalur izin di tempatmu dan temukan satu bagian yang bisa dipendekkan.',
    tags: ['Refleksi', 'Kerja tim'],
    lead: 'Ingat kabar gangguan terakhir yang keluar dari tempatmu. Lewati isinya. Telusuri perjalanannya: dari jari siapa ia berangkat, dan di meja siapa ia paling lama berhenti?',
    sections: [
      { id: 'jalur', title: 'Gambar jalurnya dulu', body:
        p('Tulis setiap orang yang disinggahi kabar itu sebelum sampai ke pengguna. Jangan memakai alur resmi yang ada di dokumen. Pakai yang benar-benar terjadi, termasuk “menunggu balasan karena beliau sedang menyetir”.',
          'Sebagai pembanding, ini perjalanan satu kabar di aplikasi lelang hasil laut. Nelayan tidak bisa memasukkan harga, dan ikan di atas es tidak mau menunggu.') +
        story('Satu kabar, empat meja', 'Contoh. Menulisnya tiga menit, perjalanannya lebih dari setengah jam.',
          { at: '05.10', title: 'Ditulis', text: 'Petugas layanan menyelesaikan tiga kalimat pada 05.13.' },
          { at: '05.14', title: 'Ketua tim', text: '“Bagus, tapi coba tanya manajer dulu.”' },
          { at: '05.25', title: 'Manajer', text: 'Baru bangun. Mengganti satu kata.' },
          { at: '05.38', title: 'Pemilik', text: 'Membalas dengan jempol.', mood: 'down' },
          { at: '05.46', title: 'Terkirim', text: 'Sebagian nelayan sudah menjual ke tengkulak.', mood: 'down' }) },
      { id: 'berhenti', title: 'Apa yang ditambahkan setiap meja?', body:
        p('Sekarang tanyakan pada setiap perhentian: apa yang berubah di sana? Jawabannya biasanya jatuh ke salah satu dari ini.') +
        ul(b('Faktanya diperiksa.') + ' Meja ini berguna. Pertanyaannya hanya apakah bisa dilakukan sebelum gangguan.',
          b('Ada janji yang perlu izin,') + ' misalnya ganti rugi. Ini juga wajar. Kabar pertama bisa dikirim tanpa janji itu.',
          b('Satu kata diganti supaya lebih halus.') + ' Hitung berapa menit harganya.',
          b('Tidak ada yang berubah.') + ' Meja ini memberi rasa aman kepada pengirimnya. Rasa aman itu bisa diberikan lebih awal, dalam bentuk izin tertulis.') +
        p('Kalau meja terlama ada di jenis keempat, kamu baru saja menemukan perbaikan yang tidak memerlukan satu baris kode pun.') },
      { id: 'takut', title: 'Apa yang sebenarnya dikhawatirkan?', body:
        p('Aturan persetujuan jarang dibuat tanpa sebab. Mungkin pernah ada kabar yang salah menyebut angka, atau kalimat yang dikutip orang dengan nada mengejek. Tanyakan sejarahnya sebelum mengusulkan perubahan.') +
        chat('Percakapan yang membuka jalan', 'Ketakutannya sempit, sedangkan aturannya sangat lebar.',
          { who: 'Kamu', text: 'Bu, yang paling Ibu khawatirkan dari kabar tanpa persetujuan apa?', me: true },
          { who: 'Manajer', text: 'Dulu ada yang janji ganti uang. Kita nggak sanggup bayar.' },
          { who: 'Kamu', text: 'Kalau kabarnya dilarang menyebut uang dan jam selesai, boleh langsung kirim?', me: true },
          { who: 'Manajer', text: 'Kalau begitu boleh. Tembuskan saja ke saya.' }) +
        p('Perhatikan hasilnya. Manajer tetap tahu semuanya, hanya urutannya yang dibalik: kabar dikirim, lalu ia membaca. Kalau di posisimu kamulah manajernya, tanyakan hal yang sama kepada dirimu. Apa yang paling buruk dari kabar yang keluar tanpa kamu lihat, dan bisakah itu dicegah dengan satu larangan yang jelas?') },
      { id: 'sendiri', title: 'Kalau izinnya sudah ada, tetapi kamu tetap menunggu', body:
        p('Kadang jalurnya sudah pendek, dan yang menahan adalah dirimu. Kamu boleh mengirim, tetapi tetap bertanya “ini oke nggak?” kepada tiga orang. Tidak ada yang salah dengan meminta pendapat satu orang. Tanyakan saja pada dirimu, apakah kamu mencari kesalahan fakta atau mencari teman untuk menanggung akibatnya?',
          'Kalau yang kedua, kebutuhan itu nyata dan layak dibicarakan. Orang berani menekan tombol kirim ketika mereka tahu apa yang terjadi kalau keliru. Cobalah bertanya kepada timmu: “kalau kabarku ada yang salah, apa yang akan kita lakukan?” Jawaban “kita betulkan di kabar berikutnya” memberi izin yang lebih kuat daripada tulisan mana pun.') },
      { id: 'angka', title: 'Beri angka pada jalurmu', body:
        range('Lama kabar menunggu persetujuan', 'Angka contoh. Ganti dengan dua kejadian terakhir di tempatmu.', 'menit', 40,
          { name: 'Menulis kabarnya', from: 2, to: 5 },
          { name: 'Menunggu persetujuan', from: 10, to: 35, note: 'tergantung siapa yang bangun' },
          { name: 'Dengan izin di muka', from: 0, to: 2, note: 'cukup membaca ulang' }) +
        p('Bandingkan bagian menunggu dengan jam kabar yang biasa kamu janjikan. Kalau persetujuannya bisa makan waktu 35 menit, janji “kabar lagi dalam setengah jam” tidak pernah sepenuhnya berada di tanganmu.') },
      { id: 'malam', title: 'Uji dengan jam yang buruk', body:
        p('Jalur yang lancar pada pukul sepuluh pagi bisa buntu pada pukul lima subuh, dan lelang hasil laut memang terjadi pada pukul lima subuh. Jadi ulangi pertanyaannya untuk tiga keadaan: hari libur, tengah malam, dan ketika orang yang biasa menyetujui sedang di pesawat. Siapa yang menekan kirim?',
          'Kalau jawabannya “ya ditunggu saja”, kamu tahu bahwa aturanmu hanya berlaku pada jam kantor, sedangkan aplikasimu berjalan sepanjang hari.') },
      { id: 'langkah', title: 'Satu kalimat izin', body:
        p('Langkahmu berikutnya hanya satu kalimat, dan sebaiknya disetujui pada hari yang tenang:') +
        quote('“Saat ada gangguan, [nama] atau [nama cadangan] boleh langsung mengirim kabar yang berisi dampak, tindakan, dan jam kabar berikutnya. Yang menyebut uang, data pribadi, atau jam selesai harus disetujui [nama] dulu.”') +
        p('Bacakan kepada orang yang biasa memberi persetujuan, dan tanyakan apa yang perlu ditambah supaya ia nyaman. Kalau ia keberatan, kamu akan mendengar alasannya sekarang, ketika tidak ada ikan yang mencair di atas meja lelang. Setelah disepakati, tempelkan di atas templat kabarmu supaya orang yang bertugas pukul lima pagi tidak perlu mencari-cari.') },
    ],
  },
];
