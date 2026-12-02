import React, { useRef, useState } from 'react';
import { Download, Moon, Sun, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AccentColor, FontPairing, SemesterType } from '../types';
import { KopSuratPreview } from '../components/KopSuratPreview';
import { PWAInstallButton } from '../components/PWAInstallButton';

const APP_LOGO_PATH = '/src/assets/images/asisten_pjok_logo_1796198321799.jpg';

const ACCENT_OPTIONS: Array<{ id: AccentColor; label: string; hex: string }> = [
  { id: 'emerald', label: 'Sporty Emerald', hex: '#059669' },
  { id: 'cobalt', label: 'Electric Cobalt', hex: '#2563eb' },
  { id: 'crimson', label: 'Crimson Blaze', hex: '#dc2626' },
  { id: 'amber', label: 'Solar Amber', hex: '#d97706' },
  { id: 'indigo', label: 'Royal Indigo', hex: '#4f46e5' },
  { id: 'titanium', label: 'Slate Titanium', hex: '#0f172a' }
];

const FONT_OPTIONS: Array<{ id: FontPairing; label: string; sample: string }> = [
  { id: 'outfit', label: 'Outfit + Plus Jakarta Sans', sample: 'Modern Sporty Geometric' },
  { id: 'barlow', label: 'Barlow Condensed + DM Sans', sample: 'Athletic Stadion Headline' },
  { id: 'archivo', label: 'Archivo + Public Sans', sample: 'Editorial Tegas & Rapi' },
  { id: 'manrope', label: 'Manrope + DM Sans', sample: 'Bersih & Minimalis' }
];

