import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, anatomy, cycle, dots, receipt, hub } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w43-07-materinya-sulit-atau-caranya',
    title: 'Materinya yang Sulit, atau Caramu Menyampaikannya?',
    excerpt: '“Memang susah dijelaskan” terdengar seperti kesimpulan, padahal sering hanya pintu keluar. Uji kalimat itu sebelum kamu menyalahkan pendengarnya.',
    tags: ['Komunikasi', 'Pola pikir'],
    lead: 'Ada satu kalimat yang selalu siap dipakai setelah penjelasan yang gagal: “Mereka bukan orang IT, memang susah.” Kalimat itu nyaman, dan ia menghentikan pencarian tepat sebelum menemukan sesuatu.',
    sections: [
      { id: 'kesimpulan', title: 'Kesimpulan yang datang terlalu cepat', body:
        p('Rekanmu bertanya bagaimana pertemuannya. Kamu menghela napas dan menjawab, “Begitulah. Memang susah dijelaskan.” Kamu sungguh percaya. Kamu sudah menyiapkan tiga halaman dan satu gambar. Kalau mereka masih bingung, tentu materinya yang berat.',
          'Perhatikan apa yang dilakukan kalimat itu. Ia memindahkan sebab ke tempat yang tidak bisa kamu sentuh: tingkat kesulitan materi, atau latar belakang pendengar. Begitu sebabnya ada di sana, tidak ada lagi yang perlu kamu ubah.',
          'Kadang kesimpulan itu benar. Tetapi kamu belum mengujinya, dan ada cara murah untuk melakukannya.') },
      { id: 'santan', title: 'Bukti dari depan kompor', body:
        p('Bayangkan kamu kembali ke rumah makan yang sama untuk memeriksa printer. Sambil menunggu, kamu mendengar kepala dapur mengajari juru masak baru. “Kalau apinya besar, santannya pecah. Kuahnya jadi berbutir, pembeli kira basi. Jadi kecilkan, aduk terus.”',
          'Juru masak itu langsung mengecilkan api.',
          'Di balik santan yang pecah ada ilmu yang tidak main-main: lemak dan air yang tadinya bercampur stabil menjadi terpisah ketika terlalu panas. Kepala dapur tidak menyebutkannya, dan muridnya tetap bisa bertindak dengan benar pada detik itu juga.',
          'Orang yang kemarin melirik jam ketika kamu bicara ternyata setiap hari mengajarkan hal rumit sambil berdiri. Maka dugaan bahwa mereka tidak sanggup menangkap hal rumit gugur dengan sendirinya.') },
      { id: 'beda', title: 'Apa bedanya dengan penjelasanmu?', body:
        vs('Dua penjelasan di dapur yang sama', 'Penjelasanmu', 'Penjelasan kepala dapur',
          ['Mulai dari cara kerja', 'Mulai dari yang akan terlihat'],
          ['Menyebut komponen', 'Menyebut pembeli'],
          ['Lengkap sebelum berguna', 'Berguna sejak kalimat pertama'],
          ['Disampaikan di meja rapat', 'Disampaikan di depan panci'],
          ['Diakhiri “ada pertanyaan?”', 'Diakhiri satu tindakan']) +
        p('Dua-duanya membahas hal yang rumit. Yang satu disusun mengikuti urutan pembuatnya, yang lain mengikuti urutan orang yang harus bertindak.',
          'Kepala dapur juga punya keuntungan yang jujur perlu diakui: pancinya ada di depan mata. Perangkat lunak jarang terlihat. Karena itu kamu perlu berusaha sedikit lebih keras untuk menghadirkan “panci” tersebut, misalnya lewat satu kejadian, satu benda, atau satu layar.') },
      { id: 'uji', title: 'Tiga uji sebelum menyalahkan materi', body:
        p('Sebelum mengucapkan “memang susah”, jalankan tiga uji ini:') +
        ol(b('Uji urutan.') + ' Apakah kalimat pertamaku menyebut sesuatu yang bisa mereka lihat atau alami? Kalau kalimat pertama berisi nama komponen, urutannya belum dicoba.',
          b('Uji jumlah.') + ' Berapa hal baru yang kuberikan sekaligus? Orang yang baru mengenal topiknya biasanya sanggup membawa satu atau dua, jarang sepuluh.',
          b('Uji pembanding.') + ' Adakah orang yang bisa menjelaskan hal serumit ini kepada pendengar yang sama? Kalau ada, materinya terbukti bisa disampaikan.') +
        p('Kamu boleh berkata materinya sulit setelah lolos ketiganya. Dalam banyak kasus, kamu akan berhenti di uji pertama dan menemukan sesuatu yang bisa diperbaiki malam itu juga.') +
        p('Uji ketiga paling mudah dilupakan. Pembandingnya tidak harus dari dunia teknologi. Petugas asuransi, bidan, dan guru matematika menghadapi soal yang serupa setiap hari. Kalau kamu mengenal satu yang pandai, tanyakan bagaimana ia memulai, lalu tiru kalimat pembukanya untuk topikmu sendiri.') },
      { id: 'rumit', title: 'Kalau ternyata memang rumit', body:
        p('Ada topik yang tetap berat setelah disusun ulang. Menjelaskan kenapa dua laporan keuangan bisa berbeda karena waktu pencatatannya berbeda memang butuh beberapa langkah. Kamu tidak perlu memaksanya menjadi satu kalimat manis.',
          'Yang bisa kamu lakukan adalah memecahnya menurut keputusan. Tanyakan bagian mana yang harus dimengerti supaya orang ini bisa bertindak benar hari ini. Sampaikan bagian itu dulu. Sisanya boleh menyusul, atau tidak pernah disampaikan kalau memang tidak mengubah apa pun baginya.') +
        table(['Bagian', 'Perlu hari ini?', 'Tempatnya'],
          ['Dua laporan bisa berbeda sampai pukul 10 pagi', 'Ya', 'Kalimat pertama'],
          ['Laporan mana yang dipakai saat rapat', 'Ya', 'Kalimat kedua'],
          ['Jadwal proses di server', 'Tidak', 'Catatan teknis'],
          ['Riwayat kenapa dirancang begitu', 'Tidak', 'Dijawab kalau ditanya']) },
      { id: 'jujur', title: 'Adil juga kepada dirimu', body:
        p('Mengakui bahwa penyampaianmu kurang tepat tidak sama dengan berkata kamu buruk dalam pekerjaanmu. Kamu dilatih bertahun-tahun untuk memakai istilah secara teliti di antara orang yang mengerti. Berpindah ke pendengar lain adalah keterampilan terpisah, dan wajar kalau belum terlatih.',
          'Sebaliknya, tidak semua kebingungan adalah tanggunganmu. Ada pendengar yang sedang lelah, sedang memikirkan hal lain, atau memang tidak tertarik. Kamu bisa memperbaiki penjelasan, tetapi tidak bisa memaksa perhatian.',
          'Yang bisa kamu lakukan adalah mengganti kalimat penutupnya. Dari “memang susah dijelaskan” menjadi “aku belum menemukan cara menjelaskannya”. Kata “belum” menjaga pintunya tetap terbuka, dan besok kamu punya alasan untuk mencoba lagi.') +
        p('Lakukan perbaikannya kecil-kecil. Ubah kalimat pembukanya dulu, lalu lihat apa yang terjadi di ruangan.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w43-08-belajar-menjelaskan-sambil-menunggu',
    title: 'Pelajaran Gratis Saat Kamu Menunggu di Tempat Kerja Orang',
    excerpt: 'Sambil menunggu printer atau instalasi, kamu berdiri di dekat orang yang sedang mengajari orang baru. Begini cara menangkap pelajarannya sebelum lewat.',
    tags: ['Observasi', 'Komunikasi'],
    lead: 'Proses pemasangan masih 40 persen. Kamu berdiri di pojok bengkel dengan tangan di saku. Dua meter darimu, seorang montir senior sedang mengajar, dan ia jauh lebih jago menjelaskan daripada kamu.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Ada jeda-jeda aneh dalam pekerjaan teknis: menunggu unduhan, menunggu mesin menyala lagi, menunggu orang yang memegang kunci. Biasanya kamu mengisinya dengan ponsel.',
          'Kalau jeda itu terjadi di tempat kerja pengguna, kamu sebenarnya sedang duduk di kelas. Di bengkel, di gudang, di loket, di dapur, hampir selalu ada orang lama yang sedang memberi tahu orang baru cara mengerjakan sesuatu.') +
        chat('Di samping motor yang terbuka', 'Tidak ada istilah yang dijelaskan. Orang barunya langsung tahu harus berbuat apa.',
          { who: 'Montir senior', text: 'Rantainya jangan dipasang terlalu kencang.' },
          { who: 'Montir baru', text: 'Biar tidak lepas, kan?' },
          { who: 'Montir senior', text: 'Kalau kekencangan, lewat polisi tidur bunyi krek. Pelanggan balik lagi besok. Sisakan segini, dua jari.' }) +
        p('Percakapan seperti itu selesai dalam lima belas detik. Kalau kamu sedang menatap layar, kamu tidak akan tahu ia pernah terjadi.') },
      { id: 'sebenarnya', title: 'Yang sebenarnya sedang kamu lihat', body:
        p('Sekilas itu obrolan kerja biasa. Kalau diperhatikan, montir senior tadi menyelesaikan masalah yang sama dengan masalahmu di ruang rapat: memindahkan pengetahuan yang rumit ke kepala orang lain supaya ia bertindak benar.',
          'Ia melakukannya di bawah tekanan waktu, dengan tangan berminyak, tanpa bahan tertulis. Cara yang tidak bekerja sudah lama ia buang. Yang tersisa di mulutnya adalah kalimat yang terbukti membuat orang baru langsung paham.',
          'Orang inilah yang mungkin kamu anggap “susah diajak bicara teknis” kemarin.') +
        p('Ada hal lain yang bisa kamu amati: kapan ia memilih bicara. Nasihat tentang rantai keluar tepat ketika rantainya sedang dipegang, tidak sehari sebelumnya di ruang pelatihan. Penjelasan yang datang pada saat dibutuhkan hampir tidak perlu diingat, karena langsung dipakai.') },
      { id: 'tanda', title: 'Tanda kamu akan melewatkannya', body:
        ul('Kamu merasa sedang “tidak bekerja” karena layarmu masih memuat.',
          'Kamu mendengar kata yang tidak kamu kenal, lalu berhenti menyimak.',
          'Kamu sudah menyimpulkan bahwa pengetahuan mereka sederhana karena bahasanya sederhana.',
          'Kamu ingin menawarkan aplikasi untuk menggantikan percakapan itu sebelum selesai mendengarnya.') +
        p('Tanda ketiga yang paling halus. Bahasa yang mudah sering merupakan hasil dari penguasaan yang dalam, dan bukan bukti bahwa pekerjaannya gampang.') },
      { id: 'sepuluh', title: 'Isi sepuluh menitnya', body:
        story('Dari menunggu menjadi belajar', 'Kamu tidak perlu mewawancarai siapa pun. Cukup hadir dan mencatat sedikit.',
          { at: 'Menit 0–1', title: 'Masukkan ponsel', text: 'Berdirilah di tempat yang tidak menghalangi, tetapi masih bisa mendengar.' },
          { at: 'Menit 1–4', title: 'Tangkap kalimat aslinya', text: 'Hafalkan kata per kata. “Lewat polisi tidur bunyi krek” lebih berharga daripada ringkasanmu.', tag: 'jangan diperhalus' },
          { at: 'Menit 4–6', title: 'Perhatikan tangannya', text: 'Dua jari untuk ukuran, telunjuk ke bagian yang dimaksud. Benda ikut menjelaskan.' },
          { at: 'Menit 6–8', title: 'Tanya satu hal', text: '“Kalau terlalu longgar jadinya bagaimana?” Lalu dengarkan.', mood: 'up' },
          { at: 'Menit 8–10', title: 'Catat di ponsel', text: 'Tulis kalimatnya dan satu istilahmu yang mungkin bisa disampaikan dengan pola itu.', mood: 'up' }) +
        p('Pertanyaan pada menit keenam sebaiknya tulus. Orang senang ditanya soal keahliannya. Kalau kamu bertanya hanya untuk mencari celah menawarkan fitur, mereka akan merasakannya.') +
        p('Kalau instalasinya selesai lebih cepat, biarkan saja sebentar. Bilah yang sudah penuh tidak akan marah, sedangkan pelajaran di sebelahnya belum tentu terulang besok.') },
      { id: 'pindah', title: 'Memindahkannya ke mejamu', body:
        p('Sore harinya, ambil satu kalimat dari catatanmu dan pinjam bentuknya. Montir tadi menyebut keadaan sehari-hari, bunyi yang akan terdengar, dan akibat bagi pelanggan. Coba terapkan pada sesuatu yang sedang kamu kerjakan:') +
        quote('“Kalau foto kerusakannya diunggah ukuran penuh, di sinyal bengkel gambarnya muter terus. Kasir mengira macet, lalu tekan dua kali, dan notanya jadi dobel. Jadi aplikasinya mengecilkan foto dulu.”') +
        p('Kalimat itu bisa kamu ucapkan di depan pemilik bengkel tanpa slide. Ia juga lebih jelas daripada “perlu kompresi di sisi klien”, bahkan bagi rekan baru di timmu sendiri.') +
        p('Kalau hasilnya masih terasa kaku, bacakan kepada orang bengkel itu sendiri dan tanyakan bagaimana ia akan mengatakannya. Ia mungkin memotong separuhnya. Biarkan. Versi yang sudah dipotong orang lapangan biasanya paling layak ditempel di layar bantuan, dan kamu bisa menyimpannya sebagai contoh untuk penjelasan berikutnya.') },
      { id: 'batas', title: 'Beberapa hal yang perlu dijaga', body:
        p('Mendengarkan tidak memberimu hak merekam. Jangan memotret papan, layar, atau orang tanpa izin, dan jangan menyebut nama atau kejadian yang memalukan ketika kamu menceritakannya di kantor. Kalau pembicaraannya menyangkut pelanggan tertentu atau urusan pribadi, menjauhlah.',
          'Ada juga waktu yang salah. Saat antrean panjang atau ada pekerjaan berbahaya, pertanyaanmu hanya menambah beban. Simpan dulu, lalu tanyakan sambil pamit.',
          'Selebihnya, jeda di tempat kerja orang lain adalah salah satu waktu belajar termurah yang kamu punya. Bilah kemajuan di layar akan tetap berjalan walaupun tidak kamu tatap.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w43-09-setiap-pekerjaan-punya-kerumitan',
    title: 'Setiap Pekerjaan Menyimpan Kerumitannya Sendiri',
    excerpt: 'Petani, kasir, dan perawat menangani hal rumit setiap hari. Yang asing bagi mereka hanyalah istilahmu, dan anggapan awal ini mengubah seluruh nada bicaramu.',
    tags: ['Empati', 'Komunikasi'],
    lead: 'Coba gantikan petugas loket terminal selama satu jam pada malam sebelum Lebaran. Setelah itu, kata “orang awam” akan terasa sulit diucapkan.',
    sections: [
      { id: 'prinsip', title: 'Asing tidak sama dengan tidak mampu', body:
        p('Ketika seseorang tidak mengerti istilahmu, ada dua penjelasan yang mungkin. Ia belum pernah mendengar katanya, atau ia tidak sanggup memahami gagasannya. Dari luar keduanya tampak sama: kening berkerut, lalu hening.',
          'Kita cenderung memilih penjelasan kedua tanpa sadar, lalu menurunkan isi pembicaraan. Padahal yang pertama jauh lebih sering benar. ' + b('Kosakata adalah soal pernah atau belum, kemampuan berpikir adalah soal lain.')) },
      { id: 'bongkar', title: 'Bongkar satu pekerjaan yang terlihat sederhana', body:
        p('Ambil petugas loket bus antarkota. Dari balik kaca, pekerjaannya tampak seperti menerima uang dan memberi tiket.') +
        iceberg('Menjual satu tiket bus', 'Semua ini dikerjakan sambil menjawab orang berikutnya di antrean.', 'Uang masuk, tiket keluar',
          'Mengingat bus mana yang sering terlambat', 'Menahan dua kursi untuk rombongan yang belum datang', 'Menaksir penumpang mana yang akan turun di tengah jalan', 'Menenangkan orang yang ketinggalan bus', 'Mencocokkan uang dengan catatan di akhir giliran') +
        p('Kalau diterjemahkan ke bahasamu, orang itu mengelola sumber daya terbatas, menangani pemesanan yang belum pasti, dan melakukan pencocokan data di bawah tekanan. Ia hanya tidak pernah menamainya begitu.') +
        p('Coba lakukan pembongkaran yang sama pada satu pekerjaan yang kamu lihat setiap hari, misalnya penjual sayur keliling atau petugas parkir. Tulis tiga hal yang harus ia putuskan tanpa bantuan catatan. Latihan pendek ini lebih ampuh daripada menasihati diri untuk rendah hati, karena rasa hormatnya tumbuh dari sesuatu yang kamu lihat sendiri.') },
      { id: 'kenapa', title: 'Kenapa anggapan awal ini berpengaruh', body:
        p('Nada bicara jarang bisa dipalsukan. Kalau di dalam hati kamu menganggap pendengarmu lambat, hal itu bocor lewat jeda yang terlalu panjang, senyum yang terlalu sabar, dan contoh yang terlalu kekanak-kanakan.',
          'Sebaliknya, saat kamu menganggap mereka ahli di bidang lain, beberapa hal berubah dengan sendirinya:') +
        hub('Kalau kamu bicara kepada sesama ahli', 'Satu anggapan di tengah mengubah banyak kebiasaan di sekelilingnya.', 'Mereka ahli', 'di bidang yang lain',
          ['Contohmu', 'Diambil dari pekerjaan mereka'],
          ['Pertanyaanmu', 'Mencari pengetahuan, tidak menguji'],
          ['Risiko', 'Disebut terus terang'],
          ['Istilah', 'Diartikan sekali, lalu boleh dipakai']) +
        p('Baris terakhir sering mengejutkan. Orang dewasa tidak keberatan belajar kata baru, asal artinya diberikan dan kata itu memang akan dipakai lagi.') +
        p('Artinya juga harus diberikan tanpa nada mengajar. Cukup selipkan sekali, lalu lanjutkan.') },
      { id: 'lain', title: 'Contoh dari arah sebaliknya', body:
        p('Prinsip yang sama terasa jelas ketika kamu yang menjadi pendatang. Perawat berkata kepada keluargamu, “Pasien puasa mulai jam sepuluh malam. Kalau ada makanan di lambung waktu dibius, bisa naik dan masuk ke paru-paru.”',
          'Ia tidak memakai istilah aspirasi. Ia juga tidak berkata, “Pokoknya jangan makan ya, nanti bahaya.” Kalimat pertamanya memperlakukanmu sebagai orang yang bisa memahami sebab dan akibat. Kalimat kedua memperlakukanmu sebagai anak kecil.',
          'Kamu bisa merasakan bedanya, meskipun kedua kalimat sama-sama bebas istilah. Jadi menghindari istilah saja belum cukup. Anggapan di belakangnya ikut terdengar.') +
        p('Bayangkan perawat itu bertanya kepadamu, “Ada obat rutin yang diminum?” Ia memerlukan pengetahuan yang hanya kamu punya. Percakapan antara dua ahli selalu berjalan dua arah: satu tahu tubuh secara umum, satu tahu tubuhnya sendiri. Hubunganmu dengan pengguna juga begitu. Kamu tahu sistemnya, mereka tahu hari Senin di tempat kerjanya.',
          'Maka ukuran sederhana untuk penjelasanmu adalah berapa kali kamu bertanya. Kalau sepanjang pertemuan kamu tidak membutuhkan apa pun dari mereka, mungkin anggapan lama masih bekerja diam-diam.') },
      { id: 'patah', title: 'Di mana prinsip ini bisa meleset', body:
        p('Ada dua cara menyalahgunakannya. Yang pertama: menganggap semua orang ahli, lalu berhenti menerjemahkan. “Mereka pintar kok, pasti nanti paham.” Menghormati kemampuan orang tidak menggantikan usahamu untuk memilih kata.',
          'Yang kedua: menebak keahlian mereka dan memaksakan contoh dari sana. Berbicara kepada petani dengan perumpamaan sawah padahal kamu tidak mengerti sawah bisa terdengar menggelikan, bahkan merendahkan. Lebih aman bertanya dulu.') +
        table(['Yang ingin kamu tahu', 'Pertanyaan yang jujur'],
          ['Apa yang rumit di pekerjaannya', '“Bagian mana yang paling sering salah dikerjakan orang baru?”'],
          ['Apa yang sudah ia ketahui', '“Selama ini kalau datanya beda, biasanya dicek ke mana?”'],
          ['Kata yang ia pakai', '“Di sini menyebutnya apa?”']) },
      { id: 'pakai', title: 'Memakainya sebelum bertemu', body:
        p('Sebelum pertemuan berikutnya, tulis satu kalimat di bagian atas catatanmu: “Orang ini setiap hari menangani ....” Isi dengan hal rumit yang kamu tahu ia kerjakan. Kalau kamu tidak bisa mengisinya, jadikan itu pertanyaan pertamamu di ruangan.',
          'Kalimat itu kecil dan tidak perlu dibacakan. Gunanya untuk menata kepalamu sendiri, supaya yang masuk ke ruangan adalah dua orang ahli yang masing-masing membawa separuh jawaban.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w43-10-mitos-kalau-bingung-tambah-penjelasan',
    title: 'Mitos: Kalau Mereka Bingung, Tambah Penjelasannya',
    excerpt: 'Melihat kening berkerut, kita menambah halaman, panah, dan latar belakang. Kebingungannya ikut bertambah. Coba arah sebaliknya: berhenti lalu kurangi.',
    tags: ['Komunikasi', 'Presentasi'],
    lead: 'Seseorang tersesat di gang sempit. Kamu tidak menolongnya dengan membacakan peta seluruh kota, sejelas apa pun petanya.',
    sections: [
      { id: 'refleks', title: 'Refleks yang terasa bertanggung jawab', body:
        p('Kamu menjelaskan jadwal pengiriman otomatis kepada admin gudang. Keningnya berkerut. Tanpa berpikir kamu menambahkan, “Jadi begini, sebenarnya sistemnya ada dua lapis. Dulu waktu pertama dibuat...”',
          'Refleks itu berasal dari niat baik. Kamu mengira ada informasi yang kurang, dan kamu punya banyak. Menambah juga terasa seperti bekerja lebih keras demi pendengar.',
          'Pengalaman di sekolah memperkuatnya. Jawaban ujian yang panjang sering mendapat nilai lebih baik, dan dokumen yang tebal terlihat lebih serius.') },
      { id: 'kenapa', title: 'Apa yang sebenarnya kurang', body:
        p('Orang yang bingung biasanya kekurangan satu hal: titik tempat ia bisa berpijak. Kalimat baru yang datang tanpa pijakan akan menumpuk di atas kalimat lama yang juga belum punya tempat.',
          'Setiap tambahan juga membawa kata baru. Kata baru meminta penjelasan baru. Kamu berangkat dengan satu hal yang belum jelas, dan lima menit kemudian ada empat.') +
        cycle('Lingkaran tambah-menambah', 'Lingkaran ini berhenti kalau salah satu orang berhenti bicara. Sebaiknya itu kamu.', 'Bingung',
          ['Kening berkerut.', 'Kamu mengira informasinya kurang.'],
          ['Kamu menambah.', 'Latar belakang, istilah, pengecualian.'],
          ['Beban naik.', 'Lebih banyak hal yang harus diingat sekaligus.'],
          ['Benangnya putus.', 'Pertanyaan awal ikut terlupakan.']) +
        p('Kamu bisa merasakannya saat bertanya arah di kota asing. Jawaban “ikuti jalan ini sampai ketemu masjid” langsung bisa dipakai. Jawaban berisi tujuh belokan membuatmu mengangguk, lalu bertanya lagi kepada orang berikutnya di tikungan pertama.') },
      { id: 'harga', title: 'Yang ikut terbayar', body:
        receipt('Struk satu penjelasan yang diperpanjang', 'Tidak ada angka di sini, karena biayanya jarang terasa di hari yang sama.', 'satu rapat ulang',
          ['Halaman tambahan', 'waktu semua orang'],
          ['Tiga istilah baru', 'tiga kebingungan baru'],
          ['Riwayat sistem', 'inti yang tenggelam'],
          ['Nada makin cepat', 'orang makin segan menyela']) +
        p('Ada biaya lain yang lebih halus. Penjelasan yang terus memanjang mengirim pesan bahwa masalahnya menakutkan. Admin gudang tadi mungkin sebenarnya hanya perlu tahu bahwa pesanan setelah pukul tiga berangkat besok. Sekarang ia pulang dengan kesan bahwa sistem pengirimannya rapuh.') +
        p('Kesan itu lalu menyebar. Ia akan bercerita kepada kurir bahwa pengirimannya “lagi ruwet”, dan besok kamu menerima pertanyaan dari orang yang bahkan tidak hadir.') },
      { id: 'kurangi', title: 'Kurangi sampai ada yang berkata “oh, yang itu”', body:
        p('Begitu melihat kening berkerut, lakukan tiga hal ini secara berurutan:') +
        ol(b('Berhenti.') + ' Selesaikan kalimatmu, lalu diam sebentar. Beri pendengarmu waktu untuk menyusul.',
          b('Sebut satu kejadian yang pernah mereka alami.') + ' “Ingat paket Jumat sore yang baru dijemput Senin?” Ini memberi pijakan dari ingatan mereka sendiri.',
          b('Tambahkan satu hal saja.') + ' “Itu terjadi karena pesanan setelah pukul tiga otomatis masuk jadwal besok, dan Sabtu tidak ada kurir.”') +
        chat('Penjelasan yang dikurangi', 'Dua kalimat darimu, dan admin gudang mulai menyumbang bahan.',
          { who: 'Kamu', text: 'Ingat paket Jumat sore yang baru dijemput Senin?', me: true },
          { who: 'Admin gudang', text: 'Oh, yang itu! Pembelinya telepon terus.' },
          { who: 'Kamu', text: 'Nah, lewat jam tiga, pesanan masuk jadwal hari kerja berikutnya.', me: true },
          { who: 'Admin gudang', text: 'Pantas. Jumat kita selalu selesai kemas jam empat.' }) +
        p('Kalimat terakhir itu tidak ada di dokumenmu mana pun. Ia muncul karena ada ruang untuk bicara.') +
        p('Kalau tidak ada kejadian yang mereka kenali, tunjukkan satu contoh kecil saat itu juga. Buat satu pesanan pukul tiga lewat lima di layar, lalu minta admin gudang membaca tanggal berangkatnya. Satu contoh yang dilihat sendiri bisa menggantikan banyak kalimat.',
          'Hal yang kamu tahan jangan dibiarkan hilang. Tulis di kertas sebagai daftar “kalau ditanya”. Dengan begitu kamu tenang karena tidak melupakannya, dan pendengar tenang karena belum harus menanggungnya.') },
      { id: 'benar', title: 'Kapan menambah memang tepat', body:
        p('Mitos ini punya sisi benarnya. Tambahkan penjelasan ketika orangnya sudah berpijak dan meminta lebih: “Kalau dua gudang, bagaimana?” Pertanyaan yang spesifik adalah undangan, dan kamu boleh menjawab panjang.',
          'Menambah juga perlu ketika kamu sadar ada syarat penting yang belum disebut. Kalau jadwal itu berbeda pada hari libur nasional, admin gudang harus tahu, walaupun ia belum bertanya.',
          'Dokumen tertulis pun berbeda dari percakapan. Orang bisa melompat dan kembali ke bagian yang ia perlukan. Panduan yang lengkap baik untuk disimpan. Yang bermasalah adalah membacakan panduan lengkap kepada orang yang belum menemukan halaman pertamanya.') },
      { id: 'ukur', title: 'Ukuran yang bisa kamu pakai', body:
        p('Setelah penjelasan berikutnya, ingat-ingat siapa yang lebih banyak bicara di lima menit terakhir. Kalau kamu, mungkin kamu sedang menambah. Kalau mereka, kamu sedang di jalan yang benar.',
          'Kebingungan orang lain memang memancing kita untuk berbuat sesuatu. Kadang hal paling berguna yang bisa kamu lakukan adalah membuang dua kalimat dan menunggu.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w43-11-pinjam-pola-menjelaskan-orang-dapur',
    title: 'Terlihat, Terkena, Tindakan: Pola Tiga Kalimat',
    excerpt: 'Orang lapangan mengajari orang baru dengan tiga bagian yang sama. Pinjam polanya, lalu tulis ulang satu penjelasan teknismu dalam tiga kalimat saja.',
    tags: ['Menulis', 'Komunikasi'],
    lead: '“Kuahnya jadi berbutir. Pembeli kira basi. Kecilkan api, aduk terus.” Tiga kalimat pendek, dan orang baru sudah bisa dibiarkan memegang panci sendirian.',
    sections: [
      { id: 'pola', title: 'Polanya', body:
        p('Kalau kamu mendengarkan orang lapangan mengajar, kalimatnya hampir selalu menyentuh tiga hal: apa yang akan terlihat, siapa yang terkena, dan apa yang harus dilakukan.') +
        anatomy('Nasihat dari depan kompor', 'Setiap bagian menjawab pertanyaan yang berbeda di kepala orang baru.',
          ['Kuahnya jadi berbutir.', 'Terlihat: tanda yang bisa dikenali tanpa alat.'],
          ['Pembeli kira basi.', 'Terkena: alasan kenapa ini perlu dipedulikan.'],
          ['Kecilkan api, aduk terus.', 'Tindakan: hal yang bisa dilakukan sekarang.']) +
        p('Bagian yang tidak disebut juga menarik. Tidak ada sebab ilmiahnya, dan tidak ada riwayat resepnya. Kalau orang baru bertanya kenapa, barulah itu diceritakan.') },
      { id: 'kumpul', title: 'Langkah 1: kumpulkan satu contoh asli', body:
        p('Sebelum menulis punyamu, dengarkan dulu satu contoh dari orang di luar bidangmu. Tukang las, penjahit, guru renang, atau tetanggamu yang mengajari anaknya naik motor. Tulis kalimatnya apa adanya, lalu tandai mana yang terlihat, terkena, dan tindakan.',
          'Latihan ini sebentar saja, tetapi membantu telingamu menangkap iramanya. Kalimat orang lapangan pendek, memakai kata kerja, dan hampir tidak pernah dimulai dengan “jadi secara garis besar”.') +
        p('Sebagai pemanasan, coba tandai nasihat penjahit ini: “Kalau benangnya terlalu kencang, kainnya mengerut. Pelanggan mengira ukurannya salah. Kendurkan sedikit, coba di kain sisa dulu.” Ketiga bagiannya ada, dan urutannya sama. Penjahit itu juga menambahkan cara mencoba dengan aman, sesuatu yang layak kamu tiru.') },
      { id: 'mentah', title: 'Langkah 2: ambil satu penjelasan teknis', body:
        p('Contoh yang akan kita kerjakan datang dari usaha penatu. Aplikasinya mencetak label untuk tiap kantong pakaian, dan kamu pernah menulis penjelasan ini untuk para pegawai:') +
        quote('“Printer label menggunakan koneksi Bluetooth yang dapat mengalami disconnect ketika perangkat masuk ke mode hemat daya. Dalam kondisi tersebut, job cetak akan masuk ke antrean dan dieksekusi setelah koneksi pulih, sehingga berpotensi terjadi duplikasi apabila pengguna melakukan cetak ulang.”') +
        p('Semua kalimatnya benar. Pegawai yang membacanya sambil memegang tumpukan pakaian basah tidak akan sampai ke kata “duplikasi”.') },
      { id: 'isi', title: 'Langkah 3: isi tiga kotak', body:
        table(['Kotak', 'Pertanyaan pemandu', 'Isinya'],
          ['Terlihat', 'Apa yang tampak di layar, kertas, atau meja?', 'Labelnya tidak keluar, lampu printer mati'],
          ['Terkena', 'Siapa yang repot, dan bagaimana?', 'Kalau ditekan lagi, nanti keluar dua label, lalu pakaian orang bisa tertukar'],
          ['Tindakan', 'Satu gerakan apa yang benar?', 'Nyalakan printernya, tunggu. Jangan tekan cetak lagi']) +
        p('Kotak kedua biasanya paling lama diisi. Kalau kamu hanya menulis “pengguna terganggu”, teruskan bertanya: terganggu bagaimana, siapa yang marah, kepada siapa? Di penatu, akibat yang ditakuti semua orang adalah kemeja milik pelanggan lain.') +
        p('Untuk kotak ketiga, tulis tindakan yang boleh dilakukan orang itu. “Hubungkan ulang perangkat lewat pengaturan” mungkin benar, tetapi pegawai penatu belum tentu memegang akses atau waktunya. Kalau tindakan yang tepat hanya bisa dilakukan olehmu, tuliskan siapa yang harus dihubungi dan apa yang dikerjakan sambil menunggu.') },
      { id: 'tulis', title: 'Langkah 4: jadikan tiga kalimat', body:
        vs('Sebelum dan sesudah', 'Versi awal', 'Versi tiga kalimat',
          ['Bluetooth mengalami disconnect', 'Kalau label tidak keluar dan lampu printer mati, printernya tidur.'],
          ['Berpotensi terjadi duplikasi', 'Kalau kamu tekan cetak lagi, nanti keluar dua label dan pakaian bisa tertukar.'],
          ['Dieksekusi setelah koneksi pulih', 'Tekan tombol nyala, tunggu, labelnya keluar sendiri.']) +
        p('Bacakan keras-keras. Kalau napasmu habis sebelum titik, kalimatnya masih terlalu panjang. Kalau terdengar seperti brosur, ganti kata bendanya dengan kata kerja.',
          'Lalu tempel hasilnya di dekat printer. Tiga kalimat itu muat di selembar kertas kecil, dan orang yang membutuhkannya sedang berdiri tepat di sana. Tempat membaca sering menentukan apakah sebuah penjelasan berguna.') +
        p('Coba juga membacakannya kepada satu pegawai sambil ia bekerja. Kalau ia harus berhenti melipat untuk mencerna kalimatmu, potong lagi.') },
      { id: 'periksa', title: 'Langkah 5: periksa sebelum dibagikan', body:
        checks('Tiga kalimatmu sudah siap kalau',
          'Kalimat pertama bisa dibuktikan dengan mata atau telinga.',
          'Kalimat kedua menyebut orang, bukan “sistem” atau “proses”.',
          'Kalimat ketiga berisi satu tindakan yang bisa langsung dilakukan.',
          'Tidak ada istilah yang perlu dijelaskan lagi.',
          'Orang yang belum pernah melihat alatnya bisa menebak keadaannya.') +
        p('Ada batasnya. Pola ini cocok untuk petunjuk kerja dan peringatan. Untuk keputusan yang punya beberapa pilihan, kamu masih perlu menyebutkan harga tiap pilihan. Dan kalau sebuah tindakan berbahaya, seperti menghapus data atau membuka mesin, sebab di baliknya perlu ikut disebut supaya orang tidak mengambil jalan pintas.',
          'Lalu ajukan satu pertanyaan kepada dirimu yang agak tidak nyaman: kenapa tombol cetak masih bisa ditekan dua kali? Kadang penjelasan yang bagus menunjukkan bahwa layarnya yang perlu diperbaiki.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w43-12-siapa-penjelas-terbaik-dalam-hidupmu',
    title: 'Siapa Penjelas Terbaik yang Pernah Kamu Temui?',
    excerpt: 'Mungkin guru, nenek, atau montir di ujung jalan. Bongkar kenapa penjelasannya masih kamu ingat, lalu pinjam satu kebiasaannya untuk pekerjaanmu.',
    tags: ['Refleksi', 'Belajar'],
    lead: 'Ada satu penjelasan yang masih kamu ingat bertahun-tahun kemudian, lengkap dengan tempat dan nada suaranya. Sementara presentasi bulan lalu sudah hilang dari kepala.',
    sections: [
      { id: 'orang', title: 'Pilih orangnya dulu', body:
        p('Pikirkan satu orang yang pernah membuat hal rumit tiba-tiba terasa masuk akal. Ia tidak harus pandai bicara di depan umum. Mungkin tukang ledeng yang menerangkan kenapa air di lantai atas mengecil, atau bibi yang mengajarimu menghitung laba warung.',
          'Tulis namanya, tempatnya, dan apa yang ia jelaskan. Kalau ada beberapa, ambil yang pertama muncul. Ingatan yang datang lebih dulu biasanya menyimpan sesuatu.') +
        p('Boleh juga orang yang hanya kamu temui sekali, seperti petugas loket yang sabar menerangkan formulir pada hari yang melelahkan.',
          'Lama perkenalan tidak menentukan apa pun di sini.') },
      { id: 'kalimat', title: 'Apa kalimat yang masih kamu ingat?', body:
        p('Coba tulis kalimatnya sedekat mungkin dengan aslinya. Lalu perhatikan apa yang membuatnya menempel.') +
        table(['Kalau yang kamu ingat adalah...', 'Kemungkinan kekuatannya'],
          ['Benda yang ia pegang atau tunjuk', 'Ia memberi matamu sesuatu untuk dipegang'],
          ['Satu kejadian yang ia ceritakan', 'Ia memberi urutan dan akibat'],
          ['Pertanyaan yang ia ajukan kepadamu', 'Ia membuatmu menemukan jawabannya sendiri'],
          ['Gambar coretan di kertas bekas', 'Ia membuang semua yang tidak perlu'],
          ['Rasa tidak dihakimi', 'Ia membuat salah terasa aman']) +
        p('Baris terakhir tidak ada hubungannya dengan teknik menjelaskan, tetapi sering muncul dalam ingatan orang. Kita belajar lebih mudah dari orang yang tidak membuat kita merasa bodoh.') +
        p('Kalau kamu kesulitan mengingat kalimatnya, ingat apa yang kamu lakukan sesudahnya. Mungkin kamu mulai memisahkan uang modal, atau berani membuka keran sendiri. Perubahan perilaku itu bukti yang lebih kuat daripada hafal ucapannya. Penjelasan yang baik kadang menghilang, sedangkan kebiasaannya tinggal.') },
      { id: 'buang', title: 'Apa yang tidak ia katakan?', body:
        p('Pertanyaan ini lebih sulit, dan lebih banyak mengajarkan. Penjelas yang baik pasti tahu lebih banyak daripada yang ia sampaikan. Apa yang ia tahan?',
          'Tukang ledeng tadi tidak menyebut satuan tekanan. Bibi di warung tidak menyinggung penyusutan. Mereka mungkin tidak tahu istilahnya, atau tahu dan memilih diam karena kamu belum memerlukannya. Hasilnya sama: kamu pulang membawa satu hal yang bisa dipakai.',
          'Sekarang bandingkan dengan dirimu. Terakhir kali menjelaskan pekerjaanmu, adakah sesuatu yang sengaja tidak kamu sebutkan? Kalau tidak ada, mungkin kamu menyerahkan tugas memilah kepada pendengarmu.') +
        p('Coba tulis tiga hal yang menurutmu ia ketahui tetapi tidak disampaikan kepadamu. Lalu tanyakan apakah kamu akan lebih terbantu seandainya mendengarnya saat itu. Untuk sebagian besar orang jawabannya tidak. Dari situ kamu bisa melihat bahwa menahan rincian adalah bentuk perhatian, selama pintu untuk bertanya tetap dibuka.') },
      { id: 'banding', title: 'Letakkan dirimu di sebelahnya', body:
        p('Beri nilai kasar untuk dirimu sendiri pada kebiasaan berikut. Gambar di bawah hanya contoh isian, supaya kamu bisa membuat versimu di kertas.') +
        dots('Contoh isian satu orang', 'Buat versimu sendiri. Cari baris terlemah yang paling mudah dinaikkan.',
          ['Memakai contoh dari hidup pendengar', 2, 'Masih sering memakai contoh dari kantor.'],
          ['Berhenti dan menunggu', 1, 'Hening terasa tidak nyaman.'],
          ['Memakai benda atau coretan', 2, 'Hanya kalau ada papan tulis.'],
          ['Menahan rincian', 3, 'Sudah lebih baik dalam tulisan.'],
          ['Ramah pada pertanyaan dasar', 4, 'Senang ditanya.']) +
        p('Jangan memperbaiki semua barisnya. Dua hal yang naik sedikit akan lebih terasa daripada lima hal yang hanya diniatkan.') +
        p('Supaya penilaianmu tidak terlalu murah hati, minta satu rekan mengisi daftar yang sama tentang dirimu. Selisih kedua isian itu lebih menarik daripada angkanya. Kalau kamu memberi empat pada “ramah pada pertanyaan dasar” dan rekanmu memberi dua, tanyakan kejadian yang ia ingat, lalu dengarkan tanpa membela diri.') },
      { id: 'baca', title: 'Apa kata jawabanmu', body:
        ul(b('Kamu ingat orangnya, tetapi tidak ingat isinya.') + ' Yang kamu kagumi mungkin sikapnya. Mulailah dari sana: sabar, tidak menyindir, mau mengulang.',
          b('Kamu ingat isinya dengan rinci.') + ' Bagus, kamu punya contoh pola. Tulis ulang satu penjelasanmu dengan pola yang sama.',
          b('Kamu tidak menemukan siapa pun.') + ' Mungkin kamu terbiasa belajar sendiri dari bacaan. Itu bisa membuatmu lupa bahwa orang lain memerlukan percakapan. Perhatikan lebih dekat ketika mereka bingung.',
          b('Orang itu kamu sendiri, menurut orang lain.') + ' Tanyakan kepada mereka kenapa. Jawabannya sering berbeda dari dugaanmu.') },
      { id: 'langkah', title: 'Satu langkah: pinjam satu kebiasaannya', body:
        p('Pilih satu kebiasaan orang itu dan pakai pada penjelasanmu berikutnya. Satu saja. Kalau ia selalu mencari benda di sekitar, bawalah benda. Kalau ia bertanya lebih dulu, mulailah dengan bertanya.',
          'Setelahnya, catat apakah ada yang berubah di wajah pendengarmu. Kebiasaan pinjaman biasanya terasa kaku pada percobaan pertama, dan itu tidak apa-apa.',
          'Kalau orangnya masih bisa dihubungi, beri tahu dia. Katakan bahwa kamu masih ingat penjelasannya. Penjelas yang baik jarang tahu bahwa kalimatnya bertahan selama itu, dan kabar kecil semacam ini layak sampai kepadanya.') },
    ],
  },
];
