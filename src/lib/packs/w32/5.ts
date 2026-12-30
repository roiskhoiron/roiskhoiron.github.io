import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, quad, receipt, fig, row, node, arr, range, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w32-25-merapikan-jalur-ramai',
    title: 'Merapikan Jalur yang Paling Sering Dilewati',
    excerpt: 'Waktu untuk merapikan selalu terbatas. Pakai di berkas yang dilewati hampir setiap tiket, dan biarkan berkas jelek yang tidak pernah disentuh.',
    tags: ['Utang teknis', 'Refactoring'],
    lead: 'Akhirnya kamu mendapat izin merapikan kode selama sepekan. Daftar berkas yang membuatmu malu panjang sekali, dan sepekan itu pendek sekali. Mana yang didahulukan?',
    sections: [
      { id: 'godaan', title: 'Godaan untuk membereskan semuanya', body:
        p('Bayangkan sebuah bengkel motor dengan aplikasi yang mencatat servis, suku cadang, dan pengingat ganti oli. Ada modul klaim garansi yang kodenya memalukan: fungsi empat ratus baris, nama variabel satu huruf, dan komentar yang sudah tidak cocok. Setiap kali melihatnya, jarimu gatal.',
          'Ada juga penyusun data servis. Berkasnya tidak terlalu buruk. Hanya saja layar mekanik, nota, pesan pengingat, dan laporan bulanan masing-masing punya salinannya. Kamu membuka salah satunya hampir setiap pekan.',
          'Kalau memilih dengan perasaan, modul garansi menang. Kalau memilih dengan riwayat, ceritanya lain.') },
      { id: 'hitung', title: 'Tanya riwayatnya, jangan perasaannya', body:
        p('Kamu menghitung berapa kali setiap bagian berubah dalam enam bulan terakhir. Hasilnya berat sebelah.') +
        range('Jumlah perubahan dalam enam bulan', 'Angka contoh. Yang paling jelek ternyata berada di baris paling bawah.', 'kali', 40,
          { name: 'Penyusun data servis', from: 0, to: 38, note: 'agak kusut' },
          { name: 'Stok suku cadang', from: 0, to: 12, note: 'cukup rapi' },
          { name: 'Klaim garansi', from: 0, to: 1, note: 'sangat kusut' }) +
        p('Kalau modul garansi dirapikan, kamu akan merasakan manfaatnya kira-kira sekali dalam enam bulan. Kalau penyusun data servis dirapikan, kamu merasakannya pekan depan, dan pekan sesudahnya. Pekerjaannya sama-sama sepekan. Hasilnya jauh berbeda.',
          'Jadi modul garansi dibiarkan. Keputusan itu ditulis, supaya tidak ada rekan yang mengira kalian lupa.') },
      { id: 'satu', title: 'Satu tempat yang menyusun data', body:
        p('Untuk data servis, tujuannya sederhana: satu tempat menyusunnya, semua yang lain meminta ke sana. Mekanik, nota, pesan, dan laporan boleh menampilkan dengan cara berbeda. Isinya datang dari sumber yang sama.') +
        fig('Setelah dirapikan', 'Permintaan baru cukup menyentuh kotak yang disorot, lalu tampilannya kalau perlu.',
          row(node('Data mentah', 'tabel servis'), arr(), node('Penyusun data servis', 'satu tempat', true), arr(), node('Pemakai', 'layar, nota, pesan, laporan'))) +
        p(`Laporan yang dibaca skrip lain mendapat nama kolom yang tetap, misalnya ${c('nomor_servis')}. Tulisan di layar boleh berganti menjadi apa saja tanpa mengganggu skrip itu.`,
          'Pindahkan pemakainya satu per satu, mulai dari yang akibatnya paling ringan kalau keliru. Bandingkan hasil lama dan hasil baru sebelum lanjut ke pemakai berikutnya. Untuk bengkel ini, pesan pengingat lebih dulu, nota belakangan.') },
      { id: 'harga', title: 'Harganya harus disebut di depan', body:
        p('Merapikan memakan waktu yang bisa dipakai untuk hal lain, dan orang yang menunggu hal lain itu berhak tahu.') +
        receipt('Struk merapikan data servis', 'Contoh. Baris kedua dan ketiga sering lupa dicantumkan.', 'enam hari dan satu kabar tidak enak',
          ['Menyatukan penyusun data', 'enam hari kerja'],
          ['Fitur pesan jadwal lewat web', 'mundur sepekan'],
          ['Satu nota keliru saat peralihan', 'satu jam dan satu permintaan maaf']) +
        p('Sampaikan baris kedua sendiri kepada pemilik bengkel, sebelum mulai. Kalimatnya bisa pendek: “Pesan jadwal mundur sepekan. Sebagai gantinya, permintaan seperti nomor rangka di nota kemarin tidak akan makan tiga hari lagi.” Orang lebih mudah menerima biaya yang datang bersama hasilnya.') },
      { id: 'lingkup', title: 'Jangan melebar di tengah pekerjaan', body:
        p('Begitu masuk ke penyusun data servis, kamu akan melihat hal lain yang ingin dibetulkan. Nama tabel yang aneh, fungsi tanggal yang ganda, tes yang lambat. Semuanya nyata. Kalau diikuti, enam hari menjadi tiga pekan, dan tidak satu pun pemakai selesai dipindahkan.',
          'Siapkan satu daftar di samping. Setiap temuan ditulis di sana, lalu kembali ke tujuan semula. Ukurannya satu kalimat: pekerjaan selesai ketika keempat pemakai mengambil data dari tempat yang sama dan salinan lamanya terhapus.',
          'Di akhir pekan, baca daftar itu sekali lagi. Biasanya sebagian besar temuan tidak lagi terasa mendesak. Yang tersisa bisa dihitung dengan cara yang sama: seberapa sering tempat itu dilewati?') },
      { id: 'bukti', title: 'Menguji apakah hasilnya nyata', body:
        p('Dua pekan kemudian datang permintaan baru: tampilkan nama mekanik di semua tempat. Catat lamanya dan jumlah berkasnya. Sebelum dirapikan, permintaan serupa menyentuh delapan berkas selama tiga hari. Sekarang dua berkas, setengah hari. Angkanya contoh, tetapi cara mengukurnya bisa kamu pakai apa adanya.',
          'Simpan catatan itu. Izin merapikan berikutnya akan lebih mudah didapat dengan satu perbandingan nyata daripada dengan sepuluh kalimat tentang kode yang bersih.',
          'Kalau ternyata tidak ada yang bertambah cepat, akui juga. Mungkin hambatannya ada di persetujuan atau pengujian, dan kamu baru saja mengetahuinya dengan biaya sepekan.') },
      { id: 'batas', title: 'Kapan jalur sepi perlu didahulukan', body:
        p('Frekuensi tidak menangkap semuanya. Modul yang jarang disentuh tetapi menyimpan celah keamanan harus dibetulkan sekarang. Begitu juga bagian yang sebentar lagi akan ramai: kalau pabrik motor mengubah aturan garansi bulan depan, modul yang memalukan itu tiba-tiba menjadi jalur utama.',
          'Di luar itu, ikuti jejak kakinya. Hari ini, sebutkan satu berkas yang kamu buka pada tiga tiket terakhir. Kalau namanya muncul tanpa berpikir, kamu sudah tahu tempat yang pantas menerima sepekan berikutnya.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w32-26-aturan-kecil-yang-terhapus',
    title: 'Semua Tes Hijau, tetapi Separuh Nama Peserta Hilang',
    excerpt: 'Kamu baru merapikan kode dan ada yang rusak di tangan pengguna. Langkah sepuluh menit pertama, dan pelajaran dari baris yang terlanjur dihapus.',
    tags: ['Refactoring', 'Insiden'],
    lead: 'Hari keempat merapikan kode. Bagian cetak kartu baru saja dipindahkan ke susunan baru, dan semua tes hijau. Lalu teleponmu berbunyi: ada kartu ujian yang nama pesertanya terpotong di tengah.',
    sections: [
      { id: 'telepon', title: 'Telepon di hari keempat', body:
        p('Lembaga kursus itu mencetak kartu ujian dari aplikasimu. Petugasnya mengirim foto. Di baris nama tertulis “Muhammad Rizky Adi”, dan sisanya lenyap di pinggir kartu. Peserta berikutnya di antrean namanya pendek, jadi kartunya baik-baik saja.',
          'Perutmu langsung mengencang. Baru satu jam lalu kamu menghapus kode lama dengan perasaan puas. Kamu membuka riwayatnya, dan di dasar fungsi yang terhapus ada satu baris: kalau nama lebih dari dua puluh lima huruf, perkecil hurufnya. Tidak ada komentar. Tidak ada tes. Tidak ada yang pernah menyebutnya.') },
      { id: 'kenapa', title: 'Kenapa tes tidak menolongmu', body:
        p('Tes hanya memeriksa hal yang pernah terpikir oleh seseorang. Nama contoh di tesmu mungkin “Budi”, dan Budi selalu muat. Tes hijau berarti semua yang diperiksa masih benar. Ia tidak berkata apa-apa tentang yang tidak diperiksa.',
          'Baris kecil tadi lahir dari kejadian yang sama persis, bertahun-tahun lalu. Seseorang menerima telepon serupa, menambahkan satu baris, dan melanjutkan hidup. Pengetahuannya tersimpan di satu tempat saja, dan kamu baru saja menghapusnya sebagai kode yang tampak berlebihan.') +
        vs('Dua cara melihat baris yang sama', 'Saat merapikan', 'Setelah telepon',
          ['Pengecualian yang aneh', 'Jawaban atas nama yang panjang'],
          ['Angka 25 tanpa penjelasan', 'Lebar kolom di kartu cetak'],
          ['Aman dihapus, tes hijau', 'Satu-satunya catatan yang ada']) },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Dari telepon sampai tenang', 'Urutan contoh. Pulihkan dulu, pahami belakangan.',
          { at: 'Menit 0', title: 'Ucapkan terima kasih', text: 'Lalu tanya: berapa kartu yang sudah dicetak, dan kapan ujiannya?' },
          { at: 'Menit 2', title: 'Kembalikan yang lama', text: 'Batalkan pemindahan bagian kartu saja. Yang lain tetap.', tag: 'pemulihan', mood: 'up' },
          { at: 'Menit 5', title: 'Coba dengan nama itu', text: 'Cetak ulang nama yang terpotong dan satu nama pendek.' },
          { at: 'Menit 7', title: 'Cari yang terdampak', text: 'Peserta dengan nama panjang yang kartunya dicetak sejak pemindahan.' },
          { at: 'Menit 10', title: 'Kirim daftarnya', text: 'Petugas tahu kartu mana yang perlu dicetak ulang.', mood: 'up' }) +
        p('Langkah kedua mudah dilakukan hanya kalau pemindahannya kecil dan terpisah. Seandainya kamu memindahkan layar, email, dan kartu dalam satu perubahan, membatalkannya berarti membatalkan semuanya. Inilah alasan paling praktis untuk memindahkan satu pemakai pada satu waktu.') },
      { id: 'kabar', title: 'Kabar yang cukup', body:
        chat('Pesan ke petugas kursus', 'Menyebut yang terjadi, yang harus dilakukan, dan yang sudah beres.',
          { who: 'Petugas', text: 'Kartunya gimana, Kak? Ujian besok pagi.' },
          { who: 'Kamu', text: 'Sudah normal lagi. Nama lebih dari 25 huruf sempat terpotong antara jam 9 dan 10.', me: true },
          { who: 'Kamu', text: 'Ada 6 kartu yang perlu dicetak ulang, daftarnya di bawah. Yang lain aman.', me: true },
          { who: 'Petugas', text: 'Oke, 6 saja. Aku cetak sekarang.' }) +
        p('Tidak perlu menjelaskan bahwa kamu sedang merapikan kode. Petugas butuh tahu berapa kartu, dan ia sudah mendapatkannya. Penjelasan yang lebih lengkap bisa disampaikan kepada orang yang memberi izin merapikan, pada hari yang sama, sebelum ia mendengarnya dari orang lain.') },
      { id: 'lanjut', title: 'Melanjutkan tanpa kehilangan nyali', body:
        p('Setelah tenang, ada dorongan untuk berhenti merapikan sama sekali. Jangan memutuskan sore itu. Kejadian ini justru menunjukkan bahwa salinan-salinan itu memang menyimpan aturan yang berbeda, dan makin lama dibiarkan makin banyak isinya.',
          'Sebelum memindahkan bagian kartu lagi, kerjakan tiga hal:') +
        ol('Tulis tes dengan nama terpanjang yang ada di data nyata, dan simpan aturannya dengan komentar yang menyebut lebar kartu.',
          'Baca ulang salinan yang belum dipindahkan, khusus mencari baris yang tidak dimiliki salinan lain.',
          'Bandingkan hasil cetak lama dan baru untuk beberapa ratus peserta lama, jangan hanya contoh buatan.') +
        p('Langkah kedua adalah kebiasaan yang paling murah. Bandingkan dua salinan berdampingan, dan perlakukan setiap perbedaan sebagai pertanyaan: ini kebetulan, atau ada orang yang pernah menelepon?') },
      { id: 'ongkos', title: 'Apakah pekerjaan merapikannya gagal?', body:
        p('Coba hitung dengan kepala dingin. Enam kartu dicetak ulang, satu jam gangguan, dan satu permintaan maaf. Di sisi lain, kamu menemukan aturan yang selama ini hanya diketahui oleh sebaris kode. Kalau kartu itu kelak dipindahkan orang lain menjelang musim ujian besar, jumlahnya mungkin ratusan.',
          'Yang patut diperbaiki adalah caranya. Pemindahan dilakukan sehari sebelum ujian, saat kartu sedang banyak dicetak. Kali berikutnya, tanyakan dulu kepada petugas kapan hari yang sepi. Satu pertanyaan itu tidak akan mencegah aturan yang tersembunyi, tetapi memberi waktu untuk menemukannya sebelum ada antrean di loket.',
          'Jadi pekerjaannya berhasil dengan satu lecet, dan lecet itu memberi tahu di mana kamu perlu lebih pelan.') },
      { id: 'catat', title: 'Satu kalimat untuk timmu', body:
        p('Tulis di tiketnya: “Kartu punya aturan nama panjang yang tidak ada di tempat lain. Sekarang tercatat dan ada tesnya.” Kalimat itu mengubah kejadian tidak enak menjadi pengetahuan. Orang berikutnya yang menemukan angka dua puluh lima tidak akan tergoda menghapusnya.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w32-27-jelek-belum-tentu-mahal',
    title: 'Kode Paling Jelek Belum Tentu yang Paling Mahal',
    excerpt: 'Biaya kode berantakan muncul saat ia dilewati. Kalikan seberapa mengganggu dengan seberapa sering, dan urutan perbaikanmu bisa berbalik.',
    tags: ['Utang teknis', 'Prioritas'],
    lead: 'Ada lubang besar di jalan buntu belakang pasar, dan ada lubang kecil di depan gerbang yang dilewati ribuan motor. Dinas yang bijak tahu mana yang ditambal lebih dulu, walaupun foto lubang pertama lebih dramatis.',
    sections: [
      { id: 'prinsip', title: 'Kejelekan baru terasa saat dilewati', body:
        p('Kode yang berantakan tidak memungut biaya hanya karena ada. Selama berjalan benar dan tidak ada yang perlu mengubahnya, ia diam di sana tanpa mengganggu siapa pun. Biayanya muncul pada saat seseorang harus membaca, mengubah, atau menghindarinya.',
          'Maka ukuran yang berguna punya dua bagian: berapa besar gangguannya setiap kali dilewati, dan berapa sering ia dilewati. Kebanyakan orang hanya melihat bagian pertama, karena itulah yang terasa ketika membuka berkasnya. Bagian kedua tersembunyi di riwayat.') },
      { id: 'hitung', title: 'Dua berkas di penyewaan alat kemah', body:
        p('Sebuah penyewaan alat kemah punya aplikasi dengan dua berkas yang sering dibicarakan. Yang pertama mengurus denda alat hilang, dan setiap orang yang membukanya kehilangan satu hari. Yang kedua menyusun data sewa, dan hanya menyebabkan tambahan satu jam.') +
        table(['Berkas', 'Tambahan tiap dilewati', 'Dilewati setahun', 'Biaya setahun'],
          ['Denda alat hilang', '8 jam', '2 kali', '16 jam'],
          ['Penyusun data sewa', '1 jam', '90 kali', '90 jam']) +
        p('Angkanya contoh dan taksirannya kasar. Tetap saja selisihnya cukup besar untuk mengubah keputusan. Berkas yang tampak “agak mengganggu” itu menghabiskan waktu lebih dari lima kali lipat dibandingkan berkas yang menjadi bahan lelucon tim.',
          'Kenapa sulit dirasakan? Karena satu hari penuh meninggalkan kenangan, sedangkan satu jam tenggelam di antara pekerjaan lain. Sembilan puluh kali satu jam tidak pernah hadir sebagai satu peristiwa.') },
      { id: 'peta', title: 'Menempatkan berkas di peta', body:
        quad('Gangguan dan lalu lintas', 'Tempatkan tiga berkas yang paling sering dikeluhkan. Kotak yang disorot adalah tempat bekerja lebih dulu.', ['Jarang dilewati', 'Sering dilewati'], ['Kusut', 'Agak kusut'],
          [['Beri catatan', 'Jelaskan isinya, lalu tinggalkan'], ['Dahulukan', 'Setiap perbaikan langsung terasa'],
           ['Biarkan', 'Tidak ada yang rugi'], ['Cicil', 'Perbaiki sedikit setiap lewat']], 1) +
        p('Kotak kiri atas butuh perlakuan khusus. Membiarkannya tidak berarti mengabaikannya. Satu paragraf di awal berkas tentang apa yang dilakukan kode itu, dan apa yang harus diwaspadai, sudah memangkas separuh rasa sakit bagi orang berikutnya. Biayanya setengah jam.',
          'Kotak kanan bawah juga sering terlewat. Berkasnya hanya sedikit mengganggu, jadi tidak pernah masuk rencana. Di sana perbaikan kecil sambil lewat adalah cara yang paling hemat: satu nama diperjelas hari ini, satu fungsi dipisah pekan berikutnya.') },
      { id: 'kenapa', title: 'Kenapa jalur ramai memberi balasan cepat', body:
        p('Memperbaiki jalur ramai punya keuntungan tambahan yang tidak muncul di tabel. Karena kodenya sering dibuka, kekeliruan yang kamu buat akan cepat ketahuan, selagi ingatanmu masih segar. Karena banyak orang memakainya, cara kerja yang rapi di sana ditiru ke tempat lain.',
          'Sebaliknya, memperbaiki jalur sepi menyimpan risiko yang menunggu lama. Modul denda yang kamu rapikan bulan Maret mungkin baru dijalankan lagi pada bulan Agustus. Kalau ada yang keliru, tidak ada yang ingat apa yang berubah.') },
      { id: 'kasar', title: 'Dari mana angkanya, kalau tidak pernah dicatat?', body:
        p('Kamu tidak perlu mencatat berbulan-bulan. Jumlah lewatnya bisa diambil dari riwayat Git. Tambahan waktunya cukup ditaksir dengan bertanya kepada dua orang yang terakhir mengerjakan: “Kalau berkas ini rapi, berapa lama tiketmu kemarin?” Selisih jawabannya itulah angkamu.',
          'Kedua jawaban mungkin berbeda jauh. Ambil yang lebih kecil. Kalau dengan taksiran yang pelit pun berkas itu tetap di urutan teratas, kesimpulanmu cukup kokoh untuk dipakai memilih.',
          'Tulis juga siapa yang kamu tanya dan kapan. Enam bulan lagi, angka yang sama bisa ditaksir ulang dengan cara yang sama, dan kamu akan tahu apakah perbaikannya berhasil.') },
      { id: 'lain', title: 'Dapur yang sama, pisau yang berbeda', body:
        p('Di dapur warung makan ada blender tua yang tutupnya harus ditahan dengan siku, dipakai sekali sebulan untuk bumbu pesanan besar. Ada juga pisau yang agak tumpul, dipakai dari subuh sampai malam. Orang akan menunjuk blender kalau ditanya alat mana yang paling payah.',
          'Padahal mengasah pisau butuh lima menit dan dirasakan pada setiap potong sayur sepanjang hari. Blendernya boleh menunggu sampai ada uang lebih. Sementara itu, tempelkan saja kertas: “tahan tutupnya”.') },
      { id: 'batas', title: 'Saat perkaliannya menyesatkan', body:
        ul(`${b('Akibat yang berat.')} Kode yang dijalankan setahun sekali untuk menghitung pajak pantas diperiksa dengan teliti walaupun jarang dilewati.`,
          `${b('Sepi karena ditakuti.')} Bagian yang tidak pernah berubah mungkin sebenarnya ingin diubah, dan semua orang menghindar. Tanyakan apakah ada permintaan yang ditolak karenanya.`,
          `${b('Ramai karena memang tugasnya.')} Berkas daftar menu atau terjemahan sering berubah dan itu sehat. Sering berubah baru menjadi masalah kalau setiap perubahannya menyusahkan.`) +
        p('Pegang butir kedua erat-erat. Riwayat hanya mencatat perubahan yang terjadi, dan tidak pernah mencatat yang dibatalkan. Untuk mengetahuinya kamu harus bertanya kepada orang.',
          'Sekarang pilih dua berkas: yang paling kamu benci dan yang paling sering kamu buka. Taksir kedua angkanya, kalikan, lalu lihat apakah urutannya masih sama dengan perasaanmu.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w32-28-mulai-dari-yang-berantakan',
    title: 'Mitos: Merapikan Kode Harus Dimulai dari yang Terburuk',
    excerpt: 'Membereskan berkas paling memalukan terasa memuaskan. Masalahnya, sering kali tidak ada seorang pun yang bekerja lebih cepat sesudahnya.',
    tags: ['Mitos', 'Refactoring'],
    lead: 'Setiap tim punya satu berkas yang namanya diucapkan sambil tertawa getir. Begitu ada waktu luang, berkas itulah yang pertama diserbu. Mari lihat apa yang sebenarnya didapat dari penyerbuan itu.',
    sections: [
      { id: 'rasa', title: 'Kenapa terasa benar', body:
        p('Kita terbiasa membersihkan rumah dari sudut yang paling kotor. Hasilnya langsung terlihat, dan ada rasa lega yang nyata. Kode yang paling berantakan juga paling mudah disepakati. Tidak ada yang akan membela fungsi enam ratus baris itu, jadi rapatnya singkat.',
          'Ada pula urusan harga diri. Berkas yang memalukan terasa seperti cela di wajah tim, terutama kalau ada orang baru yang akan melihatnya. Membereskannya berarti memulihkan nama baik.',
          'Kedua alasan itu bisa dimengerti. Keduanya juga berbicara tentang perasaan perapinya, dan belum menyebut siapa yang akan bekerja lebih mudah setelahnya.') },
      { id: 'cerita', title: 'Dua pekan untuk modul impor', body:
        p('Sebuah museum memakai aplikasi tiket dan koleksi. Di dalamnya ada modul yang mengimpor data koleksi dari berkas lama, ditulis terburu-buru menjelang peresmian. Kodenya mengerikan. Kamu mendapat dua pekan untuk merapikan, dan memilih modul itu.',
          'Hasilnya indah. Fungsinya pendek, namanya jelas, tesnya lengkap. Di akhir dua pekan kamu memperlihatkannya kepada tim dan mendapat tepuk tangan.') +
        table(['Setelah dua pekan', 'Keadaannya'],
          ['Impor berikutnya', 'Tidak direncanakan, datanya sudah masuk semua'],
          ['Tiket Senin pagi', 'Tambah jenis tiket pelajar, tetap tujuh berkas'],
          ['Waktu pengerjaannya', 'Tetap tiga hari'],
          ['Risiko baru', 'Kode yang dulu diam dan benar kini berubah']) +
        p('Tidak ada yang bekerja lebih cepat. Modul itu cantik dan tidak dipakai. Lebih buruk lagi, jatah merapikan sudah habis, dan pemilik anggaran akan ingat bahwa dua pekan terakhir tidak mengubah apa pun baginya.') },
      { id: 'harga', title: 'Harga yang menyusul belakangan', body:
        p('Kerugian terbesarnya sering muncul pada permintaan berikutnya. Ketika kamu mengajukan waktu merapikan lagi, orang bertanya apa hasil yang kemarin. Jawaban “kodenya sekarang jauh lebih bersih” tidak menjelaskan apa-apa kepada orang yang tidak membaca kode.',
          'Kepercayaan untuk merapikan itu seperti saldo di tabungan bersama. Perbaikan yang terasa mengisinya. Perbaikan yang hanya bisa dilihat dari dalam menguranginya, walaupun mutunya tinggi.') },
      { id: 'ganti', title: 'Tiga pertanyaan sebelum memilih', body:
        ol(`${b('Tiket mana yang akan lebih cepat?')} Sebut satu tiket nyata yang sedang menunggu. Kalau tidak ada, pilihanmu mungkin untuk kepuasan sendiri.`,
          `${b('Kapan terakhir kali berkas ini berubah?')} Lebih dari setengah tahun biasanya berarti jalur sepi.`,
          `${b('Apa yang bisa rusak kalau aku menyentuhnya?')} Kode lama yang diam dan benar punya nilai. Jangan menukarnya dengan risiko tanpa alasan.`) +
        p('Untuk museum tadi, pertanyaan pertama menunjuk ke arah lain. Tiket pelajar, tiket rombongan, dan tiket malam semuanya tertahan di penyusun harga masuk. Kodenya tidak terlalu jelek. Tidak ada yang menertawakannya. Di sanalah dua pekan itu seharusnya dihabiskan.') +
        vs('Ganti ukurannya', 'Terburuk', 'Terdepan di jalur',
          ['Paling memalukan', 'Paling sering menahan tiket'],
          ['Dipilih karena sepakat jelek', 'Dipilih karena ada tiket yang menunggu'],
          ['Hasilnya tepuk tangan', 'Hasilnya pekerjaan yang lebih singkat']) },
      { id: 'usul', title: 'Kalau tim sudah telanjur sepakat', body:
        p('Kadang kamu datang terlambat. Semua orang sudah bersemangat membereskan berkas terkenal itu. Menentangnya mentah-mentah hanya akan membuatmu terlihat membela kode jelek. Coba tawarkan perbandingan kecil: masing-masing orang menyebut dua tiket terakhir yang membuatnya lembur, lalu berkas mana yang menahannya.',
          'Kalau berkas terkenal itu tidak disebut sekali pun, kesepakatan biasanya bergeser sendiri. Kalau ternyata disebut berkali-kali, kamulah yang keliru, dan kamu mengetahuinya dalam sepuluh menit. Kedua hasil itu sama baiknya, sebab tim sekarang memilih dengan alasan yang bisa diulang.') },
      { id: 'biar', title: 'Cara membiarkan dengan tenang', body:
        p('Membiarkan kode jelek butuh sedikit pekerjaan supaya tidak menjadi rasa bersalah yang terus kembali. Tulis komentar pendek di puncak berkasnya:') +
        quote('Modul ini dipakai sekali untuk impor koleksi [tahun]. Sengaja tidak dirapikan karena tidak ada impor baru. Kalau suatu saat dipakai lagi, mulai dari [bagian] dan siapkan tes dulu.') +
        p('Setelah itu, setiap keluhan tentangnya punya jawaban. Orang baru tidak akan mengira kalian tidak tahu, dan kamu tidak perlu berdebat dengan dirimu sendiri setiap kali berkas itu muncul di hasil pencarian.') },
      { id: 'benar', title: 'Saat yang terburuk memang pantas didahulukan', body:
        p('Kadang yang terburuk dan yang tersering adalah berkas yang sama. Kalau begitu, tidak ada dilema. Kerjakan.',
          'Ada pula keadaan ketika kode terburuk layak disentuh walaupun sepi: ia menyimpan celah keamanan, ia akan segera dipakai lagi, atau satu-satunya orang yang memahaminya akan pindah. Pada kasus terakhir, mungkin cukup duduk bersamanya satu sore dan menulis catatan. Kodenya boleh tetap jelek asalkan pengetahuannya tidak ikut pergi.',
          'Dan kalau kamu ingin merapikannya demi belajar, lakukan saja pada salinan di waktu senggang. Katakan apa adanya bahwa itu latihan. Tidak ada yang salah dengan menikmati kode yang rapi, selama jatah tim tidak dipakai untuk itu.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w32-29-cari-jalur-ramai-proyekmu',
    title: 'Satu Perintah Git untuk Menemukan Jalur Ramai Proyekmu',
    excerpt: 'Riwayat Git tahu berkas mana yang paling sering berubah. Jalankan satu perintah, bersihkan hasilnya, lalu pilih satu tempat untuk dirapikan.',
    tags: ['Git', 'Praktik'],
    lead: 'Kamu tidak perlu memasang alat apa pun. Repositorimu sudah menyimpan jejak kaki setiap perubahan, dan dalam satu menit jejak itu bisa diurutkan dari yang paling ramai.',
    sections: [
      { id: 'jalan', title: 'Jalankan perintahnya', body:
        p('Buka terminal di folder proyek. Di Windows, Git Bash bisa dipakai.') +
        pre(`git log --since="6 months ago" --name-only --pretty=format: \\
  | grep . | sort | uniq -c | sort -rn | head -20`) +
        p('Bagian pertama meminta daftar berkas dari setiap commit selama enam bulan. Bagian sesudahnya membuang baris kosong, mengelompokkan nama yang sama, menghitungnya, lalu menampilkan dua puluh teratas. Angka di kiri adalah jumlah commit yang menyentuh berkas itu.',
          'Kalau hasilnya nyaris kosong, kemungkinan salinan repositorimu hanya memuat riwayat terakhir. Ambil riwayat lengkapnya dengan ' + c('git fetch --unshallow') + ', lalu ulangi.') },
      { id: 'baca', title: 'Baca hasil mentahnya', body:
        p('Inilah hasil contoh dari aplikasi katalog toko alat pertukangan:') +
        pre(`64 package-lock.json
41 src/produk/susun-produk.ts
33 src/i18n/id.json
29 src/halaman/Detail.tsx
27 src/produk/harga.ts
11 src/laporan/bulanan.ts`) +
        p('Jangan langsung mengambil baris teratas. Daftar ini mencatat keramaian, dan sebagian keramaian tidak berarti apa-apa.') },
      { id: 'coret', title: 'Coret yang ramai karena tugasnya', body:
        table(['Berkas', 'Kenapa sering berubah', 'Tindakan'],
          ['package-lock.json', 'Dibuat otomatis oleh alat', 'Coret'],
          ['id.json', 'Tempat semua tulisan, memang begitu', 'Coret'],
          ['susun-produk.ts', 'Hampir setiap fitur lewat sini', 'Periksa'],
          ['Detail.tsx', 'Halaman utama yang terus berkembang', 'Periksa'],
          ['harga.ts', 'Aturan diskon sering berganti', 'Periksa']) +
        p('Berkas terjemahan sering berubah dan hampir tidak pernah menyusahkan. Itu tanda rancangan yang sehat: setiap perubahan punya satu tempat. Yang kamu cari adalah berkas yang ramai sekaligus membuat orang mengeluh.') },
      { id: 'keluh', title: 'Tambahkan pendapat orang', body:
        p('Kirim daftar pendek yang tersisa kepada dua atau tiga rekan, dan minta satu kata untuk masing-masing. Tahan pendapatmu sendiri supaya tidak menular.') +
        anatomy('Pesan ke rekan', 'Tiga bagian, bisa dijawab sambil menunggu kopi.',
          ['Ini tiga berkas yang paling sering kita ubah sejak enam bulan lalu.', 'Menyebut dari mana daftarnya, jadi tidak terasa sebagai tuduhan.'],
          ['Kalau harus membukanya sore ini, reaksimu apa? Santai, malas, atau takut?', 'Pilihan yang sempit membuat orang cepat menjawab.'],
          ['Satu alasan saja sudah cukup.', 'Alasannya sering lebih berguna daripada nilainya.']) +
        p(`Untuk toko pertukangan ini, ${c('Detail.tsx')} mendapat “santai”. ${c('harga.ts')} mendapat satu “malas”. ${c('susun-produk.ts')} mendapat dua “takut”, dengan alasan yang sama: katalog, pencarian, dan label rak bergantung padanya dengan cara yang tidak tertulis. Pilihannya sudah jelas.`) },
      { id: 'lihat', title: 'Lihat apa yang ikut berubah bersamanya', body:
        p('Satu perintah lagi membantu menentukan bentuk perbaikannya. Lihat lima perubahan terakhir pada berkas itu, lengkap dengan berkas lain di commit yang sama:') +
        pre(`git log -5 --stat --full-diff -- src/produk/susun-produk.ts`) +
        p(`Tanpa ${c('--full-diff')}, Git hanya menampilkan berkas yang kamu sebut. Kalau nama yang sama terus muncul berdampingan, misalnya label rak dan pencarian, keduanya menyimpan pengetahuan yang serupa. Menyatukan pengetahuan itu adalah sasaran perbaikanmu.`) },
      { id: 'beda', title: 'Sesuaikan jendela waktunya', body:
        p('Enam bulan adalah titik awal yang masuk akal, dan kamu boleh mengubahnya. Proyek yang baru saja berganti arah lebih cocok dengan dua bulan, karena riwayat yang lebih lama menceritakan aplikasi yang sudah tidak ada. Proyek yang jarang disentuh mungkin butuh setahun supaya polanya terlihat.',
          `Jalankan dua kali dengan jendela berbeda dan bandingkan. Berkas yang ada di kedua daftar adalah jalur ramai yang menetap. Berkas yang hanya muncul di jendela pendek mungkin sekadar bagian dari satu fitur besar yang baru selesai, dan akan sepi dengan sendirinya. Kalau proyekmu memuat banyak aplikasi, batasi pencariannya dengan menambahkan ${c('-- src/produk')} setelah ${c('--pretty=format:')}.`) },
      { id: 'batas', title: 'Yang tidak diketahui perintah ini', body:
        ul('Berkas yang pernah berganti nama dihitung sebagai dua berkas berbeda.',
          'Tim yang membuat commit kecil terlihat lebih ramai daripada tim yang menggabungkannya. Jangan membandingkan antar proyek.',
          'Commit merge biasanya tidak menampilkan berkas, jadi hitungannya bukan jumlah tiket.',
          'Bagian yang dihindari orang tidak muncul sama sekali.') +
        p('Butir terakhir hanya bisa ditambal dengan bertanya: “Bagian mana yang terakhir kali kamu hindari?” Tambahkan jawabannya ke daftar dengan tanda berbeda.',
          'Anggap hasil akhirnya sebagai daftar tempat yang perlu didatangi. Jangan pernah memakainya untuk menilai orang, sebab orang yang paling banyak menyentuh berkas sulit biasanya adalah yang paling rajin menolong.') },
      { id: 'periksa', title: 'Selesai dalam setengah jam', body:
        checks('Sebelum mulai merapikan',
          'Berkas otomatis dan berkas terjemahan sudah dicoret.',
          'Setidaknya dua rekan memberi pendapat tanpa melihat pendapatku.',
          'Satu berkas dipilih, lengkap dengan alasannya dalam satu kalimat.',
          'Aku tahu berkas apa yang biasanya ikut berubah bersamanya.',
          'Ada satu tiket yang menunggu dan akan membuktikan hasilnya.') +
        p('Butir terakhir menentukan apakah pekerjaan ini akan terasa. Kalau tiketnya ada, rapikan bagian yang dilewatinya saja, lalu kerjakan tiket itu dan catat waktunya. Simpan juga keluaran perintahnya di tiket, supaya enam bulan lagi kamu bisa membandingkan apakah jalurnya sudah berpindah.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w32-30-kode-jelek-yang-dibiarkan',
    title: 'Kode Jelek Mana yang Sengaja Kamu Biarkan?',
    excerpt: 'Ada kode berantakan yang dibiarkan dengan alasan kuat, dan ada yang dibiarkan karena takut. Pertanyaan ini membantu membedakan keduanya.',
    tags: ['Refleksi', 'Utang teknis'],
    lead: 'Kamu tahu berkasnya. Kamu tahu apa yang salah di dalamnya. Dan setiap kali melihat namanya, kamu menggulir terus. Keputusan itu punya alasan, hanya saja mungkin belum pernah kamu ucapkan.',
    sections: [
      { id: 'sebut', title: 'Sebut satu nama', body:
        p('Pilih satu berkas atau modul yang kamu tahu berantakan dan sengaja tidak kamu sentuh. Tulis namanya, lalu lengkapi kalimat ini tanpa berpikir terlalu lama: “Aku membiarkannya karena …”.',
          'Jawaban pertama itu penting, jadi jangan diperbaiki. Nanti kita lihat apakah ia masih bertahan setelah beberapa pertanyaan.') },
      { id: 'alasan', title: 'Alasanmu termasuk yang mana?', body:
        ul(`${b('“Jarang dipakai.”')} Alasan yang bagus, asalkan benar. Periksa kapan terakhir berubah dan kapan terakhir dijalankan. Jarang berubah dan jarang dijalankan adalah dua hal berbeda.`,
          `${b('“Sebentar lagi diganti.”')} Tanyakan tanggalnya. Kalau rencana penggantiannya sudah berumur dua tahun, kamu sedang menunggu sesuatu yang tidak sedang menuju ke mari.`,
          `${b('“Terakhir kali disentuh, ada yang rusak.”')} Ini rasa takut, dan rasa takut membawa informasi. Artinya kode itu menyimpan aturan yang tidak diketahui.`,
          `${b('“Tidak ada yang mengizinkan.”')} Pernahkah kamu benar-benar meminta, dengan ukuran dan manfaat yang jelas?`,
          `${b('“Tidak tahu, sudah dari dulu begitu.”')} Berarti belum ada keputusan. Yang ada hanya kebiasaan.`) },
      { id: 'uji', title: 'Uji alasan itu dengan tiga kejadian', body:
        p('Bayangkan berkas yang kamu pilih, lalu jawab untuk masing-masing. Contoh isiannya memakai modul cetak sertifikat di sebuah sanggar tari.') +
        table(['Seandainya…', 'Jawaban untuk sanggar tari', 'Artinya'],
          ['Besok ada permintaan kecil di sana', 'Aku akan menawar supaya dibatalkan', 'Tidak benar-benar netral'],
          ['Besok ia berhenti bekerja', 'Dua orang tahu cara membuat manual', 'Risikonya masih tertahan'],
          ['Orang baru membukanya', 'Ia akan bertanya kepadaku', 'Catatannya belum ada']) +
        p('Baris pertama paling jujur. Kalau kamu akan menawar supaya permintaan itu batal, kode tersebut sudah ikut menentukan apa yang boleh diinginkan sanggar. Ia terlihat sepi hanya karena setiap orang yang mendekat kamu belokkan.') },
      { id: 'beda', title: 'Dibiarkan atau dihindari?', body:
        vs('Dari luar tampak sama', 'Dihindari', 'Dibiarkan',
          ['Alasannya berganti setiap ditanya', 'Alasannya satu kalimat dan tertulis'],
          ['Hanya satu orang yang tahu', 'Seluruh tim tahu'],
          ['Tidak pernah ditinjau', 'Punya tanda kapan dilihat lagi'],
          ['Permintaan di sana ditolak halus', 'Permintaan di sana dihitung seperti biasa']) +
        p('Hitung berapa baris yang cocok di setiap sisi. Kebanyakan orang menemukan campuran, dan itu wajar. Baris yang jatuh di sisi kiri adalah pekerjaan kecil yang bisa kamu selesaikan tanpa menyentuh kodenya sama sekali.') },
      { id: 'hitung', title: 'Berapa biaya diamnya?', body:
        p('Ambil tiga bulan terakhir dan ingat setiap kali modul itu ikut campur dalam pekerjaanmu. Jangan hanya menghitung saat kamu mengubahnya. Hitung juga saat kamu memutar jalan, menjelaskannya kepada seseorang, atau mengerjakan sesuatu dengan tangan karena kodenya tidak bisa diandalkan.') +
        ul(`${b('Hampir tidak pernah.')} Keputusan membiarkan itu terbukti baik. Tinggal ditulis supaya tidak diperdebatkan lagi.`,
          `${b('Beberapa kali, selalu dengan cara yang sama.')} Mungkin hanya satu bagian kecil yang mengganggu. Kamu bisa memperbaiki bagian itu dan membiarkan sisanya.`,
          `${b('Hampir setiap pekan.')} Kata “dibiarkan” sudah tidak cocok. Kamu membayarnya terus, hanya saja tidak pernah melihat totalnya.`) +
        p('Jawaban kedua paling sering mengejutkan. Untuk sanggar tari, yang menyusahkan ternyata cuma penulisan tanggal di sertifikat. Dua jam pekerjaan, dan modul yang selebihnya jelek itu bisa kembali tidur dengan tenang.',
          'Kalau kamu tidak ingat sama sekali, tandai saja setiap kejadian selama dua pekan ke depan. Satu coretan di kertas setiap kali modul itu mengganggu sudah cukup untuk mengganti dugaan dengan hitungan.') },
      { id: 'lega', title: 'Berapa banyak perhatian yang ia ambil?', body:
        p('Kode yang dibiarkan tanpa keputusan terus mengetuk. Ia muncul di hasil pencarian, di obrolan makan siang, dan di kepalamu saat mencoba tidur. Ingat bulan terakhir: berapa kali kamu mengeluhkannya? Berapa kali kamu berniat memperbaikinya di akhir pekan?',
          'Kalau sering, coba pilih salah satu dari dua hal. Jadwalkan perbaikannya dengan ukuran yang jelas, atau tuliskan bahwa ia dibiarkan. Yang melelahkan adalah berdiri di antara keduanya.',
          'Menulis keputusan membiarkan juga melindungi rekan yang rajin. Tanpa catatan, seseorang yang baik hati bisa menghabiskan akhir pekannya merapikan modul yang akan dihapus bulan depan.') },
      { id: 'langkah', title: 'Tinggalkan satu catatan', body:
        p('Buka berkas yang kamu pilih dan tambahkan catatan ini di baris teratas:') +
        quote('Sengaja dibiarkan sejak [tanggal]. Alasan: [satu kalimat]. Yang perlu diwaspadai: [aturan atau jebakan]. Lihat lagi kalau [kejadian yang mengubah keputusan].') +
        p('Bagian terakhir membuat keputusanmu punya umur. “Kalau sanggar membuka cabang” atau “kalau disentuh dua kali dalam sebulan” jauh lebih berguna daripada “nanti”.',
          'Kalau kamu tidak bisa mengisi bagian alasan, simpan catatannya dalam bentuk pertanyaan dan bawa ke satu rekan. Mungkin ia punya alasannya. Mungkin juga kalian berdua baru sadar bahwa tidak ada alasan lagi, dan berkas itu sudah boleh diperbaiki, atau dihapus.') },
    ],
  },
];
