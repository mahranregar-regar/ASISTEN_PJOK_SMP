import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ActiveNav,
  AppSettings,
  AttendanceRecord,
  EkskulProgram,
  GradeAssessment,
  GuruWaliRecord,
  LkpdData,
  MgmpReport,
  ModulAjarData,
  ProtaProsemItem,
  QuizItem,
  SchoolClass,
  Student,
  TeacherProfile,
  TeachingJournal,
  WakasekData,
  WaliKelasReport
} from '../types';
import {
  BANK_EKSKUL_TEMPLATES,
  BANK_MATERI_REPO,
  BANK_PROKER_WALI_KELAS,
  BANK_WAKASEK_TUPOKSI
} from '../data/curriculumRepo';

interface AppState {
  profile: TeacherProfile;
  settings: AppSettings;
  classes: SchoolClass[];
  students: Student[];
  attendanceRecords: AttendanceRecord[];
  gradeAssessments: GradeAssessment[];
  journals: TeachingJournal[];
  modulList: ModulAjarData[];
  lkpdDraft: LkpdData;
  protaProsem: ProtaProsemItem[];
  quizItems: QuizItem[];
  mgmpReports: MgmpReport[];
  guruWaliRecords: GuruWaliRecord[];
  waliKelasReports: WaliKelasReport[];
  ekskulPrograms: EkskulProgram[];
  wakasekData: WakasekData;
}

const STORAGE_KEY = 'guru_pro_a4_state_v1';

const defaultClasses: SchoolClass[] = [
  { id: 'cls-7a', nama: 'VII-A', tingkat: '7', fase: 'D', tahunAjaran: '2026/2027', waliKelasNama: 'Mahran, S.Pd.', history: [] },
  { id: 'cls-7b', nama: 'VII-B', tingkat: '7', fase: 'D', tahunAjaran: '2026/2027', waliKelasNama: 'Siti Rahma, S.Pd.', history: [] },
  { id: 'cls-8a', nama: 'VIII-A', tingkat: '8', fase: 'D', tahunAjaran: '2026/2027', waliKelasNama: 'Budi Santoso, S.Pd.', history: [] }
];

const defaultStudents: Student[] = [
  { id: 'std-1', nisn: '012345001', nama: 'Ahmad Fauzan Pratama', jenisKelamin: 'L', classId: 'cls-7a' },
  { id: 'std-2', nisn: '012345002', nama: 'Aulia Putri Maharani', jenisKelamin: 'P', classId: 'cls-7a' },
  { id: 'std-3', nisn: '012345003', nama: 'Bagas Adi Nugroho', jenisKelamin: 'L', classId: 'cls-7a' },
  { id: 'std-4', nisn: '012345004', nama: 'Citra Dewi Lestari', jenisKelamin: 'P', classId: 'cls-7a' },
  { id: 'std-5', nisn: '012345005', nama: 'Dimas Rizky Ramadhan', jenisKelamin: 'L', classId: 'cls-7a' },
  { id: 'std-6', nisn: '012345006', nama: 'Fajar Hidayatullah', jenisKelamin: 'L', classId: 'cls-7a' },
  { id: 'std-7', nisn: '012345007', nama: 'Nadia Khairunnisa', jenisKelamin: 'P', classId: 'cls-7b' },
  { id: 'std-8', nisn: '012345008', nama: 'Rafi Akbar Maulana', jenisKelamin: 'L', classId: 'cls-7b' },
  { id: 'std-9', nisn: '012345009', nama: 'Salsabila Azzahra', jenisKelamin: 'P', classId: 'cls-7b' },
  { id: 'std-10', nisn: '012345010', nama: 'Tegar Wijaya Kusuma', jenisKelamin: 'L', classId: 'cls-7b' },
  { id: 'std-11', nisn: '012345011', nama: 'Zahra Amelia Putri', jenisKelamin: 'P', classId: 'cls-8a' },
  { id: 'std-12', nisn: '012345012', nama: 'Ilham Saputra', jenisKelamin: 'L', classId: 'cls-8a' }
];

const firstRepo = BANK_MATERI_REPO[0];
const todayStr = new Date().toISOString().slice(0, 10);

