import { FaseType, WakasekBidang, WakasekProkerItem, EkskulProkerItem, WaliKelasProkerItem } from '../types';

export const DIMENSI_PROFIL_LULUSAN = [
  {
    id: 'keimanan',
    nama: 'Keimanan dan Ketakwaan terhadap Tuhan YME',
    ringkas: 'Berdoa sebelum & sesudah aktivitas, menjunjung sportivitas serta kejujuran sebagai wujud akhlak mulia.'
  },
  {
    id: 'kewargaan',
    nama: 'Kewargaan',
    ringkas: 'Menghormati keberagaman tim, menaati aturan permainan bersama, dan peduli lingkungan belajar.'
  },
  {
    id: 'penalaran',
    nama: 'Penalaran Kritis',
    ringkas: 'Menganalisis kesalahan teknik, menyusun strategi taktik permainan, dan mengevaluasi performa.'
  },
  {
    id: 'kreativitas',
    nama: 'Kreativitas',
    ringkas: 'Memodifikasi variasi gerakan, pola latihan, atau solusi taktis dalam situasi pembelajaran nyata.'
  },
  {
    id: 'kolaborasi',
    nama: 'Kolaborasi',
    ringkas: 'Bekerja sama dalam tim, berbagi peran secara adil, dan membangun kekompakan antarteman.'
  },
  {
    id: 'kemandirian',
    nama: 'Kemandirian',
    ringkas: 'Bertanggung jawab atas target latihan pribadi, disiplin menjaga kebugaran, dan refleksi mandiri.'
  },
  {
    id: 'kesehatan',
    nama: 'Kesehatan',
    ringkas: 'Memahami kebugaran jasmani, pemanasan-pendinginan aman, serta gaya hidup aktif dan sehat.'
  },
  {
    id: 'komunikasi',
    nama: 'Komunikasi',
    ringkas: 'Menyampaikan instruksi tim dengan santun, memberi umpan balik konstruktif, dan presentasi hasil.'
  }
];

export interface RepoMateriItem {
  id: string;
  mapel: string;
  judul: string;
  kategori: string;
  sportKey: string;
  jpDefault: number;
  cpByFase: Record<FaseType, string>;
  tpList: string[];
  dimensiRekomendasi: string[];
  desainPembelajaran: {
    praktikPedagogis: string;
    kemitraan: string;
    lingkungan: string;
    pemanfaatanDigital: string;
  };
  pertemuanTemplates: Array<{
    topik: string;
    memahami: string;
    mengaplikasi: string;
    merefleksi: string;
  }>;
  rubrikDefault: Array<{
    aspek: string;
    kriteria4: string;
    kriteria3: string;
    kriteria2: string;
    kriteria1: string;
  }>;
  lkpdTemplate: {
    tujuan: string;
    petunjuk: string[];
    alatBahan: string[];
    aktivitas: Array<{
      nomor: number;
      judul: string;
      instruksi: string;
      kolomCatatan: string;
    }>;
    pertanyaanRefleksi: string[];
  };
  bankSoal: Array<{
    type: 'PG' | 'Esai';
    pertanyaan: string;
    opsi: string[];
    kunciJawaban: string;
    skor: number;
  }>;
}

