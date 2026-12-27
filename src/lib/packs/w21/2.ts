import { p, ul, ol, b, quote, table, vs, checks, story, chat, fig, node, arr, row, stack, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w21-07-pertanyaan-siapa-mengubah',
    title: '“Siapa yang Mengubah Ini?” dan Rapat yang Usai Terlalu Cepat',
    excerpt: 'Pertanyaan paling wajar setelah gangguan sering menghasilkan jawaban yang rapi sekaligus tidak berguna. Telusuri kenapa sebuah nama menghentikan pencarian.',
    tags: ['Insiden', 'Pemecahan Masalah'],
    lead: 'Pertanyaan ini jarang diucapkan dengan niat jahat. Penanyanya ingin tahu harus berbicara dengan siapa. Tetapi begitu sebuah nama terdengar, semua orang di ruangan merasa jawabannya sudah lengkap.',
    sections: [
      { id: 'wajar', title: 'Pertanyaan yang masuk akal', body:
        p('Selama dua puluh menit pada jam pulang kantor, tarif sebuah layanan ojek muncul sebagai nol rupiah di satu kota. Pengemudi menolak pesanan, penumpang bingung, dan kepala operasional mendapat telepon bertubi-tubi. Esoknya ia membuka rapat dengan kalimat, “Siapa yang mengubah tarifnya?”',
          'Nadanya datar. Ia baru membaca ringkasan setengah halaman dan butuh seseorang untuk menjelaskan. Kalau atap rumahmu bocor, kamu juga akan bertanya siapa yang terakhir naik ke sana.',
          'Lalu seseorang mengangkat tangan. Ia menjelaskan bahwa kolom tarif dasar terhapus saat ia menyalin pengaturan kota lain. Ia meminta maaf dan berjanji akan memeriksa dua kali. Semua mengangguk. Rapat berjalan enam menit.') },
      { id: 'rapi', title: 'Kenapa sebuah nama terasa seperti jawaban', body:
        p('Pikiran kita suka cerita dengan pelaku. Ada tindakan, ada orang yang melakukannya, ada akibat. Begitu ketiganya terisi, rasa penasaran turun. Itu berguna ketika kamu mencari siapa yang menghabiskan susu di kulkas.',
          'Untuk sistem yang dikerjakan banyak orang, cerita sependek itu membuang bagian yang terpenting. Di antara “kolom terhapus” dan “penumpang melihat nol rupiah” ada banyak pintu yang seharusnya menahan.') +
        fig('Jalan sebuah angka nol', 'Nama hanya menjelaskan kotak pertama. Tiga kotak lainnya juga meloloskan.',
          row(node('Kolom terhapus', 'salah salin'), arr(), node('Formulir menerima', 'kosong dianggap nol', true), arr(), node('Langsung berlaku', 'tanpa pratinjau', true), arr(), node('Tidak ada tanda', 'penumpang yang tahu dulu', true))) +
        p('Setiap kotak yang disorot adalah tempat yang bisa diperbaiki. Pertanyaan “siapa” tidak pernah sampai ke sana, karena sudah puas di kotak pertama.') +
        p('Coba ikuti kotak kedua lebih dekat. Formulir itu bisa saja menolak kolom yang kosong. Ia bisa menampilkan contoh, misalnya “perjalanan 5 km akan berharga Rp0”, sebelum tombol simpan aktif. Orang yang mengisi akan tertawa, lalu membetulkannya dalam tiga detik. Kesempatan sebaik itu tidak akan terlihat oleh rapat yang sudah menemukan nama.') },
      { id: 'janji', title: 'Laporan yang mudah ditulis', body:
        p('Kesimpulan rapat itu muat dalam satu kalimat: petugas akan lebih teliti saat menyalin pengaturan. Kalimatnya enak dibaca. Ada penyebab, ada pelaku, ada janji. Pimpinan yang sibuk akan membacanya dan merasa persoalan sudah tertangani.',
          'Sekarang majukan waktu enam bulan. Petugasnya sudah pindah bagian. Penggantinya menyalin pengaturan untuk kota baru pada sore yang ramai. Ia juga teliti. Ia bahkan tidak pernah mendengar kejadian ini, karena laporannya hanya menyebut orang lama. Apa yang akan menghentikan angka nol berikutnya?',
          'Tidak ada. Satu-satunya hal yang berubah sejak rapat adalah perasaan seseorang.') },
      { id: 'guna', title: 'Kapan pertanyaan “siapa” memang diperlukan', body:
        p('Kamu tetap perlu tahu siapa yang mengerjakan apa. Orang yang membuat perubahan memegang pengetahuan yang tidak dimiliki orang lain: apa yang ia lihat, apa yang ia kira, dan bagian mana yang membingungkan. Yang menentukan adalah untuk apa nama itu dicari.') +
        vs('Mencari orang yang sama, dengan maksud berbeda', 'Mencari pelaku', 'Mencari saksi terdekat',
          ['“Siapa yang mengubah ini?”', '“Siapa yang paling tahu perubahan ini?”'],
          ['Dijawab lalu berhenti', 'Dijawab lalu orangnya bercerita'],
          ['Nama masuk laporan', 'Urutan kejadian masuk laporan'],
          ['Orang mengecilkan perannya', 'Orang menambah rincian']) +
        p('Saat gangguan sedang berlangsung, pertanyaan itu bahkan mendesak. Kalau tarif masih nol dan penumpang masih memesan, kamu harus segera menemukan orang yang bisa mengembalikannya. Bedanya, tujuanmu jelas dan semua orang tahu.') +
        p('Kalau kamu yang memimpin, sebut maksudmu sekalian supaya tidak ada yang menebak: “Aku butuh orang yang paling tahu soal perubahan ini, karena aku mau mengerti jalannya.” Tambahan beberapa kata itu mengubah tangan yang terangkat menjadi tawaran bantuan.') },
      { id: 'telanjur', title: 'Kalau pertanyaannya sudah telanjur keluar', body:
        p('Kamu mungkin bukan pemimpin rapatnya. Atasanmu sudah bertanya, dan sebuah nama sudah terucap. Rapat masih bisa ditolong dengan satu kalimat pendek dari siapa saja: “Boleh aku lanjutkan? Setelah kolomnya kosong, apa yang terjadi di formulirnya?”',
          'Kalimat itu tidak membantah atasan dan tidak membela siapa pun. Ia hanya mendorong cerita satu langkah lebih jauh. Biasanya satu dorongan sudah cukup, karena orang yang tadi mengangkat tangan sebenarnya ingin menjelaskan formulir yang menyesatkan itu, tetapi takut terdengar mencari alasan.') },
      { id: 'ukur', title: 'Cara mengetahui rapatmu berhenti di mana', body:
        p('Lihat kesimpulan yang tertulis. Hapus semua nama orang dari sana, lalu baca lagi. Kalau yang tersisa masih menjelaskan bagaimana angka nol sampai ke layar penumpang, kalian sudah menelusuri kejadiannya. Kalau yang tersisa hanya “telah diingatkan”, rapat itu sebenarnya belum dimulai.',
          'Rapat enam menit memang menyenangkan. Tetapi yang sedang kamu hemat adalah waktu hari ini, dan tagihannya akan datang kepada orang yang belum bergabung di tim.') }
    ]
  },
  {
    no: 8, kind: 'Situasi', slug: 'w21-08-menit-keenam-laptop-ditutup',
    title: 'Menit Keenam: Semua Mengangguk, Laptop Mulai Ditutup',
    excerpt: 'Seseorang sudah mengaku, layar sudah berisi kesimpulan, dan orang bersiap pergi. Inilah saat rapat insiden paling mudah gagal, dan paling mudah ditolong.',
    tags: ['Rapat', 'Insiden'],
    lead: 'Rapat yang dijadwalkan satu jam ternyata beres dalam enam menit. Semua terlihat lega. Kalau kamu ikut lega tetapi ada yang terasa ganjil, percayai rasa ganjil itu.',
    sections: [
      { id: 'adegan', title: 'Lima baris dan sebuah kesimpulan', body:
        p('Semalam sebuah bank perkreditan mengirim pesan pengingat tunggakan ke semua nasabah, termasuk yang tidak punya pinjaman. Pagi ini pembahasannya berlangsung kira-kira seperti ini.') +
        chat('Pukul 09.06', 'Tidak ada yang marah, dan justru itu yang membuatnya terasa benar.',
          { who: 'Kepala bagian', text: 'Yang mengirim siapa?' },
          { who: 'Staf', text: 'Saya. Saya lupa memasang saringannya.' },
          { who: 'Kepala bagian', text: 'Lain kali dicek dulu ya.' },
          { who: 'Staf', text: 'Baik. Maaf, saya kurang teliti.' },
          { who: 'Kepala bagian', text: 'Oke. Ada lagi? Kalau tidak, kita kembali kerja.' }) +
        p('Terdengar bunyi laptop ditutup. Di layar tertulis: petugas akan lebih teliti. Kamu menatap kalimat itu dan merasa ada yang belum pas, tetapi semua orang sudah setengah berdiri.') },
      { id: 'pahami', title: 'Kenapa semua orang ingin segera pergi', body:
        p('Pengakuan membawa kelegaan bagi seluruh ruangan. Kepala bagian lega karena punya bahan laporan. Rekan yang lain lega karena namanya tidak disebut. Bahkan staf yang mengaku pun lega, karena bagian terburuk sudah lewat dan hanya berlangsung sebentar.',
          'Karena semua diuntungkan oleh berakhirnya rapat, tidak ada yang punya alasan untuk memperpanjang. Orang yang masih ingin bertanya akan terlihat seperti sedang menambah penderitaan si staf. Itulah jebakannya: diam terasa seperti kebaikan.') +
        p('Ada pula soal jadwal. Rapat yang selesai lebih cepat terasa seperti hadiah, apalagi pada pagi yang padat. Orang tidak sedang memutuskan bahwa persoalannya tuntas. Mereka hanya menerima waktu lima puluh menit yang tiba-tiba kembali, dan sangat sedikit orang yang mau mengembalikan hadiah seperti itu.') },
      { id: 'tanda', title: 'Tanda bahwa kesimpulannya datang terlalu dini', body:
        ul('Kesimpulan sudah ada sebelum seorang pun menyebut jam kejadian.',
          'Kata kerja di kesimpulan menggambarkan sikap, seperti teliti, hati-hati, atau fokus.',
          'Hanya dua orang yang bicara, padahal yang terlibat lebih dari itu.',
          'Tidak ada yang bertanya kenapa sistem membiarkan pesan itu terkirim ke semua orang.',
          'Orang yang mengaku tidak ditanya apa yang ia lihat di layarnya.') +
        p('Tanda ketiga gampang dihitung. Kalau pengiriman itu melibatkan orang yang menulis pesan, orang yang menyetujui, dan orang yang menekan tombol, tetapi hanya satu yang bersuara, kalian baru mendengar sepertiganya.') },
      { id: 'sepuluh', title: 'Yang kamu lakukan sebelum pintu terbuka', body:
        story('Menahan rapat dengan sopan', 'Kamu tidak perlu jabatan untuk melakukan ini.',
          { at: 'Detik 0', title: 'Tetap duduk', text: 'Laptopmu terbuka. Orang akan memperhatikan.' },
          { at: 'Detik 10', title: 'Minta satu hal', text: '“Boleh lima menit lagi? Ada yang belum kupahami.”', tag: 'pintu tertahan', mood: 'up' },
          { at: 'Menit 1', title: 'Tanya soal layarnya', text: '“Waktu mau kirim, jumlah penerimanya terlihat tidak?”' },
          { at: 'Menit 3', title: 'Ganti orangnya', text: '“Kalau kemarin aku yang bertugas, apa yang akan mencegahku?”', mood: 'up' },
          { at: 'Menit 5', title: 'Tawarkan lanjutan', text: '“Aku tulis urutannya, sore ini kita lihat bersama.”' }) +
        p('Pertanyaan pada menit pertama biasanya membuka sesuatu. Mungkin layar itu memang tidak menampilkan jumlah penerima. Mungkin tombol Kirim Percobaan dan Kirim Semua bersebelahan dengan warna yang sama. Dalam satu menit, pembicaraan pindah dari sifat seseorang ke sesuatu yang bisa diubah sore itu juga.') +
        p('Kalau ada yang tampak tidak sabar, tawarkan supaya yang lain boleh pergi dan kamu melanjutkan berdua dengan si staf. Yang kamu butuhkan hanyalah ceritanya, dan cerita itu bisa didapat tanpa penonton.') },
      { id: 'untuk-dia', title: 'Setelahnya, temui orang yang mengaku', body:
        p('Rapat semacam ini meninggalkan satu orang yang berjalan keluar dengan kepala tertunduk. Sempatkan mendatanginya. Hiburan umum seperti “semua orang pernah salah” kurang menolong. Yang lebih berarti adalah rasa ingin tahu yang tulus: “Aku mau lihat layarnya. Tunjukkan langkahmu kemarin, dong.”',
          'Saat ia memperagakan, kalian berdua akan melihat betapa mudahnya langkah itu meleset. Kamu mendapat bahan untuk perbaikan. Ia mendapat bukti bahwa kejadian semalam punya penyebab yang lebih luas daripada dirinya.') +
        p('Kalau perbaikannya nanti jadi, sebut kontribusinya. “Peringatan jumlah penerima ini idenya dari staf yang mengalaminya” mengubah cara rekan lain mengingat kejadian itu, dan mengubah cara ia sendiri mengingatnya.') },
      { id: 'telat', title: 'Kalau ruangan sudah kosong', body:
        p('Terlambat pun masih ada jalan. Kirim pesan kepada orang yang memimpin rapat, pendek saja, dengan satu pertanyaan yang belum terjawab. Jangan mengkritik rapatnya. Tulis bahwa kamu mencoba membayangkan petugas lain di posisi yang sama dan tidak menemukan apa pun yang akan menghentikannya.',
          'Kebanyakan pemimpin yang wajar akan tertarik, karena kejadian kedua akan jatuh ke mejanya juga. Kalau ia tetap merasa cukup, simpan catatanmu. Kamu tetap bisa memperbaiki layar pengirimannya sebagai pekerjaan kecil, dengan alasan yang jelas.') }
    ]
  },
  {
    no: 9, kind: 'Konsep', slug: 'w21-09-uji-ganti-orangnya',
    title: 'Uji “Ganti Orangnya” untuk Setiap Kesimpulan',
    excerpt: 'Janji untuk lebih teliti terdengar seperti perbaikan, padahal keadaan di sekitarnya tidak berubah. Satu pertanyaan sederhana membedakan janji dari perbaikan.',
    tags: ['Pemecahan Masalah', 'Desain Sistem'],
    lead: 'Ada satu pertanyaan yang bisa kamu ajukan pada kesimpulan rapat mana pun, dan hasilnya langsung terlihat: kalau orangnya diganti, apakah kejadian ini masih mungkin?',
    sections: [
      { id: 'uji', title: 'Cara kerja ujinya', body:
        p('Sebuah perpustakaan daerah menagih denda kepada ratusan peminjam yang sebenarnya sudah mengembalikan buku tepat waktu. Penyebabnya, petugas lupa menekan tombol Tutup Hari pada hari Jumat, sehingga pengembalian hari itu tidak terhitung. Kesimpulan rapat: petugas akan lebih ingat.',
          'Sekarang ganti petugasnya dalam pikiranmu. Taruh orang yang paling rapi yang kamu kenal di kursi itu, pada Jumat sore, dengan antrean pengunjung dan hujan yang mulai turun. Mungkinkah ia lupa? Tentu. Mungkin lebih jarang, tetapi tetap mungkin.',
          'Kalau jawabannya “masih mungkin”, kesimpulan itu belum menyentuh penyebab yang bisa diubah. Kamu baru mengganti pemeran, sedangkan panggungnya masih sama.') },
      { id: 'kenapa', title: 'Kenapa ketelitian tidak bisa diandalkan', body:
        p('Perhatian manusia naik turun. Ia dipengaruhi jam tidur, gangguan, tekanan, dan seberapa membosankan pekerjaannya. Orang yang berjanji lebih teliti benar-benar akan lebih teliti, selama beberapa hari. Setelah itu tugas yang sama kembali menjadi rutinitas, dan rutinitas adalah wilayah tempat perhatian beristirahat.',
          'Selain itu, janji melekat pada satu orang. Ia tidak menular ke rekan yang libur bergantian, tidak diwariskan kepada pegawai baru, dan tidak ikut disalin ketika prosedurnya dipakai di cabang lain. Sistem yang bergantung pada janji harus membuat janji baru setiap kali ada orang baru.') },
      { id: 'lapis', title: 'Perbaikan punya kekuatan yang berbeda', body:
        p('Setelah jawabannya “masih mungkin”, cari perbaikan yang tidak bergantung pada siapa yang duduk di sana. Pilihannya bertingkat.') +
        stack('Dari yang terkuat ke yang terlemah', 'Semakin ke atas, semakin sedikit yang harus diingat orang.',
          { name: 'Dihilangkan', does: 'Tutup hari berjalan sendiri pada jam tertentu.', without: 'tombolnya tetap bisa terlupa' },
          { name: 'Ditahan', does: 'Denda tidak bisa dikirim sebelum semua hari ditutup.', without: 'tagihan salah sampai ke orang' },
          { name: 'Diberi tahu', does: 'Muncul peringatan bahwa Jumat belum ditutup.', without: 'orang baru tahu dari keluhan' },
          { name: 'Diingat', does: 'Petugas berusaha lebih teliti.', without: 'tidak ada yang berubah' }) +
        p('Kamu tidak harus selalu memilih yang teratas. Membuat proses otomatis bisa memakan waktu, dan peringatan yang selesai besok kadang lebih berguna daripada otomatisasi yang selesai entah kapan. Yang perlu dihindari adalah berhenti di lapisan paling bawah lalu menyebutnya selesai.') +
        p('Bandingkan juga berapa lama masing-masing lapisan bertahan. Peringatan di layar masih bekerja ketika petugas berganti. Penutupan otomatis masih bekerja ketika perpustakaan membuka cabang. Janji hanya bertahan selama orang yang mengucapkannya masih duduk di sana dan masih mengingatnya.') },
      { id: 'atm', title: 'Contoh yang pernah kamu pakai', body:
        p('Banyak mesin ATM meminta kartumu diambil dulu sebelum uangnya keluar. Coba pikirkan alasannya. Orang datang untuk uang. Begitu uang di tangan, tujuannya tercapai dan ia pergi, sementara kartunya tertinggal.',
          'Bank bisa saja memasang tulisan “jangan lupa kartu Anda”. Urutan yang dibalik bekerja lebih baik, karena kamu tidak bisa mendapatkan yang kamu mau sebelum mengambil yang sering terlupa. Tidak ada orang yang harus menjadi lebih teliti. Uji ganti orangnya lolos: siapa pun yang berdiri di sana akan mengambil kartunya.') },
      { id: 'patah', title: 'Batas dari uji ini', body:
        p('Ada keadaan ketika mengganti orangnya memang mengubah hasil, dan itu petunjuk yang berharga. Misalnya, petugas baru belum pernah dilatih, sedangkan petugas lama pasti tahu. Dalam kasus itu perbaikannya ada pada pelatihan atau pendampingan, dan itu tetap perbaikan pada cara kerja, karena pegawai baru berikutnya akan mengalami hal yang sama.',
          'Uji ini juga tidak cocok untuk tindakan yang disengaja. Kalau seseorang dengan sadar menghapus denda milik temannya, mengganti orangnya memang menghilangkan kejadian itu, dan penanganannya berada di jalur lain. Walau begitu, kamu masih boleh bertanya kenapa sistem membolehkan satu orang melakukannya sendirian tanpa jejak.',
          'Terakhir, jangan menjadikan uji ini alasan untuk menambah pagar di mana-mana. Setiap pagar punya biaya bagi orang yang bekerja setiap hari. Pasang di tempat yang kesalahannya mahal atau sering, dan biarkan sisanya longgar.') },
      { id: 'pakai', title: 'Memakainya tanpa menunggu insiden', body:
        p('Kamu bisa menjalankannya pada pekerjaan rutin yang belum pernah bermasalah. Ambil satu langkah yang hanya dikerjakan oleh satu orang yang sangat andal. Bayangkan ia cuti tiga hari dan digantikan rekan dari bagian lain. Langkah mana yang akan membuatmu cemas?') +
        quote('Rasa cemas itu menunjukkan tempat di mana sistemmu selama ini ditopang oleh ketelitian seseorang.') +
        p('Kamu baru saja menemukan perbaikan sebelum ada yang perlu mengaku.') +
        p('Tulis satu langkah yang paling mencemaskan itu, lalu cari versi termurah dari penahannya. Kadang cukup sebuah kolom yang wajib diisi, urutan tombol yang ditukar, atau pesan otomatis yang terkirim ketika sesuatu belum dikerjakan sampai pukul lima sore.') }
    ]
  },
  {
    no: 10, kind: 'Mitos', slug: 'w21-10-tanpa-menyalahkan-tetap-bertanggung-jawab',
    title: 'Mitos: Tidak Menyalahkan Artinya Lepas Tangan',
    excerpt: 'Banyak pemimpin khawatir rapat tanpa mencari pelaku membuat orang seenaknya. Lihat apa yang sebenarnya diminta dari orang yang membuat perubahan itu.',
    tags: ['Budaya Tim', 'Kepemimpinan'],
    lead: '“Kalau tidak ada yang ditegur, nanti semua orang santai.” Kekhawatiran ini jujur dan pantas dijawab serius. Jawabannya ada pada satu kata yang sering disempitkan: tanggung jawab.',
    sections: [
      { id: 'asal', title: 'Dari mana kekhawatiran ini datang', body:
        p('Sebagian besar dari kita dibesarkan dengan pasangan kesalahan dan hukuman. Terlambat, berdiri di depan kelas. Nilai jelek, uang jajan dipotong. Maka ketika seseorang mengusulkan pembahasan tanpa menyalahkan, yang terdengar adalah separuh pasangannya dihapus: ada kesalahan, tidak ada akibat.',
          'Untuk pemimpin, ketakutannya bertambah satu lapis. Ia harus menjawab ke atas. Kalau direktur bertanya apa tindakan yang diambil, “kami berdiskusi” terasa lemah dibanding “yang bersangkutan sudah ditegur”. Teguran punya bentuk. Ia bisa dilaporkan.') },
      { id: 'harga', title: 'Apa yang dibeli oleh teguran', body:
        p('Lihat satu contoh. Aplikasi tiket kereta menjual kursi untuk gerbong yang sedang diperbaiki. Orang yang menonaktifkan gerbong itu keliru memilih nomor. Ia ditegur dalam rapat dan diminta menandatangani surat pernyataan.') +
        receipt('Nota sebuah teguran', 'Tidak ada baris yang berbunyi “gerbong tidak bisa salah pilih lagi”.', 'Rasa sudah bertindak',
          ['Laporan ke atasan', 'selesai hari itu'],
          ['Penjelasan dari pelaku', 'dipendekkan'],
          ['Keberanian orang lain melapor', 'berkurang'],
          ['Layar pilih gerbong', 'masih sama']) +
        p('Teguran memang mengubah sesuatu, yaitu seberapa banyak orang mau bercerita. Pelakunya sadar betul bahwa ia keliru, jadi rasa malu di depan rekan tidak menambah pengetahuannya. Yang bertambah adalah alasannya untuk tidak menyebut bahwa ia sudah dua kali hampir salah pilih karena daftar gerbongnya tidak berurutan.') +
        p('Orang lain di ruangan juga mencatat harganya. Mulai hari itu, siapa pun yang diminta menonaktifkan gerbong akan meminta persetujuan tertulis dulu, supaya punya tameng. Pekerjaan lima menit menjadi setengah hari. Dari luar tampak lebih tertib, padahal yang dilindungi oleh tanda tangan itu adalah orangnya, sementara penumpang tetap bisa mendapat kursi di gerbong yang salah.') },
      { id: 'isi', title: 'Tanggung jawab yang lebih berat', body:
        p('Pembahasan tanpa menyalahkan sebenarnya meminta lebih banyak dari orang yang membuat perubahan. Mengangkat tangan dan meminta maaf selesai dalam dua kalimat. Yang diminta di sini lebih panjang.') +
        ol(b('Menceritakan dengan lengkap.') + ' Termasuk bagian yang memalukan, termasuk tebakan yang keliru.',
          b('Menjelaskan kenapa langkah itu masuk akal saat itu.') + ' Ini informasi yang tidak dimiliki siapa pun selain dirinya.',
          b('Ikut memperbaiki.') + ' Orang yang pernah tersandung paling tahu bentuk batunya.',
          b('Memastikan perbaikannya terbukti.') + ' Ia yang paling mudah mengulang langkah pemicunya.') +
        p('Bandingkan bebannya. Orang yang ditegur menunggu waktu berlalu. Orang yang bertanggung jawab dalam arti ini masih bekerja sampai celahnya tertutup.') +
        p('Pemimpin pun kebagian. Tanggung jawabnya adalah menyediakan waktu supaya perbaikan itu sempat dikerjakan. Kalau semua orang langsung diminta kembali ke tugas biasa setelah rapat, yang lepas tangan sebenarnya adalah jadwalnya.') },
      { id: 'lapor', title: 'Cara melaporkannya ke atas', body:
        p('Kebutuhan pemimpin untuk menunjukkan tindakan itu nyata, jadi penuhi dengan sesuatu yang lebih kuat daripada teguran.') +
        vs('Dua laporan untuk satu kejadian', 'Berpusat pada orang', 'Berpusat pada celah',
          ['Petugas telah ditegur', 'Kami tahu tiga hal yang meloloskan salah pilih'],
          ['Akan lebih berhati-hati', 'Gerbong yang sudah punya penumpang kini tidak bisa dinonaktifkan tanpa konfirmasi'],
          ['Selesai', 'Dibuktikan dengan percobaan pada hari Kamis']) +
        p('Direktur yang membaca kolom kanan mendapat jawaban atas pertanyaan yang sesungguhnya ia pedulikan, yaitu apakah ini akan terulang.') },
      { id: 'benar', title: 'Kapan akibat pribadi memang perlu', body:
        p('Ada garis yang harus tetap jelas. Orang yang sengaja merusak, memalsukan data, atau berulang kali mengabaikan aturan yang ia pahami perlu ditangani secara pribadi, lewat jalur yang adil dan tertutup. Menyebut itu semua sebagai “masalah sistem” tidak jujur dan membuat rekan yang bekerja baik merasa diabaikan.',
          'Ada pula soal kemampuan. Kalau seseorang terus kesulitan di tugas yang sama walau sudah dibantu, mungkin tugasnya tidak cocok. Bicarakan berdua, di waktu yang terpisah. Rapat insiden adalah tempat yang buruk untuk percakapan itu, karena penontonnya banyak dan topiknya sudah ada.',
          'Cara membedakannya cukup sederhana. Tanyakan apakah orang wajar dengan informasi yang sama mungkin mengambil langkah serupa. Kalau ya, arahkan tenagamu ke informasinya.') },
      { id: 'uji', title: 'Uji kecil untuk timmu', body:
        p('Kalau kamu masih ragu, perhatikan laporan nyaris celaka, yaitu kejadian yang hampir menjadi gangguan tetapi tertangkap di detik terakhir. Tim yang lepas tangan tidak akan repot melaporkannya. Tim yang merasa aman sekaligus peduli akan datang dan berkata, “Tadi aku hampir salah pilih gerbong. Layarnya perlu dibetulkan.”',
          'Kalimat seperti itu tidak bisa diperintahkan. Ia muncul ketika orang yakin bahwa bercerita akan berujung pada layar yang lebih baik. Kalau kamu mulai mendengarnya, tanggung jawab di timmu sedang tumbuh, tanpa satu pun surat pernyataan.') }
    ]
  },
  {
    no: 11, kind: 'Praktik', slug: 'w21-11-membongkar-laporan-lama',
    title: 'Membongkar Kalimat “Akan Lebih Teliti” di Laporan Lama',
    excerpt: 'Ambil satu laporan insiden dan cari kalimat yang hanya berisi janji. Contoh lengkap ini menunjukkan cara mengubahnya menjadi perbaikan yang bisa diperiksa.',
    tags: ['Dokumentasi', 'Insiden'],
    lead: 'Laporan insiden yang sudah ditutup kadang masih menyimpan pekerjaan. Kamu bisa menemukannya dalam setengah jam, hanya dengan mencari tiga jenis kalimat.',
    sections: [
      { id: 'bahan', title: 'Laporan yang kita bedah', body:
        p('Sebuah toko roti menerima pesanan lewat situsnya. Pada satu akhir pekan, tiga puluh dua pesanan kue ulang tahun untuk hari Minggu dicetak di lembar produksi hari Senin. Angka itu contoh. Laporannya, yang sudah berstatus selesai, berbunyi begini:') +
        quote('“Penyebab: staf salah memilih tanggal saat mencetak lembar produksi. Tindakan: staf sudah diingatkan, akan lebih teliti, dan kepala dapur harus lebih hati-hati memeriksa lembar sebelum mulai bekerja.”') +
        p('Rapi, sopan, dan tidak mengubah satu pun hal di toko itu. Mari kita kerjakan.') },
      { id: 'satu', title: 'Langkah 1: tandai kalimat janjinya', body:
        p('Baca pelan-pelan dan garis bawahi setiap kalimat yang isinya sikap. Kata kuncinya mudah dikenali: teliti, hati-hati, fokus, diingatkan, ditekankan, disosialisasikan. Di laporan ini ada tiga: staf diingatkan, staf akan lebih teliti, kepala dapur lebih hati-hati.',
          'Tulis masing-masing di baris terpisah. Memisahkannya penting, karena satu kalimat laporan sering menyembunyikan dua orang dan dua momen yang berbeda.') +
        p('Jangan buru-buru mencoret kalimatnya. Janji sering ditulis di dekat titik yang benar-benar rapuh. Penulis laporan merasakan bahwa ada yang perlu dijaga pada saat mencetak dan pada pagi hari, hanya saja ia menuliskan penjaganya dalam bentuk sikap. Jadi perlakukan setiap janji sebagai penanda tempat, lalu gali di situ.') },
      { id: 'dua', title: 'Langkah 2: cari momennya', body:
        p('Untuk setiap janji, tanyakan pada detik mana sikap itu diharapkan bekerja, dan apa yang terlihat di depan orangnya pada detik itu. Kalau bisa, minta staf memperagakan langsung.',
          'Ternyata layar cetak menampilkan tanggal hari berikutnya secara otomatis. Pada hari Sabtu tombolnya bertuliskan “Cetak besok”, tetapi toko itu menganggap Minggu sebagai libur dan melompat ke Senin. Staf menekan tombol yang sama seperti hari lainnya. Ia tidak salah memilih, karena ia memang tidak pernah memilih.',
          'Lihat betapa jauhnya kenyataan ini dari kalimat “salah memilih tanggal”. Kamu hanya bisa menemukannya dengan melihat layarnya.') +
        p('Kalau orangnya sudah tidak bekerja di sana, buka layarnya sendiri dan lakukan langkah yang sama pada hari yang sama. Tampilan hari Selasa bisa berbeda dengan hari Sabtu, seperti yang terjadi pada toko roti ini.') },
      { id: 'tiga', title: 'Langkah 3: ganti dengan penghenti', body:
        p('Sekarang jawab satu pertanyaan untuk tiap baris: apa yang akan menghentikan orang berikutnya?') +
        table(['Janji', 'Momennya', 'Penghenti'],
          ['Staf diingatkan', 'Saat menekan “Cetak besok”', 'Tombol menyebut hari dan tanggal: “Cetak Minggu, 14 Juni”'],
          ['Staf lebih teliti', 'Setelah lembar keluar', 'Peringatan kalau ada pesanan yang belum tercetak untuk 24 jam ke depan'],
          ['Kepala dapur lebih hati-hati', 'Pagi, sebelum mulai', 'Judul lembar berisi hari dan jumlah pesanan dengan huruf besar']) +
        p('Tidak semua penghenti sama kuatnya, dan tidak semuanya harus dikerjakan. Untuk toko ini, baris kedua kelihatannya paling berharga, karena ia menangkap pesanan yang tercecer apa pun penyebabnya, termasuk penyebab yang belum terpikirkan.') },
      { id: 'empat', title: 'Langkah 4: tulis ulang tindakannya', body:
        p('Pilih satu, lalu tulis dengan bentuk yang bisa diperiksa orang lain:') +
        quote('“Tindakan: situs menampilkan peringatan di halaman dapur bila ada pesanan untuk 24 jam ke depan yang belum masuk lembar produksi. Penanggung jawab: [nama]. Tenggat: Jumat. Bukti: satu pesanan percobaan untuk hari Minggu dibiarkan tidak tercetak, dan peringatannya muncul.”') +
        p('Dua baris lain boleh tetap dicatat sebagai usul. Kalau belum ada penghenti yang bisa dipilih, jangan mengarang. Ubah saja status laporannya dari selesai menjadi belum selesai. Status yang jujur lebih menolong daripada tindakan yang dibuat-buat.') },
      { id: 'cek', title: 'Daftar periksa untuk laporanmu', body:
        checks('Laporan boleh ditutup kalau...',
          'Tidak ada kata teliti, hati-hati, atau diingatkan yang berdiri sendiri.',
          'Setiap tindakan menyebut benda yang berubah: layar, tombol, aturan, alarm, atau jadwal.',
          'Tindakannya tetap bekerja kalau orangnya diganti.',
          'Ada nama penanggung jawab dan tenggat.',
          'Ada cara membuktikan yang bisa dilakukan orang lain.',
          'Orang yang terlibat sudah membaca dan setuju dengan ceritanya.') +
        p('Mulailah dengan satu laporan saja, yang paling baru. Kalau kamu membongkar sepuluh sekaligus, kamu akan mendapat tiga puluh usul dan tidak punya tenaga untuk satu pun.',
          'Satu peringatan soal sikap. Kalau laporan itu ditulis orang lain, ajak ia mengerjakannya bersamamu. Menulis ulang diam-diam lalu mengirimkannya akan terasa seperti koreksi terhadap dirinya, dan kamu baru saja menciptakan rapat tegang yang baru.') +
        p('Kalau kamu mengelola banyak laporan, tandai yang mengandung janji dengan satu label. Dalam beberapa bulan akan kelihatan bagian mana yang paling sering diselamatkan oleh ketelitian orang, dan di situlah perbaikan berikutnya sebaiknya dimulai.') }
    ]
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w21-12-ketika-namamu-jawabannya',
    title: 'Ketika Namamu Menjadi Jawaban di Ruang Rapat',
    excerpt: 'Pernah menjadi orang yang mengangkat tangan? Tinjau kembali apa yang kamu katakan, apa yang kamu telan, dan bagaimana menyelesaikan cerita yang terpotong.',
    tags: ['Refleksi', 'Kesehatan Kerja'],
    lead: 'Hampir semua orang yang cukup lama bekerja pernah mengalaminya. Seseorang bertanya siapa, dan tangan yang terangkat adalah tanganmu. Rapatnya sudah lewat, tetapi kadang ceritanya belum.',
    sections: [
      { id: 'ingat', title: 'Kembali sebentar ke momen itu', body:
        p('Kalau pengalamannya masih terasa berat, pilih yang lebih ringan atau baca saja dulu. Refleksi ini tidak menuntut kamu membuka luka.',
          'Kalau kamu siap, tuliskan dua kalimat. Kalimat pertama berisi apa yang benar-benar kamu ucapkan. Biasanya pendek: “Saya, Pak. Maaf.” Kalimat kedua berisi apa yang sebenarnya ingin kamu katakan. Kalimat kedua cenderung jauh lebih panjang, dan sering dimulai dengan kata “sebenarnya”.') +
        vs('Contoh dua kalimat', 'Yang diucapkan', 'Yang ditelan',
          ['“Saya yang salah kirim berkasnya.”', '“Ada tiga berkas dengan nama hampir sama.”'],
          ['“Saya kurang cek.”', '“Saya cek, tetapi di layar tidak terlihat bedanya.”'],
          ['“Tidak akan terulang.”', '“Saya tidak tahu bagaimana mencegahnya.”']) },
      { id: 'arti', title: 'Isi kolom kanan adalah bahan perbaikan', body:
        p('Lihat lagi apa yang kamu telan. Kemungkinan besar isinya keterangan tentang keadaan: nama berkas yang mirip, tenggat yang dimajukan, langkah yang tidak pernah dituliskan. Kamu menahannya karena takut terdengar mencari alasan.',
          'Alasan dan penjelasan memang memakai kata-kata yang sama. Yang membedakan adalah ke mana kalimat itu berjalan. Alasan berhenti pada “jadi jangan salahkan aku”. Penjelasan berlanjut menjadi “jadi yang perlu diubah adalah penamaan berkasnya”. Kamu boleh menyampaikan keadaan sepenuhnya selama kamu ikut berjalan sampai ke ujung.') +
        p('Coba dengarkan bedanya pada satu contoh. “Namanya mirip semua, siapa pun pasti salah” menutup pintu. “Namanya mirip semua, jadi aku usul tanggal ditaruh di depan” membuka pintu. Keadaan yang disebut sama persis. Hanya satu langkah tambahan yang membuat pendengarmu melihat jalan keluar.') },
      { id: 'tanya', title: 'Empat pertanyaan untuk dirimu', body:
        ol(b('Bagian mana yang memang milikmu?') + ' Sebutkan dengan ukuran yang wajar. Kalau kamu menulis “semuanya”, periksa lagi. Hampir tidak ada gangguan yang dibuat oleh satu orang dari awal sampai akhir.',
          b('Apa yang kamu ketahui pada menit itu?') + ' Tulis hanya yang terlihat saat itu. Kalau kamu tergoda menulis “harusnya aku tahu”, coret, karena pengetahuan itu baru datang belakangan.',
          b('Siapa yang bereaksi dengan cara yang menolongmu?') + ' Mungkin seseorang bertanya tentang layarnya, atau hanya duduk di sampingmu setelah rapat. Itu cara yang bisa kamu tiru untuk orang lain.',
          b('Apa yang kamu ubah sejak itu?') + ' Kalau jawabannya “aku jadi takut menyentuh bagian itu”, ada satu pekerjaan yang belum selesai.') +
        p('Jawablah dengan tulisan, sekalipun pendek. Di kepala, cerita semacam ini cenderung berputar dan makin menyalahkan. Di atas kertas ia punya awal dan akhir, dan kamu bisa melihat betapa banyak bagiannya yang terjadi di luar kendalimu.') },
      { id: 'takut', title: 'Kalau yang tersisa adalah rasa takut', body:
        p('Rasa takut sering menyamar sebagai kehati-hatian. Kamu memeriksa berkas lima kali, menunda pengiriman, meminta persetujuan untuk hal yang dulu kamu putuskan sendiri. Dari luar terlihat teliti. Di dalam, setiap pengiriman terasa seperti rapat itu lagi.',
          'Ada jalan keluar yang cukup praktis. Buat perubahan yang membuat kesalahan itu tidak lagi bergantung pada kewaspadaanmu. Kalau dulu berkasnya tertukar karena nama yang mirip, tetapkan aturan penamaan dan bagikan kepada tim. Begitu ada sesuatu di luar kepalamu yang menjaga, lima kali pemeriksaan bisa turun menjadi satu.',
          'Kalau rasa cemasnya menetap lama atau mengganggu tidurmu, ceritakan kepada orang yang kamu percaya atau tenaga profesional. Itu langkah yang wajar, sama seperti memeriksakan pergelangan tangan yang terus nyeri.') },
      { id: 'balik', title: 'Balik posisinya', body:
        p('Sekarang ingat satu kejadian ketika nama orang lain yang disebut, dan kamu ada di ruangan. Apa yang kamu lakukan?') +
        ul('Kalau kamu diam karena lega, itu manusiawi. Simpan sebagai pengingat untuk kesempatan berikutnya.',
          'Kalau kamu ikut mengangguk pada kesimpulan “kurang teliti”, tanyakan apakah kamu benar-benar yakin, atau hanya ingin rapatnya selesai.',
          'Kalau kamu sempat membela, perhatikan caranya. Pembelaan yang paling menolong biasanya berupa pertanyaan tentang keadaan, karena ia membuka jalan tanpa membuat siapa pun kalah.') +
        p('Kalau orangnya masih dekat denganmu, kamu boleh bertanya apa yang waktu itu ia harapkan dari rekan-rekannya. Jawabannya sering sederhana, misalnya ditemani membetulkan, atau sekadar tidak dijadikan bahan bercanda.') },
      { id: 'langkah', title: 'Selesaikan satu cerita', body:
        p('Pilih satu hal dari kolom kanan yang masih berlaku sampai hari ini. Berkasnya mungkin masih bernama mirip. Layarnya mungkin masih sama. Kirim satu pesan kepada orang yang bisa mengubahnya:') +
        quote('“Ingat waktu berkas tertukar dulu? Aku baru sadar ada yang belum kusampaikan. Tiga berkas itu namanya nyaris sama. Boleh kuusulkan aturan nama yang baru?”') +
        p('Pesan ini terlambat berbulan-bulan, dan tidak masalah. Celahnya juga masih menunggu selama itu. Bedanya, sekarang kamu datang sebagai orang yang membawa perbaikan, dan cerita yang dulu terpotong akhirnya punya bagian penutup.') }
    ]
  }
];
