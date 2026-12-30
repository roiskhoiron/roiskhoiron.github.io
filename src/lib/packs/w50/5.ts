import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, receipt, range, fig, node, arr, row, dots, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w50-25-mengubah-urutan-kerja-dengan-ai',
    title: 'Asistennya Tetap Menyala, Urutannya yang Berubah',
    excerpt: 'Contoh dulu, lalu tes, baru kode. Tiga kebiasaan kecil supaya asisten AI mempercepat pekerjaan tanpa menggerus pengertianmu, lengkap dengan harganya.',
    tags: ['Asisten AI', 'Kebiasaan kerja'],
    lead: 'Setelah pernah tersandung kode yang tampak benar, ada dua godaan: mematikan alatnya selamanya, atau berjanji akan lebih teliti. Keduanya jarang bertahan sampai Jumat.',
    sections: [
      { id: 'urutan', title: 'Masalahnya ada di urutan', body:
        p('Lihat cara kerja yang paling mudah terbentuk. Kamu meminta kode, kode datang, kamu membacanya, lalu kamu memutuskan apakah itu benar. Pada saat memutuskan, satu-satunya bahan di hadapanmu adalah kode itu sendiri. Ia menjadi terdakwa sekaligus saksi.',
          'Memindahkan satu langkah mengubah semuanya. Tentukan dulu hasil yang benar, dengan sumber di luar kode. Setelah itu, siapa pun boleh menulis isinya.') +
        fig('Urutan yang ditukar', 'Langkah yang disorot pindah ke depan. Sisanya tetap sama.',
          row(node('Contoh hasil', 'dari pemilik aturan', true), arr(), node('Tes', 'contoh yang bisa dijalankan'), arr(), node('Kode', 'boleh ditulis asisten'), arr(), node('Baca', 'jelaskan tiap baris'))) +
        p('Ada keuntungan lain yang baru terasa belakangan. Kalau kodenya nanti diganti, entah oleh alat yang lebih baru atau oleh rekan yang lebih cerdik, contohnya tetap berlaku. Isi fungsi boleh berganti berkali-kali. Tiga baris kesepakatan dengan bagian klaim itu yang menjaga supaya hasilnya tidak ikut bergeser.') },
      { id: 'satu', title: 'Kebiasaan pertama: contoh sebelum kode', body:
        p('Kembali ke batas klaim asuransi. Sebelum meminta apa pun, tulis tiga baris: hari ke-29 boleh, hari ke-30 boleh, hari ke-31 tidak. Bawa ke bagian klaim dan minta anggukan. Baru jadikan tes.',
          'Langkah ini terlihat seperti tambahan pekerjaan. Dalam kenyataannya ia mengambil alih pekerjaan yang tadinya tersebar: menebak maksud tiket, bolak-balik memperbaiki, dan berdebat di kolom tinjauan. Semua orang sekarang menunjuk ke tiga baris yang sama.') +
        p('Tiga baris itu juga lebih mudah dibahas daripada kalimat aturan. Orang jarang membantah tulisan “maksimal 30 hari”, karena bunyinya sudah biasa. Begitu melihat “hari ke-31 tidak”, mereka mulai ingat kasus yang pernah dikecualikan.') },
      { id: 'dua', title: 'Kebiasaan kedua: tidak menerima yang tak terjelaskan', body:
        p('Aturannya pendek: kalau kamu tidak bisa menjelaskan sebuah baris kepada rekan, baris itu belum masuk. Kamu punya beberapa jalan untuk membuatnya terjelaskan.') +
        ol('Tanya asistennya apa maksud baris itu, lalu cocokkan jawabannya dengan dokumentasi resmi.',
          'Coba di berkas kecil terpisah dengan dua atau tiga masukan.',
          'Tulis ulang dengan cara yang lebih sederhana, walau sedikit lebih panjang.',
          'Tanya orang yang lebih paham bagian itu.') +
        p('Jalan ketiga sering diremehkan. Kode yang kurang cerdik dan bisa kamu jelaskan akan menang melawan kode cerdik yang harus kamu takuti setiap kali membuka berkasnya.') },
      { id: 'tiga', title: 'Kebiasaan ketiga: berlatih tanpa bantuan', body:
        p('Sisihkan satu waktu tetap, misalnya Rabu pagi, untuk satu tugas kecil tanpa asisten. Tujuannya menjaga kemampuan yang kamu pakai untuk memeriksa. Orang yang tidak pernah lagi menulis pembanding sendiri akan pelan-pelan berhenti ragu di depan tanda pembanding.',
          'Kecil dan tetap lebih baik daripada besar dan sesekali. Satu tugas dalam dua jam cukup untuk mengingatkan tanganmu bagaimana rasanya tidak tahu.') +
        p('Kalau pagi itu terasa menyebalkan, catat bagian yang membuatnya begitu. Biasanya di situ pemeriksaanmu selama ini paling tipis.') },
      { id: 'harga', title: 'Harganya tampak di papan', body:
        p('Kebiasaan ini tidak gratis, dan lebih baik kamu mengatakannya sebelum ditanya. Jumlah tiket yang kamu tutup akan turun dibandingkan masa ketika semua usulan langsung diterima.') +
        receipt('Satu kesalahan batas yang lolos', 'Contoh rincian untuk menimbang. Ganti dengan catatan dari timmu.', 'jauh di atas lima belas menit',
          ['Menulis tiga contoh di awal', '15 menit'],
          ['Mencari penyebab setelah tayang', 'setengah hari'],
          ['Menelusuri siapa yang terdampak', 'satu hari'],
          ['Meminta maaf dan memproses ulang', 'tim lain ikut'],
          ['Kepercayaan bagian klaim', 'lama pulihnya']) +
        p('Baris pertama hanya biaya mencegah. Empat baris di bawahnya adalah biaya kalau baris pertama dilewati. Perbandingan seperti ini lebih mudah diterima atasan daripada kata “kualitas”.') +
        p('Kumpulkan kejadian nyata dari timmu, walaupun baru satu. Satu kejadian dengan tanggal dan akibat yang jelas lebih berguna daripada perkiraan umum tentang mahalnya bug, dan tidak seorang pun bisa menyebutnya berlebihan.') },
      { id: 'cocokkan', title: 'Sesuaikan, jangan disalin bulat', body:
        p('Ketiga kebiasaan itu dibuat untuk pekerjaan yang memuat aturan. Kalau hari ini kamu menata tampilan halaman, contoh hasil mungkin berupa gambar, dan tes otomatis tidak perlu. Kalau kamu sedang menjajaki ide, balik saja urutannya: minta kode kasar dulu untuk melihat bentuk masalahnya, lalu buang dan mulai lagi dengan contoh.',
          'Alatnya sendiri akan berubah. Mungkin beberapa bulan lagi ia bisa menjalankan tes, memperbaiki, dan mencoba lagi tanpa kamu sentuh. Urutan ini masih masuk akal pada saat itu, karena alat yang bisa mencoba sendiri tetap butuh tahu apa yang disebut berhasil.',
          'Mulai dengan satu kebiasaan selama dua minggu. Kalau harus memilih, ambil yang pertama. Dua kebiasaan lain menjagamu saat membaca, sedangkan contoh yang disepakati menjagamu bahkan ketika kamu sedang lelah.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w50-26-ditanya-kenapa-tiket-menurun',
    title: 'Atasan Bertanya Kenapa Jumlah Tiketmu Menurun',
    excerpt: 'Kamu mulai memeriksa lebih teliti, dan grafiknya melambat. Siapkan jawaban yang menunjukkan akibat, tanpa terdengar seperti mencari alasan.',
    tags: ['Komunikasi', 'Kerja tim'],
    lead: '“Bulan lalu banyak sekali. Sekarang turun. Ada apa?” Pertanyaannya wajar, nadanya biasa saja, dan telapak tanganmu tetap berkeringat.',
    sections: [
      { id: 'momen', title: 'Yang dilihat dari seberang meja', body:
        p('Coba duduk di kursi atasanmu sebentar. Di layarnya ada papan tugas. Bulan lalu, sejak tim memakai asisten AI, kartu berpindah deras. Bulan ini alirannya kembali seperti dulu. Ia tidak melihat berapa kali kamu menahan kode yang salah, karena kode yang ditahan tidak punya kartu.',
          'Jadi pertanyaannya biasanya memang pertanyaan. Ia mungkin khawatir kamu sakit, kewalahan, atau alatnya bermasalah. Kalau kamu menjawab dengan nada bertahan, ia akan mulai menduga hal lain.') +
        vs('Satu bulan dari dua kursi', 'Di papan tugas', 'Di mejamu',
          ['Kartu selesai berkurang', 'Dua aturan keliru ditemukan sebelum rilis'],
          ['Satu kartu diam tiga hari', 'Menunggu kepastian dari bagian keuangan'],
          ['Tidak ada kartu “memeriksa”', 'Waktunya terpakai di sana']) +
        p('Kalau perlu, tanyakan dulu apa yang ia khawatirkan. Jawabannya menentukan bagian mana dari ceritamu yang paling perlu didengar, dan mungkin jauh lebih ringan daripada bayanganmu.') },
      { id: 'jebakan', title: 'Tiga jawaban yang memperburuk keadaan', body:
        ul(b('“Aku jaga kualitas.”') + ' Mungkin benar, tetapi kosong. Orang yang benar-benar lambat pun bisa mengatakannya.',
          b('“Kode dari AI itu berbahaya.”') + ' Terlalu luas, dan terdengar seperti menolak perubahan. Atasanmu mungkin orang yang mengusulkan alat itu.',
          b('“Baik, akan kupercepat.”') + ' Paling nyaman diucapkan. Kamu baru saja berjanji menghentikan kebiasaan yang mencegah masalah, tanpa memberi tahu siapa pun apa yang hilang.') +
        p('Ketiganya tidak memuat kejadian. Padahal kejadianlah yang bisa ditimbang bersama.') +
        p('Jawaban keempat yang juga menggoda adalah menunjuk rekan yang tiketnya masih banyak dan berkata bahwa ia pasti tidak memeriksa. Kamu mungkin tidak tahu cara kerjanya, dan pembicaraan akan bergeser dari pekerjaan menjadi perbandingan antarorang.') },
      { id: 'catatan', title: 'Satu halaman yang sebaiknya sudah ada', body:
        p('Jawaban terbaik disiapkan sebelum pertanyaannya datang. Simpan catatan pendek setiap kali pemeriksaanmu menemukan sesuatu. Contoh dari aplikasi pesan antar katering:') +
        table(['Temuan', 'Kalau lolos', 'Waktu memeriksa'],
          ['Pesanan jam 24.00 masuk ke tanggal yang salah', 'Makanan datang sehari terlambat', '20 menit'],
          ['Potongan dihitung dua kali untuk pelanggan tetap', 'Rugi di setiap pesanan', '35 menit'],
          ['Alamat kosong tetap bisa dibayar', 'Kurir berputar tanpa tujuan', '10 menit']) +
        p('Kolom tengah yang berbicara. Tulis akibatnya bagi orang, jangan istilah teknisnya. Kalau satu kesalahan sempat lolos, masukkan juga, lengkap dengan hari perbaikannya. Catatan yang hanya berisi kemenangan sulit dipercaya.') +
        p('Mulai mencatat hari ini kalau belum punya. Cukup satu baris setiap kali kamu menahan sesuatu, ditulis saat itu juga. Mengingatnya di depan atasan jauh lebih sulit, dan temuan kecil yang paling meyakinkan biasanya sudah terlupa.') },
      { id: 'bicara', title: 'Sepuluh menit pembicaraan', body:
        story('Susunan yang bisa kamu ikuti', 'Beri ruang untuk diam. Orang butuh waktu membaca.',
          { at: 'Menit 0–1', title: 'Akui faktanya', text: '“Betul, jumlahnya turun. Itu akibat perubahan yang kusengaja.”' },
          { at: 'Menit 1–4', title: 'Tunjukkan satu kejadian', text: 'Satu saja, dengan akibat dan lamanya perbaikan.', tag: 'inti' },
          { at: 'Menit 4–6', title: 'Jelaskan yang berubah', text: 'Menulis contoh dulu, memeriksa batas, bertanya kepada pemilik aturan.' },
          { at: 'Menit 6–8', title: 'Tawarkan batas', text: 'Ketat untuk uang dan pesanan, longgar untuk tampilan.', mood: 'up' },
          { at: 'Menit 8–10', title: 'Sepakati tanda berikutnya', text: 'Apa yang akan dilihat bersama sebulan lagi?', mood: 'up' }) +
        p('Bagian keempat penting. Ia menunjukkan bahwa kamu tidak melambat di mana-mana, dan memberi atasanmu sesuatu untuk disetujui atau digeser.') +
        p('Setelah pembicaraan selesai, kirim ringkasannya dalam dua kalimat: bagian mana yang diperiksa ketat, dan apa yang akan dilihat bulan depan. Ringkasan itu melindungi kalian berdua. Atasanmu juga punya atasan yang mungkin menanyakan grafik yang sama, dan sekarang ia punya jawaban yang bisa dibawa.') },
      { id: 'kalimat', title: 'Kalimat yang bisa kamu bawa', body:
        quote('“Bulan lalu cepat, dan satu di antaranya membuat kita dua hari memperbaiki serta meminta maaf ke pelanggan. Sekarang bagian yang menyangkut uang kuperiksa dulu, kira-kira setengah jam per tiket. Kalau menurutmu ada yang tidak perlu seketat itu, aku ingin tahu yang mana.”') +
        p('Kalimat terakhir mengundang keputusan bersama. Kadang atasanmu tahu hal yang tidak kamu tahu, misalnya bahwa sebuah fitur akan dibuang bulan depan dan tidak perlu diperiksa sedalam itu.') },
      { id: 'kalau', title: 'Kalau ia tetap meminta lebih cepat', body:
        p('Itu bisa terjadi, dan belum tentu keputusan yang buruk. Mungkin ada tenggat yang nyata. Sebutkan pemeriksaan mana yang akan dilepas, apa risikonya, dan minta persetujuan yang jelas. Setelah itu kerjakan dengan sungguh-sungguh.',
          'Periksa juga kemungkinan yang tidak enak: mungkin sebagian perlambatanmu memang berasal dari hal lain. Terlalu lama memoles tampilan, takut bertanya, atau memeriksa kode yang tidak berisiko. Kalau catatanmu tidak punya temuan apa pun selama sebulan, longgarkan. Pemeriksaan yang tidak pernah menemukan apa-apa layak dipertanyakan, sama seperti kode yang tidak pernah diperiksa.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w50-27-penggaris-sebelum-kode',
    title: 'Buat Penggarisnya Sebelum Meminta Kodenya',
    excerpt: 'Kalau contoh hasil ditulis lebih dulu, kode dari siapa pun tinggal diukur. Kalau belakangan, kamu cenderung setuju pada apa saja yang tampak wajar.',
    tags: ['Pengujian', 'Asisten AI'],
    lead: 'Penjahit yang baik mengukur pinggangmu sebelum memotong kain. Mengukur sesudahnya juga bisa, hanya saja yang kemudian disesuaikan adalah pinggangnya.',
    sections: [
      { id: 'prinsip', title: 'Urutan memengaruhi penilaian', body:
        p('Jawaban yang sudah terlihat punya daya tarik. Begitu membacanya, pikiranmu mencari alasan mengapa ia masuk akal, dan alasan hampir selalu ditemukan. Ini terjadi pada harga pertama dalam tawar-menawar, pada draf pertama sebuah surat, dan pada kode pertama yang muncul di layar.',
          'Karena itu prinsipnya berbunyi: ' + b('tentukan ciri hasil yang benar sebelum melihat calon hasilnya.') + ' Ciri yang ditulis lebih dulu tidak bisa ikut terpengaruh. Kamu menyebutnya contoh, pengujian penerimaan, atau spesifikasi. Kerjanya sama, yaitu menjadi penggaris.') },
      { id: 'bentuk', title: 'Seperti apa penggarisnya', body:
        p('Penggaris yang baik berupa contoh dengan angka, tidak berupa kata sifat. “Perhitungan cuti harus akurat” tidak bisa mengukur apa pun. Lihat bandingannya untuk aplikasi cuti sebuah pabrik kecil, dengan aturan bahwa akhir pekan tidak memotong jatah:') +
        table(['Cuti dari', 'Sampai', 'Jatah terpotong', 'Alasannya'],
          ['Senin', 'Senin', '1 hari', 'Hari yang sama tetap satu hari'],
          ['Jumat', 'Senin', '2 hari', 'Sabtu dan Minggu dilewati'],
          ['Sabtu', 'Minggu', '0 hari', 'Memang libur'],
          ['Rabu', 'Selasa sebelumnya', 'Ditolak', 'Tanggalnya terbalik']) +
        p('Empat baris itu ditulis dalam beberapa menit dan bisa diperiksa oleh staf personalia yang tidak pernah melihat kode. Kolom alasan membuat mereka bisa membantah, misalnya: “Regu malam bekerja hari Sabtu, lho.”') +
        p('Jangan berusaha menulis semua kemungkinan. Mulai dengan satu contoh biasa, satu di garis batas, satu yang seharusnya ditolak, dan satu yang pernah membuat orang bertengkar. Contoh jenis terakhir paling jarang ditulis dan paling cepat menunjukkan apakah aturannya benar-benar disepakati.') },
      { id: 'mengubah', title: 'Apa yang berubah pada caramu meminta', body:
        p('Dengan penggaris di tangan, permintaanmu kepada asisten menjadi lebih sempit dan lebih jelas. Contohnya ikut disertakan, dan pekerjaannya tinggal memenuhi.') +
        pre('Tulis fungsi hitungJatahCuti(mulai, selesai).\nAkhir pekan tidak memotong jatah.\nContoh yang harus dipenuhi:\n- Senin s.d. Senin: 1\n- Jumat s.d. Senin: 2\n- Sabtu s.d. Minggu: 0\n- selesai sebelum mulai: lempar galat\nKalau ada keadaan yang belum tercakup, sebutkan dulu.') +
        p('Baris terakhir sengaja ditambahkan. Kamu mengundang alat untuk menunjukkan lubang di penggarismu, misalnya soal tanggal merah. Pertanyaannya boleh datang dari mana saja, jawabannya tetap kamu bawa dari personalia.',
          'Tinjauan pun berubah. Kamu tidak lagi bertanya “apakah kode ini kelihatan benar?”. Kamu menjalankan empat contoh dan melihat mana yang meleset. Setelah itu baru membaca kodenya untuk hal lain, seperti kejelasan dan keamanan.') +
        p('Perhatikan pula apa yang tidak ada di dalam permintaan itu. Kamu tidak mengatur nama variabel, cara mengulang, atau pustaka yang dipakai. Karena hasilnya bisa diukur, kamu boleh longgar soal caranya. Orang yang tidak punya penggaris biasanya mengatur cara, sebab hanya itu yang bisa ia lihat.') },
      { id: 'lain', title: 'Prinsip yang sama di dapur dan ruang wawancara', body:
        p('Panitia lomba masak menulis kriteria penilaian sebelum piring pertama datang. Kalau ditulis sesudahnya, kriterianya akan mirip dengan masakan yang paling disukai juri.',
          'Pewawancara kerja yang teliti juga begitu. Ia menulis tiga hal yang harus bisa dilakukan calon pegawai sebelum bertemu siapa pun. Tanpa itu, calon yang pandai bicara akan membentuk ulang syarat jabatannya di tengah percakapan, dan pewawancara merasa itu idenya sendiri.') +
        p('Dalam kedua contoh, menulis kriteria tidak membutuhkan keahlian baru. Yang dibutuhkan hanya mengerjakannya sebelum ada yang memikat mata.') },
      { id: 'retak', title: 'Kapan penggarisnya belum bisa dibuat', body:
        ul(b('Kamu belum mengenal masalahnya.') + ' Kadang perlu melihat bentuk kasar dulu untuk tahu apa yang harus diukur. Minta purwarupa, pelajari, buang, lalu tulis contohnya.',
          b('Hasilnya soal rasa.') + ' Tata letak dan nada tulisan sulit diberi angka. Pakai pembanding: “setenang halaman ini, sepadat halaman itu.”',
          b('Hasilnya tidak tunggal.') + ' Untuk rute pengiriman, banyak jawaban bisa diterima. Ukur sifatnya: semua alamat dikunjungi, tidak ada yang dua kali.') +
        p('Penggaris juga bisa salah. Kalau contoh Jumat sampai Senin ditulis berdasarkan ingatanmu sendiri, semua kode akan patuh kepada kekeliruanmu. Itulah alasan contoh harus sempat dilihat pemilik aturan.') },
      { id: 'mulai', title: 'Dua menit sebelum meminta', body:
        cycle('Penggaris yang ikut tumbuh', 'Setiap keluhan menambah satu garis ukur, sehingga kesalahan yang sama tidak kembali.', 'contoh',
          ['Tulis', 'tiga atau empat contoh dengan hasilnya.'],
          ['Pastikan', 'kepada orang yang memahami aturannya.'],
          ['Ukur', 'kode dari siapa pun dengan contoh itu.'],
          ['Tambah', 'satu contoh setiap kali ada kejutan.']) +
        p('Untuk permintaan berikutnya, coba tahan jarimu dan tulis satu contoh saja: masukan ini, hasilnya itu. Kalau contohnya langsung mengalir, bagus. Kalau kamu macet, kamu baru menemukan bahwa yang hendak diminta belum kamu ketahui. Itu penemuan yang jauh lebih murah sekarang daripada setelah kodenya tampak rapi.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w50-28-tidak-perlu-belajar-dasar',
    title: 'Mitos: Ada AI, Jadi Tidak Perlu Belajar Dasar Lagi',
    excerpt: 'Kalkulator tidak menghapus gunanya paham perkalian. Dasar yang kuat membuatmu berhenti di baris yang janggal, saat orang lain hanya bisa berharap.',
    tags: ['Belajar', 'Asisten AI'],
    lead: 'Kasir memasukkan harga, layar menunjukkan kembalian Rp870.000 untuk uang seratus ribu. Mesinnya percaya diri. Untung kasirnya pernah belajar berhitung.',
    sections: [
      { id: 'terasa', title: 'Kenapa mitos ini masuk akal', body:
        p('Pengalaman sehari-hari mendukungnya. Kamu mengemudi tanpa paham cara kerja mesin. Kamu mengirim foto tanpa tahu bagaimana gambar dimampatkan. Banyak pengetahuan memang boleh dilepas setelah alatnya matang, dan melepasnya memberi ruang untuk hal lain.',
          'Lagi pula, belajar dasar itu lambat, dan alatnya memberi hasil sekarang. Buat apa memahami perulangan bersarang kalau kodenya bisa langsung jadi?',
          'Bedanya terletak pada peranmu. Pengemudi adalah pemakai mobil. Dalam pekerjaan ini kamu orang yang menyatakan mobilnya layak jalan.') },
      { id: 'janggal', title: 'Dasar adalah sumber rasa janggal', body:
        p('Lihat kode untuk mencari nomor kartu anggota yang terdaftar ganda di sebuah pusat kebugaran:') +
        pre('const ganda = anggota.filter((a) =>\n  anggota.filter((b) => b.kartu === a.kartu).length > 1\n);') +
        p('Hasilnya benar. Dengan dua ratus anggota, terasa instan. Orang yang paham dasar akan berhenti karena melihat pencarian di dalam pencarian: untuk setiap anggota, seluruh daftar dibaca lagi. Pada 200 anggota ada 40.000 pemeriksaan. Pada 50.000 anggota, jumlahnya 2,5 miliar.',
          'Orang yang belum punya dasar tidak melihat apa pun yang aneh. Kodenya pendek, rapi, dan tesnya lolos. Ia baru tahu ketika halamannya macet di cabang besar.') +
        vs('Usulan yang sama, dua pembaca', 'Tanpa dasar', 'Dengan dasar',
          ['Semua usulan tampak sama bagusnya', 'Ada baris yang membuat berhenti'],
          ['“Semoga jalan”', '“Bagaimana kalau datanya banyak?”'],
          ['Meminta usulan lain sampai kebetulan pas', 'Meminta perbaikan yang spesifik']) +
        p('Perbaikannya pun mudah kalau kamu tahu apa yang dicari: hitung dulu jumlah kemunculan setiap nomor kartu dalam sekali baca, lalu ambil yang lebih dari satu. Asisten bisa menuliskannya dalam sekejap. Kamu hanya perlu mengenali bahwa ada yang harus diminta.') },
      { id: 'biaya', title: 'Biaya melompati dasar', body:
        p('Kerugian yang pertama terasa adalah saat alatnya mentok. Ia mencoba lima perbaikan, semuanya gagal dengan cara baru, dan kamu tidak bisa menunjuk arah. Yang tersisa hanya menyalin pesan galat berulang kali sambil berharap.',
          'Kerugian kedua lebih halus. Kamu tidak tahu apa yang harus diminta. Orang yang tahu bahwa indeks basis data itu ada bisa bertanya apakah tabelnya punya indeks. Orang yang belum pernah mendengarnya akan meminta “tolong percepat”, lalu menerima apa pun yang datang.') +
        p('Kerugian ketiga menyangkut kepercayaan diri. Orang yang tidak pernah menyelesaikan apa pun dari dasar mudah merasa seperti penumpang di pekerjaannya sendiri. Ia ragu berpendapat dalam rapat karena tidak yakin mana yang ia ketahui dan mana yang hanya pernah lewat di layarnya. Belajar satu hal sampai tuntas, sekecil apa pun, mengembalikan pijakan itu dengan cara yang tidak bisa diberikan oleh jawaban cepat.') },
      { id: 'mana', title: 'Dasar yang mana?', body:
        p('Kabar baiknya, dasar tidak berarti menghafal semuanya. Hafalan susunan kata memang makin murah. Yang tetap mahal adalah gambaran di kepala tentang apa yang sedang terjadi.') +
        dots('Apa yang layak dikuatkan', 'Titiknya gambaran prioritas untuk orang yang bekerja dengan asisten kode, tanpa pengukuran.',
          ['Alur data', 5, 'Dari mana nilai datang, siapa yang mengubahnya.'],
          ['Cara sesuatu gagal', 5, 'Jaringan putus, data kosong, dua orang bersamaan.'],
          ['Biaya', 4, 'Apa yang terjadi kalau datanya seribu kali lipat.'],
          ['Keamanan dasar', 4, 'Masukan siapa yang dipercaya, rahasia disimpan di mana.'],
          ['Hafalan nama fungsi', 1, 'Dokumentasi dan alat sudah cukup membantu.']) +
        p('Pilih satu yang paling sering membuatmu bergantung pada harapan. Pelajari lewat kode yang memang sedang kamu kerjakan, supaya langsung terpakai.') +
        p('Keempat baris teratas punya kesamaan: semuanya membantumu membayangkan apa yang terjadi sebelum kode dijalankan. Bayangan itulah yang memunculkan rasa janggal.') },
      { id: 'pakai', title: 'Memakai alat untuk belajar dasar', body:
        p('Asisten AI termasuk guru yang sabar kalau diminta dengan cara yang tepat. Ubah permintaan “kerjakan” menjadi permintaan yang membuatmu tetap berpikir:') +
        ul('“Jangan beri kodenya. Beri aku pertanyaan yang harus kujawab supaya bisa menulisnya.”',
          '“Ini penjelasanku tentang kode tadi. Tunjukkan bagian yang keliru.”',
          '“Buatkan masukan yang membuat fungsi ini gagal, aku akan menebak alasannya.”') +
        p('Lalu cocokkan penjelasannya dengan dokumentasi resmi. Guru yang sabar pun bisa salah, dan pada tahap belajar kamu belum tentu merasakannya.') },
      { id: 'benar', title: 'Kapan mitosnya cukup benar', body:
        p('Seorang guru yang ingin membuat kuis kecil untuk kelasnya tidak perlu memahami kompleksitas algoritma. Kalau kuisnya macet, ia menutup laman dan memakai kertas. Untuk alat sekali pakai dengan akibat kecil, hasil yang jalan sudah cukup.',
          'Kamu juga tidak perlu menguasai semua dasar sebelum boleh memakai asisten. Keduanya bisa berjalan bersama. Yang perlu dihindari adalah menganggap kemampuan alat sebagai kemampuanmu sendiri, lalu baru menyadari jaraknya ketika laci kasir sudah terbuka dan antrean di depanmu panjang.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w50-29-satu-pagi-tanpa-asisten',
    title: 'Satu Pagi Tanpa Asisten, dan Daftar yang Dihasilkannya',
    excerpt: 'Matikan bantuan selama dua jam, kerjakan satu tugas kecil, catat bagian yang ternyata lupa. Panduan lengkap dengan contoh dan cara menindaklanjutinya.',
    tags: ['Belajar', 'Kebiasaan kerja'],
    lead: 'Kapan terakhir kali kamu menulis perulangan tanpa ada yang menyelesaikan kalimatmu? Kalau harus berpikir lama untuk menjawabnya, pagi Rabu ini milikmu.',
    sections: [
      { id: 'tujuan', title: 'Apa yang dicari, dan yang tidak', body:
        p('Latihan ini dipakai untuk menemukan bagian yang berkarat. Ia tidak dimaksudkan membuktikan bahwa kamu hebat tanpa bantuan, apalagi menghukum diri karena memakai alat. Hasil yang dicari berupa daftar pendek di kertas. Tugas yang selesai hanyalah bonus.',
          'Karena itu, ukuran berhasilnya juga lain. Pagi yang penuh hambatan menghasilkan daftar yang bagus. Pagi yang mulus berarti tugasnya terlalu mudah atau kemampuanmu memang masih segar.') +
        p('Beri tahu rekan bahwa kamu sedang berlatih, supaya kamu tidak terpancing membuktikan sesuatu. Rasa lambat akan datang dalam lima belas menit pertama. Biarkan. Kelambatan itu sering hanya berarti kamu sedang memilih, sesuatu yang belakangan ini dikerjakan alat sebelum kamu sempat menyadarinya.') },
      { id: 'siapkan', title: 'Memilih tugas dan memasang pagar', body:
        table(['Pilih yang', 'Hindari yang'],
          ['Selesai dalam sekitar dua jam', 'Ditunggu orang siang ini'],
          ['Memuat sedikit logika', 'Hanya mengganti teks atau warna'],
          ['Bisa diuji sendiri', 'Menyentuh data sungguhan'],
          ['Memakai bahasa yang kamu pakai sehari-hari', 'Mengharuskanmu belajar perkakas baru']) +
        p('Pagarnya sederhana. Matikan asisten di editor, tutup jendela percakapannya, dan izinkan ' + b('dokumentasi resmi') + ' serta kode yang sudah ada di proyek. Mesin pencari boleh untuk menemukan halaman dokumentasi. Kalau halaman hasil pencarian menampilkan jawaban buatan AI di atas, lewati.',
          'Taruh kertas di samping laptop dengan judul “Lupa”.') +
        p('Kalau sulit menemukan tugas, lihat daftar permintaan kecil yang selalu ditunda: laporan tambahan, saringan pencarian, atau pesan galat yang membingungkan. Tugas seperti itu nyata, hasilnya terpakai, dan tidak ada yang rugi kalau baru selesai besok.') },
      { id: 'contoh', title: 'Contoh satu pagi penuh', body:
        p('Tugasnya: di aplikasi bank sampah, tampilkan total berat setoran per bulan dari daftar transaksi. Datanya berupa tanggal dan berat dalam kilogram.') +
        story('Rabu, dua jam', 'Setiap kali tersendat, tulis satu baris di kertas, buka dokumentasi, lalu lanjutkan.',
          { at: '08.00', title: 'Menulis contoh', text: 'Tiga setoran, dua bulan, hasil dihitung tangan.', mood: 'up' },
          { at: '08.10', title: 'Mengelompokkan', text: 'Tahu harus memakai objek penampung, lupa urutan parameter reduce.', tag: 'lupa 1' },
          { at: '08.35', title: 'Mengambil bulan', text: 'getMonth menghasilkan 0 untuk Januari. Hasilnya meleset satu bulan.', tag: 'lupa 2', mood: 'down' },
          { at: '09.05', title: 'Dua tahun berbeda', text: 'Januari tahun ini dan tahun lalu tercampur. Kuncinya harus memuat tahun.', tag: 'temuan' },
          { at: '09.30', title: 'Menjumlah berat', text: '0,1 + 0,2 tampil 0.30000000000000004. Ingat pernah tahu, lupa alasannya.', tag: 'lupa 3' },
          { at: '09.55', title: 'Selesai', text: 'Kodenya biasa saja dan setiap barisnya bisa dijelaskan.', mood: 'up' }) +
        pre('const totalPerBulan = {};\nfor (const s of setoran) {\n  const bulan = s.tanggal.slice(0, 7); // "2027-03"\n  totalPerBulan[bulan] = (totalPerBulan[bulan] ?? 0) + s.gram;\n}') +
        p('Hasil akhirnya empat baris. Ia memakai teks tanggal berbentuk ' + c('2027-03-14') + ' supaya terhindar dari urusan bulan nol, dan menyimpan berat dalam gram supaya penjumlahannya bulat. Dua keputusan itu lahir dari hambatan pukul 08.35 dan 09.30.') +
        p('Dengan asisten menyala, kedua keputusan itu mungkin sudah diambil sebelum kamu tahu ada pilihannya, tanpa ada yang salah.') },
      { id: 'daftar', title: 'Mengubah “Lupa” menjadi daftar belajar', body:
        p('Nyalakan lagi asistenmu setelah selesai. Lihat kertasnya dan pilah:') +
        ul(b('Lupa susunan kata.') + ' Urutan parameter reduce termasuk ini. Cukup tahu tempat mencarinya, tidak perlu dilatih.',
          b('Lupa perilaku.') + ' Bulan yang dimulai dari nol. Layak diingat, karena kode yang salah tetap jalan tanpa galat.',
          b('Lupa alasan.') + ' Kenapa pecahan desimal tidak tepat. Ini yang paling berharga untuk dipelajari, karena muncul di mana-mana.') +
        p('Pilih satu dari kelompok kedua atau ketiga untuk dipelajari dalam tujuh hari, cukup setengah jam. Coret setelah kamu bisa menjelaskannya dengan contoh. Minta asistenmu mengoreksi penjelasan itu, lalu cocokkan dengan dokumentasi.') +
        p('Pada contoh bank sampah, pilihan yang baik adalah pecahan desimal. Setengah jam cukup untuk memahami bahwa komputer menyimpan angka seperti 0,1 sebagai pendekatan, lalu mencoba tiga penjumlahan sendiri. Sesudah itu, setiap kali melihat kode yang menjumlahkan uang atau berat, kamu akan berhenti sebentar. Berhenti sebentar itulah hasil latihannya.') },
      { id: 'jaga', title: 'Supaya tidak berhenti di percobaan pertama', body:
        checks('Pagi tanpa asisten',
          'Waktunya tetap dan rekan setim tahu.',
          'Tugasnya kecil dan tidak ditunggu siapa pun.',
          'Contoh hasil kutulis sebelum kode.',
          'Setiap hambatan masuk kertas, termasuk yang memalukan.',
          'Satu hal kupilih untuk dipelajari, sisanya kubiarkan.') +
        p('Kalau dua jam terlalu berat, mulai dengan tiga puluh menit pada satu fungsi. Kalau pekerjaanmu sedang genting, lewati sekali tanpa rasa bersalah dan kembali pekan berikutnya.',
          'Bagi yang memakai alat bantu karena kebutuhan, misalnya sulit mengetik lama atau membaca layar, jangan memaksakan versi ini. Kamu tetap bisa berlatih: tentukan sendiri langkah-langkahnya dengan suara, lalu biarkan alat mengetikkan persis yang kamu ucapkan. Yang dilatih di sini adalah keputusannya.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w50-30-aturan-pribadi-memakai-asisten',
    title: 'Menulis Aturan Pribadimu untuk Memakai Asisten AI',
    excerpt: 'Aturan yang bertahan biasanya lahir dari kejadian, bukan dari nasihat umum. Lima pertanyaan untuk menemukan punyamu dan menuliskannya dalam satu baris.',
    tags: ['Refleksi', 'Asisten AI'],
    lead: 'Ada yang memakainya hanya untuk tes. Ada yang mematikannya setiap belajar hal baru. Ada yang belum punya aturan, dan baru menyadarinya saat ditanya.',
    sections: [
      { id: 'sudah', title: 'Kamu mungkin sudah punya aturan', body:
        p('Aturan tidak harus tertulis untuk bekerja. Kalau kamu selalu memeriksa kode pembayaran dua kali tetapi membiarkan kode tampilan lewat, itu aturan. Kalau kamu menerima semua usulan setelah pukul empat sore, itu juga aturan, hanya saja kamu tidak memilihnya.',
          'Refleksi ini mengangkat aturan diam-diam itu ke permukaan supaya bisa dinilai. Siapkan kertas dan jawab berurutan.') +
        p('Kamu juga boleh menemukan bahwa aturanmu saling bertentangan. Mungkin kamu melarang diri memakai alat untuk hal penting, lalu memakainya justru saat tenggat paling genting. Pertentangan semacam itu menarik, karena menunjukkan aturan mana yang runtuh ketika keadaan menekan.') },
      { id: 'lima', title: 'Lima pertanyaan', body:
        ol(b('Untuk apa kamu paling sering memakainya?') + ' Sebut tiga, dengan jujur. “Menulis balasan yang sopan” juga dihitung.',
          b('Kapan kamu sengaja tidak memakainya?') + ' Kalau tidak pernah, tulis tidak pernah.',
          b('Kejadian apa yang pernah membuatmu menyesal menerimanya?') + ' Satu kejadian, dengan akibatnya.',
          b('Apa yang tidak akan pernah kamu tempelkan ke dalamnya?') + ' Pikirkan data orang, kata sandi, dan rahasia kantor.',
          b('Pada jam atau suasana apa kamu paling mudah berkata “ya sudahlah”?')) +
        p('Beri waktu lebih untuk nomor tiga. Aturan yang lahir dari penyesalan jauh lebih awet daripada aturan yang dipinjam dari artikel, termasuk artikel ini.') },
      { id: 'baca', title: 'Membaca jawabannya', body:
        table(['Kalau jawabanmu…', 'Kemungkinan artinya'],
          ['Nomor 1 semuanya hal yang bisa kamu periksa', 'Pemakaianmu sudah punya rem alami'],
          ['Nomor 1 memuat hal yang belum kamu kuasai', 'Kamu butuh pemeriksa dari luar: dokumentasi atau orang'],
          ['Nomor 2 kosong', 'Kebiasaan yang memilih, belum kamu'],
          ['Nomor 3 kosong', 'Belum terjadi, atau belum ada yang memberi tahu'],
          ['Nomor 4 ragu-ragu', 'Cari kebijakan kantormu hari ini juga'],
          ['Nomor 5 sangat jelas', 'Kamu sudah menemukan tempat memasang aturan pertama']) +
        p('Nomor empat tidak bisa ditunda. Pertanyaan lain menyangkut kualitas kerjamu. Yang ini menyangkut hak orang lain atas datanya, dan sekali terkirim tidak bisa ditarik.') +
        p('Lihat juga hubungan antara nomor tiga dan nomor lima. Sering kali kejadian yang kamu sesali berlangsung pada jam atau suasana yang kamu sebut di nomor lima. Kalau cocok, aturanmu sebaiknya mengatur waktunya, dan jenis kodenya bisa menyusul belakangan.') },
      { id: 'tulis', title: 'Rumus satu baris', body:
        p('Aturan yang bagus menyebut pemicu, tindakan, dan alasan. Bentuknya: “Setiap kali ___, aku ___, karena pernah ___.”') +
        quote('“Setiap kali kodenya memuat tanggal, aku menulis contohnya dulu, karena pernah salah sehari di laporan absen.”',
          '“Setiap kali belajar pustaka baru, aku mematikan asisten sampai contoh pertama jalan, karena pernah seminggu memakai tanpa mengerti.”',
          '“Setiap kali sudah lewat jam empat, aku tidak menggabungkan kode yang belum kubaca, karena pernah memperbaikinya jam sembilan malam.”') +
        p('Kalau belum punya kejadian, isi bagian alasan dengan hal yang ingin kamu lindungi. “Karena ini gaji orang” sudah cukup kuat.') +
        vs('Mempertajam aturan', 'Kabur', 'Bisa dijalankan',
          ['Pakai seperlunya', 'Untuk hal baru, coba sendiri dua puluh menit dulu'],
          ['Selalu diperiksa', 'Setiap pembanding dicoba di angka batasnya'],
          ['Hati-hati dengan data', 'Tidak menempelkan data pelanggan, titik']) +
        p('Baca ulang aturanmu dengan suara. Kalau kamu bisa membayangkan persis kapan ia berlaku, bentuknya sudah cukup baik untuk diuji mulai besok pagi.') },
      { id: 'uji', title: 'Uji selama dua minggu', body:
        p('Tempel satu aturan di tempat yang terlihat. Satu saja. Setiap kali kamu melanggarnya, beri titik di kertas, tanpa penjelasan. Setelah dua minggu, lihat jumlah titiknya.') +
        range('Membaca jumlah pelanggaran', 'Contoh patokan kasar untuk dua minggu kerja. Lebih dari 12 titik dibaca sama dengan kelompok terakhir. Ubah sesuai seberapa sering pemicunya muncul.', 'titik', 12,
          { name: 'Aturannya cocok', from: 0, to: 2, note: 'pertahankan' },
          { name: 'Terlalu lebar', from: 3, to: 6, note: 'persempit pemicunya' },
          { name: 'Bukan aturanmu', from: 7, to: 12, note: 'ganti aturannya' }) +
        p('Banyak titik berarti aturannya tidak pas dengan harimu, dan itu informasi tentang aturannya. Tidak ada yang perlu dimarahi.') +
        p('Kalau dalam dua minggu pemicunya tidak pernah muncul, aturannya terlalu jarang terpakai untuk ditempel. Simpan di catatan dan pilih yang lebih dekat dengan pekerjaan harianmu. Ruang di samping layar terbatas, begitu juga perhatianmu.') },
      { id: 'tim', title: 'Ketika aturanmu bertemu aturan orang lain', body:
        p('Rekanmu mungkin punya aturan yang berlawanan. Ia menyuruh alat menulis kode dan menulis tesnya sendiri, sedangkan kamu sebaliknya. Keduanya bisa sehat. Yang perlu disepakati bersama hanya beberapa hal: data apa yang tidak boleh keluar, bagian mana yang wajib dibaca dua orang, dan bagaimana menandai kode yang sebagian besar dibuat alat.',
          'Sisanya biarkan pribadi. Tanyakan saja, “Kejadian apa yang melahirkan aturanmu?” Biasanya ceritanya lebih berguna daripada aturannya, dan kamu bisa meminjam pelajarannya tanpa harus mengalami penyesalannya.') },
    ],
  },
];
