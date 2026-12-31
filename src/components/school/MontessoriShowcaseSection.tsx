import React, { useState } from 'react';
import {
  Check,
  Copy,
  Compass,
  Eye,
  FilePlus2,
  HeartHandshake,
  MessageCircle,
  Phone,
  Printer,
  ShieldCheck,
  Sparkles,
  BookOpen,
  Blocks,
  Palette,
  Users,
  Clock,
  Quote,
  Award,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { SCHOOL_OFFICIAL_PROFILE, formatCurrency } from '../../types/schoolTypes';
import { safeCopyToClipboard } from '../../utils/clipboard';

import practicalLifeImg from '../../assets/images/montessori_practical_life_1798343475898.jpg';
import sensorialImg from '../../assets/images/montessori_sensorial_blocks_1798343476371.jpg';
import readingPhonicsImg from '../../assets/images/montessori_reading_phonics_1798343477075.jpg';
import artCreativityImg from '../../assets/images/montessori_art_creativity_1798343477178.jpg';

interface MontessoriShowcaseSectionProps {
  onOpenOnlineAdmission?: () => void;
}

const MONTESSORI_FEATURE_ICONS = [
  Blocks,
  Compass,
  HeartHandshake,
  Users,
  BookOpen,
  Sparkles,
  ShieldCheck,
  Award,
];

const FEATURE_SURFACE_STYLES = [
  { card: 'bg-blue-50/70 border-blue-200', icon: 'bg-blue-600 text-white', title: 'text-blue-950' },
  { card: 'bg-emerald-50/70 border-emerald-200', icon: 'bg-emerald-600 text-white', title: 'text-emerald-950' },
  { card: 'bg-amber-50/80 border-amber-200', icon: 'bg-amber-500 text-slate-950', title: 'text-amber-950' },
  { card: 'bg-rose-50/70 border-rose-200', icon: 'bg-rose-600 text-white', title: 'text-rose-950' },
  { card: 'bg-teal-50/70 border-teal-200', icon: 'bg-teal-600 text-white', title: 'text-teal-950' },
  { card: 'bg-indigo-50/70 border-indigo-200', icon: 'bg-indigo-600 text-white', title: 'text-indigo-950' },
  { card: 'bg-sky-50/80 border-sky-200', icon: 'bg-sky-600 text-white', title: 'text-sky-950' },
  { card: 'bg-orange-50/70 border-orange-200', icon: 'bg-orange-500 text-slate-950', title: 'text-orange-950' },
];

const MONTESSORI_LEARNING_AREAS = [
  {
    number: '01',
    title: 'Practical Life & Daily Independence',
    description:
      'Pouring, sorting, dressing frames, tidying up, and caring for the classroom help young learners build focus, coordination, confidence, and self-reliance.',
    skills: 'Self-Care · Grace & Courtesy · Fine-Motor Control',
    img: practicalLifeImg,
    alt: 'Montessori children practicing pouring, buttoning frames, and bead sorting at child-sized wooden tables',
    accent: 'bg-blue-50/70 border-blue-200',
    numColor: 'text-blue-700',
    Icon: HeartHandshake,
  },
  {
    number: '02',
    title: 'Sensorial Exploration & Early Math',
    description:
      'Classic wooden materials including the pink tower, brown stair, cylinder blocks, and geometric solids train observation, size comparison, patterns, and early numeracy.',
    skills: 'Pink Tower · Geometric Solids · Number Readiness',
    img: sensorialImg,
    alt: 'Classic wooden Montessori pink tower, brown stair, length rods, cylinder blocks, and sandpaper letters',
    accent: 'bg-emerald-50/70 border-emerald-200',
    numColor: 'text-emerald-700',
    Icon: Blocks,
  },
  {
    number: '03',
    title: 'Language, Phonics & Early Reading',
    description:
      'Sandpaper letters, movable alphabets, picture cards, and guided story circles build natural English phonics, Urdu letter recognition, vocabulary, and confident speaking.',
    skills: 'Phonics · Spoken English · Urdu Reading · Story Time',
    img: readingPhonicsImg,
    alt: 'Montessori teacher guiding young learners with movable alphabet letters, phonics cards, and storybooks',
    accent: 'bg-amber-50/80 border-amber-200',
    numColor: 'text-amber-800',
    Icon: BookOpen,
  },
  {
    number: '04',
    title: 'Creative Arts, Craft & Discovery',
    description:
      'Painting, safe clay modeling, paper shapes, seasonal crafts, and nature talks let children express imagination joyfully while strengthening hand muscles for neat writing.',
    skills: 'Painting · Clay Modeling · Cultural & Nature Talks',
    img: artCreativityImg,
    alt: 'Young Montessori students painting, molding modeling clay, and arranging geometric paper shapes with their teacher',
    accent: 'bg-rose-50/70 border-rose-200',
    numColor: 'text-rose-700',
    Icon: Palette,
  },
];

export const MontessoriShowcaseSection: React.FC<MontessoriShowcaseSectionProps> = ({
  onOpenOnlineAdmission,
}) => {
  const p = SCHOOL_OFFICIAL_PROFILE;
  const [copiedAd, setCopiedAd] = useState(false);

  const handleCopyAd = async () => {
    const ok = await safeCopyToClipboard(p.advertisement.shareMessage);
    if (ok) {
      setCopiedAd(true);
      setTimeout(() => setCopiedAd(false), 2500);
    }
  };

  return (
    <div className="space-y-8">
      {/* Admission Advertisement Poster */}
      <section
        id="school-admission-advertisement"
        className="bg-blue-900 bg-gradient-to-br from-blue-900 via-teal-800 to-emerald-800 text-white rounded-3xl overflow-hidden border border-blue-700 shadow-md"
      >
        <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="text-xs font-bold tracking-wide text-amber-300">
                {p.advertisement.kicker} · {p.location}
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-serif text-white leading-tight [text-wrap:balance]">
                {p.advertisement.headline}
              </h3>
              <p className="text-sm sm:text-base text-sky-100 leading-relaxed max-w-2xl">
                {p.advertisement.subheadline}
              </p>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm text-white">
              {p.advertisement.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-2.5 pt-1 no-print">
              {onOpenOnlineAdmission && (
                <button
                  type="button"
                  onClick={onOpenOnlineAdmission}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer shadow-xs"
                >
                  <FilePlus2 className="w-4 h-4" />
                  <span>Enroll Child Online</span>
                </button>
              )}
              <a
                href={`https://wa.me/923451291610?text=${encodeURIComponent(p.advertisement.shareMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Share Ad on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleCopyAd}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer border border-white/25"
              >
                {copiedAd ? (
                  <>
                    <Check className="w-4 h-4 text-amber-300" />
                    <span>Ad Text Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Ad Text</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer border border-white/25"
              >
                <Printer className="w-4 h-4" />
                <span>Print Flyer</span>
              </button>
            </div>
          </div>

          {/* Right Advertisement Summary Card */}
          <div className="lg:col-span-5 bg-white text-slate-900 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 border border-sky-200">
            <div className="space-y-2 text-center border-b border-slate-200 pb-4">
              <div className="text-xs font-bold text-teal-700 tracking-wide">
                {p.uniqueTagline}
              </div>
              <div className="text-lg sm:text-xl font-extrabold font-serif text-blue-950">
                {p.schoolName}
              </div>
              <div className="text-xs text-slate-600">
                {p.groupName} · {p.location}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-sky-50 border border-sky-200 rounded-xl p-2.5">
                <div className="text-xs text-slate-600">Admission</div>
                <div className="text-sm sm:text-base font-extrabold text-blue-950 tabular-nums">
                  {formatCurrency(p.fees.admissionFee)}
                </div>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
                <div className="text-xs text-slate-600">Monthly</div>
                <div className="text-sm sm:text-base font-extrabold text-emerald-800 tabular-nums">
                  {formatCurrency(p.fees.tuitionFeeMonthly)}
                </div>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5">
                <div className="text-xs text-slate-600">Exam Fee</div>
                <div className="text-sm sm:text-base font-extrabold text-amber-900 tabular-nums">
                  {formatCurrency(p.fees.examinationFee)}
                </div>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-slate-700 border-t border-slate-200 pt-3">
              <div className="flex items-center justify-between gap-2">
                <span>Classes Offered</span>
                <strong className="text-slate-900 text-right">Playgroup – Grade 5</strong>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>Regular Classes</span>
                <strong className="text-slate-900 tabular-nums">{p.timings.regularClasses}</strong>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>Pre-Classes</span>
                <strong className="text-slate-900 tabular-nums">{p.timings.preClasses}</strong>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>Friday</span>
                <strong className="text-teal-800 tabular-nums">{p.timings.friday}</strong>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 no-print">
              <a
                href={`tel:${p.phoneDisplay.replace(/[^0-9]/g, '')}`}
                className="min-h-[40px] px-3 py-2 rounded-xl bg-blue-700 hover:bg-blue-600 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-amber-300" />
                <span>{p.phoneDisplay}</span>
              </a>
              <a
                href={p.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5 text-rose-600" />
                <span>Visit Campus</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="school-mission-vision" className="space-y-4">
        <div className="space-y-1">
          <div className="text-xs font-bold text-teal-700 tracking-wide">
            Purpose &amp; Direction · {p.schoolName}
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold font-serif text-blue-950">
            Our Mission &amp; Vision
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          <div className="bg-sky-50/80 border border-sky-200 rounded-3xl p-6 sm:p-7 space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-blue-700 text-white flex items-center justify-center">
                <Eye className="w-5 h-5" />
              </div>
              <h4 className="text-lg sm:text-xl font-extrabold font-serif text-blue-950">
                Our Vision
              </h4>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {p.vision}
              </p>
            </div>
            <div className="pt-3 border-t border-sky-200/80 text-xs font-semibold text-blue-900">
              Raising confident, compassionate &amp; capable young learners in Notak
            </div>
          </div>

          <div className="bg-emerald-50/80 border border-emerald-200 rounded-3xl p-6 sm:p-7 space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h4 className="text-lg sm:text-xl font-extrabold font-serif text-emerald-950">
                Our Mission
              </h4>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {p.mission}
              </p>
            </div>
            <div className="pt-3 border-t border-emerald-200/80 text-xs font-semibold text-emerald-900">
              {p.coreValues.join(' · ')}
            </div>
          </div>
        </div>
      </section>

      {/* Authentic Montessori Learning Areas with Pictures */}
      <section id="school-montessori-areas" className="space-y-4">
        <div className="space-y-1">
          <div className="text-xs font-bold text-blue-700 tracking-wide">
            Montessori Method in Action
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold font-serif text-blue-950">
            Four Core Montessori Learning Pillars
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 max-w-3xl">
            Every classroom experience at {p.schoolName} blends genuine Montessori hands-on learning with warm teacher guidance so children understand deeply and enjoy coming to school every day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MONTESSORI_LEARNING_AREAS.map((area) => {
            const Icon = area.Icon;
            return (
              <article
                key={area.number}
                className={`${area.accent} border rounded-3xl overflow-hidden flex flex-col shadow-2xs`}
              >
                <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden relative">
                  <img
                    src={area.img}
                    alt={area.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>
                <div className="p-5 sm:p-6 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className={`flex items-center gap-2 text-xs font-bold ${area.numColor}`}>
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{area.number}. Montessori Pillar</span>
                    </div>
                    <h4 className="text-lg font-extrabold font-serif text-slate-900">
                      {area.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-900/10 text-xs font-semibold text-slate-800">
                    {area.skills}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Complete Features of a Montessori School */}
      <section id="school-montessori-features" className="space-y-4">
        <div className="space-y-1">
          <div className="text-xs font-bold text-teal-700 tracking-wide">
            Complete Early-Years Campus
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold font-serif text-blue-950">
            All Features of Our Montessori School
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 max-w-3xl">
            Designed thoughtfully for young children aged 3 to 11 so parents enjoy peace of mind and students thrive academically, socially, and morally.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {p.montessoriFeatures.map((feat, idx) => {
            const Icon = MONTESSORI_FEATURE_ICONS[idx % MONTESSORI_FEATURE_ICONS.length];
            const style = FEATURE_SURFACE_STYLES[idx % FEATURE_SURFACE_STYLES.length];
            return (
              <div
                key={feat.title}
                className={`${style.card} border rounded-2xl p-5 space-y-2.5`}
              >
                <div className={`w-10 h-10 rounded-xl ${style.icon} flex items-center justify-center shadow-2xs`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className={`text-sm font-bold ${style.title}`}>{feat.title}</h4>
                <p className="text-xs text-slate-700 leading-relaxed">{feat.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* A Day at Educare Montessori */}
      <section className="bg-white border border-sky-200 rounded-3xl p-6 sm:p-7 space-y-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sky-100 pb-3">
          <div>
            <h3 className="text-xl font-extrabold font-serif text-blue-950">
              A Happy Daily Routine at Educare
            </h3>
            <p className="text-xs text-slate-600">
              Balanced rhythm of Montessori work, literacy, play, manners, and Islamic values
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-800">
            <Clock className="w-4 h-4 text-blue-700" />
            <span>Morning Session · Mon–Sat</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {p.dailySchedule.map((slot) => (
            <div
              key={slot.time}
              className="bg-sky-50/50 border border-sky-200 rounded-2xl p-4 space-y-1.5"
            >
              <div className="text-xs font-extrabold text-teal-700 tabular-nums">
                {slot.time}
              </div>
              <div className="text-sm font-bold text-blue-950">{slot.title}</div>
              <p className="text-xs text-slate-700 leading-relaxed">{slot.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Educare is the Best & Unique Institute of This Area + Persuasive Parent Statements */}
      <section id="school-parent-statements" className="space-y-5">
        <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="space-y-1 max-w-3xl">
            <div className="text-xs font-bold text-amber-800 tracking-wide">
              Best &amp; Unique Institute in Ali Town, Notak
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold font-serif text-slate-900">
              What Makes Educare Stand Out in Our Community
            </h3>
            <p className="text-xs sm:text-sm text-slate-700">
              Four promises that encourage parents and families across Notak to choose Educare Kids Grammar School for their child’s most important foundation years.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {p.uniqueReasons.map((reason) => (
              <div
                key={reason.number}
                className="bg-white border border-amber-200 rounded-2xl p-5 space-y-2"
              >
                <div className="text-xs font-extrabold text-blue-700 tabular-nums">
                  {reason.number}
                </div>
                <h4 className="text-sm font-bold text-slate-900">{reason.title}</h4>
                <p className="text-xs text-slate-700 leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Persuasive Parent Statements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {p.parentStatements.map((item) => (
            <div
              key={item.headline}
              className="bg-white border border-sky-200 rounded-2xl p-6 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <Quote className="w-5 h-5 text-teal-600" />
                <h4 className="text-base font-extrabold font-serif text-blue-950">
                  {item.headline}
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {item.statement}
                </p>
              </div>
              <div className="pt-2.5 border-t border-slate-100 text-xs font-semibold text-teal-700">
                {item.note} · {p.schoolName}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
