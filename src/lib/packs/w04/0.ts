import { p, ul, ol, b, table, fig, node, arr, row, story, vs, checks, chat, screens, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w04-prolog-kapan-fitur-disebut-selesai',
    title: 'Kapan Fitur Disebut Selesai?',
    excerpt: 'Satu tombol perpustakaan dinyatakan selesai tiga kali dan kembali tiga kali. Prolog tentang arti sebuah kata yang dipakai semua orang tanpa pernah diperiksa.',
    tags: ['Definisi selesai', 'Kerja tim'],
    lead: 'Ada rasa lega yang khas ketika sebuah tiket digeser ke kolom terakhir. Lalu besok paginya tiket itu sudah berada di tempat semula, dengan satu komentar baru di bawahnya.',
    sections: [
      { id: 'senin', title: 'Senin yang menyenangkan', body:
        p('Bayangkan kamu mengerjakan aplikasi perpustakaan kampus. Tugasmu satu tombol: Perpanjang. Mahasiswa cukup menekannya dari HP, dan tanggal kembali bukunya mundur tujuh hari. Tidak perlu lagi datang ke meja petugas.',
          'Senin pagi kodenya digabung. Kamu mencoba sekali lagi, melihat tanggalnya berubah di basis data, lalu memindahkan tiketnya ke kolom Selesai. Kamu menulis dua kata di bawahnya: “Sudah selesai.”',
          'Pada akhir pekan, dua kata yang sama sudah tertulis tiga kali. Tulisan ini mengikuti tombol itu, dari kabar pertama yang terlalu cepat sampai sebuah kesepakatan yang bisa dipegang. Di sepanjang jalan ada enam gagasan, dan masing-masing dibahas lebih dalam di artikel lanjutannya.') +
        story('Peta perjalanan', 'Satu tombol, satu kata, enam tahap memahami artinya.',
          { at: '1', title: 'Tiket yang pulang', text: 'Selesai tiga kali, kembali tiga kali.', mood: 'down' },
          { at: '2', title: '“Di laptopku jalan”', text: 'Kalimat jujur dari dunia yang terlalu rapi.', mood: 'down' },
          { at: '3', title: 'Selesai menurut siapa?', text: 'Lima orang memakai kata yang sama untuk lima hal.', tag: 'titik balik' },
          { at: '4', title: 'Duduk dan menonton', text: 'Tangkapan layar dan secarik kertas mulai bercerita.' },
          { at: '5', title: 'Menyepakati artinya', text: 'Tujuh belas butir dipangkas menjadi lima.', mood: 'up' },
          { at: '6', title: 'Lima baris di tiket', text: 'Pertanyaan ya atau tidak untuk dipakai sehari-hari.', mood: 'up' }) },
      { id: 'pulang', title: 'Tiga kabar dalam satu pekan', body:
        p('Selasa, laporan pertama datang. Tanggal di server sudah berubah, tetapi layar masih menampilkan tanggal lama sampai aplikasinya dibuka ulang. Kamu memperbaikinya dalam satu jam. Selesai.',
          'Rabu, seorang mahasiswa memperpanjang buku yang sudah dipesan orang lain. Si pemesan datang dan pulang dengan tangan kosong. Kamu menambah satu pemeriksaan. Selesai.',
          'Jumat, giliran petugas sirkulasi yang menulis. Di layarnya tidak kelihatan buku mana yang diperpanjang lewat aplikasi, dan ia baru saja menagih mahasiswa yang ternyata tidak terlambat.',
          'Mudah sekali menyebut ini ceroboh. Namun coba baca lagi ketiganya. Alasannya berbeda-beda, dan tidak satu pun tertulis sebagai syarat di tiket awal. Setiap laporan sedang memberi tahu satu hal yang lupa dibicarakan di depan. Tiga kali kamu menulis “selesai”, tiga kali pula kamu benar-benar yakin.') },
      { id: 'laptop', title: 'Dunia di laptopmu terlalu rapi', body:
        p('Reaksi pertama hampir semua orang sama: “Aneh, di laptopku jalan.” Dan memang jalan. Di sana ada satu mahasiswa contoh yang meminjam satu buku, belum terlambat, dan tidak bersaing dengan siapa pun.',
          'Laporan-laporan itu terasa seperti kasus aneh sampai kamu menjajarkannya. Buku populer memang sering dipesan. Petugas memang bekerja dari layar petugas. Orang memang tidak menutup aplikasi setiap kali menekan tombol.') +
        vs('Dua perpustakaan', 'Di laptopmu', 'Di kampus',
          ['Satu mahasiswa', 'Banyak orang menginginkan buku yang sama'],
          ['Satu buku, belum terlambat', 'Ada yang terlambat, ada yang dipesan'],
          ['Pembuatnya tahu tombolnya', 'Orang menekan sambil berjalan'],
          ['Tidak ada petugas', 'Petugas bekerja dari layar lain']) +
        p('Yang aneh justru laptopnya. Kalimat tadi jujur, hanya saja ia menjawab pertanyaan yang tidak diajukan siapa pun. Tidak ada yang meminjam buku dari laptopmu.') },
      { id: 'siapa', title: 'Satu kata, lima garis akhir', body:
        p('Maka kamu berkeliling membawa satu pertanyaan: kapan fitur perpanjangan ini disebut selesai?') +
        table(['Yang ditanya', 'Jawabannya'],
          ['Kamu sendiri', 'Kode sudah digabung dan tidak ada error'],
          ['Penguji', 'Kasus gagal sudah dicoba juga'],
          ['Petugas sirkulasi', 'Perpanjangannya tampak di layarku'],
          ['Kepala perpustakaan', 'Antrean di meja depan berkurang'],
          ['Mahasiswa di lorong', '“Kalau aku yakin nggak bakal kena denda.”']) +
        p('Selama ini kelimanya memakai kata yang sama di rapat, dan semua mengangguk. Ketika kamu berkata selesai, kepala perpustakaan mendengar “boleh diumumkan”. Petugas mendengar “sudah ada di layarku”. Tidak ada yang berbohong, dan semua orang bisa kecewa.',
          'Kolom terakhir di papan tugas hanya memuat satu kata tanpa keterangan. Setiap orang mengisi artinya sendiri. Sambil menunggu kesepakatan, tambahan beberapa kata sudah menolong: “Selesai dikodekan, belum tampak di layar petugas.”') },
      { id: 'menonton', title: 'Tidak ada error, tetap tidak percaya', body:
        p('Berikutnya kamu duduk satu jam di belakang meja sirkulasi, dan berjanji tidak memberi petunjuk. Seorang mahasiswa menekan Perpanjang. Berhasil. Ia lalu kembali ke daftar, membaca tanggalnya, dan mengambil tangkapan layar.') +
        chat('Di depan meja sirkulasi', 'Fiturnya bekerja. Rasa percayanya belum ada.',
          { who: 'Kamu', text: 'Kenapa difoto?', me: true },
          { who: 'Mahasiswa', text: 'Buat jaga-jaga, Kak. Kalau nanti ditagih.' }) +
        p('Di sebelahmu, petugas menyalin nama ke secarik kertas: daftar orang yang mengaku sudah memperpanjang. Tangkapan layar dan kertas itu tidak ada di log mana pun. Keduanya adalah pekerjaan yang ditinggalkan fiturmu untuk orang lain.',
          'Kamu tidak akan menemukan hal seperti ini dengan menguji lebih rajin di mejamu sendiri. Kamu perlu melihat orang bekerja, dan membaca kertas di samping layarnya.') +
        screens('Kalimat yang menghapus tangkapan layar', 'Perubahan kecil di kode, terasa besar bagi orang yang takut ditagih.',
          { name: 'Sebelum', state: 'empty', text: 'Layar diam saja' },
          { name: 'Sesudah', state: 'ok', text: 'Berhasil. Tanggal kembali yang baru: 12 Februari.' }) },
      { id: 'sepakat', title: 'Tiga puluh menit dan sebuah penghapus', body:
        p('Lalu kamu mengajak penguji, petugas, dan kepala perpustakaan duduk bersama. Pertanyaannya: apa yang harus benar sebelum sebuah tiket boleh masuk kolom Selesai? Papan terisi tujuh belas butir. Kalau semuanya dipakai, tidak akan ada yang selesai, jadi kalian mencoret sampai tersisa lima.',
          'Ada harganya. Fitur berikutnya, yang dulu akan disebut selesai hari Rabu, baru masuk kolom itu hari Jumat. Kepala perpustakaan bertanya kenapa tim melambat, dan kamu memperlihatkan riwayat tombol Perpanjang: selesai Senin, dikerjakan lagi Selasa, Rabu, dan Jumat. Sebagian besar waktu itu dulu juga ada, hanya tersembunyi di belakang kata selesai.',
          'Hasilnya tidak sempurna. Dua minggu kemudian masih ada satu tiket yang kembali, dengan sebab yang belum terpikir oleh siapa pun. Bedanya, kali ini tiket itu membawa pelajaran yang benar-benar baru.') },
      { id: 'lima', title: 'Lima baris untuk dibawa pulang', body:
        ol('Sudah dicoba di perangkat selain milik pembuatnya?',
          'Sudah dicoba saat gagal: ditolak, terlambat, atau tanpa internet?',
          'Pengguna melihat kepastian di layar setelah menekan tombol?',
          'Orang lain yang terdampak sudah melihatnya?',
          'Sudah dicoba oleh satu orang yang tidak ikut membuatnya?') +
        p(`Jawabannya ya, tidak, atau tidak berlaku. Baris kelima paling sering menemukan masalah, dan paling sering ingin dilewati. Untuk salah ketik, percobaan singkat, atau layanan yang sedang mati, daftarnya menyesuaikan. ${b('Yang penting, pilihan itu ditulis dengan sadar.')}`) +
        table(['Kalau kamu sering...', 'Mulai dari gagasan'],
          ['Membuka lagi tiket yang sama', '1. Tiket yang pulang'],
          ['Tidak bisa mengulang laporan orang', '2. “Di laptopku jalan”'],
          ['Kaget karena fitur sudah diumumkan', '3. Selesai menurut siapa?'],
          ['Ditanya “sudah masuk belum?”', '4. Duduk dan menonton'],
          ['Punya aturan yang tidak dipakai', '5. Menyepakati artinya'],
          ['Butuh sesuatu untuk disalin hari ini', '6. Lima baris di tiket']) +
        p('Kata selesai akan tetap kamu ucapkan ribuan kali. Pilih satu gagasan di atas yang paling dekat dengan tiket terakhirmu, dan mulai dari sana. Barangkali nanti, ketika kamu menggeser tiket ke kolom terakhir, ia betah tinggal di situ.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w04-38-satu-halaman-sebelum-menulis-selesai',
    title: 'Satu Halaman Sebelum Menulis “Sudah Selesai”',
    excerpt: 'Ringkasan enam gagasan tentang arti selesai, kalimat pengganti yang lebih jujur, dan daftar periksa dari tiket dibuka sampai kabarnya diumumkan.',
    tags: ['Ringkasan', 'Definisi selesai'],
    lead: 'Buka halaman ini tepat sebelum kamu menggeser tiket. Membacanya lebih cepat daripada menerima tiket yang sama untuk kedua kalinya.',
    sections: [
      { id: 'jejak', title: 'Yang terjadi pada satu tombol', body:
        p('Tombol Perpanjang di aplikasi perpustakaan bekerja sejak hari pertama. Ia tetap kembali tiga kali, sebab ada layar yang tidak diperbarui, buku yang sudah dipesan orang lain, dan petugas yang tidak mendapat kabar.') +
        iceberg('Satu kata, banyak syarat', 'Setiap laporan mengangkat satu syarat ke permukaan. Kesepakatan mengangkatnya sebelum rilis.', '“Sudah selesai”',
          'Layar langsung menampilkan tanggal baru', 'Buku yang dipesan tidak bisa diperpanjang', 'Petugas melihat perpanjangannya', 'Mahasiswa yakin tidak akan ditagih') +
        p('Perbaikan terakhirnya kecil: satu kalimat pasti untuk mahasiswa dan satu tanda di layar petugas. Yang sulit adalah menemukannya, karena kedua orang itu tidak pernah melapor bahwa ada yang kurang.') },
      { id: 'enam', title: 'Enam gagasan, enam kalimat pengganti', body:
        table(['Gagasan', 'Yang perlu diingat', 'Coba katakan'],
          ['Tiket yang pulang', 'Alasan kembalinya adalah syarat yang terlupa.', '“Syarat apa yang baru kita tahu?”'],
          ['Dunia yang rapi', 'Tidak muncul di tempatmu berarti keadaannya belum sama.', '“Apa yang kamu lakukan tepat sebelum itu?”'],
          ['Menurut siapa', 'Satu kata didengar dengan banyak arti.', '“Selesai dikodekan, belum diuji di HP lama.”'],
          ['Menonton', 'Kertas di samping layar adalah laporan yang jujur.', '“Bagian mana yang membuatmu ragu?”'],
          ['Menyepakati', 'Sedikit butir yang dibaca lebih menjaga.', '“Bagaimana cara memeriksanya sore ini?”'],
          ['Lima baris', '“Tidak” dan “tidak berlaku” boleh ditulis.', '“Baris kelima belum. Senin pagi kucoba.”']) },
      { id: 'periksa', title: 'Daftar periksa', body:
        p('Bagian pertama dibaca saat tiket dibuka, ketika mengubah rancangan masih murah. Bagian kedua dibaca saat kamu ingin menutupnya.') +
        checks('Sebelum menulis kode',
          'Aku tahu siapa yang menekan tombolnya dan siapa yang menerima akibatnya.',
          'Syarat selesainya tertulis dan bisa dijawab ya atau tidak.',
          'Data ujiku berisi keadaan yang tidak rapi.') +
        checks('Sebelum menggeser tiket',
          'Dicoba di perangkat selain milikku.',
          'Dicoba saat gagal.',
          'Layar mengatakan dengan jelas apa yang baru saja terjadi.',
          'Orang lain yang terdampak sudah melihatnya.',
          'Dicoba oleh satu orang yang tidak ikut membuatnya.',
          'Kabarku menyebut apa yang belum ada.') +
        p('Untuk perubahan satu kata di halaman, tulis “tidak berlaku” dan lanjutkan harimu. Kalau layanan sedang mati, pulihkan lebih dulu dan lengkapi daftarnya setelah keadaan tenang.') },
      { id: 'ukur', title: 'Membaca keadaanmu sekarang', body:
        p('Ingat tiket terakhir yang kamu sebut selesai. Mana yang paling mirip?') +
        ul(`${b('Tiketnya kembali dengan alasan yang mengejutkan.')} Ubah alasan itu menjadi satu syarat, lalu pakai di tiket berikutnya.`,
          `${b('Tiketnya tidak kembali, dan kamu tidak tahu apakah fiturnya dipakai.')} Sepi tidak selalu berarti baik. Tanyakan kepada satu pemakai, atau lihat ia mencobanya.`,
          `${b('Timmu punya daftar dan semua orang mencentang cepat.')} Coret beberapa butir sampai yang tersisa benar-benar dibaca.`,
          `${b('Kamu tidak pernah merasa selesai.')} Kamu juga butuh kesepakatan. Ketika lima baris terjawab, berhenti di sana dan catat ide lainnya sebagai pekerjaan baru.`) +
        p('Boleh jadi kamu mengenali dua sekaligus. Pilih yang paling sering menyita waktumu.') },
      { id: 'langkah', title: 'Satu langkah untuk hari ini', body:
        p('Buka satu tiket yang pernah kembali. Baca riwayatnya sampai habis, lalu tulis satu pertanyaan yang seandainya sudah ada waktu itu akan menangkap masalahnya lebih awal. Tempelkan pertanyaan itu di tiket yang sedang kamu kerjakan.') +
        fig('Dari tiket lama ke baris pertama', 'Bisa dikerjakan sendirian, sebelum mengajak siapa pun rapat.',
          row(node('Tiket lama', 'pernah kembali'), arr(), node('Sebabnya', 'satu kalimat'), arr(), node('Pertanyaan', 'ya atau tidak', true), arr(), node('Tiket baru', 'ditempel di atas'))) +
        p('Kalau barisnya berguna, ajak satu rekan menambahkan miliknya. Definisi selesai yang bertahan sering tumbuh seperti itu, satu kejadian demi satu kejadian.',
          'Nanti tetap akan ada tiket yang pulang. Sambut saja, tanyakan apa yang ia bawa, lalu perbarui daftarmu. Lama-lama kunjungannya makin jarang, dan saat kamu berkata selesai, orang di sekitarmu mulai benar-benar tenang.') },
    ],
  },
];
