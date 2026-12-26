import { p, ul, b, quote, table, story, vs, checks, chat, stack, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w08-prolog-masih-jalan',
    title: '“Masih Jalan,” Katamu di Rapat Pagi',
    excerpt: 'Jawabanmu benar, dan semua orang pulang dengan kesan yang salah. Prolog tentang mengabarkan keterlambatan selagi orang lain masih punya pilihan.',
    tags: ['Komunikasi', 'Estimasi'],
    lead: 'Terlambat adalah bagian biasa dari pekerjaan yang belum pernah dicoba. Yang membuatnya mahal adalah hari-hari ketika hanya kamu yang tahu.',
    sections: [
      { id: 'rapat', title: 'Sembilan menit, dua kata', body:
        p('Bayangkan rapat pagi yang selalu dilakukan sambil berdiri supaya cepat selesai. Kamu mengerjakan aplikasi katering kantor. Fiturmu memungkinkan satu perusahaan memesan makan siang untuk beberapa gedung sekaligus, dan dijanjikan selesai hari Jumat.',
          'Sekarang Rabu. Sejak kemarin sore kamu tahu pekerjaannya jauh lebih besar dari dugaan. Seluruh aplikasi menganggap satu perusahaan hanya punya satu alamat, dari layar pesanan, label kotak makan, sampai rute kurir.') +
        chat('Giliranmu', 'Tidak ada yang berbohong di percakapan ini.',
          { who: 'Manajer', text: 'Fitur alamat ganda, gimana?' },
          { who: 'Kamu', text: 'Masih jalan.', me: true },
          { who: 'Manajer', text: 'Oke. Lanjut.' }) +
        p('Kalimat yang lebih lengkap sebenarnya sudah di ujung lidah. Lalu kamu melihat orang-orang memegang kopi, menunggu gilirannya lewat, dan memilih dua kata yang paling pendek.',
          'Manajermu mencatat sesuatu. Rapat bubar. Pekerjaanmu memang masih jalan, tetapi semua orang di ruangan itu sekarang percaya pada hari Jumat, dan hanya kamu yang sudah tidak percaya. Tulisan ini mengikuti kamu dari dua kata itu sampai ke kalimat yang akhirnya bisa menolong orang lain.') +
        story('Enam perhentian', 'Satu keterlambatan, dilihat dari enam sisi. Tiap perhentian punya artikel lanjutannya.',
          { at: '1', title: 'Jawaban yang menyesatkan', text: 'Status pekerjaan disebut, status tanggal disimpan.', mood: 'down' },
          { at: '2', title: 'Mengejar diam-diam', text: 'Lembur malam terasa seperti tanggung jawab.', mood: 'down' },
          { at: '3', title: 'Janji yang bertumpuk', text: 'Orang lain membangun rencana di atas tanggalmu.', tag: 'harga naik', mood: 'down' },
          { at: '4', title: 'Kabar di hari kedua', text: 'Rekanmu juga meleset, tetapi tidak ada yang ingat.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Pilihan di atas kertas', text: 'Tiga jalan, masing-masing dengan harganya.', mood: 'up' },
          { at: '6', title: 'Kalimat pembuka', text: 'Dimulai dari tanggal, ditutup dengan jam.', mood: 'up' }) },
      { id: 'dua-status', title: 'Dua kabar yang tertukar', body:
        p('“Masih jalan” hampir selalu benar, dan karena itu enak dipakai. Masalahnya, orang yang bertanya ingin tahu apakah tanggalnya masih bisa dipegang. Kamu menjawab soal pekerjaan, ia mendengar jawaban soal tanggal.',
          'Tidak adanya pertanyaan susulan juga mudah disalahartikan. Orang tidak bertanya karena mereka tidak tahu ada yang perlu ditanyakan. Hanya kamu yang melihat daftar berkas yang tidak kunjung pendek itu. Tiga kata sudah cukup untuk membukanya: aman, ragu, atau mundur.') },
      { id: 'malam', title: 'Taruhan di malam hari', body:
        p('Rencanamu setelah rapat terdengar mulia. Pulang, mandi, lalu bekerja dari pukul delapan sampai tengah malam. Dua malam saja, dan tidak ada yang perlu tahu.',
          'Malam pertama satu masalah selesai dan dua masalah baru muncul. Label kotak makan ternyata dicetak dari data yang disalin saat pesanan dibuat, jadi pesanan lama ikut harus dipikirkan. Paginya, dalam keadaan mengantuk, kamu salah menghapus satu baris dan menghabiskan dua jam mencari kesalahanmu sendiri.',
          'Lembur tidak salah. Yang perlu dilihat adalah bentuk taruhannya. Kalau kamu menang, tidak ada yang tahu pernah ada risiko. Kalau kalah, semua orang baru tahu hari Jumat, ketika sudah tidak ada yang bisa mereka lakukan. Kamu yang bertaruh, dan taruhannya milik mereka.') },
      { id: 'tumpukan', title: 'Tumpukan di atas tanggalmu', body:
        p('Kamis siang, saat mengisi gelas, kamu mendengar rekan yang mengurus pelanggan sedang menelepon. “Bisa, Bu. Senin sudah bisa pesan untuk tiga gedung. Pengumuman ke karyawan silakan jalan besok sore.”',
          'Kamu bertanya pelan-pelan, seolah iseng, dan ternyata bukan cuma itu.') +
        stack('Yang bersandar pada hari Jumat', 'Kamu mengira tanggal itu garis di kalendermu sendiri. Ia ternyata kotak paling bawah.',
          { name: 'Pengumuman ke karyawan pelanggan', does: 'Ratusan orang diberi tahu cara memesan.', without: 'pelanggan harus meralat.' },
          { name: 'Janji lewat telepon', does: 'Senin bisa dipakai untuk tiga gedung.', without: 'rekanmu harus menelepon ulang.' },
          { name: 'Dapur dan kurir', does: 'Dua orang tambahan, rute baru.', without: 'jadwal kerja dibongkar.' },
          { name: 'Tanggalmu', does: 'Jumat, yang sudah tidak kamu percayai.', without: 'semua di atasnya ikut goyah.' }) +
        p('Setiap kali kamu berkata “masih jalan”, seseorang menaruh satu kotak lagi. Kabar yang sama pada Selasa sore hanya mengubah satu baris catatan. Hari ini ia membatalkan jadwal orang. Besok ia membatalkan janji kepada pelanggan. Ukuran pekerjaannya tetap, sedangkan harga diamnya terus naik.') },
      { id: 'balik', title: 'Pesan lama yang membalik arah', body:
        p('Sore itu, ketika mencari sebuah tautan, kamu menemukan pesan rekanmu dari bulan lalu: “Laporan tagihan kemungkinan mundur. Perkiraanku selesai Rabu, bukan Senin. Besok siang aku kabari lagi.” Balasannya pendek sekali: “Oke, noted.” Tidak ada drama.',
          'Kamu ingat minggu itu. Yang tidak kamu ingat adalah bahwa pekerjaannya pernah terlambat. Tebakannya meleset sama seperti tebakanmu. Ia hanya bicara di hari kedua, ketika kabarnya masih murah, dan menyebut kapan kabar berikutnya datang.',
          'Keterlambatan yang dikabarkan awal cenderung dilupakan, sedangkan kejutan di hari terakhir menempel. Kalau yang kamu takutkan adalah dicap sebagai orang yang terlambat, diam ternyata pilihan yang paling berisiko.') },
      { id: 'kertas', title: 'Sepuluh menit dengan selembar kertas', body:
        p('Sebelum mendatangi manajermu, kamu menulis apa yang sudah jadi, apa yang belum, dan apa yang masih mungkin terjadi hari Senin. Lalu kamu duduk dan berkata, “Fitur alamat ganda tidak akan selesai besok. Perkiraanku Kamis depan. Aku sudah tahu sejak Selasa dan harusnya bilang saat itu.”') +
        table(['Pilihan', 'Yang terjadi', 'Harganya'],
          ['Mundur', 'Fitur lengkap hari Kamis', 'Pelanggan menunggu'],
          ['Akali', 'Senin jalan dengan tiga pesanan terpisah, satu per gedung', 'Keuangan menggabungkan tiga tagihan'],
          ['Geser pelanggan', 'Mulai minggu berikutnya', 'Janji telepon ditarik']) +
        p('Rekan yang mengurus pelanggan dipanggil, memilih jalan kedua, dan langsung menelepon. Hari Senin selamat. Harganya tetap ada: bagian keuangan mendapat pekerjaan tambahan, dan rekanmu berkata, “Kalau Selasa kamu bilang, aku nggak perlu telepon ini.” Kalimat itu tidak enak didengar, dan benar. Dua minggu berikutnya kamu ditanyai lebih rinci setiap pagi. Kepercayaan juga butuh waktu untuk dikerjakan ulang.') },
      { id: 'pembuka', title: 'Kalimat yang disiapkan untuk lain kali', body:
        p('Dari kejadian itu tersisa satu catatan kecil di dekat layar: apa yang mundur dan ke kapan, apa yang baru diketahui, pilihan yang masih ada, dan kapan kabar berikutnya. Kalimat pembukanya selalu tentang tanggal.') +
        quote('“Fitur X kemungkinan tidak selesai Jumat, perkiraanku sekarang Kamis.”') +
        p('Ditambah satu aturan waktu: begitu kamu sendiri tidak percaya lagi pada tanggalnya, kabar itu keluar hari itu juga. Dan satu saringan supaya kamu tidak berubah menjadi alarm yang berbunyi terus: apakah ada orang yang akan mengubah rencananya kalau tahu? Kalau tidak ada, kerjakan saja.') +
        table(['Kalau kamu sering...', 'Mulai dari perhentian'],
          ['Menjawab status dengan kalimat aman', '1. Jawaban yang menyesatkan'],
          ['Begadang tanpa bilang siapa pun', '2. Mengejar diam-diam'],
          ['Kaget tanggalmu sudah sampai ke pelanggan', '3. Janji yang bertumpuk'],
          ['Menunggu yakin sebelum bicara', '4. Kabar di hari kedua'],
          ['Datang dengan penjelasan panjang', '5. Pilihan di atas kertas'],
          ['Macet di kalimat pertama', '6. Kalimat pembuka']) +
        p('Kamu akan terlambat lagi suatu hari, dan itu tidak apa-apa. Yang bisa kamu ubah adalah berapa lama orang lain berdiri di atas tanggal yang sudah kosong. Kabar buruk yang datang awal masih berupa informasi. Mari mulai dari sana.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w08-38-satu-halaman-kabar-terlambat',
    title: 'Satu Halaman untuk Hari Ketika Tanggalmu Lepas',
    excerpt: 'Ringkasan enam gagasan tentang mengabarkan keterlambatan, dengan kalimat siap pakai dan daftar periksa dari hari kedua sampai kabar lanjutan.',
    tags: ['Ringkasan', 'Komunikasi'],
    lead: 'Buka halaman ini saat perutmu mulai tidak enak melihat kalender. Kamu tidak perlu membaca semuanya. Cari barismu, salin kalimatnya, lalu kirim.',
    sections: [
      { id: 'jejak', title: 'Dari diam ke pilihan', body:
        p('Fitur alamat ganda dijanjikan Jumat dan ternyata butuh waktu sampai Kamis berikutnya. Selama dua hari jawabannya “masih jalan” dan “sedikit lagi”, sementara dapur, kurir, dan pelanggan menyusun hari Senin. Yang akhirnya menolong adalah tiga pesanan terpisah, tiga tagihan yang digabung manual, dan satu telepon yang tidak enak.') +
        vs('Kabar yang sama, dua hari berbeda', 'Kalau Selasa', 'Ternyata Kamis',
          ['Satu baris catatan berubah', 'Jadwal dapur dan kurir ditinjau ulang'],
          ['Pelanggan belum dijanjikan', 'Pelanggan ditelepon lagi'],
          ['Semua jalan masih terbuka', 'Tinggal beberapa, semuanya berharga'],
          ['Terlupa dalam seminggu', 'Dua minggu ditanyai lebih rinci']) },
      { id: 'enam', title: 'Enam gagasan, enam kalimat', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Status tanggal', 'Pekerjaan jalan belum berarti tanggalnya aman.', '“Masih jalan, tapi tanggalnya ragu.”'],
          ['Lembur diam-diam', 'Boleh mengejar, asal risikonya diketahui.', '“Kucoba kejar malam ini, tanggalnya berisiko.”'],
          ['Janji bertumpuk', 'Cari siapa yang bersandar pada tanggalmu.', '“Siapa yang memakai ini pertama kali?”'],
          ['Hari kedua', 'Bicara saat kabarnya masih murah.', '“Kemungkinan mundur, besok siang aku tahu lebih jelas.”'],
          ['Pilihan', 'Sebutkan harga dan siapa yang membayarnya.', '“Ada dua jalan, ini repotnya masing-masing.”'],
          ['Kalimat pembuka', 'Tanggal di depan, jam di belakang.', '“X mundur dari Jumat ke Kamis. Besok jam 2 kukabari.”']) },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sore di hari kedua',
          'Aku sudah menulis temuan yang tidak ada di rencana awal.',
          'Aku masih akan menyebut tanggal yang sama kalau baru ditanya sekarang.',
          'Aku tahu siapa yang menyiapkan sesuatu berdasarkan tanggal ini.',
          'Aku tahu sampai kapan rencana mereka mudah diubah.') +
        checks('Saat harus mengabarkan',
          'Kalimat pertamaku memuat tanggal lama dan tanggal baru.',
          'Sebabnya cukup satu kalimat.',
          'Ada minimal satu pilihan, atau pengakuan bahwa aku belum punya.',
          'Orang yang akan menanggung repotnya ikut diajak memilih.',
          'Jam kabar berikutnya sudah kutulis dan kupasang pengingatnya.') },
      { id: 'coba', title: 'Dipakai di pekerjaan lain', body:
        p('Supaya tidak terikat pada katering, coba jalankan halaman ini untuk panitia lomba lari. Kamu menyiapkan pengambilan nomor peserta dengan kode pindai, dan dijanjikan siap Kamis. Selasa sore kamu menemukan bahwa peserta yang didaftarkan lewat kantornya berbagi satu alamat surel, sehingga kodenya saling menimpa.',
          'Pemeriksaan hari kedua memberi jawaban: untuk pendaftar perorangan tanggalnya aman, untuk pendaftar kantor tidak. Lalu kamu mencari siapa yang bersandar pada Kamis. Ternyata relawan meja akan dilatih Rabu malam, jadi batas mengabarkannya Rabu siang, sehari lebih awal daripada tenggatmu.') +
        quote('“Kode pindai untuk pendaftar kantor mundur dari Kamis ke Sabtu, yang perorangan tetap Kamis. Satu alamat surel ternyata dipakai banyak peserta. Pilihannya: pengambilan rombongan digeser ke Sabtu, atau Kamis dilayani dengan daftar cetak di satu meja khusus. Besok jam sepuluh kukabari, sebelum pelatihan relawan.”') +
        p('Pilihan kedua dibayar oleh relawan meja, jadi koordinatornya ikut memutuskan. Perhatikan juga apa yang tidak perlu dikabarkan: warna tombol yang baru rapi Jumat tidak mengubah rencana siapa pun, dan cukup tinggal di catatanmu. Ruang panitia tetap tenang untuk kabar yang memang menggerakkan orang.') },
      { id: 'ukur', title: 'Di mana kamu biasanya tersangkut?', body:
        p('Ingat keterlambatan terakhirmu, lalu cari kalimat yang paling mirip.') +
        ul(b('“Aku baru sadar di hari terakhir.”') + ' Mulai dari pemeriksaan hari kedua. Kamu butuh alarm, dan keberanianmu mungkin baik-baik saja.',
          b('“Aku tahu, tetapi menunggu yakin.”') + ' Latih kata “kemungkinan”, selalu bersama jam kapan kamu akan tahu lebih jelas.',
          b('“Aku bilang, tetapi percakapannya kacau.”') + ' Periksa urutannya. Biasanya sebab datang sebelum tanggal, atau pilihannya tidak ada.',
          b('“Aku selalu bilang, dan orang tidak menanggapi.”') + ' Mungkin kabarmu terlalu sering. Kirim hanya yang mengubah rencana seseorang.') },
      { id: 'langkah', title: 'Satu langkah sebelum pulang', body:
        fig('Cukup satu pertanyaan', 'Jawab untuk satu pekerjaan yang paling lama kamu pegang.',
          row(node('Lihat tanggalnya', 'satu pekerjaan'), arr(), node('Masih percaya?', 'jawab untuk dirimu', true), arr('tidak'), node('Empat baris', 'kirim hari ini'))) +
        p('Kalau jawabannya masih, pasang pengingat untuk bertanya lagi dua hari berikutnya, lalu lanjutkan pekerjaanmu dengan tenang.',
          'Kalau jawabannya tidak, kamu sudah punya semua yang diperlukan. Pesan yang agak kaku dan terkirim sore ini akan lebih dihargai daripada penjelasan sempurna di hari terakhir. Dan ketika suatu hari orang lain datang kepadamu dengan kabar serupa, balaslah dengan ringan. “Oke, makasih sudah bilang sekarang” mungkin membuat kabar berikutnya datang lebih awal lagi.') },
    ],
  },
];
