import { p, ul, ol, b, c, table, vs, checks, story, chat, hub, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w21-prolog-senin-tanpa-kambing-hitam',
    title: 'Senin Tanpa Kambing Hitam',
    excerpt: 'Gangguannya selesai hari Jumat, tetapi pelajarannya baru dicari hari Senin. Prolog tentang rapat yang bisa berakhir dengan satu nama, atau satu perbaikan.',
    tags: ['Insiden', 'Budaya Tim'],
    lead: 'Sistem yang rusak bisa dipulihkan dalam satu sore. Yang lebih sulit adalah duduk bersama setelahnya, membicarakan apa yang terjadi, dan keluar dari ruangan dengan sistem yang lebih kuat serta orang yang masih saling percaya.',
    sections: [
      { id: 'senin', title: 'Pukul sembilan, dan tidak ada yang menyentuh kue', body:
        p('Bayangkan kamu bekerja di tim yang mengurus aplikasi parkir. Jumat sore kemarin, palang keluar di lima gedung menolak orang yang sudah membayar. Setelah sekitar satu setengah jam, versi lama dipasang kembali dan antrean mobil terurai. Penyebabnya juga sudah ketemu. Ada pengaturan berisi angka 15. Versi lama membacanya sebagai menit, versi baru membacanya sebagai detik. Orang yang baru membayar punya waktu lima belas detik untuk sampai ke palang.',
          'Sekarang Senin pagi. Lima orang duduk mengelilingi meja, dan di tengahnya ada kue yang plastiknya masih tertutup. Orang yang menulis perubahan memilih kursi paling ujung. Yang lain mendadak rajin memeriksa laptop. Jumat lalu kalian bekerja bahu-membahu. Pagi ini semua orang tampak menunggu giliran dipanggil.',
          'Belum ada yang dituduh. Tetapi hampir semua orang di ruangan itu pernah mengikuti rapat yang berakhir dengan satu nama, dan tubuh mereka masih ingat.',
          'Rapat ini bisa berjalan ke dua arah. Tulisan ini mengikuti keduanya, lalu menunjukkan di mana persisnya jalan itu bercabang.') +
        story('Peta perjalanan', 'Enam gagasan dari satu pagi. Setiap bagian punya artikel lanjutan yang lebih dalam.',
          { at: '1', title: 'Ruangan yang sunyi', text: 'Orang membawa ingatan rapat lama.', mood: 'down' },
          { at: '2', title: '“Siapa yang mengubah ini?”', text: 'Enam menit, satu nama, dan rasa selesai.', tag: 'jebakan', mood: 'down' },
          { at: '3', title: 'Potongan yang disimpan', text: 'Yang lain memilih diam, dengan alasan yang masuk akal.', mood: 'down' },
          { at: '4', title: '“Bagaimana bisa?”', text: 'Dua kata yang mengubah arah.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Urutan di papan', text: 'Lima ingatan menjadi satu cerita.', mood: 'up' },
          { at: '6', title: 'Satu perbaikan', text: 'Dengan nama, tenggat, dan bukti.', mood: 'up' }) },
      { id: 'enam-menit', title: 'Arah pertama: selesai dalam enam menit', body:
        chat('Pukul 09.03', 'Nada bicaranya biasa. Tidak ada yang marah.',
          { who: 'Kepala divisi', text: 'Siapa yang mengubah ini?' },
          { who: 'Programmer', text: 'Saya, Bu.' },
          { who: 'Kepala divisi', text: 'Kenapa tidak dicek dulu?' },
          { who: 'Programmer', text: 'Sudah, di server uji jalan. Saya kurang teliti. Lain kali saya lebih hati-hati.' }) +
        p('Pertanyaannya wajar. Kepala divisi baru membaca ringkasan dan ingin tahu harus bertanya kepada siapa. Jawabannya pun jujur. Dalam enam menit rapat sudah punya semua yang biasanya dicari orang: penyebab, pelaku, dan janji.',
          'Di layar tertulis kesimpulan yang rapi: programmer akan lebih teliti. Coba uji kalimat itu. Enam bulan lagi orang lain mengubah pengaturan lain. Ia juga teliti. Ia juga mencoba di server uji, dan server uji juga berkata semuanya baik. Apa yang akan menghentikannya?',
          'Tidak ada. Pengaturannya masih berupa angka tanpa satuan. Daftar langkah rilis masih tidak menyebut pengaturan. Satu-satunya yang berubah sejak Jumat adalah seseorang sekarang takut.') },
      { id: 'diam', title: 'Yang tidak terdengar di ruangan itu', body:
        p('Sementara semua orang mengangguk, ada tiga potongan cerita yang tidak keluar.') +
        hub('Tiga orang yang memilih diam', 'Tidak ada yang berbohong. Tidak ada yang bertanya juga.', 'Palang menolak', 'di meja hanya ada satu nama',
          ['Yang memasang versi', 'ada catatan “ubah jadi 900” di baris terakhir, tidak terbaca'],
          ['Yang menulis', 'server uji sudah ia ganti dengan tangan, dan lupa bilang'],
          ['Yang menyetujui', 'hanya memeriksa kode, lalu berkata “di sini normal”']) +
        p('Kalau ketiganya diletakkan di meja, gambarnya langsung jelas. Peringatannya sebenarnya ada. Server uji tidak lagi sama dengan server sungguhan, sehingga percobaan di sana selalu lolos. Pemeriksaan kode tidak menyentuh pengaturan sama sekali.',
          'Kenapa tidak diucapkan? Karena mereka baru saja menyaksikan apa yang terjadi pada orang yang mengangkat tangan. Diam adalah pilihan yang masuk akal di ruangan seperti itu. Pertanyaan yang diajukan membuat jawaban lengkap terasa berbahaya, dan tim membayarnya dengan kehilangan petunjuk paling penting.') },
      { id: 'belok', title: 'Titik beloknya: satu orang mulai dari dirinya', body:
        p('Sekarang bayangkan orang yang menyetujui perubahan itu berdiri dan berkata, “Boleh kuulang pertanyaannya? Aku yang menyetujui perubahan ini. Aku membaca kodenya dan tidak bertanya soal pengaturan di server.” Lalu ia menulis di papan: ' + b('bagaimana bisa angka 15 berarti menit di satu tempat dan detik di tempat lain, tanpa satu pun dari kita tahu?'),
          'Dua hal terjadi bersamaan. Orang yang posisinya cukup aman bercerita lebih dulu, sehingga kejujuran tidak lagi terasa seperti maju ke depan regu tembak. Dan pertanyaannya berubah bentuk. “Siapa” hanya punya tempat untuk satu nama. “Bagaimana bisa” punya tempat untuk catatan yang terlewat, server uji yang berbeda, dan daftar rilis yang bolong.',
          'Tidak lama kemudian terdengar suara pelan dari sisi meja. “Sebenarnya ada catatannya.” Dua potongan yang tersimpan sejak Jumat keluar dalam satu menit, tanpa paksaan.') +
        vs('Dua rapat, kejadian yang sama', 'Mencari pelaku', 'Mencari celah',
          ['Enam menit', 'Sekitar dua jam'],
          ['Satu orang bicara', 'Semua orang membawa potongan'],
          ['“Akan lebih teliti”', 'Urutan kejadian yang lengkap'],
          ['Celahnya masih ada', 'Satu celah ditutup dan diuji'],
          ['Orang belajar diam', 'Orang belajar bercerita']) },
      { id: 'papan', title: 'Lima ingatan di satu papan', body:
        p('Dari sana kalian menulis urutannya bersama. Aturannya satu: apa yang terjadi, dan apa yang diketahui orang saat itu, tanpa kata “seharusnya”. Mulainya dari hari Rabu, ketika satuannya diganti supaya seragam. Hari Kamis disetujui. Jumat 15.40 dipasang.',
          'Pukul 15.46 gerbang mencatat penolakan pertama. Pukul 16.10 pesan pertama dari pengelola gedung masuk. Orang dari layanan pelanggan, yang sejak tadi diam, menunjuk jarak di antara keduanya. Dua puluh empat menit. Selama itu sistem sudah tahu dan manusianya belum.',
          'Tidak seorang pun pernah melihat hari Jumat itu secara utuh sebelum pagi ini. Setiap orang hanya memegang bagiannya, dan masalahnya tinggal di sambungan antarbagian. Harganya dua jam kerja lima orang, ditambah beberapa menit yang tidak nyaman. Sebagai gantinya, kalian mendapat sesuatu yang tidak akan pernah muncul dari catatan server saja.') },
      { id: 'satu', title: 'Dari sebelas usul menjadi satu', body:
        p('Papan yang lengkap melahirkan sebelas usul. Semuanya masuk akal, dan kamu tahu nasib daftar sepanjang itu. Maka kalian memilih satu: pengaturannya diganti nama menjadi ' + c('masa_keluar_detik') + ', dan server menolak menyala kalau pengaturan itu tidak ada.') +
        fig('Kesalahan yang sama, akhir yang berbeda', 'Lupa tetap mungkin terjadi. Akibatnya yang berubah.',
          row(node('Seseorang lupa mengisi'), arr(), node('Server menolak menyala', 'pesannya menyebut nama pengaturan', true), arr(), node('Versi lama tetap jalan', 'tidak ada mobil tertahan'))) +
        p('Ada satu nama yang mengerjakan, ada tenggat, dan ada cara membuktikannya: hapus pengaturan itu di server uji, lalu lihat apakah server sungguh menolak. Sepuluh usul lain dicatat sebagai usul, tanpa janji.',
          'Perhatikan bahwa tidak ada orang yang harus menjadi lebih teliti. Orang tetap boleh lelah, terburu-buru, dan lupa membaca baris terakhir. Sistemnya yang sekarang mengingatkan.') },
      { id: 'batas', title: 'Yang tidak dijanjikan cara ini', body:
        p('Pembahasan tanpa menyalahkan sering dikira membebaskan orang dari tanggung jawab. Kenyataannya ia meminta lebih banyak: bercerita dengan lengkap, menjelaskan kenapa langkahnya masuk akal waktu itu, lalu ikut memperbaiki sampai terbukti.',
          'Cara ini tidak cocok untuk semua hal. Gangguan kecil yang tidak dirasakan siapa pun cukup dicatat dua baris. Pelanggaran yang disengaja punya jalurnya sendiri, dan jangan disamarkan sebagai rapat belajar.') +
        table(['Kalau di timmu...', 'Mulai dari gagasan'],
          ['Suasana rapat setelah gangguan terasa kaku', '1. Ruangan yang sunyi'],
          ['Laporan penuh kata “lebih teliti”', '2. Pertanyaan “siapa”'],
          ['Fakta penting baru keluar di lorong', '3. Potongan yang disimpan'],
          ['Orang membela diri setiap kali ditanya', '4. “Bagaimana bisa”'],
          ['Setiap orang punya versi cerita sendiri', '5. Urutan di papan'],
          ['Usul banyak, yang jadi sedikit', '6. Satu perbaikan']) +
        p('Rapat berikutnya di timmu akan dimulai dengan satu kalimat, dan sangat mungkin kamu yang mengucapkannya. Sambil memikirkan bunyinya, buka saja dulu plastik kuenya.') }
    ]
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w21-38-satu-halaman-setelah-insiden',
    title: 'Satu Halaman untuk Rapat Setelah Gangguan',
    excerpt: 'Ringkasan enam gagasan, kalimat siap pakai, dan daftar periksa dari undangan sampai perbaikan terbukti. Simpan sebelum gangguan berikutnya datang.',
    tags: ['Ringkasan', 'Insiden'],
    lead: 'Setelah gangguan, tidak ada orang yang sempat membaca panduan panjang. Halaman ini dibuat untuk dibuka pada malam sebelum rapat, ketika kamu lelah dan harus menulis undangannya.',
    sections: [
      { id: 'inti', title: 'Intinya dalam satu perbandingan', body:
        p('Palang parkir menolak mobil karena angka 15 dibaca sebagai detik. Rapat yang mencari pelaku berakhir dengan janji untuk lebih teliti. Rapat yang mencari celah berakhir dengan pengaturan bernama ' + c('masa_keluar_detik') + ' dan server yang menolak menyala tanpanya. Kejadiannya sama, orangnya sama. Pertanyaan pertamanya yang berbeda.') +
        fig('Alur satu rapat yang berguna', 'Kotak yang disorot adalah tempat arah rapat paling sering ditentukan.',
          row(node('Buka', 'tujuan dan bagianmu sendiri', true), arr(), node('Tanya', 'bagaimana bisa?'), arr(), node('Susun', 'urutan bersama'), arr(), node('Pilih', 'satu perbaikan'))) },
      { id: 'enam', title: 'Enam gagasan dan kalimatnya', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Ruangan sunyi', 'Orang datang dengan ingatan rapat lama.', '“Kita mencari celah di cara kerja kita.”'],
          ['Pertanyaan “siapa”', 'Sebuah nama menghentikan pencarian.', '“Kalau orangnya diganti, apa masih bisa terjadi?”'],
          ['Potongan disimpan', 'Hening belum tentu berarti lengkap.', '“Apa yang kamu lihat di layarmu waktu itu?”'],
          ['Bagaimana bisa', 'Jawabannya berupa urutan yang bisa diperbaiki.', '“Bagaimana ini bisa sampai ke pengguna?”'],
          ['Urutan bersama', 'Perhatikan jarak kosong di antara baris.', '“Di sela ini, siapa yang sudah tahu?”'],
          ['Satu perbaikan', 'Yang belum terpasang belum melindungi.', '“Siapa, kapan, dan bagaimana kita tahu?”']) +
        p('Kalau kamu hanya sempat menghafal satu baris, ambil yang kedua. Pertanyaan itu bisa dipakai di tengah rapat apa pun, termasuk yang tidak kamu pimpin.') },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum rapat',
          'Catatan server, pesan, dan tangkapan layar sudah disalin ke satu tempat.',
          'Undangan menyebut tujuan, bahan yang dibawa, dan siapa yang membaca hasilnya.',
          'Orang yang dekat dengan pengguna ikut diundang.',
          'Aku tahu bagianku sendiri dan bisa menceritakannya dalam satu menit.') +
        checks('Selama rapat',
          'Orang yang posisinya paling aman bicara lebih dulu.',
          'Kata “seharusnya” dihapus dari urutan kejadian.',
          'Setiap orang yang terlibat sudah ditanya satu hal yang ringan.',
          'Jarak waktu yang panjang sudah ditandai.') +
        checks('Sebelum laporan ditutup',
          'Tidak ada tindakan yang hanya berisi janji untuk lebih teliti.',
          'Satu perbaikan punya nama, tenggat, dan cara membuktikan.',
          'Usul lain diberi judul “belum direncanakan”.',
          'Buktinya sudah dicoba, dan hasilnya ditulis.') },
      { id: 'cermin', title: 'Di mana timmu biasanya tersandung?', body:
        p('Ingat rapat terakhir setelah ada yang rusak, lalu cari kalimat yang paling cocok.') +
        ul(b('“Rapatnya tidak pernah diadakan.”') + ' Mulai dari pembahasan setengah jam pada hari kerja berikutnya. Satu urutan kejadian yang pendek sudah lebih baik daripada ingatan yang luntur.',
          b('“Selalu berakhir dengan permintaan maaf.”') + ' Latih satu pertanyaan lanjutan. Setelah seseorang minta maaf, tanyakan apa yang terlihat di layarnya.',
          b('“Orang baru bercerita setelah rapat bubar.”') + ' Ruangannya belum terasa aman. Ceritakan bagianmu sendiri lebih dulu, beberapa kali, sampai orang percaya.',
          b('“Ceritanya lengkap, tetapi tidak ada yang berubah.”') + ' Kurangi jumlah usul. Pilih satu yang bisa selesai dalam beberapa hari, dan tunjukkan hasilnya.') },
      { id: 'langkah', title: 'Latihan dengan insiden lama', body:
        p('Kamu tidak perlu menunggu gangguan berikutnya. Insiden lama lebih mudah dijadikan latihan, karena emosinya sudah reda.') +
        ol('Pilih satu laporan yang tindakannya berbunyi “lebih teliti” atau “sudah diingatkan”.',
          'Ajak satu atau dua orang yang terlibat, dan jelaskan bahwa kalian ingin memahami, tanpa membuka perkara lama.',
          'Tulis urutannya selama setengah jam. Ganti setiap “siapa” dengan “bagaimana bisa”.',
          'Pilih satu celah yang ternyata masih terbuka sampai hari ini.',
          'Tutup celah itu, buktikan, lalu kabari orang yang dulu disebut namanya.') +
        p('Langkah terakhir gampang terlewat, padahal artinya besar. Seseorang mungkin masih membawa kejadian itu sebagai kesalahannya sendiri. Kabar bahwa celahnya baru saja ditemukan dan ditutup memberi tahu dia bahwa siapa pun bisa jatuh di sana, dan bahwa sekarang orang berikutnya tidak akan jatuh.') }
    ]
  }
];
