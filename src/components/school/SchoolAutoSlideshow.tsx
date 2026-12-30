import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Images } from 'lucide-react';
import { SCHOOL_OFFICIAL_PROFILE } from '../../types/schoolTypes';

import practicalLifeImg from '../../assets/images/montessori_practical_life_1798343475898.jpg';
import sensorialImg from '../../assets/images/montessori_sensorial_blocks_1798343476371.jpg';
import readingPhonicsImg from '../../assets/images/montessori_reading_phonics_1798343477075.jpg';
import artCreativityImg from '../../assets/images/montessori_art_creativity_1798343477178.jpg';
import sportsFunDayImg from '../../assets/images/montessori_sports_fun_day_1798431205377.jpg';
import artExhibitionImg from '../../assets/images/montessori_art_exhibition_1798431205375.jpg';

interface SchoolSlide {
  src: string;
  alt: string;
  category: string;
  title: string;
  caption: string;
}

const SLIDE_INTERVAL_MS = 4000;

const SCHOOL_SLIDES: SchoolSlide[] = [
  {
    src: SCHOOL_OFFICIAL_PROFILE.images.banner,
    alt: 'Welcome to Educare Kids Grammar School Notak — Admissions Open',
    category: 'Welcome',
    title: 'Welcome to Educare Kids Grammar School Notak',
    caption: 'Where little minds grow big dreams — Admissions Open for Playgroup to Grade 5.',
  },
  {
    src: SCHOOL_OFFICIAL_PROFILE.images.heroStrip,
    alt: 'Educare Kids Grammar School Notak — Playgroup, Montessori, Pre-School, Nursery, and Classes 1–5 banner',
    category: 'Campus Overview',
    title: 'Learn • Grow • Succeed',
    caption: 'Structured classes from Playgroup and Montessori through Grade 5 at Ali Town, Notak.',
  },
  {
    src: SCHOOL_OFFICIAL_PROFILE.images.principal,
    alt: 'Principal Kiran Batool at Educare Kids Grammar School Notak',
    category: 'Leadership',
    title: 'Principal Kiran Batool',
    caption: 'Guided by Faith, Unity, and Discipline — dedicated to quality education and character building.',
  },
  {
    src: SCHOOL_OFFICIAL_PROFILE.images.uniform,
    alt: 'Educare Kids Grammar School Notak student in official school uniform: black pant, white shirt, and green striped tie',
    category: 'School Uniform',
    title: 'Official School Uniform',
    caption: 'White dress shirt, black formal pant, green striped tie, black belt, and polished black shoes.',
  },
  {
    src: SCHOOL_OFFICIAL_PROFILE.images.playgroup,
    alt: 'Educare Kids Grammar School Playgroup and Montessori early learner',
    category: 'Early Years',
    title: 'Playgroup & Montessori',
    caption: 'A warm, caring first classroom experience building curiosity and joyful confidence.',
  },
  {
    src: SCHOOL_OFFICIAL_PROFILE.images.activities,
    alt: 'Play, Learn and Grow Together colorful classroom wall mural',
    category: 'Classroom Life',
    title: 'Play, Learn and Grow… Together!',
    caption: 'Colorful wall murals welcoming children into a cheerful, supportive learning environment.',
  },
  {
    src: SCHOOL_OFFICIAL_PROFILE.galleryActivities[0].src,
    alt: SCHOOL_OFFICIAL_PROFILE.galleryActivities[0].alt,
    category: 'Classroom Life',
    title: SCHOOL_OFFICIAL_PROFILE.galleryActivities[0].title,
    caption: SCHOOL_OFFICIAL_PROFILE.galleryActivities[0].caption,
  },
  {
    src: SCHOOL_OFFICIAL_PROFILE.galleryActivities[1].src,
    alt: SCHOOL_OFFICIAL_PROFILE.galleryActivities[1].alt,
    category: 'Classroom Life',
    title: SCHOOL_OFFICIAL_PROFILE.galleryActivities[1].title,
    caption: SCHOOL_OFFICIAL_PROFILE.galleryActivities[1].caption,
  },
  {
    src: SCHOOL_OFFICIAL_PROFILE.galleryActivities[2].src,
    alt: SCHOOL_OFFICIAL_PROFILE.galleryActivities[2].alt,
    category: 'Classroom Life',
    title: SCHOOL_OFFICIAL_PROFILE.galleryActivities[2].title,
    caption: SCHOOL_OFFICIAL_PROFILE.galleryActivities[2].caption,
  },
  {
    src: SCHOOL_OFFICIAL_PROFILE.learningPosters[0].src,
    alt: SCHOOL_OFFICIAL_PROFILE.learningPosters[0].alt,
    category: 'Learning Poster',
    title: SCHOOL_OFFICIAL_PROFILE.learningPosters[0].title,
    caption: SCHOOL_OFFICIAL_PROFILE.learningPosters[0].caption,
  },
  {
    src: SCHOOL_OFFICIAL_PROFILE.learningPosters[1].src,
    alt: SCHOOL_OFFICIAL_PROFILE.learningPosters[1].alt,
    category: 'Study Habits',
    title: SCHOOL_OFFICIAL_PROFILE.learningPosters[1].title,
    caption: SCHOOL_OFFICIAL_PROFILE.learningPosters[1].caption,
  },
  {
    src: SCHOOL_OFFICIAL_PROFILE.phonicsPosters[0].src,
    alt: SCHOOL_OFFICIAL_PROFILE.phonicsPosters[0].alt,
    category: 'Phonics Flashcard',
    title: `Visual Phonics — Letter ${SCHOOL_OFFICIAL_PROFILE.phonicsPosters[0].letter}`,
    caption: SCHOOL_OFFICIAL_PROFILE.phonicsPosters[0].words,
  },
  {
    src: SCHOOL_OFFICIAL_PROFILE.phonicsPosters[1].src,
    alt: SCHOOL_OFFICIAL_PROFILE.phonicsPosters[1].alt,
    category: 'Phonics Flashcard',
    title: `Visual Phonics — Letter ${SCHOOL_OFFICIAL_PROFILE.phonicsPosters[1].letter}`,
    caption: SCHOOL_OFFICIAL_PROFILE.phonicsPosters[1].words,
  },
  {
    src: SCHOOL_OFFICIAL_PROFILE.phonicsPosters[2].src,
    alt: SCHOOL_OFFICIAL_PROFILE.phonicsPosters[2].alt,
    category: 'Phonics Flashcard',
    title: `Visual Phonics — Letter ${SCHOOL_OFFICIAL_PROFILE.phonicsPosters[2].letter}`,
    caption: SCHOOL_OFFICIAL_PROFILE.phonicsPosters[2].words,
  },
  {
    src: practicalLifeImg,
    alt: 'Montessori children practicing pouring, buttoning frames, and bead sorting',
    category: 'Montessori Pillar 01',
    title: 'Practical Life & Daily Independence',
    caption: 'Pouring, sorting, dressing frames, and tidying up build focus and self-reliance.',
  },
  {
    src: sensorialImg,
    alt: 'Classic wooden Montessori pink tower, brown stair, cylinder blocks, and sandpaper letters',
    category: 'Montessori Pillar 02',
    title: 'Sensorial Exploration & Early Math',
    caption: 'Classic wooden materials train observation, patterns, geometry, and early numeracy.',
  },
  {
    src: readingPhonicsImg,
    alt: 'Montessori teacher guiding young learners with movable alphabet letters and storybooks',
    category: 'Montessori Pillar 03',
    title: 'Language, Phonics & Early Reading',
    caption: 'Guided story circles, flashcards, and movable alphabets build confident reading.',
  },
  {
    src: artCreativityImg,
    alt: 'Young Montessori students painting, molding clay, and arranging paper shapes',
    category: 'Montessori Pillar 04',
    title: 'Creative Arts, Craft & Discovery',
    caption: 'Painting, clay modeling, and seasonal crafts inspire joyful imagination.',
  },
  {
    src: sportsFunDayImg,
    alt: 'Students enjoying outdoor relay games and ring toss at annual sports and fun day',
    category: 'School Events',
    title: 'Annual Sports & Fun Day',
    caption: 'Safe outdoor games, cheerful races, and team spirit celebrating every participant.',
  },
  {
    src: artExhibitionImg,
    alt: 'Students proudly presenting handmade clay models and paintings at the school exhibition',
    category: 'School Events',
    title: 'Art, Craft & Science Exhibitions',
    caption: 'Parents visit classrooms to see handmade projects and celebrate student creativity.',
  },
];

