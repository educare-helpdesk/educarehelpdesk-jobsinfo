import React, { useState } from 'react';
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
  CheckCircle2,
  Shirt,
  LogIn,
  LogOut,
  AlertTriangle,
  Lock,
  Printer,
} from 'lucide-react';
import { SCHOOL_OFFICIAL_PROFILE, formatCurrency } from '../../types/schoolTypes';
import { MontessoriShowcaseSection } from './MontessoriShowcaseSection';
import { SchoolExtrasSection } from './SchoolExtrasSection';
import { PreClassesSyllabusSection } from './PreClassesSyllabusSection';
import { SchoolAutoSlideshow } from './SchoolAutoSlideshow';
import { SchoolProspectusModal } from './SchoolProspectusModal';

export interface SchoolOwnerAuthControls {
  onSignIn: () => void;
  signingIn: boolean;
  authError: string | null;
  signedInEmail: string | null;
  ownerEmail: string;
  onSignOut: () => void;
  isInIframe: boolean;
}

interface SchoolPublicProfileProps {
  onOpenOnlineAdmission?: () => void;
  showHeroBanner?: boolean;
  ownerAuth?: SchoolOwnerAuthControls;
  bottomLinksSlot?: React.ReactNode;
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
  ownerAuth,
  bottomLinksSlot,
}) => {
  const p = SCHOOL_OFFICIAL_PROFILE;
  const [activeJumpId, setActiveJumpId] = useState<string>('school-slideshow');
  const [prospectusOpen, setProspectusOpen] = useState<boolean>(false);

  const jumpItems = [
    { id: 'school-slideshow', label: 'Gallery Slideshow' },
    { id: 'school-prospectus', label: 'Prospectus' },
    { id: 'school-principal', label: 'Principal' },
    { id: 'school-admission-advertisement', label: 'Admission Ad' },
    { id: 'school-mission-vision', label: 'Mission & Vision' },
    { id: 'school-uniform', label: 'Uniform' },
    { id: 'school-montessori-areas', label: 'Montessori Pillars' },
    { id: 'school-montessori-features', label: 'School Features' },
    { id: 'school-learning-posters', label: 'Posters' },
    { id: 'school-pre-classes-syllabus', label: 'Pre-Classes Syllabus' },
    { id: 'school-fee-calculator', label: 'Fee Estimator' },
    { id: 'school-events-activities', label: 'Events & Sports' },
    { id: 'school-admission-checklist', label: 'Checklist' },
    { id: 'school-parent-faqs', label: 'FAQs' },
    { id: 'school-gallery', label: 'Campus Photos' },
  ];

  const handleJump = (id: string) => {
    setActiveJumpId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Attractive School Dashboard Header (Immediate Entry Point) */}
      {showHeroBanner && (
        <section className="bg-white border border-sky-200 rounded-3xl overflow-hidden shadow-md">
          <div className="bg-blue-900 bg-gradient-to-br from-blue-900 via-teal-800 to-emerald-800 text-white p-6 sm:p-8 lg:p-9 space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-4">
                  <img
                    src={p.images.logo}
                    alt="Educare Kids Grammar School Notak Official Logo"
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover bg-white ring-2 ring-amber-300 shadow-md shrink-0 block"
                  />
                  <div className="space-y-1 min-w-0">
                    <div className="text-xs font-semibold text-amber-300 tracking-wide">
                      {p.groupName} · {p.mottoLine}
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-white leading-tight [text-wrap:balance]">
                      {p.schoolName}
                    </h1>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-sky-100 leading-relaxed max-w-xl">
                  {p.heroSummary}
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-white p-1.5 rounded-2xl shadow-lg overflow-hidden">
                  <img
                    src={p.images.heroStrip}
                    alt="Educare Kids Grammar School Notak — Playgroup, Montessori, Pre-School, Nursery, and Classes 1–5 banner"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain rounded-xl block"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/15 no-print">
              {onOpenOnlineAdmission && (
                <button
                  type="button"
                  onClick={onOpenOnlineAdmission}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer shadow-xs"
                >
                  <FilePlus2 className="w-4 h-4" />
                  <span>Online Admission Form</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setProspectusOpen(true)}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-white hover:bg-sky-50 text-blue-950 text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer shadow-xs"
              >
                <BookOpen className="w-4 h-4 text-blue-700" />
                <span>School Prospectus</span>
              </button>
              <a
                href={p.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Admission on WhatsApp</span>
              </a>
              <a
                href={`tel:${p.phoneDisplay.replace(/[^0-9]/g, '')}`}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-amber-300" />
                <span className="tabular-nums">Call {p.phoneDisplay}</span>
              </a>
              {ownerAuth && (
                <button
                  type="button"
                  disabled={ownerAuth.signingIn}
                  onClick={ownerAuth.onSignIn}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-950/35 hover:bg-slate-950/55 text-white border border-white/30 text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <LogIn className="w-4 h-4 text-amber-300" />
                  <span>{ownerAuth.signingIn ? 'Signing in...' : 'Principal Sign In'}</span>
                </button>
              )}
            </div>

            {/* Optional Owner Auth Feedback Only When Relevant */}
            {ownerAuth && (ownerAuth.authError || ownerAuth.signedInEmail) && (
              <div className="space-y-2.5 pt-2 border-t border-white/20 no-print">
                {ownerAuth.authError && (
                  <div className="bg-amber-950/75 border border-amber-400/50 rounded-xl p-3 text-xs font-semibold text-amber-200 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
                    <span>{ownerAuth.authError}</span>
                  </div>
                )}
                {ownerAuth.signedInEmail && (
                  <div className="bg-rose-950/65 border border-rose-400/40 rounded-xl p-3 text-xs text-amber-100 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-start gap-2">
                      <Lock className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
                      <span>
                        Signed in as <strong>{ownerAuth.signedInEmail}</strong>. School records are restricted to <strong>{ownerAuth.ownerEmail}</strong>.
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={ownerAuth.onSignOut}
                      className="min-h-[34px] px-3 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
                {(ownerAuth.isInIframe || ownerAuth.authError) && typeof window !== 'undefined' && (
                  <div className="bg-white/10 border border-white/25 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <p className="text-xs text-sky-100">
                      Popup blocked inside the preview frame? Open in a full browser tab to sign in.
                    </p>
                    <a
                      href={window.location.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[36px] inline-flex items-center justify-center gap-1.5 bg-white hover:bg-sky-50 text-blue-950 font-bold px-3.5 py-1.5 rounded-lg text-xs whitespace-nowrap shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open in Full Window</span>
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 4-Column At-a-Glance School Dashboard Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-sky-100 bg-sky-50/45">
            <div className="p-4 sm:px-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium text-slate-600">Classes Offered</div>
                <div className="text-sm sm:text-base font-extrabold text-blue-950 tabular-nums">
                  Playgroup – Grade 5
                </div>
              </div>
            </div>

            <div className="p-4 sm:px-6 flex items-center gap-3 border-l border-sky-100 lg:border-l-0">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Wallet className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium text-slate-600">Monthly Tuition</div>
                <div className="text-sm sm:text-base font-extrabold text-emerald-800 tabular-nums">
                  {formatCurrency(p.fees.tuitionFeeMonthly)} / mo
                </div>
              </div>
            </div>

            <div className="p-4 sm:px-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium text-slate-600">School Timings</div>
                <div className="text-sm sm:text-base font-extrabold text-slate-900 tabular-nums">
                  {p.timings.regularClasses}
                </div>
                <div className="text-[11px] font-medium text-teal-700 tabular-nums">
                  Pre &amp; Fri: {p.timings.friday}
                </div>
              </div>
            </div>

            <div className="p-4 sm:px-6 flex items-center gap-3 border-l border-sky-100 lg:border-l-0">
              <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium text-slate-600">Main Campus</div>
                <div className="text-sm sm:text-base font-extrabold text-blue-950 truncate">
                  {p.location}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Auto-Playing Sequential School Picture Slideshow */}
      <SchoolAutoSlideshow />

      {/* Quick Section Jump Bar */}
      <nav
        aria-label="School profile sections"
        className="flex flex-wrap items-center gap-1.5 p-2 bg-white border border-sky-200 rounded-2xl shadow-2xs no-print"
      >
        {jumpItems.map((nav) => {
          const isActive = activeJumpId === nav.id;
          return (
            <button
              key={nav.id}
              type="button"
              onClick={() => handleJump(nav.id)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-blue-700 bg-gradient-to-r from-blue-700 to-teal-600 text-white shadow-2xs'
                  : 'bg-sky-50/80 hover:bg-sky-100 text-blue-950'
              }`}
            >
              {nav.label}
            </button>
          );
        })}
      </nav>

      {/* Official 8-Page School Prospectus Spotlight */}
      <section
        id="school-prospectus"
        className="bg-blue-900 bg-gradient-to-br from-blue-900 via-teal-800 to-emerald-800 text-white rounded-3xl p-6 sm:p-8 border border-blue-700 shadow-md no-print"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="text-xs font-bold text-amber-300 tracking-wide">
              Official Booklet · Session 2026–2027 · 8 Colorful Printable Pages
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-white leading-tight [text-wrap:balance]">
              {p.schoolName} — School Prospectus
            </h2>
            <p className="text-sm sm:text-base text-sky-100 leading-relaxed max-w-2xl">
              Explore our complete illustrated prospectus containing Principal Kiran Batool’s message, Mission &amp; Vision, Montessori pillars, all school features, Pre-Classes syllabus, phonics &amp; learning posters, campus gallery, official uniform, fee structure, and enrollment guide.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setProspectusOpen(true)}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer shadow-xs"
              >
                <BookOpen className="w-4 h-4" />
                <span>Open Full Prospectus (8 Pages)</span>
              </button>
              <button
                type="button"
                onClick={() => setProspectusOpen(true)}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <Printer className="w-4 h-4 text-amber-300" />
                <span>View &amp; Print PDF</span>
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${p.schoolName} — Official Prospectus (2026–2027)\nClasses: Playgroup – Grade 5 | Tuition: ${formatCurrency(p.fees.tuitionFeeMonthly)}/mo\nAddress: ${p.location} | Call/WhatsApp: ${p.phoneDisplay}\nView online: ${typeof window !== 'undefined' ? `${window.location.origin}/?tab=school-system` : p.blogUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Share Prospectus</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <button
              type="button"
              onClick={() => setProspectusOpen(true)}
              aria-label="Open full 8-page school prospectus"
              className="group w-full max-w-[270px] bg-white text-slate-900 rounded-2xl p-4 shadow-xl border-2 border-amber-300 text-center space-y-2.5 transition-transform hover:-translate-y-1 cursor-pointer"
            >
              <img
                src={p.images.logo}
                alt="Educare Kids Grammar School Notak Logo"
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-full object-cover mx-auto ring-2 ring-blue-700 block"
              />
              <div className="text-xs font-extrabold text-teal-700 tracking-wide">
                PROSPECTUS · 2026–2027
              </div>
              <div className="text-sm font-extrabold font-serif text-blue-950 leading-snug">
                {p.schoolName}
              </div>
              <div className="rounded-lg overflow-hidden border border-slate-200">
                <img
                  src={p.images.heroStrip}
                  alt="Prospectus preview banner"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain block"
                />
              </div>
              <div className="text-xs font-bold text-blue-700 group-hover:underline">
                Click to Read All 8 Pages →
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Principal's Message & Leadership Portrait */}
      <section
        id="school-principal"
        className="bg-white border border-emerald-200 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs"
      >
        <div className="lg:col-span-6 bg-emerald-50/50 p-3 sm:p-4 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-emerald-100">
          <img
            src={p.images.principal}
            alt="Principal Kiran Batool at Educare Kids Grammar School Notak"
            referrerPolicy="no-referrer"
            className="w-full h-auto max-h-[420px] object-contain rounded-2xl block"
          />
        </div>
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Leadership &amp; Guidance · {p.schoolName}
            </div>
            <h3 className="text-2xl font-extrabold font-serif text-blue-950">
              Message from Principal Kiran Batool
            </h3>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            Guided by Quaid-e-Azam’s golden motto of <strong>Faith, Unity, and Discipline</strong> and Allama Iqbal’s message of self-belief, we welcome every child into a warm, disciplined, and joyful campus where strong foundations and noble character grow side by side.
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            Our dedicated faculty combines child psychology, modern Montessori methods, and close parent communication so every student learns with curiosity, confidence, and pride.
          </p>
          <div className="pt-3 border-t border-emerald-100 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-emerald-900">Together for a Better Tomorrow</span>
            <span className="text-slate-600">{p.mottoLine}</span>
          </div>
        </div>
      </section>

      {/* Official Welcome Poster & Admissions Spotlight */}
      <section className="bg-white border border-emerald-200 rounded-3xl overflow-hidden shadow-xs">
        <div className="bg-blue-700 bg-gradient-to-r from-blue-700 via-teal-600 to-emerald-600 text-amber-200 text-center text-xs font-bold tracking-wide px-4 py-2">
          {p.shortBannerText}
        </div>
        <div className="bg-emerald-50/40 p-3 sm:p-5 flex items-center justify-center">
          <img
            src={p.images.banner}
            alt="Welcome to Educare Kids Grammar School Notak — Admissions Open"
            referrerPolicy="no-referrer"
            className="w-full h-auto max-h-[540px] object-contain mx-auto block rounded-2xl"
          />
        </div>
      </section>

      {/* Complete Montessori Features, Mission & Vision, Admission Advertisement, Parent Statements & Pictures */}
      <MontessoriShowcaseSection onOpenOnlineAdmission={onOpenOnlineAdmission} />

      {/* Official School Uniform Showcase */}
      <section
        id="school-uniform"
        className="bg-white border border-sky-200 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs"
      >
        <div className="lg:col-span-5 bg-slate-50 p-4 sm:p-5 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-sky-100">
          <img
            src={p.images.uniform}
            alt="Educare Kids Grammar School Notak student in official school uniform: black pant, white shirt, and green striped tie"
            referrerPolicy="no-referrer"
            className="w-full max-w-[360px] h-auto max-h-[480px] object-contain rounded-2xl shadow-2xs block"
          />
        </div>
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
              <Shirt className="w-4 h-4 shrink-0" />
              <span>Discipline &amp; Identity</span>
            </div>
            <h3 className="text-2xl font-extrabold font-serif text-blue-950">
              Official School Uniform
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Our neat and smart uniform reflects pride, cleanliness, and equality for every learner at {p.schoolName}.
            </p>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-800">
            {[
              { label: 'White Dress Shirt', detail: 'Clean, full-sleeve collared white shirt' },
              { label: 'Black Pant', detail: 'Smart tailored black formal trousers' },
              { label: 'Green Striped Tie', detail: 'Signature emerald green school tie' },
              { label: 'Black Belt & Polished Shoes', detail: 'Neat black buckle belt and black school shoes' },
            ].map((item) => (
              <li
                key={item.label}
                className="flex items-start gap-2.5 p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-100"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-blue-950">{item.label}:</strong>{' '}
                  <span className="text-slate-700 text-xs sm:text-sm">{item.detail}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-600 pt-1">
            Uniform guidance and winter sweater details are provided at the campus office ({p.location}) during admission.
          </p>
        </div>
      </section>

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
            <div className="flex items-center justify-between pt-2 gap-2">
              <dt className="text-slate-700">Friday</dt>
              <dd className="font-bold text-teal-800 tabular-nums whitespace-nowrap">
                {p.timings.friday}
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

      {/* Official Learning Posters & Study Tips */}
      <section id="school-learning-posters" className="space-y-4">
        <div className="space-y-1">
          <div className="text-xs font-bold text-teal-700 tracking-wide">
            Daily Visual Learning &amp; Study Habits
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold font-serif text-blue-950">
            Learning Posters &amp; Student Tips
          </h3>
          <p className="text-xs sm:text-sm text-slate-700">
            Engaging classroom visuals and practical study guidance shared regularly with students and parents at {p.schoolName}.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {p.learningPosters.map((poster) => (
            <article
              key={poster.title}
              className="bg-white border border-sky-200 rounded-3xl overflow-hidden flex flex-col shadow-xs"
            >
              <div className="bg-sky-50/50 p-3 flex items-center justify-center border-b border-sky-100">
                <img
                  src={poster.src}
                  alt={poster.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[520px] object-contain rounded-2xl block"
                />
              </div>
              <div className="p-5 space-y-1.5">
                <h4 className="text-base font-extrabold font-serif text-blue-950">
                  {poster.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {poster.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* School Life & Montessori Activities */}
      <section id="school-gallery" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl font-extrabold font-serif text-blue-950">
            School Life &amp; Montessori Classrooms
          </h3>
          <p className="text-xs sm:text-sm text-slate-700">
            Colorful, welcoming classrooms and learning corners at {p.schoolName} — designed so pre-classes and Montessori learners explore concepts through displays, numbers, reading, and joyful play.
          </p>
        </div>

        <article className="bg-white border border-sky-200 rounded-3xl overflow-hidden shadow-xs">
          <div className="bg-sky-50/50">
            <img
              src={p.images.activities}
              alt="Play, Learn and Grow Together colorful classroom wall mural"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[460px] object-contain mx-auto block"
            />
          </div>
          <div className="p-5 border-t border-sky-100">
            <h4 className="text-base font-extrabold font-serif text-blue-950">
              Play, Learn and Grow… Together!
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 mt-1">
              Bright, joyful wall murals create an encouraging atmosphere where every child feels excited to participate, play, and learn alongside friends.
            </p>
          </div>
        </article>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
              <div className="p-5 space-y-1 flex-1">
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

      {/* Optional Shareable Direct Links Slot */}
      {bottomLinksSlot}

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
            <div className="flex justify-between gap-2">
              <span className="text-sky-100">Friday</span>
              <span className="font-semibold text-amber-200 tabular-nums">{p.timings.friday}</span>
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

      {/* Full-Screen Colorful 8-Page Print-Ready Prospectus Viewer */}
      <SchoolProspectusModal
        isOpen={prospectusOpen}
        onClose={() => setProspectusOpen(false)}
        onOpenOnlineAdmission={onOpenOnlineAdmission}
      />
    </div>
  );
};
