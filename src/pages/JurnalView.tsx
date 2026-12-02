import React, { useMemo, useState } from 'react';
import { Eye, FileSpreadsheet, Plus, Sparkles, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BANK_MATERI_REPO } from '../data/curriculumRepo';
import { JournalAbsentStudent, SemesterType, TeachingJournal } from '../types';
import { exportToExcel, PdfExportOptions } from '../utils/exportUtils';
import { DocumentPreviewModal } from '../components/DocumentPreviewModal';

type PrintFilterMode = 'hari' | 'minggu' | 'rentang';

export const JurnalView: React.FC = () => {
  const { state, setJournals } = useApp();
  const { profile, classes, students, journals } = state;

  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState<string>(today);
  const [classId, setClassId] = useState<string>(classes[0]?.id || '');
  const [jamKe, setJamKe] = useState<string>('1 - 2');
  const [semester, setSemester] = useState<SemesterType>(profile.semesterAktif);
  const [selectedRepoId, setSelectedRepoId] = useState<string>(BANK_MATERI_REPO[0].id);
  const [materi, setMateri] = useState<string>(BANK_MATERI_REPO[0].judul);
  const [tp, setTp] = useState<string>(BANK_MATERI_REPO[0].tpList[0]);
  const [aktivitas, setAktivitas] = useState<string>(BANK_MATERI_REPO[0].pertemuanTemplates[0].mengaplikasi);
  const [metode, setMetode] = useState<string>('Pembelajaran Mendalam (Memahami · Mengaplikasi · Merefleksi)');
  const [catatan, setCatatan] = useState<string>('Pembelajaran berjalan lancar dan seluruh siswa berpartisipasi aktif.');
  const [absentStudents, setAbsentStudents] = useState<JournalAbsentStudent[]>([]);

  // Print / Export Filter Mode: Per Hari, Per Minggu, Per Tanggal ke Tanggal
  const [filterMode, setFilterMode] = useState<PrintFilterMode>('minggu');
  const [filterSingleDate, setFilterSingleDate] = useState<string>(today);
  const [filterWeekAnchor, setFilterWeekAnchor] = useState<string>(today);
  const [filterStartDate, setFilterStartDate] = useState<string>(
    new Date(Date.now() - 14 * 86400000).toISOString().slice(0, 10)
  );
  const [filterEndDate, setFilterEndDate] = useState<string>(today);
  const [previewPdf, setPreviewPdf] = useState<PdfExportOptions | null>(null);

  const classStudents = useMemo(
    () => students.filter((s) => s.classId === classId),
    [students, classId]
  );

  const handleAutoFillFromRepo = (repoId: string) => {
    setSelectedRepoId(repoId);
    const repo = BANK_MATERI_REPO.find((r) => r.id === repoId);
    if (!repo) return;
    setMateri(repo.judul);
    setTp(repo.tpList[0]);
    setAktivitas(repo.pertemuanTemplates[0].mengaplikasi);
    setMetode(repo.desainPembelajaran.praktikPedagogis);
  };

  const toggleAbsentStudent = (studentId: string, status: 'S' | 'I' | 'A') => {
    setAbsentStudents((prev) => {
      const existing = prev.find((a) => a.studentId === studentId);
      if (existing) {
        if (existing.status === status) {
          return prev.filter((a) => a.studentId !== studentId);
        }
        return prev.map((a) => (a.studentId === studentId ? { ...a, status } : a));
      }
      return [...prev, { studentId, status }];
    });
  };

  const handleAddJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!classId || !materi.trim()) return;
    const targetCls = classes.find((c) => c.id === classId);
    const entry: TeachingJournal = {
      id: `jrn-${Date.now()}`,
      date,
      classId,
      classNameSnapshot: targetCls?.nama || '-',
      tahunAjaranSnapshot: targetCls?.tahunAjaran || profile.tahunAjaran,
      jamKe,
      semester,
      materi,
      tujuanPembelajaran: tp,
      aktivitas,
      metode,
      catatan,
      absentStudents
    };
    setJournals((prev) => [entry, ...prev]);
    setAbsentStudents([]);
  };

  const filteredJournals = useMemo(() => {
    return journals.filter((j) => {
      if (filterMode === 'hari') {
        return j.date === filterSingleDate;
      }
      if (filterMode === 'minggu') {
        const anchor = new Date(filterWeekAnchor);
        const day = anchor.getDay();
        const diffToMonday = day === 0 ? -6 : 1 - day;
        const monday = new Date(anchor);
        monday.setDate(anchor.getDate() + diffToMonday);
        const sunday = new Date(monday);
        sunday.setDate(monday.getDate() + 6);
        const startStr = monday.toISOString().slice(0, 10);
        const endStr = sunday.toISOString().slice(0, 10);
        return j.date >= startStr && j.date <= endStr;
      }
      return j.date >= filterStartDate && j.date <= filterEndDate;
    });
  }, [journals, filterMode, filterSingleDate, filterWeekAnchor, filterStartDate, filterEndDate]);

  const formatAbsentSummary = (list: JournalAbsentStudent[]) => {
    if (!list || list.length === 0) return 'Nihil (Hadir Semua)';
    return list
      .map((a) => {
        const std = students.find((s) => s.id === a.studentId);
        return `${std?.nama || 'Siswa'} (${a.status})`;
      })
      .join(', ');
  };

  const getPeriodLabel = () => {
    if (filterMode === 'hari') return `Harian (${filterSingleDate})`;
    if (filterMode === 'minggu') return `Mingguan (Pekan ${filterWeekAnchor})`;
    return `Periode ${filterStartDate} s.d. ${filterEndDate}`;
  };

  const handleOpenPreview = () => {
    setPreviewPdf({
      filename: `Jurnal-Mengajar-${filterMode}-${today}.pdf`,
      docTitle: 'JURNAL MENGAJAR HARIAN GURU',
      docSubtitle: `${profile.mapel} · Filter Cetak: ${getPeriodLabel()}`,
      profile,
      metaPairs: [
        { label: 'Nama Guru', value: profile.nama },
        { label: 'NIP', value: profile.nip || '-' },
        { label: 'Tahun Ajaran', value: profile.tahunAjaran },
        { label: 'Jumlah Entri', value: `${filteredJournals.length} Pertemuan` }
      ],
      tables: [
        {
          head: ['Tanggal / Jam', 'Kelas', 'Materi & Tujuan Pembelajaran', 'Aktivitas & Catatan', 'Siswa Tidak Hadir'],
          body: filteredJournals.map((j) => {
            const cls = classes.find((c) => c.id === j.classId);
            const kelasLabel = j.classNameSnapshot || cls?.nama || '-';
            return [
              `${j.date}\nJam ${j.jamKe}`,
              kelasLabel,
              `${j.materi}\nTP: ${j.tujuanPembelajaran}`,
              `${j.aktivitas}\nCatatan: ${j.catatan}`,
              formatAbsentSummary(j.absentStudents)
            ];
          })
        }
      ]
    });
  };

  const handleExportExcel = () => {
    exportToExcel(`Jurnal-Mengajar-${filterMode}-${today}.xlsx`, [
      {
        sheetName: 'Jurnal Mengajar',
        title: `JURNAL MENGAJAR GURU (${getPeriodLabel()})`,
        profile,
        headers: ['Tanggal', 'Jam Ke', 'Kelas', 'Semester', 'Materi', 'Tujuan Pembelajaran', 'Aktivitas', 'Catatan', 'Siswa Tidak Hadir'],
        rows: filteredJournals.map((j) => {
          const cls = classes.find((c) => c.id === j.classId);
          return [
            j.date,
            j.jamKe,
            j.classNameSnapshot || cls?.nama || '-',
            j.semester,
            j.materi,
            j.tujuanPembelajaran,
            j.aktivitas,
            j.catatan,
            formatAbsentSummary(j.absentStudents)
          ];
        })
      }
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Jurnal Mengajar Guru
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Isi jurnal otomatis atau manual, pilih siswa tidak hadir langsung per kelas, dan cetak per hari, per minggu, atau rentang tanggal.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExportExcel}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <FileSpreadsheet className="w-4 h-4" />
            Excel
          </button>
          <button
            type="button"
            onClick={handleOpenPreview}
            className="px-4 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Eye className="w-4 h-4" />
            Pratinjau & PDF A4 ({filteredJournals.length})
          </button>
        </div>
      </div>

      {/* Form Input Jurnal */}
      <form onSubmit={handleAddJournal} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
            Catat Pertemuan Mengajar Baru
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedRepoId}
              onChange={(e) => handleAutoFillFromRepo(e.target.value)}
              className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white max-w-xs"
            >
              {BANK_MATERI_REPO.map((r) => (
                <option key={r.id} value={r.id}>{r.judul}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => handleAutoFillFromRepo(selectedRepoId)}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg accent-soft-bg accent-text flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Isi Otomatis
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Tanggal Mengajar</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono-tabular"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Kelas yang Diajar</label>
            <select
              value={classId}
              onChange={(e) => {
                setClassId(e.target.value);
                setAbsentStudents([]);
              }}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            >
              {classes.map((c) => (
                <option key={c.id} value={c.id}>{c.nama}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Jam Pelajaran Ke-</label>
            <input
              type="text"
              value={jamKe}
              onChange={(e) => setJamKe(e.target.value)}
              placeholder="1 - 2"
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Semester</label>
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value as SemesterType)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            >
              <option value="Ganjil">Ganjil</option>
              <option value="Genap">Genap</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Materi Pembelajaran</label>
            <input
              type="text"
              value={materi}
              onChange={(e) => setMateri(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Tujuan Pembelajaran</label>
            <input
              type="text"
              value={tp}
              onChange={(e) => setTp(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Ringkasan Aktivitas</label>
            <textarea
              rows={2}
              value={aktivitas}
              onChange={(e) => setAktivitas(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Catatan & Refleksi Singkat</label>
            <textarea
              rows={2}
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Kolom Pilih Siswa Tidak Hadir Sesuai Kelas yang Diajar */}
        <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-display font-bold text-xs text-slate-900 dark:text-white">
              Pilih Siswa yang Tidak Hadir — Kelas {classes.find((c) => c.id === classId)?.nama || '-'}
            </span>
            <span className="text-[11px] text-slate-500">
              {absentStudents.length === 0 ? 'Semua hadir (klik S/I/A jika ada yang absen)' : `${absentStudents.length} siswa tercatat tidak hadir`}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
            {classStudents.map((std) => {
              const abs = absentStudents.find((a) => a.studentId === std.id);
              return (
                <div
                  key={std.id}
                  className={`flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg border text-xs ${
                    abs
                      ? 'border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                  }`}
                >
                  <span className="truncate text-slate-800 dark:text-slate-200 font-medium">{std.nama}</span>
                  <div className="flex items-center gap-1 shrink-0">
                    {(['S', 'I', 'A'] as const).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => toggleAbsentStudent(std.id, code)}
                        className={`w-6 h-6 rounded text-[11px] font-bold transition-colors ${
                          abs?.status === code
                            ? code === 'S'
                              ? 'bg-amber-500 text-white'
                              : code === 'I'
                              ? 'bg-blue-600 text-white'
                              : 'bg-red-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
            {classStudents.length === 0 && (
              <p className="text-xs text-slate-500">Belum ada daftar siswa pada kelas ini.</p>
            )}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Simpan ke Jurnal Mengajar
          </button>
        </div>
      </form>

      {/* Filter Periode Cetak Jurnal: Per Hari, Per Minggu, Per Tanggal ke Tanggal */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Filter Cetak & Tampilan:</span>
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            {[
              { id: 'hari' as const, label: 'Per Hari' },
              { id: 'minggu' as const, label: 'Per Minggu' },
              { id: 'rentang' as const, label: 'Tanggal ke Tanggal' }
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setFilterMode(m.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filterMode === m.id ? 'accent-bg text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {filterMode === 'hari' && (
            <input
              type="date"
              value={filterSingleDate}
              onChange={(e) => setFilterSingleDate(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono-tabular"
            />
          )}
          {filterMode === 'minggu' && (
            <div className="flex items-center gap-2">
              <span className="text-slate-500">Pekan dari tanggal:</span>
              <input
                type="date"
                value={filterWeekAnchor}
                onChange={(e) => setFilterWeekAnchor(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono-tabular"
              />
            </div>
          )}
          {filterMode === 'rentang' && (
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={filterStartDate}
                onChange={(e) => setFilterStartDate(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono-tabular"
              />
              <span className="text-slate-500">s.d.</span>
              <input
                type="date"
                value={filterEndDate}
                onChange={(e) => setFilterEndDate(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono-tabular"
              />
            </div>
          )}
        </div>
      </section>

      {/* Tabel Riwayat Jurnal */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-3 text-left">Tanggal / Jam</th>
                <th className="p-3 text-left">Kelas</th>
                <th className="p-3 text-left">Materi & Aktivitas</th>
                <th className="p-3 text-left">Siswa Tidak Hadir</th>
                <th className="p-3 text-center w-14">Hapus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredJournals.map((j) => {
                const cls = classes.find((c) => c.id === j.classId);
                return (
                  <tr key={j.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-mono-tabular whitespace-nowrap align-top">
                      <p className="font-semibold text-slate-900 dark:text-white">{j.date}</p>
                      <p className="text-[11px] text-slate-500">Jam {j.jamKe} · Sem. {j.semester}</p>
                    </td>
                    <td className="p-3 font-semibold text-slate-900 dark:text-white align-top">
                      {j.classNameSnapshot || cls?.nama || '-'}
                      {j.tahunAjaranSnapshot && (
                        <span className="block text-[10px] font-normal text-slate-500">TA {j.tahunAjaranSnapshot}</span>
                      )}
                    </td>
                    <td className="p-3 align-top space-y-1">
                      <p className="font-semibold text-slate-900 dark:text-white">{j.materi}</p>
                      <p className="text-slate-600 dark:text-slate-300">{j.aktivitas}</p>
                      <p className="text-[11px] text-slate-500">Catatan: {j.catatan}</p>
                    </td>
                    <td className="p-3 align-top text-slate-700 dark:text-slate-300">
                      {formatAbsentSummary(j.absentStudents)}
                    </td>
                    <td className="p-3 text-center align-top">
                      <button
                        type="button"
                        onClick={() => setJournals((prev) => prev.filter((item) => item.id !== j.id))}
                        className="p-1 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filteredJournals.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    Tidak ada catatan jurnal pada periode filter yang dipilih.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <DocumentPreviewModal
        open={Boolean(previewPdf)}
        onClose={() => setPreviewPdf(null)}
        pdfOptions={previewPdf}
        onDownloadExcel={handleExportExcel}
        excelLabel="Download Excel"
      />
    </div>
  );
};