export const SchoolAutoSlideshow: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isHovered, setIsHovered] = useState(false);

  const thumbStripRef = useRef<HTMLDivElement | null>(null);
  const thumbBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const total = SCHOOL_SLIDES.length;
  const current = SCHOOL_SLIDES[activeIndex];

  useEffect(() => {
    if (!isPlaying || isHovered) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, total]);

  // Gently center the active thumbnail horizontally without scrolling the page vertically
  useEffect(() => {
    const strip = thumbStripRef.current;
    const btn = thumbBtnRefs.current[activeIndex];
    if (!strip || !btn) return;
    const targetLeft = btn.offsetLeft - strip.clientWidth / 2 + btn.clientWidth / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [activeIndex]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      id="school-slideshow"
      aria-label="Educare Kids Grammar School Notak picture gallery slideshow"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-white border border-sky-200 rounded-3xl overflow-hidden shadow-sm no-print"
    >
      {/* Top Toolbar */}
      <div className="bg-sky-50/80 border-b border-sky-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-8 h-8 rounded-lg bg-blue-700 text-white flex items-center justify-center shrink-0">
            <Images className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-extrabold font-serif text-blue-950 truncate">
              School Gallery Slideshow
            </h2>
            <p className="text-xs text-slate-600 truncate tabular-nums">
              Slide {String(activeIndex + 1).padStart(2, '0')} of {total} · {current.category}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous picture"
            className="min-h-[38px] w-9 rounded-xl bg-white hover:bg-sky-100 border border-sky-200 text-blue-950 flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-blue-700 bg-gradient-to-r from-blue-700 to-teal-600 hover:from-blue-600 hover:to-teal-500 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-amber-300" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-amber-300" />
                <span>Auto Play</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next picture"
            className="min-h-[38px] w-9 rounded-xl bg-white hover:bg-sky-100 border border-sky-200 text-blue-950 flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Uncropped Picture Stage */}
      <div className="relative bg-slate-50 h-[320px] sm:h-[430px] lg:h-[500px] flex items-center justify-center p-2 sm:p-4 overflow-hidden">
        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          referrerPolicy="no-referrer"
          className="max-w-full max-h-full w-auto h-auto object-contain rounded-2xl shadow-sm block"
        />

        {/* Side Floating Navigation Arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-sky-200 text-blue-950 shadow-md items-center justify-center cursor-pointer transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-sky-200 text-blue-950 shadow-md items-center justify-center cursor-pointer transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Thin Progress Line */}
      <div className="h-1 w-full bg-sky-100 overflow-hidden">
        <div
          className="h-full bg-blue-700 bg-gradient-to-r from-blue-700 via-teal-500 to-emerald-500 transition-all duration-300"
          style={{ width: `${((activeIndex + 1) / total) * 100}%` }}
        />
      </div>

      {/* Caption & Sequence Thumbnail Strip */}
      <div className="p-4 sm:p-5 space-y-3.5 bg-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5 min-w-0">
            <h3 className="text-base sm:text-lg font-extrabold font-serif text-blue-950">
              {current.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {current.caption}
            </p>
          </div>
          <div className="text-xs font-bold text-teal-700 tabular-nums shrink-0 whitespace-nowrap">
            {isPlaying && !isHovered ? 'Playing in sequence' : isHovered ? 'Paused on hover' : 'Paused'}
          </div>
        </div>

        <div
          ref={thumbStripRef}
          className="flex items-center gap-2 overflow-x-auto scrollbar-none pt-1 pb-1"
        >
          {SCHOOL_SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={`${slide.title}-${idx}`}
                ref={(el) => {
                  thumbBtnRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View slide ${idx + 1}: ${slide.title}`}
                aria-pressed={active}
                className={`relative shrink-0 w-20 h-14 sm:w-24 sm:h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-slate-100 ${
                  active
                    ? 'border-blue-700 ring-2 ring-amber-300 scale-[1.03] opacity-100'
                    : 'border-slate-200 opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={slide.src}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top block"
                />
                <span
                  className={`absolute bottom-0.5 right-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-extrabold leading-none tabular-nums ${
                    active ? 'bg-blue-700 text-white' : 'bg-slate-900/75 text-white'
                  }`}
                >
                  {idx + 1}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
