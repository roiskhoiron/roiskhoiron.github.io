import { p, ul, ol, b, pre, table, vs, checks, story, chat, iceberg, fig, node, row, pair } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w27-prolog-hari-pertama-setelah-serah-terima',
    title: 'Hari Pertama Setelah Serah Terima',
    excerpt: 'Folder sudah pindah, aplikasinya menyala, lalu satu kamar kos tidak pernah ditagih. Prolog tentang alasan yang tertinggal dan cara memindahkannya.',
    tags: ['Serah terima', 'Kerja tim'],
    lead: 'Memindahkan pekerjaan terlihat seperti urusan berkas. Lalu seseorang bertanya “kenapa begini?”, dan kamu sadar bahwa berkasnya sampai, sedangkan alasannya tertinggal di kepala orang yang baru saja pindah.',
    sections: [
      { id: 'pagi', title: 'Sembilan menit yang terasa cukup', body:
        p('Pagi itu kamu menerima aplikasi pengelola rumah kos. Pemegang lamanya membagikan folder proyek, menunjukkan letak README, dan berkata, “Semoga lancar, ya.” Seluruh acaranya sembilan menit. Siangnya ia sudah duduk bersama tim lain.',
          'Kamu memasang proyeknya dan semuanya menyala. Daftar kamar muncul, tagihan bulan ini sudah terkirim. Kemudian pengelola kos menelepon. Penghuni kamar 7 bertanya kenapa ia belum menerima tagihan, padahal yang lain sudah.',
          'Kodenya mudah ditemukan. Di tengah perulangan yang memeriksa semua kamar, ada satu baris:') +
        pre('if (room.number === 7) continue;') +
        p('Kamar 7 dilewati, dengan sengaja, tanpa komentar. Kamu mengerti persis apa yang dilakukan baris itu. Kamu sama sekali tidak tahu kenapa ada orang yang menulisnya. Seluruh tulisan ini berada di antara dua kalimat tersebut.',
          'Situasi ini lebih umum daripada kelihatannya. Setiap kali seseorang pindah tim, cuti panjang, atau mengundurkan diri, ada orang lain yang berdiri di depan baris seperti itu dan harus memutuskan: hapus, biarkan, atau tanyakan. Ada enam gagasan yang menolong, dan masing-masing punya artikel sendiri.') +
        story('Peta perjalanan', 'Enam gagasan yang lahir dari satu baris kode.',
          { at: '1', title: 'Folder berpindah', text: 'Aplikasinya jalan, pertanyaan pertama tidak terjawab.' },
          { at: '2', title: 'Baca dokumentasi', text: 'Semua isinya benar, kamar 7 tidak disebut.', mood: 'down' },
          { at: '3', title: 'Apa dan mengapa', text: 'Alasan ternyata tidak pernah ditulis.', tag: 'titik balik' },
          { at: '4', title: 'Satu jam bertanya', text: 'Pemilik lama ditemui dengan lima pertanyaan.', mood: 'up' },
          { at: '5', title: 'Menulis catatan', text: 'Alasan keluar dari kepala, masuk ke proyek.', mood: 'up' },
          { at: '6', title: 'Lembar wajib', text: 'Pertanyaannya disimpan untuk perpindahan berikutnya.' }) },
      { id: 'dokumen', title: 'Empat belas halaman yang semuanya benar', body:
        p('Tempat pertama yang kamu datangi tentu dokumentasi. Empat belas halaman, rapi, dan setelah dicocokkan dengan kode, isinya benar. Cara memasang ada. Susunan folder ada. Jadwal tagihan ada: setiap tanggal 1, pukul 04.00. Kamar 7 tidak ada.',
          'Dari sini muncul kesimpulan yang terasa masuk akal: kalau tidak tertulis, berarti tidak penting. Kamu menghapus barisnya di laptop, menjalankan penagihan terhadap salinan data, dan kamar 7 langsung mendapat tagihan. Beres.',
          'Untung kamu melihat nominalnya sebelum mengirim perubahan. Sistem menagih empat belas bulan sekaligus, sedangkan penghuninya baru pindah tiga minggu lalu. Ternyata program mencatat bulan-bulan yang belum tertagih dan mengejarnya begitu pengecualian hilang.',
          'Kalau tidak dicoba dulu di salinan data, orang yang tidak bersalah akan menerima utang milik orang lain. Diamnya dokumen ternyata berarti ada pertanyaan yang belum dijawab. Percobaan yang murah di tempat yang aman baru saja menyelamatkanmu dari permintaan maaf yang panjang.') },
      { id: 'mengapa', title: 'Kalimat yang benar dan setengah cerita', body:
        p('Riwayat perubahan menunjukkan baris itu lahir empat belas bulan lalu. Pesannya dua kata: “update tagihan”. Kamu kembali ke dokumentasi dengan mata yang berbeda, dan setiap kalimatnya kini terasa berlubang.') +
        fig('Yang tertulis dan yang tidak', 'Kotak bawah tidak bisa dibaca dari kode maupun dokumen.',
          row(pair(node('Tagihan pukul 04.00', 'tertulis'), node('Kenapa bukan tengah malam?', '', true)),
            pair(node('Denda mulai hari keenam', 'tertulis'), node('Siapa yang memilih enam?', '', true)),
            pair(node('Pengingat lewat layanan pesan', 'tertulis'), node('Akunnya atas nama siapa?', '', true)))) +
        p('Mudah untuk kesal kepada pemegang lama. Coba lihat dari tempatnya. Orang yang hidup bertahun-tahun dengan sebuah sistem merasa alasannya sudah jelas, seperti kamu tidak pernah menerangkan kenapa kunci rumahmu digantung di paku sebelah kiri. Ia menuliskan yang terlihat. Yang paling mahal tidak terasa perlu ditulis.',
          'Perbedaan itu punya akibat praktis. Kalau angka enam hanya tebakan, kamu boleh menggantinya sore ini. Kalau angka itu janji kepada penghuni, menggantinya tanpa bicara berarti melanggar janji orang lain. Di layar, kode menampilkan keduanya dengan cara yang sama persis.',
          'Maka kamu berhenti mencari di layar. Kamu mengambil kertas, menulis lima pertanyaan yang tidak bisa dijawab oleh kode, lalu mengirim pesan: “Ada satu jam besok?”') },
      { id: 'jam', title: 'Satu jam yang tidak bisa diganti dengan membaca', body:
        p('Ia datang membawa teh. Kertasmu ada di meja, README tetap tertutup. Kamar 7 ternyata dulu ditempati penjaga kos yang tinggal gratis. Karena terburu-buru, nomornya ditulis langsung di kode. Penjaganya pensiun bulan lalu dan kamarnya disewakan. Kodenya tidak tahu.',
          'Pukul empat pagi dipilih karena pencadangan data berjalan tengah malam dan pernah bertabrakan. Denda hari keenam adalah kesepakatan pemilik kos dengan penghuni. Semua dijawab sambil tertawa, sampai pertanyaan terakhir.') +
        chat('Pertanyaan kelima', 'Hal yang paling berbahaya ternyata tidak punya baris kode.',
          { who: 'Kamu', text: 'Apa yang paling kamu khawatirkan dari sistem ini?', me: true },
          { who: 'Pemilik lama', text: 'Hmm... layanan pesan pengingatnya masih pakai akun dan kartuku. Aku lupa bilang.' }) +
        p('Seandainya kartu itu diganti, semua penghuni berhenti menerima pengingat, dan kamu akan mencari kesalahan di kode yang sebenarnya baik-baik saja. Satu jam itu selesai dalam lima puluh menit, dan tidak satu pun isinya bisa ditemukan dengan begadang.',
          'Yang membuatnya berhasil adalah persiapan. Kamu datang setelah membaca, dengan daftar pendek, dan menaruh pertanyaan terberat di belakang. Pemilik lama pun pulang lebih ringan, karena hal yang mengganjal akhirnya sempat diucapkan.') +
        iceberg('Isi sebuah serah terima', 'Bagian bawah hanya pindah kalau ada yang menanyakannya.', 'Folder proyek dan README',
          'Alasan di balik aturan yang aneh', 'Kejadian yang melahirkan pengaman', 'Tugas yang masih dikerjakan dengan tangan', 'Akun dan tagihan atas nama pribadi') },
      { id: 'tulis', title: 'Alasannya sekarang ada di kepalamu', body:
        p('Lega, lalu muncul pikiran yang kurang enak. Kalau kamu dipindahkan bulan depan, penggantimu akan menemukan keadaan yang persis sama. Pengetahuannya belum aman, hanya berpindah kepala.',
          'Kamu mengerjakan dua hal. Nomor kamar dikeluarkan dari kode dan diganti isian di data kamar: bebas tagihan, alasannya, serta tanggal mulai ditagih. Pengelola kos kini bisa mengaturnya sendiri. Lalu kamu membuat berkas MENGAPA.md dengan tiga baris untuk setiap keputusan: apa yang dipilih, alasannya, dan kapan boleh dibongkar.',
          'Ada harganya. Dua hari habis tanpa fitur baru, sementara pengelola kos menunggu laporan bulanan. Kamu menerangkannya apa adanya dan laporan itu mundur seminggu. Memindahkan akun layanan pesan lebih lama lagi, karena pemilik kos harus mendaftar atas namanya sendiri.',
          'Catatan itu pun bisa usang seperti dokumen lain. Karena itu kamu menambahkan satu aturan kecil untuk diri sendiri: setiap pengecualian baru membawa alasannya pada hari yang sama.') },
      { id: 'lembar', title: 'Lima pertanyaan yang ikut kamu bawa', body:
        p('Kertas dari pertemuan itu kamu rapikan menjadi lembar yang bisa dipakai lagi:') +
        ol('Apa yang terlihat aneh, tetapi disengaja?', 'Apa yang pernah rusak, dan apa yang dipasang sesudahnya?', 'Apa yang masih dikerjakan dengan tangan?',
          'Akun atau tagihan apa yang masih atas nama pribadi?', 'Apa yang paling kamu khawatirkan setelah pergi?') +
        p('Tidak semua perpindahan membutuhkannya. Skrip yang mati bulan depan cukup diberi satu paragraf. Lembar ini untuk sistem yang tetap hidup setelah orangnya pergi, dan ia bekerja dua arah: kamu bisa menanyakannya, dan kamu bisa menjawabnya untuk sistemmu sendiri sebelum ada yang meminta. Coba bayangkan kamu pindah hari Jumat, lalu perhatikan pertanyaan mana yang membuatmu berhenti lama.') +
        table(['Kalau kamu sedang...', 'Mulai dari gagasan'],
          ['Baru menerima proyek hari ini', '1. Folder berpindah'],
          ['Menemukan baris yang tampak tak berguna', '2. Baca dokumentasi'],
          ['Bingung dengan angka tanpa asal-usul', '3. Apa dan mengapa'],
          ['Masih bisa menemui pemegang lama', '4. Satu jam bertanya'],
          ['Menyimpan banyak alasan di kepala', '5. Menulis catatan'],
          ['Akan pindah, atau ingin bisa cuti tenang', '6. Lembar wajib']) +
        p('Sebelum memilih, ingat satu baris, satu angka, atau satu kebiasaan di tempat kerjamu yang tidak pernah kamu mengerti alasannya. Apakah orang yang tahu jawabannya masih bisa ditemui? Kalau ya, mungkin itu pesan pertama yang layak kamu kirim hari ini.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w27-38-satu-halaman-untuk-serah-terima',
    title: 'Satu Halaman untuk Menerima dan Menyerahkan Pekerjaan',
    excerpt: 'Ringkasan enam gagasan serah terima dengan daftar periksa untuk dua sisi: kamu yang baru menerima sistem, dan kamu yang sebentar lagi melepaskannya.',
    tags: ['Ringkasan', 'Serah terima'],
    lead: 'Suatu hari kamu menerima, suatu hari kamu menyerahkan. Halaman ini disusun untuk dibuka pada kedua hari itu, dan pada hari-hari biasa di antaranya.',
    sections: [
      { id: 'inti', title: 'Yang tersisa dari cerita kamar 7', body:
        p('Satu baris kode melewati sebuah kamar kos. Dokumentasinya benar dan tidak menolong. Riwayatnya hanya dua kata. Jawabannya ada pada seseorang yang bisa menerangkannya dalam setengah menit, asalkan ditanya. Hampir semua kesulitan serah terima berbentuk seperti itu: jawabannya murah, dan yang mahal adalah tidak tahu bahwa ada sesuatu yang perlu ditanyakan.') +
        vs('Dua keadaan sebuah sistem', 'Hanya berkasnya pindah', 'Alasannya ikut pindah',
          ['Aturan aneh ditakuti atau dihapus', 'Aturan punya sebab dan tanggal cabut'],
          ['Diamnya dokumen dianggap aman', 'Diamnya dokumen memancing pertanyaan'],
          ['Akun pribadi ketahuan saat mati', 'Akun pribadi ada di daftar'],
          ['Penerima menebak sendirian', 'Penerima tahu harus bertanya apa']) +
        p('Pindah dari kolom kiri ke kolom kanan tidak membutuhkan alat baru. Cukup satu jam percakapan yang disiapkan dan kebiasaan menulis beberapa baris.') },
      { id: 'enam', title: 'Enam gagasan, enam kalimat siap pakai', body:
        table(['Gagasan', 'Ingat bahwa', 'Ucapkan atau tulis'],
          ['Folder berpindah', 'Aplikasi menyala hanya membuktikan pemasangan.', '“Keluhan terakhir penggunanya apa?”'],
          ['Baca dokumentasi', 'Yang tidak tertulis masih bisa penting.', '“Kucoba dulu di salinan data.”'],
          ['Apa dan mengapa', 'Angka tidak membawa asal-usulnya.', '“Ini kesepakatan atau tebakan?”'],
          ['Satu jam bertanya', 'Pertanyaan yang disiapkan lebih ringan daripada sebelas pesan.', '“Apa yang paling kamu khawatirkan?”'],
          ['Menulis catatan', 'Alasan butuh tanggal kedaluwarsa.', '“Boleh diubah kalau [syarat].”'],
          ['Lembar wajib', 'Ukur dari sisa umur dan akibatnya.', '“Kalau aku pindah Jumat ini, apa yang tertinggal?”']) },
      { id: 'terima', title: 'Kalau kamu yang menerima', body:
        checks('Pekan pertama',
          'Setiap “lho, kok begini?” sudah kutulis beserta letaknya.',
          'Belum ada baris aneh yang kuhapus tanpa membandingkan hasilnya di salinan data.',
          'Pengiriman keluar dimatikan saat aku mencoba.',
          'Pertemuan dengan pemegang lama sudah dijadwalkan, daftarnya dikirim lebih dulu.',
          'Pertanyaan tentang akun pribadi dan kekhawatiran sudah diajukan.',
          'Catatannya sudah ia koreksi dan tersimpan di proyek.') +
        p('Urutannya boleh berubah. Kalau pemegang lama hanya punya waktu hari ini, temui ia dulu dengan pertanyaan seadanya. Membaca bisa menunggu, sedangkan ingatannya tidak.',
          'Jangan menunggu sampai kamu merasa cukup paham untuk bertanya. Rasa heran di hari-hari awal adalah bahan terbaikmu, dan ia memudar begitu kamu mulai terbiasa.') },
      { id: 'serah', title: 'Kalau kamu yang menyerahkan', body:
        checks('Sebelum hari terakhir',
          'Tiga keputusan yang paling sering ditanyakan sudah tertulis: apa, alasannya, kapan boleh dibongkar.',
          'Tugas yang kukerjakan dengan tangan punya langkah dan tanggal berikutnya.',
          'Semua akun, kunci, dan tagihan atas namaku sudah pindah atau punya jadwal pindah.',
          'Seseorang sudah mencoba memegang sistem ini sehari tanpa bantuanku.',
          'Aku sudah menyebut hal yang paling kukhawatirkan, walaupun agak malu.') +
        p('Butir terakhir sering menjadi hadiah terbesarmu. Penggantimu mungkin tidak akan pernah mengalami kejadian itu, dan ia tidak akan tahu bahwa kamulah sebabnya.',
          'Sesuaikan juga ukurannya. Untuk skrip kecil yang sebentar lagi mati, lewati daftar ini dan tulis satu paragraf: gunanya, kapan berhenti, dan siapa yang bisa ditanya. Tenagamu lebih dibutuhkan oleh sistem yang akan hidup lama.') },
      { id: 'tanya', title: 'Empat pertanyaan untuk dirimu', body:
        ul('Aturan apa yang kamu patuhi di sistemmu tanpa tahu alasannya? Kepada siapa pertanyaan itu bisa dikirim?',
          'Pengecualian terakhir apa yang kamu buat, dan apakah alasannya tertulis di hari yang sama?',
          'Siapa yang akan kesulitan kalau kamu tidak masuk tiga hari mulai besok?',
          'Hal apa yang kamu harap tidak ditanyakan orang tentang sistemmu?') +
        p('Kalau hanya sempat menjawab satu, pilih yang terakhir. Rasa ingin menghindar jarang salah menunjuk tempat. Tulis jawabannya untuk dirimu sendiri dulu, lalu putuskan siapa orang pertama yang perlu ikut tahu.') },
      { id: 'langkah', title: 'Satu tindakan sebelum menutup halaman', body:
        p('Pilih berdasarkan posisimu hari ini. Baru menerima sesuatu? Kirim pesan meminta satu jam, lengkap dengan tiga pertanyaan. Sudah lama memegang sesuatu? Tulis satu keputusan dalam tiga baris dan simpan di samping kodenya. Akan pindah? Cari kuitansi di surel pribadimu.',
          'Ada saatnya pemegang lama sudah tidak bisa ditanya sama sekali. Kalau itu keadaanmu, kamu harus membaca jejak yang tersisa: riwayat, data, dan kebiasaan pengguna, lalu menandai mana yang pasti dan mana yang dugaan. Pekerjaannya jauh lebih pelan, dan sebagian jawabannya mungkin tidak pernah ketemu. Itulah alasan terbaik untuk menulis tiga baris hari ini, ' + b('selagi kamu masih menjadi orang yang bisa ditanya') + '.') },
    ],
  },
];
