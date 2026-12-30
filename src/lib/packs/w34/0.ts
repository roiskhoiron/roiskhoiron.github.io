import { p, ul, ol, b, c, table, vs, checks, story, chat, cycle, quad, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w34-prolog-mencicil-tanpa-menghentikan-fitur',
    title: 'Mencicil Perapian Tanpa Menghentikan Fitur',
    excerpt: 'Sprint bersih-bersih dicoret untuk keempat kalinya. Prolog tentang berhenti menunggu waktu luang dan mulai merapikan kode di dalam pekerjaan harian.',
    tags: ['Utang teknis', 'Kebiasaan kerja'],
    lead: 'Di kalender dinding ada tulisan spidol hijau: SPRINT BERSIH-BERSIH. Di atasnya ada tiga garis merah, satu untuk setiap bulan yang gagal. Pagi ini garis keempat sedang ditarik.',
    sections: [
      { id: 'garis', title: 'Garis merah keempat', body:
        p('Tempatkan dirimu di tim kecil yang merawat aplikasi sebuah sekolah. Rapor, pendaftaran, absensi, pembayaran, sampai kantin, semuanya ada di sana. Kodenya sudah lama ingin kamu benahi, dan dua minggu khusus untuk itu sudah disetujui sejak awal tahun.') +
        chat('Di depan kalender', 'Permintaannya masuk akal. Pertanyaan terakhirnya yang sulit dijawab.',
          { who: 'Tata usaha', text: 'Maaf ya, orang tua minta absensi bisa dilihat dari rumah. Paling lambat akhir Oktober.' },
          { who: 'Rekan', text: 'Bersih-bersihnya pindah ke bulan apa sekarang?' },
          { who: 'Kamu', text: '…', me: true }) +
        p('Yang membuatnya pahit, fitur itu harus dibangun persis di atas modul absensi, bagian yang paling ingin kamu rapikan. Kamu memegang spidol hijau dan tidak tahu harus menulis apa.',
          'Tulisan ini mengikuti perjalanan dari spidol itu sampai selembar kertas kecil yang menggantikannya. Ada enam gagasan di sepanjang jalan, dan masing-masing punya artikel lanjutan.') +
        story('Peta perjalanan', 'Baca prolognya dulu, lalu masuk ke bagian yang paling mirip dengan keadaanmu.',
          { at: '1', title: 'Sprint yang selalu kalah', text: 'Balok besar paling mudah digeser.', mood: 'down' },
          { at: '2', title: 'Menunggu waktu luang', text: 'Selama menunggu, tambalan terus bertambah.', mood: 'down' },
          { at: '3', title: 'Bertanya pada kalender', text: 'Waktu luang itu ternyata tidak pernah ada.', tag: 'titik balik' },
          { at: '4', title: 'Merapikan sambil lewat', text: 'Satu perapian kecil di depan satu fitur.', mood: 'up' },
          { at: '5', title: 'Memilih utang', text: 'Sebagian besar daftar boleh dicoret.', mood: 'up' },
          { at: '6', title: 'Cicilan di setiap tiket', text: 'Lima aturan di selembar kertas.', mood: 'up' }) },
      { id: 'kalah', title: 'Rencana yang kalah karena bentuknya', body:
        p('Mudah menyimpulkan bahwa pihak sekolah tidak peduli pada mutu. Coba duduk di kursi tata usaha. Di satu sisi ada rapor yang ditunggu ratusan orang tua. Di sisi lain ada dua minggu tanpa hasil yang bisa ditunjukkan. Kamu pun akan memilih rapor.',
          'Perapian itu kalah oleh bentuknya sendiri. Ia besar, menghentikan pekerjaan lain, dan tidak ada yang menunggunya. Setiap kali kalender penuh, balok seperti itulah yang paling murah untuk digeser. Mengganti bulan tidak mengubah satu pun dari ketiga sifat tersebut.') },
      { id: 'menunggu', title: 'Desember, saat sekolah sepi', body:
        p('Kamu mencoba sekali lagi. Desember libur semester, pasti tenang. Kamu menyusun daftar empat belas hal yang akan dibereskan. Sambil menunggu, tim sepakat untuk tidak menyentuh bagian yang jelek. Buat apa merapikan sedikit-sedikit kalau nanti dibongkar juga?',
          'Tiga minggu kemudian daftarnya berisi tujuh belas. Tiga tambahan itu tambalan baru, dan semuanya ditulis dengan pikiran yang sama: tidak apa-apa, Desember dirapikan. Rencana besar berubah menjadi izin untuk memperburuk keadaan.',
          'Di dalam daftar itu juga tercampur dua jenis pekerjaan. Memindahkan basis data memang butuh ketenangan. Memberi nama yang jelas pada satu nilai bisa selesai sebelum kopi habis. Yang kecil ikut menunggu karena ditulis di halaman yang sama dengan yang besar.') },
      { id: 'kalender', title: 'Kalender yang menjawab dengan jujur', body:
        p('Sebelum mempertaruhkan semuanya pada Desember, kamu membuka catatan tahun lalu. Ternyata Desember berisi pembagian rapor, perbaikan nilai, jadwal semester genap, dan dua orang yang cuti. Kamu lalu menandai setiap minggu tanpa permintaan mendesak sepanjang tahun, berharap menemukan lima atau enam.',
          'Hanya ada satu, di pertengahan Maret. Waktu itu dipakai untuk mengejar tiket yang tertunda.',
          'Temuan ini terdengar mengecewakan, padahal ia membebaskan. ' + b('Kamu selama ini menunggu sesuatu yang belum pernah ada.') + ' Pertanyaan “kapan” boleh ditutup. Gantinya adalah pertanyaan yang bisa dijawab hari ini: seberapa kecil satu baris dari daftar itu bisa dipotong?') },
      { id: 'lewat', title: 'Lima puluh menit di depan satu fitur', body:
        p('Tiket pertama untuk fitur orang tua terdengar mudah: tampilkan status “terlambat”. Di kode, status murid ditulis sebagai huruf H, S, I, dan A, tersebar di lebih dari dua puluh tempat. Cara cepatnya tinggal menambah huruf T.',
          'Kali ini kamu mundur selangkah. Kamu membuat satu daftar dengan nama yang bisa dibaca, seperti ' + c('HADIR') + ' dan ' + c('SAKIT') + ', lalu memakainya di halaman yang memang akan berubah. Hanya halaman itu. Nilai di basis data tetap sama, sehingga tidak ada data yang perlu dipindahkan.') +
        fig('Dua kiriman dari satu tiket', 'Perapian berangkat lebih dulu, fitur menyusul di tempat yang sudah siap.',
          row(node('Rapikan', 'Beri nama status di satu halaman', true), arr('50 menit'), node('Tambahkan', 'Status terlambat'), arr(), node('Selesai', 'Pada hari yang sama'))) +
        p('Beberapa hari kemudian rekanmu mengerjakan halaman lain. Ia menemukan daftar itu, memakainya, dan ikut mengganti huruf di halamannya. Tidak ada yang menyuruh. Untuk sementara aplikasi memuat dua gaya, dan itu aman karena semua orang tahu gaya mana yang ditiru.') },
      { id: 'pilih', title: 'Lalu kamu kebablasan', body:
        p('Keberhasilan kecil itu menyenangkan, dan kamu mulai merapikan apa saja yang terlihat. Suatu sore kamu mengirim satu fitur bersama perapian di sebelas berkas. Besok paginya rekap absensi satu kelas salah, dan tidak ada yang bisa cepat menunjuk penyebabnya.',
          'Dari pagi itu lahir batas: perapian dikirim terpisah, paling lama satu jam per tiket, dan yang lebih besar ditulis sebagai tiket sendiri. Lahir pula cara memilih. Setiap baris di daftar tujuh belas itu diberi dua pertanyaan.') +
        quad('Seberapa sering, seberapa parah', 'Contoh penempatan untuk aplikasi sekolah.',
          ['Jarang dilewati', 'Sering dilewati'], ['Parah kalau salah', 'Ringan kalau salah'],
          [['Jaga dengan tes', 'Arsip nilai lama'], ['Dibayar dulu', 'Absensi, rapor, pembayaran'], ['Dicoret', 'Modul kantin'], ['Kalau sempat', 'Halaman pengumuman']]) +
        p('Modul kantin mungkin berisi kode paling memalukan. Ia disentuh setahun sekali dan tidak pernah bermasalah, jadi dicoret. Ada kelegaan dalam mencoret. Ada juga harga yang harus disebut di depan: tiket di tiga bagian terpilih akan sedikit lebih lama, dan beberapa bagian jelek akan tetap jelek.') },
      { id: 'kertas', title: 'Kertas kecil pengganti spidol hijau', body:
        p('Tulisan di kalender akhirnya dihapus. Yang menggantikannya menempel di samping monitor:') +
        ol('Rapikan hanya yang dilewati tiket ini.', b('Paling lama satu jam. Lebih dari itu, jadikan tiket sendiri.'), 'Kirim perapian terpisah dari fitur.', 'Pastikan ada cara memeriksa hasilnya sebelum dan sesudah.', 'Catat satu baris: apa yang sekarang lebih mudah.') +
        p('Baris kelima menjaga semangat. Kemajuan sekecil ini tidak terasa dari hari ke hari, dan baru terlihat saat catatannya dibaca di akhir bulan.',
          'Cicilan juga punya batas. Ketika aplikasi sedang rusak, perbaiki saja rusaknya. Kode yang segera dihapus tidak perlu dirapikan. Pekerjaan yang tidak bisa dipotong, seperti memindahkan basis data, tetap butuh waktu khusus dan persetujuan yang terbuka. Menyelipkannya diam-diam ke tiket kecil hanya menyembunyikan risikonya.') +
        table(['Kalau kamu sedang...', 'Mulai dari gagasan'],
          ['Kecewa karena jadwal perapian batal lagi', '1. Sprint yang selalu kalah'],
          ['Menyusun rencana untuk bulan yang sepi', '2. Menunggu waktu luang'],
          ['Berdebat soal sibuk atau longgar', '3. Bertanya pada kalender'],
          ['Membuka tiket di kode yang kusut', '4. Merapikan sambil lewat'],
          ['Punya daftar utang yang terlalu panjang', '5. Memilih utang'],
          ['Ingin kebiasaan yang bertahan', '6. Cicilan di setiap tiket']) +
        p('Bulan yang tenang mungkin tidak pernah tiba. Tiket berikutnya sudah menunggu di papan, dan di jalurnya ada satu hal kecil yang bisa kamu buat lebih baik sebelum lewat.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w34-38-satu-halaman-untuk-mulai-mencicil',
    title: 'Satu Halaman untuk Mulai Mencicil Perapian Kode',
    excerpt: 'Ringkasan enam gagasan tentang mencicil utang teknis, daftar periksa sebelum dan sesudah tiket, serta tanda untuk tahu kebiasaannya sudah jalan.',
    tags: ['Ringkasan', 'Utang teknis'],
    lead: 'Buka halaman ini ketika jadwal perapianmu digeser lagi, atau tepat sebelum kamu mengambil tiket di bagian kode yang selalu membuatmu menghela napas.',
    sections: [
      { id: 'inti', title: 'Yang berubah sepanjang jalan', body:
        p('Rangkaian ini berawal dari tim kecil perawat aplikasi sekolah. Mereka menjadwalkan dua minggu khusus untuk merapikan kode, dan jadwal itu empat kali dicoret. Akhirnya mereka memakai satu jam di dalam tiket, yang tidak pernah perlu dicoret siapa pun. Jumlah kode yang ingin dibenahi tetap banyak, bahkan sebagian besar sengaja dibiarkan. Yang berubah adalah tempat perapian itu tinggal.') +
        vs('Dari menunggu ke mencicil', 'Sebelumnya', 'Sesudahnya',
          ['Menunggu bulan yang sepi', 'Menumpang tiket yang pasti datang'],
          ['Merapikan semuanya', 'Memilih tiga bagian'],
          ['Hasil di ujung dua minggu', 'Hasil di setiap kiriman'],
          ['Bersaing dengan fitur', 'Memudahkan fitur'])  +
        p('Perubahan itu terjadi tanpa menambah orang dan tanpa meminta izin besar. Yang diperlukan adalah kejujuran terhadap kalender sendiri, lalu keberanian untuk mengecilkan rencana.') },
      { id: 'enam', title: 'Enam gagasan, masing-masing satu baris', body:
        table(['Gagasan', 'Yang dibawa pulang', 'Kalimat siap pakai'],
          ['Sprint yang kalah', 'Pekerjaan besar tanpa penunggu digeser duluan.', '“Bagian mana yang bisa ikut di tiket ini?”'],
          ['Menunggu', 'Janji merapikan nanti menurunkan standar hari ini.', '“Kalau Desember batal, kita nyaman dengan ini?”'],
          ['Kalender', 'Catatan setahun lebih jujur daripada firasat.', '“Tahun lalu berapa minggu yang kosong?”'],
          ['Sambil lewat', 'Siapkan tempatnya, lalu tambahkan fiturnya.', '“Kiriman ini tidak mengubah perilaku.”'],
          ['Memilih', 'Sering dilewati dan parah kalau salah, dibayar dulu.', '“Kejadian apa yang kamu bayangkan?”'],
          ['Cicilan', 'Sejam, terpisah, diperiksa, dicatat.', '“Sisanya kujadikan tiket sendiri.”']) },
      { id: 'periksa', title: 'Daftar periksa satu tiket', body:
        checks('Sebelum menyentuh fitur',
          'Aku tahu satu hal di jalur ini yang membuat fiturnya sulit ditulis.',
          'Hal itu bisa selesai dalam satu jam, atau sudah kupotong.',
          'Ada tes atau contoh hasil untuk dibandingkan.',
          'Data yang tersimpan tidak ikut berubah.',
          'Pengingat waktu sudah dipasang.') +
        checks('Sebelum menutup tiket',
          'Perapian dan fitur berada di kiriman yang berbeda.',
          'Hasil sebelum dan sesudah sama.',
          'Temuan yang lebih besar sudah menjadi tiket.',
          'Satu baris tertulis: apa yang sekarang lebih mudah.') +
        p('Lewati daftar ini kalau aplikasi sedang rusak dan orang menunggu, atau kalau kodenya memang akan segera dihapus.') },
      { id: 'sampai', title: 'Tanda kebiasaannya mulai jalan', body:
        ul('Rekanmu memakai contoh yang kamu buat tanpa diminta.',
          'Kiriman perapian ditinjau dalam hitungan menit, karena isinya satu maksud.',
          'Daftar utang memendek, sebagian karena dikerjakan dan sebagian karena kalian sepakat tidak perlu dikerjakan.',
          'Orang yang menunggu fitur tahu soal satu jam itu dan tidak keberatan.',
          'Kamu pernah berhenti di menit keenam puluh walaupun tinggal sedikit lagi.') +
        p('Kalau baru satu yang cocok, itu sudah permulaan yang baik. Kalau tidak ada yang cocok setelah beberapa minggu, biasanya penyebabnya ada pada ukuran. Kecilkan lagi sampai terasa hampir terlalu mudah.') },
      { id: 'batas', title: 'Yang tetap harus diminta terang-terangan', body:
        p('Sebagian utang tidak akan pernah muat di sela tiket. Memindahkan basis data, mengganti cara masuk pengguna, dan mengubah arti data yang dibaca banyak pihak butuh rencana, pemilik, dan tanggal akhir. Bawa ke orang yang memutuskan dengan alasan yang bisa ia timbang.',
          'Kebiasaan mencicil justru membantumu di sini. Orang yang sudah melihat hasil dari satu jam yang jujur akan lebih percaya ketika kamu berkata bahwa pekerjaan yang satu ini memang butuh dua minggu.') },
      { id: 'besok', title: 'Mulai dari satu', body:
        p('Pilih satu tiket yang memang harus kamu kerjakan. Rapikan satu nama, satu fungsi, atau satu salinan di jalurnya. Kirim. Lalu kerjakan tiketnya seperti biasa.',
          'Setelah itu, jawab satu pertanyaan untuk dirimu sendiri: apa yang akan lebih mudah bagi orang berikutnya yang lewat sini? Kalau kamu punya jawabannya, tulis. Baris itu cicilan pertamamu, dan ia sudah lunas.') },
    ],
  },
];
