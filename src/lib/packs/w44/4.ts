import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, receipt, screens, dots, cycle, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w44-19-dua-puluh-komentar-di-selembar-kertas',
    title: 'Dua Puluh Komentar yang Muat di Selembar Kertas',
    excerpt: 'Empat kolom, satu pulpen, dan satu aturan: belum boleh memperbaiki apa pun. Cara memilah mengubah tumpukan review menjadi pekerjaan yang bisa dimulai.',
    tags: ['Code review', 'Cara kerja'],
    lead: 'Pulpenmu menulis angka 1 sampai 20 di tepi kertas. Belum ada satu baris kode pun yang berubah, dan anehnya, inilah bagian yang membuat reviewnya mulai terasa bisa diselesaikan.',
    sections: [
      { id: 'kertas', title: 'Satu tugas yang sangat sempit', body:
        p('Kemarin kamu mencoba mengerjakan review halaman donasi itu dari atas, dan yang penting malah tertinggal. Hari ini kamu menutup editor. Di kertas ada empat kolom: harus diperbaiki, pertanyaan, kerapian, dan lain-lain.',
          'Aturannya ketat. Untuk setiap komentar, kamu hanya boleh melakukan satu hal, yaitu memilih kolom. Membalas belum boleh. Memperbaiki satu spasi pun belum boleh, walaupun hanya butuh tiga detik.',
          'Larangan itu yang membuat caranya bekerja. Membaca, menilai, menjawab, dan mengubah kode adalah empat pekerjaan berbeda. Kalau dilakukan bersamaan, kepalamu berpindah-pindah dua puluh kali. Kalau dipisah, setiap putaran jadi ringan karena pertanyaannya selalu sama: ini masuk mana?') },
      { id: 'hasil', title: 'Lima belas menit kemudian', body:
        p('Kertasnya penuh, dan bentuk reviewnya terlihat untuk pertama kali.') +
        table(['Kolom', 'Jumlah', 'Isinya'],
          ['Harus', '6', 'Cara menyimpan uang, kegagalan yang tidak diceritakan, nominal nol'],
          ['Tanya', '4', 'Pemeriksa ingin tahu alasan pilihanmu'],
          ['Rapi', '9', 'Spasi, nama, urutan fungsi'],
          ['Lain-lain', '1', 'Komentar yang belum ada kolomnya']) +
        p('Hampir separuhnya soal kerapian. Itu kabar baik yang kemarin tidak bisa kamu lihat, karena sembilan kotak tentang spasi tampak sama seriusnya dengan enam kotak lain.') },
      { id: 'gabung', title: 'Enam yang menyusut menjadi tiga', body:
        p('Lalu kamu melihat kolom “Harus” lebih dekat. Tiga komentar membahas nominal yang disimpan sebagai ' + c('double') + ', muncul di tiga tempat. Dua membahas blok ' + c('catch') + ' yang kosong. Satu mengingatkan bahwa donasi nol rupiah masih bisa dikirim.') +
        fig('Dari jumlah ke isi', 'Tidak ada komentar yang dibuang. Mereka hanya dikumpulkan.',
          row(node('20 komentar', 'menakutkan'), arr('pilah'), node('6 harus', 'terlihat'), arr('gabung'), node('3 masalah', 'bisa dikerjakan', true))) +
        p('Tiga masalah adalah ukuran yang bisa dibawa ke rapat pagi. Kamu bisa menyebut namanya satu per satu, memperkirakan lamanya, dan memilih mana yang duluan. Coba lakukan hal yang sama dengan “dua puluh komentar”, dan yang keluar hanya helaan napas.') },
      { id: 'lepas', title: 'Nomor yang tersisa', body:
        p('Satu nomor belum punya kolom yang jelas. Kemarin kamu melewatinya begitu saja, dan sekarang kamu membacanya pelan: “Pilihan cepatnya enak dipakai. Jempol langsung sampai.”',
          'Itu pujian. Ia sudah ada di sana sejak siang kemarin, di antara komentar yang kamu yakini semuanya keluhan. Memilah memaksamu membaca setiap komentar sampai selesai, termasuk yang tidak meminta apa-apa.') },
      { id: 'urut', title: 'Setelah semua punya tempat', body:
        p('Barulah kamu menyusun urutan kerja:') +
        ol(b('Masalah yang harus diperbaiki.') + ' Mulai dari yang mengubah susunan kode paling banyak, karena perbaikan lain bisa ikut terbawa.',
          b('Pertanyaan.') + ' Beberapa jawabannya bisa mengubah cara kamu memperbaiki, jadi kirim lebih awal kalau kamu masih ragu.',
          b('Kerapian.') + ' Sekali jalan di akhir, supaya tidak merapikan baris yang ternyata akan dihapus.') +
        p('Kamu juga boleh mengabarkan peta ini kepada pemeriksa. “Aku lihat ada tiga masalah utama: cara simpan nominal, catch kosong, dan nominal nol. Ada yang terlewat?” Kalau peta milikmu keliru, lebih baik diketahui sekarang daripada setelah satu hari bekerja.') },
      { id: 'tenang', title: 'Kenapa kepalamu ikut tenang', body:
        p('Daftar yang belum dipilah memaksa ingatanmu bekerja lembur. Kamu menyimpan dua puluh hal sekaligus, dan karena tidak ada yang tahu mana yang gawat, semuanya terasa gawat. Begitu dipindahkan ke kertas, tugas mengingat itu selesai.',
          'Ada perubahan kedua yang lebih halus. Saat memilih kolom, kamu membaca sebagai orang yang menilai masalah. Kemarin kamu membaca sebagai orang yang sedang dinilai. Kalimatnya sama, dan kali ini “Kenapa di sini tidak ada pengecekan?” cukup dijawab dengan satu nomor di kolom kedua.',
          'Ongkosnya juga ada. Seperempat jam itu tidak menghasilkan satu perubahan pun, dan kalau rekanmu melirik, kamu tampak seperti sedang mencoret-coret. Selain itu, kertasnya akan membuatmu berhadapan dengan masalah yang selama ini berhasil kamu tunda. Kolom Harus tidak menyediakan tempat bernama nanti saja.') +
        p('Itu sebabnya sebagian orang lebih suka langsung merapikan spasi. Kesibukan kecil terasa lebih aman daripada melihat tiga masalah berdiri berjajar dengan namanya masing-masing.') },
      { id: 'batas', title: 'Kapan kertas ini tidak diperlukan', body:
        p('Untuk tiga atau empat komentar, langsung kerjakan. Membuat kolom untuk daftar sependek itu hanya menunda. Kertas mulai berguna ketika kamu sudah tidak bisa mengingat semuanya sekaligus.',
          'Kolomnya juga tidak suci. Kalau satu komentar terasa cocok di dua tempat, pilih yang lebih berat. Kalau kamu salah menaruh, geser. Yang kamu cari adalah gambaran yang cukup jelas untuk memulai, dan coretan di kertas boleh jelek.') +
        p('Kalau dalam lima belas menit pemilahannya belum selesai, mungkin ada komentar yang memang tidak kamu pahami. Tandai dengan tanda tanya lalu lanjutkan. Tanda tanya itu akan menjadi pertanyaan pertama yang kamu kirim.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w44-20-komentar-yang-tidak-punya-kolom',
    title: 'Satu Komentar yang Tidak Cocok di Kolom Mana Pun',
    excerpt: 'Semua masukan sudah dipilah, tinggal satu yang membuat pulpenmu berhenti. Kenali saat pujian terbaca seperti keluhan, dan apa yang bisa dilakukan dengannya.',
    tags: ['Code review', 'Cara membaca'],
    lead: 'Harus diperbaiki? Bukan. Pertanyaan? Tidak ada tanda tanya. Kerapian? Tidak juga. Pulpenmu menggantung di atas kertas, dan kamu membaca kalimat itu untuk ketiga kalinya.',
    sections: [
      { id: 'momen', title: 'Pulpen yang berhenti', body:
        p('Kamu sedang memilah masukan untuk aplikasi sewa kamera. Lima belas komentar sudah mendapat tempat. Satu yang tersisa berbunyi, “Foto kerusakannya diminta sebelum serah terima, jadi penyewa dan pemilik sama-sama tenang.”',
          'Kamu mencari masalahnya. Apakah maksudnya fotonya terlalu cepat diminta? Apakah ada kata “tapi” yang terpotong? Kamu bahkan membuka baris kodenya untuk mencari kesalahan yang sedang disindir. Tidak ada. Kalimat itu berhenti di sana.',
          'Pelan-pelan kamu sadar bahwa itu pujian, dan kamu sudah melewatinya dua kali tanpa mengenalinya.') },
      { id: 'terjadi', title: 'Kenapa kamu tidak melihatnya', body:
        p('Ketika kamu membuka review dengan dugaan “ini pasti keluhan”, setiap kalimat dibaca untuk mencari keluhannya. Kalimat yang tidak memilikinya terasa seperti teka-teki, atau dilewati karena tidak meminta tindakan.',
          'Alatnya ikut membantu salah paham itu. Komentar baik muncul dalam kotak yang sama, di sela permintaan yang sama, dan kadang menunggu tombol “selesai” yang sama. Tidak ada warna yang membedakannya.') +
        screens('Tiga komentar, satu tampilan', 'Bentuknya seragam. Hanya isinya yang bisa memberi tahu.',
          { name: 'Baris 40', state: 'ok', text: 'Nama fungsinya kepanjangan', button: 'Selesai' },
          { name: 'Baris 58', state: 'ok', text: 'Fotonya diminta di awal, semua tenang', button: 'Selesai' },
          { name: 'Baris 71', state: 'ok', text: 'Denda belum dihitung', button: 'Selesai' }) },
      { id: 'tanda', title: 'Tanda kamu sedang membaca dengan kacamata keluhan', body:
        ul('Kamu mencari “tapi” di kalimat yang tidak memilikinya.',
          'Kamu menandai sebuah komentar sebagai selesai tanpa bisa menyebut apa yang diselesaikan.',
          'Komentar yang tidak meminta apa-apa terasa mencurigakan.',
          'Saat ditanya bagaimana reviewnya, kamu menjawab “habis dikritik”, walaupun ada bagian yang disukai.',
          'Kamu merasa pemeriksa memuji hanya untuk melunakkan yang lain.') +
        p('Butir terakhir kadang memang terjadi. Cara membedakannya sederhana: pujian yang sungguhan menyebut sesuatu. “Bagus!” bisa berarti apa saja. “Fotonya diminta sebelum serah terima” menunjukkan bahwa orangnya membaca, memahami, lalu setuju.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Temuan ini kecil, dan mudah sekali dilupakan begitu kamu kembali ke daftar. Beri sedikit waktu.') +
        story('Dari bingung menjadi bahan', 'Pembagian waktunya contoh. Langkah kedua yang paling sering dilompati.',
          { at: 'Menit 1', title: 'Beri kolom sendiri', text: 'Tulis “lain-lain”, lalu masukkan nomornya.' },
          { at: 'Menit 2–4', title: 'Catat keputusannya', text: 'Apa yang kamu putuskan sehingga hasilnya dipuji?', tag: 'sering terlewat', mood: 'up' },
          { at: 'Menit 5–7', title: 'Periksa ulang yang lain', text: 'Adakah komentar lain yang nadanya kamu tambahkan sendiri?' },
          { at: 'Menit 8–9', title: 'Balas pendek', text: 'Ucapkan terima kasih dan sebut alasan keputusannya.' },
          { at: 'Menit 10', title: 'Lanjut bekerja', text: 'Buka kolom yang harus diperbaiki.' }) +
        quote('“Makasih. Ini kupikirkan karena pernah lihat penyewa dan pemilik berdebat soal goresan. Senang kalau kepakai.”') +
        p('Balasan semacam itu tidak menyombong. Ia memberi tahu tim bahwa urutan layarnya disengaja, sehingga tidak ada yang memindahkannya bulan depan demi menghemat satu ketukan.') },
      { id: 'ganggu', title: 'Kalau pujian itu justru membuatmu tidak nyaman', body:
        p('Sebagian orang lebih mudah menerima lima belas koreksi daripada satu kalimat baik. Koreksi punya tindakan yang jelas. Pujian hanya diam di sana dan menunggu diterima, sehingga tangan ingin segera menepisnya: “Ah, itu cuma meniru aplikasi lain.”',
          'Coba tahan tepisan itu sebentar. Meniru pun sebuah keputusan. Dari sekian banyak aplikasi yang pernah kamu lihat, kamu memilih urutan ini dan menaruhnya di tempat yang tepat. Kalau kamu mengecilkannya, pemeriksa belajar bahwa menulis hal baik kepadamu membuat suasana canggung, dan lain kali ia akan melewatkannya.',
          'Kalau kamu bingung harus berkata apa, “makasih, senang kalau kepakai” sudah cukup. Tidak perlu membalas dengan pujian balik, dan tidak perlu meminta maaf karena sisanya masih berantakan. Biarkan kalimat itu utuh, seperti kamu membiarkan komentar lain utuh dengan permintaannya.') },
      { id: 'guna', title: 'Gunanya lebih dari menghibur', body:
        p('Pujian yang spesifik adalah informasi tentang apa yang harus dipertahankan. Komentar lain memberi tahu apa yang perlu diubah, dan tanpa yang satu ini kamu bisa saja mengubah bagian yang sebenarnya paling berhasil.',
          'Bayangkan kamu diminta menyederhanakan alur sewa. Tanpa komentar baris 58, langkah foto adalah calon pertama yang dihapus karena terasa menambah kerja. Dengan komentar itu, kamu tahu harus memotong di tempat lain.') },
      { id: 'kalau-tidak', title: 'Kalau tidak ada satu pun', body:
        p('Kadang kamu memilah sampai habis dan kolom terakhir tetap kosong. Jangan langsung menyimpulkan apa pun. Banyak pemeriksa hanya menulis hal yang perlu dikerjakan, dan menganggap diam sebagai tanda setuju. Baris yang tidak dikomentari sering berarti “ini sudah baik”.',
          'Kamu boleh bertanya, “Ada bagian yang menurutmu sudah pas dan sebaiknya jangan kuubah?” Pertanyaan itu terdengar seperti pertanyaan kerja, karena memang begitu. Jawabannya melindungi bagian yang bagus ketika kamu mulai membongkar sisanya. Simpan jawabannya di kolom terakhir itu, supaya kertasmu tetap berisi dua hal: apa yang harus berubah dan apa yang harus tinggal.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w44-21-satu-kebiasaan-banyak-komentar',
    title: 'Satu Kebiasaan Bisa Menghasilkan Enam Komentar',
    excerpt: 'Pemeriksa menandai tempat, sedangkan kamu memperbaiki sebab. Selama keduanya tertukar, daftar kerjamu akan selalu terlihat lebih panjang dari aslinya.',
    tags: ['Code review', 'Cara berpikir'],
    lead: 'Kalau atap bocor di tiga titik, kamu menaruh tiga ember. Tukang yang naik ke atas mungkin hanya menemukan satu genting yang bergeser.',
    sections: [
      { id: 'prinsip', title: 'Tempat dan sebab', body:
        p('Komentar review menempel pada baris. Itu bentuk yang alami, karena pemeriksa membaca baris demi baris dan alatnya memang dibuat begitu. Akibatnya, satu kesalahan yang diulang di tiga berkas akan ditandai tiga kali oleh orang yang teliti.',
          'Prinsipnya: ' + b('jumlah komentar menghitung tempat munculnya, sedangkan pekerjaanmu ditentukan oleh jumlah sebabnya.') + ' Dua angka itu kadang sama, dan sering kali jauh berbeda.') +
        table(['Komentar di toko kue daring', 'Sebabnya'],
          ['Jam ambil di halaman pesan salah zona', 'Waktu disimpan tanpa zona'],
          ['Jam di struk berbeda satu jam', 'Waktu disimpan tanpa zona'],
          ['Pengingat terkirim terlalu awal', 'Waktu disimpan tanpa zona'],
          ['Tombol Pesan bisa ditekan saat memuat', 'Keadaan memuat tidak dijaga'],
          ['Tombol Batal juga', 'Keadaan memuat tidak dijaga'],
          ['Catatan kosong ikut tercetak', 'Isian kosong tidak diperiksa']) +
        p('Enam baris di kiri, tiga sebab di kanan. Yang kamu kerjakan adalah kolom kanan.') },
      { id: 'kenapa', title: 'Kenapa perbedaannya penting', body:
        p('Pertama, soal ukuran pekerjaan. Kamu bisa memperkirakan waktu dengan lebih jujur ketika tahu bahwa tiga komentar soal jam selesai oleh satu perubahan.',
          'Kedua, soal mutu perbaikan. Kalau kamu menambal per komentar, halaman pesan mendapat penyesuaian satu jam, struk mendapat penyesuaian lain, dan pengingat mendapat yang ketiga. Semua komentar tertutup. Lalu toko itu membuka cabang di zona waktu lain, dan tempat keempat yang tidak pernah ditandai ikut salah.',
          'Ketiga, soal belajar. Enam komentar sulit diingat. “Aku menyimpan waktu tanpa zona” adalah satu kalimat yang bisa kamu bawa ke proyek berikutnya.') },
      { id: 'cara', title: 'Menemukan sebab yang sama', body:
        p('Komentar yang bersaudara jarang memakai kata yang sama. Coba tiga pertanyaan ini pada setiap pasang yang terasa mirip:') +
        ol('Kalau yang ini diperbaiki di sumbernya, apakah yang itu ikut selesai?',
          'Apakah keduanya lahir dari anggapan yang sama? Misalnya, “semua orang berada di zona waktuku”.',
          'Apakah keduanya menyentuh data, fungsi, atau keadaan yang sama?') +
        p('Satu jawaban ya sudah cukup untuk melingkari keduanya. Tulis nama sebabnya di samping lingkaran, sependek mungkin. Kalau kamu kesulitan memberi nama, mungkin mereka hanya terlihat mirip.') },
      { id: 'balas', title: 'Mengabarkan penggabungannya', body:
        p('Pemeriksa perlu tahu bahwa kamu tidak mengabaikan lima komentarnya. Satu balasan bisa mewakili semuanya, asalkan menyebut nomor atau tempatnya.') +
        chat('Satu jawaban untuk tiga tempat', 'Pemeriksa bisa langsung memeriksa sumbernya.',
          { who: 'Kamu', text: 'Tiga komentar soal jam ternyata satu sebab: waktu disimpan tanpa zona. Kuperbaiki di satu tempat, lalu halaman pesan, struk, dan pengingat ikut.', me: true },
          { who: 'Pemeriksa', text: 'Cocok. Laporan harian juga membaca waktu itu, tolong ikut dicek.' }) +
        p('Perhatikan yang terjadi di baris kedua. Karena kamu menyebut sebabnya, pemeriksa bisa menunjuk tempat keempat yang tadinya tidak terpikir oleh siapa pun.') },
      { id: 'lain', title: 'Contoh dari rapor', body:
        p('Seorang murid mendapat tanda merah di soal cerita matematika, IPA, dan ekonomi. Orang tuanya bersiap mencari tiga guru les. Wali kelasnya memperhatikan bahwa hitungannya selalu benar, dan yang keliru adalah bagian memahami soal yang panjang. Tiga pelajaran, satu kebiasaan membaca yang terburu-buru.',
          'Tanpa penggabungan itu, keluarganya membayar tiga kali untuk masalah yang tetap tinggal di tempatnya.') },
      { id: 'pemeriksa', title: 'Kalau kamu yang menandai tempatnya', body:
        p('Dari kursi pemeriksa, kamu bisa memendekkan daftar itu sebelum dikirim. Tulis penjelasan lengkap sekali di tempat pertama, lalu di tempat berikutnya cukup “sama seperti baris 40”. Penerimanya langsung melihat bahwa ada satu masalah dengan beberapa alamat.',
          'Cara lain adalah menulis sebabnya di ringkasan dan meminta penerima mencari sendiri tempat lainnya. Ini cocok kalau kamu ingin ia berlatih mengenali polanya. Risikonya, ada tempat yang tidak ditemukan. Karena itu, untuk hal yang berbahaya tetap sebutkan semua tempat yang kamu tahu.') +
        quote('“Waktu disimpan tanpa zona di tiga tempat: halaman pesan, struk, pengingat. Kujelaskan di komentar pertama saja, perbaikannya mungkin cukup satu.”') +
        p('Enam kotak menjadi satu kalimat, dan orang di seberang tidak perlu menebak apakah ia membuat enam kesalahan atau satu.') },
      { id: 'batas', title: 'Kapan jangan digabung', body:
        p('Menggabungkan bisa kebablasan. “Semuanya karena aku kurang teliti” terdengar seperti satu sebab, padahal tidak menunjuk ke kode mana pun dan tidak bisa dikerjakan. Sebab yang berguna selalu berujung pada satu tindakan.',
          'Dua komentar tentang tempat yang sama juga belum tentu bersaudara. Satu mungkin soal kecepatan dan satu lagi soal hak akses. Kalau perbaikannya berbeda, biarkan terpisah.',
          'Terakhir, setelah memperbaiki sumbernya, kunjungi lagi setiap tempat yang ditandai. Penggabungan adalah dugaan, dan membuka tiga layar itu satu per satu adalah cara memastikannya. Kalau satu di antaranya masih salah, kamu tahu bahwa sebabnya memang dua.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w44-22-memilah-komentar-buang-waktu',
    title: 'Mitos: “Memilah Komentar Cuma Buang Waktu”',
    excerpt: 'Langsung mengerjakan terasa lebih cepat, sampai komentar kelima belas meminta rancangan diubah dan setengah perbaikanmu ikut terhapus. Hitung dulu biayanya.',
    tags: ['Code review', 'Produktivitas'],
    lead: 'Lima belas menit memegang pulpen tanpa mengubah satu baris kode terasa seperti menunda. Apalagi komentar pertama cuma meminta ganti nama.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa keyakinan ini terasa benar', body:
        p('Mengerjakan memberi bukti. Ada baris yang berubah, ada tanda selesai, ada angka yang turun dari dua puluh menjadi sembilan belas. Memilah tidak menghasilkan apa pun yang bisa dilihat orang lain.',
          'Pengalaman juga mendukungnya. Untuk review yang pendek, langsung bekerja memang lebih cepat, dan sebagian besar review memang pendek. Kebiasaan yang terbentuk dari sana lalu terbawa ke review yang panjang, tempat aturan mainnya sudah berbeda.') },
      { id: 'cerita', title: 'Komentar kelima belas', body:
        p('Bayangkan modul jadwal di aplikasi bimbingan belajar. Ada delapan belas komentar, dan kamu mulai dari yang pertama.') +
        story('Satu hari tanpa memilah', 'Waktunya contoh. Perhatikan berapa pekerjaan yang dilakukan dua kali.',
          { at: '09.00', title: 'Komentar 1–6', text: 'Ganti nama, pindahkan fungsi, rapikan spasi.', mood: 'up' },
          { at: '10.30', title: 'Komentar 7–14', text: 'Perbaiki cara jadwal dihitung di tiga layar.' },
          { at: '13.30', title: 'Komentar 15', text: '“Perhitungan ini sebaiknya pindah ke satu tempat di server.”', tag: 'baru dibaca', mood: 'down' },
          { at: '14.00', title: 'Membongkar', text: 'Dua dari tiga perbaikan tadi pagi dihapus bersama kodenya.', mood: 'down' },
          { at: '16.30', title: 'Mengulang', text: 'Nama dan spasi di berkas baru dirapikan sekali lagi.' }) +
        p('Tidak ada yang malas dalam cerita itu. Setiap jamnya diisi kerja sungguhan. Yang keliru hanya urutannya, dan urutan tidak bisa diperbaiki oleh orang yang belum membaca komentar kelima belas.') },
      { id: 'biaya', title: 'Menghitung dua sisi', body:
        receipt('Ongkos langsung mengerjakan', 'Ditulis dalam kata, karena angkanya berbeda di setiap review.', 'lebih mahal dari seperempat jam',
          ['Merapikan kode yang akan dihapus', 'semua waktunya hangus'],
          ['Memperbaiki satu sebab di tiga tempat', 'tiga kali kerja'],
          ['Berpindah dari spasi ke rancangan', 'kepala panas di setiap belokan'],
          ['Pemeriksa membaca ulang dua kali', 'waktu orang lain']) +
        p('Di sisi seberang hanya ada satu pos: sekitar seperempat jam untuk dua puluh komentar. Kamu juga tidak kehilangan apa-apa dari waktu itu, sebab setiap komentar toh harus dibaca.') },
      { id: 'ganti', title: 'Keyakinan yang lebih berguna', body:
        p('Kalimat penggantinya: ' + b('semakin besar kemungkinan satu komentar mengubah yang lain, semakin untung kamu memilah lebih dulu.') + ' Panjang daftar hanya salah satu tandanya. Lima komentar yang satu di antaranya membahas rancangan sudah layak dibaca sampai habis sebelum disentuh.') +
        vs('Ganti urutannya', 'Dari atas ke bawah', 'Dari yang berpengaruh',
          ['Nama di berkas yang akan pindah', 'Rancangan dan letak perhitungan'],
          ['Tiga perbaikan terpisah', 'Satu perbaikan di sumbernya'],
          ['Rancangan, saat sudah lelah', 'Pertanyaan yang tersisa'],
          ['Merapikan lagi', 'Kerapian sekali jalan']) },
      { id: 'dapur', title: 'Tukang masak melakukannya setiap hari', body:
        p('Pesanan katering datang dengan dua belas menu. Juru masaknya membaca semuanya dulu. Ia melihat bahwa empat menu memakai bumbu dasar yang sama, bahwa rendang harus naik paling awal, dan bahwa lalapan baru dipotong menjelang berangkat.',
          'Orang yang langsung memotong lalapan karena itu yang paling gampang akan terlihat sibuk pada pukul enam pagi. Pada pukul sebelas ia punya lalapan yang layu dan rendang yang keras.') },
      { id: 'coba', title: 'Buktikan sendiri dengan satu review lama', body:
        p('Kamu tidak perlu percaya begitu saja. Buka satu review panjang yang sudah selesai, lalu lihat riwayat perubahannya. Cari baris yang kamu ubah dua kali: pertama karena komentar kecil, lalu lagi karena komentar yang lebih besar.',
          'Untuk setiap baris seperti itu, perkirakan waktunya. Mungkin hanya beberapa menit, mungkin satu pagi. Lalu tanyakan apakah komentar besarnya sudah ada di halaman itu ketika kamu mulai mengerjakan yang kecil. Kalau ya, kerja ganda itu bisa dihindari dengan membaca lebih dulu. Kalau belum, memang tidak ada pemilahan yang bisa menolong, karena komentarnya datang belakangan.',
          'Kalau hasilnya nol, bagus. Mungkin review di timmu memang pendek dan komentarnya berdiri sendiri-sendiri. Kebiasaan yang cocok bagi orang lain tidak wajib kamu pakai.') },
      { id: 'benar', title: 'Kapan mitos ini benar', body:
        ul(b('Komentarnya sedikit dan berdiri sendiri.') + ' Tiga soal nama dan satu salah ketik bisa selesai sebelum kamu menemukan pulpen.',
          b('Kamu memilah untuk menghindar.') + ' Kalau sudah dua kali menyalin daftar ke tabel yang lebih cantik, itu penundaan yang rapi. Tutup tabelnya dan mulai.',
          b('Ada gangguan yang sedang berjalan.') + ' Kerjakan komentar yang menghentikan kerugiannya sekarang. Sisanya dipilah setelah tenang.') +
        p('Cara mudah untuk memutuskan: baca semuanya sekali. Membaca sampai habis selalu sepadan, berapa pun jumlahnya. Setelah itu, kalau urutannya sudah jelas di kepala, kamu tidak memerlukan kertas. Kalau kamu harus menggulir ke atas untuk mengingat apa isi nomor empat, ambil pulpen.',
          'Dan kalau rekanmu bertanya kenapa belum ada perubahan yang masuk, jawab apa adanya: “Lagi kupetakan dulu, sepuluh menit lagi mulai.” Hampir tidak ada orang yang keberatan dengan sepuluh menit seperti itu, apalagi kalau setelahnya kamu bisa menyebut urutan kerjamu.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w44-23-empat-kolom-untuk-review-panjang',
    title: 'Empat Kolom untuk Review yang Panjang',
    excerpt: 'Harus, tanya, rapi, lain-lain. Ikuti dua belas komentar aplikasi tiket travel dari tumpukan acak sampai menjadi urutan kerja yang siap dimulai sore ini.',
    tags: ['Code review', 'Praktik'],
    lead: 'Siapkan kertas, pulpen, dan halaman review yang sudah selesai ditulis pemeriksanya. Editor kodenya ditutup dulu, sebab tanganmu akan gatal.',
    sections: [
      { id: 'kolom', title: 'Arti keempat kolomnya', body:
        table(['Kolom', 'Masuk ke sini kalau', 'Kata yang sering muncul'],
          ['Harus', 'Salah, berbahaya, atau merusak data', '“kalau gagal”, “bisa dobel”, “hilang”'],
          ['Tanya', 'Pemeriksa ingin tahu alasanmu', '“kenapa”, “apa pertimbangannya”'],
          ['Rapi', 'Nama, spasi, susunan', '“lebih enak”, “konsisten”, “kepanjangan”'],
          ['Lain-lain', 'Pujian atau catatan untuk nanti', '“suka”, “kapan-kapan”']) +
        p('Kata kunci hanya petunjuk. “Kenapa di sini tidak ada batas waktu?” berbentuk pertanyaan, tetapi kalau jawabanmu “karena lupa”, tempatnya di kolom Harus.') },
      { id: 'contoh', title: 'Bahan contohnya', body:
        p('Kode yang direview adalah pemilihan kursi di aplikasi travel antarkota. Ada dua belas komentar:') +
        ol('Nama ' + c('data2') + ' tidak jelas.',
          'Kursi masih bisa dipilih setelah mobilnya berangkat.',
          'Kenapa daftar kursi dimuat ulang tiap lima detik?',
          'Kurang satu baris kosong.',
          'Dua orang bisa mendapat kursi yang sama.',
          'Warna kursi terisi sudah enak dibedakan.',
          'Fungsi ini sebaiknya dipindah ke bawah.',
          'Kursi yang dipilih tidak dilepas kalau pembayarannya batal.',
          'Kenapa nomor kursi berupa teks?',
          'Penguncian kursi juga belum ada di halaman ubah jadwal.',
          'Penulisan ' + c('kursiId') + ' dan ' + c('idKursi') + ' tercampur.',
          'Kapan-kapan bisa ada pilihan dekat jendela.') },
      { id: 'pilah', title: 'Putaran pertama: hanya nomor', body:
        p('Pasang penanda waktu lima belas menit. Tulis nomornya saja, jangan menyalin kalimatnya. Kalau ragu lebih dari sepuluh detik, pilih yang lebih berat lalu lanjut.') +
        table(['Harus', 'Tanya', 'Rapi', 'Lain-lain'],
          ['2, 5, 8, 10', '3, 9', '1, 4, 7, 11', '6, 12']) +
        p('Dua belas nomor, semuanya punya tempat. Periksa jumlahnya: empat, dua, empat, dua. Langkah menghitung ini sepele dan sering menangkap satu komentar yang terlewat karena terlipat di layar.') },
      { id: 'lingkari', title: 'Putaran kedua: lingkari yang bersaudara', body:
        p('Nomor 5 dan 10 sama-sama soal kursi yang tidak dikunci. Lingkari keduanya dan beri nama “kunci kursi”. Nomor 8 berdekatan, karena kunci yang baik juga harus bisa lepas ketika pembayaran batal. Nomor 1 dan 11 sama-sama soal nama.',
          'Lihat juga ke kolom sebelah. Nomor 3 menanyakan pemuatan ulang tiap lima detik. Jawabannya bergantung pada cara penguncian yang dipilih, jadi tarik garis dari 3 ke lingkaran “kunci kursi”. Garis antarkolom seperti ini adalah hasil paling berharga dari kertasmu.') },
      { id: 'urutan', title: 'Putaran ketiga: tulis urutannya', body:
        fig('Urutan kerja dari dua belas komentar', 'Pertanyaan yang bergantung dikirim sebelum kodenya dibongkar.',
          row(node('Tanya 3', 'terkait penguncian'), arr(), node('Kunci kursi', 'nomor 5, 10, 8', true), arr(), node('Batas berangkat', 'nomor 2'), arr(), node('Rapikan', '1, 4, 7, 11'))) +
        p('Nomor 9 bisa dijawab kapan saja. Nomor 6 cukup dibalas dengan terima kasih. Nomor 12 dijadikan tiket baru, supaya tidak menyelinap ke perubahan yang sedang diperiksa.',
          'Lalu kirim satu pesan kepada pemeriksa:') +
        quote('“Sudah kubaca semua. Yang utama: penguncian kursi (nomor 5, 8, 10) dan batas waktu berangkat (nomor 2). Kerapian kukumpulkan di akhir. Aku mulai dari penguncian, kira-kira selesai [kapan]. Ada yang menurutmu salah tempat?”') },
      { id: 'macet', title: 'Tiga kemacetan yang sering muncul', body:
        ul(b('Kolom Harus penuh sekali.') + ' Tanyakan untuk tiap nomor: apa yang dialami penumpang kalau ini dibiarkan? Yang jawabannya “tidak ada” pindah ke Rapi. Orang yang cemas cenderung menaruh semuanya di Harus.',
          b('Kolom Tanya terasa seperti sindiran.') + ' “Kenapa nomor kursi berupa teks?” mungkin sungguh pertanyaan. Bisa jadi ada kursi 3A dan 3B, dan jawabanmu justru menjelaskan pilihan yang benar.',
          b('Satu komentar berisi dua permintaan.') + ' Beri akhiran, misalnya 7a dan 7b, lalu taruh di kolom masing-masing. Komentar gabungan paling sering hanya dikerjakan separuh.') +
        p('Kalau pemeriksanya lebih dari satu orang, pakai huruf depan yang berbeda untuk tiap orang, misalnya A1 dan B1. Dua orang kadang meminta hal yang berlawanan. Lingkari pasangan seperti itu dengan warna lain, lalu ajak keduanya bicara sebelum kamu memilih sendiri.') },
      { id: 'periksa', title: 'Sebelum membuka editor', body:
        checks('Petanya siap dipakai kalau',
          'Jumlah nomor di kertas sama dengan jumlah komentar.',
          'Komentar yang bersaudara sudah dilingkari dan diberi nama.',
          'Aku tahu pertanyaan mana yang harus dijawab dulu.',
          'Kerapian berada di urutan terakhir.',
          'Ide baru sudah pindah ke tiketnya sendiri.') +
        p('Tiga putaran itu bisa kamu selesaikan dalam satu kali duduk. Kalau kertas terasa kuno, daftar di aplikasi catatan sama baiknya. Yang perlu dijaga hanya satu: jangan memilah langsung di halaman review, karena tombol Balas selalu ada di sana dan jarimu akan menemukannya.',
          'Simpan kertasnya sampai kodenya digabungkan. Coret nomor yang selesai, dan tambahkan nomor baru kalau pemeriksa menulis lagi. Daftar yang dicoret dengan tangan sendiri memberi rasa maju yang tidak bisa diberikan oleh angka di lonceng. Untuk review berisi tiga komentar pendek, lewati semua ini dan langsung kerjakan saja.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w44-24-pujian-yang-terlambat-dibaca',
    title: 'Pujian yang Terlambat Kamu Baca',
    excerpt: 'Buka satu review lama dan cari kalimat baik yang dulu terlewat. Yang kamu temukan di sana menunjukkan caramu membaca saat sedang tertekan.',
    tags: ['Refleksi', 'Code review'],
    lead: 'Di suatu tempat di riwayat pekerjaanmu mungkin ada kalimat baik yang belum pernah kamu balas. Penulisnya barangkali sudah lupa. Kamu bahkan belum tahu kalimat itu ada.',
    sections: [
      { id: 'buka', title: 'Buka satu yang lama', body:
        p('Pilih review yang dulu terasa berat, sebaiknya yang sudah lewat beberapa bulan. Jaraknya membantu, karena kodenya sudah selesai dan tidak ada lagi yang perlu kamu bela.',
          'Kalau kamu tidak bekerja dengan code review, pakai bentuk lain: catatan pembimbing skripsi, evaluasi magang, penilaian pelanggan, atau pesan panjang dari atasan. Baca dari awal sampai akhir satu kali, dengan satu tugas, yaitu menandai kalimat yang tidak meminta perbaikan.') },
      { id: 'temukan', title: 'Apa yang kamu temukan?', body:
        ul(b('Ada, dan kamu ingat pernah membacanya.') + ' Kamu termasuk pembaca yang utuh. Lihat apakah kamu juga membalasnya.',
          b('Ada, dan rasanya baru pertama kali melihatnya.') + ' Ini yang paling umum. Saat itu matamu sedang mencari bahaya, dan kalimat itu tidak berbahaya.',
          b('Ada, tetapi dulu kamu anggap basa-basi.') + ' Baca lagi. Apakah ia menyebut sesuatu yang khusus dari kodemu? Kalau ya, itu pengamatan.',
          b('Tidak ada sama sekali.') + ' Mungkin pemeriksanya memang hanya menulis yang perlu diubah. Lihat baris yang dibiarkan tanpa komentar, lalu hitung berapa banyak.') +
        p('Butir terakhir sering mengagetkan. Perubahan 200 baris dengan 15 komentar, misalnya, berarti sebagian besar barisnya dibaca orang lain dan tidak dipersoalkan.') },
      { id: 'sebab', title: 'Kenapa dulu tidak terlihat?', body:
        p('Coba ingat keadaanmu hari itu, lalu beri titik. Contoh berikut hanya cara mengisinya.') +
        dots('Yang menutupi kalimat baik', 'Titik terbanyak menunjukkan apa yang perlu dijaga lain kali.',
          ['Membaca sambil cemas', 4, 'Mencari ancaman, melewatkan sisanya.'],
          ['Mengerjakan dari atas', 4, 'Yang tidak meminta tindakan langsung ditutup.'],
          ['Terlalu lelah', 3, 'Dibaca pukul lima sore.'],
          ['Tidak percaya pujian', 2, 'Dianggap pelunak sebelum kritik.']) +
        p('Kalau titik terbanyakmu ada pada “tidak percaya pujian”, telusuri dari mana datangnya. Mungkin kamu pernah bekerja di tempat yang memakai pujian hanya sebagai pembuka kabar buruk. Kecurigaan itu dulu berguna. Orang yang sekarang mungkin tidak bekerja dengan cara begitu.') },
      { id: 'cara', title: 'Review panjang: kamu tipe yang mana?', body:
        p('Pujian yang terlewat biasanya akibat dari cara menghadapi daftarnya. Pilih yang paling jujur.') +
        table(['Kebiasaanmu', 'Kelebihannya', 'Yang mudah hilang'],
          ['Langsung dari atas', 'Cepat bergerak', 'Komentar berat dan komentar baik'],
          ['Dipilah dulu', 'Melihat bentuknya', 'Waktu, kalau daftarnya pendek'],
          ['Ditinggal makan', 'Kepala lebih dingin', 'Keberanian, kalau makannya sampai besok'],
          ['Dibaca berkali-kali', 'Sangat teliti', 'Tenaga, karena belum ada yang dikerjakan'],
          ['Minta teman membaca', 'Nadanya jadi netral', 'Latihan membaca sendiri']) +
        p('Tidak ada baris yang salah, dan banyak orang memakai lebih dari satu. Yang patut dicurigai adalah kebiasaan yang selalu berakhir di tempat yang sama, misalnya menunda sampai pemeriksanya bertanya.') },
      { id: 'balik', title: 'Sekarang dari kursi pemeriksa', body:
        p('Buka satu review yang kamu tulis untuk orang lain. Adakah satu kalimat yang memberi tahu apa yang sudah baik? Kalau tidak ada, apakah memang tidak ada yang baik, atau kamu mengira ia sudah tahu?') +
        chat('Dua cara menyebut yang baik', 'Kalimat kedua memberi tahu apa yang jangan diubah.',
          { who: 'Umum', text: 'Bagus, mantap!' },
          { who: 'Khusus', text: 'Pesan gagalnya menyebut bahwa isian masih tersimpan. Pertahankan ya, ini menenangkan.' }) +
        p('Kamu tidak perlu memaksakan pujian di setiap review. Kalimat yang dibuat-buat mudah terbaca dan melemahkan kalimat berikutnya. Cukup jangan menahan yang memang kamu pikirkan saat membaca. Kalau kamu sempat bergumam “oh, rapi juga”, tulis itu.') },
      { id: 'simpan', title: 'Apa yang bisa dipelajari dari yang baik', body:
        p('Kumpulkan dua atau tiga kalimat baik yang kamu temukan, lalu letakkan berdampingan. Apakah ada benang yang sama? Mungkin semuanya tentang pesan untuk pengguna. Mungkin semuanya tentang cara kamu memecah pekerjaan menjadi kecil.',
          'Kita terbiasa mencari pola dari kesalahan, dan jarang melakukannya untuk hal yang berhasil. Padahal keduanya sama bergunanya ketika kamu harus memutuskan tugas mana yang ingin kamu ambil, atau saat atasan bertanya apa kekuatanmu dan kepalamu mendadak kosong.',
          'Kalau hanya ada satu kalimat, simpan yang satu itu. Kamu tidak perlu menarik kesimpulan besar darinya.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Pilih salah satu, sesuai dengan yang kamu temukan tadi:') +
        cycle('Supaya tidak terlewat lagi', 'Pilih satu titik masuk. Tidak harus dari nomor satu.', 'Baca',
          ['Baca habis', 'sekali, sebelum menyentuh kode apa pun.'],
          ['Beri kolom', 'untuk kalimat yang tidak meminta perbaikan.'],
          ['Balas', 'yang spesifik, meskipun hanya satu baris.'],
          ['Teruskan', 'dengan menyebut hal baik di kode orang lain.']) +
        p('Dan kalau kamu menemukan kalimat lama yang belum pernah dibalas, kamu masih boleh membalasnya. “Baru kubaca lagi reviewmu yang dulu. Waktu itu aku terlalu panik sampai tidak melihat kalimat ini. Makasih ya.” Pesan yang terlambat beberapa bulan tetap sampai dengan utuh, dan penulisnya jadi tahu bahwa kalimat seperti itu memang dibaca.') },
    ],
  },
];
