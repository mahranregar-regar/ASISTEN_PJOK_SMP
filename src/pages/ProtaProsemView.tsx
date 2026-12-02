import React, { useState } from 'react';
import { Eye, FileSpreadsheet, Plus, Sparkles, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BANK_MATERI_REPO } from '../data/curriculumRepo';
import { ProtaProsemItem, SemesterType } from '../types';
import { exportToExcel, PdfExportOptions } from '../utils/exportUtils';
import { DocumentPreviewModal } from '../components/DocumentPreviewModal';

const MINGGU_GANJIL = ['Jul-M3', 'Jul-M4', 'Ags-M1', 'Ags-M2', 'Ags-M3', 'Ags-M4', 'Sep-M1', 'Sep-M2', 'Sep-M3', 'Okt-M1', 'Okt-M2', 'Okt-M3', 'Nov-M1', 'Nov-M2', 'Nov-M3', 'Des-M1'];
const MINGGU_GENAP = ['Jan-M2', 'Jan-M3', 'Jan-M4', 'Feb-M1', 'Feb-M2', 'Feb-M3', 'Feb-M4', 'Mar-M1', 'Mar-M2', 'Apr-M1', 'Apr-M2', 'Apr-M3', 'Mei-M1', 'Mei-M2', 'Mei-M3', 'Jun-M1'];

