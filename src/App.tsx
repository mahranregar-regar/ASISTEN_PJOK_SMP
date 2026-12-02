import React, { useState } from 'react';
import {
  BookOpen,
  CalendarRange,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Home,
  Layers,
  LayoutGrid,
  Moon,
  NotebookPen,
  Settings,
  ShieldCheck,
  Sun,
  UserCheck,
  X
} from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { ActiveNav } from './types';
import { BerandaView } from './pages/BerandaView';
import { ModulAjarView } from './pages/ModulAjarView';
import { LkpdView } from './pages/LkpdView';
import { ProtaProsemView } from './pages/ProtaProsemView';
import { SoalView } from './pages/SoalView';
import { KelasPresensiView } from './pages/KelasPresensiView';
import { JurnalView } from './pages/JurnalView';
import { MgmpView } from './pages/MgmpView';
import { PeranTambahanView } from './pages/PeranTambahanView';
import { PengaturanView } from './pages/PengaturanView';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';

const APP_LOGO_PATH = '/src/assets/images/asisten_pjok_logo_1796198321799.jpg';

const NAV_ITEMS: Array<{ id: ActiveNav; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'beranda', label: 'Beranda & E-Book', shortLabel: 'Beranda', icon: Home },
  { id: 'modul-ajar', label: 'Modul Ajar Mendalam', shortLabel: 'Modul', icon: BookOpen },
  { id: 'lkpd', label: 'LKPD 1 Lembar A4', shortLabel: 'LKPD A4', icon: Layers },
  { id: 'prota-prosem', label: 'Prota & Prosem', shortLabel: 'Prota', icon: CalendarRange },
  { id: 'soal', label: 'Pembuat Soal', shortLabel: 'Soal', icon: GraduationCap },
  { id: 'kelas-presensi', label: 'Kelas, Presensi & Nilai', shortLabel: 'Presensi', icon: ClipboardCheck },
  { id: 'jurnal', label: 'Jurnal Mengajar', shortLabel: 'Jurnal', icon: NotebookPen },
  { id: 'mgmp', label: 'Laporan MGMP', shortLabel: 'MGMP', icon: FileText },
  { id: 'peran-tambahan', label: 'Wali, Ekskul & Wakasek', shortLabel: 'Tugas', icon: ShieldCheck },
  { id: 'pengaturan', label: 'Kop Surat & Tema', shortLabel: 'Setelan', icon: Settings }
];

const MOBILE_PRIMARY_TABS: ActiveNav[] = ['beranda', 'modul-ajar', 'kelas-presensi', 'jurnal'];