export const BANK_MATERI_REPO: RepoMateriItem[] = [
  {
    id: 'pjok-sepak-bola',
    mapel: 'PJOK',
    judul: 'Permainan Invasi: Sepak Bola (Passing, Dribbling & Taktik Tim)',
    kategori: 'Permainan Bola Besar',
    sportKey: 'sepakbola',
    jpDefault: 6,
    cpByFase: {
      A: 'Peserta didik mempraktikkan variasi gerak dasar lokomotor, non-lokomotor, dan manipulatif menendang serta menghentikan bola dengan rasa senang dan aman.',
      B: 'Peserta didik menunjukkan kemampuan mempraktikkan variasi dan kombinasi pola gerak dasar manipulatif dalam permainan bola sederhana.',
      C: 'Peserta didik memodifikasi keterampilan gerak dasar mengumpan, menggiring, dan menembak bola dalam situasi permainan yang dimodifikasi.',
      D: 'Peserta didik menganalisis dan mempraktikkan keterampilan gerak spesifik passing, kontrol, dribbling, serta strategi menyerang dan bertahan dalam permainan sepak bola.',
      E: 'Peserta didik merancang dan mengevaluasi keterampilan gerak spesifik serta strategi permainan invasi sepak bola untuk meningkatkan performa tim.',
      F: 'Peserta didik mengevaluasi secara kritis penerapan taktik transisi menyerang-bertahan dalam sepak bola secara sportif dan mandiri.'
    },
    tpList: [
      'Menganalisis konsep perkenaan kaki bagian dalam dan punggung kaki saat passing dan shooting.',
      'Mempraktikkan variasi passing pendek, kontrol bola, dan dribbling melewati rintangan dengan koordinasi baik.',
      'Menerapkan prinsip kerja sama tim dan komunikasi aktif dalam permainan kecil (small-sided game 5v5).'
    ],
    dimensiRekomendasi: ['Kesehatan', 'Kolaborasi', 'Penalaran Kritis', 'Keimanan dan Ketakwaan terhadap Tuhan YME'],
    desainPembelajaran: {
      praktikPedagogis: 'Pembelajaran Mendalam berbasis Teaching Games for Understanding (TGfU) dan peer-coaching berpasangan.',
      kemitraan: 'Kolaborasi antarpeserta didik dalam kelompok heterogen dan pengamatan antar-tim.',
      lingkungan: 'Lapangan rumput/futsal sekolah dengan area cone aman, atmosfer kompetitif sehat dan menggembirakan.',
      pemanfaatanDigital: 'Video analisis gerak passing kaki bagian dalam & diagram taktik 2D di layar.'
    },
    pertemuanTemplates: [
      {
        topik: 'Eksplorasi Gerak Dasar Passing & Kontrol Bola',
        memahami: 'Guru membuka dengan pemanasan dinamis permainan kejar bola. Siswa mengamati demonstrasi sudut kaki tumpu dan perkenaan kaki bagian dalam, lalu berdiskusi mengapa bola sering melenceng.',
        mengaplikasi: 'Latihan berpasangan jarak 5–8 meter (statis ke dinamis), dilanjutkan permainan rondo 4v2 untuk melatih umpan akurat di bawah tekanan ringan.',
        merefleksi: 'Siswa menilai akurasi kontrol diri dan memberi umpan balik santun kepada pasangan tentang posisi kaki tumpu.'
      },
      {
        topik: 'Dribbling Lincah & Transisi Serangan',
        memahami: 'Siswa mengidentifikasi perbedaan sentuhan kaki saat menggiring cepat di ruang terbuka versus menjaga bola dari lawan.',
        mengaplikasi: 'Circuit dribbling zig-zag melewati cone berkecepatan bertahap, diakhiri game 5v5 dengan aturan minimal 3 kali passing sebelum menembak.',
        merefleksi: 'Diskusi kelompok kecil mengenai kendala kontrol tempo lari saat menggiring dan solusi komunikasi tim.'
      },
      {
        topik: 'Integrasi Taktik Menyerang, Bertahan & Evaluasi Autentik',
        memahami: 'Siswa menyusun rencana formasi sederhana (2-2 atau 1-2-1) dan peran transisi saat kehilangan bola.',
        mengaplikasi: 'Turnamen mini antar-kelompok (2x7 menit) dengan penilaian keterampilan autentik dan sportivitas fair play.',
        merefleksi: 'Siswa mengisi jurnal refleksi pribadi tentang kontribusi kolaborasi dan kebugaran yang dirasakan.'
      }
    ],
    rubrikDefault: [
      {
        aspek: 'Teknik Passing & Kontrol Bola',
        kriteria4: 'Arah umpan akurat, kaki tumpu seimbang, kontrol bola rapat dalam 1 sentuhan.',
        kriteria3: 'Umpan cukup akurat, sesekali bola memantul saat kontrol namun cepat dikuasai.',
        kriteria2: 'Arah umpan masih sering melebar, kontrol bola membutuhkan 2-3 sentuhan.',
        kriteria1: 'Belum mampu mengarahkan bola dan sering kehilangan kendali saat menerima bola.'
      },
      {
        aspek: 'Kolaborasi & Sportivitas Tim',
        kriteria4: 'Aktif berkomunikasi positif, berbagi peluang umpan, dan menghargai keputusan wasit/teman.',
        kriteria3: 'Mau bekerja sama dalam tim dan menaati aturan permainan.',
        kriteria2: 'Cenderung bermain individual namun masih mau mengikuti arahan guru.',
        kriteria1: 'Kurang kooperatif atau emosional saat bermain bersama tim.'
      },
      {
        aspek: 'Pengetahuan Taktik & Refleksi',
        kriteria4: 'Mampu menjelaskan analisis kesalahan gerak dan solusi taktik secara runtut.',
        kriteria3: 'Mampu menyebutkan prinsip dasar teknik dan alasan pemilihan ruang.',
        kriteria2: 'Pemahaman konsep masih terbatas pada hafalan gerakan.',
        kriteria1: 'Belum mampu menjelaskan hubungan teknik dengan situasi permainan.'
      }
    ],
    lkpdTemplate: {
      tujuan: 'Peserta didik mampu mempraktikkan passing kaki bagian dalam, kontrol bola, serta menganalisis akurasi umpan bersama pasangan.',
      petunjuk: [
        'Lakukan pemanasan dinamis selama 8 menit sebelum praktik inti.',
        'Bekerjalah secara berpasangan (Pengamat & Pelaku) secara bergantian.',
        'Catat hasil pengamatan secara jujur dan diskusikan perbaikannya.'
      ],
      alatBahan: ['Bola sepak ukuran standar/modifikasi', 'Cone/penanda jarak 5m & 8m', 'Peluit & alat tulis'],
      aktivitas: [
        {
          nomor: 1,
          judul: 'Observasi Teknik Passing Kaki Bagian Dalam',
          instruksi: 'Lakukan 10 kali passing jarak 6 meter. Amati posisi kaki tumpu sejajar bola dan pergelangan kaki terkunci.',
          kolomCatatan: 'Jumlah umpan tepat sasaran: ____ / 10 | Kendala utama: ____________________'
        },
        {
          nomor: 2,
          judul: 'Tantangan Dribbling & Kontrol Ruang',
          instruksi: 'Giring bola melewati 5 cone zig-zag lalu hentikan bola tepat di zona target menggunakan telapak/kaki dalam.',
          kolomCatatan: 'Waktu tempuh terbaik: ____ detik | Kaki dominan yang digunakan: ____________'
        },
        {
          nomor: 3,
          judul: 'Analisis Permainan Kecil (5v5)',
          instruksi: 'Amati bagaimana timmu membuka ruang kosong saat teman menguasai bola.',
          kolomCatatan: 'Strategi pembukaan ruang yang berhasil: ________________________________'
        }
      ],
      pertanyaanRefleksi: [
        'Mengapa posisi kaki tumpu di samping bola sangat menentukan arah umpan?',
        'Bagaimana cara timmu berkomunikasi agar tidak terjadi perebutan bola sesama rekan?'
      ]
    },
    bankSoal: [
      {
        type: 'PG',
        pertanyaan: 'Bagian kaki yang paling efektif digunakan untuk melakukan operan jarak pendek (short passing) dengan akurasi tinggi adalah...',
        opsi: ['Ujung jari kaki', 'Kaki bagian dalam', 'Tumit kaki', 'Punggung kaki luar'],
        kunciJawaban: 'Kaki bagian dalam',
        skor: 10
      },
      {
        type: 'PG',
        pertanyaan: 'Saat melakukan kontrol bola datar, pergelangan kaki sebaiknya...',
        opsi: ['Ditegangkan sekeras mungkin', 'Dilemaskan sedikit mengikuti arah datang bola', 'Diangkat setinggi lutut', 'Dikunci menghadap ke bawah'],
        kunciJawaban: 'Dilemaskan sedikit mengikuti arah datang bola',
        skor: 10
      },
      {
        type: 'PG',
        pertanyaan: 'Dalam permainan invasi sepak bola, tujuan utama bergerak tanpa bola saat tim menguasai bola adalah...',
        opsi: ['Menunggu bola di garis gawang', 'Membuka ruang dan memberi opsi umpan', 'Menghindari kelelahan', 'Mengganggu wasit'],
        kunciJawaban: 'Membuka ruang dan memberi opsi umpan',
        skor: 10
      },
      {
        type: 'Esai',
        pertanyaan: 'Jelaskan 3 kesalahan yang sering terjadi saat melakukan passing kaki bagian dalam dan cara memperbaikinya!',
        opsi: [],
        kunciJawaban: '1) Kaki tumpu terlalu jauh/belakang -> sejajarkan di samping bola; 2) Pergelangan kaki lemas -> kunci ankle; 3) Tidak ada gerak lanjutan (follow through) -> ayunkan kaki ke arah target.',
        skor: 20
      }
    ]
  },
  {
    id: 'pjok-bola-voli',
    mapel: 'PJOK',
    judul: 'Permainan Net: Bola Voli (Passing Bawah, Passing Atas & Servis)',
    kategori: 'Permainan Net',
    sportKey: 'voli',
    jpDefault: 6,
    cpByFase: {
      A: 'Peserta didik mempraktikkan gerak dasar melambungkan dan memantulkan bola ringan dengan kedua lengan secara gembira.',
      B: 'Peserta didik mempraktikkan variasi gerak dasar manipulatif memukul dan memantulkan bola melewati net rendah.',
      C: 'Peserta didik memodifikasi keterampilan passing bawah dan servis bawah dalam permainan bola voli mini.',
      D: 'Peserta didik menganalisis dan mempraktikkan keterampilan gerak spesifik passing bawah, passing atas, dan servis dalam permainan net bola voli.',
      E: 'Peserta didik merancang pola penyerangan dan pertahanan sederhana menggunakan kombinasi passing, set-up, dan spike.',
      F: 'Peserta didik mengevaluasi efektivitas komunikasi dan penempatan posisi dalam sistem permainan bola voli.'
    },
    tpList: [
      'Menjelaskan posisi lutut, ayunan lengan rapat, dan sudut perkenaan bola pada passing bawah.',
      'Mempraktikkan passing bawah dan passing atas secara berkesinambungan minimal 10 kali pantulan.',
      'Menerapkan servis bawah melewati net ke area sasaran dengan sikap sportif.'
    ],
    dimensiRekomendasi: ['Kolaborasi', 'Kesehatan', 'Komunikasi', 'Kemandirian'],
    desainPembelajaran: {
      praktikPedagogis: 'Pembelajaran Berdiferensiasi dengan bola ringan/standar sesuai kesiapan gerak siswa.',
      kemitraan: 'Latihan berpasangan dan kelompok 4v4 dengan peran pengumpan serta pengamat.',
      lingkungan: 'Lapangan voli dengan modifikasi tinggi net bertahap agar semua siswa mengalami keberhasilan.',
      pemanfaatanDigital: 'Kartu QR/diagram sudut pantulan lengan passing bawah dan rotasi posisi 6 pemain.'
    },
    pertemuanTemplates: [
      {
        topik: 'Biomekanika & Praktik Passing Bawah',
        memahami: 'Siswa mengeksplorasi pengaruh sudut kemiringan lengan (45°) dan tekukan lutut terhadap ketinggian pantulan bola.',
        mengaplikasi: 'Latihan lempar-tangkap-pantul berpasangan, dilanjutkan tantangan rally passing bawah kelompok lingkaran.',
        merefleksi: 'Siswa mencatat apakah perkenaan bola sudah tepat di bagian lengan bawah di atas pergelangan tangan.'
      },
      {
        topik: 'Passing Atas & Servis Bawah Terarah',
        memahami: 'Siswa membedakan fungsi passing atas untuk mengumpan akurat dan servis bawah sebagai pembuka permainan.',
        mengaplikasi: 'Drill passing atas ke dinding/pasangan dan latihan servis ke zona target berangka 1-6.',
        merefleksi: 'Evaluasi berpasangan tentang kekuatan ayunan bahu saat servis agar bola tidak menyangkut net.'
      },
      {
        topik: 'Permainan Modifikasi 4v4 & Penilaian Praktik',
        memahami: 'Menyusun strategi 3 sentuhan (Terima - Umpan - Kembalikan) agar permainan mengalir.',
        mengaplikasi: 'Mini game voli 4v4 sistem reli poin 15 angka dengan rotasi wajib.',
        merefleksi: 'Refleksi tim mengenai pentingnya memanggil bola ("saya!") sebelum melakukan passing.'
      }
    ],
    rubrikDefault: [
      {
        aspek: 'Sikap & Ayunan Passing Bawah',
        kriteria4: 'Kuda-kuda rendah stabil, kedua lengan lurus rapat, bola terarah ke pengumpan.',
        kriteria3: 'Posisi lengan baik dan bola berhasil dipantulkan ke atas meski arah kadang bergeser.',
        kriteria2: 'Siku masih sering menekuk saat perkenaan bola sehingga arah pantulan liar.',
        kriteria1: 'Belum mampu mengoordinasikan tekukan lutut dan ayunan lengan.'
      },
      {
        aspek: 'Servis Bawah Melewati Net',
        kriteria4: 'Servis konsisten melewati net dan masuk ke area lapangan lawan.',
        kriteria3: 'Sebagian besar servis melewati net dengan ayunan tangan mantap.',
        kriteria2: 'Bola sering menyangkut net atau keluar garis samping.',
        kriteria1: 'Belum mampu memukul bola melewati net.'
      },
      {
        aspek: 'Kerja Sama & Komunikasi',
        kriteria4: 'Aktif berkomunikasi memanggil bola dan menyemangati rekan setim.',
        kriteria3: 'Mau bekerja sama menjaga area permainan masing-masing.',
        kriteria2: 'Masih sering bertabrakan atau ragu mengambil bola.',
        kriteria1: 'Pasif menunggu bola tanpa berkoordinasi dengan teman.'
      }
    ],
    lkpdTemplate: {
      tujuan: 'Peserta didik dapat menganalisis perkenaan lengan pada passing bawah serta mengukur konsistensi passing berpasangan.',
      petunjuk: [
        'Pastikan area sekitar bebas dari benda berbahaya sebelum memukul bola.',
        'Lakukan pengamatan bergantian bersama rekan kelompok.',
        'Gunakan teknik perkenaan lengan bawah (bukan kepalan tangan).'
      ],
      alatBahan: ['Bola voli / bola karet ringan', 'Net voli / tali pembatas', 'Stopwatch & lembar kerja'],
      aktivitas: [
        {
          nomor: 1,
          judul: 'Uji Konsistensi Passing Bawah Mandiri',
          instruksi: 'Pantulkan bola ke atas secara vertikal menggunakan passing bawah selama 30 detik tanpa jatuh.',
          kolomCatatan: 'Jumlah pantulan berhasil: ____ kali | Posisi siku (Lurus/Menekuk): _________'
        },
        {
          nomor: 2,
          judul: 'Passing Berpasangan Melewati Garis/Net',
          instruksi: 'Lakukan 12 kali passing bawah bolak-balik dengan jarak 4 meter bersama pasangan.',
          kolomCatatan: 'Jumlah pantulan sukses beruntun: ____ kali | Catatan perbaikan: __________'
        },
        {
          nomor: 3,
          judul: 'Akurasi Servis Bawah ke Zona Target',
          instruksi: 'Lakukan 5 kali percobaan servis bawah ke petak lapangan lawan.',
          kolomCatatan: 'Masuk area sasaran: ____ / 5 percobaan.'
        }
      ],
      pertanyaanRefleksi: [
        'Apa akibatnya jika kedua siku menekuk pada saat melakukan passing bawah?',
        'Bagaimana posisi kaki yang baik sebelum memukul bola pada servis bawah?'
      ]
    },
    bankSoal: [
      {
        type: 'PG',
        pertanyaan: 'Perkenaan bola yang benar saat melakukan teknik passing bawah bola voli adalah pada bagian...',
        opsi: ['Kepalan tangan', 'Lengan bagian bawah antara pergelangan tangan dan siku', 'Ujung jari-jari tangan', 'Telapak tangan terbuka'],
        kunciJawaban: 'Lengan bagian bawah antara pergelangan tangan dan siku',
        skor: 10
      },
      {
        type: 'PG',
        pertanyaan: 'Jumlah maksimal sentuhan bola oleh satu tim sebelum menyeberangkan bola ke area lawan adalah...',
        opsi: ['2 kali', '3 kali', '4 kali', '5 kali'],
        kunciJawaban: '3 kali',
        skor: 10
      },
      {
        type: 'Esai',
        pertanyaan: 'Jelaskan langkah-langkah melakukan gerakan passing atas yang benar mulai dari sikap awal hingga gerak lanjutan!',
        opsi: [],
        kunciJawaban: 'Sikap awal kaki dibuka selebar bahu lutut ditekuk, kedua tangan di atas dahi membentuk mangkuk dengan jari terbuka. Dorong bola ke atas depan dengan meluruskan siku dan lutut secara bersamaan.',
        skor: 20
      }
    ]
  },
  {
    id: 'pjok-bola-basket',
    mapel: 'PJOK',
    judul: 'Permainan Invasi: Bola Basket (Dribbling, Chest Pass & Lay-Up)',
    kategori: 'Permainan Bola Besar',
    sportKey: 'basket',
    jpDefault: 6,
    cpByFase: {
      A: 'Peserta didik mempraktikkan memantulkan bola dengan satu atau dua tangan di tempat secara gembira.',
      B: 'Peserta didik mempraktikkan variasi memantulkan dan melempar-tangkap bola sambil berjalan.',
      C: 'Peserta didik mempraktikkan kombinasi dribbling dan operan dada (chest pass) dalam permainan sederhana.',
      D: 'Peserta didik mempraktikkan keterampilan spesifik dribbling, chest pass, bounce pass, dan shooting/lay-up dalam permainan bola basket.',
      E: 'Peserta didik mengintegrasikan teknik individu dan pola pertahanan man-to-man/zona dalam permainan 3x3 atau 5x5.',
      F: 'Peserta didik mengevaluasi efektivitas transisi fast break dan pengambilan keputusan tembakan.'
    },
    tpList: [
      'Mempraktikkan dribbling rendah dan tinggi menggunakan ujung jari tanpa melihat bola.',
      'Melakukan chest pass dan bounce pass tepat ke sasaran dada rekan dengan langkah follow-through.',
      'Menerapkan prinsip kerja sama dalam permainan bola basket 3x3.'
    ],
    dimensiRekomendasi: ['Kolaborasi', 'Penalaran Kritis', 'Kesehatan', 'Kreativitas'],
    desainPembelajaran: {
      praktikPedagogis: 'Station training & permainan modifikasi 3x3 setengah lapangan.',
      kemitraan: 'Rotasi peran pemain, pencatat skor, dan pengamat teknik antar siswa.',
      lingkungan: 'Lapangan basket sekolah yang bersih, ring standar/modifikasi keranjang.',
      pemanfaatanDigital: 'Video slow-motion teknik BEEF (Balance, Eyes, Elbow, Follow-through) saat shooting.'
    },
    pertemuanTemplates: [
      {
        topik: 'Ball Handling, Dribbling & Protecting the Ball',
        memahami: 'Memahami perbedaan memantulkan bola dengan telapak tangan vs dorongan ujung jari.',
        mengaplikasi: 'Latihan dribble di tempat (tangan kanan/kiri), dribble berjalan, dan permainan "Curi Bola" di area key.',
        merefleksi: 'Menilai kemampuan menjaga pandangan tetap ke depan saat mendribble.'
      },
      {
        topik: 'Chest Pass, Bounce Pass & Pivot',
        memahami: 'Menganalisis kapan menggunakan chest pass vs bounce pass saat dihadang defender.',
        mengaplikasi: 'Latihan operan tiga jalur (3-man weave) dan latihan pivot setelah menangkap bola.',
        merefleksi: 'Diskusi singkat mengenai kesalahan umum travelling saat menerima umpan.'
      },
      {
        topik: 'Shooting BEEF, Lay-Up & Turnamen 3x3',
        memahami: 'Memahami prinsip keseimbangan dan sudut tembakan 45–50 derajat menuju ring.',
        mengaplikasi: 'Latihan tembakan dekat ring dan kompetisi mini 3x3 setengah lapangan.',
        merefleksi: 'Refleksi tim tentang sportivitas dan efektivitas komunikasi pertahanan.'
      }
    ],
    rubrikDefault: [
      {
        aspek: 'Kontrol Dribbling',
        kriteria4: 'Pantulan stabil setinggi pinggang dengan ujung jari, pandangan selalu ke depan.',
        kriteria3: 'Dribbling terkontrol dengan sesekali melihat ke arah bola.',
        kriteria2: 'Bola sering memantul terlalu tinggi atau lepas saat berpindah arah.',
        kriteria1: 'Memukul bola dengan telapak tangan dan sering kehilangan bola.'
      },
      {
        aspek: 'Akurasi Passing & Shooting',
        kriteria4: 'Operan tepat sasaran dada dan teknik shooting seimbang (BEEF).',
        kriteria3: 'Operan cukup terarah dengan kekuatan yang sesuai jarak.',
        kriteria2: 'Arah operan kurang stabil dan gerakan kaki belum sinkron.',
        kriteria1: 'Belum mampu melakukan operan atau tembakan secara terkoordinasi.'
      }
    ],
    lkpdTemplate: {
      tujuan: 'Peserta didik dapat mempraktikkan dribbling, chest pass, dan mengevaluasi teknik shooting BEEF.',
      petunjuk: [
        'Gunakan sepatu olahraga yang tidak licin di lapangan basket.',
        'Lakukan peregangan jari dan pergelangan tangan sebelum latihan.',
        'Catat skor latihan bersama teman kelompok.'
      ],
      alatBahan: ['Bola basket', 'Ring basket / keranjang target', 'Cone penanda'],
      aktivitas: [
        {
          nomor: 1,
          judul: 'Dribble Kontrol Tangan Kanan & Kiri',
          instruksi: 'Lakukan 20 pantulan tangan kanan dan 20 pantulan tangan kiri sambil melihat ke depan.',
          kolomCatatan: 'Berhasil tanpa melihat bola? (Ya/Sebagian/Belum): ______________________'
        },
        {
          nomor: 2,
          judul: 'Akurasi Chest Pass & Bounce Pass',
          instruksi: 'Lakukan 10 kali chest pass dan 10 kali bounce pass berjarak 4 meter ke target dada teman.',
          kolomCatatan: 'Akurasi Chest Pass: ____/10 | Akurasi Bounce Pass: ____/10'
        },
        {
          nomor: 3,
          judul: 'Tembakan Free Throw / Jarak Dekat (BEEF)',
          instruksi: 'Lakukan 5 kali percobaan tembakan dengan menekuk lutut dan melakukan lecutan pergelangan tangan.',
          kolomCatatan: 'Bola masuk ring / mengenai papan target: ____ / 5'
        }
      ],
      pertanyaanRefleksi: [
        'Mengapa kita tidak boleh memukul bola dengan telapak tangan saat mendribble?',
        'Kapan waktu terbaik menggunakan bounce pass dibanding chest pass?'
      ]
    },
    bankSoal: [
      {
        type: 'PG',
        pertanyaan: 'Operan bola basket yang dilakukan dengan memantulkan bola ke lantai terlebih dahulu sebelum diterima rekan disebut...',
        opsi: ['Chest pass', 'Overhead pass', 'Bounce pass', 'Baseball pass'],
        kunciJawaban: 'Bounce pass',
        skor: 10
      },
      {
        type: 'PG',
        pertanyaan: 'Gerakan memutar badan dengan bertumpu pada satu kaki sebagai poros saat memegang bola basket disebut...',
        opsi: ['Rebound', 'Pivot', 'Lay-up', 'Screening'],
        kunciJawaban: 'Pivot',
        skor: 10
      },
      {
        type: 'Esai',
        pertanyaan: 'Jelaskan kepanjangan dan makna konsep BEEF dalam teknik shooting bola basket!',
        opsi: [],
        kunciJawaban: 'Balance (keseimbangan kaki), Eyes (mata fokus ke target ring), Elbow (siku lurus mengarah ke ring), Follow-through (gerak lanjutan lecutan pergelangan tangan).',
        skor: 20
      }
    ]
  },
  {
    id: 'pjok-bulu-tangkis',
    mapel: 'PJOK',
    judul: 'Permainan Net: Bulu Tangkis (Grip, Footwork, Servis & Pukulan Lob)',
    kategori: 'Permainan Net',
    sportKey: 'bulutangkis',
    jpDefault: 6,
    cpByFase: {
      A: 'Peserta didik mempraktikkan koordinasi mata-tangan memukul balon atau shuttlecock ringan secara gembira.',
      B: 'Peserta didik mempraktikkan cara memegang raket dan memukul shuttlecock melambung.',
      C: 'Peserta didik mempraktikkan servis pendek/panjang dan pukulan forehand dalam permainan sederhana.',
      D: 'Peserta didik menganalisis dan mempraktikkan pegangan forehand/backhand, footwork dasar, servis, dan pukulan lob/smash.',
      E: 'Peserta didik menerapkan strategi penempatan shuttlecock (deception & variasi panjang-pendek) dalam permainan tunggal/ganda.',
      F: 'Peserta didik mengevaluasi pola serangan serta efisiensi pergerakan kaki dalam pertandingan bulu tangkis.'
    },
    tpList: [
      'Membedakan pegangan raket forehand (shakehand) dan backhand (thumb grip) dengan tepat.',
      'Mempraktikkan gerak langkah kaki (footwork) dari titik tengah lapangan ke empat sudut.',
      'Melakukan servis pendek backhand dan pukulan lob forehand secara konsisten.'
    ],
    dimensiRekomendasi: ['Kemandirian', 'Penalaran Kritis', 'Kesehatan', 'Kolaborasi'],
    desainPembelajaran: {
      praktikPedagogis: 'Explicit instruction untuk grip diikuti shadow footwork dan reli berpasangan.',
      kemitraan: 'Feeder-hitter berpasangan agar frekuensi pukulan tinggi untuk seluruh siswa.',
      lingkungan: 'GOR/lapangan bulu tangkis dengan pembagian sub-lapangan melintang jika jumlah raket terbatas.',
      pemanfaatanDigital: 'Video animasi pola footwork 6 titik dan posisi pegangan jempol backhand.'
    },
    pertemuanTemplates: [
      {
        topik: 'Teknik Pegangan Raket & Shadow Footwork',
        memahami: 'Siswa mengamati bentuk V pada pangkal ibu jari dan telunjuk saat memegang raket forehand.',
        mengaplikasi: 'Latihan menimang shuttlecock sambil berjalan dan latihan langkah kaki ke sudut depan-belakang.',
        merefleksi: 'Siswa mengevaluasi keluwesan pergelangan tangan saat transisi forehand ke backhand.'
      },
      {
        topik: 'Servis Pendek, Servis Panjang & Pukulan Lob',
        memahami: 'Menganalisis aturan ketinggian servis dan titik temu shuttlecock di depan badan.',
        mengaplikasi: 'Latihan servis ke kotak sasaran dan reli pukulan lob tinggi ke garis belakang.',
        merefleksi: 'Menilai konsistensi jatuhnya shuttlecock di area belakang lapangan.'
      },
      {
        topik: 'Permainan Setengah Lapangan & Penilaian',
        memahami: 'Memahami strategi mengarahkan shuttlecock ke area kosong menjauhi lawan.',
        mengaplikasi: 'Pertandingan sistem setengah lapangan (half-court singles) 11 poin.',
        merefleksi: 'Refleksi efisiensi stamina dan ketepatan kembali ke titik tengah (base position).'
      }
    ],
    rubrikDefault: [
      {
        aspek: 'Pegangan Raket & Ayunan Pukulan',
        kriteria4: 'Pegangan forehand/backhand tepat, lecutan pergelangan tangan optimal dan konsisten.',
        kriteria3: 'Pegangan sudah benar namun transisi forehand-backhand terkadang masih lambat.',
        kriteria2: 'Pegangan masih cenderung seperti memukul kasur (frying pan grip).',
        kriteria1: 'Belum mampu memegang raket dan memukul shuttlecock tepat sasaran.'
      },
      {
        aspek: 'Footwork & Base Position',
        kriteria4: 'Langkah kaki ringan, cepat menjangkau sudut, dan selalu kembali ke titik tengah.',
        kriteria3: 'Mampu melangkah ke arah kok dengan keseimbangan cukup baik.',
        kriteria2: 'Langkah masih kaku sehingga sering terlambat menjangkau shuttlecock.',
        kriteria1: 'Diam di satu posisi tanpa bergerak mengikuti arah kok.'
      }
    ],
    lkpdTemplate: {
      tujuan: 'Peserta didik dapat membedakan pegangan forehand & backhand serta melakukan servis terarah.',
      petunjuk: [
        'Cek keamanan tali/grip raket dan jarak aman ayunan antar siswa.',
        'Lakukan shadow footwork sebelum menggunakan shuttlecock.',
        'Isi tabel capaian secara jujur.'
      ],
      alatBahan: ['Raket bulu tangkis', 'Shuttlecock', 'Net/tali pembatas lapangan'],
      aktivitas: [
        {
          nomor: 1,
          judul: 'Tantangan Menimang Shuttlecock',
          instruksi: 'Timang shuttlecock bergantian sisi forehand dan backhand selama 30 detik.',
          kolomCatatan: 'Jumlah timangan tanpa jatuh: ____ kali'
        },
        {
          nomor: 2,
          judul: 'Akurasi Servis Pendek Backhand',
          instruksi: 'Lakukan 8 kali servis pendek melewati net dan jatuh tipis di belakang garis servis depan.',
          kolomCatatan: 'Berhasil masuk zona target: ____ / 8'
        },
        {
          nomor: 3,
          judul: 'Reli Pukulan Lob Berpasangan',
          instruksi: 'Hitung jumlah pukulan lambung (lob) beruntun bersama pasangan.',
          kolomCatatan: 'Rekor reli beruntun: ____ kali pukulan'
        }
      ],
      pertanyaanRefleksi: [
        'Mengapa setelah memukul shuttlecock pemain harus segera kembali ke titik tengah lapangan?',
        'Apa perbedaan posisi ibu jari pada pegangan forehand dan backhand?'
      ]
    },
    bankSoal: [
      {
        type: 'PG',
        pertanyaan: 'Pegangan raket bulu tangkis yang mirip seperti posisi berjabat tangan disebut...',
        opsi: ['Backhand grip', 'Forehand grip', 'American grip', 'Combination grip'],
        kunciJawaban: 'Forehand grip',
        skor: 10
      },
      {
        type: 'PG',
        pertanyaan: 'Pukulan yang bertujuan menerbangkan shuttlecock tinggi jauh ke garis belakang lapangan lawan disebut...',
        opsi: ['Dropshot', 'Netting', 'Lob / Clear', 'Drive'],
        kunciJawaban: 'Lob / Clear',
        skor: 10
      },
      {
        type: 'Esai',
        pertanyaan: 'Mengapa gerakan kaki (footwork) dan kembali ke titik tengah sangat penting dalam permainan bulu tangkis?',
        opsi: [],
        kunciJawaban: 'Agar pemain siap menjangkau seluruh sudut lapangan secara seimbang, menghemat tenaga, dan merespons pukulan lawan lebih cepat.',
        skor: 20
      }
    ]
  },
  {
    id: 'pjok-atletik',
    mapel: 'PJOK',
    judul: 'Atletik: Lari Jarak Pendek (Sprint), Start Jongkok & Lompat Jauh',
    kategori: 'Atletik',
    sportKey: 'atletik',
    jpDefault: 6,
    cpByFase: {
      A: 'Peserta didik mempraktikkan jalan, lari, dan lompat secara aman dalam permainan tradisional.',
      B: 'Peserta didik mempraktikkan variasi gerak dasar lari cepat dan melompat melewati rintangan rendah.',
      C: 'Peserta didik mempraktikkan start berdiri/jongkok dan tolakan satu kaki dalam lompat jauh sederhana.',
      D: 'Peserta didik menganalisis dan mempraktikkan fase start jongkok, akselerasi sprint, serta awalan-tolakan-melayang-mendarat pada lompat jauh.',
      E: 'Peserta didik merancang latihan peningkatan kecepatan reaksi start dan ketepatan langkah awalan lompat jauh.',
      F: 'Peserta didik mengevaluasi teknik biomekanika kecepatan lari dan sudut tolakan maksimal pada nomor atletik.'
    },
    tpList: [
      'Mempraktikkan posisi aba-aba "Bersedia, Siap, Ya!" pada start jongkok (pendek/menengah).',
      'Menerapkan ayunan lengan 90 derajat dan dorongan kaki saat lari jarak pendek 50–60 meter.',
      'Mempraktikkan kombinasi awalan, tolakan satu kaki terkuat, dan pendaratan dua kaki pada lompat jauh.'
    ],
    dimensiRekomendasi: ['Kemandirian', 'Kesehatan', 'Penalaran Kritis'],
    desainPembelajaran: {
      praktikPedagogis: 'Latihan bertahap (progressive drills) berbasis pengukuran waktu & jarak pribadi.',
      kemitraan: 'Siswa bertugas bergantian sebagai starter, pencatat waktu, dan pengukur jarak aman.',
      lingkungan: 'Lintasan lari/lapangan datar bebas kerikil dan bak pasir lompat jauh yang gembur.',
      pemanfaatanDigital: 'Stopwatch digital & analisis sudut tolakan 45° menggunakan rekaman singkat.'
    },
    pertemuanTemplates: [
      {
        topik: 'Start Jongkok & Mekanika Lari Sprint',
        memahami: 'Siswa memahami perbedaan posisi panggul pada aba-aba Bersedia dan Siap.',
        mengaplikasi: 'Latihan reaksi start berpasangan dan sprint jarak 30m–50m dengan fokus kecondongan badan.',
        merefleksi: 'Siswa memeriksa apakah langkah kaki saat melewati garis finis tetap dijaga hingga 5 meter di belakang garis.'
      },
      {
        topik: 'Lompat Jauh: Awalan, Tolakan & Pendaratan',
        memahami: 'Menentukan kaki tumpu terkuat dan mengukur jumlah langkah awalan yang konsisten.',
        mengaplikasi: 'Latihan tolakan melewati rintangan kardus/cone rendah serta pendaratan dua kaki mengeper.',
        merefleksi: 'Mengidentifikasi kesalahan umum seperti menumpu melewati papan tolakan atau jatuh ke belakang saat mendarat.'
      }
    ],
    rubrikDefault: [
      {
        aspek: 'Start Jongkok & Sprint',
        kriteria4: 'Reaksi aba-aba cepat, panggul terangkat optimal saat "Siap", ayunan tangan selaras.',
        kriteria3: 'Posisi start benar dan lari cukup cepat dalam lintasan lurus.',
        kriteria2: 'Masih ragu saat aba-aba atau badan terlalu cepat tegak setelah start.',
        kriteria1: 'Belum memahami urutan posisi start jongkok.'
      },
      {
        aspek: 'Teknik Lompat Jauh',
        kriteria4: 'Awalan stabil, menumpu tepat 1 kaki terkuat, mendarat dua kaki condong ke depan.',
        kriteria3: 'Tolakan satu kaki baik dan pendaratan aman.',
        kriteria2: 'Masih menumpu dengan dua kaki atau jatuh ke belakang saat mendarat.',
        kriteria1: 'Belum mampu menggabungkan lari awalan dan tolakan.'
      }
    ],
    lkpdTemplate: {
      tujuan: 'Peserta didik dapat mempraktikkan start jongkok, sprint 50m, dan rangkaian lompat jauh secara aman.',
      petunjuk: [
        'Pastikan bak pasir telah digemburkan dan bebas benda keras.',
        'Lakukan peregangan dinamis otot paha (hamstring & quadriceps) dan engkel.',
        'Catat waktu dan jarak lompatan untuk melihat kemajuan pribadi.'
      ],
      alatBahan: ['Stopwatch', 'Meteran gulung', 'Cone penanda lintasan', 'Bendera start'],
      aktivitas: [
        {
          nomor: 1,
          judul: 'Uji Reaksi Start Jongkok & Sprint 50m',
          instruksi: 'Lakukan start dengan aba-aba teman dan lari secepat mungkin sepanjang 50 meter.',
          kolomCatatan: 'Percobaan 1: ____ detik | Percobaan 2: ____ detik'
        },
        {
          nomor: 2,
          judul: 'Penentuan Kaki Tumpu & Lompat Jauh',
          instruksi: 'Lakukan awalan 9–11 langkah, tolak dengan satu kaki terkuat, dan mendarat dua kaki ke depan.',
          kolomCatatan: 'Kaki tumpu terkuat: (Kanan/Kiri) | Jarak terjauh: ____ meter'
        }
      ],
      pertanyaanRefleksi: [
        'Mengapa saat mendarat di bak pasir badan harus didorong ke depan, bukan jatuh ke belakang?',
        'Bagaimana peran ayunan lengan terhadap kecepatan lari sprint?'
      ]
    },
    bankSoal: [
      {
        type: 'PG',
        pertanyaan: 'Pada saat wasit/starter mengucapkan aba-aba "Siap!" dalam start jongkok, posisi panggul pelari harus...',
        opsi: ['Menempel di tanah', 'Diangkat sedikit lebih tinggi dari bahu', 'Diturunkan sejajar tumit', 'Dimundurkan ke belakang'],
        kunciJawaban: 'Diangkat sedikit lebih tinggi dari bahu',
        skor: 10
      },
      {
        type: 'PG',
        pertanyaan: 'Dalam lompat jauh, tolakan pada papan tumpu harus dilakukan menggunakan...',
        opsi: ['Dua kaki bersamaan', 'Satu kaki yang paling kuat', 'Tumit saja', 'Ujung jari kedua kaki'],
        kunciJawaban: 'Satu kaki yang paling kuat',
        skor: 10
      },
      {
        type: 'Esai',
        pertanyaan: 'Sebutkan 4 tahapan berurutan dalam melakukan lompat jauh!',
        opsi: [],
        kunciJawaban: '1) Awalan (Approach run), 2) Tolakan (Take-off), 3) Melayang di udara (Flight), 4) Mendarat (Landing).',
        skor: 20
      }
    ]
  },
  {
    id: 'pjok-pencak-silat',
    mapel: 'PJOK',
    judul: 'Bela Diri Tradisional: Pencak Silat (Kuda-Kuda, Pukulan, Tendangan & Tangkisan)',
    kategori: 'Bela Diri',
    sportKey: 'silat',
    jpDefault: 6,
    cpByFase: {
      A: 'Peserta didik menirukan gerak sikap hormat dan keseimbangan kuda-kuda dasar secara tertib.',
      B: 'Peserta didik mempraktikkan variasi sikap pasang dan langkah dasar bela diri tradisional.',
      C: 'Peserta didik mempraktikkan kombinasi kuda-kuda, pukulan lurus, dan tangkisan dasar.',
      D: 'Peserta didik menganalisis dan mempraktikkan kuda-kuda, pola langkah, pukulan, tendangan, serta tangkisan/elakan dalam pencak silat.',
      E: 'Peserta didik merangkai jurus kombinasi serangan dan belaan pencak silat secara berpasangan dengan disiplin tinggi.',
      F: 'Peserta didik mengevaluasi keserasian gerak seni tunggal/ganda dan nilai luhur budi pekerti pencak silat.'
    },
    tpList: [
      'Menunjukkan sikap disiplin, hormat, dan pengendalian diri dalam seni bela diri pencak silat.',
      'Mempraktikkan kuda-kuda depan, tengah, dan samping dengan keseimbangan kokoh.',
      'Merangkai kombinasi pukulan lurus, tendangan sabit/lurus, dan tangkisan luar-dalam.'
    ],
    dimensiRekomendasi: ['Keimanan dan Ketakwaan terhadap Tuhan YME', 'Kewargaan', 'Kemandirian', 'Kesehatan'],
    desainPembelajaran: {
      praktikPedagogis: 'Latihan berbaris terstruktur, cermin gerak, dan rangkaian jurus 8 hitungan.',
      kemitraan: 'Latihan berpasangan tanpa kontak penuh (kontrol jarak aman) untuk aplikasi tangkisan.',
      lingkungan: 'Matras atau aula sekolah yang bersih dengan etika salam perguruan/pencak silat.',
      pemanfaatanDigital: 'Video peragaan jurus dasar IPSI dan pola langkah 8 arah mata angin.'
    },
    pertemuanTemplates: [
      {
        topik: 'Sikap Hormat, Kuda-Kuda & Pola Langkah',
        memahami: 'Memahami filosofi pencak silat sebagai bela diri budaya bangsa bukan untuk kekerasan.',
        mengaplikasi: 'Latihan kuda-kuda tengah, depan, belakang, serta perpindahan pola langkah segitiga.',
        merefleksi: 'Menilai kestabilan pusat gravitasi tubuh saat merendahkan kuda-kuda.'
      },
      {
        topik: 'Kombinasi Pukulan, Tendangan & Tangkisan',
        memahami: 'Menganalisis arah serangan dan jenis tangkisan yang tepat (atas, bawah, dalam, luar).',
        mengaplikasi: 'Merangkai 8 gerakan kombinasi serang-bela secara berkelompok dengan ketukan serempak.',
        merefleksi: 'Refleksi kesabaran, fokus pernapasan, dan penghormatan terhadap sesama teman latihan.'
      }
    ],
    rubrikDefault: [
      {
        aspek: 'Kekokohan Kuda-Kuda & Teknik Serang-Bela',
        kriteria4: 'Kuda-kuda kokoh rendah, pukulan & tangkisan bertenaga dengan posisi badan seimbang.',
        kriteria3: 'Kuda-kuda cukup stabil dan gerakan rangkaian sesuai urutan.',
        kriteria2: 'Kuda-kuda masih terlalu tinggi sehingga mudah goyah saat menendang.',
        kriteria1: 'Belum hafal rangkaian dan koordinasi tangan-kaki belum selaras.'
      },
      {
        aspek: 'Etika & Pengendalian Diri',
        kriteria4: 'Menunjukkan sikap hormat, fokus penuh, dan menjaga keselamatan pasangan.',
        kriteria3: 'Tertib mengikuti aba-aba latihan dengan baik.',
        kriteria2: 'Sesekali masih bercanda saat latihan berpasangan.',
        kriteria1: 'Kurang memperhatikan aturan keselamatan latihan.'
      }
    ],
    lkpdTemplate: {
      tujuan: 'Peserta didik dapat mempraktikkan variasi kuda-kuda dan merangkai kombinasi pukulan serta tangkisan.',
      petunjuk: [
        'Awali dan akhiri latihan dengan salam pencak silat.',
        'Jaga jarak aman lengan saat mempraktikkan teknik berpasangan.',
        'Tuliskan urutan rangkaian jurus kelompokmu.'
      ],
      alatBahan: ['Matras/lantai bersih', 'Pakaian olahraga nyaman', 'Peluit/alat tulis'],
      aktivitas: [
        {
          nomor: 1,
          judul: 'Uji Keseimbangan Kuda-Kuda',
          instruksi: 'Tahan posisi kuda-kuda tengah dan kuda-kuda depan masing-masing selama 20 detik.',
          kolomCatatan: 'Kestabilan badan (Sangat Stabil/Cukup/Goyah): ___________________________'
        },
        {
          nomor: 2,
          judul: 'Rangkaian 6 Gerakan Serang-Bela',
          instruksi: 'Susun urutan gerak: Kuda-kuda -> Pukulan Lurus -> Tangkisan Luar -> Tendangan Lurus.',
          kolomCatatan: 'Urutan gerakan yang paling dikuasai: ___________________________________'
        }
      ],
      pertanyaanRefleksi: [
        'Mengapa pengendalian emosi sangat diutamakan dalam belajar pencak silat?',
        'Bagaimana posisi telapak kaki belakang pada kuda-kuda depan agar tidak mudah jatuh?'
      ]
    },
    bankSoal: [
      {
        type: 'PG',
        pertanyaan: 'Induk organisasi pencak silat resmi di Indonesia adalah...',
        opsi: ['PSSI', 'IPSI', 'PBVSI', 'PBSI'],
        kunciJawaban: 'IPSI',
        skor: 10
      },
      {
        type: 'PG',
        pertanyaan: 'Usaha pembelaan dengan cara mengadakan kontak langsung dengan serangan lawan menggunakan lengan atau tungkai disebut...',
        opsi: ['Elakan', 'Tangkisan', 'Kuda-kuda', 'Pola langkah'],
        kunciJawaban: 'Tangkisan',
        skor: 10
      },
      {
        type: 'Esai',
        pertanyaan: 'Sebutkan 4 jenis kuda-kuda dasar dalam pencak silat!',
        opsi: [],
        kunciJawaban: 'Kuda-kuda depan, kuda-kuda belakang, kuda-kuda tengah, dan kuda-kuda samping.',
        skor: 20
      }
    ]
  },
  {
    id: 'pjok-kebugaran',
    mapel: 'PJOK',
    judul: 'Kebugaran Jasmani: Kekuatan, Daya Tahan, Kelentukan & Tes TKJI',
    kategori: 'Kebugaran & Kesehatan',
    sportKey: 'atletik',
    jpDefault: 6,
    cpByFase: {
      A: 'Peserta didik mengenali aktivitas bermain aktif yang membuat tubuh bugar dan berkeringat.',
      B: 'Peserta didik mempraktikkan latihan kekuatan dan kelenturan sederhana dengan aman.',
      C: 'Peserta didik memahami denyut nadi latihan dan mempraktikkan latihan kebugaran sirkuit.',
      D: 'Peserta didik merancang dan mempraktikkan program latihan kebugaran jasmani terkait kesehatan (daya tahan, kekuatan otot, kelentukan) serta mengukurnya.',
      E: 'Peserta didik menganalisis hasil pengukuran kebugaran jasmani dan menyusun program latihan FITT pribadi.',
      F: 'Peserta didik mengevaluasi efektivitas program kebugaran jangka pendek terhadap kapasitas aerobik dan komposisi tubuh.'
    },
    tpList: [
      'Menghitung denyut nadi istirahat dan denyut nadi latihan (zona target latihan) secara tepat.',
      'Mempraktikkan pos circuit training (push-up, sit-up, squat, plank, shuttle run) dengan postur aman.',
      'Menyusun rencana aktivitas fisik harian 60 menit untuk menjaga kebugaran.'
    ],
    dimensiRekomendasi: ['Kesehatan', 'Kemandirian', 'Penalaran Kritis'],
    desainPembelajaran: {
      praktikPedagogis: 'Circuit Training 5 pos berbasis intensitas individu dan pencatatan log pribadi.',
      kemitraan: 'Siswa saling menghitung repetisi dengan memperhatikan kualitas postur (form check).',
      lingkungan: 'Area teduh/lapangan dengan matras untuk latihan inti tubuh.',
      pemanfaatanDigital: 'Timer interval Tabata/circuit di layar dan kalkulator zona denyut nadi maksimal (220 - usia).'
    },
    pertemuanTemplates: [
      {
        topik: 'Pengukuran Denyut Nadi & Circuit Training Dasar',
        memahami: 'Menghitung denyut nadi arteri radialis/karotis selama 15 detik x 4.',
        mengaplikasi: 'Melakukan 5 pos circuit training (30 detik kerja, 30 detik istirahat) sebanyak 2 putaran.',
        merefleksi: 'Membandingkan nadi sebelum dan sesudah latihan serta rasa lelah (RPE).'
      },
      {
        topik: 'Tes Pengukuran Kebugaran & Rencana Latihan FITT',
        memahami: 'Memahami prinsip Frequency, Intensity, Time, Type (FITT).',
        mengaplikasi: 'Uji push-up 60 detik, sit-up 60 detik, kelentukan sit-and-reach, dan lari multi-tahap/kelincahan.',
        merefleksi: 'Menetapkan satu target perbaikan kebugaran selama 2 minggu ke depan.'
      }
    ],
    rubrikDefault: [
      {
        aspek: 'Ketepatan Postur Latihan',
        kriteria4: 'Punggung lurus saat push-up/plank, lutut sejajar ujung kaki saat squat, pernapasan teratur.',
        kriteria3: 'Sebagian besar gerakan dilakukan dengan postur aman.',
        kriteria2: 'Postur mulai menurun saat mulai lelah sehingga perlu koreksi.',
        kriteria1: 'Gerakan belum sesuai teknik aman untuk sendi.'
      },
      {
        aspek: 'Kemampuan Menghitung & Analisis Nadi',
        kriteria4: 'Tepat menemukan nadi, menghitung akurat, dan memahami zona latihan.',
        kriteria3: 'Mampu menghitung denyut nadi dengan selisih minimal.',
        kriteria2: 'Membutuhkan bantuan teman untuk menghitung denyut nadi.',
        kriteria1: 'Belum memahami cara menghitung denyut nadi.'
      }
    ],
    lkpdTemplate: {
      tujuan: 'Peserta didik dapat mengukur denyut nadi latihan dan mencatat hasil latihan circuit training secara mandiri.',
      petunjuk: [
        'Hitung denyut nadi istirahat sebelum melakukan pemanasan.',
        'Utamakan kualitas gerakan yang aman dibanding sekadar kecepatan.',
        'Minum air putih secukupnya saat jeda antar putaran.'
      ],
      alatBahan: ['Matras olahraga', 'Stopwatch/timer', 'Cone shuttle run'],
      aktivitas: [
        {
          nomor: 1,
          judul: 'Pengukuran Denyut Nadi',
          instruksi: 'Hitung nadi selama 15 detik lalu kalikan 4 sebelum latihan dan tepat setelah circuit selesai.',
          kolomCatatan: 'Nadi Istirahat: ____ bpm | Nadi Latihan: ____ bpm'
        },
        {
          nomor: 2,
          judul: 'Catatan Hasil Circuit Training (30 detik/pos)',
          instruksi: 'Catat jumlah repetisi aman pada pos Push-Up, Sit-Up, dan Squat.',
          kolomCatatan: 'Push-Up: ___ kali | Sit-Up: ___ kali | Squat: ___ kali'
        }
      ],
      pertanyaanRefleksi: [
        'Mengapa denyut nadi meningkat drastis setelah melakukan circuit training?',
        'Latihan komponen kebugaran mana yang masih perlu kamu tingkatkan di rumah?'
      ]
    },
    bankSoal: [
      {
        type: 'PG',
        pertanyaan: 'Kemampuan tubuh melakukan aktivitas fisik dalam waktu lama tanpa mengalami kelelahan berarti disebut...',
        opsi: ['Kelentukan (Flexibility)', 'Daya tahan (Endurance)', 'Kecepatan (Speed)', 'Keseimbangan (Balance)'],
        kunciJawaban: 'Daya tahan (Endurance)',
        skor: 10
      },
      {
        type: 'PG',
        pertanyaan: 'Latihan push-up terutama bermanfaat untuk melatih kekuatan otot...',
        opsi: ['Tungkai dan betis', 'Lengan, bahu, dan dada', 'Leher dan punggung bawah', 'Pergelangan kaki'],
        kunciJawaban: 'Lengan, bahu, dan dada',
        skor: 10
      },
      {
        type: 'Esai',
        pertanyaan: 'Bagaimana rumus sederhana menentukan Denyut Nadi Maksimal (DNM) seseorang dan bagaimana cara menghitung nadi 15 detik?',
        opsi: [],
        kunciJawaban: 'DNM = 220 - Usia. Cara menghitung cepat: raba nadi pergelangan tangan/leher selama 15 detik, lalu jumlah denyutan dikalikan 4 untuk mendapat satuan bpm.',
        skor: 20
      }
    ]
  },
  {
    id: 'pjok-senam-lantai',
    mapel: 'PJOK',
    judul: 'Aktivitas Senam Lantai: Guling Depan, Guling Belakang & Sikap Lilin',
    kategori: 'Senam',
    sportKey: 'senam',
    jpDefault: 4,
    cpByFase: {
      A: 'Peserta didik mempraktikkan keseimbangan statis dan berpindah tempat di atas matras secara aman.',
      B: 'Peserta didik mempraktikkan variasi gerak bertumpu dan berguling sederhana dengan bantuan guru.',
      C: 'Peserta didik mempraktikkan guling depan dan sikap keseimbangan di atas matras.',
      D: 'Peserta didik menganalisis dan mempraktikkan rangkaian gerak spesifik guling depan, guling belakang, serta sikap lilin secara aman.',
      E: 'Peserta didik merangkai kombinasi gerak senam lantai dengan alur transisi yang estetis dan terkontrol.',
      F: 'Peserta didik mengevaluasi kualitas keseimbangan, kelenturan, dan keamanan tumpuan pada rangkaian senam lantai.'
    },
    tpList: [
      'Menjelaskan titik tumpuan tengkuk (bukan ubun-ubun kepala) saat melakukan guling depan.',
      'Mempraktikkan guling depan dan sikap lilin dengan bantuan atau mandiri di atas matras.',
      'Menjaga keselamatan diri dan berperan sebagai penolong (spotter) yang bertanggung jawab.'
    ],
    dimensiRekomendasi: ['Keberanian & Kemandirian', 'Kesehatan', 'Kolaborasi'],
    desainPembelajaran: {
      praktikPedagogis: 'Latihan progresif menggunakan bidang miring/bantuan spotter sebelum mandiri di matras datar.',
      kemitraan: 'Pasangan saling membantu memegang pinggul/tengkuk sebagai spotter.',
      lingkungan: 'Ruang olahraga/aula dengan matras empuk terhubung rapat tanpa celah.',
      pemanfaatanDigital: 'Video analisis posisi dagu menempel di dada (tuck position) saat guling depan.'
    },
    pertemuanTemplates: [
      {
        topik: 'Pemanasan Leher, Sikap Lilin & Guling Depan',
        memahami: 'Memahami bahaya bertumpu pada puncak kepala dan pentingnya menempelkan dagu ke dada.',
        mengaplikasi: 'Latihan sikap lilin 10 detik, ayunan punggung membulat, dan guling depan dengan pendampingan.',
        merefleksi: 'Mengevaluasi apakah punggung sudah membulat seperti roda saat berguling.'
      },
      {
        topik: 'Guling Belakang & Rangkaian Kombinasi',
        memahami: 'Memahami posisi telapak tangan di samping telinga menghadap ke atas sebagai penolak.',
        mengaplikasi: 'Praktik guling belakang dibantu tolakan teman, lalu merangkai Guling Depan + Sikap Lilin.',
        merefleksi: 'Refleksi rasa percaya diri dan ketenangan saat melakukan gerak terbalik.'
      }
    ],
    rubrikDefault: [
      {
        aspek: 'Keamanan Tumpuan & Kebulatan Punggung',
        kriteria4: 'Dagu menempel dada, tumpuan pada tengkuk/bahu, berguling mulus dan langsung berdiri seimbang.',
        kriteria3: 'Tumpuan aman pada tengkuk dan berhasil berguling meski akhir berdiri dibantu tangan.',
        kriteria2: 'Arah gulingan masih miring ke samping karena tolakan kaki tidak simetris.',
        kriteria1: 'Belum berani menggulingkan badan atau masih bertumpu pada ubun-ubun.'
      }
    ],
    lkpdTemplate: {
      tujuan: 'Peserta didik mampu mempraktikkan guling depan dan sikap lilin dengan tumpuan aman di atas matras.',
      petunjuk: [
        'Wajib melakukan pemanasan otot leher, bahu, dan punggung.',
        'Lepaskan kacamata, jam tangan, atau benda tajam di saku sebelum ke matras.',
        'Selalu gunakan matras dan awali dengan aba-aba guru.'
      ],
      alatBahan: ['Matras senam lantai', 'Alas/bidang miring bantu (opsional)'],
      aktivitas: [
        {
          nomor: 1,
          judul: 'Uji Keseimbangan Sikap Lilin',
          instruksi: 'Angkat kedua kaki lurus rapat ke atas ditopang kedua tangan di pinggang.',
          kolomCatatan: 'Durasi bertahan seimbang: ____ detik'
        },
        {
          nomor: 2,
          judul: 'Rangkaian Guling Depan Aman',
          instruksi: 'Tekuk dagu ke dada, tempelkan tengkuk di matras, gulingkan badan hingga jongkok seimbang.',
          kolomCatatan: 'Status (Mandiri / Dengan Bantuan): _____________________________________'
        }
      ],
      pertanyaanRefleksi: [
        'Bagian tubuh mana yang pertama kali menyentuh matras saat melakukan guling depan yang aman?',
        'Mengapa kita tidak boleh menoleh ke samping saat sedang berguling?'
      ]
    },
    bankSoal: [
      {
        type: 'PG',
        pertanyaan: 'Saat melakukan guling depan (forward roll), bagian tubuh yang menyentuh matras setelah kedua telapak tangan adalah...',
        opsi: ['Ubun-ubun kepala', 'Tengkuk / leher bagian belakang', 'Dahi', 'Siku'],
        kunciJawaban: 'Tengkuk / leher bagian belakang',
        skor: 10
      },
      {
        type: 'Esai',
        pertanyaan: 'Sebutkan 3 hal penting untuk menjaga keselamatan saat latihan senam lantai!',
        opsi: [],
        kunciJawaban: '1) Menggunakan matras yang tebal dan rata; 2) Melakukan pemanasan leher dan punggung dengan benar; 3) Melepas aksesori tajam/kacamata dan berlatih didampingi pengawas/spotter.',
        skor: 20
      }
    ]
  },
  {
    id: 'pjok-tenis-meja',
    mapel: 'PJOK',
    judul: 'Permainan Net: Tenis Meja (Shakehand/Penhold Grip, Forehand & Backhand)',
    kategori: 'Permainan Net',
    sportKey: 'tenismeja',
    jpDefault: 4,
    cpByFase: {
      A: 'Peserta didik mempraktikkan menimang bola kecil menggunakan bet secara gembira.',
      B: 'Peserta didik mempraktikkan pantulan bola pingpong ke dinding atau meja.',
      C: 'Peserta didik mempraktikkan pegangan bet dan servis dasar tenis meja.',
      D: 'Peserta didik mempraktikkan teknik grip, servis, pukulan forehand, dan backhand push/drive dalam permainan tenis meja.',
      E: 'Peserta didik menerapkan variasi putaran (spin) dan penempatan bola dalam permainan tunggal/ganda.',
      F: 'Peserta didik mengevaluasi taktik servis dan serangan balik cepat dalam pertandingan tenis meja.'
    },
    tpList: [
      'Membedakan pegangan shakehand grip dan penhold grip.',
      'Mempraktikkan servis sah (bola dilambungkan vertikal minimal 16 cm) melewati net.',
      'Melakukan reli pukulan forehand dan backhand secara berkesinambungan.'
    ],
    dimensiRekomendasi: ['Penalaran Kritis', 'Kemandirian', 'Kesehatan'],
    desainPembelajaran: {
      praktikPedagogis: 'Station drill: kontrol bola di bet, memantulkan ke tembok, dan reli meja.',
      kemitraan: 'Rotasi bermain meja bergantian (sistem king of the table 3 poin).',
      lingkungan: 'Ruang tenis meja dengan pencahayaan cukup dan lantai tidak licin.',
      pemanfaatanDigital: 'Video teknik pukulan forehand drive dan aturan servis resmi ITTF.'
    },
    pertemuanTemplates: [
      {
        topik: 'Grip, Kontrol Bola & Pukulan Forehand/Backhand',
        memahami: 'Memahami posisi jari telunjuk di belakang bet pada shakehand grip.',
        mengaplikasi: 'Latihan juggling bola pingpong bergantian sisi merah-hitam, lalu reli forehand jarak pendek.',
        merefleksi: 'Menilai sudut kemiringan bet agar bola tidak melambung keluar meja.'
      },
      {
        topik: 'Servis Sah & Permainan Sistem Rotasi',
        memahami: 'Memahami aturan servis harus memantul sekali di meja sendiri lalu melewati net.',
        mengaplikasi: 'Pertandingan mini 11 poin dengan rotasi berpasangan.',
        merefleksi: 'Refleksi fokus mata terhadap pantulan bola lawan.'
      }
    ],
    rubrikDefault: [
      {
        aspek: 'Pegangan & Pukulan Forehand/Backhand',
        kriteria4: 'Pegangan tepat, gerakan lengan bawah luwes, bola konsisten masuk meja lawan.',
        kriteria3: 'Pegangan benar dan mampu mengembalikan bola dengan arah cukup stabil.',
        kriteria2: 'Sudut bet sering terlalu terbuka sehingga bola keluar meja.',
        kriteria1: 'Belum mampu mengontrol pantulan bola dengan bet.'
      }
    ],
    lkpdTemplate: {
      tujuan: 'Peserta didik dapat mempraktikkan pegangan bet dan kontrol pukulan forehand-backhand.',
      petunjuk: ['Jaga jarak aman antar pemain di sekitar meja.', 'Gunakan bola pingpong secara hati-hati agar tidak terinjak.'],
      alatBahan: ['Bet tenis meja', 'Bola tenis meja', 'Meja & net standar'],
      aktivitas: [
        {
          nomor: 1,
          judul: 'Kontrol Bola di Bet',
          instruksi: 'Pantulkan bola ke atas menggunakan sisi forehand dan backhand secara bergantian selama 30 detik.',
          kolomCatatan: 'Jumlah pantulan tanpa jatuh: ____ kali'
        },
        {
          nomor: 2,
          judul: 'Reli Pukulan di Meja',
          instruksi: 'Lakukan reli pukulan forehand push bersama pasangan melewati net.',
          kolomCatatan: 'Reli terlama: ____ kali pukulan masuk meja'
        }
      ],
      pertanyaanRefleksi: [
        'Apa perbedaan utama antara pegangan shakehand grip dan penhold grip?',
        'Mengapa bola pada servis tenis meja harus dilambungkan terlebih dahulu?'
      ]
    },
    bankSoal: [
      {
        type: 'PG',
        pertanyaan: 'Teknik memegang bet tenis meja seperti orang berjabat tangan disebut...',
        opsi: ['Penhold grip', 'Shakehand grip', 'Seemiller grip', 'Backhand grip'],
        kunciJawaban: 'Shakehand grip',
        skor: 10
      },
      {
        type: 'Esai',
        pertanyaan: 'Jelaskan syarat servis yang sah dalam permainan tenis meja!',
        opsi: [],
        kunciJawaban: 'Bola diletakkan di telapak tangan terbuka, dilambungkan vertikal minimal 16 cm tanpa putaran, dipukul di belakang garis akhir, memantul sekali di meja sendiri lalu melewati net ke meja lawan.',
        skor: 20
      }
    ]
  },
  {
    id: 'pjok-renang',
    mapel: 'PJOK',
    judul: 'Aktivitas Air: Renang Gaya Bebas (Meluncur, Tungkai, Lengan & Pernapasan)',
    kategori: 'Aktivitas Air & Keselamatan',
    sportKey: 'renang',
    jpDefault: 4,
    cpByFase: {
      A: 'Peserta didik mengenali pengenalan air, berjalan di kolam dangkal, dan meniup gelembung di air.',
      B: 'Peserta didik mempraktikkan meluncur dan menggerakkan tungkai dengan pelampung di kolam dangkal.',
      C: 'Peserta didik mempraktikkan koordinasi meluncur, tungkai, dan pernapasan gaya bebas jarak pendek.',
      D: 'Peserta didik menganalisis dan mempraktikkan koordinasi gerak meluncur, kayuhan lengan, tungkai, dan pengambilan napas renang gaya bebas.',
      E: 'Peserta didik mempraktikkan renang gaya bebas/dada dengan efisiensi jarak serta penyelamatan diri di air.',
      F: 'Peserta didik mengevaluasi teknik pernapasan bilateral dan keselamatan pertolongan pertama di air.'
    },
    tpList: [
      'Menerapkan prosedur keselamatan di kolam renang (pemanasan, tidak berlari di pinggir kolam).',
      'Mempraktikkan posisi streamline saat meluncur dan gerakan tungkai dari pangkal paha.',
      'Mengoordinasikan gerakan lengan gaya bebas dengan menolehkan kepala ke samping untuk bernapas.'
    ],
    dimensiRekomendasi: ['Kesehatan', 'Kemandirian', 'Penalaran Kritis'],
    desainPembelajaran: {
      praktikPedagogis: 'Pengenalan bertahap di kolam dangkal menggunakan papan luncur (kickboard) & latihan darat (dryland).',
      kemitraan: 'Sistem buddy system (berpasangan saling mengawasi keselamatan di air).',
      lingkungan: 'Kolam renang dangkal dengan pengawasan penuh guru dan lifeguard.',
      pemanfaatanDigital: 'Demonstrasi video dryland koordinasi lengan dan rotasi kepala mengambil napas.'
    },
    pertemuanTemplates: [
      {
        topik: 'Keselamatan Air, Meluncur & Tungkai Gaya Bebas',
        memahami: 'Memahami prinsip gaya apung dan posisi tubuh streamline sejajar permukaan air.',
        mengaplikasi: 'Latihan buang napas dalam air, meluncur dari dinding kolam, dan flutter kick dengan papan seluncur.',
        merefleksi: 'Menilai kelenturan pergelangan kaki dan ketenangan saat wajah berada di dalam air.'
      },
      {
        topik: 'Koordinasi Lengan & Pengambilan Napas',
        memahami: 'Mengetahui bahwa napas diambil ke samping saat satu lengan melakukan fase pemulihan.',
        mengaplikasi: 'Latihan koordinasi renang gaya bebas jarak 10–25 meter di kolam dangkal.',
        merefleksi: 'Evaluasi ritme buang napas di dalam air agar tidak terengah-engah.'
      }
    ],
    rubrikDefault: [
      {
        aspek: 'Posisi Meluncur & Tungkai',
        kriteria4: 'Tubuh lurus streamline, tolakan dinding kuat, gerakan tungkai bersumber dari paha.',
        kriteria3: 'Meluncur cukup jauh dan gerakan tungkai ritmis.',
        kriteria2: 'Lutut masih terlalu banyak menekuk saat menendang air.',
        kriteria1: 'Belum berani meluncur dengan wajah masuk ke air.'
      }
    ],
    lkpdTemplate: {
      tujuan: 'Peserta didik memahami teknik meluncur streamline, gerakan tungkai, dan aturan keselamatan di kolam.',
      petunjuk: [
        'Dilarang berlari atau mendorong teman di pinggir kolam.',
        'Lakukan pemanasan di darat sebelum masuk ke kolam.',
        'Gunakan buddy system selama berada di area air.'
      ],
      alatBahan: ['Papan luncur (kickboard)', 'Kacamata renang', 'Pelampung keselamatan'],
      aktivitas: [
        {
          nomor: 1,
          judul: 'Simulasi Dryland & Posisi Streamline',
          instruksi: 'Praktikkan posisi kedua lengan menjepit telinga dan ayunan tungkai lurus dari pangkal paha.',
          kolomCatatan: 'Catatan postur lengan dan punggung: ____________________________________'
        },
        {
          nomor: 2,
          judul: 'Uji Meluncur & Gerakan Tungkai',
          instruksi: 'Tolak dinding kolam dan meluncur sejauh mungkin sebelum menggerakkan tungkai.',
          kolomCatatan: 'Jarak meluncur perkiraan: ____ meter'
        }
      ],
      pertanyaanRefleksi: [
        'Mengapa gerakan kaki renang gaya bebas harus bersumber dari pangkal paha, bukan dari lutut?',
        'Bagaimana cara mengambil napas yang benar pada renang gaya bebas agar tubuh tidak tenggelam?'
      ]
    },
    bankSoal: [
      {
        type: 'PG',
        pertanyaan: 'Pengambilan napas yang tepat pada renang gaya bebas dilakukan dengan cara...',
        opsi: ['Mengangkat kepala lurus ke depan', 'Memutar kepala ke salah satu sisi (kanan atau kiri)', 'Menahan napas sepanjang kolam', 'Mendongak ke belakang'],
        kunciJawaban: 'Memutar kepala ke salah satu sisi (kanan atau kiri)',
        skor: 10
      },
      {
        type: 'Esai',
        pertanyaan: 'Sebutkan 3 aturan keselamatan utama yang harus dipatuhi sebelum dan saat berada di kolam renang!',
        opsi: [],
        kunciJawaban: '1) Pemanasan sebelum berenang; 2) Tidak berlari atau bercanda mendorong teman di tepi kolam; 3) Memulai latihan dari kolam dangkal sesuai kemampuan dan selalu dalam pengawasan.',
        skor: 20
      }
    ]
  },
  {
    id: 'umum-p3k-kesehatan',
    mapel: 'PJOK',
    judul: 'Kesehatan & P3K: Pertolongan Pertama Cedera Olahraga (Metode RICE) & Gizi Seimbang',
    kategori: 'Kebugaran & Kesehatan',
    sportKey: 'atletik',
    jpDefault: 4,
    cpByFase: {
      A: 'Peserta didik mengenali makanan bergizi dan cara menjaga kebersihan diri.',
      B: 'Peserta didik memahami cara merawat luka lecet ringan dan pentingnya sarapan sehat.',
      C: 'Peserta didik mengidentifikasi bahaya cedera ringan dan penerapan pola hidup bersih sehat.',
      D: 'Peserta didik menganalisis prinsip pertolongan pertama pada cedera olahraga (RICE) serta menyusun menu gizi seimbang remaja.',
      E: 'Peserta didik mengevaluasi penanganan cedera jaringan lunak dan dampak penyalahgunaan zat adiktif terhadap kesehatan.',
      F: 'Peserta didik merancang kampanye gaya hidup aktif, pencegahan cedera, dan kesehatan mental remaja.'
    },
    tpList: [
      'Menjelaskan langkah-langkah metode RICE (Rest, Ice, Compression, Elevation) pada cedera terkilir.',
      'Mempraktikkan balut tekan ringan pada simulasi cedera pergelangan kaki.',
      'Merancang komposisi isi piringku (gizi seimbang) untuk mendukung aktivitas belajar dan olahraga.'
    ],
    dimensiRekomendasi: ['Kesehatan', 'Penalaran Kritis', 'Kolaborasi', 'Kewargaan'],
    desainPembelajaran: {
      praktikPedagogis: 'Simulasi studi kasus (role-play tim P3K) dan analisis label gizi kemasan.',
      kemitraan: 'Kerja sama dengan UKS sekolah dalam pengenalan kotak P3K standar.',
      lingkungan: 'Ruang kelas atau ruang UKS yang tertata untuk simulasi penanganan cedera.',
      pemanfaatanDigital: 'Infografis Isi Piringku Kemenkes & video simulasi pembebatan elastis perban.'
    },
    pertemuanTemplates: [
      {
        topik: 'Penanganan Cedera Olahraga (RICE) & Simulasi Balut',
        memahami: 'Membedakan cedera kram otot, memar, dan terkilir (sprain/strain) serta pantangan pemijatan langsung.',
        mengaplikasi: 'Simulasi berpasangan menerapkan kompres es berbalut kain dan elevasi kaki lebih tinggi dari jantung.',
        merefleksi: 'Mendiskusikan kesalahan umum di masyarakat saat menangani kaki terkilir.'
      },
      {
        topik: 'Gizi Seimbang & Hidrasi Pelajar Aktif',
        memahami: 'Menganalisis fungsi karbohidrat, protein, lemak sehat, vitamin, dan air bagi pemulihan otot.',
        mengaplikasi: 'Menyusun poster/tabel menu makan harian sehat sesuai prinsip Isi Piringku.',
        merefleksi: 'Mengevaluasi kebiasaan konsumsi gula berlebih dan kurang minum air putih.'
      }
    ],
    rubrikDefault: [
      {
        aspek: 'Ketepatan Prosedur Simulasi RICE',
        kriteria4: 'Urutan Rest-Ice-Compression-Elevation tepat, pembebatan rapi tidak terlalu ketat.',
        kriteria3: 'Memahami dan mempraktikkan keempat tahap dengan benar.',
        kriteria2: 'Urutan masih tertukar atau kompres es ditempelkan langsung tanpa kain pelapis.',
        kriteria1: 'Belum memahami prinsip penanganan cedera jaringan lunak.'
      }
    ],
    lkpdTemplate: {
      tujuan: 'Peserta didik mampu menyusun prosedur penanganan cedera olahraga RICE dan merancang menu gizi seimbang.',
      petunjuk: [
        'Bekerjalah dalam kelompok kecil (3-4 orang) sebagai tim UKS.',
        'Lakukan simulasi secara tenang dan hati-hati.'
      ],
      alatBahan: ['Perban elastis / kain segitiga (mitela)', 'Es batu berbalut handuk', 'Lembar Isi Piringku'],
      aktivitas: [
        {
          nomor: 1,
          judul: 'Studi Kasus Cedera Terkilir (RICE)',
          instruksi: 'Tuliskan tindakan nyata untuk R (Rest), I (Ice), C (Compression), dan E (Elevation).',
          kolomCatatan: 'R: _________ | I: _________ | C: _________ | E: _________'
        },
        {
          nomor: 2,
          judul: 'Rancangan Menu Sehat Sehari (Isi Piringku)',
          instruksi: 'Susun pilihan makanan pokok, lauk pauk, sayur, dan buah yang mudah ditemukan.',
          kolomCatatan: 'Menu Sehatku: ________________________________________________________'
        }
      ],
      pertanyaanRefleksi: [
        'Mengapa cedera terkilir yang baru terjadi tidak boleh langsung diurut keras atau diberi balsem panas?',
        'Berapa porsi sayur dan buah dalam konsep Isi Piringku?'
      ]
    },
    bankSoal: [
      {
        type: 'PG',
        pertanyaan: 'Huruf "E" pada metode penanganan cedera olahraga RICE adalah singkatan dari Elevation yang berarti...',
        opsi: ['Mengompres bagian cedera dengan air hangat', 'Meninggikan bagian yang cedera lebih tinggi dari posisi jantung', 'Mengistirahatkan tubuh secara total', 'Membalut luka dengan perban elastis'],
        kunciJawaban: 'Meninggikan bagian yang cedera lebih tinggi dari posisi jantung',
        skor: 10
      },
      {
        type: 'Esai',
        pertanyaan: 'Jelaskan keempat langkah dalam metode RICE beserta tujuannya!',
        opsi: [],
        kunciJawaban: 'Rest (mengistirahatkan bagian cedera agar tidak makin parah), Ice (kompres dingin berbalut kain untuk mengurangi bengkak dan nyeri), Compression (balut tekan ringan mengurangi pembengkakan), Elevation (mengangkat bagian cedera lebih tinggi dari jantung untuk melancarkan aliran balik darah).',
        skor: 20
      }
    ]
  }
];

