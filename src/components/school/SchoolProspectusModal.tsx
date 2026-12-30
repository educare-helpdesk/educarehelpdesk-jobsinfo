import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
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
  Eye,
  FilePlus2,
  HeartHandshake,
  LayoutGrid,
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

const TOTAL_PAGES = 8;

const PAGE_LABELS = [
  '1. Cover',
  '2. Principal & Vision',
  '3. Montessori Pillars',
  '4. Features & Routine',
  '5. Syllabus & Posters',
  '6. Campus Gallery',
  '7. Uniform, Fees & Steps',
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

const ProspectusFooter: React.FC<{ pageNum: number }> = ({ pageNum }) => {
  const p = SCHOOL_OFFICIAL_PROFILE;
  return (
    <footer className="mt-auto pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
      <span className="font-semibold text-blue-950">
        {p.schoolName} · {p.location}
      </span>
      <span className="tabular-nums font-bold text-teal-700">
        {p.phoneDisplay} · Page {pageNum} of {TOTAL_PAGES}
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

  useEffect(() => {
    if (!isOpen) return;
    document.body.classList.add('prospectus-printing-mode');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.classList.remove('prospectus-printing-mode');
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const shareMessage = `${p.schoolName} — OFFICIAL PROSPECTUS (2026–2027)\n${p.uniqueTagline}\n\n• Classes: Playgroup, Montessori, Advanced Montessori, Pre-School, Nursery & Grade 1–5\n• Admission Fee: ${formatCurrency(p.fees.admissionFee)} | Monthly Tuition: ${formatCurrency(p.fees.tuitionFeeMonthly)} | Exam Fee: ${formatCurrency(p.fees.examinationFee)}\n• Timings: Regular ${p.timings.regularClasses} | Pre-Classes ${p.timings.preClasses}\n• Uniform: White Shirt, Black Pant, Green Striped Tie, Black Belt & Shoes\n• Address: ${p.location}\n• Call / WhatsApp: ${p.phoneDisplay} / ${p.phoneAlt}\n• View Online: ${typeof window !== 'undefined' ? `${window.location.origin}/?tab=school-system` : p.blogUrl}`;

  const handleCopy = async () => {
    const ok = await safeCopyToClipboard(shareMessage);
    if (ok) {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2400);
    }
  };

  const handlePrint = () => {
    setViewMode('all');
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  const shouldShowPage = (num: number) => viewMode === 'all' || currentPage === num;

  const pageClass = (num: number, extra = '') =>
    `prospectus-page ${shouldShowPage(num) ? 'flex' : 'hidden'} flex-col bg-white border border-sky-200 rounded-3xl overflow-hidden shadow-lg w-full max-w-[920px] mx-auto ${extra}`;

  return createPortal(
    <div
      id="school-prospectus-print-root"
      role="dialog"
      aria-modal="true"
      aria-label="Educare Kids Grammar School Notak Official Prospectus"
      className="fixed inset-0 z-[100] bg-slate-900/90 flex flex-col overflow-hidden"
    >
      {/* Interactive Top Control Bar (hidden on print) */}
      <div className="no-print bg-blue-950 text-white border-b border-blue-800 px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={p.images.logo}
            alt="School logo"
            className="w-9 h-9 rounded-full object-cover bg-white ring-1 ring-amber-300 shrink-0"
          />
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-extrabold font-serif truncate">
              Official School Prospectus · 2026–2027
            </h2>
            <div className="text-xs text-amber-200 truncate">
              {p.schoolName} ({TOTAL_PAGES} Pages)
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <div className="inline-flex bg-blue-900/80 border border-blue-700 rounded-xl p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                viewMode === 'all' ? 'bg-amber-400 text-slate-950' : 'text-sky-100 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>All Pages</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('single')}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                viewMode === 'single' ? 'bg-amber-400 text-slate-950' : 'text-sky-100 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Page View</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save PDF</span>
          </button>

          <a
            href={`https://wa.me/?text=${encodeURIComponent(shareMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[36px] px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[36px] px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            {copiedShare ? <Check className="w-3.5 h-3.5 text-amber-300" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">{copiedShare ? 'Copied' : 'Copy Info'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close prospectus"
            className="min-h-[36px] w-9 rounded-xl bg-white/15 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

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

      {/* Scrollable Booklet Canvas */}
      <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-5 sm:py-8 space-y-8">
        {/* ================= PAGE 1: GLOSSY COVER ================= */}
        <article className={pageClass(1, 'min-h-[820px]')}>
          <div className="bg-blue-900 bg-gradient-to-br from-blue-900 via-teal-800 to-emerald-800 text-white p-6 sm:p-10 flex-1 flex flex-col justify-between gap-6">
            {/* Top Ribbon */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/20 pb-4 text-xs">
              <span className="font-bold text-amber-300 tracking-wide">
                {p.groupName}
              </span>
              <span className="font-bold text-white tabular-nums">
                Official Prospectus · Session 2026–2027
              </span>
            </div>

            {/* Center Cover Lockup */}
            <div className="text-center space-y-4 py-2">
              <img
                src={p.images.logo}
                alt="Educare Kids Grammar School Notak Official Logo"
                referrerPolicy="no-referrer"
                className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover bg-white ring-4 ring-amber-300 shadow-xl mx-auto block"
              />
              <div className="text-xs sm:text-sm font-bold text-amber-300 tracking-widest uppercase">
                {p.mottoLine}
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-white leading-tight [text-wrap:balance]">
                {p.schoolName}
              </h1>
              <p className="text-sm sm:text-base text-sky-100 max-w-xl mx-auto leading-relaxed">
                {p.uniqueTagline}
              </p>
              <div className="font-urdu text-lg sm:text-2xl text-amber-200 font-bold" dir="rtl">
                جہاں چھوٹے ذہن بڑے خواب دیکھتے ہیں!
              </div>
            </div>

            {/* Campus Strip Picture */}
            <div className="bg-white p-2 rounded-2xl shadow-xl overflow-hidden">
              <img
                src={p.images.heroStrip}
                alt="Educare Kids Grammar School Notak campus, classrooms, and programs"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain rounded-xl block"
              />
            </div>

            {/* Cover Highlight Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center pt-2">
              <div className="bg-white/15 border border-white/25 rounded-2xl p-3">
                <div className="text-xs text-amber-200">Classes</div>
                <div className="text-sm font-extrabold text-white">Playgroup – Grade 5</div>
              </div>
              <div className="bg-white/15 border border-white/25 rounded-2xl p-3">
                <div className="text-xs text-amber-200">Monthly Fee</div>
                <div className="text-sm font-extrabold text-white tabular-nums">{formatCurrency(p.fees.tuitionFeeMonthly)}</div>
              </div>
              <div className="bg-white/15 border border-white/25 rounded-2xl p-3">
                <div className="text-xs text-amber-200">Timings</div>
                <div className="text-sm font-extrabold text-white tabular-nums">7:30 AM – 2:00 PM</div>
              </div>
              <div className="bg-white/15 border border-white/25 rounded-2xl p-3">
                <div className="text-xs text-amber-200">Admissions</div>
                <div className="text-sm font-extrabold text-amber-300">Open Now</div>
              </div>
            </div>
          </div>

          <div className="bg-amber-400 text-slate-950 px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-extrabold">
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
        </article>

        {/* ================= PAGE 2: PRINCIPAL, VISION & MISSION ================= */}
        <article className={pageClass(2, 'p-6 sm:p-9 space-y-6')}>
          <div className="bg-blue-700 bg-gradient-to-r from-blue-700 to-emerald-600 text-white rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-amber-200">Leadership &amp; Direction</div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-serif">
                Principal&apos;s Message, Vision &amp; Mission
              </h2>
            </div>
            <span className="text-xs font-bold text-white">{p.mottoLine}</span>
          </div>

          {/* Principal Message */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center bg-emerald-50/60 border border-emerald-200 rounded-2xl p-4 sm:p-5">
            <div className="md:col-span-6">
              <img
                src={p.images.principal}
                alt="Principal Kiran Batool at Educare Kids Grammar School Notak"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain rounded-xl shadow-xs block bg-white"
              />
            </div>
            <div className="md:col-span-6 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Message from the Principal
              </div>
              <h3 className="text-xl font-extrabold font-serif text-blue-950">
                Principal Kiran Batool
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Dear Parents &amp; Guardians, welcome to <strong>{p.schoolName}</strong>. Inspired by Quaid-e-Azam’s motto of <em>Faith, Unity, and Discipline</em> and Allama Iqbal’s message of self-belief, our mission is to give every child a joyful, safe, and inspiring first school experience.
              </p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                We combine authentic Montessori methods, child psychology, strong English and Urdu foundations, and Islamic moral character so students grow into confident, honest, and capable young learners.
              </p>
              <div className="pt-2 border-t border-emerald-200 text-xs font-bold text-emerald-900">
                “Together for a Better Tomorrow.”
              </div>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-sky-50 border border-sky-200 rounded-2xl p-5 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-blue-700 text-white flex items-center justify-center">
                <Eye className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold font-serif text-blue-950">Our Vision</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{p.vision}</p>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold font-serif text-emerald-950">Our Mission</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{p.mission}</p>
            </div>
          </div>

          {/* Core Values */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-3">
            <h3 className="text-base font-extrabold font-serif text-amber-950">
              Our Six Core Values
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {p.coreValues.map((val, idx) => (
                <div
                  key={val}
                  className="bg-white border border-amber-200 rounded-xl px-3.5 py-2.5 flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900"
                >
                  <span className="text-teal-700 font-extrabold tabular-nums">0{idx + 1}</span>
                  <span>{val}</span>
                </div>
              ))}
            </div>
          </div>

          <ProspectusFooter pageNum={2} />
        </article>

        {/* ================= PAGE 3: WELCOME & MONTESSORI PILLARS ================= */}
        <article className={pageClass(3, 'p-6 sm:p-9 space-y-6')}>
          <div className="bg-teal-700 bg-gradient-to-r from-teal-700 to-blue-700 text-white rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-amber-200">Montessori Method in Action</div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-serif">
                Welcome &amp; Four Core Montessori Pillars
              </h2>
            </div>
            <span className="text-xs font-bold text-white">Hands-On Early Learning</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center bg-sky-50/70 border border-sky-200 rounded-2xl p-4">
            <div className="md:col-span-5 bg-white p-1.5 rounded-xl border border-sky-100">
              <img
                src={p.images.banner}
                alt="Welcome to Educare Kids Grammar School Notak"
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[280px] object-contain rounded-lg block mx-auto"
              />
            </div>
            <div className="md:col-span-7 space-y-2.5">
              <h3 className="text-lg sm:text-xl font-extrabold font-serif text-blue-950">
                {p.advertisement.headline}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {p.advertisement.subheadline}
              </p>
              <ul className="space-y-1.5 text-xs text-slate-800">
                {p.advertisement.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                <div className="h-44 bg-white overflow-hidden">
                  <img
                    src={pillar.img}
                    alt={pillar.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <div className="text-xs font-extrabold text-blue-700 tabular-nums">
                    Pillar {pillar.num}
                  </div>
                  <h4 className="text-sm font-extrabold text-slate-900">{pillar.title}</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <ProspectusFooter pageNum={3} />
        </article>

        {/* ================= PAGE 4: FEATURES & DAILY ROUTINE ================= */}
        <article className={pageClass(4, 'p-6 sm:p-9 space-y-6')}>
          <div className="bg-indigo-700 bg-gradient-to-r from-blue-800 to-teal-700 text-white rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-amber-200">Complete Early-Years Campus</div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-serif">
                School Features &amp; Daily Routine
              </h2>
            </div>
            <span className="text-xs font-bold text-white">Best Institute in Notak</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {p.montessoriFeatures.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              return (
                <div key={feat.title} className={`${FEATURE_CARDS[idx % FEATURE_CARDS.length]} border rounded-2xl p-4 space-y-2`}>
                  <div className="w-8 h-8 rounded-lg bg-white/90 text-blue-900 border border-slate-200 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs sm:text-sm font-extrabold leading-snug">{feat.title}</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">{feat.description}</p>
                </div>
              );
            })}
          </div>

          {/* What Makes Us Unique */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-3">
            <h3 className="text-base font-extrabold font-serif text-amber-950">
              What Makes Educare Stand Out in Ali Town, Notak
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {p.uniqueReasons.map((r) => (
                <div key={r.number} className="bg-white border border-amber-200 rounded-xl p-3.5 space-y-1">
                  <div className="text-xs font-extrabold text-blue-700 tabular-nums">{r.number}. {r.title}</div>
                  <p className="text-xs text-slate-700 leading-relaxed">{r.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Daily Schedule */}
          <div className="bg-sky-50/70 border border-sky-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-extrabold font-serif text-blue-950 flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-700" />
                <span>A Happy Daily Routine at Educare (Mon–Sat)</span>
              </h3>
              <span className="text-xs font-bold text-teal-700 tabular-nums">{p.timings.preClasses}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {p.dailySchedule.map((slot) => (
                <div key={slot.time} className="bg-white border border-sky-200 rounded-xl p-3 space-y-0.5">
                  <div className="text-xs font-extrabold text-emerald-700 tabular-nums">{slot.time}</div>
                  <div className="text-xs font-bold text-blue-950">{slot.title}</div>
                  <div className="text-xs text-slate-600 leading-snug">{slot.detail}</div>
                </div>
              ))}
            </div>
          </div>

          <ProspectusFooter pageNum={4} />
        </article>

        {/* ================= PAGE 5: PROGRAMS, SYLLABUS & POSTERS ================= */}
        <article className={pageClass(5, 'p-6 sm:p-9 space-y-6')}>
          <div className="bg-emerald-700 bg-gradient-to-r from-emerald-700 to-teal-700 text-white rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-amber-200">Academics &amp; Curriculum</div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-serif">
                Programs, Pre-Classes Syllabus &amp; Learning Posters
              </h2>
            </div>
            <span className="text-xs font-bold text-white">Playgroup – Grade 5</span>
          </div>

          {/* 5 Programs */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {p.programs.map((prog, idx) => (
              <div key={prog.name} className={`${FEATURE_CARDS[idx % FEATURE_CARDS.length]} border rounded-xl p-3 space-y-1`}>
                <div className="text-xs font-extrabold">{prog.name}</div>
                <div className="text-xs text-slate-700 leading-snug">{prog.description}</div>
              </div>
            ))}
          </div>

          {/* Pre-Classes Syllabus Snapshot */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
            <h3 className="text-base font-extrabold font-serif text-blue-950">
              Pre-Classes Syllabus Overview (Playgroup, Montessori, Adv. Montessori &amp; Nursery)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {[
                { sub: 'English Phonics & Reading', detail: 'A–Z & a–z sounds, pre-writing strokes, CVC words, sight words, short stories & spoken Q&A.' },
                { sub: 'Urdu (حروفِ تہجی و ادب)', detail: 'Complete ا تا ے recognition, half shapes, two/three-letter words, rhymes & daily polite expressions.' },
                { sub: 'Mathematics & Shapes', detail: 'Counting 1–100, spindle box, number names, 2D/3D shapes, comparisons & early addition/subtraction.' },
                { sub: 'Islamiat & Nazra Quran', detail: 'Ta’awuz, Tasmiyah, 1st–3rd Kalma, Surah Fatiha/Ikhlas/Falaq/Naas, daily Duas & Islamic manners.' },
                { sub: 'General Knowledge & Nature', detail: 'Myself, body parts, fruits, animals, seasons, traffic safety, Pakistan symbols & community helpers.' },
                { sub: 'Montessori Lab & Art/Craft', detail: 'Pink tower, pouring, dressing frames, clay modeling, origami, coloring & stage confidence.' },
              ].map((s) => (
                <div key={s.sub} className="bg-white border border-slate-200 rounded-xl p-3 space-y-1">
                  <div className="font-bold text-blue-950">{s.sub}</div>
                  <div className="text-slate-700 leading-snug">{s.detail}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Phonics A, B, C */}
          <div className="grid grid-cols-3 gap-3">
            {p.phonicsPosters.map((card) => (
              <div key={card.letter} className="bg-white border border-sky-200 rounded-xl overflow-hidden text-center">
                <div className="bg-slate-50 p-1.5">
                  <img
                    src={card.src}
                    alt={card.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-36 sm:h-44 object-contain rounded-lg block mx-auto"
                  />
                </div>
                <div className="p-2 text-xs font-extrabold text-blue-950">{card.letter}</div>
              </div>
            ))}
          </div>

          {/* Learning Posters */}
          <div className="grid grid-cols-2 gap-3">
            {p.learningPosters.map((poster) => (
              <div key={poster.title} className="bg-sky-50 border border-sky-200 rounded-xl p-2 flex flex-col items-center">
                <img
                  src={poster.src}
                  alt={poster.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-44 sm:h-52 object-contain rounded-lg block"
                />
                <div className="pt-2 text-xs font-bold text-blue-950 text-center">{poster.title}</div>
              </div>
            ))}
          </div>

          <ProspectusFooter pageNum={5} />
        </article>

        {/* ================= PAGE 6: CAMPUS GALLERY & EVENTS ================= */}
        <article className={pageClass(6, 'p-6 sm:p-9 space-y-6')}>
          <div className="bg-rose-600 bg-gradient-to-r from-rose-600 to-amber-500 text-white rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-amber-100">School Life &amp; Celebrations</div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-serif">
                Classrooms, Learning Corners &amp; Annual Events
              </h2>
            </div>
            <Palette className="w-6 h-6 text-amber-200 shrink-0" />
          </div>

          {/* Featured Mural */}
          <div className="bg-sky-50 border border-sky-200 rounded-2xl overflow-hidden">
            <img
              src={p.images.activities}
              alt="Play Learn and Grow Together mural"
              referrerPolicy="no-referrer"
              className="w-full h-56 sm:h-64 object-contain bg-white block mx-auto"
            />
            <div className="px-4 py-2.5 text-center text-xs font-bold text-blue-950">
              Play, Learn and Grow… Together! — Joyful &amp; Encouraging Classrooms
            </div>
          </div>

          {/* 4 Classroom Photos */}
          <div className="grid grid-cols-2 gap-3">
            {p.galleryActivities.map((item) => (
              <div key={item.title} className="bg-white border border-sky-200 rounded-2xl overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-36 sm:h-40 object-cover block"
                />
                <div className="p-2.5 text-xs font-bold text-blue-950">{item.title}</div>
              </div>
            ))}
            <div className="bg-white border border-sky-200 rounded-2xl overflow-hidden">
              <img
                src={p.images.playgroup}
                alt="Early Years Playgroup learner"
                referrerPolicy="no-referrer"
                className="w-full h-36 sm:h-40 object-cover object-top block"
              />
              <div className="p-2.5 text-xs font-bold text-blue-950">Early Years &amp; Playgroup</div>
            </div>
          </div>

          {/* Events Photos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-teal-50 border border-teal-200 rounded-2xl overflow-hidden flex flex-col">
              <img
                src={sportsFunDayImg}
                alt="Annual Sports and Fun Day"
                referrerPolicy="no-referrer"
                className="w-full h-36 object-cover block"
              />
              <div className="p-3 space-y-0.5">
                <div className="text-xs font-extrabold text-teal-900 flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5" />
                  <span>Annual Sports &amp; Fun Day</span>
                </div>
                <p className="text-xs text-slate-700">Outdoor relay games, fitness, teamwork, and participation medals.</p>
              </div>
            </div>

            <div className="bg-rose-50 border border-rose-200 rounded-2xl overflow-hidden flex flex-col">
              <img
                src={artExhibitionImg}
                alt="Art Craft and Science Exhibition"
                referrerPolicy="no-referrer"
                className="w-full h-36 object-cover block"
              />
              <div className="p-3 space-y-0.5">
                <div className="text-xs font-extrabold text-rose-900 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Art, Craft &amp; Science Exhibition</span>
                </div>
                <p className="text-xs text-slate-700">Students proudly present handmade models and drawings to parents.</p>
              </div>
            </div>
          </div>

          <ProspectusFooter pageNum={6} />
        </article>

        {/* ================= PAGE 7: UNIFORM, FEES & ADMISSION STEPS ================= */}
        <article className={pageClass(7, 'p-6 sm:p-9 space-y-6')}>
          <div className="bg-blue-800 bg-gradient-to-r from-blue-800 to-teal-700 text-white rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-amber-200">Admission Information</div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-serif">
                School Uniform, Fee Structure &amp; Enrollment Guide
              </h2>
            </div>
            <Shirt className="w-6 h-6 text-amber-300 shrink-0" />
          </div>

          {/* Uniform Split */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center bg-slate-50 border border-sky-200 rounded-2xl p-4 sm:p-5">
            <div className="md:col-span-5 flex justify-center">
              <img
                src={p.images.uniform}
                alt="Official School Uniform: Black pant, white shirt, green striped tie"
                referrerPolicy="no-referrer"
                className="w-full max-w-[230px] h-auto max-h-[320px] object-contain rounded-xl shadow-xs bg-white block"
              />
            </div>
            <div className="md:col-span-7 space-y-3">
              <h3 className="text-lg font-extrabold font-serif text-blue-950">
                Official School Uniform
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-800">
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

          {/* Fees & Timings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 space-y-3">
              <h3 className="text-base font-extrabold text-emerald-950 flex items-center gap-2">
                <Wallet className="w-4 h-4 text-emerald-700" />
                <span>Transparent Fee Structure</span>
              </h3>
              <dl className="space-y-2 text-sm divide-y divide-emerald-200/70">
                <div className="flex justify-between pt-1">
                  <dt className="text-slate-700">Admission Fee (One-Time)</dt>
                  <dd className="font-extrabold text-slate-900 tabular-nums">{formatCurrency(p.fees.admissionFee)}</dd>
                </div>
                <div className="flex justify-between pt-2">
                  <dt className="text-slate-700">Monthly Tuition Fee</dt>
                  <dd className="font-extrabold text-emerald-800 tabular-nums">{formatCurrency(p.fees.tuitionFeeMonthly)} / month</dd>
                </div>
                <div className="flex justify-between pt-2">
                  <dt className="text-slate-700">Examination Fee (Term)</dt>
                  <dd className="font-extrabold text-slate-900 tabular-nums">{formatCurrency(p.fees.examinationFee)}</dd>
                </div>
              </dl>
            </div>

            <div className="bg-sky-50 border border-sky-200 rounded-2xl p-5 space-y-3">
              <h3 className="text-base font-extrabold text-blue-950 flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-700" />
                <span>Timings &amp; Assessment</span>
              </h3>
              <dl className="space-y-2 text-sm divide-y divide-sky-200/70">
                <div className="flex justify-between pt-1">
                  <dt className="text-slate-700">Regular Classes</dt>
                  <dd className="font-bold text-blue-950 tabular-nums">{p.timings.regularClasses}</dd>
                </div>
                <div className="flex justify-between pt-2">
                  <dt className="text-slate-700">Pre-Classes</dt>
                  <dd className="font-bold text-blue-950 tabular-nums">{p.timings.preClasses}</dd>
                </div>
              </dl>
              <p className="text-xs text-slate-700 leading-relaxed pt-1">{p.examinationSystem}</p>
            </div>
          </div>

          {/* 3 Steps & Documents */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2">
              <h3 className="text-sm font-extrabold text-amber-950">3 Easy Steps to Enroll</h3>
              <ol className="space-y-1.5 text-xs text-slate-800 list-decimal list-inside">
                <li><strong>Apply:</strong> Fill the Online Admission Form or visit Ali Town, Notak.</li>
                <li><strong>Meet:</strong> Friendly interaction with child and document check.</li>
                <li><strong>Join:</strong> Receive fee challan, admission number &amp; welcome to class!</li>
              </ol>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
              <h3 className="text-sm font-extrabold text-blue-950">Required Admission Documents</h3>
              <ul className="space-y-1 text-xs text-slate-700 list-disc list-inside">
                <li>Birth Certificate / NADRA B-Form copy</li>
                <li>Father / Guardian CNIC copy</li>
                <li>4 recent passport-size photographs of child</li>
                <li>Previous school certificate (transfers only)</li>
              </ul>
            </div>
          </div>

          <ProspectusFooter pageNum={7} />
        </article>

        {/* ================= PAGE 8: PROMISES, STATEMENTS & BACK COVER ================= */}
        <article className={pageClass(8, 'overflow-hidden')}>
          <div className="p-6 sm:p-9 space-y-6 flex-1">
            <div className="bg-teal-700 bg-gradient-to-r from-teal-700 to-emerald-700 text-white rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-amber-200">Trust &amp; Partnership</div>
                <h2 className="text-xl sm:text-2xl font-extrabold font-serif">
                  Parent Promises, Statements &amp; Contact
                </h2>
              </div>
              <Star className="w-6 h-6 text-amber-300 shrink-0" />
            </div>

            {/* 4 Persuasive Parent Statements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {p.parentStatements.map((st) => (
                <div key={st.headline} className="bg-sky-50/70 border border-sky-200 rounded-2xl p-4 space-y-1.5">
                  <Quote className="w-4 h-4 text-teal-600" />
                  <h3 className="text-sm font-extrabold font-serif text-blue-950">{st.headline}</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">{st.statement}</p>
                </div>
              ))}
            </div>

            {/* Promises & Habits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-2">
                <h3 className="text-sm font-extrabold text-emerald-950 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>Our Promise to Every Parent</span>
                </h3>
                <ul className="space-y-1 text-xs text-slate-800 list-disc list-inside">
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
                <ul className="space-y-1 text-xs text-slate-800 list-disc list-inside">
                  <li>Punctuality &amp; neat official school uniform</li>
                  <li>Respect for parents, teachers &amp; elders</li>
                  <li>Caring for books, materials &amp; cleanliness</li>
                  <li>Honesty, sharing &amp; daily study confidence</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Glossy Back Cover Band */}
          <div className="bg-blue-900 bg-gradient-to-br from-blue-900 via-teal-800 to-emerald-800 text-white p-6 sm:p-9 text-center space-y-4">
            <img
              src={p.images.logo}
              alt="Educare Kids Grammar School Notak Logo"
              className="w-20 h-20 rounded-full object-cover bg-white ring-3 ring-amber-300 mx-auto block"
            />
            <div className="space-y-1">
              <div className="text-xs font-bold text-amber-300 tracking-widest uppercase">
                Admissions Open · {p.groupName}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-serif text-white">
                {p.schoolName}
              </h3>
              <p className="text-xs sm:text-sm text-sky-100 max-w-xl mx-auto">
                {p.admissionsCta}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-bold text-amber-200 pt-1">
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

            <div className="no-print flex flex-wrap items-center justify-center gap-2.5 pt-2">
              {onOpenOnlineAdmission && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenOnlineAdmission();
                  }}
                  className="min-h-[42px] px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
                >
                  <FilePlus2 className="w-4 h-4" />
                  <span>Open Online Admission Form</span>
                </button>
              )}
              <a
                href={p.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="text-xs text-sky-200 pt-2 border-t border-white/15">
              {p.groupTagline} · Page 8 of {TOTAL_PAGES}
            </div>
          </div>
        </article>
      </div>
    </div>,
    document.body
  );
};
