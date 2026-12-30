import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, stack, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w25-prolog-angka-tujuh-yang-diketik-tangan',
    title: 'Angka Tujuh yang Kamu Ketik dengan Tangan',
    excerpt: 'Bug yang sudah ditutup muncul lagi, seribu kilometer lebih jauh. Prolog tentang satu tambalan, enam gagasan, dan pertanyaan yang dulu terlewat.',
    tags: ['Akar masalah', 'Debugging'],
    lead: 'Ada rasa malu yang khas ketika bug yang kamu umumkan sudah beres mengirim kabar dari kota lain. Tulisan ini mengikuti rasa malu itu sampai ke tempat yang berguna.',
    sections: [
      { id: 'pesan', title: 'Pesan dari dekat terminal', body:
        p('Bayangkan hari Rabu setelah makan siang. Pemilik sebuah warung di Makassar, yang baru dua minggu memakai aplikasi pembukuanmu, mengirim pesan: laporan kemarin 1.814.000, sedangkan bukunya 1.815.000. Kurang seribu. Tepat seribu.',
          'Kamu membacanya dua kali, karena angka itu sudah kamu kenal. Tiga minggu lalu kamu mengejar selisih yang persis sama di sebuah toko lain. Butuh berhari-hari untuk menemukannya. Server menghitung hari dengan jam yang berbeda dari jam toko, sehingga satu bungkus kerupuk pindah ke hari sebelumnya. Kamu memperbaikinya. Tiketnya hijau.',
          'Di bagian bawah tiket itu masih ada pertanyaan rekanmu, “Sudah ada tesnya?”, dan jawabanmu, “Menyusul.” Tes itu tidak pernah menyusul.') +
        p('Gagasan pertama dimulai dari sini. Bug yang datang lagi membawa hadiah: sekarang kamu punya dua kasus untuk dibandingkan. Status hijau di papan hanya mengatakan bahwa sebuah pekerjaan pernah berhenti.') },
      { id: 'sudah', title: '“Kan sudah kuperbaiki”', body:
        p('Dugaan pertamamu: pemilik warung salah hitung. Itu mungkin, dan jauh lebih enak daripada kemungkinan lainnya. Kamu menjumlahkan sendiri foto bukunya. Ia benar.',
          'Dugaan kedua: perbaikanmu hilang tertimpa rilis. Kamu membuka kodenya, dan barisnya masih di sana, lengkap dengan angka yang kamu ketik tiga minggu lalu:') +
        pre("WHERE DATE(waktu + INTERVAL '7 hours') = :tanggal") +
        p('Kamu menjalankan laporan toko yang pertama. Benar sampai rupiah terakhir. Jadi perbaikannya ada, dan bekerja. Untuk toko itu.',
          'Gagasan kedua: “sudah diperbaiki” selalu punya sambungan yang tidak diucapkan, yaitu untuk siapa. Selama tiga minggu kamu berkata beres, dan kalimat itu terasa benar karena kamu hanya pernah memeriksanya di satu tempat, tempat bug itu pertama kali ditemukan.') },
      { id: 'kopi', title: 'Satu saset kopi pukul 00.25', body:
        p('Kali ini kamu tidak menebak. Kamu membandingkan nomor struk satu per satu, dan dalam sepuluh menit yang hilang ketemu: satu saset kopi, seribu rupiah, dibeli pukul 00.25. Warung itu buka dua puluh empat jam.') +
        table(['Jam menurut', 'Kopi itu dibeli', 'Tanggalnya'],
          ['Dinding warung (WITA)', '00.25', 'Hari baru'],
          ['Server (UTC)', '16.25', 'Hari sebelumnya'],
          ['Setelah ditambah 7 jam', '23.25', 'Masih hari sebelumnya'],
          ['Seandainya ditambah 8 jam', '00.25', 'Hari baru']) +
        p('Makassar delapan jam di depan UTC. Tujuh tidak cukup. Setiap malam, antara tengah malam dan pukul satu, penjualan warung itu tercatat di hari yang salah.',
          'Gagasan ketiga ada di balik angka tersebut. Tambalanmu tidak gagal total. Ia mengecilkan bugnya. Dulu toko mana pun yang ramai pada pagi hari bisa terkena. Sekarang hanya toko yang jamnya berbeda dan buka lewat tengah malam. Karena korbannya sedikit, bugnya menjadi lebih sulit terlihat.',
          'Seandainya warung itu tutup pukul sepuluh malam, laporannya akan selalu benar dan pesan hari Rabu tadi tidak pernah ada. Kamu akan terus yakin bahwa semuanya beres, sampai ada toko lain yang buka lewat tengah malam.') },
      { id: 'mengapa', title: 'Satu pertanyaan yang dulu terlewat', body:
        p('Kamu bisa mengganti tujuh dengan delapan. Warung itu puas, dan toko pertama rusak lagi. Kamu bisa menulis pengecualian khusus untuk Makassar. Jarimu sempat mengetik ' + c('if') + '. Lalu kamu menghapusnya dan mengambil kertas.') +
        stack('Turun satu lapis setiap kali bertanya', 'Tiga minggu lalu kamu berhenti di lapis ketiga.',
          { name: 'Laporan kurang seribu', does: 'Karena satu struk masuk ke hari sebelumnya', without: 'kamu hanya punya keluhan' },
          { name: 'Struk salah hari', does: 'Karena server menggeser tujuh jam, seharusnya delapan', without: 'kamu menebak pembulatan' },
          { name: 'Kenapa tujuh?', does: 'Karena aku yang mengetik tujuh', without: 'kamu menyalahkan server' },
          { name: 'Kenapa harus aku yang mengetik?', does: 'Karena aplikasi tidak pernah menyimpan lokasi tokonya', without: 'kamu akan mengetik delapan, lalu sembilan' }) +
        p('Itulah penyebabnya. Aplikasi ini menghitung “hari” untuk ratusan toko tanpa pernah menanyakan harinya siapa. Angka tujuh hanyalah caramu menjawab, sekali itu, pertanyaan yang tidak pernah diajukan oleh aplikasinya.',
          'Gagasan keempat: setelah gejalanya hilang, tanyakan ' + b('mengapa aku harus menulis baris ini?') + ' Jawabannya sering menunjuk pada sesuatu yang belum ada.') },
      { id: 'merah', title: 'Merah dulu, baru hijau', body:
        p('Sekarang kamu tahu obatnya, dan tanganmu gatal. Namun kamu menulis tesnya lebih dulu: toko di Makassar, satu penjualan seribu rupiah pukul 00.25, laporan hari itu harus berisi seribu. Kamu menjalankannya dan yang keluar nol. Bagus. Tesmu melihat bug yang sama dengan yang dilihat pemilik warung.',
          'Kamu menambah tes untuk toko di zona WIB, supaya perbaikan ini tidak memindahkan masalah kembali ke sana. Baru setelah itu setiap toko mendapat kolom zona waktu, dan laporannya memakai jam setempat.') +
        fig('Urutan yang memberi arti pada warna hijau', 'Kotak yang disorot adalah langkah yang tiga minggu lalu dijawab dengan “menyusul”.',
          row(node('Tes kasus asli', 'merah', true), arr(), node('Tes kasus lama', 'hijau'), arr(), node('Perbaiki', 'zona waktu per toko'), arr(), node('Keduanya hijau'))) +
        p('Harganya beberapa hari, jauh lebih mahal daripada satu baris. Kolom baru harus diisi untuk semua toko lama. Angka tujuh ternyata sudah disalin ke laporan bulanan dan ekspor. Gagasan kelima mengingatkan bahwa semua kerja itu perlu dijaga: tes yang pernah gagal akan berteriak kalau ada yang tidak sengaja membawa angka tujuh pulang.') },
      { id: 'tambalan', title: 'Tidak semua tambalan bersalah', body:
        p('Setelah semuanya selesai, kamu membuka lagi baris lama itu. Kamu tidak menyesalinya. Hari itu pemilik toko butuh laporan yang benar, dan satu baris memberikannya. Yang kamu sesali adalah menyebutnya perbaikan.') +
        chat('Percakapan di depan perubahan lama', 'Satu kalimat yang seharusnya ada di sana.',
          { who: 'Rekan', text: 'Waktu itu kamu tahu ini cuma benar untuk satu zona waktu?' },
          { who: 'Kamu', text: 'Kalau ditanya, aku pasti tahu. Tidak ada yang bertanya, dan aku tidak menulisnya.', me: true },
          { who: 'Rekan', text: 'Kalau ditulis, bunyinya apa?' },
          { who: 'Kamu', text: '“Hanya benar untuk toko WIB.”', me: true }) +
        p('Lima kata itu akan membuat pendaftaran toko pertama di Makassar terasa seperti alarm. Gagasan keenam: tambalan boleh dipakai, dan kadang memang cukup, asalkan di sebelahnya tertulis apa yang belum beres, kapan ia gagal, dan siapa yang akan kembali.') },
      { id: 'kabar', title: 'Pesan balasan untuk warung itu', body:
        p('Masih ada satu pekerjaan yang tidak menyentuh kode. Pemilik warung menunggu jawaban, dan toko-toko lain di zona yang sama mungkin mengalami hal serupa tanpa menyadarinya.') +
        quote('“Buku Bapak benar. Penjualan antara pukul 00.00 dan 01.00 selama ini masuk ke hari sebelumnya, karena aplikasi kami belum mengenal jam Makassar. Sekarang sudah. Laporan dua minggu terakhir ikut berubah, dan daftarnya kami kirim.”') +
        p('Pesan ini lebih berat ditulis daripada “sudah diperbaiki, Pak”. Ia menyebut sebabnya, sejauh mana akibatnya, dan apa yang berubah pada angka lama. Orang yang menerimanya tidak perlu menjumlahkan ulang bukunya setiap malam untuk memastikan.') },
      { id: 'peta', title: 'Mulai dari yang paling mirip denganmu', body:
        story('Enam gagasan, satu perjalanan', 'Setiap titik punya artikel lanjutan yang lebih dalam.',
          { at: '1', title: 'Bug lama kembali', text: 'Dua kasus lebih terang daripada satu.' },
          { at: '2', title: 'Beres untuk siapa?', text: 'Perbaikan baru terbukti di tempat ia dicoba.', mood: 'down' },
          { at: '3', title: 'Bug yang mengecil', text: 'Makin sedikit korbannya, makin gelap.', tag: 'jebakan', mood: 'down' },
          { at: '4', title: 'Mengapa sekali lagi', text: 'Tanyai barismu sendiri.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Tes yang gagal dulu', text: 'Selagi bugnya masih hidup.', mood: 'up' },
          { at: '6', title: 'Tambalan yang jujur', text: 'Tiga keterangan di sebelahnya.', mood: 'up' }) +
        p('Kalau kamu sedang menatap tiket yang rasanya pernah kamu baca, mulai dari yang pertama. Kalau kamu baru saja mengirim pesan “sudah beres”, yang kedua mungkin membuatmu memeriksa satu tempat lagi. Kalau jarimu sudah mengetik ' + c('if') + ' untuk satu pelanggan, langsung ke yang keempat.',
          'Semua ini tidak menuntutmu mengejar setiap bug sampai habis. Skrip sekali pakai dan fitur yang akan dihapus boleh berhenti di tambalan. Untuk uang, data, dan hitungan yang akan disalin ke banyak tempat, bertanyalah sekali lagi sebelum menekan tombol tutup.',
          'Di kodemu mungkin ada angka tujuh milikmu sendiri. Bentuknya bisa berupa batas, jeda, atau nama seseorang. Ia sedang bekerja dengan baik, menunggu toko pertama yang jamnya berbeda.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w25-38-satu-halaman-sebelum-menutup-bug',
    title: 'Satu Halaman Sebelum Kamu Menutup Tiket Bug',
    excerpt: 'Ringkasan enam gagasan, daftar periksa, dan templat catatan untuk lima menit terakhir sebelum statusnya hijau. Simpan di dekat tombol tutup.',
    tags: ['Ringkasan', 'Akar masalah'],
    lead: 'Laporannya sudah cocok, kursormu melayang di atas tombol “Selesai”. Halaman ini dibuat untuk lima menit di antara keduanya.',
    sections: [
      { id: 'empat', title: 'Empat pertanyaan, lima menit', body:
        ol(b('Benar untuk siapa?') + ' Sebutkan di mana saja kamu sudah mencobanya. Kalau hanya di tempat pelapor, coba satu tempat yang berbeda.',
          b('Mengapa aku harus menulis baris ini?') + ' Kalau jawabannya “karena aplikasi tidak tahu sesuatu”, tuliskan sesuatu itu.',
          b('Tes mana yang tadi merah?') + ' Kalau tidak ada, cabut perbaikannya sebentar dan lihat.',
          b('Ini perbaikan atau tambalan?') + ' Keduanya boleh. Yang tidak boleh adalah tidak tahu.') +
        p('Kalau keempatnya terjawab, tutup tiketnya dengan tenang. Kalau salah satunya membuatmu terdiam, kamu baru saja menghemat sebuah pesan dari kota lain.') },
      { id: 'enam', title: 'Enam gagasan dalam satu tabel', body:
        table(['Gagasan', 'Yang perlu diingat', 'Tanda bahayanya'],
          ['Bug lama kembali', 'Bandingkan kedua kasus, jangan ulangi obat lama', '“Rasanya pernah lihat ini”'],
          ['Beres untuk siapa', 'Perbaikan terbukti hanya di tempat ia dicoba', '“Di tempatku jalan”'],
          ['Bug yang mengecil', 'Korban sedikit bukan berarti sebabnya pergi', '“Cuma satu orang yang kena”'],
          ['Mengapa sekali lagi', 'Tanyai baris perbaikanmu, tidak hanya bugnya', 'Mengetik nama atau angka khusus'],
          ['Tes gagal dulu', 'Hijau berarti sesuatu setelah pernah merah', '“Tesnya menyusul”'],
          ['Tambalan jujur', 'Tulis apa, kapan gagal, siapa kembali', '“Sementara” tanpa keterangan']) +
        p('Kolom kanan mungkin lebih berguna daripada kolom tengah. Kalimat-kalimat itu keluar dari mulut kita sendiri, biasanya dengan nada lega. Begitu mendengarnya, buka lagi halaman ini.') },
      { id: 'dua', title: 'Dua akhir untuk bug yang sama', body:
        vs('Kopi seribu rupiah, dua cara menutupnya', 'Gejala ditutup', 'Penyebab ditangani',
          ['Ditambah tujuh jam', 'Zona waktu disimpan per toko'],
          ['Dicek di satu toko', 'Dites di dua zona, dekat tengah malam'],
          ['Selesai dalam semenit', 'Selesai dalam beberapa hari'],
          ['Kembali tiga minggu lagi', 'Toko di Jayapura pun langsung benar']) +
        p('Kolom kiri tidak selalu salah. Kalau besok pagi pemilik toko harus menyetor laporan, pakailah, dan beri keterangan. Yang mahal adalah memilih kolom kiri sambil mengira sudah berada di kolom kanan.') },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum memperbaiki',
          'Aku melihat sendiri kasusnya, sampai ke satu data yang bermasalah.',
          'Ada tes yang merah dengan angka yang sama seperti keluhan.',
          'Ada tes hijau untuk orang yang selama ini tidak bermasalah.') +
        checks('Sebelum menutup tiket',
          'Perbaikannya dicoba di keadaan yang berbeda dari pelapor.',
          'Aku mencari salinan baris yang sama di tempat lain.',
          'Data lama yang telanjur salah sudah dihitung dan ada rencananya.',
          'Kalau ini tambalan, tiga keterangannya sudah tertulis.',
          'Pelapor tahu apa yang berubah pada angkanya.') },
      { id: 'templat', title: 'Templat penutup tiket', body:
        quote('Sebab: [apa yang belum diketahui atau dimiliki aplikasi].',
          'Perbaikan: [apa yang diubah]. Sudah dicoba di [dua keadaan berbeda].',
          'Tes: [nama tes], merah sebelum perbaikan.',
          'Belum ditangani: [apa], gagal kalau [keadaan], kembali: [siapa, tiket].') +
        p('Baris terakhir boleh berisi “tidak ada”. Menulis dua kata itu pun berguna, karena berarti kamu sempat memikirkannya.') },
      { id: 'cukup', title: 'Kapan halaman ini boleh dilewati', body:
        p('Salah tulis di teks tombol tidak butuh empat pertanyaan. Begitu juga percobaan pribadi, atau bug pada fitur yang akan dimatikan besok. Kalau dipaksakan untuk segalanya, daftar periksa cepat berubah menjadi centang tanpa dibaca.',
          'Pakai sepenuhnya untuk bug yang menyentuh uang, data orang, atau hitungan yang dipakai di beberapa tempat. Pakai juga setiap kali sebuah bug kembali untuk kedua kalinya, sekecil apa pun. Kedatangan kedua adalah cara bug berkata bahwa jawabanmu yang pertama belum selesai.') },
      { id: 'obrol', title: 'Kalau tim ingin segera menutupnya', body:
        p('Kadang yang menahan pertanyaan “mengapa sekali lagi” adalah papan yang harus hijau sebelum rapat. Kamu bisa mengusulkan jalan tengah: tutup tiket gejalanya, buka tiket baru untuk penyebabnya, dan tautkan keduanya. Papannya jujur, dan pekerjaan yang tersisa punya tempat tinggal.') },
      { id: 'langkah', title: 'Latihan dengan satu tiket lama', body:
        p('Buka papan tiketmu dan pilih satu bug yang kamu tutup bulan lalu. Isi templat di atas untuknya, sekarang, dari ingatan dan dari kodenya.') +
        ul('Kalau semuanya terisi dengan mudah, kamu punya contoh bagus untuk ditunjukkan kepada tim.',
          'Kalau baris sebab hanya berisi gejalanya, tanyakan “mengapa” sekali lagi.',
          'Kalau baris tes kosong, itu pekerjaan kecil yang masih murah kalau dikerjakan sekarang.',
          'Kalau baris terakhir membuatmu gelisah, tulis tiga keterangannya di kode sebelum makan siang.') +
        p('Tiket itu boleh tetap hijau setelahnya. Bedanya, sekarang warna hijau itu sudah pernah ditanyai, dan ia bisa menjawab.') },
    ],
  },
];
