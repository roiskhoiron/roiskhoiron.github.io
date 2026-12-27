import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, screens, quad, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w25-07-sudah-diperbaiki-di-sebelah-mana',
    title: '“Sudah Diperbaiki” Itu Benar, tetapi Sampai di Mana?',
    excerpt: 'Perbaikanmu masih ada, masih bekerja, dan bug yang sama tetap muncul. Kuncinya ada pada wilayah yang tidak pernah ikut diperiksa.',
    tags: ['Debugging', 'Pengujian'],
    lead: 'Nama penumpangnya cuma satu kata: Suharti. Bulan lalu orang bernama satu kata akhirnya bisa memesan tiket kapal di aplikasimu. Hari ini Suharti tidak bisa mengubah jadwalnya, dan pesan galatnya berbunyi “Nama belakang wajib diisi”.',
    sections: [
      { id: 'kalimat', title: 'Kalimat yang terasa selesai', body:
        p('Bulan lalu kamu mendapat laporan bahwa formulir pemesanan menolak orang tanpa nama belakang. Kamu melonggarkan aturannya, mencoba memesan dengan nama satu kata, dan berhasil. Kepada siapa pun yang bertanya, kamu menjawab, “Sudah diperbaiki.” Kamu mengatakannya dengan yakin karena kamu melihat sendiri layarnya bekerja.',
          'Hari ini keluhan yang bunyinya sama datang dari halaman ubah jadwal. Kamu membuka kode formulir pemesanan. Perbaikanmu masih di sana, utuh. Kamu memesan lagi dengan nama satu kata. Berhasil lagi.',
          'Dua hal benar pada saat bersamaan: perbaikannya bekerja, dan Suharti tetap tertahan di pelabuhan. Yang hilang adalah keterangan tempat. Kalimat lengkapnya seharusnya berbunyi, “Sudah diperbaiki di formulir pemesanan.”') +
        p('Suharti sendiri tidak peduli pada pembagian itu. Baginya aplikasi ini satu benda, dan benda itu kemarin katanya sudah beres.') },
      { id: 'kenapa', title: 'Kenapa keterangan itu mudah hilang', body:
        p('Kamu memeriksa perbaikan di tempat bug itu ditemukan. Itu masuk akal, sebab di sanalah langkah-langkahnya sudah jelas dan orangnya sedang menunggu. Begitu tempat itu benar, ketegangannya mereda, dan pikiranmu menerjemahkan “yang ini benar” menjadi “ini sudah benar”.',
          'Orang yang mendengar juga tidak menambahkan apa-apa. Rekan di loket mendengar “sudah diperbaiki” lalu memberi tahu calon penumpang bahwa nama satu kata aman di mana saja. Dalam satu jam, klaim yang kamu buktikan di satu halaman sudah berlaku untuk seluruh aplikasi, tanpa seorang pun berbohong.') +
        fig('Klaim yang melebar sendiri', 'Buktinya tetap di kotak pertama. Kata-katanya yang berjalan jauh.',
          row(node('Yang diuji', 'Satu nama, satu formulir', true), arr(), node('Yang diucapkan', '“Sudah diperbaiki”'), arr(), node('Yang didengar', 'Semua halaman aman'))) },
      { id: 'wilayah', title: 'Gambar wilayahnya', body:
        p('Cara paling cepat menemukan bagian yang belum terlihat adalah bertanya: di mana saja aturan ini hidup? Yang dicari adalah aturannya, yaitu “nama harus terdiri dari dua bagian”, sedangkan layar yang rusak hanya salah satu tempat ia muncul.') +
        table(['Tempat nama dipakai', 'Bulan lalu', 'Kenyataannya'],
          ['Formulir pemesanan', 'Dicoba, benar', 'Benar'],
          ['Ubah jadwal', 'Tidak terpikir', 'Menolak nama satu kata'],
          ['Cetak tiket', 'Tidak terpikir', 'Mencetak “Suharti null”'],
          ['Daftar penumpang untuk petugas', 'Tidak terpikir', 'Benar'],
          ['Pesan lewat agen', 'Tidak terpikir', 'Agen mengetik titik sebagai nama belakang']) +
        p('Baris terakhir patut diperhatikan. Para agen sudah punya cara mengakali, sehingga keluhannya tidak pernah sampai kepadamu. Tempat yang sepi laporan kadang dihuni orang yang sudah menyerah melapor.') +
        p('Kamu tidak perlu menghafal semua halaman untuk mengisi tabel seperti ini. Cari nama kolomnya di seluruh kode, lalu tanyakan kepada satu orang di loket: “Di mana saja nama penumpang muncul dalam pekerjaanmu?” Pencarian menemukan tempat yang diketahui kode. Orang loket menemukan kertas, daftar, dan kebiasaan yang tidak diketahui kode.') },
      { id: 'hidup-ganda', title: 'Aturan yang hidup di beberapa rumah', body:
        p('Tabel itu juga memperlihatkan hal yang lebih dalam. Aturan nama ditulis ulang di setiap halaman, jadi memperbaiki satu salinan tidak mengubah salinan lain. Selama keadaannya begitu, setiap perbaikan soal nama akan selalu bersifat setempat.',
          'Kamu punya dua jalan. Memperbaiki semua salinan sekarang, atau memindahkan aturannya ke satu tempat yang dipakai semua halaman. Yang pertama lebih cepat dan cukup bila aturannya jarang berubah. Yang kedua lebih pantas kalau ini sudah kali kedua kamu menyentuh aturan yang sama. Apa pun pilihanmu, sebutkan batasnya ketika mengabarkan hasilnya.') +
        p('Memindahkan aturan ke satu tempat juga punya risiko sendiri. Halaman yang selama ini longgar bisa mendadak ikut ketat. Karena itu, daftar tempat tadi tetap dipakai sebagai daftar yang harus dicoba setelah pemindahan.') },
      { id: 'ucapkan', title: 'Ucapkan beserta wilayahnya', body:
        vs('Kabar yang membawa batasnya sendiri', 'Terlalu lebar', 'Pas',
          ['Sudah diperbaiki.', 'Pemesanan sudah menerima nama satu kata.'],
          ['Nama satu kata aman.', 'Pemesanan dan cetak tiket sudah dicoba. Ubah jadwal belum.'],
          ['Tidak ada masalah lagi.', 'Kalau masih ditolak di halaman lain, kirimkan nama halamannya.']) +
        p('Versi kanan terdengar kurang gagah, dan justru lebih dipercaya. Petugas loket tahu persis kapan ia boleh menenangkan penumpang dan kapan ia harus menghubungimu. Kamu juga mendapat laporan yang lebih terarah, karena pendengarmu tahu apa yang masih kamu cari.') },
      { id: 'secukupnya', title: 'Seberapa luas harus dicari', body:
        p('Kamu tidak mungkin memeriksa semuanya, dan tidak semua perbaikan butuh peta. Tulisan yang keliru di satu halaman cukup dilihat di halaman itu. Peta wilayah layak dibuat ketika yang rusak adalah ' + b('aturan') + ': tentang nama, uang, tanggal, hak akses, atau format nomor. Aturan cenderung punya lebih dari satu rumah.',
          'Untuk yang seperti itu, lima belas menit mencari kata kuncinya di seluruh kode sebelum berkata “sudah” adalah kebiasaan yang murah. Kalau akhirnya kamu hanya memperbaiki satu tempat, tidak masalah. Kamu tahu di mana batasnya, dan sekarang orang lain juga tahu.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w25-08-barisnya-ada-bugnya-juga-ada',
    title: 'Baris Perbaikannya Masih Ada, Bugnya Juga Masih Ada',
    excerpt: 'Kamu mencari perbaikan yang hilang dan menemukannya utuh. Begini memakai dua laporan yang berdampingan untuk keluar dari kebuntuan itu.',
    tags: ['Debugging', 'Kebiasaan kerja'],
    lead: 'Kamu hampir berharap barisnya terhapus. Kalau terhapus, ceritanya sederhana: pasang lagi, selesai. Namun baris itu ada di layar, persis seperti kamu meninggalkannya.',
    sections: [
      { id: 'momen', title: 'Tiga dugaan yang gugur berurutan', body:
        p('Aplikasi persewaan alat kemah yang kamu rawat menagih denda keterlambatan. Dulu ada keluhan: penyewa yang jadwal kembalinya jatuh pada hari Minggu ikut didenda, padahal toko tutup. Kamu menambahkan aturan supaya hari Minggu tidak dihitung.',
          'Pagi ini seorang penyewa didenda satu hari, dan menurutnya itu tidak adil. Kamu menduga ia memang terlambat. Kamu memeriksa catatannya, dan ia mengembalikan tenda pada hari pertama toko buka. Kamu menduga perbaikannya tertimpa rilis terakhir. Barisnya masih ada. Kamu menduga servernya belum memakai versi terbaru. Sudah.',
          'Lalu kamu menjalankan ulang kasus lama, penyewa yang kembali setelah hari Minggu. Dendanya nol. Benar.',
          'Di titik ini banyak orang mulai merasa sedikit gila. Semua yang diperiksa baik-baik saja, dan dendanya tetap ada.') },
      { id: 'terjadi', title: 'Yang sedang terjadi', body:
        p('Kebuntuan ini punya bentuk yang khas: kamu mencari sesuatu yang rusak, sedangkan yang ada adalah sesuatu yang belum pernah dibuat. Baris perbaikanmu menjawab pertanyaan “apakah ini hari Minggu?” dengan benar. Tidak ada yang pernah menanyakan “apakah tokonya buka?”.',
          'Kabar baiknya, kamu sekarang memegang sesuatu yang jarang dimiliki saat mengejar bug: satu kasus yang benar dan satu kasus yang salah, melewati kode yang sama. Letakkan berdampingan, dan berhentilah membaca kodenya sebentar.') +
        table(['', 'Kasus lama (benar)', 'Kasus baru (salah)'],
          ['Jadwal kembali', 'Minggu', 'Selasa'],
          ['Dikembalikan', 'Senin pagi', 'Rabu pagi'],
          ['Toko pada jadwal itu', 'Tutup', 'Tutup, libur nasional'],
          ['Yang ditanya kode', 'Hari Minggu? Ya', 'Hari Minggu? Bukan'],
          ['Denda', '0', '1 hari']) +
        p('Baris kelima tabel itu yang terpenting. Untuk manusia, dua kasus ini sama: jadwalnya jatuh saat pintu toko terkunci. Untuk kode, keduanya berbeda jauh, sebab satu-satunya pertanyaan yang ia kenal adalah nama hari.') },
      { id: 'tanda', title: 'Tanda kamu berputar di tempat', body:
        ul('Kamu membuka berkas yang sama untuk ketiga kalinya, membaca baris yang sama, dan mengangguk lagi.',
          'Kamu menghapus cache padahal tidak ada alasan yang menunjuk ke sana.',
          'Kamu mulai menulis “coba dicek lagi ya” kepada penyewa.',
          'Kamu menjalankan kasus lama sekali lagi, berharap kali ini hasilnya salah.') +
        p('Tanda-tanda ini berarti arah pencariannya sudah habis. Menambah ketelitian pada arah yang sama tidak akan membantu.') +
        p('Kalau kamu bekerja berdua, tandanya terdengar juga dari obrolan. Kalimat “coba sekali lagi” muncul terus tanpa ada yang bisa menjelaskan apa yang berbeda pada percobaan berikutnya.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang lebih berguna', body:
        story('Dari buntu ke satu perbedaan', 'Waktunya contoh. Yang penting, kasus baru dijalankan dengan data aslinya sebelum ada baris yang diubah.',
          { at: 'Menit 0–2', title: 'Pastikan keluhannya', text: 'Hitung sendiri dendanya dengan kalender di tangan. Penyewa benar.' },
          { at: 'Menit 2–4', title: 'Pastikan versinya', text: 'Lihat versi yang berjalan di server. Cukup sekali.', tag: 'lalu tutup' },
          { at: 'Menit 4–7', title: 'Jalankan keduanya', text: 'Kasus lama dan kasus baru, kode yang sama, hasil berjajar.' },
          { at: 'Menit 7–9', title: 'Cari beda pertama', text: 'Minggu dan Selasa. Keduanya hari tutup.', tag: 'petunjuk', mood: 'up' },
          { at: 'Menit 10', title: 'Tulis satu kalimat', text: '“Kode mengenal hari Minggu, belum mengenal hari tutup.”', mood: 'up' }) +
        p('Kalimat pada menit kesepuluh itu hasil yang besar, walau belum ada kode yang berubah. Ia memindahkan masalah dari “kenapa barisku gagal” ke “informasi apa yang tidak dimiliki aplikasi ini”. Pertanyaan kedua bisa dijawab.') },
      { id: 'sementara', title: 'Selagi penyebabnya dibereskan', body:
        p('Penyewa itu tidak perlu menunggu rancangan barumu. Hapus dendanya, beri tahu alasannya, lalu cari siapa lagi yang jadwal kembalinya jatuh pada libur yang sama. Kemungkinan ada beberapa orang yang membayar tanpa bertanya.') +
        quote('“Dendanya sudah kami hapus. Sistem kami belum mengenal tanggal merah, jadi hari libur kemarin ikut terhitung. Penyewa lain yang terkena akan kami hubungi hari ini.”') +
        p('Pesan itu mengakui batas sistemmu tanpa berjanji bahwa semuanya sudah sempurna. Kalau nanti ada hari tutup lain, misalnya pemilik toko pergi ke acara keluarga, kamu tidak akan terlihat mengingkari ucapan sendiri.') +
        p('Catat juga siapa yang memutuskan penghapusan itu dan berapa jumlahnya. Denda yang dihapus tanpa catatan akan muncul sebagai selisih baru di laporan akhir bulan, dan kamu akan mengejarnya sebagai bug berikutnya.') },
      { id: 'batas', title: 'Saat perbaikannya memang hilang', body:
        p('Dua pemeriksaan di awal tetap perlu, sebab perbaikan sungguh bisa lenyap. Perubahan tertimpa saat penggabungan, rilis dibatalkan, atau satu dari beberapa server masih memakai versi lama. Tanda khasnya: kasus lama ikut salah lagi, atau hasilnya berganti-ganti setiap dicoba.',
          'Jadi jalankan kasus lama lebih dulu. Kalau ia salah, kamu sedang mencari perbaikan yang hilang. Kalau ia benar, tutup berkas itu dan alihkan mata ke perbedaan. Satu percobaan kecil memberitahumu di jalan mana kamu berada, dan menghemat sisa pagimu.') +
        p('Satu hal lagi: kalau kamu tidak bisa menjalankan kasus lama karena datanya sudah tidak ada, itu sendiri temuan. Buat ulang dengan tanggal yang sama, simpan sebagai contoh tetap, dan lain kali perbandingannya siap dipakai tanpa menggali.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w25-09-tambahkan-kata-untuk-siapa',
    title: 'Tambahkan Dua Kata pada “Selesai”: untuk Siapa?',
    excerpt: 'Setiap perbaikan punya wilayah berlaku. Menyebut siapa dan keadaan apa yang tercakup membuat bagian yang belum diperiksa langsung kelihatan.',
    tags: ['Cara berpikir', 'Pengujian'],
    lead: 'Penjahit yang baik tidak bilang “bajunya sudah pas”. Ia bilang, “Sudah pas untuk Ibu.” Dua kata tambahan itu menyimpan seluruh gagasan tulisan ini.',
    sections: [
      { id: 'prinsip', title: 'Klaim selalu punya wilayah', body:
        p('“Sudah selesai” terdengar seperti keterangan tentang aplikasi. Kalau diperiksa, ia keterangan tentang percobaan yang pernah kamu lakukan: orang tertentu, perangkat tertentu, data tertentu, jam tertentu. Di luar itu, kamu sedang menduga.',
          'Prinsipnya: ' + b('sebuah perbaikan terbukti di tempat ia dicoba, dan hanya diperkirakan di tempat lain') + '. Perkiraannya bisa sangat kuat. Memperkirakan juga tidak salah, karena tidak ada yang sanggup mencoba semuanya. Yang membuat celaka adalah memperlakukan perkiraan sebagai bukti tanpa sadar bahwa keduanya sudah tertukar.') +
        p('Perhatikan bedanya dengan rasa ragu. Orang yang ragu berkata, “Mungkin sudah, coba saja.” Orang yang menyebut wilayah berkata, “Yang ini sudah, yang itu belum.” Kalimat kedua lebih yakin daripada yang pertama, karena garisnya jelas.') },
      { id: 'kwitansi', title: 'Contoh: kuitansi yang tidak bisa dibuka', body:
        p('Sebuah lembaga zakat mengirim kuitansi lewat aplikasi. Seorang donatur melapor bahwa berkasnya tidak bisa dibuka di HP. Kamu menemukan bahwa nama berkasnya memuat garis miring dari nomor kuitansi, menggantinya dengan tanda hubung, lalu donatur itu berhasil. Sekarang ucapkan kalimatnya dengan lengkap: selesai untuk siapa?') +
        screens('Satu perbaikan, tiga penerima', 'Semua gambar ini menunjukkan versi yang sama, setelah perbaikan dirilis.',
          { name: 'Donatur pelapor', state: 'ok', text: 'Kuitansi terbuka.' },
          { name: 'Kuitansi lama', state: 'error', text: 'Berkas tidak ditemukan.', button: 'Coba lagi' },
          { name: 'HP memori penuh', state: 'empty', text: 'Tidak terjadi apa-apa.' }) +
        p('Orang pertama terbukti beres. Orang kedua membuka kuitansi yang dibuat sebelum perbaikan, dan namanya masih memakai garis miring. Orang ketiga punya masalah lain dengan gejala yang mirip. Kalimat lengkapnya menjadi: “Selesai untuk kuitansi yang dibuat mulai hari ini. Kuitansi lama belum.”',
          'Begitu ditulis, pekerjaan berikutnya terlihat sendiri. Kamu tidak perlu daftar uji yang panjang untuk menemukannya. Kamu hanya perlu jujur pada kata “untuk”.') },
      { id: 'sumbu', title: 'Empat hal yang membatasi wilayah', body:
        table(['Sumbu', 'Pertanyaannya', 'Contoh yang sering terlewat'],
          ['Orang', 'Peran dan akun mana?', 'Admin bisa, anggota biasa belum'],
          ['Waktu', 'Data kapan dan jam berapa?', 'Data lama, akhir bulan, lewat tengah malam'],
          ['Tempat', 'Perangkat, kota, jaringan apa?', 'HP lama, zona waktu lain, sinyal lemah'],
          ['Jalur', 'Lewat pintu mana?', 'Aplikasi sudah, situs dan impor berkas belum']) +
        p('Dari empat sumbu itu, ' + b('waktu') + ' yang paling sering dilupakan. Kode baru mengubah kejadian mulai sekarang. Data yang sudah telanjur ditulis oleh kode lama tetap seperti semula, dan pemiliknya tidak tahu bahwa ada versi yang lebih baik.') +
        p('Kalau hanya sempat memeriksa satu sumbu, tanyakan dari mana pelapor berbeda dengan pengguna kebanyakan. Pelapor yang memakai tablet menunjuk ke sumbu tempat. Pelapor yang baru dipindah jabatan menunjuk ke sumbu orang.') },
      { id: 'lain', title: 'Prinsip yang sama di ruang praktik', body:
        p('Kacamata yang diresepkan untukmu bekerja sempurna. Kalau dipinjam kakakmu, ia pusing. Tidak ada yang rusak pada kacamatanya. Resep itu memang dibuat dari hasil pemeriksaan satu pasang mata. Dokter mata tidak pernah berkata “kacamata ini sudah benar” tanpa menyebut benar untuk siapa, dan ia akan memeriksa ulang sebelum memberikannya kepada orang lain.',
          'Perbaikan bug sering dibuat dengan cara serupa. Kamu mengukur satu orang, menemukan ukurannya, lalu membagikan hasilnya kepada semua. Sering kali cocok, karena masalahnya memang seragam. Kadang ukuran itu ternyata milik satu orang saja.') },
      { id: 'pakai', title: 'Memakainya dalam kalimat sehari-hari', body:
        p('Cukup lengkapi pola ini di tiket atau di pesan rilis: “Selesai untuk ___, sudah dicoba pada ___. Belum diperiksa: ___.” Bagian ketiga boleh diisi “tidak ada yang terpikir”. Menuliskannya memaksamu berhenti beberapa detik, dan biasanya satu nama muncul.',
          'Kalau kamu takut kalimat itu membuatmu terlihat ragu, coba bayangkan dirimu sebagai penerimanya. Mana yang lebih kamu percaya: orang yang bilang semuanya beres, atau orang yang tahu persis di mana ia belum menengok?') +
        p('Pola ini juga bekerja saat kamu menjadi pendengar. Ketika rekan bilang fiturnya sudah selesai, tanyakan dengan nada biasa, “Selesai untuk siapa dulu?” Tanpa tuduhan, kalian berdua akan segera tahu apakah versi untuk admin sudah ikut dicoba.') },
      { id: 'retak', title: 'Di mana prinsip ini berlebihan', body:
        p('Ada perbaikan yang wilayahnya memang seluruhnya. Rumus luas ruangan yang salah kali menjadi salah tambah, lalu dibetulkan, benar untuk ruangan mana pun yang ukurannya wajar. Menyebut satu per satu pengguna yang tercakup hanya membuang tinta. Cukup katakan bahwa keyakinanmu datang dari rumusnya, yang bisa kamu periksa dengan dua ukuran ruangan.',
          'Prinsip ini juga bisa disalahgunakan sebagai tameng. “Kan sudah kubilang belum dicek di HP lama” tidak menolong siapa pun jika separuh penggunamu memakai HP lama. Menyebut wilayah yang belum diperiksa adalah awal dari keputusan: diperiksa sekarang, ditunda dengan alasan, atau diterima risikonya. Setelah menyebut, kamu tetap harus memilih.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w25-10-kalau-muncul-lagi-salah-pengguna',
    title: 'Mitos: Kalau Muncul Lagi, Pasti Penggunanya yang Keliru',
    excerpt: 'Setelah memperbaiki bug, laporan berikutnya terdengar seperti salah pakai. Kenapa perasaan itu muncul dan cara memeriksanya dengan adil.',
    tags: ['Komunikasi', 'Debugging'],
    lead: '“Tagihan air saya naik tiga kali lipat.” Kamu sudah membetulkan perhitungan itu minggu lalu, jadi sebuah jawaban langsung tersedia di kepalamu: Bapak ini pasti salah memasukkan angka meter.',
    sections: [
      { id: 'terasa', title: 'Kenapa dugaan itu datang begitu cepat', body:
        p('Sebelum kamu memperbaiki apa pun, setiap laporan terdengar masuk akal. Kamu sendiri tidak yakin pada aplikasinya, jadi kamu mendengarkan. Setelah berhari-hari mengejar penyebab dan akhirnya menemukannya, posisimu berubah. Kamu baru saja melihat angkanya benar. Laporan berikutnya bertabrakan dengan sesuatu yang kamu saksikan sendiri.',
          'Otak menyelesaikan tabrakan semacam itu dengan cara termurah: salah satu pihak keliru, dan pihak yang paling jauh dari mejamu adalah pengguna. Ditambah lagi, pengguna memang kadang keliru. Kamu punya beberapa contoh nyata yang siap dipakai sebagai pembenaran.') +
        p('Makin lama kamu mengejar bug itu, makin kuat tarikannya. Tiga hari kerja membuat kesimpulanmu terasa kokoh, padahal lamanya usaha tidak menambah jumlah keadaan yang sudah diperiksa.') },
      { id: 'biaya', title: 'Harga dari satu dugaan yang nyaman', body:
        chat('Balasan yang menutup pintu', 'Pelapor membawa satu keterangan penting di baris terakhir. Tidak ada yang menanyakannya lebih lanjut.',
          { who: 'Pelanggan', text: 'Tagihan saya 480 ribu, biasanya 160 ribu.' },
          { who: 'Kamu', text: 'Mohon dicek lagi angka meternya ya, Pak. Sistem kami sudah normal.', me: true },
          { who: 'Pelanggan', text: 'Sudah saya foto. Ini meteran baru, kemarin diganti petugas.' },
          { who: 'Kamu', text: 'Baik, mohon ditunggu bulan depan.', me: true }) +
        p('Meteran baru dimulai dari nol, sedangkan sistem masih menyimpan angka terakhir meteran lama. Rumus yang kamu betulkan tidak mengenal pergantian alat. Pelanggan itu mengatakannya dengan jelas.',
          'Yang hilang karena mitos ini ada tiga. Petunjuknya terbuang. Orangnya merasa dituduh. Dan yang paling lama pulihnya, ia belajar bahwa melapor berarti harus membela diri. Laporan berikutnya mungkin tidak akan pernah kamu terima, dan sepi itu akan kamu baca sebagai kabar baik.') },
      { id: 'adil', title: 'Perlakukan seperti laporan pertama', body:
        p('Pengganti mitosnya bukan “pengguna selalu benar”. Itu mitos lain. Yang lebih sehat adalah memberi laporan ini pemeriksaan dengan mutu yang sama seperti laporan pertama, sebelum memutuskan siapa yang keliru:') +
        ol(b('Minta datanya.') + ' Foto meter, tanggal, nomor pelanggan. Minta dengan alasan, supaya terdengar sebagai bantuan.',
          b('Hitung sendiri.') + ' Pakai kertas atau kalkulator, tanpa membuka hasil sistem lebih dulu.',
          b('Bandingkan tiga angka.') + ' Hitunganmu, angka pelanggan, dan angka sistem.',
          b('Baru simpulkan.') + ' Sekarang kesimpulanmu punya alas.') +
        table(['Hasil perbandingan', 'Artinya'],
          ['Hitunganmu = sistem, pelanggan beda', 'Mungkin salah baca. Tunjukkan caranya dengan ramah.'],
          ['Hitunganmu = pelanggan, sistem beda', 'Ada bug. Laporan ini berharga.'],
          ['Ketiganya beda', 'Ada data yang belum kamu ketahui. Tanyakan apa yang berubah bulan ini.']) +
        p('Baris ketiga sering terlewat. Pada tagihan air tadi, hitunganmu pun akan aneh sampai kamu tahu soal meteran baru. Pertanyaan “ada yang berubah sejak tagihan terakhir?” membuka cerita itu dalam satu balasan.') +
        p('Urutan ini juga melindungi pelanggan yang memang keliru. Ia mendapat penjelasan yang bisa diikuti, lengkap dengan angka di fotonya sendiri, dan bulan depan kemungkinan besar ia bisa membaca meterannya tanpa bertanya.') },
      { id: 'kata', title: 'Pilih kata yang menyisakan ruang', body:
        p('Kalimat pertamamu menentukan apakah orang di seberang sana akan membantu atau mempertahankan diri. Bandingkan dua balasan ini:') +
        quote('“Sistem kami sudah normal, mohon dicek kembali.”', '“Terima kasih fotonya. Aku hitung ulang dari angka itu ya. Sambil menunggu, apakah ada yang berubah sejak bulan lalu, misalnya meterannya diganti atau rumahnya kosong?”') +
        p('Balasan kedua tidak mengaku salah dan tidak menuduh. Ia juga lebih cepat menuju jawaban, karena pertanyaannya bisa dijawab oleh orang yang tidak mengerti sistemmu.') },
      { id: 'benar', title: 'Saat pengguna memang keliru', body:
        p('Ini benar-benar terjadi, dan kadang sering. Seseorang membaca angka merah di belakang koma, tertukar antara dua akun, atau melihat tagihan milik rumah sebelah. Setelah diperiksa, sampaikan apa adanya beserta buktinya. Menutupi kekeliruan demi sopan santun hanya membuatnya terulang.',
          'Namun lihat jumlahnya. Satu orang yang salah membaca meter perlu dibantu. Sepuluh orang yang salah membaca dengan cara yang sama sedang memberitahumu bahwa petunjuk di layar membingungkan. Kotak isian yang menerima angka sepuluh kali lipat dari bulan lalu tanpa bertanya juga ikut andil. Dalam keadaan itu, kesalahan pengguna adalah laporan bug untuk layarmu.') +
        p('Bedakan juga keliru dengan memakai cara yang tidak kamu bayangkan. Penghuni rumah kos yang memotret satu meter untuk enam kamar tidak salah pakai. Ia memperlihatkan keadaan nyata yang belum pernah dipikirkan oleh formulirmu.') },
      { id: 'pegangan', title: 'Pegangan sebelum mengetik balasan', body:
        p('Kalau kamu merasa jawabannya sudah jelas sebelum membuka data, jeda sebentar dan tanyakan: seandainya aku belum pernah memperbaiki bug ini, apakah aku akan menjawab dengan kalimat yang sama? Kalau tidak, berarti yang berbicara adalah rasa memiliki terhadap perbaikanmu.',
          'Rasa itu tidak buruk. Ia yang membuatmu bekerja tiga hari mengejar selisih kecil. Hanya saja, orang yang menulis kepadamu tidak tahu dan tidak perlu tahu tentang tiga hari itu. Ia cuma melihat tagihan airnya.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w25-11-tiga-percobaan-sebelum-bilang-beres',
    title: 'Tiga Percobaan Sebelum Kamu Bilang “Sudah Beres”',
    excerpt: 'Coba kasus yang dilaporkan, kasus yang tadinya sehat, dan kasus yang paling jauh berbeda. Satu contoh lengkap dengan nomor telepon untuk masuk.',
    tags: ['Pengujian', 'Debugging'],
    lead: 'Percobaan pertama hampir selalu dilakukan. Percobaan kedua kadang. Percobaan ketiga adalah tempat bug berikutnya biasanya sudah menunggu.',
    sections: [
      { id: 'kasus', title: 'Kasus yang akan kita pakai', body:
        p('Sebuah aplikasi kursus memakai nomor telepon untuk masuk. Seorang peserta melapor: ia mendaftar dengan 0812 dan sekarang mencoba masuk dengan +62812, lalu aplikasinya menjawab “akun tidak ditemukan”. Nomornya sama, tulisannya berbeda.',
          'Perbaikanmu kecil. Sebelum mencari akun, awalan ' + c('+62') + ' diganti dengan ' + c('0') + '. Kamu mencobanya dengan nomor pelapor dan berhasil. Rilis tinggal satu tombol lagi. Tahan sebentar, dan jalankan tiga percobaan.') },
      { id: 'tiga', title: 'Tiga tempat, tiga pertanyaan', body:
        fig('Urutan percobaan', 'Setiap percobaan menjawab pertanyaan yang tidak dijawab oleh yang lain.',
          row(node('1. Yang dilaporkan', 'Apakah keluhannya hilang?'), arr(), node('2. Yang tadinya sehat', 'Apakah ada yang ikut rusak?'), arr(), node('3. Yang paling berbeda', 'Sejauh mana perbaikan ini berlaku?', true))) +
        p('Percobaan pertama harus memakai data asli dari laporan, ditulis persis sama, termasuk spasi dan tanda bacanya. Nomor karangan yang mirip sering lebih rapi daripada kenyataan. Pelapor tadi ternyata menulis ' + c('+62 812-3456-7890') + ', dengan spasi dan tanda hubung. Perbaikanmu langsung gagal di percobaan pertama, dan lebih baik kamu yang mengetahuinya.',
          'Percobaan kedua memakai orang yang tidak pernah mengeluh. Peserta yang selalu mengetik 0812 harus tetap bisa masuk seperti kemarin. Terdengar jelas, tetapi perubahan pada pintu masuk punya akibat besar bila keliru, dan orang-orang ini jumlahnya paling banyak.') +
        p('Untuk percobaan kedua, pilih kelompok terbesar, lalu tambah satu yang paling sering memakai fitur itu. Pada aplikasi kursus, mereka adalah para pengajar yang masuk beberapa kali sehari. Kalau mereka tertahan di depan pintu, satu kelas ikut menunggu.') },
      { id: 'jauh', title: 'Memilih kasus yang paling jauh', body:
        p('Percobaan ketiga butuh sedikit imajinasi. Ambil kasus yang dilaporkan, lalu ubah satu ciri sampai terasa tidak nyaman. Empat arah yang bisa dicoba:') +
        table(['Arah', 'Untuk nomor telepon', 'Yang ditemukan'],
          ['Tempat lain', c('+65 8123 4567') + ' dari Singapura', 'Tetap memakai +65, tidak boleh diubah'],
          ['Bentuk lain', c('62812…') + ' tanpa tanda tambah', 'Tidak dikenali, akun tidak ditemukan'],
          ['Kosong', 'Kolom dibiarkan kosong', 'Pesan galat jelas, aman'],
          ['Sangat banyak', 'Impor 2.000 peserta dari berkas', 'Impor tidak memakai aturan baru sama sekali']) +
        p('Dua dari empat menghasilkan temuan. Nomor tanpa tanda tambah sangat mungkin terjadi, karena orang menyalinnya dari tautan percakapan. Impor berkas lebih serius: panitia mengunggah peserta dengan format +62, dan mereka semua akan mengalami masalah yang sama dengan pelapor pertama, hanya dari arah sebaliknya.',
          'Kamu tidak harus menjalankan keempat arah setiap kali. Pilih satu yang paling jauh dan paling mungkin terjadi. Kalau ia menemukan sesuatu, coba satu lagi.') +
        p('Cara lain memilihnya: bayangkan pengguna yang paling membuatmu berkata “ah, dia pasti baik-baik saja”. Kalimat itu biasanya menandai tempat yang tidak punya bukti.') },
      { id: 'ubah', title: 'Apa yang dilakukan dengan temuannya', body:
        p('Temuan percobaan ketiga sering menunjukkan bahwa perbaikanmu diletakkan di tempat yang keliru. Mengganti awalan pada halaman masuk hanya menolong halaman masuk. Bentuk yang lebih kuat: semua nomor diubah ke satu bentuk baku sebelum disimpan dan sebelum dicari, lewat satu fungsi yang juga dipakai oleh impor. Nomor lama di basis data ikut diseragamkan, dan di sini perlu hati-hati karena dua akun bisa ternyata bernomor sama.',
          'Kalau waktunya tidak cukup, rilis perbaikan kecilnya, tetapi tulis apa yang ditemukan. Temuan yang tidak sempat dikerjakan tetap lebih baik daripada temuan yang disimpan di kepala.') },
      { id: 'tiket', title: 'Tulis ketiganya di tiket', body:
        quote('Dicoba:', '1. Laporan asli: +62 812-3456-7890, masuk. Benar.', '2. Tadinya sehat: 0812-3456-7891, masuk. Tetap benar.', '3. Paling berbeda: impor berkas dengan format +62. Salah, dibuatkan tiket sendiri. Nomor Singapura tetap utuh.') +
        p('Tiga baris itu butuh satu menit, dan menjawab hampir semua pertanyaan yang akan diajukan pemeriksa kodemu. Beberapa bulan lagi, ketika laporan serupa datang, baris ketiga akan menjadi hal pertama yang dicari.') +
        checks('Sebelum menekan tombol rilis',
          'Kasus pertama memakai data persis dari laporan.',
          'Kasus kedua milik kelompok pengguna terbanyak.',
          'Kasus ketiga membuatku sedikit tidak nyaman.',
          'Hasil ketiganya tertulis di tiket.',
          'Temuan yang ditunda punya tiket sendiri.') +
        p('Tulis juga percobaan yang hasilnya biasa saja. “Nomor Singapura tetap utuh” terlihat tidak menarik, padahal dari situ pembaca berikutnya tahu bahwa keadaan itu sudah pernah dilihat dan tidak perlu ditebak lagi.') },
      { id: 'batas', title: 'Kapan cukup dua', body:
        p('Untuk perubahan tampilan yang kecil, percobaan ketiga bisa berupa membuka halamannya sekali di layar HP. Untuk perubahan yang menyentuh pintu masuk, uang, atau penghapusan data, tiga percobaan malah batas bawah.',
          'Ada satu bahaya halus pada metode ini: kamu bisa terbiasa memilih kasus ketiga yang gampang. Kalau sudah lima kali berturut-turut percobaan ketiga lulus tanpa kejutan, minta rekan memilihkannya. Orang yang tidak menulis perbaikannya biasanya punya bakat besar untuk menemukan nomor telepon yang aneh.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w25-12-menarik-kembali-kata-beres',
    title: 'Ketika Kamu Harus Menarik Kembali Kata “Beres”',
    excerpt: 'Kamu sudah mengabarkan bahwa semuanya aman, lalu ternyata belum. Pertanyaan untuk menata ulang cara memberi kabar dan menariknya.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Wali murid sudah berhenti khawatir sejak kamu bilang pembayaran SPP ganda itu beres. Sekarang kamu tahu bahwa belum, dan harus memilih kata untuk memulai pesannya.',
    sections: [
      { id: 'ingat', title: 'Kembali ke satu pesan', body:
        p('Cari pesan lama yang berisi kata “sudah beres”, “sudah aman”, atau “sudah normal kembali”, lalu disusul oleh pesan lain yang meralatnya. Kalau kamu belum pernah meralat, cari yang seharusnya diralat. Hampir setiap orang punya setidaknya satu.',
          'Baca keduanya. Perhatikan jaraknya, siapa yang lebih dulu mengetahui bahwa belum beres, dan kalimat pembukamu. Orang sering memulai dengan alasan teknis, padahal penerimanya sedang mencari satu hal: apa akibatnya untukku?') +
        p('Kalau riwayat pesannya sudah hilang, tulis ulang dari ingatan. Kata-kata yang masih kamu ingat biasanya yang paling membekas, baik bagi penerima maupun bagimu.') },
      { id: 'tanya', title: 'Pertanyaan untuk pesan pertama', body:
        p('Mulai dari kabar yang terlalu cepat itu.') +
        ul(b('Apa yang sebenarnya kamu tahu saat menulisnya?') + ' Kalau jawabannya “satu wali murid sudah kucoba”, kata yang tepat mungkin “sudah beres untuk pembayaran Ibu”.',
          b('Siapa yang mendesak?') + ' Mungkin tidak ada. Sering kali kita yang ingin segera melepaskan beban, lalu menyebutnya melayani dengan cepat.',
          b('Apa yang dilakukan orang setelah membacanya?') + ' Wali murid mungkin langsung membayar lagi, atau bendahara menghapus catatan manualnya. Kabar yang keliru jadi mahal ketika orang bertindak karenanya.') +
        p('Kalau kamu menemukan bahwa desakan itu datang dari dirimu sendiri, itu kabar yang melegakan. Artinya kamu bisa mengubahnya tanpa meminta izin siapa pun.') +
        p('Coba juga pertanyaan balik: seandainya kamu menulis “sudah dicoba untuk transfer bank, dompet digital menyusul diperiksa besok”, apa yang akan berubah? Mungkin bendahara tetap menyimpan catatan manualnya semalam lagi, dan ralatmu cukup satu baris.') },
      { id: 'peta', title: 'Seberapa berat ralatnya', body:
        p('Tidak semua ralat butuh upacara. Dua hal menentukan caranya: seberapa besar akibatnya, dan apakah orang sudah bertindak berdasarkan kabar pertamamu.') +
        quad('Cara meralat kabar', 'Kotak yang disorot tidak boleh menunggu sampai penyebabnya ditemukan.',
          ['Belum ada yang bertindak', 'Sudah ada yang bertindak'], ['Akibat besar', 'Akibat kecil'],
          [['Tulis hari ini', 'Sebut apa yang belum aman'], ['Hubungi langsung', 'Telepon atau temui, lalu tulis'], ['Cukup di tiket', 'Buka lagi, beri alasan'], ['Pesan singkat', 'Ralat dan langkah membetulkannya']], 1) +
        p('Letakkan pesan yang kamu ingat tadi di salah satu kotak. Apakah caramu waktu itu sesuai dengan kotaknya? Banyak orang mendapati bahwa mereka memakai pesan singkat untuk kejadian yang pantas mendapat telepon.') +
        p('Kotak kiri atas paling sering diremehkan. Belum ada yang bertindak, jadi rasanya masih ada waktu. Padahal justru di sanalah sebuah ralat paling murah: satu pesan malam ini bisa mencegah sepuluh wali murid membayar dengan cara yang keliru besok pagi.') },
      { id: 'susun', title: 'Menyusun ralat yang tidak menambah cemas', body:
        p('Empat bagian, dalam urutan ini: akibat untuk penerima, apa yang ternyata belum benar, apa yang perlu ia lakukan, dan kapan kabar berikutnya.') +
        quote('“Bu, tagihan SPP yang sudah Ibu bayar aman dan tercatat satu kali. Kemarin saya bilang masalah pembayaran ganda sudah beres. Ternyata itu baru berlaku untuk transfer bank, sedangkan lewat dompet digital masih bisa terjadi. Sampai besok pukul 12, mohon gunakan transfer dulu. Saya kabari lagi siang itu, selesai ataupun belum.”') +
        p('Perhatikan kata “ternyata itu baru berlaku untuk”. Kamu mengakui kabar kemarin terlalu lebar tanpa menghukum diri di depan orang yang hanya ingin membayar sekolah anaknya. Permintaan maaf boleh ada, satu kali. Tiga kali permintaan maaf membuat penerima merasa harus menghiburmu.') +
        p('Hindari juga menukar kabar buruk dengan janji besar. “Dijamin tidak akan terjadi lagi” terdengar menenangkan, dan kalimat itu menyiapkan ralat berikutnya. Janji yang aman ditepati adalah jam kabar selanjutnya.') },
      { id: 'jawaban', title: 'Membaca kebiasaanmu', body:
        table(['Kalau kamu cenderung…', 'Coba geser ke…'],
          ['Menunggu solusi sebelum meralat', 'Meralat dulu dengan langkah sementara'],
          ['Menjelaskan penyebab teknis panjang', 'Satu kalimat akibat, penyebab hanya kalau ditanya'],
          ['Diam dan berharap tak ada yang sadar', 'Memberi tahu satu orang hari ini, supaya tidak menanggungnya sendirian'],
          ['Meralat dengan “ada kendala lagi”', 'Menyebut bagian mana dari kabar lama yang masih benar']) +
        p('Baris terakhir sering terlupa. Setelah satu ralat, orang cenderung meragukan semuanya. Menyebut bagian yang tetap aman mencegah mereka membuang hal yang masih bisa dipakai.') },
      { id: 'langkah', title: 'Satu latihan untuk kabar berikutnya', body:
        p('Pada perbaikan berikutnya, tulis dua versi pesannya: versi yang ingin kamu kirim, dan versi yang tidak perlu diralat bila besok muncul satu kasus lagi. Bandingkan. Biasanya perbedaannya hanya beberapa kata, misalnya “untuk transfer bank” atau “kami pantau sampai Jumat”.',
          'Kirim versi kedua. Lihat apakah penerimanya jadi lebih cemas, seperti yang mungkin kamu khawatirkan. Kalau tidak, kamu baru saja menemukan cara memberi kabar yang lebih tenang untuk kedua belah pihak.') },
    ],
  },
];
