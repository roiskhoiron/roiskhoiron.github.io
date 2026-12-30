import { p, ol, b, c, pre, table, fig, node, arr, row, story, vs, checks, chat, iceberg, hub } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w24-prolog-asumsi-yang-salah',
    title: 'Seribu Rupiah yang Hilang di Baris “Pasti Benar”',
    excerpt: 'Hari ketiga mencari selisih seribu rupiah. Semua bagian sudah dicentang, dan satu baris terus kamu lewati. Prolog tentang asumsi yang menyamar sebagai pengetahuan.',
    tags: ['Asumsi', 'Debugging'],
    lead: 'Bug yang paling sulit ditemukan tidak selalu bersembunyi. Kadang ia duduk di tempat terang, di baris yang sudah kamu lewati tiga kali, dilindungi oleh satu keyakinan yang alasannya terdengar sangat bagus.',
    sections: [
      { id: 'pagi', title: 'Hari ketiga, empat belas berkas', body:
        p('Bayangkan kamu merawat aplikasi pembukuan untuk toko kelontong. Laporan hari Sabtu di sebuah toko kurang seribu rupiah dibandingkan buku tulis pemiliknya. Dua hari pencarian sudah membawamu ke satu perubahan kode: hitungan total harian yang dipindahkan dari ponsel ke server. Isinya empat belas berkas.',
          'Kamu mencetak daftarnya dan mulai memberi centang. Rumus penjumlahan, benar. Diskon, benar. Retur, benar. Menjelang pukul sebelas semuanya tercentang, dan laporannya masih kurang seribu.',
          'Pada putaran kedua, matamu melewati satu baris pendek yang memilih struk untuk laporan:') +
        pre('WHERE DATE(waktu) = :tanggal') +
        p('“Itu cuma filter tanggal.” Lalu kamu turun ke baris berikutnya. Tulisan ini mengikuti baris itu, dari saat ia dilewati sampai saat ia berubah. Di sepanjang jalan ada enam gagasan, dan masing-masing punya artikel lanjutan.') +
        story('Peta perjalanan', 'Baca dari atas, atau langsung ke bagian yang paling mirip dengan harimu.',
          { at: '1', title: 'Bagian yang tak diperiksa', text: 'Semua dicentang, satu hanya dibaca.' },
          { at: '2', title: '“Sudah pasti benar”', text: 'Dugaan menumpang pada fakta.', tag: 'pagar', mood: 'down' },
          { at: '3', title: 'Semua bukti sepakat', text: 'Petunjuknya kalah oleh keyakinan.', mood: 'down' },
          { at: '4', title: 'Bercerita', text: 'Satu pertanyaan polos membuka semuanya.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Satu baris berubah', text: 'Angkanya cocok, pekerjaannya belum habis.', mood: 'up' },
          { at: '6', title: 'Daftar keyakinan', text: 'Dua kolom untuk kebuntuan berikutnya.' }) },
      { id: 'centang', title: 'Centang yang isinya berbeda', body:
        p('Kalau seseorang bertanya apakah berkas kesembilan sudah diperiksa, kamu akan menjawab ya tanpa merasa berbohong. Kamu memang membukanya dua kali. Tetapi rumus penjumlahan kamu coba dengan angka kecil yang hasilnya bisa dihitung di kepala, sedangkan baris tanggal hanya kamu baca lalu kamu setujui.',
          'Keduanya mendapat centang yang sama. Di situlah perbedaannya lenyap. Membaca menghasilkan pendapat, memeriksa menghasilkan pengamatan, dan kertasmu tidak mencatat mana yang mana.',
          'Baris pendek juga menipu dengan ukurannya. Ia tampak tidak punya ruang untuk salah. Padahal dialah yang menentukan struk mana yang ikut dihitung. Rumus paling sempurna akan tetap salah kalau bahannya kurang satu.') },
      { id: 'pasti', title: 'Kata yang menutup pintu', body:
        p('Seorang rekan menarik kursi dan menunjuk baris itu.') +
        chat('Pukul 11.20', 'Alasannya bagus. Justru karena itu tidak ada yang melihat lebih jauh.',
          { who: 'Rekan', text: 'Yang ini sudah dicek?' },
          { who: 'Kamu', text: 'Tanggal? Yang itu sudah pasti benar. Waktu di server disimpan dalam UTC, supaya seragam. Dari dulu begitu.', me: true },
          { who: 'Rekan', text: 'Oh iya. Oke, lanjut.' }) +
        p('Ada dua pernyataan di dalam jawabanmu. “Waktunya disimpan dengan benar” adalah fakta, dan kamu bisa membuktikannya sekarang juga. “Jadi pemilihan tanggalnya juga benar” adalah dugaan yang menumpang di punggung fakta tadi. Karena keduanya diucapkan dalam satu napas, dugaannya ikut terdengar terbukti.',
          'Kata “pasti” kemudian bekerja seperti pagar. Rekanmu berhenti melihat ke dalam, begitu pula kamu.') },
      { id: 'bukti', title: 'Empat petunjuk yang diabaikan', body:
        p('Setelah makan siang kamu mencoba hal lain. Alih-alih menghitung rupiahnya, kamu menghitung jumlah struknya. Data mentah berisi 214, laporan hanya memakai 213. Rumusnya benar sejak awal. Ada satu struk yang tertinggal.',
          'Yang hilang adalah struk nomor 1: satu bungkus kerupuk, seribu rupiah. Laporan hari Jumat ternyata kelebihan seribu. Dan di server, waktu struk itu tertulis Jumat pukul 23.40, padahal pemilik toko yakin seorang anak sekolah membelinya Sabtu pagi, pukul tujuh kurang dua puluh.') +
        hub('Semuanya menunjuk ke satu tempat', 'Orang yang baru datang mungkin langsung melihatnya.', 'Tanggal', 'bagian yang sudah diberi label “pasti benar”',
          ['Satu struk kurang', 'Rumusnya tidak bersalah.'],
          ['Pindah sehari', 'Hilang di Sabtu, muncul di Jumat.'],
          ['Hanya yang paling pagi', 'Dua ratus tiga belas lainnya aman.'],
          ['Jamnya mundur', 'Tepat tujuh jam, sampai ke menitnya.']) +
        p('Kamu melihat keempatnya, dan menulis dugaan baru: mungkin struknya terlambat dikirim. Mengarang penjelasan terasa lebih ringan daripada membuka lagi centang lama. Kalau ceritamu bertambah rumit sementara petunjuknya tetap sederhana, itu tanda ada tempat yang sedang kamu lindungi.') },
      { id: 'cerita', title: 'Pertanyaan dari orang yang tidak menulis kode', body:
        p('Sore itu seseorang dari layanan pelanggan mampir menanyakan kabar. Ia tidak membaca kode, jadi kamu bercerita dengan bahasa biasa: struk disimpan di server, lalu server mengambil semua struk hari Sabtu dan menjumlahkannya.',
          '“Hari Sabtu itu mulainya jam berapa?”',
          '“Ya jam dua belas ma...” Kalimatmu berhenti. Jam dua belas malam di mana?',
          'Server memakai UTC, tujuh jam di belakang jam dinding toko. Baginya, Sabtu baru dimulai ketika di toko sudah pukul tujuh pagi. Kerupuk yang dibeli pukul 06.40 masih masuk hari Jumat. Kedua jam itu menunjuk ke saat yang sama, dan tidak ada yang salah catat.',
          'Pertanyaannya terdengar sangat dasar. Itu sebabnya tidak ada orang di timmu yang pernah mengajukannya. Mata boleh melompati kata “hari”, sedangkan mulut harus menjelaskannya.') },
      { id: 'baris', title: 'Satu baris, dan yang datang sesudahnya', body:
        p('Perbaikannya memang satu baris. Waktu digeser dulu ke jam toko sebelum tanggalnya diambil:') +
        pre("WHERE DATE(waktu + INTERVAL '7 hours') = :tanggal") +
        p('Laporan Sabtu cocok. Laporan Jumat ikut cocok. Tiga hari pencarian selesai dalam satu menit pengetikan. (Angka tujuh yang ditulis langsung ini masih menyimpan satu anggapan lagi: semua toko berada di zona waktu yang sama. Menyebut nama zona seperti ' + c('Asia/Jakarta') + ' lebih aman.)',
          'Lalu pekerjaan berikutnya muncul. Toko lain yang melayani pembeli sebelum pukul tujuh juga menerima laporan yang keliru, dan angka lama mereka akan berubah begitu perbaikannya dirilis.') +
        iceberg('Satu baris yang berubah', 'Angka yang cocok hanya menyelesaikan satu kasus.', 'Laporan toko ini sudah benar',
          'Toko lain yang buka sejak subuh', 'Laporan lama yang akan bergeser', 'Pesan supaya tidak ada yang kaget', 'Tes yang masih “menyusul”') +
        p('Pukul lima sore, rekanmu bertanya soal tes, dan kata “menyusul” terasa sangat wajar. Perlu diingat bahwa sore itulah saat termurah untuk menulisnya. Data pemicunya masih segar di kepalamu: satu struk, pukul 06.40.') },
      { id: 'daftar', title: 'Dua kolom untuk kebuntuan berikutnya', body:
        p('Dari tiga hari itu, yang paling layak dibawa pulang adalah selembar kertas dengan dua kolom: yang kuyakini, dan buktinya.') +
        table(['Kuyakini', 'Buktinya'],
          ['Rumus total benar', 'Diuji dengan angka kecil'],
          ['Hari di server sama dengan hari di toko', 'Tidak ada, dan ternyata salah'],
          ['Semua toko memakai jam yang sama', '(kosong)']) +
        p('Pegangannya sederhana: kalau semua bagian sudah diperiksa dan bugnya masih ada, salah satu centangmu bohong. Cari yang alasannya “dari dulu juga begitu”.',
          'Kamu tidak perlu meragukan semuanya setiap hari. Pekerjaan tidak akan pernah selesai dengan cara itu. Simpan kertas ini untuk saat kamu sudah dua kali berputar di tempat yang sama. Dan kalau ada kolom kanan yang belum bisa kamu isi, tulis saja kosong. Kolom yang kosong dan terlihat jauh lebih aman daripada keyakinan yang tidak pernah kamu sadari.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w24-38-satu-halaman-saat-semua-tercentang',
    title: 'Satu Halaman untuk Dibuka Saat Semua Sudah Tercentang',
    excerpt: 'Ringkasan perjalanan satu baris filter tanggal: enam gagasan, kalimat pengganti kata “pasti”, dan daftar periksa dari kebuntuan sampai tiket boleh ditutup.',
    tags: ['Ringkasan', 'Asumsi'],
    lead: 'Halaman ini ditulis untuk satu keadaan khusus: kamu sudah melihat ke mana-mana, semuanya tampak benar, dan masalahnya belum bergerak. Tarik napas, lalu baca dari atas.',
    sections: [
      { id: 'jejak', title: 'Jejak seribu rupiah', body:
        p('Laporan sebuah toko kurang seribu rupiah. Uangnya tidak hilang. Satu struk yang dibuat pukul 06.40 hari Sabtu dihitung sebagai Jumat, karena server menentukan hari dengan jamnya sendiri. Baris penyebabnya sudah berkali-kali dilewati dengan alasan yang terdengar bagus.') +
        fig('Yang membuka jalan', 'Tidak ada alat baru. Hanya satu pertanyaan tentang kata yang dianggap jelas.',
          row(node('Yakin', '“Tanggalnya pasti benar”'), arr(), node('Buntu', 'Semua sudah tercentang'), arr(), node('Ditanya', 'Sabtu mulai jam berapa?', true), arr(), node('Terbuka', 'Jam server, jam toko'))) +
        p('Seandainya kata “pasti” ditemani satu percobaan dengan struk pukul 06.40, pencarian itu bisa selesai pada hari pertama. Percobaan itu hanya butuh beberapa menit. Yang tidak ada waktu itu adalah alasan untuk melakukannya.') },
      { id: 'enam', title: 'Enam gagasan, enam pertanyaan', body:
        table(['Gagasan', 'Yang perlu diingat', 'Tanyakan'],
          ['Bagian yang dilewati', 'Membaca belum memeriksa.', 'Kucoba dengan angka apa?'],
          ['“Pasti benar”', 'Dugaan suka menumpang pada fakta.', 'Apa bukti untuk bagian setelah kata “jadi”?'],
          ['Bukti yang sepakat', 'Penjelasan yang makin rumit adalah tanda bahaya.', 'Tempat sederhana mana yang kuhindari?'],
          ['Bercerita', 'Mulut harus mengucapkan yang dilompati mata.', 'Siapa yang belum tahu apa-apa soal ini?'],
          ['Satu baris berubah', 'Angka cocok hanya menyelesaikan satu kasus.', 'Siapa lagi yang terkena?'],
          ['Daftar keyakinan', 'Kolom kosong yang terlihat adalah utang yang aman.', 'Apa yang kuyakini tanpa bukti?']) },
      { id: 'kalimat', title: 'Kalimat pengganti', body:
        p('Sebagian besar perubahan dimulai dari cara bicara. Ganti beberapa kalimat, dan pencariannya tetap terbuka.') +
        vs('Yang menutup dan yang membuka', 'Menutup', 'Membuka',
          ['“Itu pasti benar”', '“Terakhir kucoba hari Senin”'],
          ['“Sudah kucek”', '“Sudah kubaca, belum kucoba”'],
          ['“Dari dulu begitu”', '“Apa yang berubah di sekitarnya?”'],
          ['“Itu cuma filter”', '“Berapa yang masuk, berapa yang keluar?”'],
          ['“Tesnya menyusul”', '“Tiketnya kubuka sampai tesnya ada”']) },
      { id: 'periksa', title: 'Daftar periksa dari buntu sampai tutup', body:
        checks('Saat pencarian berputar di tempat',
          'Setiap centang punya masukan dan hasil yang tertulis',
          'Jumlah baris dihitung sebelum rumusnya dibongkar',
          'Semua petunjuk dijajarkan di satu kertas',
          'Bagian yang paling sering ditunjuk sudah dibuka lagi',
          'Masalahnya sudah kuceritakan kepada orang yang tidak menulis kodenya',
          'Lima keyakinan ditulis, satu yang kosong diuji') +
        checks('Sebelum tiketnya ditutup',
          'Penyebabnya muat dalam satu kalimat',
          'Pengguna lain yang terkena sudah dicari',
          'Yang angka lamanya berubah sudah dikabari',
          'Ada tes yang gagal kalau bugnya kembali') },
      { id: 'secukupnya', title: 'Pakai secukupnya', body:
        p('Tidak setiap bug membutuhkan halaman ini. Kalau pesan kesalahannya sudah menunjuk ke satu baris, pergi saja ke sana. Kalau pencarianmu baru berjalan sepuluh menit, lanjutkan dengan caramu yang biasa. Halaman ini untuk putaran kedua dan seterusnya, ketika keyakinanmu sendiri mulai menjadi penghalang.',
          'Kamu juga akan sesekali memeriksa sebuah keyakinan dan mendapati bahwa ia benar. Anggap itu keuntungan. Satu bagian sekarang bisa dicoret dengan tenang, dan buktinya bisa kamu tunjukkan kepada siapa pun.',
          'Yang perlu dihindari adalah memeriksa semuanya sekaligus. Meragukan setiap baris sama melelahkannya dengan mempercayai setiap baris. Pilih satu keyakinan yang paling murah diuji dan paling besar akibatnya kalau salah. Uji itu dulu, tulis hasilnya, baru pilih yang berikutnya. Urutan kecil seperti ini membuatmu tetap bergerak, juga saat kepala sudah lelah.') },
      { id: 'mulai', title: 'Kalau hanya sempat melakukan satu hal', body:
        ol('Pilih satu bagian aplikasimu yang selalu kamu anggap benar.',
          'Coba sekali dengan data yang tidak biasa: yang paling pagi, yang kosong, atau yang tepat di batas.',
          'Tulis hasilnya beserta tanggal hari ini.') +
        p('Lalu ceritakan bagian itu kepada seseorang yang tidak menulis kode, dan dengarkan pertanyaan pertamanya. Kalau kamu bisa menjawabnya tanpa ragu, bagus. Kalau kalimatmu berhenti di tengah, tersenyumlah. Kamu baru saja menemukan bug sebelum ada yang kehilangan seribu rupiah.') },
    ],
  },
];
