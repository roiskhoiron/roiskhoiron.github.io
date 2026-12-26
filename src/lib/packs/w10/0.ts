import { p, ul, ol, b, quote, table, fig, node, arr, row, loop, story, vs, checks, chat, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w10-prolog-ditolak-app-store',
    title: 'Ditolak App Store, Tepat di Pagi Hari Rilis',
    excerpt: 'Brosur sudah beredar, lalu peninjau berkata belum. Prolog tentang membaca penolakan, melihat lewat mata orang asing, dan menjanjikan tanggal yang jujur.',
    tags: ['Rilis', 'Komunikasi'],
    lead: 'Air di kompor belum mendidih ketika email itu terbuka. Kamu tersenyum duluan, karena hari ini memang harinya. Baris pertamanya berkata bahwa versi yang kamu kirim belum bisa diterima.',
    sections: [
      { id: 'pagi', title: 'Pukul enam lewat sepuluh', body:
        p('Aplikasinya sederhana: catatan belanja yang bisa dipakai berdua. Satu orang menulis “telur”, orang lain yang sedang di pasar melihatnya muncul. Kamu mengerjakannya berbulan-bulan. Brosurnya sudah dibagikan sejak kemarin, dan pengumuman dijadwalkan pukul sembilan.',
          'Kamu membaca sisa email sambil meloncat. Ada yang tidak ditemukan. Ada izin yang dipertanyakan. Lalu ponselmu bergetar.') +
        chat('Kurang dari tiga jam lagi', 'Pertanyaan yang wajar, datang di menit yang paling buruk.',
          { who: 'Rekan promosi', text: 'Udah bisa diunduh? Aku mau siapin posternya.' },
          { who: 'Kamu', text: '...', me: true }) +
        p('Pagi itu ada dua masalah yang datang dalam satu amplop. Aplikasinya punya sesuatu yang harus diperiksa. Dan sejumlah orang sudah mengatur harinya berdasarkan tanggal yang ternyata tidak kamu pegang sendiri.',
          'Masalah kedua lebih mendesak. Orang yang membawa brosur akan mencari aplikasi yang belum ada. Mereka lebih butuh kabar daripada kamu butuh jawaban, jadi kabar singkat dikirim dulu, pengumuman dihentikan, dan email itu disimpan untuk dibaca ulang.') +
        story('Peta perjalanan', 'Enam gagasan dari satu penolakan. Tiap gagasan punya artikel lanjutan.',
          { at: '1', title: 'Pagi yang batal', text: 'Selamatkan orang yang bergantung pada tanggalmu.', mood: 'down' },
          { at: '2', title: '“Peninjaunya salah”', text: 'Balasan yang terasa adil, dan kata “jelas”.', mood: 'down' },
          { at: '3', title: 'Aturan yang dilewati', text: 'Halaman resmi yang baru dibuka setelah melanggar.' },
          { at: '4', title: 'Membaca pelan', text: 'Ponsel pinjaman memperlihatkan layar yang asli.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Menjawab dengan bukti', text: 'Langkah, akun berisi, dan rekaman.', mood: 'up' },
          { at: '6', title: 'Kolom baru di papan', text: 'Waktu milik orang lain masuk ke jadwal.', mood: 'up' }) },
      { id: 'jelas', title: 'Balasan yang untung masih berupa draf', body:
        p('Begitu kabar terkirim, kesalnya datang. Menurut email, peninjau tidak menemukan daftar belanja bersama. Padahal fiturnya jelas ada, kamu memakainya setiap hari. Peninjau juga bertanya untuk apa mikrofon. Padahal sudah jelas, untuk mencatat belanjaan lewat suara.',
          'Dua kali kata “jelas” muncul, dan kamu tidak menyadarinya. Draf balasanmu dua paragraf. Yang pertama menyebut betapa mudahnya menemukan menu itu. Yang kedua bertanya apakah aplikasinya benar-benar sudah dicoba. Dibaca ulang, setiap kalimatnya terasa adil.',
          'Sebelum menekan kirim, bayangkan pembacanya. Ia membuka aplikasimu untuk pertama kali. Ia tidak pernah melihat brosurnya, tidak tahu siapa yang biasa berbagi daftar denganmu, dan hanya punya apa yang tampak di layar. “Jelas” adalah pengalaman orang yang sudah melihat layar itu ratusan kali.',
          'Ada godaan lain yang lebih malas: kirim saja lagi, siapa tahu bertemu peninjau yang berbeda. Kalaupun berhasil, masalahnya ikut terbit. Pengguna baru akan mengalaminya juga, dan mereka tidak mengirim email. Mereka menghapus aplikasinya.',
          'Kalau memang perlu melampiaskan kesal, tulis versi paling tajamnya di catatan pribadi. Coret semua kalimat tentang orangnya, lalu lihat sisanya. Biasanya tinggal satu atau dua fakta, dan fakta itulah yang layak diperiksa sebelum kamu membalas apa pun.') },
      { id: 'aturan', title: 'Halaman yang belum pernah dibuka', body:
        p('Email itu menyertakan tautan ke pedoman resmi. Kamu mengekliknya, dan warna tautannya menunjukkan bahwa ini kunjungan pertama. Berbulan-bulan membuat aplikasi untuk sebuah toko, dan aturannya baru dibuka setelah dilanggar.',
          'Pengetahuanmu selama ini datang dari obrolan. Kata teman, peninjauan hanya formalitas. Kata forum, kirim ulang saja. Kabar seperti itu berguna sebagai petunjuk arah, dan lemah sebagai dasar keputusan. Aplikasinya berbeda, waktunya berbeda, dan pedoman bisa berubah.',
          'Kamu juga tidak perlu menghafal semuanya. Cari bagian yang menyangkut fiturmu saja: masuk akun, pembayaran, izin, konten dari pengguna. Bahasanya ternyata cukup biasa. Yang menyengat adalah menyadari bahwa satu jam membaca di awal bisa mencegah pagi seperti ini, sementara memilih warna ikon mendapat jatah dua hari.') },
      { id: 'ponsel', title: 'Titik balik di ponsel orang lain', body:
        p('Sekarang baca emailnya dengan pulpen. Tandai mana yang kejadian, mana yang permintaan, mana yang rujukan aturan. Setelah dipisahkan, email yang tadi terasa menyerang tinggal berisi dua kejadian: daftar bersama tidak ditemukan, dan alasan mikrofon tidak dipahami.',
          'Pinjam ponsel yang belum pernah memasang aplikasimu. Daftar dengan akun baru. Cari menu Daftar Bersama.',
          'Tidak ada. Kamu menggulir, membuka pengaturan, kembali lagi. Lalu ingatan itu datang. Dulu, supaya layar tidak ramai, menu tersebut disembunyikan sampai seseorang menerima undangan pertamanya. Di ponselmu ia selalu tampak karena undangan itu sudah lama kamu terima.') +
        iceberg('Ponselmu terlalu kenal aplikasimu', 'Pengguna baru datang tanpa satu pun dari bagian bawah.', 'Menu Daftar Bersama di layar pertama',
          'Undangan sudah diterima', 'Semua izin sudah diberikan', 'Daftarnya sudah penuh isi', 'Kamu hafal letak setiap tombol') +
        p('Mikrofonnya sama saja. Kotak izin muncul begitu aplikasi dibuka, dengan tulisan “Aplikasi membutuhkan mikrofon”. Untuk apa? Tidak disebut. Tombol suaranya bahkan belum kelihatan.',
          'Peninjau tidak salah paham. Ia melaporkan dengan tepat apa yang dilihat setiap orang yang baru datang. Draf dua paragraf tadi boleh dihapus.') },
      { id: 'bukti', title: 'Jawaban yang bisa dicoba', body:
        p('Perbaikannya selesai sore itu. Menu selalu tampak, dan mengajak mengundang seseorang kalau masih kosong. Izin mikrofon baru diminta saat tombol suara ditekan, dengan keterangan untuk apa. Tinggal menulis jawaban, dan kali ini kamu sudah tahu persis apa yang dilihat pembacanya.') +
        vs('Dua balasan untuk temuan yang sama', 'Membela', 'Memperlihatkan',
          ['Fiturnya jelas ada', 'Langkah bernomor dari layar pertama'],
          ['Silakan dicoba lagi', 'Dua akun yang sudah saling terhubung'],
          ['Di ponsel kami normal', 'Rekaman dari ponsel yang bersih']) +
        p('Perhatikan bahwa akun ujinya sepasang dan sudah berisi. Fitur berdua tidak bisa diperiksa oleh satu orang di dalam akun kosong. Orang yang memeriksa pekerjaanmu akan lebih cepat dan lebih tepat kalau tidak perlu menebak.',
          'Setelah itu kamu menunggu, dan ada harga yang harus dibayar selama menunggu. Di pasar, rekanmu menempelkan kertas kecil bertuliskan “Segera” di atas tanggal pada setiap brosur. Ia tidak banyak bicara hari itu. Harga lain datang belakangan: akun uji perlu dirawat, karena setiap perubahan cara masuk bisa membuatnya mati diam-diam.') },
      { id: 'kolom', title: 'Tempat baru di papan rencana', body:
        p('Versi baru itu akhirnya diterima. Sebelum mengerjakan hal berikutnya, tarik satu garis di papan rencanamu, di antara Selesai dan Rilis. Namai kolomnya Ditinjau.') +
        fig('Urutan yang dibalik', 'Kotak yang disorot tidak kamu kendalikan, jadi pengumuman dipindah ke belakangnya.',
          row(node('Coba di ponsel asing', 'Akun baru, izin ditolak'), arr(), node('Kirim', 'Tanggalnya milikmu'), arr(), node('Ditinjau', 'Tanggalnya milik mereka', true), arr(), node('Umumkan', 'Setelah diterima')),
          loop('Ada temuan: perbaiki, lalu kirim lagi')) +
        p('Ketika ada yang bertanya “berapa hari?”, kamu tidak perlu mengarang angka. Sebutkan kapan kamu mengirim, siapa yang memutuskan, dan apa rencananya kalau sampai tanggal tertentu belum ada kabar. Pengalaman “dulu sehari lolos” boleh disimpan sebagai cerita, jangan dijadikan jadwal.',
          `Kalau harus diringkas untuk orang yang mencetak brosur, kalimatnya begini: ${b('cetak setelah diterima.')}`) },
      { id: 'mulai', title: 'Mulai dari mana', body:
        p('Kamu tidak harus membaca semuanya berurutan. Pilih yang paling dekat dengan harimu.') +
        table(['Kalau sekarang kamu...', 'Mulai dari gagasan'],
          ['Baru saja ditolak dan orang menunggu', '1. Pagi yang batal'],
          ['Sedang mengetik balasan yang tajam', '2. “Peninjaunya salah”'],
          ['Baru mulai merancang fitur', '3. Aturan yang dilewati'],
          ['Yakin fiturnya ada, tetapi dilaporkan hilang', '4. Membaca pelan'],
          ['Sudah memperbaiki dan bingung menulis jawaban', '5. Menjawab dengan bukti'],
          ['Diminta menyebut tanggal rilis', '6. Kolom baru di papan']) +
        p('Tidak semua proyek butuh kewaspadaan ini. Situs yang kamu pasang sendiri tidak menunggu siapa pun, dan aplikasi tanpa tenggat bisa ditolak tanpa merugikan orang lain. Tetap saja, satu kebiasaan layak dibawa ke proyek mana pun: sesekali lihat buatanmu dari ponsel yang belum mengenalnya.',
          'Penolakan pertama itu mungkin merusak pagimu, dan tehnya tidak jadi dibuat. Tetapi di antara semua orang yang akan bingung di layar yang sama, peninjau itu satu dari sedikit yang mau repot memberitahumu.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w10-38-satu-halaman-sebelum-kirim-ke-toko',
    title: 'Satu Halaman Sebelum dan Sesudah Kirim ke Toko',
    excerpt: 'Ringkasan enam gagasan tentang penolakan toko aplikasi: apa yang diperiksa sebelum mengirim, apa yang dilakukan saat ditolak, dan kapan mengumumkan.',
    tags: ['Ringkasan', 'Rilis'],
    lead: 'Halaman ini dibuat untuk dua momen: sore sebelum kamu menekan tombol kirim, dan pagi ketika jawabannya tidak seperti yang diharapkan. Baca bagian yang sesuai dengan harimu.',
    sections: [
      { id: 'jejak', title: 'Yang terjadi, dalam satu tarikan napas', body:
        p('Sebuah aplikasi catatan belanja ditolak pada hari pengumumannya. Pembuatnya merasa peninjau keliru, karena di ponselnya sendiri semua fitur ada. Di ponsel pinjaman, menu yang dipersoalkan ternyata tersembunyi sampai seseorang menerima undangan pertama, dan izin mikrofon muncul tanpa alasan.',
          'Keadaannya berubah oleh satu ponsel yang belum mengenal aplikasi itu, tanpa perdebatan apa pun. Setelah melihat layar yang sama dengan peninjau, perbaikannya selesai dalam hitungan jam, dan jawabannya bisa ditulis tanpa satu pun kalimat pembelaan.',
          'Bagian yang tidak bisa diperbaiki dalam hitungan jam adalah tanggal di brosur. Kesalahan itu dibuat jauh sebelum email datang, saat “selesai” dan “bisa diunduh” dianggap satu peristiwa.') },
      { id: 'enam', title: 'Enam gagasan dan kalimat siap pakai', body:
        table(['Gagasan', 'Yang diingat', 'Kalimat siap pakai'],
          ['Pagi yang batal', 'Kabari orang sebelum membuka kode.', '“Hari ini belum bisa. Kabar berikutnya pukul dua.”'],
          ['Peninjaunya salah?', 'Kata “jelas” adalah tanda untuk memeriksa.', '“Aku coba dulu dengan akun baru.”'],
          ['Aturan resmi', 'Kabar teman hanya petunjuk arah.', '“Bagian pedomannya sudah kutautkan di tiket.”'],
          ['Membaca pelan', 'Pisahkan kejadian, permintaan, aturan.', '“Ia mendaftar, mencari menu, dan tidak menemukannya.”'],
          ['Menjawab dengan bukti', 'Langkah, akun berisi, rekaman.', '“Masuk ke akun ini, ketuk Bersama. Yang tampak: dua daftar.”'],
          ['Kolom Ditinjau', 'Umumkan setelah diterima.', '“Kami kirim Rabu. Keputusannya di toko.”']) },
      { id: 'sebelum', title: 'Sore sebelum mengirim', body:
        checks('Siap dikirim kalau',
          'Aplikasi sudah dicoba di ponsel yang belum mengenalnya, dengan akun baru.',
          'Semua izin pernah ditolak sekali, dan alasannya tertulis di layar.',
          'Setiap fitur yang disebut halaman toko ketemu tanpa bantuan.',
          'Bagian pedoman yang menyangkut fitur ini dibaca dari halaman resminya.',
          'Akun uji berisi data, tidak meminta kode ke nomor pribadi, dan berpasangan bila perlu.',
          'Belum ada tanggal terbit yang diumumkan ke luar tim.',
          'Ada tanggal putusan dan cara cadangan kalau kabar belum datang.') +
        p('Kalau butir terakhir kosong karena memang tidak ada yang menunggu, tidak apa-apa. Lewati saja dan kirim dengan tenang.') },
      { id: 'saat', title: 'Pagi ketika ditolak', body:
        ol(`${b('Kabari')} orang yang bergantung pada tanggalnya, lalu hentikan pengumuman yang terjadwal.`,
          `${b('Simpan')} emailnya. Kalau perlu melampiaskan kesal, tulis di catatan pribadi.`,
          `${b('Tandai')} kejadian, permintaan, dan aturan di setiap kalimat.`,
          `${b('Ulangi')} setiap kejadian di ponsel bersih, sambil merekam.`,
          `${b('Putuskan')} per temuan: perbaiki aplikasinya, atau jelaskan jalannya.`,
          `${b('Jawab')} dengan langkah, akun, dan rekaman. Coba sendiri dulu sebelum dikirim.`) +
        p('Dua langkah pertama tidak menyentuh aplikasi sama sekali, dan justru paling sering dilewati. Kalau hanya sempat melakukan dua hal pagi itu, lakukan yang dua itu.') +
        quote('Orang pertama yang tidak mengerti aplikasimu sedang memberimu kabar yang berharga.') },
      { id: 'tunggu', title: 'Selama menunggu dan setelah diterima', body:
        p('Selama kiriman diperiksa, jangan mengganti versi hanya demi tambahan kecil. Masuklah ke akun uji sekali sehari untuk memastikan isinya masih utuh. Kabari orang yang menunggu pada jam yang sama, termasuk ketika belum ada perkembangan.',
          'Setelah diterima, periksa dulu bahwa aplikasinya benar-benar bisa diunduh dari ponsel lain. Baru setelah itu cetak, tempel, dan umumkan. Catat tanggal kirim, tanggal keputusan, dan pertanyaan yang muncul. Catatan tiga baris ini akan menolongmu menjawab dengan tenang ketika kiriman berikutnya ditanyakan.',
          'Terakhir, simpan jawaban yang kamu kirim beserta akun ujinya di tempat yang bisa dibuka tim. Rilis berikutnya mungkin dikerjakan saat kamu sedang libur.') },
      { id: 'tanya', title: 'Tiga pertanyaan untuk dibawa', body:
        p('Jawab untuk aplikasi yang sedang kamu kerjakan sekarang, walaupun belum pernah ditolak siapa pun.') +
        ul(`${b('Kapan terakhir kali kamu mendaftar sebagai orang baru?')} Kalau sudah lupa, layar pertama aplikasimu mungkin sudah berubah tanpa kamu lihat.`,
          `${b('Fitur mana yang selalu kamu bela dengan kata “jelas”?')} Mulailah pemeriksaan dari sana.`,
          `${b('Siapa yang sudah memegang tanggal darimu?')} Pastikan ia tahu apakah itu tanggal mengirim atau tanggal terbit.`) +
        p('Pertanyaan pertama paling cepat ditindaklanjuti. Pinjam satu ponsel hari ini, daftar dari awal, dan cari satu fitur andalanmu. Lima menit di layar yang asing itu bisa menggantikan satu pagi yang berantakan.',
          'Aturan toko akan berubah, begitu pula aplikasimu. Simpan halaman ini sebagai pengingat cara memeriksanya, dan ambil isi aturannya selalu dari sumber resmi. Setelah itu, kirim. Lalu buat tehnya, dan kali ini minum sampai habis.') },
    ],
  },
];
