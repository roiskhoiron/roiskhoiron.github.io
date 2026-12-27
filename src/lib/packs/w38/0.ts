import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, halve, fig, row, node, arr } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w38-prolog-lampu-terakhir',
    title: 'Sebelum Lampu Terakhir Dimatikan',
    excerpt: 'Aplikasi yang dulu ramai kini tinggal dipakai sebelas orang. Prolog tentang membiarkan, menghitung, bertanya, dan akhirnya menutup tanpa meninggalkan siapa pun.',
    tags: ['Penutupan', 'Perawatan'],
    lead: 'Kita belajar meluncurkan sesuatu dengan tepuk tangan, dan hampir tidak pernah belajar mengakhirinya. Padahal hampir semua yang kita buat akan sampai di sana suatu hari, entah dengan rencana atau dengan kejutan.',
    sections: [
      { id: 'sebelas', title: 'Angka yang muncul karena salah tekan', body:
        p('Bayangkan tanggal lima, pagi hari. Tagihan server datang seperti biasa, dan kamu membayarnya sambil sarapan. Kali ini jarimu meleset, dan yang terbuka halaman pemakaian. Pengguna aktif tiga puluh hari terakhir: 11.',
          'Aplikasi itu kamu buat empat tahun lalu untuk komunitas sepeda di kotamu. Orang mencatat rute, mengajak gowes hari Minggu, menandai jalan berlubang. Anggotanya pernah dua ribu. Sekarang ajakan paling atas berumur sembilan bulan, dan di bawahnya ada orang yang bertanya apakah acaranya jadi. Tidak ada yang menjawab.',
          'Mereka pindah ke grup pesan, satu per satu, tanpa rapat dan tanpa pamit. Tidak ada alarm yang berbunyi, karena dari sisi mesin semuanya baik-baik saja. Kamu, yang membuatnya, menjadi orang terakhir yang tahu.',
          'Tulisan ini mengikuti aplikasi itu dari pagi tersebut sampai lampunya padam. Ada enam gagasan di sepanjang jalan, dan masing-masing punya tulisan lanjutan yang membahasnya lebih dalam.') +
        story('Peta perjalanan', 'Baca prolog ini sampai selesai, lalu masuk ke bagian yang paling dekat dengan keadaanmu.',
          { at: '1', title: 'Sebelas pengguna', text: 'Ramai berubah sepi tanpa satu pun pemberitahuan.', mood: 'down' },
          { at: '2', title: '“Biarkan saja”', text: 'Kata yang terdengar diam, padahal memberi seseorang pekerjaan.' },
          { at: '3', title: 'Biaya yang sebenarnya', text: 'Hari libur, dan data orang yang sudah pergi.', tag: 'ternyata berat', mood: 'down' },
          { at: '4', title: 'Menyapa yang tersisa', text: 'Kebutuhan mereka lebih kecil daripada aplikasinya.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Pamit dan memindahkan', text: 'Umumkan, bawa keluar, hentikan, tunggu, hapus.' },
          { at: '6', title: 'Selesai dengan baik', text: 'Alatnya berakhir, kegiatannya berjalan terus.', mood: 'up' }) },
      { id: 'biarkan', title: 'Jalan yang paling mudah', body:
        p('Kamu bercerita kepada ketua komunitas. Ia menjawab dengan ramah, “Biarkan saja. Tidak mengganggu, kan? Siapa tahu nanti ramai lagi.” Kamu lega mendengarnya, karena menutup terasa seperti mengaku gagal.',
          'Maka kamu memilih untuk tidak memilih. Bulan depan datang bersama tagihan berikutnya, dan kamu membayarnya lagi. Butuh waktu untuk menyadari apa yang ganjil. Kata biarkan terdengar seperti keadaan diam, sementara tetap ada seseorang yang membayar, memperbarui, dan menjawab kalau ada yang rusak. Seseorang itu kamu.',
          'Membiarkan boleh saja menjadi keputusan. Ia baru lengkap kalau punya tanggal, punya pemegang, dan punya keadaan yang membuat semua orang sepakat berhenti. Tanpa ketiganya, membiarkan hanyalah menghindar dengan suara yang lebih halus.') },
      { id: 'biaya', title: 'Baris yang tidak ada di tagihan', body:
        p('Dorongan untuk berpikir lagi datang dari hal kecil. Toko aplikasi meminta pembaruan. Kamu menyisihkan satu hari Sabtu, dan hari itu habis hanya untuk membuat kodenya bisa dibangun kembali.',
          'Malamnya kamu mendaftar semua pengeluaran untuk sebelas orang. Server, domain, akun toko, beberapa hari libur. Jumlahnya masih terasa wajar, sampai kamu menulis baris terakhir: data dua ribu orang. Nama, nomor telepon, dan rute sepeda. Rute itu sering dimulai dari titik yang sama setiap Minggu pagi, yaitu rumah mereka.') +
        iceberg('Ongkos sebuah aplikasi sepi', 'Yang di atas air datang setiap bulan. Yang di bawah menunggu.', 'Tagihan server yang kecil',
          'Hari libur untuk pembaruan wajib', 'Celah keamanan yang tidak ditambal', 'Lokasi rumah ribuan orang', 'Janji layanan yang tidak dijaga siapa pun') +
        p('Pengguna pergi, sedangkan datanya tinggal. Kalau server itu dibobol suatu malam, kamu harus mengabari dua ribu orang tentang aplikasi yang tidak lagi mereka ingat. Mereka menanggung risiko tanpa mendapat manfaat, dan tidak tahu sedang menanggungnya.',
          'Di titik ini menutup terdengar masuk akal. Tetapi masih ada sebelas orang, dan kamu belum tahu siapa mereka.') },
      { id: 'sapa', title: 'Sebelas pesan', body:
        p('Sebelas orang masih bisa disapa satu per satu. Kamu menulis pendek saja.') +
        chat('Pesan yang membuka semuanya', 'Pertanyaannya tentang kegiatan mereka, tanpa meminta persetujuan.',
          { who: 'Kamu', text: 'Saya pembuat aplikasi ini, dan sedang mempertimbangkan untuk menutupnya. Boleh tahu, Anda masih memakainya untuk apa?', me: true },
          { who: 'Pensiunan', text: 'Kami berlima gowes tiap Minggu. Rutenya disimpan di situ, yang tidak ada tanjakan dan lewat dua toilet umum.' },
          { who: 'Seorang ayah', text: 'Saya cuma suka buka riwayat lama. Ada catatan gowes pertama dengan anak saya.' }) +
        p('Jawaban lain menyusul, dan angka sebelas mulai punya wajah.') +
        halve('Siapa yang akan kehilangan sesuatu', 'Contoh. Setiap langkah menyisakan orang yang kebutuhannya makin jelas.',
          [11, 'Pengguna aktif menurut dasbor'], [10, 'Tanpa HP uji di laci meja'], [7, 'Tanpa yang hanya tersentuh notifikasi'], [5, 'Kelompok yang memakai rute tiap Minggu'], [2, 'Yang menyimpan kenangan']) +
        p('Tidak seorang pun meminta aplikasinya terus hidup. Kelompok pensiunan membutuhkan sebelas rute. Dua orang membutuhkan catatan lama mereka. ' + b('Yang ingin dipertahankan orang sering lebih kecil daripada aplikasinya.') + ' Begitu bentuknya jelas, kamu melihat bahwa semuanya bisa dibawa keluar.') },
      { id: 'pamit', title: 'Dua bulan berpamitan', body:
        p('Kamu menulis rencana satu halaman dan mengirimkannya kepada semua anggota, termasuk yang sudah lama pergi. Isinya tanggal tutup, alasan singkat, dan cara mengambil data. Pendaftaran baru dimatikan hari itu juga.',
          'Lalu kamu membuat tombol unduh. Rute keluar sebagai berkas yang bisa dibuka banyak aplikasi peta, catatan keluar sebagai teks biasa. Untuk para pensiunan, kamu datang langsung, memindahkan sebelas rute itu, dan mencobanya bersama sampai lancar.') +
        fig('Urutan yang menjaga orang', 'Langkah yang bisa dibatalkan diletakkan di depan. Yang tidak bisa dibatalkan ada di ujung.',
          row(node('Umumkan', 'dan ingatkan'), arr(), node('Pindahkan', 'datanya keluar dulu'), arr(), node('Hentikan', 'masih bisa kembali'), arr(), node('Tunggu', 'dua minggu', true), arr(), node('Hapus', 'beserta cadangan'))) +
        p('Semua itu menghabiskan beberapa hari Sabtu untuk sesuatu yang akan hilang. Beberapa puluh orang mengunduh datanya. Satu orang menulis marah karena baru membaca pengumumannya setelah semua terhapus, dan kamu tidak bisa menolongnya. Penutupan yang baik mengurangi kejadian seperti itu. Menghilangkannya sama sekali mungkin mustahil, dan lebih jujur untuk mengakuinya sejak awal.') },
      { id: 'selesai', title: 'Tanggal lima berikutnya', body:
        p('Tidak ada tagihan pagi ini. Yang ada pesan dari salah satu pensiunan, berisi foto lima sepeda di depan warung. Rutenya masih sama.',
          'Dulu kamu mengira merawat berarti menjaga sesuatu tetap hidup. Sekarang ada bagian yang bertambah: tahu kapan selesai, dan memastikan tidak ada yang tertinggal di dalam ketika lampunya dimatikan. Alatnya berakhir. Kegiatannya berjalan terus tanpa kamu, dan itu kabar baik.') },
      { id: 'bekal', title: 'Bekal, dan kapan tidak memakainya', body:
        p('Untuk apa pun yang kamu rawat dan hampir tak terpakai, empat pertanyaan ini cukup untuk memulai:') +
        ol('Siapa yang masih memakainya, dengan nama?', 'Apa yang sebenarnya mereka butuhkan?', 'Data siapa yang masih tersimpan?', 'Berapa biayanya setahun, termasuk hari liburmu?') +
        p('Jawabannya tidak selalu berujung pada penutupan. Kalau pemakainya sedikit tetapi bergantung penuh, dan penggantinya belum ada, rawatlah dengan sadar dan sediakan waktunya. Angka kecil saja belum cukup menjadi alasan untuk mematikan.',
          'Perjalanan panjang ini juga berlebihan untuk purwarupa yang tidak pernah disentuh orang lain. Pastikan tidak ada data orang di dalamnya, lalu hapus.') +
        table(['Kalau kamu sedang...', 'Mulai dari gagasan'],
          ['Curiga buatanmu sudah sepi', '1. Sebelas pengguna'],
          ['Terus menunda keputusan', '2. “Biarkan saja”'],
          ['Merasa merawatnya murah', '3. Biaya yang sebenarnya'],
          ['Tidak tahu siapa yang tersisa', '4. Menyapa yang tersisa'],
          ['Sudah mantap untuk menutup', '5. Pamit dan memindahkan'],
          ['Bimbang antara merawat dan mengakhiri', '6. Selesai dengan baik']) +
        p('Suatu hari halaman terakhir buatanmu mungkin hanya berisi beberapa baris. Kalau orang yang membacanya tahu apa yang terjadi, tahu ke mana harus pergi, dan merasa pernah diterima dengan baik, kamu sudah merawatnya sampai selesai.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w38-38-satu-halaman-sebelum-menutup',
    title: 'Satu Halaman untuk Menutup tanpa Meninggalkan Orang',
    excerpt: 'Ringkasan perjalanan sebuah aplikasi sepi: enam gagasan, kalimat siap pakai, dan daftar periksa dari angka kecil di dasbor sampai halaman pamit terpasang.',
    tags: ['Ringkasan', 'Penutupan'],
    lead: 'Simpan halaman ini bersama catatan proyekmu. Ia berguna ketika sesuatu mulai sepi, dan lebih berguna lagi kalau dibaca sebelum itu terjadi.',
    sections: [
      { id: 'jejak', title: 'Jejaknya dalam satu tarikan napas', body:
        p('Sebuah aplikasi komunitas yang pernah punya dua ribu anggota tinggal dipakai sebelas orang. Sempat dibiarkan, lalu biayanya dihitung, dan yang terberat ternyata data orang yang sudah pergi. Setelah sebelas orang itu disapa, yang mereka butuhkan hanya beberapa rute dan beberapa kenangan. Semuanya dibawa keluar, servernya berhenti, dan dua minggu kemudian datanya dihapus.') +
        vs('Yang berubah di sepanjang jalan', 'Pertanyaan awal', 'Pertanyaan akhir',
          ['Masih murah, kan?', 'Siapa yang menanggung risikonya?'],
          ['Ditutup atau tidak?', 'Apa yang perlu dibawa keluar?'],
          ['Bagaimana mematikannya?', 'Siapa yang belum tahu?'],
          ['Apakah aku gagal?', 'Apakah kegiatannya tetap jalan?']) +
        p('Tidak ada langkah yang membutuhkan keahlian langka. Yang menentukan adalah urutannya, dan kesediaan bertanya sebelum menekan tombol.') },
      { id: 'enam', title: 'Enam gagasan, enam kalimat', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Sepi tanpa kabar', 'Pendaftar hanya bertambah. Lihat pengguna aktif.', '“Bulan ini yang aktif berapa, tanpa akun uji?”'],
          ['Membiarkan', 'Diam pun memberi seseorang pekerjaan.', '“Dibiarkan sampai kapan, dan siapa yang memegang?”'],
          ['Biaya', 'Tagihan adalah bagian termurah.', '“Kita masih menyimpan data berapa orang?”'],
          ['Menyapa', 'Kebutuhannya lebih kecil daripada aplikasinya.', '“Terakhir dibuka, sedang mencari apa?”'],
          ['Berpamitan', 'Hentikan dulu, hapus belakangan.', '“Tutup tanggal sekian, data dihapus tanggal sekian.”'],
          ['Selesai', 'Kegiatannya harus tetap berjalan.', '“Setelah pindah, ada yang masih susah?”']) },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum memutuskan',
          'Angka aktifnya sudah dibersihkan dari akun tim dan HP uji.',
          'Aku bisa menyebut nama atau peran orang yang masih memakainya.',
          'Aku tahu seberapa bergantung mereka, dan apakah ada penggantinya.',
          'Biaya setahun tertulis: uang, waktu, data, dan utang pembaruan.',
          'Kewajiban menyimpan catatan tertentu sudah ditanyakan.') +
        checks('Sebelum menghapus',
          'Pengumuman dan pengingat sudah terkirim lewat jalur yang dibaca orang.',
          'Unduhan data sudah dicoba oleh orang selain pembuatnya.',
          'Server sudah berhenti selama masa jeda yang diumumkan.',
          'Cadangan, server uji, dan berkas ekspor masuk daftar hapus.',
          'Halaman pamit terpasang dan domainnya dipertahankan.') },
      { id: 'posisi', title: 'Kamu sedang berada di mana?', body:
        p('Pikirkan satu hal yang hampir tak terpakai, lalu cari kalimat yang paling cocok.') +
        ul(b('“Aku belum pernah menghitungnya.”') + ' Mulai dari empat angka denyut. Jangan memutuskan apa pun sebelum itu.',
          b('“Aku tahu sepi, tetapi terus kutunda.”') + ' Tulis satu kalimat dengan tanggal, nama, dan ukuran. Pasang di kalender.',
          b('“Aku ingin menutup, tetapi takut ada yang marah.”') + ' Sapa pengguna terakhir. Ketakutan biasanya mengecil setelah punya nama.',
          b('“Mereka bergantung, dan tidak ada pengganti.”') + ' Rawat dengan anggaran. Itu juga keputusan yang baik.',
          b('“Sudah kututup, tetapi masih mengganjal.”') + ' Periksa pintu yang tertinggal: cadangan, akses pihak lain, dan satu orang yang belum kamu kabari.') },
      { id: 'batas', title: 'Menyesuaikan ukurannya', body:
        p('Percobaan pribadi tanpa data orang boleh dihapus tanpa upacara. Alat internal untuk lima orang cukup dengan satu percakapan dan jeda beberapa hari. Layanan yang memegang uang, kesehatan, atau pekerjaan membutuhkan waktu lebih panjang dan nasihat orang yang paham aturannya.',
          'Ukurannya boleh berubah. Urutannya sebaiknya tetap: orang tahu, datanya keluar, layanan berhenti, ada jeda, lalu penghapusan.') },
      { id: 'langkah', title: 'Satu langkah saja', body:
        quote('“Kalau ini harus tutup dua bulan lagi, siapa yang pertama kali harus kukabari?”') +
        p('Jawab pertanyaan itu untuk satu buatanmu hari ini. Kalau namanya langsung muncul, sapa orangnya dan tanyakan kabar pemakaiannya. Kalau tidak ada nama yang muncul, mencari tahu siapa yang masih di dalam adalah pekerjaan pertamamu.',
          'Kamu tidak harus menutup apa pun. Barangkali setelah bertanya kamu justru menemukan alasan untuk merawatnya dengan lebih sungguh-sungguh. Dua-duanya hasil yang baik, sebab kali ini kamu yang memilih, dengan mengenal orang yang akan merasakannya.') },
    ],
  },
];
