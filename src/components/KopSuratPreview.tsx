import React from 'react';
import { TeacherProfile } from '../types';

interface KopSuratPreviewProps {
  profile: TeacherProfile;
  compact?: boolean;
}

export const KopSuratPreview: React.FC<KopSuratPreviewProps> = ({ profile, compact = false }) => {
  return (
    <div className="border-b-[3px] border-double border-slate-900 pb-2 mb-3 text-slate-900">
      <div className="flex items-center justify-between gap-4">
        {/* Logo Kabupaten / Pemda (Kiri) */}
        <div className={`${compact ? 'w-12 h-12' : 'w-16 h-16'} shrink-0 flex items-center justify-center`}>
          {profile.logoKabupatenBase64 ? (
            <img
              src={profile.logoKabupatenBase64}
              alt="Logo Kabupaten"
              className="max-w-full max-h-full object-contain"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full border border-dashed border-slate-300 rounded flex items-center justify-center text-[9px] text-center text-slate-400 leading-tight px-1">
              Logo Kab.
            </div>
          )}
        </div>

        {/* Teks Kop Surat Resmi */}
        <div className="flex-1 text-center leading-tight">
          <p className={`${compact ? 'text-[10px]' : 'text-xs'} font-bold tracking-wide uppercase text-slate-700`}>
            {profile.dinasPendidikan || 'PEMERINTAH KABUPATEN · DINAS PENDIDIKAN'}
          </p>
          <h2 className={`${compact ? 'text-sm' : 'text-lg'} font-extrabold tracking-tight uppercase text-slate-950 mt-0.5`}>
            {profile.sekolah || 'SMP NEGERI 1 NUSANTARA'}
          </h2>
          <p className={`${compact ? 'text-[9px]' : 'text-[11px]'} text-slate-600 mt-0.5`}>
            {profile.alamatSekolah || 'Jl. Pendidikan No. 1'}
            {profile.teleponSekolah ? ` · Telp. ${profile.teleponSekolah}` : ''}
            {profile.emailSekolah ? ` · ${profile.emailSekolah}` : ''}
          </p>
        </div>

        {/* Logo Sekolah (Kanan) */}
        <div className={`${compact ? 'w-12 h-12' : 'w-16 h-16'} shrink-0 flex items-center justify-center`}>
          {profile.logoSekolahBase64 ? (
            <img
              src={profile.logoSekolahBase64}
              alt="Logo Sekolah"
              className="max-w-full max-h-full object-contain"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full border border-dashed border-slate-300 rounded flex items-center justify-center text-[9px] text-center text-slate-400 leading-tight px-1">
              Logo Sekolah
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
