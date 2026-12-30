import { p, ul, ol, b, quote, table, story, chat, vs, checks, iceberg, anatomy, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w20-prolog-kabar-sebelum-jawaban',
    title: 'Memberi Kabar Saat Belum Punya Jawaban',
    excerpt: 'Dua puluh dua percakapan menunggu, dan kamu diminta diam sampai tim yakin. Prolog tentang tiga kalimat yang bisa dikirim jauh sebelum penyebabnya ketemu.',
    tags: ['Insiden', 'Komunikasi'],
    lead: 'Kali ini kamu duduk di sisi lain ruangan. Tidak ada kode di layarmu, hanya deretan orang yang bertanya hal yang sama, dan tanda centang yang memberi tahu mereka bahwa pesannya sudah kamu baca.',
    sections: [
      { id: 'kursi', title: 'Pukul 16.46, sembilan belas percakapan', body:
        p('Kamu bertugas di layanan pelanggan aplikasi parkir. Sejak pukul empat lewat, palang keluar di lima gedung menolak orang yang sudah membayar. Di seberang ruangan, tiga programmer menatap layar tanpa bicara.',
          'Isi pesan yang masuk mirip semua. “Sudah bisa belum?” “Saya harus bayar lagi?” “Ada orangnya tidak ini?” Kamu menulis di grup tim, “Ada kabar?” Tidak ada yang membalas. Maka kamu berdiri dan mendatangi meja pemegang kendali.') +
        chat('Di samping mejanya', 'Jawabannya terdengar bertanggung jawab. Akibatnya dirasakan di lima gedung.',
          { who: 'Kamu', text: 'Aku jawab apa ke mereka?', me: true },
          { who: 'Pengatur', text: 'Jangan dulu. Tunggu sampai kita yakin.' }) +
        p('Kamu kembali ke kursi. Sembilan belas sudah menjadi dua puluh dua.',
          'Yang membuatnya berat, kamu tahu lebih banyak daripada mereka. Kamu tahu petugas sudah diminta membuka palang bagi siapa pun yang layarnya bertuliskan Lunas. Kamu tahu gangguannya ada di lima gedung. Hanya saja, tidak ada yang berkata bahwa kamu boleh mengatakannya.',
          'Dari kursi itu sampai pukul 17.30, ada enam gagasan yang bisa mengubah sore banyak orang tanpa memperbaiki satu baris kode pun. Masing-masing punya tulisan sendiri, dan prolog ini memperkenalkannya berurutan.') +
        story('Peta sore dari kursi penjawab', 'Enam gagasan, dari diam sampai menjadi kebiasaan.',
          { at: '1', title: '“Sudah bisa belum?”', text: 'Yang menjawab membutuhkan bahan.', mood: 'down' },
          { at: '2', title: 'Menunggu yakin', text: 'Kabar dan jawaban tercampur.', mood: 'down' },
          { at: '3', title: 'Diam ditafsirkan', text: 'Ruang kosong diisi oleh orang lain.', mood: 'down' },
          { at: '4', title: 'Tiga kalimat', text: 'Kabar pertama akhirnya berangkat.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Jam berikutnya', text: 'Janji kecil yang bisa ditepati.', mood: 'up' },
          { at: '6', title: 'Dampak, tindakan, waktu', text: 'Pola untuk gangguan selanjutnya.' }) },
      { id: 'yakin', title: 'Yakin yang bergerak menjauh', body:
        p('Alasan untuk menahan kabar itu masuk akal. Penyebabnya belum ketemu, jam selesainya belum diketahui. Kalau kalian menulis “lima menit lagi” dan ternyata satu jam, orang akan lebih marah. Lebih baik diam sebentar, lalu bicara sekali dengan lengkap.',
          'Pukul 16.50 seorang programmer berkata hampir ketemu, jadi kabarnya ditunda sebentar lagi. Pukul 16.57 ia berkata hampir ketemu untuk kedua kalinya. Rasa yakin yang ditunggu bergerak menjauh setiap kali didekati.',
          'Ada dua hal yang tercampur. ' + b('Jawaban') + ' menjelaskan apa yang rusak dan kapan beres. Itu memang belum ada. ' + b('Kabar') + ' menjelaskan apa yang sedang terjadi dan apa yang bisa dilakukan orang sekarang. Itu sudah ada sejak pukul 16.43, ketika pengatur menelepon pengelola gedung dan meminta palang dibuka dengan tangan.',
          'Tidak satu pun pengguna diberi tahu. Beberapa dari mereka masih duduk di mobil, menekan tombol di layar berulang-ulang, beberapa meter dari petugas yang siap menolong.') },
      { id: 'diam', title: 'Dua belas menit yang kosong', body:
        p('Pukul 16.55, sebuah pesan masuk dari pengelola gedung.') +
        quote('“Kalau memang tidak ada yang mengurus, saya buka semua palang. Terserah siapa yang belum bayar.”') +
        p('Pengatur terkejut. Tiga orang sedang mati-matian mengurusnya, dan ia baru menelepon dua belas menit yang lalu. Rasanya tidak adil. Dari pos parkir, dua belas menit itu kosong. Pengelola menjalankan satu permintaan, lalu tidak mendengar apa-apa lagi. Yang ia lihat hanya antrean dan HP yang sepi.',
          'Di layarmu nadanya juga berubah. Pesan pukul 16.40 masih bertanya. Pesan pukul 16.55 sudah menyimpulkan: “percuma lapor”, “uangnya sudah masuk, makanya santai”. Lalu ada pelapor pertama yang tidak lagi menulis. Ia mengira pembayarannya gagal, membayar untuk kedua kalinya, dan berhenti berharap.') +
        iceberg('Yang dilihat dari depan palang', 'Semua yang ada di bawah air benar-benar terjadi. Tidak ada yang tahu, karena tidak ada yang mengatakannya.', 'Tidak ada balasan',
          'Tiga orang sedang mencari penyebab', 'Petugas sudah boleh membuka palang', 'Pembayaran sudah tercatat', 'Seseorang ingin menjawab dan belum diizinkan') +
        p('Orang tidak membiarkan ruang kosong tetap kosong. Mereka mengisinya dengan penjelasan yang paling masuk akal dari tempat mereka berdiri, dan penjelasan itu jarang menguntungkanmu.') },
      { id: 'tiga', title: '“Mana yang salah?”', body:
        p('Pukul 16.58 kamu tidak bertanya lagi. Kamu menulis sesuatu, membawa laptopmu, dan meletakkannya di depan pengatur, tepat menutupi kode di layarnya. “Mana yang salah?”') +
        anatomy('Tiga kalimat yang diletakkan di mejanya', 'Ia membaca dua kali, mencari alasan untuk berkata jangan dulu.',
          ['Sejak sekitar pukul 15.40, sebagian pengguna yang sudah membayar ditolak di palang keluar.', 'Apa yang terjadi, tanpa menebak sebabnya.'],
          ['Tunjukkan layar bertuliskan Lunas kepada petugas, palang akan dibukakan.', 'Apa yang bisa dilakukan sekarang juga.'],
          ['Kami sedang menanganinya dan akan memberi kabar lagi pukul 17.15, selesai atau belum.', 'Janji yang bisa ditepati, apa pun hasil pencariannya.']) +
        p('Tidak ada dugaan yang bisa meleset. Tidak ada janji jam selesai. Setiap kalimat sudah benar saat itu juga. “Tidak ada,” katanya akhirnya.',
          'Kamu mengirimnya ke semua percakapan yang terbuka, ke halaman bantuan, dan ke pengelola gedung. Gangguannya tidak berkurang sedikit pun, tetapi kotak masukmu berubah. Orang masih mengantre, palangnya masih diam, dan programmer di seberang masih mencari. Yang bergeser adalah cara orang menunggu. Pertanyaan yang sama mulai jarang. Seorang pengemudi menulis bahwa ia baru sadar ada petugas di sebelah kanannya. Pengelola membalas dengan satu kata: “Siap.”',
          'Menulisnya butuh dua menit. Bahannya sudah tersedia seperempat jam sebelumnya.') },
      { id: 'utang', title: 'Alarm pukul 17.10', body:
        p('Kalimat terakhir punya akibat. Sekarang kalian berutang kabar pukul 17.15. Kamu memasang alarm lima menit sebelumnya, dan kalian sepakat bahwa saat alarm berbunyi kamu boleh menyela siapa pun dengan satu pertanyaan: “Apa yang sudah pasti?”') +
        table(['Jam', 'Isi kabarnya'],
          ['17.15', 'Versi sebelumnya sudah dipasang lagi. Palang di lima gedung sedang diperiksa. Petugas tetap membantu. Kabar lagi 17.30.'],
          ['17.30', 'Semua palang normal. Sembilan orang membayar dua kali dan akan dihubungi satu per satu. Kabar lagi Senin siang.']) +
        p('Beberapa menit setelah kabar kedua itu, pelapor pertama akhirnya membalas. “Saya yang bayar dua kali. Terima kasih sudah dikabari.”',
          'Harga jadwal ini adalah kewajiban. Kabarnya tetap harus berangkat pada jamnya, termasuk ketika isinya hanya “belum ada perubahan”. Satu jam yang terlewat akan mengembalikan semua orang ke pertanyaan pertama. Pengatur sempat khawatir alarmmu akan mengganggu. Memang mengganggu, sekitar satu menit setiap kali, dan sebagai gantinya kamu tidak perlu bertanya di antara jam-jam itu.') },
      { id: 'pola', title: 'Yang tersisa di tepi monitor', body:
        p('Senin pagi kamu menempelkan tiga kata: dampak, tindakan, waktu. Penyebab sengaja tidak mendapat tempat, karena menarik dugaan jauh lebih sulit daripada menundanya. Dengan tiga kata itu, sore yang sama bisa berjalan berbeda.') +
        vs('Kalau polanya sudah ada pada Jumat itu', 'Yang terjadi', 'Yang mungkin terjadi',
          ['“Jangan dulu, tunggu yakin”', 'Izin mengirim sudah disepakati'],
          ['Kabar pertama 16.58', 'Kabar pertama sekitar 16.45'],
          ['Pengelola mengancam membuka palang', 'Pengelola tahu kapan akan dihubungi lagi'],
          ['Pelapor pertama membayar dua kali', 'Ia membaca bahwa pembayarannya aman']) +
        p('Pola ini punya batas. Gangguan semenit yang tidak dirasakan siapa pun tidak perlu diumumkan. Kalau yang kena satu orang, balas orang itu saja. Kalau menyangkut kebocoran data atau keselamatan, libatkan orang yang berwenang sebelum mengirim apa pun.') },
      { id: 'mulai', title: 'Pilih pintu masukmu', body:
        ul('Kamu sering ditanya dan tidak punya bahan? Mulai dari tulisan tentang orang yang harus menjawab.',
          'Timmu selalu berkata “tunggu dulu”? Baca perbedaan kabar dan jawaban.',
          'Heran kenapa orang marah padahal kamu bekerja keras? Lanjut ke cara diam ditafsirkan.',
          'Perlu mengirim sesuatu sekarang juga? Ambil templat kabar pertama.',
          'Sering lupa mengabari lagi? Pergi ke jadwal dan ritmenya.',
          'Hari ini tenang? Siapkan tiga draf untuk gangguan yang belum terjadi.') +
        p('Kamu tidak perlu menunggu menjadi orang yang paling tahu untuk memberi kabar. Orang bisa menunggu cukup lama kalau mereka tahu sedang menunggu apa.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w20-penutup-kartu-memberi-kabar',
    title: 'Satu Halaman untuk Kabar Gangguan Berikutnya',
    excerpt: 'Rangkuman cara memberi kabar saat penyebabnya belum ketemu: tiga kalimat pertama, jadwal kabar, siapa yang menunggu, dan daftar kesiapan yang bisa dicentang.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Kalau kamu membuka halaman ini karena ada gangguan sekarang, langsung salin kotak di bawah. Penjelasannya bisa dibaca nanti, setelah kabarmu terkirim.',
    sections: [
      { id: 'salin', title: 'Salin, isi, kirim', body:
        quote('“Sejak sekitar pukul [jam], [siapa] tidak bisa [melakukan apa]. Untuk sementara, [yang bisa dilakukan sekarang]. Kami sedang menanganinya dan akan memberi kabar lagi pukul [jam], selesai atau belum.”') +
        p('Sebelum mengirim, baca sekali dengan suara pelan. Hapus semua yang masih dugaan. Kalau tidak ada yang bisa dilakukan pengguna, tulis terus terang bahwa untuk sementara belum ada jalan lain. Kalau ada jam selesai, ganti dengan jam kabar berikutnya. Setelah terkirim, pasang alarm lima menit sebelum jam itu.') },
      { id: 'inti', title: 'Tiga hal yang membuat kotak itu bekerja', body:
        ol(b('Kabar berbeda dari jawaban.') + ' Jawaban menunggu penyebab. Kabar hanya membutuhkan apa yang sudah terlihat, dan kamu hampir selalu sudah memilikinya. Pertanyaan pembukanya: apa yang tidak bisa dilakukan orang saat ini?',
          b('Diam ikut berbicara.') + ' Dari luar, tim yang sibuk dan tim yang tidak peduli tampak sama. Satu kalimat sudah cukup untuk membedakannya. Tanpa kalimat itu, orang akan mengarang penjelasannya sendiri, dan karangan itu lebih sulit diluruskan daripada dicegah.',
          b('Jam yang ditepati membangun kepercayaan.') + ' Kamu tidak menguasai kapan perbaikannya selesai. Kamu menguasai kapan pesan berikutnya dikirim. Dua kabar biasa yang datang tepat waktu lebih dipercaya daripada satu kabar indah yang terlambat.') },
      { id: 'putaran', title: 'Selama gangguannya belum selesai', body:
        cycle('Putaran kabar', 'Putarannya berhenti setelah kabar penutup, dan tidak berhenti hanya karena perbaikannya selesai.', 'Orang yang menunggu',
          ['Kumpulkan', 'tanyakan apa yang sudah pasti.'],
          ['Tulis', 'dampak, tindakan, waktu.'],
          ['Kirim', 'ke semua yang menunggu, dengan teks yang sama.'],
          ['Jaga jam', 'alarm berbunyi, putaran dimulai lagi.']) +
        p('Pegang putaran ini oleh satu orang yang tidak sedang memperbaiki. Kalau kamu sendirian, perpanjang jarak antar kabar supaya jamnya sungguh bisa kamu tepati.') },
      { id: 'siapa', title: 'Jangan lupa yang tidak bersuara', body:
        table(['Yang menunggu', 'Yang paling mereka butuhkan'],
          ['Pengguna yang tertahan', 'Jalan sementara dan kepastian soal uangnya'],
          ['Penjaga jalan darurat', 'Kapan mereka boleh berhenti'],
          ['Tim yang menjawab pesan', 'Fakta yang boleh dikatakan'],
          ['Pemilik atau atasan', 'Besarnya dampak dan jam kabar berikutnya']) +
        p('Baris kedua paling sering terlewat. Petugas, kasir, dan admin yang mencatat manual sedang menahan akibat gangguanmu dengan tenaga mereka. Kirimi mereka kabar lebih dulu, dan telepon kalau perlu.') },
      { id: 'keliru', title: 'Empat jawaban untuk keberatan yang wajar', body:
        vs('Saat ada yang berkata “jangan dulu”', 'Keberatannya', 'Tanggapanmu',
          ['“Kita belum yakin”', 'Kalimat mana yang belum pasti? Kita hapus itu'],
          ['“Belum ada perubahan”', 'Itu pun berita bagi yang menunggu'],
          ['“Nanti mereka panik”', 'Mereka sudah tahu ada yang rusak'],
          ['“Sudah minta maaf, kok”', 'Mereka juga perlu tahu harus melakukan apa']) +
        p('Keberatan ini hampir selalu datang dari orang yang berniat baik. Bawa draf jadi ketika menanggapinya. Jauh lebih mudah bagi seseorang untuk menunjuk kalimat yang salah daripada memberi izin untuk sesuatu yang belum ia lihat.') },
      { id: 'tanya', title: 'Tiga pertanyaan untuk dirimu', body:
        ul(b('Kabar apa yang terakhir kamu tahan, dan apa yang kamu tunggu?') + ' Kalau yang ditunggu adalah penyebab, bagian lain dari kabar itu mungkin sudah bisa dikirim sejak awal.',
          b('Kepada siapa kamu pernah berkata “nanti dikabari” tanpa menyebut jam?') + ' Mungkin orangnya masih menunggu. Satu pesan pendek hari ini belum terlambat.',
          b('Kalimat mana yang paling sulit kamu tulis?') + ' Kesulitan pada dampak berarti datanya belum terlihat. Kesulitan pada tindakan berarti jalan daruratnya belum ada. Dua-duanya adalah pekerjaan yang bisa disiapkan sebelum gangguan.') },
      { id: 'siap', title: 'Untuk hari yang tenang', body:
        checks('Siap memberi kabar',
          'Templatnya tersimpan di tempat yang bisa dibuka dari HP.',
          'Ada nama yang boleh mengirim tanpa menunggu izin, dan cadangannya.',
          'Daftar orang yang menunggu kabar tertulis, lengkap dengan cara menghubunginya.',
          'Tim layanan tahu di mana membaca fakta yang sudah pasti.',
          'Dua atau tiga gangguan paling mungkin sudah punya draf.',
          'Semua sepakat bahwa alarm kabar boleh menyela siapa pun.') +
        p('Kalau hanya sempat mengerjakan satu, kerjakan baris kedua. Templat terbaik pun akan diam di layar kalau tidak ada yang merasa berhak mengirimnya.') },
      { id: 'lanjut', title: 'Setelah kabar terakhir terkirim', body:
        p('Layanan sudah pulih dan orang-orang sudah tahu. Masih ada satu percakapan yang belum terjadi, yaitu percakapan di dalam tim tentang apa yang sebenarnya berlangsung. Percakapan itu paling berguna ketika tidak ada yang merasa sedang dicari kesalahannya.',
          'Sebelum ke sana, kirim satu kabar yang masih kamu utang kepada seseorang. Pekerjaan, keluarga, teman, siapa saja. Sebutkan apa yang sudah pasti, dan jam berapa kamu akan menghubunginya lagi.') },
    ],
  },
];
