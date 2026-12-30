import { p, ul, b, h3, table, fig, node, arr, row, story, vs, checks, chat, iceberg, anatomy, quad, screens, dots, quote } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w12-19-satu-ulasan-bintang-dua-yang-jujur',
    title: 'Satu Ulasan Bintang Dua yang Jujur',
    excerpt: 'Belasan bintang lima membuatmu senang tanpa memberi pekerjaan. Satu bintang dua dari orang asing bisa memberi tahu persis di langkah mana aplikasimu ditinggalkan.',
    tags: ['Umpan balik', 'Pengguna'],
    lead: 'Pujian dari teman menghangatkan hari. Untuk tahu apa yang harus dibetulkan besok pagi, kamu butuh seseorang yang tidak berutang keramahan kepadamu.',
    sections: [
      { id: 'timbangan', title: 'Tiga belas pujian dan satu kejadian', body:
        p('Anggap kamu merilis aplikasi untuk kader posyandu. Mereka menimbang balita, mengetik beratnya, dan aplikasi menggambar kurva pertumbuhannya. Beberapa hari kemudian ada empat belas ulasan. Tiga belas bintang lima, dan kamu mengenali hampir semua namanya. “Keren!” “Sukses terus!” “Sangat bermanfaat.”',
          'Yang keempat belas bintang dua, dari nama yang asing.') +
        quote('“Kurvanya bagus, ibu-ibu jadi paham. Tapi kolom beratnya kecil sekali. Tangan kiri saya pegang bayi, bayinya gerak terus, salah pencet jadi 98 kilo. Akhirnya saya tulis di buku dulu, malamnya baru dipindah.”') +
        p('Coba bandingkan isinya. Tiga belas ulasan pertama tidak menyebut satu pun tindakan. Ulasan terakhir menyebut tugas, keadaan tangan, kesalahan yang muncul, dan jalan keluar yang dipilih. Nilainya paling rendah, isinya paling lengkap.') },
      { id: 'bekerja', title: 'Kenapa orang yang kesal bisa paling berguna', body:
        p('Pengulas ini mengakui bahwa kurvanya membantu. Artinya ia sampai ke bagian yang paling kamu banggakan. Ia tidak menolak gagasan aplikasinya, ia tersandung di jalan menuju ke sana. Orang seperti ini dekat sekali dengan menjadi pengguna tetap.',
          'Ia juga sudah mengeluarkan tenaga. Menulis tiga kalimat setelah seharian menimbang anak orang lain tidak mudah. Kebanyakan orang yang kecewa cukup menutup aplikasi, lalu kembali ke buku tanpa memberi kabar.',
          'Pujian teman tetap punya tempat. Hanya saja, pertanyaan yang mereka jawab adalah “apakah kamu mendukungku?”. Pertanyaan yang kamu perlukan sekarang berbeda: “apakah ini bekerja saat dipakai sungguhan?”') +
        dots('Apa yang bisa kamu kerjakan dari sebuah ulasan', 'Perbandingan kasar. Titik menunjukkan seberapa jelas langkah berikutnya, terlepas dari jumlah bintangnya.',
          ['“Keren, sukses!”', 1, 'Menambah semangat, tanpa petunjuk'],
          ['“Jelek, hapus.”', 1, 'Menyakitkan, juga tanpa petunjuk'],
          ['“Kurang fitur grafik”', 2, 'Ada keinginan, belum ada kejadian'],
          ['“Salah pencet saat gendong bayi”', 5, 'Bisa diulangi sore ini juga']) +
        p('Ada satu keuntungan lain. Orang asing tidak tahu apa yang ingin kamu buat, jadi ia hanya bisa menilai apa yang benar-benar ada di tangannya. Temanmu, yang sudah mendengar rencanamu berbulan-bulan, akan mengisi kekurangan aplikasi itu dengan penjelasanmu. Kader di balai desa tidak punya bekal tersebut.') },
      { id: 'meja', title: 'Meja kerjamu menyembunyikan masalahnya', body:
        p('Kenapa kolom kecil itu lolos selama berbulan-bulan? Karena kamu mengujinya sambil duduk, dengan dua tangan, pada HP yang tergeletak di meja. Kamu mengetik angka yang sudah kamu hafal. Tidak ada bayi, tidak ada antrean, tidak ada ibu yang bertanya.',
          'Tidak ada kode yang salah di sana. Angka 98 diterima karena kolom itu memang menerima angka. Yang keliru adalah anggapan tentang keadaan orang yang memegangnya, dan anggapan tidak pernah muncul di laporan kerusakan.') +
        vs('Keadaan yang berbeda, aplikasi yang sama', 'Saat kamu menguji', 'Saat dipakai',
          ['Dua tangan bebas', 'Satu tangan menahan bayi'],
          ['Mata tertuju ke layar', 'Mata ke jarum timbangan'],
          ['Mengisi satu contoh', 'Mengisi puluhan anak berturut-turut'],
          ['Salah ketik, langsung dihapus', 'Salah ketik, anak berikutnya sudah naik']) },
      { id: 'tanggapan', title: 'Dari ulasan ke perbaikan', body:
        p('Godaan pertama adalah menambal gejalanya: perbesar kolomnya, selesai. Mungkin itu cukup. Sebelum memutuskan, coba dulu mengisi satu data dengan satu tangan sambil menggendong sesuatu yang berat. Kamu mungkin menemukan bahwa papan tik angka menutupi tombol simpan, atau bahwa angka 98 seharusnya memancing pertanyaan “yakin?”.',
          'Perbaikan yang lahir dari kejadian biasanya lebih kecil dan lebih tepat daripada perbaikan yang lahir dari rapat. Di sini barangkali hanya tiga hal: tombol angka besar, pemeriksaan batas berat yang wajar, dan tombol simpan di jangkauan jempol.',
          'Setelah itu balas ulasannya. Ucapkan terima kasih, sebutkan apa yang berubah, lalu berhenti. Jangan meminta bintangnya dinaikkan. Orang itu sudah memberimu sesuatu yang lebih mahal daripada bintang.') },
      { id: 'batas', title: 'Tidak setiap bintang dua layak diikuti', body:
        p('Ada ulasan rendah yang datang dari orang yang mencari aplikasi lain. Ada yang marah karena internetnya putus. Ada juga yang kasar tanpa menyebut apa pun. Kamu boleh membacanya, mencatat polanya, lalu melanjutkan hari.',
          'Hati-hati pula dengan kebalikannya: menuruti setiap saran pengulas yang baik. Ia ahli tentang kejadian yang dialaminya. Obatnya tetap tugasmu. Kalau ia menulis “tambahkan input suara”, yang pasti benar adalah tangannya penuh. Input suara baru satu dari beberapa kemungkinan jawaban, dan di balai yang ramai dengan tangis bayi mungkin yang paling buruk.',
          'Jadi, buka ulasan yang selama ini kamu lewati. Cari kalimat yang berisi kejadian, lalu tulis ulang tanpa kata sifat: siapa, sedang apa, berhenti di mana, dan pindah ke apa. Kalau empat hal itu terisi, kamu baru saja menerima laporan pengujian dari lapangan, gratis, dari orang yang hampir bertahan.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w12-20-bintang-dua-yang-belum-kamu-buka',
    title: 'Bintang Dua Itu Sudah Kamu Lihat, tetapi Belum Kamu Buka',
    excerpt: 'Ada ulasan yang sengaja kamu lewati sejak kemarin. Apa yang sebenarnya kamu hindari, dan cara membacanya dalam sepuluh menit tanpa merusak sisa harimu.',
    tags: ['Umpan balik', 'Emosi kerja'],
    lead: 'Notifikasinya masih ada. Jempolmu sudah tiga kali menggulir melewatinya. Kamu tahu isinya tidak enak, dan justru karena itu kamu terus memikirkannya.',
    sections: [
      { id: 'potongan', title: 'Hanya setengah kalimat yang terlihat', body:
        p('Aplikasimu menampilkan jadwal bus kota. Di halaman toko aplikasi, ulasan terbaru terpotong di layar: “Saya sudah lari ke halte, ternyata...” Dua bintang. Untuk membaca lanjutannya kamu harus menekan “selengkapnya”.',
          'Kamu tidak menekannya. Kamu menjawab ulasan bintang lima di bawahnya dengan tiga emoji. Kamu membuka kode, merapikan jarak antartombol, lalu kembali ke halaman ulasan dan sekali lagi melewati yang satu itu.') +
        screens('Tiga layar yang kamu buka pagi ini', 'Dua yang pertama terasa produktif. Yang ketiga menunggu.',
          { name: 'Pujian', state: 'ok', text: 'Mantap, lanjutkan!', button: 'Balas' },
          { name: 'Kode', state: 'loading', text: 'Merapikan jarak tombol' },
          { name: 'Yang dilewati', state: 'error', text: 'Sudah lari ke halte, ternyata...', button: 'Selengkapnya' }) },
      { id: 'hindari', title: 'Apa yang sebenarnya kamu hindari', body:
        p('Yang menakutkan jarang isi ulasannya. Kamu takut pada kesimpulan yang akan kamu tarik sendiri: berbulan-bulan kerja ternyata tidak cukup baik. Selama ulasan itu tertutup, kesimpulan itu belum resmi.',
          'Sayangnya, ulasan yang tertutup tidak benar-benar diam. Setengah kalimat memberi ruang bagi imajinasimu untuk mengisi sisanya, dan biasanya isian itu lebih buruk daripada aslinya. Kamu membayangkan “aplikasi sampah”. Aslinya mungkin berbunyi “ternyata jadwal hari libur beda”.',
          'Ada harga lain yang lebih nyata. Selama kamu menunda, orang berikutnya juga lari ke halte.') +
        p('Ada pula alasan yang lebih halus. Selama belum dibaca, keluhan itu belum menjadi tanggung jawabmu. Begitu kamu tahu jadwal hari libur keliru, kamu harus memutuskan apakah mau membetulkannya hari ini. Sebagian dari rasa enggan itu sebenarnya rasa enggan menambah pekerjaan saat kamu sudah lelah. Mengenali hal ini membantu, karena obatnya berbeda: kamu butuh tidur dan daftar tugas yang lebih pendek, dan ulasannya tetap bisa dibaca.') },
      { id: 'tanda', title: 'Tanda bahwa kamu sedang menghindar', body:
        ul('Kamu tahu persis berapa bintangnya, tetapi tidak tahu isinya.',
          'Kamu tiba-tiba rajin mengerjakan hal kecil yang tidak diminta siapa pun.',
          'Kamu sudah menyiapkan pembelaan (“pasti HP-nya jadul”) untuk keluhan yang belum dibaca.',
          'Kamu menceritakan pujian ke teman, lalu menyebut “ada satu yang rese” sambil tertawa.') +
        p('Tanda ketiga paling berbahaya. Pembelaan yang dibuat lebih dulu akan ikut membaca bersamamu. Matamu mencari kalimat yang cocok dengannya, lalu melompati sisanya.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Atur supaya membacanya menjadi kegiatan kecil yang punya awal dan akhir. Pilih waktu yang netral, misalnya setelah makan siang. Jangan tepat sebelum tidur, dan jangan saat kamu baru saja bertengkar dengan urusan lain.') +
        story('Membaca satu ulasan', 'Contoh pembagian waktu. Yang penting urutannya: baca, catat, baru menilai.',
          { at: 'Menit 0', title: 'Buka dan baca habis', text: 'Sekali jalan, tanpa mengetik balasan.' },
          { at: 'Menit 2', title: 'Letakkan HP', text: 'Berdiri, ambil minum. Kaget itu wajar.', mood: 'down' },
          { at: 'Menit 4', title: 'Baca lagi, cari kejadian', text: 'Sedang apa, di mana, lalu apa.' },
          { at: 'Menit 7', title: 'Salin satu kalimat', text: 'Fakta saja, tanpa kata sifat.', mood: 'up' },
          { at: 'Menit 10', title: 'Tutup', text: 'Tentukan jam untuk mencobanya sendiri.', mood: 'up' }) +
        p('Kalimat salinannya bisa seperti ini: “Hari libur nasional, aplikasi menampilkan jadwal hari kerja, orang itu lari dan busnya tidak ada.” Perhatikan bahwa penilaian tentang dirimu tidak ikut tersalin. Yang tersisa hanyalah pekerjaan.',
          'Balasan bisa menunggu sampai kamu sudah mengulangi kejadiannya. Balasan yang ditulis pada menit kedua hampir selalu berisi penjelasan, dan orang yang berdiri di halte kosong tidak sedang mencari penjelasan.') +
        p('Kalau membaca sendirian terasa berat, minta seseorang membacakannya untukmu. Kalimat yang diucapkan dengan suara biasa terdengar jauh lebih datar daripada kalimat yang kamu bayangkan sedang diteriakkan. Setelah itu tukar peran: kamu yang membacakan, ia yang mencatat kejadiannya. Dua orang lebih sulit tergoda untuk langsung membela diri.',
          'Jadikan jadwal tetap kalau ulasan mulai rutin datang, misalnya setiap selesai makan siang pada hari Senin dan Kamis. Kebiasaan yang punya jam tidak perlu ditopang keberanian. Kamu tinggal datang, membaca, menyalin, lalu pergi.') },
      { id: 'jangan', title: 'Kalau memang isinya cuma marah', body:
        p('Kadang kamu memberanikan diri, menekan “selengkapnya”, dan isinya benar-benar hanya makian. Itu juga jawaban. Kamu sekarang tahu tidak ada yang bisa dikerjakan darinya, dan kepalamu berhenti mengarang kelanjutannya.',
          'Laporkan kalau melanggar aturan toko aplikasi, lalu tinggalkan. Kamu tidak wajib menyerap semuanya demi terlihat dewasa. Kalau ulasan yang masuk memang banyak dan kasar, minta satu rekan menyaring lebih dulu dan meneruskan hanya yang menyebut kejadian.',
          'Untuk kebanyakan aplikasi kecil, yang kamu temui akan lebih lunak daripada bayanganmu. Seseorang sedang terburu-buru, percaya pada layarmu, dan kecewa. Ia berharap ada yang mendengar. Kebetulan orang itu kamu, dan kamu bisa memperbaikinya sebelum hari libur berikutnya.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w12-21-kritik-terbaik-dari-yang-mencoba',
    title: 'Kritik Terbaik Datang dari Orang yang Sempat Mencoba',
    excerpt: 'Dua ulasan bisa sama-sama bintang satu dengan nilai yang sangat berbeda. Yang membedakan adalah seberapa jauh penulisnya berjalan sebelum akhirnya berhenti.',
    tags: ['Umpan balik', 'Pengujian'],
    lead: 'Sebelum bertanya apakah sebuah kritik itu benar, tanyakan dulu dari mana ia melihat. Orang di trotoar dan orang di dapur sama-sama boleh berpendapat tentang warungmu, tetapi mereka melihat hal yang berlainan.',
    sections: [
      { id: 'dua', title: 'Dua bintang satu', body:
        p('Kamu membuat aplikasi kasir untuk warung kelontong. Dua ulasan masuk pada hari yang sama, keduanya bintang satu.',
          '“Tampilannya norak, tidak profesional.” Itu yang pertama. Yang kedua: “Sudah saya pakai enam hari. Tiap ada yang beli rokok eceran saya bingung, stoknya per bungkus. Hari ketujuh balik ke buku.”',
          'Bintangnya sama, bobotnya jauh berbeda. Yang pertama menilai kesan. Yang kedua membawa enam hari pengalaman berjualan, dan menyebut titik di mana catatan aplikasi berhenti cocok dengan cara warung bekerja.') },
      { id: 'bagian', title: 'Bagian-bagian laporan yang baik', body:
        p('Kritik dari orang yang sempat mencoba punya bentuk yang bisa dikenali. Ia hampir selalu berisi keadaan, langkah, hambatan, dan pengganti.') +
        anatomy('Ulasan yang dibongkar', 'Empat bagian. Makin lengkap, makin mudah kamu mengulanginya.',
          ['Sudah saya pakai enam hari.', 'Seberapa jauh ia berjalan. Ini memberi bobot pada sisanya.'],
          ['Tiap ada yang beli rokok eceran', 'Keadaannya. Kamu tahu kapan masalah ini muncul.'],
          ['saya bingung, stoknya per bungkus.', 'Hambatannya, disebut tanpa istilah teknis.'],
          ['Hari ketujuh balik ke buku.', 'Penggantinya. Inilah pesaingmu yang sebenarnya.']) +
        p('Bagian terakhir sering diabaikan, padahal paling jujur. Pengganti memberi tahu standar yang harus kamu lampaui. Aplikasi kasirmu tidak sedang bersaing dengan aplikasi kasir lain. Lawannya buku tulis yang bisa mencatat “rokok 2 batang” tanpa bertanya apa-apa.') +
        p('Kamu juga bisa memakainya untuk melengkapi laporan yang belum utuh. Kalau seseorang hanya menulis “stoknya kacau”, balas dengan menanyakan bagian yang hilang. “Barang apa yang sedang dijual waktu itu?” mengisi keadaan. “Setelah itu dicatat di mana?” mengisi pengganti. Dua pertanyaan pendek sering cukup untuk mengubah keluhan yang kabur menjadi sesuatu yang bisa kamu ulangi.') },
      { id: 'alasan', title: 'Kenapa kedalaman pemakaian penting', body:
        p('Setiap aplikasi punya lapisan. Ada kesan pertama, ada percobaan pertama, ada pemakaian sehari-hari. Masalah pada setiap lapisan hanya bisa dilihat oleh orang yang sampai ke sana.') +
        fig('Siapa bisa melihat apa', 'Orang yang berhenti lebih awal tidak salah. Ia hanya tidak sempat melihat bagian yang lebih dalam.',
          row(node('Melihat sekilas', 'Kesan, nama, gambar'), arr('memasang'), node('Mencoba sekali', 'Pendaftaran, langkah pertama'), arr('mengandalkan'), node('Memakai berhari-hari', 'Kecocokan dengan hidupnya', true))) +
        p('Karena itu kritik yang dangkal tetap berguna untuk lapisannya sendiri. Kalau puluhan orang bilang tangkapan layarnya membingungkan, halaman tokomu yang perlu dibenahi. Kekeliruannya terjadi saat komentar tentang kesan dipakai untuk mengubah cara stok dihitung, atau sebaliknya.',
          'Sebelum menimbang isi, tempatkan dulu penulisnya pada lapisan yang tepat.') },
      { id: 'penjahit', title: 'Penjahit sudah lama tahu', body:
        p('Seorang penjahit mendengar dua macam komentar tentang kebaya buatannya. Tamu pernikahan berkata, “Warnanya kurang cocok.” Pemakainya berkata, “Waktu saya angkat tangan untuk bersalaman, ketiaknya tertarik.”',
          'Komentar kedua hanya bisa datang dari orang yang memakai baju itu sampai acara selesai. Penjahit yang baik langsung minta pemakainya mengangkat tangan lagi di depan cermin. Ia tidak berdebat soal ukuran di catatannya. Ukurannya bisa benar dan bajunya tetap menarik.',
          'Hal yang sama berlaku untukmu: catatanmu mungkin bilang semua fungsi berjalan. Ulangi gerakannya, lalu lihat apa yang tertarik.') +
        p('Perhatikan pula urutannya. Penjahit meminta gerakannya diulang dulu, baru mengambil jarum. Kalau ia langsung melonggarkan jahitan berdasarkan kata “tertarik”, mungkin yang dibuka adalah bagian yang salah. Kritik yang bagus pun hanya memberi tempat untuk mulai memeriksa. Pekerjaan menemukan sebabnya tetap ada di tanganmu.') },
      { id: 'patah', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Ada tiga keadaan yang perlu diwaspadai.') +
        ul(`${b('Orang yang tidak pernah sampai mencoba.')} Kalau pembaca layar tidak bisa membuka halaman pendaftaran, penyandang tunanetra tidak akan menulis ulasan pemakaian. Diamnya mereka adalah masalah yang lebih besar, dan harus kamu cari sendiri.`,
          `${b('Pengguna lama yang sudah terbiasa.')} Ia mencoba paling dalam, tetapi sudah menyesuaikan diri dengan keanehan aplikasimu. Ia bisa menolak perbaikan yang justru dibutuhkan pendatang baru.`,
          `${b('Orang yang memakainya untuk tujuan lain.')} Seseorang mungkin memakai aplikasi kasir untuk mencatat utang keluarga. Keluhannya jujur dan rinci, hanya saja melayaninya berarti membuat produk yang berbeda.`) +
        p('Jadi, kedalaman memberi bobot, tidak otomatis memberi hak menentukan arah. Gunakan sebagai urutan membaca: mulai dari yang bercerita paling jauh.',
          'Untuk mencobanya, ambil lima masukan terakhir yang kamu terima. Di samping masing-masing tulis satu kata: sekilas, sekali, atau berhari-hari. Kalau tidak bisa menentukan, berarti ada satu pertanyaan yang layak kamu kirim balik: “Waktu itu sedang mengerjakan apa?”') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w12-22-mitos-cuma-satu-orang-yang-mengeluh',
    title: 'Mitos: “Cuma Satu Orang yang Mengeluh”',
    excerpt: 'Satu keluhan bisa berarti satu orang bermasalah, bisa juga satu dari banyak yang mau repot menulis. Jumlahnya tidak bisa membedakan, tetapi ada cara lain.',
    tags: ['Umpan balik', 'Pengambilan keputusan'],
    lead: '“Dari ratusan pendaftar, cuma satu yang protes.” Kalimat itu terdengar seperti perhitungan. Sebenarnya ia menyembunyikan satu anggapan yang jarang diperiksa: bahwa semua orang yang bermasalah akan bersuara.',
    sections: [
      { id: 'terasa', title: 'Kenapa terasa masuk akal', body:
        p('Sebuah sekolah membuka pendaftaran murid baru lewat formulir daring yang kamu buat. Satu orang tua menelepon: setelah mengunggah kartu keluarga, seluruh isian hilang. Petugas mencoba dari komputernya, lancar. Kesimpulan rapat pun cepat: satu orang, mungkin HP-nya.',
          'Naluri ini tidak bodoh. Waktumu terbatas, dan mengejar setiap keluhan akan membuatmu tidak pernah selesai. Menganggap satu suara sebagai pengecualian adalah cara wajar untuk menjaga jadwal. Lagi pula, kalau masalahnya besar, bukankah telepon akan terus berdering?') },
      { id: 'diam', title: 'Yang tidak menelepon', body:
        p('Coba bayangkan apa yang harus terjadi sebelum sebuah keluhan sampai ke mejamu. Orang itu mengalami masalahnya, menyadari bahwa itu bukan kesalahannya sendiri, menemukan nomor yang bisa dihubungi, punya waktu, dan percaya bahwa menelepon ada gunanya. Setiap syarat menyaring sebagian orang.') +
        iceberg('Satu telepon', 'Kita tidak tahu seberapa besar bagian bawahnya. Itulah masalahnya.', 'Satu orang tua menelepon sekolah',
          'Ada yang mengisi ulang dari awal sambil mengomel.',
          'Ada yang mengira dirinya salah pencet.',
          'Ada yang meminjam laptop tetangga.',
          'Ada yang datang langsung dan mengantre.',
          'Ada yang mendaftar ke sekolah lain.') +
        p('Mungkin saja bagian bawahnya kosong dan memang hanya satu orang yang terkena. Jumlah telepon tidak bisa memberi tahu. Angka “satu” cocok dengan kedua cerita.') },
      { id: 'harga', title: 'Harga dari kesimpulan yang terlalu cepat', body:
        p('Kalau kamu salah menganggapnya pengecualian, kerugiannya tidak kelihatan. Tidak ada peringatan, tidak ada catatan kerusakan, hanya jumlah pendaftar yang sedikit lebih rendah. Orang akan mencari sebabnya di spanduk, biaya, atau sekolah sebelah.',
          'Ada kerugian kedua. Orang yang menelepon tadi mendengar jawaban “di sini normal, Bu”. Ia belajar bahwa memberi kabar tidak ada gunanya. Tahun depan ia tidak akan menelepon, dan kamu kehilangan satu-satunya orang yang mau repot.') },
      { id: 'ganti', title: 'Ganti hitungan dengan pengulangan', body:
        p('Keyakinan yang lebih berguna: ' + b('satu keluhan adalah satu dugaan yang bisa diuji') + '. Kamu tidak perlu menebak berapa orang yang terkena. Kamu perlu tahu apakah kejadiannya bisa muncul lagi, dan dalam keadaan seperti apa.',
          'Untuk formulir tadi, pertanyaannya sederhana. Apakah orang tua itu memotret kartu keluarga langsung dari formulir? Kamera di sebagian HP memakan banyak memori. Sistem lalu bisa menutup halaman di belakangnya, dan saat kembali, formulir dimuat ulang dalam keadaan kosong. Petugas yang mengunggah berkas dari komputer tidak akan pernah melihatnya.') +
        table(['Hasil mengulangi', 'Artinya untukmu'],
          ['Terjadi di HP lain dengan langkah sama', 'Banyak orang mungkin terkena, dahulukan'],
          ['Hanya di HP dengan memori kecil', 'Hitung berapa penggunamu yang memakainya'],
          ['Terjadi kadang-kadang', 'Tambah catatan, minta keterangan lebih rinci'],
          ['Tidak pernah terjadi', 'Simpan, tandai, dan tunggu laporan kedua']) +
        p('Kalau pengulangannya berhasil di keadaan yang umum, kamu tidak perlu menunggu orang kedua menelepon. Kamu sendiri sudah menjadi orang kedua.') +
        p('Pengulangan juga mengubah percakapan di rapat. Tanpa itu, semua orang bertukar perkiraan: yang satu bilang jarang, yang lain bilang banyak, dan yang jabatannya paling tinggi biasanya menang. Setelah seseorang menunjukkan formulir yang kosong di layar HP, perdebatan itu berakhir. Yang tersisa hanya pertanyaan tentang kapan dan siapa yang membetulkan.',
          'Kamu juga bisa bertanya kepada petugas yang paling dekat dengan pengguna. Satpam atau staf tata usaha sering tahu berapa orang tua yang datang sambil membawa HP dengan wajah bingung. Mereka tidak melaporkannya karena tidak ada yang bertanya.') },
      { id: 'benar', title: 'Kapan mitos ini memang benar', body:
        p('Ada kalanya satu orang memang satu orang. Tandanya bisa dicari.') +
        ul('Masalahnya bergantung pada hal yang sangat khusus, seperti aplikasi pihak lain yang ia pasang sendiri.',
          'Kamu punya catatan setiap langkah, dan hampir semua orang yang mulai mengisi formulir sampai ke halaman akhir tanpa mengulang dari awal.',
          'Keluhannya tentang selera, dan orang lain secara terbuka menyukai hal yang sama.') +
        p('Perhatikan bahwa semua tanda itu berasal dari pemeriksaan. Kamu boleh sampai pada kesimpulan “cuma satu orang”, asalkan itu hasil akhirnya.',
          'Pertimbangkan pula akibatnya. Untuk keluhan yang menyangkut uang, keselamatan, atau data pribadi, satu kejadian sudah cukup untuk ditangani sampai tuntas. Satu orang yang menerima data anak orang lain tidak perlu menunggu teman.',
          'Lain kali kamu mendengar “cuma satu” di rapat, ajukan satu pertanyaan pendek: “Sudah ada yang mencoba mengulanginya dengan cara dia?” Kalau belum, rapatnya boleh lanjut ke topik lain sementara seseorang mengambil HP.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w12-23-pakai-aplikasimu-di-tempat-aslinya',
    title: 'Pakai Aplikasimu di Tempat Aslinya, Seperti Orang Sibuk',
    excerpt: 'Panduan uji lapangan satu jam: memilih satu ulasan, pergi ke tempat kejadiannya, mengerjakan tugas sungguhan, dan pulang dengan catatan yang bisa dikerjakan.',
    tags: ['Pengujian', 'Riset pengguna'],
    lead: 'Ada masalah yang hanya muncul kalau tanganmu dingin, matamu silau, dan ada orang menunggu di belakangmu. Emulator tidak punya pengaturan untuk itu.',
    sections: [
      { id: 'contoh', title: 'Contoh yang kita ikuti', body:
        p('Aplikasimu dipakai petugas gudang makanan beku untuk mencatat barang keluar. Satu ulasan berbunyi: “Di dalam ruang pendingin susah dipencet, jadi saya catat di kardus dulu, inputnya nanti di luar.”',
          'Ulasan itu menyebut tempat, hambatan, dan pengganti, jadi ia calon yang baik. Kalau ada beberapa pilihan, ambil yang kejadiannya paling dekat dengan tugas utama aplikasimu. Keluhan tentang mengganti foto profil bisa menunggu.') },
      { id: 'siap', title: 'Sebelum berangkat', body:
        p('Siapkan tiga hal. Pertama, izin dari pemilik tempat dan penjelasan singkat bahwa kamu datang untuk menguji aplikasinya, tidak untuk menilai pekerja. Kedua, HP yang sejenis dengan milik petugas, karena layar mahalmu mungkin lebih peka. Ketiga, satu tugas nyata, misalnya “keluarkan dua belas kardus sesuai daftar ini”.',
          'Pakai perlengkapan yang sama: jaket tebal, sarung tangan, sepatu. Ini terasa agak konyol di kantor dan sangat masuk akal di dalam ruangan bersuhu di bawah nol.') +
        checks('Bekal uji lapangan',
          'Izin sudah didapat dan orang di sana tahu tujuannya.',
          'Akun uji atau data yang aman untuk diubah.',
          'HP yang mirip dengan milik pengguna, bukan yang paling baru.',
          'Satu tugas utuh dengan awal dan akhir yang jelas.',
          'Kertas kecil dan pensil untuk mencatat.') },
      { id: 'jalankan', title: 'Kerjakan tugasnya, tahan tanganmu', body:
        p('Aturan terpenting: jangan memperbaiki apa pun sampai tugasnya selesai. Begitu kamu berhenti untuk memikirkan solusi, kamu berubah lagi menjadi pembuat aplikasi. Kesalnya hilang, dan bersama itu hilang pula hal yang ingin kamu ketahui.',
          'Catat hanya waktu dan kejadian. Tulis pendek, karena tanganmu juga akan kedinginan.') +
        story('Catatan dari ruang pendingin', 'Contoh catatan mentah. Tidak ada solusi di dalamnya, dan memang belum waktunya.',
          { at: '10.05', title: 'Masuk', text: 'Buka daftar. Sentuhan pertama tidak terbaca karena sarung tangan.' },
          { at: '10.07', title: 'Lepas sarung', text: 'Pindai kardus pertama. Jari langsung dingin.', mood: 'down' },
          { at: '10.09', title: 'Kaca berembun', text: 'Kamera gagal membaca kode dua kali.', mood: 'down' },
          { at: '10.12', title: 'Menyerah', text: 'Menulis angka di kardus, persis seperti ulasannya.', mood: 'down' },
          { at: '10.20', title: 'Di luar', text: 'Memasukkan dua belas data. Satu angka tidak terbaca.' }) +
        p('Pukul 10.12 adalah temuan utamanya. Kamu, yang membuat aplikasi ini, ikut memilih kardus. Sekarang kamu tidak perlu lagi meyakinkan siapa pun bahwa keluhannya nyata.') +
        p('Kalau ada petugas yang bekerja di dekatmu, perhatikan caranya tanpa mengomentari. Mungkin ia menjepit pulpen di topi, atau menulis angka di punggung sarung tangan. Akal-akalan kecil semacam itu biasanya lahir dari masalah yang sudah lama ada, sampai pemiliknya tidak lagi menganggapnya masalah. Tanyakan setelah pekerjaannya selesai, dan minta izin sebelum memotret apa pun.') },
      { id: 'olah', title: 'Ubah catatan menjadi pilihan', body:
        p('Setelah hangat, pisahkan kejadian dari penyebab dan kemungkinan jawabannya. Tuliskan lebih dari satu jawaban untuk setiap baris supaya kamu tidak jatuh cinta pada ide pertama.') +
        table(['Kejadian', 'Dugaan sebab', 'Yang bisa dicoba'],
          ['Sentuhan tak terbaca', 'Sarung tangan biasa tidak menghantar', 'Tombol fisik volume, atau sarung tangan layar sentuh'],
          ['Kamera gagal', 'Lensa berembun', 'Pindai di pintu sebelum masuk'],
          ['Angka di kardus', 'Mencatat di dalam terlalu lama', 'Halaman isi cepat untuk dipakai di luar']) +
        p('Baris ketiga menarik. Mungkin jawabannya adalah menerima bahwa pencatatan terjadi di luar, lalu membuat bagian itu cepat dan sulit salah. Petugas sudah menunjukkan alur yang masuk akal baginya. Kamu bisa membantunya, alih-alih memaksanya kembali ke alur rancanganmu.') },
      { id: 'balas', title: 'Tutup lingkarannya', body:
        p('Balas pengulas dengan satu atau dua kalimat yang menyebut temuanmu:') +
        quote('“Terima kasih, [nama]. Kami mencobanya di ruang pendingin dan juga akhirnya menulis di kardus. Kami sedang membuat halaman isi cepat untuk dipakai di luar ruangan. Kabarnya kami tulis di sini kalau sudah ada.”') +
        p('Jangan menjanjikan tanggal yang belum kamu yakini. Cukup tunjukkan bahwa ada orang yang benar-benar mengulangi harinya.') },
      { id: 'kalau', title: 'Kalau tidak bisa datang', body:
        p('Tempatnya mungkin di kota lain, atau tertutup untuk umum. Tiru sebisanya: masukkan tangan ke air es, berdiri di bawah matahari, atau minta seseorang mengajakmu bicara selagi kamu mengisi formulir. Tiruan ini kasar dan tetap lebih baik daripada kursi yang nyaman.',
          'Pilihan lain adalah meminta pengguna merekam layar sambil bercerita. Untuk pekerjaan berbahaya, seperti berkendara, jangan pernah mencobanya sambil jalan. Minta orang lain menyetir, atau uji saat kendaraan berhenti.',
          'Satu kunjungan juga hanya menunjukkan satu keadaan. Ia cukup untuk memahami sebuah keluhan, belum cukup untuk menyimpulkan kebiasaan semua gudang.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w12-24-kritik-yang-masih-kamu-ingat',
    title: 'Kritik Mana yang Masih Kamu Ingat Sampai Sekarang?',
    excerpt: 'Panduan meninjau satu kritik lama yang dulu menyakitkan: memisahkan isi dari cara penyampaiannya, dan menemukan pola caramu menerima masukan.',
    tags: ['Refleksi', 'Umpan balik'],
    lead: 'Pasti ada satu. Kamu ingat ruangannya, bahkan mungkin kata-katanya. Anehnya, puluhan pujian dari tahun yang sama sudah tidak berbekas.',
    sections: [
      { id: 'tulis', title: 'Tulis kalimat aslinya', body:
        p('Ambil kertas. Tulis kritik itu sedekat mungkin dengan bunyi aslinya. Kritiknya boleh tentang apa saja: laporan yang dikembalikan, undangan yang desainnya ditertawakan, masakan yang tidak dihabiskan, kode yang dibongkar orang.',
          'Di bawahnya, tulis versi yang selama ini kamu ulang di kepala. Keduanya sering berbeda. “Halaman tiga sulit dibaca” pelan-pelan berubah menjadi “dia bilang aku tidak bisa menulis”. Kalau perbedaannya jauh, sebagian rasa sakitmu datang dari penyuntingan yang kamu lakukan sendiri.') },
      { id: 'pertanyaan', title: 'Lima pertanyaan untuk kalimat itu', body:
        h3('1. Apakah ia menyebut kejadian?') +
        p('Kalau ya, kritik itu punya pegangan: ada halaman, langkah, atau saat tertentu. Kalau tidak, mungkin ia menyakitkan justru karena terlalu luas untuk dikerjakan. “Kurang niat” tidak bisa diperbaiki, sebab tidak ada yang ditunjuk.') +
        h3('2. Berapa lama sampai kamu bisa membacanya dengan tenang?') +
        p('Sehari, sebulan, atau belum pernah? Lamanya memberi tahu seberapa dekat pekerjaan itu dengan harga dirimu saat itu. Ini tidak menilai siapa yang benar.') +
        h3('3. Apa yang akhirnya kamu ubah?') +
        p('Kalau ada yang berubah, kritik itu sudah bekerja, entah kamu berterima kasih atau tidak. Kalau tidak ada, tanyakan apakah kamu menolaknya setelah memeriksa, atau hanya menyimpannya sebagai luka.') +
        h3('4. Siapa yang mengatakannya, dan seberapa jauh ia mencoba?') +
        p('Orang yang membaca laporanmu sampai habis berhak didengar lebih lama daripada orang yang menilai sampulnya.') +
        h3('5. Kalau temanmu yang menerimanya, apa saranmu?') +
        p('Kita biasanya jauh lebih adil kepada teman. Saran itu layak kamu pakai sendiri.') +
        p('Kamu tidak perlu menjawab kelimanya dalam sekali duduk. Kalau satu pertanyaan membuatmu berhenti lama, tinggal saja di sana. Biasanya itulah yang paling perlu dijawab.') },
      { id: 'peta', title: 'Letakkan kritik itu di peta', body:
        p('Kritik punya dua sisi yang sering tercampur: seberapa berguna isinya, dan seberapa baik cara menyampaikannya. Pisahkan keduanya, lalu lihat kritikmu jatuh di mana.') +
        quad('Isi dan cara', 'Kotak kanan atas adalah tempat pelajaran paling sering terlewat, karena kita sibuk marah pada caranya.',
          ['Isi kabur', 'Isi jelas'], ['Cara kasar', 'Cara baik'],
          [['Lepaskan', 'Tidak ada yang bisa dikerjakan.'],
            ['Saring', 'Ambil isinya, tinggalkan nadanya.'],
            ['Tanya balik', 'Minta satu contoh kejadian.'],
            ['Kerjakan', 'Dan ucapkan terima kasih.']], 1) +
        p('Banyak orang hanya menerima masukan dari kotak kanan bawah. Aman, tetapi sempit. Sementara itu, terlalu lama tinggal di kotak kiri atas akan menggerogoti semangat tanpa mengajari apa pun.') },
      { id: 'pola', title: 'Pola apa yang muncul?', body:
        p('Jawabanmu mungkin condong ke salah satu pola berikut.') +
        ul(`${b('Kamu langsung menjelaskan.')} Refleksmu adalah menerangkan alasan di balik pekerjaanmu. Coba tahan dengan satu kalimat pengganti: “Boleh tunjukkan bagian mana?”`,
          `${b('Kamu langsung menurut.')} Semua kritik kamu kerjakan, sampai hasilnya tidak lagi punya bentuk. Kamu perlu jeda untuk memeriksa sebelum mengubah.`,
          `${b('Kamu menghilang.')} Pekerjaannya kamu tinggalkan beberapa hari. Tidak apa-apa, asal kamu memberi tanggal kapan akan kembali.`,
          `${b('Kamu mencari sekutu.')} Kritiknya kamu ceritakan ke orang yang pasti membelamu. Hangat, tetapi isinya tetap belum diperiksa.`) +
        p('Tidak ada pola yang memalukan. Masing-masing pernah melindungimu dari sesuatu. Pertanyaannya hanya apakah ia masih menolong hari ini.') },
      { id: 'balik', title: 'Balikkan arahnya', body:
        p('Sekarang ingat kritik terakhir yang kamu berikan kepada orang lain. Apakah kamu menyebut kejadian, atau hanya kesan? Apakah ia pulang dengan sesuatu yang bisa dikerjakan?',
          'Kalau ragu, kirim pesan pendek kepadanya: “Waktu itu aku bilang bagian pembukanya membosankan. Maksudku, aku berhenti di paragraf kedua karena belum tahu ini tentang apa.” Kalimat seperti itu bisa mengubah luka lama menjadi catatan yang berguna.') +
        chat('Bentuk yang lebih menolong', 'Contoh. Kejadian dulu, pendapat belakangan.',
          { who: 'Rekan', text: 'Menurutmu presentasinya gimana?' },
          { who: 'Kamu', text: 'Di slide kelima aku kehilangan angkanya, terlalu cepat pindah.', me: true },
          { who: 'Rekan', text: 'Oh, itu bisa kubagi dua. Makasih.' }) +
        p('Perhatikan juga siapa yang tidak pernah kamu kritik. Kadang kita diam karena segan, lalu mengeluh kepada orang lain. Orang itu kehilangan kesempatan memperbaiki sesuatu yang semua orang tahu kecuali dirinya. Satu kejadian yang disampaikan baik-baik adalah bentuk perhatian juga.') },
      { id: 'langkah', title: 'Satu langkah kecil', body:
        p('Pilih satu kritik yang masih mengganjal dan belum pernah kamu periksa. Beri waktu lima belas menit untuk mengulangi keadaannya: buka laporan itu, jalankan aplikasinya, atau baca desainnya dari jarak yang sama dengan orang yang mengkritik.',
          'Lalu tulis satu putusan: benar, benar sebagian, atau tidak terbukti. Putusan apa pun lebih ringan dibawa daripada kalimat yang terus berputar tanpa pernah diperiksa. Kalau ternyata benar, dan orangnya masih bisa dihubungi, ceritakan apa yang akhirnya berubah. Mungkin ia sudah lupa pernah mengatakannya.') },
    ],
  },
];