export const BANK_PENDAMPINGAN_GURU_WALI = [
  {
    kategori: 'Motivasi & Kemandirian Belajar',
    deskripsi: 'Melakukan konseling individual/kelompok kecil untuk mengidentifikasi hambatan belajar, menyusun jadwal belajar harian yang realistis, dan membangun target capaian semester.',
    tindakLanjut: 'Pemantauan progres tugas mingguan dan koordinasi ringan dengan guru mata pelajaran terkait.'
  },
  {
    kategori: 'Kedisiplinan & Kehadiran',
    deskripsi: 'Pembinaan persuasif mengenai manajemen waktu pagi hari, ketepatan hadir di sekolah, serta komitmen mengikuti tata tertib sekolah tanpa hukuman fisik.',
    tindakLanjut: 'Komunikasi positif bersama orang tua/wali murid dan evaluasi kehadiran dalam 2 minggu.'
  },
  {
    kategori: 'Pengembangan Karakter & Sosial Emosional',
    deskripsi: 'Pendampingan pengelolaan emosi, penyelesaian konflik sebaya secara damai, serta penguatan rasa percaya diri dalam berkolaborasi di kelas.',
    tindakLanjut: 'Melibatkan siswa dalam peran tanggung jawab positif di kelas atau kegiatan ekstrakurikuler.'
  },
  {
    kategori: 'Kebugaran, Kesehatan & Kebiasaan Positif',
    deskripsi: 'Edukasi pola tidur cukup, sarapan bergizi sebelum sekolah, pengurangan waktu gawai berlebih, serta ajakan aktif bergerak minimal 60 menit per hari.',
    tindakLanjut: 'Catatan jurnal kebiasaan sehat siswa selama 14 hari berjalan.'
  },
  {
    kategori: 'Minat, Bakat & Prestasi',
    deskripsi: 'Pemetaan potensi akademik maupun non-akademik siswa binaan dan pengarahan mengikuti ekstrakurikuler atau ajang talenta/O2SN/OSN sesuai minat.',
    tindakLanjut: 'Rekomendasi pendaftaran pembinaan khusus bersama pelatih/pembina terkait.'
  }
];