const AppShell: React.FC = () => {
  const { state, activeNav, setActiveNav, updateSettings } = useApp();
  const { profile, settings } = state;
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const activeNavMeta = NAV_ITEMS.find((n) => n.id === activeNav) || NAV_ITEMS[0];

  const handleSelectNav = (id: ActiveNav) => {
    setActiveNav(id);
    setMobileSheetOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activeNav) {
      case 'beranda':
        return <BerandaView />;
      case 'modul-ajar':
        return <ModulAjarView />;
      case 'lkpd':
        return <LkpdView />;
      case 'prota-prosem':
        return <ProtaProsemView />;
      case 'soal':
        return <SoalView />;
      case 'kelas-presensi':
        return <KelasPresensiView />;
      case 'jurnal':
        return <JurnalView />;
      case 'mgmp':
        return <MgmpView />;
      case 'peran-tambahan':
        return <PeranTambahanView />;
      case 'pengaturan':
        return <PengaturanView />;
      default:
        return <BerandaView />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#f4f7fb] dark:bg-[#090f1d] text-slate-900 dark:text-slate-100 transition-colors overflow-x-hidden">
      {/* Modern Deep Navy Sidebar (Desktop >= 1024px) */}
      <aside className="no-print hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-[#0b192c] dark:bg-[#060d18] text-slate-200 border-r border-slate-800/80 z-30">
        <div className="h-16 px-4 flex items-center border-b border-white/10">
          <button
            type="button"
            onClick={() => handleSelectNav('beranda')}
            className="font-display font-extrabold text-[15px] tracking-tight text-white whitespace-nowrap shrink-0 flex items-center gap-2.5"
          >
            <img
              src={APP_LOGO_PATH}
              alt="Logo ASISTEN PJOK SMP"
              className="w-9 h-9 rounded-xl object-cover border border-amber-400/40 shrink-0 shadow-xs"
              referrerPolicy="no-referrer"
            />
            <span>ASISTEN PJOK SMP</span>
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Menu Utama">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                  active
                    ? 'accent-bg text-white shadow-sm'
                    : 'text-slate-300/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg overflow-hidden bg-white/10 flex items-center justify-center shrink-0">
            {profile.fotoProfilBase64 ? (
              <img
                src={profile.fotoProfilBase64}
                alt={profile.nama}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <UserCheck className="w-4 h-4 text-slate-300" />
            )}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-xs text-white truncate">{profile.nama}</p>
            <p className="text-[11px] text-slate-400 truncate">{profile.sekolah}</p>
          </div>
        </div>
      </aside>

      {/* Android Bottom Sheet Menu (All Features + Install) */}
      {mobileSheetOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex flex-col justify-end">
          <div
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs"
            onClick={() => setMobileSheetOpen(false)}
          />
          <div
            className="relative bg-white dark:bg-slate-900 rounded-t-3xl border-t border-slate-200 dark:border-slate-800 max-h-[84vh] flex flex-col z-10 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Semua Menu ASISTEN PJOK SMP"
          >
            <div className="pt-3 pb-2 px-5 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={APP_LOGO_PATH}
                  alt="Logo ASISTEN PJOK SMP"
                  className="w-9 h-9 rounded-xl object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <p className="font-display font-extrabold text-sm text-slate-900 dark:text-white truncate">
                    ASISTEN PJOK SMP
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {profile.nama} · TA {profile.tahunAjaran}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Tutup Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-4">
              <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Pasang ke Layar HP Android
                </span>
                <PWAInstallButton compact showWhenInstalled />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectNav(item.id)}
                      className={`min-h-[52px] flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-left text-xs font-semibold border transition-colors ${
                        active
                          ? 'accent-bg text-white border-transparent shadow-xs'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="line-clamp-2 leading-tight">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Wrapper */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen min-w-0">
        {/* Compact Top Header Bar (Mobile <= 52px + Desktop 64px) */}
        <header className="no-print h-13 lg:h-16 px-3.5 md:px-8 border-b border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md sticky top-0 z-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => handleSelectNav('beranda')}
              className="lg:hidden w-9 h-9 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 shrink-0"
              aria-label="Beranda ASISTEN PJOK SMP"
            >
              <img
                src={APP_LOGO_PATH}
                alt="ASISTEN PJOK SMP"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </button>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm md:text-base font-display font-extrabold text-slate-900 dark:text-white truncate">
                <span className="lg:hidden">ASISTEN PJOK SMP · </span>
                {activeNavMeta.shortLabel}
                <span className="hidden lg:inline"> — {activeNavMeta.label}</span>
              </div>
              <p className="hidden sm:block text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Tahun Ajaran {profile.tahunAjaran} · Semester {profile.semesterAktif}
              </p>
            </div>
          </div>

          <div className="hidden xl:flex items-center gap-6 text-xs font-medium text-slate-600 dark:text-slate-300">
            <button
              type="button"
              onClick={() => handleSelectNav('modul-ajar')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Modul Ajar
            </button>
            <button
              type="button"
              onClick={() => handleSelectNav('lkpd')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              LKPD A4
            </button>
            <button
              type="button"
              onClick={() => handleSelectNav('kelas-presensi')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Presensi & Nilai
            </button>
            <button
              type="button"
              onClick={() => handleSelectNav('jurnal')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Jurnal
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:block">
              <PWAInstallButton compact />
            </div>
            <button
              type="button"
              onClick={() => updateSettings({ darkMode: !settings.darkMode })}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Ubah Mode Terang atau Gelap"
            >
              {settings.darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => handleSelectNav('pengaturan')}
              className="hidden sm:inline-flex min-h-[40px] items-center px-3 py-1.5 text-xs font-semibold rounded-xl accent-bg text-white whitespace-nowrap shrink-0"
            >
              Personalisasi
            </button>
          </div>
        </header>

        {/* Active Page Content */}
        <main className="flex-1 p-3.5 sm:p-5 md:p-7 pb-6 max-w-[1380px] w-full mx-auto">
          {renderPage()}
        </main>

        {/* Footer dengan Identitas Pengembang MHRN_KI Berwarna Gold Jelas */}
        <footer className="no-print px-4 md:px-8 pt-4 pb-20 lg:pb-4 border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <span className="text-slate-500 dark:text-slate-400 text-center sm:text-left">
            ASISTEN PJOK SMP · {profile.sekolah} · TA {profile.tahunAjaran}
          </span>
          <div className="flex items-center gap-1.5 font-display tracking-wide">
            <span className="text-slate-500 dark:text-slate-400 text-[11px]">Dikembangkan oleh</span>
            <span className="gold-brand font-extrabold text-sm tracking-wider px-2.5 py-0.5 rounded border border-amber-500/40 bg-amber-500/10">
              MHRN_KI
            </span>
          </div>
        </footer>
      </div>

      {/* Android Thumb-Zone Bottom Tab Bar (< 1024px) */}
      <nav
        className="no-print lg:hidden fixed bottom-0 left-0 right-0 z-30 h-15 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 grid grid-cols-5 items-center px-1"
        aria-label="Navigasi Bawah Android"
      >
        {MOBILE_PRIMARY_TABS.map((navId) => {
          const item = NAV_ITEMS.find((n) => n.id === navId)!;
          const Icon = item.icon;
          const active = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectNav(item.id)}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors ${
                active ? 'accent-text font-bold' : 'text-slate-500 dark:text-slate-400 font-medium'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] leading-none tracking-tight">{item.shortLabel}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setMobileSheetOpen(true)}
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors ${
            mobileSheetOpen || !MOBILE_PRIMARY_TABS.includes(activeNav)
              ? 'accent-text font-bold'
              : 'text-slate-500 dark:text-slate-400 font-medium'
          }`}
        >
          <LayoutGrid className="w-5 h-5" />
          <span className="text-[10px] leading-none tracking-tight">Menu</span>
        </button>
      </nav>

      <OfflineIndicator />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
