import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, anatomy, cycle, dots, stack, fig, node, ask, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w22-07-pasti-pembulatannya',
    title: '“Pasti Pembulatannya”, Kata Kamu Sebelum Melihat Bukti',
    excerpt: 'Dugaan pertama datang dalam semenit dan terasa seperti ingatan. Kenapa ia begitu meyakinkan, dan keganjilan apa yang ikut kamu singkirkan bersamanya.',
    tags: ['Debugging', 'Cara berpikir'],
    lead: 'Kata “pasti” muncul paling cepat justru ketika kamu belum memeriksa apa-apa. Ia terdengar seperti kesimpulan, padahal baru lamaran.',
    sections: [
      { id: 'semenit', title: 'Dugaan yang selesai dalam semenit', body:
        p('Laporan penjualan sebuah toko kurang seribu rupiah. Kamu baru melihat dua angkanya, dan mulutmu sudah bergerak: “Pasti pembulatannya.”',
          'Alasannya tersusun rapi. Toko itu sering memberi diskon persen. Diskon persen menghasilkan pecahan. Pecahan harus dibulatkan. Kalau setiap struk membuang sedikit, di ujung hari sedikit-sedikit itu bisa terkumpul menjadi seribu.',
          'Tidak ada mata rantai yang konyol di sana. Setiap langkahnya mungkin terjadi. Itulah yang membuatnya berbahaya: cerita yang masuk akal mudah sekali tertukar dengan cerita yang sudah diperiksa.') },
      { id: 'ingatan', title: 'Dari mana rasa yakin itu datang', body:
        p('Mungkin kamu pernah menangani bug pembulatan di pekerjaan lama. Kamu masih ingat rasa puas saat menemukannya. Ketika melihat selisih uang lagi, kenangan itu bangun lebih dulu daripada analisismu.',
          'Karena datangnya dari ingatan, dugaan itu terasa seperti sesuatu yang sudah kamu ketahui. Padahal yang kamu ketahui adalah penyebab bug ' + b('yang lama') + '. Untuk toko ini, buktinya masih nol.') +
        anatomy('Membedah satu kalimat yakin', 'Tiga bagian dengan tingkat kepastian yang sangat berbeda, diucapkan dalam satu napas.',
          ['Laporannya kurang seribu.', 'Fakta. Sudah dihitung ulang dan muncul di komputermu.'],
          ['Toko ini banyak memberi diskon.', 'Fakta juga, tetapi belum terbukti ada hubungannya.'],
          ['Pasti pembulatannya.', 'Dugaan yang menumpang wibawa dari dua fakta sebelumnya.']) },
      { id: 'ganjil', title: 'Keganjilan yang ditepis', body:
        p('Ada satu hal yang tidak cocok sejak awal. Selisihnya tepat 1.000.',
          'Kalau penyebabnya pecahan kecil dari puluhan struk, hasil penjumlahannya akan berupa angka acak, misalnya 870 atau 1.135. Agar tepat seribu bulat, puluhan pecahan itu harus kebetulan bersekongkol. Bisa terjadi, tetapi peluangnya kecil.',
          'Kamu mungkin sempat melihatnya. Lalu muncul kalimat penenang, “Ya kebetulan saja bulat.” Kata “kebetulan” di sini bekerja seperti karpet: hal yang tidak cocok disapu ke bawahnya, dan ruangan kembali tampak rapi.',
          'Padahal fakta yang tidak cocok lebih berharga daripada sepuluh fakta yang cocok. Fakta yang cocok biasanya cocok juga dengan dugaan lain. Toko yang sering memberi diskon, misalnya, tidak membedakan bug pembulatan dari transaksi yang terlewat. Angka bulat tadi membedakannya.') },
      { id: 'tergelincir', title: 'Bagaimana yakin berubah menjadi tumpukan', body:
        p('Akibat dari dugaan yang tidak diperiksa jarang langsung terlihat. Ia muncul dalam urutan yang wajar.') +
        story('Satu jam setelah kata “pasti”', 'Jam dan angkanya contoh. Perhatikan bahwa setiap langkah terasa masuk akal ketika dilakukan.',
          { at: '09.05', title: 'Cara pembulatan diganti', text: 'Dari ke angka terdekat menjadi selalu ke bawah.' },
          { at: '09.15', title: 'Angkanya bergeser, tetap salah', text: 'Pergeseran itu dibaca sebagai tanda bahwa tempatnya sudah benar.', mood: 'down' },
          { at: '09.20', title: 'Perubahan kedua ditambahkan', text: 'Yang pertama tidak dibatalkan, karena “mungkin sebagian sudah betul”.', mood: 'down' },
          { at: '09.50', title: 'Perubahan ketiga', text: 'Dugaan awalnya belum pernah gugur, dan belum pernah terbukti.', tag: 'masih pukul sepuluh' }) +
        p('Angka yang bergeser memang membuktikan sesuatu: kode pembulatan ikut memengaruhi total. Itu sudah jelas sebelum diubah. Yang belum terjawab tetap sama, yaitu apakah kode itu yang menghilangkan seribu.') },
      { id: 'pakai', title: 'Memakai dugaan tanpa dipakai olehnya', body:
        p('Kamu tidak harus berhenti menebak. Tebakan memberi arah, dan tanpa arah kamu akan membaca kode dari baris pertama. Ubah saja perannya, dari jawaban menjadi pertanyaan:') +
        ol('Ganti “pasti” dengan “kalau”. “Kalau penyebabnya pembulatan, apa yang seharusnya terlihat?”',
          'Cari satu bukti dari kasus ini: satu struk yang nilainya berubah karena pembulatan, lengkap dengan nominalnya.',
          'Tulis hal yang tidak cocok di sebelahnya. Jangan dicoret sebelum ada penjelasannya.',
          'Sebutkan minimal satu dugaan lain yang juga menghasilkan angka seribu bulat.') +
        p('Langkah terakhir sangat membantu. Begitu ada dua tersangka, kamu otomatis mencari hal yang membedakan keduanya. Dengan satu tersangka, kamu hanya mencari pembenaran.') },
      { id: 'dua-tersangka', title: 'Seribu bulat dari dua sisi', body:
        p('Coba langkah keempat itu pada laporan toko. Dugaan kedua yang wajar adalah satu transaksi senilai seribu yang tidak ikut terhitung. Sekarang bandingkan keduanya: pembulatan seharusnya memberi selisih berbeda pada hari yang berbeda, sedangkan transaksi yang terlewat akan meninggalkan satu baris yang ada di daftar struk tetapi tidak ada di laporan.',
          'Perbandingan itu langsung memberi dua pemeriksaan murah, dan keduanya tidak menyentuh kode. Kamu belum tahu siapa yang salah. Kamu hanya sudah berhenti bertanya kepada satu orang saja.') },
      { id: 'batas', title: 'Kapan boleh langsung percaya', body:
        p('Ada saatnya dugaan pertama layak langsung dicoba. Pesan error menunjuk nama berkas dan nomor baris. Bug muncul lima menit setelah kamu mengubah satu fungsi. Atau pemeriksaannya hanya butuh sepuluh detik dan tidak meninggalkan bekas.',
          'Pada keadaan seperti itu, bukti dari kasus ini sudah ada, atau biaya salahnya hampir nol. Silakan bergerak cepat. Yang perlu dihindari adalah bergerak cepat dengan alasan “dulu juga begitu”, lalu menganggap angka yang bergeser sebagai persetujuan. Pengalamanmu tetap berguna, asalkan ia mengantarmu ke tempat pemeriksaan dan tidak menjatuhkan vonis di jalan.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w22-08-dugaan-dalam-semenit',
    title: 'Belum Semenit, Kamu Sudah Tahu Penyebabnya',
    excerpt: 'Ongkos kirim terhitung dua kali dan nama pelakunya sudah ada di ujung lidah. Kenali momen itu dan isi sepuluh menit berikutnya sebelum kode pertama berubah.',
    tags: ['Debugging', 'Kebiasaan kerja'],
    lead: 'Laporan bugnya belum selesai kamu baca, tetapi editor sudah terbuka di berkas yang kamu curigai. Jarak antara dua hal itu kurang dari satu menit.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Seorang pelanggan aplikasi pesan antar mengeluh ongkos kirimnya tertagih dua kali. Kamu membaca kata “dua kali”, dan kepalamu langsung menjawab: jaringan putus, tombol ditekan lagi, permintaan terkirim ganda.',
          'Rasanya menyenangkan. Kamu merasa ahli, masalahnya terasa kecil, dan jalan keluarnya sudah terbayang. Kamu bahkan mungkin sudah memberi tahu rekan di sebelah sebelum membuka satu pun catatan pesanannya.') +
        chat('Obrolan empat puluh detik', 'Tidak ada data yang dibuka selama percakapan ini berlangsung.',
          { who: 'Dukungan', text: 'Ada pelanggan yang ongkirnya kena dua kali.' },
          { who: 'Kamu', text: 'Oh, itu pasti sinyalnya jelek. Tombolnya kepencet dua kali.', me: true },
          { who: 'Dukungan', text: 'Oke, kubilang ke orangnya sinyalnya ya.' }) +
        p('Lihat baris terakhir. Dugaanmu sudah berjalan keluar ruangan dan akan sampai ke pelanggan sebagai penjelasan resmi.') },
      { id: 'terjadi', title: 'Yang sebenarnya sedang terjadi', body:
        p('Kepalamu mencocokkan pola. Kata “dua kali” mirip dengan kejadian yang pernah kamu tangani, lalu seluruh ceritanya ikut ditarik ke depan. Proses ini cepat, otomatis, dan sering kali tepat. Kamu tidak perlu mematikannya.',
          'Yang perlu disadari adalah apa yang terlewat selama proses itu. Laporan pelanggan mungkin menyebut bahwa ongkos kedua lebih murah daripada yang pertama. Permintaan yang terkirim ganda biasanya menghasilkan dua tagihan kembar. Satu kata “lebih murah” sudah cukup untuk membuat dugaanmu goyah, asalkan kamu membacanya.') },
      { id: 'tanda', title: 'Tanda bahwa kamu sedang meluncur', body:
        ul('Kamu berhenti membaca laporan di tengah karena “sudah kebayang”.',
          'Kata yang kamu pakai adalah “pasti”, “paling juga”, atau “biasalah”.',
          'Kamu membuka kode sebelum membuka data pesanannya.',
          'Ketika ada yang tidak pas, kamu menjelaskannya dengan “kebetulan” atau “orangnya salah lihat”.',
          'Perubahan pertama tidak menolong, dan kamu menambah perubahan kedua di berkas yang sama.') +
        p('Tanda pertama dan ketiga masih gratis untuk diperbaiki. Tanda terakhir berarti jamnya sudah berjalan.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang lebih baik', body:
        table(['Menit', 'Yang dikerjakan', 'Hasil yang dicari'],
          ['0–1', 'Tulis dugaanmu dalam satu kalimat', 'Kepalamu lega, tidak takut lupa'],
          ['1–3', 'Baca laporannya sampai habis, termasuk gambarnya', 'Satu rincian yang belum kamu lihat'],
          ['3–7', 'Buka data satu pesanan itu', 'Dua baris ongkos, lengkap dengan jam dan nominal'],
          ['7–9', 'Cari yang tidak cocok dengan dugaanmu', 'Minimal satu, atau pernyataan jujur bahwa tidak ada'],
          ['9–10', 'Putuskan: diuji, atau diganti', 'Satu pemeriksaan pertama']) +
        p('Menuliskan dugaan di menit pertama punya efek yang tidak terduga. Selama masih di kepala, ia terus minta diperhatikan. Setelah tertulis, kamu bebas membaca sisanya dengan mata yang lebih tenang, karena tebakan itu tidak akan ke mana-mana.') },
      { id: 'contoh', title: 'Apa yang bisa ditemukan di data', body:
        p('Lanjutkan contohnya. Di catatan pesanan ada dua baris ongkos: 12.000 pada pukul 18.04 dan 9.000 pada pukul 18.31. Jaraknya dua puluh tujuh menit.',
          'Orang yang menekan tombol dua kali karena sinyal jelek tidak menunggu selama itu, dan nominalnya tidak akan berubah. Lebih mungkin ada kejadian di antara dua jam tersebut, misalnya alamat diganti sehingga ongkos dihitung ulang tanpa menghapus yang lama. Itu pun masih dugaan. Bedanya, dugaan kedua lahir dari baris data di depan mata, dan kamu tahu cara memeriksanya: cari catatan perubahan alamat pada 18.31.') },
      { id: 'terlanjur', title: 'Kalau “pasti” sudah terucap', body:
        p('Tarik kembali secepatnya, dengan kalimat ringan:') +
        quote('“Tadi aku bilang sinyal, itu baru tebakan. Setelah kulihat datanya, jarak dua tagihannya hampir setengah jam. Tolong jangan disampaikan dulu ke pelanggan ya, nanti kukabari kalau sudah ada buktinya.”') +
        p('Kamu tidak kehilangan muka karena mengoreksi tebakan dalam sepuluh menit. Yang memalukan adalah pelanggan yang diberi tahu bahwa sinyalnya jelek, lalu mengalami hal sama saat memakai Wi-Fi kantor.') },
      { id: 'dua-orang', title: 'Kalau yang berkata “pasti” orang lain', body:
        p('Situasi ini juga datang dari arah sebaliknya. Rekan yang lebih senior melirik layarmu dan berkata, “Itu mah pasti tombolnya kepencet dua kali.” Membantahnya terasa tidak sopan, sedangkan menurutinya bisa menghabiskan sepagian.',
          'Jawab dengan meminta tempat melihat: “Bisa jadi. Kalau itu penyebabnya, di datanya kelihatan seperti apa ya?” Kamu mendapat pengalamannya, dan kamu juga mendapat pemeriksaannya. Orang yang benar-benar pernah menangani kasus itu biasanya senang menjelaskan cirinya. Kalau cirinya tidak ada di pesananmu, kalian berdua sampai pada kesimpulan yang sama tanpa perlu berdebat.') },
      { id: 'kecuali', title: 'Kalau tebakannya memang benar', body:
        p('Sering kali dugaan semenit itu tepat. Sepuluh menit tadi tidak terbuang, karena sekarang kamu punya bukti untuk ditempel di tiket dan contoh data untuk menguji perbaikannya.',
          'Untuk gangguan yang sedang berjalan, urutannya boleh lebih pendek. Tahan dulu akibatnya, misalnya dengan menonaktifkan penagihan ulang, lalu kembali ke data. Menahan kerusakan tidak butuh kepastian soal penyebab. Memperbaiki penyebab butuh.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w22-09-pengalaman-menyamar-jadi-bukti',
    title: 'Pengalaman Lama yang Menyamar Menjadi Bukti',
    excerpt: 'Pengalaman pandai memilih tempat mulai mencari, tetapi tidak berhak menyimpulkan. Pahami beda perannya lewat contoh bengkel, klinik, dan satu bug login.',
    tags: ['Cara berpikir', 'Debugging'],
    lead: 'Montir yang baik mendengar bunyi mesinmu dan langsung curiga pada satu bagian. Montir yang baik juga tetap membuka kapnya sebelum menagih ongkos ganti.',
    sections: [
      { id: 'dua-peran', title: 'Dua peran yang mudah tertukar', body:
        p('Pengalaman menjawab pertanyaan “di mana sebaiknya aku melihat dulu?”. Bukti menjawab pertanyaan “apakah memang ini penyebabnya?”. Keduanya diperlukan, dan keduanya tidak bisa saling menggantikan.',
          'Masalahnya, di dalam kepala keduanya terasa serupa. Ingatan yang kuat memberi rasa pasti yang sama dengan hasil pemeriksaan. Karena rasanya sama, kita jarang memeriksa asalnya.') +
        vs('Dari mana rasa yakin itu berasal', 'Pengalaman', 'Bukti',
          ['Tentang kasus yang lalu', 'Tentang kasus ini'], ['Muncul seketika', 'Harus dicari'], ['Memilih tempat mulai', 'Menentukan kesimpulan'], ['Sulit gugur, karena pernah benar', 'Bisa gugur oleh satu hasil']) },
      { id: 'kenapa', title: 'Kenapa penyamarannya berhasil', body:
        p('Ada tiga hal yang membantunya.',
          b('Kita ingat yang dramatis.') + ' Bug yang memakan tiga hari tersimpan jauh lebih kuat daripada dua puluh bug salah ketik. Akibatnya, penyebab langka terasa seperti penyebab yang sering.',
          b('Kita jarang ingat tebakan yang meleset.') + ' Tebakan yang benar diceritakan saat makan siang. Tebakan yang salah menguap begitu penyebab aslinya ketemu, jadi catatan di kepala tampak lebih bagus daripada kenyataannya.',
          b('Gejala yang sama bisa lahir dari sebab berbeda.') + ' “Total tidak cocok” hanyalah kemiripan di permukaan. Pola di bawahnya bisa berlainan sama sekali.') },
      { id: 'contoh', title: 'Contoh: login yang gagal pada pagi hari', body:
        p('Misalkan tahun lalu login di aplikasimu gagal karena sertifikat kedaluwarsa. Pagi ini login gagal lagi. Pikiranmu langsung ke sertifikat.',
          'Sebagai tempat mulai, itu pilihan bagus: pemeriksaannya murah dan pernah terjadi. Buka tanggal berlakunya. Masih enam bulan lagi. Pada titik ini, bagian pengalaman sudah selesai bertugas, dan dugaan itu harus dilepas.',
          'Yang sering terjadi malah sebaliknya. “Mungkin sertifikat perantaranya. Mungkin servernya belum dimuat ulang.” Dugaan lama diberi nyawa tambahan, sementara pesan error yang menyebut kata sandi database berubah belum dibaca siapa pun.') +
        stack('Yang menopang sebuah kesimpulan', 'Lapisan atas boleh dipakai untuk bergerak. Kesimpulan harus berdiri di lapisan paling bawah.',
          { name: 'Firasat', does: 'Memberi nama tersangka pertama.', without: 'kamu bingung mulai dari mana.' },
          { name: 'Pengalaman', does: 'Memberi tahu pemeriksaan mana yang murah dan cepat.', without: 'setiap pencarian dimulai dari nol.' },
          { name: 'Bukti dari kasus ini', does: 'Satu baris data, satu angka, atau satu log yang menunjuk penyebabnya.', without: 'dua lapisan di atasnya hanya cerita.' }) },
      { id: 'domain', title: 'Pola yang sama di tempat lain', body:
        p('Tenaga kesehatan yang seharian menerima pasien demam karena flu akan mudah mengira pasien berikutnya flu juga. Karena itulah ada pemeriksaan yang tetap dilakukan walaupun dugaannya terasa jelas. Aturan itu melindungi pasien dari hari yang kebetulan seragam.',
          'Penjaga perpustakaan yang hafal peminjam tertentu sering terlambat bisa langsung menuduhnya ketika satu buku hilang. Padahal bukunya sudah kembali dan hanya salah rak. Ingatan tentang orang itu benar, kesimpulan tentang buku ini keliru.') },
      { id: 'cara', title: 'Memberi pengalaman tugas yang tepat', body:
        p('Kamu bisa memisahkan keduanya dengan satu kebiasaan bicara. Setiap kali menyebut penyebab, tambahkan sumbernya:') +
        ul('“Kucurigai sertifikat, ' + b('karena dulu pernah') + '.” Pendengar tahu bahwa ini baru arah.',
          '“Kucurigai kata sandi database, ' + b('karena pesan errornya menyebut itu') + '.” Ini sudah punya pijakan di kasus sekarang.') +
        p('Kalimat pertama tidak salah. Ia hanya belum boleh menghasilkan perubahan kode. Batasnya sederhana: pengalaman boleh menentukan pemeriksaan berikutnya, sedangkan perubahan yang akan menetap harus didukung bukti dari kasus ini.',
          'Dalam tim, kebiasaan ini juga menolong anggota yang lebih baru. Ketika orang paling senior berkata “pasti cache”, jarang ada yang berani bertanya balik. Kalau ia berkata “dulu pernah cache, coba dicek”, orang lain tahu bahwa masih ada ruang untuk hasil yang berbeda.') },
      { id: 'uji-diri', title: 'Pertanyaan yang memisahkan keduanya', body:
        p('Saat ragu apakah kamu sedang memegang bukti atau ingatan, tanyakan: “Kalau aku orang baru yang belum pernah melihat bug lama itu, apakah data di layar ini tetap mengarahkanku ke sana?”',
          'Untuk kasus login tadi, orang baru akan membaca pesan error soal kata sandi database dan mulai dari situ. Ia tidak punya kenangan tentang sertifikat, jadi tidak ada yang menutupi pandangannya. Meminjam mata orang baru selama satu menit sudah cukup untuk melihat apa yang sebenarnya tertulis.') },
      { id: 'batas', title: 'Kapan pengalaman cukup', body:
        p('Prinsip ini melunak ketika tindakannya murah dan bisa dibatalkan. Memulai ulang layanan yang macet karena “biasanya menolong” boleh saja dilakukan untuk memulihkan pemakai, asal kamu menyimpan lognya lebih dulu dan tidak menulis “penyebab: butuh dimulai ulang”.',
          'Pengalaman yang sangat spesifik juga punya bobot lebih. Kalau modul yang sama rusak dengan pesan yang sama setelah jenis rilis yang sama, itu mendekati bukti. Tetap periksa, tetapi kamu boleh memeriksanya paling dulu. Semakin umum kemiripannya, semakin sedikit yang boleh kamu simpulkan darinya.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w22-10-mitos-selisih-uang-pembulatan',
    title: 'Mitos: Setiap Selisih Uang Adalah Soal Pembulatan',
    excerpt: 'Pembulatan memang sering bersalah, tetapi ia meninggalkan ciri. Pelajari cara membaca bentuk angka selisih sebelum memilih tersangka untuk diperiksa.',
    tags: ['Debugging', 'Produk keuangan'],
    lead: 'Selisih itu punya bentuk. Tepat seribu, 0,01, dan 27.000 menceritakan tiga hal yang berbeda, bahkan sebelum kamu membuka satu berkas pun.',
    sections: [
      { id: 'terasa', title: 'Kenapa pembulatan selalu dituduh duluan', body:
        p('Reputasinya memang buruk, dan sebagian pantas. Hampir setiap programmer pernah melihat hasil semacam ini:') +
        pre('0.1 + 0.2\n// 0.30000000000000004') +
        p('Komputer menyimpan banyak pecahan desimal hanya sebagai pendekatan, jadi uang yang dihitung dengan tipe pecahan biasa bisa meleset tipis. Pajak dan diskon persen menambah masalah lain: kapan dibulatkan, dan ke arah mana. Cerita-cerita ini sering diajarkan, sehingga kata “selisih” dan “pembulatan” menempel di ingatan sebagai pasangan.',
          'Yang jarang ikut diajarkan adalah cirinya.') },
      { id: 'ciri', title: 'Ciri selisih akibat pembulatan', body:
        ul(b('Kecil per barisnya.') + ' Membulatkan ke rupiah terdekat meleset paling banyak setengah rupiah setiap kali.',
          b('Tumbuh mengikuti jumlah transaksi.') + ' Hari ramai cenderung lebih meleset daripada hari sepi.',
          b('Angkanya tidak rapi.') + ' Hari ini 7, besok 12, lusa 3.',
          b('Hilang kalau pecahannya tidak ada.') + ' Hari tanpa diskon dan tanpa pajak seharusnya cocok sempurna.') +
        p('Sekarang ukur selisih tepat seribu dengan daftar itu. Kalau setiap pembulatan ke rupiah terdekat paling banyak meleset setengah, dibutuhkan sedikitnya dua ribu pembulatan yang semuanya meleset penuh ke arah yang sama. Untuk toko dengan puluhan struk sehari, dugaan itu sudah terlihat berat sebelum diuji.',
          'Hitungan ini berubah kalau aturannya membulatkan ke ratusan rupiah. Karena itu, cek dulu satuan pembulatan yang dipakai aplikasimu.') },
      { id: 'bentuk', title: 'Tersangka lain dan bentuk angkanya', body:
        table(['Bentuk selisih', 'Yang patut dilihat dulu'],
          ['Bulat, sama dengan harga satu barang', 'Satu transaksi terlewat atau terhitung dua kali'],
          ['Genap, dan separuhnya ada di daftar transaksi', 'Tanda terbalik: pengurangan dihitung sebagai penambahan'],
          ['Habis dibagi 9', 'Dua angka tertukar saat diketik, misalnya 63.000 menjadi 36.000'],
          ['Sepuluh kali atau seratus kali lipat', 'Kelebihan nol atau salah satuan'],
          ['Sebesar penjualan beberapa jam', 'Batas hari atau zona waktu berbeda'],
          ['Recehan yang berubah setiap hari', 'Pembulatan, akhirnya giliran dia']) +
        p('Baris ketiga adalah trik lama para pencatat keuangan. Selisih antara bilangan dan versi yang dua angkanya tertukar selalu kelipatan 9. Contohnya 63.000 dikurangi 36.000 adalah 27.000, dan 27.000 habis dibagi 9. Kebalikannya tidak berlaku: kelipatan 9 bisa muncul karena sebab lain, jadi pakai sebagai petunjuk saja.') },
      { id: 'biaya', title: 'Yang terbuang ketika salah menuduh', body:
        p('Mengubah pembulatan jarang gratis. Kode itu dipakai di struk, laporan, dan pajak sekaligus. Menggantinya demi satu dugaan bisa membuat angka yang tadinya cocok ikut bergeser, dan sekarang ada dua ketidakcocokan yang harus dijelaskan.',
          'Selain itu, selisih recehan yang muncul akibat perubahanmu akan tampak seperti pembenaran. “Tuh kan, pembulatan memang bermasalah.” Kamu baru saja membuat bukti untuk tuduhanmu sendiri.') +
        dots('Seberapa kuat tiap bentuk menunjuk pembulatan', 'Perbandingan kasar untuk melatih mata, tanpa pengukuran.',
          ['Berubah tiap hari, recehan', 5, 'Ciri khasnya.'],
          ['Tetap, satu atau dua rupiah', 3, 'Mungkin satu baris saja yang bermasalah.'],
          ['Tepat seribu', 1, 'Cari transaksinya dulu.'],
          ['Sama dengan harga barang', 1, 'Hampir pasti tentang satu baris.']) },
      { id: 'ganti', title: 'Keyakinan penggantinya', body:
        p('Sebelum menyebut penyebab, ' + b('baca bentuk angkanya') + '. Tiga pertanyaan berikut cukup dijawab dengan kalkulator:') +
        ol('Apakah selisihnya sama di hari lain, atau berubah-ubah?',
          'Adakah satu transaksi yang nilainya persis sebesar selisih, atau separuhnya?',
          'Berapa selisih terbesar yang mungkin dihasilkan dugaanku, dan apakah angka ini muat di dalamnya?') +
        p('Pertanyaan ketiga berlaku untuk dugaan apa pun. Setiap penyebab punya jangkauan. Penyebab yang paling banter menghasilkan lima puluh rupiah tidak bisa dimintai tanggung jawab atas seribu.') },
      { id: 'terapan', title: 'Dicoba pada selisih 27.000', body:
        p('Misalkan kasir sebuah kantin sekolah melapor bahwa aplikasi mencatat 27.000 lebih banyak daripada uang di laci. Kamu belum membuka kode, dan sudah bisa bertanya.',
          'Apakah sama di hari lain? Kemarin cocok, jadi ini kejadian tunggal. Adakah transaksi 27.000, atau 13.500? Tidak ada. Apakah habis dibagi 9? Ya. Lalu kamu mencari pasangan angka yang mungkin tertukar dan menemukan satu pembayaran yang tercatat 63.000, sedangkan nota kertasnya 36.000.',
          'Seluruh pencarian itu memakai daftar transaksi dan kalkulator. Seandainya kamu mulai dari berkas pembulatan, tidak satu pun barisnya akan memberi tahu bahwa seseorang salah ketik saat antrean sedang panjang.') },
      { id: 'benar', title: 'Kapan pembulatan memang pelakunya', body:
        p('Kadang tuduhan itu tepat. Struk membulatkan diskon per barang, sedangkan laporan membulatkannya sekali di akhir. Keduanya benar menurut aturannya sendiri, dan hasilnya berbeda beberapa rupiah setiap hari ramai. Pada kasus ini cirinya lengkap: kecil, berubah, dan lenyap di hari tanpa diskon.',
          'Perbaikannya pun mengikuti penyebabnya, yaitu memilih satu aturan dan memakainya di semua tempat. Menyimpan uang sebagai bilangan bulat rupiah juga banyak membantu.',
          'Jadi tersangka lama ini tetap ada di daftar. Ia hanya perlu mengantre seperti yang lain, dan dipanggil ketika bentuk angkanya cocok.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w22-11-dua-pertanyaan-untuk-dugaan',
    title: 'Dua Pertanyaan Setiap Kali Kamu Berkata “Pasti Karena Ini”',
    excerpt: 'Apa bukti dari kasus ini, dan apa yang tidak cocok? Praktikkan dua pertanyaan pendek itu pada contoh denda perpustakaan yang kelebihan satu hari.',
    tags: ['Debugging', 'Praktik kerja'],
    lead: 'Kamu butuh selembar kertas dan dua menit. Metode ini dipasang tepat di antara kata “pasti” dan ketikan pertamamu.',
    sections: [
      { id: 'metode', title: 'Metodenya', body:
        p('Begitu muncul kalimat “pasti karena ini”, tulis dugaannya, lalu jawab dua pertanyaan di bawahnya:') +
        ol(b('Bukti apa dari kasus ini yang mendukungnya?') + ' Pengalaman dari kasus lain tidak dihitung.',
          b('Apa yang tidak cocok dengan dugaan ini?') + ' Tulis apa adanya, tanpa penjelasan.') +
        p('Kalau nomor satu kosong, cari satu bukti dulu. Kalau nomor dua berisi, lingkari. Keputusan mengubah kode baru diambil setelah keduanya terisi.') +
        fig('Jalan sebuah dugaan', 'Kotak yang disorot adalah tempat paling banyak petunjuk ditemukan.',
          row(node('Dugaan', '“Pasti karena…”'), arr(), ask('Ada bukti dari kasus ini?'), arr('ada'), node('Yang tidak cocok', 'Lingkari', true), arr(), node('Uji', 'Satu pemeriksaan kecil'))) },
      { id: 'kasus', title: 'Contoh: denda yang kelebihan sehari', body:
        p('Sebuah aplikasi perpustakaan sekolah menghitung denda keterlambatan 500 rupiah per hari. Seorang siswa mengembalikan buku terlambat tiga hari, tetapi ditagih 2.000. Petugas perpustakaan melapor.',
          'Dugaan yang muncul seketika: “Pasti zona waktu.” Kamu pernah melihat tanggal bergeser sehari karena server memakai waktu dunia, sedangkan pemakainya di Indonesia. Tuliskan persis seperti itu di baris paling atas.') },
      { id: 'satu', title: 'Mengisi pertanyaan pertama', body:
        p('Sekarang cari bukti dari peminjaman ini. Buka datanya: jatuh tempo tanggal 10, dikembalikan tanggal 13 pukul 10.15. Aplikasi menghitung empat hari.',
          'Apakah ada tanda tanggal yang bergeser? Kamu melihat waktu pengembalian yang tersimpan: tanggal 13, pukul 03.15 waktu dunia. Selisih tujuh jam dengan WIB, sesuai harapan, dan tanggalnya masih sama-sama 13. Jadi untuk peminjaman ini, zona waktu tidak menggeser hari.',
          'Pertanyaan pertama berakhir kosong. Dugaan itu belum gugur untuk semua kasus, tetapi kasus di depanmu tidak mendukungnya.') },
      { id: 'dua', title: 'Mengisi pertanyaan kedua', body:
        p('Lalu catat yang tidak cocok. Kamu meminta petugas menyebut beberapa pengembalian lain dan menyusunnya:') +
        table(['Seharusnya', 'Ditagih', 'Jam kembali'],
          ['3 hari', '4 hari', '10.15'], ['1 hari', '2 hari', '13.40'], ['5 hari', '6 hari', '08.05'], ['0 hari', '0 hari', '09.30']) +
        p('Bug zona waktu hanya menggeser tanggal pada jam-jam tertentu, yaitu ketika tanggal di dua zona berbeda. Di WIB, itu terjadi dari tengah malam sampai sebelum pukul tujuh pagi. Semua contoh di tabel terjadi di luar rentang itu, dan ' + b('semuanya') + ' kelebihan satu, kecuali yang tepat waktu.',
          'Lingkari kalimat itu. Kelebihan yang selalu satu, tanpa peduli jam, lebih mirip hitungan yang memasukkan hari jatuh tempo sebagai hari terlambat.') },
      { id: 'uji', title: 'Dari lingkaran ke pemeriksaan', body:
        p('Hal yang dilingkari berubah menjadi dugaan baru, dan dugaan baru melewati dua pertanyaan yang sama.') +
        quote(b('Dugaan 2:') + ' hari jatuh tempo ikut dihitung.',
          b('Bukti:') + ' tiga pengembalian terlambat semuanya kelebihan tepat satu hari, berapa pun lamanya.',
          b('Tidak cocok:') + ' yang tepat waktu tetap nol. Mungkin ada pemeriksaan “terlambat atau tidak” sebelum hitungan hari.',
          b('Pemeriksaan:') + ' hitung satu buku yang kembali tanggal 11 untuk jatuh tempo tanggal 10. Kalau dugaan benar, hasilnya dua hari.') +
        p('Perhatikan baris “tidak cocok”. Ia tetap terisi walaupun dugaan kedua jauh lebih kuat. Penjelasan yang ditulis di sebelahnya memakai kata “mungkin”, dan bisa diperiksa dengan membaca beberapa baris kode.') },
      { id: 'hasil', title: 'Membaca hasil pemeriksaannya', body:
        p('Kamu menjalankan peminjaman buatan itu di salinan data, dan tagihannya keluar dua hari. Persis seperti yang ditulis. Baru sekarang kode dibuka, dengan tujuan yang jelas: mencari tempat jumlah hari dihitung, lalu melihat apakah hari jatuh tempo ikut masuk.',
          'Seandainya hasilnya satu hari, dugaan kedua gugur dan kamu kembali ke tabel contoh untuk mencari keganjilan lain. Dua hasil itu sama-sama membuatmu maju. Yang membuat jalan di tempat adalah pemeriksaan yang hasil apa pun bisa dianggap mendukung.') },
      { id: 'jebakan', title: 'Tiga cara metode ini gagal', body:
        ul(b('Bukti yang terlalu umum.') + ' “Aplikasinya memang memakai tanggal” cocok untuk dugaan apa pun. Bukti yang baik akan terlihat berbeda seandainya dugaanmu salah.',
          b('Kolom kedua yang selalu kosong.') + ' Kalau kamu tidak menemukan apa pun yang ganjil, coba minta satu contoh lagi. Satu kasus sering terlalu sedikit untuk memperlihatkan keganjilan.',
          b('Menjawab di kepala.') + ' Kata “kebetulan” lolos dengan mudah selama tidak tertulis. Di kertas, ia tampak seperti lubang.') +
        p('Metode ini juga tidak perlu dipakai untuk setiap hal. Error yang sudah menunjuk baris tertentu cukup dibuka dan dibaca.') },
      { id: 'simpan', title: 'Daftar kecil untuk ditempel', body:
        checks('Sebelum ketikan pertama',
          'Dugaanku tertulis dalam satu kalimat.',
          'Ada minimal satu bukti dari kasus ini, dengan angka atau barisnya.',
          'Aku sudah mencari yang tidak cocok, dan melingkarinya.',
          'Kata “kebetulan” tidak kupakai untuk menutup keganjilan.',
          'Aku tahu pemeriksaan kecil apa yang bisa menggugurkan dugaanku.') +
        p('Cobalah pada bug berikutnya, walau bugnya terasa mudah. Dua menit di awal lebih ringan daripada menjelaskan kepada petugas perpustakaan mengapa perbaikan zona waktu tidak mengubah tagihannya.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w22-12-tersangka-langgananmu',
    title: 'Siapa Tersangka Langgananmu Saat Ada Bug?',
    excerpt: 'Cache, jaringan, atau kode orang lain? Kenali nama yang selalu kamu sebut pertama, cari tahu asalnya, dan ukur seberapa sering ia memang bersalah.',
    tags: ['Refleksi', 'Cara berpikir'],
    lead: 'Coba selesaikan kalimat ini tanpa berpikir: “Aplikasinya aneh, paling juga gara-gara ….” Kata yang barusan muncul adalah bahan tulisan ini.',
    sections: [
      { id: 'nama', title: 'Sebutkan namanya', body:
        p('Tulis kata itu di kertas. Kalau muncul lebih dari satu, urutkan dari yang paling sering kamu ucapkan. Beberapa nama yang umum:') +
        table(['Tersangka', 'Biasanya disukai karena'],
          ['Cache', 'Mudah dibersihkan, dan kadang gejalanya memang hilang'],
          ['Jaringan', 'Berada di luar kendali kita, jadi tidak ada yang perlu dimalui'],
          ['Pembulatan', 'Pernah menjadi cerita kemenangan'],
          ['Zona waktu', 'Rumit, sehingga terdengar meyakinkan'],
          ['Kode orang lain', 'Tidak perlu membuka kode sendiri'],
          ['Pemakainya', 'Paling cepat menutup percakapan']) +
        p('Baca lagi kolom kanan. Alasan kita menyukai sebuah tersangka sering lebih banyak bercerita tentang diri kita daripada tentang bugnya.') },
      { id: 'asal', title: 'Dari mana ia mendapat reputasinya?', body:
        p('Ingat bug yang membuatnya masuk daftar. Seberapa lama kejadian itu? Berapa kali sejak itu ia terbukti bersalah lagi?') +
        ul(b('Kalau kamu ingat beberapa kejadian berbeda,') + ' tersangkamu punya dasar. Ia layak diperiksa lebih dulu, asalkan tetap diperiksa.',
          b('Kalau semuanya berujung pada satu cerita,') + ' kamu sedang mewarisi satu pengalaman yang sangat berkesan. Turunkan sedikit posisinya.',
          b('Kalau kamu tidak ingat satu pun,') + ' mungkin nama itu kamu dapat dari rekan atau senior. Menarik untuk ditanyakan: kejadian apa yang membuat mereka percaya?') },
      { id: 'tidak-bersalah', title: 'Kapan terakhir kali ia tidak bersalah?', body:
        p('Ini pertanyaan yang paling sulit, karena ingatan jarang menyimpan tuduhan yang meleset. Cari jejaknya di tempat lain: riwayat commit, tiket lama, atau percakapan tim. Cari kata “cache” atau “jaringan” di sana, lalu lihat penyebab akhirnya.') +
        story('Bentuk umum tuduhan yang meleset', 'Contoh pola. Cocokkan dengan ceritamu sendiri.',
          { at: 'Awal', title: '“Paling cache.”', text: 'Cache dibersihkan. Gejalanya hilang, tiketnya ditutup.' },
          { at: 'Dua hari', title: 'Muncul lagi', text: 'Cache dibersihkan sekali lagi. Sekarang ada jadwal rutin untuk membersihkannya.', mood: 'down' },
          { at: 'Kemudian', title: 'Seseorang membuka datanya', text: 'Ternyata dua proses menulis baris yang sama. Cache hanya menyimpan hasilnya dengan setia.', tag: 'saksi, bukan pelaku', mood: 'up' }) +
        p('Apakah ada cerita seperti ini di timmu? Perhatikan bagian tengahnya. Tuduhan yang keliru bisa bertahan lama justru karena tindakannya sempat menolong.') },
      { id: 'sulit', title: 'Nama siapa yang tidak pernah kamu sebut?', body:
        p('Kebalikan dari tersangka langganan adalah pihak yang selalu lolos. Mungkin pustaka yang sangat terkenal, bagian yang kamu tulis sendiri dengan bangga, atau pengaturan yang “tidak pernah diubah siapa pun”.',
          'Tuliskan satu nama. Kamu tidak perlu mencurigainya sekarang. Cukup sadari bahwa pencarianmu punya wilayah yang jarang dikunjungi, sehingga saat semua tempat lain sudah kosong kamu tahu ke mana harus menoleh.') },
      { id: 'skor', title: 'Mulai menghitung', body:
        p('Mengandalkan ingatan akan memberimu gambaran yang terlalu indah. Lebih jujur kalau kamu mencatat sepuluh bug berikutnya dengan tiga kolom kecil: dugaan pertama, penyebab sebenarnya, dan cocok atau tidak.') +
        cycle('Putaran kecil di setiap bug', 'Satu putaran hanya butuh dua kalimat. Nilainya muncul setelah beberapa kali.', 'Tebakan',
          ['Tulis', 'dugaan pertama begitu ia muncul.'], ['Cari', 'penyebabnya seperti biasa.'], ['Cocokkan', 'dugaan dengan hasil akhirnya.'], ['Geser', 'posisi tersangkamu naik atau turun.']) +
        p('Setelah sepuluh bug, kamu akan melihat polanya. Kalau tersangka utamamu benar tujuh kali, selamat, firasatmu bisa diandalkan untuk memilih tempat mulai. Kalau benar dua kali, kamu baru saja menemukan sumber jam kerja yang hilang.') },
      { id: 'akibat', title: 'Apa yang ia ambil darimu?', body:
        p('Ingat satu kali ketika tersangka langgananmu ternyata bersih. Berapa lama kamu bertahan sebelum melepasnya? Kalau hanya beberapa menit, kebiasaanmu sehat. Kalau berjam-jam, cari tahu apa yang membuatmu bertahan: tidak punya dugaan lain, malu menarik ucapan, atau hasil yang samar sehingga bisa dibaca dua arah.',
          'Masing-masing menunjuk perbaikan yang berbeda. Yang pertama butuh dugaan cadangan sejak awal. Yang kedua butuh kebiasaan menyebut tebakan sebagai tebakan. Yang ketiga butuh pemeriksaan yang jawabannya tegas.') },
      { id: 'tim', title: 'Kalau tersangkanya milik bersama', body:
        p('Tim juga punya langganan. Biasanya terdengar dari lelucon yang diulang: “Belum restart ya?” atau “Pasti API sebelah.” Lelucon itu menyenangkan, dan ia juga bisa membuat orang berhenti mencari.',
          'Coba tanyakan dengan ringan dalam obrolan berikutnya: “Dari lima masalah terakhir, berapa yang memang salah API sebelah?” Kalau jawabannya sedikit, tim di sebelah itu mungkin sudah lama menerima laporan yang seharusnya tidak dikirim kepadanya.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Buat satu catatan bernama ' + c('tebakan.md') + ' atau satu halaman kosong di buku. Isi baris pertamanya dengan tersangka langgananmu dan tanggal hari ini. Saat bug berikutnya datang, tulis dugaan pertamamu di bawahnya sebelum membuka kode.',
          'Anggap catatan ini sebagai cara mengajari firasatmu. Firasat hanya bisa membaik kalau ia diberi tahu setiap kali meleset, dan selama ini mungkin belum pernah ada yang memberi tahu.') },
    ],
  },
];
