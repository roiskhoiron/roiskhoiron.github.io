// Bodies of "Seri Membangun" (see meta.ts): the points of the owner's content plan, weeks 1-13,
// written as direct articles to the reader. Situations are generic and every number is an example.
import type { DeckSlide, PostSlide } from '../../data';
import { p, ul, ol, b, c, h3, pre, quote, table, fig, node, arr, row, loop, story, stack, hub, vs, checks,
  chat, iceberg, screens, range, halve, quad, cycle, anatomy, receipt, dots, type Full } from '../../blog-html';
import { parts } from './meta';

const [s0, s1, s2, s3] = parts.map((x) => x.slug);
const go = (slug: string, label: string) => `<a href="#blog/${slug}">${label}</a>`;
const ref = (href: string, text: string, note = '') => `<a href="${href}" target="_blank" rel="noopener">${text}</a>${note ? `: ${note}` : ''}`;
const next = (slug: string, text: string) => p(`${b('Berikutnya:')} ${text} ${go(slug, 'Lanjut baca →')}`);

// ───────────────────────────── Blog ─────────────────────────────

export const noteBodies: Record<string, Full> = {
  [s0]: {
    lead: 'Kode yang jalan baru membuktikan satu hal: ia jalan di tempatmu. Membangun adalah pekerjaan memperpendek jarak antara yang kamu bayangkan dan yang dialami orang lain.',
    sections: [
      { id: 'pengantar', title: 'Tiket yang kembali tiga kali', body:
        p('Senin sore kamu memindahkan tiket ke kolom Selesai. Rasanya enak. Selasa tiket itu kembali, karena layarnya masih menampilkan data lama. Kamu perbaiki. Rabu ia kembali lagi, kali ini dari kasus yang belum pernah kamu coba. Jumat, orang dari bagian lain bertanya kenapa perubahanmu tidak kelihatan di layarnya.',
          'Riwayat tiket itu memuat tiga kalimat "sudah selesai". Kamu yang menulis semuanya, dan kamu jujur setiap kali menulisnya.') +
        chat('Percakapan yang mungkin kamu kenal', 'Dua pihak benar menurut layar masing-masing. Pekerjaannya ada di antara keduanya.',
          { who: 'Pengguna', text: 'Tombolnya saya tekan, tidak terjadi apa-apa.' },
          { who: 'Kamu', text: 'Aneh, di tempat saya jalan.', me: true },
          { who: 'Pengguna', text: 'Jadi HP saya yang rusak?' },
          { who: 'Kamu', text: 'Boleh kirim rekaman layarnya?', me: true }) +
        p('Kalau kamu pernah ada di percakapan seperti itu, seri ini ditulis untukmu. Isinya bagian pekerjaan yang jarang masuk tutorial: yang terjadi sebelum kode ditulis, di sekitar kode, dan setelah kode sampai ke tangan orang.') },
      { id: 'rapi', title: 'Laptopmu terlalu rapi', body:
        p('Coba lihat lingkungan tempat kamu menguji fitur. Akunnya milikmu dan sudah penuh data. Internetnya stabil. Kamu tahu tombol mana yang harus ditekan, karena kamu yang menaruhnya di sana. Tidak ada yang menelepon di tengah jalan, dan tanganmu bersih.',
          'Di tempat lain, seseorang membuka aplikasimu untuk pertama kali dengan akun kosong, sinyal satu garis, sambil menjepit telepon di bahu. Ia tidak salah pakai. Dunianya saja yang berbeda dari duniamu.') +
        vs('Aplikasi yang sama, dua dunia', 'Di mejamu', 'Di tangan pengguna',
          ['Akun lama, data lengkap', 'Akun baru, semua daftar kosong'],
          ['Jawaban server datang seketika', 'Jawaban hilang di tengah jalan'],
          ['Kamu hafal letak menunya', 'Menu yang tak terlihat dianggap tidak ada'],
          ['Satu orang, satu kasus', 'Ada petugas, antrean, dan pesanan ganda'],
          ['Tujuannya: memastikan fitur jalan', 'Tujuannya: urusannya beres']) +
        p('Kebanyakan masalah yang tampak seperti kesialan ternyata berasal dari selisih dua kolom itu. Kabar baiknya, selisih yang sudah kamu kenali bisa dicari dengan sengaja, sebelum pengguna yang menemukannya.',
          'Ada alasan kenapa selisih ini sulit terlihat dari dalam. Semakin lama kamu mengerjakan sebuah aplikasi, semakin banyak pengetahuan yang kamu bawa tanpa sadar: urutan menu, arti sebuah istilah, tombol yang harus ditunggu dulu. Kamu tidak bisa berpura-pura lupa. Yang bisa kamu lakukan adalah meminjam mata, perangkat, dan akun yang belum punya pengetahuan itu.') },
      { id: 'jarak', title: 'Tiga jarak yang harus diperpendek', body:
        p('Selisih tadi muncul di tiga tempat, dan masing-masing punya bentuk kegagalan sendiri.') +
        ul(b('Jarak antara permintaan dan kebutuhan.') + ' Orang meminta tombol Batal, padahal yang ia perlukan adalah memperbaiki alamat yang salah ketik. Kalau kamu langsung mengerjakan permintaannya, kodemu bisa sempurna dan tetap meleset.',
          b('Jarak antara rencana dan hari biasa.') + ' Kamu bilang dua hari karena membayangkan dua hari yang mulus. Hari kerja yang asli berisi rapat, izin akses yang belum keluar, dan data yang bentuknya aneh. Sementara itu orang lain sudah menyusun jadwal di atas angkamu.',
          b('Jarak antara rilis dan pemakaian.') + ' Versi baru sudah terpasang, unduhannya naik, lalu ternyata sedikit yang membukanya lagi. Atau orang memakainya rutin, dengan cara yang tidak pernah kamu rancang.') +
        p('Perhatikan bahwa tidak satu pun dari ketiganya bisa ditutup dengan mengetik lebih cepat. Mengetik cepat ke arah yang salah hanya membuatmu sampai lebih awal di tempat yang keliru. Hal ini makin terasa sekarang, ketika alat bantu AI bisa menghasilkan kode dalam hitungan menit.') +
        quote(b('Inti seri ini:') + ' setiap kali kamu memperpendek salah satu jarak itu lebih awal, perbaikannya lebih murah. Pertanyaan sebelum mulai cukup dibayar dengan satu pesan. Pertanyaan yang sama setelah rilis dibayar dengan migrasi, permintaan maaf, dan kepercayaan.') },
      { id: 'kebiasaan', title: 'Satu gerakan yang diulang terus', body:
        p('Kamu tidak butuh metode baru yang besar. Hampir semua saran di seri ini adalah variasi dari satu gerakan: tulis dugaanmu, pertemukan dengan kenyataan secepat mungkin, lalu ubah yang perlu.') +
        cycle('Gerakan dasar membangun', 'Putaran yang pendek membuat salah tebak tetap murah.', 'Dugaan diuji',
          ['Tebak.', 'Tulis apa yang kamu anggap benar.'],
          ['Tanya.', 'Cari kejadian terakhir atau catatan lama.'],
          ['Potong.', 'Buat bagian terkecil yang bisa dicoba.'],
          ['Tonton.', 'Lihat orang lain memakainya tanpa dibantu.'],
          ['Ubah.', 'Perbaiki dugaannya, baru kodenya.']) +
        p('Putaran ini berlaku untuk ukuran apa pun. Untuk satu tombol, putarannya bisa lima menit: tanya satu hal, gambar alurnya, coba dengan internet mati. Untuk fitur besar, satu putaran bisa beberapa hari. Yang berbahaya adalah putaran tiga bulan, ketika tebakan pertamamu baru diuji setelah semua hal lain berdiri di atasnya.',
          'Langkah yang paling sering dilewati biasanya "tonton". Rasanya canggung duduk diam di sebelah orang yang kebingungan dengan buatanmu. Justru di situ muncul hal yang tidak pernah masuk log: orang yang mengambil tangkapan layar karena tidak yakin transaksinya berhasil, atau petugas yang menyalin nama ke kertas karena layarnya tidak memberi tahu.') },
      { id: 'peta', title: 'Peta perjalanannya', body:
        p('Prolog ini punya tiga artikel lanjutan. Urutannya mengikuti hidup sebuah fitur, dari pesan pertama sampai beberapa hari setelah rilis.') +
        story('Hidup sebuah fitur', 'Setiap part menutup satu jarak. Kamu bisa masuk dari titik yang sedang kamu alami.',
          { at: 'Sebelum', title: 'Pesan "cuma tambah tombol" masuk', text: 'Kamu mencari kejadian di baliknya, lalu menyepakati arti selesai.', tag: 'Part 1', mood: 'up' },
          { at: 'Selama', title: 'Seseorang bertanya "kapan jadi?"', text: 'Kamu memberi rentang, memotong tugas, dan mengabari sebelum terlambat.', tag: 'Part 2', mood: 'up' },
          { at: 'Malam rilis', title: 'Satu perubahan lagi, kecil saja', text: 'Kamu memilih tidur, karena jalan mundurnya belum pernah dicoba.', tag: 'Part 3', mood: 'down' },
          { at: 'Sesudah', title: 'Orang memakainya dengan caranya sendiri', text: 'Kamu menonton, memilih satu angka, dan memperbaiki satu hal.', tag: 'Part 3', mood: 'up' }) +
        ul(`${go(s1, b('Part 1: Kebutuhan'))} membahas cara menggali permintaan pendek, menggambar perjalanan sebuah sentuhan sampai ke basis data, merancang empat keadaan layar, dan menulis definisi selesai.`,
          `${go(s2, b('Part 2: Estimasi'))} membahas dari mana angka "dua hari" berasal, ke mana jam kerjamu pergi, cara memotong tugas, dan kalimat untuk mengabarkan keterlambatan.`,
          `${go(s3, b('Part 3: Rilis'))} membahas jalan mundur, penolakan toko aplikasi, pengguna yang memakai fiturmu dengan cara lain, dan minggu pertama setelah rilis.`) },
      { id: 'cara-baca', title: 'Cara membacanya', body:
        p('Urut dari depan adalah cara paling nyaman, tetapi kamu tidak wajib melakukannya. Pakai tabel ini kalau sedang ada api yang harus dipadamkan.') +
        table(['Yang sedang kamu alami', 'Mulai dari'],
          ['Tiketmu cuma satu kalimat', go(s1, 'Part 1, tentang kejadian terakhir')],
          ['Pengguna menekan tombol dua kali dan datanya ganda', go(s1, 'Part 1, tentang jalan pulang')],
          ['Tiketmu diam di kolom yang sama berhari-hari', go(s2, 'Part 2, tentang memotong tugas')],
          ['Kamu tahu akan terlambat dan belum bilang', go(s2, 'Part 2, tentang memberi kabar')],
          ['Rilisnya besok dan kamu gelisah', go(s3, 'Part 3, tentang jalan mundur')]) +
        p('Setiap part ditutup dengan daftar yang bisa kamu centang dan bagian tentang kapan sarannya tidak cocok. Baca bagian itu juga. Proyek akhir pekan untuk dirimu sendiri tidak perlu definisi selesai lima baris, dan memperbaiki salah ketik tidak butuh wawancara.',
          'Jangan memborong semua kebiasaan sekaligus. Pilih satu yang akan menolong tiket terakhirmu yang bermasalah, pakai pada satu tiket baru, lalu lihat apakah keputusanmu berubah. Kalau tidak ada yang berubah, coba yang lain.') },
      { id: 'mulai', title: 'Mulai dari tiket yang ada di depanmu', body:
        p('Sebelum pindah ke Part 1, buka satu tiket yang sedang kamu kerjakan dan jawab tiga pertanyaan. Tulis jawabannya, karena dugaan yang hanya ada di kepala mudah berubah tanpa kamu sadari.') +
        checks('Lima menit dengan satu tiket',
          'Saya tahu kejadian terakhir yang membuat orang meminta ini.',
          'Saya tahu siapa yang sudah menyusun rencana di atas tanggal selesainya.',
          'Saya tahu apa yang akan dilakukan orang itu setelah fiturnya jadi.') +
        p('Pertanyaan yang tidak bisa kamu jawab menunjukkan jarak mana yang paling lebar untukmu sekarang.') +
        next(s1, 'Part 1 mulai dari pesan paling pendek dan paling mahal di dunia kerja: "cuma tambah tombol, kan?"') }
    ]
  },

  [s1]: {
    lead: 'Permintaan yang pendek biasanya sudah lengkap bendanya dan belum lengkap alasannya. Pekerjaan pertamamu adalah menemukan alasan itu sebelum menulis kode.',
    sections: [
      { id: 'cuma', title: 'Pesan yang datang menjelang pulang', body:
        p(`<em>Seri Membangun, Part 1 dari 3. Kalau belum, baca ${go(s0, 'prolognya')} dulu.</em>`,
          'Charger sudah masuk tas ketika satu pesan muncul: "Tolong tambah tombol Batal di halaman pesanan ya. Cuma tombol kok. Besok bisa?" Kamu membuka halamannya. Di sebelah tombol Lacak memang ada ruang kosong, ukurannya pas. Jarimu sudah mengetik "siap".',
          'Tahan sebentar. Coba satu pesanan yang sudah dibayar. Kalau dibatalkan, uangnya ke mana? Kalau barangnya sudah dikemas? Kalau sudah di tangan kurir?') +
        iceberg('Satu tombol Batal', 'Tombolnya bisa jadi dalam satu jam. Yang di bawah air menentukan ukuran pekerjaannya.', 'Tombol "Batal"',
          'Pengembalian uang', 'Stok kembali ke gudang', 'Voucher hangus atau pulih', 'Batas waktu pembatalan', 'Hak akses pembeli dan admin') +
        p('Tombol hanyalah pintu. Yang mahal adalah ruangan di belakangnya: aturan, uang, stok, dan orang yang pekerjaannya berubah setelah pintu itu dibuka. Kata "cuma" biasanya diucapkan dengan niat baik oleh orang yang belum melihat ruangan itu. Kamu yang memegang kuncinya, jadi kamu juga yang perlu mengintip lebih dulu.',
          'Kalau pesannya datang di jam pulang, balasan yang aman cukup begini: "Sudah saya terima. Besok pagi saya lihat dulu, lalu saya kabari perkiraannya sebelum jam sepuluh." Pengirimnya tenang, dan kamu belum menjanjikan apa pun yang belum kamu pahami.') },
      { id: 'kejadian', title: 'Tanyakan kejadian terakhir', body:
        p('Setelah mengintip, kamu mungkin punya dua belas pertanyaan. Mengirim semuanya sekaligus membuat penerimanya lelah sebelum menjawab. Pilih satu yang paling banyak membuka jalan:') +
        quote(b('"Kejadian apa yang terakhir membuat kamu butuh ini?"')) +
        p('Pertanyaan "kenapa" sering dijawab dengan pendapat. Pertanyaan tentang kejadian dijawab dengan cerita, dan cerita memuat orang, urutan, serta masalahnya. Misalnya jawabannya: tiap pagi ada pembeli yang salah menulis alamat, minta batal, lalu memesan lagi barang yang sama.',
          'Pembeli itu tidak ingin batal. Mereka ingin barangnya sampai ke rumah yang benar. Yang perlu kamu buat mungkin tombol "Ubah alamat" yang hanya muncul selama pesanan belum dikemas. Tidak ada uang yang dikembalikan dan tidak ada stok yang dihitung ulang.',
          'Orang yang meminta tidak keliru. Ia menyampaikan solusi pertama yang terpikir, seperti kita semua. Dua pertanyaan lanjutan membantumu merapikannya:') +
        ol('Siapa yang memakainya, dan dalam keadaan apa? Jawabannya membuka aturan yang belum tertulis.',
          'Apa yang terjadi kalau ini tidak dibuat? Kadang jawabannya "tidak apa-apa", dan itu informasi berharga.') +
        p('Versi yang lebih kecil selalu meninggalkan sesuatu. Dalam contoh tadi, pembatalan sungguhan masih diurus manual. Tulis bagian yang sengaja tidak dikerjakan itu di tiket, supaya tidak ada yang mengira semuanya sudah tertangani.',
          'Bagaimana kalau orangnya bersikeras tetap mau tombol Batal? Boleh jadi ia benar dan ada alasan yang belum kamu dengar. Tunjukkan dua ukurannya berdampingan: ubah alamat selesai dalam hitungan hari, pembatalan penuh butuh keputusan soal uang dan stok dari beberapa bagian. Biarkan ia memilih dengan harga yang kelihatan.') },
      { id: 'jalan-pulang', title: 'Gambar jalan pulangnya', body:
        p('Kebutuhannya sudah jelas, sekarang ke dalam tombolnya. Ambil kertas dan gambar perjalanan satu sentuhan. Kebanyakan orang menggambarnya satu arah: layar, jaringan, server, basis data. Padahal jawabannya harus pulang lewat jalan yang sama, dan di perjalanan pulang inilah banyak masalah bersembunyi.') +
        fig('Perjalanan satu sentuhan', 'Data sudah berubah di kotak keempat, padahal pengguna baru tahu di kotak terakhir.',
          row(node('Layar', 'Tombol ditekan'), arr(), node('Jaringan', 'Bisa putus'), arr(), node('Server', 'Memeriksa hak akses'), arr(), node('Basis data', 'Jadwal tersimpan', true), arr('pulang'), node('Layar', 'Menampilkan hasil')),
          loop(b('Jawaban hilang:') + ' pengguna melihat layar diam, lalu menekan sekali lagi.')) +
        p('Bayangkan seseorang memesan jadwal dokter di ruang tunggu dengan sinyal satu garis. Permintaannya sampai, jawabannya hilang. Dari HP-nya, permintaan yang gagal berangkat dan jawaban yang gagal pulang terlihat sama persis: sunyi. Ia menekan tiga kali dan tanpa sadar memegang tiga jadwal. Pasien berikutnya mengira dokternya penuh.',
          'Karena itu, di setiap panah tulis satu pertanyaan: kalau putus di sini, apa yang dilihat pengguna, dan apa yang sudah berubah di data? Kalau jawabannya "tidak terlihat apa-apa, tetapi data sudah berubah", kamu baru menemukan tempat lahirnya data ganda.') },
      { id: 'ganda', title: 'Dua lapis untuk mencegah permintaan ganda', body:
        p('Lapis pertama ada di layar: begitu ditekan, tombol terkunci dan tulisannya berubah menjadi "Memesan...". Ini murah dan langsung terasa, tetapi belum cukup. Aplikasi bisa ditutup lalu dibuka lagi, dan tombolnya hidup kembali.',
          'Lapis kedua ada di server. Setiap niat memesan diberi satu nomor unik, disimpan di HP, dan dipakai lagi setiap kali permintaan yang sama diulang. Teknik ini biasa disebut ' + b('idempotency key') + '.') +
        pre(`POST /jadwal
Idempotency-Key: 7f3c9a52-...   (dibuat sekali per niat memesan)

Server:
1. Nomor ini belum ada  -> buat jadwal, simpan nomor + jawabannya
2. Nomor ini sudah ada  -> kirim ulang jawaban yang lama
3. Nomor sama, isi beda -> tolak`) +
        p(`Simpan nomor dan jadwal dalam satu transaksi basis data, dan pasang batasan ${c('UNIQUE')} pada nomornya. Tanpa itu, dua permintaan yang tiba bersamaan bisa sama-sama lolos pemeriksaan. Kamu juga perlu memutuskan berapa lama nomor disimpan. Jadi harganya memang lebih dari satu jam, dan pantas dibayar untuk tombol yang membuat, membayar, atau mengirim sesuatu.`,
          'Terakhir, tulis kalimat untuk saat kamu sendiri tidak tahu hasilnya: "Kami belum menerima kepastian. Cek Jadwal Saya sebelum memesan lagi." Kalimat itu lebih menolong daripada "Terjadi kesalahan".') },
      { id: 'layar', title: 'Satu layar punya empat keadaan', body:
        p('Berkas desain biasanya memuat satu gambar per layar, lengkap dengan dua belas barang contoh berfoto bagus. Itu keadaan terisi. Pengguna baru bertemu keadaan yang lain lebih dulu, dan sering kali isinya putih polos.') +
        screens('Layar "Barang" di aplikasi kasir', 'Tiga keadaan pertama sering memakai wajah yang sama, padahal artinya jauh berbeda.',
          { name: 'Memuat', state: 'loading', text: 'Mengambil daftar barang...' },
          { name: 'Kosong', state: 'empty', text: 'Belum ada barang. Mulai dari satu.', button: 'Tambah barang' },
          { name: 'Gagal', state: 'error', text: 'Daftar belum bisa dimuat. Periksa internet.', button: 'Coba lagi' },
          { name: 'Terisi', state: 'ok', text: 'Kopi saset, mi instan, sabun cuci' }) +
        p('Perhatikan bahwa setiap pesan menunjuk langkah berikutnya. "Tidak ada data" memang benar secara teknis, hanya saja pembacanya masih harus menebak: aplikasinya rusak, internetnya putus, atau ia yang belum melakukan sesuatu?',
          'Ada satu jebakan yang sering lolos. Sebelum server menjawab, daftarmu memang masih kosong, jadi pesan "Belum ada barang" bisa berkedip sebentar sebelum isinya muncul. Pengguna lama akan mengira datanya hilang. Bedakan "belum tahu" dari "sudah tahu, isinya nol" di dalam kode:') +
        pre(`type Layar =
  | { keadaan: 'memuat' }
  | { keadaan: 'gagal'; pesan: string }
  | { keadaan: 'kosong' }                // server sudah menjawab: nol
  | { keadaan: 'terisi'; barang: Barang[] }`) +
        p('Cara termurah menemukan layar yang terlupakan: buat akun baru hari ini, lalu buka semua menu. Akunmu yang sudah berumur berbulan-bulan menutupi masalahnya.',
          'Keadaan terisi juga perlu dicoba di ujung-ujungnya. Bagaimana tampilannya kalau isinya hanya satu barang, dan bagaimana kalau seribu? Nama barang yang panjangnya tiga baris sering lebih cepat merusak tata letak daripada kesalahan kode. Tentu ada harganya: tiga layar tambahan untuk setiap menu berarti lebih banyak gambar dan teks. Mulai dari menu yang pertama kali dibuka pengguna baru.') },
      { id: 'selesai', title: 'Selesai menurut siapa?', body:
        p('Sekarang fiturmu jalan, pesannya jelas, dan tiketnya kamu pindahkan. Coba tanyakan kepada orang di sekitar fitur itu kapan mereka akan menyebutnya selesai. Contohnya fitur perpanjangan pinjaman di aplikasi perpustakaan.') +
        hub('Satu kata, banyak garis akhir', 'Semua orang memakai kata "selesai" di rapat yang sama, dengan arti yang berbeda.', 'Selesai', 'menurut...',
          ['Kamu', 'Kode digabung, tidak ada error'],
          ['Penguji', 'Skenario gagal sudah dicoba'],
          ['Petugas', 'Perpanjangan terlihat di layarnya'],
          ['Pimpinan', 'Antrean di meja depan berkurang'],
          ['Peminjam', 'Yakin tidak akan kena denda']) +
        p('Ketika kamu bilang selesai, pimpinan mendengar "boleh diumumkan". Petugas mendengar "sudah ada di layarku". Tiket kembali karena garis akhir mereka belum pernah dibicarakan.',
          'Duduklah di sebelah satu orang yang memakainya selama setengah jam, tanpa memberi petunjuk. Kamu mungkin melihat peminjam mengambil tangkapan layar "buat jaga-jaga". Tidak ada error di sana, tetapi ada orang yang tidak percaya. Kalimat seperti "Berhasil. Tanggal kembali yang baru: 12 Februari" mengerjakan lebih banyak daripada centang hijau.') },
      { id: 'definisi', title: 'Tulis arti selesai yang bisa dijawab ya atau tidak', body:
        p('Kumpulkan orang yang terdampak selama tiga puluh menit dan jawab satu hal: apa yang harus benar sebelum tiket boleh masuk kolom Selesai? Daftar pertama biasanya kepanjangan. Coret sampai tersisa sekitar lima, dan pastikan setiap butir bisa diperiksa.') +
        vs('Dari harapan ke pemeriksaan', 'Samar', 'Bisa dijawab ya atau tidak',
          ['"Sudah dites"', 'Dicoba di perangkat selain milik pembuatnya'],
          ['"Aman kalau error"', 'Dicoba saat ditolak, terlambat, dan tanpa internet'],
          ['"Mudah dipakai"', 'Dicoba satu orang yang tidak ikut membuat'],
          ['"Pengguna tahu"', 'Ada kepastian di layar setelah tombol ditekan'],
          ['"Tim lain sudah oke"', 'Petugas yang terdampak sudah melihatnya']) +
        p('Harganya terasa. Fitur yang dulu disebut selesai hari Rabu mungkin baru masuk kolom itu hari Jumat, dan seseorang akan bertanya kenapa tim melambat. Tunjukkan riwayat tiket yang bolak-balik. Waktu yang sama dulu juga terpakai, hanya tersebar setelah kata "selesai".') },
      { id: 'batas', title: 'Kapan cara ini berlebihan', body:
        ul('Salah ketik dan ganti warna langsung saja dikerjakan. Pertanyaan tentang kejadian terakhir berguna saat permintaan mengubah data, uang, atau pekerjaan orang lain.',
          'Tombol yang hanya membuka halaman boleh ditekan sepuluh kali tanpa akibat. Ia tidak perlu gambar alur, apalagi nomor unik.',
          'Layar statis tanpa data dari server tidak punya empat keadaan.',
          'Purwarupa yang akan dibuang boleh memakai definisi selesai satu baris: "sudah cukup untuk menjawab pertanyaan kita".') +
        p('Ada juga saatnya orang yang meminta sudah berpikir jauh dan tahu persis apa yang ia mau. Satu pertanyaan tetap sopan. Dua belas pertanyaan terasa seperti interogasi.') },
      { id: 'sekarang', title: 'Kerjakan sekarang', body:
        p('Ambil satu permintaan yang diawali kata "cuma", lalu bawa melewati daftar ini.') +
        checks('Sebelum berkata "bisa"',
          'Saya sudah menanyakan kejadian terakhir di balik permintaannya.',
          'Bagian yang sengaja tidak dikerjakan sudah tertulis di tiket.',
          'Alurnya sudah digambar, termasuk jalan pulang jawabannya.',
          'Saya mematikan internet tepat setelah menekan tombol, dan layarnya tetap jujur.',
          'Keadaan memuat, kosong, dan gagal punya pesan masing-masing.',
          'Arti selesai sudah disepakati dengan orang yang terdampak.') +
        p('Setelah melewati daftar itu, kamu tahu apa yang harus dibangun. Biasanya pertanyaan berikutnya datang dalam hitungan menit.') +
        next(s2, 'Part 2 membahas jawaban untuk "kira-kira berapa lama?", dan apa yang harus dilakukan ketika jawabanmu meleset.') }
    ]
  },

  [s2]: {
    lead: 'Estimasi adalah janji yang dipakai orang lain untuk menyusun rencananya. Tugasmu adalah membuatnya jujur sejak awal dan memperbaruinya selagi masih murah.',
    sections: [
      { id: 'spontan', title: 'Angka yang keluar sebelum sempat berpikir', body:
        p(`<em>Seri Membangun, Part 2 dari 3. Sebelumnya: ${go(s1, 'Part 1 tentang kebutuhan')}.</em>`,
          'Rapat hampir bubar. Seseorang bertanya sambil berdiri, "Oh iya, kalau pelanggan dikirimi pengingat otomatis, kira-kira berapa lama?" Semua orang menunggu. Mulutmu menjawab, "Dua hari juga beres."',
          'Kamu belum membuka kodenya. Kamu belum tahu dari mana tanggalnya diambil atau lewat apa pesannya dikirim. Angka itu keluar karena diam terasa seperti tanda tidak mampu. Malamnya kamu membaca di grup bahwa tiga cabang sudah dikabari: mulai Kamis, pengingat jalan.') +
        range('Pekerjaan yang sama, tiga cara menjawab', 'Contoh. Batang yang panjang terlihat kurang meyakinkan, padahal isinya paling banyak informasi.', 'hari', 8,
          { name: 'Dijawab sambil berdiri', from: 2, to: 2, note: 'belum membuka kode' },
          { name: 'Membayangkan hari sempurna', from: 2, to: 3, note: 'tanpa rapat dan gangguan' },
          { name: 'Setelah melihat catatan', from: 3, to: 6, note: 'tergantung pihak luar' }) +
        p('Tebakan yang santai berubah menjadi jadwal orang lain dalam satu malam. Jadi kebiasaan pertama yang perlu kamu latih adalah kalimat pengganti: "Saya cek dulu, sore ini saya kabari." Kalimat itu tetap sebuah jawaban, lengkap dengan waktunya.') },
      { id: 'catatan', title: 'Ingatanmu optimis, catatanmu tidak', body:
        p('Waktu membayangkan "satu hari kerja", otakmu mengambil contoh yang paling menyenangkan: hari ketika kantor sepi dan semuanya lancar. Hari yang terpotong-potong jarang meninggalkan kesan, padahal jumlahnya jauh lebih banyak.',
          'Obatnya sederhana dan sedikit menyakitkan. Buka empat tiket terakhirmu, lalu tulis dua angka berdampingan.') +
        table(['Tiket (contoh)', 'Perkiraan', 'Kenyataan'],
          ['Cetak nota', '1 hari', '3 hari'],
          ['Stok suku cadang', '2 hari', '5 hari'],
          ['Riwayat servis', '3 hari', '4 hari'],
          ['Ganti foto', 'setengah hari', '2 hari']) +
        p('Kalau tebakanmu meleset secara acak, sebagian akan kepanjangan. Kalau semuanya kependekan seperti contoh ini, kamu punya pola, dan pola bisa dipakai. Pekerjaan berikutnya yang mirip sebaiknya dibandingkan dengan kolom kanan.',
          'Empat tiket memang contoh yang kecil. Jangan jadikan rumus, misalnya selalu mengalikan dua. Pakai sebagai pengingat bahwa kejadian "luar biasa" yang membuatmu terlambat ternyata datang hampir setiap kali.') },
      { id: 'rentang', title: 'Beri rentang, lalu janjikan kapan ia menyempit', body:
        p('Rentang yang berguna punya dua ujung dan alasan di masing-masing ujungnya. Bandingkan "tiga sampai enam hari" dengan kalimat ini: "Tiga hari kalau pendaftaran layanan pesannya lancar, enam kalau mereka minta dokumen tambahan. Kamis sore saya sudah tahu kita di sisi yang mana."',
          'Bagian terakhir itu penting. Rentang memindahkan sebagian ketidakpastian ke orang yang harus membuat janji berikutnya, dan ia berhak tahu sampai kapan harus menanggungnya. Kalau ia hanya bisa meneruskan satu angka, sarankan ujung yang panjang.',
          'Empat pertanyaan ini cukup untuk menyusun rentang:') +
        ol('Apa tiga hal yang paling mungkin salah?', 'Bagian mana yang kodenya belum pernah kamu buka?', 'Siapa di luar tim yang harus kamu tunggu?', 'Pekerjaan terakhir yang mirip, kenyataannya berapa lama?') +
        p('Bagaimana kalau tanggalnya tidak bisa bergeser, misalnya hari pembukaan toko? Pertanyaannya berubah menjadi: apa yang bisa dikurangi supaya sesuatu yang berguna tetap ada di hari itu?') },
      { id: 'tak-terlihat', title: 'Ke mana perginya harimu', body:
        p('Pukul enam sore. Hasil kerjamu sepuluh baris kode, padahal kamu tidak sempat makan siang dengan tenang. Mudah sekali menyimpulkan bahwa kamu kurang fokus, lalu membayar rasa malunya dengan lembur. Sebelum itu, coba lihat struk harinya.') +
        receipt('Struk satu hari kerja (contoh)', 'Tanpa baris-baris lain, sepuluh baris kode itu tidak akan pernah bisa jadi.', '8 jam, 10 baris kode',
          ['Rapat', '1,5 jam'],
          ['Memeriksa kode rekan', '1 jam'],
          ['Mengurus izin dan menunggu', '1,5 jam'],
          ['Membantu orang yang macet', '1 jam'],
          ['Mencari arti sebuah kolom data', '1 jam'],
          ['Menulis kode', '2 jam']) +
        p('Memeriksa kode orang lain bisa mencegah ongkos kirim menjadi nol rupiah. Izin yang baru keluar siang hari menentukan kapan kamu bisa mulai menguji. Pekerjaan itu nyata. Ia hanya tidak punya kolom di papan tugas, sehingga rencana tim diam-diam menganggap semua jam adalah jam menulis kode.',
          'Catat kegiatanmu selama lima hari kerja, cukup jam dan dua kata setiap kali berpindah. Setelah itu berhenti mencatat, lalu ubah satu hal yang paling mengejutkan:') +
        ul('Pemeriksaan kode ditulis sebagai tugas, dengan nama pemeriksanya.',
          'Tiket yang butuh izin atau data punya baris "butuh dari siapa", dan permintaannya dikirim sebelum pengerjaan dimulai.',
          'Satu orang bergiliran menerima pertanyaan supaya yang lain tidak terpotong.') +
        p('Akibatnya, rencana tim akan memuat lebih sedikit tiket, dan ada yang kecewa melihatnya. Biasanya jumlah yang benar-benar selesai tidak berubah. Rencananya saja yang berhenti berpura-pura.',
          'Catatan yang jujur juga menunjuk ke arahmu. Kalau sebagian besar waktu menunggu terjadi karena izinnya baru kamu minta setelah mulai bekerja, itu bisa kamu perbaiki sendiri. Di rapat pagi, coba sebutkan satu pekerjaan tak terlihat dengan akibatnya: "Kemarin saya memeriksa kode ongkos kirim dan menemukan tarif antarpulau jadi nol." Kalimatnya tetap pendek, dan orang tahu apa yang bergerak.') },
      { id: 'potong', title: 'Potong menurut hasil yang bisa dicoba', body:
        p('Ada jenis tiket yang membuat rentang apa pun tidak berguna: tiket raksasa. "Modul Pinjaman", sudah tiga minggu di kolom Dikerjakan, dilaporkan delapan puluh lima persen. Tanyakan apa yang bisa dipakai orang hari ini, dan jawabannya nol.',
          'Ini terjadi ketika pekerjaan dipotong menurut lapisan: semua tabel dulu, lalu semua fungsi server, lalu semua layar. Kesalahan paham di tabel baru ketahuan setelah berdiri fungsi dan layar di atasnya.') +
        vs('Dua cara memotong tiket yang sama', 'Menurut lapisan kode', 'Menurut hasil',
          ['Semua tabel pinjaman', 'Petugas melihat sisa pinjaman satu anggota'],
          ['Semua fungsi server', 'Petugas mencatat satu pembayaran'],
          ['Semua layar', 'Pengurus menyetujui satu pengajuan'],
          ['Bisa dicoba setelah semuanya jadi', 'Bisa dicoba setiap satu atau dua hari']) +
        p('Potongan di kolom kanan tipis, tetapi tembus dari layar sampai data. Mulailah dari yang paling ingin dilihat orang yang menunggu. Pada percobaan pertama ia mungkin langsung berkata, "Anggota ini bayar dua kali bulan lalu, yang mana yang kelihatan?" Pertanyaan itu menyelamatkan rancanganmu selagi baru ada satu layar.',
          'Tiga pertanyaan untuk menguji ukurannya:') +
        ul('Bisakah selesai dalam satu hari biasa, termasuk rapatnya?', 'Bisakah seseorang mencobanya setelah jadi?', 'Bisakah hasilnya dijelaskan tanpa kata "dan"?') +
        p('Harganya: kamu akan mengubah tabel yang sama lebih dari sekali, dan rasanya kurang elegan. Imbalannya, estimasimu berubah dari satu tebakan besar menjadi deretan bukti kecil. Setelah tiga potongan jadi, kamu tahu kecepatan aslimu.',
          'Ada imbalan lain yang jarang disebut. Ketika orang mencoba potongan demi potongan, ia mulai tahu mana yang tidak ia perlukan. Laporan bulanan yang tadinya wajib ternyata bisa menunggu karena formulir kertasnya masih dipakai. Pekerjaan yang dicoret sebelum ditulis adalah satu-satunya pekerjaan yang estimasinya selalu tepat.') },
      { id: 'diam', title: 'Harga diam naik setiap hari', body:
        p('Walaupun semua itu kamu lakukan, sesekali kamu tetap akan terlambat. Bagian yang bisa kamu kendalikan adalah kapan orang mengetahuinya.',
          'Di rapat pagi kamu ditanya kabar fitur yang dijanjikan Jumat. Kamu sudah tahu sejak kemarin bahwa Jumat tidak mungkin. "Masih jalan," jawabmu. Kalimat itu benar, dan semua orang di ruangan sekarang percaya pada hari yang sudah tidak kamu percayai. Rencana "nanti malam kukejar" biasanya berakhir dengan kesalahan orang mengantuk, yang dibayar keesokan paginya.') +
        dots('Harga kabar yang sama, beda hari', 'Pekerjaannya tetap sebesar itu. Yang membesar adalah tumpukan rencana di atasnya.',
          ['Selasa', 1, 'Manajer mengubah satu baris catatan.'],
          ['Rabu', 2, 'Tim lain menggeser jadwalnya.'],
          ['Kamis', 4, 'Janji ke pelanggan harus ditarik.'],
          ['Jumat', 5, 'Pelanggan tahu lebih dulu darimu.']) +
        p('Patokan waktunya jelas: begitu kamu sendiri tidak lagi percaya pada tanggalnya, kabari hari itu juga, walaupun perkiraan barunya masih kasar. Orang yang bicara di hari kedua sering dianggap lebih bisa diandalkan, meskipun tebakannya sama melesetnya denganmu.') },
      { id: 'kabar', title: 'Bawa pilihan bersama kabar buruknya', body:
        p('Sepuluh menit persiapan mengubah percakapannya. Tulis apa yang sudah jadi, apa yang belum, dan apa yang masih bisa terjadi pada tanggal semula. Lalu susun pesannya dari empat bagian.') +
        anatomy('Pesan yang mengabarkan keterlambatan', 'Contoh. Permintaan maaf boleh ada, asal tidak menggantikan keempat bagian ini.',
          ['Fitur alamat ganda mundur ke Kamis.', 'Apa yang mundur, dan ke kapan. Taruh paling depan.'],
          ['Ternyata label kotak makan menyimpan alamat sendiri.', 'Apa yang baru kamu ketahui, dalam satu kalimat.'],
          ['Senin tetap bisa jalan dengan tiga pesanan terpisah, atau kita mulai Kamis dengan fitur lengkap.', 'Pilihan yang masih ada. Penerimanya bisa memutuskan.'],
          ['Besok jam dua saya kabari lagi.', 'Kapan kabar berikutnya datang, supaya orang bisa berhenti bertanya.']) +
        p('Pilihan sementara sering punya biaya sendiri, misalnya tiga tagihan yang harus digabung manual oleh bagian keuangan. Sebutkan biaya itu di depan. Kalau kamu memang terlambat bicara, akui dalam satu kalimat, lalu lanjutkan ke pilihannya.',
          'Bersiaplah menerima kekesalan. Kabar yang rapi tidak menghapus akibatnya, dan orang mungkin bertanya lebih rinci kepadamu untuk beberapa waktu. Kepercayaan juga dikerjakan ulang sedikit demi sedikit.') },
      { id: 'batas', title: 'Kapan tidak perlu serapi ini', body:
        ul('Untuk pekerjaan satu jam atau yang sudah puluhan kali kamu lakukan, sebut saja angkanya.',
          'Kalau orang hanya bertanya "besar atau kecil?", jawab besar atau kecil.',
          'Pekerjaan mencari tahu, misalnya apakah sebuah layanan bisa dipakai, lebih cocok dibatasi waktunya: setengah hari, lalu lihat hasilnya.',
          'Perubahan data yang harus terjadi serentak lebih aman dirancang utuh sebelum dipotong.',
          'Mundur dua jam tanpa ada yang menunggu tidak perlu diumumkan. Ukurannya: adakah orang yang akan mengubah rencana kalau tahu?') +
        p('Satu peringatan tentang catatan waktu. Begitu catatan itu dipakai untuk membandingkan atau menilai orang, isinya berhenti jujur. Simpan untuk memperbaiki rencana.') },
      { id: 'sekarang', title: 'Kerjakan sekarang', body:
        p('Lihat pekerjaan yang sedang kamu pegang dan jawab dengan jujur: apakah kamu masih percaya pada tanggalnya?') +
        checks('Merapikan satu janji',
          'Tiga tiket terakhir sudah saya tulis perkiraan dan kenyataannya.',
          'Tanggal yang beredar punya dua ujung, dengan alasan di tiap ujungnya.',
          'Izin dan data dari tim lain sudah saya minta sebelum mulai.',
          'Potongan pertama bisa dicoba seseorang dalam satu atau dua hari.',
          'Kalau saya sudah tidak percaya tanggalnya, pesannya terkirim hari ini.') +
        p('Kalau tiketmu sekarang terasa membosankan, kemungkinan ukurannya sudah pas. Potongan demi potongan akan membawamu ke malam yang membuat banyak orang sulit tidur.') +
        next(s3, 'Part 3 dimulai pukul sebelas malam sebelum rilis, ketika kamu menemukan satu perubahan kecil lagi.') }
    ]
  },

  [s3]: {
    lead: 'Rilis adalah saat dugaanmu bertemu orang sungguhan. Siapkan jalan mundurnya sebelum berangkat, lalu siapkan dirimu untuk belajar dari cara mereka memakainya.',
    sections: [
      { id: 'malam', title: 'Pukul sebelas malam, satu perubahan lagi', body:
        p(`<em>Seri Membangun, Part 3 dari 3. Sebelumnya: ${go(s2, 'Part 2 tentang estimasi')}.</em>`,
          'Semua sudah siap. Besok pagi penjualan tiket dibuka, dan versi barumu harus ada sebelum itu. Kamu membuka aplikasi sekali lagi, sekadar memastikan, lalu melihat satu kursi yang seharusnya kosong tampak terisi. Penyebabnya ketemu dalam lima menit. Perbaikannya satu baris.',
          'Satu baris mudah dilihat. Jangkauannya tidak. Hitungan kursi yang sama mungkin dipakai laporan harian, layar petugas loket, dan pemeriksaan sebelum pembayaran. Siang hari kamu pasti akan mencarinya. Setelah dua belas jam bekerja, pertanyaan di kepalamu sudah berganti menjadi "kapan aku bisa pulang?"') +
        quad('Boleh dirilis malam ini?', 'Jumlah baris tidak muncul di peta ini, karena ia tidak menentukan risikonya.', ['Mudah mundur', 'Sulit mundur'], ['Dampak luas', 'Dampak sempit'],
          [['Tunggu pagi', 'Siapkan orang kedua dan angka yang dipantau.'],
            ['Berhenti dulu', 'Pecah perubahannya dan coba jalan mundurnya.'],
            ['Silakan', 'Salah teks di satu halaman bantuan.'],
            ['Tunggu pagi', 'Perubahan data untuk segelintir akun.']]) +
        p('Menunda sampai pagi tidak membutuhkan alat baru. Kodenya sama, layarnya sama, matamu saja yang berbeda. Sering kali itu cukup untuk melihat syarat yang semalam terasa benar.',
          'Menunda juga punya harga. Mungkin fitur itu sudah disebut di spanduk, dan petugas harus menjawab telepon orang yang menanyakannya sepanjang akhir pekan. Hitung kedua harganya dengan jujur: satu hari penjelasan yang tidak enak, dibandingkan dua penumpang yang memegang kursi yang sama.') },
      { id: 'mundur', title: 'Coba jalan mundurnya sebelum maju', body:
        p('Tanyakan ini kepada timmu: kalau besok pagi ternyata salah, bagaimana cara kembali? Kalau jawabannya "ada satu perintah, seingat saya", berarti belum ada yang tahu. Cara mundur yang belum pernah dicoba masih berupa harapan.',
          'Yang paling sering menutup jalan mundur adalah perubahan basis data. Misalnya versi baru mengganti nama kolom ' + c('kursi') + ' menjadi ' + c('nomor_kursi') + '. Begitu berganti, versi lama tidak bisa membaca tiket, jadi mengembalikan server justru memperburuk keadaan. Pecah perubahannya:') +
        fig('Mengganti nama kolom tanpa menutup pintu belakang', 'Selama kolom lama masih diisi, kamu bisa kembali ke versi sebelumnya.',
          row(node('Tambah kolom baru', 'Yang lama tetap ada'), arr(), node('Tulis ke keduanya', 'Versi baru dirilis', true), arr(), node('Salin data lama', 'Isi baris yang kosong'), arr(), node('Baca dari yang baru', 'Pantau hasilnya'), arr(), node('Hapus kolom lama', 'Di rilis berikutnya'))) +
        p('Satu langkah menjadi lima, tersebar di lebih dari satu rilis. Itu harga yang nyata. Bayarlah saat kesalahannya akan merugikan banyak orang, dan lewati untuk aplikasi kecil yang boleh berhenti sepuluh menit.',
          'Aplikasi mobile punya kesulitan tambahan: versi yang sudah terpasang di HP orang tidak bisa kamu tarik kembali. Kamu hanya bisa menghentikan peluncuran bertahap dan mengirim versi perbaikan. Karena itu, simpan fitur berisiko di balik saklar yang bisa dimatikan dari server.',
          'Tulis daftar periksa rilismu pada siang hari yang tenang, misalnya: tidak ada perubahan baru setelah pukul tiga sore, cara mundur sudah dicoba di server uji, dua orang siap selama dua jam pertama, dan angka penanda sehatnya sudah dipilih. Kalau pada hari rilis semuanya terasa membosankan, daftarnya bekerja.') },
      { id: 'toko', title: 'Ada orang yang harus menyetujui dulu', body:
        p('Kalau aplikasimu terbit di toko aplikasi, ada satu pembaca lagi sebelum pengguna: peninjau. Bayangkan email penolakan datang pada pagi hari pengumumanmu. Fitur daftar bersama katanya tidak ditemukan. Alasan izin mikrofon katanya tidak jelas. Reaksi pertamamu: peninjaunya salah paham.',
          'Sebelum membalas, pasang aplikasimu di HP yang belum pernah mengenalnya dan daftar dengan akun baru. Bisa jadi menu itu memang tersembunyi sampai seseorang menerima undangan pertama. Di HP-mu ia selalu tampak karena kamu sudah lama diundang. Peninjau tadi melaporkan dengan tepat apa yang dilihat setiap pengguna baru.',
          'Balasan yang baik pendek dan bisa diikuti:') +
        pre(`Terima kasih atas peninjauannya. Yang kami ubah:

1. Menu Daftar Bersama kini selalu tampak di layar utama.
2. Izin mikrofon baru diminta saat tombol suara ditekan,
   dengan alasan: "Mikrofon dipakai untuk mencatat belanjaan
   yang kamu sebutkan."

Cara mencoba Daftar Bersama:
Masuk dengan akun uji A -> Daftar Bersama -> "Belanja Mingguan"
Akun uji A dan B sudah saling terhubung (data di catatan peninjau).
Rekaman layar terlampir.`) +
        p('Lama peninjauan tidak bisa kamu tentukan, jadi beri tempat di jadwal. Kirim dulu, tunggu diterima, baru umumkan tanggalnya. Poster yang sudah dicetak lebih sulit ditarik daripada sebuah kalimat di grup.',
          `Baca pedomannya langsung dari sumbernya karena isinya berubah: ${ref('https://developer.apple.com/app-store/review/guidelines/', 'App Review Guidelines')} dari Apple dan ${ref('https://play.google/developer-content-policy/', 'Developer Program Policy')} dari Google Play. Aplikasi web yang kamu pasang sendiri tidak perlu kolom ini, tetapi mencobanya di HP asing tetap berguna.`) },
      { id: 'cara-lain', title: 'Mereka memakainya dengan cara lain', body:
        p('Versi barumu akhirnya di tangan orang. Lalu kamu melihat sesuatu yang aneh. Aplikasi jadwal les buatanmu punya kalender lengkap dengan pilihan warna, tetapi seorang guru menulis semua jadwalnya di kolom catatan: "Rab 4 ganti Kam 5".',
          'Dorongan pertamamu adalah membuat tutorial. Tahan, dan tanyakan hal yang berbeda.') +
        chat('Pertanyaan yang membuka cerita', 'Jawabannya jarang tentang tombol. Orang bercerita tentang keadaan di sekelilingnya.',
          { who: 'Pengguna', text: 'Saya tulis di catatan saja, lebih gampang.' },
          { who: 'Kamu', text: 'Waktu itu sedang mencoba apa?', me: true },
          { who: 'Pengguna', text: 'Orang tua murid menelepon minta pindah hari, saya sambil mengajar.' },
          { who: 'Kamu', text: 'Boleh saya lihat langsung sebentar?', me: true }) +
        p('Kalau kamu duduk di sebelahnya, selisihnya kelihatan. Mengetik di catatan butuh belasan detik dengan satu tangan. Memindahkan jadwal di kalender butuh menghapus, menambah, memilih jam, dan memilih warna. Kalendermu dirancang untuk orang yang sedang duduk tenang.',
          'Pengguna itu tidak tersesat. Ia membawa kebiasaan dari buku tulis yang sudah terbukti bertahun-tahun, dan sudah menggambar jalan yang ia butuhkan. Kamu bisa mengikutinya: biarkan ia mengetik seperti biasa, lalu tawarkan "Pindahkan ke Kamis pukul 17.00?" dengan satu ketukan.',
          'Tidak semua jalan pintas harus diikuti. Kalau baru satu orang yang melakukannya, catat dulu. Kalau jalannya berbahaya, misalnya beberapa orang berbagi satu kata sandi, sediakan jalan lain yang aman dan sama cepatnya.') },
      { id: 'angka', title: 'Unduhan naik, lalu siapa yang kembali?', body:
        p('Sehari setelah rilis kamu menyegarkan dasbor setiap beberapa menit. Angkanya naik dua. Kamu senang, tidak ada yang kamu kerjakan karenanya, lalu kamu menekannya lagi.',
          'Unduhan menghitung orang yang datang. Kegunaan terlihat dari orang yang kembali. Ambil satu kelompok yang mulai pada hari yang sama dan ikuti jejaknya.') +
        halve('Seratus orang pertama (contoh)', 'Grafik unduhan bisa terus menanjak sementara batang ini mengecil, karena pendatang baru menutupi yang pergi.',
          [100, 'Membuka satu resep di hari pertama'],
          [40, 'Membuka aplikasi lagi pada hari kedua'],
          [20, 'Masih membukanya pada hari keempat'],
          [9, 'Memasak lagi dalam tujuh hari']) +
        p('Apakah sembilan itu buruk? Kamu tidak bisa menjawabnya kalau tidak pernah menulis harapan sebelumnya. Orang tidak memasak resep baru setiap hari, tetapi aplikasi absensi yang dibuka sembilan dari seratus karyawan jelas bermasalah. Tulis kalimat ini sebelum rilis: "Orang ini berhasil kalau ia ____ lagi dalam ____ hari."',
          'Angka juga tidak menyebutkan alasan. Alasan biasanya ditulis oleh orang yang hampir bertahan, sering kali di ulasan yang kamu hindari. "Resepnya enak, tapi layar HP mati terus waktu tangan saya penuh kunyit" memberimu lebih banyak pekerjaan yang jelas daripada sepuluh pujian dari teman.',
          'Coba ulangi keadaan yang ia ceritakan. Masaklah sesuatu sambil memakai aplikasimu, dan layarnya akan mati saat tanganmu kotor. Perbaikannya pun perlu dipikirkan akibatnya: layar yang selalu menyala menghabiskan baterai, jadi cukup jaga ia menyala di halaman memasak, lalu kembalikan ke normal setelah lama tidak disentuh.') },
      { id: 'minggu-pertama', title: 'Rencana tujuh hari pertama', body:
        p('Tulis rencananya sebelum menekan tombol rilis, saat kamu belum dikuasai rasa cemas atau senang.') +
        story('Tujuh hari setelah rilis', 'Fitur besar berikutnya menunggu. Kamu sedang belajar dari yang baru saja keluar.',
          { at: 'Jam 0–2', title: 'Jaga kesehatannya', text: 'Pantau error, pembayaran gagal, dan laporan macet. Unduhan boleh menunggu.', tag: 'berdua', mood: 'down' },
          { at: 'Hari 1', title: 'Tutup dasbornya', text: 'Lihat satu angka, sekali sehari, pada jam yang tetap.', mood: 'up' },
          { at: 'Hari 2–3', title: 'Dengarkan', text: 'Baca semua ulasan dan temui satu orang yang benar-benar memakainya.' },
          { at: 'Hari 4–6', title: 'Kerjakan satu masukan', text: 'Pilih yang menghalangi orang menuntaskan urusannya.', tag: 'satu saja', mood: 'up' },
          { at: 'Hari 7', title: 'Tulis yang dipelajari', text: 'Cocokkan dengan harapan awal, lalu putuskan langkah berikutnya.' }) +
        p('Memilih satu berarti menunda yang lain, termasuk pekerjaan rekan yang sudah setengah jadi. Akui itu terang-terangan. Kalau angkanya kemudian membaik, catat juga kemungkinan lain, misalnya musim liburan. Perbaikan yang kebetulan bertepatan mudah sekali terlihat seperti sebab.') },
      { id: 'batas', title: 'Kapan boleh lebih santai', body:
        ul('Alat internal untuk lima orang tidak butuh migrasi lima langkah. Kabari mereka, matikan sebentar, lalu nyalakan lagi.',
          'Kalau penggunamu baru sepuluh orang, lupakan persentase. Telepon mereka satu per satu.',
          'Kalau tim sudah merilis berkali-kali sehari dengan pemeriksaan otomatis dan pemulihan cepat, aturan "tidak setelah pukul tiga" mungkin tidak perlu. Aturan itu melindungi tim yang jalan mundurnya masih manual.',
          'Perbaikan darurat saat layanan mati punya aturan sendiri. Pulihkan dulu, rapikan kemudian.') },
      { id: 'penutup', title: 'Tiga jarak, satu halaman', body:
        p('Prolog seri ini menyebut tiga jarak. Sekarang kamu punya alat untuk masing-masing, dan ketiganya saling menopang. Baca dari bawah.') +
        stack('Dari permintaan sampai pemakaian', 'Lapisan atas mewarisi kesalahan lapisan di bawahnya.',
          { name: 'Rilis', does: 'Jalan mundur dicoba, pengguna ditonton, satu angka dipilih.', without: 'kamu tahu jumlah pendatang, tetapi tidak tahu apa yang tertolong.' },
          { name: 'Estimasi', does: 'Rentang jujur, potongan kecil, kabar buruk datang awal.', without: 'fitur yang tepat datang sebagai kejutan yang terlambat.' },
          { name: 'Kebutuhan', does: 'Kejadian terakhir ditanyakan, alur digambar, arti selesai disepakati.', without: 'kamu merilis hal yang salah dengan sangat rapi.' }) +
        checks('Sebelum menekan tombol rilis',
          'Cara mundur sudah dicoba, dan ada yang menuliskannya.',
          'Versi lama masih bisa membaca basis data yang baru.',
          'Saya memasangnya di HP asing dengan akun baru.',
          'Tanggal diumumkan setelah versinya diterima toko aplikasi.',
          'Kalimat "berhasil kalau ia ____ lagi dalam ____ hari" sudah terisi.',
          'Minggu setelah rilis punya ruang untuk satu masukan.') +
        p('Membawa semua kebiasaan sekaligus membuat semuanya cepat ditinggalkan. Lingkari satu yang akan menolong rilis terakhirmu, pakai pada rilis berikutnya, dan simpan kalau ia benar-benar mengubah keputusanmu.',
          `Ingin mengulang dari awal? ${go(s0, 'Kembali ke prolog')}. Kalau aplikasimu sudah dipakai orang, cepat atau lambat akan datang laporan yang cuma berbunyi "error".`) +
        next('memperbaiki-0-prolog', 'Seri Memperbaiki, tentang mencari sebab ketika sesuatu rusak di tempat yang tidak bisa kamu lihat.') }
    ]
  }
};

