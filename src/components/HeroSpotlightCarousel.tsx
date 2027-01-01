import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Phone,
  MessageCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  GraduationCap,
  Sparkles,
  Languages,
  Award,
  Building,
  FileDown,
  Clock,
  BookOpen,
} from 'lucide-react';
import { HELPDESK_PHONE, HELPDESK_WHATSAPP } from '../data/aiouData';
import { ProgramLevel } from '../types';
import heroCampusImg from '../assets/images/hero_educare_campus_1796123274650.jpg';
import studyDeskImg from '../assets/images/carousel_assignments_study_1796123273354.jpg';

interface HeroSpotlightCarouselProps {
  onSelectTab: (tab: string) => void;
  onOpenInquiry: (level?: ProgramLevel) => void;
}

interface FeaturedSlide {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  highlights: string[];
  ctaLabel: string;
  targetTab: string;
  secondaryLabel: string;
  secondaryTab: string;
  imageSrc: string;
  imageAlt: string;
  accentGradient: string;
  chipColor: string;
  buttonColor: string;
}

const SLIDES: FeaturedSlide[] = [
  {
    id: 'slide-admissions',
    category: 'AIOU Spring 2027 & Results · Official Posters',
    title: 'AIOU Spring 2027 Admissions & All 4 Result Notices Live',
    subtitle:
      'Apply online from Matric to PhD at fmbp.aiou.edu.pk (Fresh closing 08-02-2027; PhD/MPhil & Continuing CMS 15-02-2027). All 4 Spring 2026 Urdu result posters are uploaded on CMS.',
    highlights: [
      'Fresh (Matric–PGD): Closing 08-02-2027 · fmbp.aiou.edu.pk',
      'PhD/MPhil & Continuing (CMS): 15-02-2027 · Tests 22–25 Feb',
      'Spring 2026 Results: BS, Matric/FA/Cert, PGD/MA & BA/AD Live',
    ],
    ctaLabel: 'View Official Posters & Ads',
    targetTab: 'aiou-hub',
    secondaryLabel: 'BISE Sargodha Portal',
    secondaryTab: 'bise-sargodha',
    imageSrc: '/assets/aistudio/admission_adverisement_9e1c80df.jpg',
    imageAlt: 'Official Allama Iqbal Open University Spring 2027 Admission Advertisement poster',
    accentGradient: 'from-emerald-950/95 via-emerald-950/85 to-slate-950/60',
    chipColor: 'text-emerald-300',
    buttonColor: 'bg-emerald-600 hover:bg-emerald-500 text-white',
  },
  {
    id: 'slide-school-notak',
    category: 'Educare Kids Grammar School Notak · Admissions 2027',
    title: 'Playgroup to Grade 5 Montessori & Grammar Campus',
    subtitle:
      'Explore our 8-page Official Prospectus (PDF & 300 DPI JPG), Pre-Classes syllabus, auto-playing campus gallery, updated school timings, and online admission form.',
    highlights: [
      'Regular: 08:00 AM – 2:00 PM · Pre-Classes & Fri: 08:00 AM – 12:00 PM',
      'Monthly Tuition: Rs. 1,500 · Admission Fee: Rs. 5,000',
      'Ali Town, Notak · Call 0345-1291610 / 0300-1291610',
    ],
    ctaLabel: 'Open School & Prospectus',
    targetTab: 'school-system',
    secondaryLabel: 'Online Admission Form',
    secondaryTab: 'school-admission-form',
    imageSrc: '/assets/aistudio/ss_54f0f988.jpg',
    imageAlt: 'Educare Kids Grammar School Notak official landscape campus banner',
    accentGradient: 'from-blue-950/95 via-teal-950/80 to-slate-950/40',
    chipColor: 'text-amber-300',
    buttonColor: 'bg-amber-400 hover:bg-amber-300 text-slate-950',
  },
  {
    id: 'slide-assignments',
    category: 'Study & AI Tools · Assignments & Formatting',
    title: 'AI Assignment Solver, Solved Guides & Cover Page Maker',
    subtitle:
      'Generate structured AIOU assignment outlines, explore solved PDFs, calculate exact semester fees, and print barcode dispatch covers.',
    highlights: [
      'Supports All Codes (Matric 201 to Ph.D. Research)',
      'Printable 3-Part Assignment Cover Page with Barcode',
      'Official Forms & NOC Download Hub Included',
    ],
    ctaLabel: 'Launch AI Assignment Solver',
    targetTab: 'ai-solver',
    secondaryLabel: 'Browse Solved Assignments',
    secondaryTab: 'solved-assignments',
    imageSrc: studyDeskImg,
    imageAlt: 'Organized university study desk with assignment binders and schedule',
    accentGradient: 'from-indigo-950/95 via-slate-950/85 to-slate-950/40',
    chipColor: 'text-sky-300',
    buttonColor: 'bg-indigo-600 hover:bg-indigo-500 text-white',
  },
  {
    id: 'slide-english',
    category: 'Language & Typing · Instructor Nusrat Waqar',
    title: 'Spoken English, Accuracy-First Touch Typing & MS Word CV Skills',
    subtitle:
      'Build spoken fluency with daily notes and practice English touch typing, computer keyboard keys, and professional MS Word CVs for PPSC & clerical tests.',
    highlights: [
      'Spoken English Curriculum by Instructor Nusrat Waqar',
      'Learn English Typing: Accuracy First, Speed Second!',
      'Windows 7 Friendly PPSC / Clerk WPM Speed Studio',
    ],
    ctaLabel: 'Open Typing Speed Studio',
    targetTab: 'typing-test',
    secondaryLabel: 'Spoken English Studio',
    secondaryTab: 'spoken-english',
    imageSrc: '/assets/aistudio/Typing_50544fa0.png',
    imageAlt: 'Educare Help Desk Learn English Typing Accuracy First Speed Second training poster',
    accentGradient: 'from-teal-950/95 via-slate-950/85 to-slate-950/45',
    chipColor: 'text-amber-300',
    buttonColor: 'bg-amber-400 hover:bg-amber-300 text-slate-950',
  },
  {
    id: 'slide-scholarships',
    category: 'Career, CV Guide & Schemes · Punjab & National',
    title: 'Govt Jobs (PPSC/Police), MS Word CV Guide & CM Schemes',
    subtitle:
      'Stay updated on Honhaar Scholarships, Laptops, E-Bikes, PEF announcements, verified public-sector openings, and how to craft your first professional CV.',
    highlights: [
      'Create Your First Professional CV in MS Word Guide',
      'CM Punjab Honhaar, Laptop & E-Bike Schemes',
      'PPSC, FPSC & Punjab Police Recruitment Alerts',
    ],
    ctaLabel: 'Explore Jobs & CV Guide',
    targetTab: 'jobs',
    secondaryLabel: 'View Student Scholarships',
    secondaryTab: 'scholarships',
    imageSrc: '/assets/aistudio/Educare_Help_Desk__Create_Your_CV_085ab821.png',
    imageAlt: 'Educare Help Desk Create Your First Professional CV in MS Word training poster',
    accentGradient: 'from-rose-950/95 via-slate-950/85 to-slate-950/45',
    chipColor: 'text-rose-300',
    buttonColor: 'bg-rose-600 hover:bg-rose-500 text-white',
  },
];

