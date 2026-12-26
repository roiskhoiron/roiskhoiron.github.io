import { p, ul, ol, b, c, pre, h3, table, fig, node, arr, row, stack, vs, checks, receipt, cycle, screens, iceberg, quote } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w09-25-daftar-periksa-lahir-di-hari-senin',
    title: 'Daftar Periksa Rilis Sebaiknya Lahir di Hari yang Tenang',
    excerpt: 'Lima baris yang ditulis tanpa terburu-buru bisa menyelamatkan rilis berikutnya. Dari mana barisnya berasal, apa yang dijaga, dan mana yang paling mahal.',
    tags: ['Rilis', 'Daftar periksa'],
    lead: 'Rilis kemarin batal, semua orang sudah tidur cukup, dan tidak ada tombol yang menunggu ditekan. Inilah waktu terbaik untuk menulis aturan yang akan kamu patuhi saat keadaan jauh lebih ramai.',
    sections: [
      { id: 'setelah', title: 'Hari setelah semuanya reda', body:
        p('Kamu mengurus aplikasi antrean puskesmas. Pekan lalu versi barunya hampir keluar malam-malam, lalu ditahan karena tidak ada yang tahu cara mengembalikannya. Warga tetap mengambil nomor kertas beberapa hari lebih lama. Tidak ada bencana, hanya malu dan sedikit antrean tambahan.',
          'Dalam keadaan seperti ini orang cenderung langsung melompat ke rilis berikutnya. Kejadiannya masih hangat, dan semua yakin tidak akan terulang. Keyakinan itu biasanya bertahan sampai malam rilis berikutnya, ketika tidak ada seorang pun yang ingat apa saja yang dulu disesali.',
          'Tulis sekarang, selagi masih ingat dan sudah tenang. Dua keadaan itu jarang hadir bersamaan.') },
      { id: 'lima', title: 'Setiap baris menjawab satu kejadian', body:
        p('Mulailah dari hal yang benar-benar terjadi. Untuk setiap kejadian yang mengganggu, tulis satu aturan yang akan mencegahnya. Contoh hasilnya bisa seperti ini:') +
        table(['Kejadian', 'Baris yang lahir'],
          ['Ada perbaikan dadakan pukul sebelas malam', 'Tidak ada perubahan baru setelah pukul tiga sore'],
          ['Langkah mundur cuma berupa nama orang', 'Cara mundur sudah dicoba di server uji'],
          ['Versi lama tidak mengenali data baru', 'Versi lama masih bisa membaca basis data yang baru'],
          ['Hanya satu orang terjaga', 'Dua orang tersedia dua jam setelah rilis'],
          ['Tidak ada yang tahu apakah semuanya sehat', 'Kita tahu angka apa yang dilihat']) +
        p('Bacalah kolom kanan sebagai pertanyaan ya atau tidak. “Cara mundur sudah dicoba” bisa dijawab. “Pastikan rollback aman” tidak bisa, karena setiap orang punya ukuran amannya sendiri. Baris yang baik memaksa jawaban yang jelas.') },
      { id: 'lapis', title: 'Apa yang sebenarnya dijaga', body:
        p('Kelima baris itu tampak acak, padahal masing-masing menahan lapisan yang berbeda. Kalau salah satu hilang, lapisan di atasnya ikut goyah.') +
        stack('Lapisan di balik lima baris', 'Yang paling bawah menopang semuanya. Tanpa data yang bisa dibaca, tidak ada jalan pulang.',
          { name: 'Angka sehat', does: 'Memberi tahu cepat kalau ada yang salah.', without: 'keluhan warga menjadi alarmnya.' },
          { name: 'Dua orang', does: 'Ada yang melihat, ada yang bertindak.', without: 'satu orang panik sendirian.' },
          { name: 'Batas perubahan', does: 'Yang dirilis sama dengan yang diuji.', without: 'pengujian kemarin tidak berlaku lagi.' },
          { name: 'Mundur teruji', does: 'Kesalahan bisa dibatalkan.', without: 'perbaikan dilakukan sambil jalan.' },
          { name: 'Data tetap terbaca', does: 'Versi lama masih bisa hidup.', without: 'mundur malah memperparah.' }) },
      { id: 'mahal', title: 'Baris yang membuat orang mengeluh', body:
        p('Empat baris hampir gratis. Baris tentang data berbeda. Untuk antrean puskesmas, mengganti nama kolom ' + c('nomor') + ' menjadi ' + c('nomor_antrean') + ' tadinya selesai dalam satu perintah. Supaya versi lama tetap hidup, pekerjaannya dipecah: kolom baru ditambahkan di samping yang lama, keduanya diisi, pembacaan dipindahkan, lalu kolom lama dihapus pada rilis lain.',
          'Wajar kalau ada yang bergumam bahwa ini berlebihan. Jawab dengan pertanyaan yang jujur: kalau pagi rilis nanti ada masalah, berapa lama loket sanggup berjalan tanpa data? Kalau jawabannya “sebentar pun tidak”, langkah tambahan itu sepadan.',
          'Kalau aplikasinya boleh dimatikan satu jam pada hari Minggu dan datanya sedikit, mungkin cara langsung sudah cukup. Daftar periksa seharusnya mencerminkan keadaanmu, jadi jangan menyalin baris mahal tanpa memeriksa apa yang ia beli.') },
      { id: 'hidup', title: 'Menjaga daftarnya tetap hidup', body:
        p('Letakkan daftar di tempat rilis dikerjakan, misalnya sebagai isian yang otomatis muncul di permintaan rilis. Dokumen yang harus dicari dulu akan kalah oleh rasa terburu-buru.',
          'Sepakati juga apa yang terjadi kalau ada satu baris yang belum terpenuhi. Jawaban paling sederhana: rilis berhenti, kecuali satu orang yang disebut namanya memutuskan lanjut dan menulis alasannya. Tanpa kesepakatan itu, daftar hanya menjadi hiasan yang dilanggar dengan sopan.',
          'Terakhir, tinjau setelah beberapa rilis. Baris yang tidak pernah menahan apa pun boleh dipertanyakan. Kejadian baru boleh melahirkan baris baru. Daftar yang tidak pernah berubah biasanya juga tidak pernah dibaca.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w09-26-fiturnya-batal-spanduknya-sudah-berdiri',
    title: 'Fiturnya Batal, Spanduknya Sudah Berdiri',
    excerpt: 'Rilis ditahan, tetapi janji sudah sampai ke pelanggan dan rekan di lapangan yang menanggungnya. Apa yang harus dilakukan pada sepuluh menit pertama.',
    tags: ['Komunikasi', 'Kerja tim'],
    lead: 'Keputusan menahan rilis sudah benar secara teknis. Lalu telepon di meja resepsionis mulai berdering, dan orang yang mengangkatnya tidak pernah ikut memutuskan apa pun.',
    sections: [
      { id: 'telepon', title: 'Dering di tempat lain', body:
        p('Sebuah penginapan sudah mengumumkan bahwa tamu bisa memilih kamar sendiri lewat aplikasi mulai akhir pekan. Spanduknya berdiri di lobi. Jumat sore, tim teknis menahan fitur itu karena satu kamar masih bisa dipilih dua orang.',
          'Bagimu urusannya selesai: versi lama tetap jalan, tidak ada yang rusak. Di lobi, urusannya baru mulai. Tamu menelepon, menunjuk spanduk, dan bertanya kenapa tombolnya tidak ada. Resepsionis mencatat permintaan kamar di buku, satu per satu, sambil meminta maaf untuk sesuatu yang baru ia dengar lima menit lalu.') +
        screens('Satu keputusan, tiga pemandangan', 'Layar aplikasi baik-baik saja. Pekerjaannya pindah ke orang.',
          { name: 'Yang dijanjikan', state: 'ok', text: 'Pilih kamar favoritmu', button: 'Pilih kamar' },
          { name: 'Yang dilihat tamu', state: 'empty', text: 'Kamar ditentukan saat datang' },
          { name: 'Yang dilihat resepsionis', state: 'error', text: '11 telepon belum dibalas' }) },
      { id: 'terjadi', title: 'Risiko tidak hilang, ia berpindah', body:
        p('Menahan rilis menghindarkan kesalahan besar, dan itu patut disyukuri. Hanya saja penundaan jarang gratis. Kerugiannya berubah bentuk menjadi pekerjaan tangan, telepon, dan rasa malu, lalu mendarat pada orang yang duduk paling dekat dengan pelanggan.',
          'Kalau kamu tidak melihatnya, kamu akan mengira semuanya tenang. Tenang di grup teknis bisa berarti orang lapangan terlalu sibuk untuk mengetik.') +
        receipt('Nota sebuah penundaan', 'Contoh. Tiap baris nyata walaupun tidak muncul di catatan teknis.', 'Tetap lebih murah daripada dua tamu di satu kamar',
          ['Mencatat permintaan kamar', 'Tenaga resepsionis'],
          ['Menjelaskan spanduk', 'Kesabaran semua orang'],
          ['Mencetak ulang pengumuman', 'Uang kecil'],
          ['Tanggal baru', 'Kepercayaan yang tersisa']) },
      { id: 'tanda', title: 'Tanda kamu sedang di momen ini', body:
        ul('Rekan di lapangan bertanya “jadi kapan bisanya?” lebih dari sekali.',
          'Pengumuman masih tayang, padahal fiturnya sudah ditahan.',
          'Orang yang menjawab pelanggan mendapat kabar dari pelanggan.',
          'Kamu tergoda menyebut tanggal supaya percakapan cepat selesai.') +
        p('Tanda terakhir paling berbahaya. Tanggal yang diucapkan untuk meredakan suasana akan dicatat orang sebagai janji kedua. Kalau meleset lagi, permintaan maafmu berikutnya hampir tidak punya nilai.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        ol(`${b('Hentikan janjinya.')} Turunkan pengumuman di aplikasi dan minta spanduk ditutup atau diberi catatan. Setiap jam ia berdiri, bertambah satu orang yang kecewa.`,
          `${b('Hubungi orang lapangan lebih dulu, lewat telepon.')} Sebut apa yang batal dan apa yang masih bisa dilakukan tamu hari ini.`,
          `${b('Beri kalimat siap ucap.')} “Pemilihan kamar belum bisa lewat aplikasi. Saya catat permintaannya, dan kami usahakan saat Bapak atau Ibu datang.”`,
          `${b('Sediakan tempat mencatat.')} Satu lembar bersama lebih baik daripada tiga buku tulis. Data ini nanti berguna untuk menghubungi mereka kembali.`,
          `${b('Sebut kapan kamu mengabari lagi.')} Waktu kabar berikutnya boleh pasti walaupun tanggal rilisnya belum.`) +
        p('Langkah kelima sering menyelamatkan suasana. “Senin pukul dua saya kabari tanggalnya” bisa ditepati oleh siapa saja. “Mungkin Selasa” tidak bisa dipegang oleh siapa pun.') },
      { id: 'datang', title: 'Datanglah, kalau bisa', body:
        p('Kalau kantormu dekat, turunlah ke lobi satu jam. Bawa makanan kalau ingin, tetapi yang lebih berarti adalah ikut mengangkat telepon. Kamu akan mendengar pertanyaan tamu dengan kata-kata mereka sendiri.',
          'Mungkin sebagian besar tamu hanya ingin kamar di lantai bawah. Informasi seperti itu tidak akan muncul di rapat, dan bisa membuat versi pertama fiturmu jauh lebih kecil: pilih lantai dulu, nomor kamar menyusul.',
          'Bantuan langsung seperti ini berhenti masuk akal kalau kamu satu-satunya yang bisa membereskan penyebab penundaannya. Dalam keadaan itu, titipkan satu orang lain ke lobi dan selesaikan masalahnya.') },
      { id: 'lain-kali', title: 'Supaya tidak terulang', body:
        p('Pisahkan pengumuman dari rilis. Biarkan fitur hidup beberapa hari untuk sebagian kecil tamu, lalu pasang spanduk setelah terbukti beres. Bagian pemasaran biasanya mau menunggu kalau tahu alasannya sejak awal.',
          'Kalau tanggal harus diumumkan lebih dulu, simpan nama orang lapangan di daftar kabarmu. Saat keputusan menahan dibuat, mereka seharusnya menjadi orang pertama yang tahu, jauh sebelum telepon pertama berdering.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w09-27-titip-keputusan-pada-diri-yang-tenang',
    title: 'Titipkan Keputusan pada Dirimu yang Tenang',
    excerpt: 'Aturan yang dibuat sebelum keadaan genting menghemat perdebatan saat kepala sudah lelah. Cara kerjanya, contohnya di gunung, dan titik lemahnya.',
    tags: ['Pengambilan keputusan', 'Daftar periksa'],
    lead: 'Pendaki yang berpengalaman menetapkan jam berbalik sebelum berangkat. Bukan karena tidak percaya pada kakinya, tetapi karena tahu seperti apa pikirannya nanti saat puncak tinggal sedikit lagi.',
    sections: [
      { id: 'gunung', title: 'Jam berbalik', body:
        p('Aturannya sederhana. Kalau pukul satu siang belum sampai puncak, kita turun, sedekat apa pun jaraknya. Aturan itu dibuat di basecamp, dengan perut kenyang dan cuaca yang jelas.',
          'Pukul satu kurang lima, puncak terlihat. Kaki lelah, uang dan cuti sudah terpakai, teman-teman bersemangat. Kalau keputusannya baru dibuat di sana, hampir semua alasan mendukung untuk terus. Risiko turun dalam gelap terasa jauh, sementara puncak terasa dekat sekali.',
          'Dengan jam berbalik, tidak ada yang perlu berdebat. Pertanyaannya tinggal satu dan bisa dijawab oleh jam tangan.') },
      { id: 'prinsip', title: 'Apa yang dipindahkan', body:
        p('Rilis punya puncaknya sendiri. Semakin dekat tombolnya, semakin kuat tarikan untuk menekan, dan semakin lemah kemampuanmu menimbang. Daftar periksa memindahkan penimbangan itu ke hari ketika tarikannya belum ada.') +
        vs('Pertanyaan yang sama, dua keadaan', 'Diputuskan saat genting', 'Diputuskan jauh hari',
          ['Perbaikan ini boleh masuk tidak?', 'Sudah lewat pukul tiga?'],
          ['Rasanya cukup aman?', 'Pernah dicoba di server uji?'],
          ['Aku sendirian bisa kok', 'Ada dua nama yang tertulis?'],
          ['Angkanya agak turun, wajar?', 'Turun melewati batas yang ditulis?']) +
        p('Kolom kiri menuntut pertimbangan. Kolom kanan menuntut kejujuran. Saat lelah, jujur menjawab ya atau tidak jauh lebih mudah daripada menimbang dengan adil.') },
      { id: 'kuat', title: 'Kenapa ini juga melindungi hubungan', body:
        p('Ada keuntungan yang jarang disebut. Tanpa aturan, orang yang berkata “jangan rilis” harus berhadapan langsung dengan orang yang ingin rilis. Ia terdengar tidak percaya pada pekerjaan rekannya. Lama-lama ia memilih diam.',
          'Dengan aturan yang disepakati bersama, ia cukup berkata, “Sudah lewat pukul tiga.” Yang menolak adalah kesepakatan mereka berdua. Anggota yang paling baru pun berani mengucapkannya kepada yang paling senior, dan keberanian itu bernilai besar pada malam yang salah.',
          'Rumah tangga memakai prinsip yang sama ketika menetapkan jumlah belanja sebelum masuk toko. Di depan rak diskon, angka yang sudah ditulis tidak perlu dinegosiasikan dengan siapa pun.') },
      { id: 'syarat', title: 'Syarat agar aturannya bekerja', body:
        ul(`${b('Bisa dijawab tanpa menafsirkan.')} “Jangan rilis terlalu malam” membuka perdebatan. “Tidak setelah pukul tiga” menutupnya.`,
          `${b('Dibuat oleh orang yang akan mematuhinya.')} Aturan titipan dari luar akan dicari celahnya.`,
          `${b('Alasannya ikut ditulis.')} Satu kalimat cukup. Orang yang tahu alasannya bisa mengenali saat aturan itu tidak lagi cocok.`,
          `${b('Punya jalan pengecualian.')} Siapa yang boleh melanggar, dan apa yang harus ia tulis.`) +
        p('Syarat terakhir terdengar melemahkan, padahal sebaliknya. Aturan tanpa pintu darurat akan dijebol pada kejadian darurat pertama. Setelah itu semua orang tahu bahwa temboknya bisa ditembus kapan saja.') },
      { id: 'retak', title: 'Di mana prinsip ini retak', body:
        p('Dirimu yang tenang tidak tahu segalanya. Ia menulis aturan berdasarkan kejadian yang pernah ia alami, dan keadaan nyata suka datang dengan bentuk baru. Pukul empat sore ada celah keamanan yang sedang dimanfaatkan orang. Mematuhi “tidak setelah pukul tiga” berarti membiarkan pintu terbuka semalaman. Di sini orang di lapangan tahu lebih banyak daripada penulis aturan.',
          'Prinsip ini juga lemah untuk pekerjaan yang memang bersifat mencari-cari, misalnya membuat purwarupa yang belum dipakai siapa pun. Mengikat keputusan terlalu dini di sana hanya memperlambat belajar.') +
        cycle('Aturan yang ikut belajar', 'Kepatuhan pada hari rilis, perbaikan pada hari lain.', 'Aturan',
          ['Tulis', 'saat tenang, dengan alasan.'],
          ['Patuhi', 'saat genting, tanpa debat baru.'],
          ['Catat', 'setiap pengecualian dan akibatnya.'],
          ['Ubah', 'saat tenang lagi, bersama-sama.']) +
        p('Jadi bedakan dua waktu. Pada hari rilis, aturan dipatuhi atau dikecualikan secara terbuka. Mengubah aturannya dilakukan di hari lain. Kalau keduanya dicampur, daftar periksamu akan ditulis ulang setiap malam oleh orang yang paling ingin pulang.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w09-28-empat-puluh-kotak-centang',
    title: 'Mitos: Empat Puluh Kotak Centang Lebih Aman dari Lima',
    excerpt: 'Daftar panjang memberi rasa aman, sampai semua kotaknya dicentang dalam satu tarikan napas. Cara memangkas daftar rilis tanpa membuang yang penting.',
    tags: ['Daftar periksa', 'Kebiasaan kerja'],
    lead: 'Buka daftar rilis timmu dan perhatikan waktu pencentangannya. Kalau empat puluh kotak terisi dalam satu menit, daftar itu sedang mengukur kecepatan jari.',
    sections: [
      { id: 'tumbuh', title: 'Bagaimana daftar menjadi gemuk', body:
        p('Tidak ada yang berniat membuat daftar empat puluh baris. Ia tumbuh pelan-pelan, dan setiap penambahan masuk akal. Toko roti online pernah menerima pesanan dengan ongkos kirim nol, maka lahirlah baris “cek ongkos kirim”. Pernah ada foto roti yang tidak muncul, maka lahir baris “cek semua gambar”.',
          'Menambah baris terasa bertanggung jawab. Menghapus baris terasa nekat, sebab kalau kejadiannya terulang, orang yang menghapus akan disalahkan. Jadi daftar hanya punya pintu masuk.',
          'Logikanya pun terdengar rapi: semakin banyak yang diperiksa, semakin sedikit yang lolos. Kalimat itu benar kalau setiap baris sungguh diperiksa.') },
      { id: 'biaya', title: 'Harga yang tidak tampak di daftar', body:
        p('Perhatian manusia ada habisnya, terutama di ujung hari. Setelah belasan baris yang selalu “ya”, tangan mulai mencentang lebih dulu dan mata menyusul belakangan. Baris yang paling penting ikut tenggelam karena bentuknya sama persis dengan baris soal logo.') +
        iceberg('Daftar yang tercentang semua', 'Di permukaan semuanya hijau. Yang menentukan ada di bawahnya.', '40 dari 40 kotak terisi',
          'Separuh dicentang tanpa membuka halamannya.',
          'Beberapa baris menyebut fitur yang sudah dihapus.',
          'Tidak ada yang tahu alasan baris nomor 23.',
          'Uji mundur dicentang karena “bulan lalu berhasil”.') +
        p('Ada kerugian kedua. Daftar yang tercentang penuh membuat semua orang lebih percaya diri daripada seharusnya. Kalau tidak ada daftar, setidaknya orang masih waspada.') },
      { id: 'pangkas', title: 'Memangkas dengan empat pertanyaan', body:
        p('Ambil daftar yang ada dan tanyai setiap baris. Kerjakan berdua, pada hari biasa.') +
        table(['Pertanyaan', 'Kalau jawabannya', 'Nasib barisnya'],
          ['Kejadian apa yang melahirkannya?', 'Tidak ada yang ingat', 'Hapus, atau coba lepas untuk beberapa rilis'],
          ['Bisakah mesin memeriksanya?', 'Bisa', 'Jadikan pengujian otomatis'],
          ['Berlaku untuk semua rilis?', 'Hanya untuk perubahan tertentu', 'Pindahkan ke daftar khusus'],
          ['Apa akibatnya kalau terlewat?', 'Kesal sebentar, mudah dibetulkan', 'Hapus']) +
        p('Pada toko roti tadi, gambar yang hilang dan ongkos kirim nol bisa diperiksa mesin setiap kali kode berubah. Dua baris hilang dari daftar, sementara perlindungannya justru naik, karena mesin tidak pernah mengantuk.',
          'Daftar khusus juga menolong. Baris “hitung ulang total kue pesanan besar” hanya muncul kalau perubahan menyentuh harga. Orang yang mengubah teks halaman depan tidak perlu membacanya.') },
      { id: 'ganti', title: 'Yang layak dipercaya', body:
        p('Daftar yang baik berisi hal yang hanya bisa dijawab manusia, dan yang akibatnya berat kalau salah. Biasanya jumlahnya sedikit. Angka lima tidak sakral. Ukur dengan cara lain: bisakah kamu membacanya keras-keras dan mendengar jawaban sungguhan untuk setiap baris?',
          'Buat menambah baris sedikit lebih sulit. Setiap baris baru wajib membawa kejadian asalnya dalam satu kalimat, dan sebaiknya menggantikan satu baris lama. Aturan tukar ini memaksa tim menimbang mana yang lebih penting hari ini.') +
        quote('Panjang daftar menunjukkan apa yang pernah ditakuti. Jawaban yang ragu menunjukkan apa yang sedang berbahaya.') },
      { id: 'benar', title: 'Saat daftar panjang memang perlu', body:
        p('Ada pekerjaan yang membutuhkan daftar panjang. Memindahkan seluruh data ke server lain punya puluhan langkah yang urutannya tidak boleh tertukar. Di situ daftar berfungsi sebagai resep: dibaca satu per satu sambil dikerjakan, bukan dicentang setelah semuanya lewat.',
          'Bidang yang diawasi ketat, seperti alat kesehatan atau keuangan, juga sering mewajibkan catatan rinci sebagai bukti. Penuhi kewajibannya, lalu tandai beberapa baris yang harus diucapkan berdua sebelum tombol ditekan. Kamu mendapat catatan lengkap dan perhatian yang utuh.',
          'Untuk sisanya, coba satu percobaan kecil di rilis berikutnya. Pilih lima baris yang paling menakutkan kalau terlewat, baca dengan suara, dan catat baris mana dari sisanya yang benar-benar menangkap masalah. Setelah beberapa kali, kamu punya bahan untuk memangkas tanpa menebak.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w09-29-ganti-nama-kolom-tanpa-menutup-jalan-pulang',
    title: 'Ganti Nama Kolom Tanpa Menutup Jalan Pulang',
    excerpt: 'Panduan langkah demi langkah mengganti nama kolom di basis data dengan tetap bisa kembali ke versi lama, lengkap dengan SQL dan jebakan saat mundur.',
    tags: ['Database', 'Rilis'],
    lead: 'Satu perintah cukup untuk mengganti nama kolom. Perintah yang sama membuat versi aplikasi sebelumnya langsung buta. Ini cara yang lebih panjang, dan bisa dibatalkan hampir di setiap langkahnya.',
    sections: [
      { id: 'masalah', title: 'Kenapa satu perintah itu berbahaya', body:
        p('Aplikasi apotekmu menyimpan sisa obat di kolom ' + c('jumlah') + '. Namanya membingungkan karena ada jumlah pesanan juga, jadi kamu ingin mengubahnya menjadi ' + c('stok_sisa') + '. Kalau diganti langsung, versi baru berjalan dan versi lama gagal di setiap pencarian obat.',
          'Masalahnya muncul bahkan tanpa rollback. Saat rilis, versi lama dan baru sering hidup berdampingan selama beberapa saat. Selama itu, salah satu pasti salah nama. Solusinya adalah membuat masa peralihan ketika kedua nama sama-sama benar.') +
        fig('Masa peralihan', 'Selama kotak tengah berlaku, versi lama dan baru sama-sama bisa bekerja.',
          row(node('Lama saja', 'jumlah'), arr('tambah'), node('Dua-duanya', 'jumlah dan stok_sisa', true), arr('hapus'), node('Baru saja', 'stok_sisa'))) },
      { id: 'pertama', title: 'Rilis pertama: tambah dan isi', body:
        h3('1. Tambah kolom baru') +
        p('Biarkan boleh kosong. Kolom lama jangan disentuh.') +
        pre('ALTER TABLE obat ADD COLUMN stok_sisa integer;') +
        h3('2. Tulis ke dua kolom') +
        p('Pasang versi aplikasi yang mengisi keduanya setiap kali stok berubah, tetapi masih membaca kolom lama. Kalau versi ini bermasalah, kembali ke versi sebelumnya tidak merusak apa-apa.') +
        pre('UPDATE obat\nSET jumlah = 40, stok_sisa = 40\nWHERE id = 7;') +
        h3('3. Salin data lama') +
        p('Lakukan setelah langkah dua hidup di semua server. Kalau dibalik, perubahan stok yang terjadi di antaranya hanya masuk ke kolom lama dan salinanmu langsung basi.') +
        pre('UPDATE obat\nSET stok_sisa = jumlah\nWHERE stok_sisa IS DISTINCT FROM jumlah;') +
        p('Tulisan ' + c('IS DISTINCT FROM') + ' berlaku di PostgreSQL dan menganggap kosong sebagai nilai yang berbeda. Basis data lain punya cara tulisnya sendiri. Untuk tabel besar, kerjakan sepotong demi sepotong supaya baris tidak terkunci terlalu lama.') },
      { id: 'pindah', title: 'Pindahkan pembacaan', body:
        p('Sebelum pindah, pastikan kedua kolom sama. Hasil pencarian ini harus nol:') +
        pre('SELECT count(*) FROM obat\nWHERE stok_sisa IS DISTINCT FROM jumlah;') +
        p('Lalu ubah aplikasi agar membaca ' + c('stok_sisa') + ', sambil ' + b('tetap menulis ke keduanya') + '. Kamu bisa memakai saklar pengaturan, atau mengirimnya sebagai rilis kecil tersendiri. Karena kolom lama masih diisi, mundur tetap mungkin.',
          'Jangan lupa pembaca yang tidak tampak di aplikasi utama: laporan bulanan, skrip malam, layar kasir. Mereka juga harus dipindahkan sebelum kolom lama boleh pergi.') },
      { id: 'hapus', title: 'Rilis berikutnya: bersihkan', body:
        p('Tunggu sampai kamu yakin, misalnya setelah laporan bulanan sekali berjalan dengan benar. Lalu berhenti menulis ke kolom lama. Kalau kolom itu wajib diisi, longgarkan dulu aturannya, karena data baru akan gagal disimpan ketika nilainya kosong.',
          'Setelah versi tersebut stabil, barulah hapus kolomnya.') +
        pre('ALTER TABLE obat DROP COLUMN jumlah;') +
        p('Inilah satu-satunya langkah yang tidak punya jalan pulang murah. Pisahkan dari perubahan lain, dan pastikan ada cadangan data yang sudah pernah dicoba dipulihkan.') },
      { id: 'mundur', title: 'Kalau harus mundur di tengah', body:
        table(['Posisimu', 'Bisa mundur?', 'Yang perlu diingat'],
          ['Baru menambah kolom', 'Ya', 'Kolom kosong tidak mengganggu versi lama'],
          ['Menulis ke dua kolom', 'Ya', 'Versi lama hanya mengisi kolom lama. Ulangi salinan sebelum maju lagi'],
          ['Membaca kolom baru', 'Ya', 'Aman selama masih menulis ke keduanya'],
          ['Berhenti menulis ke kolom lama', 'Perlu salin balik', 'Isi kolom lama sudah tertinggal'],
          ['Kolom lama dihapus', 'Tidak langsung', 'Harus membuat dan mengisi ulang kolom']) +
        checks('Sebelum menghapus kolom lama',
          'Pencarian selisih antara dua kolom pernah menghasilkan nol.',
          'Laporan, skrip, dan layar lain sudah membaca nama baru.',
          'Tidak ada lagi versi aplikasi yang menulis ke nama lama.',
          'Cadangan data tersedia dan pernah dipulihkan.') },
      { id: 'perlu', title: 'Perlukah sepanjang ini?', body:
        p('Kalau aplikasinya hanya dipakai sendiri, atau boleh dimatikan sebentar dengan data yang mudah dicadangkan, mengganti langsung bisa diterima. Pertimbangkan juga pilihan paling hemat: biarkan nama lama di basis data dan ganti hanya nama yang dipakai di kode. Tidak setiap nama yang jelek pantas dibayar dengan dua rilis.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w09-30-baris-aneh-dan-cerita-di-baliknya',
    title: 'Baris Aneh di Daftar Rilis dan Cerita di Baliknya',
    excerpt: 'Hampir setiap daftar punya satu baris yang hanya dipahami orang lama. Pertanyaan untuk menggali asal-usulnya dan memutuskan apakah ia masih layak ada.',
    tags: ['Daftar periksa', 'Refleksi'],
    lead: '“Jangan rilis kalau hari Rabu.” Tidak ada penjelasan, tidak ada tanggal, dan semua orang patuh. Baris semacam itu adalah ingatan tim yang kehilangan ceritanya.',
    sections: [
      { id: 'temukan', title: 'Temukan satu baris yang janggal', body:
        p('Buka daftar periksa, catatan rilis, atau kebiasaan tak tertulis di timmu. Cari satu yang membuat orang baru mengernyit. Mungkin “kabari dapur dulu” di aplikasi katering, atau “buka pesanan nomor 1207 setelah rilis”.',
          'Kalau timmu belum punya daftar, cari dalam bentuk ucapan. Adakah yang selalu berkata “eh, jangan lupa yang itu” menjelang rilis? Itu juga sebuah baris, hanya belum ditulis.') +
        table(['Baris aneh', 'Cerita yang mungkin ada di baliknya'],
          ['Jangan rilis hari Rabu', 'Dapur mencetak daftar belanja mingguan setiap Rabu pagi'],
          ['Buka pesanan 1207', 'Pesanan pertama yang punya dua alamat, dan dulu membuat halaman gagal'],
          ['Kabari dapur dulu', 'Pernah ada tombol pindah tempat saat dapur sedang sibuk']) +
        p('Ini semua contoh. Yang kamu cari adalah versi milik timmu.') },
      { id: 'tanya', title: 'Pertanyaan untuk orang yang tahu', body:
        p('Ajak satu orang lama mengobrol sebentar, lalu tanyakan dengan rasa ingin tahu.') +
        ol(`${b('Apa yang terjadi waktu itu?')} Minta urutannya. Cerita yang utuh menyebut siapa yang terkena dan bagaimana ketahuannya.`,
          `${b('Kenapa jawabannya berupa baris ini?')} Mungkin saat itu tidak ada waktu memperbaiki penyebabnya, jadi dipasanglah pengingat sementara.`,
          `${b('Apakah penyebabnya masih ada?')} Bisa saja dapur sekarang mencetak daftar setiap hari.`,
          `${b('Kapan terakhir kali baris ini menahan sesuatu?')} Jawaban “belum pernah lagi” belum berarti tidak berguna, tetapi perlu ditimbang.`,
          `${b('Siapa lagi yang tahu cerita ini?')} Kalau hanya satu orang, kamu baru saja menemukan hal yang bisa hilang bersama surat pengunduran dirinya.`) },
      { id: 'arti', title: 'Membaca jawaban yang kamu dapat', body:
        h3('Ceritanya jelas dan penyebabnya masih ada') +
        p('Barisnya sehat. Tambahkan alasan satu kalimat di sebelahnya, supaya orang baru mematuhinya dengan mengerti.') +
        h3('Ceritanya jelas, tetapi penyebabnya sudah hilang') +
        p('Baris itu sudah menyelesaikan tugasnya. Hapus, dan simpan ceritanya di catatan perubahan. Menghapus dengan alasan jauh lebih aman daripada membiarkan orang diam-diam mengabaikannya.') +
        h3('Tidak ada yang ingat') +
        p('Jangan langsung menghapus kalau akibatnya bisa menyentuh uang atau data. Cari dulu di riwayat perubahan daftar atau catatan gangguan. Kalau tetap kosong, lepaskan sementara dengan tanggal tinjau, lalu perhatikan apa yang terjadi.') +
        h3('Ceritanya memalukan') +
        p('Kadang orang tertawa canggung lalu mengganti topik. Kejadian itu mungkin pernah berujung pada saling menyalahkan. Tanyakan sistemnya: apa yang membuat kesalahan itu begitu mudah dilakukan siapa saja? Pertanyaan semacam ini membuka cerita yang tadinya tertutup.') },
      { id: 'cermin', title: 'Sekarang arahkan ke dirimu', body:
        p('Apa kejadian terakhir yang membuatmu berkata “lain kali jangan begitu lagi”? Di mana kalimat itu sekarang? Kalau hanya ada di kepalamu, kamu sudah menjadi orang lama untuk satu cerita, dan rekanmu akan mengulang kesalahan yang sama tanpa tahu pernah ada yang mengalaminya.',
          'Perhatikan juga kalau kamu tidak bisa menyebut satu pun. Mungkin timmu memang rapi. Mungkin pula gangguan kecil selesai begitu saja tanpa pernah dibicarakan, dan pelajarannya menguap setiap kali.') +
        vs('Baris yang bertahan', 'Sering dilupakan', 'Mudah dirawat',
          ['Jangan rilis hari Rabu', 'Hindari Rabu pagi: dapur mencetak daftar belanja'],
          ['Cek pesanan 1207', 'Buka satu pesanan dengan dua alamat'],
          ['Hati-hati bagian ongkir', 'Coba satu alamat di luar kota']) },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih satu baris aneh dan lengkapi dengan ceritanya: kapan terjadi, siapa yang terkena, dan apa yang akan membuat baris ini boleh dihapus. Tiga kalimat sudah cukup.',
          'Bagian terakhir itu yang paling jarang ditulis. Baris yang tahu kapan ia boleh pergi tidak akan berubah menjadi mitos. Setelah itu, bacakan ceritanya saat ada anggota baru. Mereka akan mengingat dapur yang salah belanja jauh lebih lama daripada aturan tentang hari Rabu.') },
    ],
  },
];
