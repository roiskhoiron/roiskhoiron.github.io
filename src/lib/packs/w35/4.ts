import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, hub, iceberg, quad, anatomy, dots, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w35-19-membuat-daftar-ketergantungan-luar',
    title: 'Membuat Daftar Hal yang Harus Tetap Hidup',
    excerpt: 'Satu pertanyaan di selembar kertas bisa mengungkap belasan hal yang menopang aplikasimu tanpa pernah tercatat. Ini cara menyusun dan membacanya.',
    tags: ['Perawatan', 'Dokumentasi'],
    lead: 'Apa saja yang harus tetap hidup supaya aplikasi ini hidup, padahal bukan kita yang mengaturnya? Tebak jumlahnya sebelum mulai menulis. Tebakanmu hampir pasti kekecilan.',
    sections: [
      { id: 'pertanyaan', title: 'Satu pertanyaan, satu kertas', body:
        p('Kita pakai contoh aplikasi pemesanan tiket travel antarkota. Penumpang memilih jam, membayar, lalu menunjukkan kode di pangkalan. Ditanya soal ketergantungan, timnya menyebut tiga: server, pembayaran, dan peta.',
          'Sekarang tulis pertanyaan di atas tadi di selembar kertas, lalu ikuti satu penumpang dari membuka aplikasi sampai duduk di mobil. Setiap kali ada sesuatu yang bekerja dan kamu tidak mengendalikannya, tulis satu baris.') +
        hub('Yang menopang satu tiket', 'Baru enam. Daftar lengkapnya bisa dua kali lipat.', 'Tiket travel', 'kode kita di tengah',
          ['Nama domain', 'diperpanjang tahunan'], ['Sertifikat', 'masa berlaku pendek'], ['Gerbang bayar', 'aturannya milik penyedia'],
          ['Notifikasi', 'lewat layanan OS'], ['Akun toko aplikasi', 'dipegang satu orang'], ['Kartu kantor', 'membayar separuhnya']) +
        p('Lanjutkan, dan muncul lagi: versi OS di HP penumpang, pustaka pembuat kode QR, kartu data di tablet petugas pangkalan, jam server, tempat cadangan data, dan satu lembar kerja daring tempat jadwal disalin setiap pagi oleh admin. Yang terakhir itu biasanya membuat ruangan hening sebentar.') +
        p('Mengikuti satu penumpang lebih ampuh daripada mengingat-ingat dari meja, karena kamu dipaksa melewati setiap langkah. Lakukan juga perjalanan kedua sebagai petugas pangkalan. Orang yang bekerja di balik layar sering memakai alat dan kebiasaan yang tidak pernah terlihat oleh penumpang.') },
      { id: 'kolom', title: 'Tiga kolom yang membuatnya berguna', body:
        p('Daftar nama saja akan terasa memuaskan lalu dilupakan. Tambahkan tiga kolom di samping setiap baris:') +
        table(['Kolom', 'Pertanyaannya', 'Kenapa perlu'],
          ['Pemegang', 'Siapa yang bisa masuk dan mengubahnya?', 'Saat gangguan, kamu mencari orang, dan orang bisa sulit ditemukan'],
          ['Tanggal', 'Kapan habis, ditagih, atau berubah?', 'Mengubah kejutan menjadi jadwal'],
          ['Tanda', 'Kalau mati malam ini, apa yang akan memberi tahu kita?', 'Menunjukkan kerusakan mana yang senyap']) +
        p('Isi seadanya. Tulis “tidak tahu” dengan jujur kalau memang begitu. Menebak pemegang akun lalu menuliskannya sebagai fakta lebih merugikan daripada membiarkannya kosong.') },
      { id: 'baca', title: 'Cara membaca hasilnya', body:
        p('Setelah penuh, jangan langsung memperbaiki dari baris pertama. Bacalah menurut kolom. Kolom pemegang yang berisi nama sama di banyak baris berarti satu orang tidak boleh sakit. Kolom tanggal yang berdekatan berarti ada bulan yang berat. Kolom tanda yang kosong berarti pemakai akan tahu lebih dulu daripada kamu.') +
        quad('Baris mana yang didahulukan', 'Mulai dari yang paling merusak dan paling senyap.',
          ['Ada tandanya', 'Tanpa tanda'], ['Akibatnya besar', 'Akibatnya kecil'],
          [['Siapkan rencana', 'Gerbang bayar mati'], ['Kerjakan dulu', 'Lembar jadwal tidak tersalin'], ['Biarkan', 'Peta gagal dimuat'], ['Catat saja', 'Statistik kunjungan berhenti']]) +
        p('Bacalah tabel itu bersama satu orang lain. Orang yang tidak ikut menulisnya akan bertanya hal sederhana seperti “kalau tablet pangkalan hilang, bagaimana?”, dan pertanyaan seperti itu menambah baris baru. Setelah itu pilih satu baris yang paling membuat kalian berdua diam. Baris itu pekerjaan pertama, dan sisanya boleh menunggu giliran.') },
      { id: 'geser', title: 'Yang berubah di kepalamu', body:
        p('Sebelum ada daftar, merawat aplikasi berarti merawat kode. Kamu membayangkan berkas, fungsi, dan bug. Sesudahnya terlihat bahwa kode hanya salah satu penghuni, dan sebagian besar penghuni lain bekerja menurut kalender milik orang.',
          'Perubahan itu juga menggeser pembagian tugas. Memperpanjang domain, membaca surel penyedia, atau memastikan kartu kantor aktif tidak membutuhkan programmer. Admin yang teliti bisa memegangnya dengan baik, asalkan barisnya tertulis.') +
        p('Yang dibutuhkan hanya kejelasan tentang siapa yang mengerjakan dan kapan batasnya.') },
      { id: 'jaga', title: 'Supaya tidak basi', body:
        p('Daftar seperti ini punya musuh yang sama dengan aplikasinya, yaitu didiamkan. Beberapa kebiasaan kecil menolong:') +
        ul('Simpan di tempat yang bisa dibuka saat servermu mati. Daftar yang tersimpan di server itu sendiri tidak akan menolong.',
          'Tambahkan baris ketika memasang layanan baru, pada hari yang sama.',
          'Cantumkan tanggal terakhir diperiksa di bagian atas, supaya pembaca tahu seberapa jauh bisa memercayainya.',
          'Jangan menulis kata sandi. Tulis di mana kata sandi itu disimpan.') },
      { id: 'cukup', title: 'Kapan daftarnya sudah cukup', body:
        p('Kamu bisa menggali tanpa akhir. Di balik penyedia pembayaran ada bank, di balik bank ada jaringan listrik. Berhentilah pada lapisan yang bisa kamu tindaklanjuti: kamu bisa menghubungi penyedianya, menggantinya, atau menyiapkan jalan lain. Lebih dalam dari itu, daftarmu berubah menjadi peta dunia.',
          'Alat kecil yang dipakai sendiri cukup dengan tiga baris. Aplikasi yang membuat orang sampai atau tidak sampai di kota tujuan pantas mendapat satu sore.',
          'Dan jika kamu berhenti di nomor sebelas dengan perasaan sedikit cemas, itu hasil yang normal. Kecemasan itu sudah ada sejak dulu. Sekarang ia punya nomor, nama, dan tanggal.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w35-20-pulpen-berhenti-di-baris-kelima',
    title: 'Pulpen yang Berhenti di Baris Kelima',
    excerpt: 'Kamu lancar menulis nama layanan, lalu buntu saat ditanya apa tandanya kalau mati. Buntu itu temuan. Begini cara memakainya, bukan menutupinya.',
    tags: ['Perawatan', 'Pemantauan'],
    lead: 'Empat baris pertama terisi cepat. Di baris kelima tanganmu diam di udara, dan kamu mulai mencari-cari kalimat yang terdengar seperti jawaban.',
    sections: [
      { id: 'momen', title: 'Momen buntunya', body:
        p('Kamu sedang mendata aplikasi reservasi sebuah studio foto. Kolomnya sederhana: nama, lalu “kalau ini mati malam ini, apa tandanya?”') +
        table(['Yang dipakai', 'Tandanya kalau mati'],
          ['Server', 'Situs tidak terbuka, ada pesan otomatis'],
          ['Pembayaran', 'Transaksi gagal, pelanggan menelepon'],
          ['Domain', 'Situs tidak terbuka'],
          ['Penyimpanan foto', 'Unggahan gagal, muncul error'],
          ['Pengingat jadwal ke pelanggan', '...']) +
        p('Pengingat itu dikirim otomatis sehari sebelum sesi foto. Kalau berhenti, apa yang terlihat? Tidak ada error di layar siapa pun. Pelanggan tidak tahu seharusnya menerima pesan. Studio hanya akan merasa akhir-akhir ini banyak orang lupa datang.') },
      { id: 'terjadi', title: 'Yang sebenarnya kamu temukan', body:
        p('Pulpenmu tidak berhenti karena kamu kurang paham sistemnya. Ia berhenti karena memang tidak ada jawabannya. Bagian itu bisa mati tanpa saksi, dan barusan kamu menjadi orang pertama yang mengetahuinya.',
          'Godaan berikutnya adalah menulis sesuatu supaya kolomnya penuh: “cek log”, atau “nanti ketahuan”. Kalimat pertama hanya benar kalau ada orang yang sungguh membuka log setiap hari. Kalimat kedua benar untuk semua kerusakan di dunia, jadi tidak memberi informasi apa-apa.') +
        chat('Menguji jawaban di kolom tanda', 'Tiga pertanyaan lanjutan biasanya cukup untuk membedakan tanda dari harapan.',
          { who: 'Kamu', text: 'Kalau pengingat mati, ketahuannya dari log.', me: true },
          { who: 'Rekan', text: 'Siapa yang membuka log-nya?' },
          { who: 'Kamu', text: '...tidak ada yang rutin.', me: true },
          { who: 'Rekan', text: 'Berarti tandanya belum ada. Tulis kosong saja.' }) +
        p('Bedakan juga tanda dari akibat. “Studio sepi” adalah akibat, dan akibat bisa punya banyak penyebab: hujan, tanggal tua, atau pesaing baru di seberang jalan. Orang akan lebih dulu menduga penyebab yang mereka kenal. Tanda yang baik menunjuk langsung ke bagian yang mati, tanpa menyuruh siapa pun menebak.') },
      { id: 'tanda', title: 'Cara mengenali bagian yang senyap', body:
        p('Bagian yang membuatmu buntu umumnya punya ciri serupa:') +
        ul('Berjalan di latar belakang atau pada malam hari.',
          'Hasilnya diterima orang luar yang tidak tahu harus mengharapkan apa.',
          'Gagalnya berupa ketiadaan. Tidak ada pesan, tidak ada berkas, tidak ada baris baru.',
          'Baru dibutuhkan pada keadaan khusus, seperti cadangan data atau alarm.') +
        p('Kalau sebuah baris memenuhi dua ciri, kemungkinan besar kolomnya akan kosong. Kamu bisa menandainya bahkan sebelum menggali.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah buntu', body:
        ol(b('Tulis “kosong” dengan huruf besar.') + ' Jangan dihaluskan. Kata itu akan menarik perhatian orang berikutnya.',
          b('Cek apakah ia hidup sekarang.') + ' Cari pengingat terakhir yang terkirim. Ada kemungkinan bagian ini sudah mati, dan kamu baru saja menemukannya.',
          b('Perkirakan jedanya.') + ' Kalau berhenti hari ini, berapa lama sampai seseorang curiga? Untuk studio itu mungkin dua atau tiga pekan.',
          b('Pilih tanda termurah.') + ' Pakai pesan harian sederhana: “Pengingat terkirim hari ini: 6”.',
          b('Lanjutkan ke baris keenam.') + ' Selesaikan daftarnya dulu. Mungkin ada kekosongan yang lebih parah di bawah.') +
        p('Langkah kedua sering dilupakan karena kita sedang dalam suasana mendata. Sisihkan satu menit untuk memastikannya. Temuan “ternyata sudah mati sejak bulan lalu” akan mengubah seluruh rencana hari itu.') +
        p('Kalau kamu mendata bersama tim, ucapkan kebuntuan itu keras-keras. “Aku tidak tahu apa tandanya, ada yang tahu?” Kadang resepsionis studio menjawab bahwa ia selalu menerima balasan “oke” dari pelanggan, dan akhir-akhir ini balasan itu jarang datang. Tanda yang kamu cari ternyata sudah ada di HP seseorang, hanya belum pernah dianggap sebagai tanda.') },
      { id: 'hitungan', title: 'Kenapa angka harian bekerja', body:
        fig('Mengubah ketiadaan menjadi kabar', 'Angka nol dan pesan yang tidak datang kini sama-sama punya arti.',
          row(node('Pengingat jalan'), arr(), node('“Terkirim: 6”', 'normal'), arr(), node('“Terkirim: 0”', 'ada yang salah', true), arr(), node('Tidak ada pesan', 'pelapornya mati'))) +
        p('Pesan ini punya kelemahan. Setelah beberapa pekan orang berhenti membacanya, dan hilangnya sebuah pesan sulit disadari manusia. Anggap sebagai langkah awal. Selanjutnya, biarkan mesin lain yang memperhatikan bila angkanya nol atau kabarnya tidak datang.') +
        p('Sertakan pula angka pembandingnya. “Terkirim: 6 dari 6 jadwal besok” bisa dinilai oleh siapa saja, termasuk orang baru. Angka enam sendirian hanya berarti bagi orang yang hafal jadwalnya. Tambahan tiga kata itu mengubah laporan menjadi pemeriksaan kecil yang selesai dalam sekali lihat.') },
      { id: 'batas', title: 'Tidak semua kekosongan harus diisi', body:
        p('Kalau bagian yang senyap itu hanya menghitung jumlah pengunjung halaman galeri, menemukannya tiga pekan kemudian tidak merugikan siapa pun. Tulis “kosong, dibiarkan” beserta alasannya, lalu lewati. Keputusan sadar seperti itu berbeda dengan kekosongan yang tidak pernah dilihat.',
          'Sisihkan tenagamu untuk baris yang diam dan mahal. Biasanya hanya dua atau tiga dari seluruh daftar. Kamu akan mengenalinya dari rasa tidak enak yang muncul begitu pulpenmu berhenti.') +
        p('Tinjau lagi keputusan itu kalau kelak ada orang yang mulai bergantung pada angkanya.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w35-21-apa-tandanya-kalau-mati',
    title: 'Kolom Paling Penting: Apa Tandanya Kalau Mati?',
    excerpt: 'Mengetahui apa yang kamu pakai itu awal. Mengetahui bagaimana ia akan memberi tahu saat mati menentukan siapa yang lebih dulu sadar.',
    tags: ['Pemantauan', 'Keandalan'],
    lead: 'Siaran radio komunitas terputus di tengah malam. Penyiarnya terus berbicara ke mikrofon selama satu jam, karena di dalam studio semuanya terdengar normal.',
    sections: [
      { id: 'prinsip', title: 'Rusak dan ketahuan adalah dua kejadian', body:
        p('Pemancar mati pukul sebelas. Seorang pendengar menelepon pukul dua belas. Di antara keduanya ada satu jam yang tidak tercatat di mana pun, dan justru di situ kerugiannya terkumpul.',
          'Kita sering membahas seberapa sering sesuatu rusak. Sama pentingnya, seberapa lama ia rusak sebelum ada yang tahu. Prinsipnya: ' + b('setiap hal yang kamu andalkan perlu punya cara memberi kabar ketika ia berhenti') + '. Tanpa itu, tugas memberi kabar jatuh ke orang yang dirugikan.') +
        p('Jeda itu juga menentukan ukuran perbaikannya. Kalau studio tahu setelah satu menit, penyiar cukup mengulang satu kalimat. Setelah satu jam, ada tamu yang wawancaranya hilang dan pengiklan yang harus diberi penjelasan. Kerusakannya sama persis, dan yang membesarkannya hanyalah waktu.') },
      { id: 'rantai', title: 'Apa yang layak disebut tanda', body:
        p('Tanda yang baik memenuhi empat syarat. Ia muncul sendiri tanpa dicari, sampai kepada orang yang bisa bertindak, datang cukup cepat, dan mengatakan sesuatu yang jelas.') +
        dots('Menilai beberapa calon tanda', 'Penilaian kasar untuk kasus radio tadi.',
          ['Telepon pendengar', 2, 'Sampai, tetapi lambat dan bergantung kebaikan orang.'],
          ['Lampu di ruang pemancar', 1, 'Ada, hanya saja tidak ada orang di ruangan itu.'],
          ['Catatan di komputer', 1, 'Harus dibuka dulu oleh seseorang.'],
          ['Radio kecil yang menyala di studio', 4, 'Mendengar persis yang didengar orang luar.'],
          ['Pesan otomatis saat siaran hening', 5, 'Datang sendiri ke orang yang tepat.']) +
        p('Radio kecil itu menarik. Harganya murah, tidak canggih, dan bekerja karena ' + b('mengamati dari sisi penerima') + '. Lampu di pemancar hanya mengatakan pemancarnya merasa sehat.') },
      { id: 'dalam-luar', title: 'Dari dalam atau dari luar', body:
        vs('Dua sudut pengamatan', 'Dari dalam', 'Dari luar',
          ['Prosesnya masih berjalan?', 'Hasilnya sampai?'], ['Menjelaskan penyebab', 'Menangkap semua penyebab'], ['Ikut mati bersama sistemnya', 'Tetap hidup saat sistem mati'], ['Mudah dipasang', 'Butuh satu tempat terpisah']) +
        p('Kamu akhirnya butuh keduanya. Kalau hanya sempat satu, pilih yang dari luar. Ia tidak tahu kenapa sesuatu rusak, tetapi ia tahu lebih dulu, dan setelah tahu kamu bisa mencari penyebabnya.',
          'Ada satu jebakan yang perlu dihindari. Pesan peringatan yang dikirim lewat layanan yang sedang mati tidak akan pernah tiba. Kalau pemancarnya yang rusak, jangan umumkan kerusakan lewat siaran.') },
      { id: 'domain', title: 'Mobilmu sudah melakukannya', body:
        p('Panel mobil menyalakan semua lampu indikator sebentar ketika kontak diputar. Lampu rem, oli, dan mesin berpijar bersama lalu padam. Banyak orang menganggapnya hiasan. Padahal itu uji tanda: mobil sedang menunjukkan bahwa bohlam peringatannya masih hidup.',
          'Tanpa momen itu, lampu oli yang mati akan terlihat sama persis dengan oli yang sehat. Perancangnya paham bahwa tanda juga bisa rusak, dan tanda yang rusak lebih menyesatkan daripada tidak ada tanda, karena kamu telanjur mengandalkannya.') +
        p('Karena itu tanda perlu diuji secara berkala, dengan cara semurah memutar kunci kontak. Beberapa detik setiap kali berangkat sudah cukup untuk menjaga tanda itu tetap jujur.') },
      { id: 'isi', title: 'Mengisi kolom yang kosong', body:
        p('Saat menemukan baris tanpa tanda, jangan langsung membeli alat pemantau. Cocokkan dulu dengan bentuk kegagalannya:') +
        table(['Kalau gagalnya berupa', 'Tanda yang cocok', 'Contoh'],
          ['Tidak bisa dihubungi', 'Panggilan berkala dari tempat lain', 'Halaman pendaftaran dibuka mesin tiap lima menit'],
          ['Pekerjaan malam tidak jalan', 'Laporan hadir yang ditunggu', 'Cadangan wajib lapor sebelum pukul enam'],
          ['Hasilnya ada tetapi keliru', 'Pemeriksaan kewajaran', 'Total harian nol, atau sepuluh kali biasanya'],
          ['Akan habis pada tanggal tertentu', 'Pengingat beberapa pekan lebih awal', 'Domain dan sertifikat']) +
        p('Baris kedua sering paling mengubah keadaan. Kebiasaan umum adalah mengirim kabar saat gagal. Pekerjaan yang tidak pernah dimulai tidak akan sempat gagal, jadi lebih aman mewajibkannya lapor saat berhasil, lalu membunyikan alarm kalau laporannya tidak datang.') +
        p('Tulis tanda itu sebagai kalimat lengkap di kolomnya: siapa menerima apa, lewat mana, dan dalam berapa lama. “Penjaga studio menerima pesan di HP dalam lima menit” bisa diuji. “Ada notifikasi” tidak bisa, karena tidak menyebut siapa yang akan bangun ketika notifikasi itu datang.') },
      { id: 'batas', title: 'Batas dari prinsip ini', body:
        p('Setiap tanda menuntut perhatian, dan perhatian terbatas. Kalau semua baris kamu beri alarm, orang akan membisukan semuanya. Untuk hal yang akibatnya ringan, tanda berupa catatan yang dibaca sebulan sekali sudah cukup.',
          'Ada pula kegagalan yang tidak bisa ditangkap mesin. Siaran bisa berjalan jernih dengan lagu yang salah. Untuk itu kamu tetap butuh manusia yang sesekali mendengarkan.',
          'Mulailah dengan kolom kosong yang paling mahal. Isi satu, lalu uji dengan sengaja mematikannya di jam yang aman. Tanda yang belum pernah terlihat menyala masih berstatus harapan.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w35-22-ketergantungan-cuma-pustaka',
    title: 'Mitos: Ketergantungan Itu Cuma Pustaka',
    excerpt: 'Berkas daftar pustaka hanya memuat yang dipasang lewat perintah. Domain, akun, kartu pembayaran, dan orang tidak pernah tertulis di sana.',
    tags: ['Perawatan', 'Arsitektur'],
    lead: 'Perintah untuk melihat semua ketergantungan proyekmu butuh dua detik. Hasilnya rapi, lengkap dengan nomor versi, dan melewatkan hal yang paling mungkin mematikan aplikasimu.',
    sections: [
      { id: 'benar', title: 'Kenapa keyakinan ini wajar', body:
        p('Istilahnya sendiri mengarahkan ke sana. Di berkas proyek ada bagian bernama ' + c('dependencies') + ', dan isinya pustaka. Alat keamanan memindai bagian itu. Tutorial menjelaskan bagian itu. Setelah bertahun-tahun, kata “ketergantungan” dan isi berkas tersebut menyatu di kepala.',
          'Berkas itu juga enak dilihat. Ada versi, ada kunci, ada perintah untuk memperbarui. Hal-hal lain yang menopang aplikasi tidak punya kemewahan serupa. Mereka tersebar di kotak surel, laci admin, dan ingatan orang.') +
        p('Wajar kalau mata kita berhenti di tempat yang paling rapi, karena di sana pekerjaan terasa punya ujung.') },
      { id: 'luput', title: 'Yang tidak ada di berkas', body:
        p('Lihat aplikasi rental mobil. Pustakanya terkunci dan sudah diperiksa. Coba bandingkan dengan sisanya:') +
        iceberg('Ketergantungan aplikasi rental', 'Yang di atas air bisa dilihat dengan satu perintah.', 'Pustaka di berkas proyek',
          'Domain dan sertifikat', 'Akun pengembang di toko aplikasi', 'Kartu data pada pelacak di mobil', 'Kartu kredit pembayar server', 'Jam server untuk menghitung denda', 'Admin yang menyetujui dokumen tiap pagi') +
        p('Baris jam server mungkin membuatmu mengernyit. Denda keterlambatan dihitung dari selisih waktu. Kalau jam server meleset satu jam, pelanggan yang tepat waktu ditagih, dan kodenya benar sampai huruf terakhir.',
          'Baris admin lebih mengejutkan lagi. Kalau satu orang harus menekan Setuju sebelum mobil keluar, aplikasi itu bergantung pada kehadirannya. Ketika ia cuti tanpa pengganti, bagi pelanggan rasanya persis seperti server mati.') +
        p('Baris kartu data lebih sederhana dan sama merepotkannya. Pelacak di mobil mengirim posisi lewat kartu prabayar. Saat masa aktifnya lewat, mobil itu seolah berhenti di tempat terakhir. Peta di kantor tetap menampilkan titik yang rapi, dan orang akan mencari mobilnya di sana.') },
      { id: 'biaya', title: 'Harga dari definisi yang sempit', body:
        p('Tim yang memegang definisi sempit akan rajin di satu tempat dan kosong di tempat lain. Mereka memperbarui pustaka setiap bulan, lalu suatu pagi aplikasinya hilang dari toko karena akun pengembangnya ditutup. Surel verifikasinya dikirim ke karyawan yang sudah pindah.') +
        table(['Yang putus', 'Lama memperbaiki', 'Kenapa'],
          ['Pustaka bermasalah', 'Jam', 'Kembali ke versi sebelumnya'],
          ['Sertifikat habis', 'Jam', 'Perbarui, asal aksesnya ada'],
          ['Akun terkunci', 'Hari sampai pekan', 'Menunggu verifikasi pihak lain'],
          ['Domain diambil orang', 'Bisa selamanya', 'Bergantung pada pemilik baru']) +
        p('Angka waktunya perkiraan umum. Polanya yang penting: makin jauh ketergantungan dari kode, makin sedikit yang bisa kamu lakukan sendiri saat ia putus. Pustaka punya tombol mundur. Akun dan domain tidak.') +
        p('Ada kerugian lain yang lebih halus. Karena pustaka terlihat terurus, tim merasa urusan ketergantungan sudah selesai. Laporan pemindai keamanan berwarna hijau, rapat berjalan lancar, dan tidak ada yang bertanya siapa pemilik akun pengembangnya. Rasa aman dari satu bagian ikut menutupi bagian yang belum pernah dilihat.') },
      { id: 'ganti', title: 'Definisi yang lebih berguna', body:
        p('Pakai yang ini: ' + b('ketergantungan adalah segala hal yang bisa menghentikan aplikasi walau tidak satu baris kode pun berubah.') + ' Dengan definisi itu, pencariannya memakai pertanyaan, dan perintah terminal hanya menjawab sebagian.') +
        ul('Apa yang harus dibayar supaya ini tetap jalan?',
          'Akun siapa yang dipakai untuk masuk ke sana?',
          'Benda apa di lapangan yang harus menyala?',
          'Siapa yang harus melakukan sesuatu dengan tangan, setiap hari atau setiap bulan?',
          'Aturan siapa yang harus kita patuhi supaya tetap diizinkan?') +
        p('Pertanyaan terakhir menangkap aturan toko aplikasi, ketentuan penyedia pesan, sampai peraturan pemerintah. Mereka jarang disebut ketergantungan, padahal bisa menutup aplikasi dalam sehari.') +
        p('Bertanyalah juga kepada orang di luar tim teknis. Bagian keuangan mengenal ketergantungan dalam bentuk tagihan, bagian operasional mengenalnya dalam bentuk benda, dan admin mengenalnya dalam bentuk pekerjaan pagi. Gabungan tiga sudut pandang itu lebih lengkap daripada berkas mana pun di repositori.',
          'Setelah terkumpul, simpan hasilnya di dekat kode, misalnya dalam satu halaman di repositori. Dengan begitu orang yang membuka berkas pustaka juga menemukan sisanya.') },
      { id: 'saat-benar', title: 'Kapan daftar pustaka memang cukup', body:
        p('Kalau kamu membuat pustaka kecil untuk dipakai programmer lain, tanpa server dan tanpa akun, berkas proyekmu hampir menceritakan semuanya. Tambahkan versi bahasa dan alat pembangunnya, lalu selesai. Latihan kuliah yang berjalan di laptop sendiri juga begitu.',
          'Pustaka juga tetap layak diawasi. Ia membawa celah keamanan dan bisa ditinggalkan pembuatnya. Mitos ini keliru karena kurang luas, jadi jangan berhenti memperhatikan bagian yang sudah kamu kenal.',
          'Sebagai percobaan, tanyakan kepada timmu, “Kalau besok pagi aplikasi ini mati dan kodenya baik-baik saja, apa tebakan kalian?” Setiap jawaban yang berbeda adalah satu baris yang belum tertulis.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w35-23-daftar-dalam-tiga-puluh-menit',
    title: 'Daftar Ketergantungan Luar dalam Tiga Puluh Menit',
    excerpt: 'Lima kolom, empat tempat pencarian, dan aturan soal sel kosong. Ikuti contoh aplikasi PAUD dari kertas kosong sampai daftar tugas yang jelas.',
    tags: ['Dokumentasi', 'Perawatan'],
    lead: 'Pasang pengatur waktu tiga puluh menit. Batas itu memaksamu mencatat apa yang bisa ditemukan sekarang, dan melarangmu tersesat memperbaiki hal pertama yang mencurigakan.',
    sections: [
      { id: 'tabel', title: 'Menit 0–2: siapkan wadahnya', body:
        p('Buka lembar kerja bersama dan tulis lima judul kolom: ' + b('nama') + ', ' + b('dipakai untuk apa') + ', ' + b('pemegang') + ', ' + b('tanggal habis') + ', dan ' + b('tanda kalau mati') + '.',
          'Contohnya aplikasi komunikasi untuk sebuah PAUD. Guru mengirim foto kegiatan dan pengumuman, orang tua membalas, dan tagihan bulanan muncul di sana. Pembuatnya seorang wali murid yang anaknya sudah lulus.') },
      { id: 'telusur', title: 'Menit 2–22: telusuri empat tempat', body:
        p('Ingatan adalah sumber yang buruk, karena yang kamu ingat pasti sudah kamu perhatikan. Empat tempat berikut menyimpan yang terlupa. Beri masing-masing lima menit.') +
        story('Empat pintu pencarian', 'Setiap pintu menemukan jenis ketergantungan yang berbeda.',
          { at: 'Pintu 1', title: 'Pengaturan aplikasi', text: 'Semua alamat dan kunci layanan. Di sini ketemu server, penyimpanan foto, dan layanan notifikasi.' },
          { at: 'Pintu 2', title: 'Tagihan bulanan', text: 'Mutasi kartu dan faktur. Ketemu biaya domain dan layanan surel yang tidak disebut siapa pun.', tag: 'sering mengejutkan' },
          { at: 'Pintu 3', title: 'Izin di HP', text: 'Kamera, notifikasi, penyimpanan. Setiap izin berarti bergantung pada aturan OS.' },
          { at: 'Pintu 4', title: 'Kotak surel penyedia', text: 'Cari kata “berakhir”, “expire”, dan “perubahan”. Ketemu satu pengumuman yang belum dibaca.', tag: 'temuan', mood: 'down' }) +
        p('Kalau kamu tidak punya akses ke salah satu pintu, itu pun sebuah temuan. Tulis baris “akses surel penyedia: dipegang wali murid lama” dan lanjutkan.') +
        p('Saat menelusuri, catat dan lanjutkan. Kamu akan menemukan hal yang ingin segera dibetulkan, misalnya pengumuman yang belum dibaca tadi. Tulis saja satu baris. Begitu kamu berhenti untuk memperbaikinya, pintu berikutnya tidak akan sempat dibuka, dan mungkin justru di sana ada yang lebih mendesak.') },
      { id: 'hasil', title: 'Hasil sementaranya', body:
        table(['Nama', 'Untuk apa', 'Pemegang', 'Habis', 'Tanda kalau mati'],
          ['Server', 'Semua data', 'Wali murid lama', 'Tagihan tgl 5', 'Aplikasi gagal dibuka'],
          ['Penyimpanan foto', 'Foto kegiatan', 'Wali murid lama', '', 'Foto abu-abu'],
          ['Notifikasi', 'Pengumuman', '', '', ''],
          ['Domain', 'Alamat server', 'Bendahara', '20 Juni', ''],
          ['Akun toko aplikasi', 'Merilis versi baru', '', '', ''],
          ['Layanan surel', 'Lupa kata sandi', 'Wali murid lama', '', '']) +
        p('Tahan keinginan untuk mengisi sel kosong dengan dugaan. ' + b('Sel kosong adalah hasil kerjamu') + ', sama berharganya dengan sel yang terisi. Isian “mungkin bendahara” akan dibaca orang lain sebagai “bendahara”.') +
        p('Baca tabelnya menurun, kolom demi kolom. Tiga kali nama wali murid lama muncul, dan kolom terakhir kosong pada empat baris. Dua pola itu tidak terlihat ketika informasinya masih tersebar di kotak surel dan ingatan orang, padahal semua datanya sudah ada sejak dulu.') },
      { id: 'ubah', title: 'Menit 22–28: ubah kekosongan menjadi tugas', body:
        p('Baca tabelnya sekali lagi dan pilih paling banyak tiga tugas. Pakai urutan ini: hal yang tidak ada pemegangnya, lalu yang tanggalnya paling dekat, lalu yang mati tanpa tanda.') +
        ol('Minta wali murid lama menambahkan satu pengurus ke akun server dan penyimpanan. Ini didahulukan, karena tiga baris bertumpu pada satu orang yang sudah tidak terlibat.',
          'Cari tahu siapa pemilik akun toko aplikasi. Tanpanya, tidak ada perbaikan yang bisa sampai ke HP orang tua.',
          'Buat pengumuman uji setiap Senin ke dua HP pengurus, sebagai tanda untuk notifikasi.') +
        p('Sisanya boleh menunggu. Daftar yang menghasilkan tiga tugas akan dikerjakan. Daftar yang menghasilkan tujuh belas tugas akan disimpan dengan rapi.') +
        anatomy('Pesan meminta akses', 'Ramah, jelas, dan mudah dikerjakan dalam sekali duduk.',
          ['Halo, terima kasih aplikasinya masih kami pakai tiap hari.', 'Hubungan baik lebih dulu. Ia sudah menolong gratis.'],
          ['Boleh tambahkan surel pengurus ini ke akun server dan penyimpanan?', 'Satu permintaan spesifik, tanpa meminta kata sandinya.'],
          ['Kalau sempat sebelum Jumat, kami bantu lewat telepon.', 'Ada waktu dan ada tawaran bantuan.']) +
        p('Kalau pemegang akun tidak bisa dihubungi, catat juga itu sebagai tugas tersendiri, karena memulihkan akses lewat penyedia biasanya makan waktu lama dan butuh bukti kepemilikan.') },
      { id: 'tutup', title: 'Menit 28–30: tutup dengan rapi', body:
        checks('Sebelum pengatur waktu berbunyi',
          'Keempat pintu sudah dibuka, atau dicatat sebagai tidak punya akses.',
          'Sel yang tidak diketahui dibiarkan kosong.',
          'Tidak ada kata sandi di dalam tabel.',
          'Maksimal tiga tugas, masing-masing dengan nama dan tanggal.',
          'Tanggal pembuatan tertulis di atas, dan dua orang bisa membukanya.') },
      { id: 'batas', title: 'Kalau tiga puluh menit tidak cukup', body:
        p('Untuk aplikasi besar dengan banyak tim, waktu ini hanya cukup bagi satu alur, misalnya pembayaran. Lakukan per alur, lalu gabungkan. Jangan menunggu satu hari kosong untuk mendata semuanya, karena hari itu jarang datang.',
          'Untuk aplikasi yang akan ditutup sebentar lagi, balik tujuannya. Pakai daftar yang sama untuk memastikan semua langganan, kunci, dan data dihentikan dengan bersih. Yang terlupakan di sana akan tetap menagih setiap bulan.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w35-24-ketergantungan-paling-mengejutkan',
    title: 'Ketergantungan Apa yang Paling Mengejutkanmu?',
    excerpt: 'Laptop tua di bawah meja, surel mantan karyawan, atau kartu yang akan diganti bank. Pertanyaan pemandu untuk menemukan tumpuan tersembunyi.',
    tags: ['Refleksi', 'Perawatan'],
    lead: 'Di bawah sebuah meja ada laptop tua dengan kertas bertuliskan “JANGAN DIMATIKAN”. Semua orang mematuhinya. Tidak ada yang ingat apa yang akan terjadi kalau dilanggar.',
    sections: [
      { id: 'bentuk', title: 'Kejutan punya beberapa wajah', body:
        p('Ketergantungan yang mengejutkan jarang berupa teknologi canggih. Biasanya sesuatu yang dipasang sebagai jalan sementara, lalu semua orang membangun kebiasaan di atasnya. Apakah salah satunya mirip dengan yang ada di sekitarmu?') +
        ul(b('Benda.') + ' Komputer, modem, atau stopkontak yang tidak boleh disentuh.',
          b('Akun.') + ' Layanan penting yang terdaftar atas surel pribadi seseorang.',
          b('Orang.') + ' Satu-satunya yang tahu urutan menyalakan ulang.',
          b('Kebiasaan.') + ' Seseorang menyalin berkas setiap pagi, dan tidak pernah menyebutnya sebagai tugas.',
          b('Kebaikan.') + ' Layanan gratis milik teman yang dipakai tanpa perjanjian apa pun.') },
      { id: 'tanya', title: 'Pertanyaan untuk memancingnya keluar', body:
        p('Kejutan tidak akan muncul bila kamu bertanya “kita bergantung pada apa?”. Orang akan menjawab dengan yang sudah mereka ketahui. Coba yang ini, untuk dirimu sendiri lalu untuk rekanmu:') +
        ol('Kalau kantor pindah gedung besok, benda apa yang harus dipindahkan paling hati-hati?',
          'Kalau satu orang tidak bisa dihubungi selama sebulan, pekerjaan apa yang berhenti?',
          'Kalau semua kartu pembayaran kantor diganti hari ini, apa yang ikut mati?',
          'Apa yang kamu kerjakan rutin dan belum pernah kamu ceritakan, karena rasanya terlalu sepele?',
          'Apa yang dulu dipasang dengan kata “sementara” dan masih ada?') +
        p('Perhatikan pertanyaan yang membuatmu tertawa kecil atau langsung menyebut satu nama. Tawa itu biasanya tanda kamu sudah lama tahu, hanya belum pernah menuliskannya.') +
        p('Beri waktu untuk menjawab. Jawaban pertama biasanya hal yang sudah dikenal semua orang. Yang mengejutkan muncul setelah jeda, sering diawali kata “eh, sebenarnya”. Kalau kamu mengajukan pertanyaan ini dalam rapat, minta orang menuliskannya dulu supaya yang pendiam juga terdengar.') },
      { id: 'arti', title: 'Membaca jawabanmu', body:
        quad('Seberapa genting temuanmu?', 'Kotak yang disorot perlu dibicarakan dengan orang lain secepatnya.',
          ['Mudah diganti', 'Sulit diganti'], ['Banyak yang bertumpu', 'Sedikit yang bertumpu'],
          [['Pindahkan segera', 'Tugas malam di laptop tua'], ['Bicarakan sekarang', 'Akun atas nama mantan rekan'], ['Santai', 'Printer cadangan'], ['Catat', 'Alat ukur langka']]) +
        table(['Kalau yang muncul...', 'Coba tanyakan lebih jauh'],
          ['Sebuah benda', 'Apa yang dikerjakannya, dan bisakah dijalankan di tempat yang diawasi?'],
          ['Seorang manusia', 'Apakah ia ingin terus memegangnya, dan siapa yang bisa belajar darinya?'],
          ['Tidak ada sama sekali', 'Kepada siapa pertanyaan ini belum diajukan? Bagian keuangan dan admin sering tahu lebih banyak.']) +
        p('Pikirkan juga berapa lama hal itu sudah menopang pekerjaan orang. Tumpuan yang bertahan lima tahun tanpa masalah tidak otomatis aman, karena benda menua dan orang berpindah. Lamanya justru menunjukkan seberapa banyak kebiasaan yang telah tumbuh di atasnya, dan itu yang membuat penggantiannya perlu dilakukan pelan-pelan.') },
      { id: 'hormat', title: 'Hati-hati saat menemukannya', body:
        p('Di balik setiap solusi aneh ada orang yang pernah menyelesaikan masalah dengan alat yang tersedia. Laptop di bawah meja itu mungkin dipasang dalam satu malam supaya gaji bisa dibayarkan keesokan harinya. Bertahan lima tahun adalah pencapaian, walaupun tidak direncanakan.',
          'Kalau kamu membuka obrolan dengan “siapa yang memasang ini?”, orang akan berhenti bercerita. Cerita itulah yang kamu perlukan untuk menggantinya dengan aman.') +
        chat('Membuka cerita', 'Nada yang ingin tahu menghasilkan lebih banyak informasi.',
          { who: 'Kamu', text: 'Laptop di bawah meja itu dulu menyelamatkan apa, ya?', me: true },
          { who: 'Admin', text: 'Oh, itu yang kirim laporan stok ke pusat. Tiap jam enam pagi.' },
          { who: 'Kamu', text: 'Kalau laptopnya mati, pusat tahu dari mana?', me: true },
          { who: 'Admin', text: 'Biasanya mereka telepon saya... siangnya.' }) +
        p('Empat baris percakapan sudah memberimu fungsinya, jadwalnya, penerimanya, dan tanda kalau mati. Lebih lengkap daripada membongkar laptopnya.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Ajukan pertanyaan nomor empat kepada satu orang di luar tim teknis: “Apa yang kamu kerjakan rutin supaya sistem ini tetap jalan?” Dengarkan sampai selesai. Lalu tulis satu baris berisi nama hal itu, siapa yang memegang, dan apa yang terjadi kalau berhenti.') +
        quote('“[Hal ini] dikerjakan [siapa] setiap [kapan]. Kalau berhenti, [akibatnya], dan yang pertama tahu adalah [siapa].”') +
        p('Jangan memperbaikinya hari ini juga. Mengganti tumpuan lama tanpa memahaminya sering menimbulkan kerusakan baru. Untuk sekarang cukup buat ia terlihat, dan beri tahu orangnya bahwa pekerjaan sunyi itu penting.',
          'Kalau yang kamu temukan adalah dirimu sendiri, yaitu semuanya bertumpu padamu, langkahnya berbeda sedikit. Pilih satu hal, tuliskan caranya, lalu minta orang lain menjalankannya sambil kamu hanya menonton.') +
        p('Setelah kalimatnya jadi, bacakan kembali kepada orang yang bercerita. Ia hampir pasti akan mengoreksi satu bagian kecil, misalnya bahwa pada akhir bulan caranya berbeda. Koreksi kecil seperti itu sulit ditemukan dengan cara lain, dan sering menjadi bagian yang paling menentukan ketika suatu hari pekerjaannya harus dipindahkan.') },
    ],
  },
];
