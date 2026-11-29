// Bodies of the digitalisation series (see meta.ts). Written by Khoiron Rois from the author's own
// experience; the first person is the author's own voice, kept on purpose.
import type { DeckSlide, PostSlide } from '../../data';
import { p, ul, ol, b, h3, quote, table, fig, node, ask, arr, row, pair, loop, type Full } from '../../blog-html';
import { parts } from './meta';

const [s1, s2, s3, s4, s5] = parts.map((x) => x.slug);
const next = (slug: string, text: string) => p(`${b('Berikutnya:')} ${text} <a href="#blog/${slug}">Lanjut baca →</a>`);

// ───────────────────────────── Blog ─────────────────────────────

export const noteBodies: Record<string, Full> = {
  [s1]: {
    lead: 'Digitalisasi jarang gagal karena teknologi. Akarnya hampir selalu knowledge transfer yang putus.',
    sections: [
      { id: 'seri', title: 'Kenapa seri ini ada', body:
        p('<em>Seri catatan dari sekitar enam tahun pengalaman saya sebagai software and product engineer, khususnya di era sebelum AI. Untuk pembaca di manajemen engineering, manajemen bisnis, dan manajemen organisasi.</em>',
          'Banyak bisnis memulai digitalisasi dengan semangat besar dan anggaran yang jelas. Lalu, beberapa bulan kemudian, proyeknya molor, budget membengkak, dan semua pihak saling menyalahkan. Dari pengalaman saya, kegagalan seperti ini jarang berawal dari masalah teknis. Akarnya hampir selalu satu: ' + b('knowledge transfer yang putus') + '.',
          'Seri ini menelusuri putusnya rantai itu dari atas ke bawah, mulai dari business owner, product manager dan project manager, hingga tim teknis. Kita mulai dari puncaknya.') },
      { id: 'masalah', title: 'Masalahnya: hanya melihat input dan output', body:
        p('Banyak business owner tidak memahami cara kerja pembangunan aplikasi atau produk digital. Fokusnya hanya pada investasi, yaitu uang masuk dan hasil keluar. Prosesnya diterima jadi begitu saja.',
          'Padahal digitalisasi adalah kerja organisasi. Business owner punya tangan kanan dan tangan kiri, yaitu product manager dan project manager. Bila komunikasi ketiganya lemah, muncul ' + b('gray zone') + ': area abu-abu yang informasinya tidak pernah didapat secara gamblang. Tidak ada yang tahu persis apa yang dijanjikan, kapan, dan dengan biaya berapa.',
          'Peran business analyst sebenarnya relevan di sini. Bila sumber daya riset tidak mendukung, peran ini bisa dirangkap product manager.') +
        h3('Akar masalahnya: goals yang tidak pernah diucapkan') +
        p('Banyak business owner memulai digitalisasi tanpa benar-benar merumuskan apa yang ingin dicapai. Yang disampaikan ke tim adalah bentuknya, misalnya "saya mau aplikasi", sedangkan tujuannya tinggal di kepala pemilik. Product manager dan project manager lalu bekerja dengan tebakan, dan tebakan itu diwariskan ke tim teknis.',
          'Cara pandang investasi memperparah keadaan. Investasi hanya mengenal dua titik: uang yang masuk dan hasil yang keluar. Padahal kerja sama terbangun justru di antara dua titik itu, yaitu di prosesnya.',
          'Tanda-tanda gray zone biasanya mudah dikenali:') +
        ul('Pertanyaan pemilik hanya dua: kapan jadi dan berapa biayanya.',
          'Product manager dan project manager tidak bisa menjawab dengan gamblang apa yang sebenarnya sudah dijanjikan.',
          'Permintaan baru datang di tengah jalan tanpa catatan, lalu dikerjakan begitu saja.') +
        quote(b('Ilustrasi.') + ' Sebuah perusahaan meminta aplikasi selesai dalam tiga bulan. Di bulan kedua, pemilik meminta fitur baru yang terlihat kecil. Tim mengerjakannya diam-diam, timeline molor, dan di akhir proyek pemilik bertanya mengapa jadwalnya meleset. Tidak ada catatan kapan permintaan itu datang dan apa konsekuensinya.') },
      { id: 'solusi', title: 'Solusinya: kontrak cara kerja per milestone', body:
        p('Business owner, product manager, dan project manager menyepakati kontrak cara kerja bersama. Kontrak disusun per milestone, karena proyek digital umumnya bertahap dan setiap tahap punya goals yang harus terpenuhi.', 'Alurnya:') +
        ol('Business owner menyampaikan goals milestone pertama, biasanya MVP (minimum viable product).',
          'Project manager menghitung budget dan timeline. Product manager mengevaluasi product requirement dan resource yang dibutuhkan.',
          'Keduanya menemukan titik tengah strategi dan formasi pengembangan, lalu menyampaikannya ke business owner.',
          'Business owner menimbang: memangkas budget bila over budget, atau meminta hal di luar ekspektasi seperti percepatan development. Bila ada perubahan, strategi dan formasi direvisi.',
          'Saat titik tengah tercapai, kontrak milestone ditandatangani.') +
        fig('Perubahan boleh masuk, asal lewat kontrak', 'Alur kontrak milestone: lima langkah, satu keputusan.',
          row(node('Goals milestone', 'Business owner'), arr(), node('Usulan strategi', 'PM dan PjM'), arr(), ask('Owner setuju?'), arr('ya'), node('Kontrak milestone', 'Ditandatangani bersama', true), arr(), node('Development', 'Sesuai kontrak')),
          loop(b('Tidak setuju:') + ' revisi usulan (budget atau kecepatan), lalu ajukan ulang.'),
          loop(b('Ada perubahan saat development:') + ' naik lagi ke kontrak, bukan langsung ke meja programmer.')) +
        p('Usulan yang ditolak kembali direvisi sampai titik tengah tercapai. Setelah development berjalan, setiap perubahan naik lagi ke kontrak, bukan langsung ke meja programmer.') +
        h3('Siapa menyiapkan apa') +
        p('Sebelum kontrak ditandatangani, ketiga pihak membawa bagiannya masing-masing.') +
        table(['Peran', 'Yang disiapkan', 'Pertanyaan yang dijawab'],
          ['Business owner', 'Goals milestone, misalnya MVP', 'Apa yang ingin dicapai di tahap ini?'],
          ['Project manager', 'Kalkulasi budget dan timeline', 'Berapa biayanya dan kapan selesai?'],
          ['Product manager', 'Evaluasi product requirement dan resource', 'Apa yang dibangun dan siapa yang mengerjakannya?']) +
        p('Goals dari business owner harus sampai lebih dulu, karena dua kalkulasi berikutnya bergantung padanya. Project manager tidak bisa menghitung budget untuk tujuan yang kabur, dan product manager tidak bisa menyiapkan resource untuk produk yang belum jelas bentuknya.') +
        h3('Tawar-menawar yang sehat') +
        p('Usulan pertama jarang langsung disetujui, dan itu wajar. Biasanya business owner bereaksi dengan salah satu dari dua cara:') +
        ul(b('"Ini over budget."') + ' Budget dipangkas, sehingga strategi dan formasi tim dihitung ulang dengan anggaran yang lebih kecil.',
          b('"Ini terlalu lambat."') + ' Pemilik bertanya elemen apa yang bisa mempercepat development, sehingga formasi dan resource ditinjau ulang.') +
        p('Keduanya sah. Yang penting, setiap permintaan dijawab dengan hitungan baru, bukan dengan janji. Kontrak baru ditandatangani setelah titik tengah itu benar-benar ditemukan.',
          'Isi kontraknya sendiri sederhana: goals milestone, budget, timeline, formasi tim, dan cara menangani perubahan beserta konsekuensinya.',
          'Kontrak ini bukan alat untuk melarang perubahan, melainkan proses untuk mengelola perubahan dengan sadar. Product manager dan project manager berperan mengingatkan bahwa setiap perubahan di tengah development cycle punya risiko, misalnya timeline molor dan budget berubah. Bila business owner ingin mengubah arah, kontrak diperbarui dan konsekuensinya disepakati bersama, sehingga tidak ada pihak yang merasa ditekan.') +
        h3('Bukankah ini bertentangan dengan agile?') +
        p('Tidak. Agile menerima perubahan, dan kontrak ini juga. Yang diatur adalah jalurnya. Sudah menjadi sifat product manager dan project manager yang baik untuk selalu mengingatkan bahwa setiap perubahan membawa risiko. Kontrak hanya menuliskan kebiasaan itu supaya berlaku untuk semua pihak.') +
        h3('Kontrak juga menguji realisme') +
        p(`Tidak banyak organisasi mampu menghadirkan banyak orang dalam satu pengembangan produk. Di sinilah kontrak berguna untuk dua arah. Business owner yang tidak realistis akan melihat hitungan resource yang sebenarnya. Product manager dan project manager yang terlalu percaya diri dipaksa menuliskan kemampuan timnya di atas kertas. Cara menghitung kemampuan itu dibahas di <a href="#blog/${s4}">Part 4</a>.`,
          'Dalam ilustrasi tadi, fitur baru di bulan kedua tetap bisa masuk. Bedanya, ia masuk lewat pembaruan kontrak yang mencatat tambahan waktu dan biayanya. Tidak ada lagi kejutan di akhir.') },
      { id: 'kasus', title: 'Pendalaman kasus: harga sebenarnya dari satu permintaan kecil', body:
        p('Mari lihat ilustrasi tadi lebih dekat. Permintaan di bulan kedua terlihat kecil bagi pemilik, tetapi di dalam tim ia memicu rantai biaya yang tidak terlihat.', b('Tanpa kontrak:')) +
        ul('Programmer berhenti di tengah pekerjaan untuk mengerjakan fitur baru, lalu butuh waktu untuk kembali ke konteks semula.',
          'QA harus menguji ulang bagian yang sebelumnya sudah lolos.',
          'Project manager tidak punya dasar untuk menjelaskan keterlambatan, karena permintaan itu tidak pernah tercatat.',
          'Pemilik hanya melihat hasil akhirnya: jadwal meleset, tanpa tahu sebabnya adalah permintaannya sendiri.') +
        p(b('Dengan kontrak') + ', permintaan yang sama dicatat, lalu product manager dan project manager menghitung dampaknya. Pemilik mendapat tiga pilihan yang jelas:') +
        ol('Menunda fitur itu ke milestone berikutnya.', 'Menukarnya dengan fitur lain yang belum dikerjakan.', 'Menambah waktu dan biaya, dicatat dalam pembaruan kontrak.') +
        p('Apa pun pilihannya, keputusan tetap di tangan pemilik dan diambil dengan informasi lengkap. Gray zone hilang ketika semua pihak tahu harga dari setiap perubahan.') },
      { id: 'berikutnya', title: 'Berikutnya di Part 2', body:
        next(s2, 'kontrak sudah ditandatangani, tetapi bagaimana product manager menerjemahkannya ke tim? Ternyata banyak manajer gagal di sini, karena mereka belum memetakan satu hal paling dasar dari bisnisnya sendiri.') }
    ]
  },

  [s2]: {
    lead: 'Tanpa peta proses bisnis, tim teknis membangun sistem berdasarkan tebakan.',
    sections: [
      { id: 'pembuka', title: 'Setelah kontrak ditandatangani', body:
        p(`Di <a href="#blog/${s1}">Part 1</a>, kontrak milestone sudah ditandatangani. Goals jelas, budget dan timeline disepakati. Lalu product manager dan project manager kembali ke timnya, dan di sinilah banyak proyek mulai tersendat.`) },
      { id: 'masalah', title: 'Masalahnya: manajer yang sulit menjelaskan cara kerjanya', body:
        p('Banyak project manager dan product manager kesulitan mengomunikasikan cara kerja kepada tim. Mereka tahu apa yang diminta business owner, tetapi tidak bisa menjelaskan bagaimana permintaan itu bekerja di dunia nyata.',
          'Penyebabnya sering satu: proses bisnisnya belum pernah dipetakan. Setiap organisasi punya cara kerja yang unik. Tanpa peta itu, manajer tidak bisa merancang kerja tim dengan lancar, dan tim teknis membangun sistem berdasarkan tebakan.',
          'Akibatnya berantai. Product manager menulis requirement dari keinginan pemilik, bukan dari cara bisnis itu berjalan. Project manager menghitung timeline untuk pekerjaan yang bentuknya belum diketahui. Tim teknis menerima tugas yang terlihat lengkap, padahal ada langkah bisnis yang tidak pernah disebut siapa pun.',
          'Urutannya sebenarnya sederhana: ' + b('pahami dulu proses bisnisnya') + ', baru tuangkan menjadi rancangan kerja tim. Banyak manajer melompati langkah pertama.') },
      { id: 'bpm', title: 'Solusinya: business process model sebagai fondasi', body:
        p('Business process model (BPM) memetakan alur bisnis secara rinci, termasuk keterkaitan antara tim development dan tim penjualan atau marketing. Peta inilah yang kemudian dituangkan menjadi rancangan kerja tim.',
          'BPM mempertemukan dua dunia yang jarang duduk bersama: tim yang membangun produk dan tim yang menjualnya. Sebuah peta proses yang baik menjawab tiga hal untuk setiap langkah: ' + b('siapa pelakunya') + ', ' + b('apa yang ia lakukan') + ', dan ' + b('data apa yang lahir dari langkah itu') + '.',
          'Dua contoh menunjukkan mengapa peta ini berbeda di setiap bisnis:') +
        ul(b('Bisnis broker.') + ' Di dalam sistem broker ada agent yang punya fungsi di lapangan agar produk laku. Saat broker mengadopsi digitalisasi, sistem harus menyediakan semua yang dibutuhkan agent. Tanpa memahami pekerjaan agent, tim akan membangun fitur yang tidak pernah dipakai.',
          b('Bisnis retail.') + ' Ada proses stock in dan stock out. Barang yang masuk didaftarkan dulu ke sistem dan mendapat ID unik, lalu setiap transaksi penjualan tercatat lewat scanner di aplikasi point of sale (POS). Satu langkah yang terlewat di peta, misalnya pendaftaran barang, membuat seluruh laporan stok tidak bisa dipercaya.') +
        fig('Setiap langkah bisnis harus punya pasangan di sistem', 'Contoh proses stok di bisnis retail: tiga langkah bisnis (atas) dan pasangannya di sistem (bawah).',
          row(pair(node('Barang masuk', 'Stock in'), node('Daftarkan barang', 'Barang dapat ID unik', true)), arr(),
            pair(node('Barang dijual', 'Transaksi penjualan'), node('Scan di POS', 'Scanner membaca ID')), arr(),
            pair(node('Barang keluar', 'Stock out'), node('Catat transaksi', 'Stok ikut berkurang')))) +
        p('Langkah yang disorot adalah titik rawannya. Bila pendaftaran barang terlewat di peta, scanner tidak punya ID untuk dibaca dan seluruh catatan stok sesudahnya ikut salah.') +
        h3('Membaca peta retail langkah demi langkah') +
        ol('Barang datang dan didaftarkan lebih dulu ke sistem.', 'Sistem mengidentifikasi barang itu, sehingga setiap produk punya ID sendiri.',
          'Saat barang dijual, scanner di aplikasi POS membaca ID tersebut.', 'Transaksi tercatat, dan stok keluar ikut tercatat bersamanya.') +
        p('Dari empat langkah ini, tim teknis langsung tahu apa yang harus dibangun: pendaftaran barang, pembuatan ID, pembacaan scanner, dan pencatatan transaksi. Tidak ada yang perlu ditebak, karena setiap fitur lahir dari satu langkah nyata di toko.') },
      { id: 'kasus', title: 'Pendalaman kasus: aplikasi broker yang tidak dipakai agent', body:
        p('Bayangkan sebuah perusahaan broker membangun aplikasi tanpa memetakan prosesnya lebih dulu. Tim teknis menerima daftar fitur dari kantor pusat, lalu membangunnya dengan rapi. Aplikasinya selesai tepat waktu, tetapi agent di lapangan tetap bekerja dengan cara lama.',
          'Kodenya tidak salah. Hanya saja, tidak ada yang pernah bertanya bagaimana agent benar-benar bekerja. BPM memaksa pertanyaan itu muncul di awal:') +
        ol(b('Siapa pelakunya?') + ' Agent, pelanggan, dan pihak kantor yang terlibat di setiap langkah.',
          b('Apa urutan kerjanya?') + ' Dari agent menawarkan produk sampai produk itu laku.',
          b('Apa yang dibutuhkan di tiap langkah?') + ' Informasi dan alat yang harus disediakan sistem agar langkah itu berjalan.') +
        p('Jawaban ketiganya menjadi daftar fitur yang sebenarnya. Fitur yang tidak menjawab satu pun langkah di peta patut dipertanyakan sebelum dikerjakan.') },
      { id: 'diperbarui', title: 'Peta itu harus terus diperbarui', body:
        p('Proses bisnis tidak statis. Ia berubah mengikuti cara kerja pasar; cara kerja pasar lima tahun lalu tentu berbeda dengan hari ini. Karena itu BPM harus beradaptasi, dan dibutuhkan dua peran yang bekerja bersama:') +
        ul(b('Tim Business Process Improvement (BPI)') + ' yang terus memperbarui BPM sesuai perubahan bisnis.',
          b('Scrum Master') + ' di sisi development, dalam metode agile. Scrum Master memantau kelancaran development, mendeteksi hambatan sejak dini, dan memfasilitasi tim ketika masalah muncul akibat perubahan proses bisnis.') +
        p('Keduanya menjadi jembatan: BPI memastikan peta bisnis selalu terbaru, Scrum Master memastikan perubahan peta itu sampai ke tim tanpa merusak ritme kerja.') +
        table(['Peran', 'Menghadap ke', 'Tugas utama'],
          ['Tim BPI', 'Bisnis dan pasar', 'Mengukuhkan informasi terbaru tentang proses bisnis ke dalam BPM'],
          ['Scrum Master', 'Tim development', 'Menjaga kelancaran development dan menangani hambatan sejak dini']) +
        h3('Ketika peta berubah di tengah jalan') +
        p('Misalkan cara kerja agent di sebuah perusahaan broker sedikit dimodifikasi saat development sedang berjalan. Tanpa dua peran tadi, tim baru tahu setelah fitur yang mereka bangun tidak lagi cocok dengan kenyataan.', 'Dengan dua peran tadi, urutannya begini:') +
        ol('Tim BPI mencatat perubahan itu di BPM.', 'Scrum Master membawanya ke tim development dan memeriksa pekerjaan mana yang terdampak.',
          'Hambatan diketahui sejak dini, sehingga penyelesaiannya bisa lebih intens.',
          `Bila dampaknya menyentuh budget atau timeline, perubahan itu naik ke kontrak milestone seperti dibahas di <a href="#blog/${s1}">Part 1</a>.`) },
      { id: 'berikutnya', title: 'Berikutnya di Part 3', body:
        next(s3, 'peta sudah ada, tapi peta yang hanya tersimpan di kepala manajer tidak ada gunanya. Bagaimana menyampaikannya agar dibaca, bahkan oleh orang yang tidak suka membaca?') }
    ]
  },

  [s3]: {
    lead: 'Masalahnya datang dari dua arah: manajer gagal menyampaikan, tim gagal menerima.',
    sections: [
      { id: 'pembuka', title: 'Peta yang tidak dibaca', body:
        p(`Peta bisnis dari <a href="#blog/${s2}">Part 2</a> sudah digambar. Tetapi peta itu baru berguna bila sampai ke tangan tim, dan dibaca. Di titik ini, masalahnya datang dari dua arah sekaligus.`) },
      { id: 'masalah', title: 'Masalahnya: dua sisi yang sama-sama gagal', body:
        p(b('Sisi manajer.') + ' Banyak project manager kurang kreatif dan kurang inisiatif membuat dokumentasi yang bisa dibaca tim teknis. Tim tidak diajak secara "kekeluargaan" untuk memahami produk yang dibangun bersama; yang ditekankan hanya hasil kerja. Banyak meeting dengan business owner bahkan berlalu tanpa notulen.',
          b('Sisi tim teknis.') + ' Ada juga kasus sebaliknya: dokumentasi sudah detail, dari sisi teknis hingga dampak bisnis. Namun tim tidak menerapkan literasi first, yaitu membaca dan memahami konteks sebelum mulai bekerja. Sering kali ini karena edukasi tentang kultur kerja tidak pernah tersampaikan, dan tidak semua orang punya literasi yang tinggi.',
          'Hasil keduanya sama: ownership terhadap produk tidak dijiwai.') +
        h3('Mengapa keduanya terjadi') +
        p('Di sisi manajer, penyebabnya adalah cara memandang tim. Ketika yang dihargai hanya hasil pekerjaan, menjelaskan konteks terasa seperti membuang waktu. Padahal tim yang tidak diajak memahami produk hanya bisa menjalankan perintah.',
          'Di sisi tim teknis, masalahnya jarang berupa kemalasan. Lebih sering, tidak ada yang pernah mengajarkan bahwa membaca konteks adalah bagian dari pekerjaan. Kultur kerja tidak tumbuh sendiri; ia harus disampaikan.',
          'Karena itu solusinya juga harus dua arah: manajer memperbaiki cara menyampaikan, tim memperbaiki cara menerima.') },
      { id: 'media', title: 'Solusi pertama: sampaikan dengan media yang tepat', body:
        p('Tim teknis cenderung bekerja dengan data, jadi budaya kerjanya harus menekankan data yang disiapkan dengan baik dan dibaca dengan pemahaman yang sama. Caranya lewat dua media:') +
        ul(b('Mikromodul tekstual.') + ' Informasi disampaikan sesingkat mungkin. Pembaca dengan literasi rendah pun diajak masuk lewat rasa penasaran, dan semakin lama membaca, rasa penasarannya semakin tumbuh.',
          b('Dokumentasi audiovisual.') + ' Setiap one-on-one atau konferensi dengan business owner dan tim eksternal harus terdokumentasi. Alatnya sudah tersedia, dari fitur catatan otomatis Google Meet hingga perangkat perekam kecil yang mengubah audio menjadi teks.') +
        h3('Seperti apa mikromodul itu') +
        p('Mikromodul adalah satu halaman pendek untuk satu topik. Pembaca bisa menghabiskannya dalam sekali duduk, lalu menemukan tautan ke halaman berikutnya. Orang dengan literasi rendah tidak dipaksa menelan buku tebal. Ia diajak selangkah demi selangkah, dan rasa penasarannya tumbuh seiring ia membaca.',
          'Cara lama adalah buku PRD yang panjang dan tebal. Buku seperti itu lengkap, tetapi hampir tidak ada yang membacanya sampai habis. Seri yang sedang kamu baca ini pun sengaja disusun dengan cara mikromodul.') +
        h3('Setiap meeting meninggalkan jejak') +
        p('Product manager dan project manager menghabiskan banyak waktu di one-on-one dan konferensi dengan business owner serta tim eksternal. Keputusan penting lahir di sana. Bila meeting itu tidak bernotulen, keputusan hanya hidup di ingatan pesertanya, dan tim teknis menerimanya sebagai kabar dari mulut ke mulut.',
          'Sekarang tidak ada alasan untuk itu. Catatan otomatis sudah tersedia di aplikasi meeting, dan ada perangkat perekam kecil yang mengubah percakapan menjadi teks.') },
      { id: 'ruang-kerja', title: 'Solusi kedua: ruang kerja terintegrasi', body:
        p('Semua informasi itu butuh rumah. Saya memakai Kanban board multiple board yang terintegrasi. Setiap board mewakili satu domain role, baik tim development, tim nonteknis, maupun tim eksternal, tetapi semuanya terhubung dalam satu platform. Pilihannya antara lain GitLab Issue Board, GitHub Projects, Jira, atau Notion.',
          'Setiap alur kerja, termasuk meeting dengan business owner, terkoordinasi dalam sebuah tiket. Dengan begitu, seorang programmer junior bisa menelusuri mengapa sebuah pekerjaan sampai kepadanya: apa yang memblokir, isu apa yang terkait, dan dokumen apa yang melandasinya.',
          'Contoh pembagian board-nya bisa seperti ini:') +
        table(['Board', 'Untuk siapa', 'Isinya'],
          ['Bisnis', 'Business owner, product manager, project manager', 'Tiket meeting dan permintaan bisnis'],
          ['Produk dan desain', 'Product manager, tim UI/UX', 'Requirement, desain, dan prototipe'],
          ['Development', 'Programmer', 'Tiket pengerjaan yang tertaut ke repo'],
          ['QA', 'Tim QA', 'Skenario uji dan hasilnya'],
          ['Eksternal', 'Tim atau vendor luar', 'Pekerjaan yang melibatkan pihak luar']) +
        p('Setiap orang cukup membuka board miliknya, tetapi tiket di satu board bisa menaut ke tiket di board lain. Itulah maksud terintegrasi namun terpisah per domain.', 'Pilihan platformnya bergantung pada kebiasaan tim:') +
        table(['Platform', 'Board', 'Tempat dokumentasi', 'Catatan'],
          ['GitLab', 'Issue Board', 'GitLab Wiki', 'Board, repo, dan wiki dalam satu tempat'],
          ['GitHub', 'GitHub Projects', 'Folder docs berisi file Markdown', 'Wiki tersedia, tetapi proyek open source lebih sering memakai folder docs'],
          ['Jira', 'Board Jira', 'Confluence', 'Paling dikenal oleh rekan nonteknis'],
          ['Notion', 'Database dengan tampilan board', 'Halaman Notion', 'Sangat fleksibel untuk dimodifikasi']) },
      { id: 'graph', title: 'Solusi ketiga: dokumen sebagai graph', body:
        p('Dokumen proyek dipecah menjadi mikromodul, bukan buku tebal, dan setiap mikromodul saling terhubung membentuk graph. Relasinya bisa sesederhana link antarfile Markdown, disimpan di GitLab Wiki, GitHub Wiki, folder docs, Notion, atau Confluence.') +
        ul(b('BRD (business requirement document).') + ' Mikromodulnya adalah tiket untuk setiap meeting dengan business owner. Versi makronya berupa satu halaman ringkasan untuk klien yang hanya ingin poin inti.',
          b('PRD (product requirement document).') + ' Dipakai product manager dan product designer di awal, berisi acceptance criteria, feature request, user story, dan sebagainya.',
          b('FRD dan FSD (functional requirement document dan functional specification document).') + ' Tempat desain sistem dan analisis data dikembangkan, karena PRD saja belum cukup bagi programmer. QA juga menyimpan datanya di FSD.') +
        p('Setiap dokumen punya pembacanya sendiri:') +
        table(['Dokumen', 'Pembaca utama', 'Pertanyaan yang dijawab'],
          ['BRD', 'Business owner, product manager, project manager', 'Apa yang diminta bisnis, dan kapan diminta?'],
          ['PRD', 'Product manager, product designer', 'Apa yang dibangun untuk pengguna?'],
          ['FRD dan FSD', 'Programmer, QA', 'Bagaimana sistem dirancang dan diuji?']) +
        p('PRD sering dianggap cukup untuk programmer, padahal belum. PRD belum memuat desain sistem maupun analisis data, dan dua hal itulah yang dibutuhkan programmer untuk mulai bekerja.',
          'BRD punya dua wajah. Mikromodulnya dipakai tim sehari-hari. Halaman ringkasannya dipakai untuk berkomunikasi dengan klien, yang biasanya hanya ingin tahu poin intinya.') +
        quote(b('Ilustrasi.') + ' Dalam sebuah meeting, business owner meminta fitur login dari PRD lama diperbarui ke cara baru. Permintaan itu menjadi BRD 2, yang menautkan BRD 1 dan PRD lama. PRD berikutnya menautkan BRD 2. Setiap orang bisa menelusuri riwayatnya, dan langsung terlihat bila sebuah permintaan ternyata pernah dikerjakan.') +
        fig('Dari satu tiket, riwayat permintaan bisa ditelusuri', 'Graph dokumen: enam mikromodul yang saling menautkan. Panah berarti menautkan ke dokumen asal.',
          row(node('Tiket programmer', 'Pekerjaan hari ini', true), arr(), node('FSD', 'Desain sistem'), arr(), node('PRD baru', 'Login cara baru'), arr(), node('BRD 2', 'Meeting: ubah login')),
          row(node('BRD 2', 'Meeting: ubah login'), arr(), node('PRD lama', 'Login cara lama'), arr(), node('BRD 1', 'Meeting pertama'))) +
        p('Mulai dari tiket, setiap tautan membawa pembaca selangkah lebih dekat ke asal permintaan, sampai ke meeting pertama dengan business owner.') },
      { id: 'kasus', title: 'Pendalaman kasus: programmer junior membuka tiket pertamanya', body:
        p('Seorang programmer junior menerima tiket: perbarui fitur login ke cara baru. Ia tidak ikut meeting dengan business owner dan baru bergabung setelah PRD lama ditulis.',
          b('Tanpa graph dokumen') + ', ia bertanya ke senior. Senior bertanya ke product manager. Product manager mencoba mengingat isi meeting yang tidak bernotulen. Satu pertanyaan sederhana menyita waktu tiga orang, dan jawabannya tetap berdasarkan ingatan.',
          b('Dengan graph dokumen') + ', ia cukup mengikuti tautan dari tiketnya, seperti pada diagram di atas. Tanpa bertanya ke siapa pun, ia tahu apa yang diminta, mengapa diminta, dan apa yang berubah dari versi lama.',
          'Agar bisa ditelusuri seperti itu, satu mikromodul cukup menjawab empat hal:') +
        ul(b('Apa') + ' yang diminta atau diputuskan.', b('Mengapa') + ', dalam satu atau dua kalimat.', b('Siapa') + ' yang meminta dan siapa yang mengerjakan.', b('Tautan') + ' ke dokumen sebelum dan sesudahnya.') +
        p(`Dengan struktur ini, project manager bisa melaporkan feature request untuk milestone berikutnya beserta kontraknya, kembali ke siklus yang dibahas di <a href="#blog/${s1}">Part 1</a>.`) },
      { id: 'berikutnya', title: 'Berikutnya di Part 4', body:
        next(s4, 'informasi sudah terbuka dan mudah ditelusuri. Tapi mengapa masih ada tim yang bekerja tanpa rasa memiliki? Jawabannya ada di cara kita membangun orang-orangnya.') }
    ]
  },

  [s4]: {
    lead: 'Sistem sebaik apa pun dijalankan oleh manusia.',
    sections: [
      { id: 'pembuka', title: 'Sistem dijalankan oleh manusia', body:
        p('Kontrak jelas, peta bisnis ada, dokumen mudah ditelusuri. Tetapi sistem sebaik apa pun dijalankan oleh manusia. Bagian ini membahas orang-orang di tim teknis: apa yang mereka butuhkan agar benar-benar merasa memiliki produknya.') },
      { id: 'perintah', title: 'Masalah 1: tim yang hanya diberi perintah', body:
        p('Tim development bekerja berdasarkan komando product manager dan project manager. Bila yang sampai kepada mereka hanya tugas, mereka akan mengerjakan tugas, bukan membangun produk.',
          b('Solusinya: buka product knowledge.') + ' Hal sensitif seperti budgeting memang tidak perlu disampaikan. Batasannya adalah product knowledge: bisnisnya apa, siapa penggunanya, dan pengalaman unik apa yang ingin ditawarkan. Informasi ini tetap harus sampai meski timnya bukan product designer, karena dari sinilah ownership tumbuh.',
          'Product knowledge bisa diringkas menjadi tiga pertanyaan:') +
        ol('Bisnisnya apa?', 'Siapa pengguna produknya?', 'Pengalaman unik apa yang ingin ditawarkan kepada pengguna itu?') +
        p('Seorang programmer backend yang tahu jawaban ketiganya akan mengambil keputusan teknis yang berbeda. Ia tahu bagian mana yang paling sering dipakai pengguna, sehingga tahu bagian mana yang tidak boleh lambat atau gagal. Tanpa jawaban itu, semua tugas terlihat sama pentingnya.') },
      { id: 'junior', title: 'Masalah 2: junior yang kewalahan', body:
        p('Programmer junior sering merasa terhambat karena harus mempelajari produk dan skill teknis sekaligus.',
          b('Solusinya: jenjang yang jelas.') + ' Junior berkembang, senior makin matang dalam risk management dan pertimbangan trade-off. Senior fokus bekerja cepat sekaligus memandu junior dalam pekerjaan. Namun pengembangan skill adalah kewajiban level manajerial divisi, seperti head of mobile frontend atau head of engineering. Sosok ini harus selalu penasaran terhadap teknologi baru dan mampu memilih tech stack yang cocok untuk kebutuhan bisnis.') +
        fig('Memandu kerja tugas senior, mengembangkan skill tugas manajer', 'Pembagian peran: head of engineering, senior, junior.',
          row(node('Head of engineering', 'Mengembangkan skill junior dan senior · memilih tech stack sesuai bisnis', true)),
          row(node('Senior', 'Bekerja cepat, mengelola risiko, menimbang trade-off'), arr('memandu'), node('Junior', 'Belajar produk dan skill teknis, butuh panduan saat bekerja')),
          loop('Head of engineering mengembangkan skill keduanya; senior cukup memandu pekerjaan.')) +
        p('Banyak tim membebankan kedua tugas itu ke senior. Akibatnya, senior kehabisan waktu dan pengembangan skill junior berjalan seadanya.') +
        h3('Struktur yang bisa ditiru') +
        p('Bila juniornya adalah mobile frontend developer, idealnya ada head of mobile frontend di atasnya. Organisasi yang lebih kecil bisa menggabungkan semuanya pada satu orang head of engineering.',
          'Posisi ini memang berat. Orangnya harus selalu penasaran dan mau terus mengikuti perkembangan teknologi. Tanggung jawabnya dua:') +
        ul(b('Ke dalam:') + ' mengembangkan skill junior, dan memastikan senior tetap beradaptasi dengan teknologi baru.',
          b('Ke luar:') + ' menimbang tech stack yang cocok untuk bisnis yang sedang dikelola product manager dan project manager atas nama business owner.') },
      { id: 'resource', title: 'Masalah 3: resource yang tidak pernah dihitung', body:
        p('Tidak banyak organisasi mampu menghadirkan banyak orang dalam pengembangan produk. Masalahnya datang dari dua arah: business owner yang tidak realistis, atau manajer yang terlalu percaya diri dengan resource yang ada.',
          b('Solusinya: ukur dengan KPI.') + ' Kalkulasi kemampuan resource bisa memakai KPI (key performance indicator). KPI tim teknis berbeda dengan tim nonteknis, tetapi keduanya harus menjadi data kuantitatif yang bisa dihitung. Pekerjaan yang tampak kualitatif pun bisa dikonversi menjadi ukuran kuantitatif.') +
        h3('Dari kualitatif ke kuantitatif') +
        p('Rekan nonteknis sering berkata bahwa pekerjaan mereka bersifat kualitatif dan tidak bisa dihitung. UI/UX adalah contoh yang sering disalahpahami: orang mengira hasil kerjanya cukup dinilai dengan melihat desainnya.',
          'Padahal desain adalah hasil dari sebuah proses, dan proses selalu meninggalkan jejak yang bisa dihitung. Begitu pekerjaan UI/UX dikelola lewat tiket, repo, dan laporan seperti pekerjaan programmer, datanya tersedia dengan sendirinya. Misalnya jumlah tiket yang selesai per periode, lama handoff dari desain ke developer, atau jumlah temuan QA pada satu rilis.',
          'Angka-angka ini dipakai untuk menghitung kemampuan tim, ' + b('bukan untuk menghukum orang') + '. KPI yang dipakai sebagai alat hukuman hanya akan membuat orang mengejar angka, bukan kualitas.',
          `Dengan data ini, tawar-menawar kontrak di <a href="#blog/${s1}">Part 1</a> punya dasar. Business owner yang tidak realistis dan manajer yang terlalu percaya diri sama-sama berhadapan dengan angka yang sama.`) },
      { id: 'pengetahuan', title: 'Masalah 4: pengetahuan yang hanya ada di kepala senior', body:
        p('Saat pendatang baru masuk, mereka harus bertanya ke banyak orang untuk memahami istilah dan alur kode. Itu memakan waktu.',
          b('Solusinya: pengetahuan yang tertanam di kode.') + ' Ada dua pendekatan yang bisa dijalankan sekaligus:') +
        ul(b('Domain-Driven Design (DDD).') + ' DDD mengajak tim memahami kembali domain bisnis yang direpresentasikan dalam kode, lewat ubiquitous language: kosakata bersama yang disepakati. Misalnya product manager bertanya tentang fitur "login by Twaffle". Bila senior sudah mendokumentasikan istilah Twaffle di kode, junior bisa langsung memahaminya.',
          b('Test-Driven Development (TDD).') + ' Disiplin menulis test yang gagal lebih dulu, dengan siklus red (test gagal, termasuk kasus error), green (kode paling sederhana agar lulus), dan refactor (rapikan sambil test tetap hijau).') +
        p('DDD menutup jarak antara bahasa bisnis dan bahasa kode. Ketika product manager dan programmer memakai kata yang sama untuk hal yang sama, pertanyaan seperti "bagaimana fitur login by Twaffle?" tidak lagi membingungkan siapa pun. Kosakata itu tersimpan di kode, sehingga pendatang baru bisa mempelajarinya sendiri tanpa menyita waktu orang lain.',
          'TDD melatih cara berpikir yang berbeda: programmer memikirkan kemungkinan error lebih dulu, sebelum menulis kode yang berhasil. Test yang ia tulis sekaligus menjadi dokumentasi tentang perilaku yang diharapkan.',
          'Keduanya bisa dipakai oleh programmer maupun UX developer. Syaratnya satu: pahami dulu kaidahnya, jangan hanya meniru bentuknya.',
          'Dokumen spesifikasi seperti FSD menjadi tempat mencatat arsitektur, tech stack, dan pattern yang dipakai:') +
        table(['Pattern', 'Kegunaan singkat'],
          ['Clean architecture', 'Memisahkan aturan bisnis dari detail teknis seperti database dan tampilan'],
          ['Repository pattern', 'Memisahkan cara mengambil data dari logika bisnis'],
          ['MVC, MVP, MVVM', 'Memisahkan tampilan dari logika pada aplikasi'],
          ['Reactive programming', 'Menangani data yang terus berubah pada produk real time']) },
      { id: 'kasus', title: 'Pendalaman kasus: tiket "login by Twaffle"', body:
        p('Seorang programmer junior baru bergabung dan menerima tiket pertamanya: perbaiki login by Twaffle. Ia belum tahu apa itu Twaffle.',
          'Di tim tanpa keempat solusi di atas, ia menebak dari potongan kode, lalu bertanya ke senior yang sedang mengejar tenggat. Senior menjawab sekilas, junior mengerjakan dengan pemahaman setengah, dan hasilnya dikembalikan QA. Semua orang bekerja keras, tetapi tidak ada yang merasa memiliki masalahnya.',
          'Di tim yang menerapkannya, alurnya berbeda:') +
        ol(b('Product knowledge') + ' yang ia terima sejak awal menjelaskan siapa pengguna fitur login dan mengapa fitur itu penting.',
          b('Ubiquitous language') + ' di kode menjelaskan arti Twaffle tanpa perlu bertanya.',
          b('Test dari TDD') + ' menunjukkan perilaku yang diharapkan, termasuk kasus error yang harus ditangani.',
          b('Senior') + ' cukup memandu keputusan yang sulit, sementara ' + b('head of engineering') + ' memastikan junior punya rencana pengembangan skill.') +
        p('Tiketnya sama. Yang berbeda adalah seberapa banyak pengetahuan yang sudah menunggu di tempat kerja sebelum junior itu datang.',
          b('Bacaan yang disarankan:') + ' <em>Domain-Driven Design</em> (Eric Evans), <em>Implementing Domain-Driven Design</em> (Vaughn Vernon), <em>Test-Driven Development: By Example</em> (Kent Beck), <em>Clean Architecture</em> (Robert C. Martin), dan <em>Patterns of Enterprise Application Architecture</em> (Martin Fowler).') },
      { id: 'berikutnya', title: 'Berikutnya di Part 5', body:
        next(s5, 'ada dua peran yang paling sering disalahpahami di tim teknis. Satu dianggap "cuma bikin gambar", satu lagi dianggap "cuma nyari bug". Keduanya adalah kunci yang sering terlupakan.') }
    ]
  },

  [s5]: {
    lead: 'Ketika desainer dan QA diperlakukan dengan benar, seluruh rantai tersambung.',
    sections: [
      { id: 'pembuka', title: 'Dua peran yang diremehkan', body:
        p(`Di setiap tim teknis ada dua peran yang sering diremehkan. Satu dianggap "cuma bikin gambar", satu lagi dianggap "cuma nyari bug". Padahal ketika keduanya diperlakukan dengan benar, seluruh rantai yang kita bahas sejak <a href="#blog/${s1}">Part 1</a> akhirnya tersambung.`) },
      { id: 'uiux', title: 'Masalah 1: UI/UX yang berhenti di desain', body:
        p('Banyak orang mengira kerja UI/UX cukup dinilai dari hasil desainnya. Padahal desain baru setengah jalan. UI/UX seharusnya diperlakukan setara dengan programmer, termasuk dalam handoff ke developer.',
          'Kebingungannya bisa dimengerti. Programmer jelas pekerjaannya: menulis kode. Apakah UX juga menulis kode? Banyak orang tidak tahu jawabannya. Padahal handoff dari UX ke developer idealnya juga berupa baris kode. Kodenya belum siap produksi, tetapi cukup untuk menunjukkan perilaku tampilan secara nyata.',
          'Figma prototype dengan developer mode memenuhi kira-kira 75% kebutuhan handoff, menurut perkiraan saya dari pengalaman. Kelebihannya, handoff lebih mudah dan kurva belajar UX tidak berat. Kekurangannya, ada ketergantungan pada pihak ketiga: bila biaya Figma tidak lagi sesuai budget, ini menjadi masalah bagi business owner.') +
        table(['Pendekatan', 'Kelebihan', 'Kekurangan'],
          ['Figma prototype dengan developer mode', 'Handoff mudah, waktu belajar singkat', 'Bergantung pada pihak ketiga dan biaya langganannya'],
          ['Prototipe berbasis kode state', 'Milik sendiri, tercatat di Git, dekat dengan kode produk', 'Butuh UX developer yang paham manajemen kode, dan kodenya perlu dirawat']) +
        p(b('Solusinya: UX developer yang bekerja seperti programmer.') + ' UX developer mengonversi desain menjadi prototipe berbasis kode state: HTML, CSS, dan vanilla JS tanpa framework, tanpa logika spesifik, tetapi tampilannya bisa dikondisikan sesuai state. Ini bukan tuntutan menjadi frontend developer, dan kodenya bahkan bisa dihasilkan lewat plugin Figma.') +
        h3('Apa itu kode state') +
        p('Sebuah tombol tidak punya satu tampilan saja. Ada tampilan normal, sedang memuat, nonaktif, dan gagal. Prototipe berbasis kode state menampilkan semua kondisi itu dan cara berpindah di antaranya, tanpa logika sungguhan di belakangnya. Developer tidak perlu menebak bagaimana tampilan berperilaku, karena ia bisa mencobanya langsung.',
          'Gap terbesar justru ada pada manajemen kode. Alurnya seharusnya top-down: dari product manager ke tim product design (UI/UX designer, UX developer, hingga UX researcher), bekerja di Kanban board yang setiap tiketnya terintegrasi dengan GitHub atau GitLab. Setiap pekerjaan punya rencana, hasil yang bisa dilihat di repo, dan laporan berupa hasil uji atau catatan perubahan.',
          'Dengan alur itu, setiap tiket UX meninggalkan tiga jejak, sama seperti tiket programmer:') +
        ol(b('Rencana:') + ' dokumentasi tentang apa yang akan dikerjakan dan mengapa.', b('Hasil:') + ' prototipe yang bisa dilihat langsung di repo.', b('Laporan:') + ' hasil uji atau catatan perubahan.') +
        p('Banyak UX developer sebenarnya mampu membuat prototipenya. Yang menghambat adalah hal di sekelilingnya: belum terbiasa dengan Git, dan tidak diberi akses ke Kanban board yang tertaut ke repo.',
          'UX developer yang lebih maju bahkan membangun halaman design system dengan design token, lalu memakai tools seperti Style Dictionary agar token itu bisa dipakai di berbagai platform: Kotlin untuk Android, Swift untuk iOS, React, hingga Flutter.') +
        h3('Pendalaman kasus: satu warna tombol, empat platform') +
        p('Business owner meminta warna tombol utama diganti. Permintaannya terdengar sepele.',
          b('Tanpa design token') + ', desainer mengubah warna di file desain, lalu setiap developer mengubahnya sendiri di Android, iOS, web, dan desktop. Satu platform terlewat, dan produk tampil dengan dua warna berbeda sampai ada pengguna yang menyadarinya.',
          b('Dengan design token') + ', UX developer mengubah satu nilai di repo design system. Perubahan itu masuk lewat tiket di Kanban board dan tercatat di Git. Style Dictionary lalu menghasilkan nilainya untuk Kotlin, Swift, React, dan Flutter sekaligus. Satu sumber, satu riwayat, semua platform ikut.',
          'Situs ini sendiri bekerja dengan cara yang sama: semua warna, huruf, dan gerak berasal dari satu file token. <a href="#designsystem">Lihat design system-nya →</a>') },
      { id: 'qa', title: 'Masalah 2: QA yang hanya dipanggil di akhir', body:
        p('Drama programmer ribut dengan QA adalah masalah yang terjadi by design. Penyebabnya, QA hanya disorot pada hasil akhir dan sering tidak diajak meeting perencanaan. Di sisi proses, banyak organisasi juga masih mengandalkan manual testing saja.',
          'Ini bagian dari masalah yang lebih luas: anggota tim teknis sering tidak menghargai posisi rekannya. Programmer merasa QA hanya mencari-cari kesalahan, sedangkan QA merasa diberi pekerjaan yang sudah telanjur jadi. Keduanya benar dari sudut masing-masing, karena susunan kerjanya memang mempertemukan mereka hanya saat ada masalah.',
          b('Solusinya: QA sejak perencanaan.') + ' QA adalah titik krusial sejak level perencanaan, bukan hanya penjaga gerbang di akhir. Manual testing tetap diperlukan, tetapi untuk integrasi tim dibutuhkan juga QA automation, QA manager, dan QA yang bertugas di fase perencanaan.') +
        fig('QA seharusnya hadir sejak perencanaan, bukan hanya di akhir', 'Keterlibatan QA: yang sering terjadi dan yang seharusnya.',
          `<div class="fig-scroll"><div class="fig-grid"><span></span><b>Perencanaan</b><b>Pengerjaan</b><b>Hasil</b>` +
          `<span class="fig-lab">Yang sering terjadi</span><span class="fig-cell off" style="grid-column:span 2">tanpa QA</span><span class="fig-cell">QA baru masuk</span>` +
          `<span class="fig-lab">Yang seharusnya</span><span class="fig-cell key" style="grid-column:span 3">QA terlibat di setiap fase</span></div></div>`) +
        p('Baris atas adalah sumber drama programmer dengan QA: QA baru melihat pekerjaan saat semuanya sudah jadi. Pada baris bawah, kriteria lulus disepakati sebelum kode ditulis, sehingga temuan QA tidak lagi terasa sebagai serangan.') +
        table(['Peran QA', 'Kapan terlibat', 'Tugasnya'],
          ['QA di fase perencanaan', 'Sejak meeting perencanaan', 'Menetapkan kriteria lulus dan skenario uji sebelum kode ditulis'],
          ['QA manual', 'Pengerjaan dan hasil', 'Menguji hal yang butuh penilaian manusia'],
          ['QA automation', 'Pengerjaan dan hasil', 'Mengotomasi pengujian yang berulang'],
          ['QA manager', 'Sepanjang proyek', 'Mengoordinasi seluruh pekerjaan QA']) +
        p('Bila ini terpenuhi, programmer backend, frontend, hingga desainer cukup berpegang pada dua dokumen: dokumen product manager sebagai representasi inovasi, dan dokumen QA sebagai panduan realistis pengerjaan.',
          'Dua dokumen itu saling melengkapi. Dokumen product manager menjawab apa yang ingin dicapai. Dokumen QA menjawab bagaimana kita tahu pekerjaan itu sudah benar. Programmer yang hanya memegang yang pertama akan membangun sesuatu yang inovatif tetapi sulit diuji. Yang memegang keduanya tahu persis kapan pekerjaannya selesai.') },
      { id: 'penutup', title: 'Penutup: rantai yang tersambung kembali', body:
        p('Seri ini dimulai dari satu pengamatan: digitalisasi jarang gagal karena teknologi, tetapi karena knowledge transfer yang putus. Kita sudah menelusuri titik-titik putusnya:') +
        ol(`<a href="#blog/${s1}">${b('Business owner')}</a> menutup gray zone lewat kontrak kerja per milestone.`,
          `<a href="#blog/${s2}">${b('Product dan project manager')}</a> memetakan proses bisnis lewat BPM, dijaga tim BPI dan Scrum Master.`,
          `<a href="#blog/${s3}">${b('Dokumentasi')}</a> disampaikan sebagai mikromodul yang saling terhubung di ruang kerja terintegrasi.`,
          `<a href="#blog/${s4}">${b('Tim teknis')}</a> tumbuh lewat product knowledge, jenjang yang jelas, KPI, serta DDD dan TDD.`,
          b('UI/UX dan QA') + ' diperlakukan setara dan dilibatkan sejak awal.') +
        p('Bila setiap mata rantai ini terjaga, ownership tidak perlu dipaksakan. Ia tumbuh dengan sendirinya.') }
    ]
  }
};

