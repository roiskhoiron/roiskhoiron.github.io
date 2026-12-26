import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, fig, row, node, arr, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w12-13-banyak-yang-datang-sedikit-yang-kembali',
    title: 'Banyak yang Datang, Sedikit yang Kembali',
    excerpt: 'Pengguna baru terus berdatangan sampai kamu tidak sadar yang lama sudah pergi. Cara mengikuti satu rombongan dan membaca angkanya tanpa panik.',
    tags: ['Retensi', 'Metrik'],
    lead: 'Ruang tamu yang selalu penuh bisa menipu tuan rumahnya. Kalau setiap tamu hanya singgah lima menit lalu diganti tamu lain, keramaiannya tetap terlihat sama dari pintu.',
    sections: [
      { id: 'laporan', title: 'Laporan yang jarang dibuka', body:
        p('Aplikasi belajar gitar buatanmu sudah tayang lima hari. Pengguna bertambah setiap hari, dan kamu mulai terbiasa dengan garis yang naik. Malam ini, sambil menunggu air mendidih, kamu membuka laporan lain. Isinya hari apa saja setiap orang membuka aplikasi.',
          'Kamu mengambil seratus orang pertama dan mengikuti jejaknya. Pada hari pertama hampir semuanya mencoba satu kunci. Hari berikutnya tinggal delapan belas. Pada hari keempat, delapan.',
          'Kamu memeriksa saringannya, siapa tahu salah pilih tanggal. Ternyata benar. Delapan dari seratus masih memetik gitar bersama aplikasimu, dan sembilan puluh dua lainnya pergi tanpa pesan. Selama ini kepergian mereka tertutup oleh orang baru yang datang setiap pagi.') },
      { id: 'dua-arus', title: 'Dua arus yang tercampur', body:
        p('Jumlah pengguna adalah hasil dari dua arus: orang yang masuk dan orang yang berhenti. Kalau yang kamu lihat hanya jumlahnya, keduanya melebur. Dua ratus pengguna aktif bisa berarti dua ratus orang yang setia, bisa juga berarti rombongan yang hampir seluruhnya berganti setiap pekan.') +
        fig('Yang menyusun angka pengguna aktif', 'Arus masuk paling mudah dilihat. Arus keluar tidak meninggalkan pengumuman.',
          row(node('Orang baru', 'dari tautan, teman, promosi'), arr('masuk'), node('Pengguna aktif', 'angka yang biasa dipajang', true), arr('berhenti'), node('Menghilang', 'jarang menulis alasan'))) +
        p('Perbedaannya baru terasa ketika sumber orang baru mengering. Tautan yang tadinya beredar berhenti dibagikan, promosi selesai, dan dalam beberapa hari angkanya jatuh. Kelihatannya mendadak. Sebenarnya kebocoran itu sudah berlangsung sejak pekan pertama, hanya tertutup oleh derasnya air yang masuk.') +
        p('Itulah alasan kebocoran perlu diperiksa justru saat keadaan sedang ramai. Ketika sepi, semua orang sudah tahu ada masalah.') },
      { id: 'rombongan', title: 'Ikuti satu rombongan', body:
        p('Cara memisahkan kedua arus itu adalah berhenti melihat semua orang sekaligus. Pilih satu rombongan, yakni orang yang mulai pada tanggal atau pekan yang sama, lalu tanyakan berapa dari mereka yang masih memakai aplikasimu beberapa waktu kemudian. Dalam laporan analitik, rombongan ini sering disebut kohort, dan bagian yang kembali disebut retensi.',
          'Rombongan itu tidak bisa bertambah. Seratus orang yang mulai pada hari Senin akan tetap seratus sampai kapan pun. Karena itu angka mereka tidak bisa diselamatkan oleh promosi hari Kamis. Kalau turun, ya turun.') +
        table(['Mulai', 'Orang', 'Kembali dalam 7 hari'],
          ['Pekan 1', '100', '18'],
          ['Pekan 2', '140', '24'],
          ['Pekan 3', '210', '37']) +
        p('Dalam contoh di atas jumlah orang barunya berlipat dua, sedangkan bagian yang kembali tetap di kisaran 17 sampai 18 persen. Promosinya bekerja. Pengalaman di dalam aplikasinya belum berubah.') },
      { id: 'wajar', title: 'Delapan itu buruk atau wajar?', body:
        p('Pertanyaan ini hampir pasti muncul, dan jawaban jujurnya sering mengecewakan: belum tahu. Orang yang belajar gitar mungkin berlatih dua kali sepekan. Kalau kamu hanya memeriksa hari keempat, sebagian orang yang tampak hilang sebenarnya sedang menunggu Sabtu.',
          'Masalah yang lebih dalam adalah tidak adanya garis pembanding. Kamu tidak pernah menulis berapa orang yang kamu harapkan kembali, dan dalam rentang berapa hari. Tanpa itu, delapan terasa buruk ketika kamu lelah dan terasa lumayan setelah tidur.',
          'Angka milik aplikasi lain jarang menolong. Kebutuhannya berbeda, penggunanya berbeda, cara hitungnya pun sering berbeda. Pembanding yang paling adil adalah ' + b('rombonganmu sendiri') + ', diukur dengan cara yang sama dari waktu ke waktu.') },
      { id: 'alasan', title: 'Angkanya tidak menyebutkan sebab', body:
        p('Laporan itu menunjukkan bahwa orang pergi dan kira-kira kapan. Ia tidak menjelaskan kenapa. Kamu bisa mengarang banyak alasan yang semuanya terdengar masuk akal: jarinya sakit, gitarnya fals, videonya boros kuota, tetangganya protes.',
          'Pakai angkanya untuk mempersempit tempat mencari. Kalau kebanyakan berhenti setelah pelajaran kedua, buka pelajaran kedua. Lalu temui beberapa orang yang berhenti di sana dan tanyakan apa yang terjadi malam itu. Satu cerita tentang jari yang perih saat menekan kunci F bisa membuka jalan lebih cepat daripada seminggu menatap persentase.') +
        p('Temui juga beberapa orang yang bertahan. Tanyakan kapan mereka biasanya berlatih dan apa yang membuat mereka membuka aplikasi lagi malam itu. Dari satu sisi kamu belajar apa yang menghalangi, dari sisi lain kamu belajar apa yang menolong.') },
      { id: 'mulai', title: 'Mulai dari yang kecil', body:
        p('Kalau penggunamu baru dua belas orang, lewati dulu persentasenya. Satu orang yang pulang kampung sudah menggeser angkamu delapan persen. Tulis nama mereka di kertas dan beri centang setiap kali kembali.',
          'Kalau sudah ratusan, hitung satu rombongan setiap pekan dan simpan barisnya. Tidak perlu alat mahal. Setelah beberapa baris terkumpul, kamu akan bisa menjawab pertanyaan yang selama ini hanya bisa ditebak: setelah semua yang kita ubah, apakah orang makin betah?') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w12-14-saat-kamu-pertama-kali-menghitung-yang-kembali',
    title: 'Saat Kamu Pertama Kali Menghitung Siapa yang Kembali',
    excerpt: 'Dari seratus orang tersisa segelintir, dan kamu menghitung ulang sambil berharap salah. Panduan untuk menit-menit setelah angka itu muncul di layar.',
    tags: ['Retensi', 'Analisis data'],
    lead: 'Kamu mengganti saringannya, memuat ulang, lalu menghitung lagi dengan jari di layar. Hasilnya tetap sebelas. Kamu belum pernah berharap salah hitung sekuat ini.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Sudah malam. Aplikasi hafalan kosakata bahasa Jepang yang kamu buat sedang ramai, dan kamu membuka laporan harian per orang hanya karena penasaran. Dari seratus pengguna pertama, sebelas masih membukanya pada hari kelima.',
          'Yang pertama kamu lakukan adalah mencurigai laporannya. Yang kedua, mencari seseorang untuk ditanyai.') +
        chat('Telepon pukul sepuluh malam', 'Keduanya masuk akal, dan belum ada satu pun yang tahu jawabannya.',
          { who: 'Kamu', text: 'Tinggal sebelas dari seratus. Ini jelek ya?', me: true },
          { who: 'Rekan', text: 'Mungkin wajar. Orang kan sibuk.' },
          { who: 'Kamu', text: 'Atau aplikasinya memang membosankan.', me: true },
          { who: 'Rekan', text: 'Dari mana tahunya?' }) },
      { id: 'terjadi', title: 'Yang sebenarnya sedang terjadi', body:
        p('Ada dua hal yang datang bersamaan. Yang pertama adalah keterangan baru: sebagian besar orang berhenti dalam beberapa hari. Yang kedua adalah rasa kehilangan. Selama ini kamu membayangkan seratus orang duduk menghafal setiap malam, dan bayangan itu baru saja bubar.',
          'Rasa kehilangan ingin segera ditutup dengan penjelasan. Karena itu kepalamu langsung memilih satu dari dua cerita, “ini wajar” atau “ini gagal”. Keduanya memberi ketenangan yang sama, yakni tidak perlu mencari tahu lagi.',
          'Perlu kamu ingat, hilangnya sebagian besar pencoba baru adalah hal yang biasa pada aplikasi gratis. Memasang dan meninggalkan tidak memakan biaya apa pun. Jadi angka kecil itu belum menjadi vonis. Ia undangan untuk melihat lebih dekat.') +
        p('Orang yang tidak kembali pun beragam. Ada yang memasang karena ikut-ikutan, ada yang ternyata sudah lancar, ada yang tersandung di layar kedua. Satu kata “pergi” memuat semuanya, dan kamu baru bisa memilahnya setelah bertanya.') },
      { id: 'jebakan', title: 'Salah hitung yang sering terjadi', body:
        p('Kecurigaanmu pada laporan ada gunanya, asal dipakai dengan benar. Empat hal ini memang sering keliru:') +
        ul(b('Rombongannya belum genap waktunya.') + ' Orang yang mulai kemarin tidak mungkin sudah kembali pada hari kelima.',
          b('Hari pertama ikut dihitung sebagai kembali.') + ' Membuka dua kali pada sore yang sama belum berarti kembali di hari lain.',
          b('Zona waktunya berbeda.') + ' Laporan dalam UTC membagi hari pada pukul tujuh pagi waktu Jakarta. Belajar malam dan belajar subuh bisa jatuh pada tanggal yang sama.',
          b('Satu orang tercatat sebagai dua.') + ' Mengganti HP atau memasang ulang aplikasi kadang membuat pengenal baru, sehingga orang lama tampak hilang.') +
        p('Periksa keempatnya satu kali. Kalau hasilnya tetap sekitar sebelas, berhentilah menghitung ulang. Hitungan keenam tidak akan lebih ramah.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah angka itu', body:
        story('Dari kaget ke satu dugaan', 'Pembagian menitnya contoh. Jangan memutuskan arah produk di dalamnya.',
          { at: 'Menit 0–3', title: 'Periksa cara hitungnya', text: 'Lihat rentang tanggal, zona waktu, dan arti “kembali” yang dipakai laporan.' },
          { at: 'Menit 3–5', title: 'Tulis satu kalimat datar', text: '“Dari 100 orang yang mulai tanggal 18, 11 membuka lagi pada hari kelima.”', tag: 'tanpa kata sifat' },
          { at: 'Menit 5–8', title: 'Cari tempat berhentinya', text: 'Di kartu ke berapa kebanyakan orang terakhir terlihat?' },
          { at: 'Menit 8–10', title: 'Lihat yang bertahan', text: 'Apa yang dilakukan sebelas orang itu dan jarang dilakukan yang lain?', mood: 'up' }) +
        p('Langkah terakhir paling sering dilewatkan, padahal sebelas orang itu ada dan bisa ditanya. Mungkin mereka semua memasang pengingat, atau memilih paket kosakata untuk ujian tertentu. Itu dugaan pertamamu. Belum tentu benar, karena bisa saja orang yang tekunlah yang suka memasang pengingat. Setidaknya sekarang ada sesuatu yang bisa diperiksa.') },
      { id: 'kabar', title: 'Cara mengabari rekanmu', body:
        p('Pesan yang dikirim saat kaget biasanya berisi angka dan emotikon menangis. Rekanmu akan ikut kaget tanpa tahu harus berbuat apa. Coba bentuk seperti ini:') +
        quote('“Aku baru lihat laporan per orang. Dari 100 pengguna pertama, 11 kembali di hari kelima. Paling banyak berhenti setelah kartu ke-20. Aku belum tahu ini buruk atau tidak. Besok aku mau menghubungi lima orang yang berhenti di sana. Kamu bisa bantu dua?”') +
        p('Pesan itu memuat kejadian, batas pengetahuanmu, dan satu ajakan. Ia juga menahan rekanmu dari mulai merombak halaman depan malam itu juga.') +
        p('Simpan juga pesan itu di catatan proyek. Beberapa pekan lagi, saat angkanya sudah bergerak, kamu akan ingin tahu persis apa yang kamu ketahui malam ini dan apa yang waktu itu masih berupa tebakan.') },
      { id: 'tidur', title: 'Yang boleh menunggu sampai pagi', body:
        p('Mengubah harga, menghapus fitur, dan menyalahkan promosi bisa menunggu. Tidak ada orang yang kembali lebih cepat karena kamu memutuskannya pukul sebelas malam.',
          'Pengecualiannya satu: kalau hampir semua orang berhenti pada titik yang sama persis, coba buka titik itu sekarang. Layar yang menutup sendiri pada kartu ke-20 adalah kerusakan, dan kerusakan layak dibetulkan segera. Selebihnya, sebelas orang tadi mungkin baru saja menyelesaikan hafalan malam ini. Tutup laptopmu dengan mengingat mereka juga.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w12-15-jumlah-naik-saat-hampir-semua-pergi',
    title: 'Bagaimana Jumlah Bisa Naik Saat Hampir Semua Orang Pergi',
    excerpt: 'Total yang menanjak dan rombongan yang menyusut bisa terjadi bersamaan. Hitungan kecil ini menunjukkan kenapa promosi tidak menyembuhkan kebocoran.',
    tags: ['Retensi', 'Metrik'],
    lead: 'Isi bak mandi dengan keran terbuka lebar dan sumbat yang longgar. Airnya tetap naik, lantainya kering, dan kamu tidak akan curiga sampai seseorang mengecilkan keran.',
    sections: [
      { id: 'prinsip', title: 'Persediaan dan aliran', body:
        p('Ada dua jenis angka yang sering tertukar. Persediaan menunjukkan berapa banyak yang ada pada satu saat: air di bak, uang di rekening, pengguna aktif pekan ini. Aliran menunjukkan berapa yang masuk dan keluar dalam satu rentang waktu.',
          'Prinsipnya begini: ' + b('persediaan yang naik hanya membuktikan bahwa yang masuk lebih banyak daripada yang keluar.') + ' Ia tidak berkata apa-apa tentang seberapa besar yang keluar.',
          'Jadi pengguna aktif bisa bertambah setiap pekan sementara sebagian besar orang meninggalkanmu. Kedua hal itu tidak bertentangan. Mereka hanya diukur pada pipa yang berbeda.') +
        p('Kesalahan yang sama bisa menimpa tabungan. Saldo yang bertambah setiap bulan terasa aman, sampai suatu hari bonus berhenti datang dan kamu baru sadar pengeluaran rutinmu lebih besar daripada gaji. Bonusnya menutupi kenyataan itu dengan sangat rapi.') },
      { id: 'hitung', title: 'Hitungan kecil yang menjelaskannya', body:
        p('Ambil contoh aplikasi penyewaan alat kemah. Misalkan setiap pekan ada orang baru, dan dari semua yang aktif pekan ini hanya 20 persen yang masih aktif pekan berikutnya. Angka ini dikarang supaya mudah dihitung.') +
        table(['Pekan', 'Orang baru', 'Tersisa dari lalu', 'Aktif'],
          ['1', '100', '0', '100'],
          ['2', '150', '20', '170'],
          ['3', '225', '34', '259'],
          ['4', '225', '52', '277'],
          ['5', '100', '55', '155']) +
        p('Selama empat pekan kolom terakhir selalu naik. Laporan bulananmu terlihat cemerlang, padahal setiap pekan delapan dari sepuluh orang berhenti. Pekan kelima jumlah orang baru kembali ke 100, sama seperti di awal, dan angka aktifnya jatuh hampir separuh.',
          'Tidak ada yang rusak pada pekan kelima. Kebocorannya sama persis dengan pekan pertama. Yang berubah hanya keran.') },
      { id: 'promosi', title: 'Kenapa menambah promosi terasa manjur', body:
        p('Saat grafik turun, menyebar tautan lagi memang membuatnya naik. Karena hasilnya cepat terlihat, tindakan itu terasa seperti obat. Padahal setiap kenaikan harus dibeli ulang, dan harganya cenderung bertambah karena orang yang paling mudah diajak sudah datang lebih dulu.') +
        vs('Uang dan tenaga yang sama, dua tempat', 'Membuka keran', 'Merapatkan sumbat',
          ['Terlihat dalam beberapa hari', 'Terlihat setelah beberapa rombongan'],
          ['Berhenti saat promosi berhenti', 'Berlaku untuk setiap orang berikutnya'],
          ['Menambah yang mencoba', 'Menambah yang betah'],
          ['Cocok saat orang sudah betah', 'Cocok saat orang cepat pergi']) +
        p('Pada contoh tadi, menaikkan yang bertahan dari 20 menjadi 40 persen akan menolong semua orang yang datang sesudahnya, termasuk yang datang tanpa promosi sama sekali. Urutannya jadi penting: rapatkan dulu, baru deraskan.') },
      { id: 'domain', title: 'Contoh dari tempat kursus', body:
        p('Tempat kursus menjahit menerima dua puluh murid baru setiap bulan. Kelasnya selalu penuh, dan pemiliknya berencana menyewa ruko sebelah. Lalu pengajarnya menyebut satu hal kecil: hampir tidak ada murid yang lanjut ke tingkat dua.',
          'Kelas yang penuh ternyata berisi wajah yang terus berganti. Kalau ruko sebelah jadi disewa, tempat kursus itu harus mencari empat puluh murid baru setiap bulan dari kota yang sama. Cepat atau lambat orang yang belum pernah mencoba akan habis.',
          'Pemilik yang jeli akan mengambil daftar murid bulan Maret dan bertanya ke mana mereka sekarang. Sebagian mungkin sudah bisa membuat kemeja dan memang selesai. Sebagian lain mungkin berhenti karena tingkat dua hanya ada pada pagi hari kerja.') +
        p('Pertanyaannya jadi berbeda untuk tiap kelompok. Yang sudah selesai bisa diajak memberi testimoni. Yang terhalang jadwal bisa ditawari kelas malam. Dari angka kelas yang penuh, kedua peluang itu tidak kelihatan.') },
      { id: 'retak', title: 'Di mana prinsip ini retak', body:
        p('Contoh kursus tadi menunjukkan batas pertamanya. Orang yang pergi karena sudah selesai adalah keberhasilan. Aplikasi persiapan ujian SIM seharusnya ditinggalkan setelah pemakainya lulus. Memaksa mereka bertahan malah aneh.',
          'Batas kedua ada pada tahap paling awal. Dengan tiga puluh pengguna, satu keluarga yang berlibur bisa mengubah kesimpulan. Percakapan langsung lebih bisa dipegang.',
          'Batas ketiga menyangkut cara melihatnya. Penggunaan juga dipengaruhi musim. Orang menyewa tenda saat libur panjang. Rombongan bulan Juni dan rombongan bulan Februari tidak bisa dibandingkan begitu saja, jadi tulis musimnya di samping angkanya.') },
      { id: 'pakai', title: 'Satu pertanyaan untuk laporan berikutnya', body:
        p('Setiap kali melihat angka yang bertambah, tambahkan pertanyaan ini: berapa bagian dari kenaikan ini yang merupakan orang lama?',
          'Pecah angka aktifnya menjadi dua, orang baru dan orang yang kembali, lalu tampilkan berdampingan. Kalau yang kembali ikut menebal dari pekan ke pekan, sumbatnya bekerja. Kalau hampir seluruh batang diisi orang baru, kamu tahu di mana tenaga pekan berikutnya paling berguna. Keran boleh menunggu sebentar.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w12-16-aplikasi-bagus-dibuka-setiap-hari',
    title: 'Mitos: Aplikasi yang Bagus Pasti Dibuka Setiap Hari',
    excerpt: 'Payung tidak dinilai dari seberapa sering dipakai saat cerah. Aplikasi juga punya irama sendiri, dan memaksakan irama harian bisa merusak kepercayaan.',
    tags: ['Retensi', 'Notifikasi'],
    lead: '“Kami kangen kamu!” tulis aplikasi servis motor pada hari Selasa. Motormu baru diservis dua pekan lalu, olinya masih bening, dan kamu tidak merasa sedang berpacaran.',
    sections: [
      { id: 'asal', title: 'Dari mana keyakinan ini datang', body:
        p('Aplikasi yang paling sering kita bicarakan memang dibuka setiap hari: pesan, linimasa, peta, musik. Karena merekalah yang paling terlihat, kebiasaan mereka terasa seperti ukuran umum. Aplikasi yang dipakai setahun sekali jarang diceritakan saat makan siang.',
          'Alat analitik ikut memperkuatnya. Halaman depannya sering menampilkan pengguna aktif harian dengan ukuran paling besar. Kalau sebuah angka selalu berada di atas, lama-lama ia terasa seperti nilai rapor.',
          'Ada juga alasan bisnis yang nyata. Aplikasi yang hidup dari iklan memang diuntungkan oleh waktu yang dihabiskan orang di dalamnya. Ukuran itu cocok untuk mereka, lalu ikut dipakai oleh aplikasi yang hidup dengan cara lain.') },
      { id: 'irama', title: 'Setiap kebutuhan punya irama', body:
        p('Seberapa sering orang kembali ditentukan lebih dulu oleh hidupnya, baru kemudian oleh mutu aplikasimu. Oli motor tidak lebih cepat kotor karena aplikasinya indah.') +
        table(['Kebutuhan', 'Irama yang masuk akal', 'Tanda bahwa ia berguna'],
          ['Mengobrol', 'Harian', 'Pesan dibalas'],
          ['Belanja sayur', 'Beberapa kali sepekan', 'Pesan lagi pekan berikutnya'],
          ['Servis motor', 'Tiap beberapa bulan', 'Servis berikutnya tepat waktu'],
          ['Imunisasi anak', 'Mengikuti jadwalnya', 'Tidak ada yang terlewat'],
          ['Lapor pajak', 'Setahun sekali', 'Selesai tanpa bantuan, tahun depan dipakai lagi']) +
        p('Baris terakhir menarik. Orang yang menyelesaikan laporan pajak dalam lima belas menit lalu tidak membuka aplikasinya selama sebelas bulan adalah pengguna yang puas. Dalam laporan harian, ia tampak seperti orang yang hilang.') +
        p('Irama juga bisa berbeda di dalam satu aplikasi. Kasir membuka aplikasi toko sepanjang hari, sedangkan pemiliknya cukup melihat ringkasan setiap Senin. Kalau keduanya dihitung bersama, pemilik yang disiplin tampak seperti pengguna yang malas.') },
      { id: 'harga', title: 'Harga memakai ukuran yang salah', body:
        p('Begitu ukuran harian dipasang untuk kebutuhan berkala, semua orang tampak pergi. Tim mulai cemas, dan kecemasan itu mencari jalan keluar. Yang paling murah adalah notifikasi.') +
        receipt('Struk notifikasi yang tidak dibutuhkan', 'Tidak ada yang tercatat di laporan harian. Justru angkanya sempat naik.', 'Orang yang tidak bisa dihubungi lagi',
          ['Pembukaan aplikasi', 'naik sebentar'],
          ['Alasan membukanya', 'untuk menghapus titik merah'],
          ['Izin notifikasi', 'dicabut'],
          ['Pengingat servis yang penting', 'tidak pernah sampai']) +
        p('Baris terakhir adalah kerugian yang sesungguhnya. Aplikasi servis motor punya satu pesan yang benar-benar berharga setiap beberapa bulan. Ia menghabiskan izinnya untuk pesan rindu pada hari Selasa.',
          'Kerugian lain muncul di dalam produk. Fitur seperti hadiah masuk harian atau linimasa kabar otomotif ditambahkan supaya orang punya alasan membuka. Layar utama makin ramai, sedangkan orang hanya ingin tahu kapan harus ganti oli.') },
      { id: 'ganti', title: 'Tentukan iramamu lebih dulu', body:
        p('Mulailah dari hidup orangnya. Tanyakan kepada beberapa pemakai: kapan terakhir kali kebutuhan ini muncul, dan kapan sebelumnya? Jarak di antara kedua jawaban itu adalah irama alaminya.',
          'Lalu ukur dengan rentang yang sedikit lebih longgar dari iramanya. Untuk belanja sayur, hitung siapa yang kembali dalam tujuh atau sepuluh hari. Untuk servis motor, periksa siapa yang kembali pada jadwal berikutnya.',
          'Aplikasi berirama panjang memang membuatmu menunggu lama sebelum tahu hasilnya. Sambil menunggu, cari tanda yang datang lebih awal. Pada aplikasi servis motor, tandanya bisa berupa orang yang mengisi angka kilometer dan menyalakan pengingat. Ia sudah menitipkan jadwalnya kepadamu. ' + b('Kepercayaan seperti itu layak dihitung') + '.') },
      { id: 'alasan', title: 'Jangan jadikan irama sebagai alasan', body:
        p('Kalimat “memang jarang dipakai kok” juga bisa menjadi tempat bersembunyi. Kalau aplikasi belanja sayurmu ditinggalkan setelah satu pesanan, menyebut iramanya bulanan tidak akan menolong. Orang tetap makan sayur. Mereka hanya membelinya di tempat lain.',
          'Cara membedakannya: periksa apakah kebutuhannya terjadi tanpa kamu. Kalau orang menyervis motornya bulan lalu di bengkel yang tidak terhubung denganmu, irama mereka baik-baik saja. Kamulah yang tidak diingat.') +
        p('Tanda lainnya ada pada cara orang kembali. Orang yang datang lagi setelah tiga bulan dan langsung menyelesaikan urusannya sedang menunjukkan irama. Orang yang datang lagi hanya untuk mencari tombol hapus akun sedang menunjukkan hal lain.') },
      { id: 'benar', title: 'Kapan mitos ini benar', body:
        p('Untuk kebutuhan yang memang terjadi setiap hari, ukuran harian tepat dan perlu. Aplikasi absensi karyawan, catatan gula darah, atau kunci pintu kos akan kehilangan gunanya kalau dibuka tiga hari sekali. Di sana, satu hari yang terlewat adalah kabar penting.',
          'Ujian akhirnya bisa kamu pakai untuk notifikasi apa pun yang akan dikirim. Bayangkan penerimanya sedang menyetrika. Apakah ia akan bersyukur berhenti sebentar untuk membaca pesan itu? Pengingat servis yang tepat waktu lolos dengan mudah. Pesan rindu dari sebuah aplikasi bengkel kemungkinan besar tidak.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w12-17-menghitung-yang-kembali-dengan-tabel-sederhana',
    title: 'Menghitung yang Kembali dengan Satu Tabel Sederhana',
    excerpt: 'Dari daftar kunjungan mentah sampai persentase yang bisa dibandingkan tiap pekan, lengkap dengan contoh SQL dan kesalahan hitung yang sering lolos.',
    tags: ['Retensi', 'SQL'],
    lead: 'Kamu tidak butuh langganan alat analitik untuk pekerjaan ini. Lembar kerja, daftar tanggal, dan aturan hitung yang tidak berubah-ubah sudah cukup.',
    sections: [
      { id: 'aturan', title: 'Langkah 1: tulis aturannya dulu', body:
        p('Kita pakai aplikasi pemesanan pangkas rambut. Orang memilih tukang cukur dan jam, lalu datang tanpa mengantre. Yang ingin diketahui: apakah mereka memakai aplikasinya lagi setelah pertama kali mencoba?',
          'Sebelum menyentuh data, tulis tiga keputusan. Keputusan ini lebih memengaruhi hasil daripada rumus mana pun.') +
        ul(b('Mulai') + ' berarti hari pertama seseorang membuka aplikasi.',
          b('Kembali') + ' berarti membuka lagi pada tanggal lain, satu sampai tujuh hari setelah hari pertama.',
          b('Hari') + ' dihitung dalam waktu Jakarta, dari tengah malam sampai tengah malam.') +
        p('Orang tidak bercukur setiap pekan, jadi untuk aplikasi ini rentang tiga puluh atau empat puluh lima hari sebenarnya lebih pas. Kita mulai dengan tujuh hari supaya contohnya mudah diikuti. Setelah cara hitungnya benar, kamu tinggal mengganti satu angka.') },
      { id: 'data', title: 'Langkah 2: siapkan datanya', body:
        p('Kamu hanya butuh dua kolom: siapa dan kapan. Potongan kecilnya seperti ini:') +
        table(['Pengguna', 'Tanggal membuka'],
          ['A', '1 Mar, 1 Mar, 4 Mar'],
          ['B', '1 Mar'],
          ['C', '2 Mar, 3 Mar, 20 Mar'],
          ['D', '2 Mar, 15 Mar']) +
        p('Coba hitung dengan tangan. A kembali, karena ada tanggal 4. Dua kunjungan pada tanggal 1 dihitung satu. B tidak kembali. C kembali pada tanggal 3. D datang lagi pada hari ke-13, di luar rentang tujuh hari, jadi menurut aturan kita ia belum kembali.',
          'Hasilnya dua dari empat, atau 50 persen. Simpan contoh ini. Nanti ia menjadi alat untuk menguji rumusmu.') },
      { id: 'hitung', title: 'Langkah 3: hitung per rombongan', body:
        p('Di lembar kerja, cari tanggal pertama setiap orang, lalu tandai siapa yang punya tanggal lain dalam tujuh hari sesudahnya. Kalau datamu ada di PostgreSQL, bentuknya kira-kira begini, dengan ' + c('dibuka_pada') + ' bertipe ' + c('timestamptz') + ':') +
        pre(`with hari as (
  select distinct pengguna_id,
    (dibuka_pada at time zone 'Asia/Jakarta')::date as tgl
  from kunjungan
), mulai as (
  select pengguna_id, min(tgl) as tgl0
  from hari group by pengguna_id
)
select date_trunc('week', m.tgl0)::date as pekan,
  count(distinct m.pengguna_id) as mulai,
  count(distinct h.pengguna_id) as kembali
from mulai m
left join hari h
  on h.pengguna_id = m.pengguna_id
  and h.tgl between m.tgl0 + 1 and m.tgl0 + 7
group by 1 order by 1;`) +
        p('Bagian ' + c('left join') + ' menjaga orang yang tidak kembali tetap terhitung di kolom mulai. Kalau diganti menjadi ' + c('join') + ' biasa, mereka lenyap dan hasilnya selalu 100 persen. Angka seindah itu patut dicurigai.',
          'Masukkan data A sampai D tadi. Kalau keluar 4 dan 2 secara total, rumusmu cocok dengan hitungan tangan.') },
      { id: 'tabel', title: 'Langkah 4: isi satu baris per pekan', body:
        table(['Mulai pekan', 'Orang', 'Kembali', 'Bagian', 'Yang berubah'],
          ['1 Mar', '120', '18', '15%', 'Rilis pertama'],
          ['8 Mar', '95', '15', '16%', 'Tidak ada'],
          ['15 Mar', '140', '31', '22%', 'Pilih jam di layar depan'],
          ['22 Mar', '88', 'tunggu', 'tunggu', 'Libur panjang']) +
        p('Angka di tabel ini contoh. Kolom terakhir diisi pada pekan itu juga, sebab sebulan kemudian tidak ada yang ingat apa yang diubah.',
          'Baris terbawah sengaja ditulis “tunggu”. Orang yang mulai pada hari terakhir pekan itu butuh tujuh hari lagi sebelum bisa dinilai. Menghitungnya terlalu cepat membuat pekan terbaru selalu tampak paling buruk, dan kepanikan karena hal itu lebih sering terjadi daripada yang diakui orang.') },
      { id: 'baca', title: 'Langkah 5: baca dengan hati-hati', body:
        p('Kenaikan dari 16 ke 22 persen terlihat menjanjikan. Pada rombongan sebesar ini, sebagian dari kenaikan itu masih mungkin berasal dari kebetulan. Tunggu satu atau dua baris lagi sebelum merayakan.',
          'Jangan mengganti arti “kembali” di tengah jalan. Kalau memang harus, misalnya dari membuka menjadi memesan, hitung ulang semua baris lama dengan aturan baru. Tabel yang memakai dua aturan akan bercerita tentang perubahan yang tidak pernah terjadi.') +
        p('Tabel ini juga tidak menunjukkan sebab. Pilihan jam di layar depan mungkin menolong, mungkin juga pekan itu banyak pelanggan lama tukang cukur yang baru memasang aplikasinya. Tulis kedua kemungkinan itu di bawah tabel, lalu tanyakan kepada beberapa orang yang kembali.') },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum tabelnya dibagikan',
          'Arti mulai, kembali, dan hari tertulis di atas tabel',
          'Hari pertama tidak dihitung sebagai kembali',
          'Rombongan yang belum genap waktunya diberi tanda tunggu',
          'Akun tim dan akun percobaan sudah dikeluarkan',
          'Rumus diuji dengan contoh kecil yang dihitung tangan',
          'Kolom “yang berubah” diisi pada pekan yang sama') +
        p('Kerjakan pada hari yang sama setiap pekan. Kalau aturannya sudah tetap, pekerjaan ini hanya beberapa menit, dan setelah dua bulan kamu punya sesuatu yang tidak bisa dibeli: sejarah aplikasimu sendiri.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w12-18-aplikasi-yang-diam-diam-kamu-tinggalkan',
    title: 'Aplikasi yang Diam-Diam Kamu Tinggalkan',
    excerpt: 'Kamu juga pernah menjadi angka yang hilang di laporan orang lain. Telusuri kapan kamu berhenti, apa sebabnya, dan pelajaran untuk aplikasimu sendiri.',
    tags: ['Refleksi', 'Retensi'],
    lead: 'Buka laci aplikasi di HP-mu dan geser sampai halaman terakhir. Di sana ada ikon yang dulu kamu pasang dengan semangat, dan sekarang bahkan namanya perlu kamu baca dua kali.',
    sections: [
      { id: 'pilih', title: 'Pilih satu ikon', body:
        p('Pilih aplikasi yang pernah membuatmu berharap. Mungkin pencatat keuangan yang dipasang setelah gajian, aplikasi olahraga pada awal tahun, pelacak tidur, atau aplikasi merajut yang direkomendasikan sepupu. Lewati aplikasi yang kamu pasang karena terpaksa.',
          'Kalau sudah dihapus, tidak apa-apa. Riwayat pemasangan di toko aplikasi biasanya masih menyimpannya. Melihat daftarnya saja sudah seperti membuka buku harian yang isinya niat-niat baik.',
          'Tulis namanya, lalu lengkapi satu kalimat: “Waktu memasangnya, aku ingin menjadi orang yang ___.” Bagian kosong itu lebih penting daripada daftar fiturnya.') +
        p('Kalimat itu menunjukkan janji yang kamu dengar dari aplikasinya.') },
      { id: 'jejak', title: 'Susun ulang hari-harinya', body:
        p('Sekarang ingat perjalanannya. Kebanyakan perpisahan dengan aplikasi tidak punya adegan penutup. Kamu tidak pernah memutuskan berhenti. Kamu hanya tidak membukanya pada suatu malam, lalu malam berikutnya terasa lebih mudah.') +
        story('Kisah pencatat keuangan', 'Contoh perjalanan yang umum. Bandingkan dengan milikmu.',
          { at: 'Hari 1', title: 'Semangat penuh', text: 'Semua pengeluaran dicatat, termasuk parkir dua ribu.', mood: 'up' },
          { at: 'Hari 3', title: 'Mulai menumpuk', text: 'Tiga belanja belum dicatat. Janji pada diri sendiri: nanti malam.' },
          { at: 'Hari 5', title: 'Datanya bolong', text: 'Saldo di aplikasi tidak cocok lagi dengan dompet.', mood: 'down' },
          { at: 'Hari 9', title: 'Pengingat berbunyi', text: 'Digeser tanpa dibaca, dengan sedikit rasa bersalah.', mood: 'down', tag: 'terakhir terlihat' }) +
        p('Di hari keberapa jejakmu putus? Lalu mundur satu langkah: apa yang terjadi tepat sebelumnya? Sebab yang sebenarnya sering berada di sana, pada hari ketika kamu masih membukanya.') +
        p('Kalau ingatanmu berhenti di “pokoknya malas”, tarik sedikit lagi. Malas terhadap bagian yang mana? Membuka aplikasinya, mengetik angkanya, atau melihat hasil yang tidak enak dibaca? Ketiganya memerlukan perbaikan yang berbeda.') },
      { id: 'sebab', title: 'Sebab mana yang paling dekat?', body:
        p('Baca lima kemungkinan ini dan pilih yang paling mendekati. Boleh lebih dari satu.') +
        ul(b('Tidak langsung menolong.') + ' Kamu harus mengisi banyak hal sebelum mendapat sesuatu. Pembuatnya meminta terlalu awal.',
          b('Sekali bolong, terasa percuma.') + ' Aplikasinya tidak menyediakan jalan untuk kembali setelah absen.',
          b('Menambah satu tugas.') + ' Ia tidak menempel pada kebiasaan yang sudah ada, jadi harus diingat sendiri.',
          b('Kebutuhannya selesai.') + ' Kamu sudah mendapat yang dicari. Ini perpisahan yang baik.',
          b('Kamu yang berubah.') + ' Niatnya milik suasana awal tahun. Tidak ada tombol yang bisa menahannya.') +
        p('Perhatikan bahwa dua sebab terakhir berada di luar jangkauan pembuatnya. Tiga yang pertama bisa diperbaiki, asal ia tahu. Masalahnya, dari laporannya kelima sebab itu terlihat persis sama.') +
        p('Coba ingat juga apa yang kamu pakai sebagai pengganti. Buku kecil di dapur, catatan di aplikasi pesan, atau tidak ada sama sekali. Pengganti yang lebih sederhana sering menunjukkan bagian mana yang sebenarnya kamu butuhkan sejak awal.') },
      { id: 'jujur', title: 'Kalau pembuatnya bertanya', body:
        p('Bayangkan besok ada pesan masuk: “Halo, kami lihat kamu berhenti di hari kesembilan. Boleh tahu kenapa?” Apa yang akan kamu balas?',
          'Banyak orang akan menulis “lagi sibuk saja, aplikasinya bagus kok”. Kalimat itu sopan, hemat tenaga, dan tidak menyakiti siapa pun. Ia juga tidak menolong sedikit pun.',
          'Sekarang tanyakan pertanyaan macam apa yang bisa memancing jawaban sebenarnya darimu. Barangkali yang tidak meminta penilaian, seperti: “Terakhir kali kamu mau mencatat tapi tidak jadi, waktu itu sedang apa?” Pertanyaan seperti ini lebih mudah dijawab karena kamu tinggal mengingat kejadian. Kamu tidak perlu menghakimi karya orang.') },
      { id: 'balik', title: 'Balikkan ke aplikasimu', body:
        p('Di laporan orang lain, kamu adalah salah satu dari puluhan orang yang hilang. Padahal kamu tidak membenci aplikasinya. Mungkin kamu bahkan pernah merekomendasikannya. Kemungkinan besar sebagian orang yang meninggalkan buatanmu juga begitu: tidak marah, hanya terlepas.',
          'Pakai pengalamanmu untuk membuat tiga dugaan:') +
        ol('Di titik mana aplikasiku meminta terlalu banyak sebelum memberi?',
          'Apa yang dilihat orang yang kembali setelah absen sepuluh hari? Sambutan, atau tumpukan tunggakan?',
          'Kebiasaan sehari-hari apa yang bisa ditumpangi aplikasiku?') +
        p('Untuk pertanyaan kedua, kamu bisa langsung mencobanya. Pakai akun percobaan yang lama tidak disentuh, lalu masuk. Rasakan apakah layar pertamanya membuatmu ingin mulai lagi atau ingin menutupnya pelan-pelan.') },
      { id: 'langkah', title: 'Kirim satu jawaban yang jujur', body:
        p('Sebelum menghapus ikon yang kamu pilih tadi, kirim satu pesan kepada pembuatnya. Dua atau tiga kalimat cukup: apa yang kamu harapkan, di hari keberapa kamu berhenti, dan sedang apa waktu itu. Tidak perlu bintang, tidak perlu saran fitur.',
          'Menulisnya akan mengajarimu betapa sulitnya menjelaskan kepergian sendiri. Lain kali saat seseorang membalas “lagi sibuk” kepadamu, kamu tahu ada cerita di belakangnya, dan kamu tahu ' + b('cara bertanya yang lebih ringan') + ' untuk mendengarnya.') },
    ],
  },
];
