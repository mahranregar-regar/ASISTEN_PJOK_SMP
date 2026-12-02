import React from 'react';

interface SportIconProps {
  sportKey: string;
  className?: string;
  color?: string;
}

export const SportEmblemVector: React.FC<SportIconProps> = ({
  sportKey,
  className = 'w-12 h-12',
  color = 'currentColor'
}) => {
  switch (sportKey) {
    case 'sepakbola':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="26" stroke={color} strokeWidth="2.8" />
          <polygon points="32,19 42,26 38,38 26,38 22,26" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="2.2" />
          <path d="M32 6V19M55 23L42 26M47 52L38 38M17 52L26 38M9 23L22 26" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'futsal':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect x="7" y="14" width="50" height="36" rx="4" stroke={color} strokeWidth="2.6" />
          <line x1="32" y1="14" x2="32" y2="50" stroke={color} strokeWidth="2" />
          <circle cx="32" cy="32" r="7" stroke={color} strokeWidth="2" />
          <path d="M7 22A10 10 0 0 1 7 42" stroke={color} strokeWidth="2" />
          <path d="M57 22A10 10 0 0 0 57 42" stroke={color} strokeWidth="2" />
          <circle cx="32" cy="32" r="2.2" fill={color} />
        </svg>
      );
    case 'voli':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="25" stroke={color} strokeWidth="2.8" />
          <path d="M12 20C22 28 38 26 52 16" stroke={color} strokeWidth="2.2" />
          <path d="M9 36C24 40 42 36 56 26" stroke={color} strokeWidth="2.2" />
          <path d="M32 7C26 24 28 42 36 57" stroke={color} strokeWidth="2.2" />
          <path d="M21 10C18 24 22 40 24 55" stroke={color} strokeWidth="1.8" strokeOpacity="0.6" />
        </svg>
      );
    case 'basket':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="25" stroke={color} strokeWidth="2.8" />
          <line x1="32" y1="7" x2="32" y2="57" stroke={color} strokeWidth="2.2" />
          <line x1="7" y1="32" x2="57" y2="32" stroke={color} strokeWidth="2.2" />
          <path d="M14 14C24 24 24 40 14 50" stroke={color} strokeWidth="2.2" />
          <path d="M50 14C40 24 40 40 50 50" stroke={color} strokeWidth="2.2" />
        </svg>
      );
    case 'bulutangkis':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <path d="M26 42L14 14L26 20L32 10L38 20L50 14L38 42H26Z" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M26 42C26 49 38 49 38 42" stroke={color} strokeWidth="2.6" fill={color} fillOpacity="0.25" />
          <line x1="25" y1="34" x2="39" y2="34" stroke={color} strokeWidth="2" />
          <line x1="32" y1="10" x2="32" y2="34" stroke={color} strokeWidth="1.8" />
        </svg>
      );
    case 'tenismeja':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="28" cy="26" rx="16" ry="18" transform="rotate(-35 28 26)" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="2.6" />
          <path d="M38 38L50 52" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <circle cx="48" cy="18" r="6" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="2.2" />
        </svg>
      );
    case 'atletik':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="16" width="48" height="32" rx="16" stroke={color} strokeWidth="2.6" />
          <rect x="14" y="22" width="36" height="20" rx="10" stroke={color} strokeWidth="2" strokeDasharray="4 3" />
          <path d="M26 32H44M40 27L45 32L40 37" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'silat':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="14" r="6" stroke={color} strokeWidth="2.5" />
          <path d="M18 32L28 24L38 26L50 18" stroke={color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 25V39L20 52M32 39L44 52" stroke={color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 54H54" stroke={color} strokeWidth="2" strokeOpacity="0.4" strokeLinecap="round" />
        </svg>
      );
    case 'senam':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="46" width="48" height="8" rx="3" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="2.4" />
          <circle cx="32" cy="14" r="5" stroke={color} strokeWidth="2.4" />
          <path d="M16 26C24 20 40 20 48 26M32 21V40M32 36L21 46M32 36L43 46" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'renang':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <circle cx="43" cy="20" r="5.5" stroke={color} strokeWidth="2.4" />
          <path d="M14 33L28 22L38 30" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 42C14 38 20 38 26 42C32 46 38 46 44 42C50 38 54 39 56 41" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M8 50C14 46 20 46 26 50C32 54 38 54 44 50C50 46 54 47 56 49" stroke={color} strokeWidth="2.2" strokeOpacity="0.65" strokeLinecap="round" />
        </svg>
      );
  }
};

