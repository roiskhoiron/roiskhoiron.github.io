import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, anatomy, receipt, range, dots, hub, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w30-19-menghitung-yang-akan-hilang',
    title: 'Menghitung yang Akan Hilang Sebelum Menyebut Berapa Lama',
    excerpt: 'Daftar aturan mengubah “kodenya kusut” menjadi angka yang bisa dibicarakan. Cara menyusunnya, menandainya, dan membaca hasilnya bersama pemilik usaha.',
    tags: ['Kode lama', 'Estimasi'],
    lead: 'Orang yang pindah rumah menghitung lemarinya dulu sebelum memesan truk. Kode lama layak diperlakukan sama, sebab isinya tidak akan ikut pindah hanya karena kamu berniat baik.',
    sections: [
      { id: 'lembar', title: 'Selembar kerja di akhir pekan', body:
        p('Kamu merawat aplikasi travel antarkota: jadwal mobil, kursi, tarif, titipan paket. Keinginan menulis ulang sudah kamu ucapkan di rapat, dan prototipenya terlihat menjanjikan. Sebelum melangkah lebih jauh, kamu menyediakan satu akhir pekan untuk pekerjaan yang membosankan: membaca kode lama dari atas ke bawah.',
          'Aturannya sederhana. Setiap percabangan yang menyangkut uang, kursi, atau perlakuan terhadap orang mendapat satu baris. Percabangan yang hanya mengurus tampilan dilewati. Kamu tidak menilai mutu kodenya, tidak memperbaiki apa pun, dan tidak membuka halaman lain di peramban.',
          'Menjelang malam kedua, lembar itu berisi lima puluh dua baris. Angkanya contoh. Yang nyata adalah perasaan ketika melihat gulungannya belum habis.') },
      { id: 'tanda', title: 'Empat tanda untuk setiap baris', body:
        p('Daftar tanpa tanda hanya menakutkan. Tandai setiap baris menurut apa yang diketahui timmu tentangnya, lalu jumlahkan.') +
        table(['Tanda', 'Contoh di travel', 'Jumlah contoh'],
          ['Tim sudah paham', 'Anak di bawah tiga tahun tanpa kursi', '17'],
          ['Jelas setelah bertanya', 'Kursi depan tidak dijual untuk rute malam', '20'],
          ['Sudah mati', 'Potongan pembukaan cabang', '6'],
          ['Tidak ada yang tahu', 'Tarif khusus untuk satu titik jemput', '9']) +
        p('Baris kedua baru terisi setelah kamu menelepon petugas pemesanan dan seorang sopir senior. Dua puluh aturan ternyata hidup di kepala dua orang itu, dan kode adalah satu-satunya salinannya.',
          'Baris terakhir adalah bagian yang paling jujur. Sembilan aturan berjalan setiap hari dan tidak seorang pun bisa menjelaskannya. Kalau kamu mulai dari nol hari ini, kesembilannya lenyap tanpa ada yang menyadari sampai seorang penumpang mengeluh.') },
      { id: 'banding', title: 'Lalu lihat prototipemu', body:
        p('Sekarang ambil prototipe yang terasa hampir jadi dan cocokkan dengan lembar itu. Berapa dari lima puluh dua aturan yang sudah termuat? Pada contoh ini, lima.') +
        range('Aturan yang sudah termuat', 'Angka contoh. Batang pendek itu yang kemarin terasa hampir selesai.', 'aturan', 52,
          { name: 'Aplikasi lama', from: 0, to: 52, note: 'termasuk enam yang mati' },
          { name: 'Prototipe', from: 0, to: 5, note: 'jalan utama saja' }) +
        p('Prototipenya tidak menjadi jelek setelah dihitung. Kode di dalamnya tetap rapi. Hanya sekarang kamu punya alat ukur, dan alat ukur itu menunjukkan bahwa kerapian tadi datang bersama kekosongan.') },
      { id: 'ulang', title: 'Menyusun taksiran kedua', body:
        p('Dengan daftar di tangan, taksiran berubah dari perasaan menjadi perkalian kasar. Pilih tiga aturan dengan tingkat kesulitan berbeda, kerjakan sungguhan di prototipe, dan catat harinya. Hasilnya dipakai untuk memperkirakan sisanya.',
          'Tambahkan hal yang tidak ada di daftar: pemindahan data penumpang, perawatan versi lama selama masa pembangunan, dan setiap permintaan baru yang harus dikerjakan dua kali. Lihat pula kalender. Kalau masa pembangunan melewati libur panjang, masa tersibuk travel jatuh tepat ketika timmu terbelah.',
          'Angka barunya sering beberapa kali lipat dari angka pertama. Tidak enak dibaca, namun ini angka pertama yang bisa kamu pertahankan di depan siapa pun.') },
      { id: 'bawa', title: 'Membawa hasilnya ke rapat', body:
        p('Pemilik travel tidak perlu membaca lima puluh dua baris. Ia perlu mendengar tiga hal: apa yang ditemukan, apa risikonya, dan apa usulmu sekarang.') +
        quote('“Masalahnya masih ada, tarif memang dihitung di beberapa tempat. Tapi saya menemukan 52 aturan di aplikasi lama, dan 9 di antaranya belum ada yang bisa menjelaskan. Saya usul kita bereskan bagian tarif dulu, sambil mencari tahu yang sembilan itu.”') +
        p('Kalimat pertama penting. Tanpa itu, pemilik bisa menyimpulkan bahwa keluhanmu dulu hanya emosi. Dengan angka sembilan, risiko yang tadinya abstrak menjadi hal yang bisa ditanyakan perkembangannya pekan demi pekan.') },
      { id: 'batas', title: 'Yang tidak bisa dihitung lembar ini', body:
        p('Satu baris tidak sama beratnya dengan baris lain. Aturan soal kursi bayi bisa selesai dalam satu jam, sedangkan aturan titipan paket mungkin menyentuh semua layar. Jadi jangan mengubah lembar ini menjadi persentase yang rapi.',
          'Lembar ini juga tidak menangkap perilaku yang bukan percabangan, misalnya urutan cetak yang sudah dihafal sopir atau kecepatan halaman pada pukul lima pagi. Catat di bawah tabel sebagai kalimat biasa.',
          'Meski begitu, lembar ini tetap terpakai apa pun keputusanmu. Kalau jadi menulis ulang, ia menjadi daftar periksa. Kalau memilih mengganti sebagian, ia menunjukkan aturan mana yang ikut ke bagian itu. Kalau tidak melakukan apa-apa pun, timmu sekarang tahu isi rumahnya sendiri.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w30-20-lembar-hitungan-sebelum-rapat',
    title: 'Besok Kamu Harus Menjelaskan Lembar Hitungan Itu di Rapat',
    excerpt: 'Dulu kamu yakin, sekarang angkanya berkata lain. Apa yang disiapkan malam ini supaya pintu rapat besok tidak terasa seperti ruang sidang.',
    tags: ['Komunikasi', 'Estimasi'],
    lead: 'Berkasnya terbuka di layar, barisnya panjang, dan prototipe yang kamu banggakan pekan lalu hanya mencentang empat di antaranya. Rapatnya pukul sembilan pagi.',
    sections: [
      { id: 'malam', title: 'Malam sebelum rapat', body:
        p('Sekolah tempat kamu membantu aplikasi pembayaran bulanan sedang menunggu kabar. Pekan lalu kamu berkata versi barunya sudah jauh. Malam ini kamu selesai mendaftar aturan di versi lama: keringanan untuk kakak beradik, cicilan uang pangkal, beasiswa yang berhenti di tengah semester, denda yang dihapus saat bencana.',
          'Prototipemu mengenal pembayaran biasa. Hampir semua yang lain kosong. Ada dorongan kuat untuk menutup lembar itu dan datang besok dengan demo yang mulus.',
          'Tahan dulu. Dorongan itu wajar, dan ia juga yang membuat banyak proyek baru ketahuan isinya setelah terlambat.') },
      { id: 'terjadi', title: 'Apa yang sebenarnya kamu takutkan', body:
        p('Kalau diurai, yang menakutkan jarang angkanya. Kamu khawatir dianggap asal bicara pekan lalu. Kamu khawatir rekan yang mendukungmu merasa ditinggalkan. Kamu khawatir usul berikutnya tidak akan didengar.',
          'Bandingkan dengan apa yang dikhawatirkan kepala tata usaha: tagihan keliru yang sampai ke orang tua murid. Dari kursinya, lembar hitunganmu adalah kabar yang melindungi. Ia tahu ada bahaya sebelum bahaya itu punya nama anak.') +
        vs('Lembar yang sama dari dua kursi', 'Dari kursimu', 'Dari kursi tata usaha',
          ['Bukti aku salah', 'Bukti ada yang memeriksa'],
          ['Prototipenya kosong', 'Untung belum dipakai'],
          ['Daftarnya memalukan', 'Akhirnya ada daftarnya']) },
      { id: 'tanda', title: 'Tanda kamu sedang bersiap untuk bersembunyi', body:
        p('Orang jarang berniat menutupi temuan. Yang lebih sering terjadi adalah temuan itu diperhalus sampai tidak terdengar lagi. Waspadai hal berikut saat menyusun bahan:') +
        ul('Angka terpenting diletakkan di halaman terakhir.',
          'Kamu menulis “beberapa penyesuaian” untuk puluhan aturan yang belum ada.',
          'Kamu berlatih menjawab pertanyaan sambil berharap pertanyaannya tidak muncul.',
          'Rekanmu belum tahu isi lembar itu, dan kamu menunda memberitahunya.') +
        p('Tanda keempat perlu dibereskan malam ini juga. Rekan yang mengetahui perubahan pendapatmu di depan umum akan merasa dijebak, walaupun ia nanti setuju dengan isinya.') },
      { id: 'sepuluh', title: 'Sepuluh menit persiapan yang paling berguna', body:
        story('Bahan rapat dalam sepuluh menit', 'Menitnya contoh. Lembarnya tidak perlu dipercantik.',
          { at: 'Menit 0–2', title: 'Tulis satu kalimat pembuka', text: '“Saya menarik perkiraan pekan lalu, dan ini alasannya.”', tag: 'paling penting' },
          { at: 'Menit 2–5', title: 'Pilih tiga baris', text: 'Ambil aturan yang akibatnya langsung dipahami orang sekolah.' },
          { at: 'Menit 5–7', title: 'Kabari rekanmu', text: 'Kirim lembarnya dan kalimat pembuka tadi.' },
          { at: 'Menit 7–9', title: 'Siapkan satu usul', text: 'Langkah kecil yang bisa dimulai pekan itu juga.', mood: 'up' },
          { at: 'Menit 10', title: 'Tutup laptop', text: 'Menambah halaman tidak akan membuatnya lebih jujur.', mood: 'up' }) +
        p('Untuk tiga baris, hindari istilah kode. “Keringanan kakak beradik belum ada di versi baru, jadi keluarga dengan dua anak akan ditagih penuh” langsung terbayang oleh semua orang di ruangan.') },
      { id: 'pagi', title: 'Pukul sembilan', body:
        chat('Pembukaan yang tidak berputar-putar', 'Contoh percakapan. Kabar buruknya keluar di kalimat pertama.',
          { who: 'Tata usaha', text: 'Jadi, bagaimana versi barunya?' },
          { who: 'Kamu', text: 'Perkiraan saya pekan lalu saya tarik. Ada 40-an aturan di versi lama, yang baru memuat empat.', me: true },
          { who: 'Tata usaha', text: 'Contohnya apa?' },
          { who: 'Kamu', text: 'Keringanan kakak beradik. Kalau pindah sekarang, mereka ditagih penuh.', me: true }) +
        p('Setelah contoh itu, jeda sebentar. Biarkan orang mengolahnya. Pertanyaan berikutnya hampir selalu “jadi sebaiknya bagaimana?”, dan di situlah usul kecilmu masuk.',
          'Kalau ada yang menyindir perkiraan lamamu, akui sekali dengan pendek, lalu kembali ke lembar. Meminta maaf berulang kali memindahkan pembicaraan dari tagihan murid ke perasaanmu.') },
      { id: 'lebih', title: 'Kalau temuannya kecil saja', body:
        p('Tidak setiap hitungan berakhir dengan pembatalan. Kadang daftarnya hanya belasan baris, semuanya sudah dipahami, dan prototipe memuat separuhnya. Sampaikan juga dengan cara yang sama. Rencanamu kini lebih kuat, karena sudah pernah dicoba dirobohkan oleh pembuatnya sendiri.',
          'Apa pun hasilnya, tinggalkan lembar itu di tempat yang bisa dibuka semua orang setelah rapat bubar. Kalau hanya tersimpan di laptopmu, tiga bulan lagi seseorang akan mengulang akhir pekanmu dari awal.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w30-21-menarik-usul-sendiri',
    title: 'Menarik Usul Sendiri Itu Bagian dari Pekerjaan Teknis',
    excerpt: 'Usul yang ditarik setelah diperiksa menandakan pemeriksaannya sungguhan. Tiga unsur supaya koreksi terdengar jelas dan tetap membawa jalan keluar.',
    tags: ['Pengambilan keputusan', 'Komunikasi'],
    lead: 'Dokter yang mengganti diagnosis setelah melihat hasil laboratorium tidak kehilangan gelarnya. Anehnya, di rapat teknis kita sering merasa harus mempertahankan kalimat dari Senin lalu.',
    sections: [
      { id: 'prinsip', title: 'Usul adalah dugaan yang diberi suara', body:
        p('Saat kamu mengusulkan sesuatu di rapat, pengetahuanmu baru sebatas hari itu. Setelah usul diterima, kamu mendapat waktu untuk memeriksa. Kalau hasil pemeriksaan tidak pernah bisa mengubah usul, pemeriksaannya hanya upacara.',
          'Maka prinsipnya: ' + b('usul baru benar-benar diperiksa kalau hasil pemeriksaannya boleh membatalkannya') + '. Tandanya bisa dilihat di tim. Kalau dalam setahun timmu tidak pernah menarik satu usul pun, ada kemungkinan semua usulnya tepat, dan ada kemungkinan yang lebih besar bahwa tidak ada yang berani mengatakannya.') },
      { id: 'malu', title: 'Kenapa terasa memalukan', body:
        p('Kita cenderung melekat pada hal yang sudah diucapkan di depan orang. Semakin yakin nadanya, semakin mahal rasanya untuk berbalik. Ditambah lagi, orang lain sudah ikut bergerak. Ada yang mengangguk, ada yang mulai menyusun jadwal.',
          'Tenaga yang sudah keluar ikut menahan. Seminggu begadang membuat prototipe terasa sia-sia kalau usulnya dibatalkan. Padahal tenaga itu tidak akan kembali, dilanjutkan atau tidak. Yang masih bisa kamu pilih hanya ke mana tenaga berikutnya pergi. Prototipenya pun tidak sia-sia, karena dari sanalah kamu tahu apa yang kurang.') +
        dots('Kerugian menurut waktu penarikan', 'Perbandingan kasar tentang besarnya kerusakan, tanpa pengukuran.',
          ['Seminggu setelah usul', 1, 'Beberapa orang mengubah catatan.'],
          ['Setelah jadwal disusun', 3, 'Tim lain ikut menyesuaikan.'],
          ['Di tengah pengerjaan', 4, 'Dua versi sama-sama setengah jadi.'],
          ['Tidak pernah ditarik', 5, 'Semua tahu, tidak ada yang bicara.']) },
      { id: 'unsur', title: 'Tiga unsur penarikan yang baik', body:
        p('Kata “batal” saja membuat orang bingung. Mereka tidak tahu apakah masalahnya sudah hilang atau kamu yang menyerah. Susunan berikut menjawab keduanya.') +
        anatomy('Penarikan dalam tiga kalimat', 'Contoh untuk aplikasi pemesanan lapangan olahraga.',
          ['Usul menulis ulang saya tarik, karena ada 38 aturan yang belum termuat.', 'Keputusan dan temuannya, disebut bersamaan.'],
          ['Masalah jadwal bentrok tetap ada dan tetap harus diselesaikan.', 'Masalah awal diakui, supaya tidak ikut terkubur.'],
          ['Saya usul mulai dari pemeriksaan bentrok saja, dua pekan.', 'Langkah pengganti yang lebih kecil dan punya ukuran.']) +
        p('Unsur kedua paling sering hilang. Tanpa itu, pengelola lapangan mengira keluhan mereka hanya dijadikan alasan untuk proyek baru yang menyenangkan, dan usulmu berikutnya akan ditanggapi dengan senyum.') },
      { id: 'lain', title: 'Contoh dari meja arsitek', body:
        p('Seorang arsitek mengusulkan membongkar dinding tengah agar rumah lebih lapang. Pemilik menyukainya. Setelah melihat gambar struktur, sang arsitek menemukan bahwa dinding itu ikut menahan lantai atas. Ia kembali dan berkata usulnya tidak aman, ruangannya memang sempit, dan bukaan selebar pintu ganda masih bisa dibuat dengan balok penguat.',
          'Pemilik rumah mungkin kecewa sebentar. Setelah itu ia akan lebih percaya pada saran arsitek tersebut mengenai atap, karena ia sudah melihat bagaimana orang ini memperlakukan kabar yang tidak enak. Kepercayaan semacam itu sulit didapat dari usul yang selalu mulus.') },
      { id: 'retak', title: 'Kapan jangan buru-buru menarik', body:
        ul(b('Yang berubah hanya keberanianmu.') + ' Satu orang mengernyit di rapat belum termasuk temuan. Tanyakan apa yang ia lihat.',
          b('Temuannya mengubah ukuran, tetapi arahnya tetap.') + ' Cukup koreksi lamanya atau batasnya. Usulnya boleh berdiri.',
          b('Kamu menariknya setiap pekan.') + ' Kalau usulmu bolak-balik berubah, masalahnya ada di tahap sebelum bicara. Periksa lebih dulu, usulkan kemudian.') +
        p('Pembedanya ada pada bukti. Penarikan yang sehat menyebut hal baru yang diketahui sejak usul itu dibuat. Kalau kamu tidak bisa menyebutkannya, tunggu dulu.') },
      { id: 'pakai', title: 'Siapkan pintu keluarnya sejak awal', body:
        p('Menarik usul jauh lebih ringan kalau kemungkinannya sudah disebut di awal. Saat mengusulkan, tambahkan satu kalimat: “Saya akan memeriksa sampai [hari]. Kalau ternyata aturannya lebih dari yang kita kenal, usul ini saya tarik.”',
          'Kalimat itu mengubah penarikan menjadi salah satu hasil yang sudah diperkirakan. Orang yang mendengarnya pun ikut tahu apa yang harus ditanyakan pada hari itu.',
          'Kalau rekanmu yang menarik usulnya, bantu ia. Tanyakan apa yang ditemukan, ucapkan terima kasih, lalu langsung bahas langkah penggantinya. Cara tim menyambut satu penarikan menentukan apakah penarikan berikutnya akan diucapkan atau dipendam.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w30-22-biayanya-cuma-menulis-kode',
    title: 'Mitos: Biaya Menulis Ulang Hanya Waktu Menulis Kode Baru',
    excerpt: 'Kode baru cuma satu dari beberapa tagihan. Kenali perawatan ganda, pemindahan data, pelatihan, dan aturan terlupa sebelum menyebut angka.',
    tags: ['Estimasi', 'Kode lama'],
    lead: 'Harga tiket pesawat tampak murah sampai bagasi, kursi, dan taksi bandara ikut dihitung. Taksiran menulis ulang biasanya berhenti di harga tiket.',
    sections: [
      { id: 'terasa', title: 'Kenapa hanya kode yang terlihat', body:
        p('Orang yang ditanya soal biaya biasanya programmer, dan programmer membayangkan pekerjaannya sendiri. Berapa layar, berapa tabel, berapa hari per layar. Semua itu terjadi di mejanya, jadi mudah dihitung.',
          'Pengeluaran lain terjadi di meja orang lain, atau baru terjadi berbulan-bulan kemudian. Petugas klinik gigi yang harus belajar layar baru tidak ada di rapat. Pekerjaan memindahkan riwayat perawatan pasien belum terasa karena belum ada yang membuka datanya. Yang tidak hadir di ruangan cenderung tidak hadir di angka.') },
      { id: 'struk', title: 'Struk yang lengkap', body:
        p('Mari tulis tagihan untuk aplikasi klinik gigi yang ingin dibuat ulang. Bentuknya kata, supaya kamu bisa menggantinya dengan angka timmu sendiri.') +
        receipt('Menulis ulang aplikasi klinik gigi', 'Rincian contoh. Baris pertama satu-satunya yang biasa disebut di rapat.', 'beberapa kali lipat baris pertama',
          ['Menulis kode baru', 'yang ditaksir'],
          ['Merawat versi lama sementara itu', 'tiap pekan'],
          ['Permintaan yang dikerjakan dua kali', 'tiap kejadian'],
          ['Memindahkan riwayat pasien', 'berulang kali'],
          ['Melatih petugas dan dokter', 'sebelum pindah'],
          ['Membetulkan aturan yang terlupa', 'sesudah pindah']) +
        p('Pemindahan data ditulis “berulang kali” dengan sengaja. Percobaan pertama hampir pasti menemukan nomor telepon di kolom alamat dan dua pasien dengan nama yang sama. Kamu membetulkan skripnya, mencoba lagi, dan menemukan hal berikutnya.') },
      { id: 'ganda', title: 'Tagihan yang paling sering diremehkan', body:
        p('Perawatan ganda layak dibahas sendiri karena bentuknya licik. Ia tidak muncul sebagai satu pekerjaan besar. Ia muncul sebagai gangguan: laporan pajak berubah, dokter baru butuh jadwal khusus, printer kartu diganti.',
          'Setiap gangguan memaksa pilihan. Kerjakan di versi lama saja, dan versi baru tertinggal. Kerjakan di keduanya, dan biayanya dobel. Tolak, dan klinik menunggu berbulan-bulan untuk hal yang mereka butuhkan sekarang.') +
        cycle('Kenapa versi baru sulit menyusul', 'Lingkaran ini berputar selama versi lama masih dipakai. Memutusnya butuh keputusan, tenaga saja tidak cukup.', 'Mengejar',
          ['Klinik meminta perubahan', 'karena pekerjaan harian tidak berhenti.'],
          ['Versi lama ditambah', 'sebab itu yang sedang dipakai.'],
          ['Versi baru tertinggal', 'satu aturan lagi masuk daftar.'],
          ['Tanggal pindah mundur', 'dan versi lama dipakai lebih lama.']) },
      { id: 'biaya', title: 'Kalau tagihannya tidak ditulis', body:
        p('Tagihan yang tidak ditulis tetap datang, hanya saja datangnya sebagai kejutan. Kejutan pertama ditutup dengan lembur. Kejutan kedua ditutup dengan memotong pengujian. Kejutan ketiga biasanya mengubah hubungan: pemilik klinik mulai menanyakan kabar setiap hari, dan setiap jawaban terdengar seperti alasan.',
          'Ada akibat lain yang lebih sunyi. Karena anggaran habis di kode baru, pelatihan dipersingkat menjadi satu pesan di grup. Petugas lalu kembali mencatat di buku tulis, dan aplikasi barumu dinilai gagal walaupun kodenya berjalan baik.') },
      { id: 'ganti', title: 'Taksir dengan enam baris', body:
        p('Kebiasaan penggantinya murah. Setiap kali menaksir penulisan ulang, salin enam baris dari struk tadi dan isi semuanya, walaupun dengan rentang yang lebar. Baris yang tidak bisa kamu isi beri tanda tanya, jangan dikosongkan.') +
        table(['Baris', 'Pertanyaan untuk mengisinya'],
          ['Versi lama', 'Berapa hari per pekan habis untuk merawatnya sekarang?'],
          ['Kerja dua kali', 'Berapa permintaan masuk dalam tiga bulan terakhir?'],
          ['Data', 'Sudah pernah coba memindahkan seratus baris?'],
          ['Pelatihan', 'Siapa saja yang memakainya, dan kapan mereka longgar?'],
          ['Aturan terlupa', 'Berapa aturan yang belum ada penjelasnya?']) +
        p('Pertanyaan kedua dan kelima bisa dijawab dari catatan yang sudah ada. Tanda tanya di tabel ini lebih berguna daripada angka yang dikarang, sebab ia memberi tahu pemilik klinik bagian mana yang masih perlu diperiksa sebelum ia setuju.') },
      { id: 'benar', title: 'Kapan mitos ini hampir benar', body:
        p('Ada penulisan ulang yang biayanya memang hampir seluruhnya kode. Skrip tanpa data tersimpan, halaman yang belum punya pemakai, atau modul hitungan yang masukan dan keluarannya jelas. Tidak ada yang perlu dilatih, tidak ada data yang harus pindah, dan versi lama bisa dimatikan pada hari yang sama.',
          'Untuk pekerjaan seperti itu, mengisi enam baris hanya butuh beberapa menit karena kebanyakan jawabannya “tidak ada”. Tulis saja begitu. Kata “tidak ada” yang ditulis setelah diperiksa berbeda nilainya dengan baris yang dilupakan.',
          'Untuk aplikasi yang dipakai klinik setiap pagi, anggap kode sebagai harga tiket. Lalu tanyakan bagasinya.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w30-23-lembar-inventaris-aturan',
    title: 'Membuat Lembar Inventaris Aturan dari Kode yang Kusut',
    excerpt: 'Lima kolom, empat status, dan satu angka yang dipahami siapa pun di rapat. Dikerjakan pada contoh penginapan dari berkas pertama sampai ringkasan.',
    tags: ['Dokumentasi', 'Kode lama'],
    lead: 'Alatnya lembar kerja biasa. Kekuatannya datang dari satu kolom yang memaksa tim mengaku: aturan ini ada, berjalan setiap hari, dan tidak seorang pun di sini tahu alasannya.',
    sections: [
      { id: 'kolom', title: 'Lima kolom dan alasannya', body:
        p('Buat lembar kerja dengan lima kolom. Jangan menambah kolom dulu, karena lembar yang terlalu lebar akan ditinggalkan di baris kesepuluh.') +
        hub('Isi satu baris inventaris', 'Kolom status dipakai paling akhir, setelah empat lainnya dicoba.', 'Satu aturan', 'satu baris, satu kalimat',
          ['Aturan', 'Apa yang terjadi, dalam bahasa pemakai.'],
          ['Lokasi', 'Berkas dan fungsi, supaya bisa dibuka lagi.'],
          ['Alasan', 'Kejadian atau kebutuhan di baliknya.'],
          ['Siapa yang tahu', 'Peran orangnya, misalnya resepsionis malam.'],
          ['Status', 'Paham, ditanya, mati, atau gelap.']) +
        p('Contohnya penginapan kecil dengan dua puluh kamar. Aplikasinya mengurus pemesanan, tarif, dan pembersihan kamar.') },
      { id: 'mulai', title: 'Langkah 1: mulai dari uang', body:
        p('Buka berkas yang menghitung tarif kamar. Uang adalah tempat mulai yang baik karena kesalahannya cepat merugikan orang. Baca dari atas, dan setiap bertemu percabangan, tulis satu kalimat dalam bahasa resepsionis.',
          'Hindari menyalin kode ke kolom pertama. “' + c('if (hari > 5)') + '” tidak bisa dinilai pemilik penginapan. “Tarif Jumat dan Sabtu lebih mahal” bisa. Kalau kamu tidak sanggup menulis kalimatnya, tulis saja “belum jelas, menyangkut jumlah malam” dan lanjutkan. Jangan berhenti menyelidiki di tengah pendataan, nanti separuh hari habis untuk satu baris.',
          'Setelah tarif, lanjut ke stok kamar, lalu perlakuan khusus untuk orang tertentu.') },
      { id: 'status', title: 'Langkah 2: beri status', body:
        ol(b('Paham.') + ' Tim tahu alasannya tanpa bertanya. Ujiannya: dua orang memberi jawaban yang sama.',
          b('Ditanya.') + ' Baru jelas setelah pemakai menjelaskan. Isi kolom “siapa yang tahu”, karena orang itu sekarang sumbermu.',
          b('Mati.') + ' Sudah tidak dipakai dan ada yang memastikan. Sebut siapa.',
          b('Gelap.') + ' Belum ada yang tahu. Status ini boleh dipakai tanpa malu.') +
        table(['Aturan', 'Siapa yang tahu', 'Status'],
          ['Akhir pekan lebih mahal', 'Tim', 'Paham'],
          ['Kamar 7 tidak dijual saat hujan lebat', 'Petugas kebersihan', 'Ditanya'],
          ['Potongan rombongan arisan', 'Pemilik: sudah berhenti', 'Mati'],
          ['Menginap 9 malam dihitung 8', 'Belum ada', 'Gelap']) +
        p('Aturan kamar 7 menarik. Kodenya hanya berisi nomor kamar dan satu saklar di layar pengaturan. Alasannya, atap di sudut itu pernah bocor, baru didapat dari orang yang mengepel lantainya.') },
      { id: 'gelap', title: 'Langkah 3: kerjakan yang gelap', body:
        p('Jumlah baris gelap adalah ukuran risiko yang tidak butuh penjelasan teknis. “Ada sebelas aturan yang berjalan setiap hari dan belum kami mengerti” langsung dipahami oleh pemilik, akuntan, dan siapa pun yang duduk di rapat.',
          'Untuk memperkecilnya, coba tiga jalan berurutan. Telusuri riwayat perubahan untuk menemukan tanggalnya. Tunjukkan satu contoh nyata kepada pemakai, misalnya nota tamu yang menginap sembilan malam. Kalau masih gelap, pasang pencatat yang memberi tahu kapan cabang itu dilewati.',
          'Bisa jadi aturan sembilan malam ternyata kesalahan hitung yang sudah lama menguntungkan tamu. Keputusan untuk membetulkannya milik pemilik penginapan, dan lembarmu menyediakan bahannya.') },
      { id: 'ringkas', title: 'Langkah 4: ringkas menjadi satu kalimat', body:
        quote('“Kami menemukan [jumlah] aturan. [Jumlah] sudah dipahami, [jumlah] sudah mati, dan [jumlah] masih gelap. Yang gelap paling banyak ada di bagian [nama bagian].”') +
        p('Kalimat ini cukup untuk satu slide. Simpan lembar lengkapnya di dekat kode atau di folder bersama, lalu perbarui saat satu baris gelap menjadi terang. Turunnya angka gelap adalah kabar kemajuan yang bisa kamu laporkan sebelum satu baris kode pun diubah.') },
      { id: 'periksa', title: 'Sebelum menyebutnya selesai', body:
        checks('Inventarismu layak dipakai kalau',
          'Setiap aturan bisa dibaca orang yang tidak menulis kode.',
          'Setiap baris punya lokasi yang bisa dibuka kembali.',
          'Status mati selalu disertai siapa yang memastikan.',
          'Baris gelap dibiarkan terlihat dan dihitung.',
          'Satu pemakai sudah membaca seluruh daftarnya.') +
        p('Hati-hati dengan dua jebakan. Pertama, merapikan kode sambil mendata. Pendataanmu akan melambat, dan perubahan kecil yang belum diuji menyelinap masuk. Kedua, mengejar kelengkapan sempurna. Kalau kamu hanya akan mengganti bagian tarif, data saja aturan tarif. Sisanya menyusul ketika gilirannya tiba.',
          'Untuk satu berkas yang kusut, setengah hari biasanya sudah menghasilkan daftar yang berguna. Mulai dari berkas itu dan lihat apakah lembarnya membantu, sebelum meminta waktu untuk seluruh aplikasi.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w30-24-usul-yang-pernah-kamu-tarik',
    title: 'Usul Teknis Mana yang Pernah Kamu Tarik, atau Ingin Kamu Tarik?',
    excerpt: 'Tinjau satu usul yang berubah setelah datanya terlihat. Kalau belum pernah menarik satu pun, periksa usul mana yang diam-diam sudah kamu ragukan.',
    tags: ['Refleksi', 'Pengambilan keputusan'],
    lead: 'Ada usul yang kamu bela sampai menang, lalu berharap diam-diam ada yang membatalkannya. Mari cari yang seperti itu, dan yang sudah berani kamu tarik.',
    sections: [
      { id: 'pernah', title: 'Kalau kamu pernah menariknya', body:
        p('Ingat satu kejadian. Mungkin kamu mengusulkan mengganti basis data, memecah aplikasi menjadi beberapa layanan, atau membuat ulang panel admin sebuah aplikasi donor darah. Beberapa hari kemudian kamu melihat sesuatu, dan pendapatmu berubah.',
          'Tulis apa yang kamu lihat, sespesifik mungkin. Angka? Satu percakapan? Satu berkas yang ternyata lebih penting dari dugaan? Hal itu menunjukkan jenis bukti yang sanggup mengubah pikiranmu, dan jenis itu layak kamu cari lebih awal pada usul berikutnya.') +
        table(['Yang mengubah pikiranmu', 'Kebiasaan yang bisa dimulai'],
          ['Hitungan yang ternyata besar', 'Hitung contoh kecil sebelum mengusulkan'],
          ['Cerita dari pemakai', 'Bicara dengan satu pemakai sebelum rapat'],
          ['Percobaan yang gagal', 'Coba bagian tersulit di hari pertama'],
          ['Pertanyaan rekan', 'Minta satu orang mengkritik usul lebih dulu']) },
      { id: 'reaksi', title: 'Bagaimana orang menanggapinya?', body:
        p('Sekarang ingat suasananya. Apakah timmu bertanya, diam, bercanda, atau menyalahkan? Reaksi itu sering lebih menentukan perilakumu sesudahnya daripada isi usulnya.') +
        ul(b('Mereka bertanya soal temuannya.') + ' Kamu berada di tempat yang sehat. Perlakukan orang lain dengan cara yang sama.',
          b('Mereka diam.') + ' Diam sulit dibaca. Tanyakan kepada satu orang yang kamu percaya apa yang ia pikirkan waktu itu.',
          b('Mereka mengungkitnya lama sesudah itu.') + ' Wajar kalau kamu jadi lebih hati-hati. Coba perhatikan apakah kehati-hatian itu berubah menjadi keengganan bicara.',
          b('Tidak ada yang sadar.') + ' Mungkin kamu menariknya dengan suara terlalu pelan, dan sebagian orang masih mengira rencana itu berjalan.') },
      { id: 'belum', title: 'Kalau kamu belum pernah', body:
        p('Ini jawaban yang jujur dan lebih umum daripada yang diakui orang. Ada beberapa kemungkinan. Usulmu memang selalu matang. Usulmu jarang ditanya hasilnya. Atau, kamu pernah ragu lalu memutuskan menunggu sampai keadaan membatalkannya sendiri.',
          'Kemungkinan ketiga pantas diperiksa. Pikirkan pekerjaan yang sedang berjalan karena usulmu. Adakah yang tidak lagi kamu percayai sepenuhnya? Kalau seseorang bertanya pagi ini, “Masih yakin?”, apakah kamu akan menjawab dalam satu detik atau tiga detik?') +
        chat('Pertanyaan yang bisa kamu ajukan sendiri', 'Contoh percakapan dengan rekan. Jawaban yang tertunda juga sebuah jawaban.',
          { who: 'Rekan', text: 'Yang pindah basis data itu, masih yakin?' },
          { who: 'Kamu', text: '... Sebenarnya ada yang mengganjal.', me: true },
          { who: 'Rekan', text: 'Apa?' }) },
      { id: 'ganjal', title: 'Beri nama pada ganjalannya', body:
        p('Kalau kamu menemukan satu usul seperti itu, jangan langsung membatalkannya. Keraguan belum tentu bukti. Lengkapi dulu kalimat berikut.') +
        quote('“Waktu mengusulkan [usul], aku menyangka [dugaan]. Sekarang aku melihat [temuan]. Kalau temuan ini benar, akibatnya [akibat].”') +
        p('Bagian kedua sering membuka mata. Banyak usul tidak pernah menyebut dugaannya, sehingga sulit tahu kapan ia berhenti berlaku. Setelah ditulis, kamu bisa memeriksa dugaan itu saja, dan pemeriksaannya biasanya jauh lebih kecil daripada memperdebatkan seluruh rencana.',
          'Kalau kolom temuan tetap kosong, mungkin yang kamu rasakan hanya jenuh. Pekerjaan panjang memang membosankan di tengah, dan rasa bosan pandai menyamar sebagai pertimbangan.') },
      { id: 'taruhan', title: 'Apa yang terjadi kalau kamu diam?', body:
        p('Bayangkan tiga bulan lagi. Usul itu terus berjalan, dan keraguanmu ternyata beralasan. Siapa yang menanggung akibatnya? Pada aplikasi donor darah, bisa jadi petugas yang harus mencari pendonor di dua daftar berbeda pada malam yang genting.',
          'Lalu bayangkan sebaliknya. Kamu menyampaikan keraguan sekarang, dan ternyata kamu salah. Kerugiannya satu percakapan yang canggung dan setengah hari pemeriksaan. Perbandingan ini tidak selalu berat sebelah, tetapi menuliskannya membantu kamu melihat kapan diam itu mahal.') },
      { id: 'langkah', title: 'Langkah yang cukup kecil', body:
        p('Pilih satu usul, yang sudah atau yang belum ditarik. Kalau sudah, ceritakan kepada satu orang yang lebih baru di tim: apa usulnya, apa temuannya, bagaimana kamu menyampaikannya. Cerita semacam itu memberi mereka izin untuk melakukan hal yang sama.',
          'Kalau belum, isi kalimat berisi dugaan dan temuan tadi, lalu tunjukkan kepada satu rekan sebelum dibawa ke rapat. Minta ia mencari kelemahannya. Setelah percakapan itu, kamu akan tahu apakah usulnya perlu ditarik, diperkecil, atau justru dilanjutkan dengan lebih mantap.') },
    ],
  },
];
