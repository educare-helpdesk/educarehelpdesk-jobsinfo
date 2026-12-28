import React from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  FilePlus2,
  Clock,
  Wallet,
  Award,
  BookOpen,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Mail,
  ExternalLink,
  GraduationCap,
} from 'lucide-react';
import { SCHOOL_OFFICIAL_PROFILE, formatCurrency } from '../../types/schoolTypes';
import { MontessoriShowcaseSection } from './MontessoriShowcaseSection';
import { SchoolExtrasSection } from './SchoolExtrasSection';
import { PreClassesSyllabusSection } from './PreClassesSyllabusSection';

interface SchoolPublicProfileProps {
  onOpenOnlineAdmission?: () => void;
  showHeroBanner?: boolean;
}

const WHY_ICONS = [BookOpen, HeartHandshake, ShieldCheck, Sparkles];
const WHY_THEMES = [
  {
    card: 'bg-blue-50/70 border-blue-200',
    icon: 'bg-blue-600 text-white',
    title: 'text-blue-950',
  },
  {
    card: 'bg-emerald-50/70 border-emerald-200',
    icon: 'bg-emerald-600 text-white',
    title: 'text-emerald-950',
  },
  {
    card: 'bg-amber-50/80 border-amber-200',
    icon: 'bg-amber-500 text-slate-950',
    title: 'text-amber-950',
  },
  {
    card: 'bg-rose-50/70 border-rose-200',
    icon: 'bg-rose-600 text-white',
    title: 'text-rose-950',
  },
];

const PROGRAM_THEMES = [
  { card: 'bg-amber-50/70 border-amber-200', title: 'text-amber-950' },
  { card: 'bg-emerald-50/70 border-emerald-200', title: 'text-emerald-950' },
  { card: 'bg-teal-50/70 border-teal-200', title: 'text-teal-950' },
  { card: 'bg-sky-50/70 border-sky-200', title: 'text-sky-950' },
  { card: 'bg-indigo-50/70 border-indigo-200', title: 'text-indigo-950' },
];

