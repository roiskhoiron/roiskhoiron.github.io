import { p, ul, ol, b, quote, table, fig, node, arr, row, story, vs, checks, chat, range, anatomy, quad, dots, screens } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w05-25-tiga-sampai-enam-hari',
    title: '“Tiga Sampai Enam Hari”: Belajar Menyebut Rentang',
    excerpt: 'Satu angka terdengar tegas, tetapi menyembunyikan syaratnya. Rentang yang disertai alasan membantu orang lain menyusun rencana sejak hari pertama.',
    tags: ['Estimasi', 'Komunikasi'],
    lead: 'Setelah satu janji meleset, godaannya adalah mengganti angka lama dengan angka baru yang sama yakinnya. Ada pilihan lain: sebutkan dua angka, lalu jelaskan apa yang ada di antaranya.',
    sections: [
      { id: 'telepon', title: 'Telepon yang harus dilakukan', body:
        p('Pagi ini kamu menelepon pemilik jaringan bengkel. Ia sudah memberi tahu kepala cabangnya bahwa pengingat servis otomatis akan jalan besok. Kamu tahu itu tidak akan terjadi. Pendaftaran di layanan pengirim pesan bahkan baru akan dimulai hari ini.',
          'Kamu bisa saja berkata “empat hari lagi”. Kedengarannya bertanggung jawab. Namun kamu sendiri tidak yakin, karena ada satu hal di luar kendalimu: penyedia layanan mungkin meminta dokumen usaha tambahan, mungkin tidak.',
          'Maka kamu mencoba cara lain: “Tiga sampai enam hari lagi, Pak. Tiga kalau pendaftarannya lancar. Enam kalau mereka minta dokumen tambahan. Kamis sore saya sudah tahu kita di sisi yang mana.”') },
      { id: 'isi', title: 'Apa yang disembunyikan angka empat', body:
        p('Empat adalah titik di tengah, dan titik tengah menarik karena terasa adil. Sayangnya, dalam kasus ini empat hampir tidak punya arti. Kalau pendaftaran lancar, kamu selesai lebih cepat. Kalau tersendat, kamu terlambat. Tidak ada jalan yang wajar menuju empat.') +
        range('Dua keadaan, satu angka tengah', 'Contoh. Angka tengah jatuh di tempat yang tidak mewakili keadaan mana pun.', 'hari', 8,
          { name: 'Pendaftaran lancar', from: 3, to: 3 },
          { name: 'Diminta dokumen', from: 5, to: 6 },
          { name: 'Yang jujur diucapkan', from: 3, to: 6, note: 'dengan syaratnya' }) +
        p('Rentang membuka informasi yang tadinya hanya ada di kepalamu: ada dua kemungkinan, dan kamu tahu apa yang memisahkannya. Pendengar jadi bisa ikut berpikir. Barangkali ia punya dokumen usaha yang siap dikirim pagi ini juga, dan kemungkinan enam hari langsung mengecil.') },
      { id: 'pindah', title: 'Rentang memindahkan beban', body:
        p('Jangan berharap semua orang akan senang. Pemilik bengkel mungkin terdiam, lalu bertanya, “jadi yang saya sampaikan ke cabang yang mana?” Pertanyaan itu sangat masuk akal.',
          'Satu angka membuat kamu memikul seluruh ketidakpastian sendirian, sampai suatu hari angkanya pecah. Rentang membagikannya lebih awal kepada orang yang harus membuat janji. Itu lebih jujur, tetapi tetap sebuah beban, dan kamu perlu membantu membawanya.',
          'Bantuannya berupa saran yang tegas: “Sampaikan yang enam, Pak. Kalau lebih cepat, itu kabar baik.” Tanpa saran itu, ia akan memilih sendiri. Biasanya yang dipilih adalah angka yang paling enak didengar.') },
      { id: 'susun', title: 'Menyusun dua ujungnya', body:
        p('Kedua ujung rentang harus berasal dari keadaan yang bisa kamu ceritakan. Kalau hanya hasil menambah dan mengurangi, kamu kembali menebak, sekarang dua kali.') +
        ol(b('Ujung pendek:') + ' bayangkan hal yang diketahui berjalan wajar dan hal yang belum pasti berpihak kepadamu. Tetap pakai hari kerja biasa, lengkap dengan gangguannya.',
          b('Ujung panjang:') + ' bayangkan satu atau dua risiko yang paling masuk akal benar-benar terjadi. Jangan memasukkan gempa bumi.',
          b('Pemisahnya:') + ' sebutkan satu kejadian yang akan menentukan kamu condong ke mana.',
          b('Tanggal kepastian:') + ' tentukan kapan kejadian itu akan diketahui.') +
        p('Kalau kamu tidak bisa menyebutkan pemisahnya, rentangmu belum matang. Biasanya itu tanda ada sesuatu yang perlu diperiksa dulu, misalnya membaca persyaratan pendaftaran selama sepuluh menit.') },
      { id: 'tepati', title: 'Bagian yang membangun kepercayaan', body:
        story('Dari rentang ke kepastian', 'Contoh jalannya satu rentang. Perhatikan bahwa kabarnya datang di hari yang dijanjikan.',
          { at: 'Selasa', title: 'Rentang disebut', text: 'Tiga sampai enam hari. Cabang diberi tahu angka enam.' },
          { at: 'Rabu', title: 'Yang tidak pasti didahulukan', text: 'Pendaftaran layanan dikirim pagi-pagi, sebelum menulis kode.' },
          { at: 'Kamis sore', title: 'Kabar yang dijanjikan', text: 'Penyedia meminta dokumen. “Kita di sisi enam, Pak.”', tag: 'janji kecil' },
          { at: 'Hari ke-5', title: 'Pengingat pertama terkirim', text: 'Masih di dalam rentang. Tidak ada yang terkejut.', mood: 'up' }) +
        p('Kabar hari Kamis berisi berita yang kurang bagus, dan justru itu yang membuatnya berharga. Pendengar belajar bahwa ucapanmu tentang waktu bisa dipegang, termasuk saat hasilnya ke arah panjang.',
          'Setelah beberapa kali, pertanyaan yang kamu terima biasanya ikut berubah. Dari “bisa lebih cepat?” menjadi “itu yang pendek atau yang panjang?” Orang yang bertanya begitu sudah mulai memakai rentangmu untuk mengambil keputusan.') },
      { id: 'batas', title: 'Saat satu angka lebih baik', body:
        p('Rentang tidak wajib untuk semuanya. Pekerjaan yang sudah kamu lakukan puluhan kali boleh dijawab dengan satu angka. Mengatakan “antara empat puluh dan lima puluh menit” untuk mengganti logo hanya menambah kebisingan.',
          'Ada juga keadaan yang memang meminta satu tanggal, seperti kontrak atau pengumuman kepada pelanggan. Di sana, pakai rentang untuk berpikir di dalam, lalu keluarkan ujung panjangnya sebagai janji. Penanya mendapat satu tanggal, dan kamu tahu dari mana tanggal itu berasal.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w05-26-angka-mana-yang-diteruskan',
    title: '“Jadi, Angka Mana yang Saya Sampaikan?”',
    excerpt: 'Kamu sudah menyebut rentang dengan jujur, lalu lawan bicaramu terdiam dan minta satu angka. Begini membaca jeda itu dan menjawabnya dengan tegas.',
    tags: ['Komunikasi', 'Estimasi'],
    lead: 'Kamu sudah melakukan hal yang benar: jujur bahwa waktunya belum pasti. Lalu orang di seberang sana terdiam, dan kamu merasa harus menariknya kembali.',
    sections: [
      { id: 'jeda', title: 'Hening tiga detik', body:
        p('Kamu mengerjakan rapor online untuk sebuah sekolah. Wakil kepala sekolah menelepon karena sore ini ada pertemuan dengan perwakilan orang tua.') +
        chat('Menjelang pertemuan orang tua', 'Dua angka sudah disebut. Yang dibutuhkan penanya adalah satu kalimat untuk diucapkan nanti sore.',
          { who: 'Kamu', text: 'Rapor online butuh empat sampai delapan hari lagi, Bu.', me: true },
          { who: 'Wakil kepala', text: '...' },
          { who: 'Wakil kepala', text: 'Jadi yang saya sampaikan ke orang tua yang mana? Empat atau delapan?' }) +
        p('Hening itu terasa seperti kekecewaan. Tanganmu gatal ingin berkata, “empat deh, Bu, saya usahakan.” Dalam satu kalimat, seluruh kejujuranmu tadi akan batal.') },
      { id: 'terjadi', title: 'Yang sedang ia pikirkan', body:
        p('Dari sisimu, percakapan ini tentang ketidakpastian teknis. Dari sisinya, ini tentang berdiri di depan puluhan orang tua dan mengucapkan satu kalimat yang akan dicatat.',
          'Ia tidak bisa meneruskan rentang begitu saja. Kalau ia berkata “empat sampai delapan hari”, sebagian orang tua hanya mendengar empat. Pada hari kelima, teleponnya yang akan berdering, bukan teleponmu. Jadi pertanyaan “yang mana?” sebenarnya permintaan tolong: bantu saya memilih kalimat yang aman.',
          'Kalau kamu mendengarnya sebagai tawaran untuk menurunkan angka, kamu menjawab pertanyaan yang tidak diajukan.') },
      { id: 'tanda', title: 'Bedakan tiga jenis “yang mana”', body:
        p('Kalimat yang mirip bisa membawa maksud berbeda. Dengarkan apa yang menyertainya.') +
        table(['Yang kamu dengar', 'Maksud di baliknya', 'Yang ia butuhkan'],
          ['“Yang saya sampaikan yang mana?”', 'Ia akan meneruskan ke orang lain', 'Angka panjang dan kalimat siap ucap'],
          ['“Kok bisa beda jauh?”', 'Ia ingin mengerti', 'Penyebab bedanya'],
          ['“Empat saja bisa, kan?”', 'Ia sedang menawar', 'Pilihan: apa yang dikurangi agar empat masuk akal']) +
        p('Jika kamu ragu, tanyakan langsung: “Ini akan disampaikan ke siapa, Bu?” Satu pertanyaan itu hampir selalu membuat maksudnya terang.') },
      { id: 'sepuluh', title: 'Isi menit-menit berikutnya', body:
        ol(b('Biarkan jedanya lewat.') + ' Kamu tidak perlu mengisi hening dengan diskon. Tarik napas, hitung sampai tiga.',
          b('Jawab dengan angka panjang.') + ' “Sampaikan delapan, Bu.” Tanpa “mungkin”, tanpa “kayaknya”.',
          b('Beri alasan satu kalimat.') + ' “Nilai dari dua kelas belum masuk, dan itu yang paling menentukan.”',
          b('Bantu susun kalimatnya.') + ' Orang yang sedang terburu-buru akan berterima kasih untuk ini.',
          b('Kirim ringkasannya lewat pesan.') + ' Angka lisan mudah berubah di perjalanan. Yang tertulis bisa disalin.') +
        quote('“Rapor online bisa dibuka paling lambat Rabu depan. Kalau semua nilai masuk lebih cepat, kami kabari lebih awal.”') +
        p('Kalimat itu bisa ia baca di depan orang tua tanpa mengubah satu kata pun. Ada tanggal yang jelas, ada harapan yang wajar, dan tidak ada angka empat yang bisa disalahpahami.') },
      { id: 'kesal', title: 'Kalau ia tetap kecewa', body:
        p('Mungkin sebelumnya ia sudah telanjur menjanjikan tanggal yang lebih awal. Kekesalannya nyata, dan kamu tidak perlu membela diri panjang-panjang. Akui akibatnya: “Saya mengerti ini membuat Ibu harus mengoreksi janji kemarin.”',
          'Setelah itu, tawarkan sesuatu yang bisa dilakukan, selain menurunkan angka:') +
        vs('Tawaran yang menolong', 'Menurunkan angka', 'Mengubah rencana',
          ['“Saya usahakan empat.”', '“Kelas 7 bisa dibuka hari keempat.”'],
          ['“Nanti saya lembur.”', '“Dua kelas yang kurang bisa ditagih hari ini?”'],
          ['“Semoga lancar.”', '“Senin siang saya beri kabar pasti.”']) +
        p('Kolom kanan mengajak ia ikut menentukan hasil. Bisa jadi satu telepon darinya ke dua guru itu memangkas beberapa hari, sesuatu yang tidak bisa kamu lakukan sendiri dari balik layar.') },
      { id: 'kecuali', title: 'Kapan angka pendek boleh disebut', body:
        p('Kalau penanya ingin menyiapkan sesuatu yang harus ada lebih dulu, angka pendek justru penting. Staf yang akan melatih guru memakai rapor online perlu tahu bahwa sistemnya mungkin siap di hari keempat. Kalau ia baru bersiap di hari kedelapan, pelatihannya terlambat.',
          'Jadi pegangannya mudah: untuk ' + b('janji ke luar') + ', pakai ujung panjang. Untuk ' + b('persiapan') + ', sebut ujung pendek. Dan kalau kamu tidak tahu akan dipakai untuk apa, tanyakan sebelum teleponnya ditutup.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w05-27-rentang-butuh-alasan-dan-tanggal',
    title: 'Rentang Baru Berguna Kalau Ada Alasan dan Tanggalnya',
    excerpt: '“Tiga sampai enam hari” saja terdengar seperti mengelak. Dua tambahan kecil mengubahnya menjadi alat untuk mengambil keputusan bersama.',
    tags: ['Estimasi', 'Konsep'],
    lead: 'Dua orang bisa menyebut rentang yang persis sama. Yang satu dianggap menghindar, yang lain dianggap bisa dipercaya. Bedanya ada pada apa yang mengikuti angkanya.',
    sections: [
      { id: 'kurir', title: 'Dua pesan dari kurir', body:
        p('Kamu menunggu kiriman lemari. Kurir pertama menulis, “sampai antara jam sembilan dan jam lima.” Seharian kamu tidak berani keluar rumah, dan setiap suara mobil membuatmu mengintip jendela.',
          'Kurir kedua menulis, “antara jam sembilan dan jam lima, tergantung bongkar muat di gudang. Jam sebelas saya kabari pagi atau sore.” Lebar rentangnya sama. Namun sekarang kamu tahu harus menunggu kabar jam sebelas, dan sampai saat itu kamu bisa mengerjakan hal lain.',
          'Kurir kedua tidak lebih pintar meramal. Ia memberi tahu ' + b('apa yang menentukan') + ' dan ' + b('kapan ketidakpastiannya berkurang') + '. Dua hal itulah yang membuat rentang bisa dipakai.') },
      { id: 'bagian', title: 'Tiga bagian dari satu kalimat', body:
        anatomy('Rentang yang bisa dipakai', 'Lepaskan satu bagian, dan pendengar kehilangan satu kemampuan.',
          ['Tiga sampai enam hari.', 'Ukuran. Pendengar tahu seberapa longgar rencananya harus dibuat.'],
          ['Tiga kalau akses datanya dibuka hari ini, enam kalau harus lewat persetujuan pusat.', 'Penyebab. Pendengar tahu apa yang bisa ia bantu dorong.'],
          ['Besok siang saya sudah tahu yang mana.', 'Tanggal kepastian. Pendengar tahu kapan bisa memutuskan.']) +
        p('Bagian pertama saja sudah jujur, tetapi pasif. Orang yang mendengarnya hanya bisa menunggu. Dengan bagian kedua ia bisa bertindak, dan dengan bagian ketiga ia bisa menunda keputusan sampai waktu yang tepat.') },
      { id: 'kenapa', title: 'Kenapa alasan mengubah penerimaan', body:
        p('Tanpa alasan, lebar rentang harus ditafsirkan sendiri. Orang yang ramah mengira kamu hati-hati. Orang yang sedang tertekan mengira kamu malas memeriksa, atau sengaja menyisakan ruang untuk bersantai. Kamu tidak bisa mengendalikan tafsir mana yang muncul.',
          'Alasan yang konkret menutup ruang itu. Ia juga bisa diperiksa. Kalau kamu berkata “tergantung persetujuan pusat”, penanya bisa menelepon pusat. Kalau kamu berkata “tergantung keadaan”, tidak ada nomor yang bisa ditelepon.',
          'Di sisi lain, alasan melindungimu dari rentang asal-asalan. Ketika diminta menyebutkan apa yang memisahkan tiga dan enam, kamu kadang baru sadar bahwa belum ada apa pun di kepalamu. Kesadaran itu murah kalau datang sebelum angkanya diucapkan.') },
      { id: 'tanggal', title: 'Ketidakpastian punya jadwal', body:
        p('Orang sering membayangkan ketidakpastian sebagai kabut yang menipis perlahan sampai hari terakhir. Untuk banyak pekerjaan, bentuknya lebih mirip pintu. Sebelum satu kejadian, semuanya mungkin. Sesudahnya, sebagian besar terang.') +
        fig('Satu kejadian mempersempit rentang', 'Tugasmu adalah menemukan pintu itu, lalu mendatanginya secepat mungkin.',
          row(node('Hari ini', '3 sampai 6 hari'), arr(), node('Besok siang', 'Persetujuan data keluar', true), arr(), node('Setelahnya', '3 sampai 4, atau 5 sampai 6'))) +
        p('Kalau kejadian penentunya baru ada di hari kelima, tanggal kepastianmu nyaris tidak berguna. Itu petunjuk untuk mengubah urutan kerja: tarik bagian yang tidak pasti ke depan, supaya kabarnya datang saat orang masih bisa menyesuaikan diri.') },
      { id: 'lain', title: 'Contoh di luar pekerjaan kode', body:
        p('Bayangkan panitia yang harus memesan konsumsi. “Tamu antara delapan puluh dan seratus dua puluh” membuat pihak katering bingung. Tambahkan dua kalimat: “Bedanya rombongan dari luar kota yang belum memastikan bus. Jumat malam sudah pasti.” Katering bisa berbelanja bahan kering dulu, dan menahan belanja sayur sampai Jumat.',
          'Polanya sama dengan rilis fitur. Bagian yang tidak bergantung pada penentu bisa berjalan sekarang. Yang bergantung menunggu tanggalnya. Rentang yang lengkap membuat pembagian itu terlihat.') +
        ul('Yang aman dikerjakan di kedua kemungkinan, kerjakan hari ini.',
          'Yang mahal kalau salah tebak, tahan sampai tanggal kepastian.',
          'Yang harus dijanjikan sekarang, janjikan memakai ujung panjang.') },
      { id: 'batas', title: 'Di mana cara ini berhenti bekerja', body:
        p('Kadang penentunya bukan satu, tetapi delapan hal kecil yang sama kuatnya. Menyebut semuanya akan melelahkan. Pilih satu atau dua yang terbesar, dan akui sisanya sebagai “gangguan biasa”.',
          'Ada juga pekerjaan yang ketidakpastiannya belum punya jadwal, misalnya mencari penyebab kesalahan yang muncul sebulan sekali. Di situ rentang hari akan menyesatkan. Lebih baik janjikan batas usaha: “Saya telusuri dua hari, lalu saya kabari temuan dan pilihannya.”',
          'Dan tanggal kepastian adalah janji. Kalau besok siang tiba dan kamu belum tahu juga, tetap kirim kabar. Diam pada jam yang kamu tetapkan sendiri akan menghapus manfaat seluruh kalimatnya.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w05-28-rentang-tanda-tidak-yakin',
    title: 'Mitos “Rentang Itu Tanda Kamu Tidak Yakin”',
    excerpt: 'Memang, rentang menunjukkan ketidakyakinan. Pertanyaannya, lebih baik ia terlihat di hari pertama atau baru ketahuan saat tenggatnya sudah lewat?',
    tags: ['Mitos', 'Estimasi'],
    lead: 'Tuduhan ini sulit dibantah karena separuhnya tepat. Orang yang menyebut rentang memang sedang tidak yakin. Separuh lainnya yang perlu diluruskan.',
    sections: [
      { id: 'benar', title: 'Kenapa tuduhan ini menyengat', body:
        p('Di ruang rapat, satu angka terdengar seperti penguasaan. “Lima hari.” Titik. Orang mengangguk dan mencatat. Lalu kamu menyebut “lima sampai sembilan hari”, dan seseorang mengangkat alis: “Jadi kamu belum tahu?”',
          'Rasanya seperti ketahuan tidak belajar. Kita terbiasa dengan ujian sekolah, tempat jawaban yang benar hanya satu dan jawaban ganda dianggap mencontek kemungkinan. Perkiraan waktu bekerja dengan aturan lain. Jawabannya belum ada saat pertanyaan diajukan, jadi tidak ada seorang pun yang bisa mengetahuinya.') },
      { id: 'dokter', title: 'Orang ahli pun memakai rentang', body:
        p('Perhatikan profesi yang kamu percaya. Dokter gigi menyebut bengkak setelah cabut gigi biasanya reda dalam beberapa hari, lalu memberi tahu tanda apa yang mengharuskanmu kembali. Kamu tidak pulang sambil bergumam bahwa ia kurang yakin.',
          'Rentang dari orang ahli diterima karena ia tahu apa yang membuatnya lebar. Sebaliknya, orang yang selalu punya satu angka pasti untuk hal yang belum diperiksa seharusnya membuatmu waspada.') +
        dots('Yang dirasakan pendengar', 'Perbandingan dalam titik untuk membantu membayangkan, tanpa pengukuran.',
          ['Satu angka, hari pertama', 5, 'Terdengar sangat meyakinkan.'],
          ['Satu angka, saat meleset', 1, 'Kepercayaan jatuh sekaligus.'],
          ['Rentang, hari pertama', 3, 'Sedikit ragu, tetapi paham sebabnya.'],
          ['Rentang, saat terbukti', 4, 'Naik, karena ucapannya cocok dengan kenyataan.']) },
      { id: 'harga', title: 'Harga menyembunyikan keraguan', body:
        p('Keraguanmu tidak hilang karena tidak diucapkan. Ia hanya berpindah tempat, dari rapat hari pertama ke hari terakhir.',
          'Misalkan kamu mengerjakan fitur transfer terjadwal untuk aplikasi bank. Kamu tahu tim keamanan harus memeriksa, dan antreannya bisa seminggu. Demi terdengar mantap, kamu menyebut lima hari dan berharap antreannya pendek. Bagian pemasaran lalu menyiapkan pengumuman untuk hari keenam.') +
        vs('Keraguan yang sama, dua waktu berbeda', 'Disimpan', 'Diucapkan',
          ['Pengumuman sudah dijadwalkan', 'Pengumuman menunggu lampu hijau'],
          ['Tim keamanan kaget didesak', 'Tim keamanan dipesan dari awal'],
          ['Kamu cemas sendirian', 'Risikonya dipikirkan bersama'],
          ['Koreksi di hari kelima', 'Penyesuaian di hari pertama']) +
        p('Yang membuat orang marah jarang ketidakpastiannya. Mereka marah karena baru tahu setelah pilihannya habis.') },
      { id: 'lebar', title: 'Rentang juga bisa disalahgunakan', body:
        p('Mitos ini tidak lahir dari udara kosong. Ada orang yang menyebut “dua hari sampai dua bulan” supaya tidak pernah salah. Jawaban semacam itu selalu benar dan tidak pernah berguna.',
          'Rentang selebar itu sebenarnya pesan lain yang salah kemasan. Terjemahannya: “aku belum memeriksa cukup jauh untuk menjawab.” Maka ucapkan itu saja, disertai rencana pemeriksaannya: “Beri saya sampai besok untuk membaca aturan transfernya. Setelah itu saya bisa menyebut rentang yang masuk akal.”',
          'Sebagai pegangan kasar, kalau ujung panjangmu lebih dari tiga atau empat kali ujung pendek, coba pecah pekerjaannya. Sering kali hanya satu bagian yang liar. Bagian lain ternyata cukup jelas dan bisa dijanjikan terpisah.') },
      { id: 'ganti', title: 'Keyakinan pengganti', body:
        p('Alih-alih bertanya “apakah aku terdengar yakin?”, tanyakan “apakah aku tahu persis apa yang membuatku ragu?” Pertanyaan kedua bisa dijawab dengan pekerjaan.',
          'Kamu boleh yakin pada sebagian dan ragu pada sisanya. Ucapkan keduanya dengan nada yang sama tegasnya:') +
        ul('“Kodenya lima hari, dan untuk itu saya yakin.”',
          '“Pemeriksaan keamanan antara satu dan lima hari kerja. Itu di tangan tim lain.”',
          '“Besok saya dapat nomor antreannya, lalu kita bisa menetapkan tanggal pengumuman.”') +
        p('Tidak ada kata “mungkin” yang mengambang di sana. Keraguannya punya alamat, dan itulah yang membuat rentang terdengar sebagai hasil pemeriksaan.') },
      { id: 'kecuali', title: 'Kapan orang wajar menuntut satu angka', body:
        p('Kalau pekerjaannya rutin dan kamu tetap menjawab dengan rentang lebar, tuduhan “tidak yakin” ada benarnya. Tim yang sudah lima kali menambah jenis transfer seharusnya bisa menyebut angka yang cukup sempit.',
          'Penanya juga berhak atas satu tanggal ketika ia harus menandatangani sesuatu. Berikan ujung panjangnya, dan simpan rentang sebagai penjelasan. Yang tidak perlu kamu berikan adalah kepastian palsu hanya supaya sebuah rapat berakhir dengan nyaman.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w05-29-templat-kalimat-estimasi',
    title: 'Templat Kalimat Estimasi yang Bisa Langsung Dikirim',
    excerpt: 'Lima kalimat dengan bagian kosong untuk diisi: rentang, dua syarat, tanggal kepastian, dan angka untuk pihak lain. Lengkap dengan satu contoh utuh.',
    tags: ['Estimasi', 'Panduan'],
    lead: 'Menyusun kata saat ditunggu orang itu sulit. Siapkan kerangkanya sekarang, supaya nanti tenagamu tinggal dipakai untuk memikirkan isinya.',
    sections: [
      { id: 'templat', title: 'Templatnya', body:
        p('Salin kalimat ini ke catatan yang mudah kamu buka dari ponsel:') +
        quote('“Perkiraan saya ___ sampai ___ hari. Yang pendek kalau ___. Yang panjang kalau ___. Hari ___ saya sudah tahu lebih pasti dan akan mengabari. Kalau perlu berjanji ke pihak lain sekarang, pakai angka yang panjang.”') +
        p('Ada enam bagian kosong. Dua berisi angka, dua berisi keadaan, satu berisi hari, dan satu lagi sudah terisi dengan nasihat yang paling sering terlupa. Mari isi satu per satu dengan sebuah contoh.') },
      { id: 'kasus', title: 'Kasusnya: jadwal bus yang bisa diubah', body:
        p('Kamu merawat aplikasi tiket bus antarkota. Bagian operasional meminta penumpang bisa memindahkan jadwal keberangkatan sendiri, tanpa menelepon. Mereka menunggu jawabanmu sebelum rapat jam tiga.',
          'Kamu sudah melihat kodenya sebentar. Kursi dan jadwal ada di basis data sendiri. Yang belum jelas adalah selisih harga: kalau jadwal baru lebih murah, apakah penumpang mendapat pengembalian? Kalau iya, kamu harus menyambung ke layanan pembayaran.') },
      { id: 'isi', title: 'Mengisi dari belakang', body:
        p('Urutan yang paling lancar justru dimulai dari keadaan, baru angkanya. Kalau kamu mulai dari angka, dua syaratnya akan terasa dikarang untuk membenarkan angka tersebut.') +
        ol(b('Cari pemisahnya.') + ' Satu keputusan yang paling mengubah ukuran: ada pengembalian uang atau tidak.',
          b('Bayangkan jalan pendek.') + ' Selisih harga hangus. Kamu mengubah jadwal, memindahkan kursi, mengirim tiket baru. Empat hari kerja biasa.',
          b('Bayangkan jalan panjang.') + ' Ada pengembalian. Tambah alur uang, pencatatan, dan uji bersama bagian keuangan. Sembilan hari.',
          b('Tentukan hari kepastian.') + ' Keputusan soal selisih harga bisa diambil di rapat hari ini, dan aturan tertulisnya kamu minta besok. Jadi Rabu siang.',
          b('Baca sebagai penerima.') + ' Bisakah orang operasional menyalinnya ke grup lain tanpa bertanya lagi kepadamu?') +
        range('Dua jalan dalam satu rentang', 'Contoh hitungan. Bagian yang sama di kedua jalan bisa dimulai hari ini.', 'hari', 10,
          { name: 'Selisih hangus', from: 4, to: 5 },
          { name: 'Selisih dikembalikan', from: 7, to: 9 },
          { name: 'Rentang gabungan', from: 4, to: 9, note: 'sampai keputusan keluar' }) },
      { id: 'hasil', title: 'Hasil jadinya', body:
        quote('“Perkiraan saya 4 sampai 9 hari kerja. Yang pendek kalau selisih harga tidak dikembalikan. Yang panjang kalau ada pengembalian uang, karena harus menyambung ke layanan pembayaran. Rabu siang saya sudah tahu lebih pasti dan akan mengabari. Kalau perlu berjanji ke agen sekarang, pakai angka 9.”') +
        p('Pesan ini bisa mengubah jalannya rapat. Orang operasional kini tahu bahwa aturan selisih harga bernilai beberapa hari kerja. Mereka mungkin memutuskan versi pertama hanya melayani jadwal dengan harga yang sama, dan rentangnya langsung menyempit.',
          'Perhatikan juga kata “agen”. Kamu mengganti “pihak lain” dengan nama pihak yang sesungguhnya. Templat akan terasa manusiawi kalau setiap kata umum diganti dengan kata dari pekerjaan nyata.') },
      { id: 'variasi', title: 'Versi untuk keadaan lain', body:
        table(['Keadaan', 'Kalimat yang diubah'],
          ['Pertanyaan lewat obrolan santai', '“Sekitar seminggu, bisa dua kalau ada urusan uang. Rabu kupastikan.”'],
          ['Belum sempat memeriksa', '“Belum bisa menyebut angka. Jam empat saya kirim rentangnya.”'],
          ['Tanggalnya tidak bisa geser', '“Untuk tanggal itu yang muat adalah ___. Sisanya menyusul.”'],
          ['Perkiraan berubah di tengah jalan', '“Kemarin 4 sampai 9. Sekarang 7 sampai 9, karena ___.”']) +
        p('Baris terakhir jarang disiapkan orang, padahal paling sering dibutuhkan. Menyebut rentang lama di samping yang baru menunjukkan bahwa kamu memperbarui perhitungan. Penerima tidak perlu menggulir obrolan untuk mencari apa yang berubah.') },
      { id: 'cek', title: 'Sebelum menekan kirim', body:
        checks('Periksa kalimatmu',
          'Kedua syarat menyebut kejadian nyata. “Kalau lancar” belum dihitung.',
          'Jelas apakah harinya hari kerja atau hari kalender.',
          'Hari kepastian datang jauh sebelum ujung pendek.',
          'Ada angka yang disarankan untuk diteruskan ke orang lain.',
          'Pengingat untuk hari kepastian sudah terpasang di ponselku.') +
        p('Kalau pekerjaannya kecil dan rutin, buang templat ini dan jawab saja, “nanti sore selesai.” Enam bagian kosong untuk tugas tiga puluh menit akan membuatmu terdengar seperti formulir.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w05-30-reaksi-orang-pada-rentang',
    title: 'Apa yang Terjadi Setelah Kamu Menyebut Rentang?',
    excerpt: 'Dicatat ujung pendeknya, ditawar, atau ditanya sebabnya? Reaksi orang terhadap rentangmu memberi petunjuk tentang apa yang perlu kamu perbaiki.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Ingat kembali terakhir kali kamu menjawab “sekitar sekian sampai sekian”. Jangan pikirkan angkanya. Pikirkan wajah, nada, atau balasan pertama yang kamu terima.',
    sections: [
      { id: 'reaksi', title: 'Pertanyaan 1: Apa kalimat pertama mereka?', body:
        p('Pilih satu kejadian nyata, lalu cari reaksi yang paling mirip. Tiap reaksi menceritakan apa yang sampai ke telinga mereka, dan itu sering berbeda dengan apa yang kamu maksud.') +
        table(['Reaksi', 'Yang mungkin sampai', 'Coba lain kali'],
          ['“Oke, tiga hari ya.”', 'Hanya ujung pendek', 'Sebut ujung panjang lebih dulu'],
          ['“Dua bisa?”', 'Rentang dianggap harga awal', 'Bicarakan isi yang dikurangi'],
          ['“Bedanya apa?”', 'Mereka ingin membantu', 'Jawab dengan satu penyebab konkret'],
          ['“Yang pasti dong.”', 'Mereka harus berjanji ke orang lain', 'Beri ujung panjang sebagai janji'],
          ['Diam, lalu tidak dibahas', 'Kekecewaan yang disimpan', 'Tanyakan apa yang terganggu']) +
        p('Kalau kamu tidak ingat reaksinya, itu juga jawaban. Mungkin kamu mengirim angkanya lalu cepat-cepat pergi, karena tidak nyaman menunggu balasan.') },
      { id: 'dirimu', title: 'Pertanyaan 2: Apa yang kamu lakukan setelahnya?', body:
        p('Bagian ini lebih menentukan daripada reaksi mereka. Coba jujur: ketika alis mereka terangkat, apakah angkamu ikut turun?') +
        quad('Peta percakapanmu', 'Cari kotak yang paling sering kamu tempati. Kotak yang disorot layak dituju.', ['Angkamu berubah', 'Angkamu tetap'], ['Isinya dibahas', 'Isinya tidak dibahas'],
          [['Berunding', 'Isi dikurangi, waktu ikut turun. Sehat.'], ['Menjelaskan', 'Mereka paham sebabnya dan menyesuaikan rencana.'],
            ['Mengalah', 'Angka turun, pekerjaannya sama. Masalahnya ditunda.'], ['Bersikeras', 'Angka bertahan, tetapi mereka merasa ditolak.']], 1) +
        p('Kotak “Mengalah” layak diwaspadai. Dari luar ia tampak seperti kerja sama yang baik. Padahal kalau isi pekerjaannya tidak berkurang, menurunkan angka hanya memindahkan pertengkaran ke hari terakhir.',
          'Kotak “Berunding” sama sehatnya dengan “Menjelaskan”. Bedanya hanya pada apakah memang ada bagian yang bisa dilepas.') },
      { id: 'balik', title: 'Pertanyaan 3: Bagaimana kalau kamu yang menerima?', body:
        p('Sekarang tukar kursi. Kamu memesan kue untuk syukuran, dan toko kue menjawab, “dua sampai lima hari”. Apa yang ingin kamu tanyakan?',
          'Kemungkinan besar kamu ingin tahu apakah kue itu akan ada pada hari acara. Selebihnya kurang penting. Kamu mungkin juga ingin tahu apakah ada yang bisa kamu lakukan, misalnya memilih hiasan yang lebih sederhana.') +
        screens('Tiga jawaban dari toko kue', 'Bayangkan menerima masing-masing. Mana yang membuatmu bisa melanjutkan hari?',
          { name: 'Satu angka', state: 'error', text: '“Dua hari.” Lalu mundur di hari kedua.' },
          { name: 'Rentang kosong', state: 'empty', text: '“Dua sampai lima hari.” Kamu masih bingung.' },
          { name: 'Rentang berisi', state: 'ok', text: '“Untuk Sabtu aman. Kalau hiasannya polos, Kamis bisa.”' }) +
        p('Jawaban ketiga bahkan hampir tidak terdengar seperti rentang. Ia langsung menjawab kebutuhanmu. Bandingkan dengan pesan estimasi terakhir yang kamu kirim: apakah ia menjawab kebutuhan penanya, atau hanya melaporkan isi pikiranmu?') },
      { id: 'pola', title: 'Pertanyaan 4: Apakah reaksinya selalu sama?', body:
        p('Pikirkan dua orang yang sering bertanya “berapa lama” kepadamu. Jika keduanya bereaksi sama, yang perlu diubah kemungkinan adalah caramu menyampaikan. Jika hanya satu yang selalu menawar, mungkin ada tekanan di posisinya yang belum kamu ketahui.') +
        ul('Kepada siapa orang itu harus melapor setelah berbicara denganmu?',
          'Pernahkah angkamu membuatnya malu di depan orang lain?',
          'Apakah ia pernah tahu hasil akhirnya, atau hanya mendengar perkiraannya?') +
        p('Pertanyaan ketiga sering menjelaskan banyak hal. Orang yang tidak pernah melihat rentangmu terbukti tidak punya alasan untuk mempercayainya. Mengabari “selesai di hari kelima, sesuai rentang” terasa seperti pamer kecil, padahal itu bahan kepercayaan untuk percakapan berikutnya.') },
      { id: 'langkah', title: 'Satu langkah untuk percakapan berikutnya', body:
        p('Pilih satu orang dan satu perubahan. Kalau ia biasa mencatat ujung pendek, mulailah dari ujung panjang: “Paling lama enam hari, bisa tiga kalau aksesnya keluar besok.” Kalau ia biasa menawar, siapkan satu bagian yang boleh dilepas sebelum percakapan dimulai.',
          'Lalu ajukan satu pertanyaan yang jarang ditanyakan oleh pemberi estimasi: ' + b('“Angka ini akan Bapak atau Ibu pakai untuk apa?”') + ' Jawabannya mungkin menunjukkan bahwa selama ini kamu menjawab dengan teliti, hanya saja untuk pertanyaan yang berbeda.',
          'Beri waktu juga. Orang yang bertahun-tahun menerima satu angka tidak akan menyukai dua angka dalam sekali percakapan. Ukur kemajuannya dari hal kecil, seperti ketika ia mulai bertanya apa yang membuatnya bisa lebih cepat.') },
    ],
  },
];
