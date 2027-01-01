import React from 'react';
import { HELPDESK_PHONE, HELPDESK_PHONE_ALT, HELPDESK_WHATSAPP, HELPDESK_EMAIL, HELPDESK_LOCATION, AIOU_OFFICIAL_FACEBOOK_URL } from '../data/aiouData';
import { GraduationCap, Phone, MessageCircle, Heart } from 'lucide-react';
import {
  ADMISSION_FORM_TAB,
  SCHOOL_SYSTEM_TAB,
  buildPortalTabHref,
} from '../utils/portalLinks';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  const whatsappUrl = `https://wa.me/${HELPDESK_WHATSAPP}?text=${encodeURIComponent("Hello Educare Help Desk, I need help.")}`;

  return (
    <footer className="bg-slate-900 bg-gradient-to-b from-slate-900 via-blue-950 to-slate-950 text-slate-100 border-t-4 border-amber-400 text-xs mt-12">
      {/* Upper Helpline Strip */}
      <div className="bg-blue-900 bg-gradient-to-r from-blue-900 via-teal-800 to-emerald-800 border-b border-white/15 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-full bg-white border border-amber-400 p-0.5 shrink-0 overflow-hidden">
              <img
                src="/assets/aistudio/Educare_Help_Desk_Education_Badge_1852c3bc.png"
                alt="Educare Help Desk Official Badge"
                className="w-full h-full object-contain rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-bold text-slate-100 text-sm">
              Educare Help Desk &amp; Educare Kids Grammar School Notak · Complete Education Portal
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={`tel:${HELPDESK_PHONE}`}
              className="min-h-[40px] bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold px-3.5 py-2 rounded-lg flex items-center gap-1.5 text-xs transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-slate-950" />
              <span>Call: {HELPDESK_PHONE}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-3.5 py-2 rounded-lg flex items-center gap-1.5 text-xs transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-300" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="space-y-3 md:col-span-1">
          <div className="rounded-2xl overflow-hidden bg-white p-3 border border-amber-400/60 shadow-md flex items-center justify-center max-w-[200px]">
            <img
              src="/assets/aistudio/Educare_Help_Desk_Education_Badge_1852c3bc.png"
              alt="Educare Help Desk Official Crest Emblem"
              className="w-32 h-32 object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-sky-100 leading-relaxed text-xs">
            Educare Kids Grammar School Notak (Playgroup–Grade 5) &amp; student support center ({HELPDESK_LOCATION} &amp; online) for AIOU, BISE Sargodha, Punjab Boards Paper Maker, Spoken English, Typing &amp; Career Guidance.
          </p>
          <div className="font-bold text-amber-300 text-xs space-y-0.5 tabular-nums">
            <div>Helpline: {HELPDESK_PHONE} / {HELPDESK_PHONE_ALT}</div>
            <div className="text-teal-200 font-semibold">{HELPDESK_EMAIL}</div>
            <div className="text-sky-200 font-medium text-[11px] pt-1">
              Regular: 08:00 AM–2:00 PM · Pre &amp; Fri: 08:00 AM–12:00 PM
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-xs font-extrabold text-amber-300 uppercase tracking-wider">Board &amp; University Portals</h4>
          <ul className="space-y-1.5 text-xs text-slate-100">
            <li>
              <a
                href={buildPortalTabHref(SCHOOL_SYSTEM_TAB)}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                    e.preventDefault();
                    setActiveTab(SCHOOL_SYSTEM_TAB);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="hover:text-amber-300 font-bold text-amber-300"
              >
                Educare Kids Grammar School System Notak
              </a>
            </li>
            <li>
              <a
                href={buildPortalTabHref(ADMISSION_FORM_TAB)}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                    e.preventDefault();
                    setActiveTab(ADMISSION_FORM_TAB);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="hover:text-amber-300 font-bold text-emerald-300"
              >
                Online Admission Form (EKGS Notak)
              </a>
            </li>
            <li><button onClick={() => setActiveTab('forms-download')} className="hover:text-amber-300 font-semibold text-teal-200 cursor-pointer">Forms &amp; NOC Download Desk</button></li>
            <li><button onClick={() => setActiveTab('academic-calendar')} className="hover:text-amber-300 font-semibold text-sky-200 cursor-pointer">Academic Calendar (2026–2027)</button></li>
            <li><button onClick={() => setActiveTab('academic-updates')} className="hover:text-amber-300 font-semibold text-rose-200 cursor-pointer">Academic Updates &amp; News Hub</button></li>
            <li><button onClick={() => setActiveTab('bise-sargodha')} className="hover:text-amber-300 font-semibold text-amber-200 cursor-pointer">BISE Sargodha Portal (Matric/Inter)</button></li>
            <li><button onClick={() => setActiveTab('jobs')} className="hover:text-amber-300 font-semibold text-emerald-200 cursor-pointer">Punjab Jobs &amp; Govt Notifications</button></li>
            <li><button onClick={() => setActiveTab('exam-countdown')} className="hover:text-amber-300 cursor-pointer">Exam Countdown Timer</button></li>
            <li><button onClick={() => { setActiveTab('aiou-hub'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-amber-300 font-bold text-emerald-300 cursor-pointer">AIOU Admissions, Results &amp; Notices</button></li>
            <li><button onClick={() => setActiveTab('programs')} className="hover:text-amber-300 cursor-pointer">AIOU Programs (Matric to PhD)</button></li>
            <li><button onClick={() => setActiveTab('portals')} className="hover:text-amber-300 cursor-pointer">CMS &amp; LMS Official Links</button></li>
            <li>
              <a
                href={AIOU_OFFICIAL_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-300 font-semibold text-blue-300"
              >
                AIOU Official Facebook Page
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-xs font-extrabold text-amber-300 uppercase tracking-wider">Quick Tools &amp; Guides</h4>
          <ul className="space-y-1.5 text-xs text-slate-100">
            <li><button onClick={() => setActiveTab('about-desk')} className="hover:text-amber-300 font-semibold text-amber-200 cursor-pointer">About Educare</button></li>
            <li><button onClick={() => setActiveTab('spoken-english')} className="hover:text-amber-300 font-semibold text-amber-200 cursor-pointer">Spoken English &amp; Grammar</button></li>
            <li><button onClick={() => setActiveTab('typing-test')} className="hover:text-amber-300 font-semibold text-emerald-200 cursor-pointer">Typing Speed Test &amp; Notes</button></li>
            <li><button onClick={() => setActiveTab('faqs')} className="hover:text-amber-300 font-semibold text-sky-200 cursor-pointer">AIOU &amp; Exam FAQs</button></li>
            <li><button onClick={() => setActiveTab('ai-solver')} className="hover:text-amber-300 cursor-pointer">AI Assignment Solver</button></li>
            <li><button onClick={() => setActiveTab('solved-assignments')} className="hover:text-amber-300 cursor-pointer">Solved Assignments Catalog</button></li>
            <li><button onClick={() => setActiveTab('paper-maker')} className="hover:text-amber-300 font-semibold text-amber-200 cursor-pointer">Punjab Boards Paper Maker (9th–12th)</button></li>
            <li><button onClick={() => setActiveTab('bise-notes')} className="hover:text-amber-300 font-semibold text-emerald-200 cursor-pointer">BISE 9th &amp; 10th Notes (EN/اردو)</button></li>
            <li><button onClick={() => setActiveTab('test-session')} className="hover:text-amber-300 font-semibold text-sky-200 cursor-pointer">Punjab Test Session 2027</button></li>
            <li><button onClick={() => setActiveTab('scholarships')} className="hover:text-amber-300 cursor-pointer">Student Scholarships</button></li>
            <li><button onClick={() => setActiveTab('schemes')} className="hover:text-amber-300 cursor-pointer">CM Punjab Schemes &amp; PEF</button></li>
            <li><button onClick={() => setActiveTab('cover-page')} className="hover:text-amber-300 cursor-pointer">Assignment Cover Page Maker</button></li>
            <li><button onClick={() => setActiveTab('fee-calculator')} className="hover:text-amber-300 cursor-pointer">Fee Estimator</button></li>
            <li><button onClick={() => setActiveTab('portals')} className="hover:text-amber-300 cursor-pointer">CMS &amp; AAGHI LMS Portals</button></li>
            <li><button onClick={() => setActiveTab('student-sheet')} className="hover:text-amber-300 font-semibold text-emerald-200 cursor-pointer">Students Detail Sheet (Owner)</button></li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-xs font-extrabold text-amber-300 uppercase tracking-wider">Direct Support</h4>
          <p className="text-sky-100 text-xs leading-relaxed">
            Call or message Educare Help Desk at <strong className="text-white">03451291610</strong> for instant help regarding solved assignments, roll number slips, tutor address, and assignment deadlines.
          </p>
          <div className="pt-2">
            <a
              href={`tel:${HELPDESK_PHONE}`}
              className="inline-block bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold px-4 py-2 rounded-lg text-xs"
            >
              Call 03451291610
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 py-4 px-4 text-center text-sky-100 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© {new Date().getFullYear()} Educare Help Desk &amp; Educare Kids Grammar School Notak ({HELPDESK_PHONE} / {HELPDESK_PHONE_ALT}).</p>
          <p className="flex items-center gap-1">
            <span>{HELPDESK_LOCATION} · Learn, Grow &amp; Succeed</span>
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
          </p>
        </div>
      </div>
    </footer>
  );
};
