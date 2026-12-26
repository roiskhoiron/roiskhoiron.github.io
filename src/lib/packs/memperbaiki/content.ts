// Bodies of "Seri Memperbaiki" (see meta.ts). The points come from the owner's content plan (weeks 14-26);
// situations and numbers in the text are examples. Illustrations use the helpers in blog-html.ts.
import type { DeckSlide, PostSlide } from '../../data';
import {
  p, ul, ol, b, c, pre, quote, table, fig, node, arr, row, loop, story, hub, vs, checks,
  chat, iceberg, screens, range, halve, quad, cycle, anatomy, receipt, dots, type Full
} from '../../blog-html';
import { parts } from './meta';

const [s0, s1, s2, s3] = parts.map((x) => x.slug);
const go = (slug: string, label: string) => `<a href="#blog/${slug}">${label}</a>`;
const next = (slug: string, text: string) => p(`${b('Berikutnya:')} ${text} ${go(slug, 'Lanjut baca →')}`);

// ───────────────────────────── Blog ─────────────────────────────

export const noteBodies: Record<string, Full> = {
  [s0]: {
    lead: 'Memperbaiki software jarang gagal karena kamu kurang pintar membaca kode; ia lebih sering gagal karena kamu membuka kode terlalu cepat.',
    sections: [
      { id: 'pesan-masuk', title: 'Sebuah pesan masuk', body:
        p('Kamu baru duduk, kopi masih panas, lalu ponselmu bergetar. Isinya satu kata: "Error."',
          'Tidak ada tangkapan layar atau keterangan halaman mana. Kamu membuka aplikasinya di ponsel sendiri, menekan beberapa tombol, dan semuanya berjalan baik. Tanganmu mulai mengetik "Di tempatku normal", sementara kepalamu sudah menebak: pasti soal jaringan, atau pasti perubahan kemarin.',
          'Hampir setiap orang yang menulis software kenal momen ini. Yang kamu lakukan pada menit-menit berikutnya sangat menentukan apakah bug itu selesai sore ini, atau kembali lagi bulan depan dengan pelapor yang berbeda.') +
        iceberg('Di bawah satu kata "Error"', 'Pelapor hanya melihat puncaknya. Sisanya harus kamu tanyakan.', '"Error"',
          'Apa yang sedang ia kerjakan', 'Perangkat dan setelannya', 'Urutan tombol yang ditekan', 'Orang lain yang juga kena', 'Yang berubah sejak kemarin') +
        p('Seri ini membahas pekerjaan di bawah permukaan itu: menggali laporan, menenangkan gangguan, dan mencari penyebab sampai benar-benar ketemu. Kalau kamu mengikuti urutannya dari awal, ini lanjutan alami dari ' + go('membangun-0-prolog', 'Seri Membangun') + '. Fiturnya sudah dirilis, sekarang dunia nyata mulai menjawab.') },
      { id: 'refleks', title: 'Refleks yang terasa cepat', body:
        p('Saat ada yang rusak, diam terasa salah. Jadi kita bergerak. Kita menyarankan pasang ulang, mengubah satu baris yang mencurigakan, menyalakan ulang server. Setiap gerakan memberi rasa bahwa sesuatu sedang dikerjakan.',
          'Masalahnya, sebagian gerakan itu menghapus jejak. Memasang ulang aplikasi bisa ikut menghapus data lokal yang belum terkirim. Menyalakan ulang server bisa menghilangkan keadaan yang justru menjelaskan gangguannya. Mengubah kode sebelum tahu penyebabnya memindahkan titik awal, sehingga kamu tidak lagi tahu seperti apa bug aslinya.',
          'Coba hitung ongkos satu saran yang kelihatannya gratis.') +
        receipt('Nota untuk "coba dipasang ulang"', 'Contoh. Kamu mengetiknya lima detik, pelapor yang membayar sisanya.', 'satu petunjuk kecil',
          ['Waktu pelapor', '20 menit'], ['Kuota unduh ulang', 'milik pelapor'], ['Mencari kata sandi lama', 'kesal'], ['Data lokal belum terkirim', 'bisa hilang'], ['Penyebab yang ditemukan', 'belum ada']) +
        p('Saran pasang ulang kadang memang tepat, misalnya ketika kamu sudah tahu data lokalnya rusak dan isinya aman di server. Bedanya ada pada urutan: tahu dulu, baru menyarankan.') },
      { id: 'tesis', title: 'Lihat lebih dulu, ubah belakangan', body:
        p('Kalau seluruh seri ini harus diringkas, isinya begini: ' + b('perbaikan yang baik dimulai dari pengamatan yang baik.') + ' Kode baru disentuh setelah kamu punya sesuatu yang bisa diamati berulang kali.',
          'Terdengar lambat, padahal justru menghemat. Bug yang bisa dimunculkan kapan saja memberi jawaban ya atau tidak untuk setiap dugaan. Bug yang hanya pernah kamu dengar ceritanya memberi jawaban "mungkin", dan kata itu bisa menghabiskan satu minggu.') +
        vs('Dua cara menyambut laporan yang sama', 'Refleks', 'Cara yang lebih tenang',
          ['"Di tempatku normal"', '"Keadaan ini bisa kucoba di mana?"'],
          ['Semua orang membuka kode', 'Satu orang mengatur, dampaknya diukur dulu'],
          ['Diam sampai yakin', 'Mengabarkan hal yang sudah pasti'],
          ['Mengubah beberapa hal sekaligus', 'Satu perubahan, satu pengamatan'],
          ['Gejalanya hilang, tiket ditutup', 'Ada tes yang gagal sebelum perbaikan']) +
        p('Kolom kanan tidak menuntut bakat khusus. Semuanya kebiasaan, dan kebiasaan bisa dilatih pada bug kecil sebelum kamu membutuhkannya pada gangguan besar.',
          'Ada satu penghalang yang jarang dibicarakan, yaitu rasa malu. Bug di kodemu terasa seperti nilai merah di rapor, jadi kamu ingin ia cepat hilang, kalau bisa sebelum orang lain tahu. Dorongan itu punya akibat teknis: keterangan penting tidak disebut, perbaikan dibuat terburu-buru, dan tiketnya ditutup dengan kalimat samar.',
          'Padahal bug adalah keadaan normal untuk software yang dipakai orang. Yang membedakan tim yang sehat adalah seberapa cepat informasinya beredar. Menyebut "ini dari perubahanku" lebih awal sering memangkas pencarian lebih banyak daripada alat apa pun.') },
      { id: 'tiga-pertanyaan', title: 'Tiga pertanyaan sebelum menyentuh kode', body:
        p('Laporan datang dalam segala bentuk, tetapi tiga pertanyaan ini hampir selalu cukup untuk menentukan langkah pertama.') +
        ol(b('Adakah orang yang tertahan sekarang?') + ' Pembeli tidak bisa membayar, kasir tidak bisa menutup nota, penumpang tidak bisa keluar gerbang. Kalau ada, tugasmu memulihkan layanan lebih dulu.',
          b('Bisakah aku memunculkannya sendiri?') + ' Kalau belum, tugasmu mengumpulkan keterangan dan meniru keadaan pelapor. Kode belum perlu dibuka lama-lama.',
          b('Di sebelah mana rusaknya?') + ' Kalau bugnya sudah bisa diulang, tugasmu mempersempit tempatnya, separuh demi separuh.') +
        p('Urutan pertanyaannya penting. Mencari penyebab dengan teliti selama dua jam adalah kerja yang bagus, kecuali jika selama dua jam itu ada antrean orang yang seharusnya bisa kamu bebaskan dalam sepuluh menit.') +
        table(['Keadaanmu sekarang', 'Kerjakan ini dulu', 'Bacaannya'],
          ['Banyak orang tertahan', 'Ukur dampak, pulihkan, beri kabar', go(s2, 'Part 2')],
          ['Ada laporan, bugnya tidak muncul', 'Tanya pelapor, tiru keadaannya', go(s1, 'Part 1')],
          ['Bug bisa diulang, penyebab gelap', 'Tulis dugaan, belah masalahnya', go(s3, 'Part 3')],
          ['Pesan error menunjuk satu baris', 'Perbaiki, tulis tesnya, selesai', 'Tidak perlu bacaan']) },
      { id: 'peta', title: 'Peta perjalanannya', body:
        p('Bayangkan satu bug dari pertama kali disebut sampai benar-benar pergi. Tiga part berikutnya mengikuti perjalanan itu.') +
        story('Dari keluhan sampai pelajaran', 'Tidak semua bug melewati setiap titik. Bug kecil sering langsung dari laporan ke perbaikan.',
          { at: 'Laporan', title: 'Seseorang mengeluh', text: 'Bahasanya singkat, marah, atau bingung. Ceritanya masih ada di kepala pelapor.', mood: 'down' },
          { at: 'Muncul', title: 'Kamu bisa mengulanginya', text: 'Perangkat, data, dan urutan langkahnya ditemukan.', tag: 'Part 1', mood: 'up' },
          { at: 'Gangguan', title: 'Kadang dampaknya besar', text: 'Layanan dipulihkan sebelum penyebabnya diketahui. Pengguna mendapat kabar.', tag: 'Part 2', mood: 'down' },
          { at: 'Akar', title: 'Penyebabnya ketemu', text: 'Dugaan diuji satu per satu sampai tersisa satu tempat.', tag: 'Part 3', mood: 'up' },
          { at: 'Setelahnya', title: 'Bug itu punya penjaga', text: 'Satu tes dan satu perbaikan proses menahannya supaya tidak kembali.', mood: 'up' }) +
        p(b(go(s1, 'Part 1: Membuat Bug Muncul')) + ' membahas laporan yang terlalu pendek, dua ponsel kembar yang hasilnya berbeda, dan cara menemukan langkah kecil yang bahkan tidak kamu sadari pernah dilakukan.',
          b(go(s2, 'Part 2: Menangani Insiden')) + ' membahas saat bug berubah menjadi antrean. Siapa yang memegang kendali, kapan kembali ke versi lama, apa yang ditulis ketika jawabannya belum ada, dan bagaimana mengevaluasi tanpa mencari orang untuk disalahkan.',
          b(go(s3, 'Part 3: Debugging sampai Akar')) + ' membahas pekerjaan sunyi di depan layar: menulis dugaan, membelah masalah, mencurigai hal yang sudah kamu anggap pasti, dan memastikan bug yang sama tidak pulang lagi.') },
      { id: 'pola', title: 'Tiga sumber bug yang sering berulang', body:
        p('Sebelum masuk ke part pertama, simpan daftar pendek ini. Anggap saja daftar periksa untuk saat buntu, tanpa klaim bahwa semua bug pasti masuk salah satunya.') +
        ul(b('Satu nilai, dua arti.') + ' Angka 15 berarti menit di satu bagian dan detik di bagian lain. "Hari Sabtu" di server dimulai pada jam yang berbeda dari hari Sabtu di toko. Masing-masing bagian bekerja benar menurut pengertiannya sendiri, dan yang retak adalah sambungannya.',
          b('Diuji di tempat yang terlalu nyaman.') + ' Ponsel terbaru, Wi-Fi kantor, lima baris data contoh. Pengguna memakai ponsel bermemori kecil, sinyal dua batang, dan tiga ratus baris data sungguhan.',
          b('Kabarnya berhenti di tengah jalan.') + ' Server sudah tahu kenapa sebuah permintaan ditolak, tetapi aplikasi menggantinya dengan satu kata "Error". Catatan kegagalan sudah menumpuk sejak dua puluh menit lalu, dan belum ada manusia yang membacanya.') +
        p('Ketiganya juga bisa muncul bersamaan, dan kombinasi itulah yang biasanya terasa seperti misteri. Saat kamu bertemu bug berikutnya, coba tanyakan ketiganya satu per satu. Kadang jawabannya datang sebelum kamu selesai bertanya.') },
      { id: 'cara-baca', title: 'Cara membaca seri ini', body:
        p('Baca berurutan kalau kamu punya waktu, karena setiap part memakai hasil part sebelumnya. Kalau sekarang sedang ada gangguan, langsung saja ke ' + go(s2, 'Part 2') + ' dan kembali ke sini setelah semuanya tenang.',
          'Setiap part ditutup dengan daftar yang bisa dicentang. Pilih satu atau dua baris saja untuk dicoba pada bug berikutnya. Mencoba semuanya sekaligus biasanya berakhir dengan tidak ada yang menetap.',
          'Dan satu hal yang perlu jujur dikatakan sejak awal: tidak semua bug pantas mendapat perlakuan lengkap. Salah ketik cukup dibetulkan. Ikon yang sesekali berkedip boleh menunggu. Cara-cara di seri ini berguna ketika tebakan pertamamu meleset, ketika uang atau data orang dipertaruhkan, atau ketika bug yang sama datang untuk kedua kalinya.') +
        next(s1, 'Part 1 mulai dari laporan yang isinya satu kata.') }
    ]
  },

  [s1]: {
    lead: 'Selama sebuah bug belum bisa kamu munculkan dengan sengaja, setiap perbaikan hanyalah harapan yang ditulis dalam bentuk kode.',
    sections: [
      { id: 'normal', title: '"Di tempatku normal" baru menjelaskan satu ponsel', body:
        p(`<em>Seri Memperbaiki, Part 1 dari 3. Kalau belum, baca ${go(s0, 'prolognya')} dulu.</em>`,
          'Kamu mencoba fitur yang dilaporkan rusak. Berjalan. Kamu mencobanya lagi, tetap berjalan. Godaan terbesar pada titik ini adalah menganggap percobaanmu sebagai bukti bahwa laporannya keliru.',
          'Padahal yang baru kamu buktikan sempit sekali: di ponselmu, dengan akunmu, datamu, dan jaringanmu, bug itu tidak muncul. Pelapor memakai keempatnya dalam versi yang berbeda. Kata "normal" milikmu belum menjelaskan apa pun tentang keadaannya.',
          'Ganti kalimat itu dengan pertanyaan yang memaksa kamu bergerak: ' + b('keadaan ini bisa kucoba di mana?') + ' Mungkin jawabannya meminjam perangkat, mengubah setelan ponsel uji, atau menelepon pelapor dan menonton layarnya. Yang jelas, pekerjaannya kembali ke tanganmu.') },
      { id: 'bertanya', title: 'Tiga pertanyaan yang membuka cerita', body:
        p('Laporan pendek mudah dianggap malas. Lalu lahirlah pesan resmi di grup: setiap laporan wajib menyertakan langkah lengkap, versi aplikasi, jam kejadian, dan tangkapan layar. Hasil yang sering terjadi, laporannya berhenti masuk. Bugnya tetap ada, hanya pindah ke buku catatan orang yang takut salah lapor.',
          'Pelapor sebenarnya menyimpan hampir semua yang kamu butuhkan. Ia hanya tidak tahu bagian mana yang penting, persis seperti kamu yang berkata "bunyinya aneh" kepada montir. Montir yang baik tidak menyuruhmu mengisi formulir. Ia bertanya: bunyinya saat digas atau saat direm?') +
        chat('Menggali laporan satu kata', 'Contoh percakapan. Tiga pertanyaan, dan satu kata berubah menjadi urutan kejadian.',
          { who: 'Kasir', text: 'Error' },
          { who: 'Kamu', text: 'Tadi sedang mau mengerjakan apa?', me: true },
          { who: 'Kasir', text: 'Menutup nota pelanggan yang mau ambil barang' },
          { who: 'Kamu', text: 'Setelah menekan apa, lalu apa yang muncul?', me: true },
          { who: 'Kasir', text: 'Tombol Ambil. Tulisannya cuma "Error"' },
          { who: 'Kamu', text: 'Ada yang berbeda dari biasanya?', me: true },
          { who: 'Kasir', text: 'Oh, notanya sudah ditutup di tablet belakang kemarin' }) +
        p('Pertanyaan ketiga paling sering diremehkan dan paling sering membuka jalan. Orang tidak menyebut hal yang berbeda karena baginya itu urusan lain. Tugasmu yang menyambungkannya.',
          'Kalau bisa, tanyakan lewat telepon. Tiga pertanyaan lewat teks bisa memakan setengah hari karena saling menunggu balasan. Kalau tidak memungkinkan, minta satu rekaman layar pendek. Rekaman menangkap urutan, jeda, dan pojok layar yang tidak terpikir untuk diceritakan.') },
      { id: 'pesan-error', title: 'Kadang aplikasimu sendiri yang menutup mulut', body:
        p('Perhatikan percakapan tadi sekali lagi. Pelapor menulis "Error" karena layarnya memang hanya menampilkan "Error". Ia menyalin dengan tepat.',
          'Situasi ini umum: server menolak permintaan dengan alasan yang jelas, misalnya nota sudah ditutup, lalu aplikasi membuang alasan itu dan menampilkan satu pesan untuk semua kegagalan. Kalimat yang lebih baik sering menghapus kebutuhan melapor sama sekali.') +
        screens('Tiga nasib satu penolakan', 'Alasannya sama-sama datang dari server. Bedanya, apakah aplikasi meneruskannya.',
          { name: 'Membisu', state: 'error', text: 'Error' },
          { name: 'Menyalahkan', state: 'error', text: 'Permintaan tidak valid. Coba lagi.', button: 'Coba lagi' },
          { name: 'Menjelaskan', state: 'ok', text: 'Nota ini sudah diambil kemarin, 17.20', button: 'Muat ulang' }) +
        p('Untuk kegagalan yang tidak bisa dijelaskan dengan ramah, tampilkan kode pendek yang juga tersimpan di catatan server. Pelapor cukup menyebut kode itu, dan kamu langsung sampai ke barisnya.',
          'Laporan dari dalam aplikasi juga bisa dibuat ringan: tiga pertanyaan tadi, lalu jam, halaman terakhir, versi aplikasi, dan tipe perangkat terisi sendiri. Tahan keinginan mengambil semuanya. Lokasi, nomor telepon, atau daftar aplikasi lain jarang membantu, jadi biarkan tidak ikut. Tunjukkan isinya kepada pelapor sebelum terkirim.',
          'Ada ongkos yang menetap: laporan akan bertambah, dan orang berharap dibalas. Formulir seramah apa pun ditinggalkan kalau isinya tidak pernah ditanggapi.') },
      { id: 'dua-kolom', title: 'Dua ponsel kembar, dua hasil', body:
        p('Kamu menemukan orang lain dengan tipe ponsel yang sama, dan di sana fiturnya berjalan. Sebelum menyerah, ingat bahwa tipe hanya menceritakan keadaan ponsel saat keluar dari kotaknya. Setelah itu pemiliknya mengubah banyak hal selama bertahun-tahun.') +
        hub('Yang bisa berbeda pada dua ponsel bertipe sama', 'Buat dua kolom, ponselmu dan ponsel pelapor. Baris yang berbeda, atau yang tidak bisa kamu isi, dicoba lebih dulu.', 'Ponsel', 'Tipe sama, isi berbeda',
          ['Versi', 'Aplikasi dan sistem operasi'],
          ['Jam', 'Format 12 atau 24 jam, zona waktu'],
          ['Bahasa', 'Pemisah desimal, nama bulan'],
          ['Tampilan', 'Ukuran huruf, mode gelap'],
          ['Izin', 'Lokasi, kamera, notifikasi'],
          ['Daya dan ruang', 'Hemat baterai, memori hampir penuh']) +
        p('Contoh yang klasik: aplikasi absensi mengambil jam sebagai teks mengikuti setelan ponsel, menampilkannya, lalu mengirim teks yang sama ke server. Di ponselmu terkirim "18:48". Di ponsel pelapor terkirim "6:48 PM", dan server menolak karena hanya mengenal format 24 jam. Satu setelan jam memisahkan yang berhasil dan yang gagal.',
          'Perbaikannya kecil: pisahkan waktu untuk dibaca manusia dari waktu untuk dikirim ke mesin. Yang dikirim selalu satu format baku lengkap dengan zona, misalnya ' + c('2026-12-26T18:48:00+07:00') + '. Menemukannya yang mahal, kecuali kamu sempat melihat layar pelapor. Dalam kasus seperti ini petunjuknya terpampang di pojok atas setiap tangkapan layar.') },
      { id: 'luar-meja', title: 'Bawa keadaan buruk ke mejamu', body:
        p('Sebagian bug tidak bergantung pada setelan, tetapi pada tempat. Kurir membuka daftar alamat di tanjakan bersinyal lemah. Pedagang memakai ponsel yang memorinya nyaris penuh. "Internetnya saja yang jelek" terdengar seperti jawaban akhir karena separuhnya benar.',
          'Tanyakan satu hal lagi: apa yang diminta aplikasimu dari sinyal yang lemah itu? Misalnya, daftar dua puluh alamat baru muncul setelah dua puluh foto barang selesai diunduh, padahal alamatnya sendiri hanya beberapa kilobita.') +
        range('Menunggu alamat muncul', 'Contoh hitungan kasar: 20 foto sekitar 0,5 MB, lalu perbaikan yang menampilkan teks lebih dulu.', 'detik', 45,
          { name: 'Wi-Fi kantor', from: 1, to: 2, note: 'yang kamu lihat' },
          { name: 'Data seluler di kota', from: 4, to: 8 },
          { name: 'Sinyal lemah', from: 30, to: 45, note: 'yang ia alami' },
          { name: 'Sinyal lemah, teks dulu', from: 1, to: 4, note: 'setelah diperbaiki' }) +
        p('Kamu tidak perlu naik motor ke tanjakan setiap kali mengubah kode. Banyak keadaan buruk bisa ditiru:') +
        ul('Perlambat jaringan di emulator atau DevTools browser, lalu putuskan di tengah pengiriman.',
          'Nyalakan opsi pengembang Android "Jangan simpan aktivitas" untuk meniru aplikasi yang ditutup sistem saat kamera dibuka.',
          'Kecilkan layar, besarkan huruf, redupkan kecerahan, dan baca layarnya di teras siang hari.',
          'Isi basis data uji dengan ratusan baris, termasuk nama yang mirip dan data yang kosong.') +
        p('Tetap luangkan satu hari memakai ponsel yang paling lemah di antara milik penggunamu. Pakai perangkat sungguhan, untuk pekerjaan yang biasa mereka lakukan. Pengguna sering sudah menemukan jalan memutar, seperti memotret ulang atau menyalin alamat ke kertas, dan tidak pernah melaporkannya karena mengira aplikasinya memang begitu.') },
      { id: 'langkah-hilang', title: 'Langkah kecil yang tidak kamu sadari', body:
        p('Bug kadang muncul, lalu pada percobaan berikutnya lenyap. "Mungkin sudah hilang sendiri" adalah kalimat penutup tiket yang nyaman. Namun kalau kodenya sama dan hasilnya berbeda, pasti ada hal lain yang berbeda: data, waktu, atau urutan tanganmu.',
          'Karena itu nyalakan perekam layar sebelum mulai mencoba. Percobaan yang berhasil memunculkan bug sering tidak bisa kamu ingat dengan utuh. Putar ulang pelan-pelan dan tulis setiap sentuhan, termasuk yang terasa seperti kebiasaan.',
          'Contohnya aplikasi undangan. Kamu mencari nama tamu, memilihnya, menghapus kata pencarian supaya rapi, lalu menekan Kirim. Undangan jatuh ke orang yang salah. Menghapus pencarian itu langkah yang hampir pasti luput dari catatanmu.') +
        fig('Kenapa undangannya salah alamat', 'Aplikasi mengingat posisi di layar. Saat daftarnya berubah, posisi yang sama menunjuk orang lain.',
          row(node('Cari nama', 'Daftar menyusut jadi 3'), arr(), node('Pilih nomor 2', 'Yang diingat: "urutan 2"'), arr(), node('Hapus pencarian', 'Daftar kembali penuh', true), arr(), node('Kirim', 'Urutan 2 kini orang lain')),
          loop('Perbaikan: ingat ID tamu, yang tidak berubah saat daftar disaring atau diurutkan.')) +
        p('Data uji ikut berperan di sini. Dengan lima nama contoh, kamu tidak pernah perlu mencari, jadi langkah yang memicu bug tidak pernah terjadi. Pakai data yang ukurannya mirip milik pengguna.') },
      { id: 'jadi-tes', title: 'Dari cerita menjadi empat baris, lalu menjadi tes', body:
        p('Setelah bugnya muncul, buang langkah satu per satu sampai tersisa urutan terpendek yang masih gagal. Lalu tulis dalam empat baris yang bisa diikuti rekanmu tanpa bertanya apa pun.') +
        table(['Baris', 'Contoh nota laundry'],
          ['Keadaan awal', 'Nota berstatus Siap Diambil, terbuka di tablet depan dan belakang'],
          ['Langkah', 'Tutup nota di tablet belakang, lalu tekan Ambil di tablet depan tanpa memuat ulang'],
          ['Yang terjadi', 'Muncul "Error"'],
          ['Yang seharusnya', 'Muncul keterangan bahwa nota sudah diambil, lengkap dengan jamnya']) +
        p('Kalau rekanmu bertanya "maksudnya bagaimana?", masih ada langkah yang tersimpan di kepalamu.',
          'Empat baris itu nyaris sudah berbentuk tes otomatis. Tulis tesnya sebelum memperbaiki, dan pastikan ia gagal dengan alasan yang sama seperti yang dilihat pengguna:') +
        pre(`test('undangan tetap ke tamu yang dipilih', () => {
  const layar = bukaDaftarTamu(tamuContoh);   // ratusan nama
  layar.cari('rah');
  layar.pilih(tamuPilihan.id);
  layar.cari('');                             // langkah yang terlewat
  layar.kirim();
  expect(undanganTerakhir().tamuId).toBe(tamuPilihan.id);
});`) +
        p('Pada titik ini pekerjaan yang tersisa biasanya jauh lebih kecil daripada yang sudah lewat. Setelah satu tempat diperbaiki, cari tempat lain dengan pola sama. Tombol hapus dan tombol tandai hadir mungkin juga mengingat posisi.') },
      { id: 'batas', title: 'Kapan tidak perlu sejauh ini', body:
        p('Mengejar langkah berulang memakan waktu, jadi pakailah dengan pertimbangan.') +
        ul('Catatan error sudah menunjuk baris yang jelas salah untuk semua orang? Perbaiki, lalu tulis tesnya.',
          'Semua pengguna kena sekaligus? Perbedaan antarponsel kemungkinan besar tidak menjelaskan apa-apa. Periksa server dan perubahan terakhir.',
          'Bug itu sedang merugikan banyak orang? Matikan fiturnya atau kembalikan versinya dulu. Perburuan bisa menyusul.',
          'Dampaknya sekadar ikon yang sesekali berkedip? Catat, lalu kerjakan yang lebih penting.',
          'Aplikasimu hanya dibuka dari laptop kantor yang seragam? Rak berisi ponsel uji belum kamu perlukan.') +
        p('Untuk bug yang benar-benar jarang muncul dan tidak bisa kamu paksa, pasang pencatatan di titik yang kamu curigai, lalu biarkan pengguna berikutnya yang memberi bukti. Itu tetap lebih baik daripada menutup tiketnya dengan kata "mungkin".') +
        checks('Coba pada laporan berikutnya',
          'Ajukan tiga pertanyaan: sedang mau apa, apa yang muncul, apa yang berbeda.',
          'Bandingkan dua kolom: versi aplikasi, versi sistem, bahasa, format jam, ukuran huruf.',
          'Nyalakan rekaman layar sebelum percobaan pertama.',
          'Pakai data yang ukurannya mirip milik pengguna.',
          'Tulis empat baris dan minta satu rekan mengikutinya.',
          'Buat tes yang gagal sebelum mengubah kode.') +
        next(s2, 'bagaimana kalau yang melapor sepuluh orang sekaligus, dan mereka semua sedang tertahan?') }
    ]
  },

  [s2]: {
    lead: 'Saat orang tertahan karena sistemmu, tugas pertamamu adalah membebaskan mereka, dan itu sering bisa dilakukan sebelum kamu tahu penyebabnya.',
    sections: [
      { id: 'pesan-pertama', title: 'Pesan pertama hampir selalu terlihat kecil', body:
        p(`<em>Seri Memperbaiki, Part 2 dari 3. Kalau belum, baca ${go(s0, 'prolognya')} atau ${go(s1, 'Part 1')} dulu.</em>`,
          'Jumat sore, tasmu sudah di atas meja. Satu pesan masuk: "Sudah bayar parkir, tapi palangnya tidak mau buka." Kamu mencoba di server uji. Palangnya terangkat. "Mungkin cuma satu orang," pikirmu, dan kamu menyarankan menutup lalu membuka aplikasi.',
          'Ada dua kekeliruan dalam menit itu. Server uji tidak sama dengan sistem yang sedang dipakai orang. Dan jumlah laporan tidak sama dengan jumlah korban. Kebanyakan orang yang terjebak memanggil petugas, menekan klakson, atau membayar ulang. Sedikit sekali yang menulis pesan kepadamu.') +
        story('Satu sore yang mengecoh', 'Contoh. Setiap laporan punya alasan kecil yang masuk akal, sampai semuanya dijajarkan.',
          { at: '15.40', title: 'Versi baru naik', text: 'Semua pemeriksaan hijau.', mood: 'up' },
          { at: '15.46', title: 'Penolakan pertama', text: 'Tercatat di sistem gerbang. Tidak ada manusia yang diberi tahu.', tag: 'belum terlihat', mood: 'down' },
          { at: '16.10', title: 'Pesan pertama', text: '"Mungkin cuma satu orang."' },
          { at: '16.31', title: 'Pesan kesepuluh', text: 'Datang dari empat gedung berbeda.', tag: 'polanya jelas', mood: 'down' },
          { at: '16.33', title: 'Telepon', text: 'Antrean mobil sudah sampai jalan raya.', mood: 'down' }) +
        p('Tanda-tandanya datang bertahap, dan tidak ada yang bertugas menjumlahkannya. Jadi beri pesan pertama lima menit sebelum kamu memutuskan ukurannya. Lihat catatan kegagalan di sistem yang sebenarnya. Kalau ada kegagalan kedua yang belum dilaporkan siapa pun, kamu sedang menghadapi insiden.') },
      { id: 'kendali', title: 'Satu orang memegang kendali', body:
        p('Begitu gangguannya diakui, semua orang bergerak. Dua orang membuka catatan yang sama. Seseorang mengusulkan server dinyalakan ulang, tidak ada yang menjawab, dan sisanya mengira itu sudah dikerjakan. Timnya sibuk, tetapi tidak ada yang tahu gambaran utuhnya.',
          'Tunjuk satu pemegang kendali, dan sebutkan namanya di grup. Tugasnya mengatur: siapa mengerjakan apa, keputusan mana yang diambil, kapan kabar dikirim. Ia tidak perlu paling pintar. Justru lebih baik orang yang paling paham sistem bebas menyelidiki, sementara orang lain menjaga jam dan arah.',
          'Pemegang kendali sebaiknya tidak membuka kode. Begitu ia tenggelam di dalam satu berkas, tidak ada lagi yang melihat antrean. Kalau kamu bekerja sendirian, pakai alarm: setiap sepuluh menit, angkat kepala dan tanyakan apakah arahmu masih benar.',
          'Peran ini juga boleh berpindah. Kalau gangguannya panjang, serahkan dengan jelas: sebut nama penggantinya, keputusan yang sudah diambil, dan jam kabar berikutnya.') },
      { id: 'dampak', title: 'Ukur dampak sebelum mencari penyebab', body:
        p('Pertanyaan "berapa yang kena?" terasa membuang waktu ketika seseorang sudah punya tersangka. Tetapi satu gedung dan lima gedung menuntut keputusan berbeda, dan jawabannya sering menunjukkan jalan keluar sementara.') +
        table(['Tanyakan', 'Contoh jawaban', 'Gunanya'],
          ['Siapa yang kena?', 'Pengunjung yang sudah membayar', 'Tahu siapa yang perlu dikabari'],
          ['Di mana?', 'Kelima gedung', 'Penyebabnya ada di bagian yang dipakai bersama'],
          ['Sejak kapan?', 'Setelah pukul 15.40', 'Bandingkan dengan jadwal rilis'],
          ['Apa yang masih jalan?', 'Pembayaran dan status Lunas benar', 'Petugas bisa memercayai layar dan membuka palang manual']) +
        p('Baris terakhir paling sering terlupa, padahal sering paling berharga. Kalau status Lunas bisa dipercaya, palang boleh dibuka dengan tangan untuk siapa pun yang layarnya menunjukkan itu. Antrean mulai bergerak sebelum satu baris kode pun diperbaiki.') },
      { id: 'pulihkan', title: 'Pulihkan dulu, cari tahu kemudian', body:
        p('"Sebentar, hampir ketemu" biasanya diucapkan dengan jujur. Orang yang sedang mencari bug hampir selalu merasa dekat, karena setiap petunjuk baru terlihat seperti yang terakhir. Hanya saja, kalimat itu menggambarkan perasaan, dan tidak bisa dipakai sebagai perkiraan waktu.',
          'Terjemahkan menitnya ke ukuran pengguna. Kalau kira-kira satu mobil ditolak setiap menit, sepuluh menit "hampir ketemu" berarti sepuluh orang lagi yang tertahan. Lalu ganti pertanyaannya. Dari "apa penyebabnya?" menjadi "apa yang paling cepat membuat ini bekerja lagi?"',
          'Kalau gangguannya mulai tepat setelah rilis, jawabannya sering sudah tersedia: versi sebelumnya, yang satu jam lalu masih sehat.') +
        quad('Rollback atau perbaikan cepat?', 'Versi lama aman artinya ia terbukti sehat dan masih bisa membaca data yang sekarang.',
          ['Penyebab belum pasti', 'Penyebab sudah pasti'], ['Versi lama aman', 'Versi lama tidak aman'],
          [['Rollback sekarang', 'Pulihkan layanan, selidiki setelah tenang.'],
            ['Bandingkan waktunya', 'Rollback, atau perbaikan kecil jika sempat diuji.'],
            ['Matikan fiturnya', 'Pakai sakelar fitur atau jalan manual.'],
            ['Perbaikan cepat', 'Sekecil mungkin, ditinjau satu orang, diuji.']], 0) +
        p('Rollback punya harga. Perubahan lain yang tidak bersalah ikut mundur dan harus dinaikkan lagi nanti. Ia juga tidak menolong kalau gangguannya datang dari layanan pihak lain, dan berbahaya kalau versi baru sudah mengubah bentuk data, misalnya menghapus kolom yang masih dibaca versi lama.',
          'Di aplikasi ponsel, versi yang telanjur terpasang tidak bisa kamu tarik dari ponsel pengguna. Yang bisa dilakukan adalah menghentikan peluncuran bertahap, mematikan fitur dari server, dan mengirim versi baru. Karena itu sakelar fitur perlu disiapkan sejak sebelum rilis.') },
      { id: 'kabar', title: 'Memberi kabar saat belum punya jawaban', body:
        p('Sementara tim bekerja, pesan masuk menumpuk: "Sudah bisa belum?" Naluri teknis menyuruhmu menunggu sampai yakin. Niatnya baik, yaitu tidak ingin memberi kabar yang salah.',
          'Pisahkan dua hal. ' + b('Jawaban') + ' menjelaskan apa yang rusak dan kapan beres. Itu memang belum kamu punya. ' + b('Kabar') + ' menjelaskan apa yang sedang terjadi dan apa yang bisa orang lakukan sekarang. Itu sudah ada di tanganmu sejak dampaknya diukur.',
          'Diam tidak pernah terbaca netral. Orang mengisinya dengan penjelasan yang paling masuk akal dari tempat mereka berdiri, dan dari belakang palang yang tertutup, penjelasan itu jarang ramah.') +
        anatomy('Kabar pertama, tiga kalimat', 'Tidak ada dugaan penyebab dan tidak ada janji jam selesai, jadi tidak ada yang bisa meleset.',
          ['Sejak sekitar pukul 15.40, sebagian pengguna yang sudah membayar ditolak di palang keluar.', '<b>Dampak.</b> Apa yang tidak bisa dilakukan, siapa yang kena, sejak kapan.'],
          ['Tunjukkan layar bertuliskan Lunas kepada petugas, palang akan dibukakan.', '<b>Tindakan.</b> Apa yang bisa mereka lakukan sekarang. Kalau belum ada jalan lain, katakan terus terang.'],
          ['Kami sedang menanganinya dan memberi kabar lagi pukul 17.15, selesai atau belum.', '<b>Waktu.</b> Kapan kabar berikutnya datang. Ini janji yang bisa kamu tepati.']) +
        p('Kalimat ketiga membawa kewajiban. Pasang alarm, lalu kirim kabar tepat waktu walau isinya hanya "belum ada perubahan, kabar berikutnya 17.30". Satu jadwal yang terlewat mengembalikan semua orang ke kecurigaan awal.',
          'Dan ingat orang yang sudah dirugikan. Kalau ada yang membayar dua kali, kabar terakhirmu perlu menyebut bagaimana uangnya kembali.') },
      { id: 'evaluasi', title: 'Rapat evaluasi tanpa kambing hitam', body:
        p('Beberapa hari kemudian semua berkumpul, dan pertanyaan pertama yang terucap adalah "Siapa yang mengubah ini?" Pertanyaannya wajar. Dalam enam menit rapat sudah punya pelaku dan janji: lain kali lebih teliti.',
          'Coba majukan waktunya enam bulan. Orang lain mengubah pengaturan lain. Ia juga teliti dan juga sudah menguji. Apa yang akan menghentikannya? Kalau jawabannya tidak ada, rapat itu belum menghasilkan apa-apa selain satu orang yang sekarang takut.',
          'Rasa takut punya akibat teknis. Satu orang belum bilang bahwa ia tidak membaca catatan rilis sampai baris terakhir. Yang lain lupa memberi tahu bahwa server uji sudah ia setel dengan tangan. Selama ada tersangka tunggal, tidak ada yang mau meletakkan potongannya di meja.') +
        vs('Mengganti pertanyaannya', 'Mencari orang', 'Mencari celah',
          ['Siapa yang mengubah ini?', 'Bagaimana perubahan ini bisa lolos dari semua pemeriksaan?'],
          ['Kenapa tidak dicek dulu?', 'Apa yang diketahui orang itu saat itu?'],
          ['Seharusnya kamu tahu', 'Di mana informasi itu bisa terlihat?'],
          ['Lain kali lebih teliti', 'Apa yang akan menghentikan orang berikutnya?']) +
        p('Mulailah dari dirimu sendiri, terutama kalau kamu yang paling senior: "Aku yang menyetujui perubahan itu, dan aku tidak bertanya soal pengaturannya." Satu pengakuan biasanya memancing yang lain.',
          'Lalu tulis urutan kejadian bersama-sama. Aturannya satu: catat apa yang terjadi dan apa yang diketahui saat itu, tanpa kata "seharusnya". Jarak antara dua baris sering lebih bercerita daripada isinya. Pada contoh tadi, ada 24 menit antara penolakan pertama dan pesan pertama. Sistemnya sudah tahu, manusianya belum.') },
      { id: 'satu-perbaikan', title: 'Satu perbaikan yang benar-benar dikerjakan', body:
        p('Rapat yang jujur bisa melahirkan belasan usulan, dan daftar sepanjang itu jarang bertahan melewati hari Senin. Pilih satu atau dua yang paling kuat, beri nama, tenggat, dan cara membuktikannya. Sisanya dicatat sebagai usul tanpa janji.') +
        dots('Seberapa kuat sebuah perbaikan menahan kejadian serupa', 'Penilaian kasar untuk contoh pengaturan yang satuannya tertukar, menit dibaca sebagai detik.',
          ['Janji lebih teliti', 1, 'Hilang saat orangnya lelah atau berganti'],
          ['Tambah baris di daftar rilis', 2, 'Menolong, asal dibaca sampai habis'],
          ['Alarm saat penolakan naik', 3, 'Tidak mencegah, tapi memangkas waktu tahu'],
          ['Satuan ditulis di nama', 4, `Misalnya ${c('masa_keluar_detik')}, sulit salah baca`],
          ['Server menolak menyala', 5, 'Pengaturan wajib kosong berarti rilis gagal di awal']) +
        p('Ada satu latihan yang bisa langsung dicoba tanpa menunggu insiden: kembalikan satu versi di server uji sambil melihat jam. Kalau kamu harus mencari perintahnya dulu, tulis perintah itu sekarang. Tambahkan satu pertanyaan sebelum setiap rilis: kalau ini gagal, bagaimana cara kembalinya?') },
      { id: 'batas', title: 'Batasnya, dan yang bisa kamu siapkan hari ini', body:
        p('Prosedur ini terlalu besar untuk salah ketik di halaman bantuan atau alat internal yang dipakai tiga orang. Kalau yang kena cuma satu orang, balas orang itu langsung. Kalau gangguannya selesai dalam semenit dan tidak ada yang merasakannya, cukup dua baris catatan.',
          'Sebaliknya, ada keadaan yang lebih besar daripada panduan ini. Kebocoran data pribadi, uang dalam jumlah berarti, atau keselamatan orang perlu segera melibatkan pihak yang berwenang di organisasimu, termasuk bagian hukum, sebelum pengumuman dikirim. Simpan juga buktinya sebelum ada yang membersihkan server. Evaluasi tanpa menyalahkan pun bukan pengganti penanganan pelanggaran yang disengaja.') +
        checks('Siapkan sebelum gangguan berikutnya',
          'Tulis di mana catatan kegagalan bisa dilihat, dan siapa yang punya aksesnya.',
          'Sepakati siapa pemegang kendali, dan siapa penggantinya.',
          'Coba rollback di server uji, catat waktu dan perintahnya.',
          'Simpan contoh kabar tiga kalimat di tempat yang bisa dibuka tim layanan.',
          'Sepakati siapa yang boleh mengirim kabar tanpa menunggu izin.',
          'Pilih satu insiden lama, tulis urutan kejadiannya, kerjakan satu perbaikan.') +
        next(s3, 'layanan sudah pulih dan ruangan sudah tenang. Sekarang waktunya mencari penyebab yang sebenarnya.') }
    ]
  },

  [s3]: {
    lead: 'Debugging menjadi cepat ketika setiap langkahmu membuang kemungkinan, dan menjadi lambat ketika setiap langkahmu menambah perubahan.',
    sections: [
      { id: 'selisih', title: 'Selisih seribu rupiah', body:
        p(`<em>Seri Memperbaiki, Part 3 dari 3. Kalau belum, baca ${go(s0, 'prolognya')}, ${go(s1, 'Part 1')}, dan ${go(s2, 'Part 2')} dulu.</em>`,
          'Bayangkan kamu mengurus aplikasi pembukuan toko. Catatan tangan pemilik toko untuk hari Sabtu berjumlah 2.347.000. Laporan di aplikasi menunjukkan 2.346.000. Kurang seribu, tidak ada pesan error, dan bugnya muncul setiap kali laporan dibuka.',
          'Seribu rupiah kelihatan sepele sampai pemilik toko bertanya: kalau yang seribu bisa hilang, bagaimana dengan yang lain? Orang memakai aplikasi pembukuan supaya tidak perlu menghitung ulang. Begitu ia merasa harus menghitung sendiri, aplikasimu tinggal menjadi pekerjaan tambahan.',
          'Kita pakai contoh kecil ini sampai akhir, karena di dalamnya ada hampir semua jebakan debugging.') },
      { id: 'menebak', title: 'Berhenti menumpuk tebakan', body:
        p('"Pasti pembulatannya." Dugaan itu datang dalam hitungan detik dan terasa seperti ingatan, padahal belum ada bukti satu pun. Kamu mengubah cara membulatkan diskon. Angkanya bergeser sedikit, tetapi belum benar. Kamu biarkan perubahan itu, lalu mencoba tipe angka di pajak. Lalu cache. Lalu urutan hitung.',
          'Sore harinya ada tujuh perubahan di komputermu dan selisihnya tinggal 850. Apakah itu kemajuan? Bisa jadi salah satu perubahan sudah tepat. Bisa jadi juga bug aslinya masih utuh dan kamu baru saja menambah kesalahan baru sebesar 150 ke arah berlawanan. Dari layar, keduanya terlihat sama.',
          `Keluar dari lubang ini terasa mahal tetapi singkat: simpan semuanya ke samping dengan ${c('git stash')}, kembali ke keadaan awal, dan pastikan bug aslinya masih muncul dengan angka yang sama. Setelah itu, pakai putaran yang lebih pelan.`) +
        cycle('Satu putaran debugging', 'Satu perubahan untuk satu pengamatan. Kelihatannya lambat, tapi setiap putaran meninggalkan satu coretan yang pasti.', 'Satu dugaan',
          ['Tulis', 'dugaan dalam satu kalimat.'],
          ['Ramalkan', 'apa yang terlihat kalau dugaan itu benar.'],
          ['Ubah', 'satu hal saja.'],
          ['Amati', 'dan catat hasilnya apa adanya.'],
          ['Kembalikan', 'kalau tidak terbukti, lalu ulangi.']) +
        p('Langkah meramalkan bekerja paling keras. Dengan menyebut hasil sebelum melihatnya, kamu tidak bisa lagi menafsirkan angka sesuka hati.') +
        table(['Dugaan', 'Kalau benar, akan terlihat', 'Yang terlihat'],
          ['Pembulatan diskon', 'Selisih hilang saat semua diskon dinolkan', 'Tetap 1.000. Dicoret'],
          ['Cache laporan', 'Selisih hilang setelah cache dikosongkan', 'Tetap 1.000. Dicoret'],
          ['Ada struk yang tidak ikut', 'Jumlah struk di laporan kurang dari data mentah', 'Belum diperiksa']) +
        p('Kalau kolom tengah tidak bisa kamu isi, dugaannya belum cukup jelas untuk dicoba.') },
      { id: 'membelah', title: 'Belah masalahnya menjadi dua', body:
        p('Dugaan yang rapi tetap bisa berjumlah empat belas. Memeriksa semuanya satu per satu butuh berhari-hari, itu pun kalau penyebabnya memang ada di daftar. Membaca seluruh kode juga terasa rajin, tetapi kode menceritakan apa yang seharusnya terjadi. Kamu sedang mencari apa yang sungguh terjadi pada data hari Sabtu.',
          'Gambarlah jalur datanya, lalu berdiri di tengah. Tanyakan satu hal: ' + b('di titik ini, angkanya masih benar atau sudah salah?')) +
        fig('Jalur uang dari struk ke layar', 'Dua pemeriksaan cukup untuk membuang hampir semua kotak.',
          row(node('Struk di HP'), arr(), node('Tersimpan', '2.347.000, benar'), arr(), node('Hitung laporan', 'Tersangka', true), arr(), node('Kiriman server', '2.346.000, salah'), arr(), node('Layar'))) +
        p('Data tersimpan benar, jadi pengiriman dan penyimpanan dicoret. Kiriman server sudah salah, jadi tampilan dicoret. Sisanya satu kotak: tempat laporan dihitung. Pertanyaan "kenapa" membuka banyak pintu, sedangkan "di sebelah mana" menutup separuhnya setiap kali dijawab.',
          'Prinsip yang sama berlaku untuk log. Memasang catatan di semua tempat menghasilkan ribuan baris yang jujur dan tidak berguna. Pasang log setelah kamu punya pertanyaan, di titik yang bisa menjawabnya.') },
      { id: 'bisect', title: 'Membelah waktu dengan git bisect', body:
        p('Kalau versi dua minggu lalu benar dan versi sekarang salah, sejarah commit juga bisa dibelah. Git memilihkan titik tengahnya, kamu tinggal menjawab baik atau rusak.') +
        halve('Mencari satu commit di antara 64', 'Enam jawaban menyisakan satu tersangka. Memeriksanya berurutan bisa butuh puluhan kali.',
          [64, 'Commit yang dicurigai'], [32, 'Tes pertama membuang separuh'], [16, 'Tes kedua'], [8, 'Tes ketiga'], [4, 'Tes keempat'], [2, 'Tes kelima'], [1, 'Tes keenam: ketemu']) +
        pre(`git bisect start
git bisect bad                 # versi sekarang salah
git bisect good v2.3.0         # versi yang terakhir terbukti benar
# jalankan laporan, lalu jawab di setiap titik:
git bisect good                # atau: git bisect bad
git bisect skip                # commit ini tidak bisa dijalankan
git bisect reset               # kembali ke tempat semula

# kalau sudah ada tes yang gagal, biarkan Git yang menjawab:
git bisect run ./cek-laporan.sh`) +
        p(`Pada ${c('git bisect run')}, skrip yang keluar dengan kode 0 berarti baik, 125 berarti lewati, dan 1 sampai 127 selain 125 berarti rusak.`,
          'Kenyataannya lebih berantakan daripada teorinya. Setiap titik mungkin perlu dibangun ulang, dan basis data lama belum tentu cocok. Commit yang ketemu juga bisa besar. Semakin kecil commit yang biasa kamu buat, semakin tajam jawabannya nanti.',
          'Jangan kaget kalau nama di commit itu namamu sendiri. Kabar baiknya, kamu orang yang paling ingat alasan perubahannya.') },
      { id: 'asumsi', title: 'Curigai yang "sudah pasti benar"', body:
        p('Commit tersangka sudah ada, semua berkasnya sudah kamu baca dua kali, dan laporannya masih kurang seribu. Kalau setiap bagian sudah dicentang sementara bugnya tetap ada, salah satu centangmu keliru.',
          'Bedakan memeriksa dengan mengangguk. Ada baris yang kamu uji dengan angka, dan ada baris yang kamu lewati sambil bergumam "itu cuma filter tanggal". Kata "pasti" bekerja seperti pagar: orang yang mendengarnya berhenti melihat ke dalam, termasuk yang mengucapkannya.') +
        dots('Seberapa kuat alasanmu merasa yakin', 'Saat buntu, mulai periksa dari baris dengan titik paling sedikit.',
          ['"Dari dulu juga begitu"', 1, 'Kebiasaan, belum pernah diuji'],
          ['Sudah kubaca kodenya', 2, 'Mata melihat yang diharapkan'],
          ['Dokumentasinya bilang begitu', 3, 'Benar secara umum, belum tentu di versimu'],
          ['Kuuji dengan data buatan', 4, 'Kuat, asal datanya mirip aslinya'],
          ['Kuamati di data yang bermasalah', 5, 'Inilah bukti']) +
        p('Pada contoh kita, satu pengamatan membongkar semuanya: data mentah berisi 214 struk, laporan hanya menghitung 213. Struk yang hilang bernilai seribu rupiah, dibeli Sabtu pukul 06.40, sebelum toko resmi buka.',
          'Server menyimpan waktu dalam UTC, tujuh jam di belakang WIB. Pukul 06.40 Sabtu di toko adalah pukul 23.40 Jumat di server. Waktunya tersimpan dengan benar. Yang keliru adalah menganggap hari di server sama dengan hari di toko. Fakta yang benar sering dipakai untuk meloloskan dugaan yang menumpang di punggungnya.',
          'Kalau kamu tidak sampai ke sana sendirian, jelaskan masalahnya kepada orang yang tidak menulis kode. Pertanyaan polos seperti "hari Sabtu itu mulainya jam berapa?" memaksamu mengucapkan bagian yang selama ini kamu lompati. Tidak ada orang di dekatmu? Tulis penjelasannya seperti surat, lengkap dari awal.') },
      { id: 'akar', title: 'Tambalan atau akar?', body:
        p('Perbaikan pertama yang terpikir biasanya cocok untuk kasus di depan mata: geser waktunya tujuh jam. Laporan toko itu langsung benar. Tiga minggu kemudian, sebuah warung di Makassar melaporkan kurang seribu. Makassar memakai WITA, delapan jam di depan UTC.') +
        pre(`-- tambalan: benar hanya untuk toko di zona WIB
WHERE DATE(waktu + INTERVAL '7 hours') = :tanggal

-- akar: setiap toko punya zonanya sendiri
-- (PostgreSQL, kolom waktu bertipe timestamptz)
WHERE DATE(waktu AT TIME ZONE toko.zona_waktu) = :tanggal`) +
        p('Tambalan tadi mengecilkan bug sampai lebih sulit terlihat. Untuk menemukan akarnya, tanyakan "mengapa" sekali lagi setelah kamu merasa selesai. Mengapa laporannya kurang? Struknya masuk ke hari lain. Mengapa? Jamnya digeser tujuh. Mengapa harus aku yang mengetik angka tujuh? Karena aplikasinya tidak pernah menyimpan toko itu ada di zona mana.',
          'Jawaban terakhir itulah yang perlu diperbaiki, dan ongkosnya memang lebih besar: kolom baru, data lama yang harus diisi, angka tujuh yang ternyata sudah tersalin ke laporan bulanan.',
          'Tambalan tetap boleh dipakai saat orang butuh hasil hari ini. Asalkan kamu jujur menamainya tambalan dan menulis tiga hal di sebelahnya: apa yang belum beres, kapan ia akan gagal, dan siapa yang akan kembali. "Hanya benar untuk toko WIB" adalah komentar satu baris yang bisa menyelamatkan tiga minggu.') },
      { id: 'tes-gagal', title: 'Buat tesnya gagal lebih dulu', body:
        p('Tes yang ditulis setelah perbaikan hanya membuktikan bahwa kodemu setuju dengan dirimu. Tes yang gagal sebelum perbaikan membuktikan hal yang lebih berguna: ia melihat bug yang sama dengan yang dilihat pengguna.') +
        ol('Tulis kasus yang gagal: toko di Makassar, penjualan seribu rupiah pukul 00.25 waktu setempat. Laporan hari itu harus berisi seribu.',
          'Jalankan, dan pastikan ia gagal dengan alasan yang tepat.',
          'Tambahkan kasus yang selama ini benar, misalnya toko di WIB pukul 06.40, supaya perbaikan baru tidak merusak yang lama.',
          'Perbaiki kodenya sampai keduanya hijau.',
          'Cari tempat lain dengan pola yang sama, lalu periksa apakah data lama ikut berubah dan siapa yang perlu dikabari.') +
        p('"Tesnya menyusul" adalah janji yang jarang ditepati, karena sesudah angkanya cocok, rasa mendesaknya hilang. Menulisnya di depan membuat janji itu tidak diperlukan.') },
      { id: 'batas', title: 'Kapan cukup, dan satu halaman untuk disimpan', body:
        p('Tidak semua bug butuh kertas. Kalau pesan error sudah menyebut berkas dan nomor baris, buka baris itu. Dugaan yang bisa diperiksa dalam sepuluh detik cukup diperiksa. Skrip sekali pakai, fitur yang akan dihapus bulan depan, atau gejala ringan yang perbaikannya lebih berisiko daripada bugnya boleh berhenti di tambalan.',
          'Membelah juga tidak bekerja pada bug yang kadang muncul kadang tidak, karena satu jawaban "baik" belum tentu bisa dipercaya. Kembali dulu ke ' + go(s1, 'Part 1') + ' dan buat ia muncul setiap kali. Untuk uang, data, dan hitungan yang disalin ke banyak tempat, teruskan sampai akar.',
          'Inilah seluruh seri dalam satu daftar. Salin, coret yang tidak cocok dengan pekerjaanmu, dan tempel di dekat layar.') +
        checks('Satu halaman pelajaran memperbaiki',
          'Kalau banyak orang tertahan, pulihkan dulu.',
          'Kabari yang sudah pasti: dampak, tindakan, waktu kabar berikutnya.',
          'Tanya pelapor: sedang mau apa, apa yang muncul, apa yang berbeda.',
          'Munculkan bugnya di keadaan yang mirip milik pelapor.',
          'Tulis dugaan dan ramalannya sebelum menyentuh kode.',
          'Satu perubahan, satu pengamatan. Kembalikan yang tidak terbukti.',
          'Belah jalurnya: di titik ini masih benar atau sudah salah?',
          'Buat tes yang gagal, baru perbaiki.',
          'Tanyakan "mengapa" sekali lagi sebelum menutup tiket.') +
        quote(b('Kalau hanya ingat satu hal:') + ' setiap kali ingin mengubah kode karena panik, amati sekali lagi. Mengamati lebih murah daripada membatalkan.') },
      { id: 'penutup', title: 'Setelah semuanya kembali jalan', body:
        p('Seri ini berangkat dari satu kata "Error" dan berakhir di satu baris kode yang tepat, lengkap dengan tes yang menjaganya. Di antaranya ada orang yang ditanya dengan sabar, antrean yang dibubarkan sebelum penyebabnya diketahui, dan rapat yang berani mengganti pertanyaan "siapa".',
          'Kamu mungkin memperhatikan bahwa banyak bug di sini lahir dari keputusan lama: angka tanpa satuan, pengaturan yang hanya diketahui satu orang, aplikasi yang tidak pernah bertanya soal zona waktu. Kode yang ditinggal sendirian pelan-pelan mengumpulkan hal seperti itu. Menjaganya tetap sehat adalah pekerjaan yang berbeda, dan itulah isi seri selanjutnya.') +
        next('merawat-0-prolog', 'Seri Merawat, tentang kode warisan, utang teknis, dan aplikasi yang menua.') }
    ]
  }
};

