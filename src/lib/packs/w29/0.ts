import { p, ul, ol, b, c, pre, table, vs, checks, story, chat, iceberg, fig, node, arr, row, pair } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w29-prolog-takut-menyentuh-yang-masih-jalan',
    title: 'Takut Menyentuh yang Masih Jalan',
    excerpt: 'Satu komentar larangan, satu kardus berisi kartu antrean, dan sebuah tes yang membuka rahasia lama. Prolog tentang mengubah kode yang ditakuti.',
    tags: ['Kode lama', 'Refactoring'],
    lead: 'Kode yang paling ditakuti di sebuah tim jarang yang paling rusak. Biasanya justru yang masih jalan setiap hari, dipakai banyak orang, dan tidak ada lagi yang ingat mengapa bentuknya begitu.',
    sections: [
      { id: 'pintu', title: 'Tiga baris yang tidak jadi diketik', body:
        p('Bayangkan sebuah puskesmas membuka poli gigi. Kursi periksanya sudah datang, dokternya mulai hari Senin. Yang belum ada hanya nomor antreannya. Poli umum memakai huruf A, poli anak memakai huruf B, dan gigi minta huruf C.',
          'Kamu membuka kode aplikasi antrean. Tempat untuk huruf C terlihat jelas, mungkin tiga baris saja. Lalu matamu naik ke komentar di atas fungsinya:') +
        pre('// JANGAN DIUBAH. SUDAH JALAN.') +
        p('Tanpa nama, tanpa tanggal, tanpa alasan. Besok pagi sekitar seratus orang akan mengambil nomor dari fungsi ini. Kamu menutup berkasnya dan berjanji akan bertanya dulu.',
          'Kalau kamu pernah berada di posisi itu, tulisan ini untukmu. Kita akan mengikuti fungsi antrean tersebut dari saat ia ditakuti sampai menjadi kode biasa. Ada enam gagasan di sepanjang jalan, dan masing-masing punya artikel lanjutan.') +
        story('Peta perjalanan', 'Enam gagasan, satu fungsi antrean.',
          { at: '1', title: 'Komentar larangan', text: 'Bahayanya disebut, letaknya tidak.' },
          { at: '2', title: 'Biarkan saja', text: 'Risikonya berpindah ke meja loket.', tag: 'terasa aman', mood: 'up' },
          { at: '3', title: 'Takut yang makin mahal', text: 'Salinan dan kerja tangan bertambah.', tag: 'tagihan datang', mood: 'down' },
          { at: '4', title: 'Tes pertama', text: 'Kelakuan sekarang dicatat apa adanya.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Perubahan kecil', text: 'Empat rilis yang mudah ditarik.', mood: 'up' },
          { at: '6', title: 'Rasa aman', text: 'Dibangun dari kesalahan yang murah.' }) },
      { id: 'larangan', title: 'Peringatan yang hanya membawa takut', body:
        p('Komentar itu tidak ditulis karena jahat. Mungkin penulisnya baru saja memadamkan gangguan di pagi yang ramai dan takut kejadiannya terulang. Ia menulis hal tercepat yang bisa melindungi loket.',
          'Sayangnya, yang sampai kepadamu hanya separuh. Kamu tahu ada bahaya, tetapi tidak tahu di baris mana. Maka seluruh fungsi kamu hindari. Seandainya tertulis “pernah rusak ketika jam diubah”, kamu akan tahu bahwa menambah huruf C kemungkinan aman, asalkan urusan jam tidak kamu sentuh.',
          'Rasa takutmu sendiri sehat. Ia tanda bahwa kamu mengerti ada orang sakit di ujung kode ini. Yang menentukan adalah apa yang kamu lakukan pada menit berikutnya: berhenti di rasa itu, atau mengubahnya menjadi pertanyaan yang bisa diperiksa.') },
      { id: 'biarkan', title: 'Keputusan yang tampak gratis', body:
        p('Kamu bertanya kepada orang yang lebih lama di tim. Jawabannya, “Biarkan saja selama jalan.” Nasihat itu masuk akal. Kalau loket berhenti lima belas menit, ruang tunggu penuh orang marah. Pasien gigi masih sedikit. Petugas loket bisa menulis C1, C2, C3 di kartu kecil. Untuk sementara.',
          'Di tiket kamu menulis: risiko rendah, tidak ada perubahan kode. Sebulan kemudian kamu datang ke puskesmas untuk urusan lain dan melihat kardus sepatu di meja loket. Isinya ratusan kartu tulisan tangan.') +
        fig('Yang terlihat di tiket dan yang terjadi di loket', 'Risikonya tidak hilang. Ia pindah ke kotak yang disorot.',
          row(pair(node('Tiket', 'Tidak ada perubahan kode'), node('Kode', 'Tetap stabil')), arr('dialihkan'), pair(node('Kardus sepatu', 'Lima puluh kartu tiap pagi', true), node('Petugas loket', 'Empat puluh menit sehari')))) +
        p('Tidak ada keluhan yang pernah masuk. Petugasnya sibuk melayani antrean, jadi ia mencari akal, dan akal itu menjadi kebiasaan. Tidak mengubah kode ternyata juga sebuah keputusan, lengkap dengan orang yang menanggungnya. Hanya saja tidak ada yang menuliskan namanya.',
          'Membiarkan kode bisa menjadi pilihan yang tepat. Agar pantas disebut pilihan, ia perlu jawaban untuk tiga hal: siapa yang menanggung, berapa lama, dan kapan ditinjau.') },
      { id: 'mahal', title: 'Satu larangan, banyak keturunan', body:
        p('Kembali ke kantor, kamu membuka kode itu dengan perasaan baru dan menemukan hal yang dulu terlewat. Poli anak tidak memakai fungsi keramat tersebut. Ada salinannya, dengan huruf B, buatan seseorang yang rupanya juga takut. Ketika format nomor di laporan berubah, salinan itu tertinggal. Sejak saat itu laporan poli anak selalu dirapikan dengan tangan.') +
        iceberg('Harga satu komentar', 'Tidak ada yang rusak di bagian bawah. Semuanya jalan, dengan cara memutar.', '“Jangan diubah. Sudah jalan.”',
          'Satu salinan yang tertinggal', 'Laporan yang dirapikan setiap bulan', 'Kardus berisi kartu tulisan tangan', 'Pengetahuan tim yang terus berkurang') +
        p('Butir terakhir paling pelan dan paling mahal. Kode itu diam, tetapi orang yang memahaminya terus berkurang. Suatu hari fungsinya pasti harus diubah, dan pada hari itu tim akan tahu lebih sedikit daripada sekarang. Kalau kamu ragu kapan harus mulai memahami, hari ini biasanya yang termurah.') },
      { id: 'tes', title: 'Tes yang tidak menghakimi', body:
        p('Kamu masih belum mengubah apa pun. Yang kamu tulis adalah tes, dengan arah terbalik dari biasanya. Jalankan fungsi lama, lihat hasilnya, catat hasil itu sebagai harapan. Setelah A7 muncul A8. Setelah A99 muncul A100. Semua ditulis apa adanya.',
          'Lalu tes keenam memberi kejutan. Nomor seharusnya kembali ke A1 setiap hari baru. Pukul 07.10, benar. Pukul 06.50, nomornya malah melanjutkan antrean kemarin. Ternyata server memakai UTC, dan tengah malam UTC jatuh pada pukul tujuh pagi waktu puskesmas. Bagi fungsi itu, hari baru dimulai pukul tujuh.',
          'Loket buka pukul 07.30, jadi tidak pernah ada yang tahu. Kalau dulu seseorang mengutak-atik jam dan nomornya melompat di tengah antrean, komentar berhuruf besar tadi mendadak masuk akal.',
          'Kamu tidak membetulkannya hari itu. Tesnya ditulis sesuai kenyataan, lengkap dengan keanehannya, sampai semuanya hijau. Sekarang ada sesuatu selain manusia yang akan berteriak kalau kelakuan fungsi itu bergeser.') },
      { id: 'kecil', title: 'Empat rilis dan satu sakelar', body:
        p('Barulah perubahan dimulai, dipecah menjadi bagian yang masing-masing mudah ditarik:') +
        ol('Huruf A dan B dikeluarkan dari fungsi menjadi masukan. Hasilnya tidak berubah.',
          'Poli anak memakai fungsi yang sama, lalu salinannya dihapus.',
          'Huruf C ditambahkan di balik sakelar pengaturan yang masih mati.',
          'Pergantian hari dipindah ke tengah malam waktu setempat, setelah petugas setuju.') +
        p('Hari ketika sakelar C dinyalakan tidak mulus. Nomornya tercetak, tetapi layar di ruang tunggu tetap kosong.') +
        chat('Pagi pertama huruf C', 'Percakapan yang pendek karena jalan mundurnya sudah ada.',
          { who: 'Loket', text: 'C1 dipanggil, tapi layarnya kosong.' },
          { who: 'Kamu', text: 'Kumatikan dulu. Pakai kartu lagi, ya. Poli umum aman?', me: true },
          { who: 'Loket', text: 'Aman. Sudah normal.' }) +
        p('Satu menit, dan poli umum tidak pernah terganggu. Penyebabnya dicari dengan tenang siang itu, perbaikannya dipasang sore hari, sakelarnya dinyalakan lagi esok pagi.',
          'Harganya jujur saja: tiga baris yang dulu kamu bayangkan menjadi dua setengah minggu. Atasan sempat bertanya dua kali mengapa belum selesai. Sakelarnya pun harus dibuang nanti, supaya tidak menjadi misteri berikutnya. Sebagai gantinya, kardus sepatu itu bisa dibawa pulang.') },
      { id: 'aman', title: 'Yang berubah di akhir jalan', body:
        p('Komentar larangan sudah tidak ada. Gantinya sekumpulan tes dan satu kalimat tentang pergantian hari. Kamu mungkin tidak merasa lebih berani. Kesalahanmu saja yang menjadi lebih murah: cepat ketahuan, kecil ukurannya, dan bisa ditarik.',
          'Tidak semua kode tua perlu dibawa melewati jalan ini. Yang tidak pernah diminta berubah dan tidak merepotkan siapa pun boleh terus tidur. Sistem yang akan segera dimatikan juga begitu. Dan ingat bahwa sakelar tidak mengembalikan data yang terhapus. Untuk itu kamu butuh cadangan yang pernah dicoba dipulihkan.') +
        table(['Kalau kamu sering...', 'Mulai dari gagasan'],
          ['Mundur karena sebuah komentar', '1. Komentar larangan'],
          ['Menutup tiket dengan “dikerjakan manual dulu”', '2. Biarkan saja'],
          ['Menemukan kode kembar', '3. Takut yang makin mahal'],
          ['Bingung mengetes kode tanpa dokumen', '4. Tes pertama'],
          ['Tegang setiap hari rilis', '5. Perubahan kecil'],
          ['Ingin timmu lebih tenang', '6. Rasa aman']) +
        p('Sebelum lanjut, coba ingat satu bagian yang dihindari timmu. Lalu pikirkan siapa yang sedang bekerja memutar karena bagian itu tidak boleh disentuh. Mungkin di suatu meja ada kardus yang belum pernah kamu lihat.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w29-38-satu-halaman-sebelum-menyentuh-kode-lama',
    title: 'Satu Halaman Sebelum Menyentuh Kode Lama',
    excerpt: 'Ringkasan perjalanan satu fungsi yang ditakuti: enam gagasan, kalimat siap pakai, dan daftar periksa dari komentar larangan sampai rilis terakhir.',
    tags: ['Ringkasan', 'Kode lama'],
    lead: 'Buka halaman ini ketika kursormu berhenti di depan kode yang tidak kamu percayai. Kamu tidak perlu membaca semuanya. Cari baris yang cocok dengan keadaanmu, lalu mulai dari sana.',
    sections: [
      { id: 'jejak', title: 'Dari larangan menjadi kode biasa', body:
        p('Semuanya berawal dari satu huruf antrean yang tidak jadi ditambahkan. Karena fungsinya dilarang disentuh, pekerjaan itu pindah ke tangan petugas loket. Yang akhirnya membuka jalan adalah tes yang mencatat kelakuan lama, dan perubahan yang dipecah sampai tiap potongannya mudah ditarik.') +
        vs('Fungsi yang sama, sebelum dan sesudah', 'Dulu', 'Sekarang',
          ['“Jangan diubah”', 'Satu kalimat yang menyebut sebabnya'],
          ['Dihindari semua orang', 'Dibuka siapa pun yang butuh'],
          ['Dua salinan yang berbeda', 'Satu fungsi dengan masukan'],
          ['Kabar rusak dari telepon', 'Kabar rusak dari tes'],
          ['Lima puluh kartu tiap pagi', 'Kardusnya sudah kosong']) +
        p('Tidak ada satu langkah pun yang butuh kepandaian istimewa. Yang dibutuhkan adalah urutan, dan kesediaan untuk memasang hal-hal yang tidak terlihat hasilnya.') },
      { id: 'enam', title: 'Enam gagasan dan kalimat siap pakai', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Komentar larangan', 'Bahaya tanpa alasan hanya mewariskan takut.', '“Dulu kejadian apa yang membuat ini ditulis?”'],
          ['Biarkan saja', 'Diam juga keputusan, dan ada yang menanggung.', '“Boleh ditunda, kita lihat lagi tanggal [tanggal].”'],
          ['Makin mahal', 'Salinan dan kerja tangan tumbuh pelan-pelan.', '“Apa yang kamu catat di luar aplikasi?”'],
          ['Tes pertama', 'Catat yang terjadi, termasuk yang aneh.', '“Ini kelakuan saat ini, belum tentu aturannya.”'],
          ['Perubahan kecil', 'Satu rilis, satu tersangka.', '“Kumatikan dulu, sebabnya kucari setelah normal.”'],
          ['Rasa aman', 'Keberanian mengikuti biaya salah.', '“Kalau ini keliru, berapa lama sampai kita tahu?”']) },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum mengubah',
          'Aku sudah membaca fungsinya sampai habis dan menandai yang gelap.',
          'Aku tahu siapa yang memakai hasilnya.',
          'Aku sudah mencari kembarannya di seluruh proyek.',
          'Ada tes yang mencatat kelakuan sekarang di sekitar titik yang akan kusentuh.',
          'Hasil yang aneh sudah ditandai dan ditanyakan, belum dibetulkan.') +
        checks('Sebelum memasang',
          'Isi rilis ini muat dalam satu kalimat.',
          'Aku tahu apakah hasilnya boleh berubah.',
          'Cara membatalkannya tertulis, dan orang lain bisa melakukannya.',
          'Kalau ada data yang dihapus, cadangannya pernah dicoba dipulihkan.',
          'Waktunya sepi, dan ada yang menjaga.',
          'Sakelar punya tanggal dibuang.') +
        p('Untuk memperbaiki salah ketik di label, lewati saja semuanya. Daftar ini untuk kode yang membuatmu menahan napas.') },
      { id: 'mana', title: 'Kamu sedang berada di mana?', body:
        p('Pikirkan satu bagian yang dihindari timmu, lalu pilih kalimat yang paling mendekati:') +
        ul(`${b('“Aku tidak tahu mengapa kami takut.”')} Cari asal-usulnya lebih dulu. Setengah jam di riwayat git dan satu percakapan biasanya cukup untuk mempersempit larangannya.`,
          `${b('“Aku tahu sebabnya, tetapi belum ada tes.”')} Tulis satu, untuk keadaan yang paling biasa. Berhenti di situ, lalu tambah lagi lain hari.`,
          `${b('“Tesnya ada, tetapi rilisnya tetap menegangkan.”')} Masalahnya mungkin di ukuran perubahan atau jalan mundur. Coba latih membatalkan sekali, pada hari yang tenang.`,
          `${b('“Tidak ada yang meminta perubahan di sana.”')} Pastikan juga tidak ada yang bekerja memutar. Kalau benar tidak ada, biarkan tidur dan pakai tenagamu di tempat lain.`) +
        p('Kalau dua kalimat terasa cocok, pilih yang lebih atas. Urutannya memang disusun dari pemahaman menuju perubahan.') },
      { id: 'langkah', title: 'Satu langkah, lalu satu pertanyaan', body:
        p('Pilih satu berkas yang dihindari. Tulis satu tes yang mencatat apa yang dilakukannya hari ini. Jangan mengubah kodenya, bahkan kalau kamu melihat sesuatu yang jelas keliru. Beri tanda, simpan, dan pastikan tes itu ikut berjalan pada perubahan berikutnya.',
          'Setelah itu, ajukan satu pertanyaan kepada orang yang memakai aplikasimu: adakah sesuatu yang kamu kerjakan dengan tangan karena aplikasinya belum bisa? Kalau memungkinkan, tanyakan sambil berdiri di dekat mejanya.',
          'Jawabannya akan memberi tahu apakah berkas yang kamu pilih memang layak didahulukan. Kadang keduanya bertemu di tempat yang sama. Kadang kamu menemukan kardus lain, di meja lain, dan itu titik mulai yang lebih baik daripada rasa penasaranmu sendiri.') },
    ],
  },
];
