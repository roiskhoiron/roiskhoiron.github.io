import { p, ul, ol, b, table, vs, story, checks, chat, quote, fig, node, arr, row, pair, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w40-prolog-satu-kata-selesai-tiga-arti',
    title: 'Satu Kata “Selesai”, Tiga Arti yang Berbeda',
    excerpt: 'Tiga orang mengangguk pada kata yang sama, lalu selembar pengumuman ditempel terlalu cepat. Prolog tentang menyamakan gambar sebelum menyamakan jadwal.',
    tags: ['Komunikasi tim', 'Kesepakatan'],
    lead: 'Rapat pagi itu berjalan mulus. Tidak ada yang berdebat, tidak ada yang bertanya, dan semua orang kembali ke mejanya dengan perasaan enak. Dari situlah masalahnya dimulai.',
    sections: [
      { id: 'loket', title: 'Selembar kertas di loket', body:
        p('Tempatkan dirimu di tim kecil yang membuat aplikasi pemesanan lapangan futsal. Kamu berdiri di depan papan tugas, menunjuk kartu tombol batal pesan, dan berkata, “Ini selesai.” Penguji mengangguk. Orang produk mengangguk. Kartunya pindah ke kolom paling kanan.',
          'Siangnya orang produk menelepon pengelola lapangan. Sudah lama pengelola itu mengeluh karena setiap pembatalan harus lewat telepon, jadi ia gembira. Sorenya ia menempel kertas: mulai sekarang batal lewat aplikasi.',
          'Pukul tujuh malam seorang penyewa berdiri di depan loket sambil menggeser layar ponselnya. Ia mencari tombol batal di setiap halaman. Pengelola ikut mencari. Tombolnya tidak ada. Kamu sedang makan malam dengan tenang, sebab kodemu memang sudah digabungkan sejak kemarin.') +
        story('Peta perjalanan', 'Enam gagasan yang lahir dari satu kertas di loket. Masing-masing punya artikel lanjutan.',
          { at: '1', title: 'Anggukan yang kosong', text: 'Semua setuju dengan bayangan masing-masing.' },
          { at: '2', title: '“Kan sudah sepakat”', text: 'Kamu mencari bukti dan menemukan satu baris.', tag: 'memanas', mood: 'down' },
          { at: '3', title: 'Tiga titik', text: 'Ditulis, diuji, dirilis. Katanya sama.', tag: 'pola lama', mood: 'down' },
          { at: '4', title: 'Minta contoh', text: 'Satu pertanyaan mengeluarkan semua gambar.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Kamus kecil', text: 'Tiga baris, dan siapa yang boleh bergerak.', mood: 'up' },
          { at: '6', title: 'Ulangi sebelum bubar', text: 'Dua kalimat dengan kata sendiri.', mood: 'up' }) },
      { id: 'angguk', title: 'Tidak ada yang berbohong', body:
        p('Kalau kamu mencari orang yang salah dalam kejadian itu, kamu akan pulang dengan tangan kosong. Kamu mengatakan yang sebenarnya. Orang produk meneruskan kabar yang ia terima. Pengelola lapangan percaya kepada mitranya.',
          'Yang luput dari perhatian semua orang adalah isi anggukannya. Mengangguk berarti seseorang nyaman dengan gambar yang ada di kepalanya. Gambar itu sendiri tidak pernah diperlihatkan. Kata yang umum membuatnya makin licin, karena setiap orang bebas mengisinya dengan arti yang ia pakai sehari-hari.',
          'Jadi rapat yang mulus bisa punya dua sebab. Semua orang melihat hal yang sama, atau tidak ada yang tahu bahwa mereka melihat hal yang berbeda. Dari dalam ruangan, keduanya terasa persis sama.') },
      { id: 'bukti', title: 'Malam itu kamu mencari bukti', body:
        chat('Pukul 19.20', 'Kedua orang yakin, dan keduanya jujur.',
          { who: 'Orang produk', text: 'Tombol batalnya mana? Pengelola sudah tempel pengumuman.' },
          { who: 'Kamu', text: 'Lho, kan belum dirilis.', me: true },
          { who: 'Orang produk', text: 'Kan kemarin sudah sepakat selesai.' }) +
        p('Dugaan pertamamu datang secepat kilat: ia tidak mendengarkan. Semua orang tahu fitur harus diuji. Semua orang tahu versi baru dipasang hari Kamis. Kamu menulis balasan panjang dan membuka catatan rapat untuk melengkapinya dengan kutipan.',
          'Catatannya satu baris: “Tombol batal pesan: selesai.” Tidak ada kata uji. Tidak ada kata Kamis. Kalau kamu membacanya tanpa isi kepalamu sendiri, kamu juga akan menelepon pengelola lapangan.') +
        iceberg('Yang tertulis dan yang kamu kira tertulis', 'Kalimat “semua orang tahu” sering kali berarti “aku tahu”.', '“Tombol batal pesan: selesai”',
          'Belum diuji', 'Dipasang hari Kamis', 'Penyewa perlu versi terbaru', 'Pengelola jangan dikabari dulu') +
        p('Balasan panjangnya kamu hapus. Rasa kesalmu masih ada, tetapi sasarannya bergeser dari telinga seseorang ke sebuah kalimat yang terlalu pendek.') },
      { id: 'titik', title: 'Ternyata sudah lama begini', body:
        p('Besok paginya kamu mencari kata “selesai” di percakapan tim. Dalam pesanmu, artinya kode sudah digabungkan. Dalam pesan penguji, artinya skenario uji sudah lolos. Dalam pesan orang produk, artinya penyewa sudah bisa memakainya.',
          'Ketiganya berurutan dan ketiganya benar. Jaraknya kadang beberapa jam, kadang dua pekan. Selama jaraknya pendek, tidak ada yang tersandung, sehingga semua orang mengira kalian sepaham. Keberuntunganlah yang selama ini menutupinya.',
          'Bahkan titik terakhir pun masih berlapis. Versi baru bisa sudah tersedia di toko aplikasi, sementara penyewa yang belum memperbarui masih melihat tampilan lama. Bagimu fiturnya sudah ada. Baginya belum.') },
      { id: 'contoh', title: 'Pertanyaan yang mengeluarkan gambarnya', body:
        p('Di rapat berikutnya kamu tidak membawa definisi. Definisi yang rapi hanya akan disambut anggukan yang rapi pula. Kamu membawa satu permintaan: “Anggap kartu ini selesai. Ceritakan satu hal yang bisa kita lihat saat itu juga.”',
          'Orang produk menceritakan penyewa yang membatalkan lewat ponsel, lalu jam lapangannya kosong lagi. Penguji menceritakan daftar yang tercentang, termasuk pembatalan lima menit sebelum main. Kamu menceritakan kode yang sudah masuk cabang utama. Tiga cerita itu jelas terjadi pada tiga hari yang berbeda, dan tidak ada lagi yang perlu dijelaskan.',
          'Contoh memaksa orang menyebut pelaku, benda, dan waktu. Perbedaan yang bersembunyi dengan nyaman di balik kata umum tidak punya tempat lagi. Kamu bahkan menemukan hal yang tidak kamu cari: selama ini penguji mendengar “selesai” sebagai tanda bahwa ia sudah terlambat, padahal itu tanda ia boleh mulai.') },
      { id: 'kamus', title: 'Tiga baris di sebelah papan', body:
        p('Hasilnya kalian simpan di selembar kertas. Setiap baris memuat keadaan yang bisa dilihat dan orang yang boleh bergerak sesudahnya. Bagian kedua itu penting, karena orang yang bertanya “sudah selesai?” biasanya sedang menunggu izin untuk memulai pekerjaannya sendiri.') +
        fig('Kamus kecil', 'Di atas keadaannya, di bawah orang yang boleh bergerak.',
          row(pair(node('Selesai ditulis', 'Kode digabungkan'), node('Penguji', 'mulai menguji')), arr(),
            pair(node('Selesai diuji', 'Daftar tercentang'), node('Produk', 'menyiapkan kabar')), arr(),
            pair(node('Bisa dipakai', 'Ada di versi terbaru', true), node('Produk', 'menelepon pengelola')))) +
        p('Ada harganya. Kartu lama harus dipilah ulang, dan laporan pekanan tampak lebih buruk: yang tadinya tujuh pekerjaan selesai kini hanya dua yang bisa dipakai penyewa. Atasanmu akan bertanya mengapa tim melambat. Lebih baik ia mendengar sebabnya darimu sebelum membaca angkanya.',
          'Tahan juga godaan untuk membuat lima puluh istilah sekalian. Kata yang pernah menimbulkan masalah layak masuk ke kertas itu. Sisanya boleh menunggu.') },
      { id: 'ulang', title: 'Dua kalimat sebelum semua berdiri', body:
        p('Kamus tadi menyelesaikan satu kata. Rapat masih penuh dengan “segera”, “aman”, dan “seperti yang lama”. Untuk semuanya, ada kebiasaan yang lebih murah. Sebelum bubar, satu orang mengulang hasilnya dengan kata sendiri.') +
        quote('“Penguji mencoba pembatalan besok pagi, hasilnya masuk sebelum makan siang, dan pengelola lapangan belum dikabari sampai aku tulis bisa dipakai. Ada yang membayangkan berbeda?”') +
        p('Kalau ada yang berkata “sebentar”, sambut dengan senang. Kata itu baru saja menyelamatkan kalian dari selembar kertas lain yang ditempel terlalu cepat.',
          'Kebiasaan ini tidak perlu dipakai untuk setiap obrolan. Simpan untuk tanggal, janji ke orang luar, dan hal yang sulit ditarik kembali.') },
      { id: 'baca', title: 'Cara membaca lanjutannya', body:
        p('Setiap gagasan di atas dibahas lebih dalam: situasi yang bisa kamu kenali, konsep di baliknya, mitos yang sering menemani, latihan yang bisa dicoba, dan pertanyaan untuk melihat timmu sendiri. Kalau kamu sedang berada di tengah perdebatan “kan sudah sepakat”, mulailah dari gagasan kedua. Kalau rapatmu besok pagi, langsung ke gagasan keempat atau keenam.',
          'Sebelum berpindah halaman, coba satu hal kecil. Pikirkan satu pekerjaan yang terakhir kamu sebut selesai. Kira-kira apa yang dibayangkan orang yang mendengarnya? Kalau kamu tidak yakin, kamu sudah punya pertanyaan pertama untuk dibawa besok.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w40-38-satu-halaman-sebelum-mengangguk',
    title: 'Satu Halaman untuk Dibuka Sebelum Ikut Mengangguk',
    excerpt: 'Ringkasan enam gagasan tentang kesepakatan yang kelihatannya sama: kalimat siap pakai, daftar periksa untuk rapat dan laporan, serta satu langkah pertama.',
    tags: ['Ringkasan', 'Kesepakatan'],
    lead: 'Simpan halaman ini untuk pembicaraan yang hasilnya akan dibawa seseorang ke luar ruangan. Isinya pendek, supaya bisa dibaca sambil menunggu peserta terakhir datang.',
    sections: [
      { id: 'jejak', title: 'Dari kertas yang dicabut sampai ditempel lagi', body:
        p('Kertas pertama di loket futsal ditempel karena seseorang mendengar “selesai” dan membayangkan penyewa sudah bisa membatalkan pesanan. Kertas itu dicabut malamnya. Beberapa waktu kemudian kertas yang sama ditempel lagi, kali ini setelah statusnya “bisa dipakai”.') +
        vs('Yang berubah di antara dua kertas', 'Kertas pertama', 'Kertas kedua',
          ['Berdasarkan kata “selesai”', 'Berdasarkan keadaan yang bisa dilihat'],
          ['Dikabari setelah kode digabungkan', 'Dikabari setelah versinya tersedia'],
          ['Setiap orang menebak gilirannya', 'Setiap status menyebut siapa yang bergerak']) +
        p('Orang-orangnya sama, dan kecepatan kerjanya juga tidak banyak berubah. Bedanya, gambar di kepala mereka sempat dibandingkan.') },
      { id: 'enam', title: 'Enam gagasan dan kalimatnya', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Anggukan', 'Setuju dengan bayangan sendiri.', '“Maksudku, kodenya sudah masuk. Pelanggan belum bisa memakai.”'],
          ['“Sudah sepakat”', 'Baca catatannya tanpa isi kepalamu.', '“Kalimatku memang bisa dibaca begitu.”'],
          ['Tiga titik', 'Ditulis, diuji, dirilis berjarak.', '“Selesai yang mana yang kamu butuhkan?”'],
          ['Contoh', 'Lebih jujur daripada definisi.', '“Saat itu selesai, apa yang bisa kita lihat?”'],
          ['Kamus kecil', 'Keadaan, lalu siapa yang bergerak.', '“Sudah diuji, kamu boleh menyiapkan kabarnya.”'],
          ['Mengulang', 'Pakai kata sendiri.', '“Aku ulang, ya. Ada yang membayangkan berbeda?”']) },
      { id: 'periksa', title: 'Daftar periksa', body:
        p('Pakai yang sesuai dengan saatnya. Kamu tidak perlu mencentang semuanya sekaligus.') +
        checks('Saat melapor',
          'Aku menyebut keadaan yang bisa ditunjukkan.',
          'Aku menyebut apa yang belum.',
          'Aku menyebut siapa yang boleh bergerak.') +
        checks('Sebelum rapat bubar',
          'Kata yang umum sudah diganti dengan contoh.',
          'Ada yang mengulang dengan katanya sendiri.',
          'Orang, benda, dan waktunya disebut.',
          'Hal yang belum boleh dilakukan juga disebut.',
          'Versi terakhirnya tertulis di catatan.') +
        checks('Sebelum mengabari orang luar',
          'Aku sudah melihat sendiri bahwa hal itu bisa dipakai.',
          'Aku tahu versi atau syarat yang dibutuhkan penerimanya.',
          'Kabarku tetap benar kalau diteruskan tanpa penjelasanku.') },
      { id: 'ukur', title: 'Kamu sedang berada di mana?', body:
        p('Ingat pembicaraan penting terakhirmu, lalu cari keadaan yang paling mirip.') +
        ul(`${b('Semua mengangguk dan kamu tidak yakin mereka sepaham.')} Tanyakan langkah pertama masing-masing. Belum terlambat, walaupun rapatnya sudah kemarin.`,
          `${b('Salah pahamnya sudah terjadi.')} Dahulukan orang luar yang terkena akibatnya. Kata yang bermasalah bisa dibahas besok.`,
          `${b('Kalian sudah punya istilah, tetapi jarang dipakai.')} Jadikan istilah itu nama kolom atau pilihan di formulir, supaya orang memakainya tanpa perlu mengingat.`,
          `${b('Hanya kamu yang selalu mengulang.')} Ajak satu orang bergantian. Kebiasaan yang ditanggung sendirian akan hilang ketika kamu cuti.`,
          `${b('Tidak pernah ada masalah.')} Periksa apakah keadaannya memang sudah pernah menguji kalian, misalnya lewat jarak yang panjang, orang baru, atau pelanggan yang menunggu.`) },
      { id: 'longgar', title: 'Yang boleh tetap longgar', body:
        p('Semua alat ini punya tempatnya. Obrolan ringan, pekerjaan yang bisa dibetulkan dalam lima menit, dan pasangan kerja yang sudah saling hafal tidak membutuhkannya. Kalau setiap kalimat diperiksa, orang akan malas berbicara, dan kamu kehilangan hal yang lebih berharga daripada ketepatan.',
          'Ukuran yang mudah: siapa yang akan menanggung akibatnya kalau gambarnya berbeda? Kalau jawabannya kalian sendiri dan bisa tertawa sesudahnya, lanjutkan saja. Kalau jawabannya seseorang di depan loket, berhentilah sebentar dan bandingkan gambarnya.') },
      { id: 'langkah', title: 'Mulai dari satu kata', body:
        p('Jangan memasang keenamnya besok pagi. Pilih satu kata yang pernah membuat timmu tersandung, mungkin “selesai”, mungkin “segera”. Selama beberapa hari, setiap kali kata itu keluar dari mulutmu sendiri, tambahkan satu hal yang bisa dilihat.',
          'Setelah itu perhatikan apa yang terjadi pada pertanyaan yang biasanya menyusul. Kalau pertanyaannya berkurang, kabarmu mulai bisa dipakai orang tanpa menebak. Kalau ada yang mulai meniru caramu, kamu tidak perlu mengumumkan apa pun.',
          'Dan ketika rapat berikutnya berakhir terlalu mulus, tahan sebentar tanganmu yang sudah menutup laptop. Ucapkan dua kalimat, tunggu lima detik, dan lihat apakah ada yang duduk kembali.') },
    ],
  },
];
