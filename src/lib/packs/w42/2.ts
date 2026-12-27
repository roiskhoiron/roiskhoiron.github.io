import { p, ul, ol, b, pre, c, quote, table, vs, checks, chat, quad, fig, node, arr, row, cycle, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w42-07-dia-cari-cari-kesalahan',
    title: '“Dia Cari-cari Kesalahan”, Sampai Catatannya Kamu Hitung',
    excerpt: 'Keluhan tentang QA terdengar meyakinkan di meja makan. Coba hitung catatannya satu per satu, lalu lihat berapa yang benar-benar berlebihan.',
    tags: ['QA', 'Kerja tim'],
    lead: 'Ada kalimat yang hanya kuat selama tidak diperiksa. “Dia cari-cari kesalahan” termasuk salah satunya, dan cara memeriksanya cuma butuh riwayat tiket serta sedikit keberanian.',
    sections: [
      { id: 'meja-makan', title: 'Keluhan yang mudah mendapat teman', body:
        p('Jam makan siang, topiknya QA. Kamu bercerita tentang catatan terbaru di fitur sewa lapangan futsal: “Dia pesan lapangan, terus HP-nya dimatikan di tengah pembayaran. Siapa yang begitu?” Teman semejamu tertawa. Seseorang menyahut dengan ceritanya sendiri. Dalam lima menit, sudah ada kesepakatan bahwa orang QA memang hobinya mempersulit.',
          'Lalu seseorang bertanya pelan, “Yang sebelumnya juga mengada-ada?” Kamu hendak menjawab ya, dan mendadak tidak yakin.',
          'Pertanyaan itu bagus karena memindahkan percakapan dari ' + b('kesan') + ' ke ' + b('hitungan') + '. Kesan dibentuk oleh catatan yang paling aneh dan paling baru. Hitungan memberi suara yang sama kepada semuanya.') },
      { id: 'hitung', title: 'Buka riwayatnya dengan niat membuktikan', body:
        p('Kamu boleh membukanya dengan niat buruk. Tujuannya mengumpulkan bukti bahwa ia berlebihan, dan itu tidak masalah, asalkan setiap catatan dinilai dengan jujur.') +
        table(['Catatan QA', 'Penilaian setelah dicek'],
          ['Jam 23.00 sampai 01.00 ditolak karena lewat tengah malam', 'Bug. Orang memang main larut malam'],
          ['Dua tim bisa memesan lapangan yang sama', 'Bug, dan akan membuat ribut di lapangan'],
          ['Harga hari libur memakai harga biasa', 'Bug. Pemilik lapangan rugi'],
          ['Nama tim kosong tetap diterima', 'Bug kecil'],
          ['HP mati saat membayar, slot terkunci selamanya', 'Bug. Baterai habis bukan kejadian langka']) +
        p('Lima dari lima. Catatan yang paling kamu tertawakan ternyata membuat lapangan kosong terlihat penuh, dan tidak ada seorang pun yang bisa membukanya kembali.',
          'Hasil hitunganmu bisa berbeda. Mungkin tujuh dari sepuluh, mungkin empat. Intinya tetap sama: sekarang ada angka yang bisa dibicarakan, dan kata “selalu” kehilangan tempatnya.') +
        p('Perhatikan apa yang terjadi saat kamu mengisi kolom kanan. Untuk menilai sebuah catatan, kamu harus membayangkan akibatnya, dan begitu akibatnya terbayang, sulit untuk tetap menyebutnya mengada-ada. Penilaian yang cepat bertahan justru karena akibatnya tidak pernah dibayangkan.') },
      { id: 'kalimat', title: 'Kalimat yang ternyata benar secara harfiah', body:
        p('Baca lagi keluhannya: “Dia cari-cari kesalahan.” Secara harfiah, itu uraian pekerjaan. Seseorang dibayar untuk mencari kesalahan sebelum pengguna menemukannya. Kalau ia berhenti mencari-cari, justru ada yang tidak beres.',
          'Yang membuat kalimat itu terdengar buruk adalah tambahan yang tidak diucapkan: ' + b('untuk menjatuhkanku') + '. Tambahan itulah yang tidak pernah kamu periksa. Catatannya ditujukan kepada fitur, tetapi kamu menerimanya sebagai penilaian terhadap dirimu, karena fitur itu kamu yang membuat.',
          'Memisahkan keduanya butuh latihan. Salah satu cara yang membantu: baca catatannya seolah ditulis untuk kode milik rekanmu. Kalau langsung terdengar masuk akal, berarti yang mengganggu tadi adalah alamatnya.') },
      { id: 'kecurigaan', title: 'Harga dari kecurigaan yang dibiarkan', body:
        p('Label “tukang cari kesalahan” bekerja seperti kacamata berwarna. Setelah dipakai, setiap catatan baru terlihat sama, dan yang penting ikut tersaring.') +
        cycle('Putaran yang memperburuk dirinya', 'Setiap putaran membuat catatan berikutnya makin sulit dibaca dengan jernih.', 'Curiga',
          ['Catatan datang.', 'Kamu membacanya sebagai serangan.'],
          ['Kamu membalas ketus.', 'Alasannya tidak sempat diperiksa.'],
          ['QA menulis lebih kaku.', 'Ia mulai menyertakan bukti untuk membela diri.'],
          ['Terasa makin menyerang.', 'Dugaan awalmu seolah terbukti.']) +
        p('Memutusnya bisa dari titik mana saja, dan titik paling mudah bagimu adalah yang kedua. Satu balasan yang mengakui bahwa catatannya benar cukup untuk mengubah nada percakapan berikutnya.') },
      { id: 'lelah', title: 'Kesalnya tidak perlu dibantah', body:
        p('Setelah hitungannya selesai, rasa kesal mungkin masih ada. Itu normal. Dikoreksi berkali-kali tetap menguras tenaga walau setiap koreksinya tepat. Kamu tidak perlu berpura-pura senang.',
          'Yang bisa kamu ubah adalah sasarannya. Mungkin kamu kesal pada jadwal yang rapat, pada permintaan yang tidak menyebut jam tengah malam, atau pada kenyataan bahwa setiap perbaikan harus antre seharian. Itu semua keluhan yang sah dan bisa dibawa ke rapat tim. “Dia menyebalkan” tidak bisa dibawa ke mana-mana.') +
        p('Bawa keluhan itu dalam bentuk yang bisa dijawab. “Boleh catatan yang tidak mendesak dikumpulkan sampai sore?” mengundang jawaban ya atau tidak. “Kenapa sih selalu ada saja?” hanya mengundang diam.') },
      { id: 'batas', title: 'Kalau hitungannya memihak kepadamu', body:
        p('Bisa jadi sebagian besar catatannya memang soal selera: warna yang sudah disetujui, urutan yang sudah disepakati, saran fitur baru yang ditulis sebagai bug. Hitungan yang jujur harus bisa menghasilkan jawaban ini juga.',
          'Kalau itu yang terjadi, kamu punya bahan yang baik untuk bicara langsung: “Dari sepuluh catatan terakhir, enam ternyata usul perubahan. Boleh kita pisahkan supaya bug-nya tidak tertimbun?” Permintaan semacam ini mudah diterima, karena kamu datang membawa contoh.',
          'Apa pun hasilnya, lakukan hitungannya sebelum makan siang berikutnya. Keluhan yang sudah dihitung biasanya menyusut, dan yang tersisa layak didengar.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w42-08-keluhan-di-warung-nasi',
    title: 'Saat Kamu Mengeluhkan QA di Warung, Lalu Ditanya “Semuanya?”',
    excerpt: 'Satu pertanyaan pendek dari teman bisa membuat keluhanmu goyah. Kenali saat mengeluh berubah menjadi menuduh, dan apa yang bisa dilakukan setelah kembali ke meja.',
    tags: ['Kerja tim', 'Komunikasi'],
    lead: 'Sendokmu berhenti di udara. Kamu baru saja bilang semua catatan QA mengada-ada, dan temanmu hanya bertanya balik satu kata.',
    sections: [
      { id: 'kata', title: 'Satu kata yang menggeser percakapan', body:
        chat('Di antara nasi dan es teh', 'Pertanyaan kecil ini lebih berguna daripada seribu persetujuan.',
          { who: 'Kamu', text: 'Dia cari-cari kesalahan terus.', me: true },
          { who: 'Teman', text: 'Semuanya?' },
          { who: 'Kamu', text: 'Ya.', me: true },
          { who: 'Kamu', text: '…sebagian.', me: true }) +
        p('Jarak antara “ya” dan “sebagian” hanya beberapa detik, dan di situlah kamu mulai berpikir lagi. Temanmu tidak membela siapa pun. Ia hanya memintamu menunjukkan ukurannya.') +
        p('Kalau temanmu ikut tertawa saja, keluhan itu akan pulang ke meja dalam keadaan utuh, bahkan sedikit lebih besar. Karena ditanya, ia pulang dengan retakan kecil, dan retakan itu cukup untuk membuatmu penasaran.') },
      { id: 'fungsi', title: 'Mengeluh ada gunanya, menuduh tidak', body:
        p('Melepas kesal kepada teman itu sehat. Pekerjaan yang dikembalikan berkali-kali memang melelahkan, dan ditertawakan bersama membuatnya lebih ringan. Masalahnya ada pada kalimat yang kamu pilih.') +
        vs('Isi hati yang sama, akibat yang berbeda', 'Menuduh', 'Mengeluh',
          ['“Dia sengaja mempersulit.”', '“Capek, ini balik lagi yang keempat.”'],
          ['“QA mah begitu semua.”', '“Aku kesal karena catatannya datang sore.”'],
          ['“Dia tidak paham kodenya.”', '“Aku belum paham kenapa ini penting.”']) +
        p('Kolom kiri menyimpulkan niat orang yang tidak hadir di meja. Setelah diucapkan beberapa kali, kamu mulai mempercayainya, dan teman-temanmu juga. Kolom kanan bercerita tentang keadaanmu sendiri, sehingga masih terbuka untuk berubah.') },
      { id: 'tanda', title: 'Tanda keluhanmu mulai kehilangan pijakan', body:
        ul('Kamu memakai kata “selalu”, “semua”, atau “tidak pernah”, dan tidak bisa menyebut tiga contoh.',
          'Contoh yang kamu ceritakan selalu yang itu, karena paling lucu.',
          'Kamu berharap orangnya tidak lewat di dekat meja.',
          'Setelah bercerita, kamu makin panas. Padahal melepas kesal seharusnya membuatmu lega.') +
        p('Tanda ketiga paling jujur. Kalau kalimatnya tidak bisa diulang di depannya dengan bahasa yang lebih sopan, kemungkinan ada bagian yang belum kamu periksa.') },
      { id: 'kembali', title: 'Sepuluh menit setelah kembali ke meja', body:
        p('Manfaatkan rasa penasaran yang tersisa, sebelum tertimbun pekerjaan lain. Misalkan fiturnya adalah antar-jemput laundry.') +
        ol('Buka riwayat tiketnya dan salin semua catatan QA ke satu tempat. Biarkan urutannya apa adanya.',
          'Beri tanda pada catatan yang menurutmu berlebihan. Cukup firasat, jangan lama-lama.',
          'Pilih ' + b('satu') + ' dari yang bertanda, yaitu yang paling aneh. Buka kodenya dan cari baris yang mengurusnya.',
          'Tanyakan pada kode itu: apa yang terjadi kalau keadaannya benar-benar muncul?') +
        p('Catatan anehnya mungkin begini: “Alamat jemput bisa diganti setelah kurir berangkat.” Kedengarannya sepele. Kodenya memperlihatkan bahwa kurir mengambil alamat sekali di awal, sedangkan layar pelanggan menampilkan yang baru. Pelanggan menunggu di rumah ibunya dengan sekarung cucian, sementara kurir mengetuk pintu rumah kosong.',
          'Satu catatan yang diperiksa sampai ke kodenya lebih berpengaruh daripada sepuluh catatan yang dinilai dari jauh. Setelah itu, tanda di catatan lain sering kamu hapus sendiri.') +
        p('Kalau kodenya ternyata sudah menangani keadaan itu dengan baik, kamu juga mendapat sesuatu: alasan yang jelas untuk menutup catatannya. Tulis alasan itu di tiket dengan satu kalimat, lengkap dengan bagian yang mengurusnya. Orang yang menemukan hal serupa nanti tidak perlu bertanya lagi.') },
      { id: 'teman', title: 'Kalau kamu berada di kursi seberangnya', body:
        p('Suatu saat kamu akan menjadi teman yang mendengarkan. Ada dua godaan: ikut mengipasi supaya terasa kompak, atau membela QA dan membuat temanmu merasa sendirian.',
          'Jalan tengahnya adalah mengakui lelahnya, lalu bertanya. “Empat kali memang nyebelin. Yang mana yang paling mengada-ada?” Pertanyaan itu memberi ruang untuk bercerita dan sekaligus mengajak memeriksa. Kamu tidak perlu menunggu jawabannya saat itu juga. Kadang pertanyaannya baru bekerja setelah ia duduk di depan layar.') +
        p('Hindari juga menjadi hakim. Begitu kamu berkata “QA-nya benar, tahu,” temanmu akan mengumpulkan bukti untuk membantahmu, dan percakapannya berpindah dari tiket ke gengsi. Biarkan ia yang menemukan jawabannya di riwayat tiketnya sendiri. Penemuan sendiri lebih mudah diterima daripada koreksi keenam pada hari yang sama.') },
      { id: 'perbaikan', title: 'Apa yang perlu diluruskan sesudahnya', body:
        p('Kalau ternyata catatannya benar, kamu tidak perlu membuat pengakuan resmi. Cukup luruskan di tempat yang sama. Pada makan siang berikutnya, sebut saja: “Yang kemarin aku ketawain, ternyata bug beneran. Kurirnya bisa salah rumah.” Kalimat santai seperti itu mencabut label yang sempat kamu tempelkan.',
          'Kalau ternyata catatannya memang berlebihan, bawa ke orangnya langsung dengan contoh, dan jangan lagi ke warung.',
          'Ada pengecualian yang perlu diingat. Kalau seseorang merendahkanmu atau mempermalukanmu di depan orang, itu soal perlakuan. Bicarakan dengan orang yang kamu percaya atau atasanmu, dan jangan menghitungnya sebagai catatan bug.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w42-09-lelah-dan-salah-dua-hal',
    title: 'Lelah Dikoreksi dan Salah Dikoreksi Adalah Dua Hal Berbeda',
    excerpt: 'Koreksi yang benar pun bisa menguras tenaga. Kalau rasa lelah dibaca sebagai bukti bahwa koreksinya keliru, catatan yang paling penting ikut terbuang.',
    tags: ['Umpan balik', 'Kebiasaan kerja'],
    lead: 'Tubuhmu memberi satu sinyal untuk dua keadaan. Dikoreksi secara tidak adil terasa berat, dan dikoreksi dengan tepat untuk kelima kalinya juga terasa berat. Dari dalam, keduanya sulit dibedakan.',
    sections: [
      { id: 'dua-sumbu', title: 'Dua ukuran yang sering dilebur', body:
        p('Setiap koreksi bisa dinilai dengan dua ukuran. Yang pertama: ' + b('apakah isinya benar?') + ' Yang kedua: ' + b('seberapa berat menerimanya?') + ' Keduanya bergerak sendiri-sendiri. Kekeliruan muncul ketika yang kedua dipakai untuk menjawab yang pertama.') +
        quad('Empat jenis koreksi', 'Kotak yang disorot paling mudah ditolak, padahal isinya kamu butuhkan.',
          ['Ringan diterima', 'Berat diterima'], ['Isinya benar', 'Isinya keliru'],
          [['Nikmat', 'Koreksi pertama di pagi hari'], ['Rawan ditolak', 'Koreksi kelima menjelang pulang'], ['Rawan ditelan', 'Saran keliru yang disampaikan ramah'], ['Mudah dibantah', 'Tuduhan tanpa contoh']], 1) +
        p('Kotak kiri bawah juga patut diperhatikan. Koreksi yang ringan diterima bisa saja salah. Rasa nyaman sama buruknya dengan rasa lelah sebagai alat ukur kebenaran.') },
      { id: 'kenapa', title: 'Kenapa keduanya mudah tertukar', body:
        p('Rasa datang lebih cepat daripada pemeriksaan. Ketika pemberitahuan muncul, kesalnya sudah tiba sebelum kalimat pertama selesai dibaca. Pikiran lalu mencari penjelasan untuk rasa yang sudah telanjur ada, dan penjelasan terdekat adalah orang yang mengirimnya.',
          'Dari situ lahir penilaian: “dia mencari-cari.” Penilaian itu melegakan, karena kalau orangnya bermasalah, kodemu tidak perlu dibuka lagi. Kelegaan inilah yang membuatnya berbahaya.',
          'Ada faktor jumlah juga. Koreksi pertama kamu terima dengan segelas kopi. Koreksi kelima datang saat tenagamu sudah dipakai untuk empat perbaikan sebelumnya. Mutu catatannya sama. Yang berubah adalah sisa tenaga penerimanya.') +
        p('Lingkungan ikut berperan. Di ruang yang ramai, atau di grup yang dibaca banyak orang, koreksi yang sama terasa dua kali lebih berat. Lagi-lagi, isinya tidak berubah. Kalau kamu sering kesal pada catatan yang dikirim di grup tetapi tenang saat dibicarakan berdua, itu petunjuk tentang tempatnya.') },
      { id: 'naskah', title: 'Penulis dan penyunting mengenal hal ini', body:
        p('Seorang penulis menyerahkan naskah dan menerimanya kembali penuh coretan. Naskah kedua kembali dengan coretan lebih sedikit, dan anehnya terasa lebih menyakitkan. Ia sudah merasa selesai.',
          'Penulis yang terlatih biasanya memberi jarak. Ia membaca semua coretan sekali tanpa mengubah apa pun, menutup naskahnya, lalu kembali keesokan hari. Pada bacaan kedua, coretan yang kemarin terasa kejam sering terlihat biasa saja. Beberapa memang keliru dan ia tolak dengan alasan. Jarak itu yang membuatnya sanggup memilah.',
          'Tukang jahit, juru masak, dan mahasiswa yang merevisi skripsi mengenal irama serupa. Orang yang mahir di bidangnya tetap lelah dikoreksi. Mereka hanya tidak lagi mengambil keputusan pada puncak lelahnya.') },
      { id: 'pisahkan', title: 'Cara memisahkannya dalam pekerjaanmu', body:
        ol(b('Beri nama rasanya.') + ' “Aku capek, ini yang kelima.” Kalimat ini boleh diucapkan keras-keras. Ia menaruh lelah di tempatnya, sehingga tidak perlu menyamar sebagai pendapat teknis.',
          b('Tunda putusannya, jangan tunda bacanya.') + ' Baca catatannya sekarang, lalu putuskan setelah istirahat singkat atau besok pagi.',
          b('Nilai satu per satu.') + ' Lelah bersifat menumpuk, sedangkan kebenaran tidak. Setiap catatan dimulai dari nol.',
          b('Hitung.') + ' Berapa yang benar dari semuanya? Angka itu lebih adil daripada suasana hati mana pun.') +
        p('Contohnya di aplikasi pencatat stok toko bangunan. Lima catatan masuk dalam sehari. Kamu menilai empat benar dan satu keliru, karena satuan “sak” memang sengaja tidak bisa dipecah. Tanpa penilaian satu per satu, catatan keliru itu bisa menjadi alasan untuk mengabaikan keempat lainnya.') },
      { id: 'lelah-data', title: 'Lelahnya juga menyimpan informasi', body:
        p('Memisahkan lelah dari penilaian bukan berarti membuangnya. Kalau kamu terus-menerus kelelahan oleh koreksi yang benar, ada sesuatu di cara kerja kalian yang perlu dilihat.') +
        table(['Pola lelahnya', 'Kemungkinan penyebab'],
          ['Catatan datang satu per satu sepanjang hari', 'Belum ada kesepakatan untuk mengumpulkannya'],
          ['Hal dasar yang sama terus ditemukan', 'Kamu menyerahkan sebelum mencobanya sendiri'],
          ['Koreksi selalu tiba menjelang rilis', 'Pengujian ditaruh di ujung'],
          ['Semua catatan terasa sama mendesaknya', 'Tingkat keparahan tidak ditulis']) +
        p('Keluhan semacam ini bisa diselesaikan bersama. Kamu bisa meminta catatan dikirim dua kali sehari, atau mengusulkan label tingkat keparahan, tanpa pernah menuduh isinya salah.') +
        p('Dengan kata lain, lelah menjawab pertanyaan tentang cara kerja, sedangkan isi catatan menjawab pertanyaan tentang kode. Dua-duanya layak ditindaklanjuti, asalkan ditaruh di jalur masing-masing.') },
      { id: 'retak', title: 'Kapan lelah memang pertanda koreksinya bermasalah', body:
        p('Kadang rasa berat itu benar. Koreksi yang berubah-ubah setiap hari, yang tidak pernah menyebut contoh, atau yang mempersoalkan hal yang sudah disepakati memang menguras tanpa memberi manfaat. Bedanya akan terlihat di hitungan tadi: kebanyakan catatannya jatuh di kolom keliru.',
          'Kalau begitu, kamu punya alasan yang bisa ditunjukkan untuk meminta perubahan. Kalau tidak, kamu punya alasan yang sama kuatnya untuk beristirahat sebentar, lalu kembali membaca catatan nomor lima.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w42-10-sudah-diperiksa-di-aplikasi',
    title: 'Mitos: “Sudah Diperiksa di Aplikasi, Jadi Aman”',
    excerpt: 'Pemeriksaan di HP berguna untuk memberi kabar cepat. Keputusan soal uang, waktu, dan hak akses tetap harus dibuat server. Ini cara membagi tugasnya.',
    tags: ['Keamanan', 'Backend'],
    lead: 'Tombolnya sudah abu-abu, kolomnya sudah menolak angka minus, pesan galatnya sudah sopan. Semua itu terjadi di perangkat yang tidak kamu miliki, dengan jam yang tidak kamu atur.',
    sections: [
      { id: 'meyakinkan', title: 'Kenapa pemeriksaan di layar terasa cukup', body:
        p('Saat kamu mencobanya, aturan itu bekerja sempurna. Kamu memilih promo tiket konser yang sudah lewat, tombolnya mati. Kamu mengisi jumlah tiket minus dua, kolomnya merah. Setiap percobaan lewat layar berakhir dengan penolakan yang rapi, jadi wajar kalau kamu menganggap pintunya sudah terkunci.',
          'Yang luput adalah satu hal: semua percobaan itu lewat pintu depan. Server menerima permintaan lewat jaringan, dan ia tidak tahu apakah permintaan itu datang dari layarmu yang rapi, dari versi aplikasi tahun lalu, atau dari alat yang mengirim permintaan langsung.') },
      { id: 'tamu', title: 'Tiga hal di HP yang tidak bisa kamu pegang', body:
        ul(b('Jamnya.') + ' Bisa salah setel, bisa berada di zona waktu lain, bisa diubah pemiliknya kapan saja.',
          b('Versinya.') + ' Aturan baru yang kamu tambahkan hari ini tidak ada di HP orang yang belum memperbarui aplikasinya.',
          b('Isinya.') + ' Aplikasi yang sudah terpasang berada di tangan orang lain. Permintaannya bisa dilihat, ditiru, dan diubah.') +
        p('Dua yang pertama tidak butuh niat jahat sama sekali. Seseorang yang HP-nya terlambat dua jam bisa memakai promo yang sudah habis tanpa menyadarinya. Kebalikannya juga terjadi, dan lebih menyebalkan: jamnya terlalu cepat, sehingga promo yang masih sah ditolak.') +
        p('Coba hitung siapa saja yang terkena. Orang yang mengubah jam dengan sengaja mungkin hanya segelintir. Orang yang jamnya meleset, yang belum memperbarui aplikasi, atau yang baru turun dari pesawat jauh lebih banyak, dan mereka tidak merasa berbuat salah.') },
      { id: 'kode', title: 'Bagaimana lubangnya terlihat di kode', body:
        p('Pola yang bermasalah biasanya berbentuk begini. Aplikasi memutuskan, lalu server hanya mencatat hasilnya:') +
        pre('// di aplikasi\nif (promo.berakhir > Date.now()) {\n  kirim({ tiket: 2, potongan: 50000 });\n}\n\n// di server\nsimpan(pesanan.tiket, pesanan.potongan);') +
        p('Server percaya pada dua hal sekaligus: bahwa promonya masih berlaku, dan bahwa potongannya memang 50.000. Siapa pun yang mengirim angka lain akan dilayani dengan ramah. Bentuk yang lebih aman mengirim ' + b('pilihan') + ', dan membiarkan server menghitung ' + b('akibatnya') + ':') +
        pre('// di aplikasi\nkirim({ tiket: 2, kodePromo: "MUSIK" });\n\n// di server\nconst promo = cariPromo("MUSIK");\nif (!promo || promo.berakhir <= jamServer()) tolak("Promo sudah berakhir");\nconst potongan = hitungPotongan(promo, 2);') +
        p('Sekarang jam dan angka datang dari tempat yang kamu kuasai. Aplikasi tetap boleh memeriksa lebih dulu di layar, dan orang tetap mendapat kabar dengan cepat.') +
        p('Ada satu manfaat tambahan. Karena alasan penolakannya datang dari server, semua versi aplikasi bisa menampilkan penjelasan yang sama. Pembeli yang promonya baru saja habis akan membaca “Promo sudah berakhir”, dan tidak perlu menebak mengapa tombolnya tidak berfungsi.') },
      { id: 'biaya', title: 'Biaya kalau mitosnya dipertahankan', body:
        receipt('Struk: satu pemeriksaan yang hanya ada di HP', 'Contoh akibat untuk promo tiket konser.', 'jauh lebih mahal daripada satu baris di server',
          ['Promo lewat masih dipakai', 'uang keluar'],
          ['Promo sah ditolak', 'pembeli kecewa'],
          ['Pesanan aneh di laporan', 'waktu tim keuangan'],
          ['Aturan baru', 'menunggu semua orang memperbarui']) +
        p('Baris terakhir sering terlupa. Kalau aturan hanya hidup di aplikasi, mengubahnya berarti menunggu pembaruan terpasang di setiap HP. Aturan di server berlaku untuk semua orang begitu kamu memasangnya.') },
      { id: 'bagi-tugas', title: 'Pembagian tugas yang sehat', body:
        table(['Pemeriksaan', 'Di aplikasi', 'Di server'],
          ['Kolom wajib diisi', 'Ya, supaya cepat ketahuan', 'Ya, singkat'],
          ['Masa berlaku', 'Sebagai petunjuk', 'Yang menentukan'],
          ['Harga dan potongan', 'Hanya ditampilkan', 'Dihitung ulang'],
          ['Siapa boleh apa', 'Sembunyikan tombolnya', 'Tolak permintaannya'],
          ['Stok atau kursi', 'Tampilkan perkiraan', 'Kunci saat memesan']) +
        p('Rumusnya mudah diingat: ' + b('aplikasi memberi tahu lebih cepat, server yang memutuskan') + '. Menulis pemeriksaan dua kali terasa boros, tetapi keduanya melayani tujuan berbeda. Yang satu melayani kenyamanan, yang lain menjaga kebenaran.') +
        p('Kalau kamu khawatir dua aturan itu lama-lama berbeda, minta server mengirimkan nilainya, misalnya tanggal akhir promo atau jumlah tiket terbanyak per orang. Aplikasi memakai nilai itu untuk memberi petunjuk, dan kalian cukup mengubahnya di satu tempat.') },
      { id: 'benar', title: 'Kapan pemeriksaan di aplikasi memang cukup', body:
        p('Kalau akibatnya hanya dirasakan oleh orang itu sendiri di perangkatnya, server tidak perlu ikut campur. Pengaturan ukuran huruf, pengingat pribadi, atau catatan yang tidak pernah dikirim ke mana-mana aman diperiksa di tempat.',
          'Aplikasi yang harus bekerja tanpa jaringan juga perlu memutuskan sesuatu di HP. Di sana, anggap keputusan itu sementara, lalu periksa ulang ketika datanya sampai di server.',
          'Untuk menguji bagianmu, pilih satu aturan yang menyangkut uang atau hak akses. Cari kalimat ' + c('if') + ' yang menjaganya. Kalau kamu hanya menemukannya di kode aplikasi, QA yang memundurkan jam HP kemarin sedang memberimu hadiah.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w42-11-tabel-tiga-kolom-rasa-kesal',
    title: 'Tabel Tiga Kolom untuk Menguji Rasa Kesal pada QA',
    excerpt: 'Ambil sepuluh catatan terakhir, pilah ke tiga kolom, lalu lihat kolom mana yang paling penuh. Hasilnya menunjukkan siapa yang perlu diajak bicara dan soal apa.',
    tags: ['QA', 'Kerja tim'],
    lead: 'Rasa kesal sulit dirapatkan. Sepuluh baris di selembar kertas jauh lebih mudah, dan butuh waktu sekitar setengah jam untuk membuatnya.',
    sections: [
      { id: 'siapkan', title: 'Siapkan bahannya', body:
        p('Ambil sepuluh catatan QA terakhir untuk pekerjaanmu. Kata kuncinya “terakhir”. Kalau kamu memilih sendiri, yang terambil adalah yang paling menyebalkan, dan hasilnya sudah bisa ditebak sebelum tabelnya dibuat.',
          'Lalu buat tiga kolom:') +
        ul(b('Bug sungguhan.') + ' Aplikasi melakukan hal yang salah menurut kesepakatan atau akal sehat.',
          b('Beda pemahaman.') + ' Kalian membaca permintaan yang sama dan mendapat arti berbeda.',
          b('Berlebihan.') + ' Sudah disepakati, soal selera, atau usul fitur yang ditulis sebagai bug.') +
        p('Kalau ragu di antara dua kolom, tulis di kolom yang lebih merugikanmu. Rasa kesal sudah memberimu keringanan sejak awal, jadi aturan ini hanya menyeimbangkannya.') },
      { id: 'contoh', title: 'Contoh lengkap: aplikasi koperasi simpan pinjam', body:
        p('Kamu mengerjakan fitur pengajuan pinjaman anggota dan merasa QA terlalu rewel. Begini isi sepuluh catatannya setelah dipilah:') +
        table(['Catatan', 'Kolom'],
          ['Cicilan terakhir selisih beberapa rupiah', 'Bug'],
          ['Pengajuan terkirim dua kali saat jaringan lambat', 'Bug'],
          ['Anggota nonaktif masih bisa mengajukan', 'Bug'],
          ['Pinjaman kedua ditolak padahal yang pertama hampir lunas', 'Beda pemahaman'],
          ['Pengurus tidak bisa membatalkan persetujuan', 'Beda pemahaman'],
          ['Bunga dihitung dari sisa pokok, harusnya dari pokok awal', 'Beda pemahaman'],
          ['Tenor 18 bulan tidak tersedia', 'Beda pemahaman'],
          ['Nama penjamin boleh sama dengan peminjam', 'Beda pemahaman'],
          ['Warna tombol kurang cerah', 'Berlebihan'],
          ['Sebaiknya ada grafik cicilan', 'Berlebihan']) +
        p('Hitungannya: tiga bug, lima beda pemahaman, dua berlebihan. Kalimat “dia rewel” hanya cocok untuk dua dari sepuluh. Kolom yang paling penuh justru tidak menuding siapa pun.') +
        p('Tiga bug di atas juga jangan dilewati begitu saja. Pengajuan ganda dan anggota nonaktif bisa ditemukan dengan percobaan beberapa menit di mejamu sendiri. Itu catatan untukmu, terpisah dari urusan aturan pinjaman.') },
      { id: 'baca', title: 'Baca kolom yang paling penuh', body:
        fig('Kolom terpenuh menentukan langkah', 'Tidak satu pun jalurnya berujung pada “cari QA yang lain”.',
          row(node('Bug', 'paling penuh'), arr(), node('Uji sendiri lebih lama', 'sebelum menyerahkan')),
          row(node('Beda paham', 'paling penuh'), arr(), node('Perjelas permintaan', 'sebelum menulis kode', true)),
          row(node('Berlebihan', 'paling penuh'), arr(), node('Bicara langsung', 'bawa dua atau tiga contoh'))) +
        p('Pada contoh koperasi, lima catatan beda pemahaman semuanya menyangkut aturan pinjaman: kapan boleh meminjam lagi, cara menghitung bunga, siapa yang boleh menjamin. Tidak ada satu pun yang tertulis di tiket. Kamu menebak, QA menebak, dan tebakan kalian berbeda.',
          'Artinya, orang yang perlu diajak bicara adalah pengurus koperasi. Satu pertemuan pendek untuk menulis aturannya akan menghapus lima catatan sekaligus, dan mencegah lima berikutnya.') },
      { id: 'bicara', title: 'Bawa hasilnya ke percakapan', body:
        p('Tabel ini jangan dikirim sebagai vonis. Pakai sebagai pembuka, dengan bagianmu disebut lebih dulu:') +
        quote('“Aku memilah sepuluh catatan terakhir. Tiga memang bug, dan dua di antaranya harusnya ketemu olehku. Lima ternyata karena aturannya belum tertulis, jadi kita menebak beda-beda. Bagaimana kalau sebelum fitur berikutnya kita minta aturannya bareng ke pengurus?”') +
        p('Untuk kolom berlebihan, cukup minta pemisahan: “Usul seperti grafik cicilan bagus, boleh dicatat sebagai usulan supaya bug-nya tidak tenggelam?” Usul itu dihargai, dan daftar bug kembali bersih.') +
        p('Pilih waktu yang tenang untuk menyampaikannya, jangan tepat setelah tiketmu dikembalikan. Tunjukkan tabelnya di layar yang sama dan biarkan ia memindahkan baris kalau tidak setuju. Mungkin ia akan menjelaskan bahwa tombol yang “kurang cerah” itu tidak terbaca oleh anggota yang sudah sepuh. Satu baris berpindah kolom, dan kamu belajar sesuatu tentang orang yang memakai aplikasinya.') },
      { id: 'jujur', title: 'Tiga cara tabel ini bisa curang', body:
        ul(b('Kamu mengisinya sendirian saat masih kesal.') + ' Isi besok pagi, atau minta rekan menilai dua baris yang kamu ragukan.',
          b('Kolom “beda pemahaman” dipakai sebagai tempat sampah.') + ' Kalau aturannya tertulis dan kamu melewatkannya, itu bug.',
          b('Kamu menghitung jumlah, lalu lupa beratnya.') + ' Satu bug yang menggandakan pinjaman lebih penting daripada delapan usulan warna.') +
        checks('Sebelum menarik kesimpulan',
          'Catatannya sepuluh yang terakhir, tanpa dipilih-pilih.',
          'Setiap baris sudah kubaca sampai langkahnya, tidak berhenti di judul.',
          'Baris yang meragukan kutaruh di kolom yang merugikanku.',
          'Aku tahu bagian mana yang harus kuperbaiki sendiri.',
          'Aku punya satu usul yang bisa dicoba pada fitur berikutnya.') },
      { id: 'ulang', title: 'Seberapa sering?', body:
        p('Tidak perlu menjadi ritual. Buat tabelnya ketika kamu mendapati dirimu berkata “selalu” tentang seseorang, atau saat pengembalian mulai terasa seperti pola. Dua kali setahun mungkin sudah cukup.',
          'Kalau timmu cukup akrab, minta QA mengisi tabel yang sama untuk sepuluh catatan yang sama. Baris tempat jawaban kalian berbeda adalah bagian yang paling layak dibicarakan, dan jumlahnya sering lebih sedikit daripada dugaan kalian berdua.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w42-12-temuan-yang-semula-mengada-ada',
    title: 'Temuan yang Semula Kamu Kira Mengada-ada',
    excerpt: 'Ingat satu catatan QA yang kamu tolak lalu ternyata benar. Lihat apa yang mengubah pikiranmu, dan apa yang bisa membuat catatan aneh lebih mudah dipercaya.',
    tags: ['Refleksi', 'Umpan balik'],
    lead: 'Berubah pikiran jarang terjadi dalam sekali jentik. Ada satu bukti, satu kalimat, atau satu kejadian yang mendorongnya. Kalau kamu tahu pendorongnya, kamu bisa mencarinya lebih cepat lain kali.',
    sections: [
      { id: 'panggil', title: 'Panggil lagi kejadiannya', body:
        p('Cari satu temuan yang awalnya membuatmu mendengus. Mungkin tentang nama pengguna dengan tanda petik, mungkin tentang orang yang membuka aplikasi absen dari dua perangkat. Tulis tiga hal: apa isi catatannya, apa reaksi pertamamu, dan berapa lama jarak sampai kamu mengakuinya.',
          'Jarak itu patut dilihat. Kalau hanya beberapa menit, kamu punya kebiasaan memeriksa yang baik. Kalau berminggu-minggu, tanyakan apa yang mengisi waktu di antaranya. Sering kali catatannya duduk diam dengan status “tidak akan diperbaiki” sampai pengguna mengalaminya.') },
      { id: 'pendorong', title: 'Apa yang mengubah pikiranmu?', body:
        p('Pilih yang paling mendekati, lalu baca apa yang ia tunjukkan tentang caramu menerima kabar.') +
        table(['Yang membuatmu percaya', 'Artinya bagimu', 'Yang bisa kamu minta lain kali'],
          ['Melihatnya terjadi langsung', 'Kamu percaya pada mata', 'Rekaman layar pendek'],
          ['Membaca kodenya sendiri', 'Kamu percaya pada sebab', 'Petunjuk tempat yang dicurigai'],
          ['Mendengar akibatnya', 'Kamu percaya pada dampak', 'Satu kalimat “kalau ini lolos…”'],
          ['Orang lain ikut berkata sama', 'Kamu percaya pada jumlah', 'Berhati-hatilah, suara pertama mungkin sudah benar'],
          ['Pengguna mengalaminya', 'Kamu percaya setelah terlambat', 'Pertanyaan tentang keadaan biasa yang serupa']) +
        p('Tidak ada baris yang memalukan. Baris keempat dan kelima memang lebih mahal, jadi kalau jawabanmu di sana, carilah cara supaya bukti dari baris pertama sampai ketiga tiba lebih dulu.') +
        p('Kalau dua baris terasa sama kuat, pilih yang terjadi lebih dulu. Dorongan pertama itulah yang membuatmu mau membuka pintu, sedangkan dorongan kedua hanya menyelesaikannya.') },
      { id: 'siapa', title: 'Apakah pengirimnya ikut kamu nilai?', body:
        p('Pertanyaan ini agak tidak enak: kalau catatan yang sama ditulis oleh programmer paling senior di timmu, apakah reaksimu sama?',
          'Kalau jawabannya tidak, kamu menilai pengirimnya bersama isinya. Hampir semua orang melakukannya sesekali. QA baru, anak magang, atau petugas layanan pelanggan sering membawa temuan yang benar dengan kemasan yang kurang meyakinkan. Mereka belum tahu istilah yang kamu pakai, sehingga kabarnya terdengar seperti keluhan.',
          'Latihannya sederhana. Untuk catatan yang ingin kamu tolak, tutup nama pengirimnya, lalu baca ulang.') +
        p('Kalau kamu bisa membaca ulang tanpa nama dan masih yakin menolaknya, tolaklah dengan tenang. Alasanmu sekarang berdiri di atas isi catatannya, sehingga siapa pun yang bertanya akan mendapat jawaban yang sama.') },
      { id: 'sisi-qa', title: 'Kalau kamu yang menemukan hal aneh', body:
        p('Sekarang dari kursi sebaliknya. Kamu menguji, menemukan sesuatu yang janggal, dan tahu bahwa catatannya akan terdengar mengada-ada. Yang bisa kamu lakukan adalah memberi jembatan dari langkah aneh ke kejadian biasa.') +
        vs('Catatan yang sama, lebih mudah dipercaya', 'Hanya langkahnya', 'Dengan jembatan',
          ['“Buka di dua tab, simpan dua-duanya, data hilang.”', '“Guru sering membuka nilai di dua tab. Yang disimpan terakhir menghapus yang pertama.”'],
          ['“Isi nama pakai tanda petik, error.”', '“Nama seperti Ma’ruf membuat pendaftaran gagal.”'],
          ['“Klik simpan sambil matikan wifi.”', '“Sinyal di gudang sering putus. Orang mengira datanya tersimpan.”']) +
        p('Rekaman layar membantu. Menyebut akibatnya lebih membantu lagi. Kalau temuannya menyangkut uang atau data pribadi, jangan mengandalkan tulisan saja. Datangi orangnya, atau telepon.') },
      { id: 'pola', title: 'Tiga jawaban, tiga arah', body:
        ul(b('Kamu punya banyak contoh temuan yang ternyata benar.') + ' Berarti firasatmu tentang “mengada-ada” sering meleset di bidang tertentu. Cari bidangnya. Bisa jadi selalu soal jaringan, atau selalu soal dua orang yang bekerja bersamaan.',
          b('Kamu tidak ingat satu pun.') + ' Bisa berarti kamu memang adil. Bisa juga catatan yang kamu tolak tidak pernah ditinjau lagi. Buka daftar tiket yang ditutup tanpa perbaikan dan baca lima di antaranya.',
          b('Kamu ingat satu yang memang mengada-ada sampai sekarang.') + ' Baik juga. Apa yang membuatmu yakin? Kalau alasannya bisa kamu jelaskan dalam satu kalimat, simpan sebagai contoh cara menolak dengan sehat.') +
        p('Apa pun arahnya, tulis hasilnya dalam satu kalimat dengan tanggal. Beberapa bulan lagi, jawab pertanyaan yang sama tanpa melihat catatan lama, lalu bandingkan. Perubahan kecil dalam caramu menerima kabar sulit dirasakan dari hari ke hari, tetapi mudah terlihat ketika dua kalimat itu diletakkan bersebelahan.') },
      { id: 'langkah', title: 'Satu langkah kecil', body:
        p('Buat aturan pribadi untuk temuan berikutnya yang membuatmu mendengus: jangan ubah statusnya sebelum kamu melihat kejadiannya sekali dengan mata sendiri, atau membaca baris kode yang mengurusnya. Salah satu saja cukup.') +
        quote('“Kedengarannya aneh buatku, jadi mau kulihat dulu. Boleh tunjukkan sekali?”') +
        p('Kalimat itu jujur soal keraguanmu dan tetap membuka pintu. Kalau catatannya ternyata benar, sampaikan juga dengan ringan bahwa kamu sempat salah menilai. Orang yang mendengarnya akan lebih berani membawa temuan aneh berikutnya, dan kamu sangat ingin mendengar yang itu.') },
    ],
  },
];