const initialState: AppState = {
  profile: {
    nama: 'Mahran, S.Pd.',
    nip: '199208152020121008',
    nuptk: '4147770671130042',
    pangkatGolongan: 'Penata Muda Tk. I / III.b',
    jabatan: 'Guru PJOK & Koordinator Ekstrakurikuler',
    mapel: 'Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK)',
    sekolah: 'SMP NEGERI 1 NUSANTARA',
    npsn: '20109988',
    dinasPendidikan: 'PEMERINTAH KABUPATEN · DINAS PENDIDIKAN DAN KEBUDAYAAN',
    kabupatenKota: 'Kabupaten Nusantara',
    alamatSekolah: 'Jl. Merdeka Sport Center No. 12, Kec. Tengah',
    emailSekolah: 'info@smpn1nusantara.sch.id',
    teleponSekolah: '(021) 5543210',
    kepalaSekolah: 'Drs. H. Hendra Wijaya, M.Pd.',
    nipKepalaSekolah: '196904121995121003',
    tahunAjaran: '2026/2027',
    semesterAktif: 'Ganjil',
    kotaTanggal: 'Nusantara',
    fotoProfilBase64: '',
    logoKabupatenBase64: '',
    logoSekolahBase64: ''
  },
  settings: {
    accentColor: 'emerald',
    fontPairing: 'outfit',
    darkMode: false
  },
  classes: defaultClasses,
  students: defaultStudents,
  attendanceRecords: [
    {
      id: `att-cls-7a-${todayStr}`,
      date: todayStr,
      classId: 'cls-7a',
      classNameSnapshot: 'VII-A',
      tahunAjaranSnapshot: '2026/2027',
      records: {
        'std-1': 'H',
        'std-2': 'H',
        'std-3': 'H',
        'std-4': 'S',
        'std-5': 'H',
        'std-6': 'H'
      },
      note: 'Pembelajaran praktik di lapangan utama'
    }
  ],
  gradeAssessments: [
    {
      id: 'grd-init-1',
      date: todayStr,
      classId: 'cls-7a',
      classNameSnapshot: 'VII-A',
      tahunAjaranSnapshot: '2026/2027',
      semester: 'Ganjil',
      judulPenilaian: 'Praktik Passing & Kontrol Sepak Bola',
      materi: firstRepo.judul,
      scores: {
        'std-1': 88,
        'std-2': 90,
        'std-3': 85,
        'std-4': 82,
        'std-5': 92,
        'std-6': 86
      }
    }
  ],
  journals: [
    {
      id: 'jrn-init-1',
      date: todayStr,
      classId: 'cls-7a',
      classNameSnapshot: 'VII-A',
      tahunAjaranSnapshot: '2026/2027',
      jamKe: '1 - 2',
      semester: 'Ganjil',
      materi: firstRepo.judul,
      tujuanPembelajaran: firstRepo.tpList[0],
      aktivitas: firstRepo.pertemuanTemplates[0].mengaplikasi,
      metode: 'Pembelajaran Mendalam · TGfU',
      catatan: 'Siswa antusias dalam permainan kecil 5v5; perlu penguatan kontrol telapak kaki.',
      absentStudents: []
    }
  ],
  modulList: [],
  lkpdDraft: {
    id: 'lkpd-1',
    materi: firstRepo.judul,
    mapel: firstRepo.mapel,
    fase: 'D',
    kelas: 'VII-A',
    semester: 'Ganjil',
    sportKey: firstRepo.sportKey,
    showCourtDiagram: true,
    galleryImages: [],
    tujuan: firstRepo.lkpdTemplate.tujuan,
    petunjuk: [...firstRepo.lkpdTemplate.petunjuk],
    alatBahan: [...firstRepo.lkpdTemplate.alatBahan],
    aktivitas: firstRepo.lkpdTemplate.aktivitas.map((a) => ({ ...a })),
    pertanyaanRefleksi: [...firstRepo.lkpdTemplate.pertanyaanRefleksi]
  },
  protaProsem: BANK_MATERI_REPO.slice(0, 6).map((item, idx) => ({
    id: `pp-${idx + 1}`,
    semester: idx < 3 ? 'Ganjil' : 'Genap',
    fase: 'D',
    kelas: 'VII',
    materi: item.judul,
    tpRingkas: item.tpList[0],
    jp: item.jpDefault,
    bulanMinggu: idx < 3 ? [`Jul-M${idx + 2}`, `Ags-M${idx + 1}`] : [`Jan-M${idx}`, `Feb-M${idx - 1}`]
  })),
  quizItems: firstRepo.bankSoal.map((s, idx) => ({
    id: `q-${idx + 1}`,
    type: s.type,
    materi: firstRepo.judul,
    pertanyaan: s.pertanyaan,
    opsi: [...s.opsi],
    kunciJawaban: s.kunciJawaban,
    skor: s.skor
  })),
  mgmpReports: [
    {
      id: 'mgmp-1',
      tanggal: todayStr,
      tempat: 'SMP Negeri 1 Nusantara',
      tema: 'Implementasi Pembelajaran Mendalam & 8 Dimensi Profil Lulusan pada Mapel PJOK',
      pemateri: 'Tim Pengembang Kurikulum MGMP Kabupaten',
      agenda: '1. Pembukaan & Pengarahan Pengawas\n2. Bedah CP & TP Pembelajaran Mendalam\n3. Praktik Penyusunan Modul Ajar & LKPD 1 Lembar\n4. Rencana Tindak Lanjut',
      hasilPembahasan: 'Disepakati penggunaan kerangka Memahami-Mengaplikasi-Merefleksi pada seluruh modul ajar PJOK semester berjalan serta standarisasi rubrik penilaian autentik 1-4.',
      tindakLanjut: 'Setiap guru mengunggah minimal 1 Modul Ajar dan LKPD praktik ke forum MGMP pada pertemuan berikutnya.',
      peserta: ['Mahran, S.Pd.', 'Budi Santoso, S.Pd.', 'Rina Marlina, S.Pd.', 'Dedi Kurniawan, S.Or.']
    }
  ],
  guruWaliRecords: [],
  waliKelasReports: [
    {
      id: 'wk-1',
      classId: 'cls-7a',
      classNameSnapshot: 'VII-A',
      tahunAjaranSnapshot: '2026/2027',
      bulan: 'Agustus 2026',
      programKerja: BANK_PROKER_WALI_KELAS.map((p, i) => ({ ...p, id: `wk-pk-${i + 1}` })),
      catatanPembinaan: 'Suasana belajar kelas VII-A kondusif. Perlu perhatian kehadiran pada jam pertama setiap hari Senin.',
      tindakLanjut: 'Komunikasi ringan dengan wali murid terkait persiapan berangkat sekolah lebih awal.'
    }
  ],
  ekskulPrograms: [
    {
      id: 'eks-futsal',
      cabang: 'Futsal',
      pembina: 'Mahran, S.Pd.',
      jadwal: BANK_EKSKUL_TEMPLATES['Futsal'].jadwalDefault,
      tujuan: BANK_EKSKUL_TEMPLATES['Futsal'].tujuan,
      memberIds: ['std-1', 'std-3', 'std-5', 'std-8', 'std-12'],
      proker: BANK_EKSKUL_TEMPLATES['Futsal'].proker.map((p, i) => ({ ...p, id: `eks-pk-${i + 1}` })),
      sessions: []
    }
  ],
  wakasekData: {
    bidang: 'Kurikulum',
    tahunAjaran: '2026/2027',
    landasanHukum: BANK_WAKASEK_TUPOKSI['Kurikulum'].landasanHukum,
    tupoksi: [...BANK_WAKASEK_TUPOKSI['Kurikulum'].tupoksi],
    proker: BANK_WAKASEK_TUPOKSI['Kurikulum'].proker.map((p, i) => ({ ...p, id: `wak-${i + 1}` })),
    laporanPelaksanaan: 'Pelaksanaan program kurikulum berjalan sesuai kalender pendidikan. Perangkat Pembelajaran Mendalam telah disosialisasikan kepada seluruh dewan guru.'
  }
};