const SLIDE_INTERVAL_MS = 6500;

export const HeroSpotlightCarousel: React.FC<HeroSpotlightCarouselProps> = ({
  onSelectTab,
  onOpenInquiry,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [slideImgFailed, setSlideImgFailed] = useState<Record<string, boolean>>({});
  const touchStartRef = useRef<number | null>(null);

  const whatsappUrl = `https://wa.me/${HELPDESK_WHATSAPP}?text=${encodeURIComponent(
    'Hello Educare Help Desk (03451291610), I would like student guidance regarding admissions and study support.'
  )}`;

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (!isPlaying || isPausedByHover) return;
    const timer = setInterval(nextSlide, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPlaying, isPausedByHover, nextSlide]);

  const current = SLIDES[activeSlide];

  const quickLaunchModules = [
    {
      id: 'bise-sargodha',
      label: 'BISE Sargodha',
      meta: 'Press Note 24 · Dates & Fees',
      icon: Building,
      iconBg: 'bg-blue-600 text-white',
      borderHover: 'hover:border-blue-400',
    },
    {
      id: 'spoken-english',
      label: 'Spoken English',
      meta: 'Instructor Nusrat Waqar',
      icon: Languages,
      iconBg: 'bg-emerald-600 text-white',
      borderHover: 'hover:border-emerald-400',
    },
    {
      id: 'forms-download',
      label: 'Forms & NOC Hub',
      meta: 'Admission · Degree · Bank',
      icon: FileDown,
      iconBg: 'bg-amber-500 text-slate-950',
      borderHover: 'hover:border-amber-400',
    },
    {
      id: 'jobs',
      label: 'Jobs & CM Schemes',
      meta: 'PPSC · Honhaar · PEF',
      icon: Award,
      iconBg: 'bg-rose-600 text-white',
      borderHover: 'hover:border-rose-400',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Main Editorial Hero Split */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 text-white border border-emerald-800/80 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Content Column */}
          <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-300">
                <span>Educare Help Desk</span>
                <span aria-hidden="true" className="text-emerald-500">·</span>
                <span>AIOU &amp; BISE Sargodha Center</span>
                <span aria-hidden="true" className="text-emerald-500">·</span>
                <span className="font-mono tabular-nums text-emerald-200">Helpline 03451291610</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-serif tracking-tight text-white leading-[1.12]">
                Your Complete Guide to{' '}
                <span className="text-amber-300">Academic &amp; Career</span> Success
              </h1>

              <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-2xl">
                Complete guidance for Educare Kids Grammar School Notak (Playgroup–Grade 5 &amp; Prospectus), AIOU admissions (Matric to Ph.D.), BISE Sargodha, Punjab Boards Paper Maker, Spoken English, Touch Typing, jobs, and scholarships.
              </p>

              {/* Primary + Secondary CTA Row */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onOpenInquiry()}
                  className="min-h-[46px] px-5 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm rounded-xl transition-colors shadow-md inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request Student Guidance</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-5 py-3 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-sm rounded-xl border border-emerald-500/80 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-200" />
                  <span>WhatsApp Desk</span>
                </a>

                <a
                  href={`tel:${HELPDESK_PHONE}`}
                  className="min-h-[46px] px-4 py-3 bg-slate-900/80 hover:bg-slate-800 text-emerald-100 font-bold text-sm rounded-xl border border-slate-700 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>{HELPDESK_PHONE}</span>
                </a>
              </div>
            </div>

            {/* Key Educational Coverage Bar */}
            <div className="pt-4 border-t border-emerald-800/70 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <span className="block font-mono font-bold text-lg text-amber-300 tabular-nums">PG – Ph.D.</span>
                <span className="text-emerald-200/80">School to University</span>
              </div>
              <div>
                <span className="block font-mono font-bold text-lg text-emerald-300 tabular-nums">27+ Tools</span>
                <span className="text-emerald-200/80">Prospectus, AI &amp; Forms</span>
              </div>
              <div>
                <span className="block font-mono font-bold text-lg text-sky-300 tabular-nums">2026–27</span>
                <span className="text-emerald-200/80">Calendar &amp; Press Notes</span>
              </div>
              <div>
                <span className="block font-mono font-bold text-lg text-rose-300 tabular-nums">Mon–Sat</span>
                <span className="text-emerald-200/80">8 AM – 10 PM Helpline</span>
              </div>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-full bg-slate-900 overflow-hidden">
            {!heroImgFailed ? (
              <img
                src="/assets/aistudio/ggg_e0969f5c.jpg"
                alt="Pakistani university students studying together with textbooks and laptops in bright campus library"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover object-center lg:h-full"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-emerald-800 via-teal-900 to-slate-950 flex flex-col items-center justify-center p-8 text-center">
                <GraduationCap className="w-16 h-16 text-amber-400 mb-3" />
                <p className="font-serif font-bold text-lg text-white">Educare Help Desk</p>
                <p className="text-xs text-emerald-200">AIOU &amp; BISE Sargodha Student Portal</p>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />

            {/* Official Crest Overlay Card */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm text-slate-900 rounded-2xl p-3 border border-amber-300 shadow-lg flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-full bg-white border border-emerald-200 p-0.5 shrink-0 overflow-hidden shadow-2xs">
                  <img
                    src="/assets/aistudio/Educare_Help_Desk_Education_Badge_1852c3bc.png"
                    alt="Educare Help Desk Official Badge Crest"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-slate-950 truncate">
                    Educare Help Desk · Ali Town, Notak
                  </p>
                  <p className="text-[11px] text-slate-600 truncate">
                    Admissions · Practical Skills · LMS Support
                  </p>
                </div>
              </div>
              <button
                onClick={() => onSelectTab('about-desk')}
                className="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Overview
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Quick Portal Strip (Below Hero Split) */}
      <section aria-label="Quick portal highlights" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {quickLaunchModules.map((mod) => {
          const Icon = mod.icon;
          return (
            <button
              key={mod.id}
              onClick={() => onSelectTab(mod.id)}
              className={`group text-left bg-white p-4 rounded-2xl border border-slate-200 ${mod.borderHover} shadow-xs hover:shadow-md transition-all flex items-center justify-between gap-3 cursor-pointer`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-10 h-10 rounded-xl ${mod.iconBg} flex items-center justify-center shrink-0 shadow-xs`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-sm font-extrabold text-slate-900 group-hover:text-emerald-900 truncate">
                    {mod.label}
                  </span>
                  <span className="block text-xs text-slate-500 truncate">{mod.meta}</span>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all shrink-0" />
            </button>
          );
        })}
      </section>

      {/* Interactive Featured Showcase Carousel / Slider */}
      <section
        aria-label="Featured Educational Highlights Slider"
        className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 shadow-lg text-white"
        onMouseEnter={() => setIsPausedByHover(true)}
        onMouseLeave={() => setIsPausedByHover(false)}
        onTouchStart={(e) => {
          touchStartRef.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartRef.current === null) return;
          const delta = e.changedTouches[0].clientX - touchStartRef.current;
          if (delta < -40) nextSlide();
          else if (delta > 40) prevSlide();
          touchStartRef.current = null;
        }}
      >
        {/* Top Slider Selector & Controls Bar */}
        <div className="px-4 sm:px-6 py-3 bg-slate-950/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setActiveSlide(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  idx === activeSlide
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                0{idx + 1}. {s.category.split(' · ')[0]}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-xs font-mono text-slate-400 tabular-nums mr-1">
              {activeSlide + 1} / {SLIDES.length}
            </span>
            <button
              onClick={() => setIsPlaying((p) => !p)}
              className="min-h-[36px] px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 inline-flex items-center gap-1 cursor-pointer"
              aria-label={isPlaying ? 'Pause featured slider' : 'Play featured slider'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
              <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              onClick={prevSlide}
              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Auto-advance progress bar */}
        <div className="h-1 w-full bg-slate-950 overflow-hidden">
          {isPlaying && !isPausedByHover && (
            <div
              key={`${current.id}-${activeSlide}`}
              className="h-full bg-gradient-to-r from-amber-400 via-emerald-400 to-sky-400 animate-carousel-progress"
              style={{ animationDuration: `${SLIDE_INTERVAL_MS}ms` }}
            />
          )}
        </div>

        {/* Active Slide Stage */}
        <div className="relative min-h-[320px] sm:min-h-[350px] flex items-center">
          {/* Background Image */}
          <div className="absolute inset-0">
            {!slideImgFailed[current.id] ? (
              <img
                src={current.imageSrc}
                alt={current.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setSlideImgFailed((prev) => ({ ...prev, [current.id]: true }))}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-emerald-900 via-slate-900 to-indigo-950" />
            )}
            <div className={`absolute inset-0 bg-gradient-to-r ${current.accentGradient}`} />
          </div>

          {/* Slide Foreground Content */}
          <div className="relative z-10 w-full p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-3.5">
              <p className={`text-xs font-bold tracking-wide ${current.chipColor}`}>
                {current.category}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-white leading-snug">
                {current.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
                {current.subtitle}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => onSelectTab(current.targetTab)}
                  className={`min-h-[42px] px-4 py-2 rounded-xl font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors shadow-sm cursor-pointer ${current.buttonColor}`}
                >
                  <span>{current.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onSelectTab(current.secondaryTab)}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs sm:text-sm border border-white/25 backdrop-blur-xs transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{current.secondaryLabel}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-slate-950/75 backdrop-blur-sm border border-white/15 rounded-2xl p-4 space-y-2">
              <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Key Portal Highlights</span>
              </span>
              <ul className="space-y-1.5 text-xs text-slate-200">
                {current.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono text-amber-400 font-bold">0{i + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
