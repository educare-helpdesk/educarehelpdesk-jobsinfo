import React, { useState, useEffect, useCallback } from 'react';
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  ArrowRight,
  Image as ImageIcon,
} from 'lucide-react';

interface GalleryAsset {
  id: string;
  title: string;
  category: 'Services & Campus' | 'Keyboard & Typing' | 'CV & Career';
  tag: string;
  subtitle: string;
  src: string;
  alt: string;
  actionLabel: string;
  actionTab: string;
  accentBorder: string;
  badgeColor: string;
}

const GALLERY_ASSETS: GalleryAsset[] = [
  {
    id: 'infographic-poster',
    title: 'Educare All-in-One Services Infographic',
    category: 'Services & Campus',
    tag: 'Complete Guide',
    subtitle:
      'Schools & Colleges, Admissions, Educational Programmes, Academies & Coaching, Vocational Training, Computer & Technical Courses.',
    src: '/assets/aistudio/Educare_Help_Desk_Infographic_Poster_f2d9df98.png',
    alt: 'Educare Help Desk Complete Educational Services Infographic Poster',
    actionLabel: 'Explore Desk Services',
    actionTab: 'about-desk',
    accentBorder: 'hover:border-emerald-500',
    badgeColor: 'text-emerald-800',
  },
  {
    id: 'campus-library',
    title: 'Students Collaborative Study & Research Session',
    category: 'Services & Campus',
    tag: 'Campus Life',
    subtitle:
      'University & college students studying together with textbooks and laptops for AIOU assignments, board exams & entry tests.',
    src: '/assets/aistudio/ggg_e0969f5c.jpg',
    alt: 'Pakistani university students studying together with laptops and books in library',
    actionLabel: 'Explore AIOU Programs',
    actionTab: 'programs',
    accentBorder: 'hover:border-amber-500',
    badgeColor: 'text-amber-800',
  },
  {
    id: 'keyboard-keys-chart',
    title: 'Computer Keyboard All Keys & Symbol Names Chart',
    category: 'Keyboard & Typing',
    tag: 'Essential Computer Skills',
    subtitle:
      'Complete visual chart of Function Keys (F1–F12), Special Keys, Arrow Keys, Editing Keys, Numeric Keypad & all Symbol Names.',
    src: '/assets/aistudio/841488211_1810491290289103_212727581198651070_n_983d3445.jpg',
    alt: 'Computer Keyboard All Keys and Symbol Names reference chart for Windows and typing practice',
    actionLabel: 'Practice in Typing Studio',
    actionTab: 'typing-test',
    accentBorder: 'hover:border-blue-500',
    badgeColor: 'text-blue-800',
  },
  {
    id: 'typing-poster',
    title: 'Learn English Typing: Accuracy First, Speed Second!',
    category: 'Keyboard & Typing',
    tag: 'Touch Typing Tips',
    subtitle:
      '3 simple beginner tips, Home Row finger map (ASDF JKL;), daily practice challenge, MS Word & MS Excel training at Ali Town, Notak.',
    src: '/assets/aistudio/Typing_50544fa0.png',
    alt: 'Educare Help Desk Learn English Typing Accuracy First Speed Second poster',
    actionLabel: 'Start WPM Speed Test',
    actionTab: 'typing-test',
    accentBorder: 'hover:border-teal-500',
    badgeColor: 'text-teal-800',
  },
  {
    id: 'cv-msword-poster',
    title: 'Create Your First Professional CV in MS Word',
    category: 'CV & Career',
    tag: 'Career & Practical Skills',
    subtitle:
      'Step-by-step CV checklist, sample Curriculum Vitae layout, MS Word / Excel & Email practical training for job applicants.',
    src: '/assets/aistudio/Educare_Help_Desk__Create_Your_CV_085ab821.png',
    alt: 'Educare Help Desk Create Your First Professional CV in MS Word poster',
    actionLabel: 'Browse Jobs & CV Desk',
    actionTab: 'jobs',
    accentBorder: 'hover:border-indigo-500',
    badgeColor: 'text-indigo-800',
  },
  {
    id: 'educare-badge',
    title: 'Educare Help Desk Official Crest Emblem',
    category: 'Services & Campus',
    tag: 'Official Emblem',
    subtitle:
      'Official Educare Help Desk seal representing trusted student facilitation across AIOU, BISE Sargodha & vocational courses.',
    src: '/assets/aistudio/Educare_Help_Desk_Education_Badge_1852c3bc.png',
    alt: 'Educare Help Desk Official Education Badge Crest',
    actionLabel: 'Contact Help Desk',
    actionTab: 'contact',
    accentBorder: 'hover:border-emerald-600',
    badgeColor: 'text-emerald-900',
  },
];

interface VisualLearningGalleryProps {
  onNavigateTab: (tab: string) => void;
}

