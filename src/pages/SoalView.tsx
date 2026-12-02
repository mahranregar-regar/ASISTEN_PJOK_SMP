import React, { useState } from 'react';
import { Eye, FileSpreadsheet, Plus, Sparkles, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BANK_MATERI_REPO } from '../data/curriculumRepo';
import { QuizItem } from '../types';
import { exportToExcel, PdfExportOptions } from '../utils/exportUtils';
import { DocumentPreviewModal } from '../components/DocumentPreviewModal';

export const SoalView: React.FC = () => {
  const { state, setQuizItems } = useApp();
  const { profile, quizItems } = state;

  const [selectedRepoId, setSelectedRepoId] = useState<string>(BANK_MATERI_REPO[0].id);
  const [judulUjian, setJudulUjian] = useState<string>('Asesmen Sumatif Harian');
  const [includeAnswerKey, setIncludeAnswerKey] = useState<boolean>(true);
  const [previewPdf, setPreviewPdf] = useState<PdfExportOptions | null>(null);

  const [newType, setNewType] = useState<'PG' | 'Esai'>('PG');
  const [newQuestion, setNewQuestion] = useState<string>('');
  const [newOpsi, setNewOpsi] = useState<string[]>(['', '', '', '']);
  const [newKunci, setNewKunci] = useState<string>('');

  const handleLoadFromBank = () => {
    const repo = BANK_MATERI_REPO.find((r) => r.id === selectedRepoId);
    if (!repo) return;
    const items: QuizItem[] = repo.bankSoal.map((s, idx) => ({
      id: `q-${Date.now()}-${idx}`,
      type: s.type,
      materi: repo.judul,
      pertanyaan: s.pertanyaan,
      opsi: [...s.opsi],
      kunciJawaban: s.kunciJawaban,
      skor: s.skor
    }));
    setQuizItems((prev) => [...prev, ...items]);
  };

  const handleAddManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    const item: QuizItem = {
      id: `q-man-${Date.now()}`,
      type: newType,
      materi: judulUjian,
      pertanyaan: newQuestion.trim(),
      opsi: newType === 'PG' ? newOpsi.map((o) => o.trim() || '-') : [],
      kunciJawaban: newKunci.trim() || '-',
      skor: newType === 'PG' ? 10 : 20
    };
    setQuizItems((prev) => [...prev, item]);
    setNewQuestion('');
    setNewOpsi(['', '', '', '']);
    setNewKunci('');
  };

  const handleOpenPreview = () => {
    const pgList = quizItems.filter((q) => q.type === 'PG');
    const esaiList = quizItems.filter((q) => q.type === 'Esai');

    const sections = [];
    if (pgList.length > 0) {
      sections.push({
        heading: 'A. Soal Pilihan Ganda',
        content: pgList.flatMap((q, idx) => [
          `${idx + 1}. ${q.pertanyaan}`,
          ...q.opsi.map((op, oi) => `   ${String.fromCharCode(65 + oi)}. ${op}`)
        ])
      });
    }
    if (esaiList.length > 0) {
      sections.push({
        heading: 'B. Soal Uraian / Esai',
        content: esaiList.map((q, idx) => `${idx + 1}. ${q.pertanyaan} (Skor: ${q.skor})`)
      });
    }

    const tables = includeAnswerKey
      ? [
          {
            title: 'Kunci Jawaban & Pedoman Penskoran',
            head: ['No', 'Jenis', 'Pertanyaan Ringkas', 'Kunci Jawaban', 'Skor'],
            body: quizItems.map((q, i) => [i + 1, q.type, q.pertanyaan.slice(0, 48) + '...', q.kunciJawaban, q.skor])
          }
        ]
      : [];

    setPreviewPdf({
      filename: `Soal-${judulUjian.replace(/\s+/g, '-')}.pdf`,
      docTitle: judulUjian.toUpperCase(),
      docSubtitle: `${profile.mapel} · Semester ${profile.semesterAktif} · Tahun Ajaran ${profile.tahunAjaran}`,
      profile,
      metaPairs: [
        { label: 'Nama Siswa', value: '..................................................' },
        { label: 'Kelas / Tanggal', value: '................ / .........................' }
      ],
      sections,
      tables,
      includeSignature: false
    });
  };

  const handleExportExcel = () => {
    exportToExcel(`Bank-Soal-${judulUjian.replace(/\s+/g, '-')}.xlsx`, [
      {
        sheetName: 'Daftar Soal',
        title: judulUjian,
        profile,
        headers: ['No', 'Tipe', 'Materi', 'Pertanyaan', 'Opsi A', 'Opsi B', 'Opsi C', 'Opsi D', 'Kunci Jawaban', 'Skor'],
        rows: quizItems.map((q, i) => [
          i + 1,
          q.type,
          q.materi,
          q.pertanyaan,
          q.opsi[0] || '-',
          q.opsi[1] || '-',
          q.opsi[2] || '-',
          q.opsi[3] || '-',
          q.kunciJawaban,
          q.skor
        ])
      }
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Pembuatan Soal Sederhana & Kunci Jawaban
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Ambil soal siap pakai dari bank materi atau tambahkan soal PG dan Esai secara manual.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
            <input
              type="checkbox"
              checked={includeAnswerKey}
              onChange={(e) => setIncludeAnswerKey(e.target.checked)}
            />
            Sertakan Kunci Jawaban
          </label>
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

      {/* Bank Soal Importer */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Judul Lembar Soal</label>
          <input
            type="text"
            value={judulUjian}
            onChange={(e) => setJudulUjian(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Import dari Bank Materi</label>
          <select
            value={selectedRepoId}
            onChange={(e) => setSelectedRepoId(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            {BANK_MATERI_REPO.map((m) => (
              <option key={m.id} value={m.id}>{m.judul}</option>
            ))}
          </select>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleLoadFromBank}
            className="flex-1 px-3 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-4 h-4" />
            Masukkan Soal Materi
          </button>
          <button
            type="button"
            onClick={() => setQuizItems([])}
            className="px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300"
          >
            Kosongkan
          </button>
        </div>
      </div>

      {/* Add Manual Question */}
      <form onSubmit={handleAddManual} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">Tambah Soal Manual</h2>
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            {(['PG', 'Esai'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setNewType(t)}
                className={`px-3 py-1 text-xs font-semibold rounded-md ${
                  newType === t ? 'accent-bg text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {t === 'PG' ? 'Pilihan Ganda' : 'Uraian / Esai'}
              </button>
            ))}
          </div>
        </div>

        <textarea
          rows={2}
          placeholder="Tulis pertanyaan di sini..."
          value={newQuestion}
          onChange={(e) => setNewQuestion(e.target.value)}
          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
        />

        {newType === 'PG' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {newOpsi.map((op, i) => (
              <input
                key={i}
                type="text"
                placeholder={`Pilihan ${String.fromCharCode(65 + i)}`}
                value={op}
                onChange={(e) => {
                  const next = [...newOpsi];
                  next[i] = e.target.value;
                  setNewOpsi(next);
                }}
                className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            ))}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            placeholder="Kunci jawaban / pedoman penskoran..."
            value={newKunci}
            onChange={(e) => setNewKunci(e.target.value)}
            className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          />
          <button
            type="submit"
            className="px-4 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            Tambah Soal
          </button>
        </div>
      </form>

      {/* Questions List */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
        {quizItems.map((q, idx) => (
          <div key={q.id} className="p-4 flex items-start justify-between gap-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-mono-tabular font-bold text-slate-900 dark:text-white">#{idx + 1}</span>
                <span aria-hidden="true">·</span>
                <span>{q.type === 'PG' ? 'Pilihan Ganda' : 'Uraian'}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">Skor {q.skor}</span>
              </div>
              <p className="font-medium text-slate-900 dark:text-white">{q.pertanyaan}</p>
              {q.opsi.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-slate-600 dark:text-slate-300 pl-2">
                  {q.opsi.map((o, oi) => (
                    <div key={oi}>{String.fromCharCode(65 + oi)}. {o}</div>
                  ))}
                </div>
              )}
              <p className="text-xs text-emerald-700 dark:text-emerald-400">
                Kunci: {q.kunciJawaban}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setQuizItems((prev) => prev.filter((item) => item.id !== q.id))}
              className="p-1.5 text-slate-400 hover:text-red-600 shrink-0"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {quizItems.length === 0 && (
          <div className="p-8 text-center text-sm text-slate-500">
            Belum ada soal. Klik "Masukkan Soal Materi" di atas untuk mengisi soal otomatis.
          </div>
        )}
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
