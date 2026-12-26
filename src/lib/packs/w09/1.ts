import { p, ul, ol, b, quote, table, vs, checks, story, chat, quad, dots, receipt, fig, node, arr, row, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w09-01-satu-perubahan-lagi',
    title: 'Satu Perubahan Lagi, Tepat Sebelum Rilis',
    excerpt: 'Kesalahan yang ditemukan menjelang rilis terasa wajib dibereskan malam itu juga. Lihat apa yang ikut berubah ketika kamu menyelipkan satu perbaikan terakhir.',
    tags: ['Rilis', 'Pengambilan keputusan'],
    lead: 'Semua sudah diuji, tombol rilis tinggal ditekan, lalu matamu menangkap satu angka yang janggal. Perbaikannya cuma sebaris. Di titik inilah banyak rilis yang tadinya sehat berubah menjadi malam yang panjang.',
    sections: [
      { id: 'janggal', title: 'Angka yang janggal pada pukul sebelas', body:
        p('Kamu merawat aplikasi antrean sebuah klinik. Besok pagi pendaftaran vaksin dibuka, dan versi baru yang memungkinkan pasien memilih jam sendiri harus sudah hidup sebelum itu. Pukul sebelas malam kamu membuka aplikasinya sekali lagi, sekadar memastikan.',
          'Jadwal pukul 09.00 tertulis penuh. Kamu tahu itu keliru, karena salah satu pendaftarnya adalah akun ujimu dan sudah kamu batalkan tadi sore. Penyebabnya ketemu dengan cepat: hitungan kuota masih memasukkan pendaftaran yang dibatalkan. Tinggal menambah satu syarat.',
          'Jarimu sudah menulis di grup: “Sebentar, satu perubahan lagi.” Kalimat itu terdengar bertanggung jawab. Kamu menemukan kesalahan dan kamu mau membereskannya. Apa yang salah dari itu?') },
      { id: 'dua', title: 'Kamu sedang mengambil dua keputusan', body:
        p('Yang terasa seperti satu tindakan sebenarnya berisi dua keputusan. Keputusan pertama: kesalahan ini perlu diperbaiki. Keputusan kedua: perbaikannya ikut masuk ke rilis malam ini. Keputusan pertama hampir selalu benar. Keputusan kedua perlu alasan sendiri, dan biasanya tidak ada yang menanyakannya.',
          'Versi yang siap dirilis punya satu sifat berharga: ia sudah diperiksa sebagai satu kesatuan. Orang lain sudah mencobanya, pengujian otomatis sudah lewat, dan kamu tahu apa saja isinya. Begitu satu baris ditambahkan, yang akan kamu rilis adalah versi lain. Versi itu mirip sekali dengan yang sudah diperiksa, tetapi belum pernah diperiksa siapa pun.') +
        vs('Apa yang berubah setelah sebaris masuk', 'Versi pukul lima sore', 'Versi pukul sebelas malam',
          ['Dicoba beberapa orang', 'Dicoba olehmu sekali'],
          ['Dibaca rekan', 'Belum dibaca siapa pun'],
          ['Cacatnya sudah diketahui', 'Cacat barunya belum diketahui'],
          ['Diputuskan saat segar', 'Diputuskan saat mengantuk']) +
        p('Baris ketiga patut direnungkan. Kuota yang salah hitung adalah masalah yang kamu kenal: kamu tahu gejalanya, tahu kapan muncul, dan bisa memberi tahu petugas. Menukarnya dengan masalah yang belum dikenal belum tentu menguntungkan.') },
      { id: 'timbang', title: 'Bandingkan dua kerugian', body:
        p('Pertanyaan yang membantu berbunyi begini: ' + b('apakah membiarkan kesalahan ini sampai besok lebih merugikan daripada mengubah sesuatu sekarang?') + ' Untuk menjawabnya kamu perlu melihat dua sisi. Seberapa buruk akibat kesalahannya bagi orang yang memakai, dan seberapa luas bagian yang disentuh perbaikannya.') +
        quad('Ke mana temuan malam ini pergi', 'Letakkan temuanmu di salah satu kotak sebelum menyentuh kode.', ['Perbaikannya sempit', 'Perbaikannya luas'], ['Akibat berat', 'Akibat ringan'],
          [['Perbaiki, lalu uji ulang', 'Minta satu orang lain membaca'], ['Tunda rilisnya', 'Versi ini memang belum siap'], ['Catat untuk besok', 'Godaan terbesar ada di sini'], ['Catat dan rencanakan', 'Butuh waktu yang layak']], 2) +
        p('Untuk klinik tadi, kuota yang tampak penuh padahal masih kosong satu berarti satu orang mungkin memilih jam lain. Itu tidak nyaman, tetapi petugas bisa menambah pendaftaran secara manual. Bandingkan dengan kebalikannya, yaitu kuota yang tampak kosong padahal penuh. Dua puluh orang bisa datang untuk sepuluh jatah vaksin. Kesalahan pertama masuk kotak kiri bawah. Kesalahan kedua layak menahan rilis.') },
      { id: 'jalan', title: 'Tiga jalan keluar yang jujur', body:
        p('Setelah menimbang, pilihanmu mengerucut. Yang penting, sebutkan pilihannya dengan jelas kepada rekan yang menunggu di grup.') +
        ol(b('Rilis tanpa perbaikan.') + ' Catat temuannya, beri tahu orang yang mungkin terkena, dan kerjakan pada versi berikutnya.',
          b('Rilis dengan perbaikan.') + ' Akui bahwa versinya baru. Ulangi pemeriksaan yang tadi sore sudah dilakukan, setidaknya pada jalur yang disentuh.',
          b('Jangan rilis malam ini.') + ' Berlaku bila akibatnya berat dan perbaikannya tidak bisa diperiksa dengan layak.') +
        p('Jalan keempat yang sering ditempuh adalah menyelipkan perbaikan sambil berharap. Jalan itu terasa paling cepat karena semua pertanyaannya dilewati. Pertanyaannya sendiri tetap menunggu, dan biasanya muncul lagi ketika ruang tunggu klinik sudah ramai.') },
      { id: 'kecuali', title: 'Ketika sebaris itu memang harus masuk', body:
        p('Ada perbaikan menit terakhir yang tepat. Bila versi baru akan menampilkan data satu pasien kepada pasien lain, tidak ada yang namanya “besok saja”. Perbaiki, minta orang kedua membaca, uji lagi, atau batalkan rilis.',
          'Konteks juga berpengaruh. Tim yang merilis belasan kali sehari, dengan pengujian otomatis yang kuat dan cara kembali yang sudah terlatih, membayar jauh lebih murah untuk satu perubahan tambahan. Bagi mereka “versi berikutnya” hanya berjarak satu jam, sehingga menunggu pun tidak terasa berat.',
          'Kalau rilismu masih jarang dan mendebarkan, anggap versi yang sudah diperiksa seperti koper yang sudah ditimbang. Kamu boleh membukanya lagi, asalkan bersedia menimbangnya sekali lagi.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w09-02-tiga-titik-di-grup-rilis',
    title: 'Kamu Baru Menulis “Bentar, Ada yang Salah” di Grup Rilis',
    excerpt: 'Grup rilis menunggu, kamu baru menemukan kesalahan, dan tidak ada yang tahu harus bilang apa. Isi sepuluh menit pertama dengan urutan yang menenangkan.',
    tags: ['Rilis', 'Komunikasi tim'],
    lead: 'Pesanmu sudah terkirim. Di layar muncul tanda rekanmu sedang mengetik, lalu hilang, lalu muncul lagi. Keraguan itu adalah informasi, dan kamu punya sepuluh menit untuk memakainya dengan baik.',
    sections: [
      { id: 'adegan', title: 'Seperti apa momennya', body:
        p('Toko kue tempatmu membantu akan membuka pesanan kue kering untuk Lebaran besok pagi. Malam ini versi barunya dirilis. Kamu memeriksa satu pesanan contoh dan melihat ongkos kirimnya muncul dua kali di ringkasan. Totalnya benar, hanya tulisannya yang ganda.') +
        chat('Grup rilis, pukul 22.50', 'Percakapan contoh. Perhatikan betapa sedikit yang bisa diputuskan dari pesan pertamamu.',
          { who: 'Kamu', text: 'Bentar, ada yang salah. Aku benerin dulu.', me: true },
          { who: 'Rekan', text: 'Salah apa? Parah?' },
          { who: 'Kamu', text: 'Dikit kok, lima menit.', me: true },
          { who: 'Rekan', text: 'Oke… jadi aku tunggu atau gimana?' }) +
        p('Rekanmu tidak sedang rewel. Dari pesanmu ia belum tahu apa yang rusak, siapa yang terkena, dan apakah ia masih dibutuhkan malam ini. Ia mengetik lalu menghapus karena semua kemungkinan jawabannya terasa salah.') },
      { id: 'sebenarnya', title: 'Apa yang sedang terjadi', body:
        p('Ada dua jam yang berjalan bersamaan. Jam pertama milik aplikasi: pesanan dibuka besok pagi. Jam kedua milikmu: kamu lelah dan ingin semuanya beres sebelum tidur. Jam kedua berbunyi lebih keras, lalu menyamar sebagai jam pertama.',
          'Selain itu, kamu sudah terikat pada temuanmu sendiri. Kamu yang melihatnya, kamu yang tahu penyebabnya, dan membiarkannya terasa seperti berpura-pura tidak tahu. Padahal mencatat dan mengabarkan juga termasuk bertanggung jawab. Hanya saja, keduanya tidak memberi rasa puas seperti melihat tulisan ganda itu menghilang.') },
      { id: 'tanda', title: 'Tanda bahwa kamu mulai terseret', body:
        ul('Kamu menyebut lamanya perbaikan sebelum menyebut akibat kesalahannya.',
          'Editor kode sudah terbuka, sementara orang di grup belum tahu apa yang kamu ubah.',
          'Kamu menemukan hal kedua saat membereskan yang pertama, dan ingin membereskan keduanya sekaligus.',
          'Kamu merasa sedikit kesal ketika ada yang bertanya “parah nggak?”.') +
        p('Tanda ketiga paling berbahaya. Orang yang sedang mencari kesalahan akan terus menemukannya, karena tidak ada aplikasi yang bersih seluruhnya. Tanpa garis berhenti, satu temuan berubah menjadi sesi perbaikan sampai lewat tengah malam.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Lepaskan dulu kode dari tanganmu. Urutan berikut mendahulukan pemahaman dan kabar.') +
        ol(b('Menit 0 sampai 2: foto dan tulis.') + ' Simpan tangkapan layar, lalu tulis satu kalimat tentang apa yang terlihat dan apa yang seharusnya terlihat.',
          b('Menit 2 sampai 4: cari korbannya.') + ' Siapa yang akan melihat ini besok, dan apa yang salah mereka lakukan karenanya? Pada toko kue, pembeli mungkin mengira ditagih dua kali lalu bertanya ke admin.',
          b('Menit 4 sampai 6: cek angka yang penting.') + ' Pastikan total, pembayaran, dan data tersimpan memang benar. Tulisan ganda bisa menjadi gejala hitungan ganda.',
          b('Menit 6 sampai 8: kirim pesan yang bisa diputuskan.') + ' Sertakan usulmu.',
          b('Menit 8 sampai 10: tunggu satu jawaban.') + ' Jangan mulai mengubah apa pun sebelum ada yang menjawab.') +
        fig('Setelah menit keenam', 'Pertanyaan tunggal ini memisahkan malam yang pendek dari malam yang panjang.',
          row(ask('Uang, data, atau akses terganggu?'), arr('tidak'), node('Catat, rilis lanjut', 'Admin diberi tahu', true)),
          row(ask('Kalau ya'), arr(), node('Tahan rilis', 'Putuskan berdua'))) },
      { id: 'pesan', title: 'Ubah pesanmu jadi bahan keputusan', body:
        p('Pesan yang baik membuat rekanmu bisa menjawab dengan satu kata.') +
        quote('“Di ringkasan pesanan, baris ongkos kirim tertulis dua kali. Totalnya benar, sudah kucek di tiga pesanan. Usulku: tetap rilis sekarang, tulisannya kuperbaiki besok siang, dan malam ini kukabari admin supaya siap kalau ada yang bertanya. Setuju?”') +
        p('Bandingkan dengan “dikit kok, lima menit”. Pesan baru ini menyebut akibat, bukti pemeriksaan, usul, dan orang yang perlu tahu. Kalau rekanmu tidak setuju, ia juga punya bahan untuk menjelaskan alasannya.') },
      { id: 'terlanjur', title: 'Kalau perbaikannya sudah terkirim', body:
        p('Mungkin kamu membaca ini setelah sebarisnya masuk. Katakan saja sekarang: apa yang diubah, di berkas mana, dan apa yang sudah serta belum kamu coba. Lalu pilih bersama, apakah kembali ke versi yang tadi sore diperiksa atau mengulang pemeriksaannya.',
          'Yang perlu dihindari hanyalah diam. Perubahan yang diketahui dua orang bisa dicurigai besok pagi ketika ada yang aneh. Perubahan yang hanya kamu ketahui akan dicari orang lain berjam-jam, tepat saat pesanan kue sedang ramai.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w09-03-temuan-terakhir-terasa-mendesak',
    title: 'Kenapa Temuan Terakhir Selalu Terasa Paling Mendesak',
    excerpt: 'Waktu ditemukannya sebuah kesalahan tidak menunjukkan seberapa parah ia. Pisahkan keduanya agar jam rilis tidak ikut menentukan prioritas pekerjaanmu.',
    tags: ['Prioritas', 'Rilis'],
    lead: 'Kesalahan yang sama akan kamu catat dengan tenang pada hari Rabu dan kamu kejar dengan panik lima menit sebelum rilis. Kesalahannya tidak berubah. Jarakmu ke tombol rilis yang berubah.',
    sections: [
      { id: 'dua-sumbu', title: 'Kapan ditemukan dan seberapa parah', body:
        p('Setiap temuan punya dua keterangan yang mudah tertukar. Yang pertama adalah waktu penemuannya. Yang kedua adalah tingkat keparahannya bagi pemakai. Menjelang rilis, keterangan pertama merembes ke keterangan kedua: karena baru ditemukan dan rilis sudah dekat, rasanya pasti gawat.',
          'Prinsipnya sederhana: ' + b('nilai sebuah temuan seolah kamu menemukannya tiga hari lalu.') + ' Kalau tiga hari lalu ia akan masuk daftar tunggu, malam ini tempatnya juga di daftar tunggu. Kalau tiga hari lalu ia akan membuatmu menghentikan semua pekerjaan, rilisnya memang harus berhenti.') },
      { id: 'sebab', title: 'Dari mana rasa mendesak itu', body:
        p('Mendekati rilis, kamu membuka aplikasi jauh lebih sering daripada biasanya. Kamu mengeklik menu yang berbulan-bulan tidak disentuh. Semakin banyak yang diperiksa, semakin banyak yang ditemukan, dan sebagian dari temuan itu mungkin sudah lama ada di versi yang dipakai orang sekarang.',
          'Rilis juga terasa seperti pintu yang akan tertutup. Setelah lewat, seolah tidak ada kesempatan lagi. Perasaan ini cocok untuk buku yang naik cetak. Untuk aplikasi web, pintu berikutnya bisa dibuka besok.') +
        dots('Seberapa kuat alasan ini seharusnya', 'Penilaian kasar untuk membandingkan alasan, tanpa pengukuran.',
          ['Ada uang atau data yang salah', 5, 'Alasan sah untuk menahan rilis.'],
          ['Fitur utamanya tidak bisa dipakai', 5, 'Rilisnya kehilangan tujuan.'],
          ['Baru saja ditemukan', 1, 'Menjelaskan waktu, tidak menjelaskan akibat.'],
          ['Mumpung kodenya terbuka', 1, 'Menghemat menit, menambah risiko.'],
          ['Malu kalau ada yang melihat', 2, 'Wajar, tetapi bisa menunggu sehari.']) },
      { id: 'uji', title: 'Tiga pertanyaan untuk memisahkannya', body:
        p('Misalkan kamu menjaga aplikasi peminjaman buku di perpustakaan kota. Sejam sebelum rilis, kamu melihat daftar buku terurut keliru untuk judul yang diawali angka. Ajukan tiga pertanyaan ini.') +
        ol(b('Apakah versi yang sekarang dipakai orang juga begitu?') + ' Kalau ya, merilis tidak memperburuk apa pun. Temuan itu tidak punya hubungan dengan rilis malam ini.',
          b('Apa yang gagal dilakukan pemakai karenanya?') + ' Judul seperti “1984” muncul di tempat tak terduga, tetapi masih ditemukan lewat pencarian.',
          b('Apakah kerusakannya menumpuk selama dibiarkan?') + ' Urutan yang salah tetap salah satu kali. Denda yang salah hitung akan menghasilkan catatan keliru setiap jam.') +
        p('Pertanyaan ketiga sering menjadi penentu. Kesalahan tampilan berhenti merugikan saat diperbaiki. Kesalahan yang menulis data meninggalkan bekas yang harus dibersihkan satu per satu sesudahnya.') },
      { id: 'contoh', title: 'Satu malam, empat temuan', body:
        table(['Temuan di aplikasi perpustakaan', 'Ada di versi lama?', 'Putusan'],
          ['Urutan judul berangka keliru', 'Ya', 'Catat'],
          ['Tombol perpanjang tertutup papan ketik di ponsel kecil', 'Tidak', 'Tahan bila perpanjangan adalah isi rilis'],
          ['Denda dihitung sejak tanggal pinjam', 'Tidak', 'Tahan rilis'],
          ['Ikon buku sedikit buram', 'Ya', 'Catat']) +
        p('Keempatnya ditemukan pada jam yang sama dan membuat jantungmu berdebar dengan kekuatan yang mirip. Setelah tiga pertanyaan tadi, hanya satu yang jelas menahan rilis dan satu lagi bergantung pada tujuan rilisnya.') },
      { id: 'hajatan', title: 'Prinsip yang sama di hajatan', body:
        p('Sejam sebelum tamu datang, tuan rumah melihat taplak meja penerima tamu kusut dan mendengar bahwa nasi belum matang. Dua kabar itu datang bersamaan. Kalau semua orang berlari mencari setrika, kompornya tidak ada yang menjaga. Panitia yang berpengalaman melirik taplak itu, mengangguk, lalu berjalan ke dapur.',
          'Ia tetap peduli pada kerapian. Ia hanya tahu bahwa kedekatan dengan jam acara membuat semuanya tampak sama penting, sehingga urutannya harus dicari dari akibatnya bagi tamu.') },
      { id: 'batas', title: 'Kapan prinsip ini melemah', body:
        p('Ada keadaan ketika dekatnya rilis memang menaikkan keparahan. Rilis yang sulit diulang termasuk di dalamnya: buku pelajaran yang akan dicetak, perangkat yang dikirim tanpa koneksi, atau aplikasi ponsel yang pembaruannya perlu ditinjau toko aplikasi. Di sana pintu berikutnya benar-benar jauh, jadi temuan sedang pun layak ditimbang ulang.',
          'Waspadai juga daftar tunggu yang tidak pernah dibuka. Kalau setiap temuan “dicatat untuk besok” dan besok tidak pernah datang, orang akan belajar bahwa satu-satunya kesempatan memperbaiki adalah malam rilis. Kebiasaan mencatat hanya bisa dipercaya bila catatannya sungguh dikerjakan.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w09-04-rilis-malam-karena-sepi',
    title: 'Mitos: Rilis Tengah Malam Lebih Aman Karena Sepi',
    excerpt: 'Pengguna memang sedikit pada malam hari, begitu juga orang yang bisa menolong. Hitung dua sisi itu sebelum memilih jam rilis yang tampak paling sepi.',
    tags: ['Rilis', 'Operasional'],
    lead: 'Jalanan kosong pukul satu dini hari terlihat aman, sampai ban mobilmu bocor dan semua bengkel tutup. Jam rilis punya masalah yang serupa.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa keyakinan ini masuk akal', body:
        p('Alasannya terdengar kuat. Kalau ada yang rusak pada pukul satu malam, hanya segelintir orang yang merasakannya. Kamu punya beberapa jam untuk membereskan sebelum pagi. Banyak kantor juga pernah punya sistem yang harus dimatikan selama pembaruan, sehingga malam menjadi satu-satunya pilihan yang sopan.',
          'Kebiasaan itu bertahan walaupun banyak aplikasi kini bisa diperbarui tanpa dimatikan. Alasan lamanya pergi, jadwalnya tetap tinggal.') },
      { id: 'sunyi', title: 'Sepi membuat kerusakan sulit terlihat', body:
        p('Pengguna yang sedikit berarti sinyal yang sedikit. Bayangkan aplikasi kasir yang dipakai ratusan warung. Versi baru dipasang pukul satu malam. Grafiknya tenang, tidak ada keluhan, semua orang tidur dengan lega. Sayangnya, tenang di sini hanya berarti tidak ada yang berjualan.') +
        story('Tenang yang menipu', 'Urutan contoh untuk aplikasi kasir warung.',
          { at: '01.00', title: 'Versi baru hidup', text: 'Dua transaksi masuk dalam setengah jam. Keduanya tunai dan berhasil.', mood: 'up' },
          { at: '01.40', title: 'Dinyatakan aman', text: 'Tim tidur. Pembayaran dengan kode QR belum dicoba siapa pun.', tag: 'belum teruji' },
          { at: '06.15', title: 'Warung mulai buka', text: 'Pembeli sarapan membayar dengan kode QR dan layarnya berputar terus.', mood: 'down' },
          { at: '07.30', title: 'Keluhan menumpuk', text: 'Orang yang memasang versi itu baru tidur empat jam, ponselnya dalam mode senyap.', tag: 'paling ramai', mood: 'down' }) +
        p('Kerusakannya berumur lima jam sebelum ada yang tahu, lalu meledak pada jam paling sibuk. Bila versi yang sama dipasang pukul sepuluh pagi, setelah ramai sarapan mereda, transaksi QR pertama akan datang dalam hitungan menit dan timnya masih duduk di depan layar.') },
      { id: 'harga', title: 'Harga yang jarang dihitung', body:
        ul(b('Bantuan tidak lengkap.') + ' Orang yang paham basis data, pemilik toko, dan penyedia pembayaran sedang tidur. Kamu sendirian dengan pertanyaan yang bisa mereka jawab dalam semenit.',
          b('Keputusan memburuk.') + ' Orang lelah cenderung memilih jalan yang segera mengakhiri malam, termasuk menutup mata pada gejala kecil.',
          b('Besok ikut terpakai.') + ' Begadang semalam menurunkan mutu pekerjaan keesokan harinya, yang jarang masuk hitungan biaya rilis.',
          b('Rilis menjadi jarang.') + ' Kalau setiap rilis menuntut begadang, orang akan menumpuk perubahan. Tumpukan besar lebih sulit diperiksa dan lebih sulit dicari penyebab rusaknya.') },
      { id: 'pegang', title: 'Yang layak dipercaya sebagai gantinya', body:
        p('Carilah jam ketika ' + b('pengguna cukup untuk memberi sinyal, dan tim cukup untuk menanggapinya.') + ' Untuk banyak aplikasi itu berarti jam kerja di luar puncak keramaian, beberapa jam sebelum orang pulang.') +
        table(['Yang ditanya', 'Tengah malam', 'Jam kerja yang lengang'],
          ['Berapa yang terkena bila rusak?', 'Sedikit di awal', 'Sedang'],
          ['Seberapa cepat ketahuan?', 'Bisa menunggu pagi', 'Biasanya cepat'],
          ['Siapa yang bisa membantu?', 'Yang masih terjaga', 'Hampir semua orang'],
          ['Bagaimana kondisi pemutusnya?', 'Lelah', 'Segar']) +
        p('Kalau kamu khawatir pada jumlah orang yang terkena, ada alat yang lebih tepat daripada jam malam. Nyalakan versi baru untuk sebagian kecil warung lebih dulu, amati, lalu lebarkan. Dengan begitu jumlah korban dibatasi oleh pilihanmu, sementara sinyalnya tetap datang di siang hari.',
          'Hindari juga jam-jam yang membuat timmu segera bubar. Rilis Jumat sore punya cacat yang sama dengan rilis tengah malam: masalahnya muncul ketika orangnya sudah pergi.') },
      { id: 'benar', title: 'Kapan malam memang pilihan yang tepat', body:
        p('Mitos ini kadang benar. Pekerjaan yang mewajibkan sistem berhenti, misalnya pemindahan basis data besar, lebih sopan dilakukan saat pemakainya tidur. Aplikasi internal gudang yang hanya hidup siang hari juga masuk akal diperbarui setelah tutup, asalkan ada pemeriksaan sebelum gudang dibuka.',
          'Bila malam terpaksa dipilih, perlakukan sebagai pekerjaan shift. Tentukan siapa yang berjaga, beri mereka istirahat pengganti, siapkan transaksi uji untuk setiap jalur penting, dan jadwalkan orang segar yang memantau saat keramaian pertama datang.',
          'Pastikan juga ada alasan yang bisa disebutkan. “Karena sepi” baru setengah alasan. Setengahnya lagi adalah siapa yang akan bangun ketika ternyata tidak beres.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w09-05-catatan-setelah-rilis',
    title: 'Catatan “Setelah Rilis” untuk Menampung Temuan Menit Akhir',
    excerpt: 'Siapkan satu catatan kosong sebelum rilis, lalu sortir setiap temuan dengan tiga tanda. Lengkap dengan contoh aplikasi SPP sekolah dan templat siap salin.',
    tags: ['Rilis', 'Kebiasaan kerja'],
    lead: 'Temuan menjelang rilis butuh tempat mendarat. Kalau tempatnya tidak ada, ia mendarat langsung di kode. Satu catatan sederhana bisa menampungnya, dan membuatnya hanya perlu beberapa menit.',
    sections: [
      { id: 'siapkan', title: 'Langkah 1: buat sebelum dibutuhkan', body:
        p('Contoh yang akan kita pakai: aplikasi pembayaran SPP sebuah sekolah. Versi barunya memungkinkan orang tua membayar beberapa bulan sekaligus, dan akan dirilis Rabu pukul sepuluh.',
          'Pada Selasa pagi, buat catatan bernama “Setelah rilis” di tempat yang bisa dibuka seluruh tim. Di baris paling atas, tulis tujuan rilisnya dalam satu kalimat: “Orang tua bisa membayar lebih dari satu bulan dalam satu transaksi.” Kalimat itu nanti menjadi pembanding ketika kamu ragu.',
          'Tulis juga satu garis waktu: sejak kapan setiap temuan wajib lewat catatan ini. Misalnya sejak versi yang akan dirilis selesai diuji.') },
      { id: 'tampung', title: 'Langkah 2: tulis dulu, nilai kemudian', body:
        p('Setiap kali ada yang menemukan sesuatu, tugas pertamanya hanya menulis satu baris. Isinya apa yang terlihat, di layar mana, dan siapa yang menemukan. Jangan menulis solusi, karena begitu solusi tertulis, tangan mulai gatal.',
          'Aturan ini berlaku juga untuk temuan yang menurutmu gawat. Menulis satu baris butuh setengah menit dan tidak pernah menjadi alasan masalah besar terlambat ditangani.') },
      { id: 'tanda', title: 'Langkah 3: beri tanda dengan tiga pertanyaan', body:
        p('Sekarang nilai setiap baris. Beri tanda ' + b('TAHAN') + ' hanya bila salah satu jawabannya ya:') +
        ol('Apakah ada orang yang bisa kehilangan uang, atau ditagih dengan jumlah keliru?',
          'Apakah ada data yang hilang, tertukar, atau terlihat oleh orang yang tidak berhak?',
          'Apakah ada orang yang tidak bisa masuk atau tidak bisa memakai hal yang menjadi tujuan rilis?') +
        p('Mintalah orang selain penemunya ikut menilai. Penemu biasanya terlalu dekat dengan temuannya, entah membesarkan atau mengecilkan.') +
        table(['Temuan pada Selasa sore', 'Tanda', 'Alasannya'],
          ['Nama bulan tertulis “Pebruari”', 'Besok', 'Tidak ada yang salah bayar'],
          ['Memilih tiga bulan hanya menandai lunas satu bulan', 'TAHAN', 'Uang masuk, catatannya kurang'],
          ['Kuitansi terpotong saat dicetak di kertas kecil', 'Besok', 'Masih terbaca di layar'],
          ['Anak kembar dengan nama mirip tertukar di daftar', 'TAHAN', 'Tagihan bisa salah alamat'],
          ['Tombol kembali terasa lambat', 'Besok', 'Mengganggu, tidak merugikan']) +
        p('Dari lima temuan, dua menahan rilis. Itu jumlah yang bisa dikerjakan dan diuji dengan layak. Tanpa catatan ini, kelimanya mungkin dikerjakan bersamaan oleh orang yang sama, menurut urutan ditemukannya.') },
      { id: 'putuskan', title: 'Langkah 4: ubah tanda jadi tindakan', body:
        p('Baris bertanda TAHAN menghasilkan salah satu dari dua hal: diperbaiki lalu diuji ulang, atau rilisnya digeser. Untuk SPP tadi, pelunasan tiga bulan adalah inti rilis, jadi tidak ada gunanya berangkat tanpa perbaikan itu.',
          'Baris “Besok” mendapat nama penanggung jawab dan tanggal. Kalau temuannya bisa memancing pertanyaan, kabari orang yang akan menerima pertanyaan itu. Petugas tata usaha akan lebih tenang bila sudah tahu soal kuitansi yang terpotong sebelum orang tua pertama menelepon.') },
      { id: 'tutup', title: 'Langkah 5: kosongkan catatannya', body:
        p('Sehari setelah rilis, buka lagi catatan itu bersama tim selama sepuluh menit. Kerjakan yang ringan, jadwalkan yang sedang, dan hapus yang ternyata tidak penting. Langkah ini yang membuat orang percaya bahwa “besok” berarti sesuatu. Tanpanya, temuan berikutnya akan kembali diselipkan pada malam hari.') +
        checks('Templat catatan “Setelah rilis”',
          'Tujuan rilis ini: [satu kalimat].',
          'Sejak [hari, jam], semua temuan masuk ke sini dulu.',
          'Setiap baris memuat: yang terlihat, layarnya, penemunya.',
          'Tanda TAHAN hanya untuk uang, data, atau akses.',
          'Setiap tanda dibaca oleh satu orang selain penemunya.',
          'Setiap baris “Besok” punya nama dan tanggal.',
          'Jadwal membuka catatan lagi: [hari setelah rilis].') },
      { id: 'batas', title: 'Sesuaikan ukurannya', body:
        p('Kalau kamu bekerja sendirian, catatannya boleh berupa selembar kertas. Orang kedua bisa digantikan oleh jeda, misalnya menilai ulang setelah makan malam.',
          'Bila tanda TAHAN muncul lebih dari separuh daftar, berhentilah menyortir. Itu petunjuk bahwa versinya belum matang, dan yang dibutuhkan adalah tanggal baru.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w09-06-rilis-paling-malam',
    title: 'Apa yang Membuat Rilismu Berakhir Semalam Itu?',
    excerpt: 'Ingat lagi rilis paling larut yang pernah kamu jalani. Lima pertanyaan ini membantu menemukan jam ketika malam itu sebenarnya sudah ditentukan.',
    tags: ['Refleksi', 'Rilis'],
    lead: 'Rilis yang selesai pukul dua pagi jarang dimulai dengan rencana selesai pukul dua pagi. Ada satu titik di siang atau sore harinya ketika jadwal itu diam-diam berubah.',
    sections: [
      { id: 'ingat', title: 'Panggil kembali satu malam', body:
        p('Pilih satu rilis yang paling larut dalam ingatanmu. Kalau kamu belum pernah merilis aplikasi, pakai malam lain yang mirip: menyelesaikan laporan akhir, menyiapkan pameran sekolah, atau memindahkan toko daring ke sistem baru.',
          'Ambil kertas dan tulis tiga jam: jam yang direncanakan, jam selesai yang sebenarnya, dan jam ketika kamu pertama kali sadar akan terlambat. Buka riwayat percakapan kalau perlu, karena ingatan tentang malam panjang biasanya sudah dirapikan menjadi cerita lucu.') },
      { id: 'pertanyaan', title: 'Lima pertanyaan untuk malam itu', body:
        ol(b('Apa pekerjaan terakhir yang kamu selesaikan sebelum tombol ditekan?') + ' Cocokkan dengan rencana awal. Kalau pekerjaan itu tidak ada dalam rencana, ia masuk di tengah jalan.',
          b('Siapa yang memutuskan rilis harus tetap malam itu?') + ' Tulis namanya. Kalau tidak ada nama yang muncul, mungkin tidak pernah ada yang memutuskan.',
          b('Apa yang akan terjadi kalau ditunda sampai siang berikutnya?') + ' Jawab dengan kejadian nyata, misalnya “pendaftaran peserta tidak bisa dibuka”.',
          b('Siapa saja yang masih bangun, dan siapa yang dibutuhkan tetapi tidak ada?'),
          b('Bagaimana kabar aplikasinya keesokan pagi?') + ' Termasuk kabar yang baru diketahui belakangan.') +
        p('Jangan terburu-buru menyimpulkan. Biarkan jawabannya terkumpul dulu, bahkan yang terasa sepele seperti menunggu seseorang selesai makan malam.') },
      { id: 'baca', title: 'Apa yang ditunjukkan jawabanmu', body:
        table(['Kalau jawabanmu mirip…', 'Kemungkinan akarnya'],
          ['Pekerjaan terakhir tidak ada di rencana', 'Tidak ada batas kapan perubahan berhenti diterima'],
          ['Tidak ada yang memutuskan tetap malam itu', 'Semua orang mengira orang lain yang menentukan'],
          ['Menunda sehari ternyata tidak berakibat apa-apa', 'Tenggatnya kebiasaan, tidak ada yang bergantung padanya'],
          ['Orang yang dibutuhkan sudah tidur', 'Jam rilis dipilih tanpa melihat siapa yang tersedia'],
          ['Masalah baru muncul saat pagi ramai', 'Malam itu tidak menghasilkan sinyal yang cukup']) +
        p('Satu malam bisa cocok dengan beberapa baris. Pilih baris yang paling awal terjadinya, karena yang belakangan sering hanya akibat. Orang yang dibutuhkan sudah tidur, misalnya, bisa jadi karena ada pekerjaan tambahan yang menggeser rilis dari pukul empat sore.') },
      { id: 'biaya', title: 'Hitung harga malamnya', body:
        p('Malam panjang sering dikenang dengan hangat. Ada mi instan, candaan jam satu pagi, dan rasa kebersamaan. Itu kenangan yang boleh disimpan. Di sebelahnya, letakkan juga tagihannya.') +
        receipt('Struk satu malam rilis', 'Contoh isi. Ganti dengan milikmu, tanpa perlu angka yang persis.', 'lebih dari satu malam',
          ['Jam tidur', 'beberapa orang sekaligus'],
          ['Pekerjaan esok hari', 'lambat dan penuh salah ketik'],
          ['Janji di rumah', 'batal mendadak'],
          ['Pemeriksaan pagi', 'dilakukan sambil mengantuk'],
          ['Keberanian merilis lagi', 'ditunda dua pekan']) +
        p('Baris terakhir paling panjang akibatnya. Kalau rilis identik dengan begadang, orang akan menghindarinya, perubahan menumpuk, dan rilis berikutnya menjadi lebih berat lagi.') },
      { id: 'wajar', title: 'Bedakan malam yang perlu dari yang bisa dihindari', body:
        p('Ada malam yang memang harus dijalani. Layanan darurat mati, atau pemindahan data hanya bisa dilakukan saat sistem ditutup. Untuk malam seperti itu, pertanyaan yang berguna adalah apakah jadwal jaga dan istirahat penggantinya sudah disiapkan.',
          'Kalau kamu bekerja di bawah tenggat yang ditentukan orang lain, jangan menyalahkan diri atas semua hal. Refleksi ini mencari titik yang masih bisa kamu geser, sekecil apa pun. Mungkin kamu tidak bisa mengubah tanggalnya, tetapi bisa bertanya pukul tiga sore, “Kalau pukul lima belum siap, siapa yang memutuskan?”') },
      { id: 'langkah', title: 'Satu langkah untuk rilis berikutnya', body:
        p('Lihat lagi tiga jam yang kamu tulis di awal. Yang paling berguna adalah jam ketika kamu pertama kali sadar akan terlambat. Hampir selalu ada jarak antara jam itu dan saat seseorang mengucapkannya.',
          'Untuk rilis berikutnya, pasang satu titik periksa di sekitar jam tersebut. Tulis di kalender tim: “Pukul [jam], putuskan lanjut atau geser.” Undang orang yang berhak memutuskan.') +
        quote('Kalimat pembukanya bisa begini: “Dari yang tersisa, mana yang harus ada saat rilis? Kalau belum siap sampai [jam], kita geser ke [hari dan jam].”') +
        p('Itu saja dulu. Kalau titik periksa ini membuat satu rilis selesai sebelum makan malam, kamu sudah punya bahan cerita yang berbeda untuk dikenang.') },
    ],
  },
];
