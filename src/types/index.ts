export type AccentColor = 'emerald' | 'cobalt' | 'crimson' | 'amber' | 'indigo' | 'titanium';
export type FontPairing = 'outfit' | 'barlow' | 'archivo' | 'manrope';
export type SemesterType = 'Ganjil' | 'Genap';
export type FaseType = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
export type WakasekBidang = 'Kurikulum' | 'Kesiswaan' | 'Sarana & Prasarana' | 'Humas';
export type AttendanceStatus = 'H' | 'S' | 'I' | 'A';

export interface TeacherProfile {
  nama: string;
  nip: string;
  nuptk: string;
  pangkatGolongan: string;
  jabatan: string;
  mapel: string;
  sekolah: string;
  npsn: string;
  dinasPendidikan: string;
  kabupatenKota: string;
  alamatSekolah: string;
  emailSekolah: string;
  teleponSekolah: string;
  kepalaSekolah: string;
  nipKepalaSekolah: string;
  tahunAjaran: string;
  semesterAktif: SemesterType;
  kotaTanggal: string;
  fotoProfilBase64: string;
  logoKabupatenBase64: string;
  logoSekolahBase64: string;
}

export interface AppSettings {
  accentColor: AccentColor;
  fontPairing: FontPairing;
  darkMode: boolean;
}

export interface Student {
  id: string;
  nisn: string;
  nama: string;
  jenisKelamin: 'L' | 'P';
  classId: string;
}

export interface ClassHistoryEntry {
  nama: string;
  tingkat: string;
  tahunAjaran: string;
  changedAt: string;
}

export interface SchoolClass {
  id: string;
  nama: string;
  tingkat: string;
  fase: FaseType;
  tahunAjaran: string;
  waliKelasNama: string;
  history?: ClassHistoryEntry[];
}

export interface AttendanceRecord {
  id: string;
  date: string;
  classId: string;
  classNameSnapshot?: string;
  tahunAjaranSnapshot?: string;
  records: Record<string, AttendanceStatus>;
  note: string;
}

export interface GradeAssessment {
  id: string;
  date: string;
  classId: string;
  classNameSnapshot: string;
  tahunAjaranSnapshot: string;
  semester: SemesterType;
  judulPenilaian: string;
  materi: string;
  scores: Record<string, number>;
}

export interface JournalAbsentStudent {
  studentId: string;
  status: 'S' | 'I' | 'A';
  ket?: string;
}

export interface TeachingJournal {
  id: string;
  date: string;
  classId: string;
  classNameSnapshot?: string;
  tahunAjaranSnapshot?: string;
  jamKe: string;
  semester: SemesterType;
  materi: string;
  tujuanPembelajaran: string;
  aktivitas: string;
  metode: string;
  catatan: string;
  absentStudents: JournalAbsentStudent[];
}

export interface PertemuanLangkah {
  pertemuanKe: number;
  topik: string;
  memahami: string;
  mengaplikasi: string;
  merefleksi: string;
}

export interface RubrikRow {
  aspek: string;
  kriteria4: string;
  kriteria3: string;
  kriteria2: string;
  kriteria1: string;
}

export interface ModulAjarData {
  id: string;
  createdAt: string;
  jenjang: string;
  fase: FaseType;
  kelas: string;
  semester: SemesterType;
  mapel: string;
  materi: string;
  sportKey: string;
  alokasiWaktuJP: number;
  jumlahPertemuan: number;
  capaianPembelajaran: string;
  tujuanPembelajaran: string[];
  dimensiProfilLulusan: string[];
  desainPembelajaran: {
    praktikPedagogis: string;
    kemitraan: string;
    lingkungan: string;
    pemanfaatanDigital: string;
  };
  pertemuanList: PertemuanLangkah[];
  rubrikPenilaian: RubrikRow[];
  refleksiGuru: string;
  refleksiSiswa: string;
}

export interface LkpdActivity {
  nomor: number;
  judul: string;
  instruksi: string;
  kolomCatatan: string;
}

export interface LkpdVisualImage {
  id: string;
  dataUrl: string;
  caption: string;
}

export interface LkpdData {
  id: string;
  materi: string;
  mapel: string;
  fase: FaseType;
  kelas: string;
  semester: SemesterType;
  sportKey: string;
  showCourtDiagram?: boolean;
  galleryImages?: LkpdVisualImage[];
  tujuan: string;
  petunjuk: string[];
  alatBahan: string[];
  aktivitas: LkpdActivity[];
  pertanyaanRefleksi: string[];
}

export interface ProtaProsemItem {
  id: string;
  semester: SemesterType;
  fase: FaseType;
  kelas: string;
  materi: string;
  tpRingkas: string;
  jp: number;
  bulanMinggu: string[];
}

export interface QuizItem {
  id: string;
  type: 'PG' | 'Esai';
  materi: string;
  pertanyaan: string;
  opsi: string[];
  kunciJawaban: string;
  skor: number;
}

export interface MgmpReport {
  id: string;
  tanggal: string;
  tempat: string;
  tema: string;
  pemateri: string;
  agenda: string;
  hasilPembahasan: string;
  tindakLanjut: string;
  peserta: string[];
}

export interface GuruWaliRecord {
  id: string;
  tanggal: string;
  studentIds: string[];
  studentSnapshots?: Record<string, string>;
  tahunAjaranSnapshot?: string;
  kategoriPendampingan: string;
  deskripsiKegiatan: string;
  hasilTindakLanjut: string;
}

export interface WaliKelasProkerItem {
  id: string;
  program: string;
  target: string;
  waktu: string;
  status: 'Terlaksana' | 'Berjalan' | 'Terjadwal';
}

export interface WaliKelasReport {
  id: string;
  classId: string;
  classNameSnapshot?: string;
  tahunAjaranSnapshot?: string;
  bulan: string;
  programKerja: WaliKelasProkerItem[];
  catatanPembinaan: string;
  tindakLanjut: string;
}

export interface EkskulSession {
  id: string;
  tanggal: string;
  materiLatihan: string;
  catatan: string;
  hadirIds: string[];
  izinIds: string[];
  alpaIds: string[];
}

export interface EkskulProkerItem {
  id: string;
  kegiatan: string;
  bulan: string;
  sasaran: string;
  keterangan: string;
}

export interface EkskulProgram {
  id: string;
  cabang: string;
  pembina: string;
  jadwal: string;
  tujuan: string;
  memberIds: string[];
  proker: EkskulProkerItem[];
  sessions: EkskulSession[];
}

export interface WakasekProkerItem {
  id: string;
  program: string;
  tujuan: string;
  indikator: string;
  jadwal: string;
  penanggungJawab: string;
  status: 'Terlaksana' | 'Berjalan' | 'Terjadwal';
}

export interface WakasekData {
  bidang: WakasekBidang;
  tahunAjaran: string;
  landasanHukum: string;
  tupoksi: string[];
  proker: WakasekProkerItem[];
  laporanPelaksanaan: string;
}

export type ActiveNav =
  | 'beranda'
  | 'modul-ajar'
  | 'lkpd'
  | 'prota-prosem'
  | 'soal'
  | 'kelas-presensi'
  | 'jurnal'
  | 'mgmp'
  | 'peran-tambahan'
  | 'pengaturan';
