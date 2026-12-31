import React, { useMemo, useState } from 'react';
import {
  Calculator,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FilePlus2,
  HelpCircle,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import { SCHOOL_OFFICIAL_PROFILE, formatCurrency } from '../../types/schoolTypes';

import sportsFunDayImg from '../../assets/images/montessori_sports_fun_day_1798431205377.jpg';
import artExhibitionImg from '../../assets/images/montessori_art_exhibition_1798431205375.jpg';

interface SchoolExtrasSectionProps {
  onOpenOnlineAdmission?: () => void;
}

const FEE_PROGRAMS = [
  'Playgroup',
  'Montessori',
  'Advanced Montessori',
  'Nursery / Pre-School',
  'Grade 1–5',
] as const;

const ANNUAL_EVENTS = [
  {
    season: 'Term 1',
    title: 'Welcome & Orientation Day',
    detail: 'Warm introduction for new families, classroom tours, and meeting your child’s class teacher.',
    card: 'bg-sky-50/70 border-sky-200',
    tagColor: 'text-blue-700',
  },
  {
    season: 'Weekly',
    title: 'Theme & Color Days',
    detail: 'Red, Green, Blue, and Fruit Days where early learners speak, share, and build vocabulary playfully.',
    card: 'bg-amber-50/80 border-amber-200',
    tagColor: 'text-amber-800',
  },
  {
    season: 'Term 1',
    title: 'Qirat, Naat & Islamic Week',
    detail: 'Gentle stage confidence through Surah recitation, daily Duas, greetings, and kindness stories.',
    card: 'bg-emerald-50/70 border-emerald-200',
    tagColor: 'text-emerald-800',
  },
  {
    season: 'Mid Year',
    title: 'Art, Craft & Science Exhibition',
    detail: 'Parents visit classrooms to see clay models, paintings, origami, and hands-on student projects.',
    card: 'bg-rose-50/70 border-rose-200',
    tagColor: 'text-rose-700',
  },
  {
    season: 'Winter',
    title: 'Annual Sports & Fun Day',
    detail: 'Safe outdoor relay games, ring toss, cheerful team spirit, and medals celebrating participation.',
    card: 'bg-teal-50/70 border-teal-200',
    tagColor: 'text-teal-800',
  },
  {
    season: 'Each Term',
    title: 'Parent-Teacher Meetings (PTM)',
    detail: 'One-on-one progress discussions covering reading, writing, behavior, attendance, and home support.',
    card: 'bg-indigo-50/70 border-indigo-200',
    tagColor: 'text-indigo-800',
  },
  {
    season: '14 August & Events',
    title: 'Cultural & National Celebrations',
    detail: 'Age-appropriate speeches, tableaus, and songs building pride, respect, and public speaking.',
    card: 'bg-emerald-50/70 border-emerald-200',
    tagColor: 'text-emerald-800',
  },
  {
    season: 'Year End',
    title: 'Result & Prize Distribution',
    detail: 'Honoring academic progress, best manners, full attendance, neat work, and joyful effort.',
    card: 'bg-amber-50/80 border-amber-200',
    tagColor: 'text-amber-800',
  },
];

const ADMISSION_CHECKLIST = [
  { id: 'bform', label: 'Child’s Birth Certificate or NADRA B-Form copy' },
  { id: 'cnic', label: 'Father / Guardian CNIC copy' },
  { id: 'photos', label: '4 recent passport-size photographs of the child' },
  { id: 'leaving', label: 'Previous School Certificate (for transfer students only)' },
  { id: 'contact', label: 'Active mobile / WhatsApp number for daily updates' },
  { id: 'visit', label: 'Plan a quick campus visit or submit the online form' },
];

const ENROLLMENT_STEPS = [
  {
    step: '01',
    title: 'Apply Online or Visit Campus',
    detail: 'Fill out the quick Online Admission Form or visit Ali Town, Notak to meet our team and tour the classrooms.',
  },
  {
    step: '02',
    title: 'Friendly Interaction & Document Check',
    detail: 'A relaxed, welcoming chat with your child to place them comfortably in the right class level.',
  },
  {
    step: '03',
    title: 'Fee Challan & Welcome to Class',
    detail: 'Receive your admission number, school timing schedule, and join your class with a big smile.',
  },
];

const PARENT_FAQS = [
  {
    q: 'What age is suitable for Playgroup, Montessori, and Nursery?',
    a: 'Playgroup typically welcomes toddlers from age 3+, Montessori covers ages 3.5 to 5, Advanced Montessori prepares ages 5 to 6, and Nursery / Grade 1–5 follow readiness-based placement. Visit campus for a friendly placement check.',
  },
  {
    q: 'What are the daily school timings?',
    a: 'Regular Classes run from 08:00 AM to 2:00 PM, Pre-Classes run from 08:00 AM to 12:00 PM, and Friday timings are 08:00 AM to 12:00 PM at our Ali Town, Notak campus.',
  },
  {
    q: 'How is the fee structure calculated?',
    a: 'Our fee structure is simple and transparent: Rs. 5,000 one-time admission fee, Rs. 1,500 monthly tuition fee, and Rs. 500 examination fee per term. Ask at the office for sibling enrollment guidance.',
  },
  {
    q: 'How is Educare different from ordinary rote-learning schools?',
    a: 'We pair authentic hands-on Montessori materials (practical life, sensorial blocks, movable alphabet, phonics) with structured grammar school reading, writing, and numeracy so children truly understand concepts without fear.',
  },
  {
    q: 'Are Islamic values and spoken English taught daily?',
    a: 'Yes. Every day begins with Dua and greetings, alongside Kalma, basic Nazra, respect for parents and elders, clean habits, Urdu adab, and confident spoken English practice.',
  },
  {
    q: 'How do parents stay updated on homework and progress?',
    a: 'Parents receive daily home diary notes, term-wise examination progress cards, regular Parent-Teacher Meetings (PTM), and direct WhatsApp/phone communication with the school office.',
  },
  {
    q: 'Can we visit the school before confirming admission?',
    a: 'Absolutely! Parents and guardians are warmly welcome to visit Ali Town, Notak during school hours or call / WhatsApp 0345-1291610 to schedule a short campus tour.',
  },
];

const PARENT_PROMISES = [
  'Safe, respectful, and bullying-free classroom atmosphere',
  'Zero harshness — positive encouragement and patience with every child',
  'Clean drinking water, hygienic rooms, and careful dispersal handover',
  'Honest academic feedback and regular communication with parents',
];

const STUDENT_VALUES = [
  'Arriving on time in a clean, neat school uniform with daily diary',
  'Speaking politely with teachers, classmates, and elders',
  'Caring for books, Montessori materials, and classroom cleanliness',
  'Practicing daily lessons, good manners, and honesty at home and school',
];

export const SchoolExtrasSection: React.FC<SchoolExtrasSectionProps> = ({
  onOpenOnlineAdmission,
}) => {
  const p = SCHOOL_OFFICIAL_PROFILE;

  // Interactive Fee Estimator State
  const [childrenCount, setChildrenCount] = useState(1);
  const [selectedProgram, setSelectedProgram] = useState<string>(FEE_PROGRAMS[1]);
  const [includeAdmission, setIncludeAdmission] = useState(true);
  const [includeExam, setIncludeExam] = useState(false);

  // Interactive Checklist State
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const feeSummary = useMemo(() => {
    const monthlyTuition = childrenCount * p.fees.tuitionFeeMonthly;
    const admissionTotal = includeAdmission ? childrenCount * p.fees.admissionFee : 0;
    const examTotal = includeExam ? childrenCount * p.fees.examinationFee : 0;
    return {
      monthlyTuition,
      admissionTotal,
      examTotal,
      firstMonthTotal: monthlyTuition + admissionTotal + examTotal,
    };
  }, [childrenCount, includeAdmission, includeExam, p.fees]);

  const checklistDoneCount = ADMISSION_CHECKLIST.filter((i) => checkedItems[i.id]).length;

  const feeWhatsAppMessage = `Assalam-o-Alaikum ${p.schoolName},\nI would like admission details for:\n• Program: ${selectedProgram}\n• Children: ${childrenCount}\n• Estimated Monthly Tuition: ${formatCurrency(feeSummary.monthlyTuition)}\n• Estimated Initial Total: ${formatCurrency(feeSummary.firstMonthTotal)}\nPlease share seat availability and campus visit timing.`;

  return (
    <div className="space-y-8">
      {/* Interactive Fee Estimator */}
      <section
        id="school-fee-calculator"
        className="bg-white border border-sky-200 rounded-3xl overflow-hidden shadow-xs"
      >
        <div className="bg-blue-900 bg-gradient-to-r from-blue-900 via-teal-800 to-emerald-800 text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold font-serif text-white">
                Interactive Fee Estimator
              </h3>
              <p className="text-xs text-sky-100">
                Plan your child’s admission and monthly budget using our official transparent rates
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-amber-300 whitespace-nowrap">
            No Hidden Charges
          </span>
        </div>

        <div className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="fee-program-select"
                className="block text-xs font-bold text-blue-950"
              >
                Preferred Class / Program
              </label>
              <select
                id="fee-program-select"
                value={selectedProgram}
                onChange={(e) => setSelectedProgram(e.target.value)}
                className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-sky-50/70 border border-sky-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {FEE_PROGRAMS.map((prog) => (
                  <option key={prog} value={prog}>
                    {prog}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-blue-950 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-teal-700" />
                <span>Number of Children</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setChildrenCount(num)}
                    className={`min-h-[42px] rounded-xl text-sm font-extrabold border transition-colors cursor-pointer tabular-nums ${
                      childrenCount === num
                        ? 'bg-blue-700 text-white border-blue-800 shadow-2xs'
                        : 'bg-sky-50/70 hover:bg-sky-100 text-blue-950 border-sky-200'
                    }`}
                  >
                    {num} {num === 1 ? 'Child' : 'Kids'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <label className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeAdmission}
                  onChange={(e) => setIncludeAdmission(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-blue-700"
                />
                <span className="text-xs sm:text-sm text-slate-800">
                  <strong>Include One-Time Admission Fee</strong> ({formatCurrency(p.fees.admissionFee)} per new student)
                </span>
              </label>

              <label className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeExam}
                  onChange={(e) => setIncludeExam(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-blue-700"
                />
                <span className="text-xs sm:text-sm text-slate-800">
                  <strong>Include Term Examination Fee</strong> ({formatCurrency(p.fees.examinationFee)} per student)
                </span>
              </label>
            </div>
          </div>

          <div className="lg:col-span-5 bg-sky-50/80 border border-sky-200 rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="text-xs font-bold text-teal-700">
                Estimate Summary · {selectedProgram}
              </div>
              <dl className="space-y-2 text-xs sm:text-sm divide-y divide-sky-200/80">
                <div className="flex items-center justify-between pt-1">
                  <dt className="text-slate-700">
                    Monthly Tuition ({childrenCount} × {formatCurrency(p.fees.tuitionFeeMonthly)})
                  </dt>
                  <dd className="font-bold text-slate-900 tabular-nums">
                    {formatCurrency(feeSummary.monthlyTuition)}
                  </dd>
                </div>
                {includeAdmission && (
                  <div className="flex items-center justify-between pt-2">
                    <dt className="text-slate-700">Admission Fee (One-Time)</dt>
                    <dd className="font-bold text-slate-900 tabular-nums">
                      {formatCurrency(feeSummary.admissionTotal)}
                    </dd>
                  </div>
                )}
                {includeExam && (
                  <div className="flex items-center justify-between pt-2">
                    <dt className="text-slate-700">Examination Fee (Term)</dt>
                    <dd className="font-bold text-slate-900 tabular-nums">
                      {formatCurrency(feeSummary.examTotal)}
                    </dd>
                  </div>
                )}
                <div className="flex items-center justify-between pt-3">
                  <dt className="font-extrabold text-blue-950">Estimated Initial Total</dt>
                  <dd className="text-xl font-extrabold text-blue-900 tabular-nums">
                    {formatCurrency(feeSummary.firstMonthTotal)}
                  </dd>
                </div>
              </dl>
              <p className="text-xs text-slate-600 leading-relaxed">
                Ongoing monthly tuition after admission is{' '}
                <strong className="text-emerald-800 tabular-nums">
                  {formatCurrency(feeSummary.monthlyTuition)} / month
                </strong>
                . {childrenCount > 1 ? 'Ask the school office about sibling guidance during your visit.' : 'Books, uniform, and stationery details are shared directly at the campus office.'}
              </p>
            </div>

            <div className="flex flex-col gap-2 no-print">
              <a
                href={`https://wa.me/923451291610?text=${encodeURIComponent(feeWhatsAppMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm Fee on WhatsApp</span>
              </a>
              {onOpenOnlineAdmission && (
                <button
                  type="button"
                  onClick={onOpenOnlineAdmission}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-600 text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FilePlus2 className="w-4 h-4 text-amber-300" />
                  <span>Proceed to Admission Form</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Co-Curricular Life & Annual Events with Photos */}
      <section id="school-events-activities" className="space-y-4">
        <div className="space-y-1">
          <div className="text-xs font-bold text-rose-700 tracking-wide flex items-center gap-1.5">
            <CalendarDays className="w-4 h-4 shrink-0" />
            <span>Beyond the Classroom</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold font-serif text-blue-950">
            Co-Curricular Activities &amp; Annual Events
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 max-w-3xl">
            At {p.schoolName}, children build confidence on stage, joy in sports, creativity in exhibitions, and teamwork through year-round school celebrations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <article className="bg-white border border-sky-200 rounded-3xl overflow-hidden shadow-2xs flex flex-col">
            <div className="aspect-[4/3] bg-sky-50 overflow-hidden">
              <img
                src={sportsFunDayImg}
                alt="Students enjoying outdoor relay games and ring toss at annual sports and fun day"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 space-y-1.5">
              <div className="text-xs font-bold text-teal-700">Physical Fitness &amp; Teamwork</div>
              <h4 className="text-base font-extrabold font-serif text-blue-950">
                Annual Sports &amp; Fun Day
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Safe outdoor games, cheerful races, and team challenges help young learners build stamina, sportsmanship, and joyful friendships.
              </p>
            </div>
          </article>

          <article className="bg-white border border-sky-200 rounded-3xl overflow-hidden shadow-2xs flex flex-col">
            <div className="aspect-[4/3] bg-amber-50 overflow-hidden">
              <img
                src={artExhibitionImg}
                alt="Students proudly presenting handmade clay models and paintings to parents at the school exhibition"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 space-y-1.5">
              <div className="text-xs font-bold text-rose-700">Creativity &amp; Parent Pride</div>
              <h4 className="text-base font-extrabold font-serif text-blue-950">
                Art, Craft &amp; Science Exhibitions
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Students present clay models, drawings, and craft displays directly to parents—nurturing public speaking, curiosity, and pride in their work.
              </p>
            </div>
          </article>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {ANNUAL_EVENTS.map((ev) => (
            <div key={ev.title} className={`${ev.card} border rounded-2xl p-4 space-y-1.5`}>
              <div className={`text-xs font-bold ${ev.tagColor}`}>{ev.season}</div>
              <h4 className="text-sm font-bold text-slate-900">{ev.title}</h4>
              <p className="text-xs text-slate-700 leading-relaxed">{ev.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Step Enrollment Process & Interactive Document Checklist */}
      <section
        id="school-admission-checklist"
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
      >
        <div className="lg:col-span-6 bg-white border border-sky-200 rounded-3xl p-6 space-y-4 shadow-2xs flex flex-col justify-between">
          <div className="space-y-4">
            <div className="space-y-1">
              <div className="text-xs font-bold text-blue-700">Simple Admission Process</div>
              <h3 className="text-xl font-extrabold font-serif text-blue-950">
                3 Easy Steps to Enroll Your Child
              </h3>
            </div>

            <div className="space-y-3">
              {ENROLLMENT_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="bg-sky-50/60 border border-sky-200 rounded-2xl p-4 flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-700 text-amber-300 font-extrabold text-xs flex items-center justify-center shrink-0 tabular-nums">
                    {s.step}
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-sm font-bold text-blue-950">{s.title}</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">{s.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {onOpenOnlineAdmission && (
            <button
              type="button"
              onClick={onOpenOnlineAdmission}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer no-print"
            >
              <FilePlus2 className="w-4 h-4" />
              <span>Start Step 1: Fill Online Form</span>
            </button>
          )}
        </div>

        <div className="lg:col-span-6 bg-emerald-50/70 border border-emerald-200 rounded-3xl p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                  <ClipboardList className="w-4 h-4 shrink-0" />
                  <span>Parent Readiness Tool</span>
                </div>
                <h3 className="text-xl font-extrabold font-serif text-emerald-950">
                  Admission Document Checklist
                </h3>
              </div>
              <span className="text-xs font-extrabold text-emerald-900 tabular-nums whitespace-nowrap pt-1">
                {checklistDoneCount} / {ADMISSION_CHECKLIST.length} Ready
              </span>
            </div>

            <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all duration-200"
                style={{ width: `${(checklistDoneCount / ADMISSION_CHECKLIST.length) * 100}%` }}
              />
            </div>

            <div className="space-y-2">
              {ADMISSION_CHECKLIST.map((item) => {
                const checked = Boolean(checkedItems[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setCheckedItems((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className={`w-full text-left p-3 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer ${
                      checked
                        ? 'bg-emerald-600 text-white border-emerald-700'
                        : 'bg-white hover:bg-emerald-50 text-slate-800 border-emerald-200'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                        checked
                          ? 'bg-amber-400 border-amber-300 text-slate-950'
                          : 'bg-white border-slate-300'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <span className={`text-xs sm:text-sm font-medium ${checked ? 'line-through opacity-95' : ''}`}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1 no-print">
            <span className="text-xs text-emerald-900 font-semibold">
              {checklistDoneCount === ADMISSION_CHECKLIST.length
                ? 'All set! You are ready to apply.'
                : 'Tap each item as you prepare your file.'}
            </span>
            {checklistDoneCount > 0 && (
              <button
                type="button"
                onClick={() => setCheckedItems({})}
                className="min-h-[34px] px-3 py-1 rounded-lg bg-white hover:bg-slate-50 border border-emerald-200 text-emerald-900 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* School Promises & Student Code of Values */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-sky-50/70 border border-sky-200 rounded-3xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-blue-950">
            <div className="w-9 h-9 rounded-xl bg-blue-700 text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold font-serif">Our Promise to Every Parent</h3>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            {PARENT_PROMISES.map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-amber-950">
            <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
              <Star className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold font-serif">Student Habits We Nurture</h3>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            {STUDENT_VALUES.map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Parent FAQ Accordion */}
      <section
        id="school-parent-faqs"
        className="bg-white border border-sky-200 rounded-3xl p-6 sm:p-7 space-y-4 shadow-2xs"
      >
        <div className="space-y-1">
          <div className="text-xs font-bold text-teal-700 flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>Questions Parents Often Ask</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold font-serif text-blue-950">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
          {PARENT_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="bg-white">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
                  className={`w-full px-4 sm:px-5 py-3.5 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isOpen ? 'bg-sky-50 text-blue-950' : 'hover:bg-slate-50 text-slate-900'
                  }`}
                >
                  <span className="text-xs sm:text-sm font-bold">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-blue-700 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 py-3.5 bg-sky-50/40 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-200">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
