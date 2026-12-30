import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, stack, hub, iceberg, screens, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w31-13-jalan-pintas-jadi-fondasi',
    title: 'Ketika Jalan Pintas Berubah Menjadi Fondasi',
    excerpt: 'Satu anggapan kecil bisa menopang stok, laporan, dan nomor nota tanpa ada yang menuliskannya. Begini cara menemukan apa saja yang berdiri di atasnya.',
    tags: ['Utang teknis', 'Arsitektur'],
    lead: '“Ganti saja angkanya.” Saran itu masuk akal, dan kamu pun berharap begitu. Lalu kamu mencobanya di komputer sendiri, dan halaman lain mulai menunjukkan hal yang aneh.',
    sections: [
      { id: 'coba', title: 'Percobaan yang membuka tutupnya', body:
        p('Sebuah klinik hewan akan membuka tempat kedua. Aplikasinya menyimpan ' + c('klinikId = 1') + ' di satu baris, dan baris itu terlihat mudah diganti. Kamu mengubahnya menjadi 2, membuat satu kunjungan percobaan, lalu membuka halaman stok obat.',
          'Vaksin di klinik pertama berkurang. Klinik kedua utuh, seolah tidak pernah ada pasien.',
          'Kamu mencari kesalahan di perubahanmu dan tidak menemukannya. Datanya tersimpan dengan benar. Halaman stoklah yang tidak pernah membaca ' + c('klinikId') + '. Penulisnya menghitung semua kunjungan sebagai satu gudang obat, sebab waktu itu memang hanya ada satu.') +
        p('Di titik ini saran “ganti saja angkanya” masih terasa bisa diselamatkan. Tinggal betulkan halaman stok, lalu selesai. Dugaan itu bertahan sampai kamu membuka halaman berikutnya.') },
      { id: 'bersandar', title: 'Siapa saja yang ikut percaya', body:
        p('Begitu tahu apa yang dicari, kamu menemukan yang lain. Semuanya masuk akal pada hari ditulis, dan tidak satu pun diberi catatan.') +
        stack('Yang berdiri di atas satu anggapan', 'Lapisan paling bawah tidak pernah ditulis sebagai aturan. Semua orang hanya melihatnya begitu.',
          { name: 'Nomor nota', does: 'Berurutan, tanpa tanda klinik', without: 'dua klinik memakai nomor yang sama' },
          { name: 'Jadwal dokter', does: 'Satu dokter, satu daftar jam', without: 'dokter terpesan di dua tempat sekaligus' },
          { name: 'Stok obat', does: 'Semua pemakaian dijumlahkan', without: 'vaksin berkurang di tempat yang salah' },
          { name: 'Anggapan: kliniknya satu', does: 'Menopang semua yang di atas', without: 'setiap lapisan harus diperiksa ulang' }) +
        p('Inilah bagian yang sering mengecoh. Kamu menandai jalan pintasmu dengan TODO, jadi kamu mengira utangnya ada di sana. Padahal rekan yang menulis halaman stok tidak merasa mengambil jalan pintas apa pun. Ia membangun di atas ' + b('kenyataan yang ia lihat') + '. Karena itu tidak ada komentar yang bisa dicari.') +
        p('Coba dengarkan cara mereka bercerita. Penulis halaman stok akan berkata, “Dari dulu kan memang satu.” Ia benar. Kode yang ditulis sesuai kenyataan hari itu tidak terlihat keliru, sampai kenyataannya bertambah.') },
      { id: 'biaya', title: 'Harga yang naik tanpa pemberitahuan', body:
        p('Pada hari pertama, membuat aturan pemilihan klinik mungkin butuh dua hari. Belum ada stok, belum ada laporan, belum ada nota. Tiga tahun kemudian baris itu tetap sama panjangnya, tetapi kamu harus menyentuh semua yang bersandar kepadanya, menguji ulang, dan membetulkan data lama.',
          'Data lama sering terlupa. Ribuan kunjungan yang sudah tercatat perlu diberi tanda klinik pertama. Nota yang sudah dicetak dan dipegang pelanggan tidak bisa diganti nomornya. Kode bisa diubah dalam sehari, sementara data dan kertas menuntut masa peralihan.') },
      { id: 'cari', title: 'Menggambar petanya', body:
        p('Mencari kata ' + c('klinikId') + ' tidak cukup, karena yang bermasalah justru berkas yang ' + b('tidak menyebutnya') + '. Ada tiga jalan yang saling melengkapi:') +
        ol(b('Ikuti datanya.') + ' Lihat tabel yang menyimpan kunjungan, lalu cari semua yang membaca tabel itu: halaman, laporan, ekspor, tugas malam.',
          b('Ikuti orangnya.') + ' Tanya kasir, dokter, dan gudang apa yang mereka buka setiap hari. Ada spreadsheet yang disalin dari aplikasi dan tidak kamu ketahui.',
          b('Coba yang kedua.') + ' Di lingkungan uji, buat klinik kedua dan jalankan satu hari kerja penuh. Catat setiap angka yang janggal.') +
        p('Gambarlah hasilnya di papan: anggapannya di bawah, semua yang bersandar di atasnya. Kotaknya akan terus bertambah selama satu atau dua hari pertama. Selama masih bertambah, kamu belum siap menyebut tanggal.') +
        p('Jalan ketiga paling lambat, dan paling sulit dibohongi. Dua jalan pertama bergantung pada pengetahuan dan ingatan. Percobaan memperlihatkan apa yang benar-benar terjadi, termasuk di bagian yang tidak diingat siapa pun.') },
      { id: 'urut', title: 'Tidak semuanya harus dibereskan', body:
        p('Peta itu juga alat untuk memilih. Stok dan jadwal dokter harus benar sejak hari pertama klinik kedua buka, karena salahnya langsung mengenai hewan yang sakit. Nomor nota bisa dibedakan dengan awalan sederhana. Laporan tahunan mungkin boleh dipisah dengan tangan selama dua bulan, asalkan orang keuangan tahu dan setuju.') +
        table(['Bagian', 'Kalau salah', 'Kapan dibereskan'],
          ['Stok obat', 'Vaksin habis tanpa ketahuan', 'Sebelum buka'],
          ['Jadwal dokter', 'Pasien datang, dokter tidak ada', 'Sebelum buka'],
          ['Nomor nota', 'Dua nota bernomor sama', 'Sebelum buka, pakai awalan'],
          ['Laporan tahunan', 'Harus dipisah manual', 'Dua bulan sesudahnya']) +
        p('Kolom tengah ditulis dengan akibat bagi orang, sehingga pemilik klinik bisa ikut mengurutkan. Ia mungkin tahu hal yang tidak kamu tahu, misalnya bahwa dokter kedua baru mulai bekerja sebulan setelah pembukaan.') },
      { id: 'jawab', title: 'Menjawab pertanyaan “aman, ya?”', body:
        p('Pemilik klinik akan bertanya begitu, biasanya saat papanmu masih penuh tanda tanya. Jawaban yang jujur memisahkan yang sudah diketahui dari yang belum: “Tiga bagian harus kami ubah sebelum buka. Dua lagi masih kuperiksa. Kamis siang aku bisa sebut lamanya.”',
          'Jalan pintas tidak selalu tumbuh menjadi fondasi. Banyak yang tetap berdiri sendirian di ujung kode dan bisa diganti dalam semenit. Kamu baru tahu bedanya setelah bertanya apa yang berdiri di atasnya. Tanyakan itu sebelum menyebut pekerjaannya kecil, selagi pertanyaannya masih murah.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w31-14-stok-berkurang-di-tempat-salah',
    title: 'Saat Stok Berkurang di Toko yang Salah',
    excerpt: 'Kamu mengubah satu angka, lalu halaman lain ikut berperilaku aneh. Ini saatnya berhenti menambal dan mulai menggambar sebelum perubahannya melebar.',
    tags: ['Debugging', 'Utang teknis'],
    lead: 'Perubahannya sudah benar, kamu yakin itu. Namun kue lapis di toko pusat baru saja berkurang satu, padahal pesanan percobaanmu kamu buat untuk toko di dekat stasiun.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Ada perubahan kecil yang seharusnya selesai sebelum makan siang. Kamu sudah mengganti nomor toko, menjalankan satu percobaan, dan mendapat pesan “berhasil”. Karena teliti, kamu membuka satu halaman lagi, dan di sana ada angka yang tidak masuk akal.') +
        screens('Satu pesanan, dua cerita', 'Halaman pertama benar. Halaman kedua membuka masalah yang lebih besar.',
          { name: 'Pesanan', state: 'ok', text: 'Kue lapis, toko Stasiun. Tersimpan.' },
          { name: 'Stok', state: 'error', text: 'Pusat: 11 (tadi 12). Stasiun: 8 (tetap 8).' }) +
        p('Momen ini punya rasa yang khas: campuran kesal dan harapan bahwa itu cuma kebetulan. Kamu tergoda memuat ulang halaman, berharap angkanya membetulkan diri.') },
      { id: 'arti', title: 'Yang sedang diberitahukan angka itu', body:
        p('Halaman stok tidak rusak. Ia melakukan persis apa yang diperintahkan bertahun-tahun lalu, yaitu mengurangi stok satu-satunya toko. Percobaanmu adalah orang pertama yang memberinya kasus lain.',
          'Jadi yang kamu temukan adalah ' + b('anggapan bersama') + ' yang tidak pernah tertulis. Kalau satu halaman memilikinya, kemungkinan besar ada halaman lain yang memilikinya juga, karena semuanya dibuat oleh orang yang melihat toko yang sama.',
          'Inilah sebabnya memperbaiki halaman stok saja belum menjawab apa pun. Kamu akan menemukan yang berikutnya besok, lalu yang berikutnya lagi lusa, dan setiap kali perkiraan waktumu ikut mundur.') +
        p('Berita baiknya, kamu menemukannya dari satu pesanan percobaan. Tanpa itu, kabarnya baru datang dari petugas toko yang mencari kue lapis di etalase kosong, sementara aplikasinya bersikeras masih ada delapan.') },
      { id: 'godaan', title: 'Tiga godaan di menit-menit pertama', body:
        ul(b('Menambal di tempat.') + ' Kamu menambahkan “kalau toko Stasiun, kurangi yang ini”. Angkanya benar sore ini, dan kamu baru menanam jalan pintas baru di atas yang lama.',
          b('Memperbaiki sambil menemukan.') + ' Setiap kejanggalan langsung dibetulkan. Tiga jam kemudian delapan berkas berubah dan kamu lupa mana yang sudah diuji.',
          b('Diam dulu sampai yakin.') + ' Kamu tidak mengabari siapa-siapa karena belum tahu ukurannya. Sementara itu orang lain masih memakai kabar terakhir darimu, yaitu “tinggal ganti angka”.') +
        p('Godaan ketiga paling mudah dimaklumi dan paling mahal. Di luar layarmu, spanduk pembukaan mungkin sedang naik cetak.') +
        p('Kalau kamu telanjur menambal, tidak apa-apa. Simpan perubahannya di cabang terpisah, kembalikan kode ke keadaan semula, dan mulai dari pertanyaan yang lebih besar: berapa halaman lagi yang seperti ini?') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Dari kaget ke peta kecil', 'Pembagian waktunya contoh. Tidak ada kode yang diperbaiki di sini.',
          { at: 'Menit 0–2', title: 'Simpan buktinya', text: 'Catat angka sebelum dan sesudah, lengkap dengan pesanan yang dipakai.' },
          { at: 'Menit 2–4', title: 'Ulangi sekali', text: 'Pesanan kedua dengan jumlah berbeda, misalnya tiga. Berkurang tiga di pusat?' },
          { at: 'Menit 4–7', title: 'Buka semua halaman terkait', text: 'Laporan harian, struk, rekap kasir. Cukup dilihat, jangan disentuh.' },
          { at: 'Menit 7–9', title: 'Gambar kotaknya', text: 'Anggapan di bawah, yang ikut percaya di atasnya.', tag: 'peta pertama' },
          { at: 'Menit 10', title: 'Kabari satu orang', text: 'Sebutkan yang ditemukan dan kapan ada kabar lagi.', mood: 'up' }) +
        p('Jumlah tiga pada percobaan kedua punya guna. Angka satu bisa muncul dari banyak sebab. Kalau pesanan tiga buah mengurangi tepat tiga, kaitannya jauh lebih meyakinkan.',
          'Lakukan semua ini di lingkungan uji. Kalau percobaan pertamamu telanjur masuk ke data sungguhan, batalkan pesanannya dan betulkan stoknya lebih dulu, lalu beri tahu pengelola toko.') +
        p('Kalau orang di sebelahmu lebih lama mengenal aplikasinya, ajak melihat gambar kotaknya pada menit kesembilan. Pertanyaan “ada lagi yang menghitung per toko?” sering menghasilkan dua kotak baru yang tidak akan kamu temukan sendiri sore itu.') },
      { id: 'kabar', title: 'Kabar yang menahan rencana orang lain', body:
        chat('Belum ada angka, tetapi sudah berguna', 'Pengirimnya tidak menebak. Ia mencabut anggapan lama dan memberi waktu.',
          { who: 'Kamu', text: 'Aku coba pesanan untuk toko Stasiun. Pesanannya masuk, tapi stok yang berkurang malah pusat.', me: true },
          { who: 'Pengelola', text: 'Berarti belum bisa dipakai Sabtu?' },
          { who: 'Kamu', text: 'Belum tentu. Aku sedang mendata halaman lain yang begitu juga. Besok jam sebelas kukabari mana yang wajib beres sebelum buka.', me: true }) +
        p('Perhatikan bahwa jawabannya memakai gejala yang bisa dilihat pengelola. Ia tidak perlu tahu nama kolom apa pun untuk memahami bahwa stok pusat berkurang karena pesanan di tempat lain.') +
        p('Kamu juga tidak perlu meminta maaf panjang lebar. Orang yang memegang jadwal lebih terbantu oleh jam kabar berikutnya daripada oleh penjelasan mengapa kode lama ditulis begitu.') },
      { id: 'jangan', title: 'Kapan cukup dibetulkan saja', body:
        p('Kalau setelah membuka semua halaman ternyata cuma satu yang salah, betulkan dan lanjutkan. Tidak setiap angka janggal menyembunyikan sesuatu yang besar, dan peta berisi satu kotak adalah kabar baik.',
          'Yang membuatmu yakin adalah pemeriksaannya. Sebelum itu, “cuma satu halaman” masih berupa harapan. Maka simpan gambar kotakmu, walau tampak berantakan. Besok pagi, ketika seseorang bertanya kenapa ganti angka butuh berhari-hari, gambar itu menjelaskan lebih cepat daripada kalimat apa pun.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w31-15-kode-sementara-terus-ditumpangi',
    title: 'Barisnya Diam, tetapi Sekelilingnya Terus Dibangun',
    excerpt: 'Biaya memperbaiki jalan pintas tumbuh dari jumlah hal yang bersandar kepadanya. Panjang barisnya hampir tidak berpengaruh. Kenali arah pertumbuhannya.',
    tags: ['Utang teknis', 'Arsitektur'],
    lead: 'Colokan rol di belakang lemari itu dipasang untuk satu malam, saat ada tamu. Sekarang kulkas, router, dan lampu akuarium menggantung di sana.',
    sections: [
      { id: 'colokan', title: 'Kabel yang tidak pernah berubah', body:
        p('Colokannya sendiri masih persis sama dengan hari pertama. Yang berubah adalah apa yang ditancapkan ke sana. Setiap tambahan masuk akal: lubangnya masih kosong, letaknya dekat, dan listriknya menyala.',
          'Mencabutnya di malam pertama butuh beberapa detik. Mencabutnya sekarang berarti memikirkan isi kulkas, internet serumah, dan ikan. Harganya naik tanpa ada satu orang pun yang memutuskan untuk menaikkannya.',
          'Kode sementara tumbuh dengan cara yang sama. ' + b('Biaya mengganti sebuah jalan pintas mengikuti jumlah hal yang bersandar kepadanya.') + ' Panjang barisnya hampir tidak memberi petunjuk.') +
        p('Yang membuatnya sulit disadari: setiap kenaikan sangat kecil. Tidak ada hari ketika kamu bisa menunjuk dan berkata, “Nah, sejak hari ini mencabutnya jadi repot.”') },
      { id: 'kenapa', title: 'Kenapa orang ikut bersandar', body:
        p('Orang yang menulis kode baru belajar dari kode yang ada. Kalau sistem perpustakaan menganggap satu anggota hanya punya satu alamat, penulis fitur surat tagihan akan mengambil alamat itu tanpa bertanya. Penulis laporan sebaran anggota juga. Perilaku yang terlihat dibaca sebagai aturan.',
          'Komentar “sementara” tidak mencegahnya, karena mereka tidak membuka berkas itu. Mereka hanya memakai hasilnya. Peringatan yang kamu tulis berada di satu tempat, sedangkan anggapannya bocor ke semua tempat.') +
        hub('Satu anggapan, banyak penumpang', 'Contoh di sistem perpustakaan. Tidak satu pun penumpang ini melihat komentar aslinya.', 'Satu alamat', 'per anggota',
          ['Surat tagihan', 'dikirim ke alamat itu'], ['Antar buku', 'ongkosnya dihitung dari sana'], ['Laporan sebaran', 'satu titik per anggota'], ['Kartu anggota', 'dicetak dengan satu baris alamat']) +
        p('Tidak ada yang ceroboh dalam cerita itu. Membaca kode yang ada lalu mengikuti polanya adalah kebiasaan yang kita ajarkan kepada setiap orang baru.') },
      { id: 'tiga', title: 'Tiga jenis sandaran', body:
        p('Tidak semua yang bersandar sama beratnya. Urutan dari yang paling ringan ke yang paling sulit dilepas:') +
        table(['Jenis', 'Contoh', 'Kenapa sulit'],
          ['Kode lain', 'Laporan membaca kolom alamat', 'Bisa dicari dan diuji, asalkan tahu tempatnya'],
          ['Data yang tersimpan', 'Ribuan anggota dengan satu alamat', 'Harus dipindah, dan yang lama belum tentu lengkap'],
          ['Kebiasaan dan pihak luar', 'Kurir memakai berkas ekspor kita', 'Butuh pemberitahuan, kesepakatan, dan masa peralihan']) +
        p('Karena itu jalan pintas yang sudah menyentuh data atau pihak luar layak didahulukan, walaupun kodenya pendek. Sekali sebuah format dikirim ke pihak lain, kamu tidak lagi menentukan jadwal perubahannya sendirian.') +
        p('Urutan itu juga menjelaskan mengapa dua jalan pintas yang tampak kembar bisa punya nasib berbeda. Yang satu hanya dibaca halaman bantuan dan bisa diganti sore ini. Yang lain sudah tercetak di kartu anggota, sehingga penggantinya harus hidup berdampingan dengan yang lama selama berbulan-bulan.') },
      { id: 'arah', title: 'Yang bisa dikendalikan sejak awal', body:
        p('Kamu tidak bisa melarang orang membangun. Kamu bisa membuat jalan pintasnya hanya punya satu pintu. Kalau semua yang butuh alamat harus memanggil satu fungsi, misalnya ' + c('alamatUtama(anggota)') + ', anggapannya tetap ada tetapi terkumpul.') +
        pre('// Benar selama tiap anggota punya satu alamat.\nfunction alamatUtama(anggota) {\n  return anggota.alamat;\n}') +
        vs('Jalan pintas yang sama, dua masa depan', 'Tersebar', 'Satu pintu',
          ['Dua belas berkas membaca kolomnya', 'Dua belas berkas memanggil satu fungsi'],
          ['Harus menebak siapa pemakainya', 'Pemakainya bisa dicari dengan satu nama'],
          ['Semua diubah bersamaan', 'Isi fungsinya diganti lebih dulu'],
          ['Peringatannya tidak terlihat', 'Peringatannya menempel di pintunya']) +
        p('Satu pintu tidak menyelesaikan segalanya. Kalau nanti anggota benar-benar punya tiga alamat, halaman yang harus menampilkan ketiganya tetap perlu dirancang ulang. Yang kamu dapat adalah daftar pemakai yang bisa dipercaya dan titik mulai yang jelas.') },
      { id: 'batas', title: 'Di mana gagasan ini tidak berlaku', body:
        p('Ada jalan pintas yang tidak pernah ditumpangi. Skrip impor yang dipakai sekali, halaman promo yang turun setelah akhir pekan, laporan yang hanya dibaca satu orang. Umurnya boleh bertahun-tahun dan harganya tetap. Memperlakukan semuanya sebagai ancaman hanya membuang tenaga.',
          'Kebalikannya juga ada. Jalan pintas berumur dua minggu di bagian masuk akun bisa langsung ditumpangi sepuluh fitur. Umur adalah petunjuk kasar. Yang perlu dihitung adalah penumpangnya.',
          'Dan “satu pintu” pun bisa berlebihan. Membungkus setiap angka dalam fungsi membuat kode sulit dibaca. Simpan untuk anggapan yang menyangkut jumlah, uang, identitas, atau tempat.') },
      { id: 'tanya', title: 'Pertanyaan yang layak diulang', body:
        p('Setiap kali melewati sebuah jalan pintas, tanyakan: “Sejak terakhir kulihat, apakah penumpangnya bertambah?” Kalau tidak, biarkan. Kalau ya, kamu sedang melihat harganya naik secara langsung, dan hari ini masih lebih murah daripada bulan berikutnya.',
          'Pertanyaan itu juga berlaku untuk rol di belakang lemari. Kalau kulkas sudah menancap di sana, itu saat yang tepat untuk memanggil tukang listrik, tanpa menunggu lubangnya habis.') +
        p('Di tim yang sibuk, cukup lakukan ini untuk segelintir jalan pintas yang paling dekat dengan uang, identitas, dan data yang keluar dari sistem. Sisanya boleh menunggu sampai ada yang kebetulan lewat.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w31-16-cuma-satu-baris-pasti-cepat',
    title: 'Mitos: Cuma Satu Baris, Jadi Pasti Cepat',
    excerpt: 'Ukuran baris tidak memberi tahu ukuran pekerjaan. Yang menentukan adalah siapa saja yang percaya bahwa nilai di baris itu tidak akan pernah berubah.',
    tags: ['Estimasi', 'Utang teknis'],
    lead: 'Nomor anggota toko buku ini selalu enam angka. Sekarang anggotanya hampir sejuta, dan seseorang bertanya apakah batasnya bisa diganti menjadi tujuh. Kamu melihat satu baris, lalu tersenyum lega.',
    sections: [
      { id: 'terasa', title: 'Kenapa terasa masuk akal', body:
        pre('const PANJANG_NOMOR = 6;') +
        p('Barisnya memang ada, namanya jelas, dan nilainya tinggal diganti. Bahkan ada orang baik hati yang dulu menaruhnya di satu konstanta. Semua tanda menunjuk ke pekerjaan lima menit.',
          'Perasaan itu datang dari pengalaman yang nyata. Mengubah warna tombol, teks sapaan, atau batas unggahan sering memang selesai dalam satu baris. Otakmu mengingat semua keberhasilan itu dan menyamakan “perubahan kecil di kode” dengan “perubahan kecil di dunia”.') +
        p('Kesimpulannya masuk akal untuk kode yang berdiri sendiri. Ia mulai meleset begitu nilai itu pernah dicetak, disimpan, atau dihafal seseorang.') },
      { id: 'terjadi', title: 'Yang terjadi setelah angkanya diganti', body:
        p('Kamu mengganti 6 menjadi 7, mendaftarkan anggota percobaan, dan berhasil. Lalu cerita dari tempat lain mulai berdatangan.') +
        iceberg('Mengganti enam menjadi tujuh', 'Bagian bawah tidak ada yang menyebut nama konstantanya.', 'Satu konstanta di satu berkas',
          'Kartu lama dengan kode batang enam angka', 'Kolom basis data yang hanya muat enam karakter', 'Daftar yang diurutkan sebagai teks', 'Formulir kasir yang otomatis mencari setelah angka keenam', 'Berkas rekap yang dibaca aplikasi keuangan') +
        p('Butir ketiga contoh yang licin. Kalau nomor disimpan sebagai teks, “1000000” akan berada di depan “999999”, karena teks dibandingkan huruf demi huruf dari kiri. Tidak ada pesan kesalahan. Anggota terbaru hanya muncul di urutan yang membingungkan.',
          'Butir keempat lebih terasa. Kasir mengetik tujuh angka, tetapi layar sudah mencari orang lain begitu angka keenam masuk.') +
        p('Lihat juga kartu lama. Sejuta kurang sedikit orang memegang kartu enam angka, dan mereka tidak akan datang bersamaan untuk menukarnya. Jadi sistem barumu harus menerima dua panjang sekaligus, mungkin selama bertahun-tahun. “Ganti enam menjadi tujuh” ternyata berarti “terima enam dan tujuh”, dan itu pekerjaan yang lain.') },
      { id: 'biaya', title: 'Harga dari “cepat kok”', body:
        receipt('Struk satu baris', 'Contoh rincian. Yang mahal hampir semuanya terjadi di luar kode.', 'jauh lebih dari lima menit',
          ['Mengganti angkanya', 'semenit'],
          ['Mencari yang ikut percaya', 'sehari'],
          ['Mengubah kolom dan formulir kasir', 'dua hari'],
          ['Menyepakati berkas dengan bagian keuangan', 'menunggu balasan'],
          ['Menjelaskan kenapa meleset', 'kepercayaan']) +
        p('Baris terakhir yang paling membekas. Kalau dari awal kamu bilang “kuperiksa dulu”, tidak ada yang kecewa. Setelah “cepat kok” terucap, setiap hari tambahan terdengar seperti kelalaian, padahal pekerjaannya memang selalu sebesar itu.') +
        p('Rincian semacam ini juga membantu saat berbicara dengan peminta. Ia bisa melihat bahwa sebagian besar waktunya habis untuk memeriksa dan bersepakat, dan mungkin ia bisa mempercepat salah satunya, misalnya dengan menghubungi bagian keuangan lebih dulu.') },
      { id: 'ganti', title: 'Pertanyaan yang memberi ukuran sebenarnya', body:
        p('Gantilah “berapa baris yang berubah?” dengan ' + b('“siapa saja yang percaya nilai ini tidak akan pernah berubah?”') + ' Pertanyaan itu mengirimmu ke tempat yang tidak akan ditemukan oleh pencarian nama konstanta.') +
        ul(b('Yang menyimpan.') + ' Kolom basis data, berkas, data di ponsel anggota.',
          b('Yang menampilkan.') + ' Halaman, struk, kartu, stiker rak.',
          b('Yang menerima dari luar.') + ' Mesin pemindai, formulir, impor.',
          b('Yang mengirim ke luar.') + ' Rekap keuangan, surel, aplikasi mitra.',
          b('Yang hafal.') + ' Petugas yang menolak nomor tujuh angka karena mengira salah ketik.') +
        p('Kelompok terakhir tidak ada di kode mana pun. Kalau kasir tidak diberi tahu, sistemmu benar dan pelanggannya tetap ditolak di meja.') +
        p('Untuk setiap kelompok, cukup sebut satu contoh dulu. Kalau kamu bisa mengisi empat dari lima kelompok dalam sepuluh menit, kamu sudah tahu bahwa ini bukan pekerjaan sore. Kalau semuanya kosong setelah benar-benar dicari, dugaan “cepat” mulai punya dasar.') },
      { id: 'jawab', title: 'Jawaban singkat yang tidak menjebak', body:
        quote('“Mengganti angkanya sebentar. Yang belum kutahu adalah siapa saja yang mengandalkan enam angka, termasuk kartu dan rekap keuangan. Beri aku waktu sampai besok siang untuk mendatanya, lalu kukabari lamanya.”') +
        p('Kalimat pertamanya mengakui apa yang dilihat penanya, sehingga kamu tidak terdengar sedang membesar-besarkan. Kalimat keduanya memberi contoh yang bisa ia bayangkan. Sering kali ia malah menambahkan satu yang tidak kamu tahu: “Oh, stiker di rak pinjaman juga pakai nomor itu.”') },
      { id: 'benar', title: 'Kapan satu baris memang cepat', body:
        p('Mitos ini tidak selalu salah. Satu baris benar-benar cepat kalau nilainya hanya dibaca di satu tempat, tidak disimpan, tidak dikirim ke luar, dan bisa dikembalikan dengan mudah. Warna latar, teks bantuan, dan jumlah kartu per halaman biasanya lolos semua syarat itu.',
          'Untuk yang seperti itu, jangan berlagak menyelidiki. Kerjakan saja. Ketelitian lebih berguna kalau disimpan untuk nilai yang menyangkut identitas, jumlah, uang, dan format yang sudah dipegang orang lain.',
          'Jadi saat matamu menemukan satu baris yang menggoda, izinkan dirimu lega selama sedetik. Setelah itu tanyakan siapa yang percaya kepadanya. Kalau jawabannya “tidak ada”, kamu boleh lega lagi, kali ini dengan alasan.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w31-17-uji-anggapan-cuma-ada-satu',
    title: 'Uji Anggapan “Cuma Ada Satu” Sebelum yang Kedua Datang',
    excerpt: 'Tambahkan zona waktu, gudang, atau mata uang kedua di lingkungan uji, lalu catat apa yang salah hitung. Daftarnya adalah ukuran pekerjaanmu.',
    tags: ['Praktik', 'Pengujian'],
    lead: 'Satu zona waktu, satu cabang, satu mata uang, satu guru per kelas. Aplikasimu mungkin percaya pada beberapa di antaranya tanpa pernah mengatakannya kepadamu.',
    sections: [
      { id: 'pilih', title: 'Langkah 1: pilih satu anggapan', body:
        p('Buat daftar pendek dengan melengkapi kalimat “di aplikasi ini, … selalu satu”. Lalu pilih yang paling mungkin berubah dalam setahun, atau yang paling merugikan kalau berubah mendadak.') +
        table(['Selalu satu', 'Yang bisa membawanya jadi dua'],
          ['Zona waktu', 'Peserta dari provinsi lain'],
          ['Gudang atau cabang', 'Tempat baru disewa'],
          ['Mata uang', 'Pembeli dari luar negeri'],
          ['Pengurus per akun', 'Pemilik ingin karyawannya ikut masuk'],
          ['Harga per barang', 'Harga grosir atau harga anggota']) +
        p('Sebagai contoh lengkap, kita pakai layanan kursus daring yang selama ini hanya punya peserta di Jawa. Anggapannya: semua orang memakai WIB. Bulan depan sebuah sekolah di Makassar ingin bergabung, dan Makassar memakai WITA, yang jamnya sejam di depan WIB.') +
        p('Satu anggapan saja untuk satu putaran. Kalau kamu menambahkan zona waktu, mata uang, dan cabang sekaligus, kamu akan kesulitan membedakan angka yang salah karena yang mana.') },
      { id: 'dua', title: 'Langkah 2: hadirkan yang kedua', body:
        p('Lakukan di ' + b('lingkungan uji') + ', dengan data contoh. Mematikan pengiriman surel dan pesan sungguhan lebih dulu akan menyelamatkanmu dari mengirim undangan kelas palsu kepada peserta asli.') +
        ul('Buat satu peserta baru bernama “Uji Makassar”.',
          'Atur zona waktu ponsel atau perambannya ke Asia/Makassar.',
          'Buat satu guru yang tetap memakai Asia/Jakarta.') +
        p('Kalau aplikasinya bahkan tidak punya tempat untuk menyimpan zona waktu, tulis itu sebagai temuan pertama. Untuk sementara, cukup ubah zona waktu perangkatnya dan lanjutkan.') +
        p('Beri nama yang mencolok pada data contohnya. “Uji Makassar” langsung terlihat di laporan mana pun, sedangkan “Peserta 214” akan tenggelam di antara data lain dan membuatmu ragu apakah angkanya berasal dari percobaanmu.') },
      { id: 'transaksi', title: 'Langkah 3: jalankan satu kejadian penuh', body:
        p('Pilih kejadian yang menyentuh banyak bagian dan pakai angka yang mudah dikenali. Di sini: kelas matematika pukul 19.00 WIB, yang seharusnya tampil sebagai 20.00 WITA untuk peserta Makassar. Tambahkan satu kasus di tepi hari, yaitu kelas pukul 23.30 WIB, karena di Makassar tanggalnya sudah berganti.',
          'Ikuti dari awal sampai akhir: guru membuat jadwal, peserta mendaftar, pengingat terkirim, kelas dimulai, kehadiran tercatat, laporan bulanan keluar.') +
        p('Kasus di tepi sengaja dipilih karena di sanalah selisih satu jam berubah menjadi selisih satu hari. Untuk anggapan lain, tepinya berbeda: stok yang habis di satu gudang saja, pembulatan pada mata uang tanpa sen, atau dua pengurus yang mengubah data pada menit yang sama.') },
      { id: 'buka', title: 'Langkah 4 dan 5: buka semuanya, lalu catat', body:
        p('Sekarang buka semua tempat yang menampilkan atau memakai jam itu. Tulis yang diharapkan sebelum melihat hasilnya, supaya matamu tidak menyesuaikan diri.') +
        table(['Tempat', 'Diharapkan', 'Hasil (contoh)'],
          ['Halaman jadwal peserta', '20.00 WITA', '19.00, tanpa keterangan zona. Salah'],
          ['Pengingat satu jam sebelumnya', 'Tiba 19.00 WITA', 'Tiba 19.00 WITA, isinya “kelas pukul 19.00”. Menyesatkan'],
          ['Kehadiran', 'Hadir', 'Terlambat 60 menit. Salah'],
          ['Kelas 23.30 WIB', 'Besok 00.30 WITA', 'Tampil hari ini. Salah'],
          ['Laporan bulanan', 'Sesuai jam sekolah', 'Benar, ditulis “WIB”']) +
        p('Baris kedua patut diperhatikan. Waktu kirimnya benar, tetapi isinya membuat peserta mengira kelas sudah mulai. Kesalahan seperti ini lolos kalau kamu hanya memeriksa apakah pengingatnya terkirim.') },
      { id: 'ukuran', title: 'Mengubah daftar menjadi ukuran pekerjaan', body:
        p('Empat baris bermasalah itu adalah pekerjaanmu, setidaknya yang sudah terlihat. Kelompokkan menurut sebabnya. Mungkin tiga di antaranya berasal dari satu tempat: jam disimpan sebagai teks “19.00” tanpa zona. Memperbaiki sumbernya akan membereskan beberapa gejala sekaligus.',
          'Lalu bagi menjadi dua: yang harus benar sebelum yang kedua datang, dan yang boleh ditangani dengan tangan. Untuk contoh ini, jadwal dan kehadiran wajib. Laporan sudah cukup baik.',
          'Kalau yang kedua belum pasti datang, jangan langsung memperbaiki apa pun. Simpan daftarnya di dekat kode dengan satu kalimat: “Benar selama semua peserta memakai WIB. Diuji dengan WITA, empat bagian salah.”') +
        p('Pengelompokan ini sering mengubah perkiraan ke dua arah. Empat gejala dengan satu sebab lebih ringan daripada kelihatannya. Satu gejala yang menuntut perubahan data lama bisa lebih berat daripada tiga lainnya digabung.') },
      { id: 'pakai', title: 'Daftar periksa', body:
        checks('Sebelum menyebut lamanya pekerjaan',
          'Yang kedua sudah hadir di lingkungan uji, dan tidak ada pesan yang terkirim ke orang asli.',
          'Satu kejadian penuh sudah dijalankan dari awal sampai laporan.',
          'Kasus di tepi ikut dicoba, misalnya pergantian hari atau stok nol.',
          'Harapan ditulis sebelum hasilnya dilihat.',
          'Surel, cetakan, ekspor, dan tugas malam ikut dibuka.',
          'Temuannya sudah dikelompokkan menurut sebab.') +
        p('Seluruh latihan ini biasanya muat dalam setengah hari. Kamu mungkin melewatkan sesuatu, sebab ada pemakai yang tidak kamu ketahui. Namun dibandingkan jawaban “sepertinya aman”, daftar lima baris yang benar-benar dicoba adalah dasar yang jauh lebih kuat untuk berjanji.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w31-18-perubahan-sepele-yang-merambat',
    title: 'Perubahan Sepele yang Membuat Bagian Lain Ikut Jatuh',
    excerpt: 'Ingat satu perubahan kecil yang akibatnya muncul di tempat tak terduga. Dari cara kamu mengetahuinya, terlihat seberapa jelas sambungan di sistemmu.',
    tags: ['Refleksi', 'Arsitektur'],
    lead: 'Kamu mengganti nama satu kolom di spreadsheet donasi supaya lebih rapi. Malamnya, surat ucapan terima kasih untuk semua donatur terkirim dengan nama kosong.',
    sections: [
      { id: 'ingat', title: 'Pilih satu kejadianmu', body:
        p('Cari kejadian dengan bentuk seperti itu dalam ingatanmu. Ada sesuatu yang kamu ubah dengan niat baik, dan ada bagian lain, yang kamu kira tidak berhubungan, ikut salah. Tidak harus kode. Mengganti kata sandi wifi kantor lalu mesin absen berhenti bekerja juga masuk.',
          'Tulis dua baris: ' + b('yang kuubah') + ' dan ' + b('yang ikut jatuh') + '. Lihat keduanya berdampingan. Jarak di antara dua baris itulah yang akan kita baca.') +
        p('Kalau ada beberapa, pilih yang paling membuatmu berkata “lho, kok bisa?”. Rasa heran itu tanda bahwa gambaran sistem di kepalamu berbeda dari sistem yang sebenarnya, dan perbedaan itulah yang ingin kita lihat.') },
      { id: 'tahu', title: 'Bagaimana kamu akhirnya tahu?', body:
        p('Pertanyaan ini lebih berguna daripada “kenapa bisa begitu”. Jalan kabarnya menunjukkan apa yang menjaga sambungan itu selama ini.') +
        table(['Kabarnya datang dari', 'Yang terlihat dari situ'],
          ['Tes atau pemeriksaan otomatis, dalam hitungan menit', 'Sambungannya dikenal dan dijaga'],
          ['Kamu sendiri, saat mencoba', 'Kebiasaanmu menolong, tetapi bergantung pada hari baikmu'],
          ['Rekan di bagian lain', 'Ada orang yang hafal sambungannya. Apa yang terjadi kalau ia cuti?'],
          ['Pelanggan, beberapa hari kemudian', 'Tidak ada yang tahu bahwa dua hal itu tersambung'],
          ['Tidak sengaja, berbulan-bulan sesudahnya', 'Mungkin masih ada yang lain']) +
        p('Tidak ada jawaban yang memalukan. Hampir semua sistem punya campuran kelimanya. Yang perlu diperhatikan adalah apakah bagian terpentingmu, misalnya uang atau data orang, berada di dua baris terbawah.') +
        p('Perhatikan juga berapa lama jedanya. Makin panjang jarak antara perubahan dan kabar, makin sulit menghubungkan keduanya. Kalau surat bernama kosong itu baru dilaporkan sebulan kemudian, hampir tidak ada yang akan teringat pada kolom yang kamu ganti namanya.') },
      { id: 'sambung', title: 'Lewat mana mereka tersambung?', body:
        p('Coba telusuri mundur. Sambungan yang mengejutkan biasanya lewat jalur yang tidak kelihatan dari tempat kamu bekerja.') +
        ul(b('Lewat nama.') + ' Sesuatu mencari kolom, berkas, atau tombol berdasarkan namanya, dan kamu mengganti nama itu.',
          b('Lewat urutan.') + ' Ada yang mengambil “kolom ketiga”, lalu kamu menyisipkan satu kolom di depan.',
          b('Lewat nilai.') + ' Ada yang menganggap angkanya tidak akan pernah nol, kosong, atau lebih dari satu.',
          b('Lewat waktu.') + ' Tugas malam mengira datanya sudah siap pukul dua, dan perubahanmu membuatnya siap pukul tiga.',
          b('Lewat orang.') + ' Seseorang menyalin angka itu setiap Jumat ke tempat lain.') +
        p('Untuk surat donasi tadi, jalurnya adalah nama. Templat suratnya mencari kolom “Nama Lengkap”, dan kamu menggantinya menjadi “Nama”. Setelah tahu jalurnya, kamu bisa mencari saudara-saudaranya: templat apa lagi yang membaca kolom dari lembar itu?') +
        p('Jalur mana yang paling sering muncul di ceritamu? Kalau selalu lewat orang, misalnya, menambah tes tidak akan banyak menolong. Yang kurang adalah kebiasaan memberi kabar sebelum mengubah sesuatu yang disalin orang lain.') },
      { id: 'reaksi', title: 'Apa yang berubah pada dirimu sesudahnya?', body:
        p('Kejadian seperti ini meninggalkan bekas, dan bekasnya bisa menolong atau menghambat.') +
        vs('Dua bekas dari kejadian yang sama', 'Menghambat', 'Menolong',
          ['“Jangan sentuh berkas itu lagi”', '“Sambungannya sekarang tertulis di atasnya”'],
          ['Menunggu orang lain yang berani', 'Mencoba dulu di salinan'],
          ['Menyalahkan orang yang menghubungkan', 'Bertanya siapa lagi yang memakai'],
          ['Meminta izin untuk hal sekecil apa pun', 'Tahu mana yang perlu ditanyakan']) +
        p('Kalau jawabanmu condong ke kolom kiri, itu reaksi yang manusiawi. Perhatikan saja harganya. Bagian yang ditakuti berhenti dirawat, dan bagian yang berhenti dirawat akan makin menakutkan.') +
        p('Coba juga ingat bagaimana orang di sekitarmu bereaksi. Kalau yang pertama dicari adalah siapa yang mengubah, orang akan belajar mengubah diam-diam. Kalau yang dicari adalah sambungannya, kejadian berikutnya akan dilaporkan lebih cepat.') },
      { id: 'tebak', title: 'Latihan menebak sambungan', body:
        p('Pilih satu hal yang sering kamu ubah sekarang: daftar harga, format laporan, nama produk. Sebelum memeriksa apa pun, tulis siapa saja yang menurutmu memakainya. Lalu tanyakan kepada dua orang dari bagian lain, “Kalau ini berubah, kerjaanmu ada yang terganggu tidak?”',
          'Bandingkan dua daftar itu. Kalau sama, pengetahuanmu tentang sambungannya bagus. Kalau orang lain menyebut sesuatu yang tidak ada di daftarmu, kamu baru saja mencegah satu kejadian tanpa mengalami malam yang panjang.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Kembali ke kejadian yang kamu pilih di awal. Apakah sambungannya sekarang sudah tertulis di tempat orang akan mengubahnya? Kalau belum, tambahkan satu kalimat hari ini juga. Di spreadsheet donasi, cukup sebuah catatan di judul kolom:') +
        quote('“Dipakai templat surat ucapan terima kasih. Kalau namanya diganti, ganti juga di templat.”') +
        p('Kejadianmu sudah telanjur dibayar. Kalimat itu membuat orang berikutnya, termasuk kamu setahun lagi, tidak perlu membayarnya untuk kedua kali.') },
    ],
  },
];
