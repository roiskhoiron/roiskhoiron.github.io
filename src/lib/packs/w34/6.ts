import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, cycle, stack, dots, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w34-31-cicilan-kecil-di-setiap-tiket',
    title: 'Cicilan Kecil yang Menempel di Setiap Tiket',
    excerpt: 'Lima aturan pendek menggantikan sprint perapian yang tak kunjung terjadi. Lihat alasan tiap aturan, cara menjalankannya, dan kapan jangan dipakai.',
    tags: ['Utang teknis', 'Kebiasaan kerja'],
    lead: 'Kebiasaan yang bertahan biasanya punya bentuk yang bisa ditulis di selembar kertas kecil. Kalau butuh satu halaman penuh untuk menjelaskannya, ia akan dibaca sekali lalu dilupakan.',
    sections: [
      { id: 'kertas', title: 'Isi kertas kecil itu', body:
        p('Bayangkan tim kecil yang merawat aplikasi toko tanaman. Mereka sudah berhenti menunggu bulan sepi, sudah tahu bagian mana yang layak dibayar, dan pernah kapok karena kiriman yang terlalu gemuk. Seluruh pelajaran itu mereka padatkan menjadi lima baris:') +
        ol('Rapikan hanya yang dilewati tiket ini.',
          b('Paling lama satu jam. Lebih dari itu, jadikan tiket sendiri.'),
          'Kirim perapian terpisah dari fitur.',
          'Pastikan ada cara memeriksa hasilnya, sebelum dan sesudah.',
          'Catat satu baris: apa yang sekarang lebih mudah.') +
        p('Tidak ada yang canggih di sana. Kekuatannya datang dari pengulangan. Satu jam pada satu tiket nyaris tidak terasa, sedangkan satu jam pada tiga puluh tiket mengubah tempat kerja.') },
      { id: 'saling', title: 'Kenapa kelimanya saling membutuhkan', body:
        p('Setiap aturan menutup lubang yang ditinggalkan aturan lain. Karena itu, mengambil dua yang paling enak lalu melupakan sisanya sering berakhir mengecewakan.') +
        stack('Lima aturan sebagai tumpukan', 'Lapisan terbawah menopang yang lain: tanpa pemeriksaan, perapian hanya tebakan.',
          { name: 'Catat satu baris', does: 'Menjaga semangat dan bukti', without: 'kemajuan tidak terlihat' },
          { name: 'Paling lama satu jam', does: 'Menjaga fitur tetap jalan', without: 'tiket tertunda diam-diam' },
          { name: 'Hanya yang dilewati', does: 'Memberi arah', without: 'waktu habis di gudang belakang' },
          { name: 'Terpisah dari fitur', does: 'Memudahkan pembatalan', without: 'sebelas berkas, satu kesalahan' },
          { name: 'Ada cara memeriksa', does: 'Membuktikan perilaku tetap', without: 'pengguna yang menemukan' }) +
        p('Kalau kamu terpaksa memulai dengan satu aturan saja, mulailah dari yang paling bawah.') },
      { id: 'jalan', title: 'Satu tiket dari awal sampai akhir', body:
        p('Tiketnya: tampilkan peringatan untuk tanaman yang beracun bagi kucing. Jalurnya melewati fungsi yang menyusun keterangan tanaman, panjangnya dua ratus baris. Kamu memasang pengingat satu jam, menyimpan tiga contoh keterangan sebagai pembanding, lalu mengeluarkan bagian “cara merawat” menjadi fungsi tersendiri. Ketiga contoh tetap sama persis. Kirim.',
          'Sesudah itu kamu menambahkan peringatan di tempat yang sekarang mudah ditemukan. Fitur dikirim terpisah pada sore yang sama. Di catatan, kamu menulis: “Bagian perawatan bisa diubah tanpa membaca keterangan harga.”',
          'Dua ratus baris itu masih ada seratus enam puluh. Tidak masalah. Tiket berikutnya akan lewat sana juga.') },
      { id: 'jangan', title: 'Saat cicilan sebaiknya disimpan dulu', body:
        table(['Keadaan', 'Yang dilakukan'],
          ['Aplikasi rusak, orang menunggu', 'Pulihkan dulu, rapikan setelah tenang'],
          ['Kodenya segera dihapus', 'Lewati, tenaganya terbuang'],
          ['Pekerjaannya tidak bisa dipotong', 'Ajukan sebagai proyek terbuka'],
          ['Tidak ada cara memeriksa', 'Jadikan pemeriksaan itu cicilan pertamanya'],
          ['Jalurnya sudah rapi', 'Langsung kerjakan fiturnya']) +
        p('Baris ketiga perlu diwaspadai. Memindahkan basis data sedikit demi sedikit di sela tiket tanpa memberi tahu siapa pun akan meninggalkan dua sistem yang sama-sama harus dijaga. Pekerjaan seperti itu bisa bertahap, asalkan tahapnya direncanakan dan diketahui semua orang.') },
      { id: 'macet', title: 'Kalau kebiasaan ini macet', body:
        p('Setelah beberapa waktu, cicilan sering berhenti tanpa pengumuman. Biasanya penyebabnya satu dari tiga hal. Peninjau lambat menanggapi kiriman perapian, sehingga orang malas memisahkannya. Batas satu jam dilanggar beberapa kali, lalu orang yang menunggu fitur mulai curiga. Atau tidak ada yang membaca catatannya, sehingga semuanya terasa sia-sia.',
          'Perbaiki penyebabnya, jangan menambah aturan keenam. Sepakati bahwa kiriman perapian kecil ditinjau pada hari yang sama. Tegakkan kembali batas waktunya. Bacakan catatan sebulan sekali dalam rapat yang sudah ada, dua menit saja.') },
      { id: 'mulai', title: 'Tiket berikutnya pasti datang', body:
        p('Waktu luang mungkin tidak pernah tiba, dan kamu tidak bisa memaksanya. Tiket berikutnya hampir pasti datang, bahkan mungkin sudah ada di papan. Pilih satu, rapikan satu nama, satu fungsi, atau satu salinan di jalurnya, lalu kerjakan seperti biasa.',
          'Jangan menghitung hasilnya pada tiket pertama. Kebiasaan ini baru terlihat ketika kamu melewati tempat yang sama untuk ketiga kalinya dan menyadari bahwa kali ini kamu tidak perlu mengingat apa-apa. Jalurnya sudah terbuka, dan sebagian dibuka oleh dirimu sendiri.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w34-32-menit-kelima-puluh-delapan',
    title: 'Menit Kelima Puluh Delapan dan Tinggal Sedikit Lagi',
    excerpt: 'Batas satu jam hampir habis dan perapiannya terasa tinggal selangkah. Pelajari kenapa momen ini menipu dan cara berhenti tanpa meninggalkan sisa.',
    tags: ['Manajemen waktu', 'Refactoring'],
    lead: 'Jam di sudut layar menunjukkan dua menit lagi. Tinggal satu bagian. Kelihatannya sebentar, paling setengah jam. Di samping monitor ada kertas dengan tulisan tanganmu sendiri, dan kamu sedang berusaha tidak melihatnya.',
    sections: [
      { id: 'momen', title: 'Yang sedang kamu pegang', body:
        p('Fungsi hitung denda perpustakaan. Tadinya satu gumpalan yang mengurus hari libur, jenis buku, dan status anggota sekaligus. Dalam lima puluh delapan menit kamu sudah memisahkan hari libur dan jenis buku. Tersisa status anggota, dan setelah itu semuanya akan indah.',
          'Tiket aslinya, pesan pengingat sebelum jatuh tempo, belum kamu sentuh. Di papan, petugas perpustakaan sudah menuliskan dua tanda tanya di bawahnya.') },
      { id: 'tipu', title: 'Kenapa “paling setengah jam” meleset', body:
        p('Tiga hal bekerja pada saat yang sama. Kamu sedang asyik, sehingga waktu terasa pendek. Kamu sudah mengeluarkan banyak usaha, sehingga berhenti terasa seperti membuangnya. Dan bagian yang tersisa hampir selalu yang tersulit, karena yang mudah sudah kamu ambil lebih dulu.') +
        dots('Kesulitan tiga bagian denda', 'Gambaran contoh. Urutan pengerjaannya dari atas ke bawah.',
          ['Hari libur', 2, 'Hanya membaca kalender.'],
          ['Jenis buku', 2, 'Tiga aturan yang jelas.'],
          ['Status anggota', 5, 'Dipakai juga di pendaftaran dan laporan.']) +
        p('Perkiraan setengah jam itu dibuat dengan kecepatan dua bagian pertama. Bagian ketiga punya tetangga yang belum pernah kamu buka.') },
      { id: 'tanda', title: 'Kalimat yang patut dicurigai', body:
        ul('“Tanggung.” Kata ini mengukur jarak yang sudah ditempuh, tidak mengatakan apa pun tentang sisa jalannya.',
          '“Kalau berhenti sekarang malah berantakan.” Kalau benar, langkahmu tadi terlalu besar.',
          '“Batasnya kan cuma patokan.” Kamu yang menulisnya, saat kepalamu sedang dingin.',
          '“Nanti kujelaskan ke yang menunggu.” Kamu sudah tahu akan perlu menjelaskan.') +
        p('Batas satu jam dibuat justru untuk menit ini. Pada menit kesepuluh tidak ada yang tergoda melanggarnya.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk mendarat', body:
        story('Berhenti dengan rapi', 'Pendaratannya memakai sedikit waktu di luar batas, dan itu wajar.',
          { at: 'Menit 58', title: 'Jangan buka bagian baru', text: 'Lihat apa yang sudah utuh: hari libur dan jenis buku.' },
          { at: 'Menit 60', title: 'Batalkan yang setengah jadi', text: 'Perubahan status anggota yang baru dimulai dikembalikan.', mood: 'down' },
          { at: 'Menit 63', title: 'Bandingkan hasilnya', text: 'Beberapa contoh denda harus sama dengan sebelumnya.' },
          { at: 'Menit 66', title: 'Kirim yang utuh', text: 'Dua bagian terpisah sudah berguna.', mood: 'up' },
          { at: 'Menit 68', title: 'Tulis tiket untuk sisanya', text: 'Selagi kamu masih ingat kenapa ia sulit.', tag: 'lalu kerjakan pengingat', mood: 'up' }) +
        p('Tiket sisanya tidak perlu panjang. Contohnya:') +
        quote('“Pisahkan aturan status anggota dari hitung denda. Dipakai juga di pendaftaran dan laporan bulanan, jadi periksa keduanya. Dua bagian lain sudah dipisah. Taksiran: [perkiraan], belum pasti.”') },
      { id: 'boleh', title: 'Kapan boleh lewat dari satu jam', body:
        p('Batas ini alat, dan alat boleh ditawar dengan alasan. Kalau yang tersisa sungguh hanya menjalankan tes atau menulis judul kiriman, selesaikan. Kalau fiturnya sendiri tidak mungkin ditulis tanpa bagian ketiga, berarti pekerjaan itu bagian dari tiket. Sampaikan bahwa taksirannya berubah, kemudian lanjutkan secara terbuka.',
          'Yang membedakan dari sekadar melanggar adalah orang lain tahu. Kalau kamu merasa perlu menyembunyikan tambahan waktunya, kemungkinan besar jawabannya adalah berhenti.') },
      { id: 'setelah', title: 'Rasa mengganjal sesudahnya', body:
        p('Kamu akan pulang dengan fungsi yang belum sempurna, dan itu tidak nyaman. Beri waktu sehari. Besok, saat membaca kiriman kemarin, yang terlihat adalah dua bagian yang sekarang bisa dibaca sendiri-sendiri, dan satu fitur yang selesai tepat waktu.',
          'Perhatikan juga seberapa sering kamu sampai di menit kelima puluh delapan dengan pekerjaan terbuka. Kalau hampir selalu, kecilkan ambisimu sejak awal. Pilih satu bagian saja, dan biarkan sisa waktunya menjadi bonus.',
          'Satu kebiasaan kecil yang membantu: pasang pengingat di menit keempat puluh lima, bukan di menit keenam puluh. Saat pengingat itu berbunyi, kamu masih punya waktu untuk memilih bagian mana yang diselesaikan dan mana yang ditinggal. Kalau pengingatnya baru berbunyi di menit terakhir, pilihannya tinggal dua, yaitu berhenti mendadak atau melanggar batas.',
          'Cara ini juga lebih ramah untuk orang yang menunggu. Petugas perpustakaan tidak perlu tahu soal fungsi denda. Yang mereka lihat adalah pengingat jatuh tempo yang jadi pada hari yang dijanjikan.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w34-33-kemajuan-pelan-perlu-jejak',
    title: 'Kemajuan yang Pelan Perlu Meninggalkan Jejak',
    excerpt: 'Perubahan kecil di setiap tiket hampir tidak terasa dari hari ke hari. Satu baris catatan membuatnya terlihat, bagimu dan bagi orang yang bertanya.',
    tags: ['Catatan kerja', 'Utang teknis'],
    lead: 'Orang yang melihat anaknya setiap hari jarang menyadari ia bertambah tinggi. Goresan pensil di kusen pintu yang memberi tahu. Kode yang dirapikan sedikit demi sedikit membutuhkan kusen pintunya sendiri.',
    sections: [
      { id: 'prinsip', title: 'Perubahan kecil luput dari ingatan', body:
        p('Hari ini satu nama, beberapa hari lagi satu fungsi. Setiap langkah terlalu kecil untuk diingat, dan begitu selesai, keadaan baru langsung terasa biasa. Kamu tidak lagi ingat pernah kesulitan di sana.',
          'Akibatnya aneh: semakin berhasil perapianmu, semakin sedikit yang kamu rasakan. Yang masih mengganggu tetap terlihat, yang sudah beres menghilang dari perhatian. ' + b('Tanpa jejak, kemajuan yang nyata pun terasa seperti jalan di tempat') + ', dan orang berhenti melakukan hal yang ia kira tidak ada gunanya.') },
      { id: 'baris', title: 'Satu baris yang tepat', body:
        p('Catatannya cukup satu baris per perapian. Isinya menentukan apakah ia akan berguna. Kebanyakan orang menulis apa yang dilakukan, padahal yang dicari nanti adalah apa yang berubah karenanya.') +
        vs('Dari kegiatan ke akibat', 'Yang dilakukan', 'Yang sekarang lebih mudah',
          ['Refactor modul jadwal', 'Menambah lokasi donor cukup di satu berkas'],
          ['Ganti nama variabel', 'Golongan darah tidak lagi tertukar dengan rhesus'],
          ['Hapus kode mati', 'Pencarian “kuota” memberi dua hasil, dulu sembilan'],
          ['Tambah tes', 'Aturan jeda antar donor bisa diubah tanpa cemas']) +
        p('Contoh di atas dari aplikasi jadwal donor darah. Kolom kanan bisa dibaca orang yang tidak menulis program, dan bisa diperiksa kebenarannya. Kalau kamu kesulitan mengisinya, barangkali perapian itu memang belum membuat apa pun lebih mudah. Catatan ini diam-diam juga menguji pilihanmu.') },
      { id: 'dua-guna', title: 'Untuk siapa catatan itu', body:
        p('Pembaca pertamanya adalah kamu sendiri. Di akhir bulan, sepuluh baris yang dibaca berurutan memberi gambaran yang tidak bisa diberikan oleh ingatan. Pola juga terlihat: mungkin tujuh dari sepuluh baris menyangkut kuota, dan bagian itu ternyata sudah cukup nyaman untuk ditinggalkan.',
          'Pembaca kedua adalah orang yang memberi waktu. Suatu hari atasan akan bertanya, dengan wajar, apa hasil dari satu jam di setiap tiket itu. Jawaban “kodenya lebih bersih” sulit dinilai. Tiga baris dari kolom kanan bisa langsung dihubungkan dengan pekerjaan yang ia kenal.',
          'Pembaca ketiga sering terlupa: rekan baru. Ia menemukan daftar pendek tentang apa yang pernah sulit dan ke mana arah perbaikannya.') },
      { id: 'lain', title: 'Buku tabungan dan catatan lari', body:
        p('Menabung sedikit setiap hari terasa tidak berarti sampai buku tabungannya dibuka. Orang yang belajar berlari menulis jaraknya, karena napas yang terengah hari ini tidak memberi tahu bahwa bulan lalu ia terengah di jarak setengahnya.',
          'Keduanya punya kesamaan. Pencatatannya sangat murah dibandingkan kegiatannya, dan dilakukan saat itu juga. Mencatat lari dari ingatan di akhir bulan menghasilkan angka yang dikarang. Demikian pula mencatat perapian. Tulis ketika kirimannya disetujui, selagi kamu masih merasakan bedanya.') },
      { id: 'patah', title: 'Ketika catatan mulai menipu', body:
        p('Catatan bisa berubah menjadi tujuan. Begitu jumlah baris dijadikan sasaran, orang akan menghasilkan baris. Tiga pergantian nama yang seharusnya satu kiriman menjadi tiga catatan, dan bagian yang tidak pernah dilewati tiba-tiba ikut dirapikan.') +
        ul('Jangan menghitung barisnya untuk menilai orang.',
          'Jangan menuntut baris di setiap tiket. Ada tiket yang jalurnya memang sudah rapi.',
          'Catat juga yang gagal: “dicoba memisahkan kuota, ternyata tidak lebih mudah.”',
          'Hapus kebiasaan ini kalau tidak pernah dibaca siapa pun selama beberapa bulan.') +
        p('Catatan juga tidak membuktikan sebab dan akibat. Pekerjaan bisa menjadi lebih cepat karena tim makin berpengalaman. Pakailah sebagai cerita yang bisa diperiksa, dan hindari menyulapnya menjadi persentase.') },
      { id: 'tempat', title: 'Taruh di tempat yang sudah dibuka', body:
        p('Pilih tempat yang tidak menuntut kebiasaan baru. Bisa berupa satu berkas di proyek, satu pesan yang terus disunting di ruang obrolan tim, atau kolom di papan tugas. Yang gagal biasanya dokumen terpisah dengan templat lima kolom.',
          'Lalu ikat pembacaannya pada acara yang sudah ada, misalnya dua menit di rapat akhir bulan. Bacakan apa adanya. Kalau setelah dibacakan ada yang berkata “oh, pantas sekarang lebih gampang”, goresan di kusen pintumu sudah bekerja.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w34-34-mitos-semua-utang-bisa-dicicil',
    title: 'Mitos: Semua Utang Teknis Bisa Dicicil Diam-Diam',
    excerpt: 'Mengganti nama cocok dicicil di sela tiket. Memindahkan data atau cara masuk pengguna lain ceritanya. Ini cara membedakan dan membicarakannya.',
    tags: ['Utang teknis', 'Migrasi'],
    lead: 'Setelah beberapa cicilan berjalan mulus, muncul rasa percaya diri yang berlebihan: kalau perapian kecil bisa diselipkan, kenapa yang besar tidak? Pelan-pelan saja, tidak perlu ribut.',
    sections: [
      { id: 'asal', title: 'Keyakinan yang lahir dari keberhasilan', body:
        p('Mitos ini tidak datang dari orang malas. Ia datang dari orang yang sudah merasakan manfaat cicilan dan lelah meminta izin. Setiap pengajuan pekerjaan besar menghasilkan rapat, sedangkan satu jam di dalam tiket tidak pernah dipertanyakan.',
          'Jadi muncullah rencana seperti ini pada aplikasi pasar daring: “Pindah ke layanan masuk yang baru, dicicil. Tiket ini halaman masuk, tiket berikutnya lupa sandi, sisanya menyusul.” Terdengar persis seperti resep yang selama ini berhasil.') },
      { id: 'beda', title: 'Apa yang terjadi kalau berhenti di tengah', body:
        p('Perbedaannya terlihat saat pekerjaan terhenti. Memecah fungsi yang berhenti di tengah meninggalkan fungsi yang sedikit lebih baik. Perpindahan cara masuk yang berhenti di tengah meninggalkan dua sistem: sebagian penjual masuk lewat yang lama, sebagian lewat yang baru, dan sandi yang diganti di satu tempat tidak berlaku di tempat lain.') +
        table(['Pekerjaan', 'Kalau berhenti di tengah', 'Cocok dicicil sambil lewat?'],
          ['Mengganti nama', 'Sebagian sudah jelas', 'Ya'],
          ['Memecah fungsi', 'Sebagian lebih mudah', 'Ya'],
          ['Membuang salinan', 'Salinan berkurang', 'Ya'],
          ['Pindah basis data', 'Dua tempat yang harus sama', 'Tidak'],
          ['Ganti cara masuk', 'Dua pintu, dua kunci', 'Tidak'],
          ['Ubah arti kolom', 'Angka dibaca berbeda', 'Tidak']) +
        p('Tiga baris terbawah punya kesamaan: ada masa ketika keadaan lama dan baru harus hidup bersama, dan selama masa itu seseorang wajib menjaganya.') },
      { id: 'harga', title: 'Harga dari kata “diam-diam”', body:
        ul('Rekanmu memperbaiki kesalahan di sistem lama, tanpa tahu bahwa sistem baru membutuhkan perbaikan yang sama.',
          'Bagian dukungan menerima keluhan penjual yang tidak bisa masuk dan tidak punya penjelasan apa pun.',
          'Prioritas berubah, kamu dipindahkan, dan setengah perpindahan itu menjadi milik orang yang tidak pernah menyetujuinya.',
          'Saat akhirnya terungkap, cicilan kecil yang sehat pun ikut dicurigai.') +
        p('Butir terakhir sering paling mahal. Kepercayaan yang memberimu satu jam di setiap tiket bertumpu pada anggapan bahwa isinya memang kecil. Menyelipkan perpindahan sistem ke dalamnya berarti membelanjakan kepercayaan itu tanpa memberi tahu pemiliknya.') },
      { id: 'terbuka', title: 'Bertahap boleh, asal terbuka', body:
        p('Pekerjaan besar justru sebaiknya dibagi bertahap. Memindahkan semuanya dalam satu malam juga berisiko. Bedanya dengan cicilan sambil lewat ada pada rencana: tahapnya berurutan, masa hidup bersamanya punya akhir, dan ada orang yang menjaganya.') +
        story('Pindah cara masuk secara terbuka', 'Contoh tahapan. Setiap tahap punya jalan mundur sebelum tahap berikutnya dimulai.',
          { at: 'Tahap 1', title: 'Sepakati', text: 'Alasan, risiko, pemilik, dan tanggal selesai ditulis.' },
          { at: 'Tahap 2', title: 'Pasang yang baru di samping', text: 'Belum dipakai siapa pun, bisa dicabut kapan saja.' },
          { at: 'Tahap 3', title: 'Pindahkan sebagian kecil', text: 'Mulai dari tim sendiri. Keluhan dipantau.', tag: 'masih bisa mundur' },
          { at: 'Tahap 4', title: 'Pindahkan sisanya', text: 'Bagian dukungan sudah memegang jawaban.' },
          { at: 'Tahap 5', title: 'Cabut yang lama', text: 'Baru di sini pekerjaannya selesai.', mood: 'up' }) +
        p('Tahap terakhir sering tertinggal karena semuanya sudah terasa berjalan. Tulis tanggalnya sejak tahap pertama. Selama sistem lama masih menyala, kamu membayar dua kali untuk setiap perbaikan.') },
      { id: 'bagian-kecil', title: 'Bagian yang tetap bisa dicicil', body:
        p('Pekerjaan besar biasanya punya persiapan yang aman diselipkan. Pada contoh ini, kode yang memeriksa siapa yang sedang masuk mungkin tersebar di puluhan tempat. Mengumpulkannya ke satu fungsi berguna walaupun perpindahannya tidak pernah disetujui. Itu cicilan yang sah, karena ia berdiri sendiri.',
          'Setelah terkumpul, perpindahannya pun menjadi lebih murah, dan taksiran yang kamu bawa ke rapat lebih bisa dipercaya. Cicilan yang jujur sering menjadi pembuka jalan bagi proyek yang jujur.') },
      { id: 'uji', title: 'Dua pertanyaan pembeda', body:
        p('Sebelum menyelipkan sesuatu ke dalam tiket, tanyakan: ' + b('kalau besok aku tidak masuk selama sebulan, apakah keadaannya aman ditinggal?') + ' Lalu: ' + b('apakah aku nyaman kalau judul kiriman ini dibaca keras-keras di rapat?'),
          'Dua kali ya, silakan cicil. Satu saja tidak, tulis setengah halaman dan bawa ke orang yang memutuskan. Mungkin memang ada rapat yang harus dilewati. Rapat itu masih lebih pendek daripada menjelaskan dua pintu masuk yang tidak pernah diketahui siapa pun.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w34-35-jalankan-lima-aturan-di-satu-tiket',
    title: 'Jalankan Lima Aturan Cicilan pada Satu Tiket Nyata',
    excerpt: 'Ikuti satu tiket aplikasi percetakan dari memilih perapian, memasang pengingat, membandingkan hasil, sampai menulis satu baris catatan.',
    tags: ['Refactoring', 'Kebiasaan kerja'],
    lead: 'Aturan yang hanya dibaca akan terasa jelas dan mudah. Untuk tahu di mana sulitnya, jalankan sekali dari awal sampai akhir pada tiket yang memang harus selesai.',
    sections: [
      { id: 'tiket', title: 'Tiketnya', body:
        p('Aplikasi percetakan menerima pesanan brosur dan kartu nama. Permintaan barunya: pesanan di atas seribu lembar mendapat potongan sepuluh persen. Angka-angka di artikel ini contoh. Kode yang akan dilewati terlihat begini:') +
        pre(`function harga(j, t, w) {
  let h = j * 250;
  if (t == 2) h = h * 1.8;
  if (w) h = h + j * 100;
  return Math.round(h);
}`) +
        p('Tempel lima aturan di samping monitor sebelum mulai, dalam tulisan tanganmu. Terdengar remeh, tetapi pada menit-menit terakhir nanti kamu akan membutuhkannya di tempat yang sulit diabaikan.') },
      { id: 'satu-dua', title: 'Aturan 1 dan 2: pilih, lalu pasang waktu', body:
        p('Tulis semua yang mengganggu di jalur ini. Mungkin daftarnya: nama ' + c('j, t, w') + ', angka 250 tanpa keterangan, perhitungan serupa di layar kasir, dan tampilan rincian harga yang kaku.') +
        table(['Temuan', 'Dilewati tiket ini?', 'Muat sejam?', 'Keputusan'],
          ['Nama singkat', 'Ya', 'Ya', 'Kerjakan'],
          ['Angka tanpa nama', 'Ya', 'Ya', 'Kerjakan'],
          ['Salinan di kasir', 'Ya', 'Ragu', 'Tiket sendiri'],
          ['Tampilan rincian', 'Tidak', 'Tidak', 'Lupakan dulu']) +
        p('Dua baris teratas menjadi pilihan. Pasang pengingat lima puluh menit, sehingga ada sepuluh menit tersisa untuk merapikan pendaratan. Kalau kamu menunggu alarm di menit keenam puluh, kamu sudah terlambat berhenti.') },
      { id: 'empat-a', title: 'Aturan 4, bagian pertama: simpan pembanding', body:
        p('Pemeriksaan dilakukan sebelum mengubah apa pun, jadi aturan keempat sebenarnya dimulai di sini. Jalankan fungsi lama dengan beberapa masukan dan simpan hasilnya.') +
        pre(`harga(100, 1, false)  -> 25000
harga(100, 2, false)  -> 45000
harga(100, 1, true)   -> 35000
harga(100, 2, true)   -> 55000
harga(0, 1, false)    -> 0`) +
        p('Pilih masukan yang melewati setiap cabang: satu sisi dan dua sisi, dengan dan tanpa laminasi, serta jumlah nol. Kalau ada hasil yang terlihat aneh, catat dan jangan dibetulkan sekarang. Memperbaiki kesalahan berarti mengubah perilaku, dan itu kiriman yang berbeda.') },
      { id: 'ubah', title: 'Rapikan, bandingkan, kirim', body:
        pre(`const HARGA_LEMBAR = 250;
const HARGA_LAMINASI = 100;
const KALI_DUA_SISI = 1.8;

function harga(jumlah, sisi, laminasi) {
  let total = jumlah * HARGA_LEMBAR;
  if (sisi == 2) total = total * KALI_DUA_SISI;
  if (laminasi) total = total + jumlah * HARGA_LAMINASI;
  return Math.round(total);
}`) +
        p('Urutan perhitungannya sengaja tidak disentuh. Laminasi ditambahkan setelah pengali dua sisi, sama seperti sebelumnya. Jalankan lima masukan tadi. Kalau semuanya cocok, kirim dengan judul “Beri nama pada hitungan harga cetak, hasil tetap sama”. Itulah aturan ketiga: kiriman ini tidak menyebut potongan sama sekali.',
          'Baru sekarang fiturnya. Tambahkan batas seribu lembar dan potongan sepuluh persen, juga dengan nama. Tanyakan satu hal yang belum tertulis di tiket: apakah tepat seribu lembar ikut mendapat potongan? “Di atas seribu” biasanya berarti mulai seribu satu, dan pemilik percetakan mungkin bermaksud lain.') },
      { id: 'catat', title: 'Aturan 5: tulis satu baris', body:
        quote('“Harga cetak: menambah aturan harga sekarang tidak perlu menebak arti j, t, w. Sisa: hitungan yang sama masih disalin di layar kasir, sudah jadi tiket.”') +
        p('Baris itu memuat hasil dan sisa pekerjaan yang jujur. Ambil beberapa detik lagi untuk mencatat waktu yang terpakai. Kalau pengingatmu berbunyi saat kamu baru setengah jalan, pada tiket berikutnya pilih satu temuan saja.') +
        checks('Lima aturan, diperiksa setelah selesai',
          'Yang dirapikan hanya yang dilewati tiket ini.',
          'Berhenti paling lama di satu jam, sisanya menjadi tiket.',
          'Perapian dan fitur berada di dua kiriman.',
          'Hasil sebelum dan sesudah dibandingkan dengan masukan yang sama.',
          'Ada satu baris tentang apa yang sekarang lebih mudah.') },
      { id: 'susah', title: 'Bagian yang biasanya sulit', body:
        p('Aturan kedua paling sering dilanggar, karena berhenti di tengah kesenangan terasa tidak wajar. Aturan keempat paling sering dilewati, karena perubahan nama terlihat terlalu sepele untuk diperiksa. Justru perubahan sepele yang sering lolos: dua parameter tertukar tempat, dan harga dua sisi berubah menjadi harga satu sisi.',
          'Kalau tiketmu ternyata berupa gangguan yang sedang merugikan pelanggan, simpan dulu kertasnya. Pulihkan, baru kembali. Setelah tiga atau empat tiket, sebagian besar langkah ini akan berjalan tanpa dipikirkan, dan kertas itu tinggal mengingatkan soal waktu.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w34-36-satu-hal-kecil-yang-dirapikan',
    title: 'Satu Hal Kecil Apa yang Terakhir Kamu Rapikan?',
    excerpt: 'Satu nama, satu fungsi, atau satu berkas usang yang dihapus. Lihat apa yang ditunjukkan oleh jawabanmu, lalu tentukan yang kecil berikutnya.',
    tags: ['Refleksi', 'Kebiasaan kerja'],
    lead: 'Pertanyaannya sengaja kecil. Kalau yang terlintas di kepalamu adalah proyek besar, turunkan ukurannya sampai muat dalam satu kalimat pendek.',
    sections: [
      { id: 'jawab', title: 'Tulis satu baris', body:
        p('Pakai bentuk ini: “Aku merapikan ___, dan sekarang ___ lebih mudah.” Contohnya, “Aku menghapus berkas ekspor lama, dan sekarang pencarian laporan tidak menyesatkan.” Jangan memilih yang paling mengesankan. Pilih yang paling baru.',
          'Kalau bagian pertama mudah diisi dan bagian kedua membuatmu berhenti, perhatikan jedanya. Mungkin manfaatnya nyata tetapi belum pernah kamu rumuskan. Mungkin juga perapian itu memuaskan matamu dan tidak menolong siapa-siapa. Keduanya boleh terjadi. Lebih enak kalau kamu tahu yang mana.') },
      { id: 'baca', title: 'Apa yang ditunjukkan jawabanmu', body:
        quad('Letak perapian terakhirmu', 'Yang ditandai adalah tempat cicilan paling terasa.',
          ['Jarang dilewati', 'Sering dilewati'], ['Terasa orang lain', 'Hanya terasa olehmu'],
          [['Menolong sesekali', 'Bagus, jangan jadi kebiasaan'], ['Tepat sasaran', 'Teruskan di jalur ini'], ['Hobi', 'Boleh, asal sadar'], ['Menolong dirimu', 'Tunjukkan ke rekan juga']]) +
        p('Kotak kiri bawah tidak perlu membuatmu malu. Merapikan sesuatu yang tidak penting kadang menjadi cara beristirahat dari masalah yang berat. Ia baru menjadi persoalan ketika tiket yang ditunggu orang tertunda karenanya.') },
      { id: 'kosong', title: 'Kalau tidak ada yang teringat', body:
        p('Ada beberapa kemungkinan, dan masing-masing mengarah ke tempat berbeda.') +
        ul(b('Kamu melakukannya tanpa sadar.') + ' Buka riwayat kirimanmu beberapa hari terakhir. Bisa jadi ada satu nama yang kamu betulkan sambil lewat.',
          b('Kamu melihat, lalu menahan diri.') + ' Apa yang menahanmu? Waktu, rasa takut, atau khawatir ditanya peninjau?',
          b('Kamu tidak lagi melihatnya.') + ' Kekusutan yang ditemui setiap hari lama-lama menjadi pemandangan. Minta orang baru menunjukkan apa yang membuatnya berhenti membaca.',
          b('Jalurmu memang rapi.') + ' Selamat, dan tidak perlu mencari-cari.') +
        p('Kemungkinan ketiga layak diperiksa meskipun kamu yakin tidak mengalaminya. Mata yang terbiasa adalah hal terakhir yang akan disadari pemiliknya.') },
      { id: 'orang', title: 'Siapa yang tahu kamu melakukannya?', body:
        p('Perapian kecil jarang mendapat perhatian. Tidak ada pengumuman untuk nama variabel yang akhirnya masuk akal. Kalau hanya kamu yang tahu, manfaatnya tetap ada, tetapi contohnya tidak menyebar.',
          'Coba bayangkan petugas di aplikasi antrean rumah sakit yang selama ini menunggu dua hari untuk setiap perubahan teks. Setelah teksnya dikumpulkan di satu tempat, perubahan selesai pada hari yang sama. Apakah ia tahu kenapa? Satu kalimat kepadanya bisa membuat permintaan waktumu yang berikutnya jauh lebih mudah dipahami.',
          'Balik juga arahnya. Perapian siapa yang diam-diam memudahkan pekerjaanmu? Kalau ada satu nama yang terlintas, ucapkan terima kasih dengan menyebutkan hal spesifiknya.') },
      { id: 'pola', title: 'Kalau dikumpulkan sebulan', body:
        cycle('Dari satu baris ke kebiasaan', 'Putaran yang pendek lebih mudah dijaga daripada target yang besar.', 'Satu tiket',
          ['Lewat.', 'Sebuah tiket membawamu ke sana.'], ['Rapikan.', 'Satu hal, paling lama sejam.'], ['Tulis.', 'Apa yang sekarang lebih mudah.'], ['Baca.', 'Di akhir bulan, bersama tim.']) +
        p('Bayangkan sepuluh baris seperti yang baru kamu tulis. Apakah kesepuluhnya mengarah ke bagian yang sama, atau tersebar tanpa pola? Tersebar bukan kesalahan pada bulan pertama. Setelah itu, barangkali kamu perlu memilih dua atau tiga bagian yang mendapat perhatian lebih dulu.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Tentukan hal kecil berikutnya sekarang, sebelum menutup halaman ini. Tulis dalam bentuk yang sama, hanya kali ini untuk masa mendatang: “Saat mengerjakan ___, aku akan merapikan ___, supaya ___ lebih mudah.”',
          'Tempelkan kalimat itu di tiketnya, jangan di daftar pribadi. Daftar pribadi menunggu niat. Tiket akan dibuka karena memang harus dikerjakan, dan ketika terbuka, kalimatmu sudah ada di sana.') },
    ],
  },
];
