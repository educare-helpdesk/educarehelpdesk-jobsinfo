import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { toJpeg } from 'html-to-image';
import { jsPDF } from 'jspdf';
import {
  Award,
  BookOpen,
  Blocks,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Copy,
  Download,
  Eye,
  FileImage,
  FilePlus2,
  HeartHandshake,
  LayoutGrid,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  Printer,
  Quote,
  ShieldCheck,
  Shirt,
  Sparkles,
  Star,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { SCHOOL_OFFICIAL_PROFILE, formatCurrency } from '../../types/schoolTypes';
import { safeCopyToClipboard } from '../../utils/clipboard';

import practicalLifeImg from '../../assets/images/montessori_practical_life_1798343475898.jpg';
import sensorialImg from '../../assets/images/montessori_sensorial_blocks_1798343476371.jpg';
import readingPhonicsImg from '../../assets/images/montessori_reading_phonics_1798343477075.jpg';
import artCreativityImg from '../../assets/images/montessori_art_creativity_1798343477178.jpg';
import sportsFunDayImg from '../../assets/images/montessori_sports_fun_day_1798431205377.jpg';
import artExhibitionImg from '../../assets/images/montessori_art_exhibition_1798431205375.jpg';

interface SchoolProspectusModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenOnlineAdmission?: () => void;
}

// Exact A4 Portrait proportions at 96dpi (210mm x 297mm)
const A4_WIDTH = 794;
const A4_HEIGHT = 1123;
const TOTAL_PAGES = 8;

type JpgQualityKey = 'hd' | 'social' | 'print';

interface JpgQualityPreset {
  key: JpgQualityKey;
  label: string;
  shortLabel: string;
  pixelRatio: number;
  quality: number;
  dpi: number;
  dimensions: string;
  fileTag: string;
  usage: string;
}

const JPG_QUALITY_PRESETS: Record<JpgQualityKey, JpgQualityPreset> = {
  hd: {
    key: 'hd',
    label: 'HD 2× (1588×2246)',
    shortLabel: '2× HD',
    pixelRatio: 2,
    quality: 0.96,
    dpi: 192,
    dimensions: '1588×2246',
    fileTag: '2x-HD',
    usage: 'Fast WhatsApp sharing',
  },
  social: {
    key: 'social',
    label: 'Social HD 3× (2382×3369)',
    shortLabel: '3× Social',
    pixelRatio: 3,
    quality: 0.98,
    dpi: 300,
    dimensions: '2382×3369',
    fileTag: '3x-Social-HD',
    usage: 'Facebook, Instagram & Status',
  },
  print: {
    key: 'print',
    label: 'Ultra 4× (3176×4492)',
    shortLabel: '4× Ultra',
    pixelRatio: 4,
    quality: 1,
    dpi: 300,
    dimensions: '3176×4492',
    fileTag: '4x-Ultra',
    usage: 'Sharpest zoom & print',
  },
};

const PRESET_ORDER: JpgQualityKey[] = ['hd', 'social', 'print'];

const PAGE_LABELS = [
  '1. Cover',
  '2. Principal & Vision',
  '3. Montessori Pillars',
  '4. Features & Routine',
  '5. Syllabus & Posters',
  '6. Campus Gallery',
  '7. Uniform & Fees',
  '8. Promises & Contact',
];

const FEATURE_ICONS = [
  Blocks,
  Compass,
  HeartHandshake,
  Users,
  BookOpen,
  Sparkles,
  ShieldCheck,
  Award,
];

const FEATURE_CARDS = [
  'bg-blue-50 border-blue-200 text-blue-950',
  'bg-emerald-50 border-emerald-200 text-emerald-950',
  'bg-amber-50 border-amber-200 text-amber-950',
  'bg-rose-50 border-rose-200 text-rose-950',
  'bg-teal-50 border-teal-200 text-teal-950',
  'bg-indigo-50 border-indigo-200 text-indigo-950',
  'bg-sky-50 border-sky-200 text-sky-950',
  'bg-orange-50 border-orange-200 text-orange-950',
];

async function waitForImagesLoaded(container: HTMLElement): Promise<void> {
  const imgs = Array.from(container.querySelectorAll('img'));
  await Promise.all(
    imgs.map(async (img) => {
      if (!img.complete) {
        await new Promise<void>((resolve) => {
          const done = () => resolve();
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
          window.setTimeout(done, 4000);
        });
      }
      if (typeof img.decode === 'function') {
        await img.decode().catch(() => {});
      }
    })
  );
}

function triggerDownload(dataUrl: string, filename: string) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

const ProspectusFooter: React.FC<{ pageNum: number }> = ({ pageNum }) => {
  const p = SCHOOL_OFFICIAL_PROFILE;
  return (
    <footer className="mt-auto pt-2.5 border-t border-slate-200 flex items-center justify-between gap-2 text-[11px] text-slate-600 shrink-0">
      <span className="font-bold text-blue-950">
        {p.schoolName} · {p.location}
      </span>
      <span className="tabular-nums font-bold text-teal-700">
        {p.phoneDisplay} / {p.phoneAlt} · Page {pageNum} of {TOTAL_PAGES}
      </span>
    </footer>
  );
};