// ───────────────────────────── Decks ─────────────────────────────

const cover = (label: string, title: string, message: string, points: string[]): DeckSlide =>
  ({ layout: 'cover', subtitle: `Seri Membangun · ${label}`, title, message, points });

export const deckSlides: Record<string, DeckSlide[]> = {
  [s0]: [
    cover('Prolog', 'Kode Jalan, Pekerjaan Belum Selesai', 'Untuk kamu yang pernah melihat tiket "selesai" kembali tiga kali dalam satu minggu.', ['Tiga jarak yang menentukan.', 'Tiga part lanjutan membahas tiap jarak.']),
    { layout: 'bullets', subtitle: 'Situasinya', title: 'Aneh, di Tempat Saya Jalan', message: 'Kalimat itu jujur. Ia hanya menjawab pertanyaan yang tidak ditanyakan pengguna.', points: ['Selasa: layar menampilkan data lama.', 'Rabu: kasus yang belum pernah dicoba.', 'Jumat: tim lain tidak melihat perubahannya.', 'Tiga kali "selesai", semuanya ditulis dengan yakin.'] },
    { layout: 'split', subtitle: 'Dua dunia', title: 'Laptopmu Terlalu Rapi', leftTitle: 'Di mejamu', leftPoints: ['Akun lama, data lengkap.', 'Internet stabil.', 'Hafal letak menu.'], rightTitle: 'Di tangan pengguna', rightPoints: ['Akun baru, daftar kosong.', 'Sinyal satu garis.', 'Sambil menjepit telepon.'] },
    { layout: 'cards', subtitle: 'Inti seri', title: 'Tiga Jarak yang Harus Diperpendek', message: 'Mengetik lebih cepat tidak menutup satu pun dari ketiganya.', cards: [
      { title: 'Permintaan ke kebutuhan', desc: 'Minta tombol Batal, padahal alamatnya salah.', icon: '1' },
      { title: 'Rencana ke hari biasa', desc: 'Dua hari mulus yang jarang terjadi.', icon: '2' },
      { title: 'Rilis ke pemakaian', desc: 'Unduhan naik, sedikit yang kembali.', icon: '3' }] },
    { layout: 'bullets', subtitle: 'Kenapa lebih awal', title: 'Pertanyaan yang Sama, Harga Berbeda', message: 'Semakin awal jaraknya diperpendek, semakin murah perbaikannya.', points: ['Sebelum mulai: satu pesan.', 'Di tengah jalan: beberapa berkas.', 'Setelah rilis: migrasi dan permintaan maaf.'] },
    { layout: 'cards', subtitle: 'Kebiasaan', title: 'Satu Gerakan yang Diulang', message: 'Tulis dugaan, pertemukan dengan kenyataan, ubah yang perlu.', cards: [
      { title: 'Tebak dan tanya', desc: 'Cari kejadian terakhir atau catatan lama.', icon: '1' },
      { title: 'Potong', desc: 'Buat bagian terkecil yang bisa dicoba.', icon: '2' },
      { title: 'Tonton', desc: 'Lihat orang memakainya tanpa dibantu.', icon: '3' },
      { title: 'Ubah', desc: 'Perbaiki dugaannya, baru kodenya.', icon: '4' }] },
    { layout: 'bullets', subtitle: 'Yang tidak masuk log', title: 'Duduk Diam di Sebelah Pengguna', message: 'Langkah yang paling sering dilewati karena rasanya canggung.', points: ['Tangkapan layar "buat jaga-jaga": ia tidak yakin.', 'Nama disalin ke kertas: layarnya tidak memberi tahu.', 'Tombol ditekan dua kali: tidak ada tanggapan.'] },
    { layout: 'cards', subtitle: 'Peta seri', title: 'Hidup Sebuah Fitur', message: 'Masuk dari titik yang sedang kamu alami.', cards: [
      { title: 'Kebutuhan', desc: 'Sebelum kode: apa yang sebenarnya diminta.', icon: '1' },
      { title: 'Estimasi', desc: 'Selama kode: janji yang bisa ditepati.', icon: '2' },
      { title: 'Rilis', desc: 'Setelah kode: bertemu orang sungguhan.', icon: '3' }] },
    { layout: 'bullets', subtitle: 'Mulai sekarang', title: 'Lima Menit dengan Satu Tiket', message: 'Pertanyaan yang tidak bisa kamu jawab menunjukkan jarak terlebarmu.', points: ['Kejadian apa yang memicu permintaan ini?', 'Siapa yang menyusun rencana di atas tanggalnya?', 'Apa yang ia lakukan setelah fiturnya jadi?', 'Lanjut ke Part 1: Kebutuhan.'] }
  ],
  [s1]: [
    cover('Part 1 dari 3', 'Kebutuhan di Balik Kata "Cuma"', 'Permintaan pendek sudah lengkap bendanya dan belum lengkap alasannya.', ['Dari pesan satu kalimat.', 'Sampai arti selesai yang disepakati.']),
    { layout: 'bullets', subtitle: 'Pintu dan ruangan', title: 'Satu Tombol Batal', message: 'Tombolnya satu jam. Ruangan di belakangnya yang menentukan ukuran pekerjaan.', points: ['Uang yang sudah dibayar kembali ke mana?', 'Stok dan voucher dipulihkan atau tidak?', 'Masih boleh setelah barang dikemas?', 'Siapa saja yang boleh menekan?'] },
    { layout: 'split', subtitle: 'Bertanya', title: 'Tanyakan Kejadian Terakhir', leftTitle: 'Yang diminta', leftPoints: ['Tombol Batal.', 'Pengembalian uang.', 'Hitung ulang stok.'], rightTitle: 'Yang dibutuhkan (contoh)', rightPoints: ['Alamat salah ketik.', 'Tombol Ubah alamat.', 'Hanya sebelum dikemas.'] },
    { layout: 'cards', subtitle: 'Alur', title: 'Gambar Jalan Pulangnya', message: 'Kalau putus di sini: apa yang dilihat pengguna, dan apa yang sudah berubah di data?', cards: [
      { title: 'Berangkat', desc: 'Layar, jaringan, server, basis data.', icon: '1' },
      { title: 'Data berubah', desc: 'Jadwal tersimpan, pengguna belum tahu.', icon: '2' },
      { title: 'Pulang', desc: 'Jawaban hilang, layar diam, tombol ditekan lagi.', icon: '3' }] },
    { layout: 'code', subtitle: 'Permintaan ganda', title: 'Satu Niat, Satu Nomor', message: 'Kunci tombol di layar, lalu pasang lapis kedua di server.', code: `POST /jadwal
Idempotency-Key: 7f3c9a52-...

belum ada   -> buat jadwal, simpan jawaban
sudah ada   -> kirim ulang jawaban lama
isi berbeda -> tolak` },
    { layout: 'cards', subtitle: 'Layar', title: 'Satu Layar, Empat Keadaan', message: 'Pengguna baru bertemu keadaan kosong lebih dulu.', cards: [
      { title: 'Memuat', desc: 'Tunjukkan bahwa jawaban sedang diambil.', icon: '1' },
      { title: 'Kosong', desc: 'Tunjukkan langkah pertama.', icon: '2' },
      { title: 'Gagal', desc: 'Jelaskan, lalu beri tombol Coba lagi.', icon: '3' },
      { title: 'Terisi', desc: 'Uji dengan satu isi dan seribu isi.', icon: '4' }] },
    { layout: 'bullets', subtitle: 'Garis akhir', title: 'Selesai Menurut Siapa?', message: 'Semua orang memakai kata yang sama di rapat, dengan arti berbeda.', points: ['Kamu: kode digabung, tidak ada error.', 'Penguji: skenario gagal sudah dicoba.', 'Petugas: terlihat di layarnya.', 'Pengguna: yakin urusannya beres.'] },
    { layout: 'bullets', subtitle: 'Definisi selesai', title: 'Lima Baris, Ya atau Tidak', message: 'Sepakati dengan orang yang terdampak, tempel di setiap tiket.', points: ['Dicoba di perangkat orang lain.', 'Dicoba saat gagal dan tanpa internet.', 'Ada kepastian di layar.', 'Petugas yang terdampak sudah melihatnya.', 'Dicoba orang yang tidak ikut membuat.'] },
    { layout: 'split', subtitle: 'Batas', title: 'Kapan Cara Ini Berlebihan', leftTitle: 'Langsung kerjakan', leftPoints: ['Salah ketik.', 'Tombol yang hanya membuka halaman.', 'Purwarupa yang akan dibuang.'], rightTitle: 'Gali dulu', rightPoints: ['Mengubah data.', 'Menyentuh uang.', 'Mengubah pekerjaan orang lain.'] },
    { layout: 'bullets', subtitle: 'Kerjakan sekarang', title: 'Ambil Satu Permintaan "Cuma"', message: 'Satu pertanyaan bisa membuat hasilnya lebih kecil dan lebih berguna.', points: ['Tanyakan kejadian terakhirnya.', 'Gambar alur dan jalan pulangnya.', 'Coba dengan akun baru dan internet mati.', 'Lanjut ke Part 2: Estimasi.'] }
  ],
  [s2]: [
    cover('Part 2 dari 3', 'Estimasi dan Janji', 'Angka yang kamu ucapkan sambil berdiri akan menjadi jadwal orang lain.', ['Rentang yang jujur.', 'Kabar buruk yang datang awal.']),
    { layout: 'bullets', subtitle: 'Refleks', title: '"Dua Hari Juga Beres"', message: 'Angka itu keluar karena diam terasa seperti tanda tidak mampu.', points: ['Kodenya belum dibuka.', 'Pihak luar belum ditanya.', 'Gantinya: "Saya cek dulu, sore ini saya kabari."'] },
    { layout: 'split', subtitle: 'Catatan lama', title: 'Ingatan Optimis, Catatan Tidak', leftTitle: 'Perkiraan (contoh)', leftPoints: ['Cetak nota: 1 hari.', 'Stok: 2 hari.', 'Ganti foto: setengah hari.'], rightTitle: 'Kenyataan', rightPoints: ['Cetak nota: 3 hari.', 'Stok: 5 hari.', 'Ganti foto: 2 hari.'] },
    { layout: 'cards', subtitle: 'Rentang', title: 'Dua Ujung dan Satu Waktu Kabar', message: '"Tiga hari kalau lancar, enam kalau diminta dokumen. Kamis saya tahu yang mana."', cards: [
      { title: 'Ujung pendek', desc: 'Syarat supaya semuanya lancar.', icon: '1' },
      { title: 'Ujung panjang', desc: 'Hal yang paling mungkin salah.', icon: '2' },
      { title: 'Titik kepastian', desc: 'Kapan rentangnya menyempit.', icon: '3' }] },
    { layout: 'bullets', subtitle: 'Kerja tak terlihat', title: 'Struk Satu Hari Kerja', message: 'Contoh: delapan jam, dua di antaranya untuk menulis kode.', points: ['Rapat, memeriksa kode, membantu rekan.', 'Mengurus izin dan menunggu jawaban.', 'Catat lima hari, lalu ubah satu hal.', 'Masukkan ke rencana, jangan disembunyikan.'] },
    { layout: 'split', subtitle: 'Memotong tugas', title: 'Menurut Hasil yang Bisa Dicoba', leftTitle: 'Lapisan kode', leftPoints: ['Semua tabel.', 'Semua fungsi server.', 'Semua layar.'], rightTitle: 'Hasil', rightPoints: ['Lihat sisa pinjaman.', 'Catat satu pembayaran.', 'Setujui satu pengajuan.'] },
    { layout: 'bullets', subtitle: 'Ukuran pas', title: 'Tiga Pertanyaan untuk Satu Tiket', message: 'Kalau tiketnya terasa membosankan, kemungkinan ukurannya sudah pas.', points: ['Selesai dalam satu hari biasa?', 'Bisa dicoba seseorang setelah jadi?', 'Bisa dijelaskan tanpa kata "dan"?'] },
    { layout: 'cards', subtitle: 'Terlambat', title: 'Harga Diam Naik Setiap Hari', message: 'Begitu kamu tidak percaya tanggalnya, kabari hari itu juga.', cards: [
      { title: 'Selasa', desc: 'Satu baris catatan berubah.', icon: '1' },
      { title: 'Rabu', desc: 'Tim lain menggeser jadwal.', icon: '2' },
      { title: 'Kamis', desc: 'Janji ke pelanggan ditarik.', icon: '3' }] },
    { layout: 'bullets', subtitle: 'Kabar buruk', title: 'Empat Bagian Pesannya', message: 'Datang membawa pilihan, supaya penerimanya bisa memutuskan.', points: ['Apa yang mundur, dan ke kapan.', 'Apa yang baru kamu ketahui.', 'Pilihan yang masih ada, beserta biayanya.', 'Kapan kabar berikutnya.'] },
    { layout: 'bullets', subtitle: 'Kerjakan sekarang', title: 'Masih Percaya Tanggalnya?', message: 'Kalau tidak, kirim empat bagian tadi sebelum pulang.', points: ['Tulis perkiraan dan kenyataan tiga tiket terakhir.', 'Minta izin dan data sebelum mulai.', 'Buat potongan pertama yang bisa dicoba.', 'Lanjut ke Part 3: Rilis.'] }
  ],
  [s3]: [
    cover('Part 3 dari 3', 'Rilis dan Hari-Hari Setelahnya', 'Saat dugaanmu bertemu orang sungguhan.', ['Siapkan jalan mundur.', 'Lalu belajar dari pemakaian.']),
    { layout: 'bullets', subtitle: 'Pukul sebelas malam', title: 'Satu Baris, Pasti Aman?', message: 'Ukuran perubahan mudah dilihat. Jangkauannya tidak.', points: ['Siapa lagi yang memakai hitungan ini?', 'Bagaimana cara kembali kalau salah?', 'Belum tahu jawabannya: tunggu pagi.'] },
    { layout: 'cards', subtitle: 'Jalan mundur', title: 'Ganti Nama Kolom, Bertahap', message: 'Selama kolom lama masih diisi, kamu bisa kembali.', cards: [
      { title: 'Tambah', desc: 'Kolom baru, yang lama tetap ada.', icon: '1' },
      { title: 'Tulis dan salin', desc: 'Isi keduanya, lalu lengkapi data lama.', icon: '2' },
      { title: 'Pindah', desc: 'Baca dari yang baru dan pantau.', icon: '3' },
      { title: 'Hapus', desc: 'Di rilis berikutnya, setelah terbukti.', icon: '4' }] },
    { layout: 'bullets', subtitle: 'Daftar periksa', title: 'Ditulis Siang Hari yang Tenang', message: 'Kalau hari rilis terasa membosankan, daftarnya bekerja.', points: ['Tidak ada perubahan baru setelah pukul tiga.', 'Cara mundur sudah dicoba di server uji.', 'Dua orang siap dua jam pertama.', 'Penanda sehatnya sudah dipilih.'] },
    { layout: 'split', subtitle: 'Toko aplikasi', title: 'Ditolak? Coba di HP Asing', leftTitle: 'Reaksi pertama', leftPoints: ['"Peninjaunya salah paham."', '"Menunya jelas ada."', 'Balas dengan nada kesal.'], rightTitle: 'Yang menolong', rightPoints: ['Akun baru, HP baru.', 'Satu perbaikan per temuan.', 'Akun uji, langkah, rekaman.'] },
    { layout: 'code', subtitle: 'Balasan', title: 'Pendek dan Bisa Diikuti', message: 'Umumkan tanggal setelah versinya diterima.', code: `1. Yang diubah, satu baris per temuan
2. Langkah mencoba, bernomor
3. Akun uji yang datanya sudah terisi
4. Rekaman layar dari HP yang bersih` },
    { layout: 'bullets', subtitle: 'Cara lain', title: '"Waktu Itu Sedang Mencoba Apa?"', message: 'Pengguna yang menulis jadwal di kolom catatan sedang menggambar rancanganmu berikutnya.', points: ['Duduk di sebelahnya tanpa membantu.', 'Bandingkan waktu jalannya dan jalanmu.', 'Berbahaya? Sediakan jalan aman yang sama cepat.'] },
    { layout: 'split', subtitle: 'Satu angka', title: 'Yang Datang dan yang Kembali', leftTitle: 'Enak dilihat', leftPoints: ['Jumlah unduhan.', 'Bintang lima dari teman.', 'Grafik yang menanjak.'], rightTitle: 'Memberi pekerjaan', rightPoints: ['Orang yang kembali.', 'Ulasan yang kamu hindari.', 'Harapan yang ditulis di awal.'] },
    { layout: 'cards', subtitle: 'Tujuh hari', title: 'Rencana Setelah Rilis', message: 'Tulis sebelum menekan tombol, saat kamu masih tenang.', cards: [
      { title: 'Dua jam pertama', desc: 'Pantau error dan pembayaran gagal.', icon: '1' },
      { title: 'Hari 1 sampai 3', desc: 'Satu angka sehari, baca semua ulasan.', icon: '2' },
      { title: 'Hari 4 sampai 7', desc: 'Kerjakan satu masukan, tulis hasilnya.', icon: '3' }] },
    { layout: 'bullets', subtitle: 'Penutup seri', title: 'Tiga Jarak, Satu Halaman', message: 'Lingkari satu kebiasaan dan pakai pada rilis berikutnya.', points: ['Kebutuhan: tanyakan kejadian terakhir.', 'Estimasi: kabari selagi masih murah.', 'Rilis: coba mundur sebelum maju.', 'Berikutnya: Seri Memperbaiki.'] }
  ]
};