export const PengaturanView: React.FC = () => {
  const {
    state,
    updateProfile,
    updateSettings,
    exportBackupJson,
    importBackupJson,
    resetAllData
  } = useApp();
  const { profile, settings } = state;
  const [statusMsg, setStatusMsg] = useState<string>('');
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'fotoProfilBase64' | 'logoKabupatenBase64' | 'logoSekolahBase64'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateProfile({ [field]: reader.result });
        setStatusMsg('Gambar berhasil diunggah dan tersimpan.');
        setTimeout(() => setStatusMsg(''), 3000);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const ok = importBackupJson(reader.result);
        setStatusMsg(ok ? 'Data cadangan berhasil dipulihkan!' : 'File backup tidak valid.');
        setTimeout(() => setStatusMsg(''), 3500);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Personalisasi, Kop Surat Dual Logo & Tema
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Atur identitas guru, foto profil beranda, logo kabupaten & sekolah pada kop surat, serta warna dan jenis huruf aplikasi.
        </p>
      </div>

      {statusMsg && (
        <div className="px-4 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-medium text-emerald-800 dark:text-emerald-200">
          {statusMsg}
        </div>
      )}

      {/* Aplikasi Android (ASISTEN PJOK SMP) */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <img
            src={APP_LOGO_PATH}
            alt="Logo ASISTEN PJOK SMP"
            className="w-14 h-14 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
            referrerPolicy="no-referrer"
          />
          <div>
            <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              ASISTEN PJOK SMP — Versi HP Android
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Pasang aplikasi langsung ke layar utama Android (mode layar penuh & offline) atau kemas menjadi file .APK.
            </p>
          </div>
        </div>
        <PWAInstallButton showWhenInstalled />
      </section>

      {/* Personalisasi Warna, Font & Mode */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
            Pengaturan Warna, Jenis Font & Tampilan
          </h2>
          <button
            type="button"
            onClick={() => updateSettings({ darkMode: !settings.darkMode })}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-2"
          >
            {settings.darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            {settings.darkMode ? 'Mode Terang' : 'Mode Gelap'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Pilih Warna Aksen Sporty
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {ACCENT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateSettings({ accentColor: opt.id })}
                  className={`p-2.5 rounded-lg border text-left text-xs flex items-center gap-2.5 transition-all ${
                    settings.accentColor === opt.id
                      ? 'border-slate-900 dark:border-white bg-slate-50 dark:bg-slate-800 font-bold'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full shrink-0" style={{ backgroundColor: opt.hex }} />
                  <span className="truncate">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Pilih Jenis Font (Tipografi)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FONT_OPTIONS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => updateSettings({ fontPairing: f.id })}
                  className={`p-2.5 rounded-lg border text-left transition-all ${
                    settings.fontPairing === f.id
                      ? 'accent-border accent-soft-bg text-slate-900 dark:text-white'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <p className="text-xs font-bold">{f.label}</p>
                  <p className="text-[11px] text-slate-500">{f.sample}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Upload Logo Kabupaten + Logo Sekolah & Pratinjau Kop Surat */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
        <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
          Kop Surat Dokumen (Logo Kabupaten & Logo Sekolah Bersebelahan)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">1. Foto Profil Guru (Beranda)</p>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, 'fotoProfilBase64')}
              className="block w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-slate-100 dark:file:bg-slate-800 file:text-slate-700 dark:file:text-slate-200"
            />
            {profile.fotoProfilBase64 && (
              <button
                type="button"
                onClick={() => updateProfile({ fotoProfilBase64: '' })}
                className="text-[11px] text-red-600 hover:underline"
              >
                Hapus Foto Profil
              </button>
            )}
          </div>

          <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">2. Logo Kabupaten / Pemda (Kiri Kop)</p>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, 'logoKabupatenBase64')}
              className="block w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-slate-100 dark:file:bg-slate-800 file:text-slate-700 dark:file:text-slate-200"
            />
            {profile.logoKabupatenBase64 && (
              <button
                type="button"
                onClick={() => updateProfile({ logoKabupatenBase64: '' })}
                className="text-[11px] text-red-600 hover:underline"
              >
                Hapus Logo Kabupaten
              </button>
            )}
          </div>

          <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">3. Logo Sekolah (Kanan Kop)</p>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, 'logoSekolahBase64')}
              className="block w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-slate-100 dark:file:bg-slate-800 file:text-slate-700 dark:file:text-slate-200"
            />
            {profile.logoSekolahBase64 && (
              <button
                type="button"
                onClick={() => updateProfile({ logoSekolahBase64: '' })}
                className="text-[11px] text-red-600 hover:underline"
              >
                Hapus Logo Sekolah
              </button>
            )}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 p-4 bg-white">
          <p className="text-[11px] font-semibold text-slate-400 mb-2">Pratinjau Langsung Kop Surat A4:</p>
          <KopSuratPreview profile={profile} />
        </div>
      </section>

      {/* Biodata Guru & Identitas Sekolah */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
          Identitas Guru & Satuan Pendidikan
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Nama Lengkap & Gelar</label>
            <input
              type="text"
              value={profile.nama}
              onChange={(e) => updateProfile({ nama: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">NIP / NI PPPK</label>
            <input
              type="text"
              value={profile.nip}
              onChange={(e) => updateProfile({ nip: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono-tabular"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Jabatan / Tugas</label>
            <input
              type="text"
              value={profile.jabatan}
              onChange={(e) => updateProfile({ jabatan: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Mata Pelajaran Utama</label>
            <input
              type="text"
              value={profile.mapel}
              onChange={(e) => updateProfile({ mapel: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Dinas / Pemerintah Daerah (Baris 1 Kop)</label>
            <input
              type="text"
              value={profile.dinasPendidikan}
              onChange={(e) => updateProfile({ dinasPendidikan: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Nama Sekolah (Baris 2 Kop)</label>
            <input
              type="text"
              value={profile.sekolah}
              onChange={(e) => updateProfile({ sekolah: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Alamat Sekolah (Baris 3 Kop)</label>
            <input
              type="text"
              value={profile.alamatSekolah}
              onChange={(e) => updateProfile({ alamatSekolah: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Kepala Sekolah</label>
            <input
              type="text"
              value={profile.kepalaSekolah}
              onChange={(e) => updateProfile({ kepalaSekolah: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">NIP Kepala Sekolah</label>
            <input
              type="text"
              value={profile.nipKepalaSekolah}
              onChange={(e) => updateProfile({ nipKepalaSekolah: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono-tabular"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Tahun Ajaran Aktif</label>
            <input
              type="text"
              value={profile.tahunAjaran}
              onChange={(e) => updateProfile({ tahunAjaran: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono-tabular"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Semester Aktif</label>
            <select
              value={profile.semesterAktif}
              onChange={(e) => updateProfile({ semesterAktif: e.target.value as SemesterType })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            >
              <option value="Ganjil">Ganjil</option>
              <option value="Genap">Genap</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Kota Tanda Tangan Dokumen</label>
            <input
              type="text"
              value={profile.kotaTanggal}
              onChange={(e) => updateProfile({ kotaTanggal: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>
        </div>
      </section>

      {/* Backup & Restore */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
            Cadangkan & Pulihkan Seluruh Data Guru
          </h2>
          <p className="text-xs text-slate-500">
            Ekspor seluruh kelas, siswa, jurnal, modul, dan profil menjadi satu file JSON agar aman berpindah perangkat.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportBackupJson}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            Backup JSON
          </button>
          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1.5"
          >
            <Upload className="w-4 h-4" />
            Restore JSON
          </button>
          <input
            ref={importInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportJson}
            className="hidden"
          />
          <button
            type="button"
            onClick={resetAllData}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950/30"
          >
            Reset Awal
          </button>
        </div>
      </section>
    </div>
  );
};
