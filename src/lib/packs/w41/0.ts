import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, screens, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w41-prolog-gambar-dan-orang-sungguhan',
    title: 'Saat Gambar yang Rapi Bertemu Orang Sungguhan',
    excerpt: 'Layar sama persis dengan rancangan, dan rusak di tangan pengguna pertama. Prolog tentang programmer, desainer, dan wilayah kosong di antara keduanya.',
    tags: ['Desain', 'Kerja tim'],
    lead: 'Senin pagi, halaman profil karyawan buatanmu mulai dicoba. Kamu yakin sekali, sebab setiap jaraknya sudah kamu ukur. Sebelum makan siang, satu tangkapan layar masuk ke grup.',
    sections: [
      { id: 'potret', title: 'Satu tangkapan layar sebelum makan siang', body:
        p('Di gambar rancangan ada foto bulat, nama Rani Putri dengan huruf besar, dan tulisan Staf Keuangan di bawahnya. Kamu membangunnya dalam dua hari sampai tidak bisa dibedakan. Desainernya melihat hasilnya di HP-mu dan mengacungkan jempol.',
          'Di tangkapan layar itu tertulis Maria Magdalena Kusumaningtyas Wijayanti. Namanya pecah menjadi dua baris, baris keduanya menabrak jabatan, dan jabatannya terpotong menjadi “Koordinator Pengadaan Barang dan Ja”. Fotonya hanya lingkaran abu-abu.',
          '“Ini error, ya?” tulis petugas personalia.',
          'Tidak ada yang error. Kodemu mengikuti gambar, dan gambarnya sudah disetujui. Hanya saja, di kantor itu sedikit sekali orang yang bentuk datanya seperti Rani Putri. Tulisan ini mengikuti kejadian itu sampai kalian menemukan cara kerja yang lebih enak. Enam gagasan di dalamnya punya artikel lanjutan masing-masing.') +
        story('Peta perjalanan', 'Baca prolognya dulu, kemudian pilih bagian yang paling mirip dengan pekerjaanmu.',
          { at: '1', title: 'Gambar dan data', text: 'Persis sama, tetap tidak terbaca.', mood: 'down' },
          { at: '2', title: 'Saling membela diri', text: 'Satu keluhan membuat grup sepi.', mood: 'down' },
          { at: '3', title: 'Yang tidak tergambar', text: 'Sepuluh keadaan di pinggir kertas.', tag: 'titik balik' },
          { at: '4', title: 'Duduk lebih awal', text: 'Coretan berubah dalam lima menit.', mood: 'up' },
          { at: '5', title: 'Data berantakan', text: 'Satu berkas untuk dua meja.', mood: 'up' },
          { at: '6', title: 'Pertanyaan yang membantu', text: 'Lima kalimat pengganti keluhan.', mood: 'up' }) },
      { id: 'satu', title: 'Gambar menunjukkan satu keadaan', body:
        p('Sebuah rancangan harus memilih satu contoh, karena gambar tidak bisa menampilkan semua orang sekaligus. Contoh yang dipilih biasanya rapi, dan itu masuk akal untuk memperlihatkan niat tampilannya.',
          'Kesulitan muncul ketika contoh diperlakukan sebagai batas. Kamu mengunci tinggi kotak nama karena di gambar tingginya sekian. Untuk Rani Putri kotak itu pas. Untuk Maria kotak itu terlalu kecil, dan teksnya mencari tempat sendiri di atas jabatan. Meniru gambar menyelesaikan satu keadaan, sedangkan pengguna membawa sisanya.',
          'Memperbaikinya sering tidak rumit. Biarkan kotaknya tumbuh mengikuti isi, dan pastikan jabatan selalu berada di bawah nama, berapa pun barisnya. Yang sulit adalah menyadarinya sebelum ada yang mengirim tangkapan layar.') },
      { id: 'sepi', title: 'Pesan yang membuat grup sepi', body:
        p('Kamu kesal, dan mengetik terlalu cepat.') +
        chat('Di grup, atasan ikut membaca', 'Keduanya punya alasan yang masuk akal. Percakapannya tetap berhenti di sini.',
          { who: 'Kamu', text: 'Desainnya tidak realistis. Nama orang kan panjang-panjang.', me: true },
          { who: 'Desainer', text: 'Yang kugambar sudah disetujui dua pekan lalu. Kalau ada masalah, kenapa baru bilang sekarang?' }) +
        p('Setelah itu tidak ada yang membalas. Di mejamu, kamu menyusun pembelaan: semua ukuran sudah diikuti. Di meja lain, desainer menyusun pembelaannya: ia hanya diberi satu contoh data, sementara kamu melihat isi basis data setiap hari.',
          'Sorenya kamu membuka kode dan teringat sesuatu. Pada hari pertama, sambil mengukur jarak, kamu sempat berpikir, “Kalau namanya panjang bagaimana, ya?” Lalu kamu meneruskan mengukur. Keraguan itu pernah ada selama tiga detik, dan tidak pernah kamu sampaikan. Menyadarinya terasa tidak nyaman, sekaligus membuka jalan. Ada bagian dari masalah ini yang bisa kamu perbaiki tanpa menunggu siapa pun.') },
      { id: 'pinggir', title: 'Mencorat-coret pinggir gambar', body:
        p('Besoknya kamu mencetak rancangannya dan membawa pulpen. Di pinggir kertas kamu menulis semua keadaan yang tidak ada gambarnya.') +
        iceberg('Satu halaman profil', 'Bagian bawah tetap akan muncul di HP seseorang, dengan atau tanpa gambar.', 'Nama pendek, foto terang, semua kolom terisi',
          'Nama satu kata, atau lima kata', 'Foto gelap atau belum diunggah', 'Jabatan sepanjang satu kalimat', 'Data yang baru terisi separuh', 'Huruf yang diperbesar pengguna', 'Sedang dimuat, atau gagal dimuat') +
        p('Hal yang mengejutkan datang sesudahnya. Untuk hampir semua keadaan itu ternyata sudah ada keputusan, dan yang mengambilnya adalah kamu. Lingkaran abu-abu itu keputusan. Jabatan yang terpotong itu juga keputusan. Kamu membuatnya sambil mengetik, tanpa pernah merasa sedang mendesain.',
          'Desainer juga tidak tahu bahwa bagian itu kosong. Baginya, gambar yang disetujui berarti pekerjaan yang lengkap. Jadi persoalannya lebih luas daripada nama panjang. ' + b('Ada wilayah yang tidak dijaga siapa pun, dan kalian saling mengira yang lain sedang berjaga.')) },
      { id: 'kursi', title: 'Menarik kursi sebelum gambarnya selesai', body:
        p('Halaman berikutnya adalah daftar anggota tim, dan desainer baru punya coretan kasar ketika kamu datang ke mejanya. “Belum jadi,” katanya sambil sedikit menutup layar. Kamu menjawab bahwa justru karena itu kamu datang.',
          'Kamu membuka daftar nama karangan yang bentuknya meniru data kantor: ada yang satu kata, ada yang lima kata, ada yang bergelar di depan dan belakang. Ia menggulirnya pelan. “Aku selalu cuma dapat Rani Putri,” katanya.',
          'Nama terpanjang ditempel ke coretan, tata letaknya langsung rusak, dan ia malah tertawa. Lima menit kemudian foto pindah ke atas, nama mendapat lebar penuh, dan jabatan turun ke baris sendiri. Kamu bertanya apakah jabatan boleh dipotong. Boleh di daftar, jawabnya, tetapi jangan di halaman profil, sebab orang datang ke sana untuk membacanya.',
          'Jawaban seperti itu tidak akan kamu temukan dengan mengukur jarak. Mengubah susunannya pun hanya perlu lima menit, karena belum ada yang disetujui dan belum ada satu baris kode pun.') },
      { id: 'berantakan', title: 'Satu berkas, dua meja, dan harganya', body:
        p('Kalian lalu menyusun berkas berisi dua belas karyawan rekaan. Ada yang tanpa foto, ada yang namanya hanya “Sri”, ada yang nomor teleponnya kosong. Desainer memakainya saat menggambar, kamu memakainya saat menjalankan aplikasi. Kerusakan yang sama terlihat oleh kalian berdua sebelum dilihat orang lain.') +
        screens('Halaman profil setelah dicoba', 'Contoh keputusan yang lahir dari berkas itu.',
          { name: 'Nama panjang', state: 'ok', text: 'Turun baris, isi di bawahnya ikut bergeser' },
          { name: 'Tanpa foto', state: 'ok', text: 'Lingkaran berisi huruf depan nama' },
          { name: 'Telepon kosong', state: 'empty', text: 'Tertulis “Belum diisi”' },
          { name: 'Gagal dimuat', state: 'error', text: 'Profil belum bisa dibuka', button: 'Coba lagi' }) +
        p('Semua ini tidak gratis. Halaman yang tadinya selesai dalam dua hari dikerjakan ulang selama tiga hari. Desainer menggambar empat keadaan untuk layar yang dulu cukup satu. Di rapat persetujuan, seseorang bertanya kenapa contohnya memakai nama yang aneh. “Karena nama seperti itu ada,” jawab desainermu.',
          'Satu hal kalian lepaskan dengan sadar. Nama yang melebihi empat baris akan tetap terlihat janggal, dan kalian mencatatnya sebagai urusan nanti, kalau orangnya sungguh muncul.') },
      { id: 'tanya', title: 'Kalimat yang menggantikan keluhan', body:
        p('Pada rancangan ketiga, kamu kembali melihat kolom yang terlalu sempit. Kali ini kamu menempelkan contoh terpanjang ke gambarnya dan mengirim pertanyaan.') +
        vs('Masalah yang sama, percakapan yang berbeda', 'Penilaian', 'Pertanyaan',
          ['“Ini tidak akan muat.”', '“Kalau tiga kali lebih panjang, apa yang mengalah?”'],
          ['“Datanya sering kosong.”', '“Kalau kosong, apa yang tampil?”'],
          ['“Jangan dipotong-potong.”', '“Bagian mana yang harus selalu utuh?”']) +
        p('Penilaian hanya bisa diterima atau dibantah. Pertanyaan meminta desainer memakai keahliannya, dan jawabannya memberimu pegangan untuk keputusan kecil berikutnya. Secukupnya saja, karena coretan yang besok mungkin dibuang belum perlu ditanyai soal data kosong.') },
      { id: 'mulai', title: 'Pilih pintu masukmu', body:
        table(['Kalau kamu sering...', 'Mulai dari gagasan'],
          ['Menerima laporan padahal layarnya sesuai gambar', '1. Gambar dan data'],
          ['Berselisih dengan desainer di grup', '2. Saling membela diri'],
          ['Memutuskan tampilan sendirian', '3. Yang tidak tergambar'],
          ['Baru melihat rancangan setelah disetujui', '4. Duduk lebih awal'],
          ['Mencoba layar dengan “test test”', '5. Data berantakan'],
          ['Bingung menyampaikan keberatan', '6. Pertanyaan yang membantu']) +
        p('Kalau kamu bekerja sendirian dan memegang kedua peran, perjalanannya tetap berlaku. Bedanya, percakapan itu terjadi di kepalamu, dan lebih mudah terlewat. Beri jeda semalam antara menggambar dan membangun supaya kedua peran itu sempat bergantian.',
          'Untuk pemanasan, buka satu layar buatanmu dan ganti nama di dalamnya dengan nama terpanjang yang kamu kenal. Lihat sebentar apa yang terjadi. Dari sana kamu akan tahu artikel mana yang perlu dibaca lebih dulu.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w41-38-satu-halaman-untuk-dua-meja',
    title: 'Satu Halaman untuk Meja Programmer dan Meja Desainer',
    excerpt: 'Ringkasan enam gagasan, kalimat siap pakai, dan daftar periksa dari coretan pertama sampai layar dicoba. Cocok ditempel di antara dua meja.',
    tags: ['Ringkasan', 'Kerja tim'],
    lead: 'Bacalah halaman ini bersama rekan desain atau rekan programmer-mu. Setengah isinya untukmu, setengah lagi untuk orang di seberang meja.',
    sections: [
      { id: 'inti', title: 'Benang merahnya', body:
        p('Sebuah layar dibangun sama persis dengan rancangan, lalu rusak oleh nama empat kata. Programmer menyalahkan gambar, desainer menunjuk persetujuan, dan keduanya punya alasan. Keadaan membaik ketika mereka menyadari bahwa banyak keadaan tidak pernah digambar dan tidak pernah dibicarakan, lalu mulai melihat coretan bersama dengan data yang sulit.') +
        cycle('Cara kerja yang bisa diulang', 'Satu putaran untuk setiap layar yang isinya datang dari pengguna.', 'Satu layar',
          ['Lihat coretannya', 'Selagi mengubahnya masih murah.'],
          ['Bawa data sulit', 'Orang rekaan, bentuk yang nyata.'],
          ['Ajukan pertanyaan', 'Mulai dari yang tidak boleh terpotong.'],
          ['Catat keputusan', 'Termasuk hal yang sengaja dilepas.'],
          ['Coba berdua', 'Dengan berkas yang sama.']) },
      { id: 'enam', title: 'Enam gagasan, enam kalimat', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Gambar dan data', 'Rancangan memperlihatkan satu keadaan.', '“Sudah sesuai untuk nama pendek. Yang panjang belum kucoba.”'],
          ['Saling membela diri', 'Keraguan paling murah pada hari pertama.', '“Tadi aku kepikiran, kalau namanya panjang bagaimana?”'],
          ['Yang tidak tergambar', 'Diam-diam programmer ikut mendesain.', '“Keadaan ini belum ada gambarnya. Usulku begini.”'],
          ['Duduk lebih awal', 'Coretan mudah diubah.', '“Boleh lihat sebelum jadi? Lima belas menit saja.”'],
          ['Data berantakan', 'Satu berkas rekaan untuk dua meja.', '“Coba pakai baris tujuh, di tempatku rusak.”'],
          ['Pertanyaan', 'Serahkan keputusan kepada ahlinya.', '“Bagian mana yang harus selalu utuh?”']) },
      { id: 'periksa', title: 'Daftar periksa untuk dua peran', body:
        checks('Sebelum rancangan dibawa ke persetujuan',
          'Isi terpanjang dan isi terpendek sudah ditempel ke gambar.',
          'Keadaan kosong, menunggu, dan gagal sudah punya jawaban.',
          'Bagian yang tidak boleh terpotong sudah disebut.',
          'Programmer yang akan membangunnya sudah melihat.') +
        checks('Sebelum layar disebut selesai',
          'Dicoba dengan berkas data rekaan yang juga dipakai desainer.',
          'Dicoba dengan ukuran huruf besar di HP.',
          'Keputusan yang kuambil sendiri sudah dikabarkan.',
          'Hal yang dilepas dengan sadar sudah tertulis, bersama alasannya.',
          'Tidak ada data orang sungguhan di gambar, potret, atau berkas uji.') +
        p('Untuk halaman berteks tetap, separuh daftar ini boleh dilewati. Pakai lengkap ketika isinya datang dari pengguna.') },
      { id: 'cermin', title: 'Kalian sedang berada di mana?', body:
        p('Jawab masing-masing di kertas terpisah, lalu bandingkan.') +
        ol('Pada layar terakhir, siapa yang memutuskan tampilan saat datanya kosong?',
          'Kapan programmer pertama kali melihat rancangannya?',
          'Contoh data apa yang dipakai di gambar, dan contoh apa yang dipakai di kode?') +
        ul(`${b('Jawaban kalian berbeda pada nomor satu.')} Wilayah tak terjaga itu masih ada. Mulai dengan mencorat-coret pinggir satu gambar.`,
          `${b('Programmer melihatnya setelah persetujuan.')} Jadwalkan seperempat jam saat rancangan berikutnya masih berupa coretan.`,
          `${b('Contohnya berbeda.')} Susun berkas kecil bersama. Enam baris sudah cukup untuk memulai.`,
          `${b('Semuanya sama.')} Kalian sudah punya kebiasaan yang baik. Tuliskan supaya anggota baru bisa ikut.`) },
      { id: 'batas', title: 'Yang tidak dijanjikan halaman ini', body:
        p('Semua langkah di atas menambah pekerjaan di depan. Menggambar empat keadaan lebih lama daripada menggambar satu, dan membangunnya juga. Sampaikan hal itu kepada orang yang menunggu, supaya tambahan waktunya tidak tampak seperti keterlambatan.',
          'Kejutan juga tetap akan datang. Berkas berisi dua belas orang rekaan tidak mewakili semua orang, dan coretan yang sudah dilihat berdua masih bisa meleset. Yang berubah adalah jumlahnya, dan siapa yang lebih dulu menemukannya.') },
      { id: 'maaf', title: 'Kalau hubungannya sedang tegang', body:
        p('Daftar periksa tidak banyak menolong ketika kalian sedang enggan berbicara. Mulai dari satu pengakuan kecil yang benar, tanpa menuntut balasan.') +
        quote('“Waktu itu aku sempat ragu soal nama panjang dan tidak bilang. Lain kali kukabari hari itu juga. Boleh aku lihat coretan halaman berikutnya?”') +
        p('Kalimat ini bisa diucapkan dari kedua kursi. Desainer bisa mengakui bahwa ia tahu contohnya terlalu rapi. Biasanya satu orang yang lebih dulu berhenti membela diri sudah cukup untuk membuka percakapan lagi.') },
      { id: 'langkah', title: 'Satu layar, pekan ini', body:
        p('Pilih satu rancangan yang belum dibangun. Tempelkan nama atau judul terpanjang yang bisa kalian bayangkan, lalu lihat berdua selama lima menit. Tanyakan bagian mana yang harus tetap utuh dan tulis jawabannya di samping gambar.',
          'Setelah layarnya dipakai orang, kembali ke catatan itu. Apakah kerusakan yang muncul sudah pernah kalian bahas? Kalau belum, tambahkan satu baris ke berkas data berantakan. Dengan begitu setiap kejutan hanya mengejutkan kalian sekali.',
          'Pengguna bernama empat kata tidak akan tahu bahwa kalian pernah membicarakannya. Ia hanya membuka halaman profilnya, membaca namanya sendiri dengan utuh, dan melanjutkan harinya.') },
    ],
  },
];
