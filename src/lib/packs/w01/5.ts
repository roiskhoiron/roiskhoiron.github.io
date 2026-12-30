import { p, ul, ol, b, pre, quote, table, vs, checks, chat, iceberg, screens, range, halve, quad, receipt, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w01-25-fitur-lebih-kecil-lebih-tepat',
    title: 'Fitur yang Lebih Kecil, Lebih Dekat ke Masalahnya',
    excerpt: 'Setelah masalah aslinya ketemu, solusi yang diminta sering terlalu besar. Begini cara memangkasnya tanpa mengorbankan orang yang memakainya.',
    tags: ['Scope', 'Product'],
    lead: 'Kamu diminta membuat tombol Batal. Setelah ngobrol sebentar, ternyata pembeli cuma salah menulis alamat. Sekarang ada pilihan yang tadi tidak terlihat: membuat sesuatu yang lebih kecil dan lebih berguna.',
    sections: [
      { id: 'pilihan-baru', title: 'Masalah yang jelas membuka pilihan baru', body:
        p('Selama permintaannya berbunyi “tambah tombol Batal”, ruang gerakmu sempit. Kamu hanya bisa memilih warna, letak, dan tanggal selesainya. Begitu masalahnya terbaca sebagai “pembeli salah menulis alamat, lalu tidak punya cara memperbaikinya”, pertanyaannya ikut berubah. Apa jalan terpendek supaya barang sampai ke rumah yang benar?',
          'Jawabannya bisa berupa tombol Ubah Alamat. Pembeli tidak perlu membatalkan, menunggu uang kembali, lalu memesan barang yang sama. Toko tidak perlu kehilangan pesanan yang sebenarnya masih diinginkan.',
          'Perhatikan bahwa solusi baru ini tidak datang dari kecerdasan teknis. Ia datang dari keterangan yang sebelumnya belum ada di meja.') +
        vs('Satu masalah, dua jalan', 'Tombol Batal', 'Tombol Ubah Alamat',
          ['Uang harus dikembalikan', 'Uang tidak bergerak'],
          ['Stok dihitung ulang', 'Stok tetap'],
          ['Voucher perlu dipulihkan', 'Voucher tidak tersentuh'],
          ['Pembeli memesan ulang', 'Pembeli cukup mengetik alamat']) },
      { id: 'batas', title: 'Dua batas yang bekerja keras', body:
        p('Ubah Alamat pun bisa membengkak kalau dibiarkan. Alamat baru di pulau lain mengubah ongkos kirim. Alamat yang diganti setelah paket dikemas membuat label di kardus salah. Jadi kamu memasang dua batas: tombol hanya muncul selama pesanan belum dikemas, dan alamat barunya harus di kota yang sama.',
          'Anggap toko ini memakai ongkos kirim per kota. Dengan batas kedua, selisih ongkos tidak pernah muncul, sehingga kamu tidak perlu membuat tagihan tambahan atau pengembalian sebagian. Satu kalimat aturan menggantikan satu modul pembayaran.',
          'Kalau tokomu menghitung ongkos per kecamatan, batasnya harus lebih sempit atau dihitung dengan cara lain. Batas yang baik selalu lahir dari aturan nyata di tempatmu, jadi jangan menyalinnya mentah-mentah.') },
      { id: 'tetap-kerja', title: 'Kecil tetap butuh dikerjakan dengan benar', body:
        p('Versi yang lebih kecil belum tentu selesai dalam satu jam. Masih ada pemeriksaan status, catatan siapa mengubah apa, dan satu keadaan yang gampang terlewat: gudang mulai mengemas tepat ketika pembeli sedang mengetik alamat baru.',
          'Saat halaman dibuka, pesanan belum dikemas dan tombolnya memang boleh muncul. Dua menit kemudian pembeli menekan Simpan, sementara statusnya sudah berubah. Menyembunyikan tombol di layar tidak cukup. Server harus memeriksa status sekali lagi pada saat menyimpan, dalam satu langkah yang tidak bisa disela:') +
        pre("UPDATE pesanan\nSET alamat = :alamat_baru\nWHERE id = :id\n  AND pembeli_id = :pembeli\n  AND status = 'belum_dikemas';") +
        p('Kalau tidak ada baris yang berubah, berarti pesanannya sudah tidak memenuhi syarat. Tampilkan penjelasan yang jujur: “Pesanan sudah mulai dikemas. Hubungi layanan pelanggan untuk mengubah alamat.”',
          'Aturan kota yang sama juga diperiksa di server sebelum perintah ini dijalankan.') +
        range('Contoh taksiran', 'Angka ilustrasi untuk satu orang. Ukur sendiri di sistemmu.', 'hari', 14,
          { name: 'Dugaan pertama', from: 0.2, to: 0.5, note: 'tombolnya saja' },
          { name: 'Ubah Alamat', from: 2, to: 4, note: 'dengan dua batas' },
          { name: 'Batal lengkap', from: 8, to: 14, note: 'uang, stok, voucher' }) },
      { id: 'harga', title: 'Sebutkan siapa yang tidak terbantu', body:
        p('Setiap batas punya korban. Pembeli yang pindah kota tetap harus menghubungi layanan pelanggan. Orang yang sungguh ingin batal juga belum punya tombol. Keduanya nyata, dan keduanya perlu diketahui sebelum fitur ini disetujui.',
          'Sampaikan sebagai pilihan yang bisa ditimbang. “Dengan versi ini, salah alamat dalam kota selesai sendiri dalam tiga hari kerja. Pindah kota dan pembatalan masih manual. Kalau pembatalan ternyata sering, kita kerjakan setelahnya.” Orang yang meminta jadi bisa menolak, menambah, atau setuju dengan mata terbuka.',
          'Ada kalanya jawabannya tidak. Mungkin tim layanan pelanggan sedang menyiapkan aturan pembatalan resmi, dan tombol Batal memang harus ada. Tugasmu adalah menawarkan jalan yang lebih pendek beserta harganya, lalu menerima kalau jalan itu tidak cocok.') },
      { id: 'cara', title: 'Cara memangkas permintaan berikutnya', body:
        ol(`${b('Tulis masalahnya dalam satu kalimat tanpa nama fitur.')} Kalau kata “tombol” atau “halaman” masih muncul, mundur lagi.`,
          `${b('Cari kejadian yang paling sering.')} Versi pertama melayani kejadian itu dulu.`,
          `${b('Pasang batas yang menghapus urusan paling mahal.')} Biasanya uang, stok, atau hak akses.`,
          `${b('Sediakan jalan bagi yang tidak tertampung.')} Manual pun boleh, asal jelas ke mana orang harus pergi.`,
          `${b('Tentukan tanda untuk memperluasnya.')} Misalnya, kalau permintaan pindah kota masih datang setiap hari setelah sebulan.`) +
        p('Langkah terakhir menjaga supaya versi kecil tidak menjadi versi terlupakan. Kamu sudah memutuskan apa yang akan membuatmu kembali ke sini, jadi keputusan berikutnya tinggal menunggu bukti.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w01-26-saat-usulmu-berbeda',
    title: 'Saat Usulmu Berbeda dari yang Diminta',
    excerpt: 'Kamu menemukan solusi yang lebih kecil, tetapi orang sudah menunggu tombol yang dijanjikan. Begini cara menyampaikannya tanpa terdengar membangkang.',
    tags: ['Komunikasi', 'Scope'],
    lead: 'Kamis diminta tombol Batal, dan Jumat kamu yakin tombol itu tidak perlu dibuat. Yang tersisa adalah bagian tersulit: mengatakannya kepada orang yang sudah telanjur mengumumkannya.',
    sections: [
      { id: 'canggung', title: 'Kenapa momen ini terasa canggung', body:
        p('Kamu datang membawa kabar baik. Masalahnya lebih sederhana, pekerjaannya lebih pendek, risikonya lebih sedikit. Anehnya, wajah di seberang meja tidak ikut cerah.',
          'Dari sisi mereka, kemarin ada tombol yang dijanjikan dan hari ini tombol itu hilang. Mungkin mereka sudah memberi tahu tim lain. Mungkin mereka sudah menulisnya di laporan mingguan. Perubahan yang bagimu terasa seperti penemuan, bagi mereka terasa seperti janji yang ditarik.',
          'Jadi ada dua hal yang harus kamu bereskan: isi usulnya, dan janji yang sudah beredar. Kebanyakan orang teknis hanya menyiapkan yang pertama.',
          'Waktu juga berperan. Usul yang disampaikan Jumat pagi masih bisa mengubah rencana. Usul yang sama pada Senin sore, setelah pengumumannya terkirim ke pelanggan, sudah menjadi urusan yang lain sama sekali. Begitu kamu cukup yakin arahnya berbeda, beri kabar, walau rinciannya belum rapi.') },
      { id: 'tanda', title: 'Tanda percakapan mulai salah arah', body:
        p('Beberapa kalimat menunjukkan bahwa usulmu sedang didengar sebagai penolakan:') +
        table(['Yang kamu dengar', 'Kemungkinan maksudnya'],
          ['“Jadi tidak bisa, ya?”', 'Mereka menangkap kata “tidak” dan melewatkan penggantinya.'],
          ['“Kemarin katanya sejam.”', 'Mereka butuh penjelasan mengapa taksirannya berubah.'],
          ['“Ya sudah, terserah kamu.”', 'Mereka menyerah, dan belum tentu setuju.'],
          ['“Tapi saya sudah bilang ke tim.”', 'Mereka perlu bahan untuk meralat pengumumannya.']) +
        p('Kalimat ketiga paling berbahaya karena terdengar seperti persetujuan. Keberatannya akan muncul lagi setelah fitur dirilis, ketika mengubahnya jauh lebih mahal.') },
      { id: 'sepuluh-menit', title: 'Sepuluh menit pertama', body:
        p('Tahan dulu keinginan untuk membuka layar kode. Pakai waktu itu dengan urutan ini:') +
        ol(`${b('Mulai dari kejadian yang mereka ceritakan.')} “Yang bikin repot tiap pagi itu pembeli salah alamat, betul?” Tunggu sampai mereka mengiyakan.`,
          `${b('Tunjukkan apa yang berubah buat mereka.')} Pesan batal di pagi hari berkurang karena pembeli memperbaiki alamatnya sendiri.`,
          `${b('Baru sebutkan bentuknya.')} Tombol Ubah Alamat, muncul selama pesanan belum dikemas.`,
          `${b('Akui yang tidak tertangani.')} Pindah kota dan pembatalan sungguhan masih lewat layanan pelanggan.`,
          `${b('Minta keputusan yang jelas.')} “Kita jalan dengan ini, atau pembatalan tetap harus ada dari awal?”`) +
        p('Urutannya penting. Kalau kamu membuka dengan “tombol Batal tidak jadi”, sisa kalimatmu harus berjuang melawan rasa kecewa.') },
      { id: 'contoh', title: 'Contoh percakapannya', body:
        chat('Mengusulkan jalan lain', 'Masalah mereka disebut lebih dulu, bentuk solusinya belakangan.',
          { who: 'Kamu', text: 'Soal pembeli yang salah alamat tiap pagi, saya punya cara yang lebih cepat dari tombol Batal.', me: true },
          { who: 'Operasional', text: 'Lho, tombolnya tidak jadi?' },
          { who: 'Kamu', text: 'Saya usul tombol Ubah Alamat. Pembeli tidak perlu pesan ulang, dan tidak ada uang yang dikembalikan.', me: true },
          { who: 'Operasional', text: 'Kalau dia memang mau batal?' },
          { who: 'Kamu', text: 'Masih lewat CS dulu. Tiga hari kerja untuk versi ini. Kalau batal harus ikut, taksirannya jauh lebih panjang.', me: true },
          { who: 'Operasional', text: 'Oke, yang alamat dulu. Bantu saya kabari tim, ya.' }) +
        p('Pertanyaan “kalau memang mau batal?” adalah pertanyaan yang bagus, dan kamu sudah menyiapkan jawabannya. Ketika tidak punya jawaban, katakan saja akan dicek dan sebutkan kapan kamu kembali. Mengarang jawaban di tempat hanya akan menambah satu janji lagi yang nanti harus diralat.') },
      { id: 'ralat', title: 'Bantu mereka meralat janjinya', body:
        p('Permintaan di baris terakhir percakapan tadi sering diabaikan. Padahal menulis ulang pengumuman adalah beban yang baru saja kamu berikan kepada orang lain. Tawarkan drafnya:') +
        quote('“Update soal tombol di halaman pesanan: mulai Rabu, pembeli bisa mengubah alamat sendiri selama pesanan belum dikemas. Untuk pindah kota dan pembatalan, sementara tetap lewat kita.”') +
        p('Pengumuman lama tergantikan oleh yang baru, dan tidak ada yang kehilangan muka. Lain kali kamu mengusulkan sesuatu yang berbeda, orang yang sama akan lebih mudah mendengarkan.',
          'Kalau setelah semua itu jawabannya tetap “saya mau tombol Batal”, tanyakan alasannya sekali lagi. Bisa jadi ada keterangan yang belum kamu punya, misalnya kewajiban hukum atau janji ke mitra. Catat pilihannya, sebutkan taksirannya dengan jujur, lalu kerjakan dengan baik. Usul yang ditolak tetap berguna kalau alasannya membuatmu lebih paham.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w01-27-satu-batas-menghapus-pekerjaan',
    title: 'Satu Kalimat Batas Bisa Menghapus Seminggu Kerja',
    excerpt: '“Hanya selama belum dikemas” terdengar seperti catatan kaki. Padahal kalimat sependek itu bisa menggugurkan urusan refund, stok, dan ongkos kirim.',
    tags: ['Scope', 'Desain sistem'],
    lead: 'Ada dua cara mengecilkan pekerjaan: mengerjakannya asal-asalan, atau mencari aturan yang membuat sebagian pekerjaan tidak perlu ada. Cara kedua jauh lebih menarik.',
    sections: [
      { id: 'keadaan', title: 'Kerumitan tumbuh dari kombinasi', body:
        p('Bayangkan fitur ubah alamat tanpa batas apa pun. Pesanan bisa berada di empat tahap: belum dikemas, sedang dikemas, di tangan kurir, dan sudah diterima. Alamat barunya bisa di kota yang sama, di kota lain, atau di luar negeri. Itu sudah dua belas kombinasi, dan masing-masing menuntut jawaban.',
          'Tambahkan satu hal lagi, misalnya pesanan yang memakai voucher atau tidak, dan jumlahnya menjadi dua puluh empat. Kamu tidak menulis kode dua kali lebih banyak, tetapi kamu harus memikirkan dan menguji dua kali lebih banyak keadaan.',
          'Batas bekerja ke arah sebaliknya. Ia memotong satu dimensi sekaligus, sehingga seluruh baris kombinasi hilang bersama pertanyaannya.') +
        halve('Dari 24 keadaan menjadi 1', 'Hitungan contoh: 4 tahap × 3 jenis alamat × 2 keadaan voucher.',
          [24, 'Tanpa batas: semua kombinasi harus dijawab'],
          [6, 'Hanya selama belum dikemas: tinggal satu tahap'],
          [2, 'Hanya kota yang sama: tinggal satu jenis alamat'],
          [1, 'Total belanja tidak berubah, voucher tidak perlu dibedakan']) },
      { id: 'bagus', title: 'Seperti apa batas yang bagus', body:
        p('Tidak semua batas sama nilainya. “Hanya untuk pengguna Android” memotong pengguna tanpa menghapus satu pun urusan refund. “Hanya pada hari kerja” malah menambah aturan baru yang harus dijelaskan.',
          'Batas yang bagus menggugurkan banyak kerumitan dan mengorbankan sedikit pengguna. Keduanya bisa dipetakan:') +
        quad('Peta memilih batas', 'Cari yang di kanan atas. Hindari yang di kiri bawah.',
          ['Sedikit rumit hilang', 'Banyak rumit hilang'], ['Sedikit pengguna dikorbankan', 'Banyak pengguna dikorbankan'],
          [['Boleh dilewati', 'Tidak merugikan, tidak menolong'], ['Ambil', 'Belum dikemas, kota yang sama'], ['Buang', 'Hanya untuk satu merek ponsel'], ['Timbang', 'Hanya untuk satu barang per pesanan']], 1) +
        p('Untuk mengisi peta itu kamu butuh dua keterangan. Seberapa sering setiap keadaan terjadi, dan urusan apa yang dibawanya. Yang pertama datang dari orang lapangan atau data. Yang kedua datang dari pengetahuanmu tentang sistem. Itulah kenapa batas terbaik jarang ditemukan sendirian.') },
      { id: 'kenapa', title: 'Kenapa batas menahan lebih lama daripada kode', body:
        p('Kode yang menangani keadaan langka tetap harus dirawat. Setiap kali aturan ongkos kirim berubah, bagian itu ikut diperiksa. Setiap orang baru di tim harus membacanya. Biaya menulisnya sekali, biaya memeliharanya berkali-kali.',
          'Batas hampir tidak punya biaya seperti itu. Satu pemeriksaan di server, satu kalimat di layar, dan satu catatan untuk layanan pelanggan. Kalau kelak batasnya perlu dilonggarkan, kamu tinggal menambah kemampuan. Arah sebaliknya jauh lebih sulit: mencabut sesuatu yang sudah dipakai orang selalu menyakitkan.') },
      { id: 'lain', title: 'Contoh di luar toko online', body:
        p('Warung makan yang menulis “pesan antar maksimal dua kilometer” memakai ide yang sama. Mereka tidak perlu memikirkan sup yang dingin, ongkos bensin, atau pengantar yang hilang satu jam. Sebagian pelanggan jauh kecewa, dan warung itu memilih melayani yang dekat dengan baik.',
          'Di aplikasi antrean klinik, batasnya bisa berupa “jadwal hanya bisa diubah sampai sehari sebelumnya”. Di aplikasi pengajuan cuti, “pengajuan yang sudah disetujui tidak bisa diedit, hanya bisa dibatalkan lalu diajukan ulang”. Aturan kedua menghapus pertanyaan rumit tentang persetujuan mana yang masih berlaku setelah tanggalnya diganti.') },
      { id: 'retak', title: 'Kapan prinsip ini retak', body:
        ul(`${b('Kejadian langka tapi parah.')} Pembayaran ganda mungkin jarang, tetapi kamu tidak boleh menulis “tidak didukung” lalu pergi.`,
          `${b('Batas yang menyingkirkan orang yang sama terus-menerus.')} Pengguna pembaca layar atau pemilik ponsel lama sering masuk golongan “sedikit pengguna”. Jumlah kecil tidak membuat kebutuhannya boleh dilupakan.`,
          `${b('Kewajiban hukum.')} Kalau aturan mewajibkan sebuah hak bagi pembeli, batas buatanmu tidak bisa menghapusnya.`,
          `${b('Batas yang tidak terlihat.')} Tombol yang diam-diam hilang membuat orang mengira aplikasinya rusak.`) +
        p('Untuk poin terakhir, obatnya murah. Katakan alasannya di tempat orang mencarinya: “Alamat tidak bisa diubah karena pesanan sudah dikemas.” Batas yang dijelaskan terasa seperti aturan. Batas yang disembunyikan terasa seperti bug.',
          'Coba terapkan pada fitur yang sedang kamu taksir sekarang. Tulis semua keadaan yang membuat taksirannya besar, lalu cari satu kalimat “hanya” yang mencoret paling banyak baris.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w01-28-kecil-berbeda-dari-setengah-jadi',
    title: 'Mitos: Fitur Kecil Itu Fitur Setengah Jadi',
    excerpt: 'Versi kecil sering dicurigai sebagai kerja malas. Padahal yang membedakannya dari versi setengah jadi adalah batas yang utuh dan diumumkan.',
    tags: ['Kualitas', 'Scope'],
    lead: '“Kok cuma segini?” Kalimat itu bisa membuatmu menambah tiga hal yang tidak dibutuhkan siapa pun. Sebelum menambah apa-apa, cek dulu: yang kamu punya ini kecil, atau memang belum selesai?',
    sections: [
      { id: 'masuk-akal', title: 'Kecurigaan yang punya alasan', body:
        p('Anggapan ini tidak muncul dari udara kosong. Banyak orang pernah menerima “versi pertama” yang ternyata bocor di sana-sini, dijanjikan akan dirapikan, lalu ditinggal begitu saja. Setelah beberapa kali, kata “versi kecil” terdengar seperti bahasa halus untuk pekerjaan yang ditinggal.',
          'Istilah MVP ikut memperkeruh. Ia sering dipakai untuk membenarkan apa pun yang dirilis terburu-buru. Wajar kalau orang yang meminta fitur lalu mendesak semuanya dimasukkan sekaligus. Mereka takut tidak akan pernah kebagian versi keduanya.') },
      { id: 'beda', title: 'Bedanya ada pada janji', body:
        p('Bayangkan dua versi tombol Ubah Alamat. Jumlah kodenya mirip, dan dari tangkapan layar keduanya tampak sama.') +
        screens('Tiga layar, dua sikap', 'Versi kecil menjelaskan batasnya. Versi setengah jadi membiarkanmu menebak.',
          { name: 'Kecil: berhasil', state: 'ok', text: 'Alamat baru tersimpan.', button: 'Lihat pesanan' },
          { name: 'Kecil: di luar batas', state: 'empty', text: 'Beda kota? Hubungi CS untuk mengubahnya.', button: 'Chat CS' },
          { name: 'Setengah jadi', state: 'error', text: 'Terjadi kesalahan.' }) +
        p('Versi kecil menolak alamat luar kota dengan jelas dan menunjukkan jalan lain. Versi setengah jadi menerima alamat itu, menyimpannya, lalu membiarkan kurir membawa paket ke kota yang salah dengan ongkos yang kurang. Tidak ada yang tahu sampai ada yang mengeluh.',
          'Jadi patokannya begini: pada fitur kecil, semua yang ada bekerja penuh dan yang tidak ada sudah diumumkan. Pada fitur setengah jadi, ada bagian yang rusak dan orang menemukannya sendiri.') },
      { id: 'biaya', title: 'Harga dari percaya mitos ini', body:
        p('Ketika kecil dianggap memalukan, kamu mulai menambah supaya terlihat pantas. Pilihan warna, ekspor, halaman pengaturan. Setiap tambahan mengambil waktu dari hal yang membuat fitur utamanya bisa dipercaya, seperti pesan gagal dan catatan perubahan.',
          'Hasilnya sering terbalik dari niatnya. Fitur yang ingin terlihat lengkap justru berakhir setengah jadi di semua sisi, karena waktunya habis dibagi rata.',
          'Tambahan itu juga menunda pelajaran terpenting, yaitu bagaimana orang benar-benar memakainya. Mungkin pembeli selalu mengubah alamat dalam lima menit pertama. Mungkin mereka hanya ingin menambah patokan rumah. Kamu baru tahu setelah versi kecilnya berada di tangan mereka. Versi lengkap memberi kabar yang sama, hanya lebih lambat.') +
        receipt('Struk “sekalian saja”', 'Contoh tambahan yang diminta supaya fitur tampak lengkap.', 'fitur utama belum diuji',
          ['Riwayat alamat', 'satu layar baru'], ['Alamat favorit', 'satu tabel baru'], ['Peta', 'layanan pihak ketiga'], ['Pesan gagal', '“nanti saja”']) },
      { id: 'uji', title: 'Lima pertanyaan untuk membedakannya', body:
        p('Pakai daftar ini pada fitur yang akan kamu rilis. Kalau semuanya tercentang, ukurannya sudah tidak perlu dipertahankan dengan alasan apa pun.') +
        checks('Kecil atau setengah jadi?',
          'Satu kejadian nyata bisa diselesaikan dari awal sampai akhir.',
          'Masukan yang di luar batas ditolak dengan penjelasan.',
          'Orang yang tidak tertampung tahu harus ke mana.',
          'Batasnya juga dijaga di server, tidak hanya disembunyikan di layar.',
          'Tim yang menjawab pengguna sudah tahu apa yang belum ada.') +
        p('Pertanyaan pertama paling menentukan. Fitur unggah bukti bayar yang bisa menerima foto tetapi tidak bisa menampilkannya ke admin belum menyelesaikan apa pun, sebagus apa pun tombol unggahnya. Potong berdasarkan kejadian, jangan berdasarkan lapisan teknis.') },
      { id: 'benar', title: 'Kapan mitosnya benar', body:
        p('Ada pekerjaan yang memang tidak punya versi kecil yang aman. Pembayaran yang bisa menarik uang tetapi belum bisa mencatat kegagalan harus ditunda, walau batasnya diumumkan dengan huruf besar. Hal yang sama berlaku untuk penghapusan data, hak akses, dan apa pun yang tidak bisa dibatalkan.',
          'Ada juga kecil yang menjadi setengah jadi karena waktu. Batas “sementara lewat layanan pelanggan” masuk akal untuk sebulan. Kalau setahun kemudian timnya masih mengetik perubahan alamat dengan tangan setiap pagi, janjinya sudah dilanggar pelan-pelan. Beri tanggal untuk memeriksa ulang, dan taruh di kalender tim.',
          'Jadi ketika ada yang bertanya “kok cuma segini?”, kamu bisa menjawab dengan tenang: “Iya, sengaja. Ini yang bisa, ini yang belum, dan ini kapan kita lihat lagi.” Orang yang mengerjakan setengah jalan biasanya tidak sanggup menyelesaikan kalimat itu.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w01-29-pesan-rilis-tiga-baris',
    title: 'Menulis Pesan Rilis Tiga Baris yang Jujur soal Batas',
    excerpt: 'Bisa, belum bisa, dan kalau butuh itu ke mana. Panduan menulis pesan rilis pendek yang mencegah salah paham sebelum pertanyaannya datang.',
    tags: ['Rilis', 'Komunikasi'],
    lead: '“Fitur ubah alamat sudah live, silakan dipakai!” Pengumuman itu ramah dan benar. Satu jam kemudian ada yang bertanya kenapa alamat ke kota sebelah tidak bisa disimpan.',
    sections: [
      { id: 'baris', title: 'Tiga baris dan tugasnya', body:
        p('Pesan rilis untuk rekan kerja punya satu tugas: membuat pembacanya bisa menjawab pertanyaan orang lain tanpa menghubungimu. Tiga baris cukup untuk sebagian besar fitur.') +
        table(['Baris', 'Menjawab', 'Contoh'],
          [b('Bisa'), 'Siapa bisa melakukan apa, dan kapan', 'Pembeli mengubah alamat sendiri selama pesanan belum dikemas.'],
          [b('Belum bisa'), 'Dugaan wajar yang ternyata salah', 'Pindah ke kota lain, dan pembatalan pesanan.'],
          [b('Kalau butuh itu'), 'Jalan yang tersedia sekarang', 'Tetap lewat layanan pelanggan.']) +
        p('Baris kedua paling sering hilang, karena menulisnya terasa seperti mengaku kurang. Padahal pembaca akan menebak sendiri kalau kamu diam, dan tebakan mereka hampir selalu lebih besar daripada kenyataannya.') },
      { id: 'langkah', title: 'Langkah menulisnya', body:
        p('Kita pakai contoh lain supaya terlihat polanya. Kamu baru selesai membuat fitur ganti jadwal di aplikasi klinik. Pasien bisa memindahkan janji temu sendiri, paling lambat sehari sebelumnya, ke dokter yang sama.') +
        ol(`${b('Tulis kalimat “bisa” dengan orang sebagai pelaku.')} “Pasien bisa memindahkan janji temu sendiri.” Hindari “modul reschedule telah diimplementasikan”.`,
          `${b('Tempelkan syaratnya di kalimat yang sama.')} “...paling lambat sehari sebelumnya, ke jadwal dokter yang sama.” Syarat yang ditaruh terpisah gampang terlewat.`,
          `${b('Tebak tiga harapan yang akan meleset.')} Bacalah kalimat tadi seolah kamu petugas pendaftaran. Ganti dokter? Pindah di hari yang sama? Pasien rujukan?`,
          `${b('Pilih yang paling mungkin ditanyakan.')} Satu atau dua cukup. Daftar sepuluh hal yang belum ada membuat orang berhenti membaca.`,
          `${b('Tulis jalan keluarnya sampai bisa dijalankan.')} “Hubungi admin” masih kabur. “Telepon pendaftaran, petugas bisa memindahkannya lewat menu Jadwal” langsung bisa dipakai.`) },
      { id: 'hasil', title: 'Sebelum dan sesudah', body:
        vs('Pesan yang sama, dua versi', 'Pengumuman biasa', 'Tiga baris',
          ['Fitur reschedule sudah live!', 'Bisa: pasien memindahkan janji temu sendiri, paling lambat sehari sebelumnya, ke dokter yang sama.'],
          ['Masih ada beberapa keterbatasan.', 'Belum bisa: ganti dokter, dan pindah di hari yang sama.'],
          ['Kalau ada kendala, kabari ya.', 'Kalau butuh itu: telepon pendaftaran, petugas memindahkannya lewat menu Jadwal.']) +
        p('Versi kiri tidak berbohong. “Beberapa keterbatasan” memang ada. Hanya saja, pembacanya harus menemukan sendiri keterbatasan yang mana, dan biasanya itu terjadi ketika ada pasien yang menunggu di telepon.') },
      { id: 'tempat', title: 'Kirim ke siapa, taruh di mana', body:
        p('Kirim lebih dulu ke orang yang akan ditanya: layanan pelanggan, admin, petugas lapangan. Idealnya mereka membacanya sebelum fitur menyala, supaya sempat protes kalau ada yang janggal. Protes di tahap ini murah.',
          'Setelah itu simpan di tempat yang bisa dicari. Pesan di grup akan tenggelam dalam beberapa hari. Salin tiga baris itu ke catatan rilis atau halaman bantuan internal, lengkap dengan tanggalnya, karena “belum bisa” punya masa berlaku.',
          'Untuk pengguna akhir, isinya sama tetapi tempatnya berbeda. Batas paling berguna ketika muncul di layar pada saat dibutuhkan, seperti “Jadwal hanya bisa dipindah sampai H-1”. Sedikit orang membaca pengumuman, semua orang membaca tombol yang tidak bisa ditekan.') },
      { id: 'templat', title: 'Templat dan pemeriksaan akhir', body:
        pre('Bisa: [siapa] bisa [melakukan apa] selama [syarat].\nBelum bisa: [harapan yang paling mungkin meleset].\nKalau butuh itu: [orang atau menu], [apa yang mereka lakukan].') +
        p('Saat menyimpannya di catatan rilis, tambahkan satu baris keterangan:') +
        pre('Berlaku mulai [tanggal]. Dicek ulang [tanggal].') +
        checks('Sebelum menekan kirim',
          'Tidak ada istilah yang hanya dipahami tim teknis.',
          'Syaratnya sama persis dengan yang dijaga sistem.',
          'Jalan keluarnya sudah dicoba, dan orang yang ditunjuk sudah tahu.',
          'Seseorang di luar tim membaca dan bisa mengulang isinya.') +
        p('Kapan format ini tidak cocok? Untuk perbaikan kecil yang tidak mengubah kebiasaan siapa pun, satu baris sudah lebih dari cukup. Untuk perubahan yang bisa merusak pekerjaan orang, seperti format berkas yang berganti, tiga baris terlalu sedikit. Di situ kamu perlu panduan pindah, tenggat, dan orang yang siap ditanya.',
          'Ada bonus kalau kamu menulisnya sebelum mulai mengerjakan. Bila baris “bisa” sulit ditulis dalam satu kalimat, kemungkinan fiturnya memang belum jelas, dan lebih baik ketahuan sekarang.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w01-30-yang-sengaja-tidak-dibuat',
    title: 'Apa yang Sengaja Tidak Kamu Buat?',
    excerpt: 'Portofolio penuh dengan hal yang selesai dibuat. Coba lihat sisi satunya: keputusan tidak membuat sesuatu, dan apa yang terjadi sesudahnya.',
    tags: ['Refleksi', 'Prioritas'],
    lead: 'Coba sebutkan tiga fitur yang kamu kerjakan tahun ini. Mudah. Sekarang sebutkan tiga yang kamu putuskan untuk tidak dibuat, lengkap dengan alasannya. Kalau yang kedua lebih lama dijawab, tulisan ini untukmu.',
    sections: [
      { id: 'sunyi', title: 'Keputusan yang tidak meninggalkan jejak', body:
        p('Fitur yang dirilis punya bukti: tiket yang ditutup, tangkapan layar, ucapan selamat. Fitur yang tidak dibuat tidak punya apa-apa. Tidak ada yang berterima kasih atas bug yang tidak pernah lahir atau halaman pengaturan yang tidak pernah membingungkan orang.',
          'Akibatnya, kemampuan memilih sering tidak terlatih karena tidak pernah ditengok. Refleksi ini mengajakmu menengoknya selama kira-kira lima belas menit. Siapkan daftar pekerjaanmu beberapa bulan terakhir, termasuk tiket yang ditunda dan ide yang hilang begitu saja.') +
        iceberg('Yang ada di balik satu rilis', 'Bagian bawah jarang ditulis, padahal di sanalah pilihannya terjadi.', 'Tombol Ubah Alamat',
          'Pembatalan pesanan ditunda', 'Pindah kota ditangani manual', 'Riwayat alamat tidak dibuat', 'Alasan setiap keputusan') },
      { id: 'sengaja', title: 'Pertanyaan 1: Itu diputuskan, atau dilupakan?', body:
        p('Ambil satu hal yang tidak jadi dibuat. Ingat bagaimana itu terjadi.',
          `${b('Kalau ada percakapan dan alasannya,')} kamu punya keputusan. Kamu bisa menjelaskannya kepada orang yang bertanya, dan bisa mengubahnya kalau keadaan berganti.`,
          `${b('Kalau ia menguap karena semua orang sibuk,')} itu kelalaian yang kebetulan tidak menggigit. Bisa jadi ada seseorang yang masih menunggu sampai sekarang.`,
          `${b('Kalau kamu diam-diam tidak setuju lalu membiarkannya,')} perhatikan baik-baik. Diam terasa aman, tetapi orang yang meminta tidak pernah mendapat kesempatan menjelaskan kebutuhannya.`) },
      { id: 'dicari', title: 'Pertanyaan 2: Apakah ada yang mencarinya?', body:
        p('Lihat apa yang terjadi setelah fitur itu ditinggalkan. Tanda-tandanya biasanya cukup jelas:') +
        table(['Yang terjadi', 'Artinya kira-kira'],
          ['Tidak ada yang bertanya', 'Kebutuhannya lemah, atau orangnya sudah menyerah. Cek yang kedua.'],
          ['Ditanya sekali, lalu reda', 'Ada jalan lain yang cukup baik.'],
          ['Ada yang membuat akal-akalan', 'Kebutuhannya nyata. Pelajari akal-akalannya, itu contoh rancangan gratis.'],
          ['Ditanya terus oleh orang berbeda', 'Saatnya membuka lagi keputusan lamamu.']) +
        p('Baris pertama pantas dicurigai. Sepi bisa berarti tidak butuh, bisa juga berarti orang tidak tahu harus meminta ke siapa. Satu obrolan singkat dengan orang lapangan sudah cukup untuk membedakannya.') },
      { id: 'sebaliknya', title: 'Pertanyaan 3: Apa yang kamu buat, tapi tidak dipakai?', body:
        p('Ini cermin dari pertanyaan sebelumnya, dan sering lebih perih. Mungkin ada filter lanjutan yang kamu kerjakan dua minggu, atau grafik yang hanya dibuka saat demo.',
          'Cari titik ketika sebenarnya kamu bisa berhenti. Apakah ada yang menceritakan kejadian nyata sebelum fitur itu dimulai? Apakah kamu menambahkannya karena menarik dikerjakan? Apakah seseorang berkata “sekalian saja”, lalu tidak ada yang menanyakan untuk siapa?',
          'Jawabannya menunjukkan pintu mana yang paling sering kamu biarkan terbuka. Ada orang yang sulit menolak atasan. Ada yang sulit menolak rasa penasarannya sendiri. Obatnya berbeda.',
          'Untuk yang pertama, siapkan kalimat yang memberi pilihan: “Bisa masuk, tapi yang mana yang digeser?” Untuk yang kedua, beri tempat bermain di luar pekerjaan utama, supaya rasa ingin tahumu tetap makan tanpa menitipkan biaya perawatan kepada tim.') +
        dots('Contoh peta godaan', 'Isi dengan penilaianmu sendiri. Ini hanya contoh.',
          ['Permintaan atasan', 4, 'langsung setuju tanpa bertanya'],
          ['Rasa penasaran teknis', 3, 'menambah karena ingin mencoba'],
          ['Meniru aplikasi lain', 2, 'mereka punya, jadi kita juga'],
          ['Keluhan satu orang', 1, 'biasanya dicek dulu']) },
      { id: 'langkah', title: 'Satu langkah: mulai daftar “tidak dulu”', body:
        p('Buat satu catatan yang bisa dibaca timmu. Setiap kali sesuatu diputuskan untuk tidak dibuat, tulis satu baris berisi empat hal: apa, kenapa, jalan sementaranya, dan tanda untuk membukanya lagi.') +
        quote(`${b('Pembatalan mandiri.')} Ditunda karena sebagian besar kasus ternyata salah alamat. Sementara lewat layanan pelanggan. Dibuka lagi kalau permintaan batal sungguhan masih datang tiap hari setelah sebulan.`) +
        p('Catatan itu berguna tiga bulan kemudian, ketika ide yang sama muncul lagi dari orang baru. Kamu tidak perlu mengulang debatnya dari awal, cukup memeriksa apakah alasannya masih berlaku.',
          'Untuk hari ini, isi satu baris saja. Pilih hal yang paling kamu ingat pernah ditinggalkan, lalu tulis alasannya sejujur mungkin. Kalau alasannya tidak ketemu, itu juga jawaban, dan kamu tahu siapa yang perlu diajak bicara besok.') },
    ],
  },
];