export const BANK_PROKER_WALI_KELAS: Omit<WaliKelasProkerItem, 'id'>[] = [
  { program: 'Pembentukan Struktur Organisasi Kelas & Kesepakatan Kelas', target: '100% siswa menyepakati tata tertib & jadwal piket', waktu: 'Minggu ke-1 Awal Semester', status: 'Terlaksana' },
  { program: 'Pemetaan Latar Belakang & Data Lengkap Siswa (Buku Induk/Kontak Ortu)', target: 'Seluruh data siswa & wali murid tervalidasi', waktu: 'Bulan Juli / Januari', status: 'Terlaksana' },
  { program: 'Rekapitulasi Kehadiran & Penanganan Siswa Absen Berkala', target: 'Tingkat kehadiran kelas >= 95%', waktu: 'Setiap Akhir Pekan & Akhir Bulan', status: 'Berjalan' },
  { program: 'Pertemuan Komunikasi Orang Tua / Paguyuban Kelas', target: 'Terjalin komunikasi harmonis perkembangan belajar anak', waktu: 'Awal & Tengah Semester', status: 'Terjadwal' },
  { program: 'Pembinaan Kebersihan, Kerapian & Pojok Literasi Kelas', target: 'Lingkungan kelas bersih, nyaman, dan berdaya literasi', waktu: 'Rutin Mingguan', status: 'Berjalan' },
  { program: 'Pengolahan Nilai Rapor, Deskripsi Capaian & Pembagian Rapor', target: 'Rapor terbit tepat waktu dan akurat', waktu: 'Akhir Semester', status: 'Terjadwal' }
];

