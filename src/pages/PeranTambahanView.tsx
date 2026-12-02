import React, { useMemo, useState } from 'react';
import { Eye, FileSpreadsheet, Plus, Sparkles, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  BANK_EKSKUL_TEMPLATES,
  BANK_PENDAMPINGAN_GURU_WALI,
  BANK_PROKER_WALI_KELAS,
  BANK_WAKASEK_TUPOKSI
} from '../data/curriculumRepo';
import { EkskulProgram, GuruWaliRecord, WakasekBidang } from '../types';
import { exportToExcel, PdfExportOptions } from '../utils/exportUtils';
import { DocumentPreviewModal } from '../components/DocumentPreviewModal';

type PeranTab = 'guru-wali' | 'wali-kelas' | 'ekskul' | 'wakasek';

export const PeranTambahanView: React.FC = () => {
  const {
    state,
    setGuruWaliRecords,
    setWaliKelasReports,
    setEkskulPrograms,
    setWakasekData
  } = useApp();
  const { profile, classes, students, guruWaliRecords, waliKelasReports, ekskulPrograms, wakasekData } = state;

  const [activeTab, setActiveTab] = useState<PeranTab>('guru-wali');
  const [previewState, setPreviewState] = useState<{
    pdf: PdfExportOptions;
    onExcel?: () => void;
  } | null>(null);

  // === 1. GURU WALI STATE ===
  const [gwTanggal, setGwTanggal] = useState<string>(new Date().toISOString().slice(0, 10));
  const [gwSelectedStudents, setGwSelectedStudents] = useState<string[]>([]);
  const [gwKategori, setGwKategori] = useState<string>(BANK_PENDAMPINGAN_GURU_WALI[0].kategori);
  const [gwDeskripsi, setGwDeskripsi] = useState<string>(BANK_PENDAMPINGAN_GURU_WALI[0].deskripsi);
  const [gwTindakLanjut, setGwTindakLanjut] = useState<string>(BANK_PENDAMPINGAN_GURU_WALI[0].tindakLanjut);

  const handleSelectPendampinganTemplate = (kategori: string) => {
    setGwKategori(kategori);
    const tpl = BANK_PENDAMPINGAN_GURU_WALI.find((t) => t.kategori === kategori);
    if (tpl) {
      setGwDeskripsi(tpl.deskripsi);
      setGwTindakLanjut(tpl.tindakLanjut);
    }
  };

  const toggleGwStudent = (id: string) => {
    setGwSelectedStudents((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleAddGuruWali = (e: React.FormEvent) => {
    e.preventDefault();
    if (gwSelectedStudents.length === 0) return;
    const studentSnapshots: Record<string, string> = {};
    gwSelectedStudents.forEach((id) => {
      const st = students.find((s) => s.id === id);
      const cl = classes.find((c) => c.id === st?.classId);
      if (st) {
        studentSnapshots[id] = `${st.nama} (${cl?.nama || '-'})`;
      }
    });
    const rec: GuruWaliRecord = {
      id: `gw-${Date.now()}`,
      tanggal: gwTanggal,
      studentIds: gwSelectedStudents,
      studentSnapshots,
      tahunAjaranSnapshot: profile.tahunAjaran,
      kategoriPendampingan: gwKategori,
      deskripsiKegiatan: gwDeskripsi,
      hasilTindakLanjut: gwTindakLanjut
    };
    setGuruWaliRecords((prev) => [rec, ...prev]);
    setGwSelectedStudents([]);
  };

  // === 2. WALI KELAS STATE ===
  const [wkClassId, setWkClassId] = useState<string>(classes[0]?.id || '');
  const activeWkReport = useMemo(() => {
    const cls = classes.find((c) => c.id === wkClassId);
    return (
      waliKelasReports.find((r) => r.classId === wkClassId) || {
        id: `wk-${wkClassId}`,
        classId: wkClassId,
        classNameSnapshot: cls?.nama || '-',
        tahunAjaranSnapshot: cls?.tahunAjaran || profile.tahunAjaran,
        bulan: 'Semester Berjalan',
        programKerja: BANK_PROKER_WALI_KELAS.map((p, i) => ({ ...p, id: `wk-auto-${i}` })),
        catatanPembinaan: 'Kondisi kelas kondusif dan pembiasaan pagi berjalan tertib.',
        tindakLanjut: 'Koordinasi rutin dengan guru mata pelajaran dan orang tua siswa.'
      }
    );
  }, [waliKelasReports, wkClassId, classes, profile.tahunAjaran]);

  const updateActiveWkReport = (patch: Partial<typeof activeWkReport>) => {
    const cls = classes.find((c) => c.id === wkClassId);
    setWaliKelasReports((prev) => {
      const idx = prev.findIndex((r) => r.classId === wkClassId);
      const updated = {
        ...activeWkReport,
        classNameSnapshot: cls?.nama || activeWkReport.classNameSnapshot,
        tahunAjaranSnapshot: cls?.tahunAjaran || activeWkReport.tahunAjaranSnapshot,
        ...patch
      };
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = updated;
        return next;
      }
      return [updated, ...prev];
    });
  };

  // === 3. EKSKUL STATE ===
  const [selectedEkskulId, setSelectedEkskulId] = useState<string>(ekskulPrograms[0]?.id || '');
  const [newEkskulCabang, setNewEkskulCabang] = useState<string>('Bola Voli');
  const [sessionDate, setSessionDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [sessionMateri, setSessionMateri] = useState<string>('Latihan Teknik Dasar & Game Taktis');
  const [sessionCatatan, setSessionCatatan] = useState<string>('Latihan berjalan tertib dan penuh semangat.');
  const [sessionStatuses, setSessionStatuses] = useState<Record<string, 'H' | 'I' | 'A'>>({});

  const activeEkskul = ekskulPrograms.find((e) => e.id === selectedEkskulId) || ekskulPrograms[0];

  const handleAddEkskulProgram = () => {
    const tpl = BANK_EKSKUL_TEMPLATES[newEkskulCabang] || BANK_EKSKUL_TEMPLATES['Futsal'];
    const created: EkskulProgram = {
      id: `eks-${Date.now()}`,
      cabang: newEkskulCabang,
      pembina: profile.nama,
      jadwal: tpl.jadwalDefault,
      tujuan: tpl.tujuan,
      memberIds: [],
      proker: tpl.proker.map((p, i) => ({ ...p, id: `eks-pk-${Date.now()}-${i}` })),
      sessions: []
    };
    setEkskulPrograms((prev) => [...prev, created]);
    setSelectedEkskulId(created.id);
  };

  const handleAutoProkerEkskul = () => {
    if (!activeEkskul) return;
    const tpl = BANK_EKSKUL_TEMPLATES[activeEkskul.cabang] || BANK_EKSKUL_TEMPLATES['Futsal'];
    setEkskulPrograms((prev) =>
      prev.map((e) =>
        e.id === activeEkskul.id
          ? {
              ...e,
              tujuan: tpl.tujuan,
              jadwal: tpl.jadwalDefault,
              proker: tpl.proker.map((p, i) => ({ ...p, id: `eks-pk-${Date.now()}-${i}` }))
            }
          : e
      )
    );
  };

  const toggleEkskulMember = (studentId: string) => {
    if (!activeEkskul) return;
    setEkskulPrograms((prev) =>
      prev.map((e) =>
        e.id === activeEkskul.id
          ? {
              ...e,
              memberIds: e.memberIds.includes(studentId)
                ? e.memberIds.filter((id) => id !== studentId)
                : [...e.memberIds, studentId]
            }
          : e
      )
    );
  };

  const handleSaveEkskulSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeEkskul) return;
    const hadirIds: string[] = [];
    const izinIds: string[] = [];
    const alpaIds: string[] = [];
    activeEkskul.memberIds.forEach((sid) => {
      const st = sessionStatuses[sid] || 'H';
      if (st === 'H') hadirIds.push(sid);
      else if (st === 'I') izinIds.push(sid);
      else alpaIds.push(sid);
    });

    setEkskulPrograms((prev) =>
      prev.map((ex) =>
        ex.id === activeEkskul.id
          ? {
              ...ex,
              sessions: [
                {
                  id: `ses-${Date.now()}`,
                  tanggal: sessionDate,
                  materiLatihan: sessionMateri,
                  catatan: sessionCatatan,
                  hadirIds,
                  izinIds,
                  alpaIds
                },
                ...ex.sessions
              ]
            }
          : ex
      )
    );
  };

  // === 4. WAKASEK STATE ===
  const handleChangeWakasekBidang = (bidang: WakasekBidang) => {
    const bank = BANK_WAKASEK_TUPOKSI[bidang];
    setWakasekData({
      bidang,
      tahunAjaran: profile.tahunAjaran,
      landasanHukum: bank.landasanHukum,
      tupoksi: [...bank.tupoksi],
      proker: bank.proker.map((p, i) => ({ ...p, id: `wak-${Date.now()}-${i}` })),
      laporanPelaksanaan: `Program kerja Wakasek Bidang ${bidang} Tahun Ajaran ${profile.tahunAjaran} telah disusun mengacu pada regulasi pendidikan nasional yang berlaku.`
    });
  };

  // === EXPORT HANDLERS ===
  const exportGuruWaliExcel = () =>
    exportToExcel('Laporan-Guru-Wali.xlsx', [
      {
        sheetName: 'Guru Wali',
        title: 'LAPORAN PENDAMPINGAN GURU WALI',
        profile,
        headers: ['Tanggal', 'Tahun Ajaran', 'Siswa Binaan', 'Kategori', 'Kegiatan', 'Tindak Lanjut'],
        rows: guruWaliRecords.map((r) => [
          r.tanggal,
          r.tahunAjaranSnapshot || profile.tahunAjaran,
          r.studentIds
            .map((id) => {
              if (r.studentSnapshots?.[id]) return r.studentSnapshots[id];
              const s = students.find((st) => st.id === id);
              const c = classes.find((cl) => cl.id === s?.classId);
              return s ? `${s.nama} (${c?.nama || '-'})` : id;
            })
            .join(', '),
          r.kategoriPendampingan,
          r.deskripsiKegiatan,
          r.hasilTindakLanjut
        ])
      }
    ]);

  const openGuruWaliPreview = () =>
    setPreviewState({
      onExcel: exportGuruWaliExcel,
      pdf: {
        filename: `Laporan-Guru-Wali-${profile.nama.replace(/\s+/g, '-')}.pdf`,
        docTitle: 'PROGRAM & LAPORAN PENDAMPINGAN GURU WALI',
        docSubtitle: `Tahun Ajaran ${profile.tahunAjaran} · Semester ${profile.semesterAktif}`,
        profile,
        tables: [
          {
            head: ['Tanggal', 'Siswa Binaan', 'Kategori Pendampingan', 'Deskripsi Kegiatan', 'Hasil / Tindak Lanjut'],
            body: guruWaliRecords.map((r) => [
              r.tahunAjaranSnapshot ? `${r.tanggal}\n(${r.tahunAjaranSnapshot})` : r.tanggal,
              r.studentIds
                .map((id) => {
                  if (r.studentSnapshots?.[id]) return r.studentSnapshots[id];
                  const s = students.find((st) => st.id === id);
                  const c = classes.find((cl) => cl.id === s?.classId);
                  return s ? `${s.nama} (${c?.nama || '-'})` : id;
                })
                .join(', '),
              r.kategoriPendampingan,
              r.deskripsiKegiatan,
              r.hasilTindakLanjut
            ])
          }
        ]
      }
    });

  const exportWaliKelasExcel = () => {
    const cls = classes.find((c) => c.id === wkClassId);
    exportToExcel(`Wali-Kelas-${cls?.nama || 'Kelas'}.xlsx`, [
      {
        sheetName: 'Program Kerja',
        title: `PROGRAM KERJA WALI KELAS ${cls?.nama || ''}`,
        profile,
        headers: ['No', 'Program', 'Target', 'Waktu', 'Status'],
        rows: activeWkReport.programKerja.map((p, i) => [i + 1, p.program, p.target, p.waktu, p.status])
      }
    ]);
  };

  const openWaliKelasPreview = () => {
    const cls = classes.find((c) => c.id === wkClassId);
    const clsStudents = students.filter((s) => s.classId === wkClassId);
    setPreviewState({
      onExcel: exportWaliKelasExcel,
      pdf: {
        filename: `Program-Laporan-Wali-Kelas-${cls?.nama || 'Kelas'}.pdf`,
        docTitle: `PROGRAM KERJA & LAPORAN WALI KELAS ${cls?.nama || ''}`,
        docSubtitle: `Tahun Ajaran ${profile.tahunAjaran} · Jumlah Siswa: ${clsStudents.length}`,
        profile,
        sections: [
          { heading: 'Catatan Pembinaan Kelas', content: activeWkReport.catatanPembinaan },
          { heading: 'Rencana Tindak Lanjut', content: activeWkReport.tindakLanjut }
        ],
        tables: [
          {
            title: 'Program Kerja Wali Kelas',
            head: ['No', 'Program Kerja', 'Target Capaian', 'Waktu', 'Status'],
            body: activeWkReport.programKerja.map((p, i) => [i + 1, p.program, p.target, p.waktu, p.status])
          },
          {
            title: `Daftar Siswa Binaan Kelas ${cls?.nama || ''}`,
            head: ['No', 'NISN', 'Nama Siswa', 'L/P'],
            body: clsStudents.map((s, i) => [i + 1, s.nisn, s.nama, s.jenisKelamin])
          }
        ]
      }
    });
  };

  const exportEkskulExcel = () => {
    if (!activeEkskul) return;
    exportToExcel(`Ekskul-${activeEkskul.cabang}.xlsx`, [
      {
        sheetName: 'Program Kerja',
        title: `PROGRAM KERJA EKSKUL ${activeEkskul.cabang}`,
        profile,
        headers: ['No', 'Kegiatan', 'Bulan', 'Sasaran', 'Keterangan'],
        rows: activeEkskul.proker.map((p, i) => [i + 1, p.kegiatan, p.bulan, p.sasaran, p.keterangan])
      },
      {
        sheetName: 'Daftar Hadir',
        title: `DAFTAR HADIR PERTEMUAN EKSKUL ${activeEkskul.cabang}`,
        profile,
        headers: ['Tanggal', 'Materi Latihan', 'Jumlah Hadir', 'Jumlah Izin', 'Jumlah Alpa', 'Catatan'],
        rows: activeEkskul.sessions.map((s) => [s.tanggal, s.materiLatihan, s.hadirIds.length, s.izinIds.length, s.alpaIds.length, s.catatan])
      }
    ]);
  };

  const openEkskulPreview = () => {
    if (!activeEkskul) return;
    setPreviewState({
      onExcel: exportEkskulExcel,
      pdf: {
        filename: `Ekskul-${activeEkskul.cabang.replace(/\s+/g, '-')}.pdf`,
        docTitle: `PROGRAM KERJA & DAFTAR HADIR EKSTRAKURIKULER ${activeEkskul.cabang.toUpperCase()}`,
        docSubtitle: `Jadwal: ${activeEkskul.jadwal} · Tahun Ajaran ${profile.tahunAjaran}`,
        profile,
        sections: [{ heading: 'Tujuan Pembinaan', content: activeEkskul.tujuan }],
        tables: [
          {
            title: 'Program Kerja Ekstrakurikuler',
            head: ['No', 'Kegiatan', 'Bulan', 'Sasaran', 'Keterangan'],
            body: activeEkskul.proker.map((p, i) => [i + 1, p.kegiatan, p.bulan, p.sasaran, p.keterangan])
          },
          {
            title: 'Daftar Anggota Terdaftar',
            head: ['No', 'Nama Siswa', 'Asal Kelas', 'L/P'],
            body: activeEkskul.memberIds.map((id, i) => {
              const s = students.find((st) => st.id === id);
              const c = classes.find((cl) => cl.id === s?.classId);
              return [i + 1, s?.nama || '-', c?.nama || '-', s?.jenisKelamin || '-'];
            })
          },
          {
            title: 'Rekap Pertemuan & Kehadiran Ekskul',
            head: ['Tanggal', 'Materi Latihan', 'Hadir', 'Izin', 'Alpa', 'Catatan'],
            body: activeEkskul.sessions.map((ses) => [
              ses.tanggal,
              ses.materiLatihan,
              ses.hadirIds.length,
              ses.izinIds.length,
              ses.alpaIds.length,
              ses.catatan
            ])
          }
        ]
      }
    });
  };

  const exportWakasekExcel = () =>
    exportToExcel(`Wakasek-${wakasekData.bidang}.xlsx`, [
      {
        sheetName: `Proker ${wakasekData.bidang}`,
        title: `PROGRAM KERJA WAKASEK BIDANG ${wakasekData.bidang}`,
        profile,
        headers: ['No', 'Program', 'Tujuan', 'Indikator', 'Jadwal', 'Penanggung Jawab', 'Status'],
        rows: wakasekData.proker.map((p, i) => [i + 1, p.program, p.tujuan, p.indikator, p.jadwal, p.penanggungJawab, p.status])
      }
    ]);

  const openWakasekPreview = () =>
    setPreviewState({
      onExcel: exportWakasekExcel,
      pdf: {
        filename: `Program-Wakasek-${wakasekData.bidang.replace(/\s+/g, '-')}.pdf`,
        docTitle: `PROGRAM KERJA & LAPORAN WAKIL KEPALA SEKOLAH BIDANG ${wakasekData.bidang.toUpperCase()}`,
        docSubtitle: `Tahun Ajaran ${wakasekData.tahunAjaran}`,
        profile,
        sections: [
          { heading: '1. Landasan Hukum / Peraturan yang Berlaku', content: wakasekData.landasanHukum },
          { heading: '2. Tugas Pokok dan Fungsi (Tupoksi)', content: wakasekData.tupoksi.map((t, i) => `${i + 1}. ${t}`) },
          { heading: '4. Laporan Pelaksanaan Program', content: wakasekData.laporanPelaksanaan }
        ],
        tables: [
          {
            title: '3. Matriks Program Kerja Tahunan',
            head: ['No', 'Program Kerja', 'Tujuan', 'Indikator', 'Jadwal', 'Status'],
            body: wakasekData.proker.map((p, i) => [i + 1, p.program, p.tujuan, p.indikator, p.jadwal, p.status])
          }
        ]
      }
    });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Administrasi Tugas Tambahan Guru
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Kelola dokumen Guru Wali, Wali Kelas, Pembina/Pelatih Ekstrakurikuler, dan Wakil Kepala Sekolah siap ekspor PDF A4 & Excel.
        </p>
      </div>

      {/* Role Selector Tabs (Tanpa Pembina OSIS) */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl w-fit">
        {[
          { id: 'guru-wali' as const, label: 'Guru Wali' },
          { id: 'wali-kelas' as const, label: 'Wali Kelas' },
          { id: 'ekskul' as const, label: 'Pembina / Pelatih Ekskul' },
          { id: 'wakasek' as const, label: 'Wakil Kepala Sekolah' }
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              activeTab === t.id
                ? 'accent-bg text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: GURU WALI */}
      {activeTab === 'guru-wali' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              Pendampingan Guru Wali (Pilih Siswa di Tiap Kelas)
            </h2>
            <div className="flex gap-2">
              <button type="button" onClick={exportGuruWaliExcel} className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white flex items-center gap-1.5">
                <FileSpreadsheet className="w-4 h-4" /> Excel
              </button>
              <button type="button" onClick={openGuruWaliPreview} className="px-4 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1.5">
                <Eye className="w-4 h-4" /> Pratinjau & PDF A4
              </button>
            </div>
          </div>

          <form onSubmit={handleAddGuruWali} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Pilih Siswa Binaan dari Semua Kelas ({gwSelectedStudents.length} dipilih)
                </label>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {classes.map((cls) => {
                  const clsStudents = students.filter((s) => s.classId === cls.id);
                  return (
                    <div key={cls.id} className="border border-slate-200 dark:border-slate-800 rounded-lg p-3 space-y-1.5">
                      <p className="font-display font-bold text-xs accent-text">Kelas {cls.nama}</p>
                      <div className="max-h-36 overflow-y-auto space-y-1">
                        {clsStudents.map((s) => (
                          <label key={s.id} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={gwSelectedStudents.includes(s.id)}
                              onChange={() => toggleGwStudent(s.id)}
                            />
                            <span className="truncate">{s.nama}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Tanggal Pendampingan</label>
                <input
                  type="date"
                  value={gwTanggal}
                  onChange={(e) => setGwTanggal(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono-tabular"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  Pilih Kegiatan Pendampingan Otomatis
                </label>
                <select
                  value={gwKategori}
                  onChange={(e) => handleSelectPendampinganTemplate(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                >
                  {BANK_PENDAMPINGAN_GURU_WALI.map((item) => (
                    <option key={item.kategori} value={item.kategori}>{item.kategori}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Deskripsi Kegiatan Pendampingan</label>
                <textarea
                  rows={2}
                  value={gwDeskripsi}
                  onChange={(e) => setGwDeskripsi(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Hasil & Tindak Lanjut</label>
                <textarea
                  rows={2}
                  value={gwTindakLanjut}
                  onChange={(e) => setGwTindakLanjut(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button type="submit" className="px-4 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1.5">
                <Plus className="w-4 h-4" />
                Simpan Catatan Guru Wali
              </button>
            </div>
          </form>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
            {guruWaliRecords.map((rec) => (
              <div key={rec.id} className="p-4 flex items-start justify-between gap-4 text-xs">
                <div className="space-y-1">
                  <div className="text-slate-500 font-mono-tabular">
                    {rec.tanggal} · {rec.kategoriPendampingan}
                    {rec.tahunAjaranSnapshot ? ` · TA ${rec.tahunAjaranSnapshot}` : ''}
                  </div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Siswa:{' '}
                    {rec.studentIds
                      .map((id) => rec.studentSnapshots?.[id] || students.find((s) => s.id === id)?.nama || id)
                      .join(', ')}
                  </p>
                  <p className="text-slate-600 dark:text-slate-300">{rec.deskripsiKegiatan}</p>
                  <p className="text-emerald-700 dark:text-emerald-400">Tindak lanjut: {rec.hasilTindakLanjut}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setGuruWaliRecords((prev) => prev.filter((r) => r.id !== rec.id))}
                  className="p-1.5 text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            {guruWaliRecords.length === 0 && (
              <div className="p-6 text-center text-xs text-slate-500">Belum ada catatan pendampingan Guru Wali.</div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: WALI KELAS */}
      {activeTab === 'wali-kelas' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                Administrasi Wali Kelas
              </h2>
              <select
                value={wkClassId}
                onChange={(e) => setWkClassId(e.target.value)}
                className="px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              >
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>Pilih Kelas: {c.nama} ({students.filter((s) => s.classId === c.id).length} siswa)</option>
                ))}
              </select>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={exportWaliKelasExcel} className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white flex items-center gap-1.5">
                <FileSpreadsheet className="w-4 h-4" /> Excel
              </button>
              <button type="button" onClick={openWaliKelasPreview} className="px-4 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1.5">
                <Eye className="w-4 h-4" /> Pratinjau & PDF A4
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="font-display font-bold text-sm text-slate-900 dark:text-white">
                Program Kerja Wali Kelas ({classes.find((c) => c.id === wkClassId)?.nama})
              </span>
              <button
                type="button"
                onClick={() => updateActiveWkReport({ programKerja: BANK_PROKER_WALI_KELAS.map((p, i) => ({ ...p, id: `wk-pk-${Date.now()}-${i}` })) })}
                className="text-xs font-semibold accent-text flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" /> Reset Program Otomatis
              </button>
            </div>
            <table className="w-full text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="p-3 text-left">Program Kerja</th>
                  <th className="p-3 text-left">Target</th>
                  <th className="p-3 text-left">Waktu</th>
                  <th className="p-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {activeWkReport.programKerja.map((pk, idx) => (
                  <tr key={pk.id}>
                    <td className="p-3 font-medium text-slate-900 dark:text-white">{pk.program}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">{pk.target}</td>
                    <td className="p-3 text-slate-500">{pk.waktu}</td>
                    <td className="p-3">
                      <select
                        value={pk.status}
                        onChange={(e) => {
                          const next = [...activeWkReport.programKerja];
                          next[idx] = { ...pk, status: e.target.value as typeof pk.status };
                          updateActiveWkReport({ programKerja: next });
                        }}
                        className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      >
                        <option value="Terlaksana">Terlaksana</option>
                        <option value="Berjalan">Berjalan</option>
                        <option value="Terjadwal">Terjadwal</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Catatan Pembinaan Kelas</label>
                <textarea
                  rows={2}
                  value={activeWkReport.catatanPembinaan}
                  onChange={(e) => updateActiveWkReport({ catatanPembinaan: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Tindak Lanjut</label>
                <textarea
                  rows={2}
                  value={activeWkReport.tindakLanjut}
                  onChange={(e) => updateActiveWkReport({ tindakLanjut: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PEMBINA / PELATIH EKSKUL */}
      {activeTab === 'ekskul' && activeEkskul && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {ekskulPrograms.map((eks) => (
                <button
                  key={eks.id}
                  type="button"
                  onClick={() => setSelectedEkskulId(eks.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg border ${
                    activeEkskul.id === eks.id
                      ? 'accent-bg text-white border-transparent'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {eks.cabang} ({eks.memberIds.length})
                </button>
              ))}
              <select
                value={newEkskulCabang}
                onChange={(e) => setNewEkskulCabang(e.target.value)}
                className="px-2.5 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              >
                {Object.keys(BANK_EKSKUL_TEMPLATES).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAddEkskulProgram}
                className="px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Tambah Cabang
              </button>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={exportEkskulExcel} className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white flex items-center gap-1.5">
                <FileSpreadsheet className="w-4 h-4" /> Excel
              </button>
              <button type="button" onClick={openEkskulPreview} className="px-4 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1.5">
                <Eye className="w-4 h-4" /> Pratinjau & PDF A4
              </button>
            </div>
          </div>

          {/* Pilih Anggota Ekskul dari Setiap Kelas */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                Pilih Anggota Ekskul {activeEkskul.cabang} dari Tiap Kelas ({activeEkskul.memberIds.length} siswa)
              </h3>
              <button
                type="button"
                onClick={handleAutoProkerEkskul}
                className="text-xs font-semibold accent-text flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" /> Program Kerja Otomatis
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {classes.map((cls) => (
                <div key={cls.id} className="border border-slate-200 dark:border-slate-800 rounded-lg p-3 space-y-1.5">
                  <p className="font-display font-bold text-xs accent-text">Kelas {cls.nama}</p>
                  <div className="max-h-36 overflow-y-auto space-y-1">
                    {students
                      .filter((s) => s.classId === cls.id)
                      .map((s) => (
                        <label key={s.id} className="flex items-center gap-2 text-xs cursor-pointer text-slate-700 dark:text-slate-300">
                          <input
                            type="checkbox"
                            checked={activeEkskul.memberIds.includes(s.id)}
                            onChange={() => toggleEkskulMember(s.id)}
                          />
                          <span className="truncate">{s.nama}</span>
                        </label>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Daftar Hadir Tiap Pertemuan Ekskul */}
          <form onSubmit={handleSaveEkskulSession} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              Daftar Hadir Pertemuan Ekskul {activeEkskul.cabang}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Tanggal Latihan</label>
                <input
                  type="date"
                  value={sessionDate}
                  onChange={(e) => setSessionDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono-tabular"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Materi Latihan</label>
                <input
                  type="text"
                  value={sessionMateri}
                  onChange={(e) => setSessionMateri(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Catatan Pelatih</label>
                <input
                  type="text"
                  value={sessionCatatan}
                  onChange={(e) => setSessionCatatan(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {activeEkskul.memberIds.map((sid) => {
                const s = students.find((st) => st.id === sid);
                const cls = classes.find((c) => c.id === s?.classId);
                const st = sessionStatuses[sid] || 'H';
                return (
                  <div key={sid} className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-xs">
                    <div className="min-w-0">
                      <p className="font-semibold truncate text-slate-900 dark:text-white">{s?.nama}</p>
                      <p className="text-[10.5px] text-slate-500">{cls?.nama}</p>
                    </div>
                    <div className="flex gap-1 shrink-0">
                      {(['H', 'I', 'A'] as const).map((code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => setSessionStatuses((prev) => ({ ...prev, [sid]: code }))}
                          className={`w-6 h-6 rounded font-bold text-[11px] ${
                            st === code
                              ? code === 'H'
                                ? 'bg-emerald-600 text-white'
                                : code === 'I'
                                ? 'bg-blue-600 text-white'
                                : 'bg-red-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                          }`}
                        >
                          {code}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
              {activeEkskul.memberIds.length === 0 && (
                <p className="text-xs text-slate-500">Pilih anggota ekskul dari daftar kelas di atas terlebih dahulu.</p>
              )}
            </div>

            <div className="flex justify-end">
              <button type="submit" className="px-4 py-2 text-xs font-semibold rounded-lg accent-bg text-white">
                Simpan Daftar Hadir Pertemuan
              </button>
            </div>
          </form>

          {/* Program Kerja & Riwayat Latihan */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              <div className="p-4 border-b border-slate-200 dark:border-slate-800 font-display font-bold text-sm text-slate-900 dark:text-white">
                Program Kerja Ekskul {activeEkskul.cabang}
              </div>
              <table className="w-full text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800">
                  <tr>
                    <th className="p-2.5 text-left">Kegiatan</th>
                    <th className="p-2.5 text-left">Bulan</th>
                    <th className="p-2.5 text-left">Sasaran</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {activeEkskul.proker.map((p) => (
                    <tr key={p.id}>
                      <td className="p-2.5 font-medium">{p.kegiatan}</td>
                      <td className="p-2.5 text-slate-500">{p.bulan}</td>
                      <td className="p-2.5 text-slate-500">{p.sasaran}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              <div className="p-4 border-b border-slate-200 dark:border-slate-800 font-display font-bold text-sm text-slate-900 dark:text-white">
                Riwayat Pertemuan Latihan ({activeEkskul.sessions.length})
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {activeEkskul.sessions.map((ses) => (
                  <div key={ses.id} className="p-3 text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="font-mono-tabular font-semibold">{ses.tanggal}</span>
                      <span className="font-mono-tabular text-emerald-700 dark:text-emerald-400">
                        Hadir: {ses.hadirIds.length} · Izin: {ses.izinIds.length} · Alpa: {ses.alpaIds.length}
                      </span>
                    </div>
                    <p className="font-medium text-slate-900 dark:text-white">{ses.materiLatihan}</p>
                    <p className="text-slate-500">{ses.catatan}</p>
                  </div>
                ))}
                {activeEkskul.sessions.length === 0 && (
                  <div className="p-6 text-center text-xs text-slate-500">Belum ada pertemuan ekskul tercatat.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: WAKIL KEPALA SEKOLAH */}
      {activeTab === 'wakasek' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {(['Kurikulum', 'Kesiswaan', 'Sarana & Prasarana', 'Humas'] as WakasekBidang[]).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => handleChangeWakasekBidang(b)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    wakasekData.bidang === b
                      ? 'accent-bg text-white'
                      : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  Wakasek {b}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={exportWakasekExcel} className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white flex items-center gap-1.5">
                <FileSpreadsheet className="w-4 h-4" /> Excel
              </button>
              <button type="button" onClick={openWakasekPreview} className="px-4 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1.5">
                <Eye className="w-4 h-4" /> Pratinjau & PDF A4
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white mb-1">
                Landasan Hukum / Peraturan yang Berlaku
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">{wakasekData.landasanHukum}</p>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white mb-1.5">
                Tupoksi Otomatis Wakasek Bidang {wakasekData.bidang}
              </p>
              <ol className="list-decimal pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {wakasekData.tupoksi.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ol>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 font-display font-bold text-sm text-slate-900 dark:text-white">
              Program Kerja Otomatis Wakasek Bidang {wakasekData.bidang}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800">
                  <tr>
                    <th className="p-3 text-left">Program Kerja</th>
                    <th className="p-3 text-left">Tujuan & Indikator</th>
                    <th className="p-3 text-left">Jadwal</th>
                    <th className="p-3 text-left">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {wakasekData.proker.map((p, idx) => (
                    <tr key={p.id}>
                      <td className="p-3 font-medium text-slate-900 dark:text-white">{p.program}</td>
                      <td className="p-3 text-slate-600 dark:text-slate-300">
                        <p>{p.tujuan}</p>
                        <p className="text-[11px] text-slate-400">Indikator: {p.indikator}</p>
                      </td>
                      <td className="p-3 text-slate-500 whitespace-nowrap">{p.jadwal}</td>
                      <td className="p-3">
                        <select
                          value={p.status}
                          onChange={(e) => {
                            const next = [...wakasekData.proker];
                            next[idx] = { ...p, status: e.target.value as typeof p.status };
                            setWakasekData({ ...wakasekData, proker: next });
                          }}
                          className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                        >
                          <option value="Terlaksana">Terlaksana</option>
                          <option value="Berjalan">Berjalan</option>
                          <option value="Terjadwal">Terjadwal</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-slate-200 dark:border-slate-800">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Laporan Pelaksanaan Program
              </label>
              <textarea
                rows={2}
                value={wakasekData.laporanPelaksanaan}
                onChange={(e) => setWakasekData({ ...wakasekData, laporanPelaksanaan: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
          </div>
        </div>
      )}

      <DocumentPreviewModal
        open={Boolean(previewState)}
        onClose={() => setPreviewState(null)}
        pdfOptions={previewState?.pdf || null}
        onDownloadExcel={previewState?.onExcel}
        excelLabel="Download Excel"
      />
    </div>
  );
};
