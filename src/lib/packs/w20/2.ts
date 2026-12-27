import { p, ul, ol, b, table, fig, node, arr, ask, row, vs, checks, chat, story, quad, range, receipt, screens, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w20-07-yakin-yang-terus-bergerak',
    title: 'Menunggu Yakin, dan Yakin yang Terus Bergerak Menjauh',
    excerpt: 'Menahan kabar sampai semuanya jelas terdengar bertanggung jawab. Sayangnya “hampir ketemu” bisa terucap berkali-kali, sementara orang di luar tetap tidak tahu apa-apa.',
    tags: ['Komunikasi', 'Insiden'],
    lead: 'Kalimat “tunggu sampai kita yakin” hampir selalu diucapkan oleh orang yang berniat baik. Itulah yang membuatnya sulit dibantah, dan karena itu pula ia bisa menahan kabar berjam-jam.',
    sections: [
      { id: 'niat', title: 'Niatnya baik', body:
        p('Kamu memegang sebuah gangguan di aplikasi dompet digital. Sejak siang, sebagian isi ulang saldo dari bank tidak masuk. Uang pengguna sudah terpotong, saldonya belum bertambah. Seseorang bertanya apakah pengguna perlu dikabari.',
          'Kamu menimbang. Penyebabnya belum ada. Jam selesainya belum ada. Kalau kamu menulis “lima menit lagi” lalu ternyata dua jam, kemarahannya akan berlipat. Lebih baik diam sebentar, lalu bicara sekali dengan lengkap. Semua pertimbangan itu masuk akal, satu per satu.',
          'Yang tidak kamu hitung adalah berapa lama “sebentar” itu akan berlangsung.') },
      { id: 'bergerak', title: 'Kenapa rasa yakin selalu mundur', body:
        story('Hampir ketemu, empat kali', 'Contoh urutan. Setiap titik terasa seperti alasan yang wajar untuk menunggu sedikit lagi.',
          { at: '13.10', title: '“Sepertinya dari bank”', text: 'Tunggu konfirmasi bank dulu, baru umumkan.' },
          { at: '13.35', title: '“Bank bilang normal”', text: 'Berarti dari sisi kita. Cari sebentar lagi, baru umumkan.', mood: 'down' },
          { at: '13.50', title: '“Hampir ketemu”', text: 'Sayang kalau dikabari sekarang, sebentar lagi selesai.', mood: 'down' },
          { at: '14.25', title: '“Hampir ketemu, beneran”', text: 'Lebih dari satu jam lewat tanpa satu kalimat pun ke luar.', mood: 'down' }) +
        p('Mencari penyebab adalah pekerjaan yang ujungnya tidak kelihatan. Setiap jawaban membuka pertanyaan baru. Kalau kabar kamu ikat pada ujung itu, jadwalnya ikut tidak kelihatan.',
          'Ada jebakan tambahan. Semakin lama kamu diam, semakin berat rasanya untuk mulai. Setelah satu jam, kabar pertama harus sekaligus menjelaskan kenapa baru sekarang. Jadi kamu menunggu lagi sampai punya sesuatu yang cukup besar untuk menutupi keterlambatan itu.') },
      { id: 'pisah', title: 'Dua hal yang tertumpuk', body:
        p('Kalau diperiksa, yang kamu tunggu sebenarnya hanya dua informasi: apa yang rusak dan kapan beres. Dua-duanya memang belum ada, dan menahan diri untuk tidak menebaknya adalah keputusan yang benar.',
          'Di luar dua itu, tanganmu sudah penuh. Uang yang terpotong tercatat di bank. Isi ulang lewat minimarket masih jalan. Transaksi yang tertunda bisa ditelusuri, jadi pengguna tidak perlu mengirim uang untuk kedua kalinya. Semua fakta itu sudah benar sejak pukul 13.10, dan akan tetap benar apa pun penyebab yang ditemukan nanti.') +
        vs('Ditahan bersama, padahal berbeda', 'Memang belum bisa', 'Sudah bisa sejak awal',
          ['Apa penyebabnya', 'Apa yang gagal dan sejak kapan'],
          ['Kapan selesai', 'Kapan kabar berikutnya'],
          ['Berapa total yang kena', 'Cara lain yang masih jalan']) },
      { id: 'korban', title: 'Siapa yang membayar penantianmu', body:
        p('Selama kamu menunggu yakin, pengguna mengambil keputusan tanpa bahan. Ada yang mengulang isi ulang dan uangnya terpotong dua kali. Ada yang menghubungi bank, lalu diminta kembali ke aplikasimu. Ada yang sedang berdiri di depan kasir dengan belanjaan yang sudah dipindai.',
          'Setelah gangguannya selesai, tim harus membereskan akibat dari keputusan-keputusan itu. Isi ulang ganda perlu dicocokkan satu per satu, dan sebagian besarnya tidak akan terjadi kalau sejak awal ada yang menulis, “jangan mengulang isi ulang, uang Anda tercatat”.') },
      { id: 'kebiasaan', title: 'Ganti pemicunya', body:
        p('Cara keluarnya adalah berhenti memakai rasa yakin sebagai pemicu. Rasa yakin tidak punya jam. Pakailah pemicu yang bisa dilihat semua orang:') +
        ol('Gangguannya sudah dipastikan nyata, dan ada pengguna yang sedang menunggu. Kabar pertama keluar.',
          'Sekian menit berlalu sejak kabar terakhir. Kabar berikutnya keluar, apa pun keadaannya.',
          'Ada fakta baru yang mengubah apa yang harus dilakukan pengguna. Kabar tambahan keluar saat itu juga.') +
        p('Perhatikan bahwa tidak ada baris “penyebab ditemukan” di daftar itu. Penemuan penyebab penting untuk tim, tetapi bagi pengguna ia baru terasa ketika sesuatu berubah di layarnya.',
          'Untuk dirimu sendiri, jadikan kata “hampir” sebagai alarm. Begitu kamu mendengar “hampir ketemu” untuk kedua kalinya, berhenti menunggu dan tulis apa yang sudah ada.') },
      { id: 'kalimat', title: 'Kabar yang bisa keluar pukul 13.10', body:
        p('Kembali ke isi ulang yang tidak masuk. Dengan bahan yang ada pada menit pertama, kabarnya bisa berbunyi: “Sejak sekitar pukul satu, sebagian isi ulang dari bank belum menambah saldo. Mohon jangan mengulang. Isi ulang lewat minimarket tetap bisa dipakai. Kami kabari lagi pukul 13.40.”',
          'Bandingkan dengan keadaan pukul 14.25. Penyebabnya mungkin sudah hampir ketemu, tetapi tidak satu kata pun di pesan itu akan berubah karenanya. Lebih dari satu jam menunggu ternyata tidak menambah mutu kabarnya. Yang bertambah hanya jumlah orang yang telanjur mengulang.') },
      { id: 'batas', title: 'Kapan menunggu memang tepat', body:
        p('Ada keadaan di mana menunda sebentar masuk akal. Laporan baru satu dan belum bisa diulang, misalnya. Memastikan dulu bahwa gangguannya benar-benar ada lebih baik daripada membuat ribuan orang khawatir tentang saldo yang baik-baik saja.',
          'Fakta yang menyangkut uang juga perlu diperiksa sebelum ditulis. Kalimat “uang Anda tercatat” hanya boleh keluar kalau memang sudah ada yang melihat catatannya. Kalau belum, tulis yang sudah pasti saja, dan tugaskan seseorang memeriksa catatan itu sekarang juga.',
          'Jadi yang ditunggu adalah kepastian untuk ' + b('setiap kalimat') + '. Menunggu kepastian untuk seluruh cerita akan membuatmu diam sampai ceritanya tamat.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w20-08-petugas-siap-di-dekat-mereka',
    title: 'Petugas Siap Menolong, Orang di Dekatnya Tidak Tahu',
    excerpt: 'Jalan darurat sudah disiapkan, tetapi pengguna masih menekan tombol yang sama berulang kali. Cara mengenali jurang beberapa meter itu dan menutupnya dengan cepat.',
    tags: ['Insiden', 'Pengalaman pengguna'],
    lead: 'Kamu sudah menelepon, sudah mengatur, sudah memastikan ada orang yang bisa membantu di lokasi. Satu hal kecil belum terjadi: belum ada yang memberi tahu orang yang perlu dibantu.',
    sections: [
      { id: 'loker', title: 'Di depan loker yang tidak mau terbuka', body:
        p('Seorang pengguna berdiri di depan loker paket di lobi apartemen. Ia memasukkan kode dari aplikasi, layarnya berkedip, pintunya tetap tertutup. Ia mengulang. Lima kali. Di belakangnya mulai ada orang lain yang memegang ponsel dengan wajah serupa.',
          'Beberapa meter dari sana duduk seorang penjaga lobi. Sepuluh menit lalu kamu menelepon pengelola dan meminta penjaga membuka loker dengan kunci cadangan bagi siapa pun yang bisa menunjukkan kodenya. Penjaga siap. Kuncinya sudah di meja.',
          'Penjaga mengira orang-orang itu sedang mencoba sendiri. Orang-orang itu mengira penjaga tidak ada hubungannya dengan loker. Kamu, di tempat lain, mengira masalahnya sudah tertangani.') +
        screens('Layar yang dilihat pengguna', 'Pertolongannya sama. Hanya layar kedua yang memberitahukannya.',
          { name: 'Sekarang', state: 'error', text: 'Kode tidak dapat diproses.', button: 'Coba lagi' },
          { name: 'Seharusnya', state: 'ok', text: 'Loker sedang terganggu. Tunjukkan kode ini ke penjaga lobi.', button: 'Tampilkan kode' }) },
      { id: 'terjadi', title: 'Yang sebenarnya sedang terjadi', body:
        p('Jalan darurat punya dua bagian: menyiapkannya dan mengumumkannya. Bagian pertama terasa seperti pekerjaan. Kamu menelepon, bernegosiasi, dan mendapat persetujuan. Setelah itu ada rasa lega, dan rasa lega itu mudah disangka sebagai tanda selesai.',
          'Bagian kedua sering tertahan karena tercampur dengan urusan lain. Kamu berpikir, “nanti sekalian kukabari kalau penyebabnya sudah ketemu.” Akibatnya informasi yang sudah matang ikut antre di belakang informasi yang masih mentah.',
          'Bagi orang di depan loker, jalan darurat yang tidak diumumkan sama dengan jalan darurat yang tidak ada.') },
      { id: 'tanda', title: 'Tanda jurangnya masih terbuka', body:
        ul('Orang yang menjalankan jalan darurat melapor sepi, padahal laporan gangguan masih ramai.',
          'Catatan sistem memperlihatkan percobaan yang sama berulang dari pengguna yang sama.',
          'Pesan yang masuk bertanya “harus bagaimana?”, dan kamu tahu jawabannya.',
          'Di dalam tim ada yang berkata “kan sudah ada penjaganya”, tetapi tidak ada yang bisa menunjukkan kapan pengguna diberi tahu.') +
        p('Tanda pertama paling mudah diperiksa. Telepon lagi orang di lokasi dan tanyakan berapa orang yang sudah datang kepadanya. Kalau jawabannya nol, masalahmu sekarang adalah kabar.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk menutupnya', body:
        ol(b('Cari tempat mata mereka berada.') + ' Orang di depan loker melihat layar loker dan aplikasi. Mereka tidak sedang membuka media sosialmu.',
          b('Minta penolong yang mendekat.') + ' Penjaga bisa berdiri di samping loker dan menyapa lebih dulu. Ini kabar tercepat, dan tidak perlu rilis apa pun.',
          b('Tempel tulisan.') + ' Selembar kertas “Loker terganggu, tunjukkan kode ke penjaga” bekerja bahkan untuk orang yang ponselnya hampir mati.',
          b('Ubah pesan galatnya.') + ' Kalau teksnya bisa diganti dari server, ganti sekarang. Pesan “coba lagi” sedang menyuruh orang melakukan hal yang sia-sia.',
          b('Balas laporan yang terbuka.') + ' Gunakan kalimat yang sama dengan tulisan di kertas.') +
        p('Kerjakan dari atas. Dua langkah pertama hanya butuh satu panggilan telepon.') },
      { id: 'periksa', title: 'Pastikan kabarnya sampai', body:
        chat('Panggilan kedua yang sering terlewat', 'Satu menit untuk tahu apakah jalan daruratnya benar-benar dipakai.',
          { who: 'Kamu', text: 'Pak, sudah ada berapa orang yang minta dibukakan?', me: true },
          { who: 'Penjaga', text: 'Baru dua. Yang lain masih coba-coba di mesin.' },
          { who: 'Kamu', text: 'Boleh berdiri di samping loker dan tawarkan langsung? Kertasnya kukirim ke resepsionis.', me: true }) +
        p('Percakapan ini menghasilkan informasi yang tidak ada di layar pemantauan mana pun. Kamu jadi tahu bahwa pertolongannya berjalan, siapa yang memakainya, dan hambatan apa yang masih ada di lapangan.') },
      { id: 'lain-kali', title: 'Gabungkan dua pekerjaan itu', body:
        p('Supaya jurang ini tidak terbuka lagi, ubah cara timmu menyebut jalan darurat. Jangan menganggapnya siap sebelum dua pertanyaan terjawab: siapa yang menolong, dan dari mana pengguna tahu.',
          'Praktiknya sederhana. Orang yang menelepon penjaga lobi langsung menyebutkan kalimat pengumumannya di panggilan yang sama: “Nanti di aplikasi akan tertulis, tunjukkan kode ke penjaga. Benar begitu ya, Pak?” Dalam satu percakapan kamu mendapat persetujuan, memeriksa isi kabar, dan membuat penjaga tahu apa yang akan dikatakan orang ketika menghampirinya.',
          'Setelah itu, kalimatnya tinggal dikirim. Tidak perlu menunggu siapa pun menemukan apa yang salah dengan pintunya.') },
      { id: 'hati', title: 'Hati-hati pada dua hal', body:
        p('Pertama, jangan mengumumkan jalan darurat yang belum benar-benar siap. Mengirim puluhan orang ke penjaga yang belum diberi tahu akan membuat dua pihak sama-sama kesal. Pastikan dulu ia mengangguk.',
          'Kedua, pikirkan siapa saja yang akan membaca pengumumannya. Loker dibuka berdasarkan kode, jadi pengumuman tetap harus menyebut kodenya. Kalimat “penjaga akan membukakan loker” tanpa syarat bisa mengundang orang yang mengambil paket milik tetangganya.',
          'Setelah loker normal, cabut kertasnya dan kabari penjaga bahwa tugas tambahannya selesai. Jalan darurat yang lupa ditutup bisa menjadi lubang baru, dan orang yang menjalankannya layak tahu kapan ia boleh kembali duduk.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w20-09-kabar-dan-jawaban-berbeda',
    title: 'Kabar dan Jawaban Adalah Dua Hal yang Berbeda',
    excerpt: 'Jawaban menjelaskan apa yang rusak dan kapan beres. Kabar menjelaskan keadaan dan pilihan saat ini. Memisahkan keduanya membuatmu bisa bicara jauh lebih awal.',
    tags: ['Komunikasi', 'Cara berpikir'],
    lead: 'Banyak orang merasa tidak punya apa-apa untuk disampaikan, padahal yang tidak mereka punya hanya satu jenis informasi. Jenis yang lain sudah tergeletak di meja.',
    sections: [
      { id: 'beda', title: 'Dua jenis informasi', body:
        p(b('Jawaban') + ' menutup pertanyaan. Ia menyebut apa yang rusak, kenapa, dan kapan beres. Jawaban lahir dari penyelidikan, sehingga waktunya tidak bisa kamu tentukan.',
          b('Kabar') + ' menemani pertanyaan yang masih terbuka. Ia menyebut apa yang sedang terjadi, apa yang bisa dilakukan sekarang, dan kapan akan ada kabar lagi. Kabar lahir dari pengamatan, dan pengamatan hampir selalu sudah kamu punya begitu gangguannya dipastikan.',
          'Keduanya sering dipanggil dengan nama yang sama. “Ada info?” bisa berarti salah satu dari dua hal ini. Kalau kamu mendengarnya sebagai permintaan jawaban, kamu akan berkata “belum ada”, dan kabar yang sudah siap ikut terkubur.') },
      { id: 'bengkel', title: 'Contoh dari bengkel', body:
        p('Kamu menitipkan motor pagi-pagi karena mesinnya sering mati. Siang hari kamu bertanya lewat pesan. Bandingkan dua balasan yang sama-sama jujur:') +
        chat('Dua bengkel, pengetahuan yang sama', 'Kedua montir belum menemukan penyebabnya. Hanya satu yang membuatmu bisa mengatur sore harimu.',
          { who: 'Kamu', text: 'Gimana motor saya?', me: true },
          { who: 'Bengkel A', text: 'Belum ketemu, Pak/Bu.' },
          { who: 'Bengkel B', text: 'Belum ketemu. Aki dan busi sudah dicek, aman. Hari ini belum bisa dibawa pulang. Jam 4 saya kabari lagi.' }) +
        p('Bengkel B tidak lebih pintar. Montirnya hanya memisahkan jawaban yang belum ada dari kabar yang sudah ada. Dengan balasannya kamu tahu harus pulang naik apa, dan itulah keputusan yang sebenarnya sedang kamu tunggu.') },
      { id: 'kenapa', title: 'Kenapa kabar tetap berguna tanpa jawaban', body:
        p('Orang yang terkena gangguan memikul dua beban. Beban pertama adalah gangguannya. Beban kedua adalah ketidaktahuan: apakah ini hanya terjadi padaku, apakah aku berbuat salah, apakah aku harus tetap di sini. Jawaban mengangkat beban pertama. Kabar sudah bisa mengangkat sebagian besar beban kedua, jauh sebelum perbaikan selesai.',
          'Ada alasan praktis juga. Hampir semua keputusan pengguna selama gangguan tidak bergantung pada penyebab. Mau menunggu atau pergi, mau mencoba cara lain atau pulang, semuanya ditentukan oleh keadaan sekarang. Tahu bahwa masalahnya ada di “sertifikat yang kedaluwarsa” tidak mengubah satu pun dari keputusan itu.') +
        table(['Keputusan pengguna', 'Butuh jawaban?', 'Cukup dengan kabar?'],
          ['Menunggu atau pergi', 'Tidak harus', 'Ya, jam kabar berikutnya membantu'],
          ['Mencoba lagi atau berhenti', 'Tidak', 'Ya'],
          ['Pindah ke cara lain', 'Tidak', 'Ya, sebutkan caranya'],
          ['Percaya ini tidak terulang', 'Ya', 'Belum cukup']) },
      { id: 'periksa', title: 'Cara memisahkannya di kepalamu', body:
        fig('Satu pertanyaan penyaring', 'Informasi di jalur kabar bisa keluar sekarang. Jalur jawaban menunggu bukti.',
          row(node('Yang kamu tahu', 'Satu butir informasi'), arr(), ask('Bergantung pada penyebab?'), arr('tidak'), node('Kabar', 'Sampaikan', true)),
          row(node('Kalau ya', 'Penyebab, jam selesai'), arr(), node('Jawaban', 'Tunggu terbukti'))) +
        p('Coba tuliskan semua yang kamu tahu tentang gangguan terakhir, satu butir per baris, lalu lewatkan ke pertanyaan itu. Biasanya daftar kabar lebih panjang daripada dugaanmu. “Terjadi sejak pukul sembilan”, “hanya di ponsel lama”, dan “datanya tidak hilang” semuanya bisa berdiri tanpa penyebab.') },
      { id: 'dua-orang', title: 'Pemilik yang berbeda, irama yang berbeda', body:
        p('Pemisahan ini juga menolong pembagian kerja. Jawaban dimiliki oleh orang yang menyelidiki. Iramanya tidak teratur: kadang ketemu dalam lima menit, kadang baru besok. Kabar bisa dimiliki orang lain, dengan irama yang tetap.',
          'Kalau satu orang memegang keduanya, yang satu akan mengalahkan yang lain. Penyelidik yang harus menulis akan kehilangan jejak pikirannya, atau sebaliknya menunda menulis sampai penyelidikannya selesai. Montir di bengkel tadi bisa tetap memegang kunci pas selama ada orang di meja depan yang membalas pesan.',
          'Di tim yang hanya berisi satu orang, pisahkan lewat waktu. Tentukan menit untuk menulis kabar, dan di luar menit itu jangan memikirkannya.') },
      { id: 'batas', title: 'Tempat pemisahan ini berhenti bekerja', body:
        p('Kabar tidak bisa menggantikan jawaban selamanya. Kalau gangguan yang sama datang untuk ketiga kalinya, “kami sedang menanganinya” sudah kehilangan nilainya. Orang menagih penjelasan, dan mereka berhak mendapatkannya. Hutang jawaban tetap harus dibayar setelah keadaan pulih.',
          'Kabar juga tidak boleh menjadi cara menghindar. Kalau kamu sudah tahu penyebabnya dan pengguna perlu bertindak karenanya, misalnya mengganti kata sandi, menyebut “ada sedikit kendala” berarti menyembunyikan jawaban di balik kabar. Itu lebih buruk daripada diam.',
          'Di antara dua batas itu ada wilayah yang luas, dan di sanalah sebagian besar gangguan berada. Penyebab belum ketemu, orang sudah menunggu, dan kamu sudah memegang cukup banyak fakta untuk menemani mereka.',
          'Maka lain kali ada yang bertanya “ada info?”, jawab dua kali. Sekali untuk jawaban: “Penyebabnya belum.” Sekali untuk kabar: “Yang sudah pasti, begini.” Kebiasaan kecil ini mencegah kalimat pertama menelan kalimat kedua.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w20-10-lebih-baik-diam-daripada-salah',
    title: 'Mitos: Lebih Baik Diam daripada Salah',
    excerpt: 'Takut salah bicara membuat banyak tim memilih tidak bicara sama sekali. Ada pilihan ketiga yang sering terlupa: mengatakan hanya bagian yang sudah pasti.',
    tags: ['Komunikasi', 'Risiko'],
    lead: 'Pepatah “diam itu emas” lahir untuk percakapan biasa. Saat air di rumah orang mati sejak subuh, diam punya harga yang lain.',
    sections: [
      { id: 'takut', title: 'Ketakutan yang bisa dimengerti', body:
        p('Hampir semua orang yang pernah mengurus gangguan punya kenangan tentang janji yang meleset. Kamu menulis “siang ini normal kembali”, lalu malam datang dan layanannya masih mati. Balasan yang kamu terima setelah itu jauh lebih pedas daripada saat kamu belum menulis apa-apa.',
          'Dari pengalaman itu lahir pelajaran yang terlalu lebar. Yang keliru adalah menebak jam selesai, tetapi yang kamu ingat adalah “jangan bicara”. Seluruh kabar ikut dihukum karena satu kalimat di dalamnya.') },
      { id: 'tiga', title: 'Pilihannya ada tiga', body:
        p('Mitos ini hidup karena membagi dunia menjadi dua: diam, atau bicara dan berisiko salah. Tambahkan satu pertanyaan, “apakah kalimat ini sudah pasti?”, dan petanya berubah.') +
        quad('Peta kabar saat air mati', 'Contoh dari layanan air bersih. Kotak yang disorot adalah pilihan ketiga.', ['Tidak disampaikan', 'Disampaikan'], ['Sudah pasti', 'Masih dugaan'],
          [['Terbuang', 'Lokasi truk air tidak diberitahukan'], ['Kabar yang aman', 'Air mati di 3 RW, truk air di balai warga'], ['Disimpan dulu', '“Mungkin pipa utama retak”'], ['Berbahaya', '“Dua jam lagi pasti nyala”']], 1) +
        p('Perhatikan kotak kiri atas. Orang yang memilih diam menghindari kotak kanan bawah, dan itu bagus. Ia hanya tidak sadar bahwa pada saat yang sama ia membuang isi kotak kiri atas, yaitu pertolongan yang sudah tersedia.') },
      { id: 'harga', title: 'Diam juga bisa salah', body:
        p('Kita cenderung menghitung kesalahan karena berbicara, sebab ada kalimat yang bisa ditunjuk. Kesalahan karena diam jarang ditagih, karena tidak meninggalkan tangkapan layar. Bukan berarti ia gratis.') +
        receipt('Nota untuk satu pagi tanpa kabar', 'Contoh. Tidak satu pun butir ini akan ditagihkan kepada orang yang memilih diam.', 'dibayar warga',
          ['Menunggu di rumah tanpa kepastian', 'setengah hari'],
          ['Beli air galon tambahan', 'uang sendiri'],
          ['Truk air di balai warga', 'sepi, tak ada yang tahu'],
          ['Kabar buatan sendiri di grup', 'menyebar cepat']) +
        p('Baris terakhir layak diperhatikan. Ketika sumber resmi kosong, orang akan memakai apa saja yang tersedia. Kabar bahwa airnya tercemar bisa beredar dari satu tebakan di grup warga. Kamu akhirnya tetap harus menghadapi kabar yang salah, hanya saja kali ini kamu tidak ikut menulisnya.') },
      { id: 'cara', title: 'Bicara tanpa menebak', body:
        p('Kamu bisa menyusun kabar yang hampir tidak mungkin meleset dengan membatasi isinya pada tiga sumber:') +
        ul(b('Yang sudah terjadi.') + ' “Air mati di RW 2, 3, dan 5 sejak sekitar pukul lima pagi.” Kejadian yang sudah lewat tidak akan berubah.',
          b('Yang sudah berjalan.') + ' “Truk air tersedia di balai warga.” Pastikan dulu truknya memang sudah di sana.',
          b('Yang kamu kendalikan sendiri.') + ' “Kabar berikutnya pukul sembilan.” Pukul sembilan pasti datang, dan mengirim pesan ada di tanganmu.') +
        p('Kalau tetap harus menyebut hal yang belum pasti, tandai dengan terang. “Kami belum tahu kapan air kembali mengalir” adalah kalimat yang sepenuhnya benar, dan bagi warga yang menimbang membeli air, ia sangat berguna. Mengakui batas pengetahuan juga termasuk kabar.') },
      { id: 'salah', title: 'Kalau ternyata tetap salah', body:
        p('Suatu saat kamu akan mengirim sesuatu yang meleset walau sudah hati-hati. Mungkin satu RW terlewat. Ralatnya sederhana selama kamu cepat: sebutkan yang keliru, sebutkan yang benar, dan lanjutkan. “Ralat: RW 4 juga terkena. Truk air tetap di balai warga.”',
          'Orang umumnya bisa menerima ralat atas fakta kecil dari pengirim yang rajin memberi kabar. Yang sulit dimaafkan adalah janji besar yang dilanggar tanpa penjelasan.') },
      { id: 'lisan', title: 'Kalau atasanmu yang memercayainya', body:
        p('Mitos ini sering datang dari orang yang berwenang, dan membantahnya dengan teori jarang berhasil. Bawakan sesuatu yang bisa dibaca. Tulis drafnya, lalu tanyakan, “Dari tiga kalimat ini, mana yang mungkin kita tarik nanti?”',
          'Pertanyaan itu memindahkan pembicaraan dari rasa takut yang umum ke kalimat yang nyata. Kalau ada yang ditunjuk, coret bersama. Kalau tidak ada yang bisa ditunjuk, alasan untuk menahan sisanya ikut hilang, dan atasanmu tetap memegang keputusan terakhirnya.') },
      { id: 'benar', title: 'Kapan diam memang lebih baik', body:
        p('Mitos ini benar untuk isi tertentu. Jangan menyebut siapa yang bersalah sebelum ada bukti. Jangan menjelaskan celah keamanan yang masih terbuka, karena pembacanya termasuk orang yang ingin memakainya. Jangan mengumumkan hal yang masih menunggu keputusan pihak berwenang.',
          'Bahkan di situ, yang didiamkan adalah isinya. Kamu masih bisa berkata bahwa ada sesuatu yang sedang diperiksa dan kapan kamu akan bicara lagi.',
          'Jadi, kalau besok kamu kembali tergoda untuk diam demi aman, tanyakan dulu: ' + b('kalimat mana yang kutakutkan?') + ' Hapus kalimat itu. Besar kemungkinan sisanya sudah boleh dikirim.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w20-11-uji-setiap-kalimat-draf',
    title: 'Uji Setiap Kalimat Sebelum Kabarmu Dikirim',
    excerpt: 'Satu pertanyaan untuk setiap kalimat: apakah ini sudah benar sekarang? Ikuti contoh lengkap menyunting draf kabar tentang pembayaran sekolah yang bermasalah.',
    tags: ['Menulis', 'Template'],
    lead: 'Draf pertama kabar gangguan biasanya terlalu panjang dan terlalu optimis. Cara membereskannya cepat, asal kamu memeriksa per kalimat dan tidak menilai seluruh pesan sekaligus.',
    sections: [
      { id: 'uji', title: 'Pertanyaan ujinya', body:
        p('Baca drafmu kalimat demi kalimat. Di setiap titik, berhenti dan tanyakan: ' + b('apakah ini sudah benar sekarang, tanpa menunggu apa pun terjadi?') + ' Jawabannya menentukan nasib kalimat itu.') +
        table(['Jawabanmu', 'Jenis kalimat', 'Yang kamu lakukan'],
          ['Ya, dan aku bisa menunjukkan buktinya', 'Fakta', 'Biarkan'],
          ['Mungkin, sepertinya begitu', 'Dugaan', 'Hapus, simpan di catatan tim'],
          ['Akan benar kalau perbaikannya lancar', 'Janji jam selesai', 'Ganti dengan jam kabar berikutnya'],
          ['Benar, tetapi tidak membantu siapa pun', 'Pengisi', 'Hapus, atau pindah ke akhir']) +
        p('Bagian “bisa menunjukkan buktinya” menyelamatkanmu dari fakta yang diwariskan. Kalau kamu menulis sesuatu hanya karena ada yang bilang begitu di grup, periksa dulu ke orangnya. Satu pesan singkat cukup.') },
      { id: 'draf', title: 'Draf yang akan kita bedah', body:
        p('Aplikasi pembayaran sekolah sedang bermasalah pada hari terakhir pembayaran iuran. Orang tua yang membayar lewat transfer melihat statusnya masih “Belum lunas”. Ini draf pertama yang ditulis dengan tergesa:') +
        anatomy('Draf pertama', 'Tujuh potongan. Tebak dulu nasib masing-masing sebelum membaca bagian berikutnya.',
          ['Kepada Bapak/Ibu yang kami hormati,', 'Sapaan. Boleh, asalkan pendek.'],
          ['mohon maaf atas ketidaknyamanannya.', 'Pengisi di posisi paling depan.'],
          ['Status pembayaran lewat transfer belum berubah sejak pagi.', 'Fakta. Bisa dilihat di data.'],
          ['Sepertinya karena gangguan dari pihak bank.', 'Dugaan, dan menunjuk pihak lain.'],
          ['Pembayaran Bapak/Ibu tetap tercatat.', 'Fakta, asalkan mutasi rekening sudah diperiksa.'],
          ['Masalah ini akan selesai sebelum pukul tiga.', 'Janji jam selesai.'],
          ['Terima kasih atas pengertiannya.', 'Pengisi.']) },
      { id: 'sunting', title: 'Menyuntingnya satu per satu', body:
        ol(b('Dugaan tentang bank dihapus.') + ' Kalau ternyata penyebabnya di aplikasi, kamu harus meralat sekaligus meminta maaf kepada bank.',
          b('Janji pukul tiga diganti.') + ' “Kami akan memberi kabar lagi pukul dua, selesai atau belum.” Ini sepenuhnya ada di tanganmu.',
          b('Kalimat “tetap tercatat” ditahan sebentar.') + ' Kamu meminta bagian keuangan membuka mutasi rekening. Benar, uangnya masuk. Kalimatnya boleh tinggal.',
          b('Permintaan maaf dipindah.') + ' Orang tua ingin tahu dulu apakah mereka harus membayar lagi.',
          b('Satu hal ditambahkan.') + ' Draf itu belum menjawab kecemasan terbesar: hari ini hari terakhir. Setelah bertanya ke sekolah, kamu mendapat kepastian bahwa pembayaran hari ini tidak akan dianggap terlambat.') +
        p('Langkah kelima menunjukkan bahwa menguji kalimat tidak hanya soal menghapus. Setelah tebakan dibuang, ruang yang kosong memperlihatkan informasi apa yang sebenarnya hilang.') },
      { id: 'hasil', title: 'Hasil akhirnya', body:
        p('“Bapak/Ibu, sejak pagi status iuran yang dibayar lewat transfer masih tertulis Belum lunas. Pembayaran yang sudah dikirim tetap tercatat di rekening sekolah, jadi tidak perlu membayar lagi, dan tidak akan dianggap terlambat. Kami sedang memperbaiki tampilan statusnya dan akan memberi kabar lagi pukul 14.00, selesai atau belum. Mohon maaf sudah membuat cemas.”',
          'Panjangnya hampir sama dengan draf pertama. Bedanya, setiap kalimat di sini bisa dipertanggungjawabkan pada menit ia dikirim. Orang tua yang membacanya sambil menjemput anak juga langsung tahu bahwa ia tidak perlu berbuat apa-apa.') },
      { id: 'balasan', title: 'Uji juga dari sisi pembaca', body:
        p('Setelah semua kalimat lolos, baca sekali lagi sebagai orang tua yang baru membuka ponsel. Tanyakan apa balasan pertama yang akan ia ketik. Kalau balasannya “jadi saya harus bayar lagi atau tidak?”, kabarnya benar tetapi belum berguna.',
          'Pesan bisa berisi fakta semua dan tetap meleset. “Status belum diperbarui sejak pagi” adalah fakta yang lolos uji pertama, sedangkan kalimat yang ditunggu adalah “tidak perlu membayar lagi”. Ujian pertama menjaga kebenaran, ujian kedua menjaga manfaat.',
          'Cara tercepat melakukannya adalah meminjam mata orang lain. Kirim draf kepada rekan yang tidak ikut menangani dan minta ia menyebutkan apa yang akan ia lakukan setelah membacanya.') },
      { id: 'cek', title: 'Daftar uji untuk ditempel', body:
        checks('Sebelum menekan kirim',
          'Setiap kalimat sudah benar pada menit ini.',
          'Tidak ada “sepertinya”, “harusnya”, atau “sebentar lagi”.',
          'Tidak ada jam selesai. Yang ada jam kabar berikutnya.',
          'Tidak ada pihak yang disalahkan.',
          'Pembaca tahu harus melakukan apa, atau tahu bahwa ia tidak perlu berbuat apa-apa.',
          'Satu orang selain penulis sudah membacanya.') },
      { id: 'batas', title: 'Jangan sampai ujinya jadi alasan menunda', body:
        p('Uji ini dirancang untuk selesai dalam beberapa menit. Kalau kamu menghabiskan setengah jam memilih kata, kamu kembali ke masalah semula dengan alasan yang lebih rapi. Beri batas waktu, lalu kirim apa yang lolos.',
          'Kalau ada satu fakta penting yang masih diperiksa, kirim sisanya dulu. Fakta itu bisa menjadi isi kabar kedua. Pengecualiannya adalah fakta yang membuat orang mengambil tindakan berisiko, seperti membayar ulang atau menghapus data. Yang seperti itu harus pasti sebelum keluar, dan sementara menunggu kamu bisa menulis, “mohon jangan membayar ulang dulu”.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w20-12-kabar-yang-pernah-kamu-tahan',
    title: 'Kabar yang Pernah Kamu Tahan karena “Belum Pasti”',
    excerpt: 'Ingat satu hal yang terlambat kamu sampaikan. Lima pertanyaan ini membantu melihat apa yang sebenarnya kamu lindungi, dan siapa yang menunggu selama itu.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Hampir setiap orang pernah menyimpan kabar terlalu lama. Jarang karena niat buruk. Biasanya karena menunggu saat yang terasa lebih tepat, dan saat itu tidak kunjung datang.',
    sections: [
      { id: 'pilih', title: 'Pilih satu kabar yang tertahan', body:
        p('Cari kejadian ketika kamu tahu sesuatu, orang lain butuh mengetahuinya, dan kamu menunda. Tidak harus soal aplikasi. Mungkin kamu tahu rombongan wisata terancam batal karena busnya bermasalah, dan baru memberi tahu peserta malam sebelumnya. Mungkin kamu tahu pekerjaanmu akan terlambat, dan baru mengatakannya pada hari tenggat.',
          'Tulis satu kalimat tentang apa yang kamu tahan. Lalu tulis dua waktu: kapan kamu pertama kali tahu, dan kapan mereka akhirnya tahu.') +
        range('Jarak antara tahu dan memberi tahu', 'Contoh untuk rombongan wisata, dihitung dari saat bus pertama kali diketahui bermasalah.', 'hari', 6,
          { name: 'Kamu tahu ada masalah', from: 0, to: 0 },
          { name: 'Kamu mencari bus lain', from: 0, to: 5, note: 'peserta belum tahu' },
          { name: 'Peserta bisa mengatur ulang', from: 5, to: 6, note: 'tinggal sehari' }) },
      { id: 'tanya', title: 'Lima pertanyaan', body:
        ol(b('Bagian mana yang benar-benar belum pasti?') + ' Coba sebut dengan tepat. Dalam contoh bus, yang belum pasti adalah penggantinya. Masalah busnya sudah pasti sejak awal.',
          b('Apa yang bisa mereka lakukan seandainya tahu lebih awal?') + ' Membatalkan cuti, mencari kendaraan sendiri, atau sekadar bersiap.',
          b('Apa yang kamu harapkan terjadi selama menunggu?') + ' Kadang kita berharap masalahnya lenyap sehingga tidak perlu diceritakan.',
          b('Siapa yang sebenarnya kamu lindungi?') + ' Mereka dari kecemasan, atau dirimu dari percakapan yang tidak enak?',
          b('Apa reaksi mereka setelah tahu?') + ' Ingat kalimat pertamanya. Sering kali bunyinya, “kenapa tidak bilang dari kemarin?”') },
      { id: 'arti', title: 'Apa yang terbaca dari jawabannya', body:
        p('Kalau pertanyaan kedua menghasilkan daftar yang panjang, kabarmu waktu itu sudah matang walau belum lengkap. Orang bisa bertindak dengan informasi setengah, asalkan tahu bahwa itu memang setengah.',
          'Kalau pertanyaan ketiga membuatmu tersenyum kecut, kamu sedang mengenali kebiasaan yang sangat umum. Berharap masalah hilang sendiri membuat penundaan terasa seperti kesabaran.',
          'Kalau jawaban pertanyaan keempat adalah dirimu sendiri, tidak perlu menghukum diri. Percakapan yang tidak enak memang tidak enak. Cukup catat bahwa menunda tidak menghapus percakapannya. Ia hanya menambahkan satu topik lagi, yaitu keterlambatanmu.',
          'Mungkin juga kamu menemukan bahwa menahan itu tepat. Kabar yang belum pasti sama sekali, tidak bisa ditindaklanjuti, dan hanya menambah cemas memang layak ditunda sebentar. Kabar bahwa bus “mungkin agak kotor” tidak perlu dikirim lima hari sebelumnya.') },
      { id: 'ulang', title: 'Tulis ulang kabar itu', body:
        p('Sekarang tulis pesan yang seharusnya bisa kamu kirim pada hari pertama. Pakai hanya hal yang sudah kamu tahu waktu itu. Contohnya:') +
        chat('Kabar hari pertama yang mungkin', 'Tidak ada solusi di dalamnya, dan tetap berguna.',
          { who: 'Kamu', text: 'Bus untuk Sabtu bermasalah. Aku sedang cari pengganti, belum dapat. Keputusan jadi atau batal kukabari Rabu malam. Tolong jangan bayar penginapan dulu.', me: true },
          { who: 'Peserta', text: 'Oke. Sepupuku punya kenalan mobil sewa, mau kutanyakan?' }) +
        p('Perhatikan balasannya. Kabar yang datang awal membuka kemungkinan yang tidak ada ketika kamu menanggungnya sendirian. Orang yang tahu lebih cepat kadang bisa ikut membantu. Orang yang baru tahu malam sebelumnya hanya bisa kecewa.') },
      { id: 'pola', title: 'Kalau ternyata ini pola', body:
        p('Satu kejadian bisa jadi kebetulan. Coba ingat dua lagi, lalu cari kesamaannya. Mungkin kamu selalu menunda kabar kepada orang yang sama, misalnya atasan yang mudah kecewa. Mungkin kamu hanya menunda kabar yang menyangkut uang. Mungkin kamu lancar bicara langsung, tetapi macet saat harus menulis.',
          'Setiap pola menunjuk ke bantuan yang berbeda. Kalau soal orangnya, sepakati dengannya kapan ia ingin diberi tahu. Pertanyaan “kalau ada tanda terlambat, kamu mau tahu sejak kapan?” sering menghasilkan jawaban yang melegakan. Kalau soal menulis, simpan satu contoh pesan yang tinggal diisi. Kalau soal uang, minta seseorang membaca angkanya bersamamu sebelum dikirim.',
          'Kamu tidak perlu menjadi orang yang selalu berani. Cukup kenali tempat kamu biasanya berhenti, lalu pasang pegangan di sana.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Periksa hari ini juga: adakah kabar yang sedang kamu tahan? Pekerjaan yang akan mundur, barang yang belum bisa dikirim, keputusan yang belum keluar. Ambil satu, dan pisahkan bagian yang sudah pasti dari bagian yang belum.',
          'Kirim bagian yang sudah pasti kepada orang yang paling terpengaruh, lengkap dengan kapan kamu akan menyambungnya. Jangan menunggu kalimatnya sempurna. Kalau kamu ragu, pakai pembuka ini: “Belum semuanya jelas, tapi menurutku kamu perlu tahu sekarang bahwa…”',
          'Setelah terkirim, amati dua hal. Yang pertama reaksi mereka, yang mungkin lebih tenang daripada bayanganmu. Yang kedua reaksimu sendiri. Menahan kabar itu melelahkan, dan rasa ringan setelah mengirimnya bisa menjadi alasan yang cukup untuk melakukannya lebih awal pada kesempatan berikutnya.') },
    ],
  },
];
