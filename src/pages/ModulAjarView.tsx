import React, { useState } from 'react';
import {
  Eye,
  FileSpreadsheet,
  Layers,
  Plus,
  Save,
  Sparkles,
  Trash2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BANK_MATERI_REPO, DIMENSI_PROFIL_LULUSAN, RepoMateriItem } from '../data/curriculumRepo';
import { FaseType, ModulAjarData, PertemuanLangkah, SemesterType } from '../types';
import { exportToExcel, PdfExportOptions } from '../utils/exportUtils';
import { DocumentPreviewModal } from '../components/DocumentPreviewModal';

function buildPertemuanList(repo: RepoMateriItem, count: number): PertemuanLangkah[] {
  const list: PertemuanLangkah[] = [];
  for (let i = 0; i < count; i++) {
    const tpl = repo.pertemuanTemplates[i % repo.pertemuanTemplates.length];
    list.push({
      pertemuanKe: i + 1,
      topik: count > repo.pertemuanTemplates.length && i >= repo.pertemuanTemplates.length
        ? `${tpl.topik} (Penguatan Lanjutan ${i + 1})`
        : tpl.topik,
      memahami: tpl.memahami,
      mengaplikasi: tpl.mengaplikasi,
      merefleksi: tpl.merefleksi
    });
  }
  return list;
}