// ───────────────────────────── Decks ─────────────────────────────

const cover = (label: string, title: string, message: string, points: string[]): DeckSlide =>
  ({ layout: 'cover', subtitle: `Seri Memperbaiki · ${label}`, title, message, points });

export const deckSlides: Record<string, DeckSlide[]> = {
  [s0]: [
    cover('Prolog', 'Ada yang Rusak, Lalu Apa?', 'Perbaikan yang baik dimulai dari pengamatan yang baik. Kode dibuka belakangan.', ['Tiga pertanyaan sebelum menyentuh kode.', 'Tiga part: laporan, insiden, akar.']),
    { layout: 'bullets', subtitle: 'Pesan masuk', title: 'Isinya Satu Kata: "Error"', message: 'Kamu mencobanya di ponsel sendiri dan semuanya berjalan baik. Sisanya masih ada di kepala pelapor.', points: ['Apa yang sedang ia kerjakan?', 'Perangkat dan setelannya seperti apa?', 'Tombol apa yang ditekan, dalam urutan apa?', 'Apa yang berubah sejak kemarin?'] },
    { layout: 'cards', subtitle: 'Refleks', title: 'Gerakan yang Menghapus Jejak', message: 'Terasa cepat, padahal bisa membuang bukti.', cards: [
      { title: 'Pasang ulang', desc: 'Data lokal yang belum terkirim bisa ikut hilang.', icon: '1' },
      { title: 'Nyalakan ulang server', desc: 'Keadaan yang menjelaskan gangguan ikut lenyap.', icon: '2' },
      { title: 'Langsung ubah kode', desc: 'Kamu tidak lagi tahu seperti apa bug aslinya.', icon: '3' }] },
    { layout: 'split', subtitle: 'Dua cara', title: 'Refleks dan Cara Tenang', leftTitle: 'Refleks', leftPoints: ['"Di tempatku normal."', 'Semua membuka kode.', 'Diam sampai yakin.', 'Tujuh perubahan sekaligus.'], rightTitle: 'Cara tenang', rightPoints: ['"Bisa kucoba di mana?"', 'Satu orang mengatur.', 'Mengabarkan yang pasti.', 'Satu perubahan, satu pengamatan.'] },
    { layout: 'cards', subtitle: 'Sebelum menyentuh kode', title: 'Tiga Pertanyaan Pertama', message: 'Urutannya penting: orang dulu, lalu bugnya.', cards: [
      { title: 'Ada yang tertahan?', desc: 'Kalau ya, pulihkan layanan lebih dulu.', icon: '1' },
      { title: 'Bisa kumunculkan?', desc: 'Kalau belum, gali laporan dan tiru keadaannya.', icon: '2' },
      { title: 'Di sebelah mana?', desc: 'Kalau sudah, persempit separuh demi separuh.', icon: '3' }] },
    { layout: 'bullets', subtitle: 'Pola', title: 'Tiga Sumber Bug yang Sering Berulang', message: 'Daftar periksa saat kamu buntu.', points: ['Satu nilai, dua arti: menit atau detik?', 'Diuji di tempat yang terlalu nyaman.', 'Kabarnya berhenti di tengah jalan.', 'Ketiganya bisa muncul bersamaan.'] },
    { layout: 'cards', subtitle: 'Peta', title: 'Tiga Part Berikutnya', message: 'Mengikuti satu bug dari keluhan sampai pelajaran.', cards: [
      { title: 'Membuat bug muncul', desc: 'Dari satu kata sampai langkah yang berulang.', icon: '1' },
      { title: 'Menangani insiden', desc: 'Pulihkan, kabari, evaluasi.', icon: '2' },
      { title: 'Debugging sampai akar', desc: 'Dugaan, pembelahan, tes yang gagal.', icon: '3' }] },
    { layout: 'split', subtitle: 'Jujur soal batas', title: 'Kapan Cara Ini Perlu', leftTitle: 'Cukup dibetulkan', leftPoints: ['Salah ketik.', 'Error yang menunjuk satu baris.', 'Ikon yang sesekali berkedip.'], rightTitle: 'Pakai cara lengkap', rightPoints: ['Tebakan pertama meleset.', 'Uang atau data dipertaruhkan.', 'Bug yang sama datang lagi.'] },
    { layout: 'bullets', subtitle: 'Mulai', title: 'Lihat Dulu, Ubah Belakangan', message: 'Pilih satu kebiasaan untuk bug berikutnya.', points: ['Ada gangguan sekarang? Langsung ke Part 2.', 'Punya waktu? Baca berurutan.', 'Berikutnya: Part 1, membuat bug muncul.'] }
  ],
  [s1]: [
    cover('Part 1 dari 3', 'Membuat Bug Muncul', 'Bug yang belum bisa kamu munculkan belum bisa kamu perbaiki.', ['Bertanya kepada pelapor.', 'Meniru keadaan, lalu menulis tesnya.']),
    { layout: 'bullets', subtitle: 'Salah kaprah', title: '"Di Tempatku Normal"', message: 'Kalimat itu baru menjelaskan satu ponsel, yaitu milikmu.', points: ['Ponsel, akun, data, dan jaringannya berbeda.', 'Ganti dengan: "Keadaan ini bisa kucoba di mana?"', 'Pekerjaannya kembali ke tanganmu.'] },
    { layout: 'cards', subtitle: 'Menggali laporan', title: 'Tiga Pertanyaan untuk Pelapor', message: 'Seperti montir yang bertanya: bunyinya saat digas atau direm?', cards: [
      { title: 'Sedang mau apa?', desc: 'Tujuannya, sebelum tombolnya.', icon: '1' },
      { title: 'Apa yang muncul?', desc: 'Setelah menekan apa, tulisannya apa.', icon: '2' },
      { title: 'Apa yang berbeda?', desc: 'Paling diremehkan, paling sering membuka jalan.', icon: '3' }] },
    { layout: 'split', subtitle: 'Pesan error', title: 'Aplikasi yang Menutup Mulut', leftTitle: 'Membisu', leftPoints: ['"Error"', 'Alasan dari server dibuang.', 'Pengguna harus melapor.'], rightTitle: 'Menjelaskan', rightPoints: ['"Nota ini sudah diambil kemarin."', 'Alasannya diteruskan.', 'Sering tidak perlu melapor.'] },
    { layout: 'bullets', subtitle: 'Dua kolom', title: 'Dua Ponsel Kembar, Dua Hasil', message: 'Tipe hanya menceritakan ponsel saat keluar dari kotaknya.', points: ['Versi aplikasi dan sistem.', 'Format jam, zona waktu, bahasa.', 'Ukuran huruf, izin, hemat baterai.', 'Baris yang kosong juga petunjuk.'] },
    { layout: 'cards', subtitle: 'Di luar meja', title: 'Tiru Keadaan Buruk', message: 'Yang khusus itu mejamu. Bagi pengguna, sinyal lemah adalah hari biasa.', cards: [
      { title: 'Jaringan', desc: 'Perlambat, lalu putuskan di tengah pengiriman.', icon: '1' },
      { title: 'Memori', desc: 'Nyalakan "Jangan simpan aktivitas" di Android.', icon: '2' },
      { title: 'Layar', desc: 'Huruf besar, layar kecil, sinar matahari.', icon: '3' },
      { title: 'Data', desc: 'Ratusan baris, nama mirip, isian kosong.', icon: '4' }] },
    { layout: 'bullets', subtitle: 'Langkah yang hilang', title: 'Rekam Sebelum Mencoba', message: 'Percobaan yang berhasil memunculkan bug sering tidak bisa kamu ingat utuh.', points: ['Nyalakan perekam layar sejak awal.', 'Putar pelan, tulis setiap sentuhan.', 'Kebiasaan kecil juga langkah.', 'Kode sama, hasil beda: ada hal lain yang berbeda.'] },
    { layout: 'code', subtitle: 'Menjadi tes', title: 'Urutan Terpendek yang Gagal', message: 'Tes ditulis sebelum perbaikan, dan harus gagal dulu.', code: `test('undangan ke tamu yang dipilih', () => {
  const layar = bukaDaftarTamu(tamuContoh);
  layar.cari('rah');
  layar.pilih(tamuPilihan.id);
  layar.cari('');   // langkah yang terlewat
  layar.kirim();
  expect(undanganTerakhir().tamuId)
    .toBe(tamuPilihan.id);
});` },
    { layout: 'split', subtitle: 'Batas', title: 'Kejar atau Lewati?', leftTitle: 'Tidak perlu dikejar', leftPoints: ['Error menunjuk baris yang salah.', 'Semua orang kena: periksa server.', 'Dampaknya sangat ringan.'], rightTitle: 'Layak dikejar', rightPoints: ['Hanya menimpa sebagian orang.', 'Menyangkut uang atau data.', 'Pernah ditutup dengan "mungkin".'] },
    { layout: 'bullets', subtitle: 'Coba sekarang', title: 'Empat Baris yang Bisa Diikuti', message: 'Kalau rekanmu bertanya "maksudnya?", masih ada langkah di kepalamu.', points: ['Keadaan awal.', 'Langkah.', 'Yang terjadi, dan yang seharusnya.', 'Berikutnya: Part 2, menangani insiden.'] }
  ],
  [s2]: [
    cover('Part 2 dari 3', 'Menangani Insiden', 'Saat orang tertahan karena sistemmu, penyebab boleh menunggu.', ['Kendali, dampak, pemulihan.', 'Kabar dan evaluasi yang jujur.']),
    { layout: 'bullets', subtitle: 'Pesan pertama', title: '"Mungkin Cuma Satu Orang"', message: 'Jumlah laporan tidak sama dengan jumlah korban.', points: ['Kebanyakan orang yang terjebak tidak menulis pesan.', 'Server uji tidak sama dengan yang dipakai pengguna.', 'Lihat catatan kegagalan di sistem sebenarnya.', 'Ada kegagalan kedua? Itu insiden.'] },
    { layout: 'cards', subtitle: 'Lima menit pertama', title: 'Urutan Saat Gangguan Diakui', message: 'Penyebab sengaja tidak ada di daftar ini.', cards: [
      { title: 'Catat', desc: 'Jam dan kata asli pelapor.', icon: '1' },
      { title: 'Cari yang kedua', desc: 'Catatan kegagalan dan tim layanan.', icon: '2' },
      { title: 'Tunjuk kendali', desc: 'Satu nama, disebut di grup.', icon: '3' },
      { title: 'Ukur dampak', desc: 'Siapa, di mana, sejak kapan, apa yang masih jalan.', icon: '4' }] },
    { layout: 'split', subtitle: 'Peran', title: 'Pemegang Kendali dan Penyelidik', leftTitle: 'Pemegang kendali', leftPoints: ['Tidak membuka kode.', 'Tahu siapa mengerjakan apa.', 'Menjaga jam dan kabar.'], rightTitle: 'Penyelidik', rightPoints: ['Orang yang paling paham sistem.', 'Melapor ke satu orang.', 'Tidak mengambil keputusan diam-diam.'] },
    { layout: 'bullets', subtitle: 'Pulihkan', title: '"Sebentar, Hampir Ketemu"', message: 'Itu perasaan, belum perkiraan waktu.', points: ['Terjemahkan menit ke jumlah orang yang tertahan.', 'Tanya: apa yang paling cepat membuatnya bekerja lagi?', 'Mulai rusak setelah rilis? Versi lama mungkin jawabannya.'] },
    { layout: 'split', subtitle: 'Keputusan', title: 'Rollback atau Perbaikan Cepat', leftTitle: 'Rollback kalau', leftPoints: ['Penyebab belum pasti.', 'Versi lama terbukti sehat.', 'Bentuk data tidak berubah.'], rightTitle: 'Perbaikan cepat kalau', rightPoints: ['Penyebab sudah pasti.', 'Ubahannya kecil dan sempat diuji.', 'Versi lama tidak bisa membaca data.'] },
    { layout: 'cards', subtitle: 'Kabar', title: 'Tiga Kalimat Tanpa Penyebab', message: 'Jawaban belum ada, tetapi kabar sudah ada.', cards: [
      { title: 'Dampak', desc: 'Apa yang tidak bisa dilakukan, sejak kapan.', icon: '1' },
      { title: 'Tindakan', desc: 'Apa yang bisa mereka lakukan sekarang.', icon: '2' },
      { title: 'Waktu', desc: 'Kapan kabar berikutnya, selesai atau belum.', icon: '3' }] },
    { layout: 'split', subtitle: 'Evaluasi', title: 'Dari "Siapa" ke "Bagaimana Bisa"', leftTitle: 'Mencari orang', leftPoints: ['Siapa yang mengubah ini?', 'Lain kali lebih teliti.', 'Orang mulai menyimpan rahasia.'], rightTitle: 'Mencari celah', rightPoints: ['Bagaimana bisa lolos?', 'Apa yang diketahui saat itu?', 'Potongan cerita keluar sendiri.'] },
    { layout: 'bullets', subtitle: 'Satu perbaikan', title: 'Pilih yang Paling Kuat Menahan', message: 'Beri nama, tenggat, dan cara membuktikannya.', points: ['Lemah: janji lebih teliti.', 'Sedang: alarm saat kegagalan naik.', 'Kuat: satuan ditulis di nama pengaturan.', 'Terkuat: server menolak menyala kalau pengaturan kosong.'] },
    { layout: 'bullets', subtitle: 'Siapkan hari ini', title: 'Sebelum Gangguan Berikutnya', message: 'Jalan mundur dilatih saat keadaan tenang.', points: ['Coba rollback di server uji sambil melihat jam.', 'Simpan contoh kabar tiga kalimat.', 'Kebocoran data atau keselamatan: libatkan yang berwenang.', 'Berikutnya: Part 3, debugging sampai akar.'] }
  ],
  [s3]: [
    cover('Part 3 dari 3', 'Debugging sampai Akar', 'Setiap langkah harus membuang kemungkinan, jangan menambah perubahan.', ['Dugaan tertulis dan pembelahan.', 'Asumsi, akar, dan tes yang gagal.']),
    { layout: 'bullets', subtitle: 'Jebakan pertama', title: 'Tujuh Perubahan, Satu Kebingungan', message: 'Selisihnya mengecil. Kemajuan, atau kesalahan baru yang saling menutupi?', points: ['Dugaan pertama terasa seperti ingatan.', 'Perubahan yang menumpuk menggeser titik awal.', 'Simpan ke samping, kembali ke keadaan semula.', 'Pastikan bug aslinya masih muncul.'] },
    { layout: 'cards', subtitle: 'Satu putaran', title: 'Tulis, Ramalkan, Ubah, Amati', message: 'Kalau ramalannya tidak bisa ditulis, dugaannya belum jelas.', cards: [
      { title: 'Tulis', desc: 'Dugaan dalam satu kalimat.', icon: '1' },
      { title: 'Ramalkan', desc: 'Apa yang terlihat kalau benar.', icon: '2' },
      { title: 'Ubah', desc: 'Satu hal saja.', icon: '3' },
      { title: 'Amati', desc: 'Catat, lalu kembalikan kalau gugur.', icon: '4' }] },
    { layout: 'split', subtitle: 'Membelah', title: 'Ganti Pertanyaannya', leftTitle: '"Kenapa?"', leftPoints: ['Empat belas kemungkinan.', 'Diperiksa satu per satu.', 'Log di semua tempat.'], rightTitle: '"Di sebelah mana?"', rightPoints: ['Gambar jalur data.', 'Lihat nilai di titik tengah.', 'Buang separuh yang terbukti baik.'] },
    { layout: 'code', subtitle: 'Membelah waktu', title: 'git bisect', message: '64 commit, enam jawaban. Commit kecil membuat hasilnya tajam.', code: `git bisect start
git bisect bad
git bisect good v2.3.0
# uji, lalu jawab: good / bad / skip
git bisect reset

# otomatis, kalau sudah ada skrip tes
git bisect run ./cek-laporan.sh` },
    { layout: 'bullets', subtitle: 'Asumsi', title: 'Curigai yang "Sudah Pasti Benar"', message: 'Semua sudah dicentang dan bugnya masih ada? Salah satu centangmu keliru.', points: ['Membaca kode belum sama dengan menguji.', '"Dari dulu juga begitu" adalah alasan terlemah.', 'Fakta yang benar bisa menggendong dugaan yang salah.', 'Jelaskan masalahnya ke orang yang tidak menulis kode.'] },
    { layout: 'code', subtitle: 'Tambalan dan akar', title: 'Kenapa Harus Aku yang Mengetik Tujuh?', message: 'Sabtu 06.40 WIB adalah Jumat 23.40 UTC. Makassar butuh delapan jam.', code: `-- tambalan: hanya benar untuk WIB
WHERE DATE(waktu + INTERVAL '7 hours')
      = :tanggal

-- akar: toko punya zona sendiri
WHERE DATE(waktu AT TIME ZONE
      toko.zona_waktu) = :tanggal` },
    { layout: 'bullets', subtitle: 'Tes', title: 'Gagal Dulu, Baru Perbaiki', message: 'Tes itu harus melihat bug yang sama dengan yang dilihat pengguna.', points: ['Tulis kasus yang gagal dan jalankan.', 'Tambah kasus yang selama ini benar.', 'Perbaiki sampai keduanya hijau.', 'Cari tempat lain dengan pola sama.'] },
    { layout: 'split', subtitle: 'Kapan cukup', title: 'Tambalan yang Jujur', leftTitle: 'Tambalan boleh', leftPoints: ['Skrip sekali pakai.', 'Fitur segera dihapus.', 'Tulis: belum beres apa, gagal kapan, siapa kembali.'], rightTitle: 'Kejar akarnya', rightPoints: ['Menyangkut uang dan data.', 'Hitungan disalin ke banyak tempat.', 'Bug yang sama datang lagi.'] },
    { layout: 'bullets', subtitle: 'Penutup seri', title: 'Amati Sekali Lagi', message: 'Mengamati lebih murah daripada membatalkan.', points: ['Pulihkan, kabari, munculkan.', 'Duga, belah, uji.', 'Tanyakan "mengapa" sekali lagi sebelum menutup tiket.', 'Berikutnya: Seri Merawat.'] }
  ]
};

