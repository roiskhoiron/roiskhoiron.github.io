import { p, ul, ol, b, quote, pre, table, fig, node, ask, arr, row, vs, checks, story, chat, iceberg, screens, hub, quad, dots, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w04-31-lima-baris-di-setiap-tiket',
    title: 'Lima Baris yang Layak Ditempel di Setiap Tiket',
    excerpt: 'Perangkat lain, keadaan gagal, kepastian di layar, orang yang terdampak, dan satu pencoba baru. Pahami apa yang ditangkap tiap baris sebelum menyalinnya.',
    tags: ['Definisi selesai', 'Pengujian'],
    lead: 'Daftar ini bisa kamu salin dalam sepuluh detik. Nilainya baru terasa kalau kamu tahu kejadian seperti apa yang dijaga oleh setiap barisnya.',
    sections: [
      { id: 'daftar', title: 'Daftarnya, lengkap', body:
        p('Setiap baris dijawab dengan ya, tidak, atau tidak berlaku:') +
        ol('Sudah dicoba di perangkat selain milik pembuatnya?',
          'Sudah dicoba saat gagal: ditolak, terlambat, atau tanpa internet?',
          'Pengguna melihat kepastian di layar setelah menekan tombol?',
          'Orang lain yang terdampak sudah melihatnya?',
          'Sudah dicoba oleh satu orang yang tidak ikut membuatnya?') +
        p('Untuk membahasnya, pakai satu contoh: fitur pindah kursi di aplikasi tiket bus. Penumpang membuka tiketnya, memilih kursi kosong, dan menyimpan. Di mejamu semuanya lancar.') },
      { id: 'peta', title: 'Apa yang dijaga setiap baris', body:
        hub('Lima penjaga untuk satu tombol', 'Setiap baris menjaga sisi yang tidak terlihat dari sisi lain.', 'Pindah kursi', 'berhasil di mejamu',
          ['Perangkat lain', 'Denah kursi terpotong di layar kecil'],
          ['Saat gagal', 'Kursi diambil orang lain sedetik lebih dulu'],
          ['Kepastian', 'Nomor kursi baru disebut dengan jelas'],
          ['Yang terdampak', 'Kondektur melihat kursi terbaru'],
          ['Pencoba baru', 'Orang mengira kursi abu-abu bisa dipilih']) +
        p('Perhatikan bahwa kelimanya tidak saling menggantikan. Kamu bisa mencoba di sepuluh perangkat dan tetap tidak tahu bahwa daftar milik kondektur dicetak satu jam sebelum berangkat. Penumpang lalu duduk di kursi yang menurut kertas milik orang lain.') },
      { id: 'urut', title: 'Kenapa urutannya begitu', body:
        p('Baris pertama dan kedua masih bisa kamu kerjakan sendirian. Pinjam HP lain, matikan internet, buka tiket yang sama dari dua layar. Baris ketiga butuh kejujuran saat membaca layar sendiri.',
          'Baris keempat dan kelima mengajakmu keluar dari kursi. Baris keempat mencari orang yang menerima akibat: kondektur, petugas loket, bagian keuangan. Mereka jarang disebut dalam permintaan karena tidak menekan tombolnya. Baris kelima mencari mata yang belum terbiasa.') +
        dots('Usaha dan godaan untuk melewatinya', 'Gambaran kasar. Makin banyak titik, makin besar keinginan untuk mencentang tanpa mengerjakan.',
          ['Perangkat lain', 2, 'Tinggal meminjam.'],
          ['Saat gagal', 3, 'Harus sengaja merusak keadaan.'],
          ['Kepastian', 1, 'Cukup membaca layar.'],
          ['Yang terdampak', 4, 'Perlu tahu siapa mereka.'],
          ['Pencoba baru', 5, 'Perlu meminta tolong.']) +
        p('Baris kelima paling sering menemukan masalah dan paling sering ingin dilewati. Kedua hal itu berhubungan. Sulitnya datang dari melibatkan orang lain, dan orang lain itulah sumber temuannya.') },
      { id: 'jawab', title: 'Tiga jawaban yang sama terhormatnya', body:
        p('“Ya” berarti sudah dikerjakan, dan sebaiknya disertai bukti sependek “dicoba di HP Android lama milik loket”. “Tidak” berarti belum, dan tiketnya masih bisa dibicarakan. “Tidak berlaku” berarti baris itu sudah dipikirkan dan memang tidak ada hubungannya.',
          'Tim yang sehat sering menulis “tidak”. Misalnya: “Belum dicoba tanpa internet. Risikonya kecil karena halaman ini hanya dipakai di loket.” Pemilik keputusan bisa menerima atau menolak risiko itu dengan mata terbuka. Itu jauh lebih berguna daripada lima “ya” yang diisi dalam tiga detik.') },
      { id: 'kecuali', title: 'Tiket yang tidak butuh lima baris', body:
        p('Daftar ini disusun untuk perubahan yang disentuh pengguna. Beberapa pekerjaan punya garis akhir yang berbeda:') +
        table(['Jenis pekerjaan', 'Selesai ketika'],
          ['Memperbaiki salah ketik', 'Teksnya benar dan sudah tayang'],
          ['Percobaan “bisa atau tidak”', 'Pertanyaannya terjawab dan ditulis'],
          ['Memulihkan layanan mati', 'Layanan hidup; daftar dilengkapi setelah tenang']) +
        p('Pada percobaan, jawaban “ternyata tidak bisa” juga merupakan hasil. Banyak percobaan tidak pernah ditutup karena orang merasa harus menghasilkan fitur.') },
      { id: 'milikmu', title: 'Jadikan daftar ini milikmu', body:
        p('Lima baris di atas adalah titik mulai. Untuk menyesuaikannya, buka satu tiket yang pernah kembali. Tanyakan: ' + b('baris apa yang, kalau sudah ada waktu itu, akan menangkapnya lebih awal?') + ' Tulis baris itu dengan kata-kata timmu.',
          'Aplikasi tiket bus mungkin butuh baris “sudah dicoba untuk keberangkatan lewat tengah malam?”. Aplikasi kasir mungkin butuh baris tentang struk. Kalau baris baru masuk, pertimbangkan satu baris lama untuk keluar.',
          'Satu baris yang benar-benar dipakai sudah merupakan permulaan yang baik. Tempelkan di tiket berikutnya, dan lihat apa yang ia temukan.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w04-32-baris-kelima-jumat-sore',
    title: 'Baris Kelima, Jumat Sore, Ruangan Sudah Sepi',
    excerpt: 'Empat baris terjawab, tinggal satu yang butuh orang lain. Pelajari godaan mencentang tanpa mengerjakan, dan cara mencari pencoba dalam sepuluh menit.',
    tags: ['Pengujian', 'Kebiasaan kerja'],
    lead: 'Pukul empat sore. Satu, ya. Dua, ya. Tiga, ya. Empat, ya. Kursor berhenti di baris kelima, dan di ruangan itu hanya ada kamu.',
    sections: [
      { id: 'momen', title: 'Tidak akan ada yang tahu', body:
        p('Fiturmu adalah pembekuan sementara keanggotaan pusat kebugaran. Anggota yang bepergian bisa menghentikan tagihan selama sebulan. Kamu sudah mencobanya di dua HP, memutus internet di tengah jalan, dan memastikan resepsionis melihat statusnya.',
          'Baris terakhir berbunyi: sudah dicoba oleh satu orang yang tidak ikut membuatnya. Penguji sudah pulang. Teman satu tim sedang di jalan. Kamu bisa menulis “ya”, menutup laptop, dan akhir pekan dimulai.',
          'Tidak ada yang akan memeriksa. Justru karena itu, momen ini menentukan apakah daftar di tiketmu benar-benar punya arti.') },
      { id: 'godaan', title: 'Suara-suara yang terdengar masuk akal', body:
        chat('Berunding dengan diri sendiri', 'Kedua suara ada di kepala yang sama. Yang satu lebih lelah.',
          { who: 'Yang lelah', text: 'Alurnya cuma tiga ketukan. Siapa pun pasti bisa.' },
          { who: 'Yang teliti', text: 'Kalau semudah itu, mencobanya juga sebentar.', me: true },
          { who: 'Yang lelah', text: 'Senin saja, sekalian.' },
          { who: 'Yang teliti', text: 'Berarti tiketnya juga pindah Senin.', me: true }) +
        p('Keinginan melewati baris ini wajar. Empat baris sebelumnya bergantung padamu, sedangkan baris ini meminta kamu merepotkan orang. Ada rasa sungkan, dan ada sedikit takut mendengar bahwa hasil kerjamu membingungkan di jam terakhir.') },
      { id: 'tanda', title: 'Tanda bahwa kamu akan mencentang kosong', body:
        ul('Kamu mengubah arti barisnya: “Tadi kan sudah ditunjukkan ke penguji.” Ditunjukkan berbeda dengan dicoba.',
          'Kamu memakai masa depan: “Senin pasti dicoba.” Kolomnya bertanya tentang sekarang.',
          'Kamu menjawab atas nama orang lain: “Anggota pasti paham.”',
          'Kamu merasa kesal pada daftarnya, padahal tadi pagi daftar itu terasa biasa saja.') +
        p('Tanda keempat biasanya muncul paling dulu. Rasa kesal pada sebuah pertanyaan sering berarti kamu sudah tahu jawabannya belum ada.') },
      { id: 'siapa', title: 'Orang yang cocok ada di sekitarmu', body:
        p('Baris itu tidak meminta penguji profesional. Ia hanya meminta orang yang tidak ikut membuat. Petugas kebersihan yang lewat, penjaga keamanan di lobi, atau saudaramu di rumah memenuhi syarat. Malah ada untungnya: mereka tidak tahu apa yang kamu harapkan.',
          'Mintalah dengan sopan dan jangan memaksa. Orang yang sedang bekerja boleh menolak. Pakai data contoh, jangan memperlihatkan data anggota sungguhan, dan pastikan tidak ada yang tersimpan di HP mereka.') +
        story('Sepuluh menit untuk baris kelima', 'Contoh pembagian waktu. Kalau tidak ada siapa pun, langsung lompat ke langkah terakhir.',
          { at: 'Menit 0–1', title: 'Siapkan keadaan', text: 'Buka halaman anggota contoh di HP uji.' },
          { at: 'Menit 1–2', title: 'Minta tolong', text: '“Boleh minta tiga menit? Bayangkan Ibu mau pergi sebulan dan tidak mau ditagih.”' },
          { at: 'Menit 2–6', title: 'Perhatikan', text: 'Ia berhenti di kata “Bekukan”, lalu bertanya apakah akunnya hilang.', tag: 'temuan', mood: 'down' },
          { at: 'Menit 6–8', title: 'Tulis di tiket', text: 'Satu kalimat, persis seperti pertanyaannya.' },
          { at: 'Menit 8–10', title: 'Putuskan', text: 'Perbaiki labelnya sekarang, atau tulis “belum” dan pulang.', mood: 'up' }) },
      { id: 'temuan', title: 'Kalau ternyata ada yang ditemukan', body:
        p('Bagi kamu, “Bekukan keanggotaan” sangat jelas. Bagi orang yang baru membacanya, kata itu terdengar seperti hukuman. Kamu tidak akan menemukan hal ini dengan mencoba sendiri untuk kesepuluh kalinya.',
          'Temuan di sore hari tidak harus dibereskan sore itu juga. Mengganti teks menjadi “Jeda keanggotaan sebulan, data tetap aman” mungkin hanya butuh beberapa menit. Merombak alur jangan dilakukan sambil terburu-buru sebelum libur, sebab perubahan terakhir itu belum melewati empat baris lainnya.') },
      { id: 'pulang', title: 'Kalau memang tidak ada siapa-siapa', body:
        p('Kadang ruangan benar-benar kosong. Maka jawabannya adalah “tidak”, dan itu jawaban yang sah.') +
        quote('“Baris 5: belum. Sudah tidak ada orang. Senin pagi kuminta resepsionis mencoba sebelum buka, lalu kukabari.”') +
        p('Tiketnya tetap di kolom yang sama selama akhir pekan. Tidak ada yang rusak karenanya. Bila fiturnya memang harus tayang malam itu, minta pemilik keputusan menerima risikonya secara tertulis, supaya ' + b('keputusannya terlihat') + ' dan tidak bersembunyi di balik sebuah centang.',
          'Lain kali, geser baris kelima ke siang hari. Orang lebih mudah ditemukan pukul satu daripada pukul empat, dan kamu masih punya tenaga untuk menanggapi apa yang mereka temukan.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w04-33-selesai-itu-kesepakatan',
    title: 'Rasa Selesai Datang Lebih Dulu daripada Selesainya',
    excerpt: 'Begitu kode jalan, pikiranmu sudah pindah ke tugas berikutnya. Karena itu ukuran selesai sebaiknya ditulis saat tenang dan dibaca saat kamu ingin pergi.',
    tags: ['Definisi selesai', 'Pola pikir'],
    lead: 'Ada momen kecil yang enak: tombol ditekan, hasilnya muncul, bahu turun. Tubuhmu berkata selesai. Tubuhmu tidak tahu apa yang belum dicoba.',
    sections: [
      { id: 'prinsip', title: 'Perasaan menjawab pertanyaan yang lain', body:
        p('Rasa selesai muncul ketika bagian tersulit sudah lewat. Kamu berjam-jam mencari cara menghitung ongkos kirim, akhirnya angkanya cocok, dan ketegangannya hilang. Perasaan itu jujur. Ia menandai akhir dari ' + b('kesulitanmu') + '.',
          'Pekerjaan berakhir di tempat lain: saat orang yang membutuhkannya bisa memakainya dengan aman. Jarak antara kedua titik itu berisi hal yang tidak menantang, seperti mencoba alamat kosong atau membaca ulang pesan gagal. Karena tidak menantang, jarak itu mudah terasa seperti sudah dilewati.',
          'Jadi prinsipnya: jangan meminta perasaan menjawab pertanyaan tentang keadaan. Tanyakan keadaannya langsung, dengan kalimat yang sudah disepakati bersama orang lain.') },
      { id: 'kenapa', title: 'Kenapa harus ditulis lebih dulu', body:
        p('Kamu yang menulis daftar di pagi hari dan kamu yang membacanya di sore hari punya kepentingan yang berbeda. Di pagi hari kamu ingin fitur yang baik. Di sore hari kamu ingin berhenti. Kalau syaratnya baru dipikirkan sore itu, kamu akan menemukan syarat yang kebetulan sudah terpenuhi.') +
        vs('Dua waktu, dua kepala', 'Ditentukan di akhir', 'Ditentukan di awal',
          ['Syarat mengikuti hasil', 'Hasil mengikuti syarat'],
          ['Yang belum ada terasa “tambahan”', 'Yang belum ada terlihat sebagai “belum”'],
          ['Menawar dengan diri sendiri', 'Menjawab pertanyaan yang sudah ada'],
          ['Hanya kamu yang tahu ukurannya', 'Orang lain bisa memeriksanya']) +
        p('Kesepakatan bekerja karena ia tidak ikut lelah. Lima baris yang ditulis hari Senin tetap berbunyi sama pada Jumat sore.') },
      { id: 'listrik', title: 'Tukang listrik dan satu tombol uji', body:
        p('Seorang tukang listrik selesai memasang stopkontak di kamar. Lampunya menyala. Ia punya alasan kuat untuk membereskan perkakas. Tukang yang baik tetap menancapkan alat uji ke setiap lubang, mencoba pemutus arusnya, dan meminta penghuni menyalakan alatnya sendiri.',
          'Ia melakukannya juga di hari ketika ia sangat yakin. Ia tahu bahwa keyakinannya tidak berubah antara pemasangan yang benar dan pemasangan yang kabelnya tertukar. Lampu menyala di kedua keadaan itu.',
          'Kode punya sifat yang sama. Alur utama bisa berjalan mulus sementara pesanan tanpa nomor telepon membuat kurir kebingungan. Dari kursimu, kedua keadaan terasa persis sama.') +
        iceberg('Yang membuatmu merasa selesai', 'Bagian atas menimbulkan rasa lega. Bagian bawah tidak menimbulkan rasa apa pun.', 'Alur utama jalan',
          'Keadaan gagal yang belum dicoba', 'Layar orang lain yang belum diperbarui', 'Data lama yang bentuknya berbeda', 'Orang yang belum diberi tahu') },
      { id: 'dua', title: 'Daftar itu melindungi dua pihak', body:
        p('Manfaat bagi pengguna sudah jelas. Manfaat bagimu sering terlupa. Ketika syaratnya disepakati, kamu punya titik berhenti yang sah. Permintaan baru yang datang setelah kelima baris terjawab adalah pekerjaan baru, dan bisa dibicarakan sebagai pekerjaan baru.',
          'Tanpa itu, “selesai” bisa terus digeser. Selalu ada warna yang bisa dirapikan atau kasus yang bisa dibayangkan. Orang yang teliti paling menderita di sini, karena rasa selesainya tidak pernah datang. Daftar pendek memberi izin untuk berhenti.',
          'Jadi alat yang sama menolong dua jenis orang: yang terlalu cepat pergi dan yang tidak bisa pergi.') },
      { id: 'retak', title: 'Di mana kesepakatan tidak cukup', body:
        ul(b('Saat semua baris terjawab tetapi kamu masih gelisah.') + ' Jangan abaikan. Pengalamanmu mungkin mengenali pola yang belum tertulis. Cari kejadian yang kamu bayangkan, lalu coba satu kali.',
          b('Saat kesepakatannya sudah basi.') + ' Produk yang kini dipakai di loket punya risiko yang tidak ada ketika daftarnya disusun.',
          b('Saat tujuannya sendiri diragukan.') + ' Lima baris bisa memastikan sebuah fitur beres. Mereka tidak bisa memastikan fitur itu dibutuhkan.') +
        p('Perasaan tetap punya tempat, asal dipakai ke satu arah. Rasa ragu boleh menambah pemeriksaan. Rasa yakin tidak boleh menguranginya.') },
      { id: 'pakai', title: 'Memakainya mulai tiket berikutnya', body:
        p('Sebelum menulis kode, tulis satu kalimat di tiketmu: “Ini selesai kalau orang lain bisa memeriksa bahwa ___.” Isinya harus berupa keadaan yang terlihat. “Kurir melihat nomor telepon penerima, atau tulisan ‘tidak ada nomor’” adalah isi yang bagus.',
          'Lalu saat rasa lega itu datang, nikmati sebentar. Berdiri, minum, dan baru baca lagi kalimatnya. Jeda singkat membantu kamu membaca sebagai pemeriksa, setelah sejak pagi menjadi pembuat.',
          'Sesekali kalimat itu langsung terjawab, dan rasa selesaimu ternyata tepat. Bagus. Kamu sekarang tahu, dan orang yang menerima kabarmu juga tahu.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w04-34-satu-aturan-untuk-semua-tiket',
    title: 'Mitos: Aturan Selesai Harus Sama untuk Semua Tiket',
    excerpt: 'Memaksa lima pemeriksaan untuk satu huruf mengajari orang mencentang asal. Bedakan jenis tiket dan pakai “tidak berlaku” yang ditulis dengan sadar.',
    tags: ['Definisi selesai', 'Proses kerja'],
    lead: 'Tiketnya berbunyi: ganti “Bunga Mawar Mreah” menjadi “Bunga Mawar Merah”. Di bawahnya ada kotak bertuliskan “sudah dicoba tanpa internet?”',
    sections: [
      { id: 'terasa', title: 'Keadilan yang salah alamat', body:
        p('Aturan yang sama untuk semua terdengar adil dan mudah diingat. Tidak ada perdebatan tentang tiket mana yang istimewa, dan tidak ada celah bagi orang yang ingin menghindar. Kalau boleh ada pengecualian, bukankah semua orang akan mengaku istimewa?',
          'Kekhawatiran itu nyata. Tim yang longgar memang bisa kehilangan disiplinnya sedikit demi sedikit. Namun menyamakan semua tiket menimbulkan masalah yang lebih licin: orang tetap patuh di kertas dan berhenti memeriksa di kenyataan.') },
      { id: 'biaya', title: 'Yang dipelajari orang dari kotak yang tidak masuk akal', body:
        p('Bayangkan toko bunga daring dengan tim kecil. Dalam sehari ada enam tiket: dua salah ketik, satu ganti foto, satu perbaikan alamat pengiriman, dan dua fitur. Semuanya membawa lima kotak yang sama.',
          'Pada tiket salah ketik, kelima kotak dicentang dalam dua detik karena memang tidak ada yang perlu diperiksa. Tangan belajar sebuah gerakan. Pada tiket alamat pengiriman, gerakan yang sama terulang, dan kali ini ada buket yang terkirim ke rumah lama.') +
        anatomy('Centang yang kehilangan arti', 'Tiga tiket, tanda yang sama, isi yang sangat berbeda.',
          ['Salah ketik ✓✓✓✓✓', 'Tidak ada yang perlu diperiksa. Centangnya basa-basi.'],
          ['Ganti foto ✓✓✓✓✓', 'Mungkin satu baris relevan: tampilannya di HP kecil.'],
          ['Ubah alamat ✓✓✓✓✓', 'Kelimanya penting, dan tampak sama saja dengan dua tiket sebelumnya.']) +
        p('Dari luar kamu tidak bisa membedakan ketiganya. Itulah kerugian terbesarnya: tanda yang seharusnya membawa informasi sekarang tidak membawa apa-apa.') },
      { id: 'ganti', title: 'Aturannya sama, jawabannya boleh berbeda', body:
        p('Ada jalan tengah yang sederhana. Semua tiket membawa daftar yang sama, dan setiap baris boleh dijawab “tidak berlaku” ' + b('dengan alasan pendek') + '. Yang diseragamkan adalah kewajiban untuk berpikir sebentar.') +
        pre('Tiket: perbaiki ejaan nama produk\n1-5. Tidak berlaku, cuma ganti teks.\n\nTiket: ganti foto buket\n1. Ya, HP kecil dan tablet.\n2-5. Tidak berlaku, tidak ada tindakan.\n\nTiket: ubah alamat setelah bayar\n1. Ya.  2. Ya, saat kurir sudah jalan.\n3. Ya.  4. Ya, layar kurir.  5. Belum.') +
        p('Alasan itu penting karena bisa dibantah. “Tidak berlaku, cuma ganti teks” bisa dibaca rekanmu, dan ia bisa menjawab, “Teks itu tercetak di kartu ucapan, coba cek panjangnya.” Centang tidak pernah membuka percakapan seperti itu.') },
      { id: 'jenis', title: 'Empat jenis pekerjaan, empat garis akhir', body:
        p('Kalau alasan yang sama terus berulang, kelompokkan tiketnya. Dua pertanyaan sudah cukup untuk memilah: seberapa besar akibatnya kalau salah, dan seberapa mendesak.') +
        quad('Memilih beratnya pemeriksaan', 'Kotak yang disorot memakai lima baris penuh.',
          ['Mendesak', 'Bisa menunggu'], ['Akibat besar', 'Akibat kecil'],
          [['Pulihkan dulu', 'Toko mati. Hidupkan, daftar menyusul'], ['Lima baris penuh', 'Ubah alamat, pembayaran, hak akses'], ['Langsung kirim', 'Ejaan salah di halaman depan'], ['Pilih yang relevan', 'Foto, urutan, jarak']], 1) +
        p('Untuk pemulihan darurat, kata kuncinya adalah “menyusul”. Tulis siapa yang akan melengkapi pemeriksaannya dan kapan. Perbaikan darurat yang tidak pernah ditengok lagi cenderung tinggal lama di dalam kode.',
          'Percobaan singkat punya aturan sendiri lagi. Kalau kamu hanya ingin tahu apakah layanan peta bisa menghitung jarak ke toko, tiketnya tutup begitu jawabannya tertulis. Kodenya jangan ikut tayang.') },
      { id: 'benar', title: 'Kapan aturan memang harus seragam', body:
        p('Sebagian hal tidak boleh ditawar, sekecil apa pun tiketnya. Kata sandi jangan masuk ke dalam kode. Data pelanggan jangan dipakai sebagai contoh di tempat terbuka. Perubahan harus bisa ditelusuri siapa pembuatnya.',
          'Aturan semacam itu sebaiknya dijaga alat otomatis atau hak akses, supaya tidak bergantung pada kotak yang bisa dicentang. Di bidang yang diawasi ketat, seperti kesehatan dan keuangan, keseragaman juga bisa menjadi kewajiban. Ikuti, dan tetap tulis alasan ketika sebuah baris tidak relevan bila aturannya mengizinkan.',
          'Tim baru juga terbantu oleh aturan seragam di awal, sampai semua orang punya rasa yang sama tentang apa itu perubahan kecil.') },
      { id: 'jaga', title: 'Menjaga agar “tidak berlaku” tidak disalahgunakan', body:
        p('Lakukan pemeriksaan ringan sesekali: buka lima tiket terakhir yang memakai “tidak berlaku”, lalu baca alasannya. Tiga pertanyaan membantu menilainya.') +
        ul('Apakah alasannya menjelaskan pekerjaannya, atau hanya menjelaskan bahwa kamu sibuk?',
          'Apakah ada tiket di antaranya yang kemudian kembali?',
          'Apakah satu baris hampir selalu tidak berlaku? Mungkin baris itu sudah waktunya pergi.') +
        p('“Tidak berlaku, tidak sempat” sebenarnya berarti “belum”. Sebut saja begitu. Kejujuran kecil itu membuat lima baris tetap bisa dipercaya pada tiket yang benar-benar membutuhkannya.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w04-35-lima-baris-siap-salin',
    title: 'Memasang Lima Baris Siap Salin di Templat Tiketmu',
    excerpt: 'Salin templatnya, isi bersama satu contoh pemesanan galon, lalu rawat selama dua minggu sampai daftar itu berisi pengalaman timmu sendiri.',
    tags: ['Definisi selesai', 'Templat'],
    lead: 'Ambil templatnya, tempel di alat pencatat tugas yang sudah kamu pakai, lalu ikuti satu contoh dari baris pertama sampai catatan penutup.',
    sections: [
      { id: 'templat', title: 'Templatnya', body:
        pre('SELESAI KALAU (ya / tidak / tidak berlaku + alasan)\n\n1. Dicoba di perangkat selain milik pembuatnya?\n   ->\n2. Dicoba saat gagal?\n   ->\n3. Pengguna melihat kepastian di layar?\n   ->\n4. Orang lain yang terdampak sudah melihatnya?\n   ->\n5. Dicoba oleh orang yang tidak ikut membuatnya?\n   ->') +
        p('Tanda panah menyediakan ruang untuk satu kalimat bukti. Kotak centang sengaja tidak dipakai, karena mengetik “HP kasir, Android lama” butuh kejadian nyata, sedangkan mencentang tidak.',
          'Pasang di templat bawaan supaya muncul sendiri setiap kali tiket dibuat. Kalau timmu memakai kertas di dinding, cetak kecil dan tempel di setiap kartu.') },
      { id: 'contoh', title: 'Contoh: tombol “Antar galon lagi”', body:
        p('Sebuah depot air minum punya aplikasi pesan antar. Fitur barunya satu tombol untuk mengulang pesanan terakhir. Kamu mengisi daftarnya setelah kode jalan, dan hasil pertamanya seperti ini:') +
        table(['Baris', 'Isian pertama', 'Yang ditemukan'],
          ['1. Perangkat lain', 'Ya, HP pemilik depot', 'Tombol tertutup bilah bawah di layar pendek'],
          ['2. Saat gagal', 'Ya, internet dimatikan', 'Ditekan ulang, pesanan menjadi dua'],
          ['3. Kepastian', 'Tidak', 'Hanya muncul “Sukses”'],
          ['4. Terdampak', 'Ya, layar pengantar', 'Catatan “lantai 2” tidak ikut'],
          ['5. Pencoba baru', 'Ya, tetangga depot', 'Mengira harus memilih jumlah lagi']) +
        p('Isian “ya” hanya berarti sudah dicoba. Kolom ketiga menunjukkan hasilnya, dan di sini kelima baris menemukan sesuatu. Pada tiket lain mungkin hanya satu. Jangan mencari-cari temuan demi mengisi kolom.') },
      { id: 'bereskan', title: 'Memutuskan apa yang dibereskan sekarang', body:
        p('Tidak semua temuan harus menahan rilis. Pisahkan dengan satu pertanyaan: apakah orang dirugikan kalau ini tayang apa adanya?') +
        fig('Dari temuan ke keputusan', 'Yang ditunda tetap mendapat tiket, supaya tidak hidup di ingatan.',
          row(node('Temuan', 'dari lima baris'), arr(), ask('Ada yang dirugikan?'), arr('ya'), node('Bereskan sekarang', 'pesanan ganda, catatan hilang', true)),
          row(node('Temuan lain', 'mengganggu, tidak merugikan'), arr('tidak'), node('Buat tiket', 'sebut di catatan rilis'))) +
        p('Pesanan ganda membuat pelanggan membayar dua kali. Catatan yang hilang membuat pengantar menunggu di bawah. Keduanya dibereskan sebelum rilis. Tombol yang tertutup juga dibereskan karena pemilik HP pendek sama sekali tidak bisa memakainya.',
          'Untuk baris ketiga, penggantinya cukup satu kalimat:') +
        screens('Sebelum dan sesudah baris ketiga', 'Kalimat contoh. Yang disebut adalah jumlah, waktu, dan jalan untuk membatalkan.',
          { name: 'Sebelum', state: 'ok', text: 'Sukses' },
          { name: 'Sesudah', state: 'ok', text: '2 galon diantar hari ini, 14.00–16.00.', button: 'Batalkan' }) },
      { id: 'kabar', title: 'Memakai isiannya sebagai kabar rilis', body:
        p('Daftar yang terisi sudah memuat sebagian besar isi pesan rilis. Kamu tinggal menyusunnya untuk orang yang akan membacanya:') +
        ul(b('Yang bisa:') + ' mengulang pesanan terakhir dengan satu ketukan, termasuk catatan alamat.',
          b('Yang belum:') + ' mengubah jumlah langsung dari tombol itu. Pelanggan bisa memakai menu Pesan.',
          b('Yang sudah melihat:') + ' pemilik depot dan satu pengantar.') +
        p('Pengantar yang membaca pesan itu tahu apa yang akan berubah di layarnya sebelum pesanan pertama datang.') },
      { id: 'dua-minggu', title: 'Merawat daftar selama dua minggu', body:
        p('Selama dua minggu, biarkan kelima baris apa adanya. Keinginan mengubahnya di hari ketiga biasanya datang dari satu tiket yang kebetulan tidak cocok. Setelah itu, kumpulkan tiketnya dan hitung sederhana:') +
        ol('Beri tanda pada setiap baris yang menemukan masalah.',
          'Beri tanda berbeda pada baris yang selalu dijawab “tidak berlaku”.',
          'Hapus satu baris yang tidak pernah menemukan apa-apa, kecuali ia menjaga hal yang akibatnya berat.',
          'Tambahkan satu baris dari tiket yang tetap kembali.') +
        p('Untuk depot tadi, baris barunya mungkin “sudah dicoba dengan menekan dua kali cepat?”. Kalimat itu tidak akan muncul di templat umum mana pun. Ia berasal dari kejadian mereka sendiri.') },
      { id: 'pasang', title: 'Periksa pemasangannya', body:
        checks('Sebelum menyebut daftar ini terpasang',
          'Lima baris muncul otomatis di tiket baru.',
          'Setiap jawaban punya tempat untuk satu kalimat bukti.',
          'Semua orang tahu bahwa “tidak” adalah jawaban yang boleh ditulis.',
          'Satu tiket nyata sudah diisi sebagai contoh.',
          'Ada tanggal untuk melihatnya lagi setelah dua minggu.') +
        p('Templat ini dibuat untuk perubahan yang dilihat pengguna. Untuk pekerjaan di balik layar, seperti memperbarui pustaka kode, baris ketiga dan kelima sering tidak relevan. Gantilah dengan pertanyaan yang cocok, misalnya “cara kembali ke versi lama sudah dicoba?”') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w04-36-kalau-hanya-boleh-satu-baris',
    title: 'Kalau Hanya Boleh Satu Baris, Apa yang Kamu Tulis?',
    excerpt: 'Membatasi diri pada satu syarat selesai memperlihatkan apa yang paling kamu khawatirkan. Ikuti empat pertanyaan dan pulang dengan satu kalimat milikmu.',
    tags: ['Refleksi', 'Definisi selesai'],
    lead: 'Bayangkan templat tiketmu hanya punya tempat untuk satu kalimat. Semua yang lain harus percaya pada ingatan. Kalimat apa yang kamu pertahankan?',
    sections: [
      { id: 'tulis', title: 'Tulis dulu, tanpa berpikir panjang', body:
        p('Ambil kertas dan lanjutkan: “Tiket ini selesai kalau ___.” Beri waktu satu menit. Jangan mencari kalimat paling lengkap, karena kalimat yang mencoba memuat semuanya akan berubah menjadi “kalau semuanya sudah baik”.',
          'Kalau kamu ingin contoh, bayangkan aplikasi untuk penghuni kos: membayar sewa, melapor keran bocor, dan mencatat tamu. Satu orang mungkin menulis “kalau ibu kos bisa memakainya tanpa meneleponku”. Orang lain menulis “kalau uangnya tidak mungkin tercatat dua kali”. Dua kalimat itu lahir dari pengalaman yang berbeda.') },
      { id: 'baca', title: 'Pertanyaan 1: baris itu menjaga siapa?', body:
        p('Lihat tokoh utama dalam kalimatmu. Pilihan itu jarang kebetulan.') +
        table(['Barismu bicara soal', 'Yang mungkin kamu jaga', 'Yang mungkin luput'],
          ['Pengujian', 'Kepercayaan pada kode', 'Apakah orang paham memakainya'],
          ['Pengguna', 'Pengalaman di layar', 'Petugas di belakang layar'],
          ['Dokumentasi', 'Orang yang akan melanjutkan', 'Orang yang memakai sekarang'],
          ['Tidur nyenyak', 'Dirimu, dan itu sah', 'Penyebab gelisahnya belum disebut']) +
        p('Kolom ketiga tidak bermaksud menyalahkan pilihanmu. Satu baris memang hanya bisa menjaga satu sisi. Mengetahui sisi yang terbuka membantumu memutuskan apakah rekan lain sudah menjaganya.') },
      { id: 'kejadian', title: 'Pertanyaan 2: kejadian apa yang melahirkannya?', body:
        p('Hampir setiap syarat yang kita pegang erat punya cerita. Mungkin kamu pernah dihubungi tengah malam karena tagihan sewa terkirim dua kali. Mungkin sebuah fitur tidak pernah dipakai karena ibu kos malu bertanya.') +
        ul(b('Kamu ingat kejadiannya dengan jelas.') + ' Tulis di samping barismu. Aturan yang ditemani ceritanya lebih mudah dipahami orang baru.',
          b('Kamu hanya merasa itu penting.') + ' Periksa sumbernya. Bisa jadi kamu mengambilnya dari artikel atau tim lama, dan belum tentu cocok dengan pekerjaanmu yang sekarang.',
          b('Kejadiannya sudah sangat lama.') + ' Tanyakan apakah bahayanya masih ada. Mungkin sudah lama ada alat yang menjaganya.') },
      { id: 'uji', title: 'Pertanyaan 3: apakah baris itu bisa menjawab “tidak”?', body:
        p('Ambil tiga tiket terakhirmu dan terapkan barismu pada masing-masing. Kalau ketiganya langsung “ya”, ada dua kemungkinan. Kamu memang sudah terbiasa memenuhinya, atau kalimatnya terlalu lunak untuk menolak apa pun.') +
        vs('Mengeraskan kalimat yang lunak', 'Selalu ya', 'Bisa menjawab tidak',
          ['Aku sudah yakin', 'Orang lain sudah mencobanya sendiri'],
          ['Ibu kos bisa memakainya', 'Ibu kos mencatat satu pembayaran tanpa dibantu'],
          ['Tidak bikin repot', 'Tidak ada yang perlu dicatat ulang di buku'],
          ['Aman dirilis', 'Kita tahu cara membatalkannya, dan sudah dicoba']) +
        p('Kalimat di kanan terasa sedikit mengancam. Itu tanda baik. Syarat yang tidak pernah bisa gagal hanya menemani, tidak menjaga.') },
      { id: 'beda', title: 'Pertanyaan 4: apa baris milik rekanmu?', body:
        p('Mintalah dua rekan melakukan hal yang sama sebelum mereka membaca punyamu. Lalu bandingkan.') +
        ol('Ketiganya mirip: kalian punya kekhawatiran bersama. Cari sisi yang tidak disebut siapa pun, karena di sanalah kejutan berikutnya bisa muncul.',
          'Ketiganya berbeda: bagus, kalian saling melengkapi. Tiga baris itu hampir menjadi definisi selesai yang utuh.',
          'Salah satunya bertentangan: “rilis secepatnya” dan “tidak rilis sebelum sempurna” tidak bisa berjalan bersama. Lebih baik ketahuan lewat kertas daripada lewat rilis.') +
        p('Kalau kamu bekerja sendirian, tanyakan kepada orang yang memakai hasil kerjamu: “Menurutmu, kapan ini boleh kusebut beres?” Jawabannya sering tidak menyebut kode sama sekali.') },
      { id: 'langkah', title: 'Satu langkah: pakai barisnya sekali', body:
        p('Pilih satu tiket yang sedang berjalan. Tempelkan kalimatmu di paling atas, sebelum kode berikutnya ditulis. Saat kamu merasa ingin memindahkannya ke kolom terakhir, baca kalimat itu dan jawab dengan jujur.',
          'Lalu catat hasilnya. Apakah baris itu mengubah sesuatu yang kamu kerjakan? Kalau iya, pertahankan. Kalau tidak, coba kalimat lain pada tiket berikutnya. Kamu sedang mencari ' + b('satu pertanyaan yang membuatmu bekerja sedikit berbeda') + ', dan mungkin perlu beberapa kali mencoba.',
          'Daftar yang lebih lengkap bisa menyusul. Punya satu baris yang dipilih sendiri dan benar-benar kamu baca adalah permulaan yang kuat, sebab kamu tahu persis kenapa ia ada di sana.') },
    ],
  },
];
