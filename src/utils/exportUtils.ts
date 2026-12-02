import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { TeacherProfile } from '../types';

export interface PdfTableBlock {
  title?: string;
  head: string[];
  body: (string | number)[][];
}

export interface PdfTextSection {
  heading: string;
  content: string | string[];
}

export interface PdfGalleryImage {
  dataUrl: string;
  caption?: string;
}

export interface PdfExportOptions {
  filename: string;
  docTitle: string;
  docSubtitle?: string;
  profile: TeacherProfile;
  metaPairs?: Array<{ label: string; value: string }>;
  sections?: PdfTextSection[];
  tables?: PdfTableBlock[];
  svgElementId?: string;
  galleryImages?: PdfGalleryImage[];
  includeSignature?: boolean;
  compactSinglePage?: boolean;
}

async function svgElementToPngDataUrl(svgEl: SVGSVGElement): Promise<{ dataUrl: string; width: number; height: number } | null> {
  try {
    const serializer = new XMLSerializer();
    let svgString = serializer.serializeToString(svgEl);
    if (!svgString.includes('xmlns="http://www.w3.org/2000/svg"')) {
      svgString = svgString.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    const viewBox = svgEl.getAttribute('viewBox')?.split(' ').map(Number);
    const w = viewBox && viewBox[2] ? viewBox[2] : 560;
    const h = viewBox && viewBox[3] ? viewBox[3] : 340;

    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    return await new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = w * 2;
        canvas.height = h * 2;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          resolve(null);
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/png');
        URL.revokeObjectURL(url);
        resolve({ dataUrl, width: w, height: h });
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    });
  } catch {
    return null;
  }
}

function addImageSafely(doc: jsPDF, dataUrl: string, x: number, y: number, w: number, h: number) {
  if (!dataUrl || !dataUrl.startsWith('data:image')) return;
  try {
    const format = dataUrl.includes('image/png') ? 'PNG' : 'JPEG';
    doc.addImage(dataUrl, format, x, y, w, h);
  } catch {
    // Ignore invalid image format
  }
}

