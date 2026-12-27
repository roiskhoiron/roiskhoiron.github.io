import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, receipt, quad, iceberg, fig, node, arr, row, loop } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w22-13-tujuh-perubahan-satu-angka-baru',
    title: 'Tujuh Perubahan dan Satu Angka yang Tidak Bisa Dijelaskan',
    excerpt: 'Selisih seribu berubah menjadi 850 setelah tujuh ubahan kode. Kenapa tumpukan percobaan membuat hasilnya mustahil dibaca, dan bagaimana ia bisa terbentuk.',
    tags: ['Debugging', 'Praktik kerja'],
    lead: 'Pagi tadi kamu punya satu bug yang jelas. Sore ini kamu punya satu bug, tujuh perubahan, dan sebuah angka baru yang tidak dikenal siapa pun.',
    sections: [
      { id: 'sore', title: 'Keadaan pukul tiga sore', body:
        p('Bayangkan kamu mengejar laporan toko yang kurang seribu rupiah sejak pagi. Di komputermu sekarang ada tujuh perubahan:') +
        ol('Pembulatan diskon dibuat selalu ke bawah.', 'Tipe angka di hitungan pajak diganti.', 'Urutan diskon dan pajak ditukar.',
          'Cache laporan dikosongkan setiap kali dibuka.', 'Cara menghitung kembalian diubah.', 'Ada jeda sebelum sinkronisasi.', 'Format ribuan dirapikan, entah kenapa.') +
        p('Laporan hari Sabtu yang seharusnya 2.347.000, dan pagi tadi tampil 2.346.000, sekarang menunjukkan 2.346.150. Selisihnya tinggal 850.',
          'Kamu menatap angka itu lama. Haruskah senang?') },
      { id: 'dua-cerita', title: 'Satu angka, dua cerita', body:
        p('Angka 850 cocok dengan dua cerita yang bertolak belakang.') +
        vs('Apa arti selisih 850?', 'Cerita pertama', 'Cerita kedua',
          ['Satu perubahan sudah benar', 'Tidak ada yang benar'], ['Bug tinggal sebagian', 'Bug masih utuh seribu'], ['Lanjutkan ke arah ini', 'Ada kesalahan baru sebesar 150'], ['Hampir selesai', 'Makin jauh dari selesai']) +
        p('Dari layar, keduanya terlihat sama persis. Laporan hanya menampilkan jumlah akhir, dan jumlah akhir tidak menyebut siapa saja yang ikut menyumbang. Untuk membedakannya kamu perlu tahu perubahan mana yang menggeser angka, dan justru itu yang tidak tercatat.') },
      { id: 'terbentuk', title: 'Bagaimana tumpukan itu tumbuh', body:
        p('Tidak ada yang merencanakan tujuh perubahan. Masing-masing masuk dengan alasan yang terdengar wajar pada saatnya.',
          b('Perubahan yang tidak menolong dibiarkan.') + ' “Toh ini memang lebih rapi.” Alasan ini membuat setiap percobaan yang gagal tetap tinggal di kode.',
          b('Setiap pergeseran dibaca sebagai restu.') + ' Angkanya bergerak, jadi tempatnya terasa benar, lalu ditambah satu ubahan lagi di sekitar situ.',
          b('Gangguan memutus ingatan.') + ' Di antara perubahan ketiga dan kelima ada telepon. Setelahnya kamu menjalankan laporan tanpa memperhatikan angkanya, dan sejak saat itu urutannya kabur.',
          b('Perbaikan sampingan ikut menumpang.') + ' Format ribuan tidak ada hubungannya dengan total. Ia masuk karena kamu kebetulan melihatnya.') },
      { id: 'hitung', title: 'Seberapa kusut tujuh perubahan', body:
        p('Setiap perubahan bisa ada atau tidak ada. Dua perubahan memberi empat gabungan, tiga memberi delapan, dan tujuh memberi 128. Kamu baru melihat hasil dari satu gabungan, yaitu ketika semuanya aktif.',
          'Itu pun belum menghitung pengaruh antarperubahan. Menukar urutan diskon dan pajak bisa mengubah akibat dari pembulatan ke bawah. Jadi pengaruh perubahan pertama saat berdiri sendiri belum tentu sama dengan pengaruhnya di dalam tumpukan.') +
        fig('Yang diketahui dari tumpukan', 'Hasil akhirnya terlihat. Jalan menuju ke sana tidak.',
          row(node('Awal', 'kurang 1.000'), arr(), node('Tujuh perubahan', 'tanpa catatan', true), arr(), node('Sekarang', 'kurang 850')), loop('Tidak bisa ditelusuri mundur tanpa mengulang dari awal.')) },
      { id: 'hampir', title: 'Lalu seseorang bertanya', body:
        p('Rekanmu lewat membawa gelas. “Sudah ketemu?” Kamu menjawab, “Hampir.”',
          'Begitu terucap, kamu tahu kata itu tidak punya isi. Kalau ditanya hampir ke mana, kamu tidak bisa menunjuk satu tempat pun. Yang kamu punya adalah rasa sudah bekerja keras, dan rasa itu berbeda dari pengetahuan.',
          'Momen ini berguna kalau kamu memperhatikannya. Ketidakmampuan menjelaskan keadaan dalam dua kalimat adalah penanda yang lebih bisa dipercaya daripada angka di layar.') },
      { id: 'cegah', title: 'Tiga pagar supaya tidak terulang', body:
        ul(b('Setiap perubahan punya nama dugaan.') + ' Kalau kamu tidak bisa melanjutkan kalimat “aku mengubah ini untuk menguji …”, jangan ketik.',
          b('Perbaikan sampingan masuk daftar terpisah.') + ' Format ribuan ditulis di kertas, dikerjakan lain hari, dengan commit sendiri.',
          b('Batas dua.') + ' Begitu ada dua perubahan yang belum dibatalkan, berhenti sebelum menambah yang ketiga.') +
        p('Pagar ketiga sengaja dibuat kasar. Ia mudah diingat ketika kamu lelah, dan orang yang menumpuk percobaan hampir selalu sedang lelah.') },
      { id: 'sudah', title: 'Kalau tumpukannya sudah telanjur ada', body:
        p('Mungkin kamu membaca ini sambil duduk di depan tujuh perubahan. Jangan mencoba mengurainya satu per satu dari dalam. Membatalkan perubahan kelima sambil enam lainnya masih aktif hanya menambah gabungan baru yang sama kaburnya.',
          'Lebih murah kalau semuanya disimpan ke samping, lalu kode dikembalikan ke keadaan pagi. Dari sana, daftar tujuh tadi berubah kegunaannya. Ia menjadi daftar dugaan yang siap diuji satu demi satu, dan sebagian besar mungkin gugur dalam beberapa menit karena kamu sudah tahu cara menjalankannya.',
          'Yang perlu kamu relakan hanya angka 850. Ia tidak pernah menjadi kemajuan, jadi melepasnya tidak mengurangi apa-apa.') },
      { id: 'batas', title: 'Kalau perbaikannya memang butuh beberapa perubahan', body:
        p('Tidak semua gabungan itu buruk. Ada bug yang lahir dari dua kesalahan yang saling menutupi, sehingga memperbaiki salah satunya malah memperburuk angka. Ada juga perbaikan yang baru masuk akal kalau tiga berkas diubah bersama.',
          'Bedanya terletak pada penjelasan. Dalam perbaikan yang sehat, kamu bisa menyebut peran setiap berkas dan akibatnya kalau berkas itu dikembalikan. Tujuh perubahan di sore itu tidak punya penjelasan seperti itu, termasuk yang ketujuh, yang pembuatnya sendiri lupa kenapa ada di sana.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w22-14-sudah-ketemu-hampir',
    title: '“Sudah Ketemu?” “Hampir.”',
    excerpt: 'Satu kata yang keluar otomatis saat kamu sebenarnya tersesat. Kenali apa yang terjadi di balik “hampir” dan apa yang bisa dilakukan sepuluh menit setelahnya.',
    tags: ['Debugging', 'Komunikasi'],
    lead: 'Pertanyaannya ramah, waktunya tiga detik, dan jawabanmu keluar sebelum sempat diperiksa. Setelah orangnya pergi, kamu menatap layar dan tidak yakin barusan berkata jujur.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Sudah lewat makan siang. Jadwal keberangkatan di aplikasi tiket bus masih muncul dua kali untuk satu kota, padahal pagi tadi kamu bilang ini urusan sebentar. Ada tab browser yang tidak kamu ingat kapan dibuka. Seseorang berhenti di samping mejamu.') +
        chat('Percakapan di samping meja', 'Dua kalimat. Tidak ada yang tahu bahwa informasi di dalamnya nol.',
          { who: 'Rekan', text: 'Sudah ketemu?' },
          { who: 'Kamu', text: 'Hampir.', me: true },
          { who: 'Rekan', text: 'Sip. Kubilang ke loket sore ini beres ya.' }) +
        p('Kata itu tidak kamu rencanakan. Ia keluar seperti “baik” ketika orang bertanya kabar.') },
      { id: 'terjadi', title: 'Apa yang sebenarnya terjadi', body:
        p('“Hampir” mengukur tenaga yang sudah keluar. Penanya mengira ia mengukur jarak ke tujuan. Kamu sudah mencoba banyak hal, jadi rasanya memang harus sudah dekat, seperti perjalanan jauh yang mestinya sebentar lagi sampai.',
          'Pencarian bug tidak punya jarak seperti jalan raya. Selama penyebabnya belum diketahui, sisa waktunya juga belum diketahui. Kamu bisa menemukan jawabannya tiga menit lagi atau lusa.',
          'Ada pula rasa malu yang ikut bekerja. Mengaku belum tahu setelah setengah hari terasa seperti mengaku tidak mampu, terutama kalau pagi tadi kamu sendiri yang bilang gampang.') },
      { id: 'tanda', title: 'Uji kata itu dalam lima belas detik', body:
        p('Lanjutkan kalimatnya: “Hampir, tinggal ….”') +
        ul('Kalau sambungannya spesifik, misalnya “tinggal menguji di data hari libur”, kamu memang hampir.',
          'Kalau sambungannya “tinggal ketemu penyebabnya”, kamu berada di titik awal.',
          'Kalau tidak ada sambungan, dan yang muncul adalah daftar hal yang sudah dicoba, kamu mungkin sudah lebih jauh daripada tadi pagi.') +
        p('Tanda lain ada di layarmu. Kamu tidak ingat angka atau tampilan sebelum perubahan terakhir. Kamu membuka berkas yang sama untuk keempat kalinya. Kamu berharap perubahan berikutnya “kena”, seperti orang melempar gelang di pasar malam.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah rekanmu pergi', body:
        story('Mengubah “hampir” menjadi keterangan', 'Pembagian menitnya contoh. Tidak satu pun langkahnya mengubah kode.',
          { at: 'Menit 0', title: 'Lepaskan tangan dari keyboard', text: 'Satu perubahan lagi tidak akan menjawab pertanyaan tadi.' },
          { at: 'Menit 1–3', title: 'Tulis yang pasti', text: 'Contoh: jadwal ganda hanya muncul pada rute yang jamnya pernah diganti.' },
          { at: 'Menit 3–5', title: 'Tulis yang belum diketahui', text: 'Contoh: apakah barisnya ganda di data, atau hanya di tampilan.', tag: 'inti masalahnya' },
          { at: 'Menit 5–7', title: 'Hitung perubahan yang masih menempel', text: 'Sebutkan alasan masing-masing. Yang tidak punya alasan ditandai.', mood: 'down' },
          { at: 'Menit 7–10', title: 'Susul rekanmu', text: 'Ganti kata “hampir” dengan dua kalimat yang baru kamu tulis.', mood: 'up' }) },
      { id: 'susul', title: 'Kalimat pengganti yang tidak memalukan', body:
        p('Kamu bisa mengoreksi jawaban tanpa drama:') +
        quote('“Tadi kubilang hampir, kuralat ya. Yang sudah pasti, masalahnya hanya di rute yang jamnya pernah diganti. Penyebabnya belum tahu. Tolong loket jangan dijanjikan sore ini. Jam empat kukabari lagi, walaupun belum ketemu.”') +
        p('Bandingkan nilainya bagi petugas loket. Dengan “hampir”, ia hanya bisa menunggu. Dengan kalimat ini, ia tahu rute mana yang perlu dicek manual, dan rute lain bisa dijual seperti biasa.',
          'Bagi timmu, kalimat itu juga membuka pintu bantuan. Orang bisa menanggapi “hanya rute yang jamnya pernah diganti”. Tidak ada yang bisa menanggapi “hampir”.') },
      { id: 'buntu', title: 'Kalau tidak ada satu pun yang pasti', body:
        p('Bisa jadi menit pertama sampai ketiga menghasilkan kertas kosong. Kamu tahu apa yang sudah dicoba, tetapi tidak bisa menyebut satu fakta tentang bugnya. Jangan panik, dan jangan mengarang.',
          'Cari satu fakta yang murah. Untuk jadwal bus tadi, buka datanya dan hitung barisnya: apakah kota itu memang tercatat dua kali, atau hanya sekali? Pertanyaan itu selesai dalam dua menit dan jawabannya memotong setengah kemungkinan. Baru setelah itu susul rekanmu. “Datanya tercatat dua kali, jadi masalahnya sebelum tampilan” adalah kabar yang jauh lebih baik daripada keheningan sampai sore.') },
      { id: 'penanya', title: 'Kalau kamu yang bertanya', body:
        p('Kadang kamu berada di sisi yang membawa gelas. “Sudah ketemu?” hanya menyediakan jawaban ya, tidak, atau hampir. Coba pertanyaan yang memberi ruang: “Sejauh ini apa yang sudah pasti?” atau “Mau kutemani lihat sebentar?”',
          'Dan ketika seseorang menjawab “belum tahu”, terima dengan biasa saja. Raut kecewa selama satu detik cukup untuk mengajari orang itu berkata “hampir” pada kesempatan berikutnya.') },
      { id: 'kecuali', title: 'Saat “hampir” boleh dipakai', body:
        p('Kalau penyebabnya sudah terbukti dan yang tersisa hanya pekerjaan yang bisa disebut, pakailah tanpa ragu. Untuk basa-basi di lorong dengan orang yang tidak menunggu hasilnya, kata itu juga tidak merugikan siapa pun.',
          'Yang perlu dijaga hanya satu keadaan: ada orang yang akan mengambil keputusan dari jawabanmu. Pada saat itu, dua kalimat yang jujur lebih menolong daripada satu kata yang nyaman.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w22-15-tumpukan-menghapus-jejak',
    title: 'Perubahan yang Ditumpuk Menghapus Jejaknya Sendiri',
    excerpt: 'Ketika banyak hal berubah bersama, hasilnya tidak bisa dibagi ke penyebabnya. Prinsip ini berlaku di kode, di dapur, dan pada tanaman yang layu.',
    tags: ['Debugging', 'Cara berpikir'],
    lead: 'Tanamanmu layu. Hari ini kamu memindahkannya, menambah pupuk, mengganti pot, dan menyiramnya dua kali. Lusa ia segar lagi. Apa yang sebenarnya menolongnya?',
    sections: [
      { id: 'prinsip', title: 'Prinsipnya', body:
        p('Kamu tidak akan pernah tahu. Tanamannya selamat, dan itu bagus. Tetapi ketika tanaman berikutnya layu, kamu harus mengulang keempatnya, termasuk tiga yang mungkin tidak berguna atau malah merugikan.',
          'Prinsipnya dapat dirumuskan begini: ' + b('sebuah hasil hanya bisa menjelaskan sebanyak hal yang dibiarkan berbeda') + '. Kalau satu hal berbeda, hasilnya berbicara tentang hal itu. Kalau empat hal berbeda, hasilnya berbicara tentang keempatnya sekaligus, tanpa menyebut nama.') },
      { id: 'kenapa', title: 'Apa yang terjadi di dalam tumpukan', body:
        p('Misalkan kamu mengubah dua hal, A dan B, untuk mempercepat halaman yang lambat. Halamannya tetap lambat. Ada beberapa keadaan yang menghasilkan pemandangan yang sama:') +
        table(['Perubahan A', 'Perubahan B', 'Yang kamu lihat'],
          ['Tidak berpengaruh', 'Tidak berpengaruh', 'Tetap lambat'],
          ['Mempercepat', 'Memperlambat', 'Tetap lambat'],
          ['Baru menolong kalau B tidak ada', 'Menghalangi A', 'Tetap lambat'],
          ['Benar, tetapi belum aktif', 'Tidak berpengaruh', 'Tetap lambat']) +
        p('Pada baris kedua kamu sudah memegang perbaikan yang benar, lalu membuangnya karena tertutup B. Inilah kerugian yang paling jarang disadari. Tumpukan bisa menyembunyikan jawaban yang sudah kamu temukan.') },
      { id: 'jejak', title: 'Kenapa disebut menghapus jejak', body:
        p('Saat perubahan dilakukan sendiri-sendiri, setiap hasil menjadi jejak. “Setelah A, tetap 4 detik. Setelah B, menjadi 7 detik.” Deretan itu bisa dibaca ulang besok, atau oleh orang lain.',
          'Begitu ditumpuk, jejaknya melebur menjadi satu titik akhir. Kamu tidak bisa memisahkannya lagi dengan berpikir lebih keras, karena informasinya memang tidak pernah direkam. Satu-satunya jalan adalah menjalankan ulang percobaannya.') +
        iceberg('Satu angka di layar', 'Yang tampak hanya jumlah dari semua pengaruh di bawahnya.', 'Halaman terbuka dalam 5 detik',
          'Gambar yang diperkecil membuatnya lebih cepat', 'Pemeriksaan baru membuatnya lebih lambat', 'Cache kebetulan sudah terisi', 'Jaringan kantor sedang sepi') +
        p('Dua baris terakhir menunjukkan bahwa tumpukan tidak selalu buatanmu. Keadaan sekitar juga ikut berubah, bahkan ketika kamu hanya mengetik satu hal.') },
      { id: 'lain', title: 'Dapur mengajarkan hal yang sama', body:
        p('Orang yang sedang mencari resep sambal biasanya tahu kebiasaan ini tanpa pernah menamainya. Ia menambah garam sedikit, mencicipi, baru memikirkan gula. Kalau garam, gula, dan cuka masuk bersama lalu rasanya aneh, tidak ada yang bisa ditarik kembali dari cobek.',
          'Kode punya keunggulan besar dibanding sambal: perubahannya bisa ditarik. Sayangnya kemudahan itu sering membuat kita lebih ceroboh daripada juru masak. Karena merasa bisa dibatalkan kapan saja, kita tidak pernah benar-benar membatalkannya.') },
      { id: 'pakai', title: 'Memakainya saat bekerja', body:
        p('Sebelum menjalankan sesuatu, tanyakan: “Kalau hasilnya berubah, berapa hal yang bisa menjadi alasannya?” Kalau jawabannya lebih dari satu, kecilkan percobaannya.') +
        ul('Kunci keadaan sekitar: data yang sama, perangkat yang sama, cache dalam keadaan yang sama.',
          'Pisahkan pembaruan pustaka dari perbaikan bug. Dua-duanya boleh dikerjakan, tetapi dalam giliran berbeda.',
          'Kalau sebuah perubahan ternyata menyentuh dua perilaku, pecah menjadi dua sebelum diuji.',
          'Sebut hasilnya bersama perubahannya: “dengan A saja, 4 detik”.') },
      { id: 'contoh-dua', title: 'Contoh: Wi-Fi rumah yang lambat', body:
        p('Panggilan video di rumah sering putus. Kamu memindahkan router ke ruang tengah, mengganti kabel, memperbarui perangkat lunaknya, dan meminta adikmu berhenti mengunduh film. Malam itu panggilannya lancar.',
          'Seminggu kemudian putus lagi. Sekarang kamu tidak tahu harus mulai dari mana. Router masih di ruang tengah, kabelnya masih baru, jadi dua hal itu sepertinya tidak cukup. Sisanya tinggal dua, dan kamu baru sadar bahwa malam itu bisa saja lancar hanya karena tidak ada yang mengunduh.',
          'Seandainya langkah yang paling murah dicoba sendirian lebih dulu, yaitu menghentikan unduhan, kamu mungkin tidak perlu membeli kabel. Memisahkan percobaan juga berarti memilih urutan: yang gratis dan mudah dibatalkan berada paling depan.') },
      { id: 'batas', title: 'Kapan menumpuk masih masuk akal', body:
        p('Ada saat ketika tujuanmu memulihkan, dan belajar bisa menyusul. Layanan mati, pemakai tidak bisa masuk, dan kamu punya empat tindakan aman yang sudah dikenal. Jalankan keempatnya. Catat bahwa penyebabnya belum diketahui, lalu cari tahu setelah semuanya tenang.',
          'Menumpuk juga berguna untuk menyaring kelompok. Kamu bisa mematikan lima fitur tambahan sekaligus untuk bertanya “apakah penyebabnya ada di antara lima ini?”. Pertanyaannya memang tentang kelompok, jadi jawabannya jelas. Setelah itu kamu mengecilkan kelompoknya.',
          'Ada pula penelitian yang sengaja mengubah beberapa hal bersama dengan rancangan khusus, supaya pengaruhnya masih bisa dipisahkan lewat hitungan. Itu berbeda jauh dari menambah perubahan karena yang sebelumnya tidak mempan. Pembedanya selalu sama: apakah sebelum menjalankan, kamu sudah tahu pertanyaan apa yang akan dijawab oleh hasilnya.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w22-16-mitos-selisih-mengecil-makin-dekat',
    title: 'Mitos: Selisih yang Mengecil Berarti Makin Dekat',
    excerpt: 'Angka yang membaik terasa seperti kemajuan, padahal dua kesalahan bisa saling menutupi. Pelajari cara memastikan setiap perbaikan kecil itu nyata.',
    tags: ['Debugging', 'Cara berpikir'],
    lead: 'Seribu turun menjadi 850, dan bahumu ikut turun. Sebentar lagi nol. Hanya saja, tidak ada yang berjanji bahwa jalan dari 850 ke nol melewati arah yang sama.',
    sections: [
      { id: 'terasa', title: 'Kenapa terasa benar', body:
        p('Hidup sehari-hari penuh dengan ukuran yang jujur. Makin dekat ke rumah, angka di peta makin kecil. Makin lama air dipanaskan, makin dekat ia ke titik didih. Kita belajar bahwa angka yang mengecil berarti perjalanan yang benar.',
          'Bug hitungan tidak punya jaminan itu. Selisih di layar adalah jumlah dari semua kesalahan, dan kesalahan bisa bertanda plus atau minus. Menambah kesalahan ke arah berlawanan akan mengecilkan jumlahnya, sama seperti memperbaiki sesuatu.') },
      { id: 'gudang', title: 'Contoh dari gudang beras', body:
        p('Aplikasi stok sebuah gudang mencatat 40 karung lebih sedikit daripada isi gudang. Kamu mengubah satu aturan, dan selisihnya menjadi 15. Hebat, tinggal sedikit.',
          'Lalu dirinci. Aturan yang kamu ubah ternyata membuat karung retur dihitung dua kali, dan bulan itu ada 25 karung retur. Empat puluh yang asli belum tersentuh. Kamu menambahkan 25 yang salah di atasnya.') +
        receipt('Struk di balik selisih 15', 'Angka contoh. Tanpa rincian ini, yang terlihat hanya baris totalnya.', 'kurang 15 karung',
          ['Bug asli, masih utuh', 'kurang 40'], ['Retur terhitung dua kali', 'lebih 25']) +
        p('Bulan depan returnya 60 karung. Selisihnya melompat menjadi lebih 20, dan semua orang mengira ada bug baru. Memang ada. Umurnya satu bulan.') },
      { id: 'harga', title: 'Yang membuatnya mahal', body:
        p('Selisih yang mengecil mengubah perilakumu. Kamu berhenti mempertanyakan perubahan terakhir karena ia “berhasil”. Kamu menggali lebih dalam di tempat yang sama. Kamu mungkin juga memberi kabar bahwa sebagian sudah beres.',
          'Yang paling merugikan adalah kalau selisihnya kebetulan mencapai nol untuk data yang sedang kamu lihat. Laporannya cocok, tiketnya ditutup, dan dua kesalahan sekarang hidup berdampingan sampai datanya berubah.') },
      { id: 'ganti', title: 'Ganti dengan aturan setiap rupiah', body:
        p('Keyakinan penggantinya: ' + b('angka yang membaik baru berarti kalau perbaikannya bisa kamu rinci') + '. Untuk selisih yang turun dari 1.000 menjadi 850, kamu harus bisa menjawab dari mana 150 itu berasal.') +
        ol('Sebutkan transaksi atau baris mana saja yang nilainya ikut berubah.',
          'Jumlahkan perubahannya. Hasilnya harus tepat 150.',
          'Tanyakan apakah baris-baris itu sebelumnya memang salah.') +
        p('Pertanyaan ketiga menentukan. Kalau baris yang berubah tadinya sudah benar, perubahanmu merusak sesuatu yang sehat. Angka yang membaik tidak membatalkan kenyataan itu.') +
        quad('Membaca hasil sebuah perubahan', 'Arah angkanya hanya satu sumbu. Kemampuan merinci adalah sumbu yang lebih penting.',
          ['Selisih membesar', 'Selisih mengecil'], ['Bisa dirinci', 'Belum bisa dirinci'],
          [['Tetap berharga', 'Mungkin satu kesalahan yang menutupi baru saja dilepas.'], ['Kemajuan', 'Simpan, lalu cari sisanya.'], ['Batalkan', 'Tidak ada yang bisa dipelajari.'], ['Waspada', 'Terasa enak, belum terbukti.']], 3) },
      { id: 'sebaliknya', title: 'Selisih yang membesar bisa jadi kabar baik', body:
        p('Lihat kotak kiri atas. Misalkan ada dua bug lama: satu membuat kurang 1.000, satu membuat lebih 300. Kamu membetulkan yang kedua dengan benar, dan selisihnya naik dari 700 menjadi 1.000.',
          'Kalau yang kamu ikuti hanya besarnya angka, perbaikan yang benar itu akan dibatalkan. Kalau kamu merinci, kamu tahu bahwa 300 tadi memang tidak pernah layak ada, dan yang tersisa sekarang adalah satu bug yang tampil utuh.') },
      { id: 'rinci', title: 'Merinci tanpa memeriksa semuanya', body:
        p('Merinci 150 rupiah terdengar melelahkan kalau ada ratusan transaksi. Kamu bisa meminjam tenaga komputer. Simpan daftar nilai per baris sebelum perubahan, simpan lagi sesudahnya, lalu bandingkan kedua berkas itu. Yang muncul hanya baris yang bergeser.',
          'Biasanya daftarnya pendek dan langsung bercerita. Kalau semua baris yang berubah memiliki diskon, perubahanmu bekerja di wilayah diskon. Kalau yang berubah malah transaksi tanpa diskon, ada pengaruh yang tidak kamu rencanakan, dan itu perlu dijelaskan sebelum melangkah lagi.') },
      { id: 'benar', title: 'Kapan mitosnya ternyata benar', body:
        p('Untuk ukuran yang dibentuk oleh banyak sebab kecil dan semuanya searah, angka yang membaik memang tanda kemajuan. Waktu muat halaman yang turun setelah gambar diperkecil, jumlah error yang berkurang setelah satu penyebab ditutup, atau ukuran aplikasi yang menyusut termasuk jenis ini. Itu pun perlu diukur beberapa kali karena angkanya bisa bergoyang sendiri.',
          'Hitungan uang, stok, dan kehadiran berbeda. Jawabannya tepat satu, dan setiap penyimpangan punya alasan. Di wilayah itu, 850 yang tidak bisa dijelaskan tidak lebih baik daripada 1.000 yang tidak bisa dijelaskan. Bahkan 1.000 yang kamu kenal sejak pagi mungkin lebih berguna, karena setidaknya ia belum dicampuri siapa pun.') },
      { id: 'ucap', title: 'Cara mengabarkannya', body:
        p('Saat angkanya membaik dan kamu belum bisa merinci, pilih kalimat yang tidak menjual harapan: “Angkanya berubah dari 1.000 ke 850 setelah perubahan terakhir. Aku belum tahu asal 150-nya, jadi belum kuhitung sebagai perbaikan.”',
          'Kalimat itu mungkin terdengar terlalu hati-hati. Pendengarmu tetap mendapat perkembangan, dan tidak ada yang perlu kamu tarik kembali besok pagi.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w22-17-audit-tumpukan-perubahan',
    title: 'Audit Lima Menit untuk Tumpukan Perubahanmu',
    excerpt: 'Jalankan git diff --stat, beri nama dugaan pada setiap berkas, lalu putuskan. Contoh lengkapnya memakai aplikasi jadwal pelajaran yang jamnya bergeser.',
    tags: ['Git', 'Praktik kerja'],
    lead: 'Di tengah pencarian bug, ada satu perintah yang menunjukkan apakah kamu masih mencari atau sudah tersesat. Hasilnya muat dalam beberapa baris.',
    sections: [
      { id: 'kapan', title: 'Kapan audit ini dijalankan', body:
        p('Pakai saat sudah ada lebih dari satu perubahan dan bugnya masih hidup. Pemicu lain yang bagus: kamu baru kembali dari rapat, baru menjawab telepon, atau baru saja menjawab “hampir” kepada seseorang.',
          'Contoh kita memakai aplikasi jadwal pelajaran sekolah. Guru melapor bahwa jam pelajaran keempat hari Jumat tampil lima belas menit lebih lambat daripada jadwal di dinding. Kamu sudah mencobanya selama dua jam.') },
      { id: 'lihat', title: 'Langkah 1: lihat isinya', body:
        pre('git status --short\ngit diff HEAD --stat') +
        p('Perintah pertama menampilkan semua berkas yang berubah, termasuk berkas baru yang belum dikenal Git. Perintah kedua menampilkan jumlah baris yang berubah di tiap berkas, baik yang sudah masuk ' + c('git add') + ' maupun yang belum. Kalau hanya memakai ' + c('git diff --stat') + ', perubahan yang sudah di-' + c('add') + ' tidak ikut tampil.',
          'Untuk contoh ini, hasilnya empat berkas:') +
        pre('jadwal/hitung.ts     | 6 +++---\njadwal/istirahat.ts  | 4 ++--\nutil/waktu.ts        | 9 ++++++---\ntampilan/kartu.css   | 2 +-') },
      { id: 'tanya', title: 'Langkah 2: dua pertanyaan per berkas', body:
        p('Untuk setiap berkas, tulis dugaan yang diuji dan hasil yang terlihat. Buka isi perubahannya kalau lupa, tetapi jangan mengubah apa pun dulu.') +
        table(['Berkas', 'Menguji dugaan apa?', 'Hasilnya?'],
          ['hitung.ts', 'Durasi pelajaran hari Jumat salah', 'Tidak ada yang berubah'],
          ['istirahat.ts', 'Istirahat Jumat dihitung dua kali', 'Jam keempat maju 15 menit, jam kelima ikut maju'],
          ['waktu.ts', '?', '?'],
          ['kartu.css', 'Tidak ada, hanya merapikan', 'Tidak berhubungan']) +
        p('Tanda tanya di baris ketiga adalah inti audit ini. Kamu mengubah sembilan baris di berkas yang dipakai seluruh aplikasi, dan tidak ingat alasannya. Selama berkas itu masih berubah, hasil di baris kedua pun tidak bisa dipercaya, karena mungkin keduanya bekerja bersama.') },
      { id: 'putus', title: 'Langkah 3: putuskan', body:
        p('Aturannya tegas supaya mudah dijalankan saat lelah:') +
        ul(b('Semua berkas terjawab:') + ' kembalikan yang hasilnya “tidak ada”, sisakan maksimal satu percobaan yang sedang berjalan.',
          b('Ada satu saja yang tidak terjawab:') + ' berhenti menambah. Simpan semuanya ke samping dan mulai lagi dari keadaan yang kamu kenal.',
          b('Ada perapian yang menumpang:') + ' pindahkan ke catatan “nanti”, lalu batalkan dari pencarian ini.') +
        p('Dalam contoh ini berlaku aturan kedua. Simpan dengan pesan yang jelas:') +
        pre('git stash push -u -m "jadwal jumat: 4 berkas, waktu.ts tidak jelas"') +
        p('Setelah itu tabel di atas menjadi rencana kerja. Dugaan soal istirahat punya hasil yang paling menarik, jadi ia yang pertama diuji lagi, kali ini sendirian.') },
      { id: 'kenapa', title: 'Kenapa pertanyaannya hanya dua', body:
        p('Kamu mungkin tergoda menambah kolom: siapa yang menyarankan, berapa lama, seberapa yakin. Tahan dulu. Audit ini dipakai saat kepala penuh, dan formulir panjang akan dilewati persis ketika dibutuhkan.',
          'Dua pertanyaan itu dipilih karena saling mengunci. Berkas yang punya dugaan tetapi tidak punya hasil berarti percobaannya belum selesai. Berkas yang punya hasil tetapi tidak punya dugaan berarti kamu melihat sesuatu bergeser tanpa tahu apa yang ditanyakan. Hanya baris yang terisi keduanya yang menambah pengetahuan.',
          'Kalau kamu bekerja berdua, bacakan tabelnya kepada rekanmu. Baris yang membuatmu bergumam “ini waktu itu kenapa ya” adalah baris yang harus keluar.') },
      { id: 'ulang', title: 'Apa yang muncul setelah dipisah', body:
        story('Dari empat berkas menjadi satu jawaban', 'Contoh hasil. Yang berubah adalah cara membaca, percobaannya hampir sama.',
          { at: 'Bersih', title: 'Jam keempat telat 15 menit', text: 'Tiga kali dibuka, tiga kali sama. Titik awalnya jelas.' },
          { at: 'Uji 1', title: 'Hanya istirahat.ts', text: 'Jam keempat benar, jam kelima terlalu cepat. Sekarang pengaruhnya jelas milik berkas ini.', mood: 'up' },
          { at: 'Uji 2', title: 'Hanya waktu.ts', text: 'Tidak ada pengaruh pada Jumat. Sembilan baris itu dicoret.', tag: 'satu tanda tanya hilang', mood: 'up' }) +
        p('Bugnya belum selesai, dan itu tidak apa-apa. Dua jam tadi kamu punya empat perubahan tanpa kesimpulan. Sekarang ada satu petunjuk bersih: aturan istirahat memengaruhi jam keempat dan kelima secara berbeda.') },
      { id: 'tanpa-git', title: 'Kalau perubahannya di luar Git', body:
        p('Git hanya melihat berkas di dalam proyek. Pengaturan di dasbor, isi database, variabel lingkungan, dan pilihan di ponsel uji tidak muncul di sana. Tambahkan satu pertanyaan manual: “Apa yang sudah kuubah selain kode?”',
          'Bagian ini sering membuat orang bingung berjam-jam. Kodenya sudah bersih, tetapi perilakunya tetap aneh, karena satu baris data percobaan masih tertinggal.') +
        checks('Audit selesai kalau',
          'Setiap berkas yang berubah punya satu dugaan dan satu hasil.',
          'Perapian yang menumpang sudah dipindahkan ke catatan lain.',
          'Perubahan di database, pengaturan, dan perangkat ikut terdaftar.',
          'Paling banyak satu percobaan yang masih aktif.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w22-18-hampir-versi-kamu',
    title: 'Apa Isi Kata “Hampir” Versi Kamu?',
    excerpt: 'Tinjau satu hari ketika kamu tersesat tetapi berkata hampir selesai. Lihat apa yang menahan kalimat “aku belum tahu” dan apa yang akhirnya menolongmu.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Setiap orang punya versinya sendiri: “tinggal dikit”, “lagi dirapikan”, “bentar lagi”. Kali ini kita buka bungkusnya dan melihat isinya.',
    sections: [
      { id: 'hari', title: 'Pilih satu hari', body:
        p('Ingat satu hari kerja yang habis untuk satu masalah. Pilih hari ketika seseorang bertanya, dan jawabanmu terdengar lebih baik daripada keadaannya. Bisa soal kode, bisa juga laporan, desain, atau skripsi yang “tinggal kesimpulan”.',
          'Tuliskan jam ketika kamu ditanya dan kata yang kamu pakai. Lalu tuliskan apa yang sebenarnya kamu ketahui pada jam itu. Dua kalimat cukup.') },
      { id: 'jarak', title: 'Seberapa jauh jarak keduanya?', body:
        vs('Kata dan keadaan', 'Yang terucap', 'Yang sering terjadi',
          ['“Tinggal dikit”', 'Penyebabnya belum ketemu'], ['“Lagi dirapikan”', 'Kodenya belum jalan'], ['“Udah ketauan kok”', 'Ada satu dugaan, belum diuji'], ['“Bentar lagi”', 'Tidak ada perkiraan sama sekali']) +
        p('Kalau kata dan keadaanmu berdekatan, hari itu mungkin memang hanya sial. Kalau jaraknya lebar, pertanyaan berikutnya lebih penting daripada bugnya.') },
      { id: 'tahan', title: 'Apa yang menahan “aku belum tahu”?', body:
        p('Pilih yang paling mendekati, lalu lihat apa yang mungkin ditunjukkannya:') +
        ul(b('“Tadi pagi aku sendiri yang bilang gampang.”') + ' Kamu sedang menjaga ucapan lama. Lain kali, sebut perkiraan setelah masalahnya bisa kamu munculkan.',
          b('“Nanti dikira tidak mampu.”') + ' Perhatikan siapa yang membuatmu merasa begitu. Kalau hanya dirimu, coba ucapkan sekali dan lihat reaksinya. Kalau memang lingkungannya, itu persoalan tim yang layak dibicarakan.',
          b('“Aku sungguh merasa hampir.”') + ' Berarti tenagamu tertukar dengan kemajuan. Kamu butuh catatan, sebab perasaan tidak bisa membedakannya.',
          b('“Malas menjelaskan.”') + ' Wajar saat kepala penuh. Siapkan satu kalimat pendek yang tetap jujur: “Belum ketemu, nanti jam empat kuceritakan.”') },
      { id: 'titik', title: 'Kapan sebenarnya kamu mulai tersesat?', body:
        p('Biasanya jauh sebelum pertanyaan itu datang. Coba susun ulang harinya.') +
        story('Titik-titik yang bisa dicari', 'Tandai yang ada di harimu. Yang paling awal adalah yang paling berharga.',
          { at: 'Titik 1', title: 'Dugaan pertama meleset', text: 'Dan kamu lanjut tanpa menulis hasilnya.' },
          { at: 'Titik 2', title: 'Percobaan lama tidak dikembalikan', text: 'Mulai dari sini setiap hasil bercampur.', mood: 'down' },
          { at: 'Titik 3', title: 'Kamu mengulang percobaan yang sama', text: 'Karena lupa bahwa pagi tadi sudah pernah.', mood: 'down' },
          { at: 'Titik 4', title: 'Seseorang bertanya', text: 'Dan “hampir” keluar sebelum kamu sempat berpikir.', tag: 'sudah terlambat beberapa jam' }) +
        p('Kalau kamu bisa menunjuk titik pertama, kamu punya pemicu yang jelas untuk lain kali. Kalau tidak bisa, itu wajar. Artinya hari itu berjalan tanpa penanda sama sekali, dan satu penanda kecil saja sudah akan mengubahnya.') },
      { id: 'tolong', title: 'Apa yang akhirnya menolongmu?', body:
        p('Istirahat, bertanya, tidur, atau membuang semua percobaan? Jawabanmu memberi tahu apa yang sebenarnya kurang pada hari itu.') +
        table(['Yang menolong', 'Yang mungkin kurang'],
          ['Berjalan kaki atau tidur', 'Jarak. Kamu terlalu lama menatap satu tempat'],
          ['Bercerita ke orang lain', 'Susunan. Masalahnya belum pernah kamu ucapkan utuh'],
          ['Membuang semua percobaan', 'Titik awal yang jelas'],
          ['Orang lain langsung melihatnya', 'Mata yang belum terpengaruh dugaanmu'],
          ['Kebetulan', 'Belum ada pelajaran, dan itu perlu diakui juga']) +
        p('Pertolongan itu hampir selalu tersedia beberapa jam lebih awal. Yang menundanya sering kali kata “hampir” tadi, karena orang tidak menawarkan bantuan kepada seseorang yang sebentar lagi selesai.') },
      { id: 'kalimat', title: 'Siapkan kalimatmu sendiri', body:
        p('Kalimat jujur lebih mudah keluar kalau sudah disusun ketika kamu tenang. Isi kerangka ini dengan gaya bicaramu:') +
        quote('“Belum ketemu. Yang sudah pasti [satu fakta]. Sekarang aku sedang memeriksa [satu hal]. Kabar berikutnya [jam].”') +
        p('Kalau kurung pertama tidak bisa diisi, kamu mendapat informasi yang sangat berguna: belum ada satu pun yang pasti. Berhentilah mengubah kode dan cari satu fakta dulu.') },
      { id: 'dengar', title: 'Siapa yang ikut memakai kata itu?', body:
        p('Kembali ke hari yang kamu pilih. Setelah kamu berkata “hampir”, apa yang dilakukan orang yang bertanya? Mungkin tidak ada. Mungkin ia menunda rencana cadangan, menenangkan orang lain, atau pulang dengan anggapan bahwa besok pagi sudah beres.') +
        ul('Kalau kamu tahu akibatnya, tulis dalam satu kalimat. Itu alasan terkuat untuk mengganti jawabanmu lain kali.',
          'Kalau kamu tidak tahu, pertimbangkan untuk menanyakannya. “Waktu itu jawabanku bikin repot tidak?” adalah pertanyaan pendek yang sering membuka obrolan jujur dua arah.') +
        p('Bisa jadi orang itu juga mengingat hari ketika ia sendiri berkata hampir kepadamu.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Pilih satu orang yang paling sering bertanya kepadamu. Beri tahu bahwa mulai sekarang kamu akan menjawab dengan fakta dan jam kabar berikutnya, dan minta ia menagih kalau kamu kembali berkata “hampir”.',
          'Janji kecil kepada satu orang ini lebih kuat daripada tekad di dalam kepala. Dan ketika giliran dia yang tersesat, ia sudah tahu bahwa di dekatmu kalimat “aku belum tahu” boleh diucapkan dengan biasa saja.') },
    ],
  },
];