interface CourtDiagramProps {
  sportKey: string;
  id?: string;
  className?: string;
}

export const SportCourtDiagram: React.FC<CourtDiagramProps> = ({
  sportKey,
  id,
  className = 'w-full h-auto'
}) => {
  switch (sportKey) {
    case 'sepakbola':
      return (
        <svg id={id} viewBox="0 0 560 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="560" height="340" rx="8" fill="#064e3b" />
          <rect x="30" y="30" width="500" height="280" fill="#047857" stroke="#ffffff" strokeWidth="2.5" />
          <line x1="280" y1="30" x2="280" y2="310" stroke="#ffffff" strokeWidth="2" />
          <circle cx="280" cy="170" r="44" fill="none" stroke="#ffffff" strokeWidth="2" />
          <circle cx="280" cy="170" r="3.5" fill="#ffffff" />
          <rect x="30" y="88" width="76" height="164" fill="none" stroke="#ffffff" strokeWidth="2" />
          <rect x="30" y="128" width="26" height="84" fill="none" stroke="#ffffff" strokeWidth="2" />
          <circle cx="82" cy="170" r="3" fill="#ffffff" />
          <path d="M106 135A42 42 0 0 1 106 205" fill="none" stroke="#ffffff" strokeWidth="2" />
          <rect x="454" y="88" width="76" height="164" fill="none" stroke="#ffffff" strokeWidth="2" />
          <rect x="504" y="128" width="26" height="84" fill="none" stroke="#ffffff" strokeWidth="2" />
          <circle cx="478" cy="170" r="3" fill="#ffffff" />
          <path d="M454 135A42 42 0 0 0 454 205" fill="none" stroke="#ffffff" strokeWidth="2" />
          <rect x="20" y="150" width="10" height="40" fill="none" stroke="#fde047" strokeWidth="2.5" />
          <rect x="530" y="150" width="10" height="40" fill="none" stroke="#fde047" strokeWidth="2.5" />
          <text x="280" y="20" fill="#d1fae5" fontSize="12" fontWeight="bold" textAnchor="middle">Panjang: 100 – 110 m (Standar FIFA 105 m)</text>
          <text x="16" y="170" fill="#d1fae5" fontSize="11" fontWeight="bold" textAnchor="middle" transform="rotate(-90 16 170)">Lebar: 64 – 75 m</text>
          <text x="280" y="328" fill="#fef08a" fontSize="11" textAnchor="middle">Gawang: 7,32 m × 2,44 m · Kotak Penalti: 16,5 m · Titik Penalti: 11 m</text>
        </svg>
      );
    case 'futsal':
      return (
        <svg id={id} viewBox="0 0 560 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="560" height="340" rx="8" fill="#0c4a6e" />
          <rect x="35" y="35" width="490" height="270" fill="#0284c7" stroke="#ffffff" strokeWidth="2.5" />
          <line x1="280" y1="35" x2="280" y2="305" stroke="#ffffff" strokeWidth="2" />
          <circle cx="280" cy="170" r="38" fill="none" stroke="#ffffff" strokeWidth="2" />
          <circle cx="280" cy="170" r="3.5" fill="#ffffff" />
          <path d="M35 100A70 70 0 0 1 35 240" fill="none" stroke="#ffffff" strokeWidth="2" />
          <path d="M525 100A70 70 0 0 0 525 240" fill="none" stroke="#ffffff" strokeWidth="2" />
          <circle cx="105" cy="170" r="3" fill="#fde047" />
          <circle cx="150" cy="170" r="3" fill="#fde047" />
          <circle cx="455" cy="170" r="3" fill="#fde047" />
          <circle cx="410" cy="170" r="3" fill="#fde047" />
          <rect x="25" y="152" width="10" height="36" fill="none" stroke="#fde047" strokeWidth="2.5" />
          <rect x="525" y="152" width="10" height="36" fill="none" stroke="#fde047" strokeWidth="2.5" />
          <text x="280" y="22" fill="#e0f2fe" fontSize="12" fontWeight="bold" textAnchor="middle">Panjang: 38 – 42 m × Lebar: 20 – 25 m</text>
          <text x="280" y="326" fill="#fef08a" fontSize="11" textAnchor="middle">Radius Penalti: 6 m · Penalti ke-2: 10 m · Gawang: 3 m × 2 m</text>
        </svg>
      );
    case 'voli':
      return (
        <svg id={id} viewBox="0 0 560 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="560" height="340" rx="8" fill="#78350f" />
          <rect x="45" y="45" width="470" height="235" fill="#ea580c" stroke="#ffffff" strokeWidth="2.8" />
          <line x1="280" y1="35" x2="280" y2="290" stroke="#fde047" strokeWidth="4" strokeDasharray="6 4" />
          <line x1="201" y1="45" x2="201" y2="280" stroke="#ffffff" strokeWidth="2" />
          <line x1="359" y1="45" x2="359" y2="280" stroke="#ffffff" strokeWidth="2" />
          <text x="240" y="165" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">Zona Serang (3m)</text>
          <text x="320" y="165" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">Zona Serang (3m)</text>
          <text x="122" y="165" fill="#ffedd5" fontSize="12" textAnchor="middle">Zona Belakang (6m)</text>
          <text x="438" y="165" fill="#ffedd5" fontSize="12" textAnchor="middle">Zona Belakang (6m)</text>
          <text x="280" y="24" fill="#fef3c7" fontSize="12" fontWeight="bold" textAnchor="middle">Lapangan Bola Voli: 18 meter × 9 meter</text>
          <text x="280" y="316" fill="#fef08a" fontSize="11" textAnchor="middle">Tinggi Net Putra: 2,43 m · Putri: 2,24 m · Garis Serang: 3 m dari Net</text>
        </svg>
      );
    case 'basket':
      return (
        <svg id={id} viewBox="0 0 560 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="560" height="340" rx="8" fill="#431407" />
          <rect x="35" y="40" width="490" height="260" fill="#d97706" stroke="#ffffff" strokeWidth="2.5" />
          <line x1="280" y1="40" x2="280" y2="300" stroke="#ffffff" strokeWidth="2" />
          <circle cx="280" cy="170" r="34" fill="none" stroke="#ffffff" strokeWidth="2" />
          <rect x="35" y="122" width="95" height="96" fill="#b45309" stroke="#ffffff" strokeWidth="2" />
          <circle cx="130" cy="170" r="32" fill="none" stroke="#ffffff" strokeWidth="2" />
          <path d="M35 66H92A112 112 0 0 1 92 274H35" fill="none" stroke="#ffffff" strokeWidth="2" />
          <rect x="430" y="122" width="95" height="96" fill="#b45309" stroke="#ffffff" strokeWidth="2" />
          <circle cx="430" cy="170" r="32" fill="none" stroke="#ffffff" strokeWidth="2" />
          <path d="M525 66H468A112 112 0 0 0 468 274H525" fill="none" stroke="#ffffff" strokeWidth="2" />
          <circle cx="62" cy="170" r="7" fill="none" stroke="#fef08a" strokeWidth="2.5" />
          <circle cx="498" cy="170" r="7" fill="none" stroke="#fef08a" strokeWidth="2.5" />
          <text x="280" y="24" fill="#fef3c7" fontSize="12" fontWeight="bold" textAnchor="middle">Lapangan Bola Basket FIBA: 28 meter × 15 meter</text>
          <text x="280" y="324" fill="#fef08a" fontSize="11" textAnchor="middle">Tinggi Ring: 3,05 m · Garis 3 Poin: 6,75 m · Free Throw: 5,80 m</text>
        </svg>
      );
    case 'bulutangkis':
      return (
        <svg id={id} viewBox="0 0 560 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="560" height="340" rx="8" fill="#064e3b" />
          <rect x="45" y="45" width="470" height="240" fill="#0d9488" stroke="#ffffff" strokeWidth="2.5" />
          <line x1="45" y1="68" x2="515" y2="68" stroke="#ffffff" strokeWidth="1.8" />
          <line x1="45" y1="262" x2="515" y2="262" stroke="#ffffff" strokeWidth="1.8" />
          <line x1="72" y1="45" x2="72" y2="285" stroke="#ffffff" strokeWidth="1.8" />
          <line x1="488" y1="45" x2="488" y2="285" stroke="#ffffff" strokeWidth="1.8" />
          <line x1="210" y1="45" x2="210" y2="285" stroke="#ffffff" strokeWidth="1.8" />
          <line x1="350" y1="45" x2="350" y2="285" stroke="#ffffff" strokeWidth="1.8" />
          <line x1="45" y1="165" x2="210" y2="165" stroke="#ffffff" strokeWidth="1.8" />
          <line x1="350" y1="165" x2="515" y2="165" stroke="#ffffff" strokeWidth="1.8" />
          <line x1="280" y1="35" x2="280" y2="295" stroke="#fde047" strokeWidth="4" strokeDasharray="6 4" />
          <text x="280" y="24" fill="#ccfbf1" fontSize="12" fontWeight="bold" textAnchor="middle">Lapangan Bulu Tangkis: 13,40 m × 6,10 m (Ganda) / 5,18 m (Tunggal)</text>
          <text x="280" y="320" fill="#fef08a" fontSize="11" textAnchor="middle">Tinggi Net: 1,524 m (tengah) / 1,55 m (tiang) · Garis Servis Depan: 1,98 m</text>
        </svg>
      );
    case 'tenismeja':
      return (
        <svg id={id} viewBox="0 0 560 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="560" height="340" rx="8" fill="#0f172a" />
          <rect x="65" y="55" width="430" height="225" fill="#1d4ed8" stroke="#ffffff" strokeWidth="4" />
          <line x1="65" y1="167.5" x2="495" y2="167.5" stroke="#ffffff" strokeWidth="2" />
          <line x1="280" y1="38" x2="280" y2="297" stroke="#f8fafc" strokeWidth="4" strokeDasharray="5 3" />
          <circle cx="280" cy="38" r="4" fill="#fde047" />
          <circle cx="280" cy="297" r="4" fill="#fde047" />
          <text x="280" y="26" fill="#dbeafe" fontSize="12" fontWeight="bold" textAnchor="middle">Meja Tenis Meja Resmi: Panjang 2,74 m × Lebar 1,525 m</text>
          <text x="280" y="322" fill="#fef08a" fontSize="11" textAnchor="middle">Tinggi Meja: 76 cm · Tinggi Net: 15,25 cm · Garis Tengah (Ganda): 3 mm</text>
        </svg>
      );
    case 'atletik':
      return (
        <svg id={id} viewBox="0 0 560 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="560" height="340" rx="8" fill="#450a0a" />
          <rect x="35" y="40" width="490" height="210" rx="105" fill="#b91c1c" stroke="#ffffff" strokeWidth="2.5" />
          <rect x="65" y="70" width="430" height="150" rx="75" fill="#047857" stroke="#ffffff" strokeWidth="2" />
          <rect x="52" y="57" width="456" height="176" rx="88" fill="none" stroke="#fca5a5" strokeWidth="1" strokeDasharray="6 4" />
          {/* Lompat Jauh Pit inside */}
          <rect x="130" y="130" width="160" height="28" fill="#a8a29e" stroke="#ffffff" strokeWidth="1.5" />
          <rect x="290" y="124" width="12" height="40" fill="#ffffff" />
          <rect x="302" y="120" width="110" height="48" fill="#fde68a" stroke="#ffffff" strokeWidth="2" />
          <text x="357" y="148" fill="#78350f" fontSize="11" fontWeight="bold" textAnchor="middle">Bak Pasir (9m)</text>
          <text x="210" y="148" fill="#1c1917" fontSize="10" fontWeight="bold" textAnchor="middle">Lintasan Awalan 40m</text>
          <text x="280" y="24" fill="#fee2e2" fontSize="12" fontWeight="bold" textAnchor="middle">Lintasan Atletik Standar: 400 m (8 Jalur @ 1,22 m)</text>
          <text x="280" y="316" fill="#fef08a" fontSize="11" textAnchor="middle">Lompat Jauh: Awalan ≥ 40 m · Papan Tolak: 1,22 m × 20 cm · Bak Pasir: 9 m × 2,75 m</text>
        </svg>
      );
    case 'silat':
      return (
        <svg id={id} viewBox="0 0 560 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="560" height="340" rx="8" fill="#1e1b4b" />
          <rect x="145" y="40" width="270" height="250" fill="#16a34a" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="280" cy="165" r="105" fill="#15803d" stroke="#ffffff" strokeWidth="3" />
          <circle cx="280" cy="165" r="38" fill="none" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="235" cy="165" r="5" fill="#dc2626" />
          <circle cx="325" cy="165" r="5" fill="#2563eb" />
          <text x="280" y="24" fill="#e0e7ff" fontSize="12" fontWeight="bold" textAnchor="middle">Gelanggang Pencak Silat Resmi (IPSI): 10 meter × 10 meter</text>
          <text x="280" y="320" fill="#fef08a" fontSize="11" textAnchor="middle">Lingkaran Tanding: Ø 8 meter · Lingkaran Tengah: Ø 3 meter · Tebal Matras: 5 cm</text>
        </svg>
      );
    case 'senam':
      return (
        <svg id={id} viewBox="0 0 560 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="560" height="340" rx="8" fill="#4c0519" />
          <rect x="135" y="45" width="290" height="240" fill="#be185d" stroke="#ffffff" strokeWidth="2.5" />
          <rect x="155" y="65" width="250" height="200" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
          <line x1="155" y1="65" x2="405" y2="265" stroke="#fef08a" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1="405" y1="65" x2="155" y2="265" stroke="#fef08a" strokeWidth="1.5" strokeDasharray="6 4" />
          <text x="280" y="169" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle">Area Matras 12 m × 12 m</text>
          <text x="280" y="25" fill="#fce7f3" fontSize="12" fontWeight="bold" textAnchor="middle">Lantai Senam Artistik: 12 m × 12 m + Zona Aman 1 m</text>
          <text x="280" y="318" fill="#fef08a" fontSize="11" textAnchor="middle">Matras Sekolah Standar: 2 m × 1 m · Tebal Busa Padat: 5 – 10 cm</text>
        </svg>
      );
    case 'renang':
    default:
      return (
        <svg id={id} viewBox="0 0 560 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="560" height="340" rx="8" fill="#083344" />
          <rect x="40" y="45" width="480" height="240" fill="#0284c7" stroke="#ffffff" strokeWidth="3" />
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line key={i} x1="40" y1={45 + i * 30} x2="520" y2={45 + i * 30} stroke="#bae6fd" strokeWidth="1.8" strokeDasharray="8 4" />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x="28" y={52 + i * 30} width="12" height="16" fill="#fde047" rx="2" />
          ))}
          <text x="280" y="25" fill="#cffafe" fontSize="12" fontWeight="bold" textAnchor="middle">Kolam Renang Standar Olimpiade: 50 meter × 25 meter (8–10 Lintasan)</text>
          <text x="280" y="318" fill="#fef08a" fontSize="11" textAnchor="middle">Lebar per Lintasan: 2,5 m · Kolam Pendek: 25 m · Kolam Belajar Siswa: Kedalaman 1–1,3 m</text>
        </svg>
      );
  }
};
