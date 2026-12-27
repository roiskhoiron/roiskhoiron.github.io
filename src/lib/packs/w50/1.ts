import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, iceberg, quad, dots, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w50-01-kode-selesai-sebelum-diketik',
    title: 'Kode Itu Selesai Sebelum Kamu Selesai Mengetik',
    excerpt: 'Kamu baru menulis nama fungsinya, asisten AI sudah menampilkan isinya. Apa saja yang ikut terlewat ketika lima baris jadi milikmu dalam satu ketukan?',
    tags: ['Asisten AI', 'Kebiasaan kerja'],
    lead: 'Teks abu-abu itu muncul tanpa diminta, rapi dan lengkap dengan komentar. Satu ketukan Tab, dan warnanya berubah menjadi warna kodemu sendiri.',
    sections: [
      { id: 'ketukan', title: 'Satu nama, lima baris', body:
        p('Ada tiket di aplikasi asuransi: nasabah boleh mengajukan klaim sampai 30 hari setelah kejadian. Kamu menyisihkan waktu dari pagi sampai sore. Lalu kamu mengetik ' + c('masihBolehKlaim') + ', dan sebelum sempat membuka kurung, asisten di editormu menampilkan sisanya.') +
        pre('// Mengecek apakah klaim masih dalam batas waktu\nfunction masihBolehKlaim(kejadian, pengajuan) {\n  const selisihHari = hitungSelisihHari(kejadian, pengajuan);\n  return selisihHari < 30;\n}') +
        p('Kamu membacanya sekilas. Namanya jelas, komentarnya sopan, bentuknya lebih rapi daripada kode yang biasa kamu tulis pada Jumat sore. Tes dan pesan untuk layar menyusul dengan cara yang sama. Sebelum makan siang, tiketnya selesai.',
          'Rasanya menyenangkan, dan rasa senang itu sah. Bagian yang membosankan memang berkurang. Yang perlu kamu lihat adalah apa lagi yang ikut hilang bersamanya.') },
      { id: 'terlewat', title: 'Yang dulu terjadi selagi kamu mengetik', body:
        p('Mengetik kode sendiri itu lambat, dan kelambatan itu punya hasil sampingan. Ketika jarimu sampai pada tanda pembanding, kamu berhenti sepersekian detik: kurang dari, atau kurang dari sama dengan? Ketika menulis nama variabel, kamu bertanya ini hari kalender atau hari kerja.',
          'Keraguan kecil semacam itu jarang tercatat sebagai pekerjaan. Tidak ada tiketnya. Padahal di sanalah sebagian besar aturan diperiksa.') +
        fig('Dua jalan menuju lima baris yang sama', 'Hasil akhirnya bisa identik. Yang berbeda adalah berapa kali kamu sempat bertanya.',
          row(node('Mengetik sendiri', 'tanda, nama, urutan'), arr(), node('Ragu beberapa kali', 'tiap ragu jadi pertanyaan', true), arr(), node('Lima baris')),
          row(node('Menerima usulan', 'satu ketukan'), arr(), node('Mengangguk sekali', 'bentuknya tampak wajar'), arr(), node('Lima baris'))) +
        p('Pada jalan kedua, kamu berpindah peran dari penulis menjadi pembaca. Peran itu tidak lebih rendah. Hanya saja, membaca kode yang sudah terlihat jadi membuat orang cenderung mencari alasan untuk setuju. Penulis bertanya “apa yang harus ada di sini?”, pembaca yang terburu-buru bertanya “ini kelihatan aneh tidak?”.') +
        p('Coba ingat kode terakhir yang kamu tulis tanpa bantuan. Kemungkinan besar kamu masih bisa menyebut bagian yang membuatmu bolak-balik membaca tiket. Ingatan itu terbentuk karena kamu sempat tersangkut. Pada kode yang diterima sekali angguk, tidak ada tempat tersangkut, jadi tidak ada pula yang diingat.') },
      { id: 'bagian', title: 'Lalu bagian mana yang kamu kerjakan?', body:
        p('Pertanyaan ini bisa datang dari rekan di pantri, dan bisa membuatmu diam cukup lama. Kalau kode, tes, dan pesan layarnya datang dari alat, apa sumbanganmu?',
          'Coba pecah tiket klaim tadi menjadi keputusan. Kelihatan bahwa mengetik hanya satu baris dari daftar yang lebih panjang.') +
        table(['Keputusan', 'Dijawab oleh usulan?', 'Siapa yang tahu'],
          ['Bagaimana menulis pembandingnya', 'Ya', 'Alat dan kamu'],
          ['Hari ke-30 masih boleh atau tidak', 'Ditebak', 'Bagian klaim'],
          ['Hari pertama dihitung dari mana', 'Tidak disebut', 'Bagian klaim'],
          ['Apa yang dibaca nasabah yang ditolak', 'Ditebak', 'Layanan nasabah'],
          ['Apa akibatnya kalau salah', 'Tidak disebut', 'Kamu, setelah bertanya']) +
        p('Baris pertama selesai dalam sedetik. Empat baris lainnya masih kosong, dan editor tidak memberi tanda apa pun bahwa mereka kosong. Layar menunjukkan pekerjaan yang tuntas karena layar hanya mengenal kode.') },
      { id: 'waktu', title: 'Ke mana waktu yang dihemat?', body:
        p('Alat itu memberimu beberapa jam. Pertanyaan yang menentukan adalah bagaimana kamu membelanjakannya. Pilihan yang paling menggoda adalah tiket berikutnya. Pilihan yang lebih berguna adalah memindahkan sebagian waktu itu ke baris yang masih kosong.',
          'Untuk tiket klaim, belanjanya bisa sekecil ini:') +
        ol('Sepuluh menit membaca usulan itu baris demi baris, seolah rekan baru yang menulisnya.',
          'Sepuluh menit mencari kalimat asli aturannya, di dokumen atau dari orang yang menjalankannya.',
          'Sepuluh menit mencoba tanggal yang canggung: hari terakhir, tanggal yang sama, tanggal yang terbalik.') +
        p('Setengah jam dari pekerjaan yang semula dijadwalkan sehari penuh. Kamu masih jauh lebih cepat, dan kode yang kamu kirim sudah pernah ditanyai seseorang.') +
        p('Kalau ketiganya tidak menemukan apa-apa, anggap itu hasil. Kamu sekarang punya alasan untuk percaya, dan alasan itu bisa kamu ceritakan ketika ada yang bertanya.') },
      { id: 'batas', title: 'Kapan cukup tekan Tab saja', body:
        p('Kalau setiap usulan diperlakukan sebagai tersangka, alatnya jadi beban. Banyak ketikan yang memang tidak menyimpan keputusan: menutup kurung, menyalin pola yang sudah kamu tulis tiga kali di berkas yang sama, menyusun daftar impor. Terima dan lanjutkan.',
          'Bedanya bisa dirasakan lewat satu pertanyaan: ' + b('sebelum usulan itu muncul, apakah kamu sudah tahu persis apa yang akan kamu tulis?') + ' Kalau ya, alat itu hanya menghemat jarimu. Kalau belum, ia baru saja mengambil keputusan yang belum sempat kamu pikirkan. Pada saat seperti itu, tahan Tab sebentar dan baca. Kalimat aturannya mungkin cuma sebaris, tetapi ada orang di ujung sana yang klaimnya bergantung pada tanda di baris keempat.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w50-02-ditanya-bagian-mana-yang-kamu-kerjakan',
    title: 'Saat Rekan Bertanya, “Bagian Mana yang Kamu Kerjakan?”',
    excerpt: 'Pekerjaan sehari tuntas sebelum makan siang berkat asisten AI, lalu satu pertanyaan polos membuatmu terdiam. Begini cara mengisi jawabannya.',
    tags: ['Asisten AI', 'Kerja tim'],
    lead: 'Kamu bercerita dengan bangga bahwa fiturnya cuma butuh satu pagi. Rekanmu mengaduk kopi, lalu bertanya hal yang sebenarnya sederhana. Kamu tertawa karena belum punya jawaban.',
    sections: [
      { id: 'momen', title: 'Bentuk momennya', body:
        p('Situasi ini datang sesudah hari yang terasa sukses. Misalnya kamu diminta menambahkan perhitungan denda di aplikasi perpustakaan daerah. Kamu menulis judul fungsinya, sisanya mengalir, dan pukul sebelas semuanya sudah jalan.') +
        chat('Di depan dispenser air', 'Tidak ada nada menyerang di sini. Justru karena itu pertanyaannya terus terbawa.',
          { who: 'Kamu', text: 'Denda perpustakaan sudah beres. Aku cuma mengetik judulnya.', me: true },
          { who: 'Rekan', text: 'Wah. Lalu bagian mana yang kamu kerjakan?' },
          { who: 'Kamu', text: 'Haha. Ya… menekan Tab?', me: true }) +
        p('Tawanya wajar. Yang patut diperhatikan adalah rasa tidak nyaman beberapa menit kemudian, ketika kamu berjalan kembali ke meja dan masih mencari jawaban yang sungguhan.') },
      { id: 'terjadi', title: 'Apa yang sebenarnya ditanyakan', body:
        p('Mudah untuk mendengar pertanyaan itu sebagai sindiran bahwa kamu tidak bekerja. Kalau kamu menerimanya begitu, reaksimu biasanya membela diri: menyebut berapa tiket yang tutup, atau seberapa sulit menulis perintah yang baik kepada alat.',
          'Ada cara dengar lain yang lebih berguna. Rekanmu menanyakan ' + b('bagian mana yang sudah melewati pikiranmu') + '. Kalau besok ia harus mengubah perhitungan denda itu, ia perlu tahu siapa yang bisa ditanya, dan apakah ada yang tahu alasan di balik angkanya.',
          'Dilihat begitu, jawaban “menekan Tab” menjadi kabar penting. Artinya untuk sementara belum ada manusia yang memahami bagian ini.') +
        p('Rekan yang bertanya mungkin juga sedang mengukur dirinya. Ia melihat pekerjaan sehari menyusut menjadi satu pagi, dan ingin tahu apa artinya bagi tiketnya sendiri. Jawaban yang jelas darimu menolong dua orang sekaligus: kamu tahu apa yang kamu pegang, dan ia melihat contoh cara memakai alat itu tanpa kehilangan pegangan.') },
      { id: 'tanda', title: 'Tanda bahwa jawabanmu masih kosong', body:
        ul('Kamu ingat hasilnya jalan, tetapi tidak ingat bagaimana cara menghitungnya.',
          'Kamu menyebut nama fungsinya dengan lancar dan mulai mengira-ngira ketika ditanya isinya.',
          'Kamu belum menemukan satu pun hal yang mengejutkan. Aturan sungguhan hampir selalu punya satu.',
          'Ketika membayangkan ada yang bertanya “kenapa hari Minggu tidak dihitung?”, kamu berharap tidak ada yang bertanya.') +
        p('Tanda ketiga paling mudah terlewat. Denda perpustakaan pasti berhadapan dengan hari libur, buku hilang, dan peminjam anak sekolah. Kalau semuanya terasa mulus, kemungkinan besar kamu belum bertemu mereka. Kodenya juga belum.') +
        p('Satu tanda saja sudah cukup sebagai alasan untuk membuka kodenya lagi. Kamu tidak sedang mencari kesalahan. Kamu hanya ingin tahu apa yang sebenarnya sudah kamu kirim.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah kembali ke meja', body:
        p('Kamu tidak perlu menulis ulang semuanya supaya merasa pantas. Yang dibutuhkan hanya kunjungan singkat ke kode yang tadi lewat.') +
        story('Mengisi jawaban yang kosong', 'Menitnya hanya perkiraan. Berhentilah lebih lama di tempat yang membuatmu ragu.',
          { at: 'Menit 0–3', title: 'Buka perubahan pagi tadi', text: 'Baca dari sisi pemakai: pinjam, telat dua hari, kembalikan. Ikuti angkanya.' },
          { at: 'Menit 3–5', title: 'Tandai setiap angka', text: 'Tarif, batas maksimum, jumlah hari. Dari mana masing-masing berasal?', tag: 'sering mengejutkan' },
          { at: 'Menit 5–8', title: 'Coba satu kasus canggung', text: 'Jatuh tempo pada hari perpustakaan tutup. Hasilnya masuk akal?' },
          { at: 'Menit 8–10', title: 'Tulis tiga baris', text: 'Yang sudah kupahami, yang masih kutebak, dan siapa yang akan kutanya.', mood: 'up' }) +
        p('Tiga baris di menit terakhir itulah jawabanmu. Letakkan di deskripsi perubahan kode, supaya orang berikutnya tidak perlu menemukanmu di dekat dispenser.') +
        p('Untuk denda perpustakaan, menit ketiga sampai kelima biasanya paling ramai. Kamu mungkin menemukan tarif Rp500 yang tidak pernah kamu sebut, atau batas tujuh hari yang entah datang dari mana. Angka-angka itu diisi oleh alat karena kalimatmu tidak menyebutnya. Sekarang giliranmu mencocokkannya dengan papan pengumuman, atau mengaku kepada petugas bahwa kamu belum tahu. Dua-duanya lebih baik daripada membiarkannya tampak seperti keputusan.') },
      { id: 'jawab', title: 'Jawaban yang bisa kamu berikan', body:
        p('Setelah sepuluh menit tadi, percakapannya bisa kamu lanjutkan dengan tenang:') +
        quote('“Kodenya sebagian besar dari asisten. Aku yang memastikan tarifnya sesuai papan pengumuman, dan aku menemukan hari libur ikut dihitung. Itu sedang kutanyakan ke petugas perpustakaan.”') +
        p('Tidak ada yang perlu disembunyikan. Mengaku dibantu alat justru membuat rekanmu tahu di mana harus memeriksa lebih teliti. Yang mengganggu kerja tim adalah kode tanpa keterangan, karena semua orang mengira kamu sudah memikirkan bagian yang sebenarnya hanya lewat.') },
      { id: 'kecuali', title: 'Kalau pertanyaannya memang menyindir', body:
        p('Kadang nadanya memang tajam, dan itu terjadi di tim yang sedang cemas. Kamu tetap bisa menjawab isinya dan membiarkan nadanya lewat. Orang yang cemas lebih terbantu oleh contoh nyata daripada perdebatan tentang siapa yang lebih rajin.',
          'Ada juga pekerjaan yang memang tidak butuh jawaban panjang. Kalau yang selesai pagi itu adalah mengganti nama lima puluh berkas, “aku yang menekan tombolnya” sudah cukup. Untuk perhitungan yang kelak ditagihkan kepada orang, siapkan jawaban yang lebih baik sebelum kopinya habis.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w50-03-menerima-usulan-sama-dengan-tanda-tangan',
    title: 'Menerima Usulan Kode Itu Seperti Membubuhkan Tanda Tangan',
    excerpt: 'Orang yang menandatangani surat tidak harus mengetik setiap hurufnya, tetapi ia diharapkan sudah membacanya. Kode dari asisten AI bekerja serupa.',
    tags: ['Asisten AI', 'Tanggung jawab'],
    lead: 'Kurir datang, menyodorkan layar, dan kamu mencoret nama dengan ujung jari. Paketnya resmi diterima, termasuk kalau isinya ternyata pecah.',
    sections: [
      { id: 'prinsip', title: 'Yang berpindah saat tombol ditekan', body:
        p('Usulan dari asisten AI punya status yang aneh. Selama masih abu-abu, ia hanya kemungkinan. Kamu boleh mengabaikannya tanpa akibat apa pun. Begitu diterima, dikirim, lalu digabungkan, ia masuk ke riwayat dengan namamu dan tanggal hari itu.',
          'Prinsipnya: ' + b('asal-usul ketikannya berhenti penting, dan pertanyaannya beralih ke siapa yang menyetujui.') + ' Persetujuan membawa dua hal sekaligus. Kamu menyatakan isinya layak dipakai, dan kamu bersedia ditanya tentangnya.',
          'Teknologinya baru, kesepakatannya sudah tua. Sekretaris mengetik, direktur menandatangani. Tidak ada yang menuntut direktur mengetik sendiri. Namun kalau alamat dalam suratnya salah, jawaban “itu diketik orang lain” tidak menyelesaikan apa-apa.') },
      { id: 'alasan', title: 'Mengapa tanggung jawabnya jatuh ke kamu', body:
        p('Kamu mungkin merasa ini tidak adil. Alatnya yang salah, kenapa kamu yang menanggung? Alasannya praktis. Dari semua pihak yang terlibat, kamu satu-satunya yang bisa berbuat sesuatu setelah kodenya jalan.') +
        table(['Yang dibutuhkan saat ada masalah', 'Asisten AI', 'Kamu'],
          ['Tahu bahwa ada keluhan masuk', 'Tidak, kecuali diberi tahu', 'Ya'],
          ['Mencari akibatnya pada data lama', 'Bisa membantu bila diminta', 'Yang memutuskan perlu dicari'],
          ['Menghubungi orang yang dirugikan', 'Tidak', 'Ya, atau lewat tim'],
          ['Mengubah kebiasaan agar tidak terulang', 'Tidak dengan sendirinya', 'Ya']) +
        p('Tanggung jawab melekat pada pihak yang bisa menanggapi. Itu sebabnya ia tidak bisa dipindahkan ke alat, betapa pun pintarnya alat itu nanti.') +
        p('Bayangkan sebaliknya, yaitu tidak ada yang menanggung. Penumpang melapor, tim menjawab bahwa kodenya dari alat, penyedia alat menjawab bahwa hasilnya harus diperiksa pemakai. Semua pernyataan itu bisa benar sekaligus, dan penumpangnya tetap tidak tertolong. Lingkaran seperti itu putus hanya ketika seseorang berkata, “Aku yang menyetujuinya, mari kulihat.”') },
      { id: 'domain', title: 'Contoh dari meja apoteker dan bengkel', body:
        p('Mesin penghitung pil di apotek bekerja lebih cepat dan sering lebih teliti daripada tangan. Apotekernya tetap mencocokkan nama obat, dosis, dan nama pasien sebelum menyerahkan kantong. Ia tidak menghitung ulang setiap butir. Ia memeriksa hal yang kalau salah akan melukai orang.',
          'Kepala bengkel juga begitu. Montir muda mengganti kampas rem, kepala bengkel menandatangani lembar servis. Sebelum tanda tangan itu turun, ia menginjak pedalnya sendiri. Ia tidak membongkar ulang semuanya, dan ia juga tidak meneken lembar dari balik meja.',
          'Kedua orang itu memberi petunjuk tentang kadar yang pas. Tanda tangan tidak menuntut kamu mengerjakan semuanya dua kali. Ia menuntut kamu tahu ' + b('titik mana yang wajib kamu injak sendiri') + '.') +
        p('Pada kode, titik itu biasanya pembanding, perhitungan uang, dan tindakan yang menghapus sesuatu. Baris yang hanya menyusun tampilan cukup dilihat hasilnya, seperti kepala bengkel melirik lampu sein yang memang sudah menyala dengan baik sejak tadi.') },
      { id: 'kode', title: 'Membawanya ke kotak perubahan kode', body:
        p('Sebelum menerima potongan yang lebih panjang dari beberapa baris, bayangkan ada garis kosong di bawahnya bertuliskan “disetujui oleh”. Bayangan itu mengubah cara membaca.') +
        vs('Dua cara menerima', 'Seperti menerima brosur', 'Seperti menandatangani',
          ['Melihat bentuknya', 'Mengikuti alurnya dengan satu contoh'],
          ['Berhenti ketika tesnya lolos', 'Membaca apa yang dites'],
          ['Pesan perubahan: “tambah fitur”', 'Pesan perubahan menyebut aturan dan sumbernya'],
          ['Lupa begitu tiket ditutup', 'Bisa bercerita bulan depan']) +
        p('Baris terakhir punya manfaat yang jarang dibahas. Kode yang pernah kamu ikuti alurnya akan lebih cepat kamu perbaiki. Waktu membaca di depan mengurangi waktu tersesat di belakang.') +
        p('Tanda tangan yang baik juga meninggalkan jejak. Tulis satu kalimat di pesan perubahan tentang apa yang sudah kamu periksa dan apa yang belum. Misalnya: “Tarif sudah dicocokkan dengan daftar harga. Kasus pelanggan tanpa alamat belum dicoba.” Kalimat kedua tidak membuatmu terlihat lalai. Ia memberi tahu peninjau ke mana harus melihat, dan memberi tahu dirimu sendiri apa yang masih menjadi utang sebelum rilis.') },
      { id: 'retak', title: 'Di mana perbandingan ini retak', body:
        p('Tanda tangan di kertas biasanya sendirian, sedangkan kode jarang begitu. Ada rekan yang meninjau, ada tes otomatis, ada orang yang menyetujui rilis. Tanggung jawabnya terbagi, dan itu bagus. Risikonya, setiap orang mengira orang lain yang membaca. Peninjau mengira penulisnya sudah paham, penulisnya mengira peninjau akan menangkap.',
          'Perbandingan ini juga tidak boleh berubah menjadi alat menghukum. Kalau setiap kesalahan berujung pada mencari nama, orang akan berhenti mengaku memakai asisten, dan kode yang paling perlu diperiksa justru datang tanpa keterangan. Nama di riwayat berguna untuk tahu siapa yang bisa menjelaskan.',
          'Satu batas lagi: jangan menandatangani yang di luar kemampuanmu. Kalau usulannya menyentuh kriptografi atau hitungan pajak yang tidak kamu kuasai, membaca tiga kali pun belum cukup. Cari orang yang bisa ikut meneken.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w50-04-kode-yang-rapi-pasti-benar',
    title: 'Mitos: Kodenya Rapi, Berarti Isinya Benar',
    excerpt: 'Nama variabel yang bagus memudahkan kita membaca, tetapi tidak menjamin hitungannya tepat. Kenali kenapa kerapian menurunkan kewaspadaan.',
    tags: ['Asisten AI', 'Membaca kode'],
    lead: 'Undangan pernikahan bisa dicetak timbul, memakai kertas mahal, dengan alamat gedung yang salah. Tamunya tersesat dengan sangat elegan.',
    sections: [
      { id: 'terasa', title: 'Kenapa kita percaya pada yang rapi', body:
        p('Kepercayaan ini punya asal yang masuk akal. Selama kode ditulis tangan, kerapian adalah jejak perhatian. Orang yang sempat memilih nama yang tepat biasanya juga sempat memikirkan isinya. Sebaliknya, variabel bernama ' + c('x2_baru') + ' memberi tahu bahwa penulisnya sedang terburu-buru, dan kamu otomatis membaca lebih pelan.',
          'Pada kode yang dihasilkan asisten AI, hubungan itu putus. Kerapian keluar dengan sendirinya, entah isinya tepat atau meleset. Kamu masih memakai tanda lama untuk barang yang dibuat dengan cara baru.') },
      { id: 'contoh', title: 'Tampan, dan keliru', body:
        p('Lihat potongan untuk aplikasi parkir ini. Aturannya, tertulis di papan gerbang: jam pertama Rp5.000, setiap jam berikutnya Rp3.000, dan bagian jam dihitung satu jam.') +
        pre('/** Menghitung tarif parkir berdasarkan durasi. */\nfunction hitungTarifParkir(durasiMenit) {\n  const TARIF_JAM_PERTAMA = 5000;\n  const TARIF_JAM_BERIKUTNYA = 3000;\n  const totalJam = Math.floor(durasiMenit / 60);\n  const jamBerikutnya = Math.max(0, totalJam - 1);\n  return TARIF_JAM_PERTAMA + jamBerikutnya * TARIF_JAM_BERIKUTNYA;\n}') +
        p('Dokumentasinya ada. Konstanta punya nama. Bahkan nilai negatif dicegah. Sekarang masukkan mobil yang parkir 90 menit. ' + c('Math.floor(1.5)') + ' menghasilkan 1, jadi tarifnya Rp5.000. Papan di gerbang bilang Rp8.000, karena setengah jam yang tersisa dihitung penuh. Yang dibutuhkan adalah ' + c('Math.ceil') + '.',
          'Matamu mungkin melewati baris itu tanpa tersangkut. Kata “floor” terlihat wajar di tengah hitungan jam. Semua yang di sekelilingnya tertib, jadi satu kata yang salah ikut terlihat tertib.') +
        p('Coba bayangkan bug yang sama di dalam kode yang acak-acakan, dengan variabel bernama a dan b. Kamu mungkin akan menelusurinya satu per satu karena terpaksa. Bentuk yang bersih membuatmu merasa sudah paham sebelum benar-benar menghitung. Perasaan paham itulah yang perlu dicurigai, sebab ia datang dari kelancaran membaca, dan kelancaran membaca tidak pernah menghitung apa pun.') },
      { id: 'biaya', title: 'Yang dibayar oleh mitos ini', body:
        p('Biaya pertama adalah waktu temu. Kode berantakan yang salah biasanya dicurigai sejak awal. Kode rapi yang salah justru dilewati saat orang mencari sumber masalah, sebab “bagian itu kelihatannya baik-baik saja”.',
          'Biaya kedua adalah tinjauan yang berpindah fokus. Karena bentuknya sudah bagus, peninjau membahas hal sisa: urutan parameter, istilah, letak berkas. Diskusinya ramai, dan tidak ada yang bertanya apakah tarifnya sesuai papan.',
          'Biaya ketiga menumpuk di belakang. Komentar yang keliru tetapi meyakinkan akan dibaca orang lain sebagai dokumentasi, lalu dipakai untuk membuat laporan atau fitur berikutnya.') +
        p('Semua biaya itu tidak terlihat pada hari kodenya diterima. Yang terlihat hanya tinjauan yang cepat selesai dan pengelola parkir yang puas dengan demo. Selisihnya baru muncul ketika uang di laci dihitung dan tidak cocok dengan jumlah mobil yang keluar.') },
      { id: 'ganti', title: 'Pisahkan dua pertanyaan', body:
        p('Ganti mitos ini dengan dua penilaian yang berdiri sendiri: seberapa mudah dibaca, dan seberapa cocok dengan yang diminta.') +
        quad('Rapi dan benar berada di sumbu berbeda', 'Kotak yang disorot paling lama tersembunyi, karena tidak ada yang merasa perlu membukanya.',
          ['Salah', 'Benar'], ['Rapi', 'Berantakan'],
          [['Menipu', 'Lolos dibaca, ketahuan dari keluhan'], ['Idaman', 'Mudah diubah nanti'], ['Mencolok', 'Cepat dicurigai'], ['Kusam', 'Jalan, perlu dirapikan']], 0) +
        p('Untuk menilai sumbu mendatar, bentuk kode tidak bisa membantu. Kamu butuh pembanding dari luar kode. Caranya:') +
        ol('Baca kalimat aturannya dari sumber asli, jangan dari komentar di dalam kode.',
          'Pilih satu contoh yang angkanya tidak bulat. Sembilan puluh menit lebih berguna daripada enam puluh.',
          'Hitung jawabannya di kertas.',
          'Jalankan kodenya dan bandingkan.') +
        p('Urutan ketiga dan keempat jangan ditukar. Kalau hasil kode dilihat lebih dulu, kertasmu akan ikut setuju.') +
        p('Cara ini cepat karena kamu hanya butuh satu contoh yang tepat. Untuk potongan harga, pilih belanja yang jumlahnya ganjil. Untuk jadwal, pilih acara yang melewati tengah malam. Untuk pembagian tagihan, pilih tiga orang yang membagi seratus ribu. Angka yang tidak habis dibagi memaksa kode memperlihatkan cara pembulatannya, dan di sanalah selisih kecil biasanya mulai menumpuk.') },
      { id: 'benar', title: 'Kapan kerapian memang petunjuk', body:
        p('Kerapian tetap berharga. Kode dengan nama yang jujur memperpendek jarak antara kamu dan kesalahannya. Bug tarif parkir tadi bisa ditemukan dalam satu menit karena ' + c('totalJam') + ' memang bernama ' + c('totalJam') + '.',
          'Kerapian juga masih bisa menjadi tanda perhatian bila kamu tahu cara pembuatannya. Dari rekan yang kamu kenal menulis pelan-pelan dan menyertakan contoh kasus, bentuk yang bersih memang sejalan dengan isi yang dipikirkan.',
          'Jadi pakai kerapian sebagai undangan untuk membaca. Ketika sebuah potongan tampak terlalu meyakinkan, jadikan itu alasan untuk mengambil satu angka ganjil dan kertas kosong. Kalau hasilnya cocok, kamu mendapat kode yang bagus dan bukti kecil bahwa ia memang bagus.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w50-05-membaca-kode-keras-keras',
    title: 'Membaca Kode Keras-Keras Sebelum Menekan Terima',
    excerpt: 'Cara empat langkah untuk memeriksa usulan asisten AI dengan suara pelan, dikerjakan penuh pada satu fungsi ongkos kirim yang tampak baik-baik saja.',
    tags: ['Asisten AI', 'Membaca kode'],
    lead: 'Mata pandai melompat. Mulut tidak. Karena itu, salah satu alat periksa termurah untuk kode yang tidak kamu tulis sendiri adalah suaramu.',
    sections: [
      { id: 'cara', title: 'Empat langkahnya', body:
        ol(b('Tahan jarimu.') + ' Biarkan usulan tetap abu-abu, atau simpan di luar cabang utama kalau sudah telanjur diterima.',
          b('Jelaskan tiap baris dengan kata sendiri.') + ' Suara pelan sudah cukup. Dilarang membaca simbolnya satu per satu; sebutkan artinya.',
          b('Berhenti di tempat kamu tersendat.') + ' Jangan lanjut sebelum tahu apa yang membuatmu tersendat.',
          b('Putuskan:') + ' terima, ubah, atau tolak.') +
        p('Aturan pada langkah kedua yang membuat latihan ini bekerja. “Kalau berat lebih dari satu” hanya mengulang kode. “Paket di atas satu kilo kena tambahan” adalah pengertian. Kalau kalimatmu masih berbunyi seperti kode, kamu belum menerjemahkannya.') +
        p('Bayangkan pendengarmu adalah kasir toko, seseorang yang hafal aturannya dan tidak bisa membaca kode. Pilihan pendengar ini membantu. Ia tidak akan terkesan oleh istilah teknis, dan ia akan langsung menyela kalau kalimatmu bertentangan dengan yang ia lakukan setiap hari.') },
      { id: 'bahan', title: 'Bahan latihannya', body:
        p('Aturan ongkos kirim sebuah toko kue: satu kilogram pertama Rp10.000, setiap kilogram berikutnya Rp4.000 dengan pembulatan ke atas. Pesanan mulai Rp200.000 gratis ongkir. Asisten mengusulkan ini:') +
        pre('function ongkosKirim(beratKg, totalBelanja) {\n  if (totalBelanja > 200000) return 0;\n  const tambahan = Math.ceil(beratKg - 1);\n  return 10000 + tambahan * 4000;\n}') +
        p('Bacalah dulu diam-diam. Kemungkinan besar kamu mengangguk. Sekarang ulangi dengan suara.') },
      { id: 'suara', title: 'Mengucapkannya baris demi baris', body:
        story('Suara yang keluar', 'Tersendat adalah hasil yang dicari. Itu tempat pertanyaanmu bersembunyi.',
          { at: 'Baris 1', title: '“Butuh berat dan total belanja”', text: 'Berat dalam kilo. Total sebelum atau sesudah diskon? Tidak tertulis.', tag: 'tersendat' },
          { at: 'Baris 2', title: '“Belanja di atas dua ratus ribu, gratis”', text: 'Di atas? Aturannya bilang mulai dua ratus ribu. Yang belanja tepat segitu tetap ditagih.', tag: 'salah', mood: 'down' },
          { at: 'Baris 3', title: '“Berat dikurangi satu, dibulatkan ke atas”', text: 'Untuk 2,3 kilo hasilnya 2. Cocok. Untuk setengah kilo? Minus setengah, dibulatkan ke atas.', tag: 'periksa' },
          { at: 'Baris 4', title: '“Sepuluh ribu ditambah tambahan”', text: 'Kalau tambahannya nol, sepuluh ribu. Masuk akal.', mood: 'up' }) +
        p('Baris ketiga layak dikejar. Untuk 0,5 kilogram, ' + c('Math.ceil(-0.5)') + ' menghasilkan nol negatif di JavaScript, dan ongkosnya tetap Rp10.000. Aman, tetapi secara kebetulan. Kalau berat kosong terisi 0, hasilnya minus satu dan ongkosnya menjadi Rp6.000. Itu data yang seharusnya ditolak sejak awal.') +
        p('Lihat bahwa tiga dari empat baris menghasilkan pertanyaan, padahal fungsinya cuma empat baris. Itu jumlah yang wajar untuk kode yang membawa aturan toko. Kalau kamu mendapat angka nol pada bacaan pertama, ulangi sekali lagi dengan lebih pelan.') },
      { id: 'putuskan', title: 'Dari tersendat menjadi keputusan', body:
        table(['Tersendat di', 'Kamu cari tahu', 'Keputusan'],
          ['Total sebelum atau sesudah diskon', 'Tanya pemilik toko', 'Tulis di nama parameter'],
          ['Tepat Rp200.000', 'Baca ulang aturannya', 'Ubah menjadi ' + c('>=')],
          ['Berat nol atau minus', 'Dari mana beratnya diisi?', 'Tolak dengan pesan jelas']) +
        p('Hasil akhirnya sedikit lebih panjang dan jauh lebih bisa kamu pertanggungjawabkan:') +
        pre('function ongkosKirim(beratKg, totalSetelahDiskon) {\n  if (beratKg <= 0) throw new Error("Berat belum diisi");\n  if (totalSetelahDiskon >= 200000) return 0;\n  const kiloTambahan = Math.max(0, Math.ceil(beratKg - 1));\n  return 10000 + kiloTambahan * 4000;\n}') +
        p('Tiga perubahan kecil, semuanya lahir dari kalimat yang macet di tengah jalan. Tidak satu pun berasal dari pengetahuan khusus tentang JavaScript.') +
        p('Bandingkan dengan cara biasa. Kalau usulan pertama langsung diterima, pembeli yang belanja tepat dua ratus ribu akan menagih gratis ongkirnya lewat pesan, dan kamu baru membuka fungsi ini berminggu-minggu kemudian tanpa ingat apa-apa. Dengan membacanya keras-keras, percakapan yang sama berlangsung sekarang, di kepalamu sendiri, dan hanya memakan beberapa menit.') },
      { id: 'pakai', title: 'Supaya bertahan lebih dari sehari', body:
        p('Kamu akan malu melakukannya di ruangan terbuka. Berbisik boleh, mengetik penjelasannya di catatan juga boleh. Yang penting kalimatnya selesai, sebab pikiran yang tidak diselesaikan selalu terasa lebih jelas daripada kenyataannya.') +
        checks('Sebelum menekan terima',
          'Setiap baris sudah kuucapkan dengan kata yang dipahami orang di luar tim.',
          'Aku tahu satuan setiap angka: kilo, hari, rupiah, persen.',
          'Setiap kata “di atas”, “sampai”, dan “mulai” sudah kucocokkan dengan aturan aslinya.',
          'Tempat aku tersendat sudah dijawab atau sudah menjadi pertanyaan untuk seseorang.') +
        p('Catat juga berapa kali kamu tersendat hari itu. Angka itu hanya untukmu. Kalau selalu nol, mungkin kodenya sangat mudah, atau kamu kembali membaca simbol. Untuk baris impor dan kode yang kamu sendiri sudah hafal bentuknya, lewati saja latihan ini. Simpan suaramu untuk fungsi yang menyebut angka, tanggal, atau uang.') +
        p('Kalau ada rekan yang bersedia, bacakan kepadanya. Ia tidak perlu paham kodenya. Kehadiran pendengar saja sudah membuatmu enggan melompati kalimat yang belum selesai.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w50-06-reaksi-pertama-melihat-kode-muncul',
    title: 'Kagum, Curiga, atau Langsung Tab: Apa Reaksi Pertamamu?',
    excerpt: 'Reaksimu saat alat menuliskan kode yang baru ada di kepalamu bisa bercerita banyak. Empat pertanyaan untuk membacanya, dan satu langkah kecil.',
    tags: ['Refleksi', 'Asisten AI'],
    lead: 'Ingat pertama kali kode muncul mendahului jarimu. Sebelum sempat berpikir, tubuhmu sudah memutuskan sesuatu: mencondong ke layar, atau mundur sedikit.',
    sections: [
      { id: 'ingat', title: 'Kembali ke detik itu', body:
        p('Reaksi pertama sulit dibuat-buat, jadi ia bahan refleksi yang bagus. Tidak ada reaksi yang lebih terhormat daripada yang lain. Orang yang kagum bisa ceroboh, orang yang curiga bisa melewatkan bantuan yang baik.',
          'Ambil kertas dan jawab empat pertanyaan di bawah. Pakai kejadian nyata yang masih kamu ingat, lengkap dengan apa yang sedang kamu kerjakan waktu itu. Kalau belum pernah memakai asisten kode, pakai pengalaman lain: aplikasi peta yang memilihkan jalan, atau ponsel yang menebak kata berikutnya.') },
      { id: 'satu', title: 'Apa yang kamu rasakan lebih dulu?', body:
        dots('Empat reaksi dan yang biasanya mengikutinya', 'Titiknya gambaran seberapa besar godaan untuk berhenti memeriksa, tanpa pengukuran.',
          ['Kagum', 4, 'Kamu ingin melihat seberapa jauh ia bisa. Isinya belakangan.'],
          ['Lega', 5, 'Tugas yang menjemukan pergi. Bertanya terasa merusak suasana.'],
          ['Terancam', 3, 'Kamu mencari kesalahan untuk ditertawakan, atau ikut ngebut.'],
          ['Curiga', 1, 'Kamu membaca teliti, kadang sampai menolak yang sudah benar.']) +
        p('Rasa lega patut diawasi karena ia paling ramah. Kamu merasa sudah lama menunggu bantuan ini, dan tidak ada orang yang memeriksa hadiah dengan teliti di depan pemberinya.') +
        p('Perhatikan juga apakah reaksimu berubah menurut jenis tugas. Banyak orang lega ketika alat menulis formulir, lalu terancam ketika alat yang sama menulis bagian yang menjadi keahliannya. Perbedaan itu menunjukkan di mana kamu menaruh harga dirimu, dan di sana penilaianmu paling mudah miring ke salah satu arah.') },
      { id: 'dua', title: 'Apa yang kamu lakukan pada menit berikutnya?', body:
        p('Perasaan memberi warna, tindakan yang meninggalkan jejak. Coba cocokkan ingatanmu:') +
        ul(b('Langsung menerima.') + ' Kemungkinan besar kodenya sudah sesuai bayanganmu, atau kamu belum punya bayangan sama sekali. Dua keadaan itu terasa sama dari dalam, padahal risikonya sangat berbeda.',
          b('Menerima, lalu membaca.') + ' Cukup baik, dengan satu catatan. Kode yang sudah masuk terasa seperti milik sendiri dan lebih sulit kamu buang.',
          b('Membaca, lalu menerima sebagian.') + ' Kamu memperlakukannya sebagai bahan. Biasanya ini tanda bahwa kamu sudah tahu tujuanmu sebelum usulan datang.',
          b('Menghapus dan menulis sendiri.') + ' Tanyakan alasannya. Kalau kodenya keliru, itu keputusan. Kalau kodenya benar dan kamu hanya tidak rela, itu juga jawaban yang jujur untuk dicatat.') +
        p('Tidak ada urutan yang wajib. Yang layak kamu cari adalah apakah tindakanmu dipilih atau terjadi begitu saja. Orang yang sengaja menerima dulu supaya bisa menjalankannya sedang memakai cara kerja. Orang yang baru sadar sudah menerima setelah kodenya jalan sedang mengikuti kebiasaan jarinya. Dari luar keduanya tampak serupa.') },
      { id: 'tiga', title: 'Bisakah kamu mengingat isinya sekarang?', body:
        p('Pilih satu potongan yang kamu terima baru-baru ini. Tanpa membuka editor, ceritakan apa yang dilakukannya dan satu keadaan ketika ia akan gagal.') +
        iceberg('Potongan kode yang kamu terima', 'Pertanyaan ini mencari tahu seberapa banyak bagian bawah yang ikut kamu bawa.', 'Fiturnya jalan dan tiketnya tutup',
          'Aturan yang diandaikan oleh kodenya', 'Keadaan ketika hasilnya salah', 'Alasan cara ini dipilih, dan cara lain yang tidak') +
        p('Kalau kamu lancar menceritakannya, reaksi pertamamu tidak merugikan, apa pun bentuknya. Kalau kamu hanya ingat bahwa itu jalan, ada jarak antara yang kamu kirim dan yang kamu mengerti. Jarak seperti itu normal pada kode yang jarang disentuh. Pada bagian yang memegang uang atau data orang, jarak itu perlu ditutup.') },
      { id: 'empat', title: 'Bagian mana yang ingin tetap kamu rasakan?', body:
        p('Pertanyaan terakhir lebih lembut. Kadang yang mengganggu dari kode yang muncul sendiri adalah hilangnya kesenangan: momen ketika potongan-potongannya mulai cocok di kepala. Kalau kamu merasakan kehilangan itu, jangan ditertawakan. Rasa senang adalah alasan banyak orang bertahan di pekerjaan ini.',
          'Sebaliknya, kalau kamu merasa bebas karena tidak lagi mengurusi bagian yang membosankan, catat ke mana kebebasan itu pergi. Kebebasan yang langsung diisi dengan pekerjaan lebih banyak biasanya habis tanpa terasa.') +
        p('Tulis satu kegiatan yang ingin tetap kamu rasakan, sekecil apa pun, dan ingat jawaban itu ketika membagi pekerjaan esok hari.') },
      { id: 'langkah', title: 'Satu langkah dari jawabanmu', body:
        p('Lihat jawaban nomor tiga, lalu pilih sesuai keadaanmu.') +
        table(['Yang kamu temukan', 'Langkah berikutnya'],
          ['Isinya masih kuingat', 'Pertahankan caramu. Ajarkan ke satu rekan.'],
          ['Hanya ingat bahwa itu jalan', 'Buka satu berkas, baca sepuluh menit, tulis dua kalimat penjelasan.'],
          ['Belum pernah mencoba karena enggan', 'Coba pada proyek mainan, dan catat reaksimu sebelum menilainya.'],
          ['Menolak hampir semuanya', 'Terima satu usulan untuk tugas menjemukan, lalu periksa seperti biasa.']) +
        p('Cukup satu baris untuk hari ini. Reaksi pertama akan datang lagi besok, mungkin dalam bentuk yang sama. Yang bisa kamu latih adalah jeda satu tarikan napas di antara reaksi itu dan jarimu.') },
    ],
  },
];
