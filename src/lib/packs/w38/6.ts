import { p, ul, ol, b, quote, table, vs, checks, story, chat, quad, cycle, hub, anatomy, receipt, fig, row, node, arr, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w38-31-tahu-kapan-selesai',
    title: 'Merawat Juga Berarti Tahu Kapan Selesai',
    excerpt: 'Menjaga sesuatu tetap hidup hanya separuh dari pekerjaan merawat. Empat pertanyaan untuk menentukan apakah sesuatu dirawat, dipindahkan, atau diakhiri.',
    tags: ['Perawatan', 'Keputusan'],
    lead: 'Perawat kebun yang baik memangkas, memindahkan pot, dan mencabut tanaman yang masa hidupnya habis. Tidak ada yang menuduhnya kurang sayang pada tanaman.',
    sections: [
      { id: 'separuh', title: 'Separuh yang jarang dibicarakan', body:
        p('Dalam dunia perangkat lunak, merawat biasanya berarti memperbarui, menambal, dan menjawab. Semua kata itu mengandaikan bahwa bendanya akan terus ada. Akibatnya, mengakhiri terasa seperti lawan dari merawat, sesuatu yang dilakukan orang yang sudah menyerah.',
          'Coba lihat dari sisi orang yang dilayani. Mereka dirugikan oleh aplikasi yang mati mendadak. Mereka juga dirugikan oleh aplikasi yang hidup tanpa penjaga, yang masih menerima pesanan dan menyimpan nomor teleponnya. Yang mereka butuhkan adalah seseorang yang memperhatikan sampai akhir, dan akhir itu ikut diperhatikan.') +
        quote('Merawat berarti memastikan tidak ada yang tertinggal di dalam ketika lampunya dimatikan.') },
      { id: 'empat', title: 'Empat pertanyaan untuk apa pun yang kamu rawat', body:
        p('Pertanyaan ini berlaku untuk aplikasi, fitur, server uji, bahkan laporan bulanan.') +
        hub('Empat pertanyaan', 'Jawab dengan kalimat konkret. Kalau ada yang tidak bisa dijawab, di sanalah pekerjaan berikutnya.', 'Yang kamu rawat', 'aplikasi, fitur, atau server',
          ['Siapa pemakainya?', 'Sebutkan namanya, jangan hanya jumlahnya'], ['Apa kebutuhannya?', 'Hal kecil yang benar-benar mereka pegang'], ['Data siapa di sana?', 'Termasuk orang yang sudah pergi'], ['Berapa biayanya?', 'Setahun, dengan hari libur ikut dihitung']) +
        p('Keempatnya sengaja dicampur antara orang dan ongkos. Kalau hanya melihat ongkos, kamu akan menutup terlalu cepat. Kalau hanya melihat orang, kamu tidak akan pernah menutup apa pun, lalu kelelahan dan meninggalkan semuanya sekaligus.') },
      { id: 'kapal', title: 'Ketika jawabannya adalah merawat', body:
        p('Bayangkan aplikasi kecil berisi jadwal kapal antarpulau. Pemakainya dua puluh orang: beberapa nakhoda, seorang petugas dermaga, dan bidan yang menyeberang setiap Selasa. Angkanya nyaris tidak terlihat di dasbor. Tetapi jadwal itu tidak tersedia di tempat lain, dan salah membaca jadwal berarti menunggu sehari penuh.',
          'Dalam keadaan ini, angka kecil tidak menjadi alasan untuk mematikan. Penggunanya bergantung penuh dan penggantinya belum ada. Rawatlah dengan sadar: tulis siapa yang memegang, berapa jam setahun yang disediakan, dan dari mana uangnya. Aplikasi seperti ini sering mati karena semua orang mengira orang lain yang mengurus.') +
        receipt('Merawat dengan sadar', 'Contoh anggaran untuk aplikasi jadwal kapal.', 'Disepakati setahun',
          ['Pembaruan keamanan', '1 hari per tiga bulan'], ['Memeriksa jadwal', '1 jam per bulan'], ['Server dan domain', 'Dana desa'], ['Pemegang', 'Satu nama, satu cadangan']) },
      { id: 'tiga', title: 'Tiga jalan, semuanya terhormat', body:
        table(['Keadaan', 'Jalan'],
          ['Bergantung penuh, belum ada pengganti', 'Rawat dengan anggaran'],
          ['Masih dipakai, pengganti tersedia', 'Pindahkan orangnya, lalu tutup'],
          ['Tidak ada yang kehilangan apa pun', 'Tutup dengan tanggal']) +
        p('Yang tidak masuk tabel adalah keadaan yang paling umum: tidak diputuskan. Setiap jalan di atas meminta sesuatu darimu. Merawat meminta waktu, memindahkan meminta kesabaran, menutup meminta keberanian. Tidak memutuskan terasa gratis karena tagihannya datang belakangan.') },
      { id: 'ukuran', title: 'Menyesuaikan besarnya upaya', body:
        p('Tidak semua akhir membutuhkan upacara. Purwarupa yang tidak pernah dipakai orang lain boleh dihapus sore ini. Periksa dulu apakah ada data orang di dalamnya, karena purwarupa sering diisi salinan data sungguhan supaya tampak meyakinkan.',
          'Sebaliknya, layanan yang menyangkut uang, kesehatan, atau pekerjaan membutuhkan waktu lebih panjang daripada dua bulan, dan mungkin nasihat hukum. Ukur dengan membayangkan akibat terburuk bagi satu orang yang tidak sempat membaca pengumumanmu.') },
      { id: 'pagi', title: 'Pagi setelahnya', body:
        p('Suatu hari tagihan itu tidak datang lagi. Kamu mungkin merasa kehilangan, dan sedikit heran karena dunia berjalan seperti biasa. Bidan sudah memakai jadwal di papan dermaga. Klub sepeda tetap berangkat pukul enam. Orang membawa kebiasaannya ke tempat lain, persis seperti yang kamu usahakan.',
          'Ada akhir pekan yang kembali menjadi milikmu, dan ruang untuk membuat sesuatu yang baru. Kali ini kamu punya kebiasaan yang belum kamu miliki dulu: sejak hari pertama, kamu sudah tahu bagaimana cara mengakhirinya dengan baik.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w38-32-pagi-tanpa-tagihan',
    title: 'Pagi Pertama Tanpa Tagihan Server',
    excerpt: 'Aplikasinya sudah tutup, dan pagi ini tidak ada yang harus dibayar atau diperiksa. Kenali rasa kosong setelah penutupan, dan apa yang layak dilakukan dengannya.',
    tags: ['Penutupan', 'Refleksi diri'],
    lead: 'Selama empat tahun, tanggal lima dimulai dengan membayar server sambil minum kopi. Hari ini kopinya ada, sedangkan tagihannya tidak. Tanganmu tetap membuka surel, karena begitulah tangan.',
    sections: [
      { id: 'kosong', title: 'Sepuluh menit yang tidak punya isi', body:
        p('Album foto keluarga besar itu sudah kamu tutup sebulan yang lalu. Semua foto sudah dipindahkan, para sepupu sudah diberi tahu, servernya sudah dihapus. Tidak ada yang salah. Justru itu yang membuat pagi ini janggal.',
          'Kamu menunggu rasa lega, dan yang datang campuran yang sulit dinamai. Ada ringan, ada sepi, ada dorongan untuk memeriksa grafik yang sudah tidak ada. Rutinitas kecil ternyata ikut menyangga harimu, bahkan rutinitas yang dulu kamu keluhkan.') },
      { id: 'terjadi', title: 'Apa yang sedang terjadi', body:
        p('Ketika sebuah pekerjaan berakhir, dua hal berhenti sekaligus: bebannya dan perannya. Beban yang hilang terasa di jadwal. Peran yang hilang terasa di pagi seperti ini. Selama bertahun-tahun kamu adalah orang yang mengurus album keluarga. Sekarang, siapa?',
          'Pertanyaan itu wajar dan biasanya sebentar saja. Sebagian orang buru-buru menutupinya dengan memulai proyek baru pada pagi yang sama. Beri waktu beberapa hari, supaya proyek berikutnya lahir dari keinginan, dan tidak sekadar mengisi lubang.') +
        vs('Dua jenis berhenti', 'Yang kamu lepaskan', 'Yang tetap ada',
          ['Tagihan tanggal lima', 'Foto-foto di tangan pemiliknya'],
          ['Kewajiban memperbarui', 'Pengetahuan yang kamu pelajari'],
          ['Peran sebagai pengurus', 'Hubungan dengan orang-orangnya'],
          ['Rasa bersalah karena menunda', 'Cerita tentang masa ramainya']) },
      { id: 'getar', title: 'Lalu HP-mu bergetar', body:
        p('Pesan dari seorang bibi, salah satu pengguna terakhir. Ada gambar terlampir, dan jarimu ragu. Jangan-jangan ada foto yang hilang. Jangan-jangan penggantinya bermasalah.') +
        chat('Pesan yang datang belakangan', 'Kabar sesudah tutup adalah umpan balik paling jujur yang bisa kamu terima.',
          { who: 'Bibi', text: 'Ini foto Lebaran kemarin, sudah masuk album yang baru. Gampang ternyata.' },
          { who: 'Kamu', text: 'Alhamdulillah. Yang lama-lama masih bisa dibuka, Bi?', me: true },
          { who: 'Bibi', text: 'Bisa. Semalam lihat foto kakekmu, sampai jam sebelas.' }) +
        p('Aplikasimu sudah tidak ada, dan yang penting dari aplikasi itu terus berlangsung di tempat lain. Barangkali inilah laporan akhir terbaik.') },
      { id: 'sepuluh', title: 'Memakai sepuluh menit itu', body:
        ol(b('Tanya satu orang.') + ' “Setelah pindah, ada yang susah?” Masalah kecil masih mudah ditolong sekarang.',
          b('Periksa pintu yang mungkin tertinggal.') + ' Lihat riwayat pembayaran. Kalau ada layanan yang masih menagih, tutup hari ini.',
          b('Hapus pengingatnya.') + ' Kalender yang terus berbunyi untuk sesuatu yang sudah selesai akan membuka lukanya setiap bulan.',
          b('Tulis setengah halaman.') + ' Apa yang bekerja, apa yang akan kamu lakukan lebih awal lain kali.') +
        p('Tulisan setengah halaman itu paling mudah dibuat sekarang. Tiga bulan lagi kamu hanya akan ingat bahwa semuanya berjalan lancar, padahal ada malam ketika unduhannya gagal untuk foto berukuran besar.') },
      { id: 'kabar', title: 'Kalau pesannya berisi kabar buruk', body:
        p('Bisa juga pesannya lain. “Foto pernikahan orang tuaku tidak ada di berkas unduhan.” Kalau data sudah dihapus, kamu tidak bisa mengembalikannya, dan jangan memberi harapan yang tidak ada.',
          'Yang masih bisa kamu lakukan: akui, minta maaf tanpa menyalahkan ia yang terlambat memeriksa, dan bantu mencari jalan lain. Mungkin sepupu yang mengunggahnya masih punya aslinya. Catat sebabnya, sebab ini pelajaran paling mahal dari seluruh penutupan, dan paling pantas dibawa ke yang berikutnya.') +
        fig('Setelah kabar buruk', 'Kejujuran lebih dulu, bantuan menyusul.',
          row(node('Akui', 'Datanya memang sudah tidak ada', true), arr(), node('Bantu', 'Cari pemilik foto aslinya'), arr(), node('Catat', 'Apa yang membuatnya terlewat'))) },
      { id: 'lanjut', title: 'Bulan depan', body:
        p('Pada tanggal lima berikutnya kamu mungkin masih teringat, dan pada tanggal lima sesudahnya mungkin tidak. Kebiasaan memudar dengan caranya sendiri.',
          'Kalau kamu ingin mengisi tempat itu, pilih sesuatu yang kecil. Pakai sepuluh menit tersebut untuk menengok satu hal lain yang kamu rawat, dan bertanya apakah ia masih melayani seseorang. Kamu sudah tahu cara mengakhiri sesuatu dengan baik, jadi pertanyaan itu tidak lagi menakutkan.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w38-33-alatnya-pergi-kebiasaannya-tinggal',
    title: 'Alatnya Pergi, Kebiasaannya Tinggal',
    excerpt: 'Ukuran penutupan yang berhasil terletak pada orangnya: apakah mereka masih bisa melakukan hal yang mereka sukai? Cara merencanakan dan memeriksanya.',
    tags: ['Penutupan', 'Pengguna'],
    lead: 'Jembatan gantung lama dibongkar setelah jembatan beton selesai. Anak-anak tetap berangkat sekolah lewat jalan yang sama, dan beberapa bulan kemudian tidak ada yang membicarakannya. Pembongkaran itu berhasil justru karena terasa biasa.',
    sections: [
      { id: 'ukuran', title: 'Mengukur di tempat yang benar', body:
        p('Kalau ditanya apakah sebuah penutupan berhasil, orang teknis cenderung melihat ke mesin. Server sudah mati, data sudah terhapus, tagihan berhenti. Semua itu perlu, dan semuanya menjawab pertanyaan “apakah pekerjaanku selesai?”',
          'Ada pertanyaan kedua yang lebih menentukan: apakah kegiatan orang-orangnya masih berjalan? Aplikasi dibuat untuk menyangga suatu kegiatan. Kalau penyangganya diangkat dan kegiatannya roboh, penutupan itu rapi di atas kertas dan buruk di kenyataan.') +
        table(['Dilihat dari mesin', 'Dilihat dari orang'],
          ['Server berhenti', 'Kelompok senam tetap bertemu'],
          ['Data terhapus', 'Catatan lama masih bisa dibuka pemiliknya'],
          ['Domain dialihkan', 'Orang tahu harus ke mana'],
          ['Tidak ada tiket baru', 'Tidak ada yang diam-diam berhenti']) },
      { id: 'pisah', title: 'Memisahkan alat dari kegiatan', body:
        p('Ambil aplikasi pencatat senam pagi lansia. Alatnya menyimpan jadwal, daftar hadir, dan urutan gerakan. Kegiatannya adalah belasan orang yang berkumpul di lapangan tiga kali sepekan, saling mengabari kalau ada yang tidak datang.',
          'Tulis kegiatannya dalam kalimat yang tidak menyebut aplikasi. “Kami bertemu Senin, Rabu, Jumat, mengikuti gerakan yang sama, dan tahu siapa yang absen.” Dari kalimat itu terlihat apa saja yang harus punya tempat baru.') +
        fig('Setiap kegiatan punya penyangga', 'Penyangga baru tidak harus digital. Yang penting, orangnya setuju memakainya.',
          row(node('Jadwal', 'dari layar'), arr(), node('Papan di balai warga')),
          row(node('Urutan gerakan', 'dari video aplikasi'), arr(), node('Lembar cetak dan berkas video')),
          row(node('Tahu siapa absen', 'dari daftar hadir'), arr(), node('Satu orang yang menelepon', '', true))) },
      { id: 'mengapa', title: 'Mengapa kebiasaan mudah putus', body:
        p('Kebiasaan bertahan karena langkahnya sudah tidak perlu dipikirkan. Ketika satu langkah hilang, orang harus berpikir lagi, dan pada saat itulah sebagian berhenti. Mereka tidak marah. Mereka menunda sekali, lalu dua kali, lalu tidak lagi datang.',
          'Itu sebabnya memindahkan sebaiknya terjadi selagi alat lama masih menyala. Orang mencoba cara baru dengan jaring pengaman. Kalau jadwal di papan ternyata sulit dibaca, mereka masih bisa membuka aplikasi dan memberi tahu kamu.') +
        cycle('Memindahkan sebuah kebiasaan', 'Jalankan selama alat lama masih hidup, dan ulangi sampai orang berhenti menengok ke belakang.', 'Pindah',
          ['Tunjukkan.', 'Perlihatkan cara barunya sekali.'],
          ['Dampingi.', 'Lakukan bersama pada kegiatan sungguhan.'],
          ['Lepas.', 'Biarkan mereka melakukannya sendiri.'],
          ['Tengok.', 'Tanya apa yang masih terasa canggung.']) },
      { id: 'cek', title: 'Memeriksanya setelah tutup', body:
        p('Pasang satu pengingat untuk dirimu sekitar sebulan setelah penutupan. Hubungi beberapa orang dan tanyakan kegiatannya, jangan aplikasinya. “Senamnya masih tiga kali sepekan?” menghasilkan jawaban yang lebih jujur daripada “penggantinya lancar?”',
          'Tiga hasil yang mungkin: kegiatannya berjalan dan orang hampir lupa pada alat lamanya, kegiatannya berjalan dengan tambalan yang merepotkan satu orang, atau kegiatannya berhenti. Hasil kedua patut diperhatikan. Di permukaan semuanya baik, padahal seseorang menanggung pekerjaan yang dulu dilakukan aplikasimu. Bantuan kecil pada titik ini sangat berarti.') },
      { id: 'tanpa', title: 'Berjalan tanpa kita', body:
        p('Ada bagian yang agak perih. Kalau pekerjaanmu berhasil, orang akan segera berhenti membutuhkanmu. Tidak ada yang menyebut namamu di lapangan senam. Bagi pembuat yang terbiasa dicari, ini terasa seperti dilupakan.',
          'Padahal itulah hadiahnya. Sebuah alat yang baik memberi orang kemampuan, dan kemampuan itu tidak ikut dicabut. Guru yang berhasil juga tahu rasanya melihat murid yang tidak lagi bertanya.') },
      { id: 'batas', title: 'Kalau kebiasaannya memang harus berakhir', body:
        p('Prinsip ini punya pengecualian. Kadang kegiatannya sendiri sudah selesai, dan memaksanya hidup di tempat baru hanya memindahkan beban. Komunitas yang tidak lagi bertemu tidak butuh grup baru. Mereka mungkin hanya ingin menyimpan foto dan berpamitan.',
          'Ada pula kegiatan yang memang bergantung pada sifat khas alatnya, seperti permainan daring yang dunianya hidup di server. Kamu tidak bisa memindahkannya ke papan pengumuman. Yang bisa kamu tawarkan adalah waktu yang cukup, acara penutup yang layak, dan cara bagi para pemainnya untuk tetap saling terhubung.',
          'Tanyakan kepada mereka mana yang berlaku. Orang biasanya tahu apakah mereka sedang ingin pindah atau ingin mengenang.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w38-34-mitos-sedikit-matikan-saja',
    title: 'Mitos: “Penggunanya Sedikit, Matikan Saja”',
    excerpt: 'Lima pemakai bisa berarti tidak penting, bisa juga berarti seluruh bagian yang bekerja dengannya. Dua hal yang wajib diketahui sebelum angka dijadikan alasan.',
    tags: ['Keputusan', 'Pengguna'],
    lead: 'Pintu darurat di gedungmu dipakai nol kali tahun ini. Dengan ukuran pemakaian, pintu itu calon pertama untuk ditutup dan dijadikan gudang.',
    sections: [
      { id: 'terasa', title: 'Mengapa angka kecil terasa sebagai jawaban', body:
        p('Angka memberi keputusan yang tampak bersih. Lima pemakai, dua hari kerja per bulan untuk merawatnya, coret. Tidak ada perdebatan, dan semua orang bisa kembali bekerja. Dalam rapat yang panjang, kejelasan seperti itu sangat menggoda.',
          'Ada juga reaksi balik. Setelah sadar terlalu lama membiarkan aplikasi sepi, orang bisa berayun ke ujung lain dan ingin bersih-bersih dengan cepat. Semangatnya bagus. Sayangnya, orang yang terseret biasanya mereka yang suaranya paling pelan.') },
      { id: 'lima', title: 'Lima orang yang tidak terlihat', body:
        p('Sebuah rumah sakit daerah punya alat kecil untuk mencocokkan stok darah antarcabang. Pemakainya lima petugas. Di laporan, alat itu berada di baris paling bawah, di bawah halaman menu kantin.',
          'Ketika akan dimatikan, seorang petugas menjelaskan apa yang terjadi tanpanya: menelepon empat cabang bergantian, tengah malam, sambil menunggu dokter. Lima orang itu adalah semua orang yang mengerjakan tugas tersebut. Pemakaiannya seratus persen.') +
        vs('Angka yang sama, dua cerita', 'Lima dari lima ribu', 'Lima dari lima',
          ['Hampir semua orang tidak butuh', 'Semua yang bertugas memakainya'],
          ['Ada jalan lain yang dipakai', 'Jalan lainnya telepon tengah malam'],
          ['Mungkin sisa kebiasaan', 'Bagian dari pekerjaan'],
          ['Pantas ditanya, lalu ditutup', 'Pantas diberi anggaran']) +
        p('Maka tanyakan penyebutnya. “Lima” belum berarti apa pun sampai kamu tahu lima dari berapa.') },
      { id: 'dua', title: 'Dua hal yang perlu diketahui', body:
        quad('Bergantung dan pengganti', 'Letakkan setiap aplikasi sepi di sini. Kotak yang disorot tidak boleh dimatikan hanya karena angkanya kecil.',
          ['Ada pengganti', 'Belum ada pengganti'], ['Sangat bergantung', 'Kurang bergantung'],
          [['Dampingi pindah', 'Tutup setelah lancar.'], ['Rawat', 'Dengan anggaran yang jelas.'], ['Tutup', 'Beri tahu dan beri waktu.'], ['Tanya lagi', 'Mungkin tidak butuh pengganti.']], 1) +
        ul(b('Seberapa bergantung mereka?') + ' Tanyakan apa yang terjadi pada hari pertama tanpa alat itu. “Agak repot” dan “pasien menunggu” menuntut jawaban yang berbeda.',
          b('Apakah ada penggantinya?') + ' Pengganti berarti sesuatu yang sudah dicoba oleh orangnya, dengan pekerjaan sungguhan. Alat yang menurutmu mirip belum termasuk.') },
      { id: 'siapa', title: 'Yang sedikit sering kali yang paling butuh', body:
        p('Fitur seperti teks besar, dukungan pembaca layar, atau bahasa daerah hampir selalu dipakai sedikit orang. Bagi mereka, fitur itu menentukan apakah aplikasinya bisa dipakai sama sekali. Menghapusnya karena jarang dipakai sama dengan memasang tangga dan mencabut landaian, lalu mencatat bahwa pengguna kursi roda memang jarang datang.',
          'Angka juga merekam masa lalu yang bermasalah. Kalau tombol pembaca layar tersembunyi di menu keempat, pemakaian yang rendah menceritakan letaknya, belum menceritakan kebutuhannya.') },
      { id: 'benar', title: 'Kapan mitos ini benar', body:
        p('Tentu ada saatnya angka kecil memang berarti selesai. Tandanya: orang yang tersisa sudah ditanya, mereka punya cara lain, dan tidak ada yang kehilangan sesuatu yang penting. Fitur ganti warna latar yang dipakai tujuh orang untuk iseng boleh pergi dengan satu pemberitahuan singkat.',
          'Ada juga keadaan ketika kamu tetap harus menutup walaupun orang bergantung. Uangnya habis, atau tidak ada yang sanggup merawatnya dengan aman. Alat stok darah yang tidak pernah ditambal mungkin lebih berbahaya daripada telepon. Dalam keadaan itu, jangan memakai angka kecil sebagai dalih. Katakan alasan yang sebenarnya, beri waktu lebih panjang, dan bantu mencari pihak yang mau mengambil alih.') },
      { id: 'ganti', title: 'Pertanyaan pengganti', body:
        quote('“Berapa persen dari orang yang seharusnya memakai, masih memakai? Dan apa yang terjadi pada mereka hari Senin kalau ini tidak ada?”') +
        p('Kalimat pertama memperbaiki penyebutnya. Kalimat kedua memaksa seseorang berbicara dengan orangnya, sebab dasbor tidak tahu apa-apa tentang hari Senin.',
          'Setelah dua jawaban itu ada, angka boleh kembali ke meja sebagai salah satu pertimbangan. Sering kali keputusannya tetap menutup. Bedanya, kamu bisa menjelaskannya kepada lima orang itu sambil menatap mata mereka.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w38-35-rawat-pindahkan-atau-tutup',
    title: 'Rawat, Pindahkan, atau Tutup: Putuskan Hari Ini',
    excerpt: 'Lembar keputusan satu halaman untuk aplikasi, fitur, atau server yang hampir tak terpakai. Diisi lengkap dengan contoh fitur cetak resi di sebuah ekspedisi.',
    tags: ['Praktik', 'Keputusan'],
    lead: 'Ambil satu hal yang nasibnya menggantung. Dalam setengah jam ke depan kamu akan mengisi empat baris, memilih satu dari tiga jalan, dan menuliskan tanggalnya.',
    sections: [
      { id: 'pilih', title: 'Memilih yang pertama', body:
        p('Jangan mulai dari yang paling rumit. Pilih yang ukurannya kecil dan membuatmu sedikit bersalah setiap kali melihatnya. Fitur dalam aplikasi juga boleh, karena fitur pun punya pemakai, data, dan biaya.',
          'Contoh kita datang dari aplikasi agen ekspedisi: fitur cetak resi lewat pencetak kecil yang tersambung dengan Bluetooth. Kebanyakan agen sudah mengirim resi digital. Setiap kali HP baru keluar, sambungan pencetaknya bermasalah lagi.') },
      { id: 'empat', title: 'Empat baris fakta', body:
        table(['Pertanyaan', 'Isian contoh'],
          ['Siapa yang masih memakainya?', 'Agen di pasar, agen di pelabuhan, dan koperasi sekolah'],
          ['Apa yang sebenarnya mereka butuhkan?', 'Bukti kertas untuk pengirim yang tidak membawa HP'],
          ['Data siapa yang tersimpan?', 'Nama dan alamat pada salinan resi, 90 hari terakhir'],
          ['Biaya setahun?', 'Sekitar 5 hari kerja, kebanyakan saat ada HP baru']) +
        p('Baris pertama harus berisi nama atau tempat yang bisa dihubungi. Kalau kamu hanya bisa menulis “beberapa agen”, berhenti dulu dan telepon satu di antaranya.',
          'Baris kedua sebaiknya tidak menyebut nama fiturnya. “Mereka butuh cetak resi Bluetooth” menutup semua pilihan. “Mereka butuh bukti kertas” membuka beberapa.') },
      { id: 'jalan', title: 'Memilih satu jalan', body:
        fig('Dua pertanyaan, tiga jalan', 'Jawab dari atas. Berhenti pada jawaban pertama yang cocok.',
          row(ask('Ada yang kehilangan hal penting?'), arr('tidak'), node('Tutup', 'Pilih tanggalnya')),
          row(ask('Ada cara lain yang sudah mereka coba?'), arr('ya'), node('Pindahkan', 'Dampingi, lalu tutup', true)),
          row(ask('Belum ada?'), arr('maka'), node('Rawat', 'Tulis anggaran dan pemegang'))) +
        p('Untuk cetak resi, jawabannya ya untuk pertanyaan pertama, sebab pengirim di pasar benar-benar butuh kertas. Pertanyaan kedua menarik. Agen koperasi sekolah ternyata sudah lama mencetak lewat komputer karena kesal dengan sambungan Bluetooth. Artinya ada cara lain yang terbukti jalan, dan dua agen lain bisa dibantu mencobanya.') },
      { id: 'tulis', title: 'Menulis keputusannya', body:
        anatomy('Keputusan dalam satu paragraf', 'Salin susunannya, ganti isinya. Orang yang tidak ikut berpikir harus bisa memahaminya.',
          ['Kami memindahkan pemakai cetak resi Bluetooth ke cetak lewat komputer.', 'Jalan yang dipilih, dengan kata kerja yang jelas.'],
          ['Alasannya: tiga agen tersisa, lima hari kerja setahun, dan cara lain sudah dipakai satu agen.', 'Fakta yang membuatnya masuk akal.'],
          ['[Nama] mendampingi dua agen sampai 20 Maret.', 'Siapa mengerjakan apa.'],
          ['Fitur lama dimatikan 30 April, kecuali salah satu agen belum bisa mencetak.', 'Tanggal, dan keadaan yang membatalkannya.']) +
        p('Kalimat terakhir penting. Ia menunjukkan kepada agen bahwa tanggalnya serius, dan bahwa mereka tidak akan ditinggal kalau penggantinya gagal.') },
      { id: 'tiga', title: 'Bentuk untuk dua jalan lainnya', body:
        ul(b('Rawat.') + ' “Kami merawat [nama] sampai [tanggal tinjau]. Pemegangnya [nama], anggarannya [jam] per tahun. Selama itu tidak ada fitur baru.”',
          b('Tutup.') + ' “Kami menutup [nama] pada [tanggal]. Data dihapus [tanggal]. Pemakai terakhir sudah diberi tahu pada [tanggal].”',
          b('Belum bisa memutuskan.') + ' “Kami menunggu [informasi] sampai [tanggal]. Yang mencarinya [nama].”') +
        p('Bentuk ketiga sah. Menunggu sampai Maret karena kontrak pelabuhan baru jelas bulan itu adalah keputusan sungguhan. Yang membuatnya sah adalah informasi yang ditunggu dan orang yang mencarinya.') },
      { id: 'cek', title: 'Sebelum lembarnya disimpan', body:
        checks('Lembar keputusan lengkap kalau',
          'Minimal satu pemakai sudah diajak bicara langsung.',
          'Kebutuhannya ditulis tanpa menyebut nama fitur.',
          'Jalan yang dipilih hanya satu.',
          'Ada tanggal dan nama untuk setiap pekerjaan.',
          'Orang yang terdampak akan mendengar kabarnya darimu.') +
        p('Pasang tanggalnya di kalender, bagikan kepada yang terlibat, lalu selesai untuk hari ini. Kalau kamu punya sepuluh hal yang menggantung, kerjakan satu lembar per pekan. Lembar kedua biasanya selesai dalam separuh waktu, karena kamu sudah tahu pertanyaan mana yang membuatmu berhenti lama.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w38-36-empat-baris-untuk-berpamitan',
    title: 'Kalau Hanya Punya Empat Baris untuk Berpamitan',
    excerpt: 'Latihan menulis halaman pamit untuk buatanmu yang masih hidup. Empat baris yang memaksa kamu menemukan apa yang paling berarti, dan apa yang belum beres.',
    tags: ['Refleksi diri', 'Menulis'],
    lead: 'Bayangkan salah satu buatanmu harus tutup bulan depan. Di alamat lamanya kamu hanya boleh meninggalkan empat baris. Tidak ada menu, tidak ada gambar.',
    sections: [
      { id: 'tulis', title: 'Tulis dulu, jangan dipikirkan', body:
        p('Pilih sesuatu yang masih berjalan dan masih kamu sukai. Latihan ini lebih berguna untuk benda yang hidup, karena yang kamu temukan masih bisa ditindaklanjuti. Pasang pewaktu lima menit dan tulis empat baris. Jangan menghapus.',
          'Kalau macet, bayangkan pembacanya: orang yang mengikuti tautan lama, tiga tahun dari sekarang, sambil berharap aplikasinya masih ada.') +
        quote('“Kami membantu orang menemukan tukang di dekat rumahnya selama enam tahun.', 'Layanan ini tutup pada [tanggal], dan semua data sudah dihapus.', 'Para tukang bisa ditemui lewat paguyuban di [alamat].', 'Terima kasih sudah membuka pintu untuk orang yang belum kamu kenal.”') +
        p('Contoh itu untuk sebuah direktori tukang. Punyamu akan terdengar berbeda, dan memang seharusnya.') },
      { id: 'baris', title: 'Apa yang muncul di baris pertamamu?', body:
        table(['Baris pertamamu berisi', 'Yang mungkin ditunjukkannya'],
          ['Terima kasih', 'Hubungan dengan orangnya paling berarti bagimu'],
          ['Permintaan maaf', 'Ada sesuatu yang terasa belum beres'],
          ['Penjelasan alasan', 'Kamu mengkhawatirkan penilaian orang'],
          ['Angka pencapaian', 'Kamu ingin masa ramainya diingat'],
          ['Cerita kecil', 'Kamu tahu persis siapa yang pernah tertolong']) +
        p('Tidak ada urutan yang lebih mulia. Perhatikan saja apa yang keluar sebelum kamu sempat merapikannya. Permintaan maaf yang muncul di baris pertama paling layak ditelusuri, karena benda itu masih hidup dan kamu masih bisa memperbaikinya.') },
      { id: 'kosong', title: 'Baris mana yang tidak bisa kamu isi?', body:
        p('Halaman pamit yang baik biasanya menjawab empat hal: apa ini dulu, apa yang terjadi, ke mana orang harus pergi, dan terima kasih. Cocokkan dengan tulisanmu dan lihat bagian yang kosong.') +
        ul(b('Tidak bisa menjelaskan apa ini.') + ' Mungkin tujuannya sudah kabur juga untuk penggunamu sekarang.',
          b('Tidak tahu nasib datanya.') + ' Kamu belum punya rencana untuk titipan orang.',
          b('Tidak tahu ke mana orang harus pergi.') + ' Cari tahu penggantinya, walaupun kamu tidak berniat tutup.',
          b('Tidak tahu harus berterima kasih kepada siapa.') + ' Sudah waktunya berkenalan dengan pemakainya.') +
        p('Setiap baris yang kosong menunjuk pada pekerjaan yang bisa dimulai selagi semuanya masih menyala.') },
      { id: 'nyata', title: 'Dari empat baris ke hari ini', body:
        p('Bagian paling mengejutkan dari latihan ini biasanya datang dari kalimat terima kasih. Kalau kamu bisa menuliskannya dalam halaman pamit, kenapa menunggu sampai tutup?') +
        story('Yang tidak perlu menunggu akhir', 'Ambil satu baris dari tulisanmu dan pindahkan ke masa sekarang.',
          { at: 'Maaf', title: 'Perbaiki yang mengganjal', text: 'Balas pesan yang terlewat, betulkan janji yang belum ditepati.' },
          { at: 'Terima kasih', title: 'Ucapkan sekarang', text: 'Kirim kepada satu orang yang ikut menghidupkannya.', mood: 'up' },
          { at: 'Arah', title: 'Tulis jalan keluarnya', text: 'Cara mengambil data, di halaman bantuan.' },
          { at: 'Cerita', title: 'Simpan', text: 'Catat kejadian kecil itu sebelum ingatanmu memudar.' }) },
      { id: 'jujur', title: 'Memeriksa kejujurannya', body:
        p('Baca ulang tulisanmu dengan mata orang yang kecewa. Apakah ada kalimat yang menghindar? “Kami memutuskan untuk fokus ke hal lain” terdengar rapi, dan pembaca tidak belajar apa-apa darinya. “Saya tidak sanggup lagi merawatnya sendirian” lebih pendek dan lebih mudah dihormati.',
          'Periksa juga janji yang berlebihan. “Kami akan selalu ada untukmu” tidak pantas berada di halaman penutupan. Lebih baik satu alamat surel yang benar-benar dibaca sampai tanggal tertentu, lengkap dengan tanggalnya.',
          'Kalau kamu bekerja dalam tim, minta satu rekan menulis versinya sendiri tanpa melihat punyamu. Dua halaman pamit untuk benda yang sama sering menunjukkan bahwa kalian merawatnya dengan alasan yang berbeda, dan itu percakapan yang berharga.') },
      { id: 'simpan', title: 'Simpan dengan tanggal', body:
        p('Taruh empat baris itu di catatan proyekmu, beri tanggal, lalu lanjutkan merawat. Menulisnya tidak mempercepat akhirnya. Banyak hal yang dirawat dengan baik bertahan lama justru karena pemiliknya tahu apa yang paling berarti di dalamnya.',
          'Buka lagi setahun kemudian. Kalau barisnya masih terasa tepat, bagus. Kalau ada yang berubah, kamu akan melihat ke mana buatanmu bergerak selama ini.',
          'Dan kalau suatu hari halaman itu benar-benar dibutuhkan, kamu tidak perlu menulisnya pada malam yang berat. Kalimat terbaiknya sudah kamu tulis ketika hatimu masih ringan.') },
    ],
  },
];
