import {
  BoardDateSheetRow,
  GuessPaperSubject,
  TestSessionPhase,
  TestSessionScheduleRow,
} from '../data/punjabTestSessionData';

export type TestSessionMedium = 'both' | 'english' | 'urdu';

function escapeHtml(text: string): string {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function printHtmlViaIframe(html: string): void {
  try {
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document || iframe.contentDocument;
    if (doc) {
      doc.open();
      doc.write(html);
      doc.close();
      setTimeout(() => {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      }, 250);
      setTimeout(() => {
        if (document.body.contains(iframe)) {
          document.body.removeChild(iframe);
        }
      }, 5000);
      return;
    }
  } catch {
    // Fallback to standard window print if iframe injection fails
  }
  window.print();
}

export function downloadWordDoc(html: string, filename: string): void {
  const wordBlob = new Blob(['\ufeff', html], {
    type: 'application/msword;charset=utf-8',
  });
  const url = URL.createObjectURL(wordBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename.endsWith('.doc') ? filename : `${filename}.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

const PHASE_LABELS: Record<TestSessionPhase | 'all', string> = {
  all: 'Complete Test Series (Chapter-Wise + 1st Half + 2nd Half + Full Book)',
  'chapter-wise': 'Phase 1: Chapter-Wise Tests',
  'half-book-1': 'Phase 2: First Half Book Series',
  'half-book-2': 'Phase 3: Second Half Book Series',
  'full-book': 'Phase 4: Full Book Grand Send-Up Series',
};

const BASE_PRINT_STYLES = `
  @page { size: A4; margin: 12mm; }
  body { font-family: 'Segoe UI', Tahoma, Arial, sans-serif; color: #0f172a; line-height: 1.45; font-size: 10pt; margin: 0; padding: 14px; }
  .doc-header { border: 2px solid #064e3b; padding: 10px 14px; border-radius: 6px; margin-bottom: 12px; text-align: center; }
  .doc-header h1 { margin: 0 0 4px 0; font-size: 13.5pt; color: #064e3b; }
  .doc-header .sub { font-size: 9.5pt; font-weight: bold; color: #334155; }
  .notice-box { background: #ecfdf5; border: 1px solid #a7f3d0; padding: 8px 10px; font-size: 9pt; margin-bottom: 12px; border-radius: 4px; }
  h2 { font-size: 11.5pt; color: #064e3b; border-bottom: 2px solid #065f46; padding-bottom: 3px; margin: 14px 0 8px 0; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 14px; font-size: 9pt; }
  th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; vertical-align: top; }
  th { background: #f1f5f9; font-weight: bold; color: #0f172a; }
  .ur { font-family: 'Jameel Noori Nastaleeq', 'Noto Naskh Arabic', 'Segoe UI', Tahoma, sans-serif; direction: rtl; unicode-bidi: embed; line-height: 1.85; font-size: 10.5pt; color: #064e3b; }
  .card { border: 1px solid #cbd5e1; border-radius: 4px; padding: 8px 10px; margin-bottom: 8px; page-break-inside: avoid; }
  .q-en { font-weight: bold; color: #0f172a; }
  .meta { font-size: 8.5pt; color: #475569; margin-top: 2px; }
  .footer { margin-top: 14px; border-top: 1px solid #cbd5e1; padding-top: 6px; font-size: 8.5pt; color: #475569; display: flex; justify-content: space-between; }
`;

export function buildTestSessionScheduleHtml(
  classLevel: '9th' | '10th',
  phaseFilter: TestSessionPhase | 'all',
  medium: TestSessionMedium,
  scheduleRows: TestSessionScheduleRow[],
  dateSheetRows: BoardDateSheetRow[]
): string {
  const showEn = medium === 'both' || medium === 'english';
  const showUr = medium === 'both' || medium === 'urdu';

  const testRowsHtml = scheduleRows
    .map(
      (r) => `
      <tr>
        <td><strong>${escapeHtml(r.testCode)}</strong></td>
        <td>${escapeHtml(r.dateLabel)}<br /><span class="meta">${escapeHtml(r.dayLabel)}</span></td>
        <td>
          ${showEn ? `<strong>${escapeHtml(r.subject)}</strong>` : ''}
          ${showUr ? `<div class="ur">${escapeHtml(r.subjectUr)}</div>` : ''}
        </td>
        <td>
          ${showEn ? `<div>${escapeHtml(r.syllabusCoveredEn)}</div>` : ''}
          ${showUr ? `<div class="ur">${escapeHtml(r.syllabusCoveredUr)}</div>` : ''}
        </td>
        <td><strong>${r.marks}</strong><br /><span class="meta">${escapeHtml(r.duration)}</span></td>
      </tr>
    `
    )
    .join('');

  const dsRowsHtml = dateSheetRows
    .map(
      (d) => `
      <tr>
        <td><strong>${escapeHtml(d.dateLabel)}</strong></td>
        <td>${escapeHtml(d.dayLabel)}</td>
        <td>
          ${showEn ? `<strong>${escapeHtml(d.subjectEn)}</strong>` : ''}
          ${showUr ? `<div class="ur">${escapeHtml(d.subjectUr)}</div>` : ''}
        </td>
        <td>${escapeHtml(d.morningTime)}</td>
        <td>${escapeHtml(d.eveningTime)}</td>
        <td>${d.paperMarks}</td>
      </tr>
    `
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="${medium === 'urdu' ? 'ur' : 'en'}">
<head>
  <meta charset="UTF-8" />
  <title>Class ${escapeHtml(classLevel)} Test Session &amp; Punjab Board Date Sheet 2027</title>
  <style>${BASE_PRINT_STYLES}</style>
</head>
<body>
  <div class="doc-header">
    <h1>Educare Help Desk — Class ${escapeHtml(classLevel)} Test Session &amp; Date Sheet 2027</h1>
    <div class="sub">BISE Sargodha &amp; All Punjab Boards · ${escapeHtml(PHASE_LABELS[phaseFilter])}</div>
  </div>
  <div class="notice-box">
    <strong>PBCC Official Schedule (Dec 11, 2026):</strong> Single Fee Admission: 10-11-2026 to 21-12-2026 | Double Fee: 22-12-2026 to 28-12-2026 | Triple Fee: 29-12-2026 to 11-01-2027 | <strong>SSC Exam Start: 16-03-2027</strong> | <strong>10th Result: 20-07-2027</strong>
  </div>

  <h2>1. Class ${escapeHtml(classLevel)} Test Session Schedule</h2>
  <table>
    <thead>
      <tr>
        <th style="width:12%">Code</th>
        <th style="width:15%">Date &amp; Day</th>
        <th style="width:18%">Subject</th>
        <th style="width:41%">Syllabus Covered</th>
        <th style="width:14%">Marks / Time</th>
      </tr>
    </thead>
    <tbody>${testRowsHtml}</tbody>
  </table>

  <h2>2. Punjab Boards Class ${escapeHtml(classLevel)} Expected / Official SSC Date Sheet 2027</h2>
  <table>
    <thead>
      <tr>
        <th style="width:14%">Date</th>
        <th style="width:12%">Day</th>
        <th style="width:36%">Subject</th>
        <th style="width:14%">Morning</th>
        <th style="width:14%">Evening</th>
        <th style="width:10%">Marks</th>
      </tr>
    </thead>
    <tbody>${dsRowsHtml}</tbody>
  </table>

  <div class="footer">
    <span>Educare Help Desk (Helpline: 03451291610) — Punjab Boards Test Session Portal</span>
    <span>Prepared for BISE Sargodha &amp; All 9 Punjab BISEs</span>
  </div>
</body>
</html>`;
}

export function printTestSessionSchedule(
  classLevel: '9th' | '10th',
  phaseFilter: TestSessionPhase | 'all',
  medium: TestSessionMedium,
  scheduleRows: TestSessionScheduleRow[],
  dateSheetRows: BoardDateSheetRow[]
): void {
  const html = buildTestSessionScheduleHtml(
    classLevel,
    phaseFilter,
    medium,
    scheduleRows,
    dateSheetRows
  );
  printHtmlViaIframe(html);
}

export function downloadTestSessionScheduleWord(
  classLevel: '9th' | '10th',
  phaseFilter: TestSessionPhase | 'all',
  medium: TestSessionMedium,
  scheduleRows: TestSessionScheduleRow[],
  dateSheetRows: BoardDateSheetRow[]
): void {
  const html = buildTestSessionScheduleHtml(
    classLevel,
    phaseFilter,
    medium,
    scheduleRows,
    dateSheetRows
  );
  downloadWordDoc(html, `Punjab_Class_${classLevel}_Test_Session_DateSheet_2027.doc`);
}

export function buildGuessPaperHtml(
  guess: GuessPaperSubject,
  medium: TestSessionMedium
): string {
  const showEn = medium === 'both' || medium === 'english';
  const showUr = medium === 'both' || medium === 'urdu';

  const shortsHtml = guess.importantShortQuestions
    .map(
      (sq, idx) => `
      <div class="card">
        ${showEn ? `<div class="q-en">Q${idx + 1}. ${escapeHtml(sq.qEn)} <span class="meta">(${escapeHtml(sq.chapterRef)})</span></div>` : ''}
        ${showUr ? `<div class="ur">${idx + 1}. ${escapeHtml(sq.qUr)}</div>` : ''}
      </div>
    `
    )
    .join('');

  const longsHtml = guess.importantLongQuestions
    .map(
      (lq, idx) => `
      <div class="card">
        ${showEn ? `<div class="q-en">Long Q${idx + 1}. ${escapeHtml(lq.qEn)} <span class="meta">[${escapeHtml(lq.marksNote)}]</span></div>` : ''}
        ${showUr ? `<div class="ur">تفصیلی سوال ${idx + 1}: ${escapeHtml(lq.qUr)}</div>` : ''}
      </div>
    `
    )
    .join('');

  const mcqsHtml = guess.repeatedMcqHints
    .map(
      (m, idx) => `
      <div class="card">
        ${showEn ? `<div class="q-en">${idx + 1}. ${escapeHtml(m.statementEn)} &rarr; <u>${escapeHtml(m.answerEn)}</u></div>` : ''}
        ${showUr ? `<div class="ur">${idx + 1}. ${escapeHtml(m.statementUr)} &larr; <strong>${escapeHtml(m.answerUr)}</strong></div>` : ''}
      </div>
    `
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="${medium === 'urdu' ? 'ur' : 'en'}">
<head>
  <meta charset="UTF-8" />
  <title>Class ${escapeHtml(guess.classLevel)} ${escapeHtml(guess.subject)} Guess Paper 2027</title>
  <style>${BASE_PRINT_STYLES}</style>
</head>
<body>
  <div class="doc-header">
    <h1>Educare Help Desk — 2027 Guess Paper &amp; Most Important Questions</h1>
    <div class="sub">Class ${escapeHtml(guess.classLevel)} · ${escapeHtml(guess.subject)} (${escapeHtml(guess.subjectUr)}) · ${escapeHtml(guess.targetBoard)}</div>
  </div>

  <h2>Part I: Most Repeated Short Questions</h2>
  ${shortsHtml}

  <h2>Part II: Guaranteed Long Questions, Numericals &amp; Theorems</h2>
  ${longsHtml}

  <h2>Part III: High-Frequency Board MCQ Hints</h2>
  ${mcqsHtml}

  <div class="footer">
    <span>Educare Help Desk (Helpline: 03451291610) — Matric 2027 Guess Paper</span>
    <span>Exam Commencement: 16-03-2027</span>
  </div>
</body>
</html>`;
}

export function printGuessPaper(
  guess: GuessPaperSubject,
  medium: TestSessionMedium
): void {
  printHtmlViaIframe(buildGuessPaperHtml(guess, medium));
}

export function downloadGuessPaperWord(
  guess: GuessPaperSubject,
  medium: TestSessionMedium
): void {
  const safeSubj = guess.subject.replace(/[^a-zA-Z0-9]+/g, '_');
  downloadWordDoc(
    buildGuessPaperHtml(guess, medium),
    `BISE_Sargodha_${guess.classLevel}_${safeSubj}_Guess_Paper_2027.doc`
  );
}
