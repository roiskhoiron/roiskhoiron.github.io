import { p, ul, ol, b, h3, table, fig, node, arr, row, pair, story, vs, checks, chat, range, receipt, halve, quote, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w12-25-memilih-satu-angka-dan-satu-masukan',
    title: 'Memilih Satu Angka dan Satu Masukan',
    excerpt: 'Setelah rilis, semuanya terasa penting sekaligus. Cara memilih satu angka untuk dilihat dan satu masukan untuk dikerjakan, termasuk harga yang ikut dibayar.',
    tags: ['Prioritas', 'Metrik'],
    lead: 'Dasbormu punya dua puluh grafik. Kotak masukmu berisi belasan saran. Kalau semuanya kamu layani sedikit-sedikit, di akhir pekan tidak ada satu pun yang benar-benar selesai.',
    sections: [
      { id: 'kertas', title: 'Dua baris di selembar kertas', body:
        p('Kamu baru merilis aplikasi perpustakaan kota. Warga bisa mencari buku, memesan, lalu mengambilnya di meja depan. Pesan berdatangan: minta mode gelap, minta buku audio, minta pengingat pengembalian, minta huruf lebih besar. Seorang rekan sudah mengerjakan halaman rekomendasi buku separuh jalan.',
          'Coba tulis dua baris saja. Satu angka: berapa orang yang meminjam lagi dalam tiga puluh hari. Satu masukan: “Saya cari Laskar Pelangi tidak ketemu, ternyata harus diketik lengkap dengan nama pengarangnya.”',
          'Dua baris itu akan membuat banyak hal lain menunggu. Di situlah gunanya.') },
      { id: 'angka', title: 'Angka yang layak dipilih', body:
        p('Angka yang baik menempel pada alasan aplikasi itu dibuat. Perpustakaan ingin orang membaca, jadi peminjaman kedua lebih dekat dengan tujuan daripada jumlah pendaftar. Ia juga harus bisa bergerak karena ulahmu. Jumlah penduduk kota jelas penting, tetapi tidak akan berubah karena kolom pencarianmu.',
          'Beri angka itu tiga keterangan supaya artinya tidak bergeser di tengah jalan.') +
        table(['Keterangan', 'Contoh'],
          ['Siapa yang dihitung', 'Orang yang meminjam pertama kali bulan ini'],
          ['Apa yang dihitung', 'Peminjaman kedua, sampai buku diambil'],
          ['Batas waktunya', 'Tiga puluh hari sejak peminjaman pertama']) +
        p('Tetapkan juga kapan kamu melihatnya, misalnya sekali sehari pukul sembilan. Untuk angka dengan batas tiga puluh hari, seminggu sekali pun sudah cukup. Laporan kerusakan punya jalurnya sendiri dan tidak ikut aturan ini.') },
      { id: 'masukan', title: 'Masukan yang layak dipilih', body:
        p('Mode gelap mungkin diminta lebih banyak orang. Namun, orang yang tidak menemukan bukunya tidak akan sempat menikmati mode apa pun. Pilih masukan yang menjelaskan mengapa seseorang berhenti sebelum sampai ke tujuannya.') +
        fig('Di mana orang berhenti', 'Masukan yang dipilih duduk tepat di jalur menuju angka yang dipilih.',
          row(node('Mencari buku', 'Judul tidak ketemu', true), arr(), node('Memesan', 'Mode gelap, huruf besar'), arr(), node('Mengambil', 'Pengingat'), arr(), node('Meminjam lagi', 'Angka yang dilihat'))) +
        p('Perhatikan hubungan keduanya. Kalau pencarian diperbaiki dan dugaanmu benar, lebih banyak orang mendapat buku, lalu lebih banyak yang kembali. Angka dan masukan yang tidak punya hubungan seperti ini akan membuatmu bekerja di satu tempat sambil menonton tempat lain.') +
        p('Kalau dua masukan sama-sama berada di jalur itu, pilih yang letaknya lebih awal. Memperbaiki pengingat pengembalian tidak akan terasa oleh orang yang sudah menyerah saat mencari judul. Hambatan di depan menyaring semua orang yang seharusnya sampai ke belakang.') },
      { id: 'harga', title: 'Pilihan ini ada tagihannya', body:
        p('Memilih satu berarti menunda sisanya, dan penundaan mengenai orang sungguhan. Rekan yang sudah dua malam mengerjakan halaman rekomendasi berhak kesal. Katakan alasannya, simpan hasil kerjanya di tempat yang jelas, dan sebutkan kapan keputusan itu ditinjau.',
          'Perbaikannya sendiri juga tidak gratis. Pencarian yang lebih longgar akan menemukan “Laskar Pelangi” walau hurufnya kurang satu. Ia juga akan menampilkan lebih banyak hasil yang meleset, sehingga urutannya harus diatur supaya judul yang paling cocok tetap di atas.') +
        receipt('Nota memperbaiki pencarian', 'Contoh. Menulis harganya di depan membuat orang tidak kaget di belakang.', 'Layak, selama orang menemukan bukunya',
          ['Mencocokkan judul yang salah ketik', 'Dua hari kerja'],
          ['Hasil yang meleset ikut muncul', 'Urutan perlu diuji'],
          ['Halaman rekomendasi', 'Masuk laci dulu'],
          ['Permintaan mode gelap', 'Menunggu, dan dikabari']) },
      { id: 'hasil', title: 'Membaca hasilnya dengan rendah hati', body:
        p('Misalkan sebulan kemudian peminjaman kedua naik dari 20 menjadi 26 orang dari setiap seratus. Kamu boleh senang. Tulis juga penjelasan lain di sampingnya: sekolah baru masuk, ada pameran buku, kelompok bulan ini memang lebih rajin.',
          'Kejujuran ini tidak mengecilkan kerjamu. Pencari judul yang tadinya gagal sekarang berhasil, dan itu bisa kamu periksa langsung dengan mengetik ulang kata yang sama. Kenaikan angka memperkuat dugaan, dan bulan berikutnya akan menguatkan atau melemahkannya.',
          'Jangan lupa mengabari pengirim masukan. Satu kalimat cukup: pencarian sekarang mengenali judul tanpa pengarang, terima kasih sudah memberi tahu.') },
      { id: 'kapan', title: 'Kapan satu terlalu sedikit', body:
        p('Tim besar bisa memegang beberapa pasang angka dan masukan, asalkan setiap pasang punya pemilik. Masalah keamanan, kehilangan data, dan pembayaran yang gagal selalu ditangani di luar antrean. Kalau penggunamu baru segelintir, angkanya terlalu kecil untuk dibaca, jadi percakapan langsung lebih berguna.',
          'Untuk tim satu sampai tiga orang di pekan pertama, satu pasang biasanya sudah cukup berat. Tulis kedua barisnya malam ini dan tempel di tempat yang terlihat. Besok pagi, setiap kali ada permintaan baru, tanyakan apakah ia mengganti salah satu baris itu atau menunggu. Keduanya boleh. Yang tidak boleh adalah diam-diam menambah baris ketiga.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w12-26-aku-udah-ngerjain-separuh',
    title: '“Aku Udah Ngerjain Separuh”: Saat Kamu Harus Menunda',
    excerpt: 'Prioritas berubah dan pekerjaan rekanmu harus masuk laci. Cara menyampaikannya dalam sepuluh menit pertama tanpa berbohong dan tanpa bersembunyi di balik data.',
    tags: ['Komunikasi', 'Kerja tim'],
    lead: 'Keputusannya sudah benar menurut kertas di depanmu. Sekarang ada bagian yang lebih sulit: memberi tahu orang yang dua malamnya baru saja kamu simpan di laci.',
    sections: [
      { id: 'telepon', title: 'Jeda di ujung telepon', body:
        p('Kalian berdua membuat aplikasi untuk bengkel motor. Pemilik motor memesan jadwal servis, montir melihat antreannya. Setelah rilis, kalian sepakat menambah fitur obrolan dengan montir. Rekanmu langsung mulai.',
          'Tadi pagi kamu membaca pesan dari tiga bengkel: pelanggan datang pada jam yang sudah dipesan dan ternyata montirnya libur. Itu harus dibereskan lebih dulu. Kamu menelepon.') +
        chat('Pukul 19.20', 'Pertanyaannya terdengar seperti soal jadwal. Isinya lebih dari itu.',
          { who: 'Kamu', text: 'Kayaknya kita beresin jadwal libur montir dulu.', me: true },
          { who: 'Rekan', text: 'Terus obrolannya gimana? Aku udah ngerjain separuh.' },
          { who: 'Kamu', text: '...', me: true }) },
      { id: 'dibalik', title: 'Apa yang sedang ditanyakan', body:
        p('“Separuh” adalah kabar tentang kemajuan sekaligus permintaan untuk dilihat. Di belakangnya ada beberapa pertanyaan yang jarang diucapkan: apakah kerjaku sia-sia, kenapa aku baru tahu sekarang, dan apakah hal yang sama akan terjadi lagi.',
          'Kamu mungkin tergoda menjawab dengan grafik. Datanya memang mendukung, tetapi data menjawab pertanyaan “mana yang penting”. Rekanmu sedang bertanya sesuatu yang lain, dan ia akan merasa diabaikan oleh jawaban yang sepenuhnya benar.',
          'Ada tekanan lain yang bekerja diam-diam. Kerja yang sudah dikeluarkan terasa seperti alasan untuk meneruskan. Padahal dua malam itu tidak akan kembali, entah fiturnya selesai atau tidak. Yang bisa dipilih hanyalah malam-malam berikutnya.') +
        p('Karena itu perhatikan jedanya. Kalau rekanmu diam beberapa detik setelah kamu bicara, jangan buru-buru mengisinya dengan alasan tambahan. Diam itu sering berarti ia sedang memindahkan rencana di kepalanya, dan ia butuh waktu untuk itu.') },
      { id: 'jebakan', title: 'Kalimat yang kelihatan baik', body:
        vs('Yang keluar pertama, dan gantinya', 'Terucap refleks', 'Lebih menolong',
          ['“Tenang, nggak kebuang kok.”', '“Dua malammu berhenti di sini dulu, dan itu nggak enak.”'],
          ['“Datanya bilang begitu.”', '“Aku yang memilih ini, dan ini alasanku.”'],
          ['“Lanjutin aja sambil jalan.”', '“Aku butuh kamu di jadwal libur sampai Jumat.”'],
          ['“Nanti pasti kita kerjain.”', '“Kita tinjau lagi tanggal 14.”']) +
        p('“Lanjutin sambil jalan” terasa paling ramah dan paling mahal. Rekanmu akan mengerjakan dua hal setengah hati, lalu kesalnya datang dua kali: sekarang, dan lagi ketika fitur obrolan tetap tidak dirilis.',
          '“Nanti pasti” juga berbahaya, sebab kamu belum tahu. Mungkin setelah jadwalnya beres, obrolan ternyata tidak diperlukan sama sekali.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        ol(`${b('Sebut kabarnya di kalimat pertama.')} “Aku mau minta fitur obrolan dihentikan dulu.” Jangan membuatnya menebak lewat pengantar panjang.`,
          `${b('Akui yang hilang.')} Dua malam, semangat, rencana yang sudah digambar. Lalu berhenti bicara dan biarkan ia menjawab.`,
          `${b('Ceritakan kejadiannya.')} “Ada orang izin kerja setengah hari, sampai bengkel, montirnya libur.” Satu cerita lebih mudah diterima daripada satu grafik.`,
          `${b('Dengarkan bantahannya sungguh-sungguh.')} Mungkin separuh kerjanya bisa dipakai. Mungkin ia tahu sesuatu yang belum kamu tahu, misalnya bahwa obrolan sebenarnya jalan untuk memberi kabar libur.`,
          `${b('Sepakati tempat simpannya.')} Di cabang mana, catatan apa yang perlu ditulis, dan kapan keputusan ini dilihat lagi.`) +
        p('Langkah keempat harus benar-benar bisa mengubah pikiranmu. Kalau keputusannya sudah pasti, katakan terus terang. Meminta pendapat untuk hal yang tidak bisa berubah akan dirasakan sebagai sandiwara.') },
      { id: 'pagi', title: 'Yang dilakukan besok pagi', body:
        p('Kirim ringkasan pendek supaya tidak ada versi yang berbeda di kepala masing-masing. Contohnya:') +
        quote('“Ringkasan semalam: obrolan montir berhenti dulu, kodenya di cabang [nama cabang]. Kita berdua kerjakan jadwal libur sampai Jumat. Tanggal [tanggal] kita lihat lagi apakah obrolan masih perlu. Tolong koreksi kalau ada yang beda.”') +
        p('Minta rekanmu meluangkan setengah jam untuk menulis catatan penutup: apa yang sudah jalan, apa yang belum, dan ide yang masih di kepala. Catatan ini menjaga kemungkinan untuk melanjutkan. Ia juga memberi pekerjaan itu akhir yang pantas.',
          'Lalu periksa bagianmu sendiri. Kalau penghentian mendadak seperti ini sudah terjadi dua atau tiga kali, masalahnya ada pada cara kalian memulai. Barangkali fitur besar perlu menunggu beberapa hari setelah rilis, sampai pesan pertama dari pengguna sempat dibaca.') },
      { id: 'sebaliknya', title: 'Kapan sebaiknya diselesaikan saja', body:
        p('Ada kalanya separuh jalan memang lebih baik diteruskan. Kalau sisanya hanya beberapa jam, masalah yang baru tidak sedang merugikan siapa pun, dan meninggalkannya akan membuat bagian lain rusak, selesaikan dulu. Beri batas yang jelas: “Sampai besok siang, setelah itu pindah.”',
          'Bedanya terletak pada pertanyaan yang kamu pakai. “Sayang sudah separuh” melihat ke belakang. “Berapa jam lagi, dan apa yang tertunda selama itu?” melihat ke depan. Ajukan yang kedua bersama-sama, dengan suara biasa, dan percakapan sulit ini punya kesempatan berakhir dengan dua orang yang masih mau saling menelepon.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w12-27-angka-bilang-ada-masukan-bilang-apa',
    title: 'Angka Bilang Ada Masalah, Masukan Bilang Masalahnya Apa',
    excerpt: 'Data dan cerita pengguna menjawab dua pertanyaan yang berbeda. Memahami batas masing-masing membuatmu berhenti memakai yang satu untuk menebak yang lain.',
    tags: ['Metrik', 'Umpan balik'],
    lead: 'Termometer menunjukkan 39 derajat. Pasien bilang tenggorokannya sakit saat menelan. Tidak ada dokter yang memilih salah satu lalu mengabaikan yang lain.',
    sections: [
      { id: 'pertanyaan', title: 'Dua pertanyaan yang berbeda', body:
        p('Termometer tidak tahu apa yang sakit. Ia hanya tahu ada yang tidak biasa, dan seberapa jauh. Pasien tidak tahu suhunya persis, dan ia bisa keliru soal sebabnya, tetapi ia bisa menunjuk tempatnya.',
          'Setelah rilis, kamu berada di posisi dokter itu. Angka memberi tahu bahwa sesuatu terjadi dan seluas apa. Masukan memberi tahu bagaimana rasanya dari dalam. Kebanyakan salah langkah bermula ketika salah satunya diminta menjawab pertanyaan milik yang lain.') +
        table(['Pertanyaan', 'Tanya ke angka', 'Tanya ke orang'],
          ['Berapa banyak yang terkena?', 'Bisa', 'Tidak bisa'],
          ['Di langkah mana mereka pergi?', 'Bisa, kalau tercatat', 'Sebagian'],
          ['Kenapa mereka pergi?', 'Tidak bisa', 'Bisa, untuk orang itu'],
          ['Apakah perbaikannya terasa?', 'Bisa, setelah beberapa waktu', 'Bisa, lebih cepat']) },
      { id: 'contoh', title: 'Contoh: aplikasi arisan', body:
        p('Kamu membuat aplikasi untuk mencatat arisan warga. Catatanmu menunjukkan bahwa dari 50 ketua kelompok yang mulai membuat arisan, 30 berhenti di layar “undang anggota”. Itu angka contoh, dan sudah cukup untuk menunjuk sebuah ruangan. Ia tidak memberi tahu apa yang ada di dalamnya.',
          'Dari sini tebakanmu bisa ke mana saja. Tombolnya kurang besar? Prosesnya lambat? Kamu bisa menghabiskan sepekan mencoba semuanya.',
          'Lalu satu ketua kelompok bercerita: “Undangannya minta alamat email. Ibu-ibu di gang saya nggak ada yang pakai email.” Sekarang ruangan itu terang. Tanpa angka, kamu tidak akan tahu bahwa ceritanya menyangkut layar tempat lebih dari separuh orang berhenti. Tanpa cerita, kamu masih mengganti ukuran tombol.') +
        fig('Dari luas ke dalam, lalu kembali', 'Angka memilih tempat bertanya. Cerita memberi dugaan. Angka memeriksa dugaan itu.',
          row(node('Angka', '30 dari 50 berhenti di sini'), arr('tanya'), node('Cerita', '“Nggak ada yang pakai email”', true), arr('ubah'), node('Angka lagi', 'Berapa yang berhenti sekarang?'))) +
        p('Perhatikan bahwa cerita itu belum membuktikan apa pun untuk dua puluh sembilan orang lainnya. Mungkin sebagian berhenti karena alasan lain. Yang berubah adalah kualitas dugaanmu. Kamu sekarang bisa mencoba undangan lewat tautan yang dikirim di WhatsApp, lalu melihat apakah jumlah yang berhenti di layar itu berkurang.') },
      { id: 'sendiri', title: 'Akibatnya kalau dipakai sendirian', body:
        p(`${b('Hanya angka.')} Kamu menjadi pandai mengutak-atik. Setiap perubahan terasa ilmiah karena ada grafiknya, padahal dugaan yang diuji datang dari kepalamu sendiri. Kamu bisa menemukan warna tombol terbaik untuk layar yang seharusnya tidak meminta email.`,
          `${b('Hanya cerita.')} Kamu menjadi pelayan bagi suara yang paling keras. Seorang ketua kelompok yang fasih dan sering menelepon bisa membelokkan seluruh rencana untuk kebutuhan yang hanya ia miliki. Kamu merasa dekat dengan pengguna, sementara puluhan orang diam menghadapi masalah lain.`,
          'Karena itu keduanya saling menjaga. Angka menahanmu supaya tidak terbawa satu suara. Cerita menahanmu supaya tidak memperlakukan orang sebagai titik di grafik.') },
      { id: 'pasang', title: 'Memasangkan keduanya', body:
        p('Pasangan yang baik membahas orang dan tempat yang sama. Kalau angkamu tentang ketua kelompok yang berhenti di layar undangan, carilah cerita dari orang yang berhenti di sana, bukan dari anggota yang sudah rutin menyetor.') +
        vs('Mencari cerita yang cocok', 'Kurang pas', 'Lebih pas',
          ['Survei ke semua pengguna', 'Tanya lima orang yang berhenti di layar itu'],
          ['“Apa pendapatmu soal aplikasinya?”', '“Waktu mau mengundang, apa yang terjadi?”'],
          ['Membaca ulasan paling baru', 'Membaca ulasan yang menyebut undangan']) +
        p('Hubungi orang dengan cara yang sudah mereka setujui, dan jangan membuat mereka merasa diintai. “Kami lihat Ibu berhenti di layar undangan pukul 20.14” terdengar mengerikan. “Kami sedang memperbaiki cara mengundang anggota, boleh saya tanya pengalaman Ibu?” terdengar wajar.') },
      { id: 'patah', title: 'Di mana pasangan ini goyah', body:
        p('Dengan pengguna yang sangat sedikit, angka mudah menipu. Dua orang dari lima memang empat puluh persen, tetapi satu orang yang berubah pikiran akan menggesernya jauh. Pada tahap itu cerita memimpin dan angka cukup mencatat.',
          'Sebaliknya, ada masalah yang tidak akan pernah diceritakan orang karena tidak mereka sadari. Halaman yang memuat sedikit lebih lambat jarang dikeluhkan. Kesalahan pembulatan beberapa rupiah mungkin baru ketahuan dari catatan. Di sini angka harus berjalan lebih dulu.',
          'Ada pula saat keduanya bertentangan. Orang bilang suka fiturnya, catatan menunjukkan tidak ada yang memakainya. Jangan buru-buru menyebut salah satunya bohong. Mungkin orang suka gagasannya dan tidak punya kesempatan memakainya. Pertentangan seperti itu biasanya pintu menuju pertanyaan yang paling menarik.',
          'Kalau kamu sedang memegang sebuah grafik yang membingungkan, tutup dulu alat analisisnya. Tulis satu pertanyaan yang tidak bisa dijawab grafik itu, lalu cari satu orang yang bisa.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w12-28-mitos-naik-karena-perbaikanku',
    title: 'Mitos: “Angkanya Naik Karena Perbaikanku”',
    excerpt: 'Dua hal terjadi berurutan, lalu otak langsung menyambungkannya. Kenapa kita mudah percaya, apa ruginya, dan cara mencari tahu dengan alat yang sederhana.',
    tags: ['Metrik', 'Cara berpikir'],
    lead: 'Selasa kamu merapikan halaman pesanan. Jumat pesanan ramai. Rasanya hampir tidak sopan kalau ada yang bertanya apakah keduanya berhubungan.',
    sections: [
      { id: 'terasa', title: 'Kenapa rasanya begitu meyakinkan', body:
        p('Kamu mengelola aplikasi pemesanan kue rumahan. Halaman pesanannya kamu sederhanakan, dari lima langkah menjadi tiga. Pekan itu, dari 60 pengunjung baru, 18 orang memesan. Pekan sebelumnya hanya 12 dari 60. Naik separuhnya!',
          'Ada alasan kuat untuk percaya. Kamu punya cerita yang masuk akal, waktunya cocok, dan kamu memang ingin kerja kerasmu berarti. Orang juga lebih mudah mengingat perbaikan yang baru dikerjakan daripada hal-hal di luar sana yang tidak pernah kamu lihat.') +
        story('Dua pekan, dari luar jendela', 'Garis waktu yang sama. Kali ini dengan hal-hal yang tidak ada di catatan kodemu.',
          { at: 'Senin', title: 'Tanggal gajian', text: 'Banyak orang baru punya uang.' },
          { at: 'Selasa', title: 'Halaman pesanan baru', text: 'Lima langkah menjadi tiga.', tag: 'Perbaikanmu' },
          { at: 'Rabu', title: 'Tautan dibagikan', text: 'Seorang pelanggan memuji nastarmu di grup RT.', mood: 'up' },
          { at: 'Jumat', title: 'Pesanan ramai', text: 'Dua pekan lagi hari raya.', mood: 'up' }) +
        p('Coba bayangkan sebaliknya. Seandainya pekan itu pesanan turun, apakah kamu akan bilang, “Turun karena perbaikanku”? Kemungkinan besar kamu akan menyebut hujan, tanggal tua, atau pesaing baru. Kalau penjelasan dari luar hanya dipanggil saat hasilnya buruk, kamu sedang memilih cerita yang enak didengar. Hujan dan tanggal gajian bekerja pada pekan yang baik maupun yang buruk.') },
      { id: 'kebetulan', title: 'Bahkan tanpa sebab, angka bergoyang', body:
        p('Ada penjelasan yang paling sering dilupakan: tidak ada yang berubah. Lempar koin sepuluh kali, lalu sepuluh kali lagi. Hasilnya jarang sama persis, padahal koinnya sama.',
          'Dengan hanya 60 orang, goyangan seperti itu besar. Rentang di bawah memperkirakan angka sebenarnya yang masih cocok dengan data setiap pekan.') +
        range('Dari setiap 100 pengunjung, berapa yang memesan?', 'Perkiraan dengan tingkat kepercayaan 95 persen dari 12 dan 18 pemesan per 60 orang. Rentangnya masih banyak bertumpuk.', 'orang', 60,
          { name: 'Pekan sebelumnya', from: 12, to: 32, note: 'teramati 20' },
          { name: 'Setelah perubahan', from: 20, to: 43, note: 'teramati 30' }) +
        p('Rentang yang bertumpuk tidak membuktikan perbaikanmu gagal. Ia hanya bilang datanya belum cukup untuk yakin. Mungkin halaman barumu hebat, mungkin biasa saja. Dua-duanya masih terbuka.') },
      { id: 'rugi', title: 'Apa ruginya kalau salah', body:
        p('Kelihatannya tidak berbahaya. Kamu senang, angkanya naik, semua orang bahagia. Tagihannya datang belakangan.') +
        ul('Kamu mengulangi resep yang salah. Semua halaman dipangkas menjadi tiga langkah, termasuk halaman yang butuh penjelasan soal alergi.',
          'Kamu berhenti mencari sebab yang asli. Kalau ternyata grup RT itu yang mendatangkan pesanan, kamu melewatkan jalan yang jauh lebih murah.',
          'Setelah hari raya angkanya turun. Dengan logika yang sama, kamu akan menyalahkan perubahan terakhir dan membatalkan sesuatu yang sebenarnya baik.') +
        p('Logika yang memberimu pujian pada bulan ini akan memberimu hukuman yang sama tidak adilnya pada bulan berikutnya.') },
      { id: 'ganti', title: 'Yang lebih baik dipercaya', body:
        p('Ganti kalimatnya menjadi: ' + b('“Angkanya naik setelah perbaikanku. Ini penjelasan yang mungkin.”') + ' Kata “setelah” jujur. Kata “mungkin” membuka pekerjaan berikutnya. Tulis daftarnya tepat di samping angka, supaya orang yang membaca grafik itu tiga bulan lagi tidak perlu menebak.',
          'Lalu perkuat sesuai kemampuanmu, dari yang paling murah.') +
        ol(`${b('Lihat jejak yang lebih dekat.')} Kalau perbaikanmu bekerja, lebih sedikit orang berhenti di tengah halaman pesanan. Angka ini lebih dekat dengan perubahanmu daripada jumlah pesanan.`,
          `${b('Tunggu beberapa pekan.')} Pengaruh liburan akan lewat. Perbaikan yang sungguhan biasanya menetap.`,
          `${b('Ubah satu hal pada satu waktu.')} Kalau harga, foto, dan halaman berubah bersamaan, tidak ada yang bisa dipisahkan.`,
          `${b('Bagi pengunjung secara acak.')} Separuh melihat halaman lama, separuh halaman baru, pada hari yang sama. Hari gajian mengenai keduanya, jadi selisihnya lebih bisa dipercaya. Cara ini butuh cukup banyak orang.`) },
      { id: 'benar', title: 'Kapan kamu boleh yakin', body:
        p('Kadang hubungannya memang terang. Tombol bayar rusak sejak pagi, tidak ada satu pun transaksi masuk. Kamu membetulkannya pukul dua, dan pukul dua lewat lima transaksi mengalir lagi. Perubahannya besar, segera, dan jalurnya jelas. Kamu tidak perlu percobaan acak untuk itu.',
          'Kamu juga tidak selalu wajib membuktikan. Memperbaiki huruf yang sulit dibaca itu layak dikerjakan walau tidak ada angka yang bergerak. Ukuran bukti sebaiknya mengikuti ukuran keputusan: makin mahal langkah yang akan kamu ambil berdasarkan kenaikan itu, makin kuat bukti yang kamu perlukan.',
          'Coba buka satu keberhasilan yang sering kamu ceritakan. Tulis tiga hal lain yang terjadi pada pekan yang sama. Kalau ceritanya tetap berdiri setelah itu, ia semakin layak diceritakan. Kalau goyah, kamu baru saja menghemat satu keputusan keliru.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w12-29-menyaring-dua-belas-masukan-jadi-satu',
    title: 'Menyaring Dua Belas Masukan Menjadi Satu Pekerjaan',
    excerpt: 'Lima langkah menyaring masukan yang menumpuk setelah rilis, dikerjakan pada aplikasi pengelola kos dari daftar mentah sampai pesan kabar untuk pengirimnya.',
    tags: ['Prioritas', 'Umpan balik'],
    lead: 'Masukan yang banyak terasa seperti kekayaan sampai kamu harus memutuskan mana yang dikerjakan besok. Berikut cara menyaringnya dalam waktu kurang dari satu jam.',
    sections: [
      { id: 'kumpul', title: 'Kumpulkan di satu tempat', body:
        p('Contohnya aplikasi pengelola kos. Pemilik mencatat kamar, penyewa, dan tagihan bulanan. Seminggu setelah rilis ada dua belas masukan yang tersebar: empat di toko aplikasi, lima di WhatsApp, dua di email, satu disampaikan langsung oleh pamanmu.',
          'Salin semuanya ke satu lembar, satu baris satu masukan, dengan kata-kata asli pengirimnya. Jangan diringkas dulu. “Susah nagih” dan “Tagihan nggak bisa dikirim ulang kalau penyewa ganti nomor” akan tampak sama kalau kamu meringkasnya menjadi “masalah tagihan”.',
          'Catat pula siapa pengirimnya dan cara menghubunginya kembali. Kamu akan membutuhkannya di langkah terakhir.') +
        p('Pasang batas waktu untuk mengumpulkan, misalnya sampai Rabu sore. Masukan yang datang setelahnya masuk putaran berikut. Tanpa batas, daftar itu akan terus tumbuh dan kamu selalu punya alasan untuk belum memilih.') },
      { id: 'saring', title: 'Tiga saringan berurutan', body:
        h3('Saringan 1: adakah kejadiannya?') +
        p('“Warnanya kurang segar” dan “semangat terus” disisihkan. Begitu juga “tambahin fitur dong”. Tidak dibuang selamanya, hanya tidak ikut diperebutkan hari ini. Tersisa tujuh.') +
        h3('Saringan 2: apakah ia benar-benar memakainya?') +
        p('Pamanmu punya usulan yang rinci tentang laporan pajak, tetapi ia tidak punya kos. Dua pengirim lain baru melihat tangkapan layar. Beri tanda pada yang sudah memasukkan data sungguhan. Tersisa empat.') +
        h3('Saringan 3: apakah ia sampai berhenti?') +
        p('Dari yang empat, cari yang membuat orang meninggalkan tugasnya di tengah jalan. Orang yang jengkel tetapi selesai masih bisa menunggu sebentar.') +
        halve('Dari dua belas ke satu', 'Angka contoh. Urutannya sengaja begini: saringan termurah dikerjakan lebih dulu.',
          [12, 'Semua masukan yang masuk'],
          [7, 'Menyebut kejadian'],
          [4, 'Datang dari pemakai sungguhan'],
          [2, 'Membuat orang berhenti'],
          [1, 'Yang dikerjakan']) +
        p('Tulis tanda di samping setiap baris yang gugur, berisi nomor saringannya. Kalau rekanmu tidak setuju, kalian bisa langsung membicarakan satu saringan untuk satu baris, tanpa mengulang semuanya.') },
      { id: 'pilih', title: 'Memutuskan di antara dua yang tersisa', body:
        p('Dua finalis sering sama-sama layak. Taruh berdampingan dan jawab pertanyaan yang sama untuk keduanya.') +
        table(['', 'Ganti nomor penyewa', 'Kamar diisi dua orang'],
          ['Yang terjadi', 'Tagihan terkirim ke nomor lama', 'Tidak bisa mencatat penyewa kedua'],
          ['Akibatnya', 'Uang tidak masuk, ditagih manual', 'Dicatat di kolom catatan'],
          ['Seberapa sering', 'Setiap ada yang ganti nomor', 'Hanya kos tertentu'],
          ['Perkiraan kerja', 'Dua hari', 'Lebih dari sepekan']) +
        p('Pilihannya cukup jelas: nomor penyewa. Akibatnya lebih berat, jalan keluarnya lebih merepotkan, dan kerjanya lebih pendek. Tulis alasannya satu kalimat di bawah tabel. Kalau nanti ada yang bertanya kenapa bukan kamar berdua, kamu tidak perlu mengarang ulang.',
          'Kalau kedua kolom benar-benar seimbang, pilih yang lebih kecil. Menyelesaikan satu hal dengan cepat memberimu bahan belajar untuk hal berikutnya.') },
      { id: 'kerjakan', title: 'Kerjakan dengan tanggal dan bukti', body:
        p('Ubah masukan itu menjadi pekerjaan yang bisa dinyatakan selesai:') +
        quote('“Pemilik kos bisa mengganti nomor penyewa, lalu mengirim ulang tagihan bulan berjalan ke nomor baru. Selesai pada [tanggal]. Dicoba dengan data yang mirip milik pengirim masukan.”') +
        p('Kalimat terakhir mudah dilewatkan. Mencoba dengan penyewa contoh yang rapi belum tentu memunculkan kasus aslinya, misalnya nomor yang ditulis dengan awalan 0 di satu tempat dan +62 di tempat lain.') },
      { id: 'kabar', title: 'Kabari pengirimnya', body:
        p('Langkah ini paling murah dan paling sering terlupa. Hubungi pengirim masukan yang kamu kerjakan, lalu juga tiga orang lain yang lolos saringan kedua.') +
        chat('Dua pesan yang berbeda', 'Yang belum dikerjakan pun berhak tahu. Jangan menjanjikan tanggal kalau belum ada.',
          { who: 'Kamu', text: 'Bu, nomor penyewa sekarang bisa diganti dan tagihannya dikirim ulang. Terima kasih, ini dari cerita Ibu.', me: true },
          { who: 'Kamu', text: 'Pak, soal kamar berdua sudah kami catat. Belum bulan ini, kami dahulukan urusan tagihan.', me: true },
          { who: 'Pemilik kos', text: 'Siap. Asal dikabari ya.' }) +
        p('Orang yang tahu masukannya dibaca cenderung mau bercerita lagi. Orang yang tidak pernah mendapat jawaban biasanya berhenti, dan kamu tidak akan tahu kapan persisnya.') },
      { id: 'periksa', title: 'Ringkasan dan batasnya', body:
        checks('Setiap kali menyaring',
          'Semua masukan ada di satu lembar dengan kata aslinya.',
          'Yang tanpa kejadian disisihkan, tidak dihapus.',
          'Pemakai sungguhan sudah ditandai.',
          'Satu masukan dipilih dan alasannya tertulis.',
          'Ada tanggal selesai dan cara mencobanya.',
          'Pengirimnya sudah dikabari.') +
        p('Lewati saringan ini untuk laporan yang menyangkut uang hilang, data bocor, atau orang yang tidak bisa masuk sama sekali. Tangani langsung. Dan sesekali, baca lagi tumpukan yang disisihkan. Kalau empat orang berbeda mengeluhkan “warna kurang segar”, mungkin sebenarnya tulisannya sulit dibaca di bawah matahari. Tanyakan kejadiannya, dan barisnya bisa naik kembali.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w12-30-pekerjaan-yang-masuk-laci',
    title: 'Pekerjaan Separuh Jadi Apa yang Masih Ada di Lacimu?',
    excerpt: 'Tinjauan terpandu tentang kerja yang dihentikan di tengah jalan, dari sisi orang yang diminta berhenti maupun orang yang memintanya, dan cara menutupnya.',
    tags: ['Refleksi', 'Kerja tim'],
    lead: 'Laci itu bisa berupa folder, cabang kode, atau map kertas. Kamu jarang membukanya, tetapi kamu selalu tahu ia ada di sana.',
    sections: [
      { id: 'isi', title: 'Buka lacinya sebentar', body:
        p('Pilih satu pekerjaan yang berhenti di tengah jalan karena ada yang dianggap lebih penting. Mungkin buku tahunan yang sudah ditata setengah, lalu percetakan minta semua orang mengejar pesanan kalender. Mungkin modul pelatihan yang tidak jadi dipakai. Mungkin fitur yang tidak pernah dirilis.',
          'Tulis tiga hal tentangnya: seberapa jauh jadinya, siapa yang meminta berhenti, dan kalimat yang dipakai waktu itu. Kalau kamu tidak ingat kalimatnya karena memang tidak pernah ada, catat juga. Pekerjaan yang menguap tanpa pengumuman meninggalkan rasa yang berbeda.') },
      { id: 'diminta', title: 'Kalau kamu yang diminta berhenti', body:
        h3('Apa yang paling mengganggu?') +
        ul(`${b('Waktunya terbuang.')} Kamu menghargai hasil. Coba lihat apakah ada bagian yang masih terpakai, sekecil sketsa atau daftar masalah.`,
          `${b('Baru diberi tahu belakangan.')} Yang mengganggu adalah caranya. Kamu mungkin bisa menerima keputusan yang sama kalau diajak bicara lebih awal.`,
          `${b('Alasannya tidak masuk akal.')} Pernahkah kamu menanyakannya sampai jelas, atau kamu mengangguk lalu mengomel di tempat lain?`,
          `${b('Tidak ada yang menyebutnya lagi.')} Kamu butuh pengakuan bahwa kerja itu pernah ada. Itu kebutuhan yang wajar.`) +
        h3('Apa yang kamu lakukan sesudahnya?') +
        p('Sebagian orang diam-diam meneruskan di malam hari. Kalau itu kamu, tanyakan untuk siapa. Meneruskan karena cinta pada pekerjaannya bisa menyenangkan. Meneruskan untuk membuktikan bahwa keputusan itu salah akan melelahkanmu dua kali.') },
      { id: 'meminta', title: 'Kalau kamu yang meminta', body:
        p('Sisi ini lebih jarang dibicarakan. Ingat saat kamu menghentikan kerja orang lain, lalu jawab dengan jujur.') +
        table(['Pertanyaan', 'Kalau jawabannya tidak'],
          ['Apakah kamu mengatakannya langsung?', 'Orang itu mungkin tahu dari papan tugas'],
          ['Apakah kamu mengakui yang hilang?', 'Kamu mungkin terdengar enteng'],
          ['Apakah alasannya spesifik?', 'Ia mungkin mengira kerjanya buruk'],
          ['Apakah kamu mengabari kelanjutannya?', 'Ia masih menunggu sampai sekarang']) +
        p('Satu “tidak” saja sudah cukup menjelaskan mengapa seseorang tampak kurang bersemangat pada tugas berikutnya. Ia tidak malas. Ia sedang menghitung kemungkinan bahwa tugas ini pun akan berakhir di laci.') +
        p('Coba pula pertanyaan yang lebih berat: apakah kamu akan mengambil keputusan yang sama kalau pekerjaan itu milikmu sendiri? Orang cenderung lebih mudah menghentikan kerja yang tidak pernah ia sentuh. Kalau jawabannya ragu, itu belum tentu berarti keputusanmu salah. Mungkin kamu hanya terlalu cepat melihatnya sebagai baris di daftar, padahal bagi seseorang itu dua pekan hidupnya.') },
      { id: 'pola', title: 'Lihat polanya', body:
        p('Satu laci terisi adalah hal biasa. Prioritas memang berubah ketika kabar baru datang, dan tim yang tidak pernah menghentikan apa pun mungkin tidak pernah mendengarkan. Yang perlu diperiksa adalah kebiasaan yang berulang.') +
        cycle('Lingkaran laci', 'Kalau putaran ini terasa akrab, perbaiki langkah pertamanya.', 'Laci',
          ['Mulai besar.', 'Semangat tinggi, belum ada kabar dari pemakai.'],
          ['Kabar baru masuk.', 'Ternyata ada masalah yang lebih dasar.'],
          ['Berhenti mendadak.', 'Pekerjaan separuh disimpan.'],
          ['Kecewa sebentar.', 'Lalu mulai lagi hal besar berikutnya.']) +
        p('Ada dua cara memutusnya. Pertama, tunggu kabar pertama dari pengguna sebelum memulai sesuatu yang besar. Kedua, potong pekerjaan menjadi bagian yang masing-masing berguna sendiri, sehingga berhenti di mana pun tetap meninggalkan sesuatu yang bisa dipakai.') },
      { id: 'timbang', title: 'Nasib isi lacimu', body:
        p('Kembali ke pekerjaan yang kamu pilih tadi. Bayangkan hari ini kamu belum pernah mengerjakannya sama sekali. Seseorang menawarkan versi separuh jadi itu secara cuma-cuma. Maukah kamu menghabiskan sisa waktunya untuk menyelesaikannya?') +
        fig('Tiga jalan keluar dari laci', 'Yang melelahkan adalah pilihan keempat: membiarkannya menggantung.',
          row(pair(node('Ya, sekarang'), node('Beri tanggal dan mulai')),
            pair(node('Ya, tapi nanti'), node('Tulis syaratnya', 'Kapan ia dibuka lagi', true)),
            pair(node('Tidak'), node('Ambil pelajarannya, lalu tutup')))) +
        p('Pertanyaan itu membantu karena menghapus rasa sayang pada waktu yang sudah lewat. Jawaban “tidak” bisa terasa lega sekaligus sedih. Kedua rasa itu boleh hadir bersamaan.') },
      { id: 'langkah', title: 'Satu langkah untuk ditutup', body:
        p('Tulis catatan penutup sepanjang lima baris: apa tujuannya, sampai mana jadinya, kenapa berhenti, apa yang kamu pelajari, dan apa yang harus terjadi supaya ia layak dibuka lagi. Simpan bersama berkasnya.',
          'Kalau kamu dulu yang meminta orang lain berhenti, kirim satu pesan kepadanya. “Fitur yang dulu kita hentikan ternyata memang tidak jadi dipakai. Catatanmu tentang datanya kepakai di tempat lain. Terima kasih, dan maaf waktu itu mendadak.”',
          'Pesan itu butuh dua menit. Bagi penerimanya, mungkin itulah pertama kalinya seseorang membuka laci tersebut dan mengakui bahwa di dalamnya ada kerja yang sungguh-sungguh.') },
    ],
  },
];