export async function exportToPdfA4(options: PdfExportOptions): Promise<void> {
  const {
    filename,
    docTitle,
    docSubtitle,
    profile,
    metaPairs = [],
    sections = [],
    tables = [],
    svgElementId,
    galleryImages = [],
    includeSignature = true,
    compactSinglePage = false
  } = options;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const marginX = 14;
  const contentWidth = pageWidth - marginX * 2;

  // --- KOP SURAT RESMI (DUAL LOGO BERSEBELAHAN KIRI & KANAN) ---
  let y = 12;

  if (profile.logoKabupatenBase64) {
    addImageSafely(doc, profile.logoKabupatenBase64, marginX, y, 18, 18);
  }
  if (profile.logoSekolahBase64) {
    addImageSafely(doc, profile.logoSekolahBase64, pageWidth - marginX - 18, y, 18, 18);
  }

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text((profile.dinasPendidikan || 'PEMERINTAH KABUPATEN / DINAS PENDIDIKAN').toUpperCase(), pageWidth / 2, y + 4, { align: 'center' });

  doc.setFontSize(13);
  doc.text((profile.sekolah || 'NAMA SEKOLAH').toUpperCase(), pageWidth / 2, y + 10, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  const subKop = [profile.alamatSekolah, profile.teleponSekolah ? `Telp: ${profile.teleponSekolah}` : '', profile.emailSekolah]
    .filter(Boolean)
    .join(' · ');
  doc.text(subKop || 'Alamat Sekolah · NPSN: ' + (profile.npsn || '-'), pageWidth / 2, y + 15, { align: 'center' });

  y += 20;
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.8);
  doc.line(marginX, y, pageWidth - marginX, y);
  doc.setLineWidth(0.25);
  doc.line(marginX, y + 1.1, pageWidth - marginX, y + 1.1);

  y += 7;

  // --- DOCUMENT TITLE ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(docTitle.toUpperCase(), pageWidth / 2, y, { align: 'center' });
  y += 5;

  if (docSubtitle) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(71, 85, 105);
    doc.text(docSubtitle, pageWidth / 2, y, { align: 'center' });
    y += 5;
  }

  doc.setTextColor(15, 23, 42);

  // --- META PAIRS (2-COLUMN GRID) ---
  if (metaPairs.length > 0) {
    const metaRows: string[][] = [];
    for (let i = 0; i < metaPairs.length; i += 2) {
      const left = metaPairs[i];
      const right = metaPairs[i + 1];
      metaRows.push([
        `${left.label}: ${left.value}`,
        right ? `${right.label}: ${right.value}` : ''
      ]);
    }
    autoTable(doc, {
      startY: y,
      body: metaRows,
      theme: 'plain',
      styles: { fontSize: compactSinglePage ? 8 : 8.5, cellPadding: compactSinglePage ? 1.2 : 1.8, textColor: [15, 23, 42] },
      margin: { left: marginX, right: marginX },
      tableWidth: contentWidth
    });
    y = ((doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY || y) + 4;
  }

  // --- OPTIONAL SVG DIAGRAM (e.g. LKPD / E-Book Court) ---
  if (svgElementId) {
    const svgEl = document.getElementById(svgElementId);
    if (svgEl && svgEl instanceof SVGSVGElement) {
      const rendered = await svgElementToPngDataUrl(svgEl);
      if (rendered) {
        const hasGallery = galleryImages.length > 0;
        const targetW = compactSinglePage ? (hasGallery ? 88 : 112) : 145;
        const targetH = (rendered.height / rendered.width) * targetW;
        if (y + targetH > pageHeight - 30 && !compactSinglePage) {
          doc.addPage();
          y = 16;
        }
        const imgX = (pageWidth - targetW) / 2;
        doc.addImage(rendered.dataUrl, 'PNG', imgX, y, targetW, targetH);
        y += targetH + (compactSinglePage ? 2.5 : 4);
      }
    }
  }

  // --- OPTIONAL GALLERY VISUALS (e.g. LKPD Android Gallery Photos) ---
  if (galleryImages.length > 0) {
    const cols = Math.min(galleryImages.length, 4);
    const gap = 3;
    const cellW = (contentWidth - gap * (cols - 1)) / cols;
    const imgBoxH = compactSinglePage ? (galleryImages.length > 4 ? 22 : 26) : 38;
    const rowH = imgBoxH + 6;

    for (let i = 0; i < galleryImages.length; i += cols) {
      if (y + rowH > pageHeight - 25 && !compactSinglePage) {
        doc.addPage();
        y = 16;
      }
      const slice = galleryImages.slice(i, i + cols);
      slice.forEach((imgItem, colIdx) => {
        const x = marginX + colIdx * (cellW + gap);
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.25);
        doc.roundedRect(x, y, cellW, imgBoxH + 5, 1.2, 1.2);
        addImageSafely(doc, imgItem.dataUrl, x + 1, y + 1, cellW - 2, imgBoxH - 1.5);
        if (imgItem.caption) {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(6.8);
          doc.setTextColor(51, 65, 85);
          const cap = imgItem.caption.length > 34 ? imgItem.caption.slice(0, 32) + '...' : imgItem.caption;
          doc.text(cap, x + cellW / 2, y + imgBoxH + 3.4, { align: 'center' });
        }
      });
      y += rowH + 1.5;
    }
  }

  // --- TEXT SECTIONS ---
  for (const sec of sections) {
    if (y > pageHeight - 28 && !compactSinglePage) {
      doc.addPage();
      y = 16;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(compactSinglePage ? 9 : 10);
    doc.setTextColor(15, 23, 42);
    doc.text(sec.heading, marginX, y);
    y += compactSinglePage ? 4 : 4.8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(compactSinglePage ? 8.2 : 9);
    doc.setTextColor(30, 41, 59);

    const linesInput = Array.isArray(sec.content) ? sec.content : [sec.content];
    for (const item of linesInput) {
      const wrapped = doc.splitTextToSize(item, contentWidth);
      for (const wLine of wrapped) {
        if (y > pageHeight - 22 && !compactSinglePage) {
          doc.addPage();
          y = 16;
        }
        doc.text(wLine, marginX, y);
        y += compactSinglePage ? 3.8 : 4.4;
      }
    }
    y += compactSinglePage ? 1.8 : 3;
  }

  // --- TABLES ---
  for (const tbl of tables) {
    if (tbl.title) {
      if (y > pageHeight - 28 && !compactSinglePage) {
        doc.addPage();
        y = 16;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(compactSinglePage ? 9 : 10);
      doc.setTextColor(15, 23, 42);
      doc.text(tbl.title, marginX, y);
      y += 3;
    }
    autoTable(doc, {
      startY: y,
      head: [tbl.head],
      body: tbl.body,
      theme: 'grid',
      headStyles: {
        fillColor: [15, 23, 42],
        textColor: [255, 255, 255],
        fontSize: compactSinglePage ? 7.8 : 8.5,
        fontStyle: 'bold'
      },
      styles: {
        fontSize: compactSinglePage ? 7.5 : 8.2,
        cellPadding: compactSinglePage ? 1.6 : 2.2,
        textColor: [15, 23, 42],
        overflow: 'linebreak'
      },
      margin: { left: marginX, right: marginX }
    });
    y = ((doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY || y) + (compactSinglePage ? 3 : 6);
  }

  // --- SIGNATURE BLOCK ---
  if (includeSignature) {
    if (y > pageHeight - 45 && !compactSinglePage) {
      doc.addPage();
      y = 20;
    } else if (compactSinglePage && y < pageHeight - 40) {
      y = Math.max(y + 2, pageHeight - 42);
    }

    const leftSigX = marginX + 10;
    const rightSigX = pageWidth - marginX - 65;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(compactSinglePage ? 8 : 9);
    doc.setTextColor(15, 23, 42);

    doc.text('Mengetahui,', leftSigX, y);
    doc.text(`${profile.kotaTanggal || 'Kota/Kabupaten'}, ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`, rightSigX, y);
    y += 4.5;
    doc.text('Kepala Sekolah,', leftSigX, y);
    doc.text('Guru / Penyusun,', rightSigX, y);

    y += compactSinglePage ? 14 : 18;
    doc.setFont('helvetica', 'bold');
    doc.text(profile.kepalaSekolah || '..........................................', leftSigX, y);
    doc.text(profile.nama || '..........................................', rightSigX, y);
    y += 4;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(compactSinglePage ? 7.5 : 8.2);
    doc.text(`NIP. ${profile.nipKepalaSekolah || '-'}`, leftSigX, y);
    doc.text(`NIP. ${profile.nip || '-'}`, rightSigX, y);
  }

  // --- GOLD MHRN_KI FOOTER ON EVERY PAGE ---
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(184, 134, 11); // Gold accent
    doc.text(`Dikembangkan oleh MHRN_KI · ${profile.sekolah || 'ASISTEN PJOK SMP'}`, marginX, pageHeight - 7);
    doc.setTextColor(100, 116, 139);
    doc.setFont('helvetica', 'normal');
    doc.text(`Halaman ${p} dari ${totalPages}`, pageWidth - marginX, pageHeight - 7, { align: 'right' });
  }

  doc.save(filename.endsWith('.pdf') ? filename : `${filename}.pdf`);
}

export interface ExcelSheetData {
  sheetName: string;
  title: string;
  profile: TeacherProfile;
  headers: string[];
  rows: (string | number)[][];
}

export function exportToExcel(filename: string, sheets: ExcelSheetData[]): void {
  const wb = XLSX.utils.book_new();

  for (const sheet of sheets) {
    const aoa: (string | number)[][] = [
      [(sheet.profile.dinasPendidikan || 'DINAS PENDIDIKAN').toUpperCase()],
      [(sheet.profile.sekolah || 'NAMA SEKOLAH').toUpperCase()],
      [sheet.profile.alamatSekolah || ''],
      [],
      [sheet.title.toUpperCase()],
      [`Guru: ${sheet.profile.nama} (NIP: ${sheet.profile.nip || '-'})`, `Tahun Ajaran: ${sheet.profile.tahunAjaran} · Semester ${sheet.profile.semesterAktif}`],
      [],
      sheet.headers,
      ...sheet.rows,
      [],
      ['Dikembangkan oleh MHRN_KI']
    ];

    const ws = XLSX.utils.aoa_to_sheet(aoa);
    ws['!cols'] = sheet.headers.map((h, colIdx) => {
      const maxLen = Math.max(
        h.length,
        ...sheet.rows.map((r) => String(r[colIdx] ?? '').length),
        12
      );
      return { wch: Math.min(maxLen + 4, 48) };
    });

    const safeName = sheet.sheetName.slice(0, 31).replace(/[\\/?*[\]]/g, '');
    XLSX.utils.book_append_sheet(wb, ws, safeName || 'Sheet1');
  }

  XLSX.writeFile(wb, filename.endsWith('.xlsx') ? filename : `${filename}.xlsx`);
}
