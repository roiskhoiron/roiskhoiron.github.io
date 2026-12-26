import { p, ul, ol, b, table, fig, node, arr, row, story, vs, checks, chat, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w01-prolog-cuma-tambah-tombol',
    title: '“Cuma Tambah Tombol, Kan?”',
    excerpt: 'Satu pesan pendek, satu ruang kosong di layar, dan pekerjaan yang ternyata jauh lebih besar. Prolog tentang membaca permintaan sebelum berkata “bisa”.',
    tags: ['Requirement', 'Product'],
    lead: 'Permintaan kecil jarang datang dengan tanda bahaya. Ia datang di jam pulang, dengan kalimat ramah, dan dengan ukuran yang sudah ditentukan oleh orang yang tidak akan mengerjakannya.',
    sections: [
      { id: 'pesan', title: 'Satu pesan sebelum pulang', body:
        p('Bayangkan sore hari. Charger sudah masuk tas, lalu satu pesan muncul di layar.') +
        chat('Pukul 16.47', 'Ramah, pendek, dan jelas bendanya. Ada satu hal yang tidak tertulis.',
          { who: 'Operasional', text: 'Tolong tambah tombol Batal di halaman pesanan ya. Cuma tombol kok. Besok bisa?' },
          { who: 'Kamu', text: 'Siap. Sejam juga jadi.', me: true }) +
        p('Kamu tidak asal bicara. Di halaman itu sudah ada tombol Lacak, dan tepat di sebelahnya ada ruang kosong yang ukurannya pas. Tinggal menyalin, mengganti tulisan, dan menyambungkan perintahnya. Tempatnya seolah sudah disiapkan.',
          'Dalam dua kalimat pendek itu, kamu menjanjikan sesuatu yang belum kamu pahami. Pengirimnya juga tidak merasa meminta hal besar. Tidak ada yang berbohong, tidak ada yang malas. Kata “cuma” sudah lebih dulu menenangkan semua orang.',
          'Tulisan ini berjalan mengikuti pesan itu, dari jam pulang sampai rilis. Di sepanjang jalan ada enam gagasan, dan masing-masing punya artikel lanjutan yang membahasnya lebih dalam.') +
        story('Peta perjalanan', 'Enam gagasan, satu tombol. Baca prolog ini dulu, lalu selami bagian yang paling dekat dengan pekerjaanmu.',
          { at: '1', title: 'Permintaan yang pendek', text: 'Bendanya jelas, alasannya hilang.' },
          { at: '2', title: 'Janji “sejam juga jadi”', text: 'Tombolnya jalan di keadaan paling mudah.', tag: 'terasa selesai', mood: 'up' },
          { at: '3', title: 'Ruangan di balik pintu', text: 'Uang, stok, voucher, dan gudang ikut bergerak.', tag: 'ternyata besar', mood: 'down' },
          { at: '4', title: 'Satu pertanyaan', text: 'Kejadian terakhir membuka masalah aslinya.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Fitur yang lebih kecil', text: 'Dua batas menggugurkan sebagian besar kerumitan.', mood: 'up' },
          { at: '6', title: 'Sebelum berkata “bisa”', text: 'Tiga pertanyaan untuk permintaan berikutnya.' }) },
      { id: 'pendek', title: 'Permintaan pendek, alasan yang hilang', body:
        p('“Tambah tombol Batal” memberi tahu apa yang harus dibuat. Ia tidak memberi tahu mengapa. Padahal alasannya yang menentukan apakah tombol itu jawaban yang tepat.',
          'Panjang pesan juga menipu soal ukuran. “Tolong bisa bayar pakai cicilan” hanya lima kata, dan pekerjaannya bisa berbulan-bulan. Kalimat pendek menunjukkan seberapa banyak yang sudah dipikirkan pengirimnya. Ukuran pekerjaannya harus kamu cari di tempat lain.',
          'Untungnya kamu tidak perlu menemukan semuanya sore itu juga. “Sudah saya terima. Besok pagi saya lihat, lalu saya kabari perkiraannya sebelum jam 10” sudah cukup. Pengirim tahu pesannya dibaca, dan kamu belum menjanjikan hasil apa pun.') },
      { id: 'jalan', title: 'Jalan di layarmu, belum tentu jalan di dunia', body:
        p('Lanjutkan ceritanya. Empat puluh menit kemudian tombolmu jadi. Kamu mencobanya dengan pesanan uji milik sendiri, statusnya berubah menjadi “dibatalkan”, dan tangkapan layarnya kamu kirim. Balasannya jempol. Beberapa menit kemudian gambar itu diteruskan ke tim lain dengan kalimat, “Besok pembeli sudah bisa batal sendiri ya.”',
          'Di sini dua hal terjadi bersamaan. Gambar yang bagimu berarti “sudah sampai sini” berubah menjadi janji. Dan yang kamu buktikan baru satu keadaan: pesanan baru, belum dibayar, milikmu sendiri.',
          'Dugaan pertama sering terasa benar karena diuji di tempat yang paling mudah. Pesanan sungguhan punya umur. Ia dibayar, dikemas, dibawa kurir, lalu diterima. Tombol yang sama punya arti berbeda di setiap tahap itu.') },
      { id: 'ruangan', title: 'Tombol hanyalah pintu', body:
        p('Keesokan paginya kamu mencoba satu pesanan lagi, kali ini yang sudah dibayar. Statusnya berubah. Pesanannya batal, tetapi uangnya masih di toko.',
          'Dari sana pertanyaan lain berdatangan. Kalau barang sudah dikemas bagaimana? Stoknya kembali sendiri atau dihitung ulang? Voucher yang terpakai hangus atau pulih? Siapa yang boleh menekan? Tidak satu pun pertanyaan itu tentang tombol.') +
        iceberg('Satu tombol Batal', 'Taksiran satu jam tadi hanya menghitung bagian yang terlihat.', 'Sebuah tombol di sebelah Lacak',
          'Uang yang harus dikembalikan', 'Stok yang harus dihitung lagi', 'Voucher yang perlu dipulihkan', 'Gudang dan kurir yang harus tahu', 'Aturan siapa boleh dan sampai kapan') +
        p('Membuat pintu itu murah. Yang mahal adalah ruangan di belakangnya, lengkap dengan aturan dan penjaganya. Karena itu, saat menaksir pekerjaan, hitung ruangannya. Pekerjaan yang kamu sebut satu jam bisa jadi lebih dekat ke dua minggu.',
          'Banyak bertanya di titik ini sering disangka mempersulit. Padahal pertanyaan seperti “kalau sudah dibayar bagaimana?” akan tetap muncul. Kamu hanya memilih waktunya: sekarang di meja kerja, atau nanti dari pembeli yang marah.') },
      { id: 'pertanyaan', title: 'Satu pertanyaan yang membalik arah', body:
        p('Sekarang kamu punya dua belas pertanyaan. Mengirim semuanya sekaligus akan melelahkan siapa pun yang membacanya di sela rapat. Maka kamu menghapusnya dan mengirim satu: “Kejadian apa yang terakhir bikin tombol ini dibutuhkan?”',
          'Jawabannya berupa cerita. Setiap pagi tim layanan pelanggan menerima banyak permintaan batal, dan hampir semuanya dari pembeli yang salah menulis alamat. Mereka membatalkan, lalu memesan barang yang sama dengan alamat yang benar.',
          'Orang-orang ini tidak ingin batal. Mereka ingin barangnya sampai ke rumah yang benar, dan batal adalah satu-satunya jalan yang tersedia.',
          'Orang yang meminta tombol itu juga tidak keliru. Ia menyampaikan solusi yang terpikir olehnya, sama seperti yang kita semua lakukan ketika meminta bantuan. Bagianmu adalah mundur satu langkah sampai masalahnya terlihat, karena dari sana pilihannya bertambah.') },
      { id: 'kecil', title: 'Lebih kecil, dan semua orang tahu batasnya', body:
        p('Usulmu sekarang berubah: tombol Ubah Alamat, muncul hanya selama pesanan belum dikemas, dan hanya untuk kota yang sama supaya ongkos kirimnya tetap.') +
        vs('Dari yang diminta ke yang dibutuhkan', 'Tombol Batal', 'Tombol Ubah Alamat',
          ['Uang dikembalikan', 'Uang tidak bergerak'], ['Stok dan voucher dipulihkan', 'Keduanya tetap'], ['Pembeli memesan ulang', 'Pembeli membetulkan alamat'], ['Contoh taksiran: dua minggu', 'Contoh taksiran: tiga hari']) +
        p('Tiga hari tetap lebih lama daripada satu jam. Statusnya harus diperiksa lagi ketika alamat disimpan, perubahannya harus dicatat, dan ada keadaan rumit ketika gudang mulai mengemas tepat saat pembeli sedang mengetik.',
          'Batas itu juga punya harga. Pembeli yang pindah kota masih harus menghubungi layanan pelanggan, dan pembatalan sungguhan tetap diurus manual. Kamu menulis keduanya di pesan rilis. Di sanalah bedanya fitur kecil dengan fitur setengah jadi: yang ada bekerja penuh, dan yang tidak ada sudah diumumkan.') },
      { id: 'bekal', title: 'Bekal untuk permintaan berikutnya', body:
        p('Dari seluruh perjalanan itu, yang perlu kamu hafal hanya tiga pertanyaan:') +
        ol(`${b('Kejadian apa yang terakhir memicu permintaan ini?')} Ceritanya menunjukkan masalah yang sebenarnya.`,
          `${b('Siapa yang memakainya, dan dalam keadaan apa?')} Jawabannya membuka aturan yang belum tertulis.`,
          `${b('Apa yang terjadi kalau ini tidak dibuat?')} Kadang jawabannya “tidak apa-apa”, dan itu kabar yang berguna.`) +
        p('Pakai secukupnya. Salah ketik di halaman depan langsung saja dibetulkan. Simpan pertanyaan untuk permintaan yang mengubah data, uang, atau pekerjaan orang lain.',
          'Perlu diingat juga bahwa tidak semua permintaan “cuma” menyembunyikan sesuatu. Kadang setelah ditanya, tombolnya memang harus dibuat persis seperti yang diminta. Kamu tidak rugi apa-apa. Kamu mengerjakannya dengan alasan yang jelas dan taksiran yang bisa dipegang.') +
        table(['Kalau kamu sering...', 'Mulai dari gagasan'],
          ['Menerima pesan mendadak di jam pulang', '1. Permintaan yang pendek'],
          ['Meleset dari janji sendiri', '2. Janji “sejam juga jadi”'],
          ['Kaget oleh aturan yang muncul terlambat', '3. Ruangan di balik pintu'],
          ['Membuat hal yang akhirnya tidak dipakai', '4. Satu pertanyaan'],
          ['Kewalahan oleh fitur yang membengkak', '5. Fitur yang lebih kecil'],
          ['Terlalu cepat berkata “bisa”', '6. Tiga pertanyaan']) +
        p('Di balik kata “cuma” ada seseorang yang belum melihat ruangan di belakang pintunya. Kamu kebetulan memegang kuncinya. Yuk, buka pelan-pelan.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w01-38-satu-halaman-sebelum-bilang-bisa',
    title: 'Satu Halaman untuk Dibuka Sebelum Bilang “Bisa”',
    excerpt: 'Ringkasan seluruh perjalanan satu tombol: enam gagasan, kalimat siap pakai, dan daftar periksa dari pesan masuk sampai fitur dirilis.',
    tags: ['Ringkasan', 'Requirement'],
    lead: 'Simpan halaman ini di dekat tempatmu membalas pesan. Isinya bisa dibaca dalam beberapa menit, dan dipakai setiap kali ada yang menulis “cuma”.',
    sections: [
      { id: 'jejak', title: 'Jejak satu tombol', body:
        p('Yang diminta adalah tombol Batal. Masalah sebenarnya adalah pembeli yang salah menulis alamat. Yang akhirnya paling masuk akal adalah tombol Ubah Alamat dengan dua batas: pesanan belum dikemas, dan masih di kota yang sama.') +
        fig('Arahnya berubah di tengah', 'Kotak yang disorot hanya berisi satu pertanyaan.',
          row(node('Diminta', 'Tombol Batal'), arr(), node('Ditanya', 'Kejadian terakhirnya bagaimana?', true), arr(), node('Masalah', 'Alamat salah tulis'), arr(), node('Dibuat', 'Ubah Alamat, dua batas'))) +
        p('Tidak ada teknologi baru di sepanjang jalan itu. Perbedaannya datang dari satu pertanyaan yang diajukan sebelum kode dirilis.',
          'Bayangkan jalan yang satunya. Tombol Batal dirilis, pembeli menekannya, uangnya tertahan, lalu mereka memesan ulang barang yang sama. Permintaannya terpenuhi persis seperti tertulis, sementara tim layanan pelanggan menerima keluhan jenis baru setiap pagi.') },
      { id: 'enam', title: 'Enam gagasan dalam enam baris', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Permintaan pendek', 'Panjang pesan tidak mengukur pekerjaan.', '“Sudah saya terima. Besok jam 10 saya kabari perkiraannya.”'],
          ['Janji cepat', '“Jalan” hanya berlaku di keadaan yang dicoba.', '“Ini baru dicoba untuk pesanan yang belum dibayar.”'],
          ['Ruangan di balik pintu', 'Hitung aturan, uang, dan orang yang tersentuh.', '“Kalau sudah dibayar, aturannya bagaimana?”'],
          ['Satu pertanyaan', 'Orang datang membawa solusi. Cari masalahnya.', '“Kejadian terakhirnya bagaimana?”'],
          ['Lebih kecil', 'Pilih batas yang menghapus banyak kerumitan.', '“Versi pertama hanya untuk kota yang sama.”'],
          ['Sebelum “bisa”', 'Lengkapi dengan waktu, batas, dan harga.', '“Bisa hari Rabu, tapi pekerjaan X mundur.”']) },
      { id: 'periksa', title: 'Daftar periksa', body:
        p('Pakai untuk permintaan yang mengubah data, uang, hak akses, atau pekerjaan orang lain. Untuk salah ketik, lewati saja dan langsung betulkan.') +
        checks('Sebelum menyebut angka',
          'Aku tahu satu kejadian nyata yang memicu permintaan ini.',
          'Aku bisa menulis masalahnya tanpa menyebut nama fitur.',
          'Aku tahu siapa yang memakai, siapa yang tidak boleh, dan dalam keadaan apa.',
          'Aku tahu akibatnya kalau ini tidak dibuat.',
          'Aku sudah memeriksa apakah uang, stok, atau data lain ikut bergerak.') +
        checks('Sebelum bilang selesai',
          'Sudah dicoba di setiap tahap hidup datanya.',
          'Batasnya dijaga di server dan dijelaskan di layar.',
          'Tangkapan layar yang dikirim menyebut apa yang belum dicoba.',
          'Pesan rilis berisi: bisa, belum bisa, dan kalau butuh itu ke mana.',
          'Ada tanggal untuk melihat lagi hal yang sengaja ditunda.') },
      { id: 'ukur', title: 'Sudah sampai mana kamu?', body:
        p('Pikirkan permintaan terakhir yang kamu kerjakan, lalu jawab dengan jujur.') +
        ul(`${b('Kamu bisa menceritakan kejadian di baliknya.')} Bagus. Sekarang latih batasnya: apa yang bisa dihapus tanpa mengganggu kejadian itu?`,
          `${b('Kamu hanya ingat bentuk fiturnya.')} Itu keadaan yang sangat umum. Hubungi orang yang meminta dan tanyakan ceritanya, walau fiturnya sudah jadi. Kamu mungkin menemukan perbaikan kecil yang lebih berguna. Kalau tidak, setidaknya kamu tahu fiturnya memang tepat.`,
          `${b('Kamu tahu ceritanya, tetapi taksiranmu tetap meleset.')} Periksa ruangan mana yang tidak terhitung. Tulis satu baris supaya pertanyaannya muncul lebih awal di kesempatan berikutnya.`,
          `${b('Kamu bertanya, lalu orangnya tampak kesal.')} Coba kurangi jumlahnya dan sertakan alasan. “Supaya taksirannya tidak meleset, boleh cerita kejadian terakhirnya?” terdengar jauh lebih ramah daripada “kenapa butuh ini?”`) },
      { id: 'langkah', title: 'Satu langkah saja', body:
        p('Jangan memasang semuanya sekaligus. Pilih satu permintaan berikutnya yang diawali kata “cuma”, lalu ajukan satu pertanyaan tentang kejadian terakhirnya. Dengarkan sampai selesai sebelum memikirkan kodenya. Kalau ceritanya belum jelas, minta satu contoh lagi, dan jangan dulu menawarkan solusi.',
          'Setelah pekerjaannya rampung, tulis dua angka: perkiraan pertamamu dan kenyataannya. Tambahkan satu kalimat tentang hal yang mengejutkan. Catatan kecil itu akan menjadi pengingat yang lebih kuat daripada halaman ini, karena isinya kejadianmu sendiri.',
          'Kalau kamu bekerja dalam tim, bagikan satu catatan itu ke rekan terdekat. Sering kali mereka pernah tersandung di ruangan yang sama, dan obrolan lima menit sudah cukup untuk membuat pertanyaan berikutnya lebih tajam.',
          'Dan kalau ternyata permintaannya memang sekecil yang dibilang, nikmati saja. Sesekali “cuma tombol” benar-benar cuma tombol.') },
    ],
  },
];
