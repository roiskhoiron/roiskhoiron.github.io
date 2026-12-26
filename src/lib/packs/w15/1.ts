import { p, ul, ol, b, c, quote, table, checks, story, chat, iceberg, anatomy, quad, halve, vs } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w15-01-satu-kata-dari-kasir',
    title: '“Error.” Satu Kata, dan Kamu Harus Mulai dari Mana?',
    excerpt: 'Laporan satu kata terasa kosong, padahal ia menandai kejadian nyata. Pahami apa yang hilang, apa yang masih ada, dan bagaimana mempersempitnya.',
    tags: ['Laporan bug', 'Komunikasi'],
    lead: 'Grup kasir berbunyi di jam paling ramai. Isinya satu kata, tanpa tanda tanya, tanpa gambar, dan pengirimnya sudah menghilang ke balik antrean.',
    sections: [
      { id: 'kata', title: 'Satu kata dengan banyak arti', body:
        p('Kamu mengurus aplikasi kasir untuk beberapa cabang toko roti. Dari aplikasi itu orang mencatat pesanan kue ulang tahun, menerima pembayaran, mencetak struk, dan menutup kas pada malam hari. Lalu masuk pesan dari salah satu cabang: “Error.”',
          'Kata itu bisa menempel pada pekerjaan mana pun. Mungkin pembayarannya ditolak. Mungkin pesanan kue tidak tersimpan. Mungkin juga kertas struk habis dan printer berkedip merah. Di mulut orang yang sedang bekerja, “error” berarti ' + b('sesuatu tidak berjalan seperti yang kuharapkan') + ', dan cakupannya jauh lebih luas daripada arti yang dipakai programmer.',
          'Jadi sebelum kesal, akui dulu bahwa kata itu tidak salah. Ia hanya terlalu lebar untuk langsung dikerjakan.') },
      { id: 'terlihat', title: 'Apa yang tertinggal di balik kata itu', body:
        p('Pengirimnya sebenarnya menyaksikan sebuah kejadian utuh. Ada pembeli di depannya, ada tombol yang ia sentuh, ada sesuatu yang muncul di layar. Dari semua itu, hanya ringkasan paling ringkas yang sampai kepadamu.') +
        iceberg('Pesan dan kejadiannya', 'Semua yang di bawah masih diingat pelapor. Hanya belum ikut terkirim.', '“Error.”',
          'Pekerjaan yang sedang ia lakukan', 'Tombol terakhir yang ia sentuh', 'Tulisan yang muncul di layar', 'Jam kejadiannya', 'Hal yang berbeda dari kemarin') +
        p('Perbedaan ini penting. Informasi yang hilang di perjalanan masih bisa diambil. Kamu tidak sedang berhadapan dengan orang yang tidak tahu apa-apa, hanya dengan pesan yang belum selesai.') },
      { id: 'log', title: 'Kenapa langsung membuka server sering buntu', body:
        p('Refleks banyak programmer adalah membuka catatan error di server. Itu langkah yang wajar, dan kadang berhasil. Namun pada pagi yang sibuk, catatan itu berisi puluhan baris dari semua cabang: koneksi yang putus sebentar, sesi yang kedaluwarsa, permintaan yang dikirim dua kali.',
          'Tanpa titik awal, setiap baris tampak sama mencurigakannya. Bahayanya, kamu akan tertarik pada baris yang paling heboh, lalu menghabiskan sejam memperbaiki masalah yang tidak dialami siapa pun pagi itu.',
          'Ada kemungkinan yang lebih buruk: kejadiannya tidak tercatat sama sekali. Aplikasi yang gagal sebelum sempat menghubungi server, atau printer yang macet, tidak meninggalkan jejak di sana.') },
      { id: 'sempit', title: 'Persempit dengan keterangan yang murah', body:
        p('Yang kamu cari pada tahap ini adalah arah. Penyebab menyusul. Dua atau tiga keterangan kecil sudah cukup untuk membuang sebagian besar kemungkinan.') +
        halve('Dari puluhan baris ke beberapa', 'Angka contoh. Setiap keterangan membuang baris yang tidak mungkin berkaitan.',
          [64, 'Semua baris sejak toko buka'], [18, 'Hanya cabang pengirim'], [6, 'Sekitar sepuluh menit sebelum pesannya'], [2, 'Hanya yang terkait pembayaran']) +
        p('Perhatikan bahwa dua penyempitan pertama gratis. Kamu sudah tahu siapa pengirimnya dan pukul berapa pesannya datang. Hanya yang ketiga yang perlu ditanyakan, dan pertanyaannya bisa sependek “tadi sedang terima bayaran atau catat pesanan?”') },
      { id: 'jeda', title: 'Ketika tidak ada balasan', body:
        p('Sepuluh menit berlalu dan pertanyaanmu masih bercentang satu. Mudah sekali menafsirkannya sebagai tidak peduli. Kemungkinan yang lebih masuk akal: tangannya sedang membungkus roti.',
          'Sambil menunggu, ada pekerjaan yang tidak bergantung pada jawabannya:') +
        ol('Periksa apakah cabang lain mengalami hal serupa. Kalau ya, ini gangguan bersama dan pemulihan didahulukan.',
          'Lihat apakah transaksi dari cabang itu masih masuk. Kalau masih, tokonya tetap bisa berjualan.',
          'Lihat apa yang terakhir berubah: rilis semalam, pengaturan harga, atau perangkat baru.',
          'Tentukan kapan kamu akan menelepon, misalnya setelah jam ramai lewat.') +
        p('Hati-hati dengan balasan “di sini aman” dari cabang lain. Itu informasi yang berguna, tetapi tidak membatalkan laporan pertama. Masalah yang hanya muncul di satu tempat tetap masalah bagi orang di tempat itu.') },
      { id: 'asal', title: 'Kenapa pesannya berhenti di satu kata', body:
        p('Kasir itu menimbang dengan cepat. Mengetik penjelasan butuh satu menit, sedangkan pembeli di depannya sudah membuka dompet. Satu kata adalah titik tengah antara diam dan meninggalkan pekerjaannya.',
          'Ada juga alasan kedua: ia tidak tahu seberapa banyak yang kamu butuhkan. Dari tempatnya berdiri, kantormu tampak seperti ruang kendali yang bisa melihat semua layar. Wajar kalau ia mengira satu kata sudah cukup untuk membuatmu menoleh ke layar yang tepat.') },
      { id: 'sikap', title: 'Perlakukan sebagai ketukan pintu', body:
        p('Laporan satu kata paling enak dibaca sebagai ketukan pintu. Orang mengetuk untuk memberi tahu bahwa ia ada di sana dan butuh sesuatu. Kamu tidak marah karena ketukannya kurang rinci. Kamu membuka pintu, lalu bertanya.',
          'Sikap ini juga punya batas. Kalau orang yang sama selalu mengirim satu kata walaupun sedang longgar, dan kamu harus menelepon setiap kali, bicarakan caranya baik-baik. Tunjukkan satu contoh laporan yang cukup untukmu, yang panjangnya hanya satu baris.',
          'Untuk ketukan pertama, tugasmu sederhana: pastikan orangnya tahu ia terdengar, cegah kerugian yang sedang berjalan, dan cari satu keterangan yang memberi arah. Selebihnya bisa diurus setelah antrean di depannya habis.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w15-02-sepuluh-menit-tanpa-kalimat-kedua',
    title: 'Sepuluh Menit Menunggu Kalimat Kedua yang Tidak Datang',
    excerpt: '“Gak bisa,” tulis petugas klinik, lalu hilang. Ini cara membaca diamnya, mengenali tanda gawat, dan memakai sepuluh menit pertama dengan berguna.',
    tags: ['Laporan bug', 'Kebiasaan kerja'],
    lead: 'Tulisan “sedang mengetik” muncul, hilang, muncul lagi, lalu lenyap. Kamu menatap layar seperti menunggu lift yang tidak kunjung turun.',
    sections: [
      { id: 'momen', title: 'Percakapan yang macet di awal', body:
        p('Pukul delapan lewat sedikit, petugas pendaftaran sebuah klinik mengirim pesan. Kamu membalas dalam hitungan detik, dan justru di situlah percakapannya berhenti.') +
        chat('Tiga pesan, belum ada petunjuk', 'Pertanyaan yang wajar, tetapi terlalu lebar untuk dijawab sambil melayani pasien.',
          { who: 'Pendaftaran', text: 'Gak bisa' },
          { who: 'Kamu', text: 'Gak bisa gimana? Error di bagian mana?', me: true },
          { who: 'Kamu', text: 'Halo?', me: true }) +
        p('Pesan ketigamu tidak menambah informasi apa pun. Ia hanya memindahkan kegelisahanmu ke layar orang lain. Di sana ada pasien demam, kartu berobat yang tertinggal, dan telepon yang berdering.') },
      { id: 'terjadi', title: 'Apa arti diamnya', body:
        p('Diam punya beberapa kemungkinan, dan masing-masing meminta tindakan yang berbeda. Kamu belum tahu yang mana, jadi jangan mengunci satu tafsiran.') +
        table(['Kemungkinan', 'Tanda yang bisa dicek'],
          ['Ia sedang melayani orang', 'Pesan belum dibaca, jamnya ramai'],
          ['Ia tidak tahu harus menjawab apa', 'Pesan dibaca, “mengetik” muncul lalu hilang'],
          ['Masalahnya sudah lewat', 'Data baru dari klinik itu masuk lagi'],
          ['Ia pindah ke cara manual', 'Data berhenti masuk, tetapi tidak ada keluhan lanjutan']) +
        p('Baris terakhir yang paling mudah terlewat. Dari tempatmu semuanya terlihat tenang, sedangkan di klinik nama pasien sedang ditulis di kertas dan harus disalin ulang nanti sore.') },
      { id: 'dini', title: 'Tanda bahwa ini gawat', body:
        p('Kebanyakan laporan pendek bisa ditangani dengan tenang. Sebagian perlu kamu perlakukan sebagai keadaan darurat, sependek apa pun kalimatnya:') +
        ul('Dua orang dari tempat berbeda menulis hal serupa dalam waktu berdekatan.',
          'Angka yang biasanya bergerak mendadak datar, misalnya tidak ada pendaftaran baru sejak pukul delapan.',
          'Laporan datang tepat setelah kamu atau rekanmu merilis sesuatu.',
          'Pelapor memakai telepon, padahal biasanya cukup lewat pesan.') +
        p('Kalau salah satunya muncul, berhenti menunggu jawaban. Batalkan rilis yang mencurigakan bila memang mudah dibatalkan, atau hubungi nomor lain di klinik itu.') },
      { id: 'sepuluh', title: 'Mengisi sepuluh menit pertama', body:
        story('Dari pesan sampai arah', 'Waktunya contoh. Yang dijaga adalah urutan: dampak dulu, rincian kemudian.',
          { at: 'Menit 0', title: 'Catat jamnya', text: 'Jam pesan masuk adalah petunjuk yang tidak akan kamu ingat nanti siang.' },
          { at: 'Menit 1', title: 'Ganti pertanyaannya', text: '“Tadi sedang daftar pasien baru, cari pasien lama, atau cetak antrean?”', tag: 'jawab satu kata' },
          { at: 'Menit 2–4', title: 'Ukur dampaknya', text: 'Lihat apakah data dari klinik itu masih masuk, dan apakah tempat lain sehat.' },
          { at: 'Menit 4–8', title: 'Coba jalurnya sendiri', text: 'Pakai akun uji dengan peran yang sama. Ikuti pekerjaan yang paling umum di jam itu.' },
          { at: 'Menit 8–10', title: 'Tentukan langkah berikutnya', text: 'Telepon sekarang bila berdampak, atau tulis jam kamu akan menelepon.', mood: 'up' }) +
        p('Mencoba sendiri dengan akun berperan sama sering memberi hasil yang mengejutkan. Akun admin milikmu mungkin melihat menu dan izin yang tidak dimiliki petugas pendaftaran, sehingga “di tempatku bisa” tidak membuktikan apa-apa.') },
      { id: 'temuan', title: 'Kalau kamu sudah menemukan sesuatu', body:
        p('Di menit keenam kamu mungkin melihat hal yang mencurigakan, misalnya pencarian pasien lama berjalan sangat lambat. Tahan dulu keinginan untuk langsung memperbaikinya. Kamu baru menemukan ' + b('sebuah') + ' masalah, dan belum tentu masalah milik petugas itu.',
          'Tulis temuan itu dalam satu baris beserta jamnya. Lalu jadikan bahan bertanya: “Apakah pencarian nama pasiennya lama sekali?” Kalau jawabannya ya, kamu menghemat banyak waktu. Kalau tidak, kamu punya dua masalah yang terpisah, dan keduanya tercatat.',
          'Bila gangguannya dirasakan banyak orang, beri tahu satu rekan sejak awal. Yang satu mencari, yang lain menjawab pesan. Melakukan keduanya sendirian membuat penyelidikan terputus setiap kali ponselmu bergetar.') },
      { id: 'telepon', title: 'Kalau harus menelepon di tengah kesibukan', body:
        p('Buat teleponnya sangat pendek. Sebut nama, lalu langsung tanyakan satu hal yang menentukan: apakah pekerjaannya berhenti total atau masih bisa jalan.') +
        quote('“Saya dari tim aplikasi, sebentar saja. Pasien masih bisa didaftarkan atau berhenti sama sekali? Baik. Tulis di kertas dulu, nanti pukul sebelas saya telepon lagi.”') +
        p('Tiga kalimat itu memberi izin untuk bekerja dengan cara lain dan menutup percakapan. Petugasnya bisa kembali ke pasien tanpa merasa meninggalkanmu.') },
      { id: 'tutup', title: 'Yang sebaiknya tidak kamu lakukan', body:
        p('Jangan mengirim tanda tanya berturut-turut. Jangan menulis “tolong yang jelas kalau lapor” di grup yang dibaca semua orang. Jangan pula menyimpulkan masalahnya selesai hanya karena tidak ada kabar.',
          'Kalau sampai siang tetap tidak ada balasan, tutup lingkarannya dari sisimu: “Dari sini terlihat normal lagi sejak pukul 08.40. Di sana bagaimana?” Pertanyaan yang membawa dugaan jauh lebih mudah dibalas. Cukup satu kata, dan kali ini satu kata itu berguna.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w15-03-catatan-server-butuh-saksi',
    title: 'Catatan Server Tahu Banyak, tetapi Tetap Butuh Saksi',
    excerpt: 'Log mencatat permintaan dan kegagalan, tanpa tahu siapa yang sedang kerepotan. Jam dan kegiatan dari pelapor membuatnya bisa dibaca dengan benar.',
    tags: ['Debugging', 'Logging'],
    lead: 'Server mencatat ribuan kejadian dengan sabar sampai hitungan milidetik. Satu hal tidak pernah ia tulis: mana di antaranya yang membuat seseorang menghela napas.',
    sections: [
      { id: 'prinsip', title: 'Dua sumber yang saling melengkapi', body:
        p('Sebuah layanan tiket bus mencatat setiap permintaan yang masuk. Baris catatannya kira-kira begini: ' + c('09:14:07 POST /bookings 409') + '. Dari sana kamu tahu waktunya, alamat yang dipanggil, dan bahwa server menolak karena ada bentrokan data.',
          'Baris itu tidak menceritakan bahwa calon penumpangnya sedang berdiri di terminal, sudah memilih kursi dua kali, dan busnya berangkat lima belas menit lagi. Untuk mengetahuinya kamu perlu manusia.',
          'Prinsipnya: ' + b('catatan memberi ketelitian, saksi memberi arti') + '. Yang satu tanpa yang lain mudah menyesatkan.') },
      { id: 'tidaktahu', title: 'Apa yang dilihat masing-masing', body:
        vs('Kejadian yang sama, dua sudut', 'Catatan server', 'Orang di depan layar',
          ['Pukul 09:14:07', '“Sekitar jam sembilan lewat”'],
          ['Menolak pemesanan kursi', '“Kursinya masih kelihatan kosong”'],
          ['Satu permintaan gagal', '“Sudah kucoba tiga kali”'],
          ['Tidak ada baris sama sekali', '“Tombolnya kupencet, diam saja”']) +
        p('Baris ketiga dan keempat layak direnungkan. Orang berkata mencoba tiga kali, sementara server hanya melihat satu permintaan. Selisih itu adalah petunjuk: dua percobaan lain mungkin gagal di perangkat, sebelum sampai ke jaringan. Tanpa cerita saksi, kamu tidak akan tahu ada yang hilang.') },
      { id: 'dua', title: 'Dua keterangan yang paling berharga', body:
        p('Kamu tidak perlu mewawancarai panjang untuk membuat catatan bisa dibaca. Dua keterangan memberi penyempitan terbesar: kira-kira pukul berapa, dan sedang mengerjakan apa.',
          'Jam bekerja karena catatan tersusun menurut waktu. Kegiatan bekerja karena setiap pekerjaan memanggil bagian sistem yang berbeda. Memesan kursi, membayar, dan membatalkan meninggalkan jejak di alamat yang berlainan. Saat keduanya digabung, kamu tidak lagi menggulir. Kamu mencari.',
          'Beri kelonggaran pada jamnya. Ingatan orang tentang waktu biasanya bulat: “jam sembilan” bisa berarti 08.50 sampai 09.20. Cari dalam jendela yang longgar, lalu persempit dengan kegiatan.') +
        table(['Yang dikatakan', 'Yang bisa kamu saring'],
          ['“Tadi pagi, pas buka”', 'Rentang jam buka, akun atau cabangnya'],
          ['“Waktu mau bayar”', 'Permintaan ke layanan pembayaran'],
          ['“Habis ganti HP”', 'Perangkat baru, sesi masuk yang baru']) },
      { id: 'gabung', title: 'Contoh mempertemukan keduanya', body:
        p('Seorang calon penumpang berkata, “Tadi pagi sekitar jam sembilan, waktu pilih kursi, kursinya tidak mau.” Kamu membuka catatan pukul 08.50 sampai 09.20 dan menyaring hanya permintaan pemesanan kursi. Tersisa beberapa baris, dan dua di antaranya ditolak untuk kursi 7A.',
          'Baris pertama berasal dari orang lain yang berhasil lebih dulu. Baris kedua milik pelapormu, terpaut beberapa detik. Sekarang ceritanya utuh: kursi itu baru saja terjual, sementara denah di layarnya belum diperbarui.',
          'Catatan saja hanya akan menunjukkan penolakan yang sah. Cerita saja hanya akan terdengar seperti tombol rusak. Setelah digabung, kamu tahu bagian yang perlu diperbaiki adalah denahnya.') },
      { id: 'parkir', title: 'Prinsip yang sama di ruang satpam', body:
        p('Kamera gedung merekam sepanjang hari. Ketika seseorang kehilangan helm, petugas keamanan tidak memutar rekaman dari tengah malam. Ia bertanya: parkir pukul berapa, di lantai mana, helmnya warna apa.',
          'Rekamannya lengkap sejak awal. Yang membuatnya berguna adalah tiga jawaban itu. Orang yang kehilangan juga tidak perlu paham cara kerja kamera. Ia cukup menceritakan harinya.') },
      { id: 'batas', title: 'Di mana prinsip ini melemah', body:
        p('Ada keadaan ketika catatan sudah cukup tanpa saksi. Kalau satu jenis kegagalan melonjak untuk semua orang dalam satu menit, kamu tidak butuh keterangan siapa pun untuk mulai memulihkan.',
          'Sebaliknya, saksi juga bisa keliru. Orang dapat tertukar antara hari ini dan kemarin, atau menggabungkan dua kejadian menjadi satu cerita. Kalau ceritanya tidak cocok dengan catatan, jangan buru-buru memilih pemenang. Periksa dulu apakah jam di perangkatnya benar, apakah zona waktu catatanmu sama, dan apakah ia memakai akun orang lain. Catatan server sering disimpan dalam UTC, tujuh jam di belakang WIB.') },
      { id: 'pakai', title: 'Membuat catatan lebih mudah dipertemukan', body:
        p('Kamu bisa memperpendek jarak antara keduanya dari sisi sistem:') +
        ul('Sertakan pengenal cabang atau akun pada setiap baris, tanpa menulis kata sandi atau data pribadi yang tidak diperlukan.',
          'Beri setiap permintaan sebuah kode unik, lalu tampilkan kode pendeknya di layar saat gagal.',
          'Catat juga kegagalan yang terjadi di perangkat, dan kirimkan saat koneksi kembali.') +
        p('Kode pendek itu berguna karena bisa dibacakan lewat telepon. Tetap saja, jangan jadikan kode sebagai syarat melapor. Kalau orang hanya ingat “tadi pagi, waktu mau bayar”, kamu sudah punya cukup bekal untuk membuka pencarian yang tepat.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w15-04-laporan-pendek-masalah-kecil',
    title: 'Mitos: Kalau Penting, Pasti Dijelaskan Panjang',
    excerpt: 'Laporan panjang sering datang dari orang yang sempat duduk. Orang yang paling terdesak justru menulis satu kata. Begini cara menilai besarnya masalah.',
    tags: ['Prioritas', 'Laporan bug'],
    lead: 'Dua laporan masuk hampir bersamaan. Yang satu tiga paragraf lengkap dengan gambar, soal warna tombol. Yang lain berbunyi “stok ngaco”. Mana yang kamu buka lebih dulu?',
    sections: [
      { id: 'benar', title: 'Kenapa mitosnya masuk akal', body:
        p('Kita terbiasa menganggap usaha sebagai ukuran kepentingan. Orang yang benar-benar butuh akan menjelaskan dengan rinci, begitu logikanya. Surat lamaran yang serius lebih panjang daripada pesan iseng. Keluhan yang ditulis rapi terasa lebih layak ditanggapi.',
          'Ada pula alasan yang lebih manusiawi: laporan panjang ' + b('lebih mudah dikerjakan') + '. Langkahnya jelas, gambarnya ada, hasilnya bisa langsung dilihat. Mendahulukannya terasa produktif. Tanpa sadar, kamu mengurutkan pekerjaan menurut kenyamananmu, lalu menyebutnya prioritas.') },
      { id: 'ukur', title: 'Yang sebenarnya diukur oleh panjang pesan', body:
        p('Panjang laporan lebih banyak menceritakan keadaan penulisnya. Apakah ia duduk atau berdiri? Punya keyboard atau mengetik dengan satu jempol? Terbiasa menulis atau tidak? Ada orang yang menunggu di depannya atau tidak?',
          'Petugas gudang yang stoknya kacau sedang berdiri di samping truk yang mesinnya menyala. Sopirnya ingin segera berangkat. Dua kata adalah semua waktu yang ia punya. Sementara itu, orang yang memperhatikan warna tombol sedang menikmati sore yang tenang.') +
        quad('Panjang laporan dan besarnya masalah', 'Kotak yang disorot paling sering terlambat ditangani karena tampak sepele.',
          ['Laporan pendek', 'Laporan panjang'], ['Dampak besar', 'Dampak kecil'],
          [['Terdesak', '“Stok ngaco”, truk menunggu'], ['Tersusun', 'Rincian selisih kas sebulan'], ['Sepintas', '“Typo tuh”'], ['Teliti', 'Tiga paragraf soal warna']], 0) },
      { id: 'biaya', title: 'Harga yang dibayar', body:
        p('Ambil contoh stok tadi. Aplikasinya menampilkan 40 dus, padahal di rak hanya ada 4. Laporan itu kamu taruh di urutan belakang karena “kalau penting pasti dijelaskan”. Sepanjang siang, bagian penjualan terus menerima pesanan berdasarkan angka 40.',
          'Sore harinya masalahnya sudah berlipat: ada pesanan yang harus dibatalkan, pembeli yang harus dihubungi, dan catatan yang harus dikoreksi satu per satu. Memperbaiki penyebabnya mungkin butuh waktu yang sama seperti pagi tadi. Membereskan akibatnya tidak.',
          'Ada harga lain yang lebih pelan. Petugas gudang belajar bahwa laporannya tidak ditanggapi. Lain kali ia akan mengakali sendiri dan kamu tidak akan pernah tahu.') },
      { id: 'ganti', title: 'Nilai dari dampaknya', body:
        p('Gantilah pertanyaan “seberapa rinci laporannya?” dengan empat pertanyaan ini. Jawabannya bisa dikumpulkan dalam satu balasan.') +
        table(['Pertanyaan', 'Didahulukan kalau…'],
          ['Pekerjaan berhenti atau melambat?', 'Berhenti'],
          ['Berapa orang yang terkena?', 'Lebih dari satu tempat'],
          ['Uang, stok, atau data ikut salah?', 'Ya, dan terus bertambah'],
          ['Ada jalan lain untuk sementara?', 'Tidak ada']) +
        p('Pertanyaan ketiga punya bobot khusus. Tombol yang mati terlihat oleh semua orang dan kerusakannya berhenti di situ. Data yang salah terus dipakai untuk mengambil keputusan, dan biaya pembetulannya naik setiap jam.',
          'Untuk laporan gudang, satu kalimat sudah cukup: “Angkanya beda untuk satu barang atau banyak? Truknya bisa jalan?” Dua jawaban pendek memberimu urutan yang lebih jujur daripada jumlah paragraf.') },
      { id: 'rapat', title: 'Mitos ini juga hidup di rapat', body:
        p('Perhatikan rapat pembagian tugas. Laporan yang punya gambar dan uraian lengkap mudah dibahas, karena semua orang bisa ikut berpendapat. Laporan dua kata dilewati dengan kalimat “ini belum jelas, nanti saja”.',
          'Kata “nanti” di sana jarang punya pemilik. Laporan yang belum jelas tidak akan menjadi jelas dengan sendirinya, jadi ia turun terus ke dasar daftar sampai pelapornya mengeluh lagi, kali ini dengan nada berbeda.',
          'Aturan kecil bisa mencegahnya: laporan yang belum jelas mendapat nama orang yang akan bertanya dan jam bertanyanya. Memperjelas laporan adalah pekerjaan tersendiri, biasanya beberapa menit saja, dan harus selesai sebelum urutan prioritas ditentukan.') },
      { id: 'kecuali', title: 'Kapan panjang memang berarti penting', body:
        p('Mitos ini tidak selalu keliru. Kalau seseorang yang biasanya menulis satu kata tiba-tiba mengirim setengah halaman, perubahan itu sendiri sinyal. Ada yang membuatnya berhenti bekerja demi menjelaskan.',
          'Laporan panjang juga layak dihargai ketika berisi pola yang dikumpulkan berhari-hari, misalnya daftar tanggal saat kas selalu selisih. Penulisnya sudah mengerjakan sebagian penyelidikanmu.',
          'Laporan pendek pun kadang memang kecil. “Typo tuh” ya salah ketik. Yang perlu dibuang hanyalah jalan pintasnya, yaitu menyimpulkan ukuran sebelum bertanya.') },
      { id: 'biasa', title: 'Satu kebiasaan untuk papan tugasmu', body:
        p('Saat memindahkan laporan ke daftar pekerjaan, tulis dampaknya di judul, dan taruh kata asli pelapor di dalam. “Stok ngaco” menjadi “Stok dus tampil 40, nyata 4, penjualan masih menerima pesanan”.',
          'Dengan judul seperti itu, laporan dua kata dan laporan tiga paragraf berdiri sejajar. Orang yang memilih urutan kerja besok pagi akan melihat akibatnya, tanpa terpengaruh siapa yang sempat menulis lebih indah.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w15-05-balasan-pertama-laporan-pendek',
    title: 'Menulis Balasan Pertama untuk Laporan Satu Kata',
    excerpt: 'Tanda terima, pertanyaan berpilihan, dan jalan sementara. Tiga bagian ini membuat pelapor yang sibuk bisa menjawabmu sambil tetap bekerja.',
    tags: ['Komunikasi', 'Laporan bug'],
    lead: 'Balasan pertamamu dibaca dalam dua detik oleh orang yang sedang memegang setumpuk buku. Isinya harus bisa dimengerti dan dijawab dalam waktu yang sama.',
    sections: [
      { id: 'contoh', title: 'Mulai dari hasil jadinya', body:
        p('Petugas perpustakaan sekolah menulis “error” pada jam istirahat, saat anak-anak berebut mengembalikan buku. Ini balasan yang bisa kamu kirim:') +
        anatomy('Balasan pertama, tiga bagian', 'Setiap bagian menghapus satu beban dari pundak pelapor.',
          ['Sudah saya baca, Bu.', 'Tanda terima. Ia tidak perlu mengirim ulang atau menduga pesannya tenggelam.'],
          ['Tadi sedang pinjam, kembali, atau cari buku?', 'Pertanyaan berpilihan. Jawabannya satu kata dan langsung menunjuk bagian aplikasi.'],
          ['Kalau antre, tulis nomor bukunya di kertas dulu, pukul sepuluh saya telepon.', 'Jalan sementara dan waktu kabar berikutnya. Antrean bisa bergerak lagi.']) +
        p('Sekarang kita susun dari nol supaya kamu bisa membuat versi untuk tempatmu sendiri.') },
      { id: 'satu', title: 'Langkah 1: akui tanpa menghakimi', body:
        p('Kalimat pertama hanya bertugas membuktikan bahwa ada manusia di seberang. “Sudah saya baca” cukup. “Waduh, kok bisa?” terdengar akrab, tetapi dapat dibaca sebagai tuduhan. “Tolong laporannya yang lengkap” membuat orang menyesal sudah melapor.',
          'Hindari juga janji yang belum bisa kamu pegang, seperti “sebentar lagi beres”. Kamu bahkan belum tahu apa yang rusak.') },
      { id: 'dua', title: 'Langkah 2: susun pilihan jawabannya', body:
        p('Pertanyaan “error di bagian mana?” meminta pelapor memetakan aplikasimu ke dalam istilah yang ia tidak hafal. Pertanyaan berpilihan membalik bebannya: kamu yang menyebutkan bagian-bagiannya, ia tinggal menunjuk.',
          'Cara menyusunnya:') +
        ol('Tulis semua pekerjaan yang dilakukan orang itu di aplikasi. Untuk petugas perpustakaan: pinjam, kembali, cari, daftarkan anggota, cetak kartu.',
          'Pakai kata yang ia ucapkan sehari-hari. “Kembali”, dan jangan “proses pengembalian sirkulasi”.',
          'Pilih tiga atau empat yang paling mungkin terjadi pada jam itu. Cetak kartu jarang dilakukan saat istirahat, jadi tinggalkan.',
          'Tambahkan pintu keluar bila perlu: “atau yang lain?” Tanpa itu, orang bisa memaksakan jawaban yang paling dekat.') +
        p('Batasi satu pertanyaan per pesan. Kalau kamu mengirim empat pertanyaan sekaligus, yang dijawab biasanya hanya yang terakhir.') },
      { id: 'tiga', title: 'Langkah 3: beri jalan sementara', body:
        p('Bagian ini sering dilupakan, padahal nilainya paling besar bagi pelapor. Ia tidak butuh diagnosis saat ini. Ia butuh cara agar dua puluh anak di depannya bisa kembali ke kelas.',
          'Jalan sementara yang baik memenuhi tiga syarat: bisa dilakukan tanpa aplikasi, menyimpan cukup data untuk disalin nanti, dan jelas kapan berakhir. “Tulis nomor buku dan nama anak” memenuhi ketiganya. “Coba pasang ulang aplikasinya” tidak, karena bisa menghapus data yang belum terkirim dan memperlama antrean.') +
        table(['Pekerjaan', 'Jalan sementara', 'Yang wajib dicatat'],
          ['Pengembalian', 'Tumpuk di satu meja', 'Nomor buku, jam'],
          ['Peminjaman', 'Tulis di kertas', 'Nama, kelas, nomor buku'],
          ['Pencarian', 'Cari langsung di rak', 'Tidak ada']) },
      { id: 'lanjut', title: 'Langkah 4: siapkan cabang untuk tiap jawaban', body:
        p('Sebelum mengirim, pikirkan apa yang akan kamu lakukan untuk setiap jawaban. Kalau ketiga pilihan berujung pada tindakan yang sama, pertanyaannya belum berguna dan sebaiknya diganti.',
          'Untuk perpustakaan, jawaban “kembali” membawamu ke data pinjaman dan perhitungan denda. Jawaban “pinjam” membawamu ke batas jumlah buku per anak. Jawaban “cari” membawamu ke mesin pencarian dan data judul. Tiga arah yang berbeda, dari satu kata balasan.',
          'Siapkan juga kemungkinan keempat, yaitu tidak ada balasan. Karena kamu sudah menyebut pukul sepuluh, diamnya tidak perlu dikejar. Kamu punya waktu untuk memeriksa sendiri, dan petugasnya punya waktu untuk melayani anak-anak.') },
      { id: 'templat', title: 'Templat yang bisa kamu simpan', body:
        quote('“Sudah saya baca, [Bu/Pak]. Tadi sedang [pekerjaan A], [pekerjaan B], atau [pekerjaan C]? Kalau sedang ramai, [cara sementara] dulu saja. Pukul [jam] saya hubungi lagi.”') +
        checks('Sebelum menekan kirim',
          'Bisa dibaca sekali lirik, paling banyak tiga kalimat',
          'Hanya ada satu pertanyaan',
          'Pertanyaannya bisa dijawab dengan satu kata',
          'Tidak ada istilah teknis',
          'Ada cara bekerja sementara',
          'Ada jam yang benar-benar akan kutepati') },
      { id: 'sesuai', title: 'Menyesuaikan dan tahu kapan melewatinya', body:
        p('Templat ini untuk laporan yang belum jelas. Kalau semua cabang sudah melapor hal yang sama, pertanyaan pilihanmu hanya memperlambat. Kirim satu pengumuman: masalahnya sudah diketahui, ini cara sementaranya, kabar berikutnya pukul sekian.',
          'Jangan pula mengirim teks yang sama persis setiap kali. Orang cepat mengenali jawaban mesin, lalu memperlakukannya seperti mesin. Ganti satu bagian saja sesuai keadaannya, misalnya “pasti sedang ramai anak-anak ya, Bu”.',
          'Terakhir, tepati jamnya. Kalau pukul sepuluh kamu belum menemukan apa pun, tetap hubungi dan katakan itu. Balasan pertama hanya sebaik kabar kedua yang mengikutinya.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w15-06-laporan-terpendek-yang-kamu-terima',
    title: 'Mengingat Kembali Laporan Terpendek yang Pernah Kamu Terima',
    excerpt: '“Kok gini?” dan satu gambar buram. Telusuri satu laporan pendek dari masa lalu untuk melihat di mana waktumu habis dan kebiasaan mana yang perlu diganti.',
    tags: ['Refleksi', 'Laporan bug'],
    lead: 'Ada laporan yang isinya hanya “kok gini?”, ada yang cuma gambar layar miring dengan jempol menutupi separuhnya. Pilih satu yang pernah mampir kepadamu.',
    sections: [
      { id: 'pilih', title: 'Pilih satu kejadian, buka lagi percakapannya', body:
        p('Jangan mengandalkan ingatan. Buka riwayat pesan, cari laporan terpendek yang akhirnya berhasil kamu selesaikan, lalu baca dari pesan pertama sampai kabar “sudah beres”. Kalau kamu belum pernah menerima laporan bug, pakai pesan pendek apa pun yang meminta bantuanmu.',
          'Yang kita cari adalah jarak: berapa langkah dari kata pertama sampai kamu mengerti, dan apa yang membuatnya sejauh itu.') +
        story('Contoh lintasan sebuah laporan', 'Contoh dari aplikasi pesan antar galon. Susun versimu sendiri dari riwayat pesan.',
          { at: '08.10', title: '“Kok gini?”', text: 'Datang bersama gambar daftar pesanan yang kosong.' },
          { at: '08.12', title: '“Kenapa, Pak?”', text: 'Pertanyaan balik yang sama lebarnya.', mood: 'down' },
          { at: '10.30', title: '“Pesanannya hilang”', text: 'Dua jam untuk satu keterangan baru.', mood: 'down' },
          { at: '10.35', title: '“Tadi sempat ganti akun?”', text: 'Pertanyaan yang bisa dijawab sekali ketik.', tag: 'titik balik' },
          { at: '10.36', title: '“Iya, pakai punya adik”', text: 'Akun lain memang belum punya pesanan.', mood: 'up' }) },
      { id: 'pertama', title: 'Pertanyaan pertama: apa reaksimu?', body:
        p('Ingat perasaanmu saat membaca pesan itu. Kesal? Panik? Biasa saja? Reaksi pertama biasanya bocor ke balasan pertama.') +
        ul('Kalau balasanmu bernada menegur, cek berapa lama jawaban berikutnya datang. Teguran sering memperpanjang diam.',
          'Kalau kamu langsung menebak dan memperbaiki, lihat apakah tebakannya kena. Tebakan yang meleset membuat pelapor harus mengulang dari awal.',
          'Kalau kamu menunda karena “tidak jelas”, hitung berapa lama orang itu bekerja tanpa jalan keluar.') +
        p('Tidak ada jawaban yang memalukan. Semua orang pernah berada di ketiganya, tergantung harinya.') },
      { id: 'kedua', title: 'Pertanyaan kedua: di mana waktunya habis?', body:
        p('Tandai setiap pesanmu dengan salah satu dari dua huruf: M bila mendapat keterangan baru, dan K bila kosong. Lalu lihat polanya.') +
        table(['Pola yang kamu lihat', 'Kemungkinan artinya'],
          ['Banyak K di awal, lalu satu M', 'Pertanyaan awalmu terlalu terbuka'],
          ['M semua, tetapi jaraknya berjam-jam', 'Pelapor sibuk. Telepon lebih cocok daripada pesan'],
          ['M di awal, lalu K panjang', 'Kamu terus bertanya setelah ceritanya cukup'],
          ['Tidak ada M dari pelapor', 'Jawabannya kamu temukan sendiri dari data']) +
        p('Pola terakhir menarik. Kalau data sudah menyimpan jawabannya, mungkin pertanyaan pertamamu lain kali cukup diajukan pada catatan sistem, dan pelapor hanya perlu mengonfirmasi.') },
      { id: 'ketiga', title: 'Pertanyaan ketiga: ternyata masalahnya apa?', body:
        p('Bandingkan ukuran laporannya dengan ukuran masalahnya. Apakah satu kata itu berujung pada salah ketik, atau pada data yang salah selama seminggu? Lalu tanyakan: ' + b('pada saat membaca pesan pertama, apakah kamu sudah menduga ukuran itu?'),
          'Kalau dugaanmu jauh meleset, cari petunjuk yang sebenarnya sudah ada. Mungkin jamnya, tepat setelah rilis. Mungkin pengirimnya, orang yang jarang sekali mengeluh. Petunjuk seperti ini sering terlewat karena mata kita tertuju pada kalimatnya, yang memang pendek.') },
      { id: 'keempat', title: 'Pertanyaan keempat: apa kabar pelapornya?', body:
        p('Setelah beres, apakah kamu memberi tahu orangnya? Dengan kalimat apa? Banyak percakapan berakhir begitu programmer paham, sementara pelapor dibiarkan menduga sendiri.',
          'Kalau kabar akhirnya tidak ada, kamu menemukan satu alasan kenapa laporan berikutnya tetap pendek. Untuk apa menulis panjang kalau ujungnya tidak terdengar? Kalau kabarnya ada, lihat apakah laporan orang itu sesudahnya berubah.') },
      { id: 'balik', title: 'Pertanyaan kelima: apa titik baliknya?', body:
        p('Hampir setiap penyelidikan punya satu pesan yang mengubah arah. Dalam contoh galon tadi, titik baliknya adalah pertanyaan soal ganti akun. Cari pesan serupa di percakapanmu, lalu perhatikan bentuknya.',
          'Kalau titik baliknya berupa pertanyaan sempit, tanyakan kenapa kamu tidak mengajukannya sejak awal. Mungkin karena kamu belum terpikir, dan itu wajar. Mulai sekarang kamu sudah punya.',
          'Kalau titik baliknya datang dari pelapor tanpa ditanya, misalnya “oh iya, tadi HP-nya sempat mati”, berarti ada keterangan yang sejak awal tersedia dan hanya menunggu kesempatan. Kalau datang dari orang ketiga, catat siapa orangnya. Ia mungkin mengenal pekerjaan di lapangan lebih baik daripada kamu dan pelapornya.') },
      { id: 'langkah', title: 'Satu langkah dari hasil bacaanmu', body:
        p('Pilih hanya satu perbaikan, yang paling cocok dengan pola yang kamu temukan. Kalau pertanyaan pertamamu terlalu lebar, tulis satu pertanyaan berpilihan dan simpan di catatan cepat ponselmu. Kalau jaraknya berjam-jam, tentukan kapan kamu beralih ke telepon. Kalau kabar penutupnya hilang, kirimkan sekarang, walaupun terlambat.') +
        checks('Lembar tinjauan satu laporan',
          'Aku membaca ulang percakapannya dari awal',
          'Aku tahu pesan mana yang menjadi titik balik',
          'Aku menemukan petunjuk yang dulu terlewat',
          'Pelapornya sudah tahu bagaimana akhirnya',
          'Aku memilih satu kebiasaan untuk diganti') +
        p('Simpan catatan titik baliknya. Kumpulan kecil pertanyaan yang pernah berhasil di tempatmu lebih berguna daripada daftar panjang dari tempat lain, karena lahir dari orang dan pekerjaan yang benar-benar kamu layani.') },
    ],
  },
];
