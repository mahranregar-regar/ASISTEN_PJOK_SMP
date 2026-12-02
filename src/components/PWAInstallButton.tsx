import React, { useState } from 'react';
import { Check, Copy, Download, Smartphone, WifiOff, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

const APP_LOGO_PATH = '/src/assets/images/asisten_pjok_logo_1796198321799.jpg';

interface PWAInstallButtonProps {
  compact?: boolean;
  showWhenInstalled?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  compact = false,
  showWhenInstalled = false
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  if (isInstalled && !showWhenInstalled) {
    return null;
  }

  const appUrl = typeof window !== 'undefined' ? window.location.origin : '';

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(appUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2500);
    } catch {
      // Clipboard fallback not needed
    }
  };

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (!accepted) {
        setShowGuideModal(true);
      }
      return;
    }
    setShowGuideModal(true);
  };

  return (
    <>
      {isInstalled ? (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          <Smartphone className="w-4 h-4" />
          Aplikasi Terpasang di Perangkat
        </span>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className={
            compact
              ? 'min-h-[40px] px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 whitespace-nowrap shrink-0'
              : 'min-h-[44px] px-4 py-2 text-xs font-semibold rounded-lg accent-bg text-white flex items-center gap-2 whitespace-nowrap shrink-0 shadow-xs'
          }
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>{isInstallable ? 'Install di Android' : 'Install / APK Android'}</span>
        </button>
      )}

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Panduan Install ASISTEN PJOK SMP di Android"
        >
          <div className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="w-10 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto sm:hidden" />

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={APP_LOGO_PATH}
                  alt="Logo ASISTEN PJOK SMP"
                  className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-base text-slate-900 dark:text-white truncate">
                    Pasang ASISTEN PJOK SMP di HP
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Mode aplikasi layar penuh & siap pakai offline
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
                aria-label="Tutup Panduan"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isInstallable && (
              <button
                type="button"
                onClick={async () => {
                  await install();
                  setShowGuideModal(false);
                }}
                className="w-full min-h-[48px] rounded-xl accent-bg text-white text-sm font-bold flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Pasang Sekarang (1 Klik Android)
              </button>
            )}

            <div className="space-y-3 text-xs text-slate-700 dark:text-slate-300">
              {isIOS ? (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
                  <p className="font-bold text-slate-900 dark:text-white">Cara Pasang di iPhone / iPad (Safari)</p>
                  <p>1. Ketuk tombol <strong>Bagikan (Share)</strong> di bilah bawah Safari.</p>
                  <p>2. Gulir ke bawah lalu pilih <strong>Tambahkan ke Layar Utama</strong>.</p>
                  <p>3. Ketuk <strong>Tambah</strong>; ikon ASISTEN PJOK SMP langsung muncul.</p>
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
                  <p className="font-bold text-slate-900 dark:text-white">
                    1. Install Langsung di Android (Tanpa File APK)
                  </p>
                  <p>1. Buka tautan aplikasi ini langsung di browser <strong>Google Chrome</strong> Android (bukan di dalam preview).</p>
                  <p>2. Ketuk ikon titik tiga <strong>⋮</strong> di kanan atas Chrome.</p>
                  <p>3. Pilih <strong>Tambahkan ke layar utama</strong> atau <strong>Instal aplikasi</strong>.</p>
                  <p className="text-slate-500 dark:text-slate-400">
                    Aplikasi akan terpasang dengan ikon logo resmi ASISTEN PJOK SMP, tampil layar penuh seperti aplikasi asli, dan tetap berjalan offline.
                  </p>
                </div>
              )}

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5 bg-slate-50 dark:bg-slate-950/60">
                <p className="font-bold text-slate-900 dark:text-white">
                  2. Build File .APK Otomatis di GitHub.com
                </p>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  Workflow otomatis sudah disiapkan di proyek ini (<code className="font-mono-tabular">.github/workflows/build-android-apk.yml</code> & <code className="font-mono-tabular">capacitor.config.json</code>) untuk menghasilkan file <strong>ASISTEN-PJOK-SMP.apk</strong> langsung di GitHub.com:
                </p>
                <ol className="list-decimal pl-4 space-y-1 text-slate-600 dark:text-slate-300">
                  <li>Push seluruh proyek ini ke repositori <strong>GitHub.com</strong> Anda.</li>
                  <li>Buka tab <strong>Actions</strong> di repositori GitHub tersebut.</li>
                  <li>Pilih workflow <strong>Build Android APK (ASISTEN PJOK SMP)</strong> lalu klik <strong>Run workflow</strong>.</li>
                  <li>Setelah selesai, unduh file <strong>ASISTEN-PJOK-SMP-APK</strong> pada bagian <strong>Artifacts</strong> dan install di HP Android Anda.</li>
                </ol>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
                  <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    Alternatif cepat via PWABuilder.com:
                  </p>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={appUrl}
                      className="flex-1 min-h-[40px] px-3 py-1.5 text-[11px] font-mono-tabular rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
                    />
                    <button
                      type="button"
                      onClick={handleCopyUrl}
                      className="min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 shrink-0"
                    >
                      {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedUrl ? 'Tersalin' : 'Salin URL'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="no-print fixed bottom-20 lg:bottom-4 left-4 z-40 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg">
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>Mode Offline · Data perangkat tetap aktif</span>
    </div>
  );
};
