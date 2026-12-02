import React, { useState } from 'react';
import { Download, FileSpreadsheet, Printer, X } from 'lucide-react';
import { KopSuratPreview } from './KopSuratPreview';
import { exportToPdfA4, PdfExportOptions } from '../utils/exportUtils';
import { SportCourtDiagram } from './SportVectors';

interface DocumentPreviewModalProps {
  open: boolean;
  onClose: () => void;
  pdfOptions: PdfExportOptions | null;
  onDownloadExcel?: () => void;
  excelLabel?: string;
  sportDiagramKey?: string;
  customSheetContent?: React.ReactNode;
}

export const DocumentPreviewModal: React.FC<DocumentPreviewModalProps> = ({
  open,
  onClose,
  pdfOptions,
  onDownloadExcel,
  excelLabel = 'Download Excel',
  sportDiagramKey,
  customSheetContent
}) => {
  const [downloading, setDownloading] = useState(false);

  if (!open || !pdfOptions) return null;

  const {
    docTitle,
    docSubtitle,
    profile,
    metaPairs = [],
    sections = [],
    tables = [],
    includeSignature = true
  } = pdfOptions;

  const handleDownloadPdf = async () => {
    setDownloading(true);
    try {
      await exportToPdfA4(pdfOptions);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau ${docTitle}`}
    >
      {/* Top Preview Action Bar */}
      <div className="no-print bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 md:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wider accent-text">
            Pratinjau Dokumen Ukuran A4
          </p>
          <h3 className="font-display font-bold text-sm md:text-base text-slate-900 dark:text-white truncate">
            {docTitle}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[42px] px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">Cetak Kertas A4</span>
            <span className="sm:hidden">Cetak</span>
          </button>

          {onDownloadExcel && (
            <button
              type="button"
              onClick={onDownloadExcel}
              className="min-h-[42px] px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white flex items-center gap-1.5 whitespace-nowrap"
            >
              <FileSpreadsheet className="w-4 h-4" />
              {excelLabel}
            </button>
          )}

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="min-h-[42px] px-3.5 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1.5 whitespace-nowrap disabled:opacity-60"
          >
            <Download className="w-4 h-4" />
            {downloading ? 'Menyiapkan PDF...' : 'Download PDF A4'}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 ml-auto sm:ml-0"
            aria-label="Tutup Pratinjau"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Scrollable A4 Sheet Canvas */}
      <div className="flex-1 overflow-auto p-3 sm:p-6 md:p-8 bg-slate-200/80 dark:bg-slate-950 print-only-reset">
        {customSheetContent ? (
          customSheetContent
        ) : (
          <div className="a4-sheet print-only-reset text-xs space-y-4">
            <KopSuratPreview profile={profile} />

            <div className="text-center space-y-0.5">
              <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-950">
                {docTitle}
              </h2>
              {docSubtitle && (
                <p className="text-[11px] text-slate-600">{docSubtitle}</p>
              )}
            </div>

            {metaPairs.length > 0 && (
              <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 border border-slate-300 rounded p-2.5 bg-slate-50 text-[11px]">
                {metaPairs.map((m, idx) => (
                  <div key={idx} className="flex gap-1.5">
                    <span className="font-semibold text-slate-700 shrink-0">{m.label}:</span>
                    <span className="text-slate-900">{m.value}</span>
                  </div>
                ))}
              </div>
            )}

            {sportDiagramKey && (
              <div className="max-w-lg mx-auto border border-slate-200 rounded p-2 bg-white">
                <SportCourtDiagram sportKey={sportDiagramKey} className="w-full h-auto" />
              </div>
            )}

            {sections.map((sec, idx) => (
              <div key={idx} className="space-y-1">
                <h3 className="font-bold text-xs text-slate-950">{sec.heading}</h3>
                {Array.isArray(sec.content) ? (
                  <div className="space-y-0.5 text-[11px] text-slate-800 leading-relaxed pl-1">
                    {sec.content.map((line, li) => (
                      <p key={li} className="whitespace-pre-line">{line}</p>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-800 leading-relaxed whitespace-pre-line">{sec.content}</p>
                )}
              </div>
            ))}

            {tables.map((tbl, idx) => (
              <div key={idx} className="space-y-1.5">
                {tbl.title && <h3 className="font-bold text-xs text-slate-950">{tbl.title}</h3>}
                <table className="w-full border-collapse border border-slate-400 text-[10.5px]">
                  <thead className="bg-slate-900 text-white">
                    <tr>
                      {tbl.head.map((h, hi) => (
                        <th key={hi} className="border border-slate-400 p-1.5 text-left font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tbl.body.map((row, ri) => (
                      <tr key={ri} className={ri % 2 === 1 ? 'bg-slate-50' : ''}>
                        {row.map((cell, ci) => (
                          <td key={ci} className="border border-slate-400 p-1.5 align-top whitespace-pre-line">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                    {tbl.body.length === 0 && (
                      <tr>
                        <td colSpan={tbl.head.length} className="border border-slate-400 p-3 text-center text-slate-500">
                          Tidak ada data untuk ditampilkan.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            ))}

            {includeSignature && (
              <div className="pt-6 grid grid-cols-2 gap-8 text-[11px] text-slate-900 break-inside-avoid">
                <div className="pl-4">
                  <p>Mengetahui,</p>
                  <p>Kepala Sekolah,</p>
                  <div className="h-14" />
                  <p className="font-bold underline">{profile.kepalaSekolah || '........................'}</p>
                  <p>NIP. {profile.nipKepalaSekolah || '-'}</p>
                </div>
                <div className="pl-12">
                  <p>
                    {profile.kotaTanggal || 'Kota/Kabupaten'},{' '}
                    {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                  <p>Guru / Penyusun,</p>
                  <div className="h-14" />
                  <p className="font-bold underline">{profile.nama || '........................'}</p>
                  <p>NIP. {profile.nip || '-'}</p>
                </div>
              </div>
            )}

            <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between text-[9px]">
              <span className="font-bold" style={{ color: '#b8860b' }}>
                Dikembangkan oleh MHRN_KI · {profile.sekolah}
              </span>
              <span className="text-slate-500">Dokumen Cetak Ukuran A4</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
