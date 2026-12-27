import { p, ul, ol, b, table, fig, node, arr, row, story, vs, checks, quote, chat, halve, range, screens, cycle, pre } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w23-19-membelah-masalah-menjadi-dua',
    title: 'Dua Pertanyaan di Tengah Jalur Mengalahkan Banyak Tebakan',
    excerpt: 'Pilih titik di tengah perjalanan data, lalu tanyakan apakah nilainya masih benar. Satu jawaban pendek bisa menggugurkan separuh masalah sekaligus.',
    tags: ['Debugging', 'Pemecahan masalah'],
    lead: 'Pertanyaan “apa penyebabnya” bisa dijawab dengan belasan cara. Pertanyaan “di sini masih benar atau sudah salah” hanya punya dua jawaban.',
    sections: [
      { id: 'kasus', title: 'Dua ratus ribu yang tidak sampai', body:
        p('Panitia konser kampus menjual 480 tiket seharga 200.000. Uang yang masuk ke rekening penampungan 96 juta, cocok sampai rupiah terakhir. Halaman panitia menampilkan 95.800.000. Satu tiket seperti menguap.',
          'Data itu berjalan melewati enam tempat: pembayaran di HP pembeli, kiriman ke server, penyimpanan, perhitungan laporan, kiriman balik, lalu tampilan di halaman panitia. Di ujung kiri angkanya benar. Di ujung kanan sudah salah. Di antara keduanya pasti ada satu tempat saat benar berubah menjadi salah.',
          'Kalimat terakhir itu kunci seluruh cara ini. Kamu tidak perlu tahu penyebabnya untuk yakin bahwa perubahannya terjadi di suatu tempat, dan tempat bisa dicari dengan tertib.') },
      { id: 'tengah', title: 'Pertanyaan pertama: tepat di tengah', body:
        p('Mulai dari penyimpanan, karena letaknya di tengah dan isinya bisa dilihat. Jumlahkan sendiri semua tiket yang tersimpan dengan kueri terpisah, tanpa memakai kode laporan yang sedang dicurigai.') +
        pre("SELECT COUNT(*), SUM(harga)\nFROM tiket\nWHERE acara = 'konser-kampus'\n  AND status = 'lunas';\n\n480 | 96000000") +
        p('Hasilnya benar. Berarti ketiga tempat di sebelah kiri sudah bekerja untuk kasus ini. HP, jaringan, dan penyimpanan boleh ditinggalkan, beserta semua dugaan yang menempel di sana. Kamu tidak memeriksanya satu per satu. Satu angka yang benar di hilir sudah cukup sebagai saksi untuk semua yang di hulu.') },
      { id: 'kanan', title: 'Pertanyaan kedua: belah sisa yang kanan', body:
        p('Sisanya tiga tempat: perhitungan, kiriman balik, tampilan. Pilih lagi titik di antaranya. Apa yang sebenarnya dikirim server ke halaman panitia? Buka jawabannya di tab jaringan peramban: 95.800.000.',
          'Sudah salah sebelum sampai di layar. Tampilan dan simpanan lama di peramban ikut gugur. Yang tersisa hanya satu tempat, yaitu perhitungan laporan di server.') +
        halve('Enam tempat menjadi satu', 'Angka di dalam batang adalah jumlah tempat yang masih mungkin.',
          [6, 'Semua tempat masih dicurigai'], [3, 'Data tersimpan benar, sisi kiri gugur'], [1, 'Kiriman server sudah salah, tampilan gugur']) +
        p('Dua pertanyaan. Sekarang kamu membuka kode laporan dengan sasaran yang jelas: dari 480 tiket yang masuk, kenapa yang terjumlah hanya 479?') +
        p('Urutannya juga boleh berbeda. Seandainya pertanyaan pertama dijawab 95.800.000, sisi kanan yang menunggu, dan kamu akan membelah tiga tempat di sebelah kiri. Rencananya simetris, jadi kamu tidak perlu berharap jawabannya jatuh ke arah tertentu.') },
      { id: 'syarat', title: 'Tiga hal yang membuat jawabannya sah', body:
        ol(b('Nilai yang benar sudah diketahui.') + ' Kamu harus tahu bahwa angka seharusnya 96 juta. Tanpa itu, melihat isi titik tengah tidak menjawab apa-apa.',
          b('Kasusnya sama di setiap titik.') + ' Acara yang sama, tanggal yang sama, akun yang sama. Data uji di satu titik dan data asli di titik lain akan menghasilkan coretan palsu.',
          b('Cara memeriksanya terpisah.') + ' Kalau kamu memeriksa penyimpanan lewat fungsi laporan yang rusak, kamu sedang bertanya kepada tersangka.') +
        p('Syarat ketiga sering dilanggar tanpa terasa, sebab fungsi yang ada memang paling mudah dipanggil. Kueri singkat yang kamu tulis sendiri biasanya lebih dapat dipercaya untuk keperluan ini, walaupun hanya dipakai sekali.') +
        p('Coba langgar syarat kedua sebentar di kepalamu. Kamu melihat data tersimpan di komputermu, lalu melihat halaman panitia di server asli. Yang pertama berisi 480, yang kedua 479. Kesimpulan “perhitungannya salah” terasa kuat, padahal kamu membandingkan dua dunia yang berbeda.') },
      { id: 'pilih', title: 'Tengah menurut apa?', body:
        p('Tengah tidak harus tepat secara hitungan. Pilih titik yang membagi kecurigaanmu kira-kira seimbang dan bisa dilihat dalam hitungan menit. Penyimpanan sering menjadi pilihan bagus karena isinya diam dan mudah ditanyai. Batas antara server dan aplikasi juga baik, karena apa yang lewat di sana bisa direkam.',
          'Kalau titik terbaik butuh satu jam untuk dibuka, sementara tetangganya butuh dua menit, ambil tetangganya. Dua belahan yang sedikit miring tetap lebih cepat daripada satu belahan sempurna yang tidak kunjung selesai.') },
      { id: 'setelah', title: 'Setelah tinggal satu tempat', body:
        p('Pembelahan memberi alamat. Penyebabnya masih harus dipahami. Untuk tiket konser, mungkin ada satu pembelian yang lunas lewat tengah malam dan jatuh di luar rentang laporan. Mungkin satu pembeli memakai nama kosong dan terbuang saat penggabungan.',
          'Sesudah diperbaiki, periksa sekali lagi dari ujung: halaman panitia harus menampilkan 96 juta. Pemeriksaan ujung ini menangkap keadaan yang tidak bisa dilihat dari tengah, yaitu dua kesalahan yang sebelumnya tampak seperti satu.') +
        p('Simpan juga cara kamu melihat kedua titik tadi. Kueri dan alamat permintaannya hanya beberapa baris, dan pada konser berikutnya pemeriksaan yang sama bisa selesai sebelum panitia sempat panik.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w23-20-garis-di-tengah-papan',
    title: 'Menunggu Hasil Kueri dengan Spidol Masih Terbuka',
    excerpt: 'Kamu belum tahu penyebabnya, tetapi sudah tahu apa yang dicoret untuk tiap jawaban. Kenali posisi yang baik ini dan sepuluh menit yang mengantarmu ke sana.',
    tags: ['Debugging', 'Kebiasaan kerja'],
    lead: 'Ada jenis ketidaktahuan yang terasa tenang. Kamu tidak tahu jawabannya, tetapi kamu tahu persis apa yang akan dilakukan setelah jawabannya datang.',
    sections: [
      { id: 'adegan', title: 'Yang terlihat dari belakang punggungmu', body:
        p('Di papan ada enam kotak berjajar. Itu perjalanan stok sebuah gudang sepatu, dari pemindaian barang masuk sampai angka yang dibaca pembeli. Di ujung kanan, toko menampilkan 12 pasang. Di rak ada 15.',
          'Kamu sudah menarik garis tegak di tengah. Di terminal, satu kueri sedang berjalan: berapa stok yang tersimpan untuk sepatu itu? Spidolmu masih terbuka, dan kamu menunggu.') +
        fig('Papan pada saat menunggu', 'Kotak yang disorot sedang ditanyai.',
          row(node('Pindai', '15 pasang'), arr(), node('Kirim', '?'), arr(), node('Simpan', 'Sedang ditanya', true)),
          row(node('Hitung stok bebas', '?'), arr(), node('Kirim ke toko', '?'), arr(), node('Tampil', '12 pasang'))) },
      { id: 'beda', title: 'Apa yang membedakan saat ini', body:
        p('Dari luar kamu tampak diam. Di dalam, sesuatu sudah berubah dibanding setengah jam sebelumnya. Waktu itu setiap ide melahirkan ide lain. Sekarang ada satu pertanyaan, dan kedua jawabannya sudah punya rencana.') +
        table(['Jawaban', 'Yang kucoret', 'Yang kulakukan berikutnya'],
          ['15 tersimpan', 'Pindai, kirim, simpan', 'Lihat hasil hitungan stok bebas'],
          ['12 tersimpan', 'Hitung, kirim, tampil', 'Lihat catatan pindaian yang tiba'],
          ['Angka lain', 'Belum mencoret apa pun', 'Cari kemungkinan dua masalah sekaligus']) +
        p('Baris ketiga jarang dipikirkan orang. Menuliskannya sebelum hasil keluar mencegahmu memaksa angka 13 agar cocok dengan salah satu cerita.') +
        p('Rekan yang bertanya “sedang apa” juga mendapat jawaban yang jelas. Kamu bisa menunjuk satu kotak dan berkata, “Kalau di sini 15, masalahnya di kanan.” Ia langsung bisa ikut berpikir, atau setidaknya tahu bahwa kamu tidak sedang melamun.') },
      { id: 'goda', title: 'Godaan selama menunggu', body:
        ul('Membuka kode laporan “sambil menunggu”, lalu tenggelam di sana.',
          'Menjalankan pemeriksaan kedua sebelum yang pertama selesai, sehingga hasilnya tertukar.',
          'Mengubah satu hal kecil karena kelihatannya jelas salah.',
          'Menebak jawabannya, lalu kecewa ketika keliru.') +
        p('Tahan sebentar. Kalau kuerinya butuh waktu, pakai untuk menulis pertanyaan kedua bagi masing-masing jawaban. Persiapan itu membuat langkah sesudahnya berjalan tanpa jeda.') +
        p('Godaan ketiga paling merusak. Kalau kamu mengubah kode saat pemeriksaan masih berjalan, hasil berikutnya tidak lagi bercerita tentang bug yang sama. Pembeli melihat 12 karena keadaan tadi pagi. Keadaan itu perlu tetap utuh sampai letaknya kamu ketahui, kecuali ada kerugian yang harus segera dihentikan.') },
      { id: 'sepuluh', title: 'Sepuluh menit menuju posisi ini', body:
        story('Dari bingung ke satu garis', 'Pembagian waktu contoh untuk stok yang selisih tiga.',
          { at: 'Menit 0–2', title: 'Tulis kedua ujung', text: 'Kiri: 15 di rak. Kanan: 12 di toko. Sertakan kode barang dan jam melihatnya.' },
          { at: 'Menit 2–5', title: 'Gambar tempat di antaranya', text: 'Paling banyak delapan kotak. Kalau ragu, tulis tanda tanya.' },
          { at: 'Menit 5–6', title: 'Tarik garis', text: 'Pilih kotak dekat tengah yang isinya bisa dibuka sekarang.', tag: 'titik tengah' },
          { at: 'Menit 6–8', title: 'Tulis arti jawabannya', text: 'Dua jawaban yang diharapkan dan satu untuk kejutan.' },
          { at: 'Menit 8–10', title: 'Jalankan', text: 'Baca saja datanya. Belum ada yang diubah.', mood: 'up' }) +
        p('Menit kedua sampai kelima biasanya paling lama untuk sistem yang asing. Jangan mengejar gambar yang lengkap. Kotak “hitung stok bebas” boleh berisi sepuluh fungsi. Selama kamu tahu apa yang masuk dan apa yang keluar, satu kotak sudah cukup untuk sekarang.') },
      { id: 'hasil', title: 'Ketika angkanya muncul', body:
        p('Layar menampilkan 15. Kamu mencoret tiga kotak kiri dan merasakan kelegaan yang agak lucu, karena sebenarnya belum ada yang diperbaiki. Nikmati, lalu tarik garis berikutnya.',
          'Di sisi kanan ada perhitungan stok bebas, yaitu stok di rak dikurangi barang yang sudah dipesan tetapi belum dikirim. Kamu melihat tiga pasang ditahan untuk pesanan yang ternyata sudah batal. Angka 12 itu hasil hitungan yang tepat dari penahanan yang lupa dilepas.',
          'Seandainya pagi tadi kamu mulai dari “tampilannya pasti menyimpan data lama”, kamu mungkin membersihkan simpanan, memuat ulang, dan tetap mendapat 12 sambil makin bingung.') +
        p('Ada godaan untuk langsung memperbaiki stok sepatu itu menjadi 15 dengan tangan. Kalau pembeli sedang menunggu, boleh saja, asalkan kamu mencatatnya. Setelah itu tetap cari kenapa pesanan batal tidak melepas tahanannya, karena besok barang lain akan mengalami hal yang sama.') },
      { id: 'macet', title: 'Kalau tidak sampai ke posisi itu', body:
        p('Sepuluh menit bisa habis tanpa garis. Biasanya karena salah satu dari tiga hal: kamu belum tahu nilai yang benar, tidak tahu tempat apa saja yang dilewati, atau tidak punya jalan untuk melihat isinya. Ketiganya bisa ditanyakan kepada orang lain dengan kalimat pendek.') +
        quote('“Aku butuh melihat stok tersimpan untuk satu kode sepatu. Kamu tahu cara tercepat membukanya?”') +
        p('Permintaan bantuan yang muncul dari papan seperti ini mudah dijawab. Orang gudang tidak perlu mengerti bugnya untuk membantumu mendapat satu angka.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w23-21-satu-jawaban-separuh-hilang',
    title: 'Kenapa Pertanyaan Berjawaban Dua Bisa Secepat Itu',
    excerpt: 'Membelah masalah bekerja karena setiap jawaban menghapus separuh ruang pencarian. Pahami syarat di baliknya supaya kamu tahu kapan ia bisa menipu.',
    tags: ['Debugging', 'Konsep dasar'],
    lead: 'Seribu kemungkinan terdengar menakutkan. Kalau setiap pertanyaan membuang separuhnya, sepuluh pertanyaan sudah cukup.',
    sections: [
      { id: 'hitung', title: 'Hitungan yang bekerja untukmu', body:
        p('Bagi dua seribu berulang kali: 500, 250, 125, dan seterusnya. Setelah sekitar sepuluh kali, tinggal satu. Dua ribu kemungkinan hanya menambah satu pertanyaan. Inilah alasan pencarian dengan membelah tetap ringan walaupun sistemnya besar.') +
        table(['Tempat yang mungkin', 'Pertanyaan yang dibutuhkan'],
          ['8', '3'], ['16', '4'], ['64', '6'], ['1.000', 'sekitar 10']) +
        p('Bandingkan dengan pertanyaan “apa penyebabnya?” Jawabannya terbuka, tidak ada batas, dan satu jawaban yang gugur tidak memberi tahu apa-apa tentang sisanya.') +
        p('Angka itu juga menjelaskan kenapa sistem yang terlihat rumit tidak perlu membuatmu gentar. Menambah dua kali lebih banyak bagian hanya menambah satu pertanyaan. Yang memperlambat pencarian biasanya mahalnya setiap pertanyaan, misalnya data yang sulit dibuka, dan jumlah bagiannya jarang menjadi masalah utama.') },
      { id: 'syarat', title: 'Satu syarat yang membuatnya sah', body:
        p('Ada anggapan yang diam-diam menopang semuanya: ' + b('sekali nilainya salah, ia tetap salah sampai ujung.') + ' Sebelum titik kerusakan semuanya benar, sesudahnya semuanya salah. Dengan bentuk seperti itu, satu titik yang benar menjamin seluruh hulunya, dan satu titik yang salah menunjuk ke hulu.',
          'Misalnya aplikasi beasiswa menampilkan nominal 2 juta padahal seharusnya 2,5 juta. Kalau angka tersimpan 2,5 juta, pasti ada perubahan sesudah penyimpanan. Kesimpulan itu tidak bergantung pada pengalaman atau naluri, sehingga orang baru di tim bisa mencapainya secepat orang lama.') +
        p('Perhatikan betapa kecil pengetahuan yang dibutuhkan. Kamu tidak perlu tahu bagaimana nominal dihitung, siapa yang menulis kodenya, atau bahasa apa yang dipakai. Kamu hanya perlu tahu nilai yang seharusnya dan cara melihat nilai yang ada.') },
      { id: 'arah', title: 'Benar dan salah menunjuk arah berbeda', body:
        fig('Membaca jawaban di titik tengah', 'Kotak yang disorot adalah titik yang diperiksa.',
          row(node('Kalau salah', 'Cari di sini, sebelum titik'), arr(), node('Titik tengah', 'Benar atau salah?', true), arr(), node('Kalau benar', 'Cari di sini, sesudah titik'))) +
        p('Mudah terbalik ketika lelah. Nilai yang ' + b('salah') + ' di titik tengah tidak berarti titik itu pelakunya. Ia bisa saja hanya meneruskan nilai yang sudah rusak sebelumnya. Yang boleh kamu tinggalkan untuk sementara adalah bagian sesudahnya.',
          'Kata “sementara” dipilih dengan sengaja. Bagian sesudah titik itu belum terbukti sehat. Ia hanya belum perlu diperiksa, karena yang masuk ke sana sudah keliru.') +
        p('Cara mudah mengingatnya: bayangkan sungai yang keruh. Kalau di jembatan airnya sudah keruh, berjalanlah ke hulu. Kalau di jembatan masih jernih, sumber keruhnya ada di hilir, di antara jembatan dan tempat kamu pertama kali melihatnya.') },
      { id: 'lain', title: 'Pipa, kabel, dan antrean', body:
        p('Tukang ledeng memakai pikiran yang sama. Air di rumah tidak mengalir. Ia membuka keran di dekat meteran. Kalau di sana deras, masalahnya ada di dalam rumah. Kalau kering, tidak ada gunanya membongkar kamar mandi.',
          'Orang yang mencari bagian kabel yang putus juga mengukur di tengah, lalu pindah ke separuh yang mati. Di kedua contoh itu ada sesuatu yang mengalir dari satu ujung ke ujung lain, dan ada cara mengukur di tengahnya. Begitu kamu melihat bentuk itu pada sebuah masalah, membelah hampir selalu layak dicoba.') +
        p('Yang membuat contoh-contoh itu berhasil adalah ukuran yang jelas di titik tengah. Air mengalir atau tidak. Kabel tersambung atau putus. Kalau di aplikasimu titik tengahnya hanya bisa dijawab “kelihatannya baik”, perbaiki dulu ukurannya sampai jawabannya tegas.') },
      { id: 'retak', title: 'Bentuk masalah yang membuatnya menipu', body:
        ul(b('Dua kesalahan saling menutupi.') + ' Di satu tempat nilainya bertambah seribu, di tempat lain berkurang seribu. Titik di antaranya salah, ujungnya tampak benar.',
          b('Data bercabang lalu bertemu lagi.') + ' Titik yang kamu periksa hanya melihat satu cabang. Gambar kedua cabangnya, lalu belah masing-masing.',
          b('Salah karena gabungan.') + ' Setiap bagian benar sendiri-sendiri, tetapi satuannya berbeda. Yang satu mengirim gram, yang lain membaca kilogram. Titik tengah tampak benar, dan kesalahannya ada pada kesepakatan di antara keduanya.',
          b('Jawabannya berubah-ubah.') + ' Titik yang sama kadang benar, kadang salah. Coretanmu menjadi taruhan.') +
        p('Untuk bentuk ketiga, catat nilai beserta satuannya. Tulisan “2500” di titik tengah bisa berarti benar atau berarti bencana, bergantung pada kata yang mengikutinya.') },
      { id: 'pegang', title: 'Cara memegang prinsip ini', body:
        p('Setiap kali membelah, ucapkan tiga hal: nilai yang seharusnya, nilai yang terlihat, dan sisi yang kutinggalkan karena itu. Kalau salah satu tidak bisa diucapkan, belahannya belum sah.') +
        quote('“Seharusnya 2,5 juta. Yang tersimpan 2,5 juta. Jadi semua yang sebelum penyimpanan kutinggalkan.”') +
        p('Kalimat sependek itu juga cukup untuk memberi kabar kepada rekan. Dan kalau pada akhirnya kamu sampai di satu kotak yang ternyata sehat, kembalilah ke kalimat-kalimat tersebut. Salah satunya pasti keliru, dan karena tertulis, kamu bisa mencarinya tanpa mengulang dari awal.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w23-22-mulai-periksa-dari-awal-jalur',
    title: 'Mitos: Tertib Berarti Memeriksa dari Langkah Pertama',
    excerpt: 'Maju selangkah demi selangkah terasa rapi dan aman. Pada jalur enam belas langkah, kerapian itu bisa menelan belasan pemeriksaan yang tidak diperlukan.',
    tags: ['Debugging', 'Efisiensi'],
    lead: 'Langkah pertama beres. Langkah kedua beres. Langkah ketiga beres. Berapa lama lagi kamu akan menerima kabar baik yang tidak berguna?',
    sections: [
      { id: 'rasa', title: 'Kenapa urutan terasa benar', body:
        p('Cerita dibaca dari awal. Resep diikuti dari langkah satu. Kita dilatih mengerjakan sesuatu berurutan, dan orang yang melompat sering dianggap ceroboh. Memeriksa bug dari langkah pertama mendapat pujian yang sama: teliti, sabar, tidak ada yang terlewat.',
          'Cara ini juga memberi kenyamanan pada setiap langkah. Setiap “beres” terasa seperti kemajuan. Kamu punya centang hijau yang berjajar, dan centang itu nyata. Hanya nilainya yang kecil.') +
        p('Ditambah lagi, berjalan dari depan tidak menuntut keputusan. Kamu selalu tahu langkah berikutnya, yaitu nomor selanjutnya. Memilih titik tengah meminta kamu menggambar jalurnya dan mempertanggungjawabkan pilihan itu. Rasa aman dari urutan sebagian berasal dari kebebasan untuk tidak memilih.') },
      { id: 'hitung', title: 'Harga setiap centang hijau', body:
        p('Ambil contoh pengajuan izin usaha di aplikasi pemerintah kota. Berkas pemohon melewati enam belas langkah, dari unggahan sampai surat terbit. Di surat, nama usahanya terpotong. Langkah mana yang memotongnya?') +
        range('Pemeriksaan untuk enam belas langkah', 'Dari kasus paling beruntung sampai paling sial, jika ujung akhirnya sudah pasti salah.', 'pemeriksaan', 16,
          { name: 'Dari depan, satu per satu', from: 1, to: 15, note: 'bergantung letaknya' },
          { name: 'Dari tengah, dibelah dua', from: 4, to: 4, note: 'hampir selalu sama' }) +
        p('Dari depan, kamu bisa beruntung kalau kerusakannya ada di langkah awal. Rata-ratanya tetap jauh lebih mahal, dan yang paling merepotkan, kamu tidak bisa memperkirakan kapan selesai. Dari tengah, empat pemeriksaan sudah cukup di mana pun letaknya, jadi kamu bisa berkata “sebelum makan siang” dengan dasar yang jelas.') },
      { id: 'gratis', title: 'Satu pemeriksaan mewakili banyak langkah', body:
        p('Yang membuat orang ragu biasanya kalimat ini: “Tapi langkah satu sampai tujuh belum kuperiksa.” Sebenarnya sudah. Kalau nama usaha masih utuh di langkah delapan, ketujuh langkah sebelumnya tidak memotongnya. Hasil akhir mereka sudah kamu lihat sendiri.',
          'Jadi melompat ke tengah tidak melewatkan apa pun. Kamu hanya menanyai langkah paling hilir dari kelompok itu, dan jawabannya berlaku untuk semuanya. Ketertiban tetap ada. Bentuknya berupa urutan belahan yang bisa dituliskan dan diulang orang lain.') +
        vs('Dua macam tertib', 'Berurutan', 'Membelah',
          ['“Langkah 3 beres”', '“Langkah 1 sampai 8 beres”'],
          ['Sisa pekerjaan belum diketahui', 'Sisa pekerjaan tinggal separuh'],
          ['Berhenti saat kebetulan ketemu', 'Berhenti setelah empat belahan']) },
      { id: 'ganti', title: 'Yang sebaiknya kamu percaya', body:
        p('Pegang kalimat ini: ' + b('mulai dari tempat yang jawabannya paling banyak menghapus.') + ' Tanpa petunjuk, tempat itu ada di tengah. Dengan petunjuk, ia bergeser.',
          'Untuk nama yang terpotong, misalnya, kamu tahu surat dibuat dari satu templat pada langkah lima belas. Kalau pemotongan sering terjadi di templat, periksa tepat sebelum langkah itu. Kalau di sana namanya utuh, hanya dua langkah tersisa. Kalau sudah terpotong, kamu kembali ke separuh awal dengan kerugian satu pemeriksaan.') +
        p('Kerugian satu pemeriksaan itulah yang membuat petunjuk boleh dicoba. Selama kamu kembali membelah sesudahnya, tebakan yang meleset tidak menyeretmu terlalu jauh. Yang mahal adalah berpindah dari petunjuk ke petunjuk tanpa pernah kembali ke gambar jalurnya.') },
      { id: 'benar', title: 'Kapan mulai dari depan memang tepat', body:
        ul('Jalurnya pendek. Untuk tiga langkah, urutan apa pun hampir sama saja.',
          'Kamu belum mengenal jalurnya. Berjalan sekali dari awal sampai akhir adalah cara belajar yang baik, dan setelah itu kamu bisa membelah.',
          'Titik tengahnya mahal dibuka, sementara langkah awal bisa dilihat dalam hitungan detik.',
          'Kesalahan merusak semua yang mengikutinya, misalnya data pribadi yang tertukar. Sumber masukannya perlu dipastikan lebih dulu demi keselamatan.',
          'Kamu menjalankan kode di debugger dan hanya ada beberapa baris untuk dilangkahi.') +
        p('Memeriksa masukan pertama juga murah dan sering layak. Pastikan pemohon memang menulis nama yang lengkap. Itu memeriksa ujung kiri, sebuah syarat sebelum membelah, dan tidak sama dengan menyusuri seluruh jalur.') },
      { id: 'coba', title: 'Percobaan untuk yang masih ragu', body:
        p('Ambil bug yang sudah selesai dan kamu tahu letaknya. Hitung berapa pemeriksaan yang kamu lakukan waktu itu, lalu bayangkan membelahnya dari tengah. Tulis kedua angkanya.') +
        chat('Laporan yang berbeda bunyinya', 'Rekan yang menunggu mendengar perbedaannya dengan jelas.',
          { who: 'Rekan', text: 'Sudah sampai mana?' },
          { who: 'Berurutan', text: 'Langkah lima aman. Lanjut ke enam.' },
          { who: 'Membelah', text: 'Tinggal empat langkah, antara sembilan dan dua belas.', me: true }) +
        p('Pada beberapa bug, cara berurutan ternyata lebih cepat karena kerusakannya kebetulan di depan. Itu wajar. Kamu tidak memilih cara berdasarkan hari yang beruntung. Kamu memilih yang tetap masuk akal ketika hari itu tidak beruntung.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w23-23-belah-tiga-kali-sebelum-siang',
    title: 'Belah Tiga Kali Sebelum Makan Siang',
    excerpt: 'Lima langkah membelah jalur data berisi delapan kotak sampai tinggal satu, dikerjakan utuh pada ongkos kirim yang melonjak karena berat paket keliru.',
    tags: ['Debugging', 'Metode kerja'],
    lead: 'Delapan kotak, tiga pertanyaan, satu alamat. Siapkan kertas, karena langkah pertamanya memang menggambar.',
    sections: [
      { id: 'kasus', title: 'Kasusnya', body:
        p('Penjual kerajinan mengirim paket 1,2 kilogram. Ongkos kirim yang ditagihkan setara 12 kilogram. Ekspedisi bersikeras bahwa mereka hanya memakai berat yang diterima dari aplikasi. Penjual bersikeras sudah mengisi 1,2.',
          'Kedua orang itu bisa saja jujur. Di antara mereka ada aplikasimu.') },
      { id: 'gambar', title: 'Langkah 1: gambar paling banyak delapan kotak', body:
        table(['No', 'Tempat', 'Cara melihat isinya'],
          ['1', 'Isian penjual', 'Tangkapan layar'],
          ['2', 'Data yang dikirim peramban', 'Tab jaringan'],
          ['3', 'Data diterima server', 'Log permintaan'],
          ['4', 'Berat tersimpan', 'Kueri'],
          ['5', 'Data pesanan digabung', 'Halaman admin'],
          ['6', 'Berat dibulatkan', 'Jalankan fungsinya'],
          ['7', 'Permintaan ke ekspedisi', 'Log keluar'],
          ['8', 'Tagihan ekspedisi', 'Surat tagihan']) +
        p('Kalau tempatnya lebih dari delapan, gabungkan yang berdekatan. Kotak besar bisa dibuka lagi belakangan. Kolom ketiga penting: kotak yang tidak punya cara dilihat tidak bisa dipakai sebagai titik belah.') +
        p('Mengisi kolom ketiga sering memakan waktu lebih lama daripada menggambar kotaknya. Tidak apa-apa. Kalau dua atau tiga kotak kosong kolomnya, kamu masih bisa bekerja dengan sisanya. Tandai yang kosong itu sebagai bahan perbaikan setelah bugnya selesai, sebab di sanalah pencarian berikutnya akan tersendat.') },
      { id: 'ujung', title: 'Langkah 2: tulis nilai di kedua ujung', body:
        p('Kiri: 1,2 kilogram. Kanan: 12 kilogram. Tulis satuannya, dan tulis juga nomor pesanannya. Mulai sekarang semua pemeriksaan memakai pesanan itu saja.',
          'Pastikan ujung kiri benar-benar benar. Lihat tangkapan layar atau minta penjual menunjukkan isiannya. Kalau ternyata ia mengetik 12, pekerjaanmu selesai di sini, dan yang perlu diperbaiki mungkin petunjuk di formulirnya.') +
        p('Sekalian tulis kapan kamu melihat kedua nilai itu. Kalau penjual sempat mengedit pesanannya setelah tagihan keluar, isian yang kamu lihat sekarang bukan lagi isian yang dulu dikirim. Jam yang tercatat akan menyelamatkanmu dari kesimpulan yang tergesa-gesa.') },
      { id: 'belah', title: 'Langkah 3 dan 4: periksa tengah, coret separuh', body:
        p('Buka kotak keempat dengan kueri langsung. Hindari halaman admin untuk pemeriksaan ini, sebab halaman itu melewati kode penggabungan yang juga dicurigai.') +
        halve('Tiga belahan untuk paket 1,2 kilogram', 'Angka adalah jumlah kotak yang masih mungkin mengubah beratnya.',
          [8, 'Kedua ujung diketahui'], [4, 'Kotak 4 berisi 12. Sudah salah, kotak 5 sampai 8 menunggu'], [2, 'Kotak 2 berisi teks “1,2”. Masih benar, kotak 1 dan 2 dicoret'], [1, 'Kotak 3 menerima teks “1,2”. Masih benar, tinggal kotak 4']) +
        p('Belahan pertama mengejutkan: berat yang tersimpan sudah 12. Ekspedisi, pembulatan, dan penggabungan tidak ikut bersalah untuk kasus ini. Belahan kedua melihat kiriman peramban, dan di sana masih tertulis “1,2” dengan koma. Belahan ketiga menunjukkan server menerima teks yang sama.',
          'Yang tersisa adalah langkah dari teks menjadi angka yang tersimpan. Kamu membuka bagian itu dan menemukan pembersih angka yang membuang semua tanda selain digit. “1,2” menjadi “12”. Untuk berat bulat seperti “3”, pembersih itu bekerja sempurna, sehingga tidak pernah ada yang mengeluh.') +
        p('Perhatikan bahwa belahan ketiga hanya menyisakan dua kotak untuk dipilih, sehingga satu pemeriksaan langsung menentukan. Kamu tidak perlu membuktikan bahwa kotak keempat bersalah dengan cara lain. Masukannya terlihat benar, simpanannya terlihat salah, dan tidak ada tempat lain di antaranya.') },
      { id: 'tutup', title: 'Langkah 5: buktikan dari ujung ke ujung', body:
        p('Perbaiki cara membaca angkanya, lalu ulangi pesanan 1,2 kilogram dari isian penjual sampai permintaan ke ekspedisi. Coba juga “1.2”, “0,5”, dan “3”. Pemeriksaan dari ujung memastikan tidak ada kesalahan kedua yang bersembunyi di belakang yang pertama.',
          'Kemudian cari pesanan lain yang mungkin terkena. Semua berat dengan koma sejak pembersih itu dipasang layak dilihat. Karena alamat bugnya sudah jelas, kueri untuk mencarinya juga bisa ditulis dengan jelas.') +
        p('Kabari penjual dan ekspedisi dengan kalimat yang menyebut letaknya: “Angka 1,2 terbaca sebagai 12 saat disimpan di aplikasi kami.” Kalimat itu mengakhiri saling tuduh dengan cepat, karena kedua pihak mendapati bahwa keterangan mereka memang benar.') },
      { id: 'lembar', title: 'Lembar kerja', body:
        checks('Satu sesi membelah',
          'Paling banyak delapan kotak, masing-masing punya cara dilihat.',
          'Nilai di kedua ujung tertulis lengkap dengan satuan.',
          'Semua pemeriksaan memakai satu kasus yang sama.',
          'Titik tengah diperiksa tanpa memakai kode yang dicurigai.',
          'Setiap coretan punya nilai sebagai buktinya.',
          'Hasil akhir diuji lagi dari ujung ke ujung.') +
        p('Kalau tiga belahan selesai dan kotak terakhir tampak sehat, jangan membuka kotak lain secara acak. Periksa ulang nilai di setiap coretan. Penyebab yang paling sering adalah kasus yang berbeda tanpa disadari, misalnya pesanan lain yang kebetulan mirip.',
          'Dan kalau jam makan siang tiba sebelum selesai, foto papannya lalu pergi makan. Coretan yang tertulis akan menunggu dengan sabar.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w23-24-membelah-masalah-di-luar-kode',
    title: 'Kamu Sudah Jago Membelah Masalah, Asal Bukan Bug',
    excerpt: 'Saat lampu mati, kamu mencoba stopkontak lain tanpa berpikir panjang. Periksa kenapa kebiasaan bagus itu menghilang begitu kamu duduk di depan kode.',
    tags: ['Refleksi', 'Pemecahan masalah'],
    lead: 'Internet di rumah putus. Hampir tanpa sadar kamu mengambil HP lain untuk mengetes. Selamat, kamu baru saja membelah masalah.',
    sections: [
      { id: 'sadar', title: 'Kumpulkan contohmu sendiri', body:
        p('Ingat tiga masalah rumah tangga yang kamu selesaikan belakangan ini. Setrika tidak panas. Kompor tidak menyala. Pesan tidak terkirim. Untuk masing-masing, apa hal pertama yang kamu periksa?',
          'Besar kemungkinan kamu memilih sesuatu yang memisahkan dua kelompok penyebab. Mencoba setrika di stopkontak lain memisahkan “listriknya” dari “setrikanya”. Tidak ada yang mengajarkan istilahnya kepadamu.') +
        table(['Kejadian', 'Yang dicoba', 'Yang terpisah'],
          ['Lampu meja mati', 'Stopkontak lain', 'Listrik dan lampu'],
          ['Internet putus', 'HP lain di wifi yang sama', 'Jaringan dan perangkat'],
          ['Suara video hilang', 'Pasang penyuara telinga', 'Pengeras suara dan videonya'],
          ['Kue bantat', 'Resep sama, oven tetangga', 'Adonan dan oven']) +
        p('Perhatikan juga apa yang tidak kamu lakukan. Kamu tidak membuka setrika dengan obeng, tidak membaca buku petunjuknya dari halaman satu, dan tidak menulis empat belas dugaan. Kamu mencoba satu hal murah, lalu keputusan berikutnya menjadi jelas.') },
      { id: 'beda', title: 'Lalu apa yang terjadi di depan kode?', body:
        p('Ingat bug terakhirmu. Apa hal pertama yang kamu lakukan di sana? Jawab dengan jujur, lalu lihat pilihan yang paling dekat.') +
        ul(b('Aku mengubah sesuatu.') + ' Kamu memperbaiki sebelum mencari. Di rumah, ini seperti membeli lampu baru sebelum mencoba stopkontak lain.',
          b('Aku membaca kodenya.') + ' Kamu mencari penjelasan sebelum mencari tempat. Wajar, karena kodenya ada di depan mata.',
          b('Aku bertanya kepada orang atau mesin pencari.') + ' Berguna kalau gejalanya khas. Untuk angka yang salah di aplikasimu sendiri, orang lain belum tahu apa-apa.',
          b('Aku melihat nilai di suatu titik.') + ' Kebiasaan rumahmu ikut ke kantor. Periksa apakah titiknya cukup dekat ke tengah.') },
      { id: 'sebab', title: 'Kenapa kebiasaannya tidak ikut?', body:
        p('Di rumah kamu melihat bagian-bagiannya. Ada stopkontak, kabel, dan lampu, masing-masing bisa dipegang. Kamu juga tidak merasa bersalah atas lampu yang mati.',
          'Di aplikasi, bagian-bagiannya tidak terlihat sebelum digambar. Titik tengahnya mungkin butuh perintah yang belum kamu hafal. Lalu ada ego: kodenya milikmu, jadi muncul dorongan untuk segera tahu ' + b('kenapa') + ', seolah tidak tahu itu memalukan.') +
        cycle('Pola rumah yang bisa dibawa', 'Setiap putaran mengecilkan wilayah pencarian. Jumlah putarannya bebas.', 'Di mana?',
          ['Sebut bagian-bagiannya.', 'Dari sumber sampai yang kamu lihat.'],
          ['Tukar atau ukur satu bagian.', 'Pilih yang murah dan dekat tengah.'],
          ['Tinggalkan sisi yang sehat.', 'Tidak perlu dibongkar.'],
          ['Ulangi pada sisanya.', 'Sampai tinggal satu bagian.']) },
      { id: 'uji', title: 'Uji hambatanmu', body:
        p('Untuk bug terakhir itu, jawab ya atau tidak:') +
        checks('Hambatan yang mungkin menahanmu',
          'Aku tidak bisa menggambar jalur datanya tanpa membuka kode.',
          'Aku tidak tahu perintah untuk melihat data di tengah jalur.',
          'Aku merasa harus punya dugaan dulu sebelum memeriksa apa pun.',
          'Aku malu bertanya di mana data itu disimpan.',
          'Aku merasa menggambar kotak itu kekanak-kanakan.') +
        p('Dua butir pertama adalah soal pengetahuan dan bisa dibereskan dalam satu sore yang tenang. Tiga butir terakhir soal perasaan, dan biasanya mereda setelah sekali dua kali berhasil.') },
      { id: 'tidak', title: 'Pernahkah membelah justru gagal?', body:
        p('Cari juga contoh ketika cara ini menyesatkanmu. Mungkin kamu mencoba stopkontak lain dan lampunya tetap mati, lalu menyalahkan lampu, padahal listrik seisi rumah sedang padam. Titik ujinya tidak benar-benar terpisah.',
          'Kejadian itu mengajarkan hal yang berlaku di kode juga. Pembanding harus berbeda pada satu hal saja, dan kamu harus tahu bahwa pembandingnya sehat. Menguji di HP lain tidak memisahkan apa pun kalau kedua HP memakai akun yang sama-sama bermasalah.') },
      { id: 'langkah', title: 'Bawa satu benda ke meja kerja', body:
        p('Pilih satu fitur yang sering kamu sentuh dan cari “stopkontak lain” untuknya: satu cara cepat untuk tahu apakah masalahnya di server atau di tampilan. Bisa berupa satu alamat yang menampilkan data mentah, atau satu perintah yang disimpan di catatan.') +
        screens('Satu pembanding untuk aplikasi resep', 'Data yang sama dilihat lewat dua jalan. Perbedaannya menunjukkan sisi yang bermasalah.',
          { name: 'Di aplikasi', state: 'empty', text: 'Belum ada resep tersimpan' },
          { name: 'Data mentah', state: 'ok', text: '12 resep ditemukan' }) +
        p('Dari dua layar itu saja kamu sudah tahu bahwa server menyimpan semuanya dan yang perlu dilihat adalah sisi aplikasi. Tulis perintahnya di tempat yang mudah dijangkau. Saat bug berikutnya datang, coba itu dulu sebelum membuka kode, dengan sikap santai yang sama seperti saat kamu memindahkan steker lampu.') },
    ],
  },
];
