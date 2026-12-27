import { p, ul, ol, b, c, h3, pre, quote, table, vs, checks, story, chat, iceberg, screens, dots, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w46-01-diminta-memeriksa-kode-pertama-kali',
    title: 'Namamu Tertulis di Kolom Reviewer, Lalu Apa?',
    excerpt: 'Selama ini kodemu yang diperiksa. Hari ini kamu yang diminta memeriksa. Kenali apa yang sebenarnya diharapkan darimu, dan dari mana mulai.',
    tags: ['Code Review', 'Kerja Tim'],
    lead: 'Berbulan-bulan kamu berada di sisi yang menunggu komentar. Lalu satu notifikasi menukar kursinya, tanpa ada yang menjelaskan apa tugas orang yang duduk di sana.',
    sections: [
      { id: 'kursi', title: 'Kursinya bertukar', body:
        p('Notifikasinya pendek: seorang rekan memintamu memeriksa perubahannya. Fiturnya daftar “Segera jatuh tempo” di aplikasi perpustakaan kota, sekitar seratus baris. Di keterangannya tertulis bahwa ini fitur pertamanya, dan ia berharap mendapat masukan.',
          'Kamu membaca dari atas ke bawah. Namanya jelas, susunannya masuk akal, dan beberapa menit kemudian kamu sampai di baris terakhir. Tidak ada yang mengganjal. Anehnya, justru itu yang membuatmu gelisah. Masa secepat ini?',
          'Kegelisahan itu wajar. Saat menulis kode, kamu tahu kapan pekerjaanmu selesai: fiturnya berjalan. Saat memeriksa kode orang lain, tidak ada tanda yang sejelas itu. Kamu diberi satu tombol hijau dan harus memutuskan sendiri kapan pantas menekannya.') },
      { id: 'diminta', title: 'Yang sebenarnya diminta darimu', body:
        p('Kata “review” terdengar seperti ujian, jadi mudah sekali membayangkan dirimu sebagai penguji. Padahal rekanmu tidak menunggu nilai. Ia menunggu sepasang mata kedua sebelum kodenya dipakai orang.',
          'Ada tiga hal yang bisa diberikan oleh mata kedua itu:') +
        ul(b('Kepastian bahwa fiturnya bekerja.') + ' Penulisnya sudah mencoba dengan cara yang ia pikirkan. Kamu mencoba dengan cara yang tidak ia pikirkan.',
          b('Kepastian bahwa kodenya bisa dirawat orang lain.') + ' Kamu orang pertama yang membacanya tanpa ikut menulisnya. Kalau kamu tersesat, orang berikutnya juga akan tersesat.',
          b('Pengetahuan yang menyebar.') + ' Setelah kamu memeriksanya, ada dua orang yang mengerti bagian itu. Kalau salah satunya cuti, pekerjaan tidak berhenti.') +
        p('Perhatikan bahwa “menemukan kesalahan” tidak ada di daftar itu sebagai tujuan. Kesalahan yang ketemu adalah hasil sampingan yang bagus dari pemeriksaan yang sungguh-sungguh. Kalau tidak ada yang ketemu, ketiga hal tadi tetap kamu berikan.') },
      { id: 'layar', title: 'Yang tidak tampak di layar perbandingan', body:
        p('Halaman review menampilkan baris yang berubah, merah dan hijau. Tampilan itu sangat berguna sekaligus menyesatkan, karena ia membuatmu merasa sudah melihat semuanya.') +
        iceberg('Seratus baris di layar review', 'Contoh untuk daftar buku jatuh tempo. Bagian bawah tidak akan muncul di halaman perbandingan.', 'Baris yang ditambah dan dihapus',
          'Perilakunya saat dijalankan', 'Data yang kosong atau aneh', 'Kode lain yang memanggilnya', 'Alasan cara ini dipilih', 'Hal yang lupa ditulis') +
        p('Misalnya, daftar jatuh tempo itu menghitung selisih hari dengan jam di ponsel. Kodenya terbaca wajar. Baru ketika dijalankan menjelang tengah malam, buku yang jatuh tempo besok tertulis “hari ini”. Tidak ada baris merah yang memperingatkanmu.',
          'Hal yang lupa ditulis malah lebih sulit lagi. Tidak ada sorotan untuk penanganan error yang tidak pernah dibuat. Satu-satunya cara menemukannya adalah bertanya, “Kalau begini, apa yang terjadi?” lalu mencobanya.') },
      { id: 'mulai', title: 'Mulai dari maksudnya', body:
        p('Urutan yang paling menolong pemula adalah urutan yang kebalikan dari dorongan pertama. Tutup dulu daftar barisnya. Baca keterangan perubahan, lalu ucapkan dengan kalimatmu sendiri: setelah ini digabungkan, siapa bisa melakukan apa?',
          'Kalau kamu tidak bisa menyelesaikan kalimat itu, kamu sudah punya pertanyaan pertama yang sah. Kalau bisa, kamu punya ukuran. Setiap baris yang kamu baca setelahnya bisa dibandingkan dengan kalimat itu.') +
        fig('Dari maksud ke keputusan', 'Kodenya dibaca di langkah ketiga, setelah kamu tahu apa yang dicari.',
          row(node('Maksud', 'Siapa bisa apa?'), arr(), node('Jalankan', 'Lihat dengan mata sendiri', true), arr(), node('Baca kode', 'Cari sebabnya'), arr(), node('Putuskan', 'Setuju atau kembalikan'))) +
        p('Menjalankan fiturnya lebih dulu juga membuat pembacaanmu berubah. Kamu tidak lagi mengeja baris demi baris. Kamu mencari jawaban, misalnya mengapa buku yang sudah dikembalikan masih muncul di daftar.') +
        p('Kalau penulisnya masih baru, ada baiknya kamu juga bertanya bagian mana yang paling ia ragukan. Orang yang menulis kode biasanya tahu di mana ia menebak-nebak. Jawabannya menghemat waktumu dan memberi tahu dia bahwa ragu itu boleh diucapkan.') },
      { id: 'tanggung', title: 'Seberapa besar tanggung jawabmu', body:
        p('Ketakutan paling umum pada review pertama adalah “kalau ada bug yang lolos, itu salahku”. Sebagian benar: persetujuanmu berarti sesuatu. Namun review hanyalah satu dari beberapa jaring. Ada test, ada percobaan penulisnya, ada pemantauan setelah rilis. Tidak satu pun rapat sempurna.',
          'Yang bisa kamu janjikan adalah kejujuran tentang apa yang sudah diperiksa. “Aku sudah mencoba daftar kosong dan buku yang telat. Bagian pengiriman email belum kupahami, tolong diperiksa orang lain juga.” Kalimat ini jauh lebih aman daripada persetujuan bisu, sebab semua orang tahu di mana lubangnya.',
          'Kalau perubahannya menyangkut pembayaran, hak akses, atau penghapusan data, dan kamu merasa belum sanggup menilainya, katakan. Meminta orang kedua untuk bagian itu termasuk cara memeriksa yang bertanggung jawab.') +
        quote('Tugas pertamamu sebagai reviewer sederhana: pastikan setidaknya satu orang selain penulisnya sudah melihat fitur itu berjalan.') +
        p('Sisanya, seperti cara menulis komentar dan memilih mana yang penting, bisa dipelajari sambil jalan. Buka fiturnya dulu.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w46-02-empat-menit-dan-tombol-setujui',
    title: 'Selesai dalam Empat Menit, Pantaskah Disetujui?',
    excerpt: 'Kodenya rapi, tidak ada yang aneh, dan kursormu sudah di atas tombol hijau. Kenali keraguan itu dan pakai sepuluh menit berikutnya dengan baik.',
    tags: ['Code Review', 'Pengujian'],
    lead: 'Kursormu bergerak ke tombol Setujui, berhenti, lalu mundur lagi. Tidak ada yang salah di layar. Yang mengganggu hanya jam di pojoknya.',
    sections: [
      { id: 'momen', title: 'Kursor yang ragu', body:
        p('Permintaannya datang setelah makan siang: periksa perubahan di aplikasi antrean klinik. Pasien sekarang bisa melihat perkiraan jam dipanggil. Kamu membaca semuanya dalam empat menit. Tidak ada nama yang membingungkan, tidak ada yang tampak berbahaya.',
          'Lalu muncul suara kecil. Kalau kamu setuju sekarang, orang akan melihat jarak waktunya. Diminta pukul 13.05, disetujui pukul 13.09. Apa kata mereka?',
          'Kamu pun kembali ke baris pertama. Coba perhatikan apa yang kamu cari pada putaran kedua ini, karena di sanalah masalahnya.') },
      { id: 'dua-ragu', title: 'Dua keraguan yang bercampur', body:
        p('Keraguanmu berisi dua hal yang rasanya sama. Yang pertama soal kode: “Mungkin ada yang terlewat.” Yang kedua soal dirimu: “Mungkin aku terlihat asal-asalan.” Keduanya mendorongmu membaca ulang, tetapi mengarah ke tempat yang berbeda.') +
        vs('Keraguan mana yang sedang bekerja?', 'Soal penampilanmu', 'Soal kodenya',
          ['Ingin menambah menit', 'Ingin menambah percobaan'],
          ['Mencari sesuatu, apa pun, untuk ditulis', 'Mencari jawaban atas satu kekhawatiran'],
          ['Berhenti saat sudah cukup lama', 'Berhenti saat pertanyaannya terjawab'],
          ['Hasilnya komentar kecil', 'Hasilnya catatan apa yang dicoba']) +
        p('Membaca ulang karena alasan pertama hampir tidak pernah menemukan apa-apa. Mata yang sama, urutan yang sama, dan asumsi yang sama akan melewati tempat yang sama. Empat menit kedua hanya menambah durasi.') +
        p('Keduanya boleh hadir bersamaan. Kamu tidak harus menunggu sampai tidak peduli pada pendapat orang. Cukup pilih yang mana yang memegang kemudi. Kalau yang memegang kemudi adalah kekhawatiran soal kode, kamu akan bertanya, “Apa yang belum kulihat?” Pertanyaan itu bisa dijawab dalam beberapa menit, sedangkan “apakah aku terlihat teliti?” tidak pernah ada ujungnya.') },
      { id: 'tanda', title: 'Tanda bahwa kamu baru membaca', body:
        p('Sebelum memutuskan, periksa keadaanmu sendiri. Kamu kemungkinan besar baru membaca kalau:') +
        ul('Kamu bisa menyebut nama fungsinya, tetapi tidak bisa menceritakan apa yang dilihat pasien di layar.',
          'Satu-satunya keadaan yang kamu bayangkan adalah antrean normal dengan beberapa orang.',
          'Kamu belum tahu apa yang tampil ketika kliniknya belum buka atau dokternya batal datang.',
          'Kamu tidak punya satu kalimat pun untuk ditulis setelah kata “disetujui”.') +
        p('Tanda terakhir yang paling jujur. Kalau tidak ada yang bisa kamu laporkan, berarti memang belum ada yang kamu lakukan selain melihat.') +
        p('Tidak perlu semua tanda cocok. Satu saja sudah cukup untuk menunda klik beberapa menit, sebab biaya menundanya kecil sekali dibandingkan dengan pasien yang datang pada jam yang keliru.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Daripada mengulang bacaan, pakai waktunya begini:') +
        story('Dari ragu ke yakin', 'Contoh pembagian waktu untuk perubahan kecil.',
          { at: 'Menit 0', title: 'Tutup layar kode', text: 'Ambil versi perubahannya, jalankan di ponsel atau laptop.' },
          { at: 'Menit 3', title: 'Coba yang biasa', text: 'Tiga pasien menunggu, perkiraan jam muncul berurutan.', tag: 'aman', mood: 'up' },
          { at: 'Menit 5', title: 'Coba yang kosong', text: 'Belum ada antrean. Layar menampilkan “dipanggil pukul Invalid Date”.', tag: 'temuan', mood: 'down' },
          { at: 'Menit 7', title: 'Coba yang putus', text: 'Sinyal dimatikan. Data lama tetap tampil dengan keterangan.', tag: 'aman', mood: 'up' },
          { at: 'Menit 9', title: 'Tulis hasilnya', text: 'Satu temuan dan dua keadaan yang aman.' }) +
        p('Perkiraan “Invalid Date” itu muncul karena rata-rata waktu layanan dihitung dari nol pasien, lalu hasil yang tidak berupa angka diubah menjadi jam. Baris pembagiannya sudah kamu baca dua kali dan dua-duanya tampak wajar. Ponsel memberitahumu dalam beberapa detik.') },
      { id: 'kirim', title: 'Apa pun hasilnya, tulis', body:
        p('Kalau percobaanmu menemukan sesuatu, sampaikan keadaan yang kamu coba dan apa yang muncul. Kalau tidak menemukan apa pun, setujui, lalu sebutkan percobaannya.') +
        chat('Dua akhir yang sama baiknya', 'Keduanya memberi tahu penulis apa yang sudah aman.',
          { who: 'Kamu, ada temuan', text: 'Saat antrean kosong, tertulis “Invalid Date”. Tiga pasien dan sinyal mati sudah aman.', me: true },
          { who: 'Kamu, tanpa temuan', text: 'Disetujui. Kucoba antrean kosong, tiga pasien, dan sinyal mati.', me: true }) +
        p('Persetujuan pukul 13.15 dengan catatan seperti ini tidak akan disangka asal-asalan. Orang berhenti memperhatikan durasi begitu ada isi yang bisa dibaca.') },
      { id: 'cepat', title: 'Saat empat menit memang cukup', body:
        p('Jangan jadikan kecepatan sebagai kesalahan. Mengganti nomor telepon klinik di halaman kontak, membetulkan ejaan, atau menghapus gambar yang tidak dipakai memang selesai dalam sekejap. Cocokkan nomornya, lihat halamannya, setujui.',
          'Patokannya: seberapa mudah akibatnya dikembalikan, dan siapa yang terkena kalau salah. Nomor telepon yang keliru perlu dicek teliti walau hanya satu baris, sebab pasien akan menghubunginya. Sebaliknya, dua ratus baris yang dihasilkan otomatis oleh alat pemformat mungkin cukup dipastikan sumbernya.',
          'Jadi lain kali kursormu mundur dari tombol hijau, jangan tanya apakah kamu sudah cukup lama. Tanya satu hal yang belum kamu lihat dengan mata sendiri, lalu lihatlah.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w46-03-mata-mengikuti-niat-penulis',
    title: 'Mata Mengikuti Niat, Program Mengikuti Perintah',
    excerpt: 'Kode bisa terbaca lancar sampai baris terakhir dan tetap memberi hasil keliru. Inilah mengapa membaca saja sering kalah oleh satu kali percobaan.',
    tags: ['Code Review', 'Cara Berpikir'],
    lead: 'Kamu pernah mengirim pesan yang salah ketik, padahal sudah dibaca dua kali. Otakmu membaca apa yang ingin kamu katakan. Hal yang sama terjadi saat membaca kode.',
    sections: [
      { id: 'contoh', title: 'Coba temukan salahnya', body:
        p('Potongan ini berasal dari aplikasi kantin sekolah. Aturannya: siswa yang belanja lebih dari lima kali dalam sebulan mendapat potongan, dan totalnya tidak boleh kurang dari nol.') +
        pre('function hitungTotal(harga, potongan, jumlahBelanja) {\n  const dapatPotongan = jumlahBelanja >= 5;\n  const total = dapatPotongan ? harga - potongan : harga;\n  return Math.min(total, 0);\n}') +
        p('Kalau kamu membacanya dengan kecepatan biasa, mungkin semuanya terdengar benar. Nama ' + c('dapatPotongan') + ' menjelaskan maksudnya. ' + c('Math.min') + ' dengan angka nol terdengar seperti “minimal nol”.',
          'Ada dua kesalahan di sana. “Lebih dari lima” ditulis sebagai “lima atau lebih”. Yang kedua lebih parah: ' + c('Math.min(total, 0)') + ' mengambil angka yang lebih kecil, sehingga nasi goreng seharga lima belas ribu menghasilkan total nol. Yang dibutuhkan adalah ' + c('Math.max') + '. Satu kali menjalankan dengan harga apa pun langsung membongkarnya.') },
      { id: 'mengapa', title: 'Mengapa mata tertipu', body:
        p('Kode yang baik ditulis supaya niatnya mudah ditangkap. Nama variabel, urutan baris, dan komentar semuanya bercerita tentang apa yang ' + b('ingin') + ' dilakukan penulisnya. Pembaca yang ramah akan mengikuti cerita itu dan mengisi celahnya sendiri.',
          'Komputer tidak membaca cerita. Ia menjalankan ' + c('min') + ' sebagai ' + c('min') + ', sekalipun semua petunjuk di sekitarnya meneriakkan sebaliknya. Jarak antara cerita dan perintah itulah tempat bug tinggal.',
          'Ada ironi kecil di sini. Semakin rapi kodenya, semakin lancar kamu membaca, dan semakin mudah kamu percaya. Kode yang berantakan setidaknya membuatmu melambat dan curiga.') +
        p('Hal ini berlaku untuk siapa pun, termasuk penulisnya sendiri. Ia malah pembaca yang paling mudah tertipu, karena niat itu lahir di kepalanya. Itulah alasan kita meminta orang lain memeriksa. Namun kalau orang lain itu juga hanya mengikuti ceritanya, kita mendapat dua orang dengan titik buta yang sama.') },
      { id: 'dua-alat', title: 'Dua alat dengan kegunaan berbeda', body:
        p('Ini tidak berarti membaca kode sia-sia. Membaca dan menjalankan menangkap jenis masalah yang berbeda, dan yang satu tidak menggantikan yang lain.') +
        table(['Yang ingin diketahui', 'Dibaca', 'Dijalankan'],
          ['Hasilnya benar untuk data biasa?', 'Sulit dipastikan', 'Langsung terlihat'],
          ['Layar kosong atau error masuk akal?', 'Sering terlewat', 'Langsung terlihat'],
          ['Ada jalur yang jarang terjadi?', 'Terlihat dari cabangnya', 'Hanya kalau dicoba'],
          ['Kunci rahasia ikut tersimpan?', 'Terlihat', 'Tidak tampak'],
          ['Orang lain bisa merawatnya?', 'Terlihat', 'Tidak tampak']) +
        p('Pola yang sering berhasil adalah bolak-balik. Jalankan, temukan sesuatu yang ganjil, baca kode untuk mencari sebabnya, lalu pakai pengetahuan itu untuk memilih percobaan berikutnya. Dari membaca kamu tahu ada batas di angka lima, jadi kamu mencoba empat, lima, dan enam.') +
        p('Urutannya bebas, selama keduanya terjadi. Ada orang yang nyaman membaca dulu supaya tahu apa yang perlu dicoba. Pemula biasanya lebih terbantu dengan menjalankan dulu, karena layar yang nyata memberi pegangan ketika barisnya terasa asing.') },
      { id: 'dapur', title: 'Resep yang terbaca lezat', body:
        p('Bayangkan seseorang menyodorkan resep bolu tulisan tangan dan bertanya apakah sudah benar. Kamu membacanya: tepung, gula, telur, garam, panggang. Urutannya masuk akal. Kamu mengangguk.',
          'Satu loyang kemudian ketahuan bahwa takaran garamnya tertulis dalam sendok makan. Matamu melewatinya karena kamu tahu bolu memang memakai garam sedikit, dan otakmu menganggap angkanya pasti sedikit. Lidah tidak punya anggapan seperti itu.',
          'Penyunting naskah juga mengenal gejala ini, sehingga mereka sering membaca keras-keras, dari kalimat terakhir, atau di kertas cetak. Tujuannya satu: merusak kelancaran supaya yang tertulis kembali terlihat.') },
      { id: 'teknik', title: 'Kalau terpaksa hanya membaca', body:
        p('Ada kalanya kamu tidak bisa menjalankan fiturnya, misalnya karena butuh perangkat khusus. Pinjam cara penyunting tadi:') +
        ul('Pilih satu nilai nyata, misalnya harga 15.000 dan belanja lima kali, lalu hitung baris demi baris di kertas.',
          'Tutup nama variabelnya dalam pikiranmu. Baca apa yang dilakukan operatornya, terutama ' + c('<') + ', ' + c('<=') + ', dan tanda seru.',
          'Baca dari hasil akhir mundur ke masukan. Tanyakan dari mana setiap nilai datang.',
          'Buka test-nya. Kalau tidak ada test untuk angka tepat di batas, minta satu.') +
        p('Lalu tulis di komentarmu bahwa kamu hanya membaca. Orang lain perlu tahu percobaan itu belum terjadi.') },
      { id: 'batas', title: 'Batas prinsip ini', body:
        p('Menjalankan pun punya titik buta. Kamu hanya melihat keadaan yang terpikir olehmu, di perangkatmu, dengan sinyalmu. Masalah yang muncul saat dua orang menekan tombol bersamaan jarang tertangkap oleh satu orang yang mengetuk layar. Celah keamanan juga bisa bersembunyi di balik layar yang tampak sempurna.',
          'Pakai konsep ini untuk memperbaiki satu kalimat di kepalamu. Setelah menggulir sampai akhir, yang baru kamu miliki adalah ' + b('dugaan') + ' bahwa kodenya benar. Dugaan itu sudah berharga. Ia tinggal dipertemukan dengan satu kenyataan sebelum kamu beri nama “sudah diperiksa”.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w46-04-reviewer-harus-paling-senior',
    title: 'Mata Baru Melihat yang Dianggap Biasa',
    excerpt: 'Banyak yang mengira hanya orang paling senior yang pantas mereview. Lihat apa yang hilang karena anggapan itu, dan kapan anggapan itu memang benar.',
    tags: ['Code Review', 'Kerja Tim'],
    lead: '“Aku baru dua bulan di sini, masa memeriksa kode orang yang sudah lima tahun?” Pertanyaan itu terdengar rendah hati, dan bisa membuat timmu kehilangan sesuatu.',
    sections: [
      { id: 'asal', title: 'Dari mana anggapan ini datang', body:
        p('Di sekolah, yang memeriksa selalu lebih tahu daripada yang diperiksa. Guru memberi nilai pada murid, tidak pernah sebaliknya. Wajar kalau pola itu terbawa ketika kita melihat kata “reviewer”.',
          'Pengalaman juga memang berguna. Orang yang pernah melihat basis data macet pada hari gajian akan langsung mengenali kueri yang berbahaya. Tidak heran tim cenderung mengarahkan semua permintaan review kepada satu atau dua orang yang paling lama bekerja.',
          'Jadi mitos ini lahir dari pengamatan yang benar, lalu ditarik terlalu jauh. Dari “senior melihat risiko besar” menjadi “selain senior tidak melihat apa-apa”.') },
      { id: 'harga', title: 'Harga yang dibayar tim', body:
        p('Kalau hanya satu orang yang boleh memeriksa, antreannya terbentuk di depan mejanya. Perubahan kecil menunggu berhari-hari, atau disetujui terburu-buru karena sudah ada belasan yang lain. Saat orang itu cuti, semuanya berhenti atau semuanya lolos.',
          'Ada harga yang lebih pelan terasa. Anggota baru tidak pernah berlatih menilai kode. Setahun kemudian tim mengeluh tidak punya reviewer lain, padahal tidak ada yang pernah diberi kesempatan.') +
        dots('Siapa cenderung melihat apa', 'Penilaian kasar dalam kata, bukan hasil pengukuran.',
          ['Lama: risiko data dan beban', 5, 'Pernah mengalami akibatnya'],
          ['Baru: risiko data dan beban', 2, 'Belum punya bandingan'],
          ['Lama: istilah kalangan sendiri', 1, 'Sudah telanjur biasa'],
          ['Baru: istilah kalangan sendiri', 5, 'Masih tersandung di sana']) +
        p('Penulis kode pun ikut menanggungnya. Setiap masukan yang ia terima datang dari satu kepala, dengan satu kebiasaan dan satu daftar kekhawatiran. Lama-lama ia menulis kode untuk menyenangkan orang itu, dan hal yang tidak pernah dikomentari orang itu dianggap sudah aman.') },
      { id: 'mata-baru', title: 'Yang hanya terlihat sekali', body:
        p('Kamu punya sesuatu yang sudah tidak dimiliki orang lama, dan umurnya pendek: kebingungan yang jujur. Ambil contoh aplikasi pembayaran sekolah. Di kodenya ada status bernama ' + c('gantung') + '. Semua orang di tim tahu artinya, yaitu uang sudah masuk tetapi nama siswanya belum cocok. Tidak tertulis di mana pun.',
          'Orang lama tidak akan mengomentarinya. Kamu, yang harus bertanya tiga kali untuk memahaminya, bisa menulis: “Aku baru mengerti artinya setelah bertanya. Boleh ditambah satu baris penjelasan?” Komentar itu menolong setiap orang yang bergabung sesudahmu.',
          'Hal yang sama berlaku untuk layar. Orang yang sudah ratusan kali membuka halaman pembayaran tidak sadar bahwa tombol utamanya tertutup papan ketik di ponsel kecil. Kamu menyadarinya pada kunjungan pertama, lalu perlahan ikut terbiasa. Karena itu catatlah selagi masih mengganggu.') },
      { id: 'kalimat', title: 'Berkomentar tanpa merasa lancang', body:
        p('Kamu tidak perlu berpura-pura tahu lebih banyak. Posisi terkuatmu justru kejujuran tentang apa yang kamu lihat dan apa yang tidak kamu mengerti.') +
        chat('Komentar dari orang yang baru bergabung', 'Tidak ada yang menggurui, dan semuanya bisa ditindaklanjuti.',
          { who: 'Kamu', text: 'Di layar 360 piksel, tombol Bayar tertutup papan ketik. Tangkapan layarnya kulampirkan.', me: true },
          { who: 'Penulis kode', text: 'Wah, aku selalu coba di tablet. Kubetulkan.' },
          { who: 'Kamu', text: 'Baris 40 belum kupahami. Kenapa menunggu dua detik dulu?', me: true },
          { who: 'Penulis kode', text: 'Server bank kadang telat. Benar juga, harusnya ada catatannya.' }) +
        p('Pertanyaan kedua itu tidak menemukan bug. Hasilnya sebuah catatan yang mencegah orang lain menghapus jeda dua detik tersebut karena dikira sampah.') },
      { id: 'benar', title: 'Kapan mitosnya memang benar', body:
        p('Ada perubahan yang pantas dijaga oleh orang berpengalaman: penghapusan data massal, perhitungan uang, hak akses, dan pengaturan server. Membiarkan persetujuan tunggal dari orang yang baru datang untuk hal semacam itu tidak adil bagi siapa pun, termasuk bagi dirinya.',
          'Jalan keluarnya adalah dua pasang mata. Kamu memeriksa lebih dulu dan menulis yang kamu temukan, lalu orang yang lebih berpengalaman memberi keputusan akhir. Setelah itu bandingkan catatannya dengan catatanmu. Selisih di antara keduanya adalah bahan belajar yang sangat tepat sasaran.') +
        quote('Pegangan yang lebih akurat: pengalaman menentukan ' + b('apa') + ' yang bisa kamu lihat. Ia tidak menentukan apakah kamu boleh melihat.') +
        p('Kalau hari ini ada permintaan review dan kamu merasa belum pantas, terima saja dengan satu target kecil. Tulis tiga hal yang tidak kamu mengerti. Dua di antaranya mungkin ada jawabannya di dokumentasi. Yang ketiga sering kali memang belum pernah dijelaskan kepada siapa pun.') +
        p('Ukuran lain yang bisa dipakai adalah kemungkinan mundur. Kalau perubahan bisa dikembalikan dalam beberapa menit tanpa merugikan orang, persetujuan dari siapa pun yang sudah mencobanya biasanya cukup. Kalau perubahan itu mengirim uang atau pesan ke ribuan orang, tidak ada tombol mundur, jadi mintalah mata yang pernah melihat akibatnya.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w46-05-urutan-untuk-review-pertama',
    title: 'Lima Langkah untuk Review Pertamamu, dari Awal sampai Setuju',
    excerpt: 'Panduan memeriksa kode yang dikerjakan utuh pada satu contoh: fitur saring riwayat simpanan di aplikasi koperasi, lengkap dengan catatan akhirnya.',
    tags: ['Code Review', 'Checklist'],
    lead: 'Sisihkan sekitar setengah jam dan satu ponsel. Ikuti lima langkah ini sesuai urutan, dan kamu akan punya sesuatu yang layak ditulis di akhir, dengan atau tanpa temuan.',
    sections: [
      { id: 'bahan', title: 'Bahan latihannya', body:
        p('Seorang rekan mengirim perubahan di aplikasi simpan pinjam koperasi. Judulnya “Tambah saringan bulan di riwayat simpanan”. Ada sekitar delapan puluh baris di tiga berkas. Kamu belum pernah menyentuh halaman itu.',
          'Siapkan catatan kosong. Apa pun yang kamu lihat ditulis di sana dulu, belum di kolom komentar. Jeda antara mencatat dan mengirim memberi kesempatan untuk membuang yang tidak perlu.') +
        p('Satu hal lagi sebelum mulai: kabari penulisnya kapan kamu akan selesai. “Kulihat setelah jam dua, ya” membuat ia bisa mengerjakan hal lain tanpa menengok notifikasi terus-menerus.') },
      { id: 'satu-dua', title: 'Langkah 1 dan 2: maksud, lalu jalankan', body:
        h3('1. Tulis maksudnya dalam satu kalimat') +
        p('Dari keterangan perubahan kamu menulis: “Anggota bisa memilih bulan, lalu hanya melihat simpanan di bulan itu.” Kalimat ini langsung memunculkan dua pertanyaan. Apakah total simpanannya ikut berubah sesuai bulan? Dan bulan apa yang terpilih saat halaman pertama dibuka? Catat keduanya.') +
        h3('2. Jalankan versi perubahannya') +
        p('Ambil cabangnya, lalu buka halamannya:') +
        pre('git fetch origin\ngit switch saring-riwayat\nbun install\nbun run dev') +
        p('Perintah dua baris terakhir menyesuaikan proyekmu. Kalau timmu punya tautan pratinjau otomatis, pakai itu saja. Yang penting kamu melihat halamannya dengan mata sendiri. Kalau sampai di sini gagal karena petunjuk menjalankannya kurang, itu juga temuan. Catat dan minta bantuan penulisnya.') },
      { id: 'tiga', title: 'Langkah 3: satu yang biasa, dua yang aneh', body:
        p('Mulai dengan keadaan yang paling sering terjadi, lalu pilih dua keadaan yang mungkin tidak terpikir oleh penulisnya. Untuk riwayat simpanan, hasilnya bisa seperti ini:') +
        screens('Tiga percobaan', 'Contoh hasil. Layar kedua menunjukkan masalah.',
          { name: 'Bulan biasa', state: 'ok', text: 'Tiga setoran di bulan Maret' },
          { name: 'Bulan kosong', state: 'empty', text: 'Layar putih, tanpa pesan' },
          { name: 'Sinyal mati', state: 'error', text: 'Gagal memuat', button: 'Coba lagi' }) +
        p('Bingung memilih keadaan aneh? Empat ini hampir selalu cocok: tidak ada data, datanya sangat banyak, sinyalnya hilang, dan tombolnya ditekan dua kali. Pilih dua yang paling mungkin dialami pengguna fitur tersebut.',
          'Sambil mencoba, kamu juga menjawab pertanyaan dari langkah pertama. Ternyata total simpanan di bagian atas tetap menampilkan jumlah seluruh bulan, padahal daftarnya hanya berisi Maret. Keliru, atau memang disengaja? Kamu belum tahu, jadi catat sebagai pertanyaan.') },
      { id: 'empat', title: 'Langkah 4: baru baca kodenya', body:
        p('Sekarang kamu membaca dengan bekal: ada layar putih dan ada total yang mencurigakan. Cari sebabnya, lalu lihat sisanya dengan urutan ini.') +
        ol('Temukan bagian yang menampilkan daftar. Ternyata tidak ada cabang untuk daftar kosong.',
          'Temukan dari mana total berasal. Ternyata diambil dari server, terpisah dari saringan bulan.',
          'Lihat bagian yang belum sempat kamu coba, misalnya anggota dengan simpanan lebih dari satu tahun.',
          'Buka test-nya. Ada satu untuk bulan yang berisi, belum ada untuk bulan kosong.') +
        p('Kalau menemukan baris yang tidak kamu pahami setelah dibaca dua kali, tandai. Jangan memaksakan diri mengerti semuanya di dalam kepala.') +
        p('Pada tahap ini kamu akan tergoda berpindah ke urusan gaya penulisan. Tahan sampai pertanyaan utamamu terjawab. Setelah itu, kalau masih ada waktu, lihat apakah ada nama yang membuatmu salah mengira isinya. Nama semacam itu layak dicatat, sebab orang berikutnya akan tersandung di tempat yang sama.') },
      { id: 'lima', title: 'Langkah 5: putuskan dan laporkan', body:
        p('Catatanmu berisi dua hal yang pantas dikirim. Tulis hasilnya dengan bagian yang aman ikut disebut:') +
        quote('Kucoba bulan berisi, bulan kosong, dan sinyal mati. Bulan berisi dan sinyal mati aman.',
          'Saat bulannya kosong, layarnya putih tanpa pesan. Mungkin tampilkan “Belum ada setoran di bulan ini”?',
          'Satu pertanyaan: totalnya tetap untuk semua bulan. Apakah memang begitu maunya?') +
        p('Setelah layar kosong diperbaiki, coba lagi keadaan itu saja, lalu setujui. Kalau sejak awal semuanya beres, tulis kalimat pertama dan setujui saat itu juga. Kalimat percobaan itu yang membedakan persetujuanmu dari sekadar klik.') },
      { id: 'pakai', title: 'Daftar yang bisa kamu bawa', body:
        checks('Sebelum menekan Setujui',
          'Aku bisa menjelaskan maksud perubahan ini dalam satu kalimat.',
          'Aku melihat fiturnya berjalan, atau menulis bahwa aku hanya membaca.',
          'Aku mencoba satu keadaan biasa dan dua keadaan aneh.',
          'Aku tahu bagian mana yang belum kupahami.',
          'Catatanku menyebut apa yang sudah dicoba.') +
        p('Kelima langkah ini dibuat untuk perubahan kecil sampai sedang. Kalau yang datang ribuan baris, jangan memaksakan diri. Minta penulisnya memecah perubahan itu atau menunjukkan bagian mana yang paling perlu dilihat. Untuk perbaikan ejaan, langkah kedua dan kelima sudah cukup.',
          'Setelah tiga atau empat kali, urutannya akan terasa otomatis. Pada saat itu mulailah menambahkan keadaan aneh khas produkmu sendiri, dari bug yang pernah benar-benar terjadi.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w46-06-kode-siapa-yang-pertama-kamu-periksa',
    title: 'Kode Siapa yang Pertama Kamu Periksa?',
    excerpt: 'Ingat lagi review pertamamu: apa yang kamu rasakan, apa yang kamu lakukan, dan kebiasaan mana dari hari itu yang masih terbawa sampai sekarang.',
    tags: ['Code Review', 'Refleksi'],
    lead: 'Kebiasaan sebagai reviewer sering terbentuk pada satu sore yang canggung, lalu diulang bertahun-tahun tanpa pernah ditinjau. Yuk, kita tengok sore itu.',
    sections: [
      { id: 'ingat', title: 'Kembali ke hari itu', body:
        p('Buka riwayat proyek lamamu dan cari review pertama yang kamu berikan. Kalau tidak ketemu, pakai yang paling tua yang masih kamu ingat. Kalau kamu belum pernah mereview, ingat saja pertama kali seorang teman menyodorkan tugasnya dan bertanya, “Ini sudah benar belum?”',
          'Sebelum menilai apa pun, tulis tiga fakta: berapa besar perubahannya, siapa penulisnya bagimu, dan apa yang akhirnya kamu kirim. Fakta dulu, supaya ingatanmu tidak langsung berubah menjadi pembelaan atau penyesalan.') +
        p('Tidak perlu khawatir kalau faktanya tidak membanggakan. Mungkin yang terkirim hanya satu jempol. Mungkin malah belasan catatan yang sekarang membuatmu meringis. Dua-duanya bahan yang baik.') },
      { id: 'rasa', title: 'Perasaan mana yang paling keras?', body:
        p('Pilih satu yang paling mendekati. Setiap perasaan punya jejak yang mungkin masih terlihat pada caramu memeriksa kode hari ini.') +
        table(['Yang kamu rasakan', 'Jejaknya sekarang', 'Yang bisa dicoba'],
          ['Bangga dipercaya', 'Sulit mengaku tidak mengerti', 'Tulis satu pertanyaan jujur di setiap review'],
          ['Takut ada yang terlewat', 'Membaca berulang, lama memutuskan', 'Batasi waktu, lalu catat yang belum diperiksa'],
          ['Bingung mulai dari mana', 'Langsung ke baris pertama', 'Mulai dari maksud perubahannya'],
          ['Sungkan pada penulisnya', 'Menyetujui sambil menyimpan keraguan', 'Sampaikan keraguan sebagai kejadian yang bisa dicoba'],
          ['Biasa saja', 'Mungkin memeriksa dengan pola tetap', 'Minta satu orang menilai komentarmu']) +
        p('Tidak ada perasaan yang salah di tabel itu. Rasa takut melewatkan sesuatu, misalnya, bisa membuatmu teliti atau membuatmu macet. Bedanya terletak pada apakah rasa itu kamu ubah menjadi percobaan yang jelas.') },
      { id: 'tanya', title: 'Empat pertanyaan untuk dijawab tertulis', body:
        ol(b('Apa yang kamu lakukan pada lima menit pertama?') + ' Kalau jawabannya “membaca dari atas”, lihat apakah sekarang masih sama. Banyak orang tidak pernah mengganti langkah pembukanya.',
          b('Adakah hal yang kamu lihat, tetapi tidak kamu sebutkan?') + ' Ingat alasannya. Mungkin kamu takut keliru, mungkin tidak enak hati. Keraguan yang tidak ditulis tidak pernah bisa dijawab.',
          b('Bagaimana kamu tahu tugasmu selesai?') + ' Jawaban seperti “sudah cukup lama” berarti ukuranmu adalah waktu. Jawaban seperti “sudah kucoba dengan data kosong” berarti ukuranmu adalah perbuatan.',
          b('Apa yang terjadi pada kode itu setelahnya?') + ' Bisa jadi ada masalah yang muncul kemudian. Pikirkan apakah masalah itu bisa terlihat dengan percobaan singkat, atau memang di luar jangkauan siapa pun saat itu.') +
        p('Kalau jawaban nomor empat adalah “aku tidak tahu”, itu juga petunjuk. Reviewer jarang mendapat kabar tentang nasib kode yang mereka setujui. Padahal dari situlah penilaian kita terasah.') +
        p('Bandingkan juga jawabanmu dengan review yang kamu kirim pekan lalu. Kalau keempat jawabannya hampir sama, artinya kebiasaanmu terbentuk pada hari pertama dan belum pernah dirawat. Kalau sudah banyak berubah, cari tahu apa yang mengubahnya. Seorang rekan? Sebuah bug yang lolos? Pengetahuan itu bisa kamu wariskan.') },
      { id: 'pesan', title: 'Pesan untuk dirimu waktu itu', body:
        p('Sekarang bayangkan kamu duduk di sebelah dirimu yang sedang menatap tombol hijau. Kamu hanya boleh mengatakan satu kalimat. Apa isinya?') +
        chat('Beberapa kemungkinan', 'Contoh saja. Kalimatmu sendiri akan lebih berguna.',
          { who: 'Dirimu dulu', text: 'Kodenya terlihat baik. Aku tidak yakin boleh setuju.' },
          { who: 'Dirimu sekarang', text: 'Buka dulu aplikasinya. Kamu belum melihat fiturnya.', me: true },
          { who: 'Dirimu dulu', text: 'Ada bagian yang tidak kupahami. Malu bertanya.' },
          { who: 'Dirimu sekarang', text: 'Tanyakan. Penulisnya belum tentu menjelaskan itu ke siapa pun.', me: true }) +
        p('Kalimat yang kamu pilih biasanya menunjuk pada pelajaran yang paling mahal bagimu. Simpan. Suatu hari seorang rekan baru akan duduk di kursi yang sama, dan kamu sudah punya sesuatu untuk diberikan.') },
      { id: 'penulis', title: 'Lihat juga dari sisi penulisnya', body:
        p('Pada sore yang sama, di meja lain, ada orang yang menunggu hasil pemeriksaanmu. Mungkin ia menyegarkan halaman beberapa kali. Mungkin ia sudah pindah ke pekerjaan lain dan lupa. Apa yang ia terima darimu: sebuah tanda centang, daftar panjang, atau sesuatu yang membantunya?',
          'Kalau orangnya masih bisa dihubungi, tanyakan apakah ia mengingatnya. Jangan kaget kalau yang kamu anggap memalukan ternyata sudah ia lupakan, sedangkan kalimat kecil yang kamu tulis sambil lalu justru masih ia pakai.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Pilih satu kebiasaan dari hari pertama itu yang ingin kamu ganti. Tuliskan sebagai kalimat yang bisa diperiksa, misalnya “aku membuka fiturnya sebelum membaca barisnya”. Tempel di dekat layar untuk tiga review berikutnya.',
          'Kalau kamu bertugas menyambut orang baru di tim, lakukan satu hal lagi. Temani review pertamanya selama lima belas menit. Tunjukkan cara menjalankan perubahannya, lalu katakan dengan terang bahwa menyetujui tanpa temuan itu boleh. Sangat mungkin dulu tidak ada yang mengatakannya kepadamu.') },
    ],
  },
];
