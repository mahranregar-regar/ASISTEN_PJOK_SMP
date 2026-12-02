import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CalendarRange,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Layers,
  NotebookPen,
  Printer,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SPORTS_EBOOK_REPO, SportEbookItem } from '../data/sportsEbookRepo';
import { SportCourtDiagram, SportEmblemVector } from '../components/SportVectors';
import { PdfExportOptions } from '../utils/exportUtils';
import { DocumentPreviewModal } from '../components/DocumentPreviewModal';
import { PWAInstallButton } from '../components/PWAInstallButton';

export const BerandaView: React.FC = () => {
  const { state, setActiveNav, updateProfile } = useApp();
  const { profile, classes, students, journals, modulList, attendanceRecords, gradeAssessments, guruWaliRecords } = state;

  const [selectedEbook, setSelectedEbook] = useState<SportEbookItem | null>(null);
  const [ebookPreviewPdf, setEbookPreviewPdf] = useState<PdfExportOptions | null>(null);

  // Real attendance analytics for SVG Donut Chart
  const attendanceStats = useMemo(() => {
    let h = 0;
    let s = 0;
    let i = 0;
    let a = 0;
    attendanceRecords.forEach((rec) => {
      Object.values(rec.records).forEach((st) => {
        if (st === 'H') h++;
        else if (st === 'S') s++;
        else if (st === 'I') i++;
        else if (st === 'A') a++;
      });
    });
    const total = h + s + i + a;
    if (total === 0) {
      return { h: 1, s: 0, i: 0, a: 0, pctH: 100, pctS: 0, pctI: 0, pctA: 0, total: 0 };
    }
    return {
      h,
      s,
      i,
      a,
      pctH: Math.round((h / total) * 100),
      pctS: Math.round((s / total) * 100),
      pctI: Math.round((i / total) * 100),
      pctA: Math.round((a / total) * 100),
      total
    };
  }, [attendanceRecords]);

  // Average grade across stored assessments
  const averageGrade = useMemo(() => {
    const allScores: number[] = [];
    gradeAssessments.forEach((g) => {
      Object.values(g.scores).forEach((val) => {
        if (typeof val === 'number' && !Number.isNaN(val)) allScores.push(val);
      });
    });
    if (allScores.length === 0) return 0;
    return Math.round(allScores.reduce((acc, v) => acc + v, 0) / allScores.length);
  }, [gradeAssessments]);

  const handleOpenEbookPreview = (item: SportEbookItem) => {
    setEbookPreviewPdf({
      filename: `Ebook-Referensi-${item.nama.replace(/\s+/g, '-')}.pdf`,
      docTitle: `E-BOOK REFERENSI GURU: ${item.nama}`,
      docSubtitle: `${item.kategori} · Induk Organisasi: ${item.indukOrganisasi}`,
      profile,
      svgElementId: `ebook-court-svg-${item.key}`,
      sections: [
        { heading: '1. Sejarah Singkat', content: item.sejarah },
        { heading: '2. Perkembangan Modern', content: item.perkembangan },
        {
          heading: '3. Peraturan Pokok Permainan',
          content: item.peraturan.map((p, idx) => `${idx + 1}. ${p}`)
        }
      ],
      tables: [
        {
          title: '4. Ukuran Lapangan / Arena Resmi',
          head: ['Bagian / Komponen', 'Ukuran Standar'],
          body: item.ukuranLapangan.map((u) => [u.bagian, u.ukuran])
        },
        {
          title: '5. Perlengkapan & Spesifikasi',
          head: ['Nama Perlengkapan', 'Spesifikasi Teknis'],
          body: item.perlengkapan.map((p) => [p.nama, p.spesifikasi])
        }
      ],
      includeSignature: false
    });
  };

  const quickActions = [
    { id: 'modul-ajar' as const, label: 'Modul Ajar Mendalam', sub: 'CP, TP, 8 Profil & Rubrik', icon: BookOpen },
    { id: 'lkpd' as const, label: 'LKPD 1 Lembar A4', sub: 'Visualisasi siap bagikan', icon: Layers },
    { id: 'prota-prosem' as const, label: 'Prota & Prosem', sub: 'Otomatis Ganjil & Genap', icon: CalendarRange },
    { id: 'jurnal' as const, label: 'Jurnal Mengajar', sub: 'Absen siswa & cetak rentang', icon: NotebookPen },
    { id: 'kelas-presensi' as const, label: 'Kelas, Presensi & Nilai', sub: 'Naik kelas & rekap bulanan', icon: ClipboardCheck },
    { id: 'mgmp' as const, label: 'Laporan MGMP', sub: 'Notula & cetak PDF A4', icon: FileText },
    { id: 'peran-tambahan' as const, label: 'Wali, Ekskul & Wakasek', sub: 'Proker & pendampingan', icon: ShieldCheck },
    { id: 'soal' as const, label: 'Bank & Generator Soal', sub: 'PG, Esai & Kunci', icon: GraduationCap }
  ];

  // SVG Donut calculation (r=40, circumference=251.2)
  const C = 251.2;
  const hLen = (attendanceStats.pctH / 100) * C;
  const sLen = (attendanceStats.pctS / 100) * C;
  const iaLen = ((attendanceStats.pctI + attendanceStats.pctA) / 100) * C;

  return (
    <div className="space-y-6">
      {/* Top Modern Teacher Profile Strip */}
      <section className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl overflow-hidden border-2 accent-border bg-slate-100 dark:bg-slate-800 shrink-0 flex items-center justify-center">
              {profile.fotoProfilBase64 ? (
                <img
                  src={profile.fotoProfilBase64}
                  alt={profile.nama}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <UserCheck className="w-9 h-9 text-slate-400" />
              )}
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-medium text-slate-700 dark:text-slate-300">{profile.sekolah}</span>
                <span aria-hidden="true">·</span>
                <span>TA {profile.tahunAjaran}</span>
                <span aria-hidden="true">·</span>
                <span>Semester {profile.semesterAktif}</span>
              </div>
              <h1 className="font-display text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                {profile.nama}
              </h1>
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300">
                {profile.jabatan} · NIP <span className="font-mono-tabular">{profile.nip || '-'}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
              {(['Ganjil', 'Genap'] as const).map((sem) => (
                <button
                  key={sem}
                  type="button"
                  onClick={() => updateProfile({ semesterAktif: sem })}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    profile.semesterAktif === sem
                      ? 'accent-bg text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Sem. {sem}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setActiveNav('pengaturan')}
              className="min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              Edit Profil & Kop
            </button>
            <div className="sm:hidden">
              <PWAInstallButton compact />
            </div>
          </div>
        </div>
      </section>

      {/* Modern ERP Colored KPI Cards Row (2-col on Android, 5-col on Desktop) */}
      <section className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="rounded-xl p-4 text-white bg-gradient-to-br from-indigo-600 to-violet-700 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-indigo-100">Total Peserta Didik</p>
            <p className="font-display text-2xl font-extrabold tabular-nums mt-1">{students.length}</p>
            <p className="text-[11px] text-indigo-100/80 mt-0.5">{classes.length} Rombel Aktif</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="rounded-xl p-4 text-white bg-gradient-to-br from-blue-600 to-sky-600 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-blue-100">Tingkat Kehadiran</p>
            <p className="font-display text-2xl font-extrabold tabular-nums mt-1">{attendanceStats.pctH}%</p>
            <p className="text-[11px] text-blue-100/80 mt-0.5">{attendanceRecords.length} Sesi Presensi</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
            <ClipboardCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="rounded-xl p-4 text-white bg-gradient-to-br from-emerald-600 to-teal-700 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-emerald-100">Rata-rata Nilai</p>
            <p className="font-display text-2xl font-extrabold tabular-nums mt-1">{averageGrade || '-'}</p>
            <p className="text-[11px] text-emerald-100/80 mt-0.5">{gradeAssessments.length} Penilaian Tersimpan</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
        </div>

        <div className="rounded-xl p-4 text-white bg-gradient-to-br from-amber-500 to-orange-600 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-amber-50">Jurnal Mengajar</p>
            <p className="font-display text-2xl font-extrabold tabular-nums mt-1">{journals.length}</p>
            <p className="text-[11px] text-amber-50/85 mt-0.5">Arsip Tersimpan</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
            <NotebookPen className="w-5 h-5" />
          </div>
        </div>

        <div className="col-span-2 sm:col-span-1 rounded-xl p-4 text-white bg-gradient-to-br from-cyan-600 to-teal-600 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-cyan-100">Modul & Bimbingan</p>
            <p className="font-display text-2xl font-extrabold tabular-nums mt-1">
              {modulList.length + guruWaliRecords.length}
            </p>
            <p className="text-[11px] text-cyan-100/80 mt-0.5">
              {modulList.length} Modul · {guruWaliRecords.length} Wali
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
      </section>

      {/* Modern ERP Analytics & Overview Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Ringkasan Kehadiran Donut Chart */}
        <div className="lg:col-span-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              Ringkasan Kehadiran Siswa
            </h2>
            <button
              type="button"
              onClick={() => setActiveNav('kelas-presensi')}
              className="text-xs font-semibold accent-text hover:underline"
            >
              Kelola
            </button>
          </div>

          <div className="flex items-center justify-center gap-6 py-2">
            <div className="relative w-28 h-28 shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#e2e8f0" strokeWidth="14" className="dark:stroke-slate-800" />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="14"
                  strokeDasharray={`${hLen} ${C}`}
                  strokeDashoffset="0"
                />
                {sLen > 0 && (
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="14"
                    strokeDasharray={`${sLen} ${C}`}
                    strokeDashoffset={`-${hLen}`}
                  />
                )}
                {iaLen > 0 && (
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="14"
                    strokeDasharray={`${iaLen} ${C}`}
                    strokeDashoffset={`-${hLen + sLen}`}
                  />
                )}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-lg font-extrabold text-slate-900 dark:text-white tabular-nums">
                  {attendanceStats.pctH}%
                </span>
                <span className="text-[10px] text-slate-500">Hadir</span>
              </div>
            </div>

            <div className="space-y-2 text-xs flex-1">
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-300 font-medium">Hadir (H)</span>
                <span className="font-mono-tabular font-bold text-emerald-600">{attendanceStats.pctH}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-300 font-medium">Sakit (S)</span>
                <span className="font-mono-tabular font-bold text-amber-600">{attendanceStats.pctS}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-300 font-medium">Izin / Alpa</span>
                <span className="font-mono-tabular font-bold text-red-600">
                  {attendanceStats.pctI + attendanceStats.pctA}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Rombongan Belajar & Fitur Naik Kelas Cepat */}
        <div className="lg:col-span-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              Daftar Kelas & Riwayat
            </h2>
            <button
              type="button"
              onClick={() => setActiveNav('kelas-presensi')}
              className="text-xs font-semibold accent-text hover:underline"
            >
              Ubah / Naik Kelas
            </button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {classes.slice(0, 4).map((cls) => {
              const count = students.filter((s) => s.classId === cls.id).length;
              return (
                <div key={cls.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Kelas {cls.nama}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Fase {cls.fase} · TA {cls.tahunAjaran}
                      {cls.history && cls.history.length > 0 ? ` · Sebelumnya ${cls.history[cls.history.length - 1].nama}` : ''}
                    </p>
                  </div>
                  <span className="font-mono-tabular font-semibold text-slate-700 dark:text-slate-300">
                    {count} Siswa
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Jurnal Mengajar Terbaru */}
        <div className="lg:col-span-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              Aktivitas Jurnal Terbaru
            </h2>
            <button
              type="button"
              onClick={() => setActiveNav('jurnal')}
              className="text-xs font-semibold accent-text hover:underline"
            >
              Lihat Semua
            </button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {journals.slice(0, 3).map((j) => {
              const cls = classes.find((c) => c.id === j.classId);
              return (
                <div key={j.id} className="py-2.5 space-y-0.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono-tabular">
                    <span>{j.date}</span>
                    <span>Kelas {cls?.nama || j.classNameSnapshot || '-'}</span>
                  </div>
                  <p className="font-semibold text-slate-900 dark:text-white truncate">{j.materi}</p>
                </div>
              );
            })}
            {journals.length === 0 && (
              <p className="py-6 text-center text-xs text-slate-500">Belum ada jurnal mengajar.</p>
            )}
          </div>
        </div>
      </section>

      {/* Generator Dokumen Cepat */}
      <section className="space-y-3">
        <div>
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Generator Dokumen & Administrasi Guru
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Setiap dokumen dilengkapi pratinjau A4 sebelum unduh PDF atau Excel.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
          {quickActions.map((act) => {
            const Icon = act.icon;
            return (
              <button
                key={act.id}
                type="button"
                onClick={() => setActiveNav(act.id)}
                className="group text-left p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-400 dark:hover:border-slate-600 transition-all"
              >
                <div className="w-10 h-10 rounded-lg accent-soft-bg accent-text flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white mt-3 text-sm">
                  {act.label}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {act.sub}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Kompilasi Vector Olahraga & E-Book Referensi Guru */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Kompilasi Vector Olahraga & E-Book Referensi Guru
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Klik ikon cabang olahraga untuk membuka E-Book ringkas berisi sejarah, perkembangan, peraturan, visual ukuran lapangan, dan perlengkapan.
            </p>
          </div>
          <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
            {SPORTS_EBOOK_REPO.length} Cabang Olahraga
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
          {SPORTS_EBOOK_REPO.map((sport) => (
            <button
              key={sport.key}
              type="button"
              onClick={() => setSelectedEbook(sport)}
              className="group text-left p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-400 dark:hover:border-slate-600 transition-all flex flex-col justify-between min-h-[144px]"
            >
              <div className="flex items-center justify-between w-full">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
                  style={{ backgroundColor: `${sport.warnaTema}18`, color: sport.warnaTema }}
                >
                  <SportEmblemVector sportKey={sport.key} className="w-8 h-8" color={sport.warnaTema} />
                </div>
                <span className="text-[11px] font-medium text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200">
                  E-Book
                </span>
              </div>

              <div className="mt-4">
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                  {sport.nama}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                  {sport.kategori} · {sport.dimensiRingkas}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Modal E-Book Referensi Olahraga */}
      {selectedEbook && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`E-Book ${selectedEbook.nama}`}
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${selectedEbook.warnaTema}20`, color: selectedEbook.warnaTema }}
                >
                  <SportEmblemVector sportKey={selectedEbook.key} className="w-6 h-6" color={selectedEbook.warnaTema} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white truncate">
                    E-Book Referensi: {selectedEbook.nama}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {selectedEbook.kategori} · {selectedEbook.indukOrganisasi}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleOpenEbookPreview(selectedEbook)}
                  className="px-3.5 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Pratinjau & Cetak A4
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedEbook(null)}
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                  aria-label="Tutup E-Book"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Visual Gambar & Ukuran Lapangan Standar
                  </h4>
                  <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                    {selectedEbook.dimensiRingkas}
                  </span>
                </div>
                <div className="max-w-2xl mx-auto">
                  <SportCourtDiagram
                    id={`ebook-court-svg-${selectedEbook.key}`}
                    sportKey={selectedEbook.key}
                    className="w-full h-auto rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    01. Sejarah Singkat
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {selectedEbook.sejarah}
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    02. Perkembangan Modern
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {selectedEbook.perkembangan}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  03. Peraturan Pokok Permainan
                </h4>
                <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc pl-5">
                  {selectedEbook.peraturan.map((rule, i) => (
                    <li key={i}>{rule}</li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    04. Rincian Ukuran Lapangan
                  </h4>
                  <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
                    <table className="w-full text-xs">
                      <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        <tr>
                          <th className="text-left px-3 py-2 font-semibold">Bagian</th>
                          <th className="text-left px-3 py-2 font-semibold">Ukuran</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {selectedEbook.ukuranLapangan.map((u, idx) => (
                          <tr key={idx}>
                            <td className="px-3 py-2 text-slate-700 dark:text-slate-200">{u.bagian}</td>
                            <td className="px-3 py-2 font-mono-tabular text-slate-900 dark:text-white font-medium">{u.ukuran}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    05. Nama & Spesifikasi Perlengkapan
                  </h4>
                  <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
                    <table className="w-full text-xs">
                      <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        <tr>
                          <th className="text-left px-3 py-2 font-semibold">Perlengkapan</th>
                          <th className="text-left px-3 py-2 font-semibold">Spesifikasi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {selectedEbook.perlengkapan.map((p, idx) => (
                          <tr key={idx}>
                            <td className="px-3 py-2 font-medium text-slate-800 dark:text-slate-100">{p.nama}</td>
                            <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{p.spesifikasi}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* A4 Preview Before Download for Sports E-Book */}
      <DocumentPreviewModal
        open={Boolean(ebookPreviewPdf)}
        onClose={() => setEbookPreviewPdf(null)}
        pdfOptions={ebookPreviewPdf}
        sportDiagramKey={selectedEbook?.key}
      />
    </div>
  );
};