export const SchoolPublicProfile: React.FC<SchoolPublicProfileProps> = ({
  onOpenOnlineAdmission,
  showHeroBanner = true,
}) => {
  const p = SCHOOL_OFFICIAL_PROFILE;

  return (
    <div className="space-y-6">
      {/* Official Campus Banner */}
      {showHeroBanner && (
        <section className="bg-white border border-sky-200 rounded-3xl overflow-hidden shadow-xs">
          <div className="bg-blue-700 bg-gradient-to-r from-blue-700 via-teal-600 to-emerald-600 text-amber-200 text-center text-xs font-bold tracking-wide px-4 py-2.5">
            {p.shortBannerText}
          </div>
          <div className="bg-sky-50/50 border-b border-sky-200">
            <img
              src={p.images.banner}
              alt="Educare Kids Grammar School Notak Official Banner"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[420px] object-contain mx-auto block"
            />
          </div>
          <div className="p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-bold text-blue-700 tracking-wide">
                {p.groupName} · {p.mottoLine}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-serif text-slate-900">
                {p.schoolName}
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {p.heroSummary}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {onOpenOnlineAdmission && (
                <button
                  type="button"
                  onClick={onOpenOnlineAdmission}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-blue-700 bg-gradient-to-r from-blue-700 to-teal-600 hover:from-blue-600 hover:to-teal-500 text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer shadow-xs"
                >
                  <FilePlus2 className="w-4 h-4 text-amber-300" />
                  <span>Online Admission Form</span>
                </button>
              )}
              <a
                href={p.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Admission on WhatsApp</span>
              </a>
              <a
                href={`tel:${p.phoneDisplay.replace(/[^0-9]/g, '')}`}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold inline-flex items-center gap-2 whitespace-nowrap shadow-xs"
              >
                <Phone className="w-4 h-4" />
                <span>Call {p.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Quick Section Jump Bar */}
      <nav
        aria-label="School profile sections"
        className="flex items-center gap-1.5 p-1.5 bg-white border border-sky-200 rounded-2xl overflow-x-auto scrollbar-none no-print"
      >
        {[
          { id: 'school-admission-advertisement', label: 'Admission Ad' },
          { id: 'school-mission-vision', label: 'Mission & Vision' },
          { id: 'school-montessori-areas', label: 'Montessori Pillars' },
          { id: 'school-montessori-features', label: 'School Features' },
          { id: 'school-pre-classes-syllabus', label: 'Pre-Classes Syllabus' },
          { id: 'school-fee-calculator', label: 'Fee Estimator' },
          { id: 'school-events-activities', label: 'Events & Sports' },
          { id: 'school-admission-checklist', label: 'Checklist' },
          { id: 'school-parent-faqs', label: 'FAQs' },
          { id: 'school-gallery', label: 'Campus Photos' },
        ].map((nav) => (
          <button
            key={nav.id}
            type="button"
            onClick={() => {
              document.getElementById(nav.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-sky-50/70 hover:bg-blue-700 text-blue-950 hover:text-white text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {nav.label}
          </button>
        ))}
      </nav>

      {/* Complete Montessori Features, Mission & Vision, Admission Advertisement, Parent Statements & Pictures */}
      <MontessoriShowcaseSection onOpenOnlineAdmission={onOpenOnlineAdmission} />

      {/* Playgroup & Montessori Split */}
      <section className="bg-gradient-to-br from-sky-50/70 via-white to-amber-50/60 border border-sky-200 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs">
        <div className="lg:col-span-5 bg-sky-100/60">
          <img
            src={p.images.playgroup}
            alt="Educare Kids Grammar School Playgroup student"
            referrerPolicy="no-referrer"
            className="w-full h-72 sm:h-80 lg:h-full object-cover object-top"
          />
        </div>
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
            Playgroup &amp; Montessori
          </div>
          <h3 className="text-2xl font-extrabold font-serif text-blue-950">
            {p.earlyYearsTitle}
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            {p.earlyYearsDescription}
          </p>
          <div className="pt-2 border-t border-sky-200/70 text-xs text-slate-800">
            <span className="font-bold text-blue-950">Programs: </span>
            {p.earlyYearsTags.join(' · ')}
          </div>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {onOpenOnlineAdmission && (
              <button
                type="button"
                onClick={onOpenOnlineAdmission}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FilePlus2 className="w-4 h-4 text-amber-300" />
                <span>Apply for Early Years</span>
              </button>
            )}
            <a
              href={p.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-4 py-2 rounded-xl bg-white hover:bg-sky-50 border border-sky-200 text-blue-900 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <MapPin className="w-4 h-4 text-rose-600" />
              <span>View Location ({p.location})</span>
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Educare */}
      <section className="space-y-3">
        <div className="space-y-1">
          <h3 className="text-xl font-extrabold font-serif text-blue-950">
            Why Choose Educare?
          </h3>
          <p className="text-xs sm:text-sm text-slate-700">
            We aim to give young learners a strong educational foundation through caring teaching, age-appropriate learning and positive character development.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {p.whyChoose.map((item, idx) => {
            const Icon = WHY_ICONS[idx % WHY_ICONS.length];
            const theme = WHY_THEMES[idx % WHY_THEMES.length];
            return (
              <div
                key={item.title}
                className={`${theme.card} border rounded-2xl p-5 space-y-2.5`}
              >
                <div className={`w-10 h-10 rounded-xl ${theme.icon} flex items-center justify-center shadow-2xs`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className={`text-sm font-bold ${theme.title}`}>{item.title}</h4>
                <p className="text-xs text-slate-700 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Programs & Classes */}
      <section id="school-programs-fees" className="bg-white border border-sky-200 rounded-3xl p-6 sm:p-7 space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sky-100 pb-3">
          <div>
            <h3 className="text-xl font-extrabold font-serif text-blue-950">
              Programs &amp; Classes
            </h3>
            <p className="text-xs text-slate-600">
              Structured learning progression from Playgroup through Grade 5
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700">
            <GraduationCap className="w-4 h-4 text-teal-600" />
            <span>Admissions Open</span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {p.programs.map((prog, idx) => {
            const theme = PROGRAM_THEMES[idx % PROGRAM_THEMES.length];
            return (
              <div
                key={prog.name}
                className={`${theme.card} border rounded-2xl p-4 space-y-1.5`}
              >
                <div className={`text-sm font-bold ${theme.title}`}>{prog.name}</div>
                <p className="text-xs text-slate-700 leading-relaxed">{prog.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Fees, School Timings & Examination System */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-emerald-950">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Wallet className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold">Fee Structure</h3>
          </div>
          <dl className="space-y-2 text-xs sm:text-sm divide-y divide-emerald-200/70">
            <div className="flex items-center justify-between pt-1">
              <dt className="text-slate-700">Admission Fee</dt>
              <dd className="font-bold text-slate-900 tabular-nums">
                {formatCurrency(p.fees.admissionFee)}
              </dd>
            </div>
            <div className="flex items-center justify-between pt-2">
              <dt className="text-slate-700">Tuition Fee</dt>
              <dd className="font-extrabold text-emerald-800 tabular-nums">
                {formatCurrency(p.fees.tuitionFeeMonthly)} / month
              </dd>
            </div>
            <div className="flex items-center justify-between pt-2">
              <dt className="text-slate-700">Examination Fee</dt>
              <dd className="font-bold text-slate-900 tabular-nums">
                {formatCurrency(p.fees.examinationFee)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="bg-sky-50/80 border border-sky-200 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-blue-950">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold">School Timings</h3>
          </div>
          <dl className="space-y-2 text-xs sm:text-sm divide-y divide-sky-200/70">
            <div className="flex items-center justify-between pt-1 gap-2">
              <dt className="text-slate-700">Regular Classes</dt>
              <dd className="font-bold text-blue-950 tabular-nums whitespace-nowrap">
                {p.timings.regularClasses}
              </dd>
            </div>
            <div className="flex items-center justify-between pt-2 gap-2">
              <dt className="text-slate-700">Pre-Classes</dt>
              <dd className="font-bold text-blue-950 tabular-nums whitespace-nowrap">
                {p.timings.preClasses}
              </dd>
            </div>
          </dl>
          <p className="text-xs text-slate-700 pt-1">
            Campus: <strong className="text-blue-950">{p.location}</strong>
          </p>
        </div>

        <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-amber-950">
            <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold">Examination System</h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {p.examinationSystem}
          </p>
        </div>
      </section>

      {/* School Life & Montessori Activities */}
      <section id="school-gallery" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl font-extrabold font-serif text-blue-950">
            School Life &amp; Montessori Activities
          </h3>
          <p className="text-xs sm:text-sm text-slate-700">
            Real moments from EduCare Kids Grammar School Notak — our pre-classes and Montessori learners explore concepts through colourful displays, recognition activities and hands-on classroom learning.
          </p>
        </div>

        <div className="bg-white border border-sky-200 rounded-3xl overflow-hidden shadow-xs">
          <img
            src={p.images.activities}
            alt="Educare Kids Grammar School activities"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {p.galleryActivities.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-sky-200 rounded-2xl overflow-hidden flex flex-col shadow-xs"
            >
              <div className="bg-sky-50 h-64 sm:h-72 overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-1">
                <h4 className="text-sm font-bold text-blue-950">{item.title}</h4>
                <p className="text-xs text-slate-700 leading-relaxed">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Complete Pre-Classes Syllabus (Playgroup, Montessori, Advanced Montessori, Nursery) */}
      <PreClassesSyllabusSection />

      {/* Interactive Fee Estimator, Co-Curricular Events, Document Checklist, Promises & Parent FAQs */}
      <SchoolExtrasSection onOpenOnlineAdmission={onOpenOnlineAdmission} />

      {/* Admissions Open Bottom Call-to-Action & Group Info */}
      <section className="bg-blue-900 bg-gradient-to-r from-blue-900 via-teal-800 to-emerald-800 text-white rounded-3xl p-6 sm:p-8 border border-blue-700 space-y-5 shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-2">
            <div className="text-xs font-bold text-amber-300 tracking-wide uppercase">
              Admissions Open · {p.location}
            </div>
            <h3 className="text-2xl font-extrabold font-serif text-white">
              Give Your Child a Brighter Start
            </h3>
            <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
              {p.admissionsCta}
            </p>
            <div className="text-xs text-amber-200 font-medium pt-1">
              <strong>Programs:</strong> Playgroup • Montessori • Advanced Montessori • Pre-School • Nursery • Classes 1–5
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/10 border border-white/20 rounded-2xl p-4 space-y-2 text-xs">
            <div className="flex justify-between gap-2">
              <span className="text-sky-100">Admission Fee</span>
              <span className="font-bold text-white tabular-nums">{formatCurrency(p.fees.admissionFee)}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-sky-100">Tuition Fee</span>
              <span className="font-bold text-amber-300 tabular-nums">{formatCurrency(p.fees.tuitionFeeMonthly)} / month</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-sky-100">Examination Fee</span>
              <span className="font-bold text-white tabular-nums">{formatCurrency(p.fees.examinationFee)}</span>
            </div>
            <div className="border-t border-white/20 pt-2 flex justify-between gap-2">
              <span className="text-sky-100">Regular Classes</span>
              <span className="font-semibold text-white tabular-nums">{p.timings.regularClasses}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-sky-100">Pre-Classes</span>
              <span className="font-semibold text-white tabular-nums">{p.timings.preClasses}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-white/20">
          {onOpenOnlineAdmission && (
            <button
              type="button"
              onClick={onOpenOnlineAdmission}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <FilePlus2 className="w-4 h-4" />
              <span>Fill Online Admission Form</span>
            </button>
          )}
          <a
            href={p.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Admissions</span>
          </a>
          <a
            href={`tel:${p.phoneDisplay.replace(/[^0-9]/g, '')}`}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-amber-300" />
            <span>Call {p.phoneDisplay}</span>
          </a>
          <a
            href={p.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap"
          >
            <MapPin className="w-4 h-4 text-amber-300" />
            <span>View Location</span>
          </a>
          <a
            href={`mailto:${p.email}`}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap"
          >
            <Mail className="w-4 h-4 text-amber-300" />
            <span>{p.email}</span>
          </a>
          <a
            href={p.blogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Official Page</span>
          </a>
        </div>

        <div className="text-xs text-sky-100 flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong>{p.groupName}</strong> · {p.groupTagline}
          </span>
          <span>
            {p.location} · {p.phoneDisplay} / {p.phoneAlt} · {p.email}
          </span>
        </div>
      </section>
    </div>
  );
};