// ───────────────────────────── Decks ─────────────────────────────

const cover = (part: number, title: string, message: string, points: string[]): DeckSlide =>
  ({ layout: 'cover', subtitle: `Digitalisasi Bisnis · Part ${part} dari 5`, title, message, points });

export const deckSlides: Record<string, DeckSlide[]> = {
  [s1]: [
    cover(1, 'Semua Sepakat, Kenapa Proyek Tetap Molor?', 'Digitalisasi jarang gagal karena teknologi. Dari sekitar enam tahun saya sebagai software and product engineer, akarnya hampir selalu satu: knowledge transfer yang putus.', ['Untuk manajemen engineering, bisnis, dan organisasi.', 'Part 1 dimulai dari puncak rantai: business owner.']),
    { layout: 'bullets', subtitle: 'Masalahnya', title: 'Hanya Melihat Input dan Output', message: 'Fokus pemilik hanya investasi: uang masuk, hasil keluar. Prosesnya diterima jadi begitu saja.', points: ['Digitalisasi adalah kerja organisasi, bukan pembelian barang.', 'Pemilik punya dua tangan: product manager dan project manager.', 'Komunikasi ketiganya lemah → muncul gray zone.', 'Gray zone: tidak ada yang tahu persis apa yang dijanjikan, kapan, berapa.'] },
    { layout: 'bullets', subtitle: 'Akar masalah', title: 'Goals yang Tidak Pernah Diucapkan', message: 'Yang disampaikan ke tim adalah bentuknya ("saya mau aplikasi"). Tujuannya tinggal di kepala pemilik.', points: ['Pertanyaan pemilik hanya dua: kapan jadi dan berapa biayanya.', 'PM dan PjM tidak bisa menjawab apa yang sudah dijanjikan.', 'Permintaan baru datang tanpa catatan, lalu dikerjakan begitu saja.', 'Tebakan manajer diwariskan ke tim teknis.'] },
    { layout: 'cards', subtitle: 'Solusinya', title: 'Kontrak Cara Kerja per Milestone', message: 'Disusun per milestone karena proyek digital bertahap, dan setiap tahap punya goals.', cards: [
      { title: 'Goals milestone', desc: 'Business owner menyampaikan goals tahap pertama, biasanya MVP.', icon: '1' },
      { title: 'Hitung', desc: 'PjM menghitung budget dan timeline. PM mengevaluasi requirement dan resource.', icon: '2' },
      { title: 'Titik tengah', desc: 'Strategi dan formasi diajukan. Ditolak? Direvisi sampai sepakat.', icon: '3' },
      { title: 'Tanda tangan', desc: 'Kontrak milestone ditandatangani. Perubahan naik lagi ke kontrak.', icon: '4' }] },
    { layout: 'split', subtitle: 'Siapa menyiapkan apa', title: 'Goals Harus Sampai Lebih Dulu', leftTitle: 'Yang disiapkan', leftPoints: ['Owner: goals milestone.', 'PjM: budget dan timeline.', 'PM: requirement dan resource.'], rightTitle: 'Pertanyaan yang dijawab', rightPoints: ['Apa yang ingin dicapai di tahap ini?', 'Berapa biayanya dan kapan selesai?', 'Apa yang dibangun, siapa mengerjakan?'] },
    { layout: 'split', subtitle: 'Tawar-menawar yang sehat', title: 'Jawab dengan Hitungan, Bukan Janji', leftTitle: '"Ini over budget."', leftPoints: ['Budget dipangkas.', 'Strategi dan formasi dihitung ulang.'], rightTitle: '"Ini terlalu lambat."', rightPoints: ['Cari elemen yang mempercepat.', 'Formasi dan resource ditinjau ulang.'] },
    { layout: 'bullets', subtitle: 'Bukan anti-agile', title: 'Kontrak Mengatur Jalurnya, Bukan Melarang Perubahan', message: 'Agile menerima perubahan, kontrak ini juga. Ia menuliskan kebiasaan PM dan PjM yang baik supaya berlaku untuk semua pihak.', points: ['Isi kontrak: goals, budget, timeline, formasi tim, cara menangani perubahan.', 'Menguji realisme dua arah: pemilik dan manajer.', 'Perubahan masuk lewat pembaruan kontrak, tidak ada yang merasa ditekan.'] },
    { layout: 'split', subtitle: 'Kasus: satu permintaan kecil', title: 'Harga yang Tidak Terlihat', leftTitle: 'Tanpa kontrak', leftPoints: ['Programmer pindah konteks.', 'QA menguji ulang.', 'PjM tak bisa menjelaskan telat.', 'Pemilik hanya melihat jadwal meleset.'], rightTitle: 'Dengan kontrak', rightPoints: ['Tunda ke milestone berikutnya.', 'Tukar dengan fitur lain.', 'Tambah waktu dan biaya, tercatat.', 'Keputusan tetap di tangan pemilik.'] },
    { layout: 'bullets', subtitle: 'Penutup Part 1', title: 'Takeaways', message: 'Gray zone hilang ketika semua pihak tahu harga dari setiap perubahan.', points: ['Rumuskan goals per milestone sebelum menghitung apa pun.', 'Setiap perubahan naik ke kontrak, bukan ke meja programmer.', 'Berikutnya: bagaimana manajer menerjemahkan kontrak ke tim.'] }
  ],
  [s2]: [
    cover(2, 'Kenapa Tim Membangun Fitur yang Tidak Pernah Dipakai?', 'Kontrak sudah ditandatangani. Lalu PM dan PjM kembali ke timnya, dan di sinilah banyak proyek mulai tersendat.', ['Peta proses bisnis yang tidak pernah digambar.', 'Contoh broker dan retail.']),
    { layout: 'bullets', subtitle: 'Masalahnya', title: 'Manajer yang Sulit Menjelaskan Cara Kerja', message: 'Mereka tahu apa yang diminta pemilik, tapi tidak bisa menjelaskan bagaimana permintaan itu bekerja di dunia nyata.', points: ['Requirement ditulis dari keinginan pemilik, bukan dari cara bisnis berjalan.', 'Timeline dihitung untuk pekerjaan yang bentuknya belum diketahui.', 'Tim menerima tugas yang tampak lengkap, padahal ada langkah yang tak pernah disebut.', 'Urutannya: pahami proses bisnis dulu, baru rancang kerja tim.'] },
    { layout: 'cards', subtitle: 'Solusinya', title: 'Business Process Model sebagai Fondasi', message: 'BPM mempertemukan tim yang membangun produk dengan tim yang menjualnya. Untuk setiap langkah, jawab tiga hal:', cards: [
      { title: 'Siapa pelakunya', desc: 'Orang atau peran yang menjalankan langkah itu.', icon: '1' },
      { title: 'Apa yang ia lakukan', desc: 'Tindakan nyata, dalam urutan yang benar.', icon: '2' },
      { title: 'Data apa yang lahir', desc: 'Catatan yang dihasilkan langkah itu untuk langkah berikutnya.', icon: '3' }] },
    { layout: 'split', subtitle: 'Setiap bisnis unik', title: 'Broker vs Retail', leftTitle: 'Broker', leftPoints: ['Agent bekerja di lapangan agar produk laku.', 'Sistem harus menyediakan semua yang dibutuhkan agent.', 'Tanpa itu: fitur tidak pernah dipakai.'], rightTitle: 'Retail', rightPoints: ['Stock in dan stock out.', 'Barang didaftarkan, dapat ID unik.', 'Scanner POS mencatat setiap transaksi.'] },
    { layout: 'bullets', subtitle: 'Peta retail', title: 'Setiap Langkah Bisnis Punya Pasangan di Sistem', message: 'Langkah yang terlewat di peta membuat seluruh laporan stok tak bisa dipercaya.', points: ['Barang masuk → daftarkan barang (ID unik). Ini titik rawannya.', 'Barang dijual → scanner di POS membaca ID.', 'Barang keluar → transaksi dan stok tercatat bersama.', 'Empat fitur lahir dari empat langkah nyata. Tidak ada yang ditebak.'] },
    { layout: 'bullets', subtitle: 'Kasus broker', title: 'Selesai Tepat Waktu, Tetap Tidak Dipakai', message: 'Kodenya tidak salah. Tidak ada yang pernah bertanya bagaimana agent benar-benar bekerja.', points: ['Siapa pelakunya? Agent, pelanggan, pihak kantor.', 'Apa urutan kerjanya? Dari menawarkan produk sampai laku.', 'Apa yang dibutuhkan di tiap langkah? Informasi dan alat.', 'Fitur yang tidak menjawab satu langkah pun patut dipertanyakan.'] },
    { layout: 'split', subtitle: 'Peta harus hidup', title: 'Dua Peran Penjaga Peta', leftTitle: 'Tim BPI', leftPoints: ['Menghadap bisnis dan pasar.', 'Mengukuhkan perubahan proses ke dalam BPM.'], rightTitle: 'Scrum Master', rightPoints: ['Menghadap tim development.', 'Membawa perubahan ke tim tanpa merusak ritme.'] },
    { layout: 'bullets', subtitle: 'Saat peta berubah', title: 'Urutan yang Mencegah Kejutan', message: 'Tanpa dua peran itu, tim baru tahu setelah fiturnya tidak cocok lagi dengan kenyataan.', points: ['BPI mencatat perubahan di BPM.', 'Scrum Master memeriksa pekerjaan yang terdampak.', 'Hambatan diketahui sejak dini.', 'Menyentuh budget atau timeline? Naik ke kontrak milestone.'] },
    { layout: 'bullets', subtitle: 'Penutup Part 2', title: 'Takeaways', message: 'Setiap fitur harus lahir dari satu langkah nyata di bisnis.', points: ['Petakan proses sebelum menulis requirement.', 'Jawab siapa, apa, dan data apa untuk setiap langkah.', 'Berikutnya: menyampaikan peta itu agar benar-benar dibaca.'] }
  ],
  [s3]: [
    cover(3, 'Dokumennya Lengkap, Kenapa Tidak Ada yang Baca?', 'Peta bisnis sudah digambar, tapi baru berguna bila sampai ke tim dan dibaca. Masalahnya datang dari dua arah.', ['Manajer gagal menyampaikan.', 'Tim gagal menerima.']),
    { layout: 'split', subtitle: 'Masalahnya', title: 'Dua Sisi yang Sama-Sama Gagal', leftTitle: 'Sisi manajer', leftPoints: ['Dokumentasi tidak kreatif.', 'Tim tidak diajak memahami produk.', 'Meeting tanpa notulen.'], rightTitle: 'Sisi tim teknis', rightPoints: ['Dokumen detail, tapi tak dibaca.', 'Tidak ada literasi first.', 'Kultur kerja tak pernah diajarkan.'] },
    { layout: 'bullets', subtitle: 'Kenapa terjadi', title: 'Kultur Tidak Tumbuh Sendiri', message: 'Solusinya juga dua arah: manajer memperbaiki cara menyampaikan, tim memperbaiki cara menerima.', points: ['Hanya hasil yang dihargai → menjelaskan konteks terasa buang waktu.', 'Tim yang tak paham produk hanya bisa menjalankan perintah.', 'Jarang kemalasan: tak ada yang mengajarkan bahwa membaca konteks itu bagian kerja.'] },
    { layout: 'cards', subtitle: 'Solusi 1', title: 'Media yang Tepat', message: 'Tim teknis bekerja dengan data. Siapkan datanya dengan baik, dibaca dengan pemahaman yang sama.', cards: [
      { title: 'Mikromodul', desc: 'Satu halaman pendek untuk satu topik, dengan tautan ke halaman berikutnya.', icon: '1' },
      { title: 'Rasa penasaran', desc: 'Pembaca literasi rendah diajak selangkah demi selangkah, bukan disodori buku tebal.', icon: '2' },
      { title: 'Notulen otomatis', desc: 'Setiap one-on-one dan konferensi terdokumentasi, misalnya catatan otomatis Google Meet.', icon: '3' },
      { title: 'Perekam kecil', desc: 'Perangkat yang mengubah percakapan menjadi teks. Tak ada lagi kabar dari mulut ke mulut.', icon: '4' }] },
    { layout: 'bullets', subtitle: 'Solusi 2', title: 'Ruang Kerja Terintegrasi', message: 'Kanban multi-board: satu board per domain, semuanya tertaut dalam satu platform.', points: ['Bisnis: tiket meeting dan permintaan bisnis.', 'Produk dan desain: requirement, desain, prototipe.', 'Development: tiket yang tertaut ke repo. QA: skenario uji dan hasilnya.', 'Eksternal: pekerjaan dengan pihak luar. Platform: GitLab, GitHub, Jira, Notion.'] },
    { layout: 'cards', subtitle: 'Solusi 3', title: 'Dokumen sebagai Graph', message: 'Mikromodul saling menaut, sesederhana link antarfile Markdown.', cards: [
      { title: 'BRD', desc: 'Tiket setiap meeting dengan pemilik, plus satu halaman ringkasan untuk klien.', icon: 'B' },
      { title: 'PRD', desc: 'Acceptance criteria, feature request, user story. Untuk PM dan product designer.', icon: 'P' },
      { title: 'FRD dan FSD', desc: 'Desain sistem dan analisis data. Yang dibutuhkan programmer dan QA.', icon: 'F' }] },
    { layout: 'bullets', subtitle: 'Ilustrasi', title: 'Satu Tiket, Seluruh Riwayat', message: 'Pemilik meminta login lama diperbarui. Permintaan itu menjadi BRD 2.', points: ['Tiket programmer → FSD → PRD baru → BRD 2.', 'BRD 2 menautkan PRD lama dan BRD 1 (meeting pertama).', 'Terlihat langsung bila permintaan pernah dikerjakan.'] },
    { layout: 'split', subtitle: 'Kasus: junior dan tiket pertamanya', title: 'Bertanya ke Tiga Orang vs Mengikuti Tautan', leftTitle: 'Tanpa graph', leftPoints: ['Junior → senior → PM.', 'PM mencoba mengingat meeting tanpa notulen.', 'Jawaban tetap berdasarkan ingatan.'], rightTitle: 'Dengan graph', rightPoints: ['Ikuti tautan dari tiket.', 'Tahu apa, mengapa, dan apa yang berubah.', 'Tanpa menyita waktu siapa pun.'] },
    { layout: 'bullets', subtitle: 'Penutup Part 3', title: 'Takeaways', message: 'Satu mikromodul cukup menjawab empat hal: apa, mengapa, siapa, dan tautannya.', points: ['Pecah dokumen tebal menjadi mikromodul yang saling menaut.', 'Setiap meeting meninggalkan jejak tertulis.', 'Berikutnya: membangun orang-orang yang merasa memiliki produknya.'] }
  ],
  [s4]: [
    cover(4, 'Rajin Kerja, Tapi Kenapa Tidak Peduli Produknya?', 'Kontrak jelas, peta ada, dokumen mudah ditelusuri. Tapi sistem sebaik apa pun dijalankan oleh manusia.', ['Empat masalah orang di tim teknis.', 'Empat solusi yang bisa dijalankan.']),
    { layout: 'bullets', subtitle: 'Masalah 1', title: 'Tim yang Hanya Diberi Perintah', message: 'Yang sampai hanya tugas → mereka mengerjakan tugas, bukan membangun produk. Solusinya: buka product knowledge.', points: ['Bisnisnya apa?', 'Siapa pengguna produknya?', 'Pengalaman unik apa yang ingin ditawarkan?', 'Budgeting tetap tertutup; product knowledge harus terbuka.'] },
    { layout: 'bullets', subtitle: 'Kenapa penting', title: 'Programmer yang Tahu Penggunanya', message: 'Programmer backend yang tahu ketiga jawaban itu mengambil keputusan teknis yang berbeda.', points: ['Ia tahu bagian mana yang paling sering dipakai.', 'Ia tahu bagian mana yang tidak boleh lambat atau gagal.', 'Tanpa itu, semua tugas terlihat sama pentingnya.'] },
    { layout: 'cards', subtitle: 'Masalah 2', title: 'Junior yang Kewalahan → Jenjang yang Jelas', message: 'Memandu kerja tugas senior. Mengembangkan skill tugas manajer.', cards: [
      { title: 'Head of engineering', desc: 'Mengembangkan skill junior dan senior; memilih tech stack sesuai bisnis.', icon: 'H' },
      { title: 'Senior', desc: 'Bekerja cepat, mengelola risiko, menimbang trade-off, memandu junior.', icon: 'S' },
      { title: 'Junior', desc: 'Belajar produk dan skill teknis, dengan panduan saat bekerja.', icon: 'J' }] },
    { layout: 'bullets', subtitle: 'Masalah 3', title: 'Resource yang Tidak Pernah Dihitung → KPI', message: 'Pemilik yang tak realistis dan manajer yang terlalu percaya diri harus berhadapan dengan angka yang sama.', points: ['KPI teknis dan nonteknis berbeda, tapi sama-sama kuantitatif.', 'UI/UX pun meninggalkan jejak: tiket selesai, lama handoff, temuan QA.', 'Angka untuk menghitung kemampuan tim, bukan menghukum orang.', 'KPI sebagai hukuman membuat orang mengejar angka, bukan kualitas.'] },
    { layout: 'split', subtitle: 'Masalah 4', title: 'Pengetahuan yang Tertanam di Kode', leftTitle: 'DDD', leftPoints: ['Ubiquitous language: kosakata bersama.', 'Istilah "Twaffle" terdokumentasi di kode.', 'Pendatang baru belajar sendiri.'], rightTitle: 'TDD', rightPoints: ['Red: test gagal, termasuk kasus error.', 'Green: kode paling sederhana agar lulus.', 'Refactor: rapikan, test tetap hijau.'] },
    { layout: 'cards', subtitle: 'Dicatat di FSD', title: 'Pattern yang Dipakai Tim', message: 'Arsitektur, tech stack, dan pattern ditulis supaya tidak hanya hidup di kepala senior.', cards: [
      { title: 'Clean architecture', desc: 'Aturan bisnis terpisah dari database dan tampilan.', icon: '1' },
      { title: 'Repository pattern', desc: 'Cara mengambil data terpisah dari logika bisnis.', icon: '2' },
      { title: 'MVC · MVP · MVVM', desc: 'Tampilan terpisah dari logika aplikasi.', icon: '3' },
      { title: 'Reactive programming', desc: 'Data yang terus berubah pada produk real time.', icon: '4' }] },
    { layout: 'bullets', subtitle: 'Kasus', title: 'Tiket "Login by Twaffle"', message: 'Tiketnya sama. Yang berbeda adalah seberapa banyak pengetahuan yang sudah menunggu sebelum junior datang.', points: ['Product knowledge: siapa pengguna login dan kenapa penting.', 'Ubiquitous language: arti Twaffle tanpa bertanya.', 'Test TDD: perilaku yang diharapkan, termasuk error.', 'Senior memandu keputusan sulit; head of engineering merencanakan skill.'] },
    { layout: 'bullets', subtitle: 'Penutup Part 4', title: 'Takeaways', message: 'Ownership tumbuh dari pengetahuan yang dibagi, bukan dari perintah yang ditambah.', points: ['Bacaan: Evans, Vernon, Beck, Martin, Fowler.', 'Pisahkan tugas memandu (senior) dari tugas mengembangkan skill (manajer).', 'Berikutnya: dua peran yang paling sering diremehkan.'] }
  ],
  [s5]: [
    cover(5, 'Bukan Tukang Gambar, Bukan Tukang Cari Bug', 'Dua peran yang paling sering diremehkan. Ketika keduanya diperlakukan dengan benar, seluruh rantai sejak Part 1 akhirnya tersambung.', ['UI/UX yang bekerja seperti programmer.', 'QA yang hadir sejak perencanaan.']),
    { layout: 'bullets', subtitle: 'Masalah 1', title: 'UI/UX yang Berhenti di Desain', message: 'Desain baru setengah jalan. Handoff dari UX ke developer idealnya juga berupa baris kode.', points: ['Kodenya belum siap produksi.', 'Tapi cukup untuk menunjukkan perilaku tampilan secara nyata.', 'UI/UX diperlakukan setara dengan programmer.'] },
    { layout: 'split', subtitle: 'Dua pendekatan handoff', title: 'Figma vs Kode State', leftTitle: 'Figma developer mode', leftPoints: ['Kira-kira 75% kebutuhan (perkiraan saya).', 'Handoff mudah, belajar singkat.', 'Bergantung pihak ketiga dan biayanya.'], rightTitle: 'Prototipe kode state', rightPoints: ['Milik sendiri, tercatat di Git.', 'Dekat dengan kode produk.', 'Butuh UX developer paham Git.'] },
    { layout: 'code', subtitle: 'Apa itu kode state', title: 'Satu Tombol, Empat Tampilan', message: 'HTML, CSS, dan vanilla JS tanpa framework dan tanpa logika sungguhan. Developer bisa mencobanya langsung.', code: `<button class="btn" data-state="normal">Simpan</button>

<!-- state yang bisa dicoba developer -->
<!-- normal · loading · disabled · error -->
<script>
  const btn = document.querySelector('.btn');
  const states = ['normal', 'loading', 'disabled', 'error'];
  let i = 0;
  btn.onclick = () => btn.dataset.state = states[++i % states.length];
</script>`, points: ['Tampilan tiap state diatur di CSS lewat [data-state].', 'Bisa dihasilkan lewat plugin Figma.'] },
    { layout: 'cards', subtitle: 'Tiket UX', title: 'Tiga Jejak, Sama Seperti Programmer', message: 'Alur top-down: PM → tim product design, di Kanban yang tertaut ke GitHub atau GitLab.', cards: [
      { title: 'Rencana', desc: 'Apa yang akan dikerjakan dan mengapa.', icon: '1' },
      { title: 'Hasil', desc: 'Prototipe yang bisa dilihat langsung di repo.', icon: '2' },
      { title: 'Laporan', desc: 'Hasil uji atau catatan perubahan.', icon: '3' }] },
    { layout: 'split', subtitle: 'Kasus: ganti warna tombol', title: 'Satu Warna, Empat Platform', leftTitle: 'Tanpa design token', leftPoints: ['Setiap developer mengubah sendiri.', 'Satu platform terlewat.', 'Produk tampil dua warna.'], rightTitle: 'Dengan design token', rightPoints: ['Ubah satu nilai di repo.', 'Style Dictionary → Kotlin, Swift, React, Flutter.', 'Satu sumber, satu riwayat.'] },
    { layout: 'bullets', subtitle: 'Masalah 2', title: 'QA yang Hanya Dipanggil di Akhir', message: 'Drama programmer vs QA terjadi by design: mereka hanya bertemu saat ada masalah.', points: ['QA tidak diajak meeting perencanaan.', 'Banyak organisasi masih manual testing saja.', 'Programmer merasa dicari-cari salahnya; QA merasa diberi pekerjaan yang telanjur jadi.'] },
    { layout: 'cards', subtitle: 'Solusinya', title: 'QA Sejak Perencanaan', message: 'Kriteria lulus disepakati sebelum kode ditulis, sehingga temuan QA tidak lagi terasa sebagai serangan.', cards: [
      { title: 'QA perencanaan', desc: 'Kriteria lulus dan skenario uji sebelum kode ditulis.', icon: '1' },
      { title: 'QA manual', desc: 'Menguji hal yang butuh penilaian manusia.', icon: '2' },
      { title: 'QA automation', desc: 'Mengotomasi pengujian yang berulang.', icon: '3' },
      { title: 'QA manager', desc: 'Mengoordinasi seluruh pekerjaan QA.', icon: '4' }] },
    { layout: 'bullets', subtitle: 'Penutup seri', title: 'Rantai yang Tersambung Kembali', message: 'Bila setiap mata rantai terjaga, ownership tidak perlu dipaksakan. Ia tumbuh dengan sendirinya.', points: ['Business owner: kontrak per milestone.', 'PM dan PjM: BPM, dijaga BPI dan Scrum Master.', 'Dokumentasi: mikromodul yang saling menaut.', 'Tim teknis: product knowledge, jenjang, KPI, DDD, TDD. UI/UX dan QA: sejak awal.'] }
  ]
};

