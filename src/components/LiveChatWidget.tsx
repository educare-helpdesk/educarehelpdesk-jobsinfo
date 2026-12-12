import React, { useState, useRef, useEffect } from 'react';
import {
  MessageCircle,
  X,
  Send,
  Phone,
  ArrowRight,
  HelpCircle,
  CheckCircle2,
} from 'lucide-react';
import { HELPDESK_PHONE, HELPDESK_WHATSAPP } from '../data/aiouData';

interface LiveChatWidgetProps {
  onNavigateTab: (tab: string) => void;
  onOpenInquiry: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'advisor' | 'student';
  text: string;
  actionLabel?: string;
  actionTab?: string;
}

const QUICK_TOPICS = [
  {
    id: 'admissions',
    label: 'Admission Dates',
    reply:
      'AIOU Spring & Autumn admission schedules plus Revised PBCC / BISE Sargodha Matric 2027 dates (Single fee extended to Dec 21, 2026; Exam Mar 16; Result Jul 20, 2027) are updated in our Calendar and Board portals.',
    actionLabel: 'Open Academic Calendar',
    actionTab: 'academic-calendar',
  },
  {
    id: 'assignments',
    label: 'Solved Assignments',
    reply:
      'You can generate structured outlines with our AI Assignment Solver, browse solved assignment guides, or print 3-part barcode cover pages.',
    actionLabel: 'Open AI Solver',
    actionTab: 'ai-solver',
  },
  {
    id: 'bise',
    label: 'BISE Sargodha Fees',
    reply:
      'For Matric Annual Exam 2027 (starting 16-03-2027), single fee, QR challan rules, and proofread form guidelines are updated in the BISE Sargodha section.',
    actionLabel: 'Open BISE Sargodha',
    actionTab: 'bise-sargodha',
  },
  {
    id: 'english',
    label: 'Spoken English & Typing',
    reply:
      'Access Spoken English lessons, grammar rules, and voice practice by Instructor Nusrat Waqar, or practice WPM speed tests for PPSC & Clerk jobs.',
    actionLabel: 'Open Spoken English',
    actionTab: 'spoken-english',
  },
];

export const LiveChatWidget: React.FC<LiveChatWidgetProps> = ({
  onNavigateTab,
  onOpenInquiry,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'advisor',
      text: 'Assalam-o-Alaikum! Welcome to Educare Help Desk (03451291610). Pick a quick topic below or send your question directly to WhatsApp.',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSelectTopic = (topic: (typeof QUICK_TOPICS)[number]) => {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'student', text: topic.label },
      {
        id: `a-${Date.now() + 1}`,
        sender: 'advisor',
        text: topic.reply,
        actionLabel: topic.actionLabel,
        actionTab: topic.actionTab,
      },
    ]);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'student', text: trimmed },
      {
        id: `a-${Date.now() + 1}`,
        sender: 'advisor',
        text: `Got it! Click "Continue on WhatsApp" below to send "${trimmed}" directly to our student advisor at 03451291610.`,
      },
    ]);
    setInputText('');
  };

  const latestUserQuestion =
    [...messages].reverse().find((m) => m.sender === 'student')?.text ||
    'I need student support for AIOU / BISE Sargodha.';

  const whatsappUrl = `https://wa.me/${HELPDESK_WHATSAPP}?text=${encodeURIComponent(
    `Hello Educare Help Desk (03451291610), ${latestUserQuestion}`
  )}`;

  return (
    <div className="floating-actions fixed bottom-20 md:bottom-6 right-3 sm:right-6 z-40 flex flex-col items-end gap-2.5">
      {/* Chat Pop-up Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Educare Live Help and WhatsApp Chat"
          className="w-[calc(100vw-24px)] max-w-sm bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[75vh]"
        >
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-emerald-950 to-teal-900 text-white px-4 py-3.5 flex items-center justify-between border-b border-emerald-800">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 font-black">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold text-white truncate">
                  Educare Live Desk
                </h3>
                <p className="text-[11px] text-emerald-200 truncate">
                  WhatsApp &amp; Helpline · 03451291610
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-emerald-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close live chat widget"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Topic Chips */}
          <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap gap-1.5">
            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic.id}
                onClick={() => handleSelectTopic(topic)}
                className="px-2.5 py-1 rounded-lg bg-white hover:bg-emerald-50 text-slate-800 hover:text-emerald-900 border border-slate-200 text-[11px] font-bold transition-colors cursor-pointer"
              >
                {topic.label}
              </button>
            ))}
          </div>

          {/* Message Feed */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'student' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.sender === 'student'
                      ? 'bg-emerald-800 text-white font-medium'
                      : 'bg-white text-slate-800 border border-slate-200 shadow-2xs'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.actionTab && msg.actionLabel && (
                    <button
                      onClick={() => {
                        onNavigateTab(msg.actionTab!);
                        setIsOpen(false);
                      }}
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-800 hover:text-emerald-950 underline cursor-pointer"
                    >
                      <span>{msg.actionLabel}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Direct Action Strip */}
          <div className="px-3.5 py-2 bg-emerald-50/80 border-t border-emerald-100 flex items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-h-[38px] bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-3 py-1.5 rounded-xl inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Continue on WhatsApp</span>
            </a>
            <a
              href={`tel:${HELPDESK_PHONE}`}
              className="min-h-[38px] bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs px-3 py-1.5 rounded-xl inline-flex items-center justify-center gap-1 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call</span>
            </a>
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenInquiry();
              }}
              className="min-h-[38px] bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs px-2.5 py-1.5 rounded-xl border border-slate-300 inline-flex items-center justify-center cursor-pointer"
              title="Open Full Inquiry Form"
            >
              <HelpCircle className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Message Input */}
          <form
            onSubmit={handleSendMessage}
            className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about admission, fees, codes..."
              className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-base sm:text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <button
              type="submit"
              className="min-h-[42px] min-w-[42px] bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Launcher Button */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        aria-label={isOpen ? 'Close Live Chat & WhatsApp Widget' : 'Open Live Chat & WhatsApp Widget'}
        className="min-h-[46px] px-4 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white shadow-xl border-2 border-amber-300 inline-flex items-center gap-2 font-extrabold text-xs sm:text-sm transition-transform hover:scale-105 active:scale-95 cursor-pointer"
      >
        {isOpen ? (
          <>
            <X className="w-4 h-4 text-amber-300" />
            <span>Close Help</span>
          </>
        ) : (
          <>
            <MessageCircle className="w-4 h-4 text-amber-300" />
            <span className="hidden sm:inline">Live Chat &amp; WhatsApp</span>
            <span className="sm:hidden">Help</span>
          </>
        )}
      </button>
    </div>
  );
};
