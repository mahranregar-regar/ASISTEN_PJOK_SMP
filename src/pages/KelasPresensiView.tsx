import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  CalendarDays,
  Check,
  Edit3,
  Eye,
  FileSpreadsheet,
  History,
  Plus,
  Trash2,
  UserPlus,
  Users
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AttendanceStatus, FaseType, GradeAssessment, SemesterType } from '../types';
import { exportToExcel, PdfExportOptions } from '../utils/exportUtils';
import { DocumentPreviewModal } from '../components/DocumentPreviewModal';
import { BANK_MATERI_REPO } from '../data/curriculumRepo';

type PresensiTab = 'harian' | 'bulanan' | 'nilai-riwayat';

export const KelasPresensiView: React.FC = () => {
  const {
    state,
    setClasses,
    renameClass,
    setStudents,
    saveAttendance,
    setGradeAssessments
  } = useApp();
  const { profile, classes, students, attendanceRecords, gradeAssessments, guruWaliRecords } = state;

  const [activeTab, setActiveTab] = useState<PresensiTab>('harian');
  const [selectedClassId, setSelectedClassId] = useState<string>(classes[0]?.id || '');
  const [newClassName, setNewClassName] = useState<string>('');
  const [newClassTingkat, setNewClassTingkat] = useState<string>('7');
  const [newClassFase, setNewClassFase] = useState<FaseType>('D');

  // Rename / Naik Kelas modal state
  const [editingClassId, setEditingClassId] = useState<string | null>(null);
  const [editClassName, setEditClassName] = useState<string>('');
  const [editClassTingkat, setEditClassTingkat] = useState<string>('');
  const [editClassTA, setEditClassTA] = useState<string>('');

  // Add single or bulk students
  const [singleName, setSingleName] = useState<string>('');
  const [singleNisn, setSingleNisn] = useState<string>('');
  const [singleJk, setSingleJk] = useState<'L' | 'P'>('L');
  const [bulkText, setBulkText] = useState<string>('');
  const [showBulkModal, setShowBulkModal] = useState<boolean>(false);

  // Daily attendance state
  const [attDate, setAttDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [attNote, setAttNote] = useState<string>('');
  const [savedToast, setSavedToast] = useState<string>('');
  const [draftStatuses, setDraftStatuses] = useState<Record<string, AttendanceStatus>>({});

  // Monthly attendance state
  const [selectedMonth, setSelectedMonth] = useState<string>(new Date().toISOString().slice(0, 7));

  // Grade input state
  const [gradeTitle, setGradeTitle] = useState<string>('Penilaian Praktik');
  const [gradeMateri, setGradeMateri] = useState<string>(BANK_MATERI_REPO[0].judul);
  const [gradeSemester, setGradeSemester] = useState<SemesterType>(profile.semesterAktif);
  const [draftScores, setDraftScores] = useState<Record<string, string>>({});

  // Preview Modal state
  const [previewPdf, setPreviewPdf] = useState<PdfExportOptions | null>(null);
  const [previewExcelFn, setPreviewExcelFn] = useState<(() => void) | undefined>(undefined);

  const activeClass = classes.find((c) => c.id === selectedClassId) || classes[0];
  const classStudents = useMemo(
    () => students.filter((s) => s.classId === activeClass?.id),
    [students, activeClass]
  );

  const existingRecord = useMemo(
    () => attendanceRecords.find((r) => r.classId === activeClass?.id && r.date === attDate),
    [attendanceRecords, activeClass, attDate]
  );

  const getStudentStatus = (studentId: string): AttendanceStatus => {
    if (draftStatuses[studentId]) return draftStatuses[studentId];
    if (existingRecord?.records[studentId]) return existingRecord.records[studentId];
    return 'H';
  };

  const handleSetStatus = (studentId: string, status: AttendanceStatus) => {
    setDraftStatuses((prev) => ({ ...prev, [studentId]: status }));
  };

  const handleSaveAttendance = () => {
    if (!activeClass) return;
    const records: Record<string, AttendanceStatus> = {};
    classStudents.forEach((s) => {
      records[s.id] = getStudentStatus(s.id);
    });
    saveAttendance({
      id: `att-${activeClass.id}-${attDate}`,
      date: attDate,
      classId: activeClass.id,
      classNameSnapshot: activeClass.nama,
      tahunAjaranSnapshot: activeClass.tahunAjaran,
      records,
      note: attNote
    });
    setSavedToast(`Presensi kelas ${activeClass.nama} tanggal ${attDate} tersimpan di perangkat.`);
    setTimeout(() => setSavedToast(''), 3000);
  };

  const handleCreateClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName.trim()) return;
    const id = `cls-${Date.now()}`;
    setClasses((prev) => [
      ...prev,
      {
        id,
        nama: newClassName.trim(),
        tingkat: newClassTingkat,
        fase: newClassFase,
        tahunAjaran: profile.tahunAjaran,
        waliKelasNama: profile.nama,
        history: []
      }
    ]);
    setSelectedClassId(id);
    setNewClassName('');
  };

  const handleStartRename = (clsId: string) => {
    const cls = classes.find((c) => c.id === clsId);
    if (!cls) return;
    setEditingClassId(clsId);
    setEditClassName(cls.nama);
    setEditClassTingkat(cls.tingkat);
    setEditClassTA(cls.tahunAjaran);
  };

  const handleConfirmRename = () => {
    if (!editingClassId) return;
    renameClass(editingClassId, editClassName, editClassTingkat, editClassTA);
    setEditingClassId(null);
    setSavedToast('Nama kelas berhasil diperbarui! Seluruh siswa, nilai, presensi & riwayat sebelumnya tetap aman.');
    setTimeout(() => setSavedToast(''), 4000);
  };

  const handleAddSingleStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!singleName.trim() || !activeClass) return;
    setStudents((prev) => [
      ...prev,
      {
        id: `std-${Date.now()}`,
        nisn: singleNisn.trim() || String(Math.floor(100000000 + Math.random() * 900000000)),
        nama: singleName.trim(),
        jenisKelamin: singleJk,
        classId: activeClass.id
      }
    ]);
    setSingleName('');
    setSingleNisn('');
  };

  const handleBulkImport = () => {
    if (!bulkText.trim() || !activeClass) return;
    const lines = bulkText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    const newOnes = lines.map((line, idx) => {
      const parts = line.split(/[,\t;|]/).map((p) => p.trim());
      const nama = parts[0];
      const jkRaw = (parts[1] || 'L').toUpperCase();
      const jenisKelamin: 'L' | 'P' = jkRaw.startsWith('P') ? 'P' : 'L';
      const nisn = parts[2] || String(Date.now()).slice(-9) + idx;
      return {
        id: `std-bulk-${Date.now()}-${idx}`,
        nama,
        jenisKelamin,
        nisn,
        classId: activeClass.id
      };
    });

    setStudents((prev) => [...prev, ...newOnes]);
    setBulkText('');
    setShowBulkModal(false);
  };

  // Daily Summary
  const dailySummary = useMemo(() => {
    const counts = { H: 0, S: 0, I: 0, A: 0 };
    classStudents.forEach((s) => {
      counts[getStudentStatus(s.id)] += 1;
    });
    return counts;
  }, [classStudents, draftStatuses, existingRecord]);

  // Monthly Attendance Matrix Calculation
  const monthlyData = useMemo(() => {
    if (!activeClass) return { records: [], rows: [] };
    const monthRecords = attendanceRecords
      .filter((r) => r.classId === activeClass.id && r.date.startsWith(selectedMonth))
      .sort((a, b) => a.date.localeCompare(b.date));

    const rows = classStudents.map((std) => {
      let H = 0;
      let S = 0;
      let I = 0;
      let A = 0;
      monthRecords.forEach((rec) => {
        const st = rec.records[std.id] || 'H';
        if (st === 'H') H++;
        else if (st === 'S') S++;
        else if (st === 'I') I++;
        else A++;
      });
      const totalPertemuan = monthRecords.length;
      const pct = totalPertemuan > 0 ? Math.round((H / totalPertemuan) * 100) : 100;
      return { student: std, H, S, I, A, totalPertemuan, pct };
    });

    return { records: monthRecords, rows };
  }, [attendanceRecords, activeClass, classStudents, selectedMonth]);

  // Save new Grade Assessment
  const handleSaveGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeClass) return;
    const scores: Record<string, number> = {};
    classStudents.forEach((s) => {
      const val = Number(draftScores[s.id]);
      scores[s.id] = Number.isFinite(val) && draftScores[s.id] !== undefined && draftScores[s.id] !== '' ? val : 85;
    });
    const newGrade: GradeAssessment = {
      id: `grd-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      classId: activeClass.id,
      classNameSnapshot: activeClass.nama,
      tahunAjaranSnapshot: activeClass.tahunAjaran,
      semester: gradeSemester,
      judulPenilaian: gradeTitle.trim() || 'Penilaian Harian',
      materi: gradeMateri,
      scores
    };
    setGradeAssessments((prev) => [newGrade, ...prev]);
    setDraftScores({});
    setSavedToast(`Nilai "${newGrade.judulPenilaian}" kelas ${activeClass.nama} tersimpan di perangkat.`);
    setTimeout(() => setSavedToast(''), 3000);
  };

  const classGradeHistory = useMemo(
    () => gradeAssessments.filter((g) => g.classId === activeClass?.id),
    [gradeAssessments, activeClass]
  );

  const classAttendanceHistory = useMemo(
    () => attendanceRecords.filter((a) => a.classId === activeClass?.id),
    [attendanceRecords, activeClass]
  );

  // Preview + Export Handlers
  const openDailyPreview = () => {
    if (!activeClass) return;
    const excelFn = () =>
      exportToExcel(`Presensi-Harian-${activeClass.nama}-${attDate}.xlsx`, [
        {
          sheetName: `Harian ${activeClass.nama}`,
          title: `PRESENSI HARIAN KELAS ${activeClass.nama} (${attDate})`,
          profile,
          headers: ['No', 'NISN', 'Nama Siswa', 'L/P', 'Status (H/S/I/A)'],
          rows: classStudents.map((s, idx) => [idx + 1, s.nisn, s.nama, s.jenisKelamin, getStudentStatus(s.id)])
        }
      ]);

    setPreviewExcelFn(() => excelFn);
    setPreviewPdf({
      filename: `Presensi-Harian-${activeClass.nama}-${attDate}.pdf`,
      docTitle: `DAFTAR HADIR SISWA HARIAN — KELAS ${activeClass.nama}`,
      docSubtitle: `Tanggal: ${attDate} · Tahun Ajaran ${activeClass.tahunAjaran}`,
      profile,
      metaPairs: [
        { label: 'Kelas', value: `${activeClass.nama} (Fase ${activeClass.fase})` },
        { label: 'Jumlah Siswa', value: `${classStudents.length} Peserta Didik` },
        { label: 'Rekap Harian', value: `H: ${dailySummary.H} · S: ${dailySummary.S} · I: ${dailySummary.I} · A: ${dailySummary.A}` },
        { label: 'Wali Kelas', value: activeClass.waliKelasNama }
      ],
      tables: [
        {
          head: ['No', 'NISN', 'Nama Peserta Didik', 'L/P', 'Status Kehadiran'],
          body: classStudents.map((s, idx) => [
            idx + 1,
            s.nisn,
            s.nama,
            s.jenisKelamin,
            getStudentStatus(s.id) === 'H'
              ? 'Hadir'
              : getStudentStatus(s.id) === 'S'
              ? 'Sakit'
              : getStudentStatus(s.id) === 'I'
              ? 'Izin'
              : 'Alpa'
          ])
        }
      ]
    });
  };

  const openMonthlyPreview = () => {
    if (!activeClass) return;
    const excelFn = () =>
      exportToExcel(`Rekap-Presensi-Bulanan-${activeClass.nama}-${selectedMonth}.xlsx`, [
        {
          sheetName: `Bulan ${selectedMonth}`,
          title: `REKAP KEHADIRAN BULAN ${selectedMonth} — KELAS ${activeClass.nama}`,
          profile,
          headers: [
            'No',
            'NISN',
            'Nama Siswa',
            'L/P',
            ...monthlyData.records.map((r) => r.date.slice(8, 10)),
            'Hadir',
            'Sakit',
            'Izin',
            'Alpa',
            '% Hadir'
          ],
          rows: monthlyData.rows.map((r, idx) => [
            idx + 1,
            r.student.nisn,
            r.student.nama,
            r.student.jenisKelamin,
            ...monthlyData.records.map((rec) => rec.records[r.student.id] || 'H'),
            r.H,
            r.S,
            r.I,
            r.A,
            `${r.pct}%`
          ])
        }
      ]);

    setPreviewExcelFn(() => excelFn);
    setPreviewPdf({
      filename: `Rekap-Presensi-Bulanan-${activeClass.nama}-${selectedMonth}.pdf`,
      docTitle: `REKAPITULASI KEHADIRAN BULANAN — KELAS ${activeClass.nama}`,
      docSubtitle: `Bulan: ${selectedMonth} · Total Hari Tercatat: ${monthlyData.records.length} Pertemuan · TA ${activeClass.tahunAjaran}`,
      profile,
      metaPairs: [
        { label: 'Kelas', value: `${activeClass.nama} (Fase ${activeClass.fase})` },
        { label: 'Bulan Rekap', value: selectedMonth },
        { label: 'Jumlah Siswa', value: `${classStudents.length} Siswa` },
        { label: 'Wali Kelas', value: activeClass.waliKelasNama }
      ],
      tables: [
        {
          head: ['No', 'NISN', 'Nama Peserta Didik', 'L/P', 'Hadir', 'Sakit', 'Izin', 'Alpa', '% Hadir'],
          body: monthlyData.rows.map((r, idx) => [
            idx + 1,
            r.student.nisn,
            r.student.nama,
            r.student.jenisKelamin,
            r.H,
            r.S,
            r.I,
            r.A,
            `${r.pct}%`
          ])
        }
      ]
    });
  };

  const openGradesPreview = () => {
    if (!activeClass) return;
    const excelFn = () =>
      exportToExcel(`Rekap-Nilai-${activeClass.nama}.xlsx`, [
        {
          sheetName: `Nilai ${activeClass.nama}`,
          title: `REKAP NILAI PESERTA DIDIK — KELAS ${activeClass.nama}`,
          profile,
          headers: [
            'No',
            'NISN',
            'Nama Siswa',
            ...classGradeHistory.map((g) => `${g.judulPenilaian} (${g.classNameSnapshot})`),
            'Rata-rata'
          ],
          rows: classStudents.map((s, idx) => {
            const vals = classGradeHistory.map((g) => g.scores[s.id] ?? '-');
            const numVals = vals.filter((v): v is number => typeof v === 'number');
            const avg = numVals.length > 0 ? Math.round(numVals.reduce((a, b) => a + b, 0) / numVals.length) : '-';
            return [idx + 1, s.nisn, s.nama, ...vals, avg];
          })
        }
      ]);

    setPreviewExcelFn(() => excelFn);
    setPreviewPdf({
      filename: `Rekap-Nilai-${activeClass.nama}.pdf`,
      docTitle: `DAFTAR & RIWAYAT NILAI SISWA — KELAS ${activeClass.nama}`,
      docSubtitle: `Tahun Ajaran ${activeClass.tahunAjaran} · Termasuk Arsip Kelas Sebelumnya`,
      profile,
      tables: [
        {
          head: [
            'No',
            'Nama Peserta Didik',
            ...classGradeHistory.slice(0, 5).map((g) => `${g.judulPenilaian}\n(${g.classNameSnapshot})`),
            'Rata-rata'
          ],
          body: classStudents.map((s, idx) => {
            const subset = classGradeHistory.slice(0, 5);
            const vals = subset.map((g) => g.scores[s.id] ?? '-');
            const numVals = classGradeHistory
              .map((g) => g.scores[s.id])
              .filter((v): v is number => typeof v === 'number');
            const avg = numVals.length > 0 ? Math.round(numVals.reduce((a, b) => a + b, 0) / numVals.length) : '-';
            return [idx + 1, s.nama, ...vals, avg];
          })
        }
      ]
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Kelas, Presensi (Harian & Bulanan) & Nilai Siswa
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Ubah nama kelas saat naik kelas tanpa input ulang siswa. Seluruh nilai, presensi & riwayat bimbingan sebelumnya tetap tersimpan di perangkat.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {activeClass && (
            <button
              type="button"
              onClick={() => handleStartRename(activeClass.id)}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-amber-400/70 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 flex items-center gap-1.5 whitespace-nowrap"
            >
              <ArrowUpRight className="w-4 h-4" />
              Naik Kelas / Ubah Nama ({activeClass.nama})
            </button>
          )}
        </div>
      </div>

      {savedToast && (
        <div className="px-4 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-medium text-emerald-800 dark:text-emerald-200">
          {savedToast}
        </div>
      )}

      {/* Class Selector & Create/Rename Bar */}
      <section className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {classes.map((cls) => (
              <div key={cls.id} className="flex items-center rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedClassId(cls.id);
                    setDraftStatuses({});
                    setDraftScores({});
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    activeClass?.id === cls.id
                      ? 'accent-bg text-white'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {cls.nama} ({students.filter((s) => s.classId === cls.id).length})
                </button>
                <button
                  type="button"
                  onClick={() => handleStartRename(cls.id)}
                  title="Ubah nama kelas / naik kelas"
                  className="px-2 py-2 bg-slate-50 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white border-l border-slate-200 dark:border-slate-700"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleCreateClass} className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              placeholder="Nama kelas baru (mis. IX-A)"
              value={newClassName}
              onChange={(e) => setNewClassName(e.target.value)}
              className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
            <select
              value={newClassTingkat}
              onChange={(e) => setNewClassTingkat(e.target.value)}
              className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            >
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'].map((t) => (
                <option key={t} value={t}>Kls {t}</option>
              ))}
            </select>
            <select
              value={newClassFase}
              onChange={(e) => setNewClassFase(e.target.value as FaseType)}
              className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            >
              {(['A', 'B', 'C', 'D', 'E', 'F'] as FaseType[]).map((f) => (
                <option key={f} value={f}>Fase {f}</option>
              ))}
            </select>
            <button
              type="submit"
              className="px-3 py-1.5 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              Buat Kelas
            </button>
          </form>
        </div>

        {/* Inline Naik Kelas / Ubah Nama Kelas Panel */}
        {editingClassId && (
          <div className="p-4 rounded-xl border accent-border accent-soft-bg space-y-3">
            <div className="text-xs text-slate-700 dark:text-slate-200">
              <strong>Ubah Nama Kelas / Proses Naik Kelas:</strong> Semua siswa di kelas ini akan langsung berpindah ke nama kelas baru tanpa perlu input ulang. Seluruh nilai, presensi & riwayat bimbingan sebelumnya tetap tersimpan aman di perangkat.
            </div>
            <div className="flex flex-wrap items-end gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  Nama Kelas Baru (mis. VIII-A)
                </label>
                <input
                  type="text"
                  value={editClassName}
                  onChange={(e) => setEditClassName(e.target.value)}
                  className="px-3 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200 mb-1">Tingkat</label>
                <input
                  type="text"
                  value={editClassTingkat}
                  onChange={(e) => setEditClassTingkat(e.target.value)}
                  className="w-20 px-3 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200 mb-1">Tahun Ajaran Baru</label>
                <input
                  type="text"
                  value={editClassTA}
                  onChange={(e) => setEditClassTA(e.target.value)}
                  className="w-28 px-3 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono-tabular"
                />
              </div>
              <button
                type="button"
                onClick={handleConfirmRename}
                className="px-3.5 py-1.5 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1"
              >
                <Check className="w-3.5 h-3.5" /> Simpan Perubahan Kelas
              </button>
              <button
                type="button"
                onClick={() => setEditingClassId(null)}
                className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300"
              >
                Batal
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Sub-Tabs: Presensi Harian | Rekap & Cetak Bulanan | Nilai Siswa & Riwayat Kelas */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('harian')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors whitespace-nowrap ${
            activeTab === 'harian' ? 'accent-bg text-white' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          Presensi Harian & Siswa
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('bulanan')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors whitespace-nowrap ${
            activeTab === 'bulanan' ? 'accent-bg text-white' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          <CalendarDays className="w-3.5 h-3.5" />
          Rekap & Cetak Bulanan
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('nilai-riwayat')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors whitespace-nowrap ${
            activeTab === 'nilai-riwayat' ? 'accent-bg text-white' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          <History className="w-3.5 h-3.5" />
          Nilai & Riwayat Kelas Sebelumnya
        </button>
      </div>

      {/* TAB 1: PRESENSI HARIAN & TAMBAH SISWA */}
      {activeTab === 'harian' && activeClass && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-4">
            <form onSubmit={handleAddSingleStudent} className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                  <UserPlus className="w-4 h-4 accent-text" />
                  Tambah Siswa ({activeClass.nama})
                </h2>
                <button
                  type="button"
                  onClick={() => setShowBulkModal((v) => !v)}
                  className="text-xs font-semibold accent-text hover:underline"
                >
                  Import Massal
                </button>
              </div>
              <input
                type="text"
                placeholder="Nama Lengkap Siswa"
                value={singleName}
                onChange={(e) => setSingleName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="NISN (opsional)"
                  value={singleNisn}
                  onChange={(e) => setSingleNisn(e.target.value)}
                  className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
                <select
                  value={singleJk}
                  onChange={(e) => setSingleJk(e.target.value as 'L' | 'P')}
                  className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                >
                  <option value="L">Laki-laki (L)</option>
                  <option value="P">Perempuan (P)</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-2 text-xs font-semibold rounded-lg accent-bg text-white"
              >
                Tambahkan ke {activeClass.nama}
              </button>

              {showBulkModal && (
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                  <p className="text-[11px] text-slate-500">
                    Tempel daftar nama siswa (1 baris 1 siswa, format opsional: <code>Nama, L/P, NISN</code>):
                  </p>
                  <textarea
                    rows={5}
                    placeholder={'Andi Pratama, L\nSiti Aisyah, P\nBudi Hartono, L'}
                    value={bulkText}
                    onChange={(e) => setBulkText(e.target.value)}
                    className="w-full px-2.5 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                  />
                  <button
                    type="button"
                    onClick={handleBulkImport}
                    className="w-full py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-slate-700 text-white"
                  >
                    Proses Import Massal
                  </button>
                </div>
              )}
            </form>

            <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <p className="font-display font-bold text-xs text-slate-900 dark:text-white">
                Ringkasan Harian ({attDate})
              </p>
              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40">
                  <p className="text-[10px] text-slate-500">Hadir</p>
                  <p className="font-mono-tabular font-bold text-base text-emerald-700 dark:text-emerald-400">{dailySummary.H}</p>
                </div>
                <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/40">
                  <p className="text-[10px] text-slate-500">Sakit</p>
                  <p className="font-mono-tabular font-bold text-base text-amber-700 dark:text-amber-400">{dailySummary.S}</p>
                </div>
                <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/40">
                  <p className="text-[10px] text-slate-500">Izin</p>
                  <p className="font-mono-tabular font-bold text-base text-blue-700 dark:text-blue-400">{dailySummary.I}</p>
                </div>
                <div className="p-2 rounded-lg bg-red-50 dark:bg-red-950/40">
                  <p className="text-[10px] text-slate-500">Alpa</p>
                  <p className="font-mono-tabular font-bold text-base text-red-700 dark:text-red-400">{dailySummary.A}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={openDailyPreview}
                className="w-full py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center justify-center gap-1.5"
              >
                <Eye className="w-4 h-4" />
                Pratinjau & Cetak Harian (PDF / Excel)
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <span className="font-display font-bold text-sm text-slate-900 dark:text-white">
                Presensi Harian Kelas {activeClass.nama}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="date"
                  value={attDate}
                  onChange={(e) => {
                    setAttDate(e.target.value);
                    setDraftStatuses({});
                  }}
                  className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono-tabular"
                />
                <button
                  type="button"
                  onClick={handleSaveAttendance}
                  className="px-3.5 py-1.5 text-xs font-semibold rounded-lg accent-bg text-white whitespace-nowrap"
                >
                  Simpan Presensi
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="p-3 text-left w-10">No</th>
                    <th className="p-3 text-left">Nama Peserta Didik</th>
                    <th className="p-3 text-center w-14">L/P</th>
                    <th className="p-3 text-center">Kehadiran (H / S / I / A)</th>
                    <th className="p-3 text-center w-12">Hapus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {classStudents.map((s, idx) => {
                    const st = getStudentStatus(s.id);
                    return (
                      <tr key={s.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        <td className="p-3 font-mono-tabular text-slate-500">{idx + 1}</td>
                        <td className="p-3">
                          <p className="font-semibold text-slate-900 dark:text-white">{s.nama}</p>
                          <p className="text-[10.5px] font-mono-tabular text-slate-400">NISN {s.nisn}</p>
                        </td>
                        <td className="p-3 text-center font-mono-tabular">{s.jenisKelamin}</td>
                        <td className="p-3">
                          <div className="flex items-center justify-center gap-1">
                            {(['H', 'S', 'I', 'A'] as AttendanceStatus[]).map((code) => (
                              <button
                                key={code}
                                type="button"
                                onClick={() => handleSetStatus(s.id, code)}
                                className={`w-8 h-7 rounded font-bold text-xs transition-colors ${
                                  st === code
                                    ? code === 'H'
                                      ? 'bg-emerald-600 text-white'
                                      : code === 'S'
                                      ? 'bg-amber-500 text-white'
                                      : code === 'I'
                                      ? 'bg-blue-600 text-white'
                                      : 'bg-red-600 text-white'
                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'
                                }`}
                              >
                                {code}
                              </button>
                            ))}
                          </div>
                        </td>
                        <td className="p-3 text-center">
                          <button
                            type="button"
                            onClick={() => setStudents((prev) => prev.filter((item) => item.id !== s.id))}
                            className="p-1 text-slate-400 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {classStudents.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-slate-500">
                        Belum ada siswa di kelas {activeClass.nama}.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="p-3 border-t border-slate-100 dark:border-slate-800">
              <input
                type="text"
                placeholder="Catatan presensi hari ini (opsional)..."
                value={attNote}
                onChange={(e) => setAttNote(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: REKAP & CETAK KEHADIRAN BULANAN */}
      {activeTab === 'bulanan' && activeClass && (
        <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display font-bold text-base text-slate-900 dark:text-white">
                Rekapitulasi Kehadiran Bulanan — Kelas {activeClass.nama}
              </h2>
              <p className="text-xs text-slate-500">
                Total pertemuan tercatat di bulan {selectedMonth}: <strong className="font-mono-tabular">{monthlyData.records.length} hari</strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono-tabular"
              />
              <button
                type="button"
                onClick={openMonthlyPreview}
                className="px-4 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1.5 whitespace-nowrap"
              >
                <Eye className="w-4 h-4" />
                Pratinjau & Cetak Bulanan (PDF / Excel)
              </button>
              <button
                type="button"
                onClick={() =>
                  exportToExcel(`Rekap-Presensi-Bulanan-${activeClass.nama}-${selectedMonth}.xlsx`, [
                    {
                      sheetName: `Bulan ${selectedMonth}`,
                      title: `REKAP KEHADIRAN BULAN ${selectedMonth} — KELAS ${activeClass.nama}`,
                      profile,
                      headers: [
                        'No',
                        'NISN',
                        'Nama Siswa',
                        'L/P',
                        ...monthlyData.records.map((r) => r.date.slice(8, 10)),
                        'Hadir',
                        'Sakit',
                        'Izin',
                        'Alpa',
                        '% Hadir'
                      ],
                      rows: monthlyData.rows.map((r, idx) => [
                        idx + 1,
                        r.student.nisn,
                        r.student.nama,
                        r.student.jenisKelamin,
                        ...monthlyData.records.map((rec) => rec.records[r.student.id] || 'H'),
                        r.H,
                        r.S,
                        r.I,
                        r.A,
                        `${r.pct}%`
                      ])
                    }
                  ])
                }
                className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white flex items-center gap-1.5 whitespace-nowrap"
              >
                <FileSpreadsheet className="w-4 h-4" />
                Excel Bulanan
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="p-3 text-left w-10">No</th>
                  <th className="p-3 text-left">Nama Peserta Didik</th>
                  {monthlyData.records.map((rec) => (
                    <th key={rec.id} className="p-2 text-center font-mono-tabular">
                      {rec.date.slice(8, 10)}
                    </th>
                  ))}
                  <th className="p-3 text-center">H</th>
                  <th className="p-3 text-center">S</th>
                  <th className="p-3 text-center">I</th>
                  <th className="p-3 text-center">A</th>
                  <th className="p-3 text-right">% Hadir</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {monthlyData.rows.map((row, idx) => (
                  <tr key={row.student.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-mono-tabular text-slate-500">{idx + 1}</td>
                    <td className="p-3 font-semibold text-slate-900 dark:text-white">{row.student.nama}</td>
                    {monthlyData.records.map((rec) => {
                      const st = rec.records[row.student.id] || 'H';
                      return (
                        <td
                          key={rec.id}
                          className={`p-2 text-center font-mono-tabular font-bold ${
                            st === 'H'
                              ? 'text-emerald-600'
                              : st === 'S'
                              ? 'text-amber-600'
                              : st === 'I'
                              ? 'text-blue-600'
                              : 'text-red-600'
                          }`}
                        >
                          {st}
                        </td>
                      );
                    })}
                    <td className="p-3 text-center font-mono-tabular font-bold text-emerald-700 dark:text-emerald-400">{row.H}</td>
                    <td className="p-3 text-center font-mono-tabular text-amber-600">{row.S}</td>
                    <td className="p-3 text-center font-mono-tabular text-blue-600">{row.I}</td>
                    <td className="p-3 text-center font-mono-tabular text-red-600">{row.A}</td>
                    <td className="p-3 text-right font-mono-tabular font-bold text-slate-900 dark:text-white">{row.pct}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: NILAI SISWA & RIWAYAT KELAS SEBELUMNYA */}
      {activeTab === 'nilai-riwayat' && activeClass && (
        <div className="space-y-6">
          {/* Input Nilai Baru */}
          <form onSubmit={handleSaveGrade} className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Award className="w-4 h-4 accent-text" />
                Input Nilai Siswa — Kelas {activeClass.nama}
              </h2>
              <button
                type="button"
                onClick={openGradesPreview}
                className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1.5"
              >
                <Eye className="w-4 h-4" />
                Pratinjau & Unduh Rekap Nilai
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Judul Penilaian</label>
                <input
                  type="text"
                  value={gradeTitle}
                  onChange={(e) => setGradeTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Materi Terkait</label>
                <select
                  value={gradeMateri}
                  onChange={(e) => setGradeMateri(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                >
                  {BANK_MATERI_REPO.map((m) => (
                    <option key={m.id} value={m.judul}>{m.judul}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Semester</label>
                <select
                  value={gradeSemester}
                  onChange={(e) => setGradeSemester(e.target.value as SemesterType)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                >
                  <option value="Ganjil">Ganjil</option>
                  <option value="Genap">Genap</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-56 overflow-y-auto pr-1">
              {classStudents.map((s) => (
                <div key={s.id} className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-xs">
                  <span className="truncate font-medium text-slate-800 dark:text-slate-200">{s.nama}</span>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    placeholder="85"
                    value={draftScores[s.id] ?? ''}
                    onChange={(e) => setDraftScores((prev) => ({ ...prev, [s.id]: e.target.value }))}
                    className="w-16 px-2 py-1 text-right font-mono-tabular rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button type="submit" className="px-4 py-2 text-xs font-semibold rounded-lg accent-bg text-white">
                Simpan Nilai ke Perangkat
              </button>
            </div>
          </form>

          {/* Riwayat Kelas Sebelumnya: Perubahan Nama Kelas, Nilai, Presensi & Bimbingan */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                Riwayat Kenaikan / Perubahan Nama Kelas
              </h3>
              {activeClass.history && activeClass.history.length > 0 ? (
                <div className="space-y-2 text-xs">
                  {activeClass.history.map((h, i) => (
                    <div key={i} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {h.nama} → {activeClass.nama}
                      </p>
                      <p className="text-[11px] text-slate-500 font-mono-tabular">
                        TA {h.tahunAjaran} · Diubah {h.changedAt}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  Kelas {activeClass.nama} belum pernah diubah namanya. Gunakan tombol "Naik Kelas / Ubah Nama" di atas saat pergantian tahun ajaran.
                </p>
              )}
            </div>

            <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                Arsip Nilai Tersimpan ({classGradeHistory.length})
              </h3>
              <div className="space-y-2 max-h-60 overflow-y-auto text-xs">
                {classGradeHistory.map((g) => (
                  <div key={g.id} className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
                    <div className="flex justify-between text-[11px] text-slate-500 font-mono-tabular">
                      <span>{g.date}</span>
                      <span>Kelas {g.classNameSnapshot} · {g.tahunAjaranSnapshot}</span>
                    </div>
                    <p className="font-semibold text-slate-900 dark:text-white mt-0.5">{g.judulPenilaian}</p>
                    <p className="text-[11px] text-slate-500 truncate">{g.materi}</p>
                  </div>
                ))}
                {classGradeHistory.length === 0 && (
                  <p className="text-slate-500">Belum ada arsip nilai tersimpan.</p>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                Arsip Presensi & Bimbingan Sebelumnya
              </h3>
              <div className="space-y-2 max-h-60 overflow-y-auto text-xs">
                {classAttendanceHistory.slice(0, 8).map((att) => (
                  <div key={att.id} className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 flex justify-between">
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white font-mono-tabular">{att.date}</p>
                      <p className="text-[11px] text-slate-500">
                        Kelas {att.classNameSnapshot || activeClass.nama} · TA {att.tahunAjaranSnapshot || activeClass.tahunAjaran}
                      </p>
                    </div>
                    <span className="font-mono-tabular text-emerald-600 font-semibold">
                      {Object.values(att.records).filter((v) => v === 'H').length} Hadir
                    </span>
                  </div>
                ))}
                {guruWaliRecords.slice(0, 4).map((gw) => (
                  <div key={gw.id} className="p-2.5 rounded-lg border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/40 dark:bg-indigo-950/20">
                    <p className="font-semibold text-indigo-900 dark:text-indigo-200">Bimbingan: {gw.kategoriPendampingan}</p>
                    <p className="text-[11px] text-slate-500 font-mono-tabular">{gw.tanggal}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Universal A4 Preview Modal Before Download */}
      <DocumentPreviewModal
        open={Boolean(previewPdf)}
        onClose={() => setPreviewPdf(null)}
        pdfOptions={previewPdf}
        onDownloadExcel={previewExcelFn}
      />
    </div>
  );
};
