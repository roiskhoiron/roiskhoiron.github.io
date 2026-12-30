import { p, ul, ol, b, quote, table, vs, checks, story, chat, receipt, fig, node, arr, row, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w14-prolog-di-hp-ku-normal',
    title: '“Di HP-ku Normal”',
    excerpt: 'Satu absen ditolak, satu HP yang tidak pernah kamu pegang, dan petunjuk yang terpampang di pojok layar. Prolog tentang bug yang memilih-milih korbannya.',
    tags: ['Debugging', 'Pelaporan bug'],
    lead: 'Kamu menekan tombolnya, centang hijau muncul. Orang lain menekan tombol yang sama, kotak merah yang keluar. Kalian berdua tidak salah lihat, dan justru dari situ pencariannya dimulai.',
    sections: [
      { id: 'malam', title: 'Gambar dari sif malam', body:
        p('Pukul tujuh lewat sepuluh malam, sebuah tangkapan layar masuk ke HP-mu. Pengirimnya operator mesin di pabrik yang memakai aplikasi absensi buatanmu. Di tengah gambar ada kotak merah: “Jam masuk tidak valid.”',
          'Kamu hafal pesan itu karena kamu sendiri yang menulisnya. Ia seharusnya muncul kalau jam yang dikirim tidak masuk akal. Kamu membuka aplikasi, menekan Masuk, dan melihat centang hijau. Dicoba lagi, tetap hijau.') +
        chat('Pukul 19.10', 'Kedua kalimat itu benar. Tidak ada satu pun yang menjelaskan penyebabnya.',
          { who: 'Kamu', text: 'Di HP-ku normal, Bu.', me: true },
          { who: 'Operator', text: 'Di HP saya tidak. Ini sudah tiga malam.' }) +
        p('Tiga malam berarti tiga absen yang hilang, dan absen dipakai untuk menghitung upah. Kalimat pendekmu tadi mendadak terasa terlalu ringan.',
          'Tulisan ini mengikuti pencarian itu dari kotak merah sampai laporan berikutnya. Di sepanjang jalan ada enam gagasan, dan masing-masing dibahas lebih dalam di artikelnya sendiri.') +
        story('Peta perjalanan', 'Enam gagasan, satu tombol absen. Baca prolognya dulu, lalu masuk ke bagian yang paling mirip dengan keadaanmu.',
          { at: '1', title: 'Gambar dari HP lain', text: 'Percobaanmu baru menjelaskan satu HP.' },
          { at: '2', title: '“Coba dipasang ulang”', text: 'Saran murah yang dibayar orang lain.', tag: 'data ikut hilang', mood: 'down' },
          { at: '3', title: 'Dua HP kembar', text: 'Tipe sama, setelan berbeda.', tag: 'makin sempit' },
          { at: '4', title: 'Sepuluh menit di sampingnya', text: 'Petunjuknya ada di pojok layar.', tag: 'ketemu', mood: 'up' },
          { at: '5', title: 'Laporan yang lebih lengkap', text: 'Aplikasi mencatat keadaan HP, secukupnya.', mood: 'up' },
          { at: '6', title: 'Kalimat pengganti', text: '“Keadaan ini bisa kucoba di mana?”' }) },
      { id: 'satu-hp', title: 'Satu HP hanya menjelaskan satu HP', body:
        p('Apa yang kamu ketahui setelah centang hijau tadi? Tombol itu bekerja di HP-mu, dengan jaringanmu, akunmu, dan setelanmu. Selesai. Percobaan itu belum membantah laporan operator, karena ia dilakukan dalam keadaan yang berbeda.',
          'Godaannya adalah menyimpulkan lebih jauh: berarti ia salah pencet. Padahal HP pembuat aplikasi biasanya hidup enak. Versinya terbaru, jaringannya bagus, datanya rapi. Bug yang tidak muncul di sana kemungkinan tinggal di tempat yang tidak serapi itu.',
          'Gambar yang ia kirim sebenarnya sudah menceritakan sebagian tempat tersebut. Di pinggirnya ada jam, sinyal, baterai, dan ukuran huruf. Malam itu matamu hanya melihat kotak merahnya. Ingat ini, karena nanti kita akan kembali ke gambar yang sama.') },
      { id: 'pasang-ulang', title: 'Saran lima detik', body:
        p('Karena belum punya dugaan, kamu mengirim saran yang paling dekat dengan jari: “Coba dipasang ulang dulu, Bu.” Ia menurut. Di sela pekerjaan ia menghapus aplikasi, mengunduh lagi, dan mencari kata sandi yang sudah lama lupa. Lalu ia mengirim gambar baru. Kotak merahnya sama.',
          'Kemudian kamu teringat sesuatu. Saat jaringan pabrik putus, aplikasimu menyimpan absen di HP dan mengirimnya belakangan. Yang belum terkirim ikut terhapus bersama aplikasi.') +
        receipt('Struk “coba dipasang ulang”', 'Kamu tidak melihat struk ini, karena tagihannya jatuh ke tangan orang lain.', 'Satu keterangan kecil',
          ['Waktu di sela kerja', '20 menit'], ['Unduh ulang', 'kuota sendiri'], ['Mencari kata sandi', 'dan rasa kesal'], ['Absen yang belum terkirim', '2 catatan hilang']) +
        p('Keterangan kecil itu tetap berguna: penyebabnya bertahan walaupun aplikasinya pergi. Berarti ia tinggal di HP, di akun, atau di server. Sayangnya, ada cara yang lebih murah untuk mengetahui hal yang sama, dan kamu akan mencarinya lebih dulu lain kali.') },
      { id: 'kembar', title: 'Dua HP kembar yang tidak sepakat', body:
        p('Esoknya kamu mencari karyawan lain dengan tipe HP yang sama. Ada satu, seorang petugas gudang. Tipe sama, versi sistem sama, versi aplikasi sama. Ia menekan Masuk, dan centangnya hijau.',
          'Kamu lalu meminta operator tadi masuk memakai HP petugas gudang. Hijau juga. Satu pertukaran itu mencoret banyak dugaan sekaligus: akunnya sehat, jaringannya sehat, servernya mau menerima.') +
        fig('Tukar satu hal, baca hasilnya', 'Akun yang sama berhasil di HP lain, jadi masalahnya menempel pada HP pertama.',
          row(node('Akun operator', 'di HP operator'), arr(), node('Ditolak', 'berulang kali')),
          row(node('Akun operator', 'di HP gudang', true), arr(), node('Diterima', 'akun dan server sehat'))) +
        p('Lalu apa yang berbeda pada dua HP kembar? Kamu mengambil kertas dan mulai menulis: bahasa, ukuran huruf, zona waktu, hemat baterai, izin, format jam, sisa penyimpanan. Tipe HP rupanya hanya menceritakan keadaannya saat keluar dari kotak. Sesudah itu pemiliknya mengubah banyak hal, sedikit demi sedikit.') },
      { id: 'kantin', title: 'Yang terlihat dari kursi sebelah', body:
        p('Daftar itu bisa kamu tanyakan satu per satu lewat pesan. Kamu memilih datang. Di kantin pabrik, kamu meminta izin melihat HP itu selama sepuluh menit, dan membiarkan pemiliknya yang memegang.',
          'Layarnya menyala. Di pojok atas tertulis 6:48 PM. Di HP-mu, 18.48.',
          'Kode lama itu langsung terbayang. Aplikasi mengambil jam sebagai teks mengikuti setelan HP, lalu mengirim teks yang sama ke server. Server hanya mengenal format 24 jam, dan “PM” membuatnya menolak. Kamu meminta izin mengubah format jam. Hijau. Dikembalikan, merah lagi. Sekarang dugaanmu sudah menjadi bukti.',
          'Setelan itu diganti anaknya beberapa hari sebelumnya supaya jamnya lebih gampang dibaca. Tidak ada yang merasa perlu melaporkannya. Dan kalau kamu membuka lagi tangkapan layar dari malam pertama, jam itu ada di sana, di pojok yang tidak kamu lihat.') +
        vs('Akar masalahnya dalam empat baris', 'Yang terjadi', 'Yang seharusnya',
          ['Teks layar dikirim ke server', 'Nilai waktu dikirim terpisah'],
          ['Bentuknya ikut selera HP', 'Satu format baku'],
          ['Tanpa zona waktu', 'Zona waktu disertakan'],
          ['Layar dan data menjadi satu', 'Layar bebas, data tetap']) +
        p('Perjalanan ke pabrik terasa seperti langkah mundur bagi orang yang terbiasa menyelesaikan segalanya dari meja. Nyatanya sepuluh menit itu menghasilkan lebih banyak daripada malam yang kamu habiskan membaca kode.') },
      { id: 'laporan', title: 'Supaya tidak perlu naik motor lagi', body:
        p('Perbaikan kodenya kecil. Sekelilingnya lebih mahal: server harus mau membaca format lama sampai semua orang memperbarui aplikasi, dan absen yang ditolak harus dimasukkan ulang dengan tangan.',
          'Yang lebih mengganggu adalah pertanyaan ini: kenapa butuh berhari-hari untuk mengetahui satu setelan? Karena pelapor tidak tahu bahwa itu penting, dan aplikasimu tahu tetapi diam. Maka kamu menambahkan tombol lapor yang menyertakan tujuh keterangan: versi aplikasi, tipe HP, versi sistem, bahasa, zona waktu, format jam, dan ukuran huruf.',
          'Kamu juga menahan diri. Lokasi, nomor telepon, dan daftar aplikasi lain tidak ikut, sebab tidak menjelaskan bug seperti ini. Isinya ditampilkan sebelum terkirim, dan pelapor boleh membatalkan. Orang yang membantumu mencari bug pantas tahu apa yang ia serahkan.') +
        p('Daftar tujuh baris itu juga harus dirawat. Setiap kali ada bug yang bergantung pada setelan baru, kamu perlu memutuskan apakah setelan tersebut layak ikut dicatat. Patokannya sederhana: ia masuk kalau bisa menjelaskan sebuah bug yang nyata.') },
      { id: 'pengganti', title: 'Kalimat yang kamu bawa pulang', body:
        p('Aplikasimu akan tetap sering normal di HP sendiri. Yang berubah adalah sambungannya. Setiap kali kalimat lama muncul, teruskan dengan pertanyaan ' + b('“keadaan ini bisa kucoba di mana?”') + '. Jawabannya bisa berupa setelan di HP uji, HP milik rekan, atau layar pelapor yang kalian lihat bersama.',
          'Pakai pada tempatnya. Kalau catatan error menunjuk baris yang jelas salah untuk semua orang, perbaiki saja. Kalau semua pengguna terkena sekaligus, periksa server lebih dulu. Pertanyaan ini dibuat untuk bug yang hanya menimpa satu dua orang, yaitu jenis yang paling mudah diabaikan.') +
        table(['Kalau kamu sering...', 'Mulai dari gagasan'],
          ['Ragu pada laporan yang tidak muncul di HP-mu', '1. Gambar dari HP lain'],
          ['Menyarankan pasang ulang saat buntu', '2. “Coba dipasang ulang”'],
          ['Bingung karena tipe HP-nya sama', '3. Dua HP kembar'],
          ['Menebak dari meja berhari-hari', '4. Sepuluh menit di sampingnya'],
          ['Selalu bertanya versi berapa', '5. Laporan yang lebih lengkap'],
          ['Menutup tiket dengan “normal”', '6. Kalimat pengganti']) +
        p('Di ujung setiap laporan aneh ada sebuah HP yang sudah bertahun-tahun disesuaikan dengan hidup pemiliknya. Kamu tidak perlu mengenal semuanya. Cukup mulai dengan penasaran pada satu, yang malam ini mengirimimu gambar.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w14-38-satu-halaman-bug-pilih-pilih',
    title: 'Satu Halaman untuk Bug yang Hanya Menimpa Satu HP',
    excerpt: 'Ringkasan perjalanan satu tombol absen: enam gagasan, kalimat siap pakai, dan daftar periksa dari laporan masuk sampai perbaikannya terpasang.',
    tags: ['Ringkasan', 'Debugging'],
    lead: 'Buka halaman ini ketika sebuah laporan terasa mustahil. Isinya urutan yang sama dengan pencarian tadi, diringkas supaya bisa dipakai sambil membalas pesan.',
    sections: [
      { id: 'jejak', title: 'Apa yang sebenarnya terjadi', body:
        p('Gejalanya “jam masuk tidak valid” di satu HP. Penyebabnya format jam 12 jam: teks yang tampil di layar ikut dikirim sebagai data, dan server menolak huruf di dalamnya.',
          'Tiga hal tersisa dari pencarian itu:') +
        ol('Berhasil di HP-mu baru membuktikan satu HP.',
          'Dua HP bertipe sama bisa berbeda karena setelan pemiliknya.',
          'Aplikasi bisa mencatat keterangan perangkat sendiri, secukupnya dan dengan sepengetahuan pelapor.') +
        p('Perhatikan urutan kejadiannya. Petunjuknya sudah ada di gambar pertama, dan baru terbaca setelah beberapa hari, satu pemasangan ulang yang sia-sia, dan satu perjalanan ke pabrik. Halaman ini dibuat supaya jarak itu lebih pendek.') +
        p('Kalau hanya satu kebiasaan yang sempat kamu ambil, ambil yang ini: bandingkan pinggir tangkapan layar pelapor dengan pinggir layarmu sendiri sebelum membalas apa pun.') },
      { id: 'enam', title: 'Enam gagasan dan kalimatnya', body:
        table(['Gagasan', 'Yang diingat', 'Kalimat siap pakai'],
          ['Gambar dari HP lain', 'Baca sampai ke pinggir.', '“Boleh kirim gambar utuh, termasuk jam di atas?”'],
          ['Pasang ulang', 'Bisa menghapus data dan jejak.', '“Jangan dihapus dulu, kita coba yang ringan.”'],
          ['HP kembar', 'Tukar satu hal saja.', '“Bisa coba masuk dari HP rekan?”'],
          ['Di sampingnya', 'Tonton, jangan pegang.', '“Kerjakan seperti biasa saja ya.”'],
          ['Isi laporan', 'Ambil yang bisa menjelaskan bug.', '“Ini keterangan yang ikut terkirim.”'],
          ['Kalimat pengganti', 'Sertakan langkah berikutnya.', '“Kucoba tiru dulu, sore ini kukabari.”']) +
        p('Kalimat di kolom kanan boleh kamu ubah sesuka hati. Yang perlu dijaga adalah isinya: pelapor tahu bahwa ia dipercaya, tahu apa yang diminta, dan tahu apa yang sedang kamu kerjakan.') },
      { id: 'putaran', title: 'Putaran kerjanya', body:
        cycle('Dari laporan ke bukti', 'Kalau dugaan pertama meleset, putar lagi dari langkah kedua dengan baris yang lain.', 'Bukti',
          ['Percaya.', 'Anggap laporannya benar sampai terbukti lain.'],
          ['Bandingkan.', 'Dua kolom: yang gagal dan yang berhasil.'],
          ['Tiru.', 'Ubah satu setelan di HP uji.'],
          ['Bolak-balik.', 'Hilangkan bugnya, lalu munculkan lagi.'],
          ['Kabari.', 'Sebut temuan dan waktu kabar berikutnya.']) +
        p('Sebelum masuk putaran, luangkan satu menit untuk dua pertanyaan. Apakah semua orang terkena? Apakah catatan error sudah menunjuk baris yang jelas salah? Kalau salah satunya “ya”, kerjakan itu dulu dan lewati putarannya.') +
        p('Tuliskan setiap putaran di tiket, termasuk yang tidak menghasilkan apa-apa. Orang yang membuka tiket itu setelahmu akan memulai dari dugaan yang belum dicoba.') },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Saat laporan masuk',
          'Balasan pertamaku memuat langkah berikutnya.',
          'Tangkapan layarnya sudah kubaca sampai ke pinggir.',
          'Versi, bahasa, format jam, dan ukuran huruf sudah tercatat.',
          'Baris yang kosong kutandai, tidak kutebak.',
          'Tidak ada data yang menunggu dikirim sebelum menyarankan pasang ulang.') +
        checks('Sebelum menyebutnya selesai',
          'Bugnya pernah kumunculkan dan kuhilangkan dengan satu perubahan.',
          'Teks untuk layar terpisah dari data untuk server.',
          'Pengguna yang belum memperbarui aplikasi tetap terlayani.',
          'Data yang telanjur salah atau hilang sudah dipulihkan.',
          'Pelapor tahu hasilnya.') },
      { id: 'cermin', title: 'Di titik mana kamu biasanya berhenti?', body:
        ul(b('Setelah mencoba di HP sendiri.') + ' Latih langkah kedua. Dua kolom dan lima baris sudah cukup untuk hari pertama.',
          b('Setelah pelapor tidak membalas.') + ' Periksa pertanyaan terakhirmu. Satu pertanyaan mudah lebih sering dijawab daripada enam sekaligus.',
          b('Setelah layarnya hijau.') + ' Kembalikan setelannya dan lihat apakah bugnya ikut kembali. Tanpa itu kamu mungkin hanya beruntung.',
          b('Setelah kodenya beres.') + ' Tengok orang yang terdampak. Di pabrik tadi, upah seseorang bergantung pada absen yang dimasukkan ulang.') +
        p('Tidak ada titik yang memalukan. Mengetahui kebiasaanmu berhenti di mana membuatmu bisa menambah tepat satu langkah.') },
      { id: 'langkah', title: 'Satu hal untuk dikerjakan hari ini', body:
        p('Ganti format jam di HP uji menjadi 12 jam, ubah bahasanya ke Inggris, dan besarkan hurufnya. Lalu jalankan satu alur penting di aplikasimu dari awal sampai akhir. Catat apa pun yang terpotong, ditolak, atau tampak ganjil.',
          'Kalau semuanya lancar, kamu punya keterangan yang lebih kuat daripada “di HP-ku normal”. Kamu bisa menyebut keadaan yang sudah kamu coba. Kalau ada yang rusak, kamu menemukannya sebelum seseorang harus melaporkannya dari sif malam. Kembalikan setelannya satu per satu sampai kamu tahu mana penyebabnya.') +
        quote('“Sudah kucoba dengan format 12 jam, bahasa Inggris, dan huruf besar. Aman di ketiganya. Yang belum kucoba: [keadaan berikutnya].”') },
    ],
  },
];
