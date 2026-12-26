import { p, ul, b, quote, table, vs, checks, story, chat, fig, node, arr, row, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w15-prolog-laporan-berbunyi-error',
    title: 'Laporan yang Cuma Berbunyi “Error”',
    excerpt: 'Satu kata di grup kasir laundry, setengah hari kebingungan, dan sebuah layar yang ternyata ikut bersalah. Prolog tentang mendengar cerita di balik laporan.',
    tags: ['Laporan bug', 'Komunikasi'],
    lead: 'Laporan bug yang paling pendek hanya berisi lima huruf. Rasanya seperti orang yang melapor enggan membantu. Ikuti lima huruf itu sampai ke asalnya, dan kamu akan menemukan jari yang menunjuk ke arah yang tidak kamu duga.',
    sections: [
      { id: 'pagi', title: 'Sabtu pagi, grup kasir berbunyi', body:
        p('Tempatkan dirimu di balik aplikasi milik sebuah usaha laundry dengan beberapa cabang. Kasir memakainya untuk mencatat cucian masuk, menimbang, menerima pembayaran, dan menandai cucian yang sudah diambil. Pukul sembilan kurang lima, sebuah pesan masuk.') +
        chat('Sabtu, 08.55', 'Satu kata, lalu sunyi. Empat pekerjaan di aplikasi itu sama-sama mungkin.',
          { who: 'Kasir', text: 'Error.' },
          { who: 'Kamu', text: 'Error di bagian mana, Bu?', me: true },
          { who: 'Cabang lain', text: 'Di sini aman.' }) +
        p('Kamu menunggu kalimat kedua. Tulisan “sedang mengetik” muncul, hilang, lalu tidak muncul lagi. Kamu membuka catatan server dan mendapati puluhan baris sejak pagi, dari semua cabang. Sebagian besar cuma koneksi yang putus sebentar. Salah satunya mungkin milik kasir tadi, tetapi yang mana?',
          'Di titik itu, hal yang paling mudah adalah kesal. Hal yang lebih berguna adalah bertanya ke mana cerita selebihnya pergi. Tulisan ini mengikuti pencarian tersebut dalam enam gagasan, dari satu kata sampai menjadi langkah yang bisa diulang siapa saja.') +
        story('Peta perjalanan', 'Enam gagasan, satu laporan. Masing-masing punya artikel lanjutan yang lebih dalam.',
          { at: 'Gagasan 1', title: 'Satu kata yang datang', text: 'Pendeknya laporan menceritakan keadaan pelapornya.' },
          { at: 'Gagasan 2', title: 'Rasa kesal', text: 'Aturan melapor bisa membuat grup menjadi sepi.', mood: 'down' },
          { at: 'Gagasan 3', title: 'Pelapor juga bingung', text: 'Ia ingat banyak, tetapi tidak tahu mana yang penting.' },
          { at: 'Gagasan 4', title: 'Tiga pertanyaan', text: 'Ceritanya keluar, dan layarnya ikut diperiksa.', tag: 'titik balik', mood: 'up' },
          { at: 'Gagasan 5', title: 'Formulir yang ramah', text: 'Aplikasi mengisi bagiannya, orang mengisi bagiannya.', mood: 'up' },
          { at: 'Gagasan 6', title: 'Empat baris', text: 'Keluhan berubah menjadi pekerjaan.', mood: 'up' }) },
      { id: 'sepi', title: 'Aturan yang membuat orang diam', body:
        p('Laporan satu kata biasanya lahir dari keadaan yang sempit. Ada antrean di depan meja, kantong cucian di tangan, dan pelanggan yang bertanya kenapa lama. Panjang pesannya memberi tahu seberapa sibuk orang itu. Besar masalahnya belum terbaca dari sana.',
          'Kalau kamu lupa hal ini, langkah berikutnya mudah ditebak. Kamu menulis pesan panjang di grup: mulai sekarang setiap laporan wajib berisi langkah lengkap, versi aplikasi, jam kejadian, dan tangkapan layar. Kalimatnya sopan. Beberapa jempol muncul di bawahnya.',
          'Setelah itu grup menjadi tenang. Sampai siang tidak ada laporan sama sekali, dan ketenangan itu terasa seperti kemajuan. Lalu kamu menelepon satu cabang untuk urusan lain, dan kasirnya bercerita sambil lalu bahwa tadi ada nota yang tidak bisa ditutup. Ia mencatatnya di buku tulis. Syarat melapornya banyak, katanya, dan ia takut salah.',
          'Masalahnya tidak berkurang sedikit pun. Ia hanya pindah ke tempat yang tidak bisa kamu lihat. ' + b('Laporan yang buruk masih memberimu pintu masuk. Orang yang diam tidak memberimu apa-apa.')) },
      { id: 'bengkel', title: 'Ia juga tidak tahu harus bilang apa', body:
        p('Siang harinya kasir pertama menelepon. Ia meminta maaf, lalu mengajukan pertanyaan yang jujur: sebenarnya ia harus menyebutkan apa? Ia tidak tahu bagian mana yang penting.',
          'Kamu mungkin pernah berada di posisinya. Kamu datang ke bengkel dan hanya bisa berkata bahwa bunyi motormu aneh. Montir yang baik lalu bertanya apakah bunyinya muncul saat digas atau direm, saat mesin dingin atau panas. Kamu bisa menjawab semuanya. Kamu hanya tidak tahu bahwa hal-hal itu perlu disebut.') +
        iceberg('Yang ada di balik “Error”', 'Semua keterangan ini sudah ada di kepala kasir sejak pagi. Ia menunggu ditanya.', '“Error.”',
          'Seorang pelanggan ingin mengambil cucian', 'Notanya bertuliskan Siap Diambil', 'Tombol Ambil sudah ditekan', 'Cuciannya ternyata tidak ada di rak') +
        p('Kalau begitu, memilihkan pertanyaan adalah bagian dari pekerjaanmu. Pelapor membawa kejadian, kamu membawa pengetahuan tentang bagian mana yang berguna.') },
      { id: 'layar', title: 'Layarnya memang cuma menulis itu', body:
        p('Tiga pertanyaan sudah cukup untuk memulai. Tadi sedang mau mengerjakan apa? Yang terakhir ditekan apa, lalu apa yang muncul? Ada yang berbeda dari biasanya?',
          'Jawaban kedua membuatmu berhenti menulis. Yang muncul di layar memang hanya kata “Error”. Kamu membuka kodenya, dan benar: setiap kali server menolak dengan alasan apa pun, aplikasi menampilkan satu kata yang sama. Selama setengah hari kamu kesal kepada orang yang menyalin isi layar dengan tepat.',
          'Jawaban ketiga menyambungkan sisanya. Cucian itu tidak ada di rak karena sudah diambil anggota keluarga pelanggan kemarin sore, dilayani lewat tablet belakang. Tablet depan belum memuat ulang daftarnya, jadi masih menampilkan Siap Diambil.') +
        fig('Dari mana satu kata itu berasal', 'Kotak yang disorot adalah tempat keterangannya hilang.',
          row(node('Tablet belakang', 'Nota ditutup kemarin'), arr(), node('Tablet depan', 'Masih “Siap Diambil”'), arr('tekan Ambil'), node('Server', 'Menolak, alasannya jelas'), arr(), node('Aplikasi', 'Alasan dibuang, tampil “Error”', true))) +
        p('Servernya benar. Nota yang sama memang tidak boleh ditutup dua kali. Kasirnya pun benar. Yang perlu diperbaiki ada di tengah, di baris kode yang mengubah sebuah alasan menjadi satu kata.',
          'Temuan ini juga mengubah arti seluruh pagimu. Kalau semua kasir selama ini membaca kata yang sama untuk belasan kejadian berbeda, laporan mereka akan selalu terdengar kabur, serajin apa pun mereka melapor.') },
      { id: 'ramah', title: 'Memperbaiki layar, lalu membuka pintu', body:
        p('Maka perbaikan pertama jatuh pada kalimatnya: “Nota ini sudah diambil kemarin pukul 17.20. Daftar akan dimuat ulang.” Kalau kalimat itu sudah ada sejak awal, kasir tersebut tidak perlu melapor sama sekali. Ia cukup menunjukkan layarnya kepada pelanggan.',
          'Perbaikan kedua adalah formulir laporan. Versi pertama yang kamu bayangkan mungkin punya sembilan isian. Coba serahkan kepada kasir yang sedang istirahat, lalu perhatikan wajahnya ketika ia menggulir ke bawah.') +
        vs('Sembilan isian menjadi tiga', 'Ditanyakan kepada kasir', 'Setelah dibagi dengan adil',
          ['Jam, cabang, versi, halaman', 'Terisi sendiri oleh aplikasi'],
          ['Kategori dan tingkat keparahan', 'Ditentukan tim'],
          ['Langkah lengkap untuk mengulang', 'Mau apa, muncul apa, apa yang berbeda'],
          ['Semua wajib diisi', 'Boleh dikirim dengan satu jawaban']) +
        p('Pintu yang lebih lebar membawa lebih banyak tamu. Laporan akan bertambah, dan setiap pelapor berharap dibalas. Seseorang harus menyisihkan waktu setiap pagi untuk itu. Tanpa balasan, orang akan kembali ke buku tulisnya, seramah apa pun formulirnya.') },
      { id: 'empat', title: 'Dari cerita ke empat baris', body:
        p('Cerita yang lengkap pun belum bisa langsung dikerjakan orang lain. Kamu masih perlu menerjemahkannya. Empat baris sudah memadai: keadaan awal, langkah, yang terjadi, yang seharusnya.') +
        quote('Keadaan awal: satu nota berstatus Siap Diambil, terbuka di dua tablet.',
          'Langkah: tutup nota di tablet belakang, lalu tekan Ambil di tablet depan tanpa memuat ulang.',
          'Yang terjadi: muncul “Error”.',
          'Yang seharusnya: muncul keterangan bahwa nota sudah diambil, dan daftarnya diperbarui.') +
        p('Siapa pun di timmu bisa mengulang empat baris ini tanpa pernah bertemu kasirnya. Itulah saat sebuah keluhan resmi menjadi pekerjaan.',
          'Cobalah menyerahkannya kepada satu rekan dan perhatikan. Kalau ia bertanya apa maksud sebuah baris, masih ada langkah yang tersimpan di kepalamu.',
          'Tentu ada saatnya semua ini ditunda. Kalau seluruh cabang tidak bisa menerima pembayaran, pulihkan dulu layanannya. Kalau catatan server sudah menunjukkan penyebabnya dengan jelas, ucapkan terima kasih dan perbaiki. Bertanya berguna selama ceritanya masih gelap.') },
      { id: 'mulai', title: 'Mulai dari yang paling dekat denganmu', body:
        p('Enam gagasan tadi bisa dibaca berurutan, atau langsung dari yang sedang mengganggumu.') +
        table(['Kalau kamu sering…', 'Mulai dari gagasan'],
          ['Menerima pesan satu kata dan bingung membalas', '1. Satu kata yang datang'],
          ['Heran kenapa tidak ada yang melapor', '2. Rasa kesal dan grup yang sepi'],
          ['Merasa penggunamu malas menjelaskan', '3. Pelapor juga bingung'],
          ['Bertanya, tetapi jawabannya tebakan', '4. Tiga pertanyaan'],
          ['Punya formulir yang tidak pernah diisi', '5. Formulir yang ramah'],
          ['Mendengar “di tempatku jalan”', '6. Empat baris']) +
        p('Untuk sekarang, cukup ingat satu hal ketika kata “Error” berikutnya muncul di grup. Di ujung sana ada seseorang yang sempat meluangkan beberapa detik di tengah antrean untuk memberitahumu. Ceritanya masih utuh, dan kamu tinggal bertanya.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w15-38-satu-halaman-saat-laporan-pendek',
    title: 'Satu Halaman untuk Dibuka Saat Laporannya Terlalu Pendek',
    excerpt: 'Ringkasan dari satu kata sampai langkah berulang: enam gagasan, kalimat siap pakai, daftar periksa, dan cara tahu bagian mana yang perlu kamu latih.',
    tags: ['Ringkasan', 'Laporan bug'],
    lead: 'Buka halaman ini saat sebuah pesan membuatmu ingin mengetik “error yang mana?” dengan nada kesal. Isinya urutan kerja yang bisa dipakai saat itu juga.',
    sections: [
      { id: 'jejak', title: 'Jejak satu kata', body:
        p('Laporannya berbunyi “Error”. Penyebabnya adalah nota yang sudah ditutup lewat tablet lain, sementara tablet depan masih menampilkan daftar lama. Server menolak dengan alasan yang jelas, dan aplikasi membuang alasan itu.') +
        fig('Dari satu kata ke perbaikan', 'Kotak yang disorot hanya membutuhkan satu telepon singkat.',
          row(node('Laporan', '“Error.”'), arr(), node('Tiga pertanyaan', 'Mau apa, muncul apa, apa yang beda', true), arr(), node('Empat baris', 'Bisa diulang siapa pun'), arr(), node('Perbaikan', 'Kalimat di layar'))) +
        p('Perhatikan bahwa hasil akhirnya kecil: satu kalimat yang menjelaskan nota sudah diambil. Kalimat itu tidak akan pernah ditulis kalau kamu berhenti di rasa kesal, atau kalau kasirnya memilih diam.',
          'Perhatikan pula siapa yang mengerjakan apa. Kasir membawa kejadian, server membawa alasan, dan kamu yang mempertemukan keduanya. Kalau salah satu tidak ikut, sisanya hanya bisa menebak.') },
      { id: 'enam', title: 'Enam gagasan dan kalimatnya', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Satu kata', 'Pendek berarti sibuk, belum tentu kecil.', '“Sudah saya baca. Tadi sedang terima, bayar, atau ambil?”'],
          ['Rasa kesal', 'Setiap syarat membuat sebagian orang diam.', '“Kirim saja seadanya, nanti kita lengkapi.”'],
          ['Pelapor bingung', 'Memilih pertanyaan adalah tugasmu.', '“Saya bantu tanya satu-satu, ya.”'],
          ['Tiga pertanyaan', 'Tanya yang dilihat, jangan sebabnya.', '“Ada yang berbeda dari biasanya?”'],
          ['Formulir ramah', 'Aplikasi mengisi yang ia tahu.', '“Satu jawaban saja sudah bisa dikirim.”'],
          ['Empat baris', 'Keadaan awal paling sering terlupa.', '“Coba ikuti ini tanpa bertanya kepadaku.”']) },
      { id: 'periksa', title: 'Daftar periksa', body:
        p('Lewati daftar pertama kalau banyak orang sedang berhenti bekerja. Pulihkan dulu, lalu kembali ke sini sesudahnya.') +
        checks('Saat laporan pendek datang',
          'Pelapor tahu pesannya sudah dibaca.',
          'Ia punya cara sementara untuk tetap bekerja.',
          'Aku menanyakan satu hal setiap kali, tanpa istilah teknis.',
          'Aku sudah memeriksa tulisan yang benar-benar muncul di layar.',
          'Aku memberi jeda setelah bertanya apa yang berbeda.') +
        checks('Sebelum tiketnya ditutup',
          'Empat barisnya bisa diulang rekan tanpa bantuanku.',
          'Dugaan ditulis terpisah dari pengamatan.',
          'Pesan di layar kini menyebut kejadian, keadaan data, dan langkah berikutnya.',
          'Pelapor sudah mendapat kabar hasilnya.') },
      { id: 'cermin', title: 'Bagian mana yang perlu kamu latih?', body:
        p('Ingat laporan pendek terakhir yang kamu terima, lalu cari yang paling mirip dengan kejadiannya.') +
        ul(`${b('Kamu membalas dengan daftar syarat.')} Coba lihat apakah orang itu melapor lagi setelahnya. Kalau tidak, hubungi ia dan tanyakan apa yang sekarang dicatat di luar aplikasi.`,
          `${b('Kamu menemukan bug-nya sendirian setelah berjam-jam.')} Periksa apakah pelapor sebenarnya memegang kuncinya sejak awal. Kalau ya, angkat telepon lebih cepat lain kali.`,
          `${b('Kamu bertanya dengan baik, tetapi layarnya belum berubah.')} Kasusnya selesai untuk satu orang. Kasir berikutnya masih akan membaca kata yang sama.`,
          `${b('Kamu sudah memperbaiki semuanya, tetapi lupa mengabari.')} Ini yang paling mudah dibetulkan. Kirim satu kalimat hari ini juga, walaupun terlambat.`) +
        p('Kalau tidak ada yang cocok karena kamu tidak menerima laporan apa pun belakangan ini, anggap kesunyian itu sebagai hal yang perlu diperiksa. Telepon satu orang yang memakai aplikasimu setiap hari, dan tanyakan bagian mana yang sering ia ulang.',
          'Jangan menilai dirimu dari satu kejadian saja. Kesal ketika menerima pesan satu kata itu manusiawi, apalagi pada akhir pekan. Yang bisa dilatih adalah jarak antara rasa kesal itu dan balasan pertamamu.') },
      { id: 'langkah', title: 'Satu langkah saja', body:
        p('Pilih satu laporan pendek yang masih terbuka di grupmu. Telepon pengirimnya, ajukan tiga pertanyaan, lalu tulis empat barisnya. Seluruhnya mungkin memakan setengah jam untuk percobaan pertama, dan makin singkat sesudahnya.',
          'Setelah penyebabnya ketemu, lihat kalimat yang tadi muncul di layar pelapor. Tulis ulang satu kalimat itu saja. Jangan membuka proyek besar untuk merapikan semua pesan, karena proyek seperti itu mudah tertunda berbulan-bulan. Satu pesan yang diperbaiki setiap kali ada laporan sudah membuat aplikasimu makin jelas di tempat yang paling sering disentuh orang.',
          'Lalu tutup dengan kabar kepada orang yang melapor: apa penyebabnya, apa yang sudah berubah, dan terima kasih untuk bagian ceritanya yang paling membantu. Lain kali, laporannya mungkin masih pendek. Bedanya, ia tahu bahwa di ujung sini ada yang akan bertanya dengan baik.') },
    ],
  },
];