export const BANK_EKSKUL_TEMPLATES: Record<string, { tujuan: string; jadwalDefault: string; proker: Omit<EkskulProkerItem, 'id'>[] }> = {
  'Futsal': {
    tujuan: 'Membentuk karakter sportif, kekompakan tim, penguasaan teknik dasar futsal, dan kesiapan mengikuti kejuaraan antar-pelajar.',
    jadwalDefault: 'Selasa & Kamis, Pukul 15.30 - 17.00 WIB',
    proker: [
      { kegiatan: 'Latihan Teknik Dasar (Control Sole, Passing, Shooting)', bulan: 'Juli - Agustus', sasaran: 'Seluruh Anggota Baru & Lama', keterangan: 'Penguatan fundamental' },
      { kegiatan: 'Pengembangan Fisik, Kelincahan (Agility) & Stamina', bulan: 'September', sasaran: 'Tim Inti & Pelapis', keterangan: 'Circuit & ladder drill' },
      { kegiatan: 'Pola Taktik Pertahanan Zona & Rotasi 1-2-1', bulan: 'Oktober', sasaran: 'Skuad Ekskul Futsal', keterangan: 'Simulasi game 5v5' },
      { kegiatan: 'Latih Tanding (Sparring Partner) Antar Sekolah', bulan: 'November', sasaran: 'Tim Putra & Putri', keterangan: 'Evaluasi mental bertanding' },
      { kegiatan: 'Evaluasi Semester & Turnamen Internal Sekolah', bulan: 'Desember', sasaran: 'Seluruh Anggota', keterangan: 'Penilaian perkembangan' }
    ]
  },
  'Bola Voli': {
    tujuan: 'Mengembangkan keterampilan passing, smash, blocking, dan kerja sama tim bola voli yang berprestasi.',
    jadwalDefault: 'Rabu & Jumat, Pukul 15.30 - 17.00 WIB',
    proker: [
      { kegiatan: 'Penguasaan Passing Bawah, Passing Atas & Servis Konsisten', bulan: 'Juli - Agustus', sasaran: 'Anggota Ekskul Voli', keterangan: 'Drill berpasangan & target' },
      { kegiatan: 'Latihan Daya Ledak Tungkai (Plyometric) & Teknik Spike', bulan: 'September - Oktober', sasaran: 'Spiker & All-round', keterangan: 'Peningkatan vertical jump' },
      { kegiatan: 'Sistem Pertahanan 6 Pemain & Rotasi Posisi Resmi', bulan: 'November', sasaran: 'Tim Inti', keterangan: 'Uji coba set penuh' },
      { kegiatan: 'Partisipasi Kejuaraan Pelajar / O2SN', bulan: 'Semester Genap', sasaran: 'Tim Terpilih', keterangan: 'Target prestasi daerah' }
    ]
  },
  'Bola Basket': {
    tujuan: 'Meningkatkan keterampilan fundamental basket (dribbling, shooting, defense) serta sportivitas bertanding.',
    jadwalDefault: 'Senin & Kamis, Pukul 15.30 - 17.00 WIB',
    proker: [
      { kegiatan: 'Fundamental Ball Handling, Dribbling & Footwork', bulan: 'Juli - Agustus', sasaran: 'Seluruh Anggota', keterangan: 'Penguatan tangan kanan/kiri' },
      { kegiatan: 'Shooting Form (BEEF), Lay-Up & Free Throw Challenge', bulan: 'September', sasaran: 'Seluruh Anggota', keterangan: 'Target akurasi 60%' },
      { kegiatan: 'Skema Permainan 3x3 dan Transisi Fast Break 5v5', bulan: 'Oktober - November', sasaran: 'Tim Putra/Putri', keterangan: 'Persiapan DBL/Popda' }
    ]
  },
  'Bulu Tangkis': {
    tujuan: 'Membina teknik grip, footwork, kelincahan, dan ketahanan fisik siswa pada cabang olahraga bulu tangkis.',
    jadwalDefault: 'Selasa & Jumat, Pukul 15.30 - 17.00 WIB',
    proker: [
      { kegiatan: 'Pelatihan Grip, Footwork 6 Sudut & Servis Presisi', bulan: 'Juli - Agustus', sasaran: 'Semua Tingkatan', keterangan: 'Shadow & multi-shuttle' },
      { kegiatan: 'Pengembangan Pukulan Lob, Dropshot, Netting & Smash', bulan: 'September - Oktober', sasaran: 'Kelompok Prestasi', keterangan: 'Drilling pola 1v1' },
      { kegiatan: 'Seleksi Internal Persiapan O2SN Bulu Tangkis', bulan: 'November', sasaran: 'Tunggal Putra & Putri', keterangan: 'Sistem setengah kompetisi' }
    ]
  },
  'Pencak Silat': {
    tujuan: 'Melestarikan seni bela diri budaya bangsa sekaligus membina prestasi tanding & jurus tunggal IPSI.',
    jadwalDefault: 'Rabu & Sabtu, Pukul 15.00 - 17.00 WIB',
    proker: [
      { kegiatan: 'Pembinaan Kuda-Kuda, Pola Langkah & Etika Pesilat', bulan: 'Juli - Agustus', sasaran: 'Anggota Baru & Lama', keterangan: 'Dasar IPSI' },
      { kegiatan: 'Penguasaan Jurus Tunggal Baku & Teknik Jatuhan Aman', bulan: 'September - Oktober', sasaran: 'Pesilat Kategori Seni & Tanding', keterangan: 'Latihan di atas matras' },
      { kegiatan: 'Ujian Kenaikan Sabuk / Evaluasi Prestasi Daerah', bulan: 'November - Desember', sasaran: 'Seluruh Anggota', keterangan: 'Sertifikasi berkala' }
    ]
  },
  'Atletik': {
    tujuan: 'Mengembangkan potensi dasar lari, lompat, dan lempar siswa menuju prestasi kejuaraan atletik pelajar.',
    jadwalDefault: 'Senin & Rabu, Pukul 15.30 - 17.00 WIB',
    proker: [
      { kegiatan: 'Latihan Dasar Koordinasi Lari ABC & Start Jongkok', bulan: 'Juli - Agustus', sasaran: 'Pelari Sprint & Menengah', keterangan: 'Lintasan lari' },
      { kegiatan: 'Spesialisasi Nomor Lompat Jauh & Tolak Peluru', bulan: 'September - Oktober', sasaran: 'Atlet Nomor Lapangan', keterangan: 'Bak pasir & sektor tolak' },
      { kegiatan: 'Time Trial Berkala & Seleksi POPDA / O2SN', bulan: 'November', sasaran: 'Seluruh Atlet', keterangan: 'Pencatatan rekor sekolah' }
    ]
  },
  'Pramuka': {
    tujuan: 'Membentuk karakter kepemimpinan, kemandirian, cinta alam, dan keterampilan kepramukaan sesuai Dasa Darma.',
    jadwalDefault: 'Jumat, Pukul 14.00 - 16.00 WIB',
    proker: [
      { kegiatan: 'Latihan Rutin PBB, Tali-Temali, Semaphore & Sandi', bulan: 'Juli - September', sasaran: 'Seluruh Anggota Gugus Depan', keterangan: 'Pembinaan regu' },
      { kegiatan: 'Pelatihan P3K Lapangan, Kompas & Navigasi Darat', bulan: 'Oktober', sasaran: 'Dewan Penggalang/Ambalan', keterangan: 'Praktik lapangan' },
      { kegiatan: 'Perkemahan Sabtu-Minggu (Persami) & Pelantikan', bulan: 'November', sasaran: 'Seluruh Peserta Didik', keterangan: 'Bumi perkemahan' }
    ]
  }
};