// ───────────────────────────── Carousels ─────────────────────────────

const slide = (label: string, title: string, body: string, extra: Partial<PostSlide> = {}): PostSlide =>
  ({ num: '', label, title, body, theme: 'white', ...extra });

export const postSlides: Record<string, PostSlide[]> = {
  [s0]: [
    slide('Memperbaiki · Prolog', 'Laporan masuk, jangan langsung buka kode', 'Isinya cuma satu kata: "Error". Yang kamu lakukan beberapa menit berikutnya menentukan apakah bug itu kembali bulan depan. Geser →'),
    slide('Refleks', 'Gerakan cepat bisa menghapus bukti', 'Terasa sibuk, belum tentu maju.', { bullets: ['Pasang ulang: data lokal bisa hilang.', 'Restart server: keadaan aslinya lenyap.', 'Ubah kode: titik awalnya bergeser.'] }),
    slide('Tesisnya', 'Lihat dulu, ubah belakangan', 'Bug yang bisa dimunculkan kapan saja menjawab ya atau tidak. Bug yang hanya kamu dengar ceritanya menjawab "mungkin", dan itu bisa makan seminggu.'),
    slide('Tiga pertanyaan', 'Tanya ini sebelum menyentuh kode', 'Urutannya penting.', { bullets: ['Adakah orang yang tertahan sekarang?', 'Bisakah aku memunculkannya sendiri?', 'Di sebelah mana rusaknya?'] }),
    slide('Pola', 'Tiga sumber bug yang sering berulang', 'Daftar periksa saat kamu buntu.', { bullets: ['Satu nilai, dua arti.', 'Diuji di tempat yang terlalu nyaman.', 'Kabarnya berhenti di tengah jalan.'] }),
    slide('Batasnya', 'Tidak semua bug butuh prosedur', 'Salah ketik cukup dibetulkan. Pakai cara lengkap saat tebakan pertama meleset, saat uang atau data dipertaruhkan, atau saat bug yang sama datang lagi.'),
    slide('Simpan ini', 'Mulai dari pengamatan yang baik', 'Tiga part menunggu: membuat bug muncul, menangani insiden, dan debugging sampai akar. Baca catatan lengkapnya di blog.', { theme: 'black' })
  ],
  [s1]: [
    slide('Memperbaiki · 1/3', 'Laporan "Error" itu belum selesai bercerita', 'Pelapor menyimpan hampir semua yang kamu butuhkan. Ia hanya tidak tahu bagian mana yang penting. Geser →'),
    slide('Bertanya', 'Tiga pertanyaan yang membuka cerita', 'Lebih cepat lewat telepon.', { bullets: ['Tadi sedang mau mengerjakan apa?', 'Setelah menekan apa, apa yang muncul?', 'Ada yang berbeda dari biasanya?'] }),
    slide('Salah kaprah', '"Di tempatku normal"', 'Kalimat itu baru menjelaskan satu ponsel. Ganti dengan pertanyaan yang membuatmu bergerak: keadaan ini bisa kucoba di mana?'),
    slide('Dua kolom', 'Ponsel kembar, setelannya berbeda', 'Bandingkan ponselmu dan ponsel pelapor.', { bullets: ['Versi aplikasi dan sistem.', 'Format jam dan zona waktu.', 'Bahasa dan ukuran huruf.', 'Izin, baterai, sisa memori.'] }),
    slide('Di luar meja', 'Sinyal lemah itu hari biasa', 'Perlambat jaringan, putuskan di tengah pengiriman, pakai data ratusan baris. Lalu pakai ponsel terlemah milik penggunamu selama sehari.'),
    slide('Langkah hilang', 'Rekam layar sebelum mencoba', 'Bug sering muncul karena sentuhan kecil yang tidak kamu sadari, misalnya menghapus kata pencarian. Putar rekamannya pelan dan tulis semuanya.'),
    slide('Simpan ini', 'Bisa diulang berarti hampir selesai', 'Tulis urutan terpendek yang gagal, jadikan tes, baru perbaiki. Contoh dan daftarnya ada di catatan lengkap di blog.', { theme: 'black' })
  ],
  [s2]: [
    slide('Memperbaiki · 2/3', 'Penyebab boleh menunggu, pengguna tidak', 'Saat orang tertahan karena sistemmu, pekerjaan pertama adalah membebaskan mereka. Geser →'),
    slide('Pesan pertama', '"Mungkin cuma satu orang"', 'Jumlah laporan tidak sama dengan jumlah korban. Buka catatan kegagalan di sistem sebenarnya dan cari yang kedua sebelum memutuskan ukurannya.'),
    slide('Kendali', 'Satu orang mengatur, tidak membuka kode', 'Ia menjaga jam dan arah.', { bullets: ['Siapa yang kena?', 'Di mana, dan sejak kapan?', 'Apa yang masih jalan?'] }),
    slide('Pulihkan', '"Sebentar, hampir ketemu"', 'Kalimat itu menggambarkan perasaan. Kalau penyebab belum pasti dan versi lama terbukti sehat, kembalikan dulu. Selidiki setelah tenang.'),
    slide('Kabar', 'Tiga kalimat, tanpa menebak penyebab', 'Kirim walau jawabannya belum ada.', { bullets: ['Dampak: apa yang tidak bisa, sejak kapan.', 'Tindakan: yang bisa dilakukan sekarang.', 'Waktu: kapan kabar berikutnya.'] }),
    slide('Evaluasi', 'Ganti "siapa" dengan "bagaimana bisa"', 'Selama ada satu tersangka, orang lain menyimpan potongan ceritanya. Mulai dari bagianmu sendiri, lalu tulis urutan kejadiannya bersama.'),
    slide('Simpan ini', 'Latih jalan mundur saat tenang', 'Coba rollback di server uji sambil melihat jam. Peta keputusan dan contoh kabarnya ada di catatan lengkap di blog.', { theme: 'black' })
  ],
  [s3]: [
    slide('Memperbaiki · 3/3', 'Tujuh perubahan, mana yang berpengaruh?', 'Kalau kamu tidak bisa menjawabnya, kamu sedang menebak sambil berlari. Ada cara yang lebih tenang. Geser →'),
    slide('Satu putaran', 'Satu dugaan, satu perubahan', 'Tulis hasilnya sebelum melihatnya.', { bullets: ['Tulis dugaan dalam satu kalimat.', 'Ramalkan yang akan terlihat.', 'Ubah satu hal, amati, catat.', 'Tidak terbukti? Kembalikan.'] }),
    slide('Membelah', 'Tanya "di sebelah mana?"', 'Gambar jalur datanya, lihat nilainya di tengah. Masih benar atau sudah salah? Setiap jawaban membuang separuh kemungkinan.'),
    slide('git bisect', '64 commit, enam jawaban', 'Git memilih titik tengahnya, kamu menjawab good atau bad. Kalau sudah punya skrip tes, git bisect run bisa menjawab sendiri.'),
    slide('Asumsi', 'Curigai yang "sudah pasti benar"', 'Semua bagian sudah dicentang dan bugnya masih ada? Salah satu centangmu keliru. Mulai dari yang alasannya "dari dulu juga begitu".'),
    slide('Akar', 'Tanyakan "mengapa" sekali lagi', 'Sebelum menutup tiket.', { bullets: ['Buat tes yang gagal, baru perbaiki.', 'Cari tempat lain dengan pola sama.', 'Tambalan? Tulis kapan ia akan gagal.'] }),
    slide('Simpan ini', 'Mengamati lebih murah daripada membatalkan', 'Satu halaman pelajaran dari seluruh seri, lengkap dengan contoh kode, ada di catatan lengkap di blog.', { theme: 'black' })
  ]
};
