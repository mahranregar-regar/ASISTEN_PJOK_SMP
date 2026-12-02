import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, ImagePlus, Sparkles, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BANK_MATERI_REPO } from '../data/curriculumRepo';
import { SportCourtDiagram } from '../components/SportVectors';
import { KopSuratPreview } from '../components/KopSuratPreview';
import { PdfExportOptions } from '../utils/exportUtils';
import { DocumentPreviewModal } from '../components/DocumentPreviewModal';
import { LkpdData, LkpdVisualImage, TeacherProfile } from '../types';

async function compressGalleryFile(file: File, maxDim = 960, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        reject(new Error('Gambar kosong'));
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(result);
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.drawImage(img, 0, 0, targetW, targetH);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

interface LkpdA4SheetProps {
  lkpdDraft: LkpdData;
  profile: TeacherProfile;
  svgId: string;
}

const LkpdA4Sheet: React.FC<LkpdA4SheetProps> = ({ lkpdDraft, profile, svgId }) => {
  const showCourt = lkpdDraft.showCourtDiagram !== false;
  const gallery = lkpdDraft.galleryImages || [];

  return (
    <div className="a4-sheet-single print-only-reset border border-slate-200 rounded-sm">
      <div>
        <KopSuratPreview profile={profile} compact />

        <div className="text-center mb-2">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-950">
            LEMBAR KERJA PESERTA DIDIK (LKPD)
          </h2>
          <p className="text-[11px] font-semibold text-slate-700">{lkpdDraft.materi}</p>
        </div>

        {/* Student Identity Strip */}
        <div className="grid grid-cols-3 gap-2 border border-slate-800 rounded p-2 text-[10.5px] mb-2 bg-slate-50">
          <div><strong>Nama:</strong> ______________________</div>
          <div><strong>Kelas:</strong> {lkpdDraft.kelas} · <strong>No:</strong> ____</div>
          <div><strong>Tanggal:</strong> ____ / ____ / 2026</div>
        </div>

        {/* Visual Diagram + Tujuan & Alat */}
        {showCourt ? (
          <div className="grid grid-cols-12 gap-3 mb-2 items-center">
            <div className="col-span-6 border border-slate-300 rounded p-1.5 bg-white">
              <SportCourtDiagram
                id={svgId}
                sportKey={lkpdDraft.sportKey}
                className={`w-full object-contain ${gallery.length > 0 ? 'h-28' : 'h-36'}`}
              />
            </div>
            <div className="col-span-6 space-y-1.5 text-[10px]">
              <div className="border border-slate-300 rounded p-2 bg-slate-50">
                <p className="font-bold text-slate-900 mb-0.5">Tujuan Belajar:</p>
                <p className="text-slate-700 leading-snug">{lkpdDraft.tujuan}</p>
              </div>
              <div className="border border-slate-300 rounded p-2">
                <p className="font-bold text-slate-900 mb-0.5">Alat & Keselamatan:</p>
                <p className="text-slate-700 leading-snug">{lkpdDraft.alatBahan.join(' · ')}</p>
                <p className="text-slate-600 mt-0.5 leading-snug">{lkpdDraft.petunjuk[0]}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5 mb-2 text-[10px]">
            <div className="border border-slate-300 rounded p-2 bg-slate-50">
              <p className="font-bold text-slate-900 mb-0.5">Tujuan Belajar:</p>
              <p className="text-slate-700 leading-snug">{lkpdDraft.tujuan}</p>
            </div>
            <div className="border border-slate-300 rounded p-2">
              <p className="font-bold text-slate-900 mb-0.5">Alat & Keselamatan:</p>
              <p className="text-slate-700 leading-snug">{lkpdDraft.alatBahan.join(' · ')}</p>
              <p className="text-slate-600 mt-0.5 leading-snug">{lkpdDraft.petunjuk[0]}</p>
            </div>
          </div>
        )}

        {/* Galeri Visual Tambahan dari HP Android */}
        {gallery.length > 0 && (
          <div className="mb-2">
            <p className="text-[10px] font-bold uppercase text-slate-900 mb-1">
              Visual Pendukung & Contoh Gerakan
            </p>
            <div
              className={`grid gap-2 ${
                gallery.length === 1
                  ? 'grid-cols-1 max-w-xs mx-auto'
                  : gallery.length === 2
                  ? 'grid-cols-2'
                  : gallery.length === 3
                  ? 'grid-cols-3'
                  : 'grid-cols-4'
              }`}
            >
              {gallery.map((img) => (
                <div
                  key={img.id}
                  className="border border-slate-300 rounded p-1 bg-white flex flex-col items-center justify-between"
                >
                  <img
                    src={img.dataUrl}
                    alt={img.caption || 'Visual LKPD'}
                    className={`w-full object-contain rounded-xs ${
                      gallery.length > 4 ? 'h-20' : showCourt ? 'h-24' : 'h-32'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                  {img.caption && (
                    <p className="text-[9px] font-semibold text-slate-700 text-center mt-1 leading-tight line-clamp-2">
                      {img.caption}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Aktivitas Siswa Table */}
        <div className="mb-2">
          <p className="text-[10.5px] font-bold uppercase text-slate-900 mb-1">
            A. Langkah Aktivitas & Pengamatan Praktik
          </p>
          <table className="w-full border-collapse border border-slate-800 text-[10px]">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="border border-slate-800 p-1.5 w-7 text-center">No</th>
                <th className="border border-slate-800 p-1.5 text-left w-1/2">Tugas / Instruksi Gerak</th>
                <th className="border border-slate-800 p-1.5 text-left">Hasil & Catatan Pengamatan</th>
              </tr>
            </thead>
            <tbody>
              {lkpdDraft.aktivitas.map((act) => (
                <tr key={act.nomor}>
                  <td className="border border-slate-800 p-1.5 text-center font-bold align-top">{act.nomor}</td>
                  <td className="border border-slate-800 p-1.5 align-top">
                    <p className="font-bold text-slate-900">{act.judul}</p>
                    <p className="text-slate-700 leading-snug mt-0.5">{act.instruksi}</p>
                  </td>
                  <td className="border border-slate-800 p-1.5 align-top text-slate-600">
                    {act.kolomCatatan}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Refleksi & Ceklis Capaian */}
        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-8 border border-slate-800 rounded p-2 text-[10px]">
            <p className="font-bold uppercase text-slate-900 mb-1">B. Pertanyaan Refleksi Singkat</p>
            {lkpdDraft.pertanyaanRefleksi.map((q, idx) => (
              <div key={idx} className="mb-1.5">
                <p className="font-medium text-slate-800">{idx + 1}. {q}</p>
                <p className="text-slate-400 mt-1 border-b border-dashed border-slate-400">&nbsp;</p>
              </div>
            ))}
          </div>
          <div className="col-span-4 border border-slate-800 rounded p-2 text-[10px] flex flex-col justify-between">
            <div>
              <p className="font-bold uppercase text-slate-900 mb-1">C. Penilaian Guru</p>
              <div className="space-y-1 text-slate-700">
                <p>[ ] Sangat Baik (4)</p>
                <p>[ ] Baik (3)</p>
                <p>[ ] Cukup (2)</p>
                <p>[ ] Perlu Bimbingan (1)</p>
              </div>
            </div>
            <div className="pt-2 border-t border-slate-300 text-center">
              <p className="text-[9px] text-slate-500">Paraf Guru</p>
              <p className="font-bold text-[9.5px] mt-2">{profile.nama}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-1.5 border-t border-slate-200 flex items-center justify-between text-[8.5px]">
        <span className="font-bold" style={{ color: '#b8860b' }}>Dikembangkan oleh MHRN_KI</span>
        <span className="text-slate-500">LKPD 1 Lembar A4 · {profile.sekolah}</span>
      </div>
    </div>
  );
};

export const LkpdView: React.FC = () => {
  const { state, setLkpdDraft } = useApp();
  const { profile, lkpdDraft } = state;
  const [selectedRepoId, setSelectedRepoId] = useState<string>(BANK_MATERI_REPO[0].id);
  const [previewPdf, setPreviewPdf] = useState<PdfExportOptions | null>(null);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);

  const galleryImages = lkpdDraft.galleryImages || [];
  const showCourtDiagram = lkpdDraft.showCourtDiagram !== false;

  const handleLoadFromRepo = (repoId: string) => {
    setSelectedRepoId(repoId);
    const repo = BANK_MATERI_REPO.find((r) => r.id === repoId);
    if (!repo) return;
    setLkpdDraft({
      ...lkpdDraft,
      materi: repo.judul,
      mapel: repo.mapel,
      sportKey: repo.sportKey,
      tujuan: repo.lkpdTemplate.tujuan,
      petunjuk: [...repo.lkpdTemplate.petunjuk],
      alatBahan: [...repo.lkpdTemplate.alatBahan],
      aktivitas: repo.lkpdTemplate.aktivitas.map((a) => ({ ...a })),
      pertanyaanRefleksi: [...repo.lkpdTemplate.pertanyaanRefleksi]
    });
  };

  const handleGalleryFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadingGallery(true);
    try {
      const remainingSlots = Math.max(0, 8 - galleryImages.length);
      const selected = files.slice(0, remainingSlots);
      const newItems: LkpdVisualImage[] = [];
      for (let i = 0; i < selected.length; i++) {
        const file = selected[i];
        const dataUrl = await compressGalleryFile(file);
        const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 32);
        newItems.push({
          id: `lkpd-img-${Date.now()}-${i}`,
          dataUrl,
          caption: cleanName || `Visual ${galleryImages.length + i + 1}`
        });
      }
      setLkpdDraft({
        ...lkpdDraft,
        galleryImages: [...galleryImages, ...newItems]
      });
    } finally {
      setUploadingGallery(false);
      e.target.value = '';
    }
  };

  const updateGalleryCaption = (id: string, caption: string) => {
    setLkpdDraft({
      ...lkpdDraft,
      galleryImages: galleryImages.map((g) => (g.id === id ? { ...g, caption } : g))
    });
  };

  const removeGalleryImage = (id: string) => {
    setLkpdDraft({
      ...lkpdDraft,
      galleryImages: galleryImages.filter((g) => g.id !== id)
    });
  };

  const moveGalleryImage = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= galleryImages.length) return;
    const next = [...galleryImages];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    setLkpdDraft({ ...lkpdDraft, galleryImages: next });
  };

  const buildLkpdPdfOptions = (): PdfExportOptions => ({
    filename: `LKPD-A4-${lkpdDraft.materi.slice(0, 28).replace(/[^a-zA-Z0-9]+/g, '-')}.pdf`,
    docTitle: 'LEMBAR KERJA PESERTA DIDIK (LKPD)',
    docSubtitle: `${lkpdDraft.mapel} · Kelas ${lkpdDraft.kelas} · Semester ${lkpdDraft.semester}`,
    profile,
    svgElementId: showCourtDiagram ? 'lkpd-visual-svg' : undefined,
    galleryImages: galleryImages.map((g) => ({ dataUrl: g.dataUrl, caption: g.caption })),
    compactSinglePage: true,
    metaPairs: [
      { label: 'Nama Siswa', value: '..................................................' },
      { label: 'Kelas / Absen', value: `${lkpdDraft.kelas} / No. ........` },
      { label: 'Materi Pokok', value: lkpdDraft.materi },
      { label: 'Tanggal', value: '........ / ........ / 2026' }
    ],
    sections: [
      { heading: 'Tujuan Pembelajaran', content: lkpdDraft.tujuan },
      {
        heading: 'Petunjuk & Alat/Bahan',
        content: [
          ...lkpdDraft.petunjuk.map((p, i) => `${i + 1}. ${p}`),
          `Alat & Bahan: ${lkpdDraft.alatBahan.join(', ')}`
        ]
      }
    ],
    tables: [
      {
        title: 'Aktivitas Pengamatan & Praktik Siswa',
        head: ['No', 'Aktivitas & Instruksi Kerja', 'Hasil Pengamatan / Catatan Siswa'],
        body: lkpdDraft.aktivitas.map((a) => [a.nomor, `${a.judul}\n${a.instruksi}`, a.kolomCatatan])
      },
      {
        title: 'Refleksi Diri Siswa',
        head: ['No', 'Pertanyaan Refleksi', 'Jawaban Singkat'],
        body: lkpdDraft.pertanyaanRefleksi.map((q, idx) => [idx + 1, q, '....................................................................'])
      }
    ],
    includeSignature: false
  });

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Pembuat LKPD 1 Lembar Siap Cetak A4
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Tambahkan visual dari galeri HP Android maupun diagram lapangan agar LKPD lebih jelas dalam 1 halaman kertas A4.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPreviewPdf(buildLkpdPdfOptions())}
            className="min-h-[44px] px-4 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Eye className="w-4 h-4" />
            Pratinjau & Cetak PDF 1 Lembar A4
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Editor Panel */}
        <div className="no-print xl:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 accent-text" />
            <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              Pilih & Sesuaikan Materi LKPD
            </h2>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Ambil Otomatis dari Perbendaharaan Materi
            </label>
            <select
              value={selectedRepoId}
              onChange={(e) => handleLoadFromRepo(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            >
              {BANK_MATERI_REPO.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.judul}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Kelas</label>
              <input
                type="text"
                value={lkpdDraft.kelas}
                onChange={(e) => setLkpdDraft({ ...lkpdDraft, kelas: e.target.value })}
                className="w-full min-h-[40px] px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Diagram Lapangan</label>
              <select
                value={lkpdDraft.sportKey}
                onChange={(e) => setLkpdDraft({ ...lkpdDraft, sportKey: e.target.value })}
                className="w-full min-h-[40px] px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              >
                <option value="sepakbola">Lapangan Sepak Bola</option>
                <option value="futsal">Lapangan Futsal</option>
                <option value="voli">Lapangan Bola Voli</option>
                <option value="basket">Lapangan Bola Basket</option>
                <option value="bulutangkis">Lapangan Bulu Tangkis</option>
                <option value="tenismeja">Meja Tenis Meja</option>
                <option value="atletik">Lintasan Atletik</option>
                <option value="silat">Gelanggang Pencak Silat</option>
                <option value="senam">Matras Senam Lantai</option>
                <option value="renang">Kolam Renang</option>
              </select>
            </div>
          </div>

          {/* Upload Multi-Visual dari Galeri HP Android */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                Visual Galeri HP Android ({galleryImages.length}/8)
              </span>
              <label className="flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showCourtDiagram}
                  onChange={(e) => setLkpdDraft({ ...lkpdDraft, showCourtDiagram: e.target.checked })}
                />
                Sertakan Diagram Lapangan
              </label>
            </div>

            <input
              ref={galleryInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleGalleryFilesSelected}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => galleryInputRef.current?.click()}
              disabled={uploadingGallery || galleryImages.length >= 8}
              className="w-full min-h-[44px] px-3 py-2 text-xs font-semibold rounded-lg border-2 border-dashed accent-border accent-soft-bg accent-text flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <ImagePlus className="w-4 h-4 shrink-0" />
              {uploadingGallery
                ? 'Memproses Foto Galeri...'
                : galleryImages.length >= 8
                ? 'Batas Maksimal 8 Gambar Tercapai'
                : 'Tambah Foto / Gambar dari Galeri HP'}
            </button>

            {galleryImages.length > 0 && (
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {galleryImages.map((img, idx) => (
                  <div
                    key={img.id}
                    className="flex items-center gap-2.5 p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                  >
                    <img
                      src={img.dataUrl}
                      alt={img.caption || `Visual ${idx + 1}`}
                      className="w-12 h-12 rounded object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <input
                        type="text"
                        value={img.caption}
                        placeholder={`Keterangan gambar ${idx + 1}...`}
                        onChange={(e) => updateGalleryCaption(img.id, e.target.value)}
                        className="w-full px-2 py-1 text-xs rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      />
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveGalleryImage(idx, -1)}
                          disabled={idx === 0}
                          className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white disabled:opacity-30"
                          aria-label="Geser Kiri"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveGalleryImage(idx, 1)}
                          disabled={idx === galleryImages.length - 1}
                          className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white disabled:opacity-30"
                          aria-label="Geser Kanan"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeGalleryImage(img.id)}
                          className="ml-auto p-1 text-red-500 hover:text-red-700"
                          aria-label="Hapus Gambar"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Tujuan Pembelajaran</label>
            <textarea
              rows={2}
              value={lkpdDraft.tujuan}
              onChange={(e) => setLkpdDraft({ ...lkpdDraft, tujuan: e.target.value })}
              className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </div>

          <div className="space-y-2.5">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">
              Aktivitas Siswa (1 Lembar)
            </label>
            {lkpdDraft.aktivitas.map((act, idx) => (
              <div key={act.nomor} className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1.5">
                <input
                  type="text"
                  value={act.judul}
                  onChange={(e) => {
                    const next = [...lkpdDraft.aktivitas];
                    next[idx] = { ...act, judul: e.target.value };
                    setLkpdDraft({ ...lkpdDraft, aktivitas: next });
                  }}
                  className="w-full px-2 py-1 text-xs font-semibold rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
                <textarea
                  rows={2}
                  value={act.instruksi}
                  onChange={(e) => {
                    const next = [...lkpdDraft.aktivitas];
                    next[idx] = { ...act, instruksi: e.target.value };
                    setLkpdDraft({ ...lkpdDraft, aktivitas: next });
                  }}
                  className="w-full px-2 py-1 text-[11px] rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Live 1-Sheet A4 Preview */}
        <div className="xl:col-span-8 overflow-x-auto pb-4">
          <LkpdA4Sheet lkpdDraft={lkpdDraft} profile={profile} svgId="lkpd-visual-svg" />
        </div>
      </div>

      <DocumentPreviewModal
        open={Boolean(previewPdf)}
        onClose={() => setPreviewPdf(null)}
        pdfOptions={previewPdf}
        customSheetContent={
          <LkpdA4Sheet lkpdDraft={lkpdDraft} profile={profile} svgId="lkpd-visual-svg-modal" />
        }
      />
    </div>
  );
};
