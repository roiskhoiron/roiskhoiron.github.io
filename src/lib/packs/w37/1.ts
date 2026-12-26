import { p, ul, ol, b, quote, table, vs, checks, story, chat, fig, node, arr, row, anatomy, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w37-01-kabar-penting-di-tumpukan-promosi',
    title: 'Kabar Penting yang Mati di Tumpukan Promosi',
    excerpt: 'Pemberitahuan perubahan aturan sering sampai tepat waktu, ke alamat yang benar, lalu tidak dibaca siapa pun. Begini cara jalurnya putus dan cara menyambungnya.',
    tags: ['Kebijakan', 'Kerja Tim'],
    lead: 'Aplikasimu bergantung pada belasan pihak yang tidak pernah kamu temui. Mereka semua punya cara memberi kabar, dan hampir semuanya bermuara di satu kotak surel yang entah kapan terakhir dibuka.',
    sections: [
      { id: 'sampai', title: 'Suratnya sampai, kabarnya tidak', body:
        p('Ambil contoh aplikasi perpustakaan kota. Warga memakainya untuk mencari buku dan memperpanjang pinjaman. Di belakangnya ada akun toko aplikasi, nama domain, server sewaan, layanan pengirim SMS, dan gerbang pembayaran untuk denda.',
          'Suatu hari layanan SMS mengirim surel: format permintaan lama akan dimatikan, silakan pindah sebelum tanggal yang tertera. Surel itu mendarat di alamat admin perpustakaan, di antara penawaran paket hemat dan laporan otomatis harian. Dua pengingat menyusul. Tidak ada yang membukanya.',
          'Dari sisi pengirim, semuanya beres. Surat terkirim, tidak ada pesan gagal, tenggat sudah disebut. Dari sisi perpustakaan, perubahan itu belum pernah ada. Dua kenyataan ini berjalan berdampingan sampai tanggalnya tiba, lalu kode masuk berhenti terkirim ke HP warga dan semua orang bertanya apa yang rusak.') },
      { id: 'putus', title: 'Empat tempat jalurnya bisa putus', body:
        p('Mudah menyebut kejadian ini sebagai kelalaian. Kalau dirunut, kabar itu harus melewati beberapa sambungan, dan setiap sambungan bisa lepas tanpa suara.') +
        fig('Perjalanan satu pemberitahuan', 'Bagian yang disorot paling sering lepas, karena tidak ada mesin yang memeriksanya.',
          row(node('Terkirim', 'ke alamat terdaftar'), arr(), node('Terbuka', 'ada yang membaca', true), arr(), node('Dipahami', 'ada yang menilai dampaknya'), arr(), node('Dicatat', 'masuk daftar kerja'))) +
        ul(b('Alamatnya usang.') + ' Terdaftar atas nama orang yang sudah pindah, atau domain lama yang tidak diperpanjang.',
          b('Alamatnya hidup, pembacanya tidak.') + ' Kata sandinya ada di berkas bersama, dan semua orang mengira orang lain yang membuka.',
          b('Terbaca sepintas.') + ' Judulnya resmi, isinya panjang, kalimat pentingnya ada di paragraf keempat.',
          b('Dipahami, lalu menguap.') + ' Orang yang membaca tahu itu penting, tetapi tidak menuliskannya di tempat tim bekerja.') +
        p('Memperbaiki satu sambungan saja tidak cukup. Alamat baru tanpa pembaca hanya memindahkan tumpukan.') +
        p('Coba letakkan kasus perpustakaan di gambar tadi. Suratnya terkirim, jadi kotak pertama lolos. Kotak kedua gagal, dan karena itu dua kotak terakhir tidak pernah sempat diuji. Andaikan surat itu dibuka pun, belum tentu pembacanya tahu bahwa aplikasi masih memakai format lama. Pengetahuan itu ada di kepala orang lain.') },
      { id: 'rupa', title: 'Kenapa surat penting tampak seperti iklan', body:
        p('Pengirim yang sama biasanya mengirim dua jenis surat: ajakan membeli dan pemberitahuan wajib. Nama pengirimnya mirip, logonya sama, tata letaknya sama. Setelah puluhan kali menghapus ajakan, tanganmu terlatih menghapus keduanya.',
          'Bahasanya juga cenderung halus. “Kami melakukan pembaruan pada kebijakan kami” terdengar seperti kabar baik, padahal beberapa baris di bawahnya bisa tertulis bahwa pembaruan aplikasimu akan ditahan. Jadi jangan menilai dari nada. Cari tiga hal: ada tanggal atau tidak, ada tindakan yang diminta atau tidak, dan apa yang terjadi kalau didiamkan.') +
        table(['Potongan surat', 'Yang perlu kamu tangkap'],
          ['“Sebelum tanggal…”', 'Ada tenggat. Salin tanggalnya persis.'],
          ['“Tindakan diperlukan”', 'Ada pekerjaan untukmu, sekecil apa pun.'],
          ['“Dapat terpengaruh”', 'Ada akibat yang belum pasti kena. Periksa.'],
          ['“Kami dengan senang hati…”', 'Umumnya aman dilewati.']) },
      { id: 'sambung', title: 'Menyambungnya kembali', body:
        p('Perpustakaan tadi tidak membutuhkan alat baru. Ada tiga keputusan kecil yang mengubah keadaan.') +
        ol('Semua akun layanan memakai satu alamat milik lembaga, sehingga pergantian pegawai tidak memutus jalur.',
          'Alamat itu diteruskan ke dua orang bernama. Dua, supaya cuti satu orang tidak membuat jalurnya mati.',
          'Setiap surat yang memuat tanggal dan tindakan dipindahkan ke daftar kerja hari itu juga, lengkap dengan tautan ke surat aslinya.') +
        p('Langkah ketiga paling sering diabaikan. Kotak surel dirancang untuk menerima, jadi apa pun yang ditinggal di sana akan terdorong turun oleh surat berikutnya. Begitu isinya pindah ke daftar kerja, ia bisa diberi pemilik dan dibicarakan dengan orang lain.',
          'Penyaring otomatis boleh membantu, misalnya memberi label pada surat dari akun toko dan domain. Hanya saja, jangan biarkan penyaring itu memindahkan suratnya ke folder yang tidak pernah dibuka. Kamu akan membuat tumpukan kedua yang lebih rapi.') },
      { id: 'cukup', title: 'Seberapa serius ini perlu diurus', body:
        p('Kalau kamu mengelola satu aplikasi sendirian dan surelnya masuk ke kotak pribadimu, kamu sudah punya pembaca. Cukup biasakan memeriksa surat dari layanan yang menopang aplikasimu sekali seminggu.',
          'Aturan yang lebih resmi mulai perlu ketika ada lebih dari satu orang, ketika akun dibuat oleh seseorang yang mungkin pindah, atau ketika aplikasimu dipakai orang untuk bekerja. Di titik itu, kabar yang tidak terbaca punya korban yang nyata.',
          'Surel juga hanya salah satu pintu. Sebagian penyedia lebih rajin menulis di dasbor atau halaman pengumuman. Jadi saat membuka dasbor untuk urusan lain, sempatkan melihat lonceng kecil di sudutnya.',
          'Untuk memulai, pilih satu layanan yang paling membuatmu repot kalau mati. Cari tahu ke alamat mana ia mengirim kabar, lalu tanyakan siapa yang terakhir membukanya. Kalau jawabannya diam sejenak lalu “kayaknya…”, kamu sudah menemukan sambungan yang lepas.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w37-02-mencari-kuitansi-menemukan-tenggat',
    title: 'Mencari Kuitansi, Menemukan Tenggat',
    excerpt: 'Kamu membuka kotak surel bersama untuk urusan sepele dan menemukan peringatan berbulan-bulan lalu. Ini yang perlu dilakukan dalam sepuluh menit pertama.',
    tags: ['Kebijakan', 'Prioritas'],
    lead: 'Bagian keuangan meminta satu bukti bayar. Kamu menggulir ratusan surat bertulisan tebal, lalu jarimu berhenti di satu judul yang tidak berbunyi seperti iklan.',
    sections: [
      { id: 'temuan', title: 'Bentuk temuannya hampir selalu sama', body:
        p('Kamu sedang tidak mencari masalah. Kamu mencari kuitansi, kode verifikasi, atau alamat penagihan. Pekerjaannya ingin cepat selesai, jadi matamu bergerak cepat.') +
        anatomy('Judul yang membuatmu berhenti', 'Contoh judul. Setiap potongan menjawab pertanyaan yang berbeda.',
          ['Perubahan aturan izin lokasi:', 'Topiknya. Periksa apakah aplikasimu menyentuhnya.'],
          ['mohon tindakan', 'Ada yang diminta darimu, jadi ini lebih dari sekadar kabar.'],
          ['sebelum tanggal yang tertera', 'Ada batas waktu, dan batas itu berjalan sejak surat dikirim.']) +
        p('Lalu kamu melihat tanggal kirimnya. Hampir empat bulan lalu. Reaksi pertama biasanya rasa panas di wajah, disusul keinginan menutup surat itu dan berharap orang lain yang menemukannya.') +
        p('Kalau aplikasimu dipakai orang untuk bekerja, misalnya petugas parkir yang mencatat kendaraan sepanjang hari, bayangan akibatnya langsung ramai. Pembaruan tertahan, petugas menelepon, atasan bertanya. Bayangan itu wajar, tetapi belum tentu benar. Kamu baru membaca judulnya.') },
      { id: 'sedang', title: 'Yang sebenarnya sedang terjadi', body:
        p('Surat tadi memberimu dua kabar sekaligus. Yang pertama soal aturan. Yang kedua lebih besar: selama empat bulan, jalur kabar ke timmu putus. Kalau satu surat terlewat, sangat mungkin ada surat lain dari layanan lain yang bernasib sama.',
          'Kabar kedua ini mudah luput karena tenggat di depan mata menyita semua perhatian. Catat saja dulu di kertas, “jalur surel putus”, dan kembali ke sana setelah api pertama terkendali.') +
        p('Ada satu pertanyaan yang membantu menenangkan: apakah keadaanmu sekarang lebih buruk daripada satu jam lalu? Tidak. Tenggatnya sudah berjalan sejak dulu, dan satu-satunya yang berubah adalah sekarang ada orang yang tahu. Kamu baru saja mendapatkan kembali sisa waktunya, berapa pun itu.') },
      { id: 'tanda', title: 'Tanda awal yang bisa dibaca sebelum kejadian', body:
        ul('Untuk masuk ke kotak surelnya, kamu harus bertanya kata sandi ke tiga orang.',
          'Kode verifikasi masuknya terkirim ke nomor HP yang tidak dikenali siapa pun.',
          'Jumlah surat belum dibaca hanya bertambah dari bulan ke bulan.',
          'Nama di profil akunnya milik orang yang sudah tidak bekerja di sana.') +
        p('Kalau dua dari empat tanda ini cocok, anggap ada surat yang terlewat meskipun kamu belum menemukannya.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Tahan keinginan untuk langsung membuka kode. Menit-menit ini dipakai agar temuanmu tidak kembali tenggelam.') +
        story('Dari terkejut sampai tercatat', 'Pembagian menitnya contoh. Simpan suratnya sebelum menilai isinya.',
          { at: 'Menit 0–2', title: 'Amankan suratnya', text: 'Beri bintang, teruskan ke surelmu sendiri, salin tautannya.' },
          { at: 'Menit 2–5', title: 'Cari tiga hal', text: 'Tanggal terakhir, tindakan yang diminta, akibat kalau diam.', tag: 'inti' },
          { at: 'Menit 5–7', title: 'Cari saudaranya', text: 'Cari nama pengirim yang sama. Pengingat berikutnya bisa memuat tanggal baru.' },
          { at: 'Menit 7–9', title: 'Kabari satu orang', text: 'Sebut isinya dan kapan kamu memberi penilaian.', mood: 'up' },
          { at: 'Menit 10', title: 'Tulis tiketnya', text: 'Lengkap dengan tanggal dari surat, walaupun taksirannya masih kosong.', mood: 'up' }) +
        p('Menit kelima layak diperhatikan. Tenggat kadang diundur, kadang dimajukan, dan surat pertama tidak akan ikut berubah. Selalu cocokkan dengan pengumuman terbaru di situs penyedianya.') },
      { id: 'kabar', title: 'Mengabarkan tanpa mencari terdakwa', body:
        p('Pesan pertamamu menentukan arah pembicaraan. Kalau dibuka dengan “siapa yang pegang surel ini?”, satu jam berikutnya habis untuk pembelaan. Bandingkan dengan ini:') +
        quote('“Aku menemukan pemberitahuan dari toko aplikasi soal izin lokasi. Tenggatnya [tanggal]. Kalau lewat, pembaruan aplikasi bisa tertahan. Aku belum tahu besar pekerjaannya, besok siang kukabari. Suratnya kulampirkan.”') +
        p('Pesan itu memuat fakta, akibat, dan waktu kabar berikutnya. Pertanyaan soal mengapa suratnya terlewat tetap penting, dan lebih mudah dijawab jujur ketika tidak ada yang merasa sedang diadili.') },
      { id: 'kecil', title: 'Kalau ternyata tidak genting', body:
        p('Ada kemungkinan suratnya tidak berlaku untukmu. Aplikasimu tidak memakai fitur itu, aturannya hanya untuk wilayah tertentu, atau seseorang sudah mengurusnya dan lupa menandai surat. Bagus. Tutup dengan satu kalimat tertulis: sudah diperiksa, tidak terdampak, karena apa.',
          'Kalimat itu menghemat waktu orang berikutnya yang menemukan surat yang sama. Tanpa catatan, ia akan mengulangi kepanikanmu dari menit nol.',
          'Kalau tenggatnya sudah lewat, urutannya sedikit berbeda. Masuk dulu ke dasbor akunnya dan lihat keadaannya sekarang: ada yang tertahan, dibatasi, atau masih berjalan biasa. Banyak penyedia menyediakan jalur perpanjangan atau banding, dan jalur itu lebih berguna bila dibuka hari ini.',
          'Setelah semuanya tercatat, kirim juga kuitansi yang tadi kamu cari. Orang keuangan masih menunggu, dan itulah alasanmu membuka kotak surel ini.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w37-03-alamat-bersama-tanpa-pembaca',
    title: 'Milik Bersama, Dibaca Tidak Seorang Pun',
    excerpt: 'Alamat surel tim terasa aman karena banyak yang bisa membukanya. Justru di situ masalahnya: akses yang dibagi rata tidak menghasilkan orang yang bertugas.',
    tags: ['Tanggung Jawab', 'Kerja Tim'],
    lead: 'Delapan orang punya kata sandinya. Kalau kamu bertanya siapa yang membacanya kemarin, delapan orang itu akan saling menoleh.',
    sections: [
      { id: 'beda', title: 'Bisa membuka dan bertugas membuka', body:
        p('Alamat bersama biasanya lahir dari niat baik. Tim tidak ingin bergantung pada satu orang, jadi dibuatlah satu kotak yang bisa diakses semua anggota. Risiko “hanya si A yang tahu kata sandinya” memang hilang.',
          'Yang luput, akses dan tugas adalah dua hal berbeda. Akses menjawab siapa yang ' + b('boleh') + ' membuka. Tugas menjawab siapa yang ' + b('akan ditanya') + ' kalau kotak itu tidak dibuka. Alamat bersama membagikan yang pertama dan diam-diam menghapus yang kedua.') +
        vs('Dua cara membagi kotak surel', 'Akses saja', 'Akses dan nama',
          ['Semua boleh membuka', 'Semua boleh, dua orang wajib'], ['Tidak dibuka, tidak terasa', 'Tidak dibuka, ada yang ditanya'], ['Orang pindah, tidak ada yang sadar', 'Orang pindah, namanya diganti'], ['Surat ditandai dibaca, lalu diam', 'Surat ditutup dengan catatan']) +
        p('Pemisahan ini juga menjelaskan kenapa menambah orang ke daftar akses hampir tidak pernah memperbaiki keadaan. Orang baru itu mendapat izin membuka. Tidak ada yang memberinya alasan untuk melakukannya pada hari tertentu.') },
      { id: 'mengapa', title: 'Mengapa orang baik pun melewatkannya', body:
        p('Bayangkan kamu membuka kotak itu dan melihat surat resmi dari penyedia domain. Kamu programmer tampilan. Pikiran yang muncul wajar sekali: pasti sudah ada yang mengurus, namaku juga tidak disebut, lagi pula suratnya sudah seminggu. Kamu menutupnya.',
          'Tujuh orang lain berpikir persis sama. Masing-masing mengambil keputusan yang masuk akal dari tempatnya berdiri, dan hasil gabungannya adalah tidak ada tindakan. Dorongan ini makin kuat ketika jumlah orangnya bertambah, karena makin mudah membayangkan seseorang yang lebih cocok.',
          'Yang membuatnya licin, membaca meninggalkan jejak yang menyesatkan. Begitu suratnya dibuka, tulisannya tidak lagi tebal. Orang kedua melihat surat itu sudah dibaca dan menyimpulkan sudah ditangani.') },
      { id: 'lain', title: 'Kotak saran di lobi sekolah', body:
        p('Pola yang sama tampak pada kotak saran di lobi sekolah. Kotaknya kokoh, ada kunci dan kertasnya. Orang tua murid menulis bahwa pagar samping rusak. Berbulan-bulan kemudian pagar itu masih rusak, dan pihak sekolah dengan tulus berkata belum pernah mendengar keluhan.',
          'Kotaknya bekerja sempurna sebagai wadah. Yang tidak pernah ditentukan adalah siapa membukanya, hari apa, dan ke mana isinya dibawa. Sekolah yang menulis “dibuka setiap Jumat oleh wakil kepala bidang sarana” di bagian depan kotak itu tidak mengubah kotaknya sama sekali, tetapi keluhan berikutnya punya jalan keluar.') +
        iceberg('Satu alamat surel tim', 'Membuat alamatnya butuh beberapa menit. Yang di bawah air harus diputuskan bersama.', 'Alamat yang aktif',
          'Siapa yang membuka', 'Seberapa sering', 'Siapa penggantinya saat cuti', 'Ke mana surat penting dipindah') },
      { id: 'dua', title: 'Kenapa dua nama', body:
        p('Satu nama memberi kejelasan, tetapi rapuh. Orangnya sakit, cuti panjang, atau pindah, dan jalurnya putus lagi. Lima nama mengembalikanmu ke keadaan awal. Dua nama biasanya cukup asalkan giliran mereka jelas: orang ini pekan ganjil, orang itu pekan genap.',
          'Hindari susunan “berdua bareng-bareng”. Pada setiap hari tertentu, harus ada tepat satu orang yang bisa menjawab “aku” ketika ditanya siapa pembacanya. Orang kedua adalah cadangan yang tahu bahwa dirinya cadangan.',
          'Pembaca juga tidak harus menjadi orang yang mengerjakan. Tugasnya memilah: buang, arsipkan, atau pindahkan ke daftar kerja dan kabari orang yang tepat. Memisahkan kedua peran ini membuat tugasnya ringan, sehingga ada orang yang mau memegangnya.') },
      { id: 'retak', title: 'Kapan aturan ini tidak diperlukan', body:
        ul('Kotak surelnya punya antrean kerja sendiri, misalnya sistem layanan pelanggan yang membagikan setiap surat ke petugas. Penugasannya sudah terjadi di sana.',
          'Isinya memang hanya arsip, seperti salinan laporan otomatis yang juga tampil di dasbor. Kalau tidak dibaca, tidak ada yang rugi.',
          'Timnya satu orang. Pembacanya sudah pasti, tinggal kebiasaannya.') +
        p('Ada satu keadaan lagi ketika dua nama pun tidak menolong: ketika pembacanya tidak punya wewenang memindahkan pekerjaan ke daftar tim. Ia membaca, mengabarkan, dan tidak digubris. Kalau itu yang terjadi, urusannya sudah berpindah ke cara tim menerima pekerjaan dari luar.') },
      { id: 'uji', title: 'Satu uji sederhana', body:
        p('Pilih alamat bersama yang dipakai timmu, lalu tanyakan di grup: “Siapa yang bertugas membaca alamat ini pekan ini?” Perhatikan jawabannya. Sebuah nama berarti aman. Penjelasan panjang, nama orang yang sudah keluar, atau hening berarti alamat itu sedang tidak punya pembaca.',
          'Setelah dapat dua nama, tulis di tempat yang terlihat, misalnya di deskripsi grup atau halaman tim. Nama yang hanya disepakati lisan akan hilang bersama perpindahan orang berikutnya.') +
        p('Lakukan pertanyaan yang sama untuk wadah bersama lain: grup pengaduan, formulir masukan, atau papan tugas tanpa kolom pemilik. Gejalanya serupa, dan obatnya juga.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w37-04-kalau-penting-pasti-ditelepon',
    title: 'Mitos: “Kalau Memang Penting, Pasti Ada yang Menelepon”',
    excerpt: 'Telepon yang diam sering dibaca sebagai tanda aman. Padahal penyedia layanan menganggap tugasnya selesai begitu surel terkirim. Apa yang sebaiknya kamu pegang?',
    tags: ['Kebijakan', 'Risiko'],
    lead: 'Tidak ada kabar berarti kabar baik. Pepatah itu cocok untuk anak yang merantau, dan berbahaya untuk akun yang menopang aplikasimu.',
    sections: [
      { id: 'wajar', title: 'Kenapa keyakinan ini terasa masuk akal', body:
        p('Pengalaman sehari-hari mengajarkannya. Bank menelepon ketika ada transaksi mencurigakan. Sekolah menelepon ketika anak demam. Kurir menelepon ketika rumahmu tidak ketemu. Hal mendesak datang dengan suara, dan hal yang datang tanpa suara boleh menunggu.',
          'Di tempat kerja, pola itu diperkuat. Klien yang marah akan menelepon. Atasan yang butuh cepat akan berdiri di samping mejamu. Wajar kalau kamu menganggap toko aplikasi atau penyedia domain akan berlaku sama.',
          'Bedanya ada pada jumlah. Klien punya beberapa rekanan. Penyedia layanan besar mengurus akun dalam jumlah yang tidak mungkin ditelepon satu per satu.') },
      { id: 'dari-sana', title: 'Dilihat dari meja pengirim', body:
        p('Cobalah duduk di kursi mereka sebentar. Ada aturan baru, dan semua pemilik akun harus tahu. Mereka menulis halaman pengumuman, memasang pemberitahuan di dasbor, mengirim surel, lalu mengirim pengingat. Setelah itu kewajiban memberi tahu dianggap terpenuhi, dan sistem otomatis akan menjalankan aturannya pada tanggal yang disebut.') +
        chat('Percakapan yang tidak pernah terjadi', 'Dialog bayangan. Kedua pihak merasa sudah benar.',
          { who: 'Penyedia', text: 'Kami sudah mengirim tiga surel dan memasang pemberitahuan di dasbor.' },
          { who: 'Kamu', text: 'Tapi tidak ada yang menghubungi kami.', me: true },
          { who: 'Penyedia', text: 'Itu tadi cara kami menghubungi.' }) +
        p('Baris terakhir itulah inti salah pahamnya. Kamu menunggu suara, sementara bagi mereka suara itu sudah diperdengarkan berkali-kali.') +
        p('Pikirkan pula apa yang mereka ketahui tentangmu. Bagi penyedia, akunmu adalah satu baris dengan alamat surel dan nomor yang mungkin sudah tidak aktif. Mereka tidak tahu bahwa kepala timmu yang lama sudah pindah, atau bahwa aplikasimu menopang antrean satu kantor. Orang yang bisa menghubungkan aturan baru dengan akibatnya hanya ada di pihakmu.') },
      { id: 'harga', title: 'Yang kamu bayar kalau percaya', body:
        p('Biayanya jarang langsung terlihat. Pada hari tenggat pun aplikasi sering masih berjalan, sehingga keyakinan tadi tampak terbukti benar. Baru saat kamu perlu merilis perbaikan, pintunya tertutup.',
          'Misalkan aplikasi antrean sebuah bank perkreditan kecil. Sertifikat, domain, dan akun tokonya terdaftar di satu alamat. Seseorang menemukan salah hitung bunga pada layar simulasi, dan perbaikannya selesai dalam sejam. Pembaruannya ditolak karena ada formulir kebijakan yang belum diisi sejak dua bulan sebelumnya. Sekarang ada dua pekerjaan yang saling menunggu: yang mendesak dan yang terlupakan.') +
        table(['Yang menghubungimu', 'Artinya'],
          ['Surel dan dasbor', 'Masih ada waktu untuk memilih cara'],
          ['Pembaruan ditolak', 'Pilihan tinggal sedikit'],
          ['Keluhan pengguna', 'Akibatnya sudah sampai ke luar']) +
        p('Kalau tidak membuka baris pertama, kamu akan tetap dihubungi. Hanya saja oleh baris kedua atau ketiga.') },
      { id: 'ganti', title: 'Pegangan yang lebih tepat', body:
        p('Ganti keyakinannya menjadi begini: ' + b('penyedia memberi tahu, dan aku yang menjemput kabarnya.') + ' Dari kalimat itu lahir beberapa kebiasaan yang murah:') +
        ul('Buka dasbor akun yang paling penting secara berkala, misalnya setiap Senin pertama, meskipun tidak ada keperluan.',
          'Kalau tersedia, isi lebih dari satu alamat kontak, dan pisahkan kontak teknis dari kontak penagihan.',
          'Ikuti halaman pengumuman resmi layanan yang benar-benar kamu gantungi. Dua atau tiga saja.',
          'Pastikan alamat pengirimnya tidak jatuh ke folder spam.') +
        p('Kebiasaan terakhir patut diuji sekali. Cari nama penyedia di folder spam kotak surelmu. Kadang kabar yang kamu tunggu sudah bertahun-tahun tinggal di sana.') },
      { id: 'benar', title: 'Kapan mitos ini ternyata benar', body:
        p('Ada hubungan di mana kamu memang akan ditelepon. Kontrak layanan tertentu menyertakan pendamping akun, dan tugas pendamping itu termasuk mengingatkanmu. Vendor lokal dengan sedikit pelanggan juga sering menelepon karena mereka mengenalmu.',
          'Kalau kamu berada dalam hubungan semacam itu, periksa kontraknya: apakah mengingatkan tenggat termasuk kewajiban mereka, atau sekadar kebaikan hati? Kebaikan hati bisa berhenti ketika orangnya pindah kerja.',
          'Hati-hati juga dengan arah sebaliknya. Telepon atau pesan mendadak yang mengaku dari penyedia layanan, mendesakmu bertindak saat itu juga, dan meminta kata sandi atau kode verifikasi adalah pola penipuan yang umum. Tutup, lalu masuk sendiri ke dasbor lewat alamat yang kamu ketik. Kabar yang asli akan menunggumu di sana.') },
      { id: 'coba', title: 'Buktikan sendiri', body:
        p('Buka satu dasbor yang jarang kamu kunjungi, mungkin penyedia domain atau pengirim notifikasi. Lihat bagian pemberitahuannya dan hitung berapa yang belum pernah kamu baca. Tidak perlu semuanya penting. Satu saja yang memuat tanggal sudah cukup untuk mengubah cara pandangmu terhadap telepon yang diam.') +
        p('Kalau ternyata semua sudah terbaca dan tidak ada tanggal yang terlewat, itu juga hasil yang baik. Sekarang kamu tahu keadaannya aman karena sudah memeriksa, dan keyakinan jenis ini jauh lebih kuat daripada sekadar tidak mendengar dering.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w37-05-peta-pembaca-setiap-akun',
    title: 'Buat Peta Pembaca untuk Setiap Akun Layanan',
    excerpt: 'Dalam satu sore, kamu bisa tahu ke mana setiap layanan mengirim kabar dan siapa yang membukanya. Panduan bertahap dengan contoh aplikasi klinik gigi.',
    tags: ['Dokumentasi', 'Kerja Tim'],
    lead: 'Sebelum menjanjikan tidak ada lagi surat yang terlewat, kamu perlu tahu berapa pintu yang dimiliki aplikasimu. Jumlahnya hampir selalu lebih banyak dari dugaan pertama.',
    sections: [
      { id: 'hasil', title: 'Hasil akhirnya satu tabel', body:
        p('Contoh yang dipakai di sini adalah aplikasi janji temu sebuah klinik gigi. Timnya tiga orang: kamu, seorang programmer lain, dan pengelola klinik. Tujuannya tabel pendek berisi akun, alamat terdaftar, pembaca utama, dan cadangan.',
          'Sediakan sekitar dua jam. Bagian yang lama biasanya masuk ke akun yang sudah lupa kata sandinya, dan itu sendiri sudah temuan yang berharga.') },
      { id: 'daftar', title: 'Langkah 1: daftar semua akun', body:
        p('Jangan mengandalkan ingatan. Telusuri tiga sumber yang meninggalkan jejak:') +
        ul(b('Tagihan.') + ' Mutasi kartu atau catatan keuangan setahun terakhir menunjukkan layanan berbayar, termasuk yang ditagih setahun sekali.',
          b('Kode dan pengaturan server.') + ' Cari alamat layanan luar yang dipanggil aplikasi.',
          b('Alur pengguna.') + ' Ikuti satu pasien dari mengunduh sampai mendapat pengingat, lalu catat setiap layanan yang tersentuh.') +
        p('Untuk klinik gigi, ingatan menghasilkan empat akun: dua toko aplikasi, server, dan domain. Setelah ditelusuri, muncul tiga lagi: pengirim SMS, layanan notifikasi, dan gerbang pembayaran uang muka.') +
        p('Tiga akun tambahan itu punya kesamaan: dipasang sekali saat aplikasi dibangun, lalu bekerja diam-diam. Layanan yang paling lancar justru paling mudah terlupakan. Tambahkan juga akun yang tidak menagih, seperti layanan peta atau analitik gratis, karena aturan mereka ikut berubah meskipun kamu tidak membayar.') },
      { id: 'alamat', title: 'Langkah 2: catat alamat yang terdaftar', body:
        p('Masuk ke setiap akun dan buka pengaturannya. Banyak layanan menyimpan beberapa alamat: pemilik, teknis, penagihan. Catat semuanya apa adanya, termasuk yang membuatmu meringis.') +
        table(['Akun', 'Alamat terdaftar', 'Dibuka pekan lalu?'],
          ['Toko aplikasi', 'admin@ klinik', 'Tidak ada yang yakin'],
          ['Domain', 'surel pribadi programmer lama', 'Tidak'],
          ['Server', 'admin@ klinik', 'Tidak ada yang yakin'],
          ['Pengirim SMS', 'surel pengelola', 'Ya'],
          ['Pembayaran', 'surel pengelola', 'Ya, hanya laporan harian']) +
        p('Kolom ketiga harus diisi dengan bertanya langsung kepada orangnya. “Kayaknya sih dibuka” ditulis sebagai tidak ada yang yakin.') +
        p('Tabel ini sudah bercerita banyak. Dua akun paling vital bergantung pada kotak yang tidak diyakini siapa pun, sedangkan akun pembayaran dibuka hanya untuk angka hariannya. Pengelola klinik tentu tidak akan mengenali pemberitahuan teknis, jadi ia perlu tahu kepada siapa surat semacam itu diteruskan.') },
      { id: 'pembaca', title: 'Langkah 3: pasang pembaca', body:
        p('Mulai dari baris yang paling mengkhawatirkan. Domain di surel pribadi mantan rekan berada di urutan teratas, sebab orang itu bisa kehilangan akses kapan saja, dan domain yang lepas menyeret situs sekaligus surel klinik.') +
        ol('Ganti alamat yang memakai surel pribadi menjadi alamat milik klinik. Beberapa penyedia meminta persetujuan dari alamat lama, jadi hubungi pemiliknya baik-baik.',
          'Buat penerusan otomatis dari admin@ ke dua orang yang masih aktif di tim.',
          'Tentukan siapa pembaca utama dan siapa cadangan, lalu tulis namanya di tabel.',
          'Simpan kata sandi dan kode pemulihan di pengelola kata sandi tim, sehingga akses tidak menempel pada satu HP.') +
        p('Saat memindahkan kepemilikan akun, jangan hapus akses lama sebelum yang baru terbukti bisa masuk. Urutan yang terbalik bisa mengunci semua orang di luar.') },
      { id: 'uji', title: 'Langkah 4: uji dengan surat sungguhan', body:
        p('Penerusan yang belum diuji hanyalah harapan. Kirim satu surel ke setiap alamat dari akun luar, dengan judul yang mudah dikenali, lalu minta kedua pembaca membalas tanpa kamu ingatkan.') +
        quote('Judul: “[Uji] Balas kalau ini sampai”', 'Isi: “Ini uji jalur kabar aplikasi klinik. Kalau kamu membaca ini, balas dengan jam terbacanya ya.”') +
        p('Catat berapa lama balasannya datang. Kalau surat uji baru terbaca lima hari kemudian, kamu tahu pemeriksaan mingguan lebih jujur daripada berharap dibuka setiap hari. Periksa juga folder spam di kedua penerima, karena surat terusan cukup sering dianggap mencurigakan oleh penyaring.') },
      { id: 'jaga', title: 'Agar tabelnya tidak basi', body:
        p('Tabel ini rusak pada dua kejadian: ada orang keluar, dan ada layanan baru. Kaitkan pembaruannya ke dua kejadian itu. Saat seseorang pamit, namanya dicari di tabel. Saat mendaftar layanan baru, barisnya ditambahkan sebelum layanannya dipakai di aplikasi.') +
        checks('Peta pembaca siap dipakai kalau',
          'Setiap layanan yang ditagih muncul di tabel.',
          'Tidak ada akun yang bergantung pada surel pribadi.',
          'Setiap baris punya satu pembaca utama dan satu cadangan.',
          'Surat uji sudah dibalas oleh keduanya.',
          'Tabelnya disimpan di tempat yang bisa dibuka seluruh tim.') +
        p('Aplikasi hobi dengan dua akun tidak butuh tabel. Cukup pastikan keduanya memakai surel yang kamu buka tiap hari. Kata sandi jangan pernah ditulis di tabel ini, karena berkas yang dibaca banyak orang adalah tempat terburuk untuk menyimpannya.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w37-06-surat-yang-terlambat-kamu-buka',
    title: 'Surat Mana yang Terlambat Kamu Buka?',
    excerpt: 'Hampir setiap orang pernah menemukan kabar penting setelah waktunya lewat. Telaah kejadianmu dengan lima pertanyaan, lalu pilih satu perbaikan yang masuk akal.',
    tags: ['Refleksi', 'Kebiasaan Kerja'],
    lead: 'Tagihan yang kedaluwarsa, undangan yang lewat, pemberitahuan yang baru terbaca setelah layanannya mati. Pilih satu yang paling kamu ingat, dan pegang selama beberapa menit.',
    sections: [
      { id: 'ingat', title: 'Mulai dari satu kejadian', body:
        p('Ambil kertas dan tulis satu surat, pesan, atau pemberitahuan yang terlambat kamu buka. Boleh urusan kerja, boleh urusan rumah. Pajak kendaraan, perpanjangan domain, jadwal imunisasi, perubahan aturan toko aplikasi, semuanya sah.',
          'Tulis tiga tanggal: kapan kabarnya dikirim, kapan kamu membukanya, dan kapan batasnya. Kalau tidak ingat persis, perkiraan saja. Jarak antara tanggal pertama dan kedua adalah bahan utama tulisan ini.',
          'Menuliskannya penting, sebab ingatan cenderung memadatkan cerita menjadi “aku lupa”. Lupa jarang menjadi satu-satunya penyebab, dan “jangan lupa lagi” jarang menjadi perbaikan yang bertahan.') +
        p('Kalau yang muncul justru beberapa kejadian sekaligus, pilih yang paling mengganggu, lalu catat sisanya di pojok kertas. Nanti kamu bisa melihat apakah polanya sama. Seseorang yang selalu terlambat membuka surat resmi punya masalah yang berbeda dari orang yang terlambat hanya ketika pekerjaannya sedang menumpuk.') },
      { id: 'lima', title: 'Lima pertanyaan', body:
        ol(b('Apa yang sedang kamu cari ketika menemukannya?') + ' Kalau kamu menemukannya karena kebetulan, berarti belum ada kebiasaan yang akan menemukannya lagi.',
          b('Sudah berapa kali kamu melihat judulnya sebelum membukanya?') + ' Lebih dari sekali berarti kabarnya sampai ke matamu dan kalah oleh sesuatu.',
          b('Apa yang membuatnya tampak tidak penting?') + ' Pengirimnya, bahasanya, atau letaknya di antara puluhan promosi?',
          b('Siapa lagi yang menerima kabar yang sama?') + ' Kalau ada, apa yang masing-masing pikirkan tentang yang lain?',
          b('Apa yang terjadi setelah kamu tahu?') + ' Kamu bertindak hari itu juga, atau menundanya untuk kedua kali?') +
        p('Jawab cepat, tanpa memperhalus. Kertas ini tidak perlu dilihat orang lain.') },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        p('Cocokkan jawaban yang paling kuat dengan tabel berikut. Hampir semua orang punya campuran, jadi pilih baris yang paling menyengat.') +
        table(['Kalau yang dominan…', 'Kemungkinan sebabnya', 'Yang layak dicoba'],
          ['Ketemu karena kebetulan', 'Tidak ada jadwal membuka', 'Satu waktu tetap setiap pekan'],
          ['Terlihat berkali-kali', 'Ditunda tanpa dicatat', 'Pindahkan ke daftar saat pertama terlihat'],
          ['Tampak seperti promosi', 'Kotaknya terlalu ramai', 'Berhenti berlangganan sepuluh pengirim'],
          ['Orang lain juga menerima', 'Tidak ada yang bertugas', 'Sepakati satu nama'],
          ['Tahu, lalu diam', 'Pekerjaannya terasa besar atau memalukan', 'Kabari satu orang lebih dulu']) +
        p('Baris terakhir sering paling berat diakui. Surat yang sudah lama terlewat membawa rasa malu, dan rasa malu membuat orang menutupnya lagi. Setiap hari tambahan membuat pengakuannya makin sulit. Memberi tahu satu orang memutus lingkaran itu, walaupun belum ada solusinya.') },
      { id: 'dua-sisi', title: 'Balik posisinya', body:
        p('Sekarang ingat kabar penting yang pernah kamu kirim dan tidak terbaca. Pengumuman server mati, perubahan jadwal, format berkas baru. Mungkin kamu menulis panjang, menaruh tanggalnya di paragraf ketiga, lalu kesal karena tidak ada yang bersiap.') +
        vs('Judul yang sama-sama jujur', 'Mudah terlewat', 'Mudah ditangkap',
          ['Pembaruan layanan kami', 'Tindakan: ganti format sebelum 12 Mei'], ['Info penting', 'Server mati Sabtu 22.00 sampai 23.00'], ['Sosialisasi formulir baru', 'Formulir lama ditolak mulai Senin']) +
        p('Melihat dari dua sisi membuatmu lebih lunak terhadap diri sendiri sekaligus lebih teliti sebagai pengirim. Taruh tanggal dan tindakan di judul. Orang yang membacanya sepintas di antrean kasir pun akan menangkap intinya.') },
      { id: 'jujur', title: 'Yang tidak perlu kamu sesali', body:
        p('Sebagian kabar memang boleh terlewat. Kalau akibatnya kecil dan mudah dibetulkan, mengejar semuanya akan menghabiskan perhatian yang lebih berguna di tempat lain. Tujuan telaah ini adalah menemukan kelas kabar yang tidak boleh terlewat, lalu memberinya jalur yang lebih baik.',
          'Uji dengan satu pertanyaan: seandainya kabar itu terlewat dua kali, siapa yang rugi? Kalau jawabannya hanya kamu dan sedikit uang, biarkan. Kalau jawabannya pasien, pembeli, atau rekan yang tidak bisa bekerja, kabar itu perlu nama dan jadwal.') +
        p('Lepaskan juga keinginan untuk membaca semuanya tepat waktu. Orang yang mencoba begitu biasanya bertahan beberapa hari, lalu kembali ke keadaan semula dengan rasa bersalah tambahan.') },
      { id: 'langkah', title: 'Satu langkah sebelum hari ini selesai', body:
        p('Pilih satu dari kolom kanan tabel tadi. Satu saja, yang bisa kamu lakukan dalam lima belas menit. Pasang pengingat mingguan, berhenti berlangganan dari sepuluh pengirim, atau kirim pesan ke rekan untuk menyepakati siapa pembaca kotak bersama.',
          'Lalu tulis di bawah tiga tanggal yang tadi kamu catat: “Kalau surat yang sama datang besok, aku akan menemukannya pada hari [nama hari], karena [sebabnya].” Kalau kalimat itu bisa kamu isi dengan yakin, jalurnya sudah tersambung. Kalau masih ragu, kamu tahu bagian mana yang perlu dibenahi berikutnya.') },
    ],
  },
];