// ───────────────────────────── Carousels ─────────────────────────────

const slide = (label: string, title: string, body: string, extra: Partial<PostSlide> = {}): PostSlide =>
  ({ num: '', label, title, body, theme: 'white', ...extra });

export const postSlides: Record<string, PostSlide[]> = {
  [s1]: [
    slide('Digitalisasi · 1/5', 'Proyekmu molor bukan karena programmernya', 'Dari pengalaman saya, digitalisasi jarang gagal karena teknologi. Akarnya: knowledge transfer yang putus. Geser →'),
    slide('Gray zone', 'Pemilik hanya punya dua pertanyaan', 'Kapan jadi, dan berapa biayanya. Semua yang terjadi di antara keduanya jadi area abu-abu.', { bullets: ['Tidak ada yang tahu persis apa yang dijanjikan.', 'Permintaan baru masuk tanpa catatan.', 'Tebakan manajer diwariskan ke tim teknis.'] }),
    slide('Ilustrasi', 'Satu fitur "kecil" di bulan kedua', 'Tim mengerjakannya diam-diam. Timeline molor. Di akhir, pemilik bertanya kenapa jadwal meleset. Tidak ada catatan apa pun.'),
    slide('Solusinya', 'Kontrak cara kerja per milestone', 'Owner, product manager, dan project manager sepakat sebelum mulai.', { bullets: ['Owner: goals milestone (biasanya MVP).', 'PjM: budget dan timeline.', 'PM: requirement dan resource.', 'Titik tengah ketemu → tanda tangan.'] }),
    slide('Perubahan tetap boleh', 'Tiga pilihan untuk setiap permintaan baru', 'Kontrak tidak melarang perubahan. Ia memberi harganya.', { bullets: ['Tunda ke milestone berikutnya.', 'Tukar dengan fitur yang belum dikerjakan.', 'Tambah waktu dan biaya, tercatat di kontrak.'] }),
    slide('Simpan ini', 'Gray zone hilang saat semua tahu harga perubahan', 'Part 2: kenapa tim membangun fitur yang tidak pernah dipakai. Baca seri lengkapnya di blog.', { theme: 'black' })
  ],
  [s2]: [
    slide('Digitalisasi · 2/5', 'Kode rapi, tapi tidak ada yang pakai', 'Aplikasi broker selesai tepat waktu. Agent di lapangan tetap bekerja dengan cara lama. Kenapa? Geser →'),
    slide('Akar masalah', 'Proses bisnisnya tidak pernah dipetakan', 'Requirement ditulis dari keinginan pemilik, bukan dari cara bisnis berjalan. Tim membangun berdasarkan tebakan.'),
    slide('Solusinya', 'Business process model', 'Untuk setiap langkah bisnis, jawab tiga hal:', { bullets: ['Siapa pelakunya?', 'Apa yang ia lakukan?', 'Data apa yang lahir dari langkah itu?'] }),
    slide('Contoh retail', 'Satu langkah terlewat, semua laporan salah', 'Barang masuk harus didaftarkan dan dapat ID unik. Kalau langkah ini hilang dari peta, scanner POS tidak punya apa pun untuk dibaca.', { bullets: ['Masuk → daftarkan barang.', 'Dijual → scan di POS.', 'Keluar → transaksi dan stok tercatat.'] }),
    slide('Peta harus hidup', 'BPI dan Scrum Master', 'Pasar berubah, peta ikut berubah.', { bullets: ['Tim BPI memperbarui BPM.', 'Scrum Master membawa perubahan ke tim.', 'Dampak ke budget? Naik ke kontrak milestone.'] }),
    slide('Simpan ini', 'Fitur yang tidak menjawab satu langkah pun, pertanyakan', 'Part 3: dokumen lengkap yang tetap tidak dibaca.', { theme: 'black' })
  ],
  [s3]: [
    slide('Digitalisasi · 3/5', 'Tidak ada yang baca dokumen 80 halaman', 'Dokumennya lengkap. Tetap saja tim bekerja dengan tebakan. Masalahnya datang dari dua arah. Geser →'),
    slide('Dua sisi', 'Manajer gagal menyampaikan, tim gagal menerima', 'Hasilnya sama: tidak ada yang merasa memiliki produknya.', { bullets: ['Meeting dengan pemilik tanpa notulen.', 'Tim hanya dinilai dari hasil kerja.', 'Tidak ada yang mengajarkan "literasi first".'] }),
    slide('Solusi 1', 'Mikromodul, bukan buku tebal', 'Satu halaman pendek untuk satu topik, dengan tautan ke halaman berikutnya. Rasa penasaran tumbuh selangkah demi selangkah.'),
    slide('Solusi 2', 'Kanban multi-board yang saling tertaut', 'Satu board per domain: bisnis, desain, development, QA, eksternal. Semua di satu platform.', { bullets: ['GitLab Issue Board + Wiki.', 'GitHub Projects + folder docs.', 'Jira + Confluence.', 'Notion.'] }),
    slide('Solusi 3', 'Dokumen sebagai graph', 'BRD, PRD, FRD dan FSD saling menaut. Junior cukup mengikuti tautan dari tiketnya.', { bullets: ['Apa yang diminta.', 'Mengapa diminta.', 'Siapa meminta, siapa mengerjakan.', 'Tautan sebelum dan sesudahnya.'] }),
    slide('Simpan ini', 'Satu pertanyaan tidak boleh menyita waktu tiga orang', 'Part 4: tim rajin kerja tapi tidak peduli produknya.', { theme: 'black' })
  ],
  [s4]: [
    slide('Digitalisasi · 4/5', 'Tim yang cuma diberi perintah akan cuma menjalankan perintah', 'Ownership tidak bisa dipaksa. Ia tumbuh dari empat hal. Geser →'),
    slide('1 · Product knowledge', 'Tiga pertanyaan yang harus sampai ke tim', 'Budget boleh tertutup. Ini jangan.', { bullets: ['Bisnisnya apa?', 'Siapa penggunanya?', 'Pengalaman unik apa yang ditawarkan?'] }),
    slide('2 · Jenjang', 'Senior memandu, manajer mengembangkan', 'Pengembangan skill junior adalah tugas head of engineering, bukan beban tambahan senior yang sedang mengejar tenggat.'),
    slide('3 · KPI', 'Angka untuk menghitung, bukan menghukum', 'Pekerjaan "kualitatif" pun meninggalkan jejak.', { bullets: ['Tiket selesai per periode.', 'Lama handoff desain ke developer.', 'Jumlah temuan QA per rilis.'] }),
    slide('4 · DDD + TDD', 'Pengetahuan yang tertanam di kode', 'Istilah bisnis seperti "Twaffle" terdokumentasi lewat ubiquitous language. Test menjelaskan perilaku, termasuk kasus error.', { code: '// red → green → refactor\ntest("login by Twaffle gagal saat token kedaluwarsa", ...)' }),
    slide('Simpan ini', 'Tiketnya sama. Pengetahuan yang menunggunya berbeda.', 'Part 5: desainer bukan tukang gambar, QA bukan tukang cari bug.', { theme: 'black' })
  ],
  [s5]: [
    slide('Digitalisasi · 5/5', 'Desainer dan QA bukan pelengkap', 'Dua peran paling diremehkan justru menyambungkan seluruh rantai. Geser →'),
    slide('UI/UX', 'Handoff idealnya berupa kode', 'Prototipe kode state: HTML, CSS, vanilla JS. Satu tombol, empat tampilan: normal, loading, disabled, error.'),
    slide('Design token', 'Ganti satu warna, empat platform ikut', 'Ubah satu nilai di repo design system. Style Dictionary menghasilkan nilainya untuk Kotlin, Swift, React, dan Flutter.'),
    slide('QA', 'Drama programmer vs QA terjadi by design', 'Mereka hanya bertemu saat ada masalah. Ubah susunannya.', { bullets: ['QA ikut meeting perencanaan.', 'Kriteria lulus disepakati sebelum kode ditulis.', 'Manual + automation + QA manager.'] }),
    slide('Rantai lengkap', 'Lima mata rantai, satu seri', 'Kontrak milestone → peta proses bisnis → mikromodul → tim yang ikut memiliki → UI/UX dan QA sejak awal.'),
    slide('Simpan ini', 'Ownership tidak perlu dipaksakan', 'Ia tumbuh sendiri saat setiap mata rantai terjaga. Baca seri lengkapnya di blog.', { theme: 'black' })
  ]
};