export const SchoolProspectusModal: React.FC<SchoolProspectusModalProps> = ({
  isOpen,
  onClose,
  onOpenOnlineAdmission,
}) => {
  const p = SCHOOL_OFFICIAL_PROFILE;
  const [viewMode, setViewMode] = useState<'all' | 'single'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [copiedShare, setCopiedShare] = useState(false);
  const [previewScale, setPreviewScale] = useState(1);
  const [exportStatus, setExportStatus] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [qualityKey, setQualityKey] = useState<JpgQualityKey>('social');
  const activePreset = JPG_QUALITY_PRESETS[qualityKey];

  const pageRefs = useRef<Array<HTMLElement | null>>([]);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  // Measure viewport to scale the exact 794x1123 A4 preview smoothly on smaller screens
  useEffect(() => {
    if (!isOpen) return;
    const updateScale = () => {
      const containerWidth = scrollContainerRef.current?.clientWidth ?? window.innerWidth;
      const available = Math.max(280, containerWidth - 32);
      setPreviewScale(Math.min(1, available / A4_WIDTH));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [isOpen, viewMode]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.classList.add('prospectus-printing-mode');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !busy) onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.classList.remove('prospectus-printing-mode');
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose, busy]);

  // Capture a single exact A4 page element as an ultra-sharp, 300 DPI JPEG for social media & print
  const capturePageJpeg = useCallback(
    async (
      pageNum: number,
      targetPreset: JpgQualityPreset = activePreset
    ): Promise<{ dataUrl: string; usedPreset: JpgQualityPreset }> => {
      const node = pageRefs.current[pageNum - 1];
      if (!node) throw new Error(`Page ${pageNum} is not ready yet.`);
      await waitForImagesLoaded(node);
      if (typeof document !== 'undefined' && document.fonts?.ready) {
        await document.fonts.ready.catch(() => {});
      }
      // Allow two frames so fonts, gradients, and decoded images settle crisply
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );

      // Step down automatically if a mobile browser rejects a very large canvas
      const startIndex = PRESET_ORDER.indexOf(targetPreset.key);
      const fallbackKeys = PRESET_ORDER.slice(0, startIndex + 1).reverse();

      let lastError: unknown = null;
      for (const key of fallbackKeys) {
        const preset = JPG_QUALITY_PRESETS[key];
        try {
          const dataUrl = await toJpeg(node, {
            quality: preset.quality,
            jpegDpi: preset.dpi,
            pixelRatio: preset.pixelRatio,
            canvasWidth: A4_WIDTH * preset.pixelRatio,
            canvasHeight: A4_HEIGHT * preset.pixelRatio,
            skipAutoScale: true,
            waitForFonts: true,
            backgroundColor: '#ffffff',
            width: A4_WIDTH,
            height: A4_HEIGHT,
            cacheBust: false,
            style: {
              margin: '0',
              borderRadius: '0',
              border: 'none',
              boxShadow: 'none',
              transform: 'none',
            },
          });
          return { dataUrl, usedPreset: preset };
        } catch (err) {
          lastError = err;
        }
      }
      throw lastError ?? new Error(`Could not capture Page ${pageNum}.`);
    },
    [activePreset]
  );

  const handleDownloadSingleJpg = useCallback(
    async (pageNum: number) => {
      if (busy) return;
      setBusy(true);
      setExportError(null);
      setExportStatus(`Rendering Page ${pageNum} in ${activePreset.shortLabel} (${activePreset.dimensions} px)…`);
      try {
        const { dataUrl, usedPreset } = await capturePageJpeg(pageNum, activePreset);
        triggerDownload(dataUrl, `Educare-Prospectus-Page-${pageNum}-${usedPreset.fileTag}.jpg`);
        setExportStatus(
          `Saved Page ${pageNum} JPG (${usedPreset.dimensions} px · ${usedPreset.dpi} DPI).`
        );
        window.setTimeout(() => setExportStatus(null), 2800);
      } catch (err) {
        console.error('JPG export failed:', err);
        setExportError('Could not generate JPG in this browser. Try selecting "2× HD" or using Print.');
        setExportStatus(null);
      } finally {
        setBusy(false);
      }
    },
    [busy, activePreset, capturePageJpeg]
  );

  const handleDownloadAllJpgs = useCallback(async () => {
    if (busy) return;
    setBusy(true);
    setExportError(null);
    const prevMode = viewMode;
    try {
      // Ensure every page is mounted & visible in DOM before capture
      if (viewMode !== 'all') {
        setViewMode('all');
        await new Promise<void>((resolve) => window.setTimeout(resolve, 200));
      }
      let finalPreset = activePreset;
      for (let pageNum = 1; pageNum <= TOTAL_PAGES; pageNum++) {
        setExportStatus(
          `Saving ${activePreset.shortLabel} JPG ${pageNum} of ${TOTAL_PAGES} (${activePreset.dimensions} px)…`
        );
        const { dataUrl, usedPreset } = await capturePageJpeg(pageNum, activePreset);
        finalPreset = usedPreset;
        triggerDownload(dataUrl, `Educare-Prospectus-Page-${pageNum}-${usedPreset.fileTag}.jpg`);
        // Short gap so browsers do not throttle high-resolution sequential downloads
        await new Promise<void>((resolve) => window.setTimeout(resolve, 480));
      }
      setExportStatus(
        `All ${TOTAL_PAGES} high-quality JPGs downloaded (${finalPreset.dimensions} px · ${finalPreset.dpi} DPI)!`
      );
      window.setTimeout(() => setExportStatus(null), 3500);
    } catch (err) {
      console.error('Batch JPG export failed:', err);
      setExportError('Could not download all JPGs automatically. Try "2× HD" or each page’s "Save JPG" button.');
      setExportStatus(null);
    } finally {
      if (prevMode !== 'all') setViewMode(prevMode);
      setBusy(false);
    }
  }, [busy, viewMode, activePreset, capturePageJpeg]);

  const handleDownloadPdf = useCallback(async () => {
    if (busy) return;
    setBusy(true);
    setExportError(null);
    const prevMode = viewMode;
    // Use crisp 3x Social HD (or 2x HD if selected) inside PDF for sharp zoom & clean size
    const pdfPreset: JpgQualityPreset =
      activePreset.key === 'hd'
        ? { ...JPG_QUALITY_PRESETS.hd, quality: 0.94 }
        : { ...JPG_QUALITY_PRESETS.social, quality: 0.95 };
    try {
      if (viewMode !== 'all') {
        setViewMode('all');
        await new Promise<void>((resolve) => window.setTimeout(resolve, 200));
      }
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true,
      });

      for (let pageNum = 1; pageNum <= TOTAL_PAGES; pageNum++) {
        setExportStatus(`Building crisp PDF… Page ${pageNum} of ${TOTAL_PAGES}`);
        const { dataUrl } = await capturePageJpeg(pageNum, pdfPreset);
        if (pageNum > 1) pdf.addPage('a4', 'portrait');
        pdf.addImage(dataUrl, 'JPEG', 0, 0, 210, 297, `page_${pageNum}`, 'MEDIUM');
      }

      pdf.save('Educare-Kids-Grammar-School-Notak-Prospectus.pdf');
      setExportStatus('High-quality Prospectus PDF (8 A4 pages) downloaded!');
      window.setTimeout(() => setExportStatus(null), 3200);
    } catch (err) {
      console.error('PDF export failed:', err);
      setExportError('Could not build PDF automatically. Please try "2× HD" or use the Print button.');
      setExportStatus(null);
    } finally {
      if (prevMode !== 'all') setViewMode(prevMode);
      setBusy(false);
    }
  }, [busy, viewMode, activePreset, capturePageJpeg]);

  const handlePrint = () => {
    setViewMode('all');
    window.setTimeout(() => {
      window.print();
    }, 180);
  };

  if (!isOpen || typeof document === 'undefined') return null;

  const shareMessage = `${p.schoolName} — OFFICIAL PROSPECTUS (2026–2027)\n${p.uniqueTagline}\n\n• Classes: Playgroup, Montessori, Advanced Montessori, Pre-School, Nursery & Grade 1–5\n• Admission Fee: ${formatCurrency(p.fees.admissionFee)} | Monthly Tuition: ${formatCurrency(p.fees.tuitionFeeMonthly)} | Exam Fee: ${formatCurrency(p.fees.examinationFee)}\n• Timings: Regular ${p.timings.regularClasses} | Pre-Classes ${p.timings.preClasses} | Friday ${p.timings.friday}\n• Uniform: White Shirt, Black Pant, Green Striped Tie, Black Belt & Shoes\n• Address: ${p.location}\n• Call / WhatsApp: ${p.phoneDisplay} / ${p.phoneAlt}\n• View Online: ${typeof window !== 'undefined' ? `${window.location.origin}/?tab=school-system` : p.blogUrl}`;

  const handleCopy = async () => {
    const ok = await safeCopyToClipboard(shareMessage);
    if (ok) {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2400);
    }
  };

  const renderPageShell = (pageNum: number, children: React.ReactNode, innerClassName = 'p-7 gap-4') => {
    const visible = viewMode === 'all' || currentPage === pageNum;
    const scaledWidth = Math.round(A4_WIDTH * previewScale);
    const scaledHeight = Math.round(A4_HEIGHT * previewScale);

    return (
      <div
        key={pageNum}
        className={`prospectus-sheet-block ${visible ? 'flex' : 'hidden'} flex-col items-center gap-2`}
      >
        {/* Per-Page Quick Action Bar (hidden during print & never captured in JPG/PDF) */}
        <div
          className="no-print flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-slate-800/90 border border-slate-700 text-white"
          style={{ width: `${scaledWidth}px` }}
        >
          <span className="text-xs font-bold text-amber-300 truncate tabular-nums">
            {PAGE_LABELS[pageNum - 1]} · {activePreset.dimensions} px ({activePreset.dpi} DPI)
          </span>
          <button
            type="button"
            disabled={busy}
            onClick={() => handleDownloadSingleJpg(pageNum)}
            className="min-h-[30px] px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <FileImage className="w-3.5 h-3.5" />
            <span>Save Page {pageNum} ({activePreset.shortLabel})</span>
          </button>
        </div>

        {/* Exact A4 Scaled Frame */}
        <div
          className="prospectus-scale-frame relative overflow-hidden rounded-2xl shadow-2xl bg-white"
          style={{ width: `${scaledWidth}px`, height: `${scaledHeight}px` }}
        >
          <div
            className="prospectus-scale-inner origin-top-left"
            style={{
              width: `${A4_WIDTH}px`,
              height: `${A4_HEIGHT}px`,
              transform: `scale(${previewScale})`,
            }}
          >
            <article
              ref={(el) => {
                pageRefs.current[pageNum - 1] = el;
              }}
              data-prospectus-page={pageNum}
              style={{ width: `${A4_WIDTH}px`, height: `${A4_HEIGHT}px` }}
              className={`prospectus-page flex flex-col bg-white overflow-hidden box-border ${innerClassName}`}
            >
              {children}
            </article>
          </div>
        </div>
      </div>
    );
  };

  return createPortal(
    <div
      id="school-prospectus-print-root"
      role="dialog"
      aria-modal="true"
      aria-label="Educare Kids Grammar School Notak Official Prospectus"
      className="fixed inset-0 z-[100] bg-slate-900/95 flex flex-col overflow-hidden"
    >
      {/* Top Interactive Export Toolbar (hidden on print) */}
      <div className="no-print bg-blue-950 text-white border-b border-blue-800 px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={p.images.logo}
            alt="School logo"
            className="w-9 h-9 rounded-full object-cover bg-white ring-1 ring-amber-300 shrink-0"
          />
          <div className="min-w-0">
            <h2 className="text-sm font-extrabold font-serif truncate">
              Official Prospectus · 8 Exact A4 Pages
            </h2>
            <div className="text-xs text-amber-200 truncate">
              {p.schoolName} (PDF &amp; JPG Ready)
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* JPG Quality Selector for Social Media & Print */}
          <div
            className="inline-flex bg-blue-900 border border-blue-700 rounded-xl p-0.5"
            title="Select JPG export resolution"
          >
            {PRESET_ORDER.map((key) => {
              const preset = JPG_QUALITY_PRESETS[key];
              const isSelected = qualityKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  disabled={busy}
                  onClick={() => setQualityKey(key)}
                  title={`${preset.label} — ${preset.usage}`}
                  className={`min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-bold inline-flex items-center cursor-pointer whitespace-nowrap tabular-nums ${
                    isSelected
                      ? 'bg-emerald-500 text-white shadow-xs'
                      : 'text-sky-100 hover:text-white'
                  }`}
                >
                  {preset.shortLabel}
                </button>
              );
            })}
          </div>

          {/* View Toggle */}
          <div className="inline-flex bg-blue-900 border border-blue-700 rounded-xl p-0.5">
            <button
              type="button"
              disabled={busy}
              onClick={() => setViewMode('all')}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                viewMode === 'all' ? 'bg-white text-blue-950' : 'text-sky-100 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>All Pages</span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => setViewMode('single')}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                viewMode === 'single' ? 'bg-white text-blue-950' : 'text-sky-100 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>1 by 1</span>
            </button>
          </div>

          {/* Primary PDF Export */}
          <button
            type="button"
            disabled={busy}
            onClick={handleDownloadPdf}
            className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
            <span>Download PDF</span>
          </button>

          {/* All JPGs Export */}
          <button
            type="button"
            disabled={busy}
            onClick={handleDownloadAllJpgs}
            title={`Download all 8 pages at ${activePreset.dimensions} px (${activePreset.dpi} DPI) for ${activePreset.usage}`}
            className="min-h-[36px] px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <FileImage className="w-3.5 h-3.5" />
            <span>All 8 JPGs ({activePreset.shortLabel})</span>
          </button>

          {/* Direct Print */}
          <button
            type="button"
            disabled={busy}
            onClick={handlePrint}
            className="min-h-[36px] px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print</span>
          </button>

          {/* Share WhatsApp */}
          <a
            href={`https://wa.me/?text=${encodeURIComponent(shareMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[36px] px-3 py-1.5 rounded-xl bg-white/15 hover:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span className="hidden md:inline">WhatsApp</span>
          </a>

          <button
            type="button"
            disabled={busy}
            onClick={handleCopy}
            className="min-h-[36px] px-2.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            {copiedShare ? <Check className="w-3.5 h-3.5 text-amber-300" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={onClose}
            aria-label="Close prospectus"
            className="min-h-[36px] w-9 rounded-xl bg-white/15 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Live Export Progress / Error Notice */}
      {(exportStatus || exportError) && (
        <div
          className={`no-print px-4 py-2 text-xs font-bold text-center shrink-0 ${
            exportError
              ? 'bg-rose-600 text-white'
              : 'bg-emerald-700 text-amber-100'
          }`}
        >
          {exportError || exportStatus}
        </div>
      )}

      {/* Single-Page Switcher Strip */}
      {viewMode === 'single' && (
        <div className="no-print bg-sky-50 border-b border-sky-200 px-3 sm:px-6 py-2 flex items-center justify-between gap-2 shrink-0 overflow-x-auto scrollbar-none">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((n) => Math.max(1, n - 1))}
            className="min-h-[34px] px-3 py-1 rounded-lg bg-white border border-sky-200 text-blue-950 disabled:opacity-40 text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>
          <div className="flex items-center gap-1">
            {PAGE_LABELS.map((label, idx) => {
              const num = idx + 1;
              const active = currentPage === num;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setCurrentPage(num)}
                  className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-blue-700 text-white'
                      : 'text-blue-950 hover:bg-sky-100'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            disabled={currentPage === TOTAL_PAGES}
            onClick={() => setCurrentPage((n) => Math.min(TOTAL_PAGES, n + 1))}
            className="min-h-[34px] px-3 py-1 rounded-lg bg-white border border-sky-200 text-blue-950 disabled:opacity-40 text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Scrollable Exact-A4 Booklet Canvas */}
      <div
        ref={scrollContainerRef}
        className="prospectus-scroll-body flex-1 overflow-y-auto px-3 sm:px-6 py-6 space-y-8"
      >
        {/* ================= PAGE 1: GLOSSY COVER (794 x 1123) ================= */}
        {renderPageShell(
          1,
          <>
            <div className="bg-blue-900 bg-gradient-to-br from-blue-900 via-teal-800 to-emerald-800 text-white px-9 py-8 flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 border-b border-white/20 pb-3.5 text-xs">
                <span className="font-bold text-amber-300 tracking-wide">{p.groupName}</span>
                <span className="font-bold text-white tabular-nums">Official Prospectus · Session 2026–2027</span>
              </div>

              <div className="text-center space-y-3.5 py-2">
                <img
                  src={p.images.logo}
                  alt="Educare Kids Grammar School Notak Official Logo"
                  referrerPolicy="no-referrer"
                  className="w-36 h-36 rounded-full object-cover bg-white ring-4 ring-amber-300 shadow-xl mx-auto block"
                />
                <div className="text-xs font-bold text-amber-300 tracking-widest uppercase">
                  {p.mottoLine}
                </div>
                <h1 className="text-[40px] font-extrabold font-serif text-white leading-[1.12]">
                  {p.schoolName}
                </h1>
                <p className="text-sm text-sky-100 max-w-xl mx-auto leading-relaxed">
                  {p.uniqueTagline}
                </p>
                <div className="font-urdu text-2xl text-amber-200 font-bold" dir="rtl">
                  جہاں چھوٹے ذہن بڑے خواب دیکھتے ہیں!
                </div>
              </div>

              <div className="bg-white p-2 rounded-2xl shadow-xl overflow-hidden">
                <img
                  src={p.images.heroStrip}
                  alt="Educare Kids Grammar School Notak campus and programs"
                  referrerPolicy="no-referrer"
                  className="w-full h-[270px] object-contain rounded-xl block mx-auto"
                />
              </div>

              <div className="grid grid-cols-4 gap-3 text-center pt-1">
                <div className="bg-white/15 border border-white/25 rounded-xl p-3">
                  <div className="text-[11px] text-amber-200">Classes</div>
                  <div className="text-xs font-extrabold text-white mt-0.5">Playgroup – G5</div>
                </div>
                <div className="bg-white/15 border border-white/25 rounded-xl p-3">
                  <div className="text-[11px] text-amber-200">Monthly Fee</div>
                  <div className="text-xs font-extrabold text-white tabular-nums mt-0.5">
                    {formatCurrency(p.fees.tuitionFeeMonthly)}
                  </div>
                </div>
                <div className="bg-white/15 border border-white/25 rounded-xl p-3">
                  <div className="text-[11px] text-amber-200">Timings</div>
                  <div className="text-xs font-extrabold text-white tabular-nums mt-0.5">08:00 – 2:00 PM</div>
                </div>
                <div className="bg-white/15 border border-white/25 rounded-xl p-3">
                  <div className="text-[11px] text-amber-200">Admissions</div>
                  <div className="text-xs font-extrabold text-amber-300 mt-0.5">Open Now</div>
                </div>
              </div>
            </div>

            <div className="bg-amber-400 text-slate-950 px-8 py-4 flex items-center justify-between gap-2 text-xs font-extrabold shrink-0">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{p.location}</span>
              </span>
              <span className="tabular-nums inline-flex items-center gap-1.5">
                <Phone className="w-4 h-4 shrink-0" />
                <span>{p.phoneDisplay} / {p.phoneAlt}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-4 h-4 shrink-0" />
                <span>{p.email}</span>
              </span>
            </div>
          </>,
          'p-0 gap-0'
        )}

        {/* ================= PAGE 2: PRINCIPAL, VISION & MISSION ================= */}
        {renderPageShell(
          2,
          <>
            <div className="bg-blue-700 bg-gradient-to-r from-blue-700 to-emerald-600 text-white rounded-2xl px-6 py-4 flex items-center justify-between gap-2 shrink-0">
              <div>
                <div className="text-[11px] font-bold text-amber-200">Leadership &amp; Direction</div>
                <h2 className="text-2xl font-extrabold font-serif">
                  Principal&apos;s Message, Vision &amp; Mission
                </h2>
              </div>
              <span className="text-xs font-bold text-white whitespace-nowrap">{p.mottoLine}</span>
            </div>

            <div className="grid grid-cols-12 gap-4 items-center bg-emerald-50 border border-emerald-200 rounded-2xl p-4 shrink-0">
              <div className="col-span-6 bg-white p-1.5 rounded-xl border border-emerald-100">
                <img
                  src={p.images.principal}
                  alt="Principal Kiran Batool at Educare Kids Grammar School Notak"
                  referrerPolicy="no-referrer"
                  className="w-full h-[250px] object-contain rounded-lg block mx-auto"
                />
              </div>
              <div className="col-span-6 space-y-2.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                  Message from the Principal
                </div>
                <h3 className="text-xl font-extrabold font-serif text-blue-950">
                  Principal Kiran Batool
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Dear Parents &amp; Guardians, welcome to <strong>{p.schoolName}</strong>. Inspired by Quaid-e-Azam’s motto of <em>Faith, Unity, and Discipline</em> and Allama Iqbal’s message of self-belief, we give every child a joyful, safe, and inspiring first school experience.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  We combine authentic Montessori methods, child psychology, strong English &amp; Urdu foundations, and Islamic moral character so students grow into confident, honest, and capable young learners.
                </p>
                <div className="pt-2 border-t border-emerald-200 text-xs font-bold text-emerald-900">
                  “Together for a Better Tomorrow.”
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 shrink-0">
              <div className="bg-sky-50 border border-sky-200 rounded-2xl p-5 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-blue-700 text-white flex items-center justify-center">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold font-serif text-blue-950">Our Vision</h3>
                <p className="text-xs text-slate-700 leading-relaxed">{p.vision}</p>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold font-serif text-emerald-950">Our Mission</h3>
                <p className="text-xs text-slate-700 leading-relaxed">{p.mission}</p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-3 shrink-0">
              <h3 className="text-base font-extrabold font-serif text-amber-950">
                Our Six Core Values
              </h3>
              <div className="grid grid-cols-3 gap-2.5">
                {p.coreValues.map((val, idx) => (
                  <div
                    key={val}
                    className="bg-white border border-amber-200 rounded-xl px-3 py-2.5 flex items-center gap-2 text-xs font-bold text-slate-900"
                  >
                    <span className="text-teal-700 font-extrabold tabular-nums">0{idx + 1}</span>
                    <span>{val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 grid grid-cols-3 gap-3 text-center shrink-0">
              <div>
                <div className="text-base font-extrabold text-blue-950">Faith</div>
                <div className="text-[11px] text-slate-600">Islamic morals &amp; honesty</div>
              </div>
              <div>
                <div className="text-base font-extrabold text-teal-800">Unity</div>
                <div className="text-[11px] text-slate-600">Respect &amp; parent trust</div>
              </div>
              <div>
                <div className="text-base font-extrabold text-emerald-800">Discipline</div>
                <div className="text-[11px] text-slate-600">Routine &amp; responsibility</div>
              </div>
            </div>

            <ProspectusFooter pageNum={2} />
          </>
        )}

        {/* ================= PAGE 3: WELCOME & MONTESSORI PILLARS ================= */}
        {renderPageShell(
          3,
          <>
            <div className="bg-teal-700 bg-gradient-to-r from-teal-700 to-blue-700 text-white rounded-2xl px-6 py-4 flex items-center justify-between gap-2 shrink-0">
              <div>
                <div className="text-[11px] font-bold text-amber-200">Montessori Method in Action</div>
                <h2 className="text-2xl font-extrabold font-serif">
                  Welcome &amp; Four Core Montessori Pillars
                </h2>
              </div>
              <span className="text-xs font-bold text-white whitespace-nowrap">Hands-On Learning</span>
            </div>

            <div className="grid grid-cols-12 gap-4 items-center bg-sky-50 border border-sky-200 rounded-2xl p-3.5 shrink-0">
              <div className="col-span-5 bg-white p-1.5 rounded-xl border border-sky-100">
                <img
                  src={p.images.banner}
                  alt="Welcome to Educare Kids Grammar School Notak"
                  referrerPolicy="no-referrer"
                  className="w-full h-[245px] object-contain rounded-lg block mx-auto"
                />
              </div>
              <div className="col-span-7 space-y-2">
                <h3 className="text-lg font-extrabold font-serif text-blue-950 leading-snug">
                  {p.advertisement.headline}
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {p.advertisement.subheadline}
                </p>
                <ul className="space-y-1.5 text-[11px] text-slate-800">
                  {p.advertisement.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5 shrink-0">
              {[
                {
                  num: '01',
                  title: 'Practical Life & Independence',
                  desc: 'Pouring, sorting, dressing frames, and tidying build focus, coordination, manners, and self-reliance.',
                  img: practicalLifeImg,
                  cls: 'bg-blue-50 border-blue-200',
                },
                {
                  num: '02',
                  title: 'Sensorial & Early Math',
                  desc: 'Pink tower, brown stair, cylinder blocks, and geometric solids make numeracy visual and enjoyable.',
                  img: sensorialImg,
                  cls: 'bg-emerald-50 border-emerald-200',
                },
                {
                  num: '03',
                  title: 'Language, Phonics & Reading',
                  desc: 'Sandpaper letters, movable alphabets, and story circles nurture fluent English and Urdu speaking.',
                  img: readingPhonicsImg,
                  cls: 'bg-amber-50 border-amber-200',
                },
                {
                  num: '04',
                  title: 'Creative Arts & Discovery',
                  desc: 'Painting, clay modeling, seasonal crafts, and nature talks spark imagination and neat hand control.',
                  img: artCreativityImg,
                  cls: 'bg-rose-50 border-rose-200',
                },
              ].map((pillar) => (
                <div key={pillar.num} className={`${pillar.cls} border rounded-2xl overflow-hidden flex flex-col`}>
                  <div className="h-[195px] bg-white overflow-hidden">
                    <img
                      src={pillar.img}
                      alt={pillar.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover block"
                    />
                  </div>
                  <div className="p-3.5 space-y-1">
                    <div className="text-[11px] font-extrabold text-blue-700 tabular-nums">
                      Pillar {pillar.num}
                    </div>
                    <h4 className="text-sm font-extrabold text-slate-900">{pillar.title}</h4>
                    <p className="text-[11px] text-slate-700 leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <ProspectusFooter pageNum={3} />
          </>
        )}

        {/* ================= PAGE 4: FEATURES & DAILY ROUTINE ================= */}
        {renderPageShell(
          4,
          <>
            <div className="bg-blue-800 bg-gradient-to-r from-blue-800 to-teal-700 text-white rounded-2xl px-6 py-4 flex items-center justify-between gap-2 shrink-0">
              <div>
                <div className="text-[11px] font-bold text-amber-200">Complete Early-Years Campus</div>
                <h2 className="text-2xl font-extrabold font-serif">
                  School Features &amp; Daily Routine
                </h2>
              </div>
              <span className="text-xs font-bold text-white whitespace-nowrap">Best Institute in Notak</span>
            </div>

            <div className="grid grid-cols-4 gap-3 shrink-0">
              {p.montessoriFeatures.map((feat, idx) => {
                const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
                return (
                  <div
                    key={feat.title}
                    className={`${FEATURE_CARDS[idx % FEATURE_CARDS.length]} border rounded-2xl p-3.5 space-y-1.5`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-white text-blue-900 border border-slate-200 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-xs font-extrabold leading-snug">{feat.title}</h3>
                    <p className="text-[11px] text-slate-700 leading-snug">{feat.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2.5 shrink-0">
              <h3 className="text-base font-extrabold font-serif text-amber-950">
                What Makes Educare Stand Out in Ali Town, Notak
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {p.uniqueReasons.map((r) => (
                  <div key={r.number} className="bg-white border border-amber-200 rounded-xl p-3 space-y-1">
                    <div className="text-xs font-extrabold text-blue-700 tabular-nums">
                      {r.number}. {r.title}
                    </div>
                    <p className="text-[11px] text-slate-700 leading-snug">{r.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 space-y-2.5 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold font-serif text-blue-950 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-700" />
                  <span>A Happy Daily Routine at Educare (Mon–Sat)</span>
                </h3>
                <span className="text-[11px] font-bold text-teal-700 tabular-nums whitespace-nowrap">
                  Pre &amp; Fri: {p.timings.friday} · Reg: {p.timings.regularClasses}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {p.dailySchedule.map((slot) => (
                  <div key={slot.time} className="bg-white border border-sky-200 rounded-xl p-3 space-y-0.5">
                    <div className="text-xs font-extrabold text-emerald-700 tabular-nums">{slot.time}</div>
                    <div className="text-xs font-bold text-blue-950 leading-snug">{slot.title}</div>
                    <div className="text-[11px] text-slate-600 leading-snug">{slot.detail}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-emerald-700 text-white rounded-2xl px-5 py-3.5 flex items-center justify-between text-xs font-bold shrink-0">
              <span>{p.groupName} · Playgroup to Grade 5</span>
              <span className="text-amber-300">{p.uniqueTagline}</span>
            </div>

            <ProspectusFooter pageNum={4} />
          </>
        )}

        {/* ================= PAGE 5: PROGRAMS, SYLLABUS & POSTERS ================= */}
        {renderPageShell(
          5,
          <>
            <div className="bg-emerald-700 bg-gradient-to-r from-emerald-700 to-teal-700 text-white rounded-2xl px-6 py-4 flex items-center justify-between gap-2 shrink-0">
              <div>
                <div className="text-[11px] font-bold text-amber-200">Academics &amp; Curriculum</div>
                <h2 className="text-2xl font-extrabold font-serif">
                  Programs, Pre-Classes Syllabus &amp; Posters
                </h2>
              </div>
              <span className="text-xs font-bold text-white whitespace-nowrap">Playgroup – Grade 5</span>
            </div>

            <div className="grid grid-cols-5 gap-2.5 shrink-0">
              {p.programs.map((prog, idx) => (
                <div key={prog.name} className={`${FEATURE_CARDS[idx % FEATURE_CARDS.length]} border rounded-xl p-2.5 space-y-1`}>
                  <div className="text-[11px] font-extrabold leading-tight">{prog.name}</div>
                  <div className="text-[10.5px] text-slate-700 leading-snug">{prog.description}</div>
                </div>
              ))}
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2.5 shrink-0">
              <h3 className="text-sm font-extrabold font-serif text-blue-950">
                Pre-Classes Syllabus Overview (Playgroup, Montessori, Adv. Montessori &amp; Nursery)
              </h3>
              <div className="grid grid-cols-2 gap-2.5 text-[11px]">
                {[
                  { sub: 'English Phonics & Reading', detail: 'A–Z & a–z sounds, pre-writing strokes, CVC words, sight words, short stories & spoken Q&A.' },
                  { sub: 'Urdu (حروفِ تہجی و ادب)', detail: 'Complete ا تا ے recognition, half shapes, 2/3-letter words, rhymes & polite expressions.' },
                  { sub: 'Mathematics & Shapes', detail: 'Counting 1–100, spindle box, number names, 2D/3D shapes, comparisons & early sums.' },
                  { sub: 'Islamiat & Nazra Quran', detail: 'Ta’awuz, Tasmiyah, 1st–3rd Kalma, Surah Fatiha/Ikhlas/Falaq/Naas, Duas & manners.' },
                  { sub: 'General Knowledge & Nature', detail: 'Myself, body parts, fruits, animals, seasons, traffic safety & Pakistan symbols.' },
                  { sub: 'Montessori Lab & Art/Craft', detail: 'Pink tower, pouring, dressing frames, clay modeling, origami & stage confidence.' },
                ].map((s) => (
                  <div key={s.sub} className="bg-white border border-slate-200 rounded-xl p-2.5 space-y-0.5">
                    <div className="font-bold text-blue-950">{s.sub}</div>
                    <div className="text-slate-700 leading-snug">{s.detail}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 shrink-0">
              {p.phonicsPosters.map((card) => (
                <div key={card.letter} className="bg-white border border-sky-200 rounded-xl overflow-hidden text-center">
                  <div className="bg-slate-50 p-1.5">
                    <img
                      src={card.src}
                      alt={card.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-[185px] object-contain rounded-lg block mx-auto"
                    />
                  </div>
                  <div className="py-1.5 text-xs font-extrabold text-blue-950">{card.letter}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 shrink-0">
              {p.learningPosters.map((poster) => (
                <div key={poster.title} className="bg-sky-50 border border-sky-200 rounded-xl p-2 flex flex-col items-center">
                  <img
                    src={poster.src}
                    alt={poster.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-[215px] object-contain rounded-lg block"
                  />
                  <div className="pt-1.5 text-[11px] font-bold text-blue-950 text-center">{poster.title}</div>
                </div>
              ))}
            </div>

            <ProspectusFooter pageNum={5} />
          </>
        )}

        {/* ================= PAGE 6: CAMPUS GALLERY & EVENTS ================= */}
        {renderPageShell(
          6,
          <>
            <div className="bg-rose-600 bg-gradient-to-r from-rose-600 to-amber-500 text-white rounded-2xl px-6 py-4 flex items-center justify-between gap-2 shrink-0">
              <div>
                <div className="text-[11px] font-bold text-amber-100">School Life &amp; Celebrations</div>
                <h2 className="text-2xl font-extrabold font-serif">
                  Classrooms, Learning Corners &amp; Annual Events
                </h2>
              </div>
              <Palette className="w-6 h-6 text-amber-100 shrink-0" />
            </div>

            <div className="bg-sky-50 border border-sky-200 rounded-2xl overflow-hidden shrink-0">
              <img
                src={p.images.activities}
                alt="Play Learn and Grow Together mural"
                referrerPolicy="no-referrer"
                className="w-full h-[240px] object-contain bg-white block mx-auto"
              />
              <div className="px-4 py-2 text-center text-xs font-bold text-blue-950">
                Play, Learn and Grow… Together! — Joyful &amp; Encouraging Classrooms
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 shrink-0">
              {p.galleryActivities.map((item) => (
                <div key={item.title} className="bg-white border border-sky-200 rounded-2xl overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-[155px] object-cover block"
                  />
                  <div className="p-2 text-xs font-bold text-blue-950">{item.title}</div>
                </div>
              ))}
              <div className="bg-white border border-sky-200 rounded-2xl overflow-hidden">
                <img
                  src={p.images.playgroup}
                  alt="Early Years Playgroup learner"
                  referrerPolicy="no-referrer"
                  className="w-full h-[155px] object-cover object-top block"
                />
                <div className="p-2 text-xs font-bold text-blue-950">Early Years &amp; Playgroup</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="bg-teal-50 border border-teal-200 rounded-2xl overflow-hidden flex flex-col">
                <img
                  src={sportsFunDayImg}
                  alt="Annual Sports and Fun Day"
                  referrerPolicy="no-referrer"
                  className="w-full h-[150px] object-cover block"
                />
                <div className="p-2.5 space-y-0.5">
                  <div className="text-xs font-extrabold text-teal-900 flex items-center gap-1.5">
                    <CalendarDays className="w-3.5 h-3.5" />
                    <span>Annual Sports &amp; Fun Day</span>
                  </div>
                  <p className="text-[11px] text-slate-700 leading-snug">
                    Outdoor relay games, fitness, teamwork, and participation medals.
                  </p>
                </div>
              </div>

              <div className="bg-rose-50 border border-rose-200 rounded-2xl overflow-hidden flex flex-col">
                <img
                  src={artExhibitionImg}
                  alt="Art Craft and Science Exhibition"
                  referrerPolicy="no-referrer"
                  className="w-full h-[150px] object-cover block"
                />
                <div className="p-2.5 space-y-0.5">
                  <div className="text-xs font-extrabold text-rose-900 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Art, Craft &amp; Science Exhibition</span>
                  </div>
                  <p className="text-[11px] text-slate-700 leading-snug">
                    Students proudly present handmade models and drawings to parents.
                  </p>
                </div>
              </div>
            </div>

            <ProspectusFooter pageNum={6} />
          </>
        )}

        {/* ================= PAGE 7: UNIFORM, FEES & ADMISSION STEPS ================= */}
        {renderPageShell(
          7,
          <>
            <div className="bg-blue-800 bg-gradient-to-r from-blue-800 to-teal-700 text-white rounded-2xl px-6 py-4 flex items-center justify-between gap-2 shrink-0">
              <div>
                <div className="text-[11px] font-bold text-amber-200">Admission Information</div>
                <h2 className="text-2xl font-extrabold font-serif">
                  Official Uniform, Fee Structure &amp; Enrollment
                </h2>
              </div>
              <Shirt className="w-6 h-6 text-amber-300 shrink-0" />
            </div>

            <div className="grid grid-cols-12 gap-5 items-center bg-slate-50 border border-sky-200 rounded-2xl p-4 shrink-0">
              <div className="col-span-5 flex justify-center">
                <img
                  src={p.images.uniform}
                  alt="Official School Uniform: Black pant, white shirt, green striped tie"
                  referrerPolicy="no-referrer"
                  className="w-full max-w-[230px] h-[340px] object-contain rounded-xl shadow-xs bg-white block"
                />
              </div>
              <div className="col-span-7 space-y-3">
                <h3 className="text-xl font-extrabold font-serif text-blue-950">
                  Official School Uniform
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Our neat and smart uniform builds pride, cleanliness, discipline, and equality across every class.
                </p>
                <ul className="space-y-2 text-xs text-slate-800">
                  {[
                    ['White Dress Shirt', 'Clean full-sleeve collared white shirt'],
                    ['Black Pant', 'Smart tailored black formal trousers'],
                    ['Green Striped Tie', 'Signature emerald green striped school tie'],
                    ['Black Belt & Shoes', 'Neat black buckle belt and polished black shoes'],
                  ].map(([label, desc]) => (
                    <li key={label} className="flex items-start gap-2 bg-white border border-emerald-200 rounded-xl p-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong className="text-blue-950">{label}:</strong> {desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 shrink-0">
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-2.5">
                <h3 className="text-sm font-extrabold text-emerald-950 flex items-center gap-2">
                  <Wallet className="w-4 h-4 text-emerald-700" />
                  <span>Transparent Fee Structure</span>
                </h3>
                <dl className="space-y-2 text-xs divide-y divide-emerald-200/70">
                  <div className="flex justify-between pt-1">
                    <dt className="text-slate-700">Admission Fee (One-Time)</dt>
                    <dd className="font-extrabold text-slate-900 tabular-nums">{formatCurrency(p.fees.admissionFee)}</dd>
                  </div>
                  <div className="flex justify-between pt-2">
                    <dt className="text-slate-700">Monthly Tuition Fee</dt>
                    <dd className="font-extrabold text-emerald-800 tabular-nums">{formatCurrency(p.fees.tuitionFeeMonthly)} / mo</dd>
                  </div>
                  <div className="flex justify-between pt-2">
                    <dt className="text-slate-700">Examination Fee (Term)</dt>
                    <dd className="font-extrabold text-slate-900 tabular-nums">{formatCurrency(p.fees.examinationFee)}</dd>
                  </div>
                </dl>
              </div>

              <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 space-y-2.5">
                <h3 className="text-sm font-extrabold text-blue-950 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-700" />
                  <span>Timings &amp; Assessment</span>
                </h3>
                <dl className="space-y-2 text-xs divide-y divide-sky-200/70">
                  <div className="flex justify-between pt-1">
                    <dt className="text-slate-700">Regular Classes</dt>
                    <dd className="font-bold text-blue-950 tabular-nums">{p.timings.regularClasses}</dd>
                  </div>
                  <div className="flex justify-between pt-2">
                    <dt className="text-slate-700">Pre-Classes</dt>
                    <dd className="font-bold text-blue-950 tabular-nums">{p.timings.preClasses}</dd>
                  </div>
                  <div className="flex justify-between pt-2">
                    <dt className="text-slate-700">Friday</dt>
                    <dd className="font-bold text-teal-800 tabular-nums">{p.timings.friday}</dd>
                  </div>
                </dl>
                <p className="text-[11px] text-slate-700 leading-snug pt-1">{p.examinationSystem}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 shrink-0">
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2">
                <h3 className="text-sm font-extrabold text-amber-950">3 Easy Steps to Enroll</h3>
                <ol className="space-y-1.5 text-xs text-slate-800 list-decimal list-inside">
                  <li><strong>Apply:</strong> Fill Online Admission Form or visit Ali Town, Notak.</li>
                  <li><strong>Meet:</strong> Friendly interaction with child &amp; document check.</li>
                  <li><strong>Join:</strong> Receive fee challan, admission no. &amp; start class!</li>
                </ol>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
                <h3 className="text-sm font-extrabold text-blue-950">Required Documents</h3>
                <ul className="space-y-1.5 text-xs text-slate-700 list-disc list-inside">
                  <li>Birth Certificate / NADRA B-Form copy</li>
                  <li>Father / Guardian CNIC copy</li>
                  <li>4 recent passport-size photographs of child</li>
                  <li>Previous school certificate (transfers only)</li>
                </ul>
              </div>
            </div>

            <ProspectusFooter pageNum={7} />
          </>
        )}

        {/* ================= PAGE 8: PROMISES, STATEMENTS & BACK COVER ================= */}
        {renderPageShell(
          8,
          <>
            <div className="p-7 pb-5 space-y-5 flex-1 flex flex-col">
              <div className="bg-teal-700 bg-gradient-to-r from-teal-700 to-emerald-700 text-white rounded-2xl px-6 py-4 flex items-center justify-between gap-2 shrink-0">
                <div>
                  <div className="text-[11px] font-bold text-amber-200">Trust &amp; Partnership</div>
                  <h2 className="text-2xl font-extrabold font-serif">
                    Parent Promises, Statements &amp; Contact
                  </h2>
                </div>
                <Star className="w-6 h-6 text-amber-300 shrink-0" />
              </div>

              <div className="grid grid-cols-2 gap-3.5 shrink-0">
                {p.parentStatements.map((st) => (
                  <div key={st.headline} className="bg-sky-50 border border-sky-200 rounded-2xl p-4 space-y-1.5">
                    <Quote className="w-4 h-4 text-teal-600" />
                    <h3 className="text-sm font-extrabold font-serif text-blue-950 leading-snug">
                      {st.headline}
                    </h3>
                    <p className="text-[11px] text-slate-700 leading-relaxed">{st.statement}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3.5 shrink-0">
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-2">
                  <h3 className="text-sm font-extrabold text-emerald-950 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    <span>Our Promise to Every Parent</span>
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-800 list-disc list-inside">
                    <li>Safe, respectful, bullying-free environment</li>
                    <li>Positive encouragement — zero harshness</li>
                    <li>Clean water, hygienic rooms &amp; safe dispersal</li>
                    <li>Honest progress updates &amp; regular PTMs</li>
                  </ul>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2">
                  <h3 className="text-sm font-extrabold text-amber-950 flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-amber-700" />
                    <span>Student Habits We Nurture</span>
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-800 list-disc list-inside">
                    <li>Punctuality &amp; neat official school uniform</li>
                    <li>Respect for parents, teachers &amp; elders</li>
                    <li>Caring for books, materials &amp; cleanliness</li>
                    <li>Honesty, sharing &amp; daily study confidence</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-blue-900 bg-gradient-to-br from-blue-900 via-teal-800 to-emerald-800 text-white px-8 py-8 text-center space-y-4 shrink-0">
              <img
                src={p.images.logo}
                alt="Educare Kids Grammar School Notak Logo"
                referrerPolicy="no-referrer"
                className="w-24 h-24 rounded-full object-cover bg-white ring-4 ring-amber-300 mx-auto block"
              />
              <div className="space-y-1">
                <div className="text-xs font-bold text-amber-300 tracking-widest uppercase">
                  Admissions Open · {p.groupName}
                </div>
                <h3 className="text-3xl font-extrabold font-serif text-white">
                  {p.schoolName}
                </h3>
                <p className="text-xs text-sky-100 max-w-xl mx-auto leading-relaxed">
                  {p.admissionsCta}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-extrabold text-amber-200">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  <span>{p.location}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Phone className="w-4 h-4" />
                  <span>{p.phoneDisplay} / {p.phoneAlt}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-4 h-4" />
                  <span>{p.email}</span>
                </span>
              </div>

              <div className="no-print flex flex-wrap items-center justify-center gap-2.5 pt-1">
                {onOpenOnlineAdmission && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenOnlineAdmission();
                    }}
                    className="min-h-[40px] px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <FilePlus2 className="w-4 h-4" />
                    <span>Open Online Admission Form</span>
                  </button>
                )}
                <a
                  href={p.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="text-[11px] text-sky-200 pt-2 border-t border-white/15">
                {p.groupTagline} · Page 8 of {TOTAL_PAGES}
              </div>
            </div>
          </>,
          'p-0 gap-0'
        )}
      </div>
    </div>,
    document.body
  );
};
