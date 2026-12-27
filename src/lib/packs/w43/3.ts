import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, fig, node, arr, row, ask, loop, quad, stack, range } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w43-13-istilah-yang-menutup-pintu-pertanyaan',
    title: 'Istilah yang Diam-diam Melindungimu dari Pertanyaan',
    excerpt: 'Istilah yang tepat bisa membuat ruangan hening, lalu keheningan itu menyembunyikan hal yang belum kamu ketahui. Termasuk dari dirimu sendiri.',
    tags: ['Komunikasi', 'Kejujuran'],
    lead: 'Kamu tidak pernah berniat bersembunyi. Kamu hanya memakai kata yang kamu ucapkan setiap hari. Tetapi di balik kata itu ada satu lubang, dan tidak ada orang yang bisa menunjukkannya kepadamu.',
    sections: [
      { id: 'pelan', title: 'Pertanyaan yang datang belakangan', body:
        p('Beberapa hari setelah rapat stok di rumah makan, pemiliknya mendekatimu. Suaranya pelan. “Yang kemarin itu, maksudnya ayam yang sama bisa kejual dua kali?”',
          'Kamu terdiam. Ya, persis itu. Satu kalimatnya lebih jelas daripada tiga halamanmu. Kamu menjawab, “Bisa, kalau sisanya tinggal sedikit.” Lalu ia bertanya lagi: “Seberapa sering?”',
          'Kamu membuka mulut dan tidak ada yang keluar. Kamu belum pernah menghitungnya. Kamu juga belum memikirkan apa yang harus dilakukan kasir ketika pembeli sudah membayar dan ayamnya ternyata habis.') },
      { id: 'lega', title: 'Rasa lega yang perlu dicurigai', body:
        p('Ingat lagi rapat sebelumnya. Ketika kata “race condition” keluar, ruangan hening. Tidak ada yang bertanya, dan kamu sempat lega.',
          'Lega karena apa? Sebagian karena rapat cepat selesai. Sebagian lagi, kalau jujur, karena tidak ada yang meminta rincian yang memang belum kamu punya.') +
        iceberg('Satu istilah di ruang rapat', 'Bagian bawah baru muncul setelah seseorang bertanya dengan kata biasa.', '“Ada kemungkinan race condition”',
          'Belum tahu seberapa sering terjadi', 'Belum tahu menu mana yang terkena', 'Belum ada cara mengurus pembeli yang sudah membayar', 'Belum bertanya apa yang dilakukan kasir selama ini') +
        p('Istilah itu bekerja seperti label pada kotak tertutup. Labelnya benar, sehingga semua orang mengira isinya sudah diperiksa.') },
      { id: 'cara', title: 'Bagaimana istilah menutup pintu', body:
        p('Ada tiga pintu yang tertutup sekaligus ketika istilah yang tidak dikenal masuk ke ruangan:') +
        ul(b('Pintu orang lain untuk bertanya.') + ' Mereka tidak tahu bahwa yang dibahas adalah porsi terakhir, jadi mereka tidak tahu bahwa mereka punya pengetahuan tentangnya.',
          b('Pintu orang lain untuk membantu.') + ' Kasir hafal jam ramai dan menu yang cepat habis. Pengetahuan itu tidak pernah diminta, sehingga tidak pernah diberikan.',
          b('Pintumu sendiri untuk ragu.') + ' Menyebut nama sebuah masalah terasa seperti sudah memahaminya.') +
        p('Pintu ketiga paling jarang disadari. Nama yang tepat memberi rasa selesai, padahal nama hanyalah awal dari pemahaman.') +
        p('Ketiganya terbuka lagi dengan cara yang sama, yaitu dengan menyebut kejadiannya.') },
      { id: 'jujur', title: 'Membuka pintunya lagi', body:
        p('Kamu tidak perlu menunggu orang memberanikan diri mendekatimu. Kamu bisa membukanya sendiri dengan menyebut dua hal: kejadian yang dimaksud, dan bagian yang belum kamu ketahui.') +
        vs('Kalimat yang sama, pintu yang berbeda', 'Menutup', 'Membuka',
          ['“Ada potensi race condition.”', '“Ayam terakhir bisa terjual dua kali.”'],
          ['“Kasusnya jarang.”', '“Aku belum menghitung seberapa sering.”'],
          ['“Nanti ditangani.”', '“Kalau terjadi, kasir sebaiknya berbuat apa?”'],
          ['“Itu edge case.”', '“Ini terjadi kalau sisanya tinggal satu atau dua.”']) +
        p('Kolom kanan membuatmu terlihat lebih rentan selama beberapa detik. Sesudahnya, orang-orang yang paling mengenal masalahnya mulai bicara.',
          'Kalimat “aku belum tahu” juga punya bentuk yang bertanggung jawab. Sertakan kapan kamu akan tahu dan dari mana: “Besok kulihat catatan penjualan dua akhir pekan terakhir, lalu kukabari.” Orang menerima ketidaktahuan yang punya jadwal.') +
        p('Kalau kejadiannya menyangkut uang atau pelanggan, jangan berhenti pada janji mencari tahu. Sepakati juga langkah sementara: selama angkanya belum ada, kasir bertanya ke dapur kalau sisa ayam tinggal sedikit. Ketidaktahuanmu jadi tidak membebani orang lain sambil menunggu.') },
      { id: 'sengaja', title: 'Bedakan kebiasaan dari kesengajaan', body:
        p('Sebagian besar dari kita memakai istilah karena terbiasa. Tidak ada niat buruk. Tetapi ada baiknya mengenali saat-saat ketika istilah mulai dipakai sebagai perisai:') +
        ol('Kamu merasa sedikit tidak siap, dan istilahmu justru bertambah padat.',
          'Seseorang bertanya “maksudnya?”, lalu kamu menjawab dengan istilah lain.',
          'Kamu berharap rapat selesai sebelum topik tertentu dibuka.') +
        p('Kalau salah satunya terjadi, berhentilah di situ. Rasa tidak siap itu informasi yang berguna. Ia menunjukkan bagian mana yang harus dibuka lebih dulu, sebaiknya olehmu sendiri.') +
        p('Kamu juga bisa meminta bantuan rekan. Sebelum pertemuan penting, minta ia mendengarkan dan mengangkat tangan setiap kali kamu memakai kata yang tidak kamu sertai kejadian. Lakukan bergantian. Yang diawasi menjadi lebih sadar, dan yang mengawasi biasanya menemukan kebiasaannya sendiri di mulut orang lain.') },
      { id: 'batas', title: 'Istilah tidak perlu dimusuhi', body:
        p('Kata seperti “race condition” ada karena menghemat waktu orang yang sama-sama mengerti. Di ulasan kode, kata itu malah mengundang pertanyaan yang lebih tajam: di baris mana, dikunci dengan apa, diuji bagaimana?',
          'Jadi yang menentukan adalah apa yang terjadi setelah kata itu diucapkan. Kalau ia memancing pertanyaan, istilahnya bekerja. Kalau ia membuat ruangan diam padahal ada keputusan yang harus diambil, ia sedang menutup pintu.',
          'Setiap kali ruangan mendadak hening setelah satu katamu, tahan rasa lega itu sebentar dan tanyakan: hal apa tentang kata ini yang belum bisa kujawab?') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w43-14-pertanyaan-yang-dibisikkan-setelah-rapat',
    title: 'Pertanyaan yang Dibisikkan di Dekat Pintu',
    excerpt: 'Rapat sudah bubar, lalu seseorang mendekat dan bertanya dengan suara pelan. Itu mungkin momen paling jujur hari itu. Begini cara menyambutnya.',
    tags: ['Komunikasi', 'Empati'],
    lead: '“Maaf, mau tanya yang tadi. Mungkin pertanyaannya bodoh.” Kalimat pembuka itu hampir selalu diikuti pertanyaan terbaik yang akan kamu dengar sepanjang hari.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Kamu sudah memakai sepatu di teras balai desa. Rapat tentang aplikasi pendataan bantuan baru selesai, dan tidak ada yang bertanya selama rapat. Seorang ketua RT menunggu sampai orang lain pergi, lalu mendekat.') +
        chat('Di teras, setelah semua pulang', 'Ia meringkas presentasimu, lalu menemukan lubangnya.',
          { who: 'Ketua RT', text: 'Maaf, jadi kalau warga pindah, namanya hilang dari daftar?' },
          { who: 'Kamu', text: 'Pindah ke daftar desa tujuan, otomatis.', me: true },
          { who: 'Ketua RT', text: 'Kalau desa tujuannya belum pakai aplikasi ini?' },
          { who: 'Kamu', text: '...', me: true }) +
        p('Suaranya pelan karena ia mengira dialah yang ketinggalan. Padahal ia baru saja menemukan keadaan yang tidak ada di rancanganmu.') },
      { id: 'arti', title: 'Yang sebenarnya sedang terjadi', body:
        p('Ada dua kabar dalam bisikan itu. Yang pertama menyenangkan: seseorang peduli, memikirkannya, dan cukup percaya untuk mendatangimu. Yang kedua agak pahit: ruangan tadi tidak terasa aman untuk bertanya.',
          'Orang yang berbisik jarang sendirian. Beberapa orang lain kemungkinan pulang dengan pertanyaan yang sama dan memutuskan untuk tidak mengejarmu. Kamu hanya bertemu yang paling berani.') +
        p('Bisikan itu juga menunjukkan bahwa penjelasanmu sebagian berhasil. Ketua RT tadi sudah menangkap gambaran besarnya, lalu mengujinya dengan keadaan warganya. Orang yang sama sekali tidak mengikuti tidak akan menunggu di teras. Jadi terimalah pertanyaannya sebagai kelanjutan rapat, di tempat yang lebih nyaman bagi penanya.') },
      { id: 'tanda', title: 'Tanda bahwa kamu hampir merusaknya', body:
        ul('Kamu menjawab sambil terus berjalan ke arah parkiran.',
          'Kamu berkata “tadi sudah kujelaskan di slide lima”.',
          'Kamu menutupi rasa tidak tahu dengan istilah baru.',
          'Kamu menjawab “itu jarang terjadi” padahal belum pernah memeriksanya.') +
        p('Semua reaksi itu wajar ketika kamu lelah. Akibatnya, orang ini belajar bahwa bertanya kepadamu ada harganya, dan lain kali ia akan diam seperti yang lain.') },
      { id: 'sepuluh', title: 'Sepuluh menit di dekat pintu', body:
        story('Menyambut satu pertanyaan pelan', 'Pembagian waktunya contoh. Langkah pertama paling menentukan.',
          { at: 'Menit 0', title: 'Berhenti sungguhan', text: 'Letakkan tas. Hadapkan badan. Orang membaca kakimu sebelum mendengar jawabanmu.' },
          { at: 'Menit 1', title: 'Beri tempat', text: '“Pertanyaan bagus, dan aku belum kepikiran.” Ucapkan hanya kalau benar.', mood: 'up' },
          { at: 'Menit 2', title: 'Ulangi dengan kata-katanya', text: 'Jangan diterjemahkan balik ke istilahmu. “Jadi warga pindah ke desa yang belum memakai aplikasi, ya.”' },
          { at: 'Menit 3–6', title: 'Minta kejadiannya', text: 'Siapa yang terakhir pindah? Bagaimana diurus waktu itu?' },
          { at: 'Menit 7', title: 'Akui batasmu', text: '“Aku belum tahu jawabannya. Kucari dan kukabari hari Kamis.”', tag: 'sebut harinya' },
          { at: 'Menit 9', title: 'Minta izin membaginya', text: '“Boleh kusampaikan ke yang lain? Sepertinya mereka juga perlu tahu.”', mood: 'up' }) +
        p('Meminta izin di akhir penting. Ia memilih bertanya diam-diam, jadi jangan menyebut namanya di grup tanpa persetujuan. Kamu bisa menulis “ada pertanyaan bagus setelah rapat tadi”, dan itu sudah cukup.') +
        p('Kalau kamu memang harus segera pergi, katakan terus terang dan minta nomornya. Telepon malam itu juga lebih baik daripada jawaban setengah sambil mencari kunci motor.') },
      { id: 'grup', title: 'Bawa jawabannya ke ruangan', body:
        p('Pertanyaan bisikan yang dijawab secara bisikan hanya menolong satu orang. Setelah jawabannya ada, kirim kepada semua yang hadir, dengan bahasa penanya:') +
        quote('“Ada pertanyaan bagus setelah rapat tadi: bagaimana kalau warga pindah ke desa yang belum memakai aplikasi? Untuk sekarang, namanya tetap di daftar lama dengan tanda ‘pindah’, dan petugas menghubungi desa tujuan lewat telepon. Kalau ada keadaan lain yang belum terpikir, balas di sini atau kirim langsung kepadaku.”') +
        p('Pesan itu mengerjakan dua hal. Orang yang ikut bingung mendapat jawaban, dan semua orang melihat bahwa bertanya disambut baik. Pada rapat berikutnya, bisikan itu punya peluang berubah menjadi suara biasa.') +
        p('Setelah itu, tepati harinya. Kalau sampai Kamis kamu belum menemukan jawabannya, tetap kirim kabar: “Belum selesai, masih menunggu keterangan dari kecamatan, kukabari lagi Senin.” Kabar yang kosong pun menjaga pintunya tetap terbuka.') },
      { id: 'cegah', title: 'Supaya tidak selalu menunggu di teras', body:
        p('Kamu bisa menyediakan “dekat pintu” sejak awal. Sampaikan bahwa kamu akan tinggal sepuluh menit setelah rapat untuk siapa pun yang mau bertanya. Untuk pertemuan daring, tawarkan kirim pesan pribadi.',
          'Ada kalanya bisikan berisi hal yang memang tidak untuk umum, misalnya masalah keluarga atau keluhan tentang rekan. Dengarkan, dan biarkan ia tetap di sana.',
          'Selain itu, perlakukan setiap orang yang mendekat sebagai peninjau rancangan yang datang dengan sukarela. Ia sudah menunggu sampai ruangan kosong demi memberitahumu sesuatu. Sepatumu bisa menunggu sebentar.') +
        p('Kamu juga bisa menghubungi satu atau dua orang sebelum rapat dimulai dan bertanya apa yang mereka khawatirkan. Bawa kekhawatiran itu ke ruangan sebagai topik, tanpa menyebut asalnya. Ketika hal yang sulit sudah diucapkan olehmu lebih dulu, orang lain tidak perlu menjadi yang pertama.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w43-15-istilah-menutupi-celah-dari-diri-sendiri',
    title: 'Hafal Namanya, Belum Tentu Paham Kejadiannya',
    excerpt: 'Menyebut istilah yang benar memberi rasa menguasai. Lepaskan istilahnya, ceritakan kejadiannya, dan tempat kalimatmu macet akan menunjukkan celahnya.',
    tags: ['Belajar', 'Pola pikir'],
    lead: 'Banyak orang hafal kata “inflasi”. Minta mereka menceritakan kenapa harga gorengan naik tahun ini tanpa memakai kata itu, dan sebagian kalimat akan berhenti di tengah jalan.',
    sections: [
      { id: 'prinsip', title: 'Nama dan pemahaman disimpan terpisah', body:
        p('Mengetahui nama sesuatu dan memahami cara kerjanya adalah dua hal yang berbeda, tetapi terasa sama dari dalam. Begitu nama yang tepat muncul, otak memberi sinyal “aku kenal ini”, dan kita berhenti menggali.',
          'Prinsipnya: ' + b('kamu memahami sebuah istilah sejauh kamu bisa menceritakan kejadiannya tanpa istilah itu.') + ' Bagian yang tidak bisa diceritakan adalah bagian yang selama ini diwakili oleh namanya.') },
      { id: 'kenapa', title: 'Kenapa cerita lebih jujur daripada definisi', body:
        p('Definisi bisa dihafal sebagai satu paket. Cerita tidak bisa, karena setiap kalimatnya menuntut kalimat berikutnya. Siapa yang mengalaminya? Kapan? Apa yang terjadi lebih dulu? Lalu apa?',
          'Kalau satu sambungan hilang, kamu langsung merasakannya sebagai macet. Definisi yang bolong masih terdengar rapi. Cerita yang bolong terdengar bolong.') +
        stack('Lapisan di bawah satu istilah', 'Orang sering berdiri di lapisan teratas dan mengira sudah menyentuh dasar.',
          { name: 'Namanya', does: '“Timeout pembayaran.”', without: 'sulit mencari bahan bacaan' },
          { name: 'Definisinya', does: 'Permintaan yang tidak dijawab sampai batas waktu.', without: 'namanya mudah tertukar' },
          { name: 'Kejadiannya', does: 'Pembeli menunggu, layar menyerah, uang mungkin sudah terpotong.', without: 'akibatnya tidak terlihat' },
          { name: 'Angka dan tindakan', does: 'Seberapa sering, lalu siapa berbuat apa.', without: 'belum bisa mengambil keputusan' }) +
        p('Karena itu, bercerita juga cara belajar yang hemat. Kamu tidak perlu membaca ulang seluruh dokumentasi. Cukup cari sambungan yang hilang, lalu lanjutkan ceritanya sampai ada orang yang sudah tahu harus berbuat apa.') },
      { id: 'contoh', title: 'Menguji satu istilah', body:
        p('Ambil “timeout pembayaran” pada aplikasi tiket konser. Ceritakan tanpa memakai kata itu:') +
        quote('“Pembeli menekan bayar. Aplikasi bertanya ke bank dan menunggu. Setelah tiga puluh detik tidak ada jawaban, aplikasi menampilkan pesan gagal. Lalu uang pembelinya...”') +
        p('Di situlah kalimatnya macet. Apakah uangnya terpotong atau tidak? Jawaban yang benar: belum tentu. Tidak adanya jawaban dari bank hanya berarti kamu tidak tahu, sebab pembayarannya bisa saja berhasil sesudah aplikasimu berhenti menunggu.',
          'Kalau sebelumnya kamu yakin bahwa timeout sama dengan gagal, kamu baru saja menemukan celah yang bisa membuat orang membayar dua kali. Penemuan itu gratis, karena terjadi di mejamu sendiri.') +
        p('Celah itu juga menunjukkan pekerjaan berikutnya. Aplikasi perlu menanyakan status pembayaran ke bank sebelum menyuruh pembeli mencoba lagi, dan layarnya sebaiknya menulis “sedang diperiksa”. Kata “gagal” terlalu cepat. Satu cerita yang macet di mejamu berujung pada perbaikan layar dan perbaikan alur sekaligus.') },
      { id: 'macet', title: 'Membaca tempat macetnya', body:
        table(['Kalimatmu macet di...', 'Yang mungkin belum kamu pahami'],
          ['“Terjadi kalau...”', 'Pemicunya'],
          ['“Yang kena biasanya...”', 'Siapa pemakainya, dan dalam keadaan apa'],
          ['“Sering, eh, kadang...”', 'Kekerapannya. Kamu belum punya data'],
          ['“Setelah itu sistem akan...”', 'Perilaku setelah gagal'],
          ['“Ya pokoknya error”', 'Hampir semuanya. Mulai dari awal']) +
        p('Jangan malu dengan baris terakhir. Kita semua punya beberapa istilah yang selama ini hanya kita sebut namanya sambil berharap tidak ditanya.') +
        p('Tulis tempat macetnya sebagai pertanyaan, lalu cari jawabannya dari sumber yang paling dekat: catatan sistem, kode, atau rekan yang pernah menanganinya. Setelah itu ulangi ceritanya dari awal. Biasanya macetnya berpindah ke tempat yang lebih dalam, dan perpindahan itu tanda bahwa pemahamanmu bertambah.') },
      { id: 'domain', title: 'Berlaku di luar kode', body:
        p('Coba kepada petugas bank yang menawarkan “bunga floating”. Orang yang memahaminya akan berkata, “Cicilan dua tahun pertama tetap. Setelah itu mengikuti bunga pasar, jadi bisa naik, dan tidak ada yang bisa menjanjikan angkanya.” Orang yang hanya hafal namanya akan menjawab, “Ya bunganya floating, mengikuti ketentuan.”',
          'Kamu bisa memakai ujian ini saat menjadi pendengar juga. Mintalah kejadiannya dengan sopan: “Kalau itu terjadi pada nasabah, yang ia lihat apa?”') +
        p('Hal serupa terjadi di sekolah. Murid yang hafal rumus luas segitiga belum tentu bisa menerangkan kenapa ada pembagian dua. Begitu ia menggambar persegi panjang dan memotongnya miring, rumusnya tidak perlu dihafal lagi. Istilah bekerja sama: setelah kejadiannya jelas, namanya menempel dengan sendirinya.') },
      { id: 'batas', title: 'Batas ujian ini', body:
        p('Ada pengetahuan yang nyata walaupun sulit diceritakan. Orang bisa mahir mengendarai motor tanpa mampu menerangkan cara menjaga keseimbangan. Macet bercerita berarti ada bagian yang belum tertata menjadi kata, dan belum tentu kamu tidak bisa mengerjakannya.',
          'Sebaliknya, cerita yang lancar juga bisa salah. Kamu mungkin merangkai kejadian yang masuk akal tetapi tidak sesuai kenyataan. Setelah ceritanya utuh, cocokkan dengan catatan sistem, kode, atau orang yang pernah mengalaminya.',
          'Gunakan ujian ini terutama untuk istilah yang akan kamu bawa kepada orang lain. Lima menit bercerita kepada tembok lebih nyaman daripada terdiam di depan orang yang harus mengambil keputusan.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w43-16-mitos-istilah-teknis-bikin-dipercaya',
    title: 'Mitos: Istilah Teknis Membuatmu Lebih Dipercaya',
    excerpt: 'Istilah memang memberi kesan ahli, untuk beberapa menit. Kepercayaan yang awet lahir saat peringatanmu dimengerti sebelum masalahnya datang.',
    tags: ['Kepercayaan', 'Komunikasi'],
    lead: 'Ada jenis kekaguman yang habis sebelum orangnya sampai di rumah. Ia berbunyi, “Wah, pintar sekali ya,” lalu disusul, “Tapi tadi jadinya bagaimana?”',
    sections: [
      { id: 'terasa', title: 'Mitos yang punya alasan', body:
        p('Kamu masih muda, atau baru di perusahaan itu, dan di seberang meja ada pemilik usaha yang dua kali usiamu. Istilah terasa seperti seragam. Ia memberi tahu orang bahwa kamu memang berasal dari bidangnya.',
          'Kesan itu ada benarnya. Orang yang sama sekali tidak bisa menyebut nama hal-hal di bidangnya akan diragukan. Kamu juga pernah melihat orang lain memakai kalimat rumit dan disambut anggukan kagum.',
          'Masalahnya ada pada umur kesan tersebut. Ia dibentuk dalam beberapa menit, sedangkan kepercayaan diuji dalam beberapa bulan.') },
      { id: 'uji', title: 'Kepercayaan diuji di hari yang buruk', body:
        p('Misalkan kamu mengelola situs sebuah penginapan. Di awal kerja sama kamu berkata, “Backup-nya incremental harian, jadi RPO-nya 24 jam.” Pemiliknya mengangguk, terkesan.',
          'Suatu sore servernya rusak. Kamu memulihkan data dari semalam, dan semua pemesanan sejak pagi hilang. Menurutmu ini sesuai dengan yang sudah disampaikan. Menurut pemilik penginapan, tidak ada yang pernah memberitahunya bahwa pemesanan satu hari bisa lenyap.') +
        story('Dua peringatan, satu kejadian', 'Kerusakannya sama. Yang berbeda adalah apa yang sudah dimengerti sebelumnya.',
          { at: 'Bulan 1', title: 'Versi istilah', text: '“RPO-nya 24 jam.” Pemilik mengangguk.', tag: 'terkesan' },
          { at: 'Bulan 1', title: 'Versi kejadian', text: '“Kalau server rusak sore hari, pemesanan sejak pagi bisa hilang. Mau dicatat juga di buku?”', tag: 'berpikir', mood: 'up' },
          { at: 'Bulan 5', title: 'Server rusak', text: 'Pemesanan setengah hari hilang.', mood: 'down' },
          { at: 'Besoknya', title: 'Versi istilah', text: '“Kenapa tidak pernah bilang?”', mood: 'down' },
          { at: 'Besoknya', title: 'Versi kejadian', text: '“Untung ada bukunya. Ayo kita masukkan lagi.”', mood: 'up' }) +
        p('Perhatikan bahwa kedua versi disampaikan oleh orang yang sama pintarnya, dengan sistem cadangan yang sama. Versi kejadian bahkan membuat pemiliknya mengerjakan sesuatu, yaitu menulis di buku. Peringatan yang dimengerti mengubah perilaku sebelum hari buruk datang. Kekaguman tidak mengubah apa pun.') },
      { id: 'harga', title: 'Harga yang jarang dihitung', body:
        ul(b('Peringatanmu tidak tercatat.') + ' Kamu sudah mengatakannya, tetapi tidak ada yang menerimanya. Pada hari buruk, keduanya sama saja dengan diam.',
          b('Orang berhenti memeriksa.') + ' Mereka mengira kamu sudah memikirkan semuanya, karena kedengarannya begitu.',
          b('Kamu kehilangan masukan.') + ' Pemilik penginapan tahu bahwa Jumat pagi adalah waktu pemesanan paling ramai. Ia tidak tahu bahwa itu relevan.',
          b('Kamu terjebak mempertahankan kesan.') + ' Semakin ahli kamu terdengar, semakin sulit berkata “aku belum tahu”.') +
        p('Butir terakhir itu menumpuk pelan-pelan. Setiap singkatan yang tidak dijelaskan menaikkan harapan orang bahwa kamu tahu segalanya, sampai suatu hari pertanyaan biasa terasa seperti ancaman. Bekerja di bawah kesan semacam itu melelahkan, dan tidak ada yang menyuruhmu memikulnya.') },
      { id: 'ganti', title: 'Yang membuat orang percaya', body:
        p('Pikirkan dokter atau montir yang kamu percayai. Kemungkinan besar kamu percaya karena yang ia katakan kemudian terbukti, dan karena ia pernah mengakui batasnya. Keyakinan penggantinya: ' + b('orang percaya kepada penjelas yang peringatannya mereka mengerti dan kemudian cocok dengan kenyataan.')) +
        table(['Yang membangun kesan', 'Yang membangun kepercayaan'],
          ['Menyebut nama teknologinya', 'Menyebut apa yang bisa salah'],
          ['Menjawab semua pertanyaan seketika', '“Yang itu belum tahu, besok kuhitung.”'],
          ['Menjanjikan aman', 'Menjelaskan aman sampai mana'],
          ['Terdengar lancar', 'Menepati kabar yang dijanjikan']) +
        p('Kalimat “besok kuhitung” hanya menambah kepercayaan kalau besok kamu benar-benar menghitung. Tepati satu janji kecil seperti itu, dan pengaruhnya lebih besar daripada selusin singkatan.') +
        p('Ada satu kebiasaan yang mempercepatnya: kembali kepada orang itu setelah sesuatu terjadi, juga ketika hasilnya baik. “Bulan lalu aku bilang pemesanan setengah hari bisa hilang. Sudah kuperiksa, sekarang salinannya tiap jam.” Orang melihat bahwa kalimatmu punya kelanjutan.') },
      { id: 'benar', title: 'Kapan istilah memang menambah kepercayaan', body:
        p('Di depan sesama teknisi, istilah yang tepat menunjukkan bahwa kamu tidak akan membuang waktu mereka. Saat wawancara kerja, audit, atau bicara dengan vendor, “RPO 24 jam” lebih jelas daripada cerita panjang.',
          'Orang nonteknis pun kadang ingin mendengar istilahnya, misalnya karena harus menuliskannya di kontrak atau mencarinya nanti. Urutannya saja yang perlu dijaga: kejadian dulu, nama kemudian. “Pemesanan setengah hari bisa hilang. Di kontrak nanti istilahnya RPO, supaya tidak bingung waktu membacanya.”') +
        p('Perhatikan juga orang yang memang ingin menguji kemampuanmu, misalnya kepala teknis di pihak pelanggan. Kepadanya, jawab dengan istilah yang tepat dan rincian yang cukup. Kalau pemiliknya ikut mendengarkan, tambahkan satu kalimat kejadian sesudahnya. Kamu melayani dua pendengar tanpa memilih salah satu, dan keduanya pulang dengan pegangan.') },
      { id: 'coba', title: 'Coba pada satu peringatan', body:
        p('Cari satu peringatan yang pernah kamu sampaikan dengan istilah kepada pelanggan atau atasan. Kirim ulang dalam bentuk kejadian, dan tanyakan apa yang ingin mereka lakukan kalau itu terjadi.',
          'Mungkin mereka terkejut, dan rasanya akan canggung sebentar. Lebih baik terkejut sekarang, selagi servernya masih menyala.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w43-17-lima-pertanyaan-di-balik-istilah',
    title: 'Lima Pertanyaan untuk Membuka Satu Istilah',
    excerpt: 'Pilih satu istilah dari bahan rapatmu, jawab lima pertanyaan secara tertulis, lalu tandai yang kosong. Contohnya dikerjakan utuh dari aplikasi apotek.',
    tags: ['Persiapan', 'Rapat'],
    lead: 'Lima baris, sepuluh menit, satu istilah. Bagian yang paling berharga dari latihan ini justru baris yang tidak bisa kamu isi.',
    sections: [
      { id: 'lembar', title: 'Lembar kerjanya', body:
        p('Tulis satu istilah di bagian atas kertas. Pilih yang akan kamu ucapkan pada pertemuan terdekat dengan orang di luar bidangmu. Lalu jawab secara berurutan, dengan tulisan, supaya kamu tidak bisa berpura-pura:') +
        ol('Apa yang dilihat orang ketika ini terjadi?', 'Siapa yang mengalaminya lebih dulu?', 'Kapan paling mungkin terjadi?', 'Seberapa sering?', 'Apa yang harus mereka lakukan saat itu?') +
        p('Dilarang memakai istilahnya di dalam jawaban. Kalau jawaban nomor satu masih berisi kata yang sama, kamu belum menjawab.') },
      { id: 'contoh', title: 'Istilah yang kita buka: “data tidak sinkron”', body:
        p('Sebuah apotek punya dua cabang. Kamu akan bertemu apoteker penanggung jawab dan ingin membahas data stok yang tidak sinkron antarcabang. Isian pertamamu mungkin seperti ini:') +
        table(['Pertanyaan', 'Jawaban pertama', 'Keadaan'],
          ['Yang dilihat', 'Layar cabang A menulis stok 5, di rak cabang B tinggal 0', 'Terisi'],
          ['Siapa dulu', 'Petugas yang menjanjikan obat kepada pembeli lewat telepon', 'Terisi'],
          ['Kapan', 'Malam? Setelah internet putus?', 'Tebakan'],
          ['Seberapa sering', 'Kadang-kadang', 'Kosong'],
          ['Tindakan', 'Telepon cabang B dulu, mungkin', 'Tebakan']) +
        p('Dua baris terisi, dua tebakan, satu kosong. Untuk istilah yang kamu ucapkan setiap hari, hasil seperti ini sangat umum.') +
        p('Jangan tergoda merapikan jawabanmu sebelum dibaca lagi. Isian yang jelek lebih berguna daripada isian yang terdengar meyakinkan. Kalau perlu, beri warna: hijau untuk yang pernah kamu lihat, kuning untuk dugaan, merah untuk yang tidak kamu ketahui. Lembar yang banyak merahnya berarti pertemuan itu memang perlu.') },
      { id: 'tandai', title: 'Tandai, lalu pilih jalannya', body:
        p('Kata seperti “kadang”, “mungkin”, dan “biasanya” adalah penanda. Lingkari semuanya. Setiap lingkaran punya dua jalan keluar: kamu cari sendiri, atau kamu tanyakan di pertemuan.') +
        fig('Ke mana baris kosong pergi?', 'Baris yang bisa dijawab data dicari sendiri. Baris tentang kebiasaan ditanyakan.',
          row(node('Baris kosong', 'Contoh: seberapa sering'), arr(), ask('Ada catatannya di sistem?')),
          row(node('Ada', 'Cari sebelum rapat', true), node('Tidak ada', 'Jadikan pertanyaan rapat', true)),
          loop('Isi lagi lembarnya setelah mendapat jawaban.')) +
        p('Untuk apotek ini, “seberapa sering” bisa kamu hitung dari catatan penyesuaian stok. “Tindakan” tidak ada di sistem mana pun. Itu kebiasaan petugas, dan hanya mereka yang tahu.') +
        p('Tulis nama orang yang akan kamu tanyai di sebelah setiap baris kosong. Pertanyaan tanpa alamat mudah terlupa saat rapat mulai ramai.') },
      { id: 'cari', title: 'Mengisi angka tanpa berlebihan', body:
        p('Kamu tidak butuh penelitian. Hitung dari rentang yang pendek dan sebutkan rentangnya. Misalnya, sebagai contoh, kamu menemukan 9 selisih dalam 30 hari, dan 7 di antaranya terjadi pada malam ketika koneksi cabang B putus.') +
        range('Lama selisih bertahan (angka contoh)', 'Rentang lebih jujur daripada satu angka rata-rata.', 'menit', 180,
          { name: 'Internet normal', from: 1, to: 5 },
          { name: 'Koneksi tersendat', from: 10, to: 45 },
          { name: 'Putus malam hari', from: 60, to: 180, note: 'paling berisiko' }) +
        p('Sekarang jawabannya bisa ditulis ulang: “Sekitar dua kali seminggu, hampir selalu malam, dan paling lama tiga jam.” Kalau kamu hanya sempat memeriksa satu minggu, katakan begitu.') +
        p('Tulis juga dari mana angkanya. “Dari catatan penyesuaian stok, 1 sampai 30 bulan lalu” membuat orang lain bisa memeriksanya, dan membuatmu ingat apa saja yang tidak tercakup. Selisih yang tidak pernah dilaporkan petugas tentu tidak ada di sana, jadi angka sebenarnya bisa lebih tinggi. Sebutkan kemungkinan itu.') },
      { id: 'hasil', title: 'Rangkai menjadi kalimat rapat', body:
        p('Gabungkan jawaban yang sudah terisi, dan biarkan yang kosong menjadi pertanyaan terbuka:') +
        quote('“Sekitar dua kali seminggu, biasanya malam waktu internet cabang B putus, layar di sini masih menulis obatnya ada padahal di rak sana sudah habis. Petugas bisa terlanjur menjanjikannya kepada pembeli. Selama ini kalau ragu, petugas mengeceknya bagaimana?”') +
        p('Istilahnya tidak muncul sama sekali, dan tidak ada yang hilang. Pertanyaan di ujung juga jujur: kamu memang membutuhkan jawabannya.') +
        p('Sesudah pertemuan, kembalilah ke lembar yang sama dan isi baris terakhir dengan jawaban mereka. Misalnya ternyata petugas malam selalu menelepon cabang B lebih dulu, kecuali saat antrean panjang. Dari pengecualian itu kamu tahu kapan masalahnya paling berbahaya, dan ke mana perbaikan pertama harus diarahkan.') },
      { id: 'periksa', title: 'Periksa sebelum berangkat', body:
        checks('Lembarmu siap kalau',
          'Kelima baris ditulis tanpa memakai istilahnya.',
          'Setiap “kadang” dan “mungkin” sudah dicari atau dijadikan pertanyaan.',
          'Angka disertai rentang waktu pengamatannya.',
          'Baris tindakan menyebut orang yang benar-benar bisa melakukannya.',
          'Kamu siap berkata “yang ini aku belum tahu” untuk sisanya.') +
        p('Latihan ini tidak perlu untuk setiap kata. Kerjakan satu istilah yang paling mungkin memengaruhi keputusan. Kalau di tengah jalan kamu sadar bahwa tidak ada pengguna yang mengalami apa pun, itu juga jawaban: mungkin topiknya cukup dibahas di timmu saja, dan rapatnya bisa lebih pendek.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w43-18-pertanyaan-sederhana-yang-membuatmu-diam',
    title: 'Pertanyaan Sederhana Apa yang Pernah Membuatmu Diam?',
    excerpt: '“Kalau mati lampu bagaimana?” Pertanyaan dari orang di luar bidangmu sering menembus ke inti. Telusuri satu yang pernah membuatmu kehabisan kata.',
    tags: ['Refleksi', 'Belajar'],
    lead: '“Berarti datanya bisa hilang?” Enam detik kemudian kamu masih mencari kalimat yang jujur dan tidak menakutkan. Pertanyaan itu datang dari orang yang bahkan tidak tahu apa itu server.',
    sections: [
      { id: 'temukan', title: 'Temukan satu pertanyaannya', body:
        p('Ingat-ingat pertanyaan yang terdengar sangat biasa, tetapi membuatmu berhenti. Kalau sulit mengingat, beberapa contoh ini mungkin memancingnya:') +
        ul('“Seberapa sering itu terjadi?”', '“Kalau mati lampu bagaimana?”', '“Yang bisa lihat data ini siapa saja?”', '“Kalau kamu sakit, siapa yang bisa membetulkan?”', '“Kenapa harus begitu?”') +
        p('Tulis pertanyaannya persis, siapa yang bertanya, dan apa jawaban pertamamu waktu itu. Jawaban pertama penting, karena di sanalah refleksmu terlihat.') },
      { id: 'kenapa', title: 'Kenapa pertanyaan biasa bisa sesulit itu', body:
        p('Orang yang sebidang denganmu bertanya di dalam pagar yang sama. Mereka sudah menerima banyak hal sebagai wajar, jadi pertanyaannya halus dan khusus. Orang luar tidak tahu ada pagar. Ia berjalan lurus dan bertanya tentang hal yang kalian semua sepakati untuk tidak dibahas.',
          'Pertanyaannya terasa sulit karena menyentuh asumsi. Kamu tidak pernah menyiapkan jawaban untuk sesuatu yang tidak kamu sadari sebagai pilihan.') +
        quad('Dari mana pertanyaan sulit datang', 'Kotak yang disorot paling sering terlewat dalam persiapan.',
          ['Dari sesama bidang', 'Dari luar bidang'], ['Khusus', 'Mendasar'],
          [['Mudah ditebak', '“Pakai indeks apa?”'], ['Soal kebiasaan kerja', '“Kalau kasirnya ganti giliran?”'], ['Jarang diucapkan', '“Kenapa kita pakai ini?”'], ['Menembus asumsi', '“Kalau mati lampu?”']], 3) +
        p('Pertanyaan seperti itu juga sulit karena menuntut jawaban lengkap. “Pakai indeks apa?” bisa dijawab satu kata. “Kalau mati lampu bagaimana?” menyentuh perangkat, kebiasaan petugas, dan uang pelanggan sekaligus. Tidak heran kamu butuh lebih dari enam detik.') },
      { id: 'reaksi', title: 'Apa yang kamu lakukan saat itu?', body:
        table(['Reaksimu', 'Yang mungkin sedang kamu jaga', 'Lain kali coba'],
          ['Menjawab dengan istilah', 'Kesan bahwa kamu menguasainya', 'Menyebut kejadiannya dulu'],
          ['Berkata “itu jarang”', 'Ketenangan ruangan', '“Aku belum punya angkanya”'],
          ['Tertawa atau mengalihkan', 'Rasa malu', 'Mencatat pertanyaannya di depan orang itu'],
          ['Mengaku belum tahu', 'Kejujuran', 'Menambahkan kapan kamu akan tahu'],
          ['Merasa kesal', 'Waktu, atau harga diri', 'Bertanya kenapa hal itu penting baginya']) +
        p('Tidak ada baris yang perlu dihakimi. Reaksi dalam enam detik jarang mewakili dirimu seluruhnya. Tetapi kalau baris yang sama muncul berulang kali, ia layak diperhatikan.') +
        p('Bandingkan juga dengan reaksimu ketika rekan sendiri yang bertanya.') },
      { id: 'cari', title: 'Apa yang kamu temukan setelahnya?', body:
        p('Bagian ini paling menentukan. Setelah orangnya pergi, apakah kamu mencari jawabannya?') +
        ul(b('Kamu mencari, dan ternyata aman.') + ' Bagus. Sekarang kamu punya jawaban yang bisa dipakai lagi. Apakah penanyanya sudah diberi tahu?',
          b('Kamu mencari, dan menemukan masalah.') + ' Orang itu baru saja memeriksa rancanganmu tanpa dibayar. Apakah ia tahu bahwa pertanyaannya mengubah sesuatu?',
          b('Kamu tidak pernah mencari.') + ' Pertanyaannya masih terbuka. Ia akan kembali, mungkin pada hari yang jauh lebih sibuk.',
          b('Kamu sudah lupa sampai barusan.') + ' Kalau begitu, tulisan ini baru saja mengantarkannya kembali kepadamu.') +
        p('Untuk hasil kedua, luangkan waktu memberi tahu tim dari mana temuan itu berasal. Tuliskan di catatan perbaikan: “Ditemukan karena pertanyaan admin cabang.” Kalimat pendek itu mengajari rekanmu bahwa orang di luar tim adalah sumber temuan, dan membuat mereka lebih sabar saat ditanya hal yang terdengar biasa.') },
      { id: 'kumpulan', title: 'Mulai menyimpan pertanyaan', body:
        p('Pertanyaan orang luar cenderung berulang. Soal mati lampu akan ditanyakan lagi oleh pelanggan berikutnya, begitu juga soal siapa yang bisa melihat data. Buat satu catatan bernama “Pertanyaan yang membuatku diam”, lalu tambahkan tiga hal setiap kali: pertanyaannya, jawaban jujur yang kamu punya hari ini, dan apa yang masih perlu dicari.',
          'Setelah terkumpul beberapa, catatan itu bisa kamu pakai sebelum merancang sesuatu. Kamu akan heran betapa banyak rancangan yang goyah ketika dihadapkan pada “kalau kamu sakit, siapa yang bisa membetulkan?”',
          'Rekan setimmu mungkin punya simpanan serupa. Tukar satu pertanyaan di sela makan siang. Rasa malunya berkurang ketika kalian sadar pernah terdiam oleh hal yang sama.') +
        p('Baca catatan itu sekali sebelum setiap peluncuran. Untuk tiap pertanyaan, tulis jawaban satu kalimat bagi fitur yang akan dirilis. Kalau jawabannya “belum tahu” dan akibatnya menyangkut data atau uang, tunda sebentar. Untuk yang lain, cukup catat sebagai pekerjaan berikutnya.') },
      { id: 'langkah', title: 'Satu langkah: tutup satu lingkaran', body:
        p('Pilih pertanyaan yang kamu tulis di awal. Kalau jawabannya belum ada, sisihkan setengah jam untuk mencarinya. Lalu kabari penanyanya, walaupun kejadiannya sudah lama:') +
        quote('“Waktu itu kamu bertanya kalau mati lampu bagaimana. Aku baru sempat memeriksa. Transaksi terakhir bisa hilang kalau belum tersimpan, jadi sekarang aplikasinya menyimpan setiap kali satu barang ditambahkan. Terima kasih sudah bertanya.”') +
        p('Orang yang menerima kabar seperti itu akan bertanya lagi lain kali, dengan suara yang lebih keras. Kamu membutuhkannya, karena ia melihat dari tempat yang tidak bisa kamu datangi sendiri.') },
    ],
  },
];