export const ProtaProsemView: React.FC = () => {
  const { state, setProtaProsem } = useApp();
  const { profile, protaProsem } = state;

  const [activeTab, setActiveTab] = useState<'prota' | 'prosem'>('prota');
  const [filterSemester, setFilterSemester] = useState<SemesterType>('Ganjil');
  const [selectedRepoId, setSelectedRepoId] = useState<string>(BANK_MATERI_REPO[0].id);
  const [previewPdf, setPreviewPdf] = useState<PdfExportOptions | null>(null);

  const handleAutoGenerateAll = () => {
    const generated: ProtaProsemItem[] = BANK_MATERI_REPO.map((item, idx) => {
      const sem: SemesterType = idx < Math.ceil(BANK_MATERI_REPO.length / 2) ? 'Ganjil' : 'Genap';
      const slots = sem === 'Ganjil' ? MINGGU_GANJIL : MINGGU_GENAP;
      const start = (idx % 5) * 2;
      return {
        id: `pp-auto-${Date.now()}-${idx}`,
        semester: sem,
        fase: 'D',
        kelas: 'VII',
        materi: item.judul,
        tpRingkas: item.tpList[0],
        jp: item.jpDefault,
        bulanMinggu: [slots[start] || slots[0], slots[start + 1] || slots[1]]
      };
    });
    setProtaProsem(generated);
  };

  const handleAddFromRepo = (targetSemester: SemesterType) => {
    const repo = BANK_MATERI_REPO.find((r) => r.id === selectedRepoId);
    if (!repo) return;
    const slots = targetSemester === 'Ganjil' ? MINGGU_GANJIL : MINGGU_GENAP;
    setProtaProsem((prev) => [
      ...prev,
      {
        id: `pp-${Date.now()}`,
        semester: targetSemester,
        fase: 'D',
        kelas: 'VII',
        materi: repo.judul,
        tpRingkas: repo.tpList[0],
        jp: repo.jpDefault,
        bulanMinggu: [slots[0], slots[1]]
      }
    ]);
  };

  const toggleWeekSlot = (itemId: string, slot: string) => {
    setProtaProsem((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              bulanMinggu: item.bulanMinggu.includes(slot)
                ? item.bulanMinggu.filter((s) => s !== slot)
                : [...item.bulanMinggu, slot]
            }
          : item
      )
    );
  };

  const totalJpGanjil = protaProsem.filter((i) => i.semester === 'Ganjil').reduce((a, b) => a + b.jp, 0);
  const totalJpGenap = protaProsem.filter((i) => i.semester === 'Genap').reduce((a, b) => a + b.jp, 0);
  const prosemItems = protaProsem.filter((i) => i.semester === filterSemester);
  const weekSlots = filterSemester === 'Ganjil' ? MINGGU_GANJIL : MINGGU_GENAP;

  const handleOpenPreview = () => {
    if (activeTab === 'prota') {
      setPreviewPdf({
        filename: `Prota-${profile.tahunAjaran.replace('/', '-')}.pdf`,
        docTitle: 'PROGRAM TAHUNAN (PROTA)',
        docSubtitle: `${profile.mapel} · Tahun Ajaran ${profile.tahunAjaran}`,
        profile,
        metaPairs: [
          { label: 'Total JP Ganjil', value: `${totalJpGanjil} JP` },
          { label: 'Total JP Genap', value: `${totalJpGenap} JP` }
        ],
        tables: [
          {
            head: ['No', 'Semester', 'Materi Pokok', 'Tujuan Pembelajaran Ringkas', 'JP'],
            body: protaProsem.map((item, i) => [
              i + 1,
              item.semester,
              item.materi,
              item.tpRingkas,
              `${item.jp} JP`
            ])
          }
        ]
      });
    } else {
      setPreviewPdf({
        filename: `Prosem-${filterSemester}-${profile.tahunAjaran.replace('/', '-')}.pdf`,
        docTitle: `PROGRAM SEMESTER (PROSEM) ${filterSemester.toUpperCase()}`,
        docSubtitle: `${profile.mapel} · Tahun Ajaran ${profile.tahunAjaran}`,
        profile,
        tables: [
          {
            head: ['No', 'Materi Pokok', 'JP', 'Distribusi Minggu Efektif'],
            body: prosemItems.map((item, i) => [
              i + 1,
              item.materi,
              `${item.jp} JP`,
              item.bulanMinggu.join(', ') || '-'
            ])
          }
        ]
      });
    }
  };

  const handleExportExcel = () => {
    exportToExcel(`Prota-Prosem-${profile.tahunAjaran.replace('/', '-')}.xlsx`, [
      {
        sheetName: 'Program Tahunan',
        title: `PROGRAM TAHUNAN (PROTA) ${profile.tahunAjaran}`,
        profile,
        headers: ['No', 'Semester', 'Fase', 'Kelas', 'Materi Pokok', 'Tujuan Pembelajaran', 'Alokasi JP'],
        rows: protaProsem.map((item, i) => [i + 1, item.semester, item.fase, item.kelas, item.materi, item.tpRingkas, item.jp])
      },
      {
        sheetName: `Prosem ${filterSemester}`,
        title: `PROGRAM SEMESTER ${filterSemester.toUpperCase()}`,
        profile,
        headers: ['No', 'Materi Pokok', 'JP', ...weekSlots],
        rows: prosemItems.map((item, i) => [
          i + 1,
          item.materi,
          item.jp,
          ...weekSlots.map((w) => (item.bulanMinggu.includes(w) ? '✓' : ''))
        ])
      }
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Program Tahunan (Prota) & Program Semester (Prosem)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Susun Prota & Prosem otomatis tanpa membatasi materi pada semester tertentu.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleAutoGenerateAll}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-4 h-4 accent-text" />
            Susun Otomatis Semua Materi
          </button>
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
            Pratinjau & PDF A4
          </button>
        </div>
      </div>

      {/* Mode Switch + Add Material Bar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('prota')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'prota' ? 'accent-bg text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Program Tahunan ({protaProsem.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('prosem')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'prosem' ? 'accent-bg text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Program Semester
            </button>
          </div>

          {activeTab === 'prosem' && (
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
              {(['Ganjil', 'Genap'] as SemesterType[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setFilterSemester(s)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 ${
                    filterSemester === s ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs' : 'text-slate-500'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedRepoId}
            onChange={(e) => setSelectedRepoId(e.target.value)}
            className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white max-w-xs"
          >
            {BANK_MATERI_REPO.map((m) => (
              <option key={m.id} value={m.id}>{m.judul}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => handleAddFromRepo(activeTab === 'prosem' ? filterSemester : 'Ganjil')}
            className="px-3 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Tambah ke {activeTab === 'prosem' ? `Sem. ${filterSemester}` : 'Ganjil'}
          </button>
          {activeTab === 'prota' && (
            <button
              type="button"
              onClick={() => handleAddFromRepo('Genap')}
              className="px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah ke Genap
            </button>
          )}
        </div>
      </div>

      {activeTab === 'prota' ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
            <span>Total Alokasi Tahunan: <strong className="text-slate-900 dark:text-white font-mono-tabular">{totalJpGanjil + totalJpGenap} JP</strong></span>
            <span className="font-mono-tabular">Ganjil: {totalJpGanjil} JP · Genap: {totalJpGenap} JP</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="p-3 text-left w-10">No</th>
                  <th className="p-3 text-left w-28">Semester</th>
                  <th className="p-3 text-left">Materi Pokok</th>
                  <th className="p-3 text-left">Tujuan Pembelajaran Ringkas</th>
                  <th className="p-3 text-right w-24">JP</th>
                  <th className="p-3 text-center w-16">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {protaProsem.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-mono-tabular text-slate-500">{idx + 1}</td>
                    <td className="p-3">
                      <select
                        value={item.semester}
                        onChange={(e) =>
                          setProtaProsem((prev) =>
                            prev.map((x) => (x.id === item.id ? { ...x, semester: e.target.value as SemesterType } : x))
                          )
                        }
                        className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      >
                        <option value="Ganjil">Ganjil</option>
                        <option value="Genap">Genap</option>
                      </select>
                    </td>
                    <td className="p-3 font-medium text-slate-900 dark:text-white">{item.materi}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">{item.tpRingkas}</td>
                    <td className="p-3 text-right">
                      <input
                        type="number"
                        min={1}
                        max={30}
                        value={item.jp}
                        onChange={(e) =>
                          setProtaProsem((prev) =>
                            prev.map((x) => (x.id === item.id ? { ...x, jp: Number(e.target.value) || 2 } : x))
                          )
                        }
                        className="w-16 px-2 py-1 text-right font-mono-tabular rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      />
                    </td>
                    <td className="p-3 text-center">
                      <button
                        type="button"
                        onClick={() => setProtaProsem((prev) => prev.filter((x) => x.id !== item.id))}
                        className="p-1 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500">
            Klik sel minggu di bawah untuk menandai distribusi pelaksanaan pembelajaran pada Semester {filterSemester}.
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[11px]">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="p-2.5 text-left min-w-[220px]">Materi Pokok</th>
                  <th className="p-2.5 text-center w-12">JP</th>
                  {weekSlots.map((slot) => (
                    <th key={slot} className="p-1.5 text-center font-mono-tabular whitespace-nowrap">{slot}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {prosemItems.map((item) => (
                  <tr key={item.id}>
                    <td className="p-2.5 font-medium text-slate-900 dark:text-white">{item.materi}</td>
                    <td className="p-2.5 text-center font-mono-tabular">{item.jp}</td>
                    {weekSlots.map((slot) => {
                      const active = item.bulanMinggu.includes(slot);
                      return (
                        <td key={slot} className="p-1 text-center">
                          <button
                            type="button"
                            onClick={() => toggleWeekSlot(item.id, slot)}
                            className={`w-6 h-6 rounded text-xs font-bold transition-colors ${
                              active
                                ? 'accent-bg text-white'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                            }`}
                          >
                            {active ? '✓' : ''}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
                {prosemItems.length === 0 && (
                  <tr>
                    <td colSpan={weekSlots.length + 2} className="p-6 text-center text-slate-500">
                      Belum ada materi di Semester {filterSemester}. Pilih materi di atas dan klik tambah.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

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
