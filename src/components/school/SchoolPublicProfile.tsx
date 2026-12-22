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

interface SchoolPublicProfileProps {
  onOpenOnlineAdmission?: () => void;
  showHeroBanner?: boolean;
}

const WHY_ICONS = [BookOpen, HeartHandshake, ShieldCheck, Sparkles];

export const SchoolPublicProfile: React.FC<SchoolPublicProfileProps> = ({
  onOpenOnlineAdmission,
  showHeroBanner = true,
}) => {
  const p = SCHOOL_OFFICIAL_PROFILE;

  return (
    <div className="space-y-6">
      {/* Official Campus Banner */}
      {showHeroBanner && (
        <section className="bg-white border border-slate-200 rounded-3xl overflow-hidden">
          <div className="bg-emerald-950 text-amber-300 text-center text-[11px] sm:text-xs font-bold tracking-wide px-4 py-2">
            {p.shortBannerText}
          </div>
          <div className="bg-slate-50 border-b border-slate-200">
            <img
              src={p.images.banner}
              alt="Educare Kids Grammar School Notak Official Banner"
              className="w-full h-auto max-h-[420px] object-contain mx-auto block"
            />
          </div>
          <div className="p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-bold text-emerald-800 tracking-wide">
                {p.groupName} · {p.mottoLine}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-serif text-slate-900">
                {p.schoolName}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {p.heroSummary}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {onOpenOnlineAdmission && (
                <button
                  type="button"
                  onClick={onOpenOnlineAdmission}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <FilePlus2 className="w-4 h-4 text-amber-300" />
                  <span>Online Admission Form</span>
                </button>
              )}
              <a
                href={p.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Admission on WhatsApp</span>
              </a>
              <a
                href={`tel:${p.phoneDisplay.replace(/[^0-9]/g, '')}`}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold inline-flex items-center gap-2 whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>Call {p.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Playgroup & Montessori Split */}
      <section className="bg-white border border-slate-200 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-span-5 bg-slate-100">
          <img
            src={p.images.playgroup}
            alt="Educare Kids Grammar School Playgroup student"
            className="w-full h-72 sm:h-80 lg:h-full object-cover object-top"
          />
        </div>
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            Playgroup &amp; Montessori
          </div>
          <h3 className="text-2xl font-extrabold font-serif text-slate-900">
            {p.earlyYearsTitle}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {p.earlyYearsDescription}
          </p>
          <div className="pt-1 border-t border-slate-100 text-xs text-slate-700">
            <span className="font-bold text-slate-900">Programs: </span>
            {p.earlyYearsTags.join(' · ')}
          </div>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {onOpenOnlineAdmission && (
              <button
                type="button"
                onClick={onOpenOnlineAdmission}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FilePlus2 className="w-4 h-4 text-amber-300" />
                <span>Apply for Early Years</span>
              </button>
            )}
            <a
              href={p.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <MapPin className="w-4 h-4 text-emerald-700" />
              <span>View Location ({p.location})</span>
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Educare */}
      <section className="space-y-3">
        <div className="space-y-1">
          <h3 className="text-xl font-extrabold font-serif text-slate-900">
            Why Choose Educare?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            We aim to give young learners a strong educational foundation through caring teaching, age-appropriate learning and positive character development.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {p.whyChoose.map((item, idx) => {
            const Icon = WHY_ICONS[idx % WHY_ICONS.length];
            return (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Programs & Classes */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-xl font-extrabold font-serif text-slate-900">
              Programs &amp; Classes
            </h3>
            <p className="text-xs text-slate-500">
              Structured learning progression from Playgroup through Grade 5
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-900">
            <GraduationCap className="w-4 h-4 text-emerald-700" />
            <span>Admissions Open</span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {p.programs.map((prog) => (
            <div
              key={prog.name}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1.5"
            >
              <div className="text-sm font-bold text-emerald-950">{prog.name}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{prog.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Fees, School Timings & Examination System */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-emerald-900">
            <Wallet className="w-5 h-5 text-emerald-700 shrink-0" />
            <h3 className="text-base font-bold">Fee Structure</h3>
          </div>
          <dl className="space-y-2 text-xs sm:text-sm divide-y divide-slate-100">
            <div className="flex items-center justify-between pt-1">
              <dt className="text-slate-600">Admission Fee</dt>
              <dd className="font-bold text-slate-900 tabular-nums">
                {formatCurrency(p.fees.admissionFee)}
              </dd>
            </div>
            <div className="flex items-center justify-between pt-2">
              <dt className="text-slate-600">Tuition Fee</dt>
              <dd className="font-bold text-emerald-800 tabular-nums">
                {formatCurrency(p.fees.tuitionFeeMonthly)} / month
              </dd>
            </div>
            <div className="flex items-center justify-between pt-2">
              <dt className="text-slate-600">Examination Fee</dt>
              <dd className="font-bold text-slate-900 tabular-nums">
                {formatCurrency(p.fees.examinationFee)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-emerald-900">
            <Clock className="w-5 h-5 text-emerald-700 shrink-0" />
            <h3 className="text-base font-bold">School Timings</h3>
          </div>
          <dl className="space-y-2 text-xs sm:text-sm divide-y divide-slate-100">
            <div className="flex items-center justify-between pt-1 gap-2">
              <dt className="text-slate-600">Regular Classes</dt>
              <dd className="font-bold text-slate-900 tabular-nums whitespace-nowrap">
                {p.timings.regularClasses}
              </dd>
            </div>
            <div className="flex items-center justify-between pt-2 gap-2">
              <dt className="text-slate-600">Pre-Classes</dt>
              <dd className="font-bold text-slate-900 tabular-nums whitespace-nowrap">
                {p.timings.preClasses}
              </dd>
            </div>
          </dl>
          <p className="text-xs text-slate-500 pt-1">
            Campus: <strong className="text-slate-800">{p.location}</strong>
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-emerald-900">
            <Award className="w-5 h-5 text-emerald-700 shrink-0" />
            <h3 className="text-base font-bold">Examination System</h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {p.examinationSystem}
          </p>
        </div>
      </section>

      {/* School Life & Montessori Activities */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl font-extrabold font-serif text-slate-900">
            School Life &amp; Montessori Activities
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Real moments from EduCare Kids Grammar School Notak — our pre-classes and Montessori learners explore concepts through colourful displays, recognition activities and hands-on classroom learning.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden">
          <img
            src={p.images.activities}
            alt="Educare Kids Grammar School activities"
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {p.galleryActivities.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="bg-slate-100 h-64 sm:h-72 overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-1">
                <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Admissions Open Bottom Call-to-Action & Group Info */}
      <section className="bg-emerald-950 text-white rounded-3xl p-6 sm:p-8 border border-emerald-800 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-2">
            <div className="text-xs font-bold text-amber-300 tracking-wide uppercase">
              Admissions Open · {p.location}
            </div>
            <h3 className="text-2xl font-extrabold font-serif">
              Give Your Child a Brighter Start
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              {p.admissionsCta}
            </p>
            <div className="text-xs text-emerald-200 pt-1">
              <strong>Programs:</strong> Playgroup • Montessori • Advanced Montessori • Pre-School • Nursery • Classes 1–5
            </div>
          </div>

          <div className="lg:col-span-5 bg-emerald-900/60 border border-emerald-700/60 rounded-2xl p-4 space-y-2 text-xs">
            <div className="flex justify-between gap-2">
              <span className="text-emerald-200">Admission Fee</span>
              <span className="font-bold text-white tabular-nums">{formatCurrency(p.fees.admissionFee)}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-emerald-200">Tuition Fee</span>
              <span className="font-bold text-amber-300 tabular-nums">{formatCurrency(p.fees.tuitionFeeMonthly)} / month</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-emerald-200">Examination Fee</span>
              <span className="font-bold text-white tabular-nums">{formatCurrency(p.fees.examinationFee)}</span>
            </div>
            <div className="border-t border-emerald-700/60 pt-2 flex justify-between gap-2">
              <span className="text-emerald-200">Regular Classes</span>
              <span className="font-semibold text-white tabular-nums">{p.timings.regularClasses}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-emerald-200">Pre-Classes</span>
              <span className="font-semibold text-white tabular-nums">{p.timings.preClasses}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-emerald-800/80">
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
            className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Admissions</span>
          </a>
          <a
            href={`tel:${p.phoneDisplay.replace(/[^0-9]/g, '')}`}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-amber-300" />
            <span>Call {p.phoneDisplay}</span>
          </a>
          <a
            href={p.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap"
          >
            <MapPin className="w-4 h-4 text-amber-300" />
            <span>View Location</span>
          </a>
          <a
            href={`mailto:${p.email}`}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap"
          >
            <Mail className="w-4 h-4 text-amber-300" />
            <span>{p.email}</span>
          </a>
          <a
            href={p.blogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-emerald-100 text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Official Page</span>
          </a>
        </div>

        <div className="text-[11px] text-emerald-200/80 flex flex-wrap items-center justify-between gap-2">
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