export const VisualLearningGallery: React.FC<VisualLearningGalleryProps> = ({
  onNavigateTab,
}) => {
  const [selectedCat, setSelectedCat] = useState<'All' | GalleryAsset['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories: ('All' | GalleryAsset['category'])[] = [
    'All',
    'Services & Campus',
    'Keyboard & Typing',
    'CV & Career',
  ];

  const filteredAssets =
    selectedCat === 'All'
      ? GALLERY_ASSETS
      : GALLERY_ASSETS.filter((item) => item.category === selectedCat);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredAssets[lightboxIndex] || null : null;

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredAssets.length
    );
  }, [filteredAssets.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredAssets.length) % filteredAssets.length
    );
  }, [filteredAssets.length]);

  // Windows keyboard shortcuts inside HD gallery lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      else if (e.key === 'ArrowRight') handleNext();
      else if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  return (
    <section
      id="visual-learning-gallery"
      aria-label="Practical Skills, Typing Charts & Campus Visual Gallery"
      className="space-y-5"
    >
      {/* Section Header + Category Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
            <span>Educare Practical Skills · Campus &amp; Reference Charts</span>
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 font-serif">
            Visual Study Posters, Typing Guides &amp; Career Charts
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
            Click any poster or keyboard chart to zoom in HD or save for offline study on mobile and Windows PCs.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCat(cat);
                  setLightboxIndex(null);
                }}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-emerald-900 text-white border-emerald-950 shadow-2xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50 hover:text-emerald-950'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Colorful Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredAssets.map((asset, idx) => (
          <article
            key={asset.id}
            className={`bg-white rounded-3xl border border-slate-200 ${asset.accentBorder} shadow-2xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group`}
          >
            {/* Preview Media Stage */}
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="relative w-full aspect-[4/3] bg-slate-100 overflow-hidden cursor-zoom-in text-left focus-visible:outline-none"
              aria-label={`Zoom in HD: ${asset.title}`}
            >
              <img
                src={asset.src}
                alt={asset.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                  asset.id === 'educare-badge'
                    ? 'object-contain p-4 bg-gradient-to-br from-emerald-50 to-amber-50'
                    : 'object-cover object-top'
                }`}
              />
              <span className="absolute bottom-2.5 right-2.5 bg-slate-950/85 text-white text-[11px] font-bold px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1 shadow-md">
                <Maximize2 className="w-3 h-3 text-amber-300" />
                <span>HD View</span>
              </span>
            </button>

            {/* Card Copy + Actions */}
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className={`font-bold ${asset.badgeColor}`}>{asset.tag}</span>
                  <span className="text-[11px] text-slate-500">{asset.category}</span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-950 font-serif leading-snug">
                  {asset.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {asset.subtitle}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onNavigateTab(asset.actionTab);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="min-h-[40px] text-xs font-extrabold text-emerald-800 hover:text-emerald-950 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{asset.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-200 cursor-pointer"
                  >
                    Zoom
                  </button>
                  <a
                    href={asset.src}
                    download
                    className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 border border-amber-500"
                    title={`Download ${asset.title}`}
                    aria-label={`Download ${asset.title}`}
                  >
                    <Download className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* HD Lightbox Modal (Touch & Windows Keyboard Friendly) */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xs flex items-center justify-center p-2 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-3xl max-w-5xl w-full max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-3 text-white shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-amber-300 truncate">
                  {activeLightboxItem.category} · {lightboxIndex + 1} / {filteredAssets.length}
                </p>
                <h3 className="text-sm sm:text-base font-extrabold font-serif truncate">
                  {activeLightboxItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={activeLightboxItem.src}
                  download
                  className="min-h-[42px] px-3 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl font-extrabold text-xs inline-flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Save Image</span>
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="min-h-[42px] min-w-[42px] bg-slate-800 hover:bg-slate-700 text-white rounded-xl flex items-center justify-center cursor-pointer"
                  aria-label="Close HD preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Image Display */}
            <div className="flex-1 bg-slate-950 overflow-auto flex items-center justify-center p-2 sm:p-4 relative">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[70dvh] w-auto h-auto object-contain rounded-xl"
              />
            </div>

            {/* Footer Navigation (Windows Arrow Keys + Mobile Buttons) */}
            <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="min-h-[42px] px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl inline-flex items-center gap-1 border border-slate-700 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[42px] px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl inline-flex items-center gap-1 border border-slate-700 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <span className="hidden md:inline text-[11px] text-slate-400">
                Tip: Use ← / → arrow keys or Esc on Windows
              </span>

              <button
                type="button"
                onClick={() => {
                  const target = activeLightboxItem.actionTab;
                  setLightboxIndex(null);
                  onNavigateTab(target);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[42px] px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{activeLightboxItem.actionLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
