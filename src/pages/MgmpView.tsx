import React, { useState } from 'react';
import { Eye, FileSpreadsheet, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MgmpReport } from '../types';
import { exportToExcel, PdfExportOptions } from '../utils/exportUtils';
import { DocumentPreviewModal } from '../components/DocumentPreviewModal';

export const MgmpView: React.FC = () => {
  const { state, setMgmpReports } = useApp();
  const { profile, mgmpReports } = state;

  const [tanggal, setTanggal] = useState<string>(new Date().toISOString().slice(0, 10));
  const [tempat, setTempat] = useState<string>(profile.sekolah);
  const [tema, setTema] = useState<string>('Penyusunan Modul Ajar Pembelajaran Mendalam & Asesmen Autentik');
  const [pemateri, setPemateri] = useState<string>('Tim Pengurus MGMP');
  const [agenda, setAgenda] = useState<string>('1. Pembukaan\n2. Pemaparan Materi & Diskusi\n3. Praktik Penyusunan Perangkat\n4. Penutup & RTL');
  const [hasilPembahasan, setHasilPembahasan] = useState<string>('Seluruh guru menyepakati format modul ajar 8 Dimensi Profil Lulusan serta LKPD 1 lembar ukuran A4.');
  const [tindakLanjut, setTindakLanjut] = useState<string>('Implementasi perangkat ajar di kelas masing-masing dan evaluasi pada pertemuan MGMP bulan depan.');
  const [pesertaText, setPesertaText] = useState<string>(`${profile.nama}\nBudi Santoso, S.Pd.\nSiti Rahma, S.Pd.`);
  const [previewState, setPreviewState] = useState<{
    pdf: PdfExportOptions;
    report: MgmpReport;
  } | null>(null);

  const handleSaveReport = (e: React.FormEvent) => {
    e.preventDefault();
    const item: MgmpReport = {
      id: `mgmp-${Date.now()}`,
      tanggal,
      tempat,
      tema,
      pemateri,
      agenda,
      hasilPembahasan,
      tindakLanjut,
      peserta: pesertaText.split(/\r?\n/).map((s) => s.trim()).filter(Boolean)
    };
    setMgmpReports((prev) => [item, ...prev]);
  };

  const handleOpenPreview = (rep: MgmpReport) => {
    setPreviewState({
      report: rep,
      pdf: {
        filename: `Laporan-MGMP-${rep.tanggal}.pdf`,
        docTitle: 'LAPORAN KEGIATAN MUSYAWARAH GURU MATA PELAJARAN (MGMP)',
        docSubtitle: `${profile.mapel} · Tahun Ajaran ${profile.tahunAjaran}`,
        profile,
        metaPairs: [
          { label: 'Hari / Tanggal', value: rep.tanggal },
          { label: 'Tempat Kegiatan', value: rep.tempat },
          { label: 'Tema / Topik', value: rep.tema },
          { label: 'Narasumber', value: rep.pemateri }
        ],
        sections: [
          { heading: '1. Susunan Agenda Kegiatan', content: rep.agenda.split('\n') },
          { heading: '2. Hasil Pembahasan & Kesepakatan', content: rep.hasilPembahasan },
          { heading: '3. Rencana Tindak Lanjut (RTL)', content: rep.tindakLanjut }
        ],
        tables: [
          {
            title: '4. Daftar Hadir Peserta MGMP',
            head: ['No', 'Nama Guru / Peserta', 'Tanda Tangan'],
            body: rep.peserta.map((p, idx) => [idx + 1, p, `${idx + 1}. ......................`])
          }
        ]
      }
    });
  };

  const handleExportExcel = (rep: MgmpReport) => {
    exportToExcel(`Laporan-MGMP-${rep.tanggal}.xlsx`, [
      {
        sheetName: 'Laporan MGMP',
        title: `LAPORAN KEGIATAN MGMP (${rep.tanggal})`,
        profile,
        headers: ['Bagian', 'Uraian'],
        rows: [
          ['Tanggal', rep.tanggal],
          ['Tempat', rep.tempat],
          ['Tema', rep.tema],
          ['Pemateri', rep.pemateri],
          ['Agenda', rep.agenda],
          ['Hasil Pembahasan', rep.hasilPembahasan],
          ['Tindak Lanjut', rep.tindakLanjut],
          ['Daftar Peserta', rep.peserta.join(', ')]
        ]
      }
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Laporan Kegiatan MGMP Sederhana
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Susun notula, hasil pembahasan, tindak lanjut, dan daftar hadir MGMP siap pratinjau, cetak & download PDF ukuran A4.
          </p>
        </div>
        {mgmpReports[0] && (
          <button
            type="button"
            onClick={() => handleOpenPreview(mgmpReports[0])}
            className="px-4 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <Eye className="w-4 h-4" />
            Pratinjau & PDF A4 Terbaru
          </button>
        )}
      </div>

      <>
          <form onSubmit={handleSaveReport} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              Buat Laporan MGMP Baru
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Tanggal</label>
                <input
                  type="date"
                  value={tanggal}
                  onChange={(e) => setTanggal(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono-tabular"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Tempat</label>
                <input
                  type="text"
                  value={tempat}
                  onChange={(e) => setTempat(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Tema / Materi MGMP</label>
                <input
                  type="text"
                  value={tema}
                  onChange={(e) => setTema(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Pemateri / Narasumber</label>
                <input
                  type="text"
                  value={pemateri}
                  onChange={(e) => setPemateri(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Daftar Peserta (1 baris 1 nama)</label>
                <textarea
                  rows={2}
                  value={pesertaText}
                  onChange={(e) => setPesertaText(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Agenda Kegiatan</label>
                <textarea
                  rows={3}
                  value={agenda}
                  onChange={(e) => setAgenda(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                />
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Hasil Pembahasan</label>
                  <textarea
                    rows={2}
                    value={hasilPembahasan}
                    onChange={(e) => setHasilPembahasan(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Rencana Tindak Lanjut</label>
                  <input
                    type="text"
                    value={tindakLanjut}
                    onChange={(e) => setTindakLanjut(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                Simpan Laporan MGMP
              </button>
            </div>
          </form>

          {/* List Laporan MGMP dengan Tombol Cetak A4, Download PDF A4, & Excel */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
            {mgmpReports.map((rep) => (
              <div key={rep.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono-tabular font-semibold text-slate-800 dark:text-slate-200">{rep.tanggal}</span>
                    <span aria-hidden="true">·</span>
                    <span>{rep.tempat}</span>
                    <span aria-hidden="true">·</span>
                    <span>{rep.peserta.length} Peserta</span>
                  </div>
                  <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">{rep.tema}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{rep.hasilPembahasan}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleOpenPreview(rep)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1 whitespace-nowrap"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Pratinjau & PDF A4
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExportExcel(rep)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white flex items-center gap-1 whitespace-nowrap"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    Excel
                  </button>
                  <button
                    type="button"
                    onClick={() => setMgmpReports((prev) => prev.filter((r) => r.id !== rep.id))}
                    className="p-1.5 text-slate-400 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>

      <DocumentPreviewModal
        open={Boolean(previewState)}
        onClose={() => setPreviewState(null)}
        pdfOptions={previewState?.pdf || null}
        onDownloadExcel={previewState ? () => handleExportExcel(previewState.report) : undefined}
        excelLabel="Download Excel"
      />
    </div>
  );
};