interface AppContextValue {
  state: AppState;
  activeNav: ActiveNav;
  setActiveNav: (nav: ActiveNav) => void;
  updateProfile: (patch: Partial<TeacherProfile>) => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  setClasses: React.Dispatch<React.SetStateAction<SchoolClass[]>>;
  renameClass: (classId: string, newName: string, newTingkat?: string, newTahunAjaran?: string) => void;
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  saveAttendance: (record: AttendanceRecord) => void;
  setGradeAssessments: React.Dispatch<React.SetStateAction<GradeAssessment[]>>;
  setJournals: React.Dispatch<React.SetStateAction<TeachingJournal[]>>;
  setModulList: React.Dispatch<React.SetStateAction<ModulAjarData[]>>;
  setLkpdDraft: React.Dispatch<React.SetStateAction<LkpdData>>;
  setProtaProsem: React.Dispatch<React.SetStateAction<ProtaProsemItem[]>>;
  setQuizItems: React.Dispatch<React.SetStateAction<QuizItem[]>>;
  setMgmpReports: React.Dispatch<React.SetStateAction<MgmpReport[]>>;
  setGuruWaliRecords: React.Dispatch<React.SetStateAction<GuruWaliRecord[]>>;
  setWaliKelasReports: React.Dispatch<React.SetStateAction<WaliKelasReport[]>>;
  setEkskulPrograms: React.Dispatch<React.SetStateAction<EkskulProgram[]>>;
  setWakasekData: React.Dispatch<React.SetStateAction<WakasekData>>;
  exportBackupJson: () => void;
  importBackupJson: (jsonText: string) => boolean;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeNav, setActiveNav] = useState<ActiveNav>('beranda');
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...initialState,
          ...parsed,
          profile: { ...initialState.profile, ...(parsed.profile || {}) },
          settings: { ...initialState.settings, ...(parsed.settings || {}) },
          gradeAssessments: parsed.gradeAssessments || initialState.gradeAssessments
        };
      }
    } catch {
      // Fallback to initial state
    }
    return initialState;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-accent', state.settings.accentColor);
    root.setAttribute('data-font', state.settings.fontPairing);
    if (state.settings.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.settings]);

  const updateProfile = (patch: Partial<TeacherProfile>) => {
    setState((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
  };

  const updateSettings = (patch: Partial<AppSettings>) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }));
  };

  const setClasses: React.Dispatch<React.SetStateAction<SchoolClass[]>> = (updater) => {
    setState((prev) => ({
      ...prev,
      classes: typeof updater === 'function' ? updater(prev.classes) : updater
    }));
  };

  const renameClass = (classId: string, newName: string, newTingkat?: string, newTahunAjaran?: string) => {
    setState((prev) => {
      const targetClass = prev.classes.find((c) => c.id === classId);
      if (!targetClass) return prev;
      const oldNama = targetClass.nama;
      const oldTingkat = targetClass.tingkat;
      const oldTA = targetClass.tahunAjaran;
      const changedAt = new Date().toISOString().slice(0, 10);

      return {
        ...prev,
        classes: prev.classes.map((c) =>
          c.id === classId
            ? {
                ...c,
                nama: newName.trim() || c.nama,
                tingkat: newTingkat !== undefined ? newTingkat : c.tingkat,
                tahunAjaran: newTahunAjaran !== undefined ? newTahunAjaran : c.tahunAjaran,
                history: [
                  ...(c.history || []),
                  { nama: oldNama, tingkat: oldTingkat, tahunAjaran: oldTA, changedAt }
                ]
              }
            : c
        ),
        // Stamp old class snapshot onto existing records so historical data stays intact and labeled
        attendanceRecords: prev.attendanceRecords.map((att) =>
          att.classId === classId && !att.classNameSnapshot
            ? { ...att, classNameSnapshot: oldNama, tahunAjaranSnapshot: oldTA }
            : att
        ),
        gradeAssessments: prev.gradeAssessments.map((grd) =>
          grd.classId === classId && !grd.classNameSnapshot
            ? { ...grd, classNameSnapshot: oldNama, tahunAjaranSnapshot: oldTA }
            : grd
        ),
        journals: prev.journals.map((jrn) =>
          jrn.classId === classId && !jrn.classNameSnapshot
            ? { ...jrn, classNameSnapshot: oldNama, tahunAjaranSnapshot: oldTA }
            : jrn
        ),
        waliKelasReports: prev.waliKelasReports.map((wk) =>
          wk.classId === classId && !wk.classNameSnapshot
            ? { ...wk, classNameSnapshot: oldNama, tahunAjaranSnapshot: oldTA }
            : wk
        )
      };
    });
  };

  const setStudents: React.Dispatch<React.SetStateAction<Student[]>> = (updater) => {
    setState((prev) => ({
      ...prev,
      students: typeof updater === 'function' ? updater(prev.students) : updater
    }));
  };

  const saveAttendance = (record: AttendanceRecord) => {
    setState((prev) => {
      const cls = prev.classes.find((c) => c.id === record.classId);
      const enriched: AttendanceRecord = {
        ...record,
        classNameSnapshot: record.classNameSnapshot || cls?.nama,
        tahunAjaranSnapshot: record.tahunAjaranSnapshot || cls?.tahunAjaran
      };
      const idx = prev.attendanceRecords.findIndex(
        (r) => r.classId === enriched.classId && r.date === enriched.date
      );
      if (idx >= 0) {
        const next = [...prev.attendanceRecords];
        next[idx] = enriched;
        return { ...prev, attendanceRecords: next };
      }
      return { ...prev, attendanceRecords: [enriched, ...prev.attendanceRecords] };
    });
  };

  const setGradeAssessments: React.Dispatch<React.SetStateAction<GradeAssessment[]>> = (updater) => {
    setState((prev) => ({
      ...prev,
      gradeAssessments: typeof updater === 'function' ? updater(prev.gradeAssessments) : updater
    }));
  };

  const setJournals: React.Dispatch<React.SetStateAction<TeachingJournal[]>> = (updater) => {
    setState((prev) => ({
      ...prev,
      journals: typeof updater === 'function' ? updater(prev.journals) : updater
    }));
  };

  const setModulList: React.Dispatch<React.SetStateAction<ModulAjarData[]>> = (updater) => {
    setState((prev) => ({
      ...prev,
      modulList: typeof updater === 'function' ? updater(prev.modulList) : updater
    }));
  };

  const setLkpdDraft: React.Dispatch<React.SetStateAction<LkpdData>> = (updater) => {
    setState((prev) => ({
      ...prev,
      lkpdDraft: typeof updater === 'function' ? updater(prev.lkpdDraft) : updater
    }));
  };

  const setProtaProsem: React.Dispatch<React.SetStateAction<ProtaProsemItem[]>> = (updater) => {
    setState((prev) => ({
      ...prev,
      protaProsem: typeof updater === 'function' ? updater(prev.protaProsem) : updater
    }));
  };

  const setQuizItems: React.Dispatch<React.SetStateAction<QuizItem[]>> = (updater) => {
    setState((prev) => ({
      ...prev,
      quizItems: typeof updater === 'function' ? updater(prev.quizItems) : updater
    }));
  };

  const setMgmpReports: React.Dispatch<React.SetStateAction<MgmpReport[]>> = (updater) => {
    setState((prev) => ({
      ...prev,
      mgmpReports: typeof updater === 'function' ? updater(prev.mgmpReports) : updater
    }));
  };

  const setGuruWaliRecords: React.Dispatch<React.SetStateAction<GuruWaliRecord[]>> = (updater) => {
    setState((prev) => ({
      ...prev,
      guruWaliRecords: typeof updater === 'function' ? updater(prev.guruWaliRecords) : updater
    }));
  };

  const setWaliKelasReports: React.Dispatch<React.SetStateAction<WaliKelasReport[]>> = (updater) => {
    setState((prev) => ({
      ...prev,
      waliKelasReports: typeof updater === 'function' ? updater(prev.waliKelasReports) : updater
    }));
  };

  const setEkskulPrograms: React.Dispatch<React.SetStateAction<EkskulProgram[]>> = (updater) => {
    setState((prev) => ({
      ...prev,
      ekskulPrograms: typeof updater === 'function' ? updater(prev.ekskulPrograms) : updater
    }));
  };

  const setWakasekData: React.Dispatch<React.SetStateAction<WakasekData>> = (updater) => {
    setState((prev) => ({
      ...prev,
      wakasekData: typeof updater === 'function' ? updater(prev.wakasekData) : updater
    }));
  };

  const exportBackupJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-asisten-pjok-smp-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importBackupJson = (jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText);
      if (!parsed || !parsed.profile) return false;
      setState({ ...initialState, ...parsed });
      return true;
    } catch {
      return false;
    }
  };

  const resetAllData = () => {
    setState(initialState);
  };

  return (
    <AppContext.Provider
      value={{
        state,
        activeNav,
        setActiveNav,
        updateProfile,
        updateSettings,
        setClasses,
        renameClass,
        setStudents,
        saveAttendance,
        setGradeAssessments,
        setJournals,
        setModulList,
        setLkpdDraft,
        setProtaProsem,
        setQuizItems,
        setMgmpReports,
        setGuruWaliRecords,
        setWaliKelasReports,
        setEkskulPrograms,
        setWakasekData,
        exportBackupJson,
        importBackupJson,
        resetAllData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