export const BANK_WAKASEK_TUPOKSI: Record<WakasekBidang, {
  landasanHukum: string;
  tupoksi: string[];
  proker: Omit<WakasekProkerItem, 'id'>[];
}> = {
  'Kurikulum': {
    landasanHukum: 'Permendikbudristek No. 12 Tahun 2024 tentang Kurikulum pada PAUD, Jenjang Pendidikan Dasar, dan Pendidikan Menengah serta Standar Isi & Standar Proses.',
    tupoksi: [
      'Menyusun Kalender Pendidikan, pembagian tugas mengajar guru, dan jadwal pelajaran sekolah.',
      'Mengoordinasikan penyusunan dan review Kurikulum Satuan Pendidikan (KSP) bersama Tim Pengembang Kurikulum.',
      'Memfasilitasi penyusunan perangkat ajar (CP, TP, ATP, Modul Ajar Pembelajaran Mendalam, dan Asesmen).',
      'Mengatur pelaksanaan Asesmen Sumatif Tengah/Akhir Semester, ANBK/Asesmen Nasional, dan kriteria kenaikan kelas/kelulusan.',
      'Melaksanakan supervisi akademik terjadwal bersama Kepala Sekolah serta mengoordinasikan komunitas belajar / MGMP sekolah.'
    ],
    proker: [
      { program: 'Penyusunan & Penetapan Dokumen Kurikulum Satuan Pendidikan (KSP) & Kalender Pendidikan', tujuan: 'Menjamin acuan operasional pembelajaran satu tahun ajaran', indikator: 'Dokumen KSP disahkan Dinas & tersosialisasi', jadwal: 'Juli', penanggungJawab: 'Wakasek Kurikulum & Tim KSP', status: 'Terlaksana' },
      { program: 'Workshop Penyusunan Perangkat Pembelajaran Mendalam (Modul Ajar & LKPD)', tujuan: '100% guru memiliki perangkat ajar terstandar Kurikulum Merdeka', indikator: 'Seluruh mapel mengunggah modul ajar & prosem', jadwal: 'Juli - Agustus', penanggungJawab: 'Wakasek Kurikulum & MGMP Sekolah', status: 'Berjalan' },
      { program: 'Pelaksanaan Supervisi Akademik & Coaching Pembelajaran Guru', tujuan: 'Meningkatkan kualitas interaksi pembelajaran di kelas', indikator: '100% guru tersupervisi minimal 1x per semester', jadwal: 'September - Oktober', penanggungJawab: 'Kepala Sekolah & Wakasek Kurikulum', status: 'Terjadwal' },
      { program: 'Koordinasi Asesmen Sumatif Akhir Semester & Pengolahan Rapor', tujuan: 'Pelaporan hasil belajar peserta didik yang objektif dan tepat waktu', indikator: 'Rapor tercetak 100% sesuai kalender', jadwal: 'Desember & Juni', penanggungJawab: 'Panitia Asesmen & Wali Kelas', status: 'Terjadwal' }
    ]
  },
  'Kesiswaan': {
    landasanHukum: 'Permendikbudristek No. 46 Tahun 2023 tentang Pencegahan dan Penanganan Kekerasan di Lingkungan Satuan Pendidikan (PPKSP) & Pembinaan Prestasi Peserta Didik.',
    tupoksi: [
      'Merencanakan dan melaksanakan Penerimaan Peserta Didik Baru (PPDB/SPMB) serta Masa Pengenalan Lingkungan Sekolah (MPLS) ramah anak.',
      'Membina kedisiplinan, tata tertib sekolah, budaya positif, serta Tim Pencegahan dan Penanganan Kekerasan (TPPK).',
      'Mengoordinasikan program pembinaan ekstrakurikuler, pembinaan karakter, serta peran Guru Wali dan Wali Kelas.',
      'Menyiapkan pembinaan dan pengiriman delegasi siswa pada ajang prestasi (O2SN, OSN, FLS2N, POPDA).',
      'Mengelola program beasiswa, KIP, dan layanan dukungan kesejahteraan peserta didik.'
    ],
    proker: [
      { program: 'Penyelenggaraan MPLS Ramah Anak & Deklarasi Sekolah Anti-Perundungan', tujuan: 'Adaptasi siswa baru secara aman, nyaman, dan bebas kekerasan', indikator: '0 kasus kekerasan selama MPLS', jadwal: 'Juli', penanggungJawab: 'Wakasek Kesiswaan & Panitia MPLS', status: 'Terlaksana' },
      { program: 'Penataan & Peluncuran Ekstrakurikuler Olahraga, Seni, dan Pramuka', tujuan: 'Menyalurkan bakat dan minat 100% peserta didik', indikator: 'Daftar hadir & program kerja tiap ekskul berjalan', jadwal: 'Agustus - Juni', penanggungJawab: 'Wakasek Kesiswaan & Pembina Ekskul', status: 'Berjalan' },
      { program: 'Pembinaan Delegasi Ajang Talenta (O2SN, OSN, FLS2N)', tujuan: 'Meningkatkan perolehan prestasi siswa tingkat kabupaten/provinsi', indikator: 'Minimal 3 cabang meraih juara tingkat kabupaten', jadwal: 'Januari - Mei', penanggungJawab: 'Pelatih & Koordinator Lomba', status: 'Terjadwal' },
      { program: 'Audit Kedisiplinan & Layanan Pendampingan Siswa Berisiko Absen', tujuan: 'Menekan angka ketidakhadiran tanpa keterangan', indikator: 'Rata-rata kehadiran siswa >= 95%', jadwal: 'Bulanan', penanggungJawab: 'Wakasek Kesiswaan, BK & Guru Wali', status: 'Berjalan' }
    ]
  },
  'Sarana & Prasarana': {
    landasanHukum: 'Permendikbudristek No. 22 Tahun 2023 tentang Standar Sarana dan Prasarana pada PAUD, Jenjang Pendidikan Dasar, dan Pendidikan Menengah.',
    tupoksi: [
      'Melaksanakan inventarisasi aset barang milik sekolah, alat olahraga, laboratorium, dan perlengkapan kelas secara berkala.',
      'Menyusun rencana kebutuhan pengadaan, pemeliharaan rutin, serta perbaikan fasilitas ruang belajar dan lapangan olahraga.',
      'Mengatur peminjaman dan jadwal penggunaan fasilitas bersama (lapangan, aula, lab komputer, proyektor).',
      'Memastikan standar keamanan, keselamatan, kebersihan, dan sanitasi lingkungan sekolah (K3 Sekolah).'
    ],
    proker: [
      { program: 'Inventarisasi & Pelabelan Aset Kelas, Lab, dan Alat Olahraga (KIB)', tujuan: 'Tertib administrasi kondisi baik/rusak ringan/rusak berat', indikator: 'Buku inventaris terupdate 100%', jadwal: 'Juli - Agustus', penanggungJawab: 'Wakasek Sarpras & Pengurus Barang', status: 'Terlaksana' },
      { program: 'Perawatan Rutin Lapangan Olahraga, Jaring, Ring & Matras', tujuan: 'Menjamin keamanan siswa saat praktik PJOK dan Ekskul', indikator: 'Peralatan praktik aman dipakai setiap minggu', jadwal: 'Berkala Bulanan', penanggungJawab: 'Wakasek Sarpras & Koordinator PJOK', status: 'Berjalan' },
      { program: 'Pemeliharaan Sanitasi Toilet, Air Bersih & Ruang UKS', tujuan: 'Mendukung sekolah sehat dan nyaman', indikator: 'Kondisi toilet bersih & UKS siap pakai', jadwal: 'Mingguan', penanggungJawab: 'Tim Kebersihan & UKS', status: 'Berjalan' },
      { program: 'Pengadaan & Peremajaan Media Pembelajaran Digital Kelas', tujuan: 'Mendukung integrasi digital dalam Pembelajaran Mendalam', indikator: 'Proyektor/audio kelas berfungsi baik', jadwal: 'Triwulanan', penanggungJawab: 'Wakasek Sarpras & Teknisi', status: 'Terjadwal' }
    ]
  },
  'Humas': {
    landasanHukum: 'Permendikbud No. 75 Tahun 2016 tentang Komite Sekolah & Kebijakan Kemitraan Satuan Pendidikan dengan Masyarakat serta Dunia Usaha/Industri.',
    tupoksi: [
      'Menjalin komunikasi dan kemitraan harmonis antara sekolah, orang tua/wali murid, dan Komite Sekolah.',
      'Mengelola publikasi informasi prestasi, kegiatan sekolah, dan layanan pengaduan masyarakat secara transparan.',
      'Membangun kerja sama eksternal dengan Puskesmas, Kepolisian/Bhabinkamtibmas, instansi olahraga (KONI/Dispora), serta alumni.',
      'Mengoordinasikan kegiatan peringatan hari besar nasional, bakti sosial, dan rapat pleno komite sekolah.'
    ],
    proker: [
      { program: 'Rapat Pleno Komite Sekolah & Sosialisasi Program Tahunan Sekolah', tujuan: 'Menyelaraskan dukungan masyarakat terhadap program sekolah', indikator: 'Berita acara & daftar hadir rapat komite lengkap', jadwal: 'Agustus', penanggungJawab: 'Wakasek Humas & Komite Sekolah', status: 'Terlaksana' },
      { program: 'Penandatanganan MoU Kemitraan Puskesmas (Skrining Kesehatan & UKS)', tujuan: 'Pemeriksaan kesehatan berkala peserta didik', indikator: 'MoU aktif & skrining terlaksana 2x setahun', jadwal: 'September & Maret', penanggungJawab: 'Wakasek Humas & Pembina UKS', status: 'Berjalan' },
      { program: 'Pengelolaan Buletin & Dokumentasi Publikasi Prestasi Sekolah', tujuan: 'Meningkatkan kepercayaan publik terhadap mutu sekolah', indikator: 'Minimal 4 publikasi kegiatan per bulan', jadwal: 'Rutin Mingguan', penanggungJawab: 'Tim Dokumentasi Humas', status: 'Berjalan' },
      { program: 'Forum Temu Alumni & Kemitraan Pengabdian Masyarakat', tujuan: 'Melibatkan alumni untuk inspirasi karier dan dukungan fasilitas', indikator: 'Terlaksana 1x kegiatan berbagi alumni', jadwal: 'April', penanggungJawab: 'Wakasek Humas', status: 'Terjadwal' }
    ]
  }
};
