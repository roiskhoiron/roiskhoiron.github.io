import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, iceberg, dots, fig, node, arr, row, stack, screens, loop } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w36-13-celah-tanpa-versi-baru',
    title: 'Celah yang Tidak Akan Pernah Ditambal Siapa Pun',
    excerpt: 'Di pustaka yang dirawat, laporan celah berakhir dengan versi baru. Di pustaka yang ditinggalkan, laporannya tetap terbuka dan penutupnya harus kamu buat sendiri.',
    tags: ['Keamanan', 'Dependensi'],
    lead: 'Bug di pustaka yang ditinggalkan membuatmu repot. Celah keamanan di pustaka yang sama mengubah urusannya, karena sekarang ada orang lain yang ikut membaca laporannya.',
    sections: [
      { id: 'temuan', title: 'Satu judul di antara laporan lama', body:
        p('Sebuah toko sablon menerima pesanan kaus lewat webnya. Pelanggan mengunggah desain, aplikasi menempelkannya ke gambar kaus, lalu server membuat berkas siap cetak dengan bantuan sebuah pustaka gratis. Format yang paling dianjurkan adalah SVG, karena garisnya tetap tajam saat dibesarkan.',
          'Kamu sedang membaca laporan lama di halaman pustaka itu ketika satu judul menghentikanmu: berkas SVG dari luar bisa membuat server membaca berkasnya sendiri. Umurnya lima bulan. Tidak ada balasan dari perawat.',
          'SVG berisi teks. Di dalamnya orang bisa menulis rujukan ke gambar atau berkas lain. Pustaka yang hati-hati menolak rujukan ke luar. Pustaka yang ceroboh mengikutinya, membaca berkas yang ditunjuk, lalu menempelkan isinya ke hasil akhir. Kalau berkas yang ditunjuk itu berisi kata sandi basis data, ia bisa ikut tercetak di atas gambar kaus.') },
      { id: 'beda', title: 'Laporan yang sama, dua nasib', body:
        p('Semua pustaka bisa punya celah, termasuk yang ditulis orang-orang terbaik. Perawat membuat perbedaan pada hari-hari setelah celahnya ditemukan.') +
        vs('Setelah celah dilaporkan', 'Pustaka ditinggalkan', 'Pustaka dirawat',
          ['Laporan terbuka dan tidak dijawab', 'Biasanya dibahas tertutup dulu'],
          ['Tidak ada versi perbaikan', 'Versi perbaikan diterbitkan'],
          ['Pemakai tahu karena kebetulan', 'Pengumuman menyebut versi yang terkena'],
          ['Kamu menutupnya sendiri', 'Kamu memperbarui dan menguji']) +
        p('Pada kolom kanan, tugasmu adalah bergerak cukup cepat. Pada kolom kiri, tugasmu adalah seluruhnya. Tidak ada yang akan mengirim kabar bahwa celahnya sudah beres, karena tidak ada yang sedang mengerjakannya.') },
      { id: 'terbuka', title: 'Siapa saja yang bisa membaca laporannya', body:
        p('Laporan terbuka menolong pemakai yang rajin membaca, dan juga menolong orang yang mencari sasaran. Kadang ia lengkap dengan contoh berkas untuk mengulang masalahnya. Itu praktik yang baik untuk perbaikan, asalkan ada yang memperbaiki.',
          'Kamu tidak perlu merasa sedang diincar secara khusus. Banyak percobaan di internet berjalan otomatis dan tidak peduli apakah sasarannya bank atau toko sablon. Yang penting bagi mereka hanya apakah pintunya terbuka.',
          'Karena itu, umur laporan berbalik arti. Untuk bug biasa, laporan lama terasa kurang mendesak. Untuk celah keamanan yang belum ditutup, setiap bulan menambah jumlah orang yang mungkin sudah membacanya.') },
      { id: 'jangkau', title: 'Apakah celah itu bisa dijangkau di aplikasimu?', body:
        p('Jangan langsung panik, dan jangan langsung mengabaikan. Celah menjadi risiko bagimu kalau ada jalan dari orang luar menuju kode yang bermasalah. Telusuri jalannya:') +
        fig('Jalan dari luar menuju celah', 'Kalau satu mata rantai saja bisa diputus hari ini, putuskan yang paling murah.',
          row(node('Orang luar', 'siapa pun yang punya akun'), arr(), node('Unggah SVG', 'pintunya', true), arr(), node('Pustaka', 'mengikuti rujukan'), arr(), node('Berkas server', 'ikut terbaca'))) +
        p('Di toko sablon, setiap mata rantai tersambung. Siapa pun boleh mengunggah, SVG diterima, pustakanya berjalan di server yang menyimpan rahasia, dan hasilnya dikirim kembali ke pengunggah. Jawabannya jelas: bisa dijangkau.',
          'Di aplikasi lain, pustaka yang sama mungkin hanya mengolah logo yang dibuat timmu sendiri. Celahnya tetap ada, tetapi jalannya jauh lebih sempit. Kamu punya waktu untuk merencanakan.') +
        p('Kalau kamu tidak yakin apakah sebuah pustaka terjangkau dari luar, cari semua tempat ia dipanggil lalu tanyakan dari mana masukannya berasal. Ikuti sampai ke orang yang mengetik atau mengunggahnya. Pekerjaan ini kadang membosankan, dan hasilnya sangat menentukan apakah kamu perlu bertindak malam ini atau bisa menjadwalkannya.') },
      { id: 'putus', title: 'Putus jalannya sebelum mencari pengganti', body:
        p('Mengganti pustaka butuh waktu. Menutup pintu bisa hari ini. Untuk toko sablon, pintu termurah adalah menolak SVG di server dan hanya menerima PNG untuk sementara.') +
        ul('Tolak di server. Menyembunyikan pilihan di layar tidak menghentikan orang yang mengirim permintaan langsung.',
          'Periksa isi berkasnya, karena nama berakhiran .png bisa dipasang pada berkas apa pun.',
          'Beri tahu pelanggan kenapa formatnya berkurang dan sampai kapan kira-kira.',
          'Catat bahwa ini penutup sementara, dengan nama orang yang memegang kelanjutannya.') +
        p('Ada harganya. Sebagian pelanggan akan mengeluh garis desainnya pecah. Keluhan itu nyata, dan lebih ringan daripada menjelaskan mengapa kata sandi server pernah tercetak di berkas kaus seseorang.') },
      { id: 'batas', title: 'Jangan menakut-nakuti diri sendiri', body:
        p('Tidak semua laporan berjudul seram berlaku untukmu. Sebagian membutuhkan pengaturan yang tidak kamu pakai, sebagian lagi ternyata keliru. Uji dulu dengan data palsu di komputermu.',
          'Pustaka yang dirawat pun kadang lambat menanggapi. Beberapa hari tanpa jawaban belum berarti ditinggalkan. Banyak proyek juga meminta celah dilaporkan lewat jalur tertutup, jadi ketenangan di halaman publik bisa berarti mereka sedang bekerja.',
          `Pegang satu pertanyaan untuk membedakannya: ${b('kalau tidak ada seorang pun yang bertindak, kapan celah ini tertutup?')} Kalau jawabannya “tidak pernah”, orang yang dimaksud adalah kamu.`) },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w36-14-isi-berkas-rahasia-di-sudut',
    title: 'Percobaanmu Berhasil, dan Itu Kabar Buruk',
    excerpt: 'Kamu menguji laporan celah dengan berkas rahasia palsu, dan isinya muncul di hasil akhir. Ini yang sebaiknya dilakukan dalam sepuluh menit sesudahnya.',
    tags: ['Keamanan', 'Tanggap insiden'],
    lead: 'Biasanya programmer senang kalau percobaannya langsung berhasil. Kali ini kamu berharap gagal. Kamu memperbesar sudut kanan bawah, dan di sana ada kalimat yang kamu tulis sendiri di berkas rahasia pura-pura.',
    sections: [
      { id: 'adegan', title: 'Menit ketika kamu tahu', body:
        p('Kamu merawat situs kursus daring yang membuatkan sertifikat. Peserta boleh memasang lambang komunitasnya, dan server menggabungkannya ke PDF. Sebuah laporan menyebut pustaka penggabungnya bisa dibujuk membaca berkas milik server lewat lambang yang disiapkan khusus.',
          `Kamu tidak yakin, jadi kamu mencoba di laptop. Kamu membuat berkas teks berisi ${c('RAHASIA-PALSU-123')}, menyiapkan lambang yang merujuk ke sana, lalu menekan tombol buat sertifikat. Hasilnya rapi seperti biasa. Nama peserta di tengah, tanda tangan di bawah, dan di sudut, dengan huruf kecil: tulisan itu.`) +
        screens('Tiga hasil yang tampak sama baiknya', 'Aplikasinya tidak memberi tanda apa pun. Hanya yang tahu harus mencari yang akan melihatnya.',
          { name: 'Lambang biasa', state: 'ok', text: 'Sertifikat jadi' },
          { name: 'Lambang khusus', state: 'ok', text: 'Sertifikat jadi, ada teks kecil di sudut' },
          { name: 'Yang diharapkan', state: 'error', text: 'Lambang ditolak' }) },
      { id: 'dorongan', title: 'Tiga dorongan yang muncul bersamaan', body:
        ul(`${b('Mencobanya di server sungguhan.')} Supaya yakin. Jangan. Hasilnya bisa memuat rahasia asli yang lalu tersimpan di catatan, tembolok, dan unduhanmu.`,
          `${b('Memberi tahu semua orang sekarang juga.')} Niatnya baik. Kalau ditulis di grup besar lengkap dengan caranya, kamu baru saja menyebarkan petunjuk pakai.`,
          `${b('Memperbaiki diam-diam.')} Tidak ingin membuat panik. Akibatnya tidak ada yang memeriksa apakah celah ini pernah dipakai sebelum hari ini.`) +
        p('Ketiganya manusiawi. Yang kamu butuhkan sekarang urutan kecil yang bisa diikuti walaupun tanganmu sedikit dingin.') +
        p('Dorongan pertama paling sulit dilawan karena terdengar seperti ketelitian. Ingat saja bahwa percobaan di laptop sudah menjawab pertanyaan yang penting: pustaka ini memang bisa dibujuk. Apakah server memiliki pengaturan yang sedikit berbeda boleh diperiksa belakangan, setelah pintunya tertutup dan orang yang berwenang sudah tahu.') },
      { id: 'sepuluh', title: 'Sepuluh menit berikutnya', body:
        story('Tenang, tutup, beri tahu', 'Pembagian waktunya contoh. Urutannya yang perlu dijaga.',
          { at: 'Menit 0–2', title: 'Simpan buktinya', text: 'Lambang uji, hasil PDF, versi pustaka. Semua dari laptopmu dengan rahasia palsu.' },
          { at: 'Menit 2–4', title: 'Kabari satu orang', text: 'Penanggung jawab aplikasi atau keamanan, lewat jalur pribadi.', tag: 'satu dulu' },
          { at: 'Menit 4–8', title: 'Tutup pintunya', text: 'Matikan unggah lambang di server. Peserta tetap bisa membuat sertifikat tanpa lambang.', mood: 'up' },
          { at: 'Menit 8–10', title: 'Catat waktunya', text: 'Jam ditemukan, jam ditutup, dan apa yang belum diperiksa.' }) +
        p('Pada menit keempat, pilih penutup yang paling cepat dan paling mudah dibatalkan. Kalau aplikasimu punya pengaturan untuk mematikan fitur, inilah gunanya. Kalau belum punya, menolak semua unggahan lambang di satu tempat sudah cukup.',
          'Perhatikan bahwa memperbaiki pustakanya belum ada dalam daftar. Selama pintunya tertutup, perbaikan bisa dikerjakan besok dengan kepala segar.') +
        p('Setelah menutup, uji penutupnya dengan lambang yang sama di laptop atau server uji milik sendiri. Kirim permintaannya langsung tanpa lewat layar. Kalau masih diterima, berarti yang tertutup baru tombolnya. Pemeriksaan kecil ini memakan satu menit dan mencegah rasa aman yang keliru sepanjang malam.') },
      { id: 'pesan', title: 'Pesan pertama ke penanggung jawab', body:
        chat('Pendek, jelas, tanpa cara mengulangnya', 'Detail teknis dibagikan kemudian, hanya kepada yang memerlukannya.',
          { who: 'Kamu', text: 'Aku menemukan celah di pembuat sertifikat: lambang khusus bisa membuat isi berkas server ikut tercetak. Baru kucoba di laptop, pakai data palsu.', me: true },
          { who: 'Penanggung jawab', text: 'Sudah ada yang memakainya?' },
          { who: 'Kamu', text: 'Belum tahu. Unggah lambang mau kumatikan sekarang, sertifikat biasa tetap jalan. Setelah itu kita periksa catatannya bareng. Oke?', me: true },
          { who: 'Penanggung jawab', text: 'Oke, matikan.' }) +
        p('Kata “belum tahu” di sana sangat penting. Menjawab “aman kok” supaya semua tenang akan merepotkanmu kalau besok catatan servernya berkata lain.') },
      { id: 'sesudah', title: 'Setelah pintunya tertutup', body:
        p('Barulah buka catatan server. Cari unggahan lambang yang ukurannya janggal, isinya memuat rujukan ke berkas, atau datang bertubi-tubi dari satu akun. Kalau berkas lambang lama masih tersimpan, isinya bisa diperiksa dengan pencarian teks.',
          'Kalau ada tanda pernah dipakai, anggap rahasia yang bisa dijangkau sudah diketahui orang. Ganti kata sandi basis data dan kunci layanan yang tersimpan di server itu. Bila data pribadi mungkin ikut terbaca, libatkan orang yang mengurus kewajiban hukum dan pemberitahuan. Itu keputusan yang tidak seharusnya kamu pikul sendirian.',
          'Kalau catatannya sudah terhapus atau tidak pernah disimpan, tulis demikian. Mengganti rahasia tetap langkah yang bijak ketika kamu tidak bisa membuktikan sebaliknya.') },
      { id: 'gagal', title: 'Kalau percobaannya gagal', body:
        p('Bagus, tetapi jangan terlalu cepat menutup buku. Periksa apakah versi pustakamu sama dengan yang disebut di laporan, dan apakah pengaturan di laptop sama dengan di server. Percobaan yang gagal karena salah menulis alamat berkas akan terlihat persis seperti aplikasi yang aman.',
          'Simpan lambang uji itu sebagai tes otomatis. Tes yang memastikan “isi berkas server tidak pernah muncul di sertifikat” akan terus bekerja, termasuk pada hari kamu mengganti pustakanya dengan yang lain.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w36-15-celah-tanpa-tanggal-selesai',
    title: 'Tanpa Perawat, Sebuah Celah Tidak Punya Akhir',
    excerpt: 'Celah di pustaka yang dirawat punya siklus yang selesai. Tanpa perawat, pekerjaannya pindah ke pemakai sejak laporan terbit, diketahui ataupun tidak.',
    tags: ['Keamanan', 'Tanggung jawab'],
    lead: 'Kapan sebuah celah berakhir? Bila ada yang menerbitkan perbaikan dan kamu memasangnya. Cabut orang pertama dari kalimat itu, dan perhatikan siapa yang tersisa.',
    sections: [
      { id: 'siklus', title: 'Siklus yang biasanya selesai', body:
        p('Celah keamanan di pustaka yang sehat berjalan melalui beberapa tahap yang bisa ditebak. Seseorang menemukannya, perawat memeriksanya, versi baru terbit, pemakai memperbarui. Setiap tahap punya orang yang mengerjakannya.') +
        fig('Lingkaran yang tertutup', 'Kotak yang disorot adalah satu-satunya yang tidak bisa kamu kerjakan sebagai pemakai biasa.',
          row(node('Ditemukan', 'oleh siapa pun'), arr(), node('Ditambal', 'oleh perawat', true), arr(), node('Dipasang', 'oleh kamu'), arr(), node('Selesai', 'sampai temuan berikutnya')),
          loop('Tanpa perawat, alurnya berhenti di kotak pertama dan laporannya tetap terbuka')) +
        p(`Dari sini prinsipnya terlihat: ${b('keamanan sebuah pustaka ditentukan oleh kemampuannya menutup celah, lebih daripada oleh jumlah celahnya.')} Pustaka tanpa catatan celah sama sekali bisa berarti kodenya bagus. Bisa juga berarti belum ada yang memeriksa.`) },
      { id: 'pindah', title: 'Pekerjaan yang berpindah tanpa surat', body:
        p('Ketika perawatnya tidak ada, tahap menambal tidak lenyap. Ia berpindah kepada semua orang yang memakai pustakanya, masing-masing untuk dirinya sendiri. Perpindahan itu terjadi pada hari laporannya terbit.',
          'Tidak ada pemberitahuan. Kamu tidak menandatangani apa pun, tidak ada tiket yang muncul, dan mungkin kamu sedang cuti. Tetapi sejak hari itu, jawaban atas “siapa yang akan menutup ini?” adalah namamu.',
          'Itulah yang membuatnya berbeda dari utang teknis biasa. Utang teknis umumnya menunggu di tempat sampai kamu menyentuhnya. Celah yang terbuka bisa didatangi orang lain lebih dulu.') +
        p('Beban itu juga digandakan. Kalau seribu aplikasi memakai pustaka yang sama, seribu tim masing-masing harus menemukan, memahami, dan menutup celah yang serupa. Satu perawat dengan satu rilis bisa menggantikan seluruh pekerjaan itu. Dari sini terlihat betapa besar jasa orang yang selama ini hanya kamu kenal sebagai nama akun.') },
      { id: 'jarak', title: 'Tiga jarak waktu yang perlu kamu tahu', body:
        table(['Jarak', 'Dari', 'Sampai', 'Siapa yang bisa memendekkannya'],
          ['Tambal', 'Laporan terbit', 'Perbaikan tersedia', 'Perawat, atau kamu kalau perawatnya tiada'],
          ['Kabar', 'Laporan terbit', 'Kamu mengetahuinya', 'Kamu, lewat peringatan otomatis'],
          ['Pasang', 'Kamu tahu', 'Aplikasimu aman', 'Kamu, lewat rilis yang mudah']) +
        p('Pada pustaka yang ditinggalkan, jarak pertama panjangnya tak terhingga. Dua lainnya masih di tanganmu. Menariknya, jarak ketiga bisa ditempuh tanpa menunggu yang pertama: matikan fitur yang membuka jalan, batasi hak akses prosesnya, atau ganti pustakanya.',
          'Tim yang terbiasa hanya memikirkan “sudah ada versi barunya belum?” akan macet di jarak pertama. Pertanyaan yang lebih berguna: “apa yang bisa kututup hari ini tanpa versi baru?”') },
      { id: 'lain', title: 'Kunci rumah yang pabriknya tutup', body:
        p('Suatu merek gembok ternyata bisa dibuka dengan penjepit kertas, dan videonya beredar. Kalau pabriknya masih ada, mereka menarik produknya dan mengirim pengganti. Kamu menukarkan, selesai.',
          'Kalau pabriknya sudah tutup, gembokmu tidak berubah sedikit pun. Ia masih mengunci, masih bisa dibuka dengan anak kunci, masih terlihat kokoh. Yang berubah adalah apa yang diketahui orang. Tidak ada yang akan mengetuk pintumu untuk mengabarkan. Kamu harus membeli gembok lain, atau memindahkan barang berharga dari ruangan itu.',
          'Gembok yang sama di kandang ayam kosong tidak membuat siapa pun terburu-buru. Nilai yang dijaga ikut menentukan, dan begitu pula dengan data di balik pustakamu.') +
        p('Bayangkan juga tetangga yang belum mendengar kabarnya. Ia merasa seaman kemarin, dan perasaannya tidak salah berdasarkan apa yang ia ketahui. Begitulah keadaan tim yang tidak pernah menengok. Tidak ada kelalaian yang terasa, tidak ada tanda di pintu, hanya sebuah informasi yang belum sampai.') },
      { id: 'retak', title: 'Di mana prinsip ini melemah', body:
        ul(`${b('Celah yang tidak bisa dijangkau.')} Kalau pustakanya hanya berjalan di komputermu saat membangun aplikasi dan tidak pernah menerima masukan dari luar, risikonya jauh lebih kecil. Tetap catat, tanpa membangunkan orang tengah malam.`,
          `${b('Pustaka yang diadopsi.')} Kadang sekelompok pemakai membuat salinan dan merawatnya. Siklusnya tertutup lagi, dengan nama paket yang berbeda. Periksa siapa mereka sebelum pindah.`,
          `${b('Perawat resmi yang lambat.')} Celah bisa terbuka berminggu-minggu di proyek yang aktif. Selama masa itu kamu berada dalam keadaan yang sama, dan penutup sementaramu tetap berguna.`) +
        dots('Seberapa cepat perlu bergerak', 'Gambaran untuk membandingkan, tanpa pengukuran.',
          ['Celah terbuka, menerima berkas dari luar', 5, 'Tutup pintunya hari ini.'],
          ['Celah terbuka, hanya dipakai staf', 3, 'Rencanakan dalam hitungan minggu.'],
          ['Tidak ada celah, perawat tiada', 2, 'Catat dan siapkan jalan keluar.'],
          ['Celah ada, versi baru tersedia', 3, 'Perbarui dan uji.']) },
      { id: 'pegang', title: 'Yang bisa kamu pegang', body:
        p('Untuk setiap pustaka yang menerima masukan dari luar, tentukan sejak sekarang satu tombol yang bisa kamu tekan kalau terjadi sesuatu. Tombol itu bisa berupa pengaturan yang mematikan format tertentu, atau proses terpisah yang boleh dihentikan tanpa menjatuhkan aplikasi.',
          'Dengan tombol itu, kamu tidak perlu menunggu siapa pun untuk memberi celah sebuah tanggal selesai. Kamu yang menuliskan tanggalnya.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w36-16-svg-itu-cuma-gambar',
    title: '“Itu Cuma Gambar”: Salah Paham tentang SVG',
    excerpt: 'Foto dan SVG sama-sama terlihat sebagai gambar, tetapi isinya sangat berbeda. SVG adalah teks yang bisa merujuk berkas lain dan memuat skrip. Begini menanganinya.',
    tags: ['Keamanan', 'Unggahan berkas'],
    lead: 'Formulirnya berjudul “Unggah logo”, tombolnya bergambar bingkai foto, dan hasilnya memang gambar. Semua petunjuk di layar mendorong kesimpulan yang sama, termasuk kesimpulan yang keliru.',
    sections: [
      { id: 'terasa', title: 'Kenapa terasa tidak berbahaya', body:
        p('Kita mengenal gambar lewat hasilnya. Foto kucing dan logo koperasi sama-sama muncul sebagai bentuk dan warna di layar. Tidak ada yang bergerak, tidak ada yang meminta izin. Berkas yang berbahaya dalam bayangan kita berupa program, lampiran surel aneh, atau dokumen dengan makro.',
          'Alat kerja memperkuatnya. Pemilih berkas menaruh SVG di kelompok gambar bersama PNG dan JPG. Aturan unggahan sering ditulis “semua gambar boleh”. Pada tingkat itu, perbedaannya memang tidak terlihat.') },
      { id: 'isi', title: 'Buka dengan penyunting teks', body:
        p('Coba buka sebuah PNG dengan penyunting teks. Kamu melihat karakter acak, karena isinya data titik warna yang dimampatkan. Sekarang buka SVG:') +
        pre(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 40">
  <text x="10" y="25">Koperasi Maju</text>
  <image href="berkas-lain.png" x="70" y="5" width="25"/>
</svg>`) +
        p('Bisa dibaca. SVG adalah dokumen XML yang menjelaskan cara menggambar. Baris kedua menulis teks. Baris ketiga meminta program yang membacanya untuk mengambil berkas lain. Program yang menurut saja akan mengambil apa pun yang ditulis di sana.',
          'Selain rujukan gambar, dokumen SVG boleh memuat skrip, gaya, dan tautan. Karena bentuknya XML, pengurai yang diatur longgar juga bisa mengikuti rujukan yang dideklarasikan di kepala dokumen.') +
        table(['Yang ada di dalam', 'Foto JPG/PNG', 'SVG'],
          ['Titik warna', 'Ya', 'Biasanya tidak'],
          ['Perintah menggambar', 'Tidak', 'Ya'],
          ['Rujukan ke berkas lain', 'Tidak lazim', 'Ya'],
          ['Skrip', 'Tidak', 'Bisa']) },
      { id: 'harga', title: 'Akibatnya di dua tempat', body:
        p(`${b('Di server.')} Sebuah aplikasi kartu pelajar mengubah logo sekolah menjadi PDF. Kalau alat pengubahnya mengikuti rujukan ke berkas lokal, isi berkas server bisa terbawa ke hasil. Kalau ia mengikuti alamat web, server bisa disuruh menghubungi layanan internal yang seharusnya tidak terjangkau dari luar.`,
          `${b('Di peramban.')} Kalau SVG unggahan disajikan dari domain yang sama dengan aplikasimu dan seseorang membukanya langsung sebagai halaman, skrip di dalamnya bisa berjalan dengan kedudukan situsmu. Peramban memang mematikan skrip ketika SVG ditampilkan lewat elemen gambar biasa, tetapi kamu tidak selalu mengendalikan cara orang membuka alamatnya.`) +
        p('Kedua akibat itu punya kesamaan: pengunggahnya tidak perlu menembus apa pun. Ia memakai formulir yang memang kamu sediakan, dengan format yang memang kamu izinkan. Di catatan server, permintaannya tampak seperti unggahan logo biasa. Karena itulah masalah ini lebih mudah dicegah di pintu daripada ditemukan sesudahnya.') },
      { id: 'ganti', title: 'Perlakukan sebagai masukan', body:
        p(`Keyakinan yang lebih cocok: ${b('SVG adalah dokumen dari orang asing yang kebetulan digambar.')} Dari situ, penanganannya mengikuti kebiasaan yang sudah kamu kenal untuk masukan lain.`) +
        stack('Lapisan yang saling menjaga', 'Pakai lebih dari satu. Lapisan paling bawah tetap menolong ketika yang di atasnya terlewat.',
          { name: 'Bersihkan', does: 'Alat yang dirawat membuang skrip dan rujukan luar.', without: 'isi berbahaya ikut tersimpan' },
          { name: 'Ubah ke PNG', does: 'Yang disajikan hanya titik warna.', without: 'dokumen asli sampai ke peramban' },
          { name: 'Matikan rujukan luar', does: 'Pengubah tidak membaca berkas atau alamat lain.', without: 'server menuruti isi dokumen' },
          { name: 'Proses terpisah', does: 'Berjalan tanpa rahasia dan tanpa akses jaringan.', without: 'satu kesalahan membuka semuanya' }) +
        p('Hati-hati dengan urutannya. Mengubah SVG menjadi PNG berarti ada program yang membaca SVG itu. Kalau program tersebut yang ceroboh, langkah pengubahan justru tempat celahnya bekerja. Karena itu dua lapisan terbawah tetap diperlukan.',
          'Jangan menulis pembersih sendiri dengan mencari dan menghapus kata tertentu. Cara menulis rujukan dalam XML sangat beragam, dan orang yang berniat buruk punya lebih banyak waktu untuk mencari bentuk yang kamu lewatkan.') +
        p('Untuk aplikasi kartu pelajar, susunan yang wajar kira-kira begini. Server menerima logo, alat pembersih yang dirawat membuang bagian yang tidak perlu, lalu proses terpisah tanpa akses jaringan mengubahnya menjadi PNG. Hanya PNG itu yang disimpan dan ditampilkan. Sekolah tetap boleh mengirim SVG, dan dokumen aslinya tidak pernah sampai ke peramban orang lain.') },
      { id: 'paling-mudah', title: 'Pilihan yang paling mudah', body:
        p('Tanyakan dulu apakah kamu membutuhkan SVG dari pengguna. Untuk foto profil atau logo kecil, PNG berukuran cukup besar sudah memadai. Menghapus satu format dari daftar adalah pertahanan yang tidak perlu dirawat.') +
        ul('Tulis daftar format yang boleh, jangan daftar yang dilarang.',
          'Periksa isi berkas di server, jangan percaya pada akhiran namanya.',
          'Sajikan unggahan dari domain terpisah bila memungkinkan.') },
      { id: 'benar', title: 'Kapan “cuma gambar” itu benar', body:
        p('SVG yang dibuat desainermu sendiri, disimpan bersama kode, dan ditinjau seperti berkas lain memang cuma gambar. Ikon di menu aplikasi tidak perlu dicurigai. Sumbernya kamu kenal, dan perubahannya tercatat.',
          'Foto biasa jauh lebih sederhana, walau tetap tidak kebal. Pustaka pengurai foto juga pernah punya celah, sehingga memilih yang dirawat dan memperbaruinya tetap berlaku. Perbedaannya ada pada tingkat: foto berisi data untuk ditampilkan, sedangkan SVG berisi permintaan yang menunggu dituruti.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w36-17-urutan-menutup-celah',
    title: 'Lima Langkah saat Celahnya Ada di Pustaka Mati',
    excerpt: 'Uji dengan data palsu, tutup pintunya, periksa catatan, beri tahu penanggung jawab, lalu ganti dengan tenang. Dikerjakan pada satu contoh sampai selesai.',
    tags: ['Keamanan', 'Checklist'],
    lead: 'Urutan ini disusun untuk satu keadaan khusus: celahnya nyata, pustakanya tidak akan diperbarui, dan penggantinya belum ada. Kamu tetap bisa membuat aplikasinya aman sebelum makan malam.',
    sections: [
      { id: 'contoh', title: 'Contoh yang kita pakai', body:
        p('Sebuah aplikasi lowongan kerja menerima lamaran dalam bentuk berkas arsip ZIP. Pustaka pembuka arsipnya sudah tidak dirawat. Laporan di halamannya menyebut bahwa nama berkas di dalam arsip bisa ditulis sedemikian rupa sehingga hasil ekstraknya mendarat di luar folder tujuan, bahkan menimpa berkas milik aplikasi.',
          'Celah jenis ini sudah lama dikenal, dan pustaka yang dirawat umumnya sudah menolaknya. Yang ini belum, dan tidak akan.') },
      { id: 'satu', title: 'Langkah 1: uji di komputer sendiri', body:
        p('Buat lingkungan yang mirip, tanpa data asli. Siapkan folder tujuan, satu berkas pura-pura di luarnya berisi tulisan “asli”, lalu arsip uji yang mencoba menimpanya. Jalankan proses ekstrak dan lihat apakah tulisannya berubah.',
          'Jangan memakai server sungguhan, juga server uji yang dipakai bersama tanpa memberi tahu pemiliknya. Percobaan yang berhasil di sana bisa merusak sesuatu, dan jejaknya sulit dibedakan dari serangan betulan.',
          `Hasil yang kamu catat cukup tiga: versi pustaka, berkas ujinya, dan jawaban ya atau tidak. Di contoh kita jawabannya ${b('ya, berkas di luar folder tertimpa')}.`) },
      { id: 'dua', title: 'Langkah 2: tutup pintunya', body:
        p('Cari penutup yang bisa dipasang dalam hitungan jam. Biasanya ada beberapa, dengan harga yang berbeda:') +
        table(['Penutup', 'Harga bagi pengguna', 'Kecepatan'],
          ['Tolak ZIP, terima PDF saja', 'Pelamar menggabungkan berkasnya', 'Paling cepat'],
          ['Periksa semua nama berkas sebelum ekstrak', 'Tidak terasa', 'Perlu tes yang teliti'],
          ['Ekstrak di wadah terpisah yang dibuang', 'Tidak terasa', 'Lebih lama disiapkan'],
          ['Matikan seluruh unggahan', 'Pelamar tidak bisa melamar', 'Cepat, sangat mahal']) +
        p('Tim memilih baris pertama untuk hari itu. Penolakannya dipasang di server, layarnya diberi penjelasan, dan pelamar tetap bisa mengirim lamaran. Baris kedua menggoda karena tidak terasa, tetapi memeriksa nama berkas dengan benar punya banyak jebakan. Sebaiknya jangan ditulis tergesa-gesa.') +
        p('Beri tahu juga orang yang menjawab pertanyaan pengguna. Pada aplikasi lowongan, itu tim dukungan pelamar. Kirimkan satu kalimat yang boleh mereka pakai: “Untuk sementara lamaran diterima dalam bentuk satu berkas PDF.” Mereka tidak perlu menyebut alasan keamanannya, dan pelamar tidak perlu menebak kenapa berkasnya ditolak.') },
      { id: 'tiga', title: 'Langkah 3 dan 4: periksa jejak, beri tahu orangnya', body:
        p('Setelah pintunya tertutup, kabari penanggung jawab, lalu bersama-sama mencari tanda bahwa celah itu pernah dipakai. Kalau tim punya orang keamanan, ia bisa dikabari lebih awal lagi. Yang tidak boleh terjadi hanyalah pintu dibiarkan terbuka sambil menunggu balasan.') +
        ul('Arsip yang masih tersimpan: apakah ada nama berkas yang memuat titik ganda atau diawali garis miring?',
          'Berkas aplikasi: apakah ada yang tanggal ubahnya tidak cocok dengan jadwal rilis?',
          'Catatan server: apakah ada galat ekstrak yang berulang dari satu akun?') +
        quote('“Celah pada pembuka arsip lamaran. Terbukti di laptop dengan data palsu. ZIP ditolak sejak pukul 15.40, PDF tetap diterima. Arsip 90 hari terakhir sedang diperiksa, hasilnya sebelum pukul 18.00. Mohon tidak diteruskan ke grup umum dulu.”') +
        p('Pesan itu memisahkan yang sudah terbukti, yang sudah dilakukan, dan yang belum diketahui. Penanggung jawab bisa mengambil keputusan dari sana tanpa menebak seberapa besar masalahnya.') +
        p('Perhatikan batas dari pencarian ini. Kalau arsip lama sudah dihapus atau catatannya hanya disimpan dua minggu, katakan terus terang bahwa sebelum tanggal itu kalian tidak tahu. “Tidak ditemukan tanda selama 90 hari terakhir” adalah pernyataan yang jujur. “Tidak pernah dipakai” tidak bisa dibuktikan oleh data yang ada.') },
      { id: 'lima', title: 'Langkah 5: ganti dengan tenang', body:
        p('Dengan ZIP ditolak, tekanannya turun. Sekarang barulah pertanyaan besar layak dibahas: pustaka pengganti mana, siapa yang mengerjakan, dan apakah ZIP memang masih diperlukan. Pada contoh ini, ternyata hampir semua pelamar tidak keberatan mengirim satu PDF. Fiturnya tidak pernah dikembalikan, dan pustakanya dicabut.') +
        story('Satu sore, satu minggu', 'Waktu contoh. Bagian mendesaknya selesai pada hari pertama.',
          { at: '14.10', title: 'Uji dengan arsip palsu', text: 'Berkas di luar folder tertimpa.', mood: 'down' },
          { at: '15.40', title: 'ZIP ditolak di server', text: 'Lamaran PDF tetap berjalan.', tag: 'pintu tertutup', mood: 'up' },
          { at: '17.45', title: 'Jejak diperiksa', text: 'Tidak ada arsip janggal dalam 90 hari.', mood: 'up' },
          { at: 'Hari 2', title: 'Pilihan dibahas', text: 'Data pemakaian ZIP dilihat bersama.' },
          { at: 'Hari 6', title: 'Pustaka dicabut', text: 'Tes arsip palsu disimpan untuk berjaga-jaga.', mood: 'up' }) },
      { id: 'daftar', title: 'Daftar untuk ditempel', body:
        checks('Saat celah ada di pustaka yang tidak dirawat',
          'Diuji di komputer sendiri dengan data palsu.',
          'Versi pustaka dan berkas uji disimpan.',
          'Jalan menuju celah ditutup di server.',
          'Pengguna mendapat penjelasan dan jalan lain.',
          'Penanggung jawab tahu, lewat jalur tertutup.',
          'Catatan diperiksa, dan batas pencariannya ditulis.',
          'Rahasia diganti kalau ada tanda pernah terbaca.',
          'Penggantian pustaka punya nama dan tanggal.') +
        p('Kalau celahnya ternyata sedang dipakai orang saat itu juga, urutannya berubah. Tutup dan kabari dulu, uji belakangan. Kalau timmu punya prosedur insiden, ikuti prosedur itu dan pakai daftar ini hanya sebagai pengingat.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w36-18-dari-mana-kabar-celah-datang',
    title: 'Dari Mana Kabar tentang Celah Sampai Kepadamu?',
    excerpt: 'Peringatan otomatis, berita, atau kebetulan di malam hari. Telusuri jalur kabar celah di timmu dan temukan titik tempat ia biasanya berhenti.',
    tags: ['Refleksi', 'Keamanan'],
    lead: 'Coba ingat terakhir kali kamu mendengar bahwa pustaka yang kamu pakai punya celah. Siapa yang memberi tahu? Kalau jawabannya “kebetulan baca”, kamu sedang mengandalkan keberuntungan yang kebetulan bekerja.',
    sections: [
      { id: 'jejak', title: 'Lacak satu kabar terakhir', body:
        p('Pilih satu kejadian. Kalau tidak ada, itu juga jawaban, dan kita akan membahasnya. Tulis urutannya: kapan laporannya terbit, kapan kamu tahu, lewat apa, dan kapan aplikasimu aman.',
          'Jangan khawatir kalau tanggalnya hanya kira-kira. Yang kamu cari adalah jarak terpanjang di antara titik-titik itu, karena di sanalah perbaikan paling terasa.') +
        p('Contoh catatannya bisa sesederhana ini: laporan terbit 3 Mei, robot memberi tahu 4 Mei, dibaca 20 Mei, dirilis 21 Mei. Dari empat tanggal itu langsung terlihat bahwa memperbaikinya hanya butuh sehari. Enam belas hari hilang di kotak masuk. Memasang pemindai yang lebih canggih tidak akan memendekkan jarak itu.') },
      { id: 'jalur', title: 'Kenali jalurnya', body:
        table(['Jalur', 'Kelebihan', 'Yang sering lolos'],
          ['Peringatan otomatis', 'Tidak bergantung pada ingatan orang', 'Celah yang belum masuk basis data resmi'],
          ['Buletin atau berita', 'Menjelaskan akibatnya', 'Pustaka kecil yang tidak menarik wartawan'],
          ['Rekan yang rajin membaca', 'Memahami aplikasimu', 'Hari ketika ia cuti'],
          ['Laporan dari luar', 'Kadang disertai bukti', 'Tim tanpa alamat untuk menerimanya'],
          ['Kebetulan', 'Tidak ada biaya', 'Hampir semuanya']) +
        p('Kebanyakan tim mengandalkan satu jalur dan menganggapnya cukup. Perhatikan kolom terakhir: setiap jalur punya titik buta, dan pustaka yang ditinggalkan berada di titik buta beberapa jalur sekaligus. Celahnya mungkin hanya berupa obrolan di halaman proyek, tanpa pernah didaftarkan secara resmi oleh siapa pun.') },
      { id: 'tanya', title: 'Lima pertanyaan', body:
        ol(`${b('Kalau peringatan muncul hari ini, siapa yang melihatnya?')} “Masuk ke surel tim” dan “dilihat seseorang” adalah dua hal berbeda.`,
          `${b('Berapa banyak peringatan yang saat ini terbuka?')} Kalau jumlahnya puluhan dan dibiarkan, yang penting akan tenggelam bersama yang tidak.`,
          `${b('Bagaimana kamu tahu soal pustaka yang tidak punya perawat?')} Alat pemindai umumnya diam sampai ada celah yang diumumkan.`,
          `${b('Apakah pustaka milik pustaka ikut terpantau?')} Sebagian besar isi foldermu mungkin tidak pernah kamu pilih langsung.`,
          `${b('Kalau orang luar menemukan celah di aplikasimu, ke mana ia melapor?')} Coba cari alamatnya sebagai orang asing. Beri waktu dua menit.`) },
      { id: 'arti', title: 'Yang terungkap dari jawabannya', body:
        ul(`${b('Tidak ada nama di nomor satu.')} Kabarnya sampai ke gedung dan berhenti di lobi. Tunjuk satu orang per bulan secara bergiliran.`,
          `${b('Nomor dua besar sekali.')} Tim sudah belajar mengabaikan. Pilah sekali sampai bersih, lalu matikan jenis yang tidak pernah kamu tindak lanjuti.`,
          `${b('Nomor tiga kosong.')} Kamu butuh menengok sendiri beberapa kali setahun. Tidak ada alat yang sepenuhnya menggantikannya.`,
          `${b('Nomor lima tidak ditemukan.')} Orang baik yang menemukan celahmu akan menyerah, atau menulisnya di media sosial.`) +
        chat('Kabar yang berhenti di lobi', 'Semua orang di sini berniat baik. Tidak ada yang memegang tugasnya.',
          { who: 'Robot', text: 'Peringatan: pustaka pembaca berkas punya celah tingkat tinggi.' },
          { who: 'Rekan A', text: 'Kayaknya sudah ada yang pegang.' },
          { who: 'Rekan B', text: 'Kukira itu punyamu.' }) +
        p('Pilih orang bergiliran itu dengan tugas yang ringan dan jelas: membaca, memilah, lalu meneruskan. Ia tidak wajib memperbaiki semuanya sendiri. Kalau tugasnya terasa seperti hukuman, dalam tiga bulan gilirannya akan menjadi nama kosong di kalender.') },
      { id: 'tidak-pernah', title: 'Kalau kamu tidak pernah mendengar apa pun', body:
        p('Ada dua kemungkinan. Aplikasimu sangat sederhana dan pustakanya sedikit, sehingga memang jarang ada kabar. Atau kabarnya ada, dan tidak ada jalur yang membawanya kepadamu.',
          `Membedakannya mudah. Jalankan pemindai bawaan ekosistemmu sekali, misalnya ${c('npm audit')} untuk proyek npm. Kalau hasilnya penuh, kamu tahu selama ini jalurnya yang kosong. Kalau hasilnya bersih, kamu mendapat ketenangan yang berdasar, setidaknya untuk celah yang sudah diumumkan.`,
          'Bacalah hasilnya dengan kepala dingin. Tidak semua temuan menyentuh aplikasimu. Sebagian ada di alat yang hanya dipakai saat membangun aplikasi. Untuk masing-masing, tanyakan apakah ada jalan dari pengguna menuju bagian yang bermasalah.') },
      { id: 'langkah', title: 'Satu langkah pekan ini', body:
        iceberg('Kabar yang kamu dengar', 'Pilih satu bagian bawah untuk dibuatkan jalurnya.', 'Celah besar yang masuk berita',
          'Celah di pustaka kecil yang kamu pakai', 'Pustaka tanpa perawat yang belum bermasalah', 'Laporan terbuka yang belum didaftarkan', 'Temuan orang luar yang tidak punya alamat') +
        p('Pilih yang paling dekat dengan jawabanmu tadi. Aktifkan peringatan otomatis di repositori kalau belum ada. Atau tulis satu nama sebagai penerima untuk bulan ini. Atau buat satu alamat surel keamanan dan pasang di situsmu.',
          'Satu jalur yang benar-benar dibaca seseorang lebih berharga daripada lima yang semuanya bermuara ke folder tak terbuka. Setelah satu jalan beres, ulangi pertanyaan pertama bulan depan dan lihat apakah jawabannya sudah punya nama.',
          'Kalau kamu membagikan pengalaman tentang ini kepada orang lain, ceritakan jalurnya dan simpan rinciannya. Celah yang masih terbuka di tempat orang lain lebih aman dibicarakan setelah ditutup.') },
    ],
  },
];
