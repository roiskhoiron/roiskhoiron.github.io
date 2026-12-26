import { p, ul, ol, b, quote, table, vs, checks, story, chat, anatomy, quad, range, fig, row, node, arr, loop } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w10-01-penolakan-di-pagi-rilis',
    title: 'Ketika Email Penolakan Tiba di Pagi Hari Rilis',
    excerpt: 'Aplikasimu selesai, tanggalnya sudah tersebar, lalu toko aplikasi berkata belum. Pahami apa yang rusak pagi itu dan apa yang perlu diselamatkan lebih dulu.',
    tags: ['Rilis aplikasi', 'App Store'],
    lead: 'Spanduk sudah terpasang di depan klinik, lengkap dengan kode QR. Pukul enam pagi kamu membuka email, dan aplikasi yang dituju kode itu ternyata belum boleh terbit.',
    sections: [
      { id: 'pagi', title: 'Dua kabar dalam satu email', body:
        p('Misalkan kamu membuat aplikasi antrean untuk sebuah klinik gigi. Pasien bisa mengambil nomor dari rumah dan datang saat gilirannya dekat. Kodenya sudah beres seminggu lalu. Klinik memilih hari Senin sebagai hari peluncuran, mencetak spanduk, dan menyiapkan petugas di meja depan untuk membantu pasien memasang aplikasinya.',
          'Lalu datang pesan dari tim peninjau toko aplikasi: versi yang kamu kirim belum bisa diterima. Ada satu fitur yang tidak mereka temukan, dan satu permintaan izin yang alasannya tidak mereka pahami.',
          'Email itu sebenarnya membawa dua kabar. Yang tertulis adalah kabar tentang aplikasi, yaitu ada dua hal yang perlu dibereskan. Yang tidak tertulis adalah kabar tentang hari ini: janji kepada klinik, petugas, dan pasien baru saja batal. Kebanyakan orang langsung sibuk dengan kabar pertama karena itulah yang ada di layar. Padahal kabar kedua lebih cepat merugikan orang.') },
      { id: 'jarak', title: 'Selesai dan tersedia ternyata berbeda', body:
        p('Rasa kagetnya muncul dari anggapan yang tidak pernah diucapkan: kalau aplikasinya selesai, berarti orang bisa memakainya. Untuk situs web yang kamu pasang sendiri, anggapan itu hampir selalu benar. Kamu menekan tombol, beberapa menit kemudian orang bisa membukanya.',
          'Toko aplikasi menambahkan satu pintu. Kirimanmu diperiksa dulu, lalu diterima atau dikembalikan dengan catatan. Pemeriksaan itu punya antrean, orang, dan aturannya sendiri. Kamu memegang tanggal kirim. Tanggal diterima dipegang pihak lain.') +
        story('Senin yang disusun mundur', 'Contoh jadwal. Kesalahannya sudah ada sejak Rabu, jauh sebelum email datang.',
          { at: 'Rabu', title: 'Klinik memilih tanggal', text: 'Spanduk dicetak dengan tulisan “mulai Senin”.', mood: 'down' },
          { at: 'Jumat', title: 'Aplikasi dikirim', text: 'Status menunggu. Semua orang menganggap ini formalitas.' },
          { at: 'Minggu', title: 'Petugas dilatih', text: 'Mereka hafal cara membantu pasien memasang aplikasi.' },
          { at: 'Senin 06.10', title: 'Email datang', text: 'Dua temuan. Pintu masih tertutup.', mood: 'down', tag: 'baru ketahuan' }) +
        p('Melihat urutannya seperti ini membantu menempatkan rasa bersalah dengan tepat. Penolakan hari Senin adalah kejadian biasa. Yang membuatnya menyakitkan adalah spanduk hari Rabu.') },
      { id: 'dahulu', title: 'Selamatkan orangnya, baru aplikasinya', body:
        p('Pagi itu kamu akan tergoda membuka kode. Tahan sebentar. Dalam dua jam, pasien pertama akan memindai kode QR dan mendapati halaman kosong. Petugas akan ditanya dan tidak punya jawaban. Tidak ada perbaikan kode yang bisa selesai, dikirim, dan diterima dalam dua jam dengan pasti.',
          'Yang bisa selesai dalam dua jam adalah mengabari klinik, menutup kode QR dengan tulisan sementara, dan memastikan antrean manual tetap jalan. Langkah ini terasa remeh dibanding memperbaiki aplikasi. Dampaknya justru paling terasa, karena orang-orang di lapangan kembali tahu apa yang harus mereka lakukan.') +
        table(['Yang terdampak', 'Yang ia butuhkan pagi ini'],
          ['Pemilik klinik', 'Kabar bahwa hari ini belum bisa, dan kapan kabar berikutnya'],
          ['Petugas meja depan', 'Satu kalimat untuk menjawab pasien'],
          ['Pasien', 'Cara mengambil nomor seperti biasa'],
          ['Kamu', 'Waktu tenang untuk membaca email dengan benar']) +
        p('Baris terakhir penting. Selama ada orang yang menunggu jawabanmu, kamu akan membaca email penolakan sambil dikejar. Mengabari mereka lebih dulu juga membeli ketenangan untuk dirimu sendiri.') },
      { id: 'kabar', title: 'Kabar yang jujur tanpa tanggal baru', body:
        p('Kesalahan kedua sering lahir beberapa menit setelah yang pertama. Karena tidak enak hati, kamu menulis, “Maaf, mundur ke besok ya.” Besok adalah tanggal yang sama rapuhnya dengan hari ini. Kamu belum tahu besar perbaikannya, dan belum tahu berapa lama peninjauan berikutnya.') +
        quote('“Aplikasinya belum lolos pemeriksaan toko, jadi hari ini belum bisa dipasang pasien. Antrean berjalan manual seperti biasa dulu. Siang ini sebelum jam satu kukabari apa yang harus diperbaiki. Tanggal barunya kita umumkan setelah benar-benar disetujui.”') +
        p('Kabar itu memuat apa yang terjadi, apa yang dilakukan sekarang, dan kapan kabar berikutnya datang. Tanggal rilis sengaja dibiarkan kosong dengan alasan yang bisa dimengerti siapa pun.') },
      { id: 'pilihan', title: 'Jalan keluar yang mungkin tersedia', body:
        p('Setelah orang-orang tenang, baru lihat pilihannya. Kalau aplikasimu sudah pernah terbit, versi lamanya biasanya masih bisa diunduh, sehingga yang tertunda hanya pembaruannya. Kalau temuannya menyangkut teks atau tangkapan layar di halaman toko, perbaikannya bisa jadi tidak memerlukan versi baru. Toko tertentu juga menyediakan jalur permintaan percepatan untuk keadaan mendesak. Jangan jadikan jalur itu bagian dari rencana, karena mereka berhak menolaknya.',
          'Klinik tadi mungkin juga punya jalan lain: halaman web sederhana untuk mengambil nomor selama seminggu. Kurang bagus, tetapi pasien tetap terlayani.') },
      { id: 'batas', title: 'Kapan ini tidak perlu jadi drama', body:
        p('Banyak penolakan sebetulnya tidak berakibat apa-apa. Aplikasi pribadi, proyek belajar, atau pembaruan kecil yang tidak ditunggu siapa pun cukup diperbaiki dan dikirim lagi. Tidak perlu ada pengumuman, apalagi rapat.',
          'Beratnya penolakan ditentukan oleh berapa banyak orang yang sudah menyusun harinya berdasarkan tanggalmu. Jadi sebelum rilis berikutnya, hitunglah mereka. Kalau jawabannya nol, santai saja. Kalau ada yang akan mencetak sesuatu, minta mereka menunggu satu kata dari toko lebih dulu.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w10-02-udah-bisa-diunduh',
    title: '“Udah Bisa Diunduh?” dan Kamu Belum Berani Menjawab',
    excerpt: 'Email penolakan baru terbaca, lalu rekan menanyakan tautan unduhan. Kenali jeda berbahaya itu dan isi sepuluh menit pertamanya dengan urutan yang benar.',
    tags: ['Rilis aplikasi', 'Komunikasi'],
    lead: 'Kamu mengetik “bentar”, menghapusnya, mengetik “lagi dicek”, lalu menghapusnya juga. Di seberang sana, seseorang sedang menunggu tautan untuk ditempel di poster.',
    sections: [
      { id: 'jeda', title: 'Jeda antara membaca dan mengaku', body:
        p('Panitia pentas seni sekolah memesan aplikasi tiket kepadamu. Penjualan dibuka pagi ini. Lima menit lalu kamu tahu bahwa toko aplikasi menolak versinya, dan sekarang ketua panitia mengirim pesan.') +
        chat('Pukul 06.15', 'Balasan terakhir terdengar aman. Panitia membacanya sebagai “sebentar lagi bisa”.',
          { who: 'Panitia', text: 'Pagi! Udah bisa diunduh? Posternya mau kucetak.' },
          { who: 'Kamu', text: 'Lagi proses ya', me: true },
          { who: 'Panitia', text: 'Oke, aku cetak sekarang biar keburu.' }) +
        p('Tidak ada kebohongan di balasanmu. Tetap saja, sekarang ada seratus poster yang akan salah, dan kerugian itu lahir dari dua kata yang kamu pilih karena belum siap mengatakan “ditolak”.') },
      { id: 'terjadi', title: 'Kenapa lidah mendadak kelu', body:
        p('Pada menit-menit ini kamu memegang informasi yang tidak dimiliki orang lain. Kamu ingin menyertakan solusi saat menyampaikannya, supaya terdengar bertanggung jawab. Masalahnya, solusi belum ada. Jadi kamu menunda kabar buruk sampai ia bisa ditemani kabar baik.',
          'Niatnya baik, hitungannya keliru. Bagi panitia, nilai kabar itu turun setiap menit. Pukul 06.15 ia bisa membatalkan cetakan dengan satu telepon. Pukul 07.00 posternya sudah jadi. Pukul 08.00 poster itu sudah menempel di gerbang.',
          'Kabar buruk yang belum lengkap pada pukul 06.15 lebih berguna daripada penjelasan sempurna pada pukul 09.00.') },
      { id: 'tanda', title: 'Tanda kamu sedang mengulur', body:
        ul('Kamu membuka dan menutup email yang sama tanpa membaca lebih jauh.',
          'Kamu memakai kata yang tidak bisa diperiksa: “proses”, “sebentar”, “hampir”.',
          'Kamu menghitung apakah perbaikan bisa selesai sebelum ada yang sadar.',
          'Kamu mengabari orang yang paling pengertian, dan melewatkan orang yang paling terdampak.') +
        p('Tanda ketiga paling licik karena terlihat seperti kerja keras. Kamu merasa sedang menyelamatkan keadaan, padahal sedang berjudi memakai waktu orang lain. Perbaikannya mungkin cepat. Peninjauan ulangnya di luar kendalimu.') +
        p('Satu pertanyaan bisa memecah keadaan ini: kalau panitia melihat layarku sekarang, apakah ia akan tetap mencetak? Kalau jawabannya tidak, balasanmu yang tadi belum selesai. Kamu masih menyimpan keterangan yang akan mengubah tindakannya.',
          'Ada juga godaan untuk menunggu sampai kamu paham penyebabnya. Pisahkan saja keduanya. Fakta bahwa tiket belum bisa dijual lewat HP pagi ini sudah pasti sejak kamu membaca baris pertama. Penyebabnya boleh menyusul.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        table(['Menit', 'Yang dilakukan', 'Yang ditahan'],
          ['0–1', 'Balas satu kalimat: “Jangan dicetak dulu, belum lolos.”', 'Penjelasan panjang'],
          ['1–4', 'Cari pengumuman yang terjadwal, matikan', 'Membuka kode'],
          ['4–6', 'Tulis siapa lagi yang memegang tanggal ini', 'Menyalahkan siapa pun'],
          ['6–9', 'Kabari mereka dengan isi yang sama', 'Menyebut tanggal baru'],
          ['9–10', 'Pasang pengingat untuk kabar berikutnya', 'Membalas peninjau']) +
        p('Perhatikan menit pertama. Isinya instruksi yang bisa langsung dikerjakan penerima, yaitu berhenti mencetak. Alasannya menyusul. Orang yang sedang memegang mesin cetak lebih tertolong oleh kata kerja daripada oleh latar belakang.',
          'Menit pertama sampai keempat juga sering memunculkan kejutan: unggahan media sosial yang dijadwalkan semalam, pesan siaran ke orang tua murid, atau spanduk digital di situs sekolah. Semua itu akan berjalan sendiri kalau tidak ada yang menghentikannya.') },
      { id: 'kalimat', title: 'Kalimat yang bisa kamu kirim', body:
        p('Kalau pikiranmu masih buntu, pakai kerangka ini dan ganti isinya:') +
        quote('“Tolong tahan cetakannya dulu. Aplikasinya belum disetujui toko, jadi tiket belum bisa dibeli lewat HP hari ini. Aku sedang baca alasannya, jam sebelas kukabari lagi. Kalau mau tetap buka penjualan pagi ini, pakai daftar manual dulu.”') +
        p('Kalimat terakhir memberi panitia pilihan. Mereka boleh membuka meja penjualan, boleh juga menunda. Keputusan itu milik mereka, dan mereka baru bisa mengambilnya setelah tahu keadaannya.',
          'Satu hal lagi: jangan menulis bahwa peninjaunya salah. Kamu belum memeriksa. Kalau nanti terbukti ada menu yang memang tersembunyi, kalimat itu akan kembali kepadamu.') +
        p('Kalau ia menelepon dan nadanya tinggi, dengarkan dulu sampai selesai. Ia sedang menghitung ulang paginya. Tanyakan satu hal, “Apa yang paling mendesak di sana?”, lalu bantu yang itu. Sering kali jawabannya sederhana, seperti siapa yang harus berdiri di gerbang dan apa yang harus dikatakannya.') },
      { id: 'kecuali', title: 'Saat boleh diam sebentar', body:
        p('Kalau tidak ada yang bertanya dan tidak ada yang bergantung pada hari ini, kamu boleh menghabiskan teh dulu. Penolakan untuk versi yang rilisnya bebas tidak membutuhkan siaran pagi.',
          'Ukurannya mudah: adakah orang yang dalam satu jam ke depan akan melakukan sesuatu berdasarkan anggapan bahwa aplikasimu sudah terbit? Kalau ada, ia berhak mendapat kabar sebelum kamu selesai merasa kecewa. Rasa kecewamu juga layak diurus, dan ia bisa menunggu sampai menit kesebelas.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w10-03-tanggal-yang-kamu-pinjam',
    title: 'Tanggal Rilis Itu Kamu Pinjam dari Orang yang Memutuskan',
    excerpt: 'Tanggal kirim ada di tanganmu, tanggal diterima ada di tangan peninjau. Bedakan keduanya sebelum menyebut angka kepada orang yang akan bergantung padanya.',
    tags: ['Perencanaan', 'Rilis aplikasi'],
    lead: '“Terbit tanggal dua belas” terdengar seperti satu janji. Di dalamnya ada dua peristiwa, dan salah satunya tidak pernah menjadi milikmu untuk dijanjikan.',
    sections: [
      { id: 'prinsip', title: 'Siapa pemilik tanggal ini?', body:
        p('Setiap tanggal dalam rencana punya pemilik, yaitu orang yang keputusannya membuat tanggal itu terjadi. Kamu pemilik tanggal “aplikasi dikirim ke toko”. Kalau perlu, kamu bisa lembur, memotong fitur, atau mengirim lebih awal. Semua tuasnya ada di mejamu.',
          'Tanggal “aplikasi diterima” dimiliki tim peninjau. Kamu bisa memperbesar peluangnya dengan kiriman yang rapi. Kamu tidak bisa memutuskannya. Prinsipnya: ' + b('janjikan peristiwa yang kamu miliki, perkirakan peristiwa yang dimiliki orang lain.')) +
        vs('Kalimat yang sama, pemilik yang dibedakan', 'Terdengar pasti', 'Bisa ditepati',
          ['Terbit tanggal 12', 'Kukirim tanggal 5, terbit setelah disetujui'],
          ['Minggu depan pasti ada', 'Minggu depan kukabari statusnya'],
          ['Tinggal tunggu lolos', 'Masih mungkin diminta perbaikan'],
          ['Undang tamunya sekarang', 'Undang setelah ada persetujuan']) },
      { id: 'kenapa', title: 'Kenapa keduanya mudah menyatu', body:
        p('Pertama, bahasa kita mendukung penyatuan itu. Kata “rilis” dipakai untuk menekan tombol kirim dan juga untuk hari ketika orang bisa mengunduh. Dua orang bisa mengangguk pada kata yang sama sambil membayangkan peristiwa berbeda.',
          'Kedua, pengalaman lancar menutupi perbedaannya. Kalau tiga kiriman terakhir diterima tanpa pertanyaan, jaraknya terasa tidak ada. Ketergantungannya tetap ada, hanya belum pernah menagih.',
          'Ketiga, pendengar lebih suka angka. Pemilik bioskop yang ingin membuka pemesanan kursi lewat aplikasi akan bertanya “tanggal berapa”, dan menjawab “tergantung” terasa seperti tidak siap. Maka kamu memberi angka, dan angka itu mulai hidup sendiri di undangan, kontrak iklan, dan jadwal petugas.') },
      { id: 'rentang', title: 'Bicara dengan rentang', body:
        p('Jalan tengah antara angka palsu dan jawaban kosong adalah rentang yang disertai penjelasan. Untuk aplikasi bioskop tadi, gambarnya bisa seperti ini:') +
        range('Dari kirim sampai bisa diunduh', 'Semua angka hanya contoh untuk melihat bentuknya. Lama peninjauan nyata berbeda di tiap kiriman.', 'hari', 14,
          { name: 'Diterima langsung', from: 1, to: 4, note: 'tanpa pertanyaan' },
          { name: 'Satu putaran perbaikan', from: 4, to: 9, note: 'ada temuan kecil' },
          { name: 'Perlu ubah rancangan', from: 9, to: 14, note: 'temuan besar' }) +
        p('Rentang seperti ini mengubah percakapan. Pemilik bioskop kini bisa memilih risikonya sendiri. Acara kecil di lobi mungkin cukup aman dengan perkiraan tengah. Malam pembukaan dengan tamu undangan sebaiknya menunggu sampai statusnya benar-benar diterima.') +
        p('Sampaikan juga apa yang membuat perkiraan bergeser dari baris pertama ke baris kedua. Untuk bioskop, mungkin karena ada pembayaran baru yang belum pernah ditinjau. Orang lebih mudah menerima rentang yang lebar kalau tahu asalnya, dan mereka bisa membantu menyempitkannya, misalnya dengan menunda fitur yang paling berisiko ke versi berikutnya.') },
      { id: 'domain', title: 'Contoh di luar aplikasi', body:
        p('Orang yang mengadakan pernikahan di luar gedung mengenal pola ini. Ia memiliki tanggal pesan tenda, tetapi hujan tidak ikut rapat. Panitia yang bijak menjanjikan jam akad, lalu menyiapkan tempat berteduh.',
          'Mahasiswa yang menunggu sidang juga begitu. Tanggal menyerahkan naskah miliknya sendiri. Tanggal lulus milik para penguji. Orang tua yang sudah memesan hotel dari luar kota sebelum sidang selesai sedang meminjam tanggal yang belum diberikan siapa pun.',
          'Restoran baru mengalaminya dengan izin usaha, pedagang mengalaminya dengan barang yang tertahan di pelabuhan. Dalam semua contoh itu, yang bermasalah jarang keputusannya. Yang bermasalah adalah orang ketiga yang bertindak sebelum keputusan keluar.') +
        p('Perhatikan juga siapa yang menanggung akibatnya. Mahasiswa hanya perlu sidang ulang. Orang tuanya kehilangan uang hotel. Pemilik tanggal hampir tidak pernah merasakan kerugian dari tanggal yang meleset, jadi jangan berharap ia ikut cemas. Tugas menjaga orang ketiga ada pada orang yang menyampaikan tanggalnya, yaitu kamu.') },
      { id: 'retak', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Pemilik tanggal bisa berpindah. Begitu versimu diterima, tanggal terbit umumnya bisa kembali ke tanganmu, sebab toko aplikasi besar menyediakan pilihan untuk menahan versi yang sudah disetujui dan menerbitkannya belakangan. Inilah cara paling aman mendapatkan tanggal pasti: minta keputusan jauh sebelum hari acara, lalu simpan hasilnya.',
          'Prinsip ini juga jangan dipakai sebagai tameng. “Itu urusan toko” tidak menjelaskan kenapa kamu mengirim tiga hari sebelum acara. Tanggal kirim tetap milikmu, begitu pula kelengkapan kirimannya. Kalau penolakan terjadi karena akun contoh tidak bisa dipakai masuk, bagian itu ada di mejamu.') },
      { id: 'pakai', title: 'Satu pertanyaan sebelum menyebut angka', body:
        p('Setiap kali hendak menyebut tanggal, tanyakan: siapa yang bisa berkata “belum” setelah aku selesai? Kalau ada nama atau lembaga yang muncul, sebutkan dalam kalimat yang sama.') +
        quote('“Aku kirim tanggal lima. Setelah itu toko yang memutuskan. Kalau acaramu tidak bisa digeser, kita kirim lebih awal lagi, bagaimana?”') +
        p('Kalimat penutupnya mengembalikan pembicaraan ke bagian yang bisa kamu atur. Orang tetap mendapat rencana, dan kamu tidak perlu meminta maaf untuk keputusan yang tidak pernah kamu buat.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w10-04-ditolak-tanda-aplikasi-jelek',
    title: 'Mitos: Aplikasi yang Ditolak Pasti Aplikasi yang Jelek',
    excerpt: 'Email penolakan terasa seperti rapor untuk kerja berbulan-bulan. Isinya biasanya jauh lebih sempit, dan membacanya sebagai daftar kerja mengubah langkahmu.',
    tags: ['App Store', 'Pola pikir'],
    lead: 'Empat bulan kerja, satu kata “ditolak”, dan tiba-tiba kamu meragukan semuanya, termasuk bagian yang sama sekali tidak disebut di email itu.',
    sections: [
      { id: 'terasa', title: 'Kenapa rasanya seperti vonis', body:
        p('Kata “ditolak” sudah lama kita kenal dari tempat lain. Lamaran kerja ditolak, naskah ditolak, pengajuan pinjaman ditolak. Dalam semua peristiwa itu ada pesaing atau penilaian menyeluruh, jadi wajar kalau tubuhmu bereaksi seperti baru dinilai secara utuh.',
          'Waktunya juga tidak menolong. Aplikasi dikirim saat kamu paling lelah dan paling berharap. Kamu membayangkan ucapan selamat, lalu mendapat daftar kekurangan. Jarak antara bayangan dan kenyataan itulah yang terasa sebagai penghinaan, walaupun kalimat di emailnya datar.',
          'Mitos ini punya sebutir kebenaran: ada sesuatu yang memang perlu dibenahi. Kesalahannya terletak pada ukuran. Satu temuan melebar menjadi pendapat tentang seluruh karyamu.') },
      { id: 'isi', title: 'Apa yang sebenarnya diperiksa', body:
        p('Ambil contoh aplikasi kamus bahasa daerah. Penyusunnya mengumpulkan ribuan kata dan merekam pelafalannya. Penolakannya berbunyi kira-kira seperti ini:') +
        anatomy('Satu temuan, dibaca per bagian', 'Contoh rekaan yang disederhanakan. Email asli bisa lebih panjang dan merujuk pasal tertentu.',
          ['Saat kami mengetuk Masuk,', 'Tempat kejadian: satu tombol di satu layar.'],
          ['muncul pesan galat dan kami tidak bisa melanjutkan.', 'Yang mereka lihat. Tidak ada pendapat tentang kualitas kamusnya.'],
          ['Mohon perbaiki lalu kirim kembali.', 'Yang diminta. Pintunya masih terbuka.']) +
        p('Tidak ada kalimat yang menilai ribuan kata tadi. Peninjau bahkan belum sampai ke sana, karena tertahan di layar masuk. Peninjauan toko memeriksa hal seperti: apakah aplikasinya berjalan, apakah isinya sesuai dengan keterangan, apakah data orang diperlakukan sesuai aturan. Pertanyaan apakah idemu berharga lebih banyak dijawab oleh pemakainya.') +
        p('Coba balik keadaannya. Kalau versi itu diterima, apakah artinya kamusmu bagus? Belum tentu juga. Ia hanya berarti tidak ada hal yang menghalanginya terbit. Banyak aplikasi yang lolos tanpa pertanyaan lalu tidak dipakai siapa pun. Kalau penerimaan tidak pernah kamu anggap sebagai piala, penolakan pun tidak perlu dianggap sebagai aib.') },
      { id: 'biaya', title: 'Yang hilang kalau kamu percaya mitos ini', body:
        ul(b('Kamu memperbaiki hal yang salah.') + ' Karena merasa semuanya jelek, kamu merombak tampilan selama dua minggu. Tombol Masuk tetap rusak.',
          b('Kamu menyembunyikan kabarnya.') + ' Orang yang malu akan berkata “ada sedikit kendala”, dan rekanmu kehilangan kesempatan membantu.',
          b('Kamu berhenti.') + ' Aplikasi yang tinggal satu perbaikan lagi ditinggalkan di folder yang tidak pernah dibuka.',
          b('Kamu melawan.') + ' Kalau karya dan harga diri menjadi satu, setiap temuan terdengar sebagai serangan yang wajib dibalas.') +
        p('Akibat ketiga paling sunyi. Tidak ada yang tahu berapa banyak karya baik yang berhenti di sana, sebab pembuatnya jarang bercerita.') },
      { id: 'ganti', title: 'Baca sebagai daftar kerja', body:
        p('Penggantinya cukup satu kebiasaan: ubah setiap temuan menjadi kalimat yang diawali kata kerja. “Login gagal” menjadi “uji masuk dengan akun baru, lalu perbaiki galatnya”. Setelah semua temuan berubah bentuk, hitung jumlahnya. Dua atau tiga butir kerja terasa jauh lebih ringan daripada satu kata “ditolak”.') +
        table(['Bunyi di kepalamu', 'Bunyi yang bisa dikerjakan'],
          ['Aplikasiku payah', 'Tombol Masuk gagal di perangkat mereka'],
          ['Mereka tidak suka ideku', 'Keterangan toko menjanjikan fitur yang belum ada'],
          ['Aku tidak becus', 'Alasan meminta kontak belum ditulis']) +
        p('Kalau pagi ini kamu belum sanggup melakukannya, tunda. Kabari orang yang menunggu, makan dulu, baru buka lagi. Emailnya tidak akan berubah, dan kamu akan membacanya dengan kepala yang lebih lapang.') +
        p('Kalau ada anggota tim yang sedang terpukul, bantu ia dengan pertanyaan yang sama sempitnya. “Berapa temuannya?” lebih menolong daripada “Sabar ya, aplikasimu bagus kok.” Hiburan yang umum masih membicarakan nilai keseluruhan karyanya. Pertanyaan tentang jumlah memindahkan pembicaraan ke sesuatu yang bisa diselesaikan sebelum sore.') },
      { id: 'benar', title: 'Kapan penolakan memang menyentuh inti', body:
        p('Ada penolakan yang lebih dalam dari sekadar tombol rusak. Pedoman toko bisa mempersoalkan aplikasi yang manfaatnya terlalu tipis, terlalu mirip dengan aplikasi lain, atau hanya membungkus sebuah situs web. Kalau temuanmu termasuk jenis ini, memindahkan satu menu tidak cukup. Kamu perlu bertanya apa yang bisa dilakukan orang di aplikasimu dan tidak bisa mereka lakukan di tempat lain.',
          'Penolakan berulang dengan temuan yang sama juga layak dibaca sebagai pola. Mungkin cara kerjamu melewatkan satu pemeriksaan, misalnya tidak pernah mencoba dengan akun kosong.',
          'Bahkan pada kasus berat itu, yang dinilai tetap versi ini, pada hari ini. Kamu masih boleh mengirim yang berikutnya. Simpan email pertamamu. Setahun lagi, kemungkinan besar kamu akan heran betapa pendeknya daftar yang dulu membuatmu tidak nafsu makan.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w10-05-jam-pertama-setelah-ditolak',
    title: 'Mengisi Jam Pertama Setelah Aplikasimu Ditolak',
    excerpt: 'Empat langkah berurutan untuk satu jam pertama: kabari yang bergantung, hentikan pengumuman, simpan emailnya, lalu baca utuh. Lengkap dengan contoh dan templat.',
    tags: ['Rilis aplikasi', 'Kebiasaan kerja'],
    lead: 'Jam pertama jarang menentukan kapan aplikasimu diterima. Jam itu menentukan berapa banyak orang yang ikut kerepotan karenanya.',
    sections: [
      { id: 'contoh', title: 'Keadaan yang kita pakai', body:
        p('Sebuah yayasan mengadakan lari amal. Peserta mendaftar dan melihat rute lewat aplikasi buatanmu. Pendaftaran dibuka hari ini pukul sepuluh. Pukul 07.05 kamu menerima penolakan dari toko aplikasi. Kamu punya waktu kurang dari tiga jam dan satu jam pertama akan kita isi bersama.') +
        fig('Urutan satu jam', 'Panah hanya bergerak ke kanan. Membaca detail sengaja diletakkan paling akhir.',
          row(node('Kabari', '10 menit'), arr(), node('Hentikan', '15 menit'), arr(), node('Simpan', '5 menit'), arr(), node('Baca utuh', '30 menit', true)),
          loop('Ada orang baru yang terdampak? Kembali ke langkah pertama sebentar.')) },
      { id: 'kabari', title: 'Langkah 1: kabari yang bergantung', body:
        p('Mulai dengan mendaftar nama, dalam satu menit, tanpa membuka email lagi. Pertanyaannya: siapa yang akan bertindak hari ini karena percaya aplikasinya terbit? Untuk lari amal, hasilnya mungkin ketua panitia, pengelola media sosial, dan perusahaan yang menyumbang kaus.',
          'Kirim pesan pendek yang sama kepada semuanya:') +
        quote('“Pendaftaran lewat aplikasi belum bisa dibuka hari ini. Versi kita dikembalikan toko untuk diperbaiki. Sebabnya kukabari siang ini, sebelum jam 12. Sementara itu tolong jangan umumkan apa pun dulu.”') +
        p('Tahan godaan untuk menjelaskan teknisnya. Pada pukul 07.10 kamu memang belum tahu cukup banyak, dan tebakanmu akan diteruskan orang sebagai kenyataan.') +
        p('Kirim lewat jalur yang paling cepat dibaca, walaupun kurang resmi. Pesan pribadi atau telepon lebih baik daripada email yang baru dibuka siang. Lalu tunggu tanda bahwa pesannya sampai. Kalau penyumbang kaus belum membaca dalam lima menit, telepon. Kabar yang terkirim dan kabar yang diterima adalah dua hal berbeda, terutama pada pukul tujuh pagi.') },
      { id: 'hentikan', title: 'Langkah 2: matikan yang berjalan sendiri', body:
        p('Pengumuman terjadwal tidak membaca pesan grup. Ia akan terbit tepat pukul sepuluh walaupun semua orang sudah tahu keadaannya. Telusuri satu per satu tempatnya:') +
        table(['Tempat', 'Tindakan'],
          ['Unggahan media sosial', 'Ubah jadi draf, jangan dihapus'],
          ['Email atau pesan siaran', 'Batalkan jadwalnya'],
          ['Tombol unduh di situs', 'Ganti dengan “segera dibuka”'],
          ['Iklan berbayar', 'Jeda sebelum mulai menagih'],
          ['Kode QR di spanduk', 'Arahkan tautannya ke halaman pemberitahuan']) +
        p('Baris terakhir hanya mungkin kalau kode QR-nya menuju alamat milikmu sendiri, bukan langsung ke halaman toko. Kalau telanjur langsung, catat ini untuk cetakan berikutnya.') },
      { id: 'simpan', title: 'Langkah 3: simpan, jangan balas', body:
        p('Teruskan atau salin isi email ke catatan pekerjaan tim, lengkap dengan tangkapan layar yang dilampirkan peninjau dan nomor versi yang dikirim. Cek juga halaman pengelola aplikasinya, sebab rincian kadang lebih lengkap di sana daripada di email pemberitahuan.',
          'Lalu tutup kotak balasan. Pada menit ke-30 kamu belum memeriksa apa pun, sehingga semua yang kamu tulis akan berisi pembelaan. Balasan yang baik butuh bukti, dan bukti butuh waktu.') +
        p('Kalau ada rekan yang ikut memegang akun pengelola, beri tahu bahwa balasan akan ditulis satu orang. Dua orang yang sama-sama panik bisa mengirim dua jawaban yang bertentangan, dan peninjau harus menebak mana yang berlaku. Cukup tulis di grup: “Balasan ke toko kupegang, jangan ada yang menjawab dulu.”') },
      { id: 'baca', title: 'Langkah 4: baca dari awal sampai akhir', body:
        p('Sekarang tidak ada lagi yang mengejarmu, setidaknya sampai pukul dua belas. Baca emailnya sekali penuh tanpa berhenti. Setelah itu tulis tiga baris:') +
        ol('Berapa temuan yang disebut, dengan kata-kata mereka.',
          'Mana yang bisa kamu coba ulangi hari ini.',
          'Apa yang akan kamu sampaikan pada kabar siang.') +
        p('Untuk lari amal, hasilnya bisa begini: “Satu temuan. Peta rute kosong saat izin lokasi ditolak. Bisa kucoba pagi ini. Kabar siang: ada satu perbaikan, tanggal menunggu persetujuan toko.” Tiga baris itu sudah cukup sebagai hasil satu jam. Pembedahan lebih teliti dan jawaban untuk peninjau dikerjakan setelahnya.') },
      { id: 'templat', title: 'Simpan sebagai kartu darurat', body:
        checks('Satu jam pertama',
          'Nama orang yang bergantung pada tanggal ini sudah kutulis',
          'Semuanya menerima pesan yang sama',
          'Jam kabar berikutnya sudah disebut dan ada pengingatnya',
          'Tidak ada pengumuman terjadwal yang masih hidup',
          'Email, lampiran, dan nomor versi tersimpan di satu tempat',
          'Kotak balasan ke peninjau masih kosong',
          'Jumlah temuan sudah kutahu') +
        p('Isi daftar nama dan tempat pengumuman sebelum mengirim aplikasi, saat pikiranmu tenang. Dengan begitu dua langkah pertama tinggal dijalankan.',
          'Urutan ini boleh dilonggarkan kalau tidak ada yang menunggu. Untuk pembaruan kecil tanpa pengumuman, langsung saja ke langkah tiga dan empat. Yang jangan pernah dibalik adalah membalas peninjau sebelum mengabari orang di sekitarmu. Peninjau tidak sedang berdiri di garis start. Peserta lari mungkin iya.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w10-06-kabar-buruk-di-hari-yang-salah',
    title: 'Kabar Buruk di Hari yang Salah: Apa Gerakan Pertamamu?',
    excerpt: 'Reaksi pertamamu terhadap penolakan menyimpan banyak petunjuk. Telusuri dengan lima pertanyaan, lalu pilih satu hal kecil untuk disiapkan sebelum yang berikutnya.',
    tags: ['Refleksi', 'Kebiasaan kerja'],
    lead: 'Ingat satu penolakan yang datang pada waktu terburuk. Lupakan dulu isinya. Yang ingin kita lihat adalah apa yang dilakukan tanganmu pada lima menit pertama.',
    sections: [
      { id: 'pilih', title: 'Pilih satu kejadian', body:
        p('Kalau aplikasimu pernah dikembalikan toko, pakai kejadian itu. Kalau belum, penolakan lain sama bergunanya: proposal acara yang dibatalkan pagi hari, pengajuan kartu kredit usaha yang gagal saat stok harus dibayar, atau desain undangan yang ditolak keluarga setelah masuk percetakan.',
          'Ambil kertas dan tulis tiga keterangan: kamu sedang di mana, siapa yang sedang menunggumu, dan jam berapa. Detail kecil seperti ini memanggil ingatan yang lebih jujur daripada pertanyaan “bagaimana perasaanmu”.') },
      { id: 'gerak', title: 'Pertanyaan 1: apa yang kamu sentuh lebih dulu?', body:
        p('Sebelum pikiranmu rapi, tanganmu sudah memilih. Cocokkan dengan peta berikut.') +
        quad('Ke mana kamu bergerak', 'Tidak ada kotak yang memalukan. Kotak yang disorot biasanya paling menolong orang lain.',
          ['Ke dalam', 'Ke orang lain'], ['Langsung bertindak', 'Menahan diri'],
          [['Memperbaiki', 'Membuka laptop, mengejar solusi'], ['Mengabari', 'Memberi tahu yang menunggu'], ['Membeku', 'Membaca ulang berkali-kali'], ['Menutupi', 'Bilang “lagi proses”']], 1) +
        p('Memperbaiki terasa produktif, tetapi orang yang menunggu tetap tidak tahu apa-apa. Membeku sering berarti kamu butuh jeda sebelum bisa berpikir. Menutupi biasanya menandakan bahwa kabar buruk terasa berbahaya untuk disampaikan, dan itu layak ditelusuri: berbahaya karena siapa?') },
      { id: 'siapa', title: 'Pertanyaan 2 dan 3: siapa yang tahu, dan kapan?', body:
        p(b('Siapa orang pertama yang kamu kabari?') + ' Kalau ia sahabat atau pasangan, kamu sedang mencari sandaran. Itu manusiawi. Periksa saja apakah setelahnya kamu juga mengabari orang yang jadwalnya ikut runtuh. Kalau yang pertama adalah atasan, mungkin kamu lebih takut dinilai daripada takut merugikan orang.') +
        p(b('Berapa lama jarak antara kamu tahu dan mereka tahu?') + ' Tulis angkanya, perkiraan saja. Lalu bayangkan apa yang sempat mereka kerjakan dalam jarak itu. Pemilik warung mungkin sudah belanja bahan, pembicara mungkin sudah naik kereta. Kerugian yang lahir di celah ini sepenuhnya berada dalam jangkauanmu, sedangkan penolakannya tidak.') +
        p('Tambahkan satu pertanyaan kecil: apa kata-kata persis yang kamu pakai? Kalau kamu masih ingat “ada sedikit kendala” atau “lagi dicek”, coba tulis ulang sekarang dengan kejadian yang sebenarnya. Bandingkan panjangnya. Biasanya versi jujur hanya beda beberapa kata, dan ketakutan yang dulu terasa besar ternyata muat dalam satu kalimat pendek.') },
      { id: 'makna', title: 'Pertanyaan 4: apa arti penolakan itu bagimu?', body:
        p('Lengkapi kalimat ini dengan jawaban pertama yang muncul: “Waktu itu ditolak, artinya aku …”') +
        table(['Kalau jawabanmu mirip…', 'Kemungkinan yang bisa kamu periksa'],
          ['“…tidak cukup bagus”', 'Kamu menilai dirimu dari satu keputusan orang'],
          ['“…dicurangi”', 'Kamu belum memisahkan isi temuan dari rasa kesal'],
          ['“…kurang satu dokumen”', 'Kamu membacanya sebagai pekerjaan'],
          ['“…salah pilih hari”', 'Masalah utamanya ada pada jadwal']) +
        p('Sekarang bandingkan dengan isi penolakannya. Baca lagi kalau masih kamu simpan. Banyak orang menemukan bahwa ingatannya jauh lebih kejam daripada kalimat aslinya. Ada juga yang menemukan sebaliknya: catatannya memang berat, dan dulu ia terlalu cepat mengabaikannya. Kedua temuan itu berguna.') +
        p('Kalau tidak ada baris yang mirip dengan jawabanmu, tulis versimu sendiri dan tanyakan dari mana kalimat itu berasal. Kadang ia lebih tua daripada kejadiannya. Ia sudah ada sejak nilai ujian, sejak lamaran pertama, atau sejak komentar seseorang yang dulu kamu hormati. Penolakan hari itu hanya membunyikannya lagi. Mengetahui asalnya tidak langsung menghapusnya, tetapi membuatmu lebih mudah berkata, “Ini suara lama, sekarang kita lihat temuannya.”') },
      { id: 'hari', title: 'Pertanyaan 5: siapa yang membuat harinya salah?', body:
        p('Penolakan yang datang pada Selasa biasa mungkin sudah kamu lupakan. Yang satu ini menempel karena harinya. Jadi tanyakan: siapa yang meletakkan keputusan orang lain sedekat itu dengan hari pentingmu?',
          'Kalau jawabannya kamu sendiri, itu kabar baik, karena bisa kamu ubah. Mungkin kamu mengirim terlalu mepet, atau menyebut tanggal sebelum ada kepastian. Kalau jawabannya orang lain, misalnya klien yang menetapkan acara tanpa bertanya, kamu punya bahan percakapan untuk proyek berikutnya. Kalau benar-benar tidak ada yang bisa mengaturnya, terimalah bagian itu sebagai nasib buruk dan jangan memaksakan pelajaran darinya.') },
      { id: 'langkah', title: 'Satu langkah, dikerjakan hari ini', body:
        p('Pilih satu yang paling dekat dengan jawabanmu:') +
        ul('Kamu cenderung menutupi atau membeku: tulis sekarang satu pesan kabar buruk yang siap pakai, dengan titik-titik untuk isinya.',
          'Kamu cenderung langsung memperbaiki: tulis daftar orang yang harus dikabari untuk rilis berikutnya dan tempel di samping layar.',
          'Kamu menilai diri terlalu keras: simpan satu email penolakan lama bersama hasil akhirnya, supaya kamu punya bukti bahwa ceritanya tidak berhenti di sana.',
          'Harinya terlalu mepet: geser satu tanggal kirim yang sedang kamu rencanakan menjadi lebih awal.') +
        p('Cukup satu. Kamu tidak sedang berlatih kebal terhadap kabar buruk. Kamu hanya ingin tanganmu sudah tahu harus ke mana sebelum hatimu selesai menerima.') },
    ],
  },
];
