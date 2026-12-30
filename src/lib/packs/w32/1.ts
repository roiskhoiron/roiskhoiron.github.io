import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, iceberg, anatomy, receipt, fig, row, node, arr } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w32-01-satu-label-tiga-hari',
    title: 'Satu Label, Tiga Hari Kerja',
    excerpt: 'Mengganti dua kata di layar seharusnya sebentar. Ketika ternyata makan tiga hari, waktu itu sedang menceritakan sesuatu tentang susunan aplikasimu.',
    tags: ['Utang teknis', 'Estimasi'],
    lead: 'Senin pagi ada permintaan satu kalimat: tulisan “Kode Booking” diganti “Kode Pesanan”. Rabu sore baru selesai, dan orang yang meminta bertanya dengan tulus, “Kok bisa tiga hari?”',
    sections: [
      { id: 'urutan', title: 'Bagaimana sepuluh menit menjadi tiga hari', body:
        p('Andaikan kamu merawat aplikasi milik agen perjalanan. Tulisan di layar pesanan kamu ganti, dan memang hanya butuh sepuluh menit. Lalu kamu ingat email konfirmasi memuat tulisan yang sama. E-tiket PDF juga. Keduanya menyimpan tulisan itu sendiri-sendiri, diketik langsung di berkas masing-masing.',
          'Sampai di situ masih wajar. Yang tidak terduga datang keesokan harinya, ketika laporan harian bagian keuangan kosong.') +
        story('Tiga hari untuk dua kata', 'Jamnya contoh. Perhatikan bahwa tulisan yang diminta sudah selesai diganti di hari pertama.',
          { at: 'Senin 09.00', title: 'Layar pesanan', text: 'Dua kata diganti, tampilannya benar.', mood: 'up' },
          { at: 'Senin sore', title: 'Email dan e-tiket', text: 'Tulisan yang sama ditemukan di dua berkas lain, lalu di berkas ekspor.' },
          { at: 'Selasa pagi', title: 'Laporan kosong', text: 'Skrip keuangan mencari kolom bernama persis “Kode Booking”. Kolom itu sudah tidak ada.', mood: 'down', tag: 'kejutan' },
          { at: 'Rabu sore', title: 'Benar-benar selesai', text: 'Nama kolom dikembalikan, skrip diperbaiki, semua jalur dicoba lagi.' }) },
      { id: 'pecah', title: 'Ke mana waktunya pergi', body:
        p('Kalau tiga hari itu dibongkar, kamu akan menemukan empat jenis pekerjaan, dan hanya satu yang diminta.') +
        receipt('Struk ganti label', 'Rincian contoh untuk kasus ini.', 'sekitar tiga hari',
          ['Mengganti tulisan yang diminta', '10 menit'],
          ['Mencari kembarannya di berkas lain', 'setengah hari'],
          ['Memulihkan laporan yang kosong', 'satu hari'],
          ['Memeriksa ulang semua jalur', 'satu hari lebih']) +
        p('Baris pertama adalah nilai yang diterima peminta. Tiga baris sisanya adalah ongkos yang dipungut oleh susunan aplikasi. Ongkos itu akan dipungut lagi pada permintaan berikutnya, dan pada permintaan sesudahnya, selama susunannya tetap sama.') },
      { id: 'akar', title: 'Dua hal yang tertukar', body:
        p('Ada dua penyebab yang bekerja bersamaan di sini. Yang pertama, satu fakta punya banyak rumah. Sebutan untuk nomor pesanan ditulis ulang di setiap tempat yang membutuhkannya, sehingga mengubahnya sekali tidak pernah cukup.',
          'Yang kedua lebih halus. Judul kolom di berkas ekspor memikul dua tugas: dibaca orang sebagai keterangan, dan dibaca skrip sebagai penunjuk kolom. Saat kamu memperbaiki tugas pertama, tugas kedua ikut berubah tanpa pamit.',
          'Kedua penyebab itu tidak terlihat dari layar. Orang yang meminta tidak mungkin tahu. Kamu pun baru tahu setelah menabraknya, dan itulah informasi paling berharga dari tiga hari tadi.') },
      { id: 'jawab', title: 'Menjawab “kok bisa tiga hari?”', body:
        p('Pertanyaan itu mudah terdengar seperti tuduhan, apalagi kalau kamu lelah. Coba perlakukan sebagai kesempatan. Orang yang bertanya sedang memperhatikan masalah yang selama ini hanya kamu rasakan.',
          'Jawaban seperti “kodenya memang rumit” menutup pembicaraan. Jawaban yang menyebut tempat dan akibat membuka jalan:') +
        quote('“Tulisannya tersimpan di empat tempat terpisah. Salah satunya juga dibaca skrip laporan keuangan, dan itu yang rusak hari Selasa. Selama susunannya begini, permintaan serupa akan makan waktu serupa. Aku mau hitung dulu seberapa sering ini terjadi.”') +
        p('Kalimat terakhirnya penting. Satu kejadian belum cukup untuk meminta waktu merapikan. Ia cukup untuk mulai mencatat.') },
      { id: 'baca', title: 'Perlakukan sebagai petunjuk', body:
        p('Jarak antara “kelihatannya” dan “kenyataannya” akan selalu ada. Yang patut diperhatikan adalah bentuk jarak itu. Kalau penyebabnya kebetulan, misalnya server uji sedang mati, bereskan lalu lanjutkan. Kalau penyebabnya melekat pada kode, ia akan datang lagi dengan wajah berbeda.') +
        table(['Yang membuat lama', 'Akan terulang?', 'Tindakanmu'],
          ['Server uji mati seharian', 'Kebetulan', 'Perbaiki servernya, selesai'],
          ['Peminta berubah pikiran', 'Mungkin', 'Perjelas permintaan di awal'],
          ['Tulisan yang sama di empat berkas', 'Pasti', 'Catat berkasnya, bandingkan dengan tiket lain'],
          ['Skrip luar bergantung pada judul kolom', 'Pasti', 'Pisahkan nama untuk mesin dari tulisan untuk orang']) },
      { id: 'kecil', title: 'Kenapa justru permintaan kecil yang membuka aibnya', body:
        p('Fitur besar jarang memperlihatkan masalah ini. Ketika kamu membangun halaman pembayaran baru selama tiga pekan, setengah hari untuk mencari kembaran tulisan akan tenggelam di antara pekerjaan lain. Tidak ada yang menanyakannya, dan kamu sendiri mungkin tidak mengingatnya.',
          'Permintaan kecil tidak punya tempat bersembunyi. Pekerjaan intinya sepuluh menit, jadi semua yang lebih dari itu langsung kelihatan sebagai selisih. Ia bekerja seperti air yang dituang ke lantai: genangannya menunjukkan bagian mana yang miring.',
          'Karena itu, jangan buang tiket kecil dari ingatanmu setelah selesai. Kalau kamu ingin tahu bagian aplikasi mana yang paling mahal untuk diubah, tiket yang judulnya cuma lima kata akan menjawab lebih jujur daripada proyek yang judulnya setengah halaman. Selisih antara ukuran permintaan dan ukuran pekerjaan adalah angka yang layak kamu simpan.') },
      { id: 'tutup', title: 'Yang belum perlu dilakukan', body:
        p('Setelah tiga hari yang menyebalkan, ada dorongan untuk langsung merombak semuanya. Tahan dulu. Satu tiket yang macet tidak menunjukkan apakah tempat itu sering dilewati, atau hanya sekali ini.',
          'Yang masuk akal hari ini lebih kecil: tulis empat berkas yang terpaksa kamu buka, simpan bersama tiketnya, lalu lanjut bekerja. Saat tiket kecil berikutnya terasa ganjil, buka catatan itu. Kalau nama berkasnya sama, tiga harimu tidak terbuang. Ia sudah menjadi data pertama.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w32-02-laporan-kosong-selasa-pagi',
    title: 'Selasa Pagi, Laporan Keuangan Mendadak Kosong',
    excerpt: 'Kemarin kamu hanya mengganti satu label. Pagi ini bagian lain menelepon karena laporannya kosong. Ini yang perlu dilakukan sebelum mencari penyebabnya.',
    tags: ['Utang teknis', 'Penanganan masalah'],
    lead: 'Teleponnya datang sebelum kopimu habis. Tidak ada pesan galat, tidak ada server yang mati. Hanya sebuah tabel kosong di layar orang lain, dan perubahanmu kemarin sore.',
    sections: [
      { id: 'telepon', title: 'Telepon yang terasa tidak nyambung', body:
        p('Kamu kemarin menyentuh tulisan. Mereka mengeluhkan angka. Reaksi pertamamu mungkin mengira dua hal itu tidak berhubungan, dan reaksi itu manusiawi.') +
        chat('Percakapan pukul 08.12', 'Kata “cuma” muncul di pihakmu, dan justru itu petunjuknya.',
          { who: 'Keuangan', text: 'Laporan harian kosong. Kemarin masih normal. Ada yang diubah?' },
          { who: 'Kamu', text: 'Nggak ada sih, kemarin aku cuma ganti tulisan di pesanan.', me: true },
          { who: 'Keuangan', text: 'Oh. Tulisan yang mana?' }) +
        p('Pertanyaan terakhir itu bagus sekali. Jawab dengan lengkap, termasuk tempat-tempat yang menurutmu tidak penting. “Di layar, email, PDF, dan judul kolom ekspor” akan membuat orang yang tahu skripnya langsung bereaksi.') },
      { id: 'terjadi', title: 'Yang sebenarnya terjadi', body:
        p('Berkas ekspor pesanan dibaca oleh skrip kecil yang mencari kolom berdasarkan judul. Begitu judul berubah, ia tidak menemukan apa pun. Banyak skrip menanggapi keadaan ini dengan diam: kolom tidak ada, nilai kosong, laporan kosong, proses dinyatakan berhasil.',
          'Itulah sebabnya kamu tidak menerima peringatan. Dari sudut pandang aplikasi, ekspornya sukses. Dari sudut pandang skrip, ia sudah selesai bekerja. Kesalahannya tinggal di antara keduanya, dan hanya manusia yang melihatnya.') },
      { id: 'tanda', title: 'Tanda yang sudah ada sejak kemarin', body:
        p('Kalau kamu mengingat kembali hari Senin, biasanya ada momen kecil yang terlewati:') +
        ul('Kamu menemukan tulisan yang sama di berkas ketiga dan berpikir, “oh, di sini juga ada”.',
          'Salah satu berkasnya menghasilkan CSV atau Excel, sesuatu yang keluar dari aplikasi.',
          'Kamu tidak tahu siapa yang mengunduh berkas itu, dan tidak menanyakannya.',
          'Kamu memeriksa hasilnya dengan melihat layar, karena layar adalah tempat permintaannya berasal.') +
        p('Tanda kedua paling kuat. Begitu data keluar dari aplikasi, kamu kehilangan pandangan atas pemakainya.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Utamakan orang yang laporannya kosong. Mencari penyebab yang rapi bisa menunggu.') +
        story('Pulihkan dulu', 'Pembagian menitnya contoh. Urutannya yang perlu dijaga.',
          { at: 'Menit 0–2', title: 'Tanyakan tenggatnya', text: 'Kapan laporan ini dipakai? Jam sembilan dan jam empat sore butuh tindakan berbeda.' },
          { at: 'Menit 2–5', title: 'Bandingkan dua berkas', text: 'Ambil ekspor kemarin dan hari ini, lihat baris judulnya berdampingan.' },
          { at: 'Menit 5–8', title: 'Kembalikan judul lama', text: 'Hanya di berkas ekspor. Layar dan email boleh tetap memakai tulisan baru.', tag: 'pemulihan', mood: 'up' },
          { at: 'Menit 8–10', title: 'Beri kabar', text: 'Sebut yang terjadi, kapan pulih, dan apakah laporan pagi perlu dijalankan ulang.', mood: 'up' }) +
        p('Mengembalikan judul kolom terasa seperti mundur. Padahal kamu hanya mengembalikan bagian yang dibaca mesin, sehingga kamu punya waktu untuk memikirkan perbaikan yang layak.') },
      { id: 'kabar', title: 'Kabar yang menenangkan', body:
        p('Pesan yang baik di saat seperti ini pendek dan tidak membela diri:') +
        quote('“Penyebabnya perubahanku kemarin. Judul kolom di berkas ekspor ikut berganti, jadi skrip laporan tidak mengenalinya. Judulnya sudah kukembalikan. Tolong jalankan ulang laporan hari ini, lalu kabari kalau totalnya masih ganjil. Siang ini kucari apakah ada skrip lain yang membaca berkas yang sama.”') +
        p('Kalimat terakhir mencegah telepon kedua. Kalau satu skrip bergantung pada judul itu, mungkin ada yang lain, misalnya lembar kerja milik cabang atau impor bulanan yang baru akan rusak akhir bulan.') },
      { id: 'jangan', title: 'Yang sebaiknya ditahan', body:
        p('Ada tiga dorongan yang wajar di menit-menit itu, dan ketiganya memperpanjang masalah. Yang pertama adalah langsung mengubah skrip keuangan supaya mengenali judul baru. Skrip itu mungkin milik orang lain, dijalankan dari komputer yang tidak kamu kenal, dan punya salinan di tempat lain. Mengembalikan judul menyembuhkan semua pembaca sekaligus, termasuk yang belum kamu tahu.',
          'Yang kedua adalah membatalkan seluruh perubahan kemarin. Kalau layar dan email sudah dilihat pelanggan, tulisan yang bolak-balik malah membingungkan. Kembalikan bagian yang rusak saja, asalkan perubahanmu memang bisa dipisah. Kalau tidak bisa dipisah dalam beberapa menit, batalkan semuanya dan rapikan siang nanti.',
          'Yang ketiga adalah menjelaskan panjang lebar bahwa skrip mereka rapuh. Kamu mungkin benar. Simpan untuk obrolan sore, setelah laporannya terisi lagi.') },
      { id: 'sesudah', title: 'Sebelum menutup hari', body:
        p('Ada dua hal kecil yang layak dikerjakan selagi ingatannya segar. Pertama, tulis daftar pembaca berkas ekspor itu di tempat yang akan dilihat orang berikutnya, misalnya sebagai komentar di atas kode yang menyusunnya. Kedua, minta skripnya berteriak kalau kolom yang dicari tidak ada. Gagal dengan pesan jelas jauh lebih ramah daripada laporan kosong yang terlihat sukses.',
          'Perbaikan besarnya, yaitu memberi kolom nama tetap yang terpisah dari tulisan layar, boleh dijadwalkan. Sampaikan saja bahwa itu ada di daftar.',
          'Satu catatan: kalau laporannya dipakai untuk keputusan yang sedang berjalan, misalnya pembayaran ke maskapai pagi itu juga, minta mereka menahan keputusan sampai laporan dijalankan ulang. Angka nol yang salah lebih berbahaya daripada angka yang terlambat.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w32-03-tulisan-yang-dibaca-mesin',
    title: 'Judul Kolom Itu Tulisan atau Alamat?',
    excerpt: 'Bagi orang, judul kolom adalah keterangan. Bagi skrip, ia adalah alamat. Memisahkan keduanya membuat tulisan bebas berubah tanpa merusak laporan siapa pun.',
    tags: ['Desain data', 'Integrasi'],
    lead: 'Papan nama toko boleh dicat ulang kapan saja. Nomor rumahnya jangan, karena kurir memakainya. Di dalam aplikasi, dua hal itu sering ditulis dengan huruf yang sama.',
    sections: [
      { id: 'dua', title: 'Satu tulisan, dua pembaca', body:
        p('Lihat berkas CSV hasil unduhan sebuah laboratorium klinik. Baris paling atasnya berisi judul: Nama Pasien, Tanggal Periksa, Hasil. Petugas membacanya dan mengerti. Program di rumah sakit rujukan juga membacanya, dengan cara yang sangat berbeda: ia mencocokkan huruf demi huruf untuk tahu kolom mana yang harus diambil.',
          'Kalau “Hasil” diganti menjadi “Hasil Lab”, petugas tidak terganggu sama sekali. Mungkin malah senang. Program rujukan kehilangan kolomnya.',
          'Sejak ada mesin yang bergantung padanya, sebuah tulisan berubah menjadi ' + b('kontrak') + ': kesepakatan yang tidak boleh diubah sepihak, walaupun tidak pernah ada yang menandatanganinya.') },
      { id: 'pisah', title: 'Prinsipnya: beri dua nama', body:
        p('Jalan keluarnya sederhana. Pisahkan nama untuk mesin dari tulisan untuk manusia, lalu perlakukan keduanya dengan aturan berbeda.') +
        vs('Dua nama, dua aturan', 'Tulisan untuk manusia', 'Nama untuk mesin',
          ['“Kode Pesanan”', c('booking_code')],
          ['Boleh berubah kapan saja', 'Tetap, berubah lewat pemberitahuan'],
          ['Mengikuti bahasa dan selera', 'Huruf kecil, tanpa spasi, satu bahasa'],
          ['Dinilai dari jelas tidaknya', 'Dinilai dari stabil tidaknya']) +
        p('Perhatikan bahwa ' + c('booking_code') + ' tidak ikut berganti ketika layar memakai kata “pesanan”. Itu memang disengaja. Nama mesin tidak perlu enak dibaca pelanggan. Tugasnya hanya menunjuk benda yang sama hari ini dan tahun depan.') },
      { id: 'kenapa', title: 'Mengapa ini bertahan lama', body:
        p('Tulisan dan nama mesin punya alasan berubah yang berbeda. Tulisan berubah karena pelanggan bingung, karena bagian pemasaran punya istilah baru, atau karena aplikasi diterjemahkan. Nama mesin hanya punya satu alasan yang sah: arti datanya sendiri berubah.',
          'Kalau dua hal dengan alasan berubah yang berbeda disimpan sebagai satu nilai, yang lebih sering berubah akan terus mengganggu yang lebih jarang. Dengan memisahkannya, kamu membebaskan orang untuk memperbaiki kata-kata tanpa minta izin ke bagian teknis setiap kali.') +
        fig('Tulisan berhenti di layar', 'Perubahan kata tidak lagi sampai ke skrip.',
          row(node('Data', c('booking_code')), arr('ditampilkan'), node('Layar', '“Kode Pesanan”')),
          row(node('Data', c('booking_code')), arr('diekspor'), node('Skrip laporan', 'Membaca nama tetap', true))) },
      { id: 'tempat', title: 'Tempat lain yang diam-diam jadi kontrak', body:
        p('Begitu matamu terbiasa, contoh lain bermunculan:') +
        ul(b('Status pesanan.') + ' Aplikasi menyimpan “Lunas” di database dan memeriksanya dengan perbandingan teks. Menggantinya jadi “Sudah Dibayar” membuat pesanan lama tidak dikenali.',
          b('Nama berkas.') + ' Program impor bank menunggu berkas yang diawali “MUTASI_”. Menambahkan nama cabang di depan membuatnya tidak pernah diproses.',
          b('Subjek email.') + ' Seseorang memasang penyaring kotak masuk berdasarkan kata tertentu di subjek.',
          b('Alamat halaman.') + ' Poster di ruang tunggu memuat kode QR ke alamat lama.') +
        p('Dua contoh terakhir menunjukkan bahwa pembacanya tidak selalu program buatan timmu. Itulah yang membuat kontrak semacam ini sulit ditemukan.') },
      { id: 'ubah', title: 'Kalau nama mesin memang harus berubah', body:
        p('Kadang namanya telanjur menyesatkan. Kamu boleh mengubahnya, asalkan ada masa ketika keduanya hidup bersama:') +
        ol('Tambahkan kolom baru di samping kolom lama, dengan isi yang sama. Letakkan di ujung kanan, karena sebagian skrip membaca berdasarkan urutan kolom.',
          'Beri tahu semua pemakai, lengkap dengan tanggal kolom lama dihapus.',
          'Setelah semua pindah, hapus kolom lama dan amati beberapa hari.') +
        p('Kalau kamu tidak tahu siapa pemakainya, itu temuan tersendiri. Mulailah dari catatan unduhan, jadwal kerja otomatis di server, dan pertanyaan sederhana ke bagian keuangan.') },
      { id: 'jaga', title: 'Cara menjaganya tetap terpisah', body:
        p('Pemisahan yang hanya diingat satu orang akan hilang begitu orang itu cuti. Ada tiga penjaga murah yang bisa dipasang:') +
        ul(b('Satu daftar nama.') + ' Kumpulkan nama kolom ekspor di satu tempat dalam kode, dengan komentar singkat tentang siapa yang membacanya.',
          b('Satu tes kecil.') + ' Tes ini membandingkan baris judul ekspor dengan daftar yang disepakati. Begitu ada yang berubah, tes gagal sebelum laporan siapa pun kosong.',
          b('Pembaca yang cerewet.') + ' Program yang menerima berkas sebaiknya berhenti dengan pesan jelas ketika kolom wajib tidak ada, dan tidak meneruskan dengan nilai kosong.') +
        p('Tes di baris kedua sengaja dibuat mengganggu. Orang yang mengubah judul dengan alasan bagus akan terpaksa berhenti sebentar dan membaca komentarnya. Berhenti setengah menit itulah yang dulu tidak ada.') },
      { id: 'batas', title: 'Kapan pemisahan ini berlebihan', body:
        p('Tidak semua tabel perlu diperlakukan seresmi ini. Berkas yang diunduh sekali untuk bahan rapat, lalu dibuang, cukup memakai judul yang nyaman dibaca. Memberinya nama seperti ' + c('patient_visit_date') + ' malah menyusahkan orang yang membukanya di Excel.',
          'Kalau satu berkas benar-benar dibaca keduanya, pertimbangkan dua unduhan: satu untuk orang dengan judul ramah, satu untuk sistem dengan nama tetap. Isinya berasal dari sumber yang sama, hanya kepalanya yang berbeda.',
          'Pertanyaan pembedanya pendek saja: apakah ada sesuatu yang berhenti bekerja kalau huruf ini berubah? Selama jawabannya tidak, tulisan itu bebas.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w32-04-cuma-ganti-kata',
    title: 'Mitos: Ganti Tulisan Tidak Butuh Perkiraan Waktu',
    excerpt: 'Permintaan ganti kata memang ringan. Beratnya ditentukan jumlah tempat yang memuat kata itu dan siapa pembacanya, dan itu bisa dicari dalam dua menit.',
    tags: ['Estimasi', 'Komunikasi'],
    lead: '“Kan cuma tulisan.” Kalimat itu benar kalau tulisannya hanya ada satu. Masalahnya, dari luar tidak ada yang bisa melihat berapa jumlahnya, termasuk kamu.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa keyakinan ini wajar', body:
        p('Di dokumen kantor, mengganti kata adalah pekerjaan termudah di dunia. Tekan cari dan ganti, selesai. Tidak ada rumus yang rusak, tidak ada orang lain yang terdampak. Pengalaman itu dibawa semua orang saat membayangkan aplikasi, termasuk oleh programmer yang sedang terburu-buru.',
          'Keyakinan ini juga sering terbukti. Banyak perubahan kata memang selesai dalam beberapa menit. Kamu mengingat semua yang lancar, lalu menganggap yang macet sebagai nasib buruk. Padahal yang macet punya pola.') },
      { id: 'rumus', title: 'Yang sebenarnya menentukan', body:
        p('Ada dua angka yang menentukan ukuran pekerjaan semacam ini: ' + b('berapa tempat memuat tulisan itu') + ' dan ' + b('berapa pembaca yang bukan manusia') + '. Panjang kalimat permintaannya tidak berpengaruh.',
          'Ambil contoh aplikasi rental mobil yang ingin mengganti “Denda” menjadi “Biaya Keterlambatan”. Kata itu mungkin ada di sini:') +
        iceberg('“Tolong ganti kata Denda ya”', 'Peminta melihat satu layar. Kata yang sama hidup di banyak tempat.', 'Judul di halaman rincian sewa',
          'Kuitansi cetak, yang lebar kertasnya terbatas', 'Pesan WhatsApp otomatis, yang templatnya harus disetujui penyedia', 'Syarat dan ketentuan yang sudah disetujui pelanggan', 'Kolom laporan yang dibaca aplikasi akuntansi', 'Panduan untuk petugas loket') +
        p('Setiap baris punya sifat berbeda. Kuitansi bisa terpotong karena tulisan barunya lebih panjang. Templat pesan butuh persetujuan pihak luar yang waktunya di luar kendalimu. Syarat dan ketentuan mungkin menyangkut hukum, sehingga seharusnya tidak kamu ubah sendiri.') },
      { id: 'biaya', title: 'Harga dari janji yang meleset', body:
        p('Kalau kamu menjawab “siang ini beres” dan selesai hari Rabu, kerugiannya melebihi dua hari yang hilang. Peminta mungkin sudah memberi tahu cabang bahwa istilahnya berganti. Petugas loket menjelaskan istilah baru sementara kuitansinya masih memakai yang lama. Pelanggan bertanya apakah itu dua biaya yang berbeda.',
          'Di lain waktu, saat kamu memberi perkiraan yang sudah dihitung baik-baik, orang akan menambahkan sendiri faktor pengalinya. “Dia bilang sehari, berarti tiga hari.” Kepercayaan semacam itu mahal untuk dibangun kembali.') },
      { id: 'dua-menit', title: 'Dua menit yang mengubah jawabanmu', body:
        p('Keyakinan penggantinya: ' + b('ukuran perubahan kata harus dicari, karena tidak bisa ditebak') + '. Pencariannya sangat murah. Satu perintah atau satu kotak pencarian di editor sudah memberi gambaran kasar.') +
        table(['Hasil pencarian', 'Jawaban yang jujur'],
          ['Satu berkas, hanya tampilan', '“Siang ini beres.”'],
          ['Beberapa berkas, semua tampilan', '“Besok siang, aku perlu cek hasil cetaknya.”'],
          ['Ada email, PDF, atau ekspor', '“Kucek dulu siapa pembacanya, sore ini kuberi tanggal.”'],
          ['Ada teks hukum atau pihak luar', '“Bagian aplikasinya dua hari. Sisanya menunggu persetujuan.”']) +
        p('Keempat jawaban itu sama-sama ramah. Yang berubah hanya dasarnya.') },
      { id: 'benar', title: 'Kapan “cuma tulisan” memang cuma tulisan', body:
        p('Kalau semua teks aplikasi disimpan di satu tempat, misalnya berkas terjemahan dengan kunci yang tetap, mengganti kata memang kembali menjadi pekerjaan ringan. Kunci tidak berubah, isinya berubah, dan semua layar mengikuti. Tim yang sudah sampai ke sana boleh menjawab cepat dengan tenang.',
          'Teks yang hanya hidup di satu halaman juga aman, seperti kalimat sambutan atau judul promo pekan ini. Memeriksanya tetap berguna, tetapi hasilnya hampir pasti satu berkas.',
          'Ada satu jebakan terakhir: kata yang tampak seperti hiasan bisa mengubah arti. “Biaya Keterlambatan” terdengar lebih halus daripada “Denda”, dan sebagian pelanggan bisa menyangka itu boleh ditawar. Pertanyaan tentang makna sebaiknya diajukan sebelum pencarian dimulai, karena bisa saja seluruh pergantiannya dibatalkan.') },
      { id: 'dua-arah', title: 'Kalau kamu yang menerima bantahan', body:
        p('Kadang kamu sudah mencari, sudah menghitung, dan jawabannya tetap disambut dengan “masa sih, cuma tulisan?”. Jangan membalas dengan istilah teknis. Tunjukkan benda yang bisa dilihat: buka kuitansi, email, dan laporan berdampingan, lalu lingkari kata yang sama di ketiganya.',
          'Setelah itu tawarkan pilihan yang ukurannya berbeda. Pilihan pertama, ganti hanya di layar yang dilihat pelanggan, selesai hari ini, dengan risiko istilah di kuitansi masih yang lama selama beberapa hari. Pilihan kedua, ganti serentak, selesai lusa. Peminta sering punya alasan yang tidak kamu ketahui, misalnya ada pelatihan petugas besok pagi, dan dengan dua pilihan di meja ia bisa memutuskan sendiri mana yang lebih penting.',
          'Tulis pilihan yang diambil di tiketnya. Kalau pekan depan ada yang bertanya kenapa istilahnya belum seragam, jawabannya sudah tersedia.') },
      { id: 'pakai', title: 'Kalimat pengganti untuk hari ini', body:
        p('Lain kali jarimu sudah siap mengetik “bisa, siang ini”, tukar dengan: “Kucari dulu ada di berapa tempat, sepuluh menit lagi kukabari.” Orang jarang keberatan menunggu sepuluh menit. Mereka keberatan menunggu tiga hari yang tadinya disebut setengah hari.',
          'Lalu benar-benar kabari di menit kesepuluh, walaupun hasilnya hanya “ternyata satu tempat, kukerjakan sekarang”.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w32-05-cari-sebelum-menyebut-waktu',
    title: 'Cari Dulu, Baru Sebut Jam Selesainya',
    excerpt: 'Lima langkah memeriksa jangkauan sebuah tulisan dengan git grep, dicoba penuh pada aplikasi perpustakaan, sampai menjadi perkiraan yang bisa dipegang.',
    tags: ['Git', 'Estimasi'],
    lead: 'Perkiraan yang baik untuk urusan ganti kata lahir dari sebuah pencarian. Kamu perlu satu terminal, satu lembar catatan, dan sekitar sepuluh menit.',
    sections: [
      { id: 'siapkan', title: 'Permintaan yang kita pakai', body:
        p('Sebuah perpustakaan daerah meminta istilah “Kartu Anggota” diganti menjadi “ID Anggota” di aplikasinya, sebab kartu fisiknya sudah tidak dicetak. Pesannya satu baris dan diakhiri “hari ini bisa?”.',
          'Jangan jawab dulu. Buka folder proyek.') },
      { id: 'cari', title: 'Langkah 1 dan 2: cari dan hitung', body:
        p('Perintah ini mencari di semua berkas yang dilacak Git dan menampilkan nomor barisnya:') +
        pre('git grep -n -i "kartu anggota"') +
        p('Pilihan ' + c('-i') + ' mengabaikan besar kecil huruf, jadi “KARTU ANGGOTA” di kop surat ikut ketemu. Untuk melihat jumlah kemunculan per berkas, pakai ' + c('git grep -c -i "kartu anggota"') + '. Andaikan hasilnya enam berkas:') +
        pre('src/pages/profil.tsx:4\nsrc/pages/pinjam.tsx:1\nemail/pengingat.html:2\ncetak/bukti-pinjam.html:1\nekspor/anggota.ts:1\ntests/profil.test.ts:3') +
        p('Pencarian ini punya titik buta. Ia tidak menemukan kata yang dipotong menjadi dua bagian di kode, teks di dalam gambar, isi database, atau templat yang disimpan di layanan luar. Cari juga potongan yang lebih pendek, misalnya “kartu”, dan sempatkan bertanya apakah ada teks yang diatur lewat halaman admin.') },
      { id: 'tandai', title: 'Langkah 3 dan 4: tandai yang keluar', body:
        p('Sekarang pisahkan berkas yang hasilnya tinggal di dalam aplikasi dari yang pergi ke luar. Untuk yang pergi ke luar, tulis pembacanya.') +
        table(['Berkas', 'Keluar?', 'Pembaca', 'Catatan'],
          ['profil, pinjam', 'Tidak', 'Anggota', 'Ganti langsung'],
          ['email pengingat', 'Ya', 'Anggota', 'Kirim satu contoh ke diri sendiri'],
          ['bukti pinjam', 'Ya', 'Petugas', 'Cetak satu lembar, cek tata letak'],
          ['ekspor anggota', 'Ya', 'Belum tahu', 'Tanyakan sebelum menyentuh'],
          ['tes profil', 'Tidak', 'Mesin tes', 'Ikut diperbarui']) +
        p('Baris keempat yang menentukan. Kirim satu pertanyaan ke petugas administrasi: “Berkas ekspor anggota biasanya dibuka siapa, orang atau diunggah ke sistem lain?” Misalkan jawabannya: diunggah setiap bulan ke portal dinas, dan portal itu menolak berkas dengan judul kolom yang berbeda.',
          'Keputusanmu langsung jelas. Judul kolom ekspor tidak ikut diganti.') },
      { id: 'taksir', title: 'Langkah 5: ubah jadi perkiraan', body:
        p('Hitung per kelompok, jangan sekaligus. Contohnya:') +
        ul('Dua halaman dan tesnya: satu jam.',
          'Email dan bukti cetak, termasuk mencoba hasilnya: dua jam.',
          'Ekspor: tidak diubah, tetapi ditambah satu baris komentar tentang portal dinas.',
          'Pemeriksaan rekan dan rilis: besok pagi, mengikuti jadwal tim.') +
        p('Jawabannya sekarang punya isi:') +
        quote('“Bisa, tayang besok siang. Istilahnya berganti di halaman profil, peminjaman, email pengingat, dan bukti cetak. Berkas ekspor tetap memakai ‘Kartu Anggota’ karena portal dinas menolak judul lain. Kalau kapan-kapan portalnya berubah, kabari aku.”') +
        p('Bandingkan dengan “hari ini beres”. Kamu butuh waktu sehari lebih lama di atas kertas, dan terhindar dari berkas yang ditolak dinas di akhir bulan.') },
      { id: 'beberapa', title: 'Kalau proyeknya lebih dari satu', body:
        p('Banyak tim menyimpan situs, server, dan skrip di repositori terpisah. ' + c('git grep') + ' hanya bekerja di repositori tempat kamu berdiri, jadi ulangi di masing-masing. Kalau semuanya ada dalam satu folder induk, ini cukup:') +
        pre('for d in */; do\n  echo "== $d"\n  git -C "$d" grep -n -i "kartu anggota"\ndone') +
        p('Repositori yang paling mudah terlupa biasanya yang paling kecil: skrip laporan, pekerjaan terjadwal, dan alat bantu yang dibuat seseorang beberapa tahun lalu.') },
      { id: 'saring', title: 'Kalau hasilnya terlalu banyak', body:
        p('Pencarian kata umum seperti “status” bisa memunculkan ratusan baris. Jangan dibaca satu per satu. Persempit dengan dua cara. Pertama, sertakan tanda kutip atau huruf besar persis seperti yang tampil di layar, karena teks tampilan biasanya ditulis lengkap. Kedua, batasi foldernya, misalnya hanya templat email:') +
        pre('git grep -n "Kartu Anggota" -- email/ cetak/ ekspor/') +
        p('Mulailah dari folder yang hasilnya keluar dari aplikasi. Di sanalah kejutan yang mahal tinggal, jadi perhatianmu yang masih segar sebaiknya dipakai di situ. Folder tampilan bisa diperiksa belakangan, karena salahnya langsung kelihatan begitu halaman dibuka.',
          'Kalau setelah disaring hasilnya masih puluhan berkas, itu juga jawaban. Katakan apa adanya: istilah ini tersebar luas, dan kamu butuh setengah hari hanya untuk memetakan. Peminta mungkin memilih mengganti di halaman utama saja dulu.') },
      { id: 'daftar', title: 'Daftar yang bisa ditempel', body:
        checks('Sebelum menyebut jam',
          'Sudah mencari dengan mengabaikan besar kecil huruf',
          'Sudah mencari potongan katanya, untuk teks yang terpotong',
          'Sudah mencari di repositori lain yang terkait',
          'Setiap berkas yang keluar dari aplikasi punya nama pembaca',
          'Sudah bertanya tentang teks yang disimpan di luar kode',
          'Jawabanku menyebut tempat mana saja yang berubah') +
        p('Kalau hasil langkah pertama hanya satu berkas tampilan, berhenti di sana dan kerjakan. Langkah lainnya disediakan untuk hasil yang mengejutkan. Simpan juga daftar berkasnya di tiket. Untuk permintaan yang satu ini gunanya kecil, tetapi setelah beberapa tiket kamu punya bahan untuk melihat pola.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w32-06-permintaan-terkecil-terlama',
    title: 'Permintaan Terkecil yang Pernah Memakan Pekanmu',
    excerpt: 'Ganti warna tombol, geser satu kolom, ubah satu kata. Pilih satu yang berakhir berhari-hari, lalu gali apa yang bersembunyi di belakangnya.',
    tags: ['Refleksi', 'Utang teknis'],
    lead: 'Coba ingat tiket yang judulnya paling pendek dan ceritanya paling panjang. Kalau kamu tersenyum kecut sekarang, berarti kamu sudah menemukannya.',
    sections: [
      { id: 'pilih', title: 'Tulis dua kalimat', body:
        p('Sediakan sepuluh menit dan tempat menulis. Kalimat pertama: apa yang diminta, sedekat mungkin dengan kata aslinya. Kalimat kedua: apa yang akhirnya kamu kerjakan. Jangan jelaskan dulu, cukup dua kalimat itu.',
          'Contoh dari aplikasi pesan antar makanan: “Tombol Pesan minta diganti hijau.” Lalu: “Aku membongkar pengaturan warna yang dipakai bersama tanda status pesanan, karena hijau sudah berarti ‘sudah diantar’.”',
          'Jarak antara dua kalimat itulah yang akan kita telusuri.') },
      { id: 'sembunyi', title: 'Apa yang bersembunyi di belakangnya?', body:
        p('Penyebabnya bisa apa saja, tetapi biasanya jatuh ke salah satu dari empat kelompok. Cari yang paling cocok dengan ceritamu.') +
        table(['Yang bersembunyi', 'Biasanya terdengar seperti', 'Sifatnya'],
          ['Salinan', '“Ternyata di sini juga ada”', 'Berulang di tiket berikutnya'],
          ['Pembaca tak dikenal', '“Lho, itu dipakai laporan?”', 'Berulang, dan merusak diam-diam'],
          ['Arti ganda', '“Hijau kan sudah berarti lain”', 'Butuh keputusan, bukan sekadar kode'],
          ['Proses', '“Nunggu persetujuan tiga orang”', 'Kode rapi pun tidak menolong']) +
        p('Kalau ceritamu masuk baris terakhir, itu temuan yang jujur. Waktu yang habis untuk menunggu tidak akan berkurang dengan merapikan kode, sekeras apa pun kamu mencobanya.') },
      { id: 'kapan', title: 'Kapan kamu pertama kali curiga?', body:
        p('Ingat kembali jalannya hari itu. Mungkin ada berkas ketiga yang membuatmu bergumam. Mungkin ada rekan yang berkata, “hati-hati kalau sentuh itu.” Tulis momennya, lalu tulis apa yang kamu lakukan sesudahnya.',
          'Sebagian besar dari kita terus maju, karena rasanya tinggal sedikit lagi. Tidak ada yang salah dengan itu. Hanya saja, momen curiga pertama adalah saat termurah untuk memberi kabar. “Ternyata ada di tiga tempat, kemungkinan besok baru selesai” di hari Senin terdengar biasa. Kalimat yang sama di hari Rabu terdengar seperti alasan.') },
      { id: 'jelaskan', title: 'Bagaimana kamu menjelaskannya waktu itu?', body:
        p('Tulis ulang penjelasan yang kamu berikan kepada peminta, seingatmu. Lalu baca dengan telinga orang yang tidak pernah melihat kode.') +
        anatomy('Tiga kalimat yang bisa dipakai lain kali', 'Setiap bagian menjawab satu pertanyaan yang ada di kepala peminta.',
          ['Warna itu dipakai juga untuk tanda “sudah diantar”.', 'Menyebut sebab dalam benda yang bisa ia lihat sendiri.'],
          ['Kalau kuganti begitu saja, pembeli mengira pesanannya sudah sampai.', 'Menyebut akibat bagi pemakai, sehingga kehati-hatianmu masuk akal.'],
          ['Tanda status kupisahkan dulu, lalu tombolnya kuganti, selesai Kamis.', 'Menyebut langkah dan waktu, sehingga ia bisa merencanakan.']) +
        p('Kalau penjelasanmu dulu berisi istilah seperti “komponennya terikat” atau “kodenya warisan”, tidak apa-apa. Coba terjemahkan sekarang, selagi tidak ada tekanan.') },
      { id: 'ulang', title: 'Apakah akan terulang?', body:
        p('Ini pertanyaan yang paling berguna. Bayangkan ada permintaan serupa besok pagi, di bagian aplikasi yang sama. Berapa lama kali ini?',
          'Kalau jawabanmu “lebih cepat, karena sudah kubereskan”, hebat. Catat apa yang kamu bereskan, sebab itu bukti bahwa merapikan sedikit ada hasilnya. Kalau jawabanmu “sama lamanya”, berarti pekerjaan tambahannya masih menunggu di sana. Kamu sudah membayarnya sekali dan akan membayarnya lagi.',
          'Kalau kamu sudah pernah membayarnya berkali-kali, tulis berapa kali seingatmu. Tidak perlu tepat.') },
      { id: 'untung', title: 'Apa yang kamu dapat dari pekan itu?', body:
        p('Pertanyaan ini jarang diajukan karena pekannya terasa hilang. Padahal hampir selalu ada yang tertinggal. Mungkin kamu sekarang orang yang paling paham bagian warna di aplikasi itu. Mungkin kamu berkenalan dengan orang laporan yang selama ini hanya nama di grup. Mungkin kamu belajar bahwa satu kalimat di awal lebih berharga daripada permintaan maaf di akhir.',
          'Tulis satu saja. Lalu tanyakan apakah pengetahuan itu masih tersimpan hanya di kepalamu. Kalau rekanmu mendapat tiket serupa besok, apakah ia harus mengulang pekan yang sama dari nol?',
          'Kalau jawabannya ya, dua baris di dekat kodenya sudah cukup menolong: apa yang terikat, dan kenapa. Tidak ada yang akan berterima kasih, karena tidak ada yang tahu apa yang berhasil dihindari. Itu tidak mengurangi nilainya.') },
      { id: 'bawa', title: 'Satu hal untuk dibawa', body:
        p('Pilih satu saja yang paling cocok:') +
        ul('Penyebabnya salinan: tulis nama berkas-berkasnya di satu catatan bersama.',
          'Penyebabnya pembaca tak dikenal: cari satu pembaca lagi yang belum kamu ketahui, mulai dari berkas ekspor.',
          'Penyebabnya arti ganda: bicarakan artinya dengan peminta sebelum mengubah tampilan.',
          'Penyebabnya proses: hitung berapa lama tiketmu menunggu, terpisah dari waktu mengerjakan.') +
        p('Lalu tanyakan cerita yang sama kepada satu rekan. Kalau berkas yang ia sebut sama dengan milikmu, kalian baru saja menemukan sesuatu yang lebih besar daripada satu tiket sial.') },
    ],
  },
];