// ───────────────────────────── Carousels ─────────────────────────────

const slide = (label: string, title: string, body: string, extra: Partial<PostSlide> = {}): PostSlide =>
  ({ num: '', label, title, body, theme: 'white', ...extra });

export const postSlides: Record<string, PostSlide[]> = {
  [s0]: [
    slide('Membangun · Prolog', 'Kodenya jalan. Kenapa tiketnya kembali?', 'Senin kamu tulis "selesai". Selasa, Rabu, dan Jumat tiket yang sama muncul lagi. Geser →'),
    slide('Dua dunia', 'Laptopmu terlalu rapi', 'Pengguna membuka aplikasimu di dunia lain.', { bullets: ['Akun baru, semua daftar kosong.', 'Sinyal satu garis.', 'Menu tersembunyi dianggap tidak ada.'] }),
    slide('Jarak pertama', 'Permintaan dan kebutuhan', 'Orang meminta tombol Batal. Yang ia perlukan ternyata memperbaiki alamat yang salah ketik.'),
    slide('Jarak kedua', 'Rencana dan hari biasa', 'Dua hari terdengar masuk akal kalau tidak ada rapat, izin yang tertahan, dan data yang bentuknya aneh.'),
    slide('Jarak ketiga', 'Rilis dan pemakaian', 'Unduhan naik terus, sementara sedikit yang membukanya lagi. Grafiknya tidak memberi tahu alasannya.'),
    slide('Satu gerakan', 'Uji dugaanmu selagi murah', 'Putaran pendek membuat salah tebak tetap murah.', { bullets: ['Tulis dugaannya.', 'Tanya atau buka catatan lama.', 'Buat bagian terkecil yang bisa dicoba.', 'Tonton orang memakainya.'] }),
    slide('Simpan ini', 'Mulai dari satu tiket di depanmu', 'Prolog lengkap dan peta tiga part lanjutannya ada di blog. Part 1 mulai dari kata "cuma".', { theme: 'black' })
  ],
  [s1]: [
    slide('Membangun · 1/3', '"Cuma tambah tombol, kan?"', 'Kata "cuma" biasanya diucapkan orang yang belum melihat ruangan di balik pintunya. Geser →'),
    slide('Di balik tombol', 'Satu tombol Batal membawa rombongan', 'Yang ikut berubah bersamanya:', { bullets: ['Uang yang harus dikembalikan.', 'Stok dan voucher yang dipulihkan.', 'Batas waktu dan hak akses.'] }),
    slide('Satu pertanyaan', 'Kejadian apa yang terakhir memicunya?', '"Kenapa" dijawab dengan pendapat. Kejadian dijawab dengan cerita, dan masalah aslinya ada di dalam cerita.'),
    slide('Jalan pulang', 'Data berubah, layarnya diam', 'Permintaan sampai, jawabannya hilang di jalan. Pengguna menekan lagi, dan kini ia memegang tiga jadwal dokter.'),
    slide('Empat keadaan', 'Layar yang lupa didesain', 'Buat akun baru, lalu buka semua menu.', { bullets: ['Memuat: tunjukkan sedang diambil.', 'Kosong: tunjukkan langkah pertama.', 'Gagal: beri tombol Coba lagi.', 'Terisi: uji satu isi dan seribu isi.'] }),
    slide('Arti selesai', 'Selesai menurut siapa?', 'Kamu mendengar "kode digabung". Petugas mendengar "sudah ada di layarku". Sepakati lima baris yang bisa dijawab ya atau tidak.'),
    slide('Simpan ini', 'Tanya dulu, baru bilang "bisa"', 'Daftar periksa dan contoh lengkapnya ada di catatan Part 1. Berikutnya: estimasi.', { theme: 'black' })
  ],
  [s2]: [
    slide('Membangun · 2/3', '"Dua hari juga beres"', 'Kamu mengucapkannya sambil berdiri. Malamnya, angka itu sudah menjadi jadwal orang lain. Geser →'),
    slide('Catatan lama', 'Ingatanmu optimis, catatanmu tidak', 'Tulis perkiraan dan kenyataan dari empat tiket terakhir. Kalau semuanya kependekan, kamu baru menemukan polanya.'),
    slide('Rentang', 'Dua ujung dan satu waktu kabar', '"Tiga hari kalau pendaftarannya lancar, enam kalau diminta dokumen. Kamis sore saya tahu yang mana."'),
    slide('Struk harimu', 'Delapan jam, sepuluh baris kode', 'Jam yang jarang masuk rencana:', { bullets: ['Memeriksa kode rekan.', 'Mengurus izin, lalu menunggu.', 'Membantu orang yang macet.'] }),
    slide('Potongan', 'Potong sampai terasa membosankan', 'Uji ukuran tiketmu:', { bullets: ['Selesai dalam satu hari biasa?', 'Bisa dicoba seseorang?', 'Bisa dijelaskan tanpa kata "dan"?'] }),
    slide('Kabar buruk', 'Terlambat? Bicara di hari kedua', 'Isi pesannya empat bagian:', { bullets: ['Apa yang mundur, dan ke kapan.', 'Apa yang baru kamu ketahui.', 'Pilihan yang masih ada.', 'Kapan kabar berikutnya.'] }),
    slide('Simpan ini', 'Masih percaya pada tanggalmu?', 'Kalau tidak, kabari hari ini. Contoh pesan lengkapnya ada di catatan Part 2.', { theme: 'black' })
  ],
  [s3]: [
    slide('Membangun · 3/3', 'Pukul 23.00: "satu perubahan lagi"', 'Cuma satu baris. Kamu melihat ukurannya, tetapi belum melihat siapa saja yang memakainya. Geser →'),
    slide('Jalan mundur', 'Kalau besok salah, bagaimana kembali?', 'Cara mundur yang belum pernah dicoba masih berupa harapan. Coba di server uji, lalu tulis langkahnya.'),
    slide('Toko aplikasi', 'Ditolak? Pinjam HP orang lain', 'Pasang dari awal dengan akun baru. Mungkin menu yang "jelas ada" itu memang hanya terlihat olehmu.'),
    slide('Cara lain', '"Waktu itu sedang mencoba apa?"', 'Jadwal ditulis di kolom catatan karena teleponnya berdering dan muridnya menunggu. Kalendermu butuh dua tangan.'),
    slide('Satu angka', 'Unduhan naik. Siapa yang kembali?', 'Isi kalimat ini sebelum rilis: "Orang ini berhasil kalau ia ____ lagi dalam ____ hari."'),
    slide('Tujuh hari', 'Rencana setelah rilis', 'Tulis saat kamu masih tenang.', { bullets: ['Dua jam pertama: jaga error.', 'Satu angka, sekali sehari.', 'Satu masukan yang dikerjakan.', 'Fitur besar menunggu.'] }),
    slide('Simpan ini', 'Rilis yang baik terasa membosankan', 'Daftar periksa dan penutup seri ada di catatan Part 3. Setelah ini: Seri Memperbaiki.', { theme: 'black' })
  ]
};
