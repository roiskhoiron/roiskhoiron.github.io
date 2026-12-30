import { p, ul, ol, b, quote, table, vs, checks, story, chat, anatomy, quad, stack, receipt, dots, fig, row, node, ask, arr, loop } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w30-31-kapan-tulis-ulang-tepat',
    title: 'Kapan Memulai dari Nol Memang Pilihan yang Tepat',
    excerpt: 'Ada sistem yang layak ditulis ulang. Empat syarat ini membantu membedakannya dari sistem yang hanya sedang membuatmu kesal.',
    tags: ['Penulisan ulang', 'Keputusan'],
    lead: 'Setelah berkali-kali diingatkan soal bahayanya, kamu bisa jatuh ke sisi sebaliknya: menolak setiap usul tulis ulang tanpa memeriksanya. Itu sama malasnya dengan menyetujui semuanya.',
    sections: [
      { id: 'kasus', title: 'Komputer kantin yang tidak bisa diganti', body:
        p('Kantin sebuah kampus memakai program kasir yang hanya mau berjalan di sistem operasi yang sudah lama tidak menerima pembaruan. Komputernya satu. Ketika kipasnya mati bulan lalu, pengurus kantin membeli suku cadang bekas karena program itu menolak dipasang di mesin baru.',
          'Kamu diminta melihatnya. Kodenya tidak terlalu buruk. Harga, potongan karyawan, dan rekap harian dihitung dengan cukup rapi. Kalau hanya menilai mutu kode, kamu akan membiarkannya.',
          'Namun landasannya habis. Mengganti bagian demi bagian butuh tempat berpijak bersama, dan tempat itu yang justru hilang. Usul menulis ulang kali ini punya alasan yang bisa ditunjuk dengan jari.') },
      { id: 'syarat', title: 'Empat syarat yang saling menopang', body:
        p('Alasan yang kuat baru satu dari empat. Sisanya menentukan apakah pekerjaan itu akan selamat sampai selesai.') +
        stack('Penopang sebuah penulisan ulang', 'Dibaca dari bawah. Tanpa aturan yang tertulis, tiga lapis di atasnya berdiri di udara.',
          { name: 'Alasan yang tidak bisa dicapai bertahap', does: 'Membenarkan harga yang akan dibayar.', without: 'kamu membayar mahal untuk hal yang bisa didapat murah' },
          { name: 'Rencana untuk versi lama', does: 'Layanan tetap jalan selama pembangunan.', without: 'setiap gangguan menarikmu kembali ke kode lama' },
          { name: 'Ukuran hitungan minggu', does: 'Selesai sebelum kebutuhan berubah.', without: 'versi baru mengejar sasaran yang terus bergerak' },
          { name: 'Aturan sudah tertulis dan diperiksa pemakainya', does: 'Kamu tahu apa yang harus ada.', without: 'aturannya ditemukan lewat keluhan' }) },
      { id: 'uji', title: 'Menguji kasus kantin', body:
        p('Pakai keempatnya sebagai pertanyaan, dan jawab dengan fakta yang bisa dilihat orang lain.') +
        table(['Syarat', 'Keadaan kantin', 'Cukup?'],
          ['Aturan tertulis', 'Ada 18 aturan, sudah dibaca bersama kasir', 'Ya'],
          ['Hitungan minggu', 'Taksiran lima pekan setelah tiga aturan dicoba', 'Ya'],
          ['Versi lama terawat', 'Komputer lama disimpan sebagai cadangan sampai akhir semester', 'Ya'],
          ['Tidak bisa bertahap', 'Tidak jalan di mesin baru mana pun', 'Ya']) +
        p('Angka di tabel itu contoh. Yang patut ditiru adalah kolom tengahnya: setiap jawaban menyebut sesuatu yang bisa diperiksa. “Sepertinya sebentar” tidak akan lolos di sana.',
          'Kamu lalu memilih jadwal. Pembangunan dimulai menjelang libur semester, saat kantin sepi, dan peralihannya terjadi pada pekan pertama yang masih tenang.') },
      { id: 'kurang', title: 'Kalau salah satunya belum terpenuhi', body:
        p('Syarat yang kosong memberi tahu pekerjaan berikutnya. Aturan belum tertulis? Duduklah bersama kasir. Ukurannya berbulan-bulan? Cari potongan yang bisa berdiri sendiri, misalnya pencatatan penjualan dulu dan laporan belakangan. Versi lama tidak ada yang merawat? Sepakati siapa dan berapa jam seminggu.',
          'Kalau yang kosong adalah syarat terakhir, dan satu-satunya alasan adalah kodenya tidak enak dibaca, hentikan usulnya di sini. Penggantian sebagian akan memberimu hampir semua manfaatnya, dengan taruhan yang jauh lebih kecil.') },
      { id: 'jalan', title: 'Setelah syaratnya lengkap, jaga supaya tetap lengkap', body:
        p('Lolos di awal tidak menjamin apa pun di tengah jalan. Pengurus kantin melihat kemajuanmu dan berkata, “Sekalian bisa pesan dari kelas, ya?” Permintaannya bagus. Kalau kamu menerimanya sekarang, taksiran lima pekan sudah tidak berlaku, dan syarat kedua diam-diam gugur.',
          'Tetapkan satu aturan main sejak hari pertama: versi baru melakukan apa yang dilakukan versi lama, tidak lebih. Ide tambahan dicatat dan dikerjakan setelah peralihan. Dengan begitu kamu selalu punya pembanding yang jelas. Kalau rekap harian kedua versi berbeda, ada yang keliru, dan kamu tahu harus mencari di mana.',
          'Lalu periksa ulang keempat syarat di tengah pekerjaan, misalnya setelah pekan kedua. Taksiran yang sudah meleset jauh pada titik itu jarang membaik sendiri. Lebih baik memperkecil cakupan selagi masih ada waktu untuk memilih.') },
      { id: 'bebas', title: 'Yang tidak perlu melewati pintu ini', body:
        ul('Prototipe yang sejak awal dibuat untuk menjawab satu pertanyaan. Setelah terjawab, buang.',
          'Skrip pribadi yang hanya kamu pakai dan bisa kamu jelaskan dari awal sampai akhir.',
          'Latihan belajar. Menulis ulang untuk memahami adalah cara belajar yang baik, asalkan hasilnya tidak diam-diam dipasang.') +
        p('Pembedanya sederhana: siapa yang terganggu kalau hasilnya salah? Kalau hanya kamu, silakan bersenang-senang. Kalau ada orang yang bekerja dengannya setiap hari, periksa keempat syarat itu dulu.') },
      { id: 'lama', title: 'Hari versi lama dimatikan', body:
        p('Rencana yang baik menyebut akhir dari versi lama. Untuk kantin, komputer tua itu disimpan sampai akhir semester, dinyalakan hanya kalau perlu, lalu datanya dipindahkan ke tempat yang bisa dibaca bertahun-tahun kemudian. Tanpa tanggal seperti itu, penulisan ulang yang berhasil pun meninggalkan dua sistem yang harus dijaga.') },
      { id: 'coba', title: 'Setengah jam dengan modul yang ingin kamu buang', body:
        p('Pilih satu modul yang paling sering kamu maki. Buka satu berkasnya, pasang pengatur waktu tiga puluh menit, dan daftarkan setiap percabangannya. Beri tanda pada yang kamu tahu alasannya.',
          'Yang tidak bertanda itulah yang akan hilang kalau kamu memulai dari nol hari ini. Kalau daftarnya hampir penuh tanda, usulmu mungkin memang sudah matang. Kalau sebagian besar kosong, kamu baru saja menemukan langkah pertamamu, dan langkah itu tidak butuh persetujuan siapa pun.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w30-32-usul-yang-sama-dari-rekanmu',
    title: 'Sekarang Rekanmu yang Berkata “Kita Tulis Ulang Saja”',
    excerpt: 'Semua mata beralih kepadamu, orang yang pernah menarik usul serupa. Cara menanggapi tanpa mematahkan semangat dan tanpa asal mengiyakan.',
    tags: ['Komunikasi', 'Keputusan'],
    lead: 'Kalimatnya sama persis dengan yang pernah kamu ucapkan. Nadanya juga. Bedanya, kali ini kamu duduk di sisi meja yang lain, dan ruangan menunggu reaksimu.',
    sections: [
      { id: 'ruang', title: 'Hening tiga detik di ruang rapat', body:
        p('Studio musik tempat kalian merawat aplikasi sewa ruang punya modul laporan yang menyebalkan. Rekanmu sudah dua hari mencari kenapa total akhir bulan tidak cocok. Pagi ini ia membuka rapat dengan satu kalimat: “Modul laporan ini kita tulis ulang saja.”',
          'Beberapa orang melirikmu. Mereka ingat usulmu dulu, dan ingat bagaimana usul itu kamu tarik kembali. Ada yang mungkin menunggu kamu menggeleng.',
          'Dua reaksi datang paling cepat. Yang pertama, “Jangan, dulu aku juga begitu.” Yang kedua, mengangguk karena kamu tahu persis rasanya. Keduanya menjawab perasaanmu sendiri. Modul laporannya belum dibicarakan sama sekali.') },
      { id: 'beda', title: 'Usul yang mirip bisa punya isi yang berbeda', body:
        p('Pengalamanmu berharga, tetapi ia berasal dari kasus lain. Modul laporan hanya membaca data dan tidak mengubahnya. Kalau hasilnya keliru, kamu bisa menjalankan ulang. Ukurannya mungkin jauh lebih kecil daripada sistem yang dulu ingin kamu buang.') +
        vs('Bandingkan kasusnya', 'Usulmu dulu', 'Usul rekanmu',
          ['Seluruh aplikasi', 'Satu modul'],
          ['Mengubah uang dan jadwal', 'Hanya membaca data'],
          ['Dipakai sepanjang hari', 'Dijalankan sebulan sekali'],
          ['Aturannya tersebar', 'Belum kita ketahui']) +
        p('Baris terakhir adalah hal yang harus dicari. Selama belum tahu, kamu tidak punya dasar untuk menolak maupun menyetujui.') },
      { id: 'jawab', title: 'Kalimat pertama yang menolong', body:
        chat('Sepuluh menit di rapat itu', 'Pertanyaannya terbuka, dan jawabannya bisa mengubah pendapatmu sendiri.',
          { who: 'Rekan', text: 'Modul laporan ini kita tulis ulang saja. Capek.' },
          { who: 'Kamu', text: 'Bisa jadi memang layak. Kita cek empat hal dulu, yuk. Aturan laporannya sudah ada daftarnya?', me: true },
          { who: 'Rekan', text: 'Belum. Tapi yang paham pengurus kas. Paling dua belasan aturan.' },
          { who: 'Kamu', text: 'Kalau ditulis ulang, berapa lama, dan laporan bulan ini pakai apa?', me: true },
          { who: 'Rekan', text: 'Dua pekan. Bulan ini pakai yang lama, sekalian buat pembanding.' }) +
        p('Lihat apa yang terjadi. Rekanmu ternyata sudah memikirkan lebih banyak daripada yang ia ucapkan. Pertanyaan yang tenang memberi ruang untuk mengeluarkannya. Sanggahan akan membuatnya membela diri, dan rincian itu mungkin tidak pernah muncul.') },
      { id: 'ukur', title: 'Mengapa kasus laporan menarik', body:
        p('Modul yang hanya membaca data punya satu kemewahan: hasil lama bisa dijadikan kunci jawaban. Rekanmu dapat menjalankan laporan versi baru untuk enam bulan terakhir dan mencocokkannya dengan yang sudah tersimpan. Setiap selisih menunjuk ke satu aturan yang belum dikenal, dan tidak seorang pun terganggu selama pencarian berlangsung.',
          'Ada satu jebakan. Total bulan lalu yang tidak cocok itulah sebab usul ini muncul. Jadi sebagian kunci jawabannya mungkin memang keliru. Sepakati dari awal siapa yang memutuskan ketika hasil baru dan hasil lama berbeda. Untuk studio itu, orangnya pengurus kas.',
          'Sampaikan kedua hal ini kepada rekanmu sebagai bahan, tanpa nada menguji. Ia akan merasakan bahwa kamu sedang ikut memikirkan usulnya, dan percakapan berikutnya menjadi jauh lebih ringan.') },
      { id: 'hindari', title: 'Kalimat yang sebaiknya ditelan dulu', body:
        table(['Yang ingin diucapkan', 'Yang terdengar', 'Gantinya'],
          ['“Dulu aku juga berpikir begitu.”', 'Kamu belum cukup dewasa', '“Dulu aku tersandung di aturan. Di sini bagaimana?”'],
          ['“Menulis ulang selalu gagal.”', 'Diskusi selesai', '“Apa yang membuat ini beda dari yang gagal?”'],
          ['“Terserah, kamu yang kerjakan.”', 'Aku tidak ikut menanggung', '“Aku bantu periksa daftarnya sore ini.”']) +
        p('Kolom tengah penting diingat ketika kamu lebih senior. Satu kalimatmu berbobot lebih besar daripada yang kamu kira, dan orang bisa berhenti mengusulkan apa pun setelah dua kali dipatahkan.') },
      { id: 'tutup', title: 'Menutup rapat dengan pekerjaan', body:
        p('Rapat seperti ini jarang bisa memutuskan. Yang bisa dihasilkan adalah satu tugas kecil dengan tanggal.') +
        story('Dari usul ke keputusan', 'Jadwal contoh untuk modul berukuran kecil.',
          { at: 'Selasa', title: 'Daftar aturan', text: 'Rekanmu duduk satu jam bersama pengurus kas.' },
          { at: 'Rabu', title: 'Coba satu laporan', text: 'Tulis ulang satu laporan, cocokkan dengan bulan lalu.', tag: 'uji nyata' },
          { at: 'Kamis', title: 'Lihat empat syarat', text: 'Lima belas menit, berdua saja sudah cukup.' },
          { at: 'Jumat', title: 'Putuskan', text: 'Lanjut, perkecil, atau batalkan. Tulis alasannya.', mood: 'up' }) +
        p('Kalau hasilnya “lanjut”, dukung sepenuhnya. Kamu tidak kalah, dan pengalamanmu sudah bekerja lewat pertanyaan tadi. Kalau hasilnya “batalkan”, biarkan rekanmu yang menyampaikannya. Orang yang menemukan sendiri alasannya akan mengingatnya jauh lebih lama.') },
      { id: 'cermin', title: 'Satu hal untuk dirimu sendiri', body:
        p('Perhatikan bila ada rasa puas kecil ketika usul orang lain goyah. Itu manusiawi, dan ia merusak penilaianmu. Tujuan percakapan tadi adalah menemukan jalan yang baik untuk modul laporan, termasuk kalau jalan itu dulu tertutup bagimu.',
          'Setelah rapat, sempatkan menyapa rekanmu berdua saja. Tanyakan apa yang paling melelahkan dari dua hari kemarin. Kadang yang ia butuhkan sore ini adalah teman mencari selisihnya, dan usul besar itu bisa dibicarakan besok dengan kepala yang lebih ringan.',
          'Simpan empat pertanyaannya di tempat yang bisa dibuka semua orang. Dengan begitu usul berikutnya tidak perlu lagi melirik ke arahmu untuk mendapat izin.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w30-33-jelaskan-tanpa-membuka-kode',
    title: 'Bisakah Kamu Menjelaskan Sistem Lama Tanpa Membuka Kodenya?',
    excerpt: 'Penulisan ulang yang sehat dimulai dari pemahaman. Satu uji sederhana menunjukkan apakah kamu sedang membangun ulang atau menebak ulang.',
    tags: ['Penulisan ulang', 'Pemahaman'],
    lead: 'Tutup editornya. Ambil kertas. Jelaskan kepada seseorang bagaimana sistem lama bekerja, dari masukan pertama sampai hasil terakhir. Tempat kamu mulai berkata “kira-kira” adalah tempat bahayanya.',
    sections: [
      { id: 'uji', title: 'Uji kertas kosong', body:
        p('Prinsipnya begini: menulis ulang berjalan baik kalau kamu sudah tahu apa yang harus dihasilkan. Pada saat itu pekerjaanmu tinggal memindahkan pengetahuan ke bentuk yang lebih rapi. Kalau pengetahuannya belum ada, kamu sedang menebak ulang, hanya saja tebakannya ditulis dengan nama variabel yang lebih enak dibaca.',
          'Menutup kode membuat perbedaannya terasa. Selama berkasnya terbuka, kamu bisa merasa paham karena setiap baris bisa dibaca. Mengenali jawaban dan bisa menyebutkannya sendiri adalah dua kemampuan yang berbeda, seperti yang diketahui semua orang yang pernah belajar semalam sebelum ujian.') },
      { id: 'contoh', title: 'Komisi di sebuah salon', body:
        p('Salon langgananmu menghitung komisi penata rambut dengan modul tua yang ingin kamu ganti. Kamu mencoba menjelaskannya di atas kertas kepada seorang rekan.') +
        anatomy('Penjelasan yang keluar dari mulutmu', 'Bagian yang ragu lebih berguna daripada bagian yang lancar.',
          ['Setiap layanan punya persentase komisi.', 'Lancar. Ini jalan utama, siapa pun di tim tahu.'],
          ['Kalau dikerjakan dua orang, komisinya dibagi… kayaknya rata.', 'Kata “kayaknya” menandai aturan yang belum pernah kamu periksa.'],
          ['Terus ada potongan apa gitu untuk produk.', 'Kamu tahu ada sesuatu, tanpa tahu isinya. Ini lubang.'],
          ['Akhir bulan ditotal.', 'Terdengar selesai. Lalu bagaimana dengan layanan yang dibatalkan setelah dibayar?']) +
        p('Dalam satu menit kamu menemukan tiga hal yang harus ditanyakan. Tidak satu pun terlihat ketika kamu hanya memandangi kodenya dan merasa jengkel.') },
      { id: 'kenapa', title: 'Kenapa memahami sering mengecilkan pekerjaan', body:
        p('Hal menarik terjadi setelah lubang itu ditutup. Kamu bertanya kepada pemilik salon dan tahu bahwa pembagian komisi mengikuti tahap pengerjaan, bahwa potongan produk hanya untuk pewarna impor, dan bahwa sisanya sederhana.',
          'Tiba-tiba modul yang tadinya tampak seperti belantara punya dua titik rumit saja. Selebihnya nama yang buruk dan pengulangan. Sekarang ada pilihan yang sebelumnya tidak terlihat: ganti nama, pisahkan dua aturan itu ke fungsi sendiri, dan biarkan yang lain.') +
        vs('Sebelum dan sesudah paham', 'Terasa', 'Ternyata',
          ['Semuanya kusut', 'Dua aturan yang rumit'],
          ['Harus dari nol', 'Cukup dua fungsi dan nama yang jelas'],
          ['Berbulan-bulan', 'Contoh: empat hari']) +
        p('Karena itu memahami tidak pernah terbuang. Kalau tetap menulis ulang, kamu punya bahan. Kalau tidak, kamu punya perbaikan yang lebih murah.') },
      { id: 'domain', title: 'Resep yang ditulis ulang', body:
        p('Ada warung yang ingin membukukan resep rendang milik nenek pemiliknya supaya bisa dimasak di cabang. Menyalin daftar bahannya mudah. Hasilnya berbeda di setiap cabang, karena sang nenek mengecilkan api “kalau minyaknya sudah keluar” dan tidak pernah menganggap itu bagian dari resep.',
          'Yang harus dilakukan adalah berdiri di dapurnya dan bertanya pada saat apinya dikecilkan. Setelah itu resepnya boleh ditulis dengan gaya apa pun. Pengetahuannya sudah selamat.') },
      { id: 'cara', title: 'Menutup lubang tanpa membaca semua baris', body:
        p('Kamu tidak harus membaca kode lama dari atas sampai bawah. Mulai dari lubang yang ditemukan di kertas, lalu cari jawabannya lewat jalan terpendek.') +
        ul('Tanyakan kepada pemakainya dengan contoh: “Kemarin ada pewarnaan yang dikerjakan dua orang. Siapa dapat berapa?”',
          'Cari satu kejadian nyata di data, dan telusuri bagaimana angkanya terbentuk.',
          'Buka hanya bagian kode yang menyangkut kejadian itu, lalu tulis aturannya dalam satu kalimat biasa.') +
        p('Bandingkan ketiga jawabannya. Kalau pemakai, data, dan kode sepakat, lubangnya tertutup. Kalau tidak sepakat, kamu menemukan sesuatu yang bahkan pemilik salon belum tahu, dan itu lebih penting daripada rencana tulis ulangnya.') },
      { id: 'cukup', title: 'Seberapa paham disebut cukup?', body:
        p('Pemahaman sempurna tidak akan pernah datang, dan menunggunya adalah cara halus untuk tidak memulai. Pakai tiga tanda ini sebagai garis cukup:') +
        ol('Kamu bisa menjelaskan jalan utama dan pengecualiannya kepada orang yang memakainya, dan ia tidak mengoreksi hal besar.',
          'Untuk beberapa masukan acak dari data nyata, kamu bisa menebak hasilnya sebelum menjalankan sistem lama.',
          'Aturan yang belum dipahami sudah punya daftar, dan daftarnya pendek.') +
        p('Tanda kedua paling jujur. Ambil sepuluh kejadian komisi dari bulan lalu, tulis tebakanmu, lalu cocokkan. Setiap tebakan yang meleset adalah satu aturan yang belum kamu kenal.') },
      { id: 'batas', title: 'Kapan prinsip ini melonggar', body:
        p('Ada kalanya sistem lama tidak perlu dipahami seluruhnya, karena usahanya sendiri sudah berubah. Kalau salon itu berganti dari komisi ke gaji tetap, aturan lamanya cukup diketahui untuk membaca data lama. Yang harus kamu pahami adalah cara kerja yang baru.',
          'Untuk keadaan selain itu, coba uji kertas kosong hari ini. Lima menit, satu modul, satu pendengar. Garis bawahi setiap “kayaknya”. Jumlah garis bawah itu memberi tahu apakah kamu siap menulis, atau masih perlu bertanya.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w30-34-menulis-ulang-selalu-buruk',
    title: 'Mitos: Menulis Ulang Kode Itu Selalu Ide Buruk',
    excerpt: 'Nasihat ini lahir dari pengalaman pahit, lalu berubah menjadi larangan. Kapan ia melindungimu, dan kapan ia membuatmu menambal tanpa akhir?',
    tags: ['Mitos', 'Penulisan ulang'],
    lead: 'Kamu mengusulkan menulis ulang skrip dua ratus baris, dan seseorang langsung mengutip nasihat terkenal tentang bahayanya. Diskusi berhenti di situ, padahal yang dibicarakan cuma skrip dua ratus baris.',
    sections: [
      { id: 'asal', title: 'Dari mana larangan ini datang', body:
        p('Banyak orang di industri ini pernah melihat proyek tulis ulang yang membengkak, terlambat, lalu ditinggalkan. Pengalaman seperti itu membekas. Wajar kalau nasihat yang diteruskan kepada orang baru berbunyi tegas: jangan.',
          'Nasihat yang tegas mudah diingat dan mudah diulang. Sayangnya, dalam perjalanan itu ukurannya hilang. Peringatan tentang sistem besar yang dipakai banyak orang berubah menjadi larangan untuk segala hal, dari sistem perbankan sampai skrip pengganti nama berkas.') },
      { id: 'biaya', title: 'Harga dari kata “selalu”', body:
        p('Sebuah kebun hidroponik punya skrip yang membaca sensor kelembapan dan mengirim peringatan. Skripnya ditulis terburu-buru, tanpa tes, dengan alamat sensor tertanam di mana-mana. Setiap kali sensor diganti, kamu menghabiskan setengah hari.',
          'Aturannya hanya lima dan semuanya kamu hafal. Menulis ulang butuh sekitar dua hari. Karena “menulis ulang itu buruk”, kamu menambalnya.') +
        receipt('Struk menambal skrip sensor', 'Angka contoh selama setengah tahun. Dua hari yang ditakuti itu ternyata pilihan yang lebih murah.', 'sekitar empat hari',
          ['Lima kali ganti sensor', 'dua setengah hari'],
          ['Peringatan palsu yang diselidiki', 'satu hari'],
          ['Menjelaskan skrip ke rekan', 'setengah hari']) +
        p('Biaya larangan ini jarang terlihat, karena tidak ada proyek gagal yang bisa ditunjuk. Yang ada hanya potongan waktu kecil yang terus keluar, dan orang yang belajar bahwa mengusulkan perbaikan akan dibalas dengan kutipan.') },
      { id: 'pilah', title: 'Tiga pertanyaan pengganti kata “selalu”', body:
        p('Alih-alih bertanya apakah menulis ulang itu baik, tanyakan keadaan benda yang sedang dibicarakan: seberapa besar, seberapa diketahui aturannya, dan bagaimana nasib versi lamanya. Dua pertanyaan pertama sudah memilah sebagian besar kasus.') +
        quad('Peta kasar menulis ulang', 'Kotak yang disorot paling sering disia-siakan oleh larangan ini.', ['Aturan belum jelas', 'Aturan jelas'], ['Kecil', 'Besar'],
          [['Pelajari dulu', 'Sehari bertanya, lalu putuskan'], ['Silakan', 'Sering lebih murah daripada ditambal'],
           ['Jangan', 'Di sinilah cerita pahit itu berasal'], ['Pecah dulu', 'Ganti potongan demi potongan']], 1) +
        p('Skrip sensor tadi berada di kanan atas. Sistem kasir jaringan toko yang aturannya hanya diketahui orang yang sudah pindah berada di kiri bawah. Memakai satu nasihat untuk keduanya pasti keliru di salah satunya.') },
      { id: 'tambal', title: 'Menambal juga keputusan yang punya risiko', body:
        p('Larangan ini menyimpan anggapan bahwa tidak menulis ulang berarti aman. Padahal setiap tambalan mengubah kode yang sulit dipahami, sering tanpa tes, dan sering dalam keadaan terburu-buru. Skrip kebun tadi pernah mengirim peringatan palsu justru karena tambalan sebelumnya.',
          'Jadi bandingkan dua pilihan dengan ukuran yang sama. Untuk menulis ulang, tanyakan apa yang bisa hilang. Untuk menambal, tanyakan berapa kali lagi kamu akan kembali ke berkas ini dalam setengah tahun, dan apa yang bisa rusak setiap kali. Kadang jawabannya “sekali, dan kecil”. Kalau begitu, tambal saja dengan tenang.',
          'Kalau jawabannya “hampir setiap bulan”, pilihan yang terdengar hati-hati itu ternyata yang lebih berisiko. Ia hanya membagi risikonya menjadi potongan kecil sehingga tidak ada yang merasa perlu membicarakannya di rapat.') },
      { id: 'lain', title: 'Keadaan yang tidak memberi pilihan', body:
        ul(`${b('Landasannya berakhir.')} Layanan yang kamu tumpangi mengumumkan tanggal penutupan, atau perangkatnya tidak lagi diproduksi. Pertanyaannya tinggal kapan dan bagaimana.`,
          `${b('Prototipe yang telanjur dipakai.')} Ia dibuat dalam tiga hari untuk mencoba gagasan, tanpa pemeriksaan hak akses. Menambalnya menjadi produk bisa lebih mahal daripada membuatnya dengan benar.`,
          `${b('Kebutuhannya sudah berganti.')} Kalau hampir tidak ada aturan lama yang masih berlaku, tidak banyak yang bisa hilang.`) +
        p('Pada butir kedua, ingatlah bahwa prototipe yang sudah dipakai orang selama setahun mulai menyimpan aturan juga. Umurnya mengubah statusnya, walaupun namanya masih “percobaan”.') },
      { id: 'benar', title: 'Kapan larangan itu patut didengar', body:
        p('Untuk sistem besar yang menghasilkan uang setiap hari, dengan aturan yang tidak lengkap dan tim yang juga harus merawat versi lama, larangan itu hampir selalu benar. Di sana beban pembuktian ada pada orang yang ingin menulis ulang.',
          'Ia juga patut didengar ketika kamu sedang sangat kesal. Emosi membuat setiap modul tampak kecil dan setiap aturan tampak jelas. Tunggu sehari, lalu tempatkan lagi modulnya di peta.') },
      { id: 'ucap', title: 'Kalau ada yang mengutip nasihat itu', body:
        p('Jangan membalas dengan kutipan tandingan. Bawa ukurannya ke meja:') +
        quote('“Setuju untuk sistem kasirnya. Yang ini dua ratus baris, aturannya lima, dan sudah kutulis semua. Versi lama tetap jalan sampai yang baru cocok selama sepekan. Kalau dalam tiga hari belum selesai, aku berhenti dan kita tambal.”') +
        p('Kalimat terakhir membuat usulmu mudah disetujui. Kerugian terbesarnya sudah diberi pagar, dan orang yang ragu tahu persis kapan ia boleh menagih janji itu. Coba tulis versi milikmu sekarang, untuk satu skrip kecil yang sudah terlalu lama kamu tambal.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w30-35-empat-syarat-sebelum-dari-nol',
    title: 'Memeriksa Empat Syarat Sebelum Menulis Baris Pertama',
    excerpt: 'Satu lembar tiket, empat syarat, dan bukti untuk tiap centang. Dikerjakan utuh pada modul jadwal sewa lapangan sampai keputusannya keluar.',
    tags: ['Praktik', 'Keputusan'],
    lead: 'Centang tanpa bukti hanyalah harapan berbentuk kotak. Dalam latihan ini setiap centang harus ditemani sesuatu yang bisa dibuka orang lain: berkas, angka, atau nama peran.',
    sections: [
      { id: 'siap', title: 'Siapkan satu tiket', body:
        p('Contoh yang dipakai: modul jadwal sewa di tempat futsal. Pemesanan berulang sering bentrok, dan kamu ingin menulis ulang modul itu. Buat satu tiket berjudul “Periksa: tulis ulang modul jadwal?” dan sediakan empat bagian di dalamnya.',
          'Tulis juga siapa yang akan membaca hasilnya. Pakai tanda tanya di judulnya. Tiket ini boleh berakhir dengan kata tidak, dan semua orang yang membacanya perlu tahu itu sejak awal.') +
        fig('Alur pemeriksaan', 'Syarat yang kurang menjadi pekerjaan berikutnya, lalu diperiksa lagi.',
          row(node('Tiket', 'empat syarat'), arr(), ask('Semua ada buktinya?'), arr('ya'), node('Mulai', 'dengan batas waktu', true))) +
        loop('Belum: kerjakan yang kurang, lalu kembali ke tiket') },
      { id: 'satu', title: 'Syarat 1: aturannya tertulis dan sudah diperiksa', body:
        p('Buktinya berupa tautan ke daftar aturan dan nama peran yang membacanya. Di tempat futsal itu daftarnya berisi sebelas aturan. Penjaga loket membacanya dan menambahkan dua: lapangan nomor tiga tidak disewakan saat hujan, dan pelanggan tetap boleh menggeser jam sampai sore.',
          'Fakta bahwa ada tambahan justru menenangkan. Daftar yang dikembalikan tanpa satu koreksi pun biasanya belum benar-benar dibaca. Kalau itu terjadi, minta pembacanya menceritakan satu hari yang kacau, lalu cocokkan ceritanya dengan daftar.') },
      { id: 'dua', title: 'Syarat 2: selesai dalam hitungan minggu', body:
        p('Jangan menebak dari jumlah baris kode. Kerjakan dua aturan sungguhan, satu mudah dan satu sulit, lalu catat waktunya. Misalnya pemesanan biasa makan setengah hari dan pemesanan berulang dua hari. Untuk tiga belas aturan, ditambah pemindahan data dan pengujian bersama loket, taksiran contohnya tiga sampai empat pekan.',
          'Kalau hasilnya jauh di atas itu, potong. Mungkin pemesanan berulang saja yang ditulis ulang, sementara pemesanan biasa tetap memakai kode lama.') },
      { id: 'tiga', title: 'Syarat 3: versi lama ada yang merawat', body:
        p('Buktinya tiga jawaban pendek: siapa yang membetulkan gangguan, permintaan apa yang ditahan, dan bagaimana caranya kembali kalau versi baru bermasalah. Tulis juga tanggal yang harus dihindari. Di tempat futsal, turnamen antar kampung adalah pekan yang haram untuk peralihan.',
          'Permintaan yang ditahan sebaiknya diucapkan langsung kepada orang yang memintanya. Orang bisa menerima penundaan yang diberitahukan. Yang membuat marah adalah penundaan yang ditemukan sendiri.') },
      { id: 'empat', title: 'Syarat 4: tidak bisa dicapai bertahap', body:
        p('Ini syarat yang paling sering dicentang dengan malas. Paksa dirimu menulis cara bertahap yang terbaik, lalu jelaskan di mana cara itu buntu. Untuk modul jadwal, cara bertahapnya begini: pisahkan pemeriksaan bentrok ke satu fungsi, arahkan semua layar ke sana, lalu ganti isinya.',
          'Setelah ditulis, ternyata tidak buntu. Pemeriksaan bentrok bisa dipisahkan dalam beberapa hari, dan keluhan utamanya hilang. Syarat keempat gagal, dan itu kabar baik.') },
      { id: 'jebakan', title: 'Tiga cara centang menipu', body:
        p('Sebelum menulis keputusan, baca lagi buktimu dengan sikap orang yang tidak setuju. Yang paling sering lolos adalah ini:') +
        ul(`${b('Bukti yang ditulis oleh pengusulnya sendiri.')} Daftar aturan yang hanya diperiksa programmer masih berupa ingatan programmer. Cari koreksi dari loket.`,
          `${b('Percobaan yang memilih aturan termudah.')} Dua aturan mudah akan memberi taksiran yang manis. Setidaknya satu harus yang membuatmu enggan memulai.`,
          `${b('Perawat yang belum ditanya.')} Menulis “rekan backend” di tiket tidak berarti ia tahu dan bersedia. Minta ia sendiri yang mencentangnya.`) +
        p('Kalau ada satu bukti yang goyah, turunkan centangnya. Lebih baik malu sebentar di tiket daripada menjelaskan jadwal yang meleset kepada pemilik lapangan sebulan kemudian. Seluruh pemeriksaan ini cukup dikerjakan dalam dua atau tiga hari di sela pekerjaan biasa. Kalau terasa lebih lama, tandanya aturan yang belum diketahui masih banyak, dan syarat pertama yang perlu kamu kejar.') },
      { id: 'hasil', title: 'Tulis keputusannya', body:
        table(['Syarat', 'Bukti', 'Hasil'],
          ['Aturan tertulis', '13 aturan, diperiksa penjaga loket', 'Terpenuhi'],
          ['Hitungan minggu', '3–4 pekan dari dua percobaan', 'Terpenuhi'],
          ['Versi lama terawat', 'Rekan backend, Senin dan Kamis', 'Terpenuhi'],
          ['Tidak bisa bertahap', 'Pemeriksaan bentrok bisa dipisah', 'Tidak terpenuhi']) +
        quote('Keputusan [tanggal]: tidak menulis ulang modul jadwal. Pemeriksaan bentrok dipisah lebih dulu, taksiran [jumlah hari]. Ditinjau lagi kalau pemesanan berulang masih bentrok setelah itu.') +
        p('Tiga dari empat bukan nilai lulus. Satu syarat yang kosong cukup untuk mengubah arah, dan daftar aturannya tetap terpakai untuk pekerjaan yang lebih kecil.',
          'Biarkan tiketnya bisa dicari. Beberapa bulan lagi seseorang akan mengusulkan hal yang sama, dan ia bisa mulai dari alasanmu tanpa mengulang semuanya.') },
      { id: 'salin', title: 'Salin untuk tiketmu', body:
        checks('Empat syarat, masing-masing dengan bukti',
          'Aturan lama tertulis dan dikoreksi oleh pemakainya. Bukti: tautan daftar.',
          'Selesai dalam hitungan minggu. Bukti: waktu dua aturan yang sudah dicoba.',
          'Versi lama punya perawat, daftar tunda, dan jalan kembali. Bukti: nama peran dan tanggal.',
          'Cara bertahap sudah ditulis dan jelas buntunya. Bukti: satu paragraf.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w30-36-tulis-ulang-yang-berhasil',
    title: 'Ingat Lagi Tulis Ulang yang Hasilnya Memang Lebih Baik',
    excerpt: 'Cerita gagal mudah dicari. Kali ini telusuri yang berhasil, sekecil apa pun, dan temukan syarat yang diam-diam terpenuhi saat itu.',
    tags: ['Refleksi', 'Penulisan ulang'],
    lead: 'Mungkin hanya satu formulir, satu skrip, atau satu halaman yang dulu selalu bermasalah. Kamu menulisnya lagi dari awal, dan sejak itu tidak ada yang mengeluh. Kenapa yang itu berhasil?',
    sections: [
      { id: 'pilih', title: 'Pilih satu yang benar-benar selesai', body:
        p('Syaratnya dua: versi barunya dipakai orang, dan versi lamanya sudah hilang. Ukurannya bebas. Skrip untuk menyusun jadwal piket pun boleh, asalkan sungguh menggantikan yang sebelumnya.',
          'Kalau yang teringat hanya yang gagal, turunkan ukurannya. Hampir semua orang pernah menulis ulang satu fungsi dengan sukses. Karena tidak menyakitkan, kejadian itu tidak pernah diceritakan, dan tidak pernah dipelajari.') +
        p('Tulis tiga baris dulu: apa yang diganti, berapa lama, dan siapa yang memakainya. Biarkan kasar.') },
      { id: 'tahu', title: 'Seberapa banyak yang sudah kamu tahu saat itu?', body:
        p('Kembali ke hari sebelum kamu mulai. Dari mana kamu tahu apa yang harus dihasilkan?') +
        ul(`${b('Kamu sendiri pemakainya.')} Aturannya ada di kepalamu, dan setiap kekeliruan langsung terasa. Untuk sistem milik orang lain, kamu perlu mencari pengganti kedekatan itu, misalnya duduk di samping mereka.`,
          `${b('Kamu sudah lama merawat versi lamanya.')} Berbulan-bulan memperbaiki gangguan ternyata adalah masa belajar. Tulis ulangnya cepat karena bagian lambatnya sudah dibayar di muka.`,
          `${b('Kamu tidak tahu banyak, dan tetap berhasil.')} Periksa apakah ada orang yang mengoreksi di sepanjang jalan, atau apakah akibat kekeliruannya memang ringan.`) },
      { id: 'faktor', title: 'Beri bobot pada penyebabnya', body:
        p('Nilai kelima hal ini untuk kejadianmu. Berikut contoh isian untuk penulisan ulang formulir pendaftaran lomba lari di sebuah komunitas.') +
        dots('Yang membuat formulir itu berhasil', 'Contoh penilaian. Isi versi milikmu sebelum membaca paragraf berikutnya.',
          ['Ukurannya kecil', 5, 'Satu halaman, satu tabel'],
          ['Aturannya diketahui', 4, 'Panitia yang sama selama tiga tahun'],
          ['Ada tenggat alami', 4, 'Pendaftaran dibuka tanggal tertentu'],
          ['Versi lama bisa menunggu', 5, 'Tidak ada lomba di bulan itu'],
          ['Teknologi baru', 1, 'Hampir tidak berpengaruh']) +
        p('Kalau kamu memberi titik terbanyak pada teknologi, coba uji: seandainya memakai alat yang lama dengan pengetahuan yang sama, apakah hasilnya tetap lebih baik? Sering kali jawabannya ya. Pujian yang jatuh ke alat sebenarnya milik pemahaman.') },
      { id: 'untung', title: 'Mana yang kemampuan, mana yang keberuntungan?', body:
        p('Pertanyaan ini agak menusuk, dan ia yang paling berguna. Tidak adanya lomba pada bulan itu mungkin kebetulan. Kalau pekerjaan berikutnya kamu mulai di tengah musim ramai, faktor itu hilang.') +
        table(['Faktor', 'Kebetulan atau dipilih?', 'Supaya terulang'],
          ['Waktu yang sepi', 'Kebetulan', 'Lihat kalender sebelum menetapkan tanggal'],
          ['Panitia yang tahu aturan', 'Kebetulan', 'Minta seorang pemakai senior sejak hari pertama'],
          ['Satu halaman saja', 'Dipilih', 'Pertahankan: tolak tambahan di tengah jalan']) +
        p('Yang masuk kolom kebetulan layak diubah menjadi kebiasaan. Dengan begitu kamu tidak perlu berharap keberuntungannya datang dua kali.') },
      { id: 'tolak', title: 'Apa yang kamu tolak waktu itu?', body:
        p('Pekerjaan yang selesai hampir selalu punya daftar hal yang tidak dikerjakan. Ingat permintaan yang datang di tengah jalan. Panitia lomba mungkin ingin sekalian ada pilihan ukuran kaus, atau pembayaran langsung di formulir. Apa jawabanmu?') +
        ul(`${b('Kamu menolak atau menundanya.')} Itu kemampuan, walaupun waktu itu terasa seperti kemalasan. Catat kalimat yang kamu pakai, karena kamu akan membutuhkannya lagi.`,
          `${b('Tidak ada yang meminta apa-apa.')} Pekerjaannya mungkin tidak terlihat oleh siapa pun. Lain kali, saat orang memperhatikan, permintaan tambahan akan datang dan kamu perlu bersiap.`,
          `${b('Kamu menerimanya, dan tetap selesai.')} Periksa seberapa kecil tambahannya. Kelonggaran itu ada batasnya, dan pada pekerjaan yang lebih besar batasnya lebih cepat tercapai.`) },
      { id: 'hampir', title: 'Bagian mana yang hampir gagal?', body:
        p('Keberhasilan yang mulus di ingatan biasanya punya satu malam yang buruk. Mungkin data lama tidak cocok, atau ada aturan yang baru ketahuan di hari peluncuran. Ingat malam itu, dan tanyakan apa yang menyelamatkanmu.',
          'Kalau jawabannya “aku begadang”, catat sebagai peringatan. Cara itu tidak akan cukup untuk pekerjaan yang tiga kali lebih besar. Kalau jawabannya “versi lamanya masih bisa dinyalakan”, kamu baru saja menemukan alasan kenapa jalan kembali harus selalu disediakan.') },
      { id: 'pakai', title: 'Bawa ke usul berikutnya', body:
        p('Sekarang letakkan kejadian itu di samping modul yang saat ini ingin kamu tulis ulang. Faktor mana yang ada di keduanya? Faktor mana yang hanya ada di yang dulu?') +
        ul('Hampir semuanya ada: usulmu punya dasar. Sebutkan kejadian lama itu di rapat sebagai pembanding ukuran.',
          'Ukurannya jauh berbeda: cari potongan yang sebesar keberhasilanmu dulu, dan mulai dari sana.',
          'Hanya semangatnya yang sama: simpan dulu usulnya, kerjakan daftar aturannya.') +
        p('Lalu tulis satu kalimat untuk dirimu: “Tulis ulangku berhasil ketika …”. Isi dengan keadaan, jangan dengan sifat. “Ketika aturannya sudah kuhafal dan ukurannya satu halaman” bisa diperiksa lagi. “Ketika aku bekerja keras” tidak bisa.',
          'Ceritakan juga kepada satu orang di timmu. Sebut ukurannya, lamanya, dan keberuntungan yang ikut membantu. Cerita gagal sudah banyak yang menyebarkan. Cerita berhasil yang menyebut syaratnya jauh lebih langka, dan orang yang sedang menimbang usulnya sendiri sangat membutuhkannya.') },
    ],
  },
];
