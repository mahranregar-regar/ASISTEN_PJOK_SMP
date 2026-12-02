export interface SportEbookItem {
  key: string;
  nama: string;
  kategori: string;
  indukOrganisasi: string;
  dimensiRingkas: string;
  warnaTema: string;
  sejarah: string;
  perkembangan: string;
  peraturan: string[];
  ukuranLapangan: Array<{ bagian: string; ukuran: string }>;
  perlengkapan: Array<{ nama: string; spesifikasi: string }>;
}

export const SPORTS_EBOOK_REPO: SportEbookItem[] = [
  {
    key: 'sepakbola',
    nama: 'Sepak Bola',
    kategori: 'Permainan Invasi',
    indukOrganisasi: 'FIFA (Dunia) · PSSI (Indonesia)',
    dimensiRingkas: '90–120m × 45–90m',
    warnaTema: '#059669',
    sejarah: 'Permainan menendang bola telah dikenal sejak zaman Tiongkok kuno (Tsu Chu), Yunani, dan Romawi. Sepak bola modern dikodifikasi di Inggris pada 26 Oktober 1863 dengan berdirinya The Football Association (FA). Di Indonesia, PSSI didirikan oleh Ir. Soeratin Sosrosoegondo pada 19 April 1930 di Yogyakarta.',
    perkembangan: 'Sepak bola berkembang menjadi olahraga paling populer di dunia dengan inovasi teknologi seperti VAR (Video Assistant Referee), goal-line technology, dan pendekatan taktik modern seperti gegenpressing dan positional play. Di tingkat pelajar, pembinaan berjenjang dilakukan melalui Liga Pelajar dan Gala Siswa Indonesia.',
    peraturan: [
      'Dimainkan oleh 2 tim, masing-masing terdiri dari maksimal 11 pemain di lapangan (termasuk 1 penjaga gawang).',
      'Durasi permainan resmi adalah 2 × 45 menit dengan waktu istirahat 15 menit.',
      'Pemain selain kiper dilarang menyentuh bola dengan tangan/lengan (handball) selama permainan aktif.',
      'Pelanggaran keras atau tidak sportif diganjar kartu kuning (peringatan) atau kartu merah (pengusiran).',
      'Posisi offside terjadi jika pemain menyerang berada lebih dekat ke garis gawang lawan daripada bola dan pemain bertahan kedua terakhir saat umpan dikirim.'
    ],
    ukuranLapangan: [
      { bagian: 'Panjang Lapangan (Standar Internasional)', ukuran: '100 – 110 meter (umumnya 105 m)' },
      { bagian: 'Lebar Lapangan (Standar Internasional)', ukuran: '64 – 75 meter (umumnya 68 m)' },
      { bagian: 'Kotak Penalti (16 Meter)', ukuran: '40,32 m × 16,5 m' },
      { bagian: 'Kotak Gawang (Goal Area)', ukuran: '18,32 m × 5,5 m' },
      { bagian: 'Jari-jari Lingkaran Tengah', ukuran: '9,15 meter' },
      { bagian: 'Titik Penalti', ukuran: '11 meter dari garis gawang' },
      { bagian: 'Ukuran Gawang', ukuran: 'Lebar 7,32 meter × Tinggi 2,44 meter' }
    ],
    perlengkapan: [
      { nama: 'Bola Sepak Ukuran 5', spesifikasi: 'Keliling 68–70 cm, berat 410–450 gram' },
      { nama: 'Sepatu Bola (Cleats)', spesifikasi: 'Sol berpul (stud) sesuai jenis rumput' },
      { nama: 'Pelindung Tulang Kering (Shin Guard)', spesifikasi: 'Wajib dipakai di bawah kaus kaki panjang' },
      { nama: 'Seragam Tim & Sarung Tangan Kiper', spesifikasi: 'Jersey bernomor punggung & warna kiper kontras' }
    ]
  },
  {
    key: 'futsal',
    nama: 'Futsal',
    kategori: 'Permainan Invasi',
    indukOrganisasi: 'FIFA (Dunia) · FFI (Indonesia)',
    dimensiRingkas: '38–42m × 20–25m',
    warnaTema: '#0284c7',
    sejarah: 'Futsal diciptakan pada tahun 1930 oleh Juan Carlos Ceriani di Montevideo, Uruguay, sebagai versi sepak bola dalam ruangan untuk pemuda YMCA saat hujan. Nama "futsal" berasal dari bahasa Spanyol/Portugis "fútbol de salón" atau "futebol de salão".',
    perkembangan: 'Sejak berada di bawah naungan FIFA tahun 1989, futsal berkembang sangat pesat di sekolah dan kampus karena tidak membutuhkan lahan luas. Karakteristik permainan cepat dengan teknik kontrol telapak kaki (sole control) menjadikannya fondasi teknik yang sangat baik bagi siswa.',
    peraturan: [
      'Dimainkan oleh 2 tim beranggotakan masing-masing 5 pemain (4 outfield + 1 kiper) dengan pergantian pemain bebas (rolling substitution).',
      'Durasi permainan 2 × 20 menit waktu bersih (stopwatch berhenti saat bola mati).',
      'Bola keluar garis samping dikembalikan dengan tendangan ke dalam (kick-in) dalam waktu maksimal 4 detik.',
      'Akumulasi pelanggaran tim ke-6 dalam satu babak berbuah tendangan bebas langsung tanpa pagar dari titik penalti kedua (10 meter).',
      'Tidak berlaku aturan offside.'
    ],
    ukuranLapangan: [
      { bagian: 'Panjang Lapangan', ukuran: '38 – 42 meter (nasional min. 25 m)' },
      { bagian: 'Lebar Lapangan', ukuran: '20 – 25 meter (nasional min. 15 m)' },
      { bagian: 'Radius Area Penalti (D)', ukuran: '6 meter dari tiap tiang gawang' },
      { bagian: 'Titik Penalti 1 & 2', ukuran: '6 meter dan 10 meter dari garis gawang' },
      { bagian: 'Ukuran Gawang Futsal', ukuran: 'Lebar 3 meter × Tinggi 2 meter' }
    ],
    perlengkapan: [
      { nama: 'Bola Futsal Ukuran 4', spesifikasi: 'Keliling 62–64 cm, daya pantul rendah (low-bounce)' },
      { nama: 'Sepatu Futsal Sol Karet Rata', spesifikasi: 'Non-marking rubber outsole untuk lapangan keras/vinyl' },
      { nama: 'Pelindung Kering & Kaus Kaki', spesifikasi: 'Wajib demi keselamatan benturan kaki' },
      { nama: 'Pelindung Lutut/Siku Kiper', spesifikasi: 'Padding khusus menjaga benturan di lantai' }
    ]
  },
  {
    key: 'voli',
    nama: 'Bola Voli',
    kategori: 'Permainan Net',
    indukOrganisasi: 'FIVB (Dunia) · PBVSI (Indonesia)',
    dimensiRingkas: '18m × 9m',
    warnaTema: '#d97706',
    sejarah: 'Diciptakan oleh William G. Morgan pada 9 Februari 1895 di Holyoke, Massachusetts, AS, awalnya bernama "Mintonette" sebagai olahraga tanpa kontak fisik bagi kalangan pebisnis. Masuk ke Indonesia pada masa penjajahan Belanda sekitar tahun 1928 dan PBVSI berdiri pada 22 Januari 1955.',
    perkembangan: 'Sistem skor berubah dari pindah bola menjadi reli poin (rally point) 25 angka per set agar durasi pertandingan lebih dinamis. Peran pemain Libero (spesialis bertahan dengan seragam berbeda) diperkenalkan sejak 1998 untuk memperpanjang reli spektakuler.',
    peraturan: [
      'Dimainkan oleh 2 tim berisi masing-masing 6 pemain di lapangan, dengan rotasi searah jarum jam setiap kali merebut hak servis.',
      'Setiap tim berhak menyentuh bola maksimal 3 kali sebelum menyeberangkan ke area lawan (blok tidak dihitung sentuhan).',
      'Satu pemain tidak diperbolehkan memukul bola dua kali berturut-turut (double contact).',
      'Skor kemenangan set adalah 25 poin (selisih minimal 2 poin) dengan sistem best of five (3 set kemenangan); set penentuan ke-5 hingga 15 poin.',
      'Pemain dilarang menyentuh bagian atas net atau melewati garis tengah hingga mengganggu permainan lawan.'
    ],
    ukuranLapangan: [
      { bagian: 'Panjang × Lebar Lapangan', ukuran: '18 meter × 9 meter' },
      { bagian: 'Garis Serang (Attack Line)', ukuran: '3 meter dari garis tengah net' },
      { bagian: 'Tinggi Net Putra', ukuran: '2,43 meter' },
      { bagian: 'Tinggi Net Putri', ukuran: '2,24 meter' },
      { bagian: 'Lebar Net & Antena', ukuran: 'Lebar jaring 1 m · Tinggi antena 1,80 m (80 cm di atas net)' }
    ],
    perlengkapan: [
      { nama: 'Bola Voli Standar', spesifikasi: 'Keliling 65–67 cm, berat 260–280 gram, tekanan 0,30–0,325 kg/cm²' },
      { nama: 'Net & Tiang Penyangga', spesifikasi: 'Dilengkapi pita samping dan dua antena batas atas' },
      { nama: 'Pelindung Lutut (Knee Pad)', spesifikasi: 'Melindungi tempurung lutut saat menyelamatkan bola rendah' },
      { nama: 'Sepatu Court Grip Tinggi', spesifikasi: 'Bantalan tumit empuk untuk meredam pendaratan lompatan' }
    ]
  },
  {
    key: 'basket',
    nama: 'Bola Basket',
    kategori: 'Permainan Invasi',
    indukOrganisasi: 'FIBA (Dunia) · PERBASI (Indonesia)',
    dimensiRingkas: '28m × 15m',
    warnaTema: '#ea580c',
    sejarah: 'Diciptakan oleh Dr. James Naismith pada Desember 1891 di Springfield College, Massachusetts, menggunakan keranjang buah persik yang dipaku di balkon setinggi 10 kaki (3,05 m). PERBASI berdiri di Indonesia pada 23 Oktober 1951.',
    perkembangan: 'Selain format 5v5 penuh, FIBA meresmikan format 3x3 (setengah lapangan) yang kini dipertandingkan di Olimpiade dan sangat cocok diterapkan pada pembelajaran PJOK sekolah karena keterlibatan sentuhan bola siswa lebih tinggi.',
    peraturan: [
      'Dimainkan oleh 2 tim berisi 5 pemain (format 5v5) dalam 4 kuarter × 10 menit (FIBA).',
      'Tembakan masuk bernilai 2 poin (dalam busur), 3 poin (luar garis busur), dan 1 poin (lemparan bebas/free throw).',
      'Pelanggaran gerak utama: Travelling (melangkah lebih dari 2 langkah tanpa dribble), Double Dribble, dan Backcourt violation (8 detik melewati tengah lapangan, 24 detik tembakan).',
      'Pemain yang melakukan 5 kali pelanggaran pribadi (foul out) harus digantikan.'
    ],
    ukuranLapangan: [
      { bagian: 'Panjang × Lebar Lapangan (FIBA)', ukuran: '28 meter × 15 meter' },
      { bagian: 'Tinggi Ring Basket', ukuran: '3,05 meter dari permukaan lantai' },
      { bagian: 'Jarak Garis 3 Poin (FIBA)', ukuran: '6,75 meter dari titik tengah ring' },
      { bagian: 'Jarak Garis Lemparan Bebas', ukuran: '5,80 meter dari garis akhir (4,60 m dari papan)' },
      { bagian: 'Diameter Ring & Papan Pantul', ukuran: 'Ring Ø 45 cm · Papan 1,80 m × 1,05 m' }
    ],
    perlengkapan: [
      { nama: 'Bola Basket (Ukuran 7 Putra / 6 Putri)', spesifikasi: 'Keliling 74,9–78 cm (putra), berat 567–650 gram' },
      { nama: 'Ring & Papan Pantul Akrilik', spesifikasi: 'Ring dilengkapi jaring dan pegas elastis' },
      { nama: 'Sepatu Basket High/Mid-Cut', spesifikasi: 'Menopang pergelangan kaki saat mendarat dan berputar (pivot)' }
    ]
  },
  {
    key: 'bulutangkis',
    nama: 'Bulu Tangkis',
    kategori: 'Permainan Net',
    indukOrganisasi: 'BWF (Dunia) · PBSI (Indonesia)',
    dimensiRingkas: '13,4m × 6,1m',
    warnaTema: '#0d9488',
    sejarah: 'Berasal dari permainan "Poona" di India dan dikembangkan oleh perwira Inggris di Badminton House, Gloucestershire pada abad ke-19. Indonesia memiliki tradisi juara dunia dan Olimpiade yang kuat sejak PBSI berdiri pada 5 Mei 1951 di Bandung.',
    perkembangan: 'Sistem skor kini menggunakan rally point 3 × 21 poin. Kecepatan smash modern dapat melampaui 400 km/jam dengan perkembangan material raket serat karbon ultra-ringan.',
    peraturan: [
      'Dipertandingkan dalam 5 nomor: Tunggal Putra, Tunggal Putri, Ganda Putra, Ganda Putri, dan Ganda Campuran.',
      'Menggunakan sistem rally point best of three games hingga poin 21 (jika 20-20 terjadi setting selisih 2 poin, maksimal poin 30).',
      'Servis dilakukan menyilang (diagonal) dengan kepala raket mengarah ke bawah dan shuttlecock dipukul maksimal di ketinggian 1,15 m dari lantai.',
      'Raket atau badan pemain tidak boleh menyentuh net selama shuttlecock masih dalam permainan.'
    ],
    ukuranLapangan: [
      { bagian: 'Panjang Lapangan Total', ukuran: '13,40 meter' },
      { bagian: 'Lebar Lapangan Ganda / Tunggal', ukuran: '6,10 meter (Ganda) · 5,18 meter (Tunggal)' },
      { bagian: 'Tinggi Tiang & Net Tengah', ukuran: 'Tiang 1,55 meter · Bagian tengah net 1,524 meter' },
      { bagian: 'Garis Servis Depan dari Net', ukuran: '1,98 meter' }
    ],
    perlengkapan: [
      { nama: 'Raket Bulu Tangkis', spesifikasi: 'Berat 75–95 gram (3U/4U), panjang maksimal 68 cm' },
      { nama: 'Shuttlecock', spesifikasi: '16 helai bulu angsa/sintetis, berat 4,74–5,50 gram' },
      { nama: 'Sepatu Court Non-Marking', spesifikasi: 'Sol karet mentah (gum sole) anti-selip' }
    ]
  },
  {
    key: 'tenismeja',
    nama: 'Tenis Meja',
    kategori: 'Permainan Net',
    indukOrganisasi: 'ITTF (Dunia) · PTMSI (Indonesia)',
    dimensiRingkas: '2,74m × 1,525m',
    warnaTema: '#2563eb',
    sejarah: 'Dimulai di Inggris pada akhir abad ke-19 sebagai permainan ruang tamu bernama "Ping-Pong" (meniru bunyi bola seluloid memukul meja). ITTF berdiri pada tahun 1926 dan menjadi cabang resmi Olimpiade sejak 1988.',
    perkembangan: 'Perubahan ukuran bola dari 38 mm menjadi 40+ mm berbahan plastik ABS (non-seluloid) membuat reli lebih panjang dan mudah diikuti penonton maupun peserta didik di sekolah.',
    peraturan: [
      'Setiap game dimainkan hingga 11 poin (selisih minimal 2 poin jika deuce 10-10); pertandingan dimainkan 3 atau 4 set kemenangan.',
      'Setiap pemain melakukan servis bergantian setiap 2 poin.',
      'Saat servis, bola harus berada di telapak tangan terbuka, dilambungkan vertikal minimal 16 cm, dan dipukul di belakang garis akhir.',
      'Pada nomor ganda, servis wajib diarahkan ke kotak kanan lawan.'
    ],
    ukuranLapangan: [
      { bagian: 'Panjang × Lebar Meja', ukuran: '2,74 meter × 1,525 meter' },
      { bagian: 'Tinggi Meja dari Lantai', ukuran: '76 cm' },
      { bagian: 'Tinggi Net', ukuran: '15,25 cm (menjorok 15,25 cm di samping meja)' },
      { bagian: 'Area Bermain Standar', ukuran: 'Minimal 14 m × 7 m (sekolah fleksibel min. 8 m × 4 m)' }
    ],
    perlengkapan: [
      { nama: 'Bet (Paddle/Blade)', spesifikasi: 'Kayu lapis dilapisi karet bintik/licin merah & hitam' },
      { nama: 'Bola Plastik 40+', spesifikasi: 'Diameter 40 mm, berat 2,7 gram, warna putih atau oranye' },
      { nama: 'Meja & Net Penjepit', spesifikasi: 'Permukaan matte anti-silau biru tua atau hijau' }
    ]
  },
  {
    key: 'atletik',
    nama: 'Atletik (Lintasan & Lompat Jauh)',
    kategori: 'Atletik',
    indukOrganisasi: 'World Athletics · PASI (Indonesia)',
    dimensiRingkas: 'Lintasan 400m · Bak 9m',
    warnaTema: '#dc2626',
    sejarah: 'Atletik dijuluki "Mother of Sports" karena gerak jalan, lari, lompat, dan lempar merupakan aktivitas paling tua manusia dan menjadi inti Olimpiade Kuno Yunani 776 SM. PASI berdiri di Indonesia pada 3 September 1950 di Semarang.',
    perkembangan: 'Pembinaan atletik pelajar kini dikemas melalui program "Kids Athletics" dan O2SN yang menekankan keselamatan lintasan, ketepatan teknik start blok, serta pengukuran objektif berbasis waktu dan jarak.',
    peraturan: [
      'Pelari sprint wajib tetap berada pada jalurnya masing-masing mulai dari start hingga melewati garis finis.',
      'False start (mencuri start sebelum bunyi pistol/peluit) menyebabkan diskualifikasi langsung pada level profesional (pembinaan sekolah diberi peringatan 1x).',
      'Pada lompat jauh, kaki tumpu tidak boleh melewati tepi depan papan tolakan (garis plastisin).',
      'Jarak lompatan diukur dari tepi depan papan tolakan menuju bekas pendaratan bagian tubuh yang paling dekat dengan papan tolakan.'
    ],
    ukuranLapangan: [
      { bagian: 'Keliling Lintasan Standar', ukuran: '400 meter (8 lintasan lebar masing-masing 1,22 m)' },
      { bagian: 'Panjang Awalan Lompat Jauh', ukuran: 'Minimal 40 meter, lebar 1,22 meter' },
      { bagian: 'Papan Tolakan Lompat Jauh', ukuran: 'Panjang 1,22 m × Lebar 20 cm × Tebal 10 cm' },
      { bagian: 'Bak Pasir Pendaratan', ukuran: 'Panjang minimal 9 meter × Lebar 2,75 – 3 meter' }
    ],
    perlengkapan: [
      { nama: 'Start Blok (Starting Block)', spesifikasi: 'Penumpu kaki yang dapat diatur jaraknya saat start jongkok' },
      { nama: 'Stopwatch & Meteran', spesifikasi: 'Pengukur waktu lari dan jarak lompatan' },
      { nama: 'Cangkul/Penggaruk Pasir & Bendera', spesifikasi: 'Meratakan bak pasir dan penanda sah/diskualifikasi lompatan' }
    ]
  },
  {
    key: 'silat',
    nama: 'Pencak Silat',
    kategori: 'Bela Diri Tradisional',
    indukOrganisasi: 'PERSILAT (Dunia) · IPSI (Indonesia)',
    dimensiRingkas: 'Gelanggang 10m × 10m',
    warnaTema: '#7c3aed',
    sejarah: 'Pencak silat adalah warisan bela diri asli Nusantara yang memadukan aspek mental spiritual, seni budaya, bela diri, dan olahraga. Pada 18 Mei 1948, dibentuk Ikatan Pencak Silat Indonesia (IPSI) di Surakarta, dan pada 2019 pencak silat resmi diakui UNESCO sebagai Warisan Budaya Takbenda Dunia.',
    perkembangan: 'Pencak silat dipertandingkan di SEA Games, Asian Games, dan Kejuaraan Dunia dalam kategori Tanding, Tunggal, Ganda, dan Regu dengan penggunaan sistem penilaian digital (Digital Scoring) yang transparan.',
    peraturan: [
      'Pertandingan kategori Tanding berlangsung 3 babak × 2 menit (tingkat pelajar disesuaikan 1,5 menit).',
      'Sasaran serangan yang sah adalah bagian tubuh kecuali leher ke atas dan kemaluan (meliputi dada, perut, punggung, rusuk).',
      'Pukulan masuk ke sasaran bernilai 1 poin, tendangan bernilai 2 poin, dan jatuhan sah bernilai 3 poin.',
      'Dilarang menyerang dengan kepala, menggigit, mencakar, atau menyerang setelah aba-aba berhenti dari wasit.'
    ],
    ukuranLapangan: [
      { bagian: 'Luas Total Matras Gelanggang', ukuran: '10 meter × 10 meter (tebal matras ± 5 cm)' },
      { bagian: 'Area Pertandingan (Lingkaran)', ukuran: 'Diameter 8 meter di dalam matras' },
      { bagian: 'Lingkaran Tengah', ukuran: 'Diameter 3 meter sebagai batas sikap awal' }
    ],
    perlengkapan: [
      { nama: 'Seragam Silat Hitam & Sabuk', spesifikasi: 'Baju dan celana longgar khas IPSI' },
      { nama: 'Pelindung Badan (Body Protector)', spesifikasi: 'Wajib pada kategori tanding untuk meredam benturan' },
      { nama: 'Pelindung Kemaluan & Tulang Kering', spesifikasi: 'Perlengkapan keselamatan wajib saat bertanding' }
    ]
  },
  {
    key: 'senam',
    nama: 'Senam Lantai',
    kategori: 'Aktivitas Senam',
    indukOrganisasi: 'FIG (Dunia) · PERSANI (Indonesia)',
    dimensiRingkas: 'Area Matras 12m × 12m',
    warnaTema: '#db2777',
    sejarah: 'Senam artistik dan senam lantai berakar dari tradisi gimnastik Yunani kuno dan dikembangkan oleh Friedrich Ludwig Jahn di Jerman pada awal abad ke-19. Di Indonesia, PERSANI didirikan pada 14 Juli 1963.',
    perkembangan: 'Dalam kurikulum sekolah, senam lantai berfokus pada penguasaan gerak dasar guling depan, guling belakang, sikap lilin, kayang, dan meroda dengan mengutamakan keselamatan matras serta teknik spotter.',
    peraturan: [
      'Peserta wajib melakukan rangkaian gerakan di dalam batas area matras yang telah ditentukan.',
      'Penilaian memperhatikan kesempurnaan teknik, kelenturan, keseimbangan akhir, dan alur transisi antar gerakan.',
      'Wajib didampingi guru/spotter untuk gerakan berisiko bagi pemula.'
    ],
    ukuranLapangan: [
      { bagian: 'Area Lantai Senam Resmi', ukuran: '12 meter × 12 meter (dengan zona aman keliling 1 meter)' },
      { bagian: 'Matras Sekolah Standar', ukuran: '2 m × 1 m, ketebalan minimal 5 – 10 cm' }
    ],
    perlengkapan: [
      { nama: 'Matras Senam Busa Padat', spesifikasi: 'Permukaan anti-selip dan mampu menyerap benturan punggung/tengkuk' },
      { nama: 'Magnesium Karbonat (Kapur Senam)', spesifikasi: 'Mencegah telapak tangan licin saat bertumpu' }
    ]
  },
  {
    key: 'renang',
    nama: 'Renang (Gaya Bebas & Keselamatan Air)',
    kategori: 'Aktivitas Akuatik',
    indukOrganisasi: 'World Aquatics · PRSI / Akuatik Indonesia',
    dimensiRingkas: 'Kolam 50m × 25m',
    warnaTema: '#0891b2',
    sejarah: 'Renang telah dipraktikkan sejak zaman prasejarah dan menjadi cabang olahraga Olimpiade modern sejak edisi pertama tahun 1896 di Athena. Induk organisasi akuatik Indonesia berdiri sejak 21 Maret 1951.',
    perkembangan: 'Empat gaya resmi yang diperlombakan adalah Gaya Bebas (Freestyle/Front Crawl), Gaya Dada, Gaya Punggung, dan Gaya Kupu-Kupu. Di sekolah, penekanan utama adalah pengenalan air aman dan kemampuan meluncur.',
    peraturan: [
      'Perenang harus memulai lomba dari balok start (kecuali gaya punggung yang dimulai di dalam air).',
      'Saat berbalik di dinding (turning) dan finis pada gaya bebas, sebagian tubuh perenang wajib menyentuh dinding kolam.',
      'Perenang wajib tetap berada di lintasan masing-masing dari awal hingga akhir lomba.'
    ],
    ukuranLapangan: [
      { bagian: 'Panjang Kolam Olimpiade', ukuran: '50 meter (kolam lintasan pendek: 25 meter)' },
      { bagian: 'Lebar Kolam & Lintasan', ukuran: '25 meter (8–10 lintasan, lebar tiap jalur 2,5 m)' },
      { bagian: 'Kedalaman Kolam Pembelajaran', ukuran: '1,0 – 1,3 meter (kolam dangkal aman siswa)' }
    ],
    perlengkapan: [
      { nama: 'Papan Luncur (Kickboard) & Pullbuoy', spesifikasi: 'Alat bantu latihan tungkai dan keseimbangan mengapung' },
      { nama: 'Kacamata Renang & Topi Renang', spesifikasi: 'Melindungi mata dari kaporit dan menjaga visibilitas di air' },
      { nama: 'Pelampung Penyelamatan (Ring Buoy)', spesifikasi: 'Wajib tersedia di tepi kolam untuk keamanan darurat' }
    ]
  }
];