export const ModulAjarView: React.FC = () => {
  const { state, setModulList, setLkpdDraft, setActiveNav } = useApp();
  const { profile, modulList } = state;

  const initialRepo = BANK_MATERI_REPO[0];
  const [selectedRepoId, setSelectedRepoId] = useState<string>(initialRepo.id);
  const [jenjang, setJenjang] = useState<string>('SMP / Fase D');
  const [fase, setFase] = useState<FaseType>('D');
  const [kelas, setKelas] = useState<string>('VII');
  const [semester, setSemester] = useState<SemesterType>(profile.semesterAktif);
  const [mapel, setMapel] = useState<string>(initialRepo.mapel);
  const [materi, setMateri] = useState<string>(initialRepo.judul);
  const [sportKey, setSportKey] = useState<string>(initialRepo.sportKey);
  const [alokasiWaktuJP, setAlokasiWaktuJP] = useState<number>(initialRepo.jpDefault);
  const [jumlahPertemuan, setJumlahPertemuan] = useState<number>(3);
  const [cp, setCp] = useState<string>(initialRepo.cpByFase['D']);
  const [tpList, setTpList] = useState<string[]>([...initialRepo.tpList]);
  const [dimensi, setDimensi] = useState<string[]>([...initialRepo.dimensiRekomendasi]);
  const [desain, setDesain] = useState({ ...initialRepo.desainPembelajaran });
  const [pertemuanList, setPertemuanList] = useState<PertemuanLangkah[]>(
    buildPertemuanList(initialRepo, 3)
  );
  const [rubrik, setRubrik] = useState(initialRepo.rubrikDefault.map((r) => ({ ...r })));
  const [refleksiGuru, setRefleksiGuru] = useState<string>(
    'Apakah seluruh peserta didik terlibat aktif secara fisik, kognitif, dan emosional selama pembelajaran mendalam berlangsung? Perlu penyesuaian diferensiasi untuk pertemuan berikutnya.'
  );
  const [refleksiSiswa, setRefleksiSiswa] = useState<string>(
    '1. Gerakan atau konsep apa yang paling kamu kuasai hari ini?\n2. Bagian mana yang masih menantang dan bagaimana rencanamu untuk memperbaikinya?\n3. Bagaimana kerja sama dengan teman kelompokmu hari ini?'
  );
  const [previewPdf, setPreviewPdf] = useState<PdfExportOptions | null>(null);
  const [saveFeedback, setSaveFeedback] = useState<string>('');

  const applyRepositoryTopic = (repoId: string, targetFase: FaseType = fase, targetMeetings: number = jumlahPertemuan) => {
    const repo = BANK_MATERI_REPO.find((r) => r.id === repoId);
    if (!repo) return;
    setSelectedRepoId(repo.id);
    setMapel(repo.mapel);
    setMateri(repo.judul);
    setSportKey(repo.sportKey);
    setAlokasiWaktuJP(repo.jpDefault);
    setCp(repo.cpByFase[targetFase]);
    setTpList([...repo.tpList]);
    setDimensi([...repo.dimensiRekomendasi]);
    setDesain({ ...repo.desainPembelajaran });
    setPertemuanList(buildPertemuanList(repo, targetMeetings));
    setRubrik(repo.rubrikDefault.map((r) => ({ ...r })));
  };

  const handleFaseChange = (newFase: FaseType) => {
    setFase(newFase);
    const jenjangMap: Record<FaseType, string> = {
      A: 'SD Kelas 1–2',
      B: 'SD Kelas 3–4',
      C: 'SD Kelas 5–6',
      D: 'SMP Kelas 7–9',
      E: 'SMA/SMK Kelas 10',
      F: 'SMA/SMK Kelas 11–12'
    };
    setJenjang(`${jenjangMap[newFase]} / Fase ${newFase}`);
    const repo = BANK_MATERI_REPO.find((r) => r.id === selectedRepoId);
    if (repo) {
      setCp(repo.cpByFase[newFase]);
    }
  };

  const handlePertemuanCountChange = (count: number) => {
    const clamped = Math.max(1, Math.min(8, count));
    setJumlahPertemuan(clamped);
    const repo = BANK_MATERI_REPO.find((r) => r.id === selectedRepoId) || BANK_MATERI_REPO[0];
    setPertemuanList((prev) => {
      const next: PertemuanLangkah[] = [];
      for (let i = 0; i < clamped; i++) {
        if (prev[i]) {
          next.push(prev[i]);
        } else {
          const tpl = repo.pertemuanTemplates[i % repo.pertemuanTemplates.length];
          next.push({
            pertemuanKe: i + 1,
            topik: `${tpl.topik} (Pertemuan ${i + 1})`,
            memahami: tpl.memahami,
            mengaplikasi: tpl.mengaplikasi,
            merefleksi: tpl.merefleksi
          });
        }
      }
      return next;
    });
  };

  const toggleDimensi = (nama: string) => {
    setDimensi((prev) => (prev.includes(nama) ? prev.filter((d) => d !== nama) : [...prev, nama]));
  };

  const handleSaveModul = () => {
    const data: ModulAjarData = {
      id: `mod-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
      jenjang,
      fase,
      kelas,
      semester,
      mapel,
      materi,
      sportKey,
      alokasiWaktuJP,
      jumlahPertemuan,
      capaianPembelajaran: cp,
      tujuanPembelajaran: tpList,
      dimensiProfilLulusan: dimensi,
      desainPembelajaran: desain,
      pertemuanList,
      rubrikPenilaian: rubrik,
      refleksiGuru,
      refleksiSiswa
    };
    setModulList((prev) => [data, ...prev]);
    setSaveFeedback('Modul Ajar berhasil disimpan ke arsip!');
    setTimeout(() => setSaveFeedback(''), 3000);
  };

  const handleOpenLkpdFromModul = () => {
    const repo = BANK_MATERI_REPO.find((r) => r.id === selectedRepoId) || BANK_MATERI_REPO[0];
    setLkpdDraft({
      id: `lkpd-${Date.now()}`,
      materi,
      mapel,
      fase,
      kelas,
      semester,
      sportKey,
      showCourtDiagram: true,
      galleryImages: [],
      tujuan: tpList[0] || repo.lkpdTemplate.tujuan,
      petunjuk: [...repo.lkpdTemplate.petunjuk],
      alatBahan: [...repo.lkpdTemplate.alatBahan],
      aktivitas: repo.lkpdTemplate.aktivitas.map((a) => ({ ...a })),
      pertanyaanRefleksi: [...repo.lkpdTemplate.pertanyaanRefleksi]
    });
    setActiveNav('lkpd');
  };

  const buildPdfOptions = (): PdfExportOptions => ({
    filename: `Modul-Ajar-${materi.slice(0, 30).replace(/[^a-zA-Z0-9]+/g, '-')}.pdf`,
    docTitle: 'MODUL AJAR PEMBELAJARAN MENDALAM',
    docSubtitle: `${mapel} · Fase ${fase} (${kelas}) · Semester ${semester} · ${profile.tahunAjaran}`,
    profile,
    metaPairs: [
      { label: 'Penyusun', value: profile.nama },
      { label: 'Satuan Pendidikan', value: profile.sekolah },
      { label: 'Materi Pokok', value: materi },
      { label: 'Alokasi Waktu', value: `${alokasiWaktuJP} JP (${jumlahPertemuan} Pertemuan)` }
    ],
    sections: [
      { heading: 'A. Capaian Pembelajaran (CP)', content: cp },
      { heading: 'B. Tujuan Pembelajaran (TP)', content: tpList.map((t, i) => `${i + 1}. ${t}`) },
      { heading: 'C. Dimensi Profil Lulusan', content: dimensi.map((d, i) => `${i + 1}. ${d}`) },
      {
        heading: 'D. Desain Pembelajaran Mendalam',
        content: [
          `• Praktik Pedagogis: ${desain.praktikPedagogis}`,
          `• Kemitraan Pembelajaran: ${desain.kemitraan}`,
          `• Lingkungan Pembelajaran: ${desain.lingkungan}`,
          `• Pemanfaatan Digital: ${desain.pemanfaatanDigital}`
        ]
      },
      {
        heading: 'G. Refleksi Guru & Peserta Didik',
        content: [`Refleksi Guru: ${refleksiGuru}`, `Refleksi Peserta Didik:\n${refleksiSiswa}`]
      }
    ],
    tables: [
      {
        title: 'E. Langkah-Langkah Pengalaman Belajar per Pertemuan',
        head: ['Pertemuan', 'Memahami', 'Mengaplikasi', 'Merefleksi'],
        body: pertemuanList.map((p) => [
          `Pertemuan ${p.pertemuanKe}\n(${p.topik})`,
          p.memahami,
          p.mengaplikasi,
          p.merefleksi
        ])
      },
      {
        title: 'F. Rubrik Penilaian Autentik (Skala 1–4)',
        head: ['Aspek Penilaian', 'Skor 4 (Mahir)', 'Skor 3 (Cakap)', 'Skor 2 (Berkembang)', 'Skor 1 (Awal)'],
        body: rubrik.map((r) => [r.aspek, r.kriteria4, r.kriteria3, r.kriteria2, r.kriteria1])
      }
    ],
    includeSignature: true
  });

  const handleDownloadExcel = () => {
    exportToExcel(`Modul-Ajar-${materi.slice(0, 25).replace(/[^a-zA-Z0-9]+/g, '-')}.xlsx`, [
      {
        sheetName: 'Ringkasan Modul',
        title: `MODUL AJAR: ${materi}`,
        profile,
        headers: ['Komponen', 'Uraian'],
        rows: [
          ['Mata Pelajaran', mapel],
          ['Fase / Kelas / Semester', `Fase ${fase} / Kelas ${kelas} / Semester ${semester}`],
          ['Alokasi Waktu', `${alokasiWaktuJP} JP (${jumlahPertemuan} Pertemuan)`],
          ['Capaian Pembelajaran', cp],
          ['Tujuan Pembelajaran', tpList.join(' | ')],
          ['Dimensi Profil Lulusan', dimensi.join(', ')],
          ['Praktik Pedagogis', desain.praktikPedagogis],
          ['Kemitraan', desain.kemitraan],
          ['Lingkungan Pembelajaran', desain.lingkungan],
          ['Pemanfaatan Digital', desain.pemanfaatanDigital],
          ['Refleksi Guru', refleksiGuru],
          ['Refleksi Siswa', refleksiSiswa]
        ]
      },
      {
        sheetName: 'Langkah Pertemuan',
        title: 'LANGKAH PENGALAMAN BELAJAR',
        profile,
        headers: ['Pertemuan Ke', 'Topik', 'Memahami', 'Mengaplikasi', 'Merefleksi'],
        rows: pertemuanList.map((p) => [p.pertemuanKe, p.topik, p.memahami, p.mengaplikasi, p.merefleksi])
      },
      {
        sheetName: 'Rubrik Penilaian',
        title: 'RUBRIK PENILAIAN',
        profile,
        headers: ['Aspek', 'Skor 4', 'Skor 3', 'Skor 2', 'Skor 1'],
        rows: rubrik.map((r) => [r.aspek, r.kriteria4, r.kriteria3, r.kriteria2, r.kriteria1])
      }
    ]);
  };

  return (
    <div className="space-y-6">
      {/* Toolbar Header */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Generator Modul Ajar Pembelajaran Mendalam
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Pilih materi bebas lintas semester langsung dari perbendaharaan aplikasi, atur jumlah pertemuan, lalu cetak PDF A4 atau Excel.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleOpenLkpdFromModul}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Layers className="w-4 h-4" />
            Buat LKPD 1 Lembar
          </button>
          <button
            type="button"
            onClick={handleSaveModul}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Save className="w-4 h-4" />
            Simpan Arsip
          </button>
          <button
            type="button"
            onClick={handleDownloadExcel}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <FileSpreadsheet className="w-4 h-4" />
            Excel
          </button>
          <button
            type="button"
            onClick={() => setPreviewPdf(buildPdfOptions())}
            className="px-4 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Eye className="w-4 h-4" />
            Pratinjau & Cetak PDF A4
          </button>
        </div>
      </div>

      {saveFeedback && (
        <div className="no-print px-4 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-medium text-emerald-800 dark:text-emerald-200">
          {saveFeedback}
        </div>
      )}

      <div className="space-y-6 no-print">
          {/* Quick Repository Selector */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 accent-text" />
                <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                  Isi Otomatis dari Perbendaharaan Materi (Bebas Pilih di Semester {semester})
                </h2>
              </div>
              <span className="text-xs text-slate-500">Semua materi tersedia untuk Semester Ganjil & Genap</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  Pilih Materi dari Bank Perbendaharaan
                </label>
                <select
                  value={selectedRepoId}
                  onChange={(e) => applyRepositoryTopic(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  {BANK_MATERI_REPO.map((item) => (
                    <option key={item.id} value={item.id}>
                      [{item.kategori}] {item.judul}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  Semester (Tanpa Batas Materi)
                </label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value as SemesterType)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  <option value="Ganjil">Semester Ganjil</option>
                  <option value="Genap">Semester Genap</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  Fase Kurikulum
                </label>
                <select
                  value={fase}
                  onChange={(e) => handleFaseChange(e.target.value as FaseType)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  {(['A', 'B', 'C', 'D', 'E', 'F'] as FaseType[]).map((f) => (
                    <option key={f} value={f}>Fase {f}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Kelas</label>
                <input
                  type="text"
                  value={kelas}
                  onChange={(e) => setKelas(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Judul Materi Ajar</label>
                <input
                  type="text"
                  value={materi}
                  onChange={(e) => setMateri(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Jumlah JP</label>
                  <input
                    type="number"
                    min={1}
                    max={24}
                    value={alokasiWaktuJP}
                    onChange={(e) => setAlokasiWaktuJP(Number(e.target.value) || 2)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono-tabular"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Pertemuan</label>
                  <input
                    type="number"
                    min={1}
                    max={8}
                    value={jumlahPertemuan}
                    onChange={(e) => handlePertemuanCountChange(Number(e.target.value) || 1)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-mono-tabular"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* CP, TP & 8 Dimensi Profil Lulusan */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                Capaian Pembelajaran (CP)
              </label>
              <textarea
                rows={2}
                value={cp}
                onChange={(e) => setCp(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Tujuan Pembelajaran (TP)
                </label>
                <button
                  type="button"
                  onClick={() => setTpList((prev) => [...prev, 'Tujuan pembelajaran tambahan...'])}
                  className="text-xs font-semibold accent-text flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Tambah TP
                </button>
              </div>
              <div className="space-y-2">
                {tpList.map((tp, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-xs font-mono-tabular text-slate-400 w-5">{idx + 1}.</span>
                    <input
                      type="text"
                      value={tp}
                      onChange={(e) => {
                        const next = [...tpList];
                        next[idx] = e.target.value;
                        setTpList(next);
                      }}
                      className="flex-1 px-3 py-1.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    />
                    {tpList.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setTpList((prev) => prev.filter((_, i) => i !== idx))}
                        className="p-1.5 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">
                8 Dimensi Profil Lulusan (Pembelajaran Mendalam)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {DIMENSI_PROFIL_LULUSAN.map((d) => {
                  const checked = dimensi.includes(d.nama);
                  return (
                    <label
                      key={d.id}
                      className={`p-2.5 rounded-lg border cursor-pointer text-xs transition-colors ${
                        checked
                          ? 'accent-soft-bg accent-border text-slate-900 dark:text-white font-semibold'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDimensi(d.nama)}
                          className="mt-0.5"
                        />
                        <span>{d.nama}</span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Desain Pembelajaran */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              Desain Pembelajaran Mendalam
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Praktik Pedagogis</label>
                <textarea
                  rows={2}
                  value={desain.praktikPedagogis}
                  onChange={(e) => setDesain({ ...desain, praktikPedagogis: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Kemitraan Pembelajaran</label>
                <textarea
                  rows={2}
                  value={desain.kemitraan}
                  onChange={(e) => setDesain({ ...desain, kemitraan: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Lingkungan Pembelajaran</label>
                <textarea
                  rows={2}
                  value={desain.lingkungan}
                  onChange={(e) => setDesain({ ...desain, lingkungan: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Pemanfaatan Digital</label>
                <textarea
                  rows={2}
                  value={desain.pemanfaatanDigital}
                  onChange={(e) => setDesain({ ...desain, pemanfaatanDigital: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
            </div>
          </section>

          {/* Langkah Pengalaman Belajar Tiap Pertemuan */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                Langkah-Langkah Pengalaman Belajar ({pertemuanList.length} Pertemuan)
              </h3>
              <span className="text-xs text-slate-500">Memahami · Mengaplikasi · Merefleksi</span>
            </div>

            <div className="space-y-4">
              {pertemuanList.map((p, idx) => (
                <div key={p.pertemuanKe} className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-between">
                    <span className="font-display font-bold text-xs accent-text">
                      Pertemuan ke-{p.pertemuanKe}
                    </span>
                    <input
                      type="text"
                      value={p.topik}
                      onChange={(e) => {
                        const next = [...pertemuanList];
                        next[idx] = { ...p, topik: e.target.value };
                        setPertemuanList(next);
                      }}
                      className="flex-1 sm:max-w-md px-3 py-1 text-xs font-semibold rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">1. Memahami (Berkesadaran)</label>
                      <textarea
                        rows={3}
                        value={p.memahami}
                        onChange={(e) => {
                          const next = [...pertemuanList];
                          next[idx] = { ...p, memahami: e.target.value };
                          setPertemuanList(next);
                        }}
                        className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">2. Mengaplikasi (Bermakna)</label>
                      <textarea
                        rows={3}
                        value={p.mengaplikasi}
                        onChange={(e) => {
                          const next = [...pertemuanList];
                          next[idx] = { ...p, mengaplikasi: e.target.value };
                          setPertemuanList(next);
                        }}
                        className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">3. Merefleksi (Menggembirakan)</label>
                      <textarea
                        rows={3}
                        value={p.merefleksi}
                        onChange={(e) => {
                          const next = [...pertemuanList];
                          next[idx] = { ...p, merefleksi: e.target.value };
                          setPertemuanList(next);
                        }}
                        className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Rubrik & Refleksi */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              Rubrik Penilaian & Refleksi
            </h3>
            <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="p-2 text-left">Aspek</th>
                    <th className="p-2 text-left">Skor 4 (Mahir)</th>
                    <th className="p-2 text-left">Skor 3 (Cakap)</th>
                    <th className="p-2 text-left">Skor 2 (Berkembang)</th>
                    <th className="p-2 text-left">Skor 1 (Awal)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {rubrik.map((r, i) => (
                    <tr key={i}>
                      <td className="p-2 font-semibold text-slate-800 dark:text-slate-100">{r.aspek}</td>
                      <td className="p-2 text-slate-600 dark:text-slate-300">{r.kriteria4}</td>
                      <td className="p-2 text-slate-600 dark:text-slate-300">{r.kriteria3}</td>
                      <td className="p-2 text-slate-600 dark:text-slate-300">{r.kriteria2}</td>
                      <td className="p-2 text-slate-600 dark:text-slate-300">{r.kriteria1}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Refleksi Guru</label>
                <textarea
                  rows={3}
                  value={refleksiGuru}
                  onChange={(e) => setRefleksiGuru(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Refleksi Peserta Didik</label>
                <textarea
                  rows={3}
                  value={refleksiSiswa}
                  onChange={(e) => setRefleksiSiswa(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
            </div>
          </section>

          {/* Arsip Modul Tersimpan */}
          {modulList.length > 0 && (
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                Arsip Modul Ajar Tersimpan ({modulList.length})
              </h3>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {modulList.map((m) => (
                  <div key={m.id} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{m.materi}</p>
                      <p className="text-slate-500">Fase {m.fase} · Semester {m.semester} · {m.jumlahPertemuan} Pertemuan · {m.createdAt}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setModulList((prev) => prev.filter((item) => item.id !== m.id))}
                      className="text-red-600 hover:underline"
                    >
                      Hapus
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

      <DocumentPreviewModal
        open={Boolean(previewPdf)}
        onClose={() => setPreviewPdf(null)}
        pdfOptions={previewPdf}
        onDownloadExcel={handleDownloadExcel}
        excelLabel="Download Excel"
      />
    </div>
  );
};
