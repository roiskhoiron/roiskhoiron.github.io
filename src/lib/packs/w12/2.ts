import { p, ul, ol, b, pre, quote, table, vs, checks, story, chat, iceberg, fig, row, node, arr, dots, halve } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w12-07-unduhannya-naik-berarti-berhasil',
    title: '“Unduhannya Naik, Berarti Berhasil”',
    excerpt: 'Grafik unduhan yang menanjak mudah dirayakan dan mudah disalahartikan. Cari tahu apa yang sebenarnya ia hitung sebelum memakainya untuk memilih kerja.',
    tags: ['Metrik', 'Produk'],
    lead: 'Garisnya naik dari kiri bawah ke kanan atas, persis bentuk yang diajarkan sejak sekolah sebagai kabar baik. Siapa yang tega bertanya apa arti sumbu tegaknya?',
    sections: [
      { id: 'grup', title: 'Satu gambar, satu kesimpulan', body:
        p('Kamu dan seorang rekan membangun aplikasi pencatat utang untuk warung. Pemilik warung mengetik nama dan jumlahnya, lalu pelanggan mendapat pengingat yang sopan. Tiga hari setelah tayang, unduhannya melewati empat ratus. Kamu mengirim grafiknya ke grup dengan satu kalimat: “Naik terus, berarti berhasil.”',
          'Balasannya cepat. Selamat, hati, lalu pertanyaan yang paling menggoda: “Berikutnya kita bikin apa?”',
          'Dalam satu jam kalian sudah membicarakan fitur stok barang, laporan laba, dan pembayaran nontunai. Semuanya bertumpu pada satu kata yang belum pernah diperiksa, yaitu “berhasil”.') },
      { id: 'hitung', title: 'Apa yang dihitung angka itu', body:
        p('Unduhan menghitung satu kejadian: seseorang menekan tombol pasang. Alasannya bisa bermacam-macam. Ia membutuhkan bantuan, ia mengenalmu, ia penasaran dengan tautan yang lewat, atau ia sedang menunggu nasi matang.',
          'Setelah tombol itu ditekan, unduhan berhenti bercerita. Ia tidak tahu apakah aplikasinya pernah dibuka. Ia tidak tahu apakah satu utang pun pernah dicatat, apakah pengingatnya terkirim, atau apakah pelanggan akhirnya membayar.') +
        iceberg('Yang dimuat grafik unduhan', 'Bagian bawah inilah alasan aplikasinya dibuat.', '400 orang menekan tombol pasang',
          'Berapa yang membukanya sekali saja', 'Berapa yang mencatat utang pertama', 'Berapa yang sudah kembali ke buku tulis', 'Berapa utang yang akhirnya lunas') +
        p('Ada jebakan tambahan pada bentuk grafiknya. Kalau yang ditampilkan adalah total sejak awal, garis itu tidak bisa turun. Ia hanya bisa naik atau mendatar, bahkan ketika semua orang sudah berhenti memakai. Grafik yang tidak mampu menyampaikan kabar buruk sebaiknya tidak dijadikan saksi tunggal.') },
      { id: 'enak', title: 'Kenapa kesimpulannya terasa wajar', body:
        p('Unduhan muncul lebih dulu daripada bukti lain, mudah dibagikan, dan ukurannya besar. Orang di luar tim juga langsung paham. “Empat ratus unduhan” terdengar jelas, sedangkan “31 warung mencatat utang lebih dari satu hari” perlu dijelaskan dulu.',
          'Ada pula rasa lelah yang minta dibayar. Setelah berbulan-bulan bekerja, kamu ingin seseorang berkata bahwa semua itu tidak sia-sia. Grafik naik mengatakannya dengan sangat meyakinkan.',
          'Keinginan itu manusiawi. Kesulitannya baru muncul saat kalimat penghibur berubah menjadi dasar anggaran, pembagian tugas, dan janji fitur.') +
        p('Uji kecilnya begini. Bayangkan grafik itu mendatar selama sepekan, sementara tiga warung menelepon untuk berterima kasih karena utang lamanya tertagih. Apakah kamu akan menyebutnya gagal? Kalau tidak, berarti kamu sendiri sudah tahu bahwa ukuran berhasil ada di tempat lain.') },
      { id: 'ganti', title: 'Ganti kalimatnya', body:
        p('Coba tulis ulang kesimpulan tadi dengan kejadian yang benar-benar diketahui. Kalimatnya akan terdengar lebih rendah hati, dan lebih berguna.') +
        vs('Dari kesimpulan ke kejadian', 'Yang ditulis di grup', 'Yang sebenarnya diketahui',
          ['Aplikasinya berhasil', '400 orang tertarik untuk mencoba'],
          ['Warung menyukainya', 'Belum ada warung yang ditanya'],
          ['Saatnya menambah stok', 'Belum tahu apakah catatan utangnya terpakai'],
          ['Pasarnya besar', 'Tautannya sampai ke banyak orang']) +
        p('Kolom kanan tidak mengecilkan usahamu. Empat ratus orang yang tertarik itu nyata dan layak dirayakan. Kolom itu hanya menunjukkan pertanyaan berikutnya dengan jelas: dari mereka yang tertarik, berapa yang terbantu?') },
      { id: 'dekat', title: 'Cari angka yang lebih dekat', body:
        p('Kembali ke alasan awal. Aplikasi ini dibuat supaya pemilik warung tidak lupa siapa yang berutang dan tidak sungkan menagih. Jadi kejadian yang membuktikannya kira-kira begini: sebuah warung mencatat utang, lalu menandainya lunas.',
          'Hitung berapa warung yang melakukannya. Jumlahnya mungkin 22. Dibandingkan 400, angka itu tampak menyedihkan, dan kamu akan tergoda menyembunyikannya. Tahan dulu. Dua puluh dua warung itu adalah orang yang bisa kamu telepon. Mereka tahu bagian mana yang menolong, dan mereka punya kenalan pemilik warung lain.',
          'Sisanya juga bisa ditelusuri. Mungkin banyak yang berhenti di layar pendaftaran karena diminta alamat surel, padahal sehari-hari mereka hanya memakai nomor HP. Temuan seperti itu ' + b('langsung menjadi pekerjaan') + ', dan pekerjaannya jauh lebih kecil daripada membangun fitur stok.') },
      { id: 'kapan', title: 'Kapan unduhan memang jawabannya', body:
        p('Angka ini punya tempat yang sah. Kalau kamu sedang menguji spanduk di pasar, unduhan dari daerah itu menunjukkan apakah spanduknya dilihat. Kalau unduhan mendadak nol, mungkin halaman aplikasimu bermasalah. Kalau kamu menyiapkan kapasitas server, jumlah pemasangan membantu menebak beban.',
          'Dalam semua contoh itu unduhan dipakai untuk menjawab pertanyaan tentang jangkauan. Di sana ia jujur dan cakap.',
          'Jadi biarkan grafiknya tetap ada. Geser sedikit dari tengah layar, dan taruh satu pertanyaan di sampingnya: hari ini berapa warung yang tidak jadi lupa? Grup kalian mungkin akan lebih sepi sebentar. Setelah itu percakapannya menjadi lebih menarik, karena yang dibahas adalah orang.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w12-08-grafiknya-dipajang-lalu-ada-yang-bertanya',
    title: 'Grafiknya Sudah Dipajang, Lalu Ada yang Bertanya',
    excerpt: '“Terus, mereka jadi belajar?” Satu pertanyaan ringan membuatmu terdiam di depan grafik yang menanjak. Ini yang bisa dilakukan sebelum membela diri.',
    tags: ['Metrik', 'Komunikasi'],
    lead: 'Mulutmu sudah terbuka untuk menjawab, dan di tengah jalan kamu sadar kalimatnya tidak ada. Orang yang bertanya bahkan tidak bermaksud menguji.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Grafik unduhan aplikasi latihan soal masuk kampus buatanmu dicetak dan ditempel di dinding ruang tamu. Garisnya bagus. Seorang bibi yang mampir berhenti di depannya, memiringkan kepala, lalu bertanya itu gambar apa.') +
        chat('Tiga pertanyaan di ruang tamu', 'Tidak ada istilah teknis satu pun, dan pertanyaan terakhir tetap yang paling sulit.',
          { who: 'Bibi', text: 'Ini gambar apa?' },
          { who: 'Kamu', text: 'Jumlah orang yang mengunduh aplikasiku.', me: true },
          { who: 'Bibi', text: 'Oh, banyak ya? Mereka jadi rajin belajar?' },
          { who: 'Kamu', text: 'Hmm. Belum tahu.', me: true }) +
        p('Versi kantornya juga ada. Kamu memperlihatkan grafik di rapat, lalu orang dari bagian keuangan bertanya dengan tulus, “Itu artinya apa buat pelanggan?” Ruangan hening sebentar, dan seseorang mengganti salindia.') +
        p('Bentuknya bisa berbeda, tetapi rasanya sama. Ada jeda satu dua detik, lalu dorongan kuat untuk mengatakan sesuatu yang terdengar pasti.') },
      { id: 'terjadi', title: 'Yang sebenarnya sedang terjadi', body:
        p('Orang yang tidak ikut membangun punya satu kelebihan: ia masih ingat tujuannya. Baginya, aplikasi latihan soal adalah alat supaya anak-anak belajar. Karena itu ia langsung menanyakan ujungnya.',
          'Kamu sudah berbulan-bulan berada di tengah. Hari-harimu berisi layar daftar, ukuran berkas, dan proses peninjauan toko aplikasi. Bagimu, berhasil terbit sudah merupakan gunung. Unduhan terasa seperti puncaknya, padahal dari sudut pandang bibi itu baru pintu masuk.',
          'Diam yang kamu rasakan muncul karena dua peta itu mendadak ditumpuk. Tidak ada yang salah dengan grafiknya. Hanya saja pertanyaannya berada satu halaman di belakangnya.') },
      { id: 'tanda', title: 'Refleks yang perlu dikenali', body:
        p('Tepat setelah diam itu, biasanya muncul salah satu kalimat pembelaan. Semuanya terdengar masuk akal:') +
        ul('“Ya pasti belajar lah, kan sudah mengunduh.” Kamu mengubah dugaan menjadi fakta karena terdesak.',
          '“Itu susah diukur.” Mungkin benar, tetapi kamu belum pernah mencobanya.',
          '“Bibi nggak ngerti, ini baru tahap awal.” Pertanyaannya kamu singkirkan bersama orangnya.',
          '“Nanti kalau penggunanya sudah banyak baru dilihat.” Jawabannya kamu titipkan pada masa depan.') +
        p('Kalau salah satunya sudah meluncur, tidak perlu panik. Cukup kenali bahwa kamu sedang melindungi rasa bangga. Rasa bangga itu boleh tetap ada, asal tidak dipakai menutup pertanyaan.',
          'Kamu juga masih bisa memperbaikinya di percakapan yang sama. “Tadi aku menjawab terlalu cepat. Sebenarnya aku belum melihat datanya.” Lawan bicaramu hampir pasti tidak keberatan. Yang sering terjadi, ia malah tertarik dan ikut menebak.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah pertanyaan itu', body:
        story('Dari terdiam ke tahu harus mencari apa', 'Waktu di sini contoh. Yang penting, pertanyaannya ditulis sebelum menguap.',
          { at: 'Menit 0–1', title: 'Akui saja', text: '“Belum tahu, pertanyaan bagus.” Kalimat ini lebih kuat daripada karangan.' },
          { at: 'Menit 1–3', title: 'Tulis kata-katanya', text: 'Salin persis: “Mereka jadi rajin belajar?” Jangan diterjemahkan ke istilah tim.', tag: 'kata aslinya' },
          { at: 'Menit 3–6', title: 'Tanya balik sedikit', text: '“Menurut Bibi, tandanya anak rajin belajar itu apa?”', mood: 'up' },
          { at: 'Menit 6–10', title: 'Cari jejaknya', text: 'Lihat apakah aplikasimu sudah mencatat latihan yang diselesaikan.', mood: 'up' }) +
        p('Menit ketiga sering memberi hadiah. Bibi mungkin menjawab, “Kalau besoknya buka lagi tanpa disuruh.” Tanpa satu pun kata teknis, ia baru saja memberimu calon ukuran yang lebih baik daripada unduhan.') +
        p('Kalau setelah dicari ternyata aplikasimu belum mencatat latihan yang selesai, itu juga temuan. Kamu jadi tahu pekerjaan kecil pertama yang perlu dikerjakan besok, dan alasannya bisa kamu jelaskan kepada siapa pun dengan satu kalimat dari ruang tamu.') },
      { id: 'grafik', title: 'Lalu grafiknya diapakan?', body:
        p('Tidak perlu dicopot dengan rasa malu. Tambahkan satu baris di bawahnya dengan pulpen: “Yang sudah menyelesaikan latihan pertama: ___.” Biarkan kosong sampai kamu punya angkanya.',
          'Ruang kosong di samping garis yang menanjak itu bekerja lebih baik daripada pengingat di kalender. Setiap orang yang lewat akan bertanya kenapa belum diisi.',
          'Di kantor, padanannya adalah satu kolom di salindia yang sama. Tulis “belum diukur” dengan terang. Orang lebih mudah mempercayai laporan yang menyebutkan apa yang belum diketahuinya.') },
      { id: 'batas', title: 'Tidak semua pertanyaan harus dituruti', body:
        p('Ada juga pertanyaan yang memang meleset. Seseorang bisa bertanya, “Kok belum ada yang lulus?” padahal ujiannya masih empat bulan lagi. Hasil sejauh itu dipengaruhi banyak hal di luar aplikasimu, dan menunggunya akan membuatmu buta terlalu lama.',
          'Dalam keadaan itu, ambil arahnya dan tolak jaraknya. Kelulusan memang tujuan. Yang bisa dilihat sekarang adalah langkah yang masuk akal menuju ke sana: latihan yang diselesaikan, pembahasan yang dibaca, kesalahan yang tidak terulang. Sampaikan hubungan itu dengan jujur sebagai dugaan. Bibi mungkin mengangguk, mungkin bertanya lagi. Dua-duanya berguna.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w12-09-unduhan-adalah-janji-belum-hasil',
    title: 'Unduhan Adalah Janji, Hasilnya Menyusul Belakangan',
    excerpt: 'Dari melihat tautan sampai benar-benar terbantu ada beberapa anak tangga. Tiap anak tangga punya angka sendiri, dan makin ke atas maknanya makin kuat.',
    tags: ['Metrik', 'Produk'],
    lead: 'Banyak orang membeli sepatu lari pada bulan Januari. Toko sepatu berhak merayakan penjualannya. Jantung para pembelinya masih menunggu kabar.',
    sections: [
      { id: 'prinsip', title: 'Dua kejadian yang jaraknya jauh', body:
        p('Mengunduh aplikasi berarti berkata, “Sepertinya ini bisa menolongku.” Itu sebuah janji kecil, dan yang berjanji adalah kedua pihak. Orang itu berjanji akan mencoba, aplikasimu berjanji akan berguna.',
          'Hasil baru terjadi ketika alasan aplikasimu dibuat benar-benar terwujud: obat diminum tepat waktu, tagihan terbayar, anak paham pecahan. Di antara janji dan hasil ada jarak, dan ' + b('di jarak itulah orang menghilang') + ' tanpa suara.',
          'Karena itu angka yang dekat dengan janji cenderung besar dan ramah. Angka yang dekat dengan hasil cenderung kecil dan jujur.') },
      { id: 'tangga', title: 'Anak tangga di antaranya', body:
        p('Ambil aplikasi pengingat obat untuk orang tua yang harus minum obat tekanan darah setiap hari. Perjalanannya bisa digambar seperti ini:') +
        fig('Dari tahu sampai terbantu', 'Setiap panah adalah tempat orang bisa berhenti. Hasilnya ada di kotak terakhir.',
          row(node('Unduh', 'memasang aplikasi'), arr(), node('Siapkan', 'memasukkan jadwal obat'), arr(), node('Pakai', 'menandai “sudah diminum”')),
          row(node('Ulangi', 'menandai lagi esoknya'), arr(), node('Terbantu', 'obat jarang terlewat', true))) +
        p('Orang bisa berhenti pada panah mana pun. Setelah mengunduh, ia bingung menulis dosis. Setelah menyiapkan, suara pengingatnya terlalu pelan. Setelah tiga hari, ia mematikan notifikasi karena bunyinya bersamaan dengan waktu salat.',
          'Kalau yang kamu lihat hanya kotak pertama, ketiga sebab itu tampak sama: tidak tampak sama sekali.') },
      { id: 'kenapa', title: 'Kenapa makin dekat makin berharga', body:
        p('Ada dua alasan. Pertama, angka yang dekat dengan hasil lebih sulit naik tanpa sebab yang baik. Unduhan bisa melonjak karena satu unggahan lucu. Jumlah orang yang menandai obatnya tujuh hari berturut-turut tidak akan melonjak hanya karena unggahan lucu.',
          'Kedua, ia menunjuk tempat yang harus diperbaiki. Kalau banyak yang mengunduh dan sedikit yang memasukkan jadwal, bagian yang perlu dibenahi adalah layar persiapannya. Tanpa anak tangga, reaksi paling umum adalah menambah promosi. Lebih banyak orang datang ke layar yang sama membingungkannya.') +
        dots('Seberapa dekat dengan orang yang terbantu', 'Titik ini penilaian untuk membandingkan, tanpa hasil pengukuran.',
          ['Tautan dilihat', 1, 'Mungkin hanya lewat.'],
          ['Aplikasi dipasang', 2, 'Ada niat untuk mencoba.'],
          ['Jadwal obat diisi', 3, 'Mau berusaha sedikit.'],
          ['Ditandai tujuh hari', 4, 'Sudah menjadi kebiasaan kecil.'],
          ['Obat memang diminum', 5, 'Inilah hasilnya, dan paling sulit dilihat.']) },
      { id: 'domain', title: 'Contoh dari posyandu', body:
        p('Kader posyandu membagikan undangan imunisasi ke rumah-rumah. Jumlah undangan yang tersebar menunjukkan kerja kadernya. Jumlah bayi yang datang menunjukkan undangannya sampai dan jadwalnya cocok. Jumlah bayi yang imunisasinya lengkap menunjukkan tujuan program tercapai.',
          'Kalau undangan banyak dan yang datang sedikit, mencetak undangan lagi belum tentu menolong. Mungkin jadwalnya jatuh pada jam kerja, atau tempatnya jauh. Kader berpengalaman akan bertanya ke beberapa ibu sebelum kembali ke tukang fotokopi.',
          'Ketiga angka itu semuanya benar. Mereka hanya menjawab pertanyaan yang berbeda, dan kekacauan dimulai saat yang pertama dipakai menjawab yang ketiga.') },
      { id: 'retak', title: 'Di mana prinsip ini retak', body:
        p('Angka yang dekat dengan hasil juga bisa menipu. Tombol “sudah diminum” dapat ditekan tanpa meminum obatnya, terutama kalau ada anak yang memantau dari jauh. Yang kamu catat tetap sebuah tindakan di layar. Sesekali kamu perlu bertanya langsung.',
          'Ada juga hasil yang terlalu lambat untuk dijadikan pegangan harian. Tekanan darah yang stabil baru terlihat setelah lama, dan dipengaruhi makan, tidur, serta dokter. Aplikasimu tidak pantas mengklaimnya sendirian. Pilih anak tangga yang cukup dekat dengan hasil dan cukup cepat terlihat.',
          'Terakhir, jumlah kecil mudah bergoyang. Dengan sepuluh pengguna, perbedaan dua orang belum bercerita banyak. Pada tahap itu, menelepon mereka lebih menjelaskan daripada persentase.') +
        p('Keterbatasan itu tidak membatalkan tangganya. Ia hanya mengingatkan bahwa setiap anak tangga adalah wakil dari kenyataan, dan wakil perlu dicocokkan dengan orang aslinya dari waktu ke waktu.') },
      { id: 'pakai', title: 'Gambar tanggamu', body:
        p('Ambil kertas dan tulis hasil yang kamu inginkan di paling atas, memakai bahasa orang yang memakainya. Tulis “mengunduh” di paling bawah. Isi tiga atau empat anak tangga di antaranya.',
          'Lingkari anak tangga tertinggi yang sudah bisa kamu hitung hari ini. Itu angka terbaik yang kamu punya sekarang. Satu anak tangga di atasnya adalah hal berikutnya yang layak dicatat, tentu dengan memberi tahu penggunanya.',
          'Gambar yang sama berguna saat berbicara dengan orang lain. Ketika seseorang bertanya “sudah berapa penggunanya?”, tunjuk anak tangga yang ia maksud lebih dulu. Dua orang bisa menyebut angka yang jauh berbeda dan sama-sama jujur, hanya karena berdiri di anak tangga yang berlainan.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w12-10-mumpung-ramai-tambah-fitur-besar',
    title: 'Mitos: Mumpung Ramai, Tambah Fitur Besar',
    excerpt: 'Lonjakan pengguna terasa seperti lampu hijau untuk semua ide yang tertunda. Padahal tamu yang baru datang masih mencari pintu kamar mandi di rumahmu.',
    tags: ['Produk', 'Prioritas'],
    lead: 'Warung makan yang mendadak antre panjang jarang membutuhkan menu ke-41. Yang dibutuhkan antrean itu biasanya kursi, nasi yang cukup, dan kasir yang tidak bingung.',
    sections: [
      { id: 'tarik', title: 'Kenapa rasanya harus sekarang', body:
        p('Aplikasi arisan buatanmu dibicarakan di sebuah grup besar. Dalam dua hari penggunanya berlipat. Ibu-ibu membuat kelompok, mengundi giliran, mencatat setoran. Di tengah keramaian itu kamu teringat satu ide yang sudah lama disimpan: fitur tabungan bersama, lengkap dengan target dan grafik.',
          'Alasannya terdengar kuat. Perhatian orang sedang tertuju kepadamu. Besok mereka mungkin sudah lupa. Pesaing bisa meniru. Lagi pula semangatmu sedang tinggi, dan semangat adalah bahan bakar yang mahal.',
          'Mitos ini menarik karena separuhnya benar. Kesempatan memang ada batas waktunya. Yang keliru adalah tebakan tentang ' + b('kesempatan untuk apa') + '.') },
      { id: 'tamu', title: 'Apa yang dilakukan orang yang baru datang', body:
        p('Pengguna baru tidak membandingkan aplikasimu dengan rencana di kepalamu. Mereka tidak tahu fitur tabungan itu ada di daftar. Mereka sedang mencoba melakukan satu hal, membuat kelompok arisan, dan mereka memberimu beberapa menit untuk membuktikan bahwa itu mudah.',
          'Keramaian juga mengubah siapa yang datang. Dua puluh pengguna pertamamu mungkin teman yang sabar dan bisa bertanya langsung. Rombongan berikutnya memakai HP yang lebih lama, jaringan yang lebih lambat, dan tidak punya nomor teleponmu. Hal yang kemarin terasa lancar mendadak punya lubang di mana-mana.') +
        halve('Rombongan yang menyusut', 'Angka contoh. Setiap baris adalah tempat yang bisa diperbaiki tanpa fitur baru.',
          [100, 'membuka aplikasi pertama kali'],
          [58, 'selesai mendaftar'],
          [31, 'berhasil membuat atau masuk kelompok'],
          [14, 'mencatat setoran pertama']) +
        p('Fitur tabungan bersama baru akan dilihat oleh orang yang lolos sampai baris terakhir. Untuk 86 orang lainnya, pekerjaanmu selama tiga pekan ke depan tidak pernah ada.') },
      { id: 'harga', title: 'Harga yang dibayar', body:
        p('Fitur besar menarik tenaga dari tempat yang sedang paling membutuhkannya. Saat kamu tenggelam di layar tabungan, pesan seperti “kok nama saya muncul dua kali di undian?” menunggu tanpa jawaban. Padahal orang yang baru kenal sedang membentuk kesan, dan jawaban yang cepat ikut menentukannya.',
          'Fitur itu juga menambah hal yang bisa rusak, tepat ketika paling banyak orang yang akan merasakannya. Menu bertambah, layar depan makin penuh, dan orang yang tadinya hanya bingung di satu tempat kini bisa tersesat di dua tempat.',
          'Kerugian terakhir baru terasa belakangan. Kalau pekan berikutnya pengguna turun, kamu tidak tahu sebabnya. Apakah rombongan itu memang hanya penasaran, atau fitur barunya mengganggu? Dua kejadian besar bercampur di waktu yang sama.') +
        p('Ada pula harga untuk rekan setim. Mereka diminta berlari ke arah baru sebelum sempat membereskan yang baru saja diluncurkan, dan utang pekerjaan itu akan ditagih pada waktu yang tidak bisa dipilih.') },
      { id: 'ganti', title: 'Yang lebih layak dilakukan saat ramai', body:
        p('Anggap keramaian sebagai kesempatan belajar yang jarang datang. Biasanya kamu kekurangan orang baru untuk diamati, dan sekarang mereka datang sendiri.') +
        table(['Dorongan', 'Ganti dengan'],
          ['Bangun tabungan bersama', 'Betulkan layar yang paling banyak ditinggalkan'],
          ['Umumkan fitur berikutnya', 'Balas semua pesan dalam sehari'],
          ['Rapat ide', 'Tonton tiga orang baru membuat kelompok'],
          ['Tambah promosi', 'Pastikan server dan pencatatan kuat']) +
        p('Idenya tidak perlu dibuang. Tulis satu halaman: masalah siapa yang diselesaikan, dan bukti apa yang akan membuatmu yakin. Beri tanggal untuk membacanya lagi, misalnya sepuluh hari dari sekarang. Semangatmu tersimpan, dan keputusan akan diambil dengan keterangan yang lebih banyak.') },
      { id: 'uji', title: 'Uji cepat sebelum memulai fitur besar', body:
        p('Kalau tarikannya masih kuat, jawab empat pertanyaan ini dengan jujur:') +
        ol('Apakah ada pengguna yang memintanya dengan menceritakan kejadian?',
          'Apakah orang yang datang beberapa hari lalu masih memakai aplikasinya hari ini?',
          'Apakah masalah yang dilaporkan pengguna baru sudah ditangani?',
          'Kalau keramaian ini hilang besok, apakah aku tetap ingin membangunnya?') +
        p('Empat kali “ya” adalah alasan yang bagus untuk mulai. Satu “tidak” pada pertanyaan kedua saja sudah cukup untuk menunda.') +
        p('Pertanyaan keempat menguji dorongan yang lain. Kalau tanpa penonton idenya kehilangan daya tarik, mungkin yang kamu kejar adalah tepuk tangannya. Itu wajar, hanya saja tiga pekan kerja adalah harga yang mahal untuk sebuah tepuk tangan.') },
      { id: 'benar', title: 'Kapan mitos ini benar', body:
        p('Ada keramaian yang memang meminta fitur. Kalau puluhan orang datang karena mengira aplikasimu bisa mengirim pengingat setoran, dan ternyata belum bisa, mereka tersandung pada kekurangan yang nyata. Membangunnya cepat adalah jawaban atas kebutuhan yang mereka bawa sendiri.',
          'Ada pula musim yang tidak bisa digeser. Aplikasi zakat yang belum punya kalkulator menjelang akhir Ramadan kehilangan setahun kalau menunggu.',
          'Kesamaan kedua contoh itu: permintaannya datang dari luar dan bentuknya spesifik. Ide yang sudah lama tersimpan di lacimu lalu kebetulan bertemu keramaian termasuk jenis lain. Ia boleh menunggu sampai antrean di kasir selesai dilayani.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w12-11-menemukan-peristiwa-yang-berarti',
    title: 'Menemukan Satu Peristiwa yang Membuktikan Aplikasimu Berguna',
    excerpt: 'Lima langkah dari satu kalimat kosong sampai angka yang bisa dibandingkan dengan unduhan, dikerjakan utuh pada aplikasi bank sampah di tingkat kampung.',
    tags: ['Metrik', 'Analitik'],
    lead: 'Alat analitik bisa mencatat setiap ketukan jari. Ia tidak bisa memberitahumu ketukan mana yang berarti. Bagian itu dikerjakan dengan kertas, sebelum satu baris kode pun ditulis.',
    sections: [
      { id: 'kalimat', title: 'Langkah 1: lengkapi kalimatnya', body:
        p('Kita pakai aplikasi bank sampah. Warga menyetor botol dan kardus ke pos, petugas menimbang, lalu saldonya bertambah. Aplikasi ini dibuat karena warga sering tidak tahu berapa saldonya, dan sebagian berhenti menyetor karena merasa tidak mendapat apa-apa.',
          'Sekarang selesaikan kalimat ini: ' + b('“Aplikasiku berguna kalau hari ini seseorang ___.”')) +
        ul('Percobaan pertama: “…membuka aplikasi.” Terlalu jauh. Membuka bisa berarti bingung.',
          'Percobaan kedua: “…peduli lingkungan.” Terlalu besar. Tidak ada yang bisa melihatnya terjadi pada hari Selasa.',
          'Percobaan ketiga: “…menyetor sampah dan melihat saldonya bertambah.” Ini kejadian, dan orangnya bisa ditunjuk.') +
        p('Ujiannya sederhana. Kalau kamu berdiri di pos, bisakah kamu menunjuk seseorang dan berkata “nah, barusan terjadi”? Kalau bisa, kalimatmu sudah cukup konkret.') },
      { id: 'tindakan', title: 'Langkah 2: cari tindakan terdekat', body:
        p('Peristiwa di dunia nyata perlu wakil di dalam aplikasi. Tulis beberapa calon, lalu nilai seberapa dekat ia dengan kalimat tadi dan seberapa mudah ia muncul tanpa peristiwa aslinya.') +
        table(['Calon tindakan', 'Seberapa dekat', 'Bisa menipu kalau…'],
          ['Aplikasi dibuka', 'Jauh', 'Orang hanya penasaran'],
          ['Halaman saldo dilihat', 'Sedang', 'Dilihat karena merasa ada yang salah'],
          ['Setoran dikonfirmasi petugas', 'Dekat', 'Petugas mencatat ganda'],
          ['Saldo ditarik', 'Dekat, tetapi jarang', 'Terjadi hanya beberapa bulan sekali']) +
        p('Pilihan yang masuk akal adalah setoran yang dikonfirmasi petugas. Ia sudah melibatkan dua orang dan satu timbangan, jadi sulit muncul tanpa kejadian nyata. Penarikan saldo juga kuat, hanya terlalu jarang untuk dilihat setiap pekan.') },
      { id: 'catat', title: 'Langkah 3: pastikan tercatat dengan benar', body:
        p('Periksa dulu apakah datanya sudah ada. Setoran kemungkinan besar sudah tersimpan di basis data karena memengaruhi saldo. Kalau begitu, kamu tidak perlu memasang alat pelacak apa pun. Cukup hitung dari sana.',
          'Kalau belum ada, buat catatan sekecil mungkin:') +
        pre('peristiwa : setoran_dikonfirmasi\nwaktu     : 2027-03-23T09:14:00+07:00\npengguna  : u_1042   (kode acak)\npos       : pos_03') +
        p('Isinya tidak memuat nama, nomor telepon, atau lokasi rumah, karena pertanyaanmu tidak membutuhkannya. Sebutkan pencatatan ini di kebijakan privasi dengan bahasa biasa, dan minta persetujuan kalau aturan yang berlaku di tempatmu mengharuskannya.',
          'Setelah itu uji sendiri. Lakukan satu setoran percobaan, lalu lihat apakah tepat satu catatan muncul. Tombol yang ditekan dua kali karena jaringan lambat tidak boleh menjadi dua setoran.') },
      { id: 'banding', title: 'Langkah 4: bandingkan dengan unduhan', body:
        p('Ambil rentang waktu yang sama untuk keduanya. Misalnya dalam satu pekan ada 180 orang baru yang memasang aplikasi, dan 27 di antaranya melakukan setoran yang dikonfirmasi. Hitung orangnya, jangan hitung setorannya. Satu warga rajin yang menyetor sepuluh kali tetap satu orang yang terbantu.') +
        vs('Satu pekan, dua cara bercerita', 'Unduhan', 'Setoran dikonfirmasi',
          ['180 orang', '27 orang'],
          ['Tautannya menyebar', 'Pos dan aplikasinya bekerja'],
          ['Enak dipajang', 'Bisa ditelepon satu per satu']) +
        p('Angka 27 dari 180 berarti 15 persen. Jangan langsung menyebutnya buruk. Kamu belum punya pembanding, dan sebagian warga mungkin baru akan menyetor pada jadwal pos berikutnya.') +
        p('Tulis kedua angka itu di satu baris bersama tanggalnya. Lakukan lagi pekan berikutnya dengan cara hitung yang sama persis. Mulai baris kedua, kamu bisa bertanya apakah jaraknya menyempit, dan pertanyaan itu jauh lebih berguna daripada menebak apakah 15 persen terdengar bagus.') },
      { id: 'jarak', title: 'Langkah 5: telusuri jaraknya', body:
        p('Sekarang tanyakan apa yang terjadi pada 153 orang lainnya. Mulai dari dugaan yang paling murah diperiksa. Apakah mereka selesai mendaftar? Apakah ada pos di dekat rumah mereka? Apakah jadwal posnya terlihat di aplikasi?',
          'Telepon lima orang di antaranya. Sangat mungkin kamu mendengar sesuatu yang tidak ada di data, misalnya warga mengira sampahnya akan dijemput. Kalau tiga dari lima berkata begitu, kalimat di layar depan perlu diubah, dan pekerjaannya bisa selesai dalam sehari.') +
        p('Kelompokkan alasannya menjadi tiga: belum paham, belum sempat, dan memang tidak butuh. Kelompok pertama tugasmu sepenuhnya. Kelompok kedua mungkin tertolong oleh pengingat jadwal pos. Kelompok ketiga boleh dilepas dengan tenang, dan mereka sebaiknya tidak membuatmu mengubah aplikasinya.') },
      { id: 'salin', title: 'Periksa pilihanmu', body:
        checks('Peristiwa yang layak dipakai',
          'Bisa ditunjuk saat terjadi di dunia nyata',
          'Berhubungan langsung dengan alasan aplikasi dibuat',
          'Sulit muncul tanpa kejadian aslinya',
          'Cukup sering terjadi untuk dilihat berkala',
          'Dihitung per orang dan diuji dengan satu percobaan',
          'Dicatat tanpa data pribadi yang tidak diperlukan') +
        p('Kalau aplikasimu melayani dua pihak, seperti petugas dan warga, buat satu kalimat untuk masing-masing. Kalimat yang dipaksa melayani keduanya biasanya kabur. Dan bila setahun lagi alasan aplikasinya berubah, ulangi dari langkah pertama. Peristiwa yang berarti ikut pindah bersama tujuannya.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w12-12-pertanyaan-polos-yang-membuatmu-terdiam',
    title: 'Pertanyaan Polos Mana yang Pernah Membuatmu Terdiam?',
    excerpt: 'Orang tua, pasangan, atau anak kecil kadang menanyakan hal yang tidak berani ditanyakan tim. Buka lagi pertanyaan itu dan lihat apa yang ditunjuknya.',
    tags: ['Refleksi', 'Produk'],
    lead: '“Kalau semua orang sudah punya buku, kenapa harus pakai HP?” Anak kecil yang bertanya itu sudah kembali main lego. Kamu masih memikirkannya di perjalanan pulang.',
    sections: [
      { id: 'cari', title: 'Temukan pertanyaannya', body:
        p('Coba ingat satu pertanyaan sederhana tentang pekerjaanmu yang datang dari orang di luar bidangmu. Mungkin dari orang tua saat makan malam, dari pasangan yang mendengar kamu mengeluh, atau dari sopir yang menemanimu dalam macet.',
          'Cirinya: kalimatnya pendek, tidak memakai istilah, dan kamu butuh beberapa detik sebelum menjawab. Bisa jadi jawabanmu waktu itu panjang sekali. Jawaban yang memanjang juga bentuk terdiam, hanya suaranya lebih ramai.',
          'Tulis pertanyaannya persis seperti yang kamu ingat. Kalau ada beberapa, pilih yang masih mengganjal.') +
        p('Kalau tidak ada yang muncul, mungkin sudah lama kamu tidak menceritakan pekerjaanmu kepada orang luar. Itu juga jawaban, dan mudah diperbaiki malam ini saat makan.') },
      { id: 'tunjuk', title: 'Ke mana pertanyaan itu menunjuk?', body:
        p('Pertanyaan polos biasanya mengenai salah satu dari empat tempat. Cocokkan milikmu.') +
        table(['Bunyinya mirip', 'Tempat yang disentuh'],
          ['“Itu buat siapa?”', 'Orang yang dilayani belum jelas'],
          ['“Terus gunanya apa?”', 'Hasilnya belum bisa disebutkan'],
          ['“Kok nggak begini saja?”', 'Ada cara lebih mudah yang belum dibahas'],
          ['“Kenapa kamu yang capek?”', 'Bebannya jatuh di tempat yang keliru']) +
        p('Kalau pertanyaanmu jatuh di baris pertama atau kedua, ia sedang menyentuh dasar pekerjaannya. Kalau di baris ketiga, mungkin ada jawaban teknis yang bagus, dan mungkin juga ada kebiasaan yang sudah lama tidak diperiksa.',
          'Baris keempat sering datang dari orang yang menyayangimu. Ia tidak bertanya tentang produk sama sekali, dan tetap layak dijawab.') },
      { id: 'jawabmu', title: 'Apa yang kamu katakan waktu itu?', body:
        p('Sekarang ingat jawabanmu. Tidak perlu malu, semua orang punya versinya sendiri. Baca pelan-pelan apa yang mungkin sedang kamu lindungi:') +
        ul(b('Kamu menjelaskan teknologinya.') + ' Kamu berpindah ke wilayah tempat kamu pasti menang. Pertanyaan tentang guna dijawab dengan cara kerja.',
          b('Kamu tertawa lalu mengganti topik.') + ' Pertanyaannya terasa terlalu dekat, dan kamu butuh waktu.',
          b('Kamu berkata “ya memang diminta begitu”.') + ' Alasannya kamu titipkan kepada orang lain, bisa jadi sudah sejak awal proyek.',
          b('Kamu berkata “belum tahu”.') + ' Kamu memilih jujur. Lihat apakah setelah itu kamu benar-benar mencari tahu.') +
        p('Jawaban mana pun yang muncul tidak menentukan mutu dirimu. Ia hanya memperlihatkan pintu mana yang biasa kamu pakai untuk keluar dari percakapan.') +
        p('Coba tebak juga apa yang sebenarnya ingin diketahui penanyanya. Orang tua yang bertanya “itu laku nggak?” bisa jadi sedang menanyakan apakah kamu baik-baik saja. Pertanyaan yang terdengar seperti urusan produk kadang membawa kekhawatiran yang lebih dekat.') },
      { id: 'kenapa', title: 'Kenapa tim jarang menanyakannya', body:
        p('Rekan kerjamu mungkin pernah memikirkan hal yang sama. Mereka tidak mengucapkannya karena beberapa sebab yang bisa dimaklumi. Proyeknya sudah berjalan, anggarannya sudah keluar, dan mempertanyakan dasar terasa seperti menyalahkan seseorang. Ada juga yang mengira semua orang lain sudah tahu jawabannya.',
          'Orang luar tidak menanggung beban itu. Ia tidak ikut rapat, tidak tahu siapa yang mengusulkan, dan tidak akan kehilangan apa pun kalau terdengar bodoh. Posisi seperti itu langka di kantor, jadi sayang kalau suaranya dibuang.') +
        quote('Coba di rapat berikutnya: “Kalau keponakanku bertanya fitur ini buat apa, kita jawab apa?” Meminjam mulut orang lain membuat pertanyaannya terdengar ringan, dan tetap sampai.') },
      { id: 'ulang', title: 'Jawab lagi hari ini', body:
        p('Pertanyaan yang sama, dijawab hari ini, sering menghasilkan kalimat yang berbeda. Beri dirimu tiga aturan: dua kalimat saja, tanpa istilah teknis, dan harus ada satu orang di dalamnya.',
          'Contoh untuk pertanyaan tentang buku dan HP tadi: “Buku catatan servis di bengkel itu sering kena oli dan hilang. Dengan aplikasi ini, montir tahu oli motormu terakhir diganti kapan walaupun kamu datang tanpa membawa apa-apa.”',
          'Kalau dua kalimat itu mengalir, kamu punya jawaban yang bisa dipakai di mana saja: halaman depan aplikasi, presentasi, obrolan keluarga. Kalau macet, perhatikan di kata ke berapa macetnya. Macet pada orangnya berarti kamu perlu bertemu calon pemakai. Macet pada manfaatnya berarti kamu perlu melihat mereka memakainya.') },
      { id: 'langkah', title: 'Kembali ke orang yang bertanya', body:
        p('Langkah berikutnya kecil dan agak canggung. Hubungi orang itu dan katakan, “Pertanyaanmu waktu itu masih kupikirkan. Sekarang jawabanku begini.” Bacakan dua kalimatmu, lalu dengarkan pertanyaan susulannya.',
          'Pertanyaan susulan biasanya lebih tajam, karena sekarang ia paham sedikit. Catat juga yang itu.',
          'Kalau orangnya sudah tidak bisa ditemui, cari penggantinya: siapa pun yang tidak bekerja di bidangmu dan cukup santai untuk berkata “aku nggak ngerti”. Sekali sebulan, perlihatkan apa yang sedang kamu buat dan ' + b('biarkan ia bertanya lebih dulu') + '.') },
    ],
  },
];
