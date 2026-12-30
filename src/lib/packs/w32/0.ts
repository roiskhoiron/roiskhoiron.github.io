import { p, ul, ol, b, c, quote, table, story, chat, iceberg, vs, checks, range, receipt, fig, row, node, arr } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w32-prolog-bunganya-mulai-terasa',
    title: 'Bunganya Mulai Terasa: Saat Hal Kecil Memakan Berhari-hari',
    excerpt: 'Satu label butuh tiga hari, dan semua orang merasa tim makin lambat. Prolog tentang mencari sebabnya di jalan, sebelum menyalahkan pelarinya.',
    tags: ['Utang teknis', 'Tim'],
    lead: 'Tidak ada hari ketika sebuah tim tiba-tiba menjadi lambat. Yang ada hanya permintaan kecil yang dulu selesai sebelum makan siang, lalu suatu hari selesai besok, lalu suatu hari selesai Rabu.',
    sections: [
      { id: 'label', title: 'Dua kata di Senin pagi', body:
        p('Kamu merawat aplikasi sebuah agen perjalanan. Permintaan pagi ini mungkin yang termudah bulan ini: tulisan “Kode Booking” diganti “Kode Pesanan”.') +
        chat('Senin, 09.05', 'Janji yang masuk akal, dibuat sebelum ada yang memeriksa.',
          { who: 'Operasional', text: 'Tolong tulisan Kode Booking diganti Kode Pesanan, ya.' },
          { who: 'Kamu', text: 'Siang ini beres.', me: true }) +
        p('Layar pesanan selesai dalam sepuluh menit. Lalu kamu ingat email konfirmasi memuat tulisan yang sama, dan e-tiket juga. Selasa pagi bagian keuangan menelepon karena laporannya kosong. Skrip mereka mencari kolom yang bernama persis “Kode Booking”, dan kamu baru saja mengganti namanya. Rabu sore barulah semuanya kembali normal.',
          'Kepala operasional mampir sambil memegang kopi. “Tiga hari, ya? Untuk satu tulisan?” Ia sungguh ingin tahu. Kamu membuka mulut, dan sadar bahwa kamu juga belum punya jawabannya.') +
        story('Peta perjalanan', 'Enam gagasan yang berangkat dari satu label. Setiap bagian punya artikel lanjutannya.',
          { at: '1', title: 'Satu label, tiga hari', text: 'Permintaan kecil menabrak susunan aplikasi.', mood: 'down' },
          { at: '2', title: '“Tim ini makin lambat”', text: 'Dugaan pertama jatuh ke orangnya.' },
          { at: '3', title: 'Lima tempat yang sama', text: 'Dua tiket berbeda, daftar berkas yang kembar.', tag: 'titik balik' },
          { at: '4', title: 'Dulu dan kini', text: 'Riwayat tiket mengganti kata “rasanya”.' },
          { at: '5', title: 'Jalur yang ramai', text: 'Yang sering dilewati dirapikan lebih dulu.', mood: 'up' },
          { at: '6', title: 'Tanda berikutnya', text: 'Mengenali bunga sebelum ia mengatur timmu.', mood: 'up' }) },
      { id: 'lambat', title: 'Tersangka pertama selalu orangnya', body:
        p('Jumat, di akhir rapat, kalimat itu keluar juga: “Aku merasa tim ini makin lambat.” Tidak ada yang membantah.',
          'Kamu mencoba obat yang biasa. Rapat dipangkas, daftar tugas dirinci, ponsel disimpan. Selama dua pekan semua orang bekerja lebih rapat dan pulang lebih malam. Hasilnya hampir sama. Tiket kecil tetap memakan dua atau tiga hari.',
          'Petunjuknya datang dari anggota paling baru. Di proyek latihannya sendiri ia membuat halaman pencarian hotel dalam satu sore. Di aplikasi ini, menambah satu pilihan di halaman serupa butuh empat hari. Orangnya sama. Menyuruhnya berlari lebih kencang tidak akan banyak menolong, dan menambah orang hanya akan memperpanjang antrean di berkas yang sama. Kalau kecepatannya berbeda, yang patut diperiksa adalah jalan yang ia lewati.') },
      { id: 'lima', title: 'Dua daftar yang ternyata kembar', body:
        p('Kamu mencetak daftar berkas yang berubah untuk urusan label, lalu menempelnya di papan. Di sebelahnya kamu tempel daftar dari tiket lain yang temanya jauh berbeda: menambah nama maskapai kedua untuk penerbangan transit.',
          'Layar pesanan, email, e-tiket, berkas ekspor, skrip keuangan. Kedua daftarnya sama persis.',
          'Riwayatnya pendek dan manusiawi. Layar dibuat lebih dulu. Ketika email dibutuhkan besok pagi, kodenya disalin. E-tiket menyalin dari email. Setiap salinan menghemat satu atau dua hari pada harinya, dan tidak ada yang keliru dengan keputusan itu saat dibuat.') +
        iceberg('Satu permintaan kecil', 'Peminta hanya melihat bagian atas, dan ia tidak salah.', 'Mengganti dua kata di layar',
          'Empat salinan penyusun data pesanan', 'Skrip yang membaca judul kolom', 'Aturan khusus yang hanya ada di satu salinan', 'Lima tempat yang harus diperiksa ulang') +
        p('Di situlah utangnya. Pokoknya adalah pekerjaan yang dulu dilewati: menyediakan satu tempat untuk menyusun data pesanan. Bunganya adalah waktu tambahan pada setiap perubahan sesudahnya. Tagihannya tidak pernah datang sekaligus. Ia menumpang di setiap tiket, setengah hari di sini, sehari di sana, dan semua orang mencatatnya sebagai “lambat”.') },
      { id: 'tertukar', title: 'Tulisan untuk orang, nama untuk mesin', body:
        p('Ada satu hal lagi yang tersembunyi di urusan label itu. Judul kolom di berkas ekspor memikul dua tugas sekaligus. Bagi orang keuangan, ia keterangan. Bagi skrip mereka, ia alamat. Ketika kamu memperbaiki yang pertama, yang kedua ikut hilang.',
          'Pemisahan sederhana menyelesaikannya: tulisan untuk manusia boleh berganti kapan saja, sedangkan nama untuk mesin dijaga tetap dan hanya berubah dengan pemberitahuan. Sebelum menjawab “siang ini beres”, dua menit pencarian di seluruh proyek sudah cukup untuk memperlihatkan mana yang keterangan dan mana yang alamat.') },
      { id: 'dulu', title: 'Mengganti “rasanya” dengan riwayat', body:
        p('Kepala operasional perlu sesuatu yang bisa dilihat. Kamu membuka tiket lama dan menemukan permintaan yang hampir kembar: “ganti No HP menjadi No WhatsApp”. Selesai dalam dua jam, satu berkas berubah. Kamu melihat nama pengerjanya, dan itu namamu sendiri.',
          'Kamu lalu mengambil sepuluh tiket kecil dari masa itu dan sepuluh dari tiga bulan terakhir.') +
        range('Berkas yang disentuh satu tiket kecil', 'Angka contoh dari dua kelompok berisi sepuluh tiket.', 'berkas', 12,
          { name: 'Dua tahun lalu', from: 1, to: 3, note: 'rata-rata dua' },
          { name: 'Tiga bulan terakhir', from: 7, to: 11, note: 'rata-rata sembilan' }) +
        p('Datanya sedikit, dan “mirip” adalah penilaianmu sendiri. Sampaikan kelemahan itu sebelum orang lain menemukannya. Meski begitu, dua puluh tiket sudah cukup untuk menggeser percakapan. Pertanyaan “siapa yang lambat” membuat orang membela diri. Pertanyaan “di bagian mana kita melambat” membuat orang membuka riwayat, dan satu nama berkas terus muncul di sana.') },
      { id: 'ramai', title: 'Merapikan yang sering, membiarkan yang sepi', body:
        p('Sekarang godaannya adalah membereskan semuanya. Kamu menahan diri dan menghitung berkas mana yang paling sering berubah dalam enam bulan. Data pesanan jauh di atas yang lain. Modul visa, yang kodenya paling memalukan, hanya disentuh sekali.',
          `Jadi modul visa dibiarkan, dengan catatan. Untuk data pesanan, kamu membuat satu tempat yang menyusunnya, lalu memindahkan pemakainya satu per satu. Kolom ekspor mendapat nama tetap, ${c('booking_code')}, yang tidak ikut berganti ketika tulisan di layar berubah.`) +
        receipt('Struk perapian', 'Angka contoh. Harga seperti ini sebaiknya disebut sebelum mulai.', 'mahal sekali, lalu murah berkali-kali',
          ['Pekerjaan menyatukan data', 'enam hari'],
          ['Fitur pengembalian dana', 'mundur sepekan'],
          ['Nama penumpang terpotong di e-tiket', 'satu jam yang menegangkan']) +
        p('Baris terakhir terjadi karena salinan e-tiket punya aturan khusus yang tidak pernah dicatat. Tidak menyenangkan, dan jujur saja, sulit dihindari sepenuhnya. Karena pemindahannya sepotong-sepotong, kamu bisa membatalkan satu bagian itu tanpa mengganggu yang lain.',
          'Dua pekan kemudian datang permintaan baru: tampilkan nomor kursi di mana-mana. Anggota paling baru mengerjakannya dalam setengah hari.') +
        vs('Permintaan yang serupa', 'Sebelum', 'Sesudah',
          ['Label pesanan: tiga hari', 'Nomor kursi: setengah hari'],
          ['Lima tempat diubah', 'Satu tempat diubah'],
          ['Takut ada yang terlewat', 'Tahu harus membuka apa']) },
      { id: 'tanda', title: 'Mengenali yang berikutnya lebih awal', body:
        p('Utang lain akan datang, karena aplikasi yang hidup selalu berubah. Yang bisa kamu perbaiki adalah kecepatan mengenalinya. Empat pola ini muncul jauh sebelum rapat yang tidak enak:') +
        ol('Permintaan kecil selalu melewati berkas yang itu-itu saja.',
          'Perkiraan meleset dengan alasan “ternyata ada di tempat lain juga”.',
          'Orang baru yang cakap ikut melambat.',
          'Ide bagus ditolak karena tim takut menyentuh suatu bagian.') +
        p('Satu tanda cukup dicatat. Tiga tanda di tempat yang sama layak dibawa ke rapat. Dan kalau sebuah kode jelek tidak menunjukkan satu tanda pun, biarkan ia tidur. Modul visa itu masih kusut, dan itu keputusan yang baik.') },
      { id: 'mulai', title: 'Pilih pintu masukmu', body:
        table(['Kalau kamu baru saja...', 'Mulai dari gagasan'],
          ['Meleset dari janji untuk hal sepele', '1. Satu label, tiga hari'],
          ['Mendengar bahwa timmu melambat', '2. “Tim ini makin lambat”'],
          ['Merasa membuka berkas yang sama terus', '3. Lima tempat yang sama'],
          ['Diminta membuktikan dugaanmu', '4. Dulu dan kini'],
          ['Mendapat waktu untuk merapikan', '5. Jalur yang ramai'],
          ['Menolak ide yang sebenarnya bagus', '6. Tanda berikutnya']) +
        p('Kalau hanya punya sepuluh menit, ambil lima tiket kecil terakhirmu dan tulis berkas apa saja yang disentuh masing-masing. Berkas yang muncul di tiga tiket atau lebih adalah tempat bunganya dibayar.',
          'Besok, ketika seseorang bertanya “kok lama?”, kamu tidak perlu lagi membuka mulut tanpa jawaban. Kamu bisa menunjuk ke papan.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w32-38-saat-hal-kecil-terasa-berat',
    title: 'Satu Halaman untuk Saat Permintaan Kecil Terasa Berat',
    excerpt: 'Ringkasan enam gagasan tentang bunga utang teknis: tabel pengingat, daftar periksa, dan cara memilih satu tempat untuk dibereskan.',
    tags: ['Ringkasan', 'Utang teknis'],
    lead: 'Pakai halaman ini ketika seseorang bertanya kenapa hal sepele butuh berhari-hari. Isinya membantumu mencari jawaban yang bisa ditunjukkan, tanpa membela diri dan tanpa menyalahkan siapa pun.',
    sections: [
      { id: 'inti', title: 'Tiga kalimat untuk diingat', body:
        ul('Saat tim melambat, periksa jalannya sebelum menyalahkan orangnya.',
          'Bunga utang teknis dibayar sedikit demi sedikit di setiap tiket.',
          'Rapikan jalur yang paling sering dilewati. Kode jelek yang diam boleh dibiarkan.') +
        fig('Dari keluhan ke perbaikan', 'Kotak yang disorot sering dilompati, padahal di sanalah keluhan berubah menjadi alasan.',
          row(node('Keluhan', '“Kok lama?”'), arr(), node('Daftar berkas', 'dari beberapa tiket', true), arr(), node('Satu tempat', 'yang terus muncul'), arr(), node('Perbaikan', 'sepotong demi sepotong'))) +
        p('Urutan ini bisa berhenti di mana saja. Kalau daftar berkasnya tidak menunjukkan pola, kamu sudah menghemat pekerjaan merapikan yang tidak perlu, dan bisa mencari sebabnya di persetujuan, pengujian, atau antrean.') },
      { id: 'enam', title: 'Enam gagasan dalam satu tabel', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Satu label', 'Tulisan di layar bisa menjadi alamat bagi skrip.', '“Aku cari dulu muncul di mana saja, nanti kukabari.”'],
          ['Tim lambat', 'Orang yang sama bisa cepat di tempat lain.', '“Bagian mana yang paling lama?”'],
          ['Lima tempat', 'Salinan membuat setiap perubahan berlipat.', '“Kenapa dua urusan ini lewat berkas yang sama?”'],
          ['Dulu dan kini', 'Data kecil memberi petunjuk, belum bukti.', '“Ini sepuluh tiket, dan ini kelemahannya.”'],
          ['Jalur ramai', 'Gangguan dikali seberapa sering dilewati.', '“Tiket mana yang akan lebih cepat?”'],
          ['Tanda', 'Penolakan karena takut adalah yang paling serius.', '“Idenya bagus. Halamannya yang rapuh.”']) },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum menjanjikan waktu',
          'Aku sudah mencari tulisan atau datanya di seluruh proyek.',
          'Aku tahu mana yang keluar dari aplikasi: email, cetakan, berkas ekspor.',
          'Aku tahu mana yang dibaca orang dan mana yang dibaca skrip.') +
        checks('Sebelum mengusulkan perapian',
          'Berkas yang kupilih muncul di sedikitnya tiga tiket terakhir.',
          'Aku punya perbandingan sederhana dan sudah menyebut kelemahannya.',
          'Ada satu tiket yang menunggu dan akan menjadi lebih cepat.',
          'Harga dan hal yang akan mundur sudah disampaikan.',
          'Pemindahannya bisa dibatalkan per bagian.') +
        p('Daftar kedua sengaja lebih panjang. Janji yang meleset merugikan beberapa hari, sedangkan perapian di tempat yang keliru bisa menghabiskan kepercayaan yang dibutuhkan untuk perapian berikutnya.') },
      { id: 'ukur', title: 'Kamu sedang berada di mana?', body:
        ul(`${b('“Aku hanya merasa semuanya lama.”')} Jangan mengusulkan apa pun dulu. Catat satu tiket: mencari, mengubah, membetulkan yang rusak, menguji, menunggu.`,
          `${b('“Aku tahu berkasnya, belum punya bukti.”')} Tempel dua daftar berkas berdampingan. Dua puluh menit sudah cukup untuk percakapan pertama.`,
          `${b('“Buktinya ada, tetapi tidak didengar.”')} Ganti ceritanya. Sebut ide yang tertahan dan siapa yang menunggunya, lalu simpan istilah teknis untuk belakangan.`,
          `${b('“Kami sedang merapikan dan rasanya tidak selesai-selesai.”')} Periksa lingkupnya. Mungkin kalian sudah melebar ke jalur yang sepi.`,
          `${b('“Sudah dirapikan, dan memang lebih cepat.”')} Catat perbandingannya hari ini juga. Bukti itu yang akan membuka izin berikutnya.`) },
      { id: 'jangan', title: 'Yang sebaiknya dihindari', body:
        p('Jangan memakai angka-angka ini untuk menilai orang. Begitu daftar berkas atau lama tiket menjadi rapor, catatannya berhenti jujur, dan kamu kehilangan satu-satunya alat untuk melihat jalannya.',
          'Jangan juga mengejar kode yang bebas utang. Selama aplikasinya dipakai, keputusan lama akan terus tertinggal oleh kenyataan. Tim yang baik bisa menyebut di mana utangnya, mana yang sedang mahal, dan mana yang sengaja dibiarkan.',
          'Terakhir, jangan menggabungkan semua yang tampak kembar. Tanyakan dulu apakah keduanya wajib berubah bersama. Kalau belum tentu, biarkan terpisah.') },
      { id: 'jawab', title: 'Menjawab “kok lama?” hari itu juga', body:
        p('Kalau pertanyaannya datang sebelum kamu punya bukti, jangan mengarang sebab. Katakan apa yang kamu tahu dan kapan kamu kembali: “Yang diminta selesai sepuluh menit. Sisanya habis di tempat lain yang memuat tulisan sama. Aku mau hitung seberapa sering ini terjadi, Jumat kukabari.” Lalu benar-benar datang hari Jumat, walaupun hasilnya baru satu lembar kertas dengan tiga lingkaran.') },
      { id: 'langkah', title: 'Satu langkah untuk hari ini', body:
        p('Ambil tiga tiket kecil terakhir dan tulis berkas yang disentuh masing-masing di selembar kertas. Lingkari yang berulang. Kalau tidak ada yang berulang, simpan kertasnya dan lanjutkan harimu dengan tenang.',
          'Kalau ada, tempel di tempat yang dilihat timmu, dengan satu pertanyaan di bawahnya:') +
        quote('Tiga urusan berbeda, dan semuanya lewat [nama berkas]. Ada yang ingat kenapa?') +
        p('Pertanyaan itu tidak menuduh siapa pun, dan biasanya ada seseorang yang memang ingat. Ceritanya akan menjadi awal perbaikan yang lebih baik daripada rencana besar mana pun, sebab ia datang bersama alasan kenapa kodenya menjadi begitu.') },
    ],
  },
];
