import { jsPDF } from 'jspdf';
import { BiseNoteSubject, BiseNoteChapter, NotesMedium } from '../data/biseNotesTypes';

function escapeHtml(text: string): string {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildChapterNotesHtml(
  subject: BiseNoteSubject,
  chapters: BiseNoteChapter[],
  medium: NotesMedium,
  instituteLabel = 'Educare Help Desk — BISE Sargodha Study Notes'
): string {
  const showEn = medium === 'both' || medium === 'english';
  const showUr = medium === 'both' || medium === 'urdu';
  const isPureUrdu = medium === 'urdu';

  const mediumBadge =
    medium === 'both'
      ? 'English & Urdu Medium (Bilingual)'
      : medium === 'english'
      ? 'English Medium'
      : 'Urdu Medium (اردو میڈیم)';

  const chaptersHtml = chapters
    .map((ch) => {
      const defsHtml = ch.definitions
        .map(
          (d) => `
          <div class="card">
            ${
              showEn
                ? `<div class="en-block">
                     <div class="term">${escapeHtml(d.termEn)}</div>
                     <div class="body">${escapeHtml(d.defEn)}</div>
                   </div>`
                : ''
            }
            ${
              showUr
                ? `<div class="ur-block" dir="rtl" lang="ur">
                     <div class="term-ur">${escapeHtml(d.termUr)}</div>
                     <div class="body-ur">${escapeHtml(d.defUr)}</div>
                   </div>`
                : ''
            }
            ${
              d.formula
                ? `<div class="formula" dir="ltr">Formula / Key Rule: <code>${escapeHtml(d.formula)}</code></div>`
                : ''
            }
          </div>
        `
        )
        .join('');

      const shortsHtml = ch.shortQuestions
        .map(
          (sq, idx) => `
          <div class="qa-item">
            ${
              showEn
                ? `<div class="en-block">
                     <div class="q-line">Q${idx + 1}. ${escapeHtml(sq.qEn)}</div>
                     <div class="a-line"><strong>Ans:</strong> ${escapeHtml(sq.aEn)}</div>
                   </div>`
                : ''
            }
            ${
              showUr
                ? `<div class="ur-block" dir="rtl" lang="ur">
                     <div class="q-line-ur">سوال ${idx + 1}: ${escapeHtml(sq.qUr)}</div>
                     <div class="a-line-ur"><strong>جواب:</strong> ${escapeHtml(sq.aUr)}</div>
                   </div>`
                : ''
            }
          </div>
        `
        )
        .join('');

      const longsHtml = ch.longQuestions
        .map(
          (lq, idx) => `
          <div class="qa-item">
            ${
              showEn
                ? `<div class="en-block">
                     <div class="q-line">Long Q${idx + 1}: ${escapeHtml(lq.qEn)} ${lq.marks ? `(${lq.marks} Marks)` : ''}</div>
                     <ul class="pts">${lq.aPointsEn.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
                   </div>`
                : ''
            }
            ${
              showUr
                ? `<div class="ur-block" dir="rtl" lang="ur">
                     <div class="q-line-ur">تفصیلی سوال ${idx + 1}: ${escapeHtml(lq.qUr)}</div>
                     <ul class="pts-ur">${lq.aPointsUr.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
                   </div>`
                : ''
            }
          </div>
        `
        )
        .join('');

      const letters = ['A', 'B', 'C', 'D'];
      const mcqsHtml = ch.mcqs
        .map(
          (m, idx) => `
          <div class="mcq-item">
            ${
              showEn
                ? `<div class="en-block">
                     <div class="q-line">${idx + 1}. ${escapeHtml(m.qEn)}</div>
                     <div class="opts">${m.optionsEn
                       .map((o, oi) => `<span>(${letters[oi]}) ${escapeHtml(o)}</span>`)
                       .join(' &nbsp;&nbsp; ')}</div>
                     <div class="ans-tag">Correct Answer: (${letters[m.correctIndex]}) ${escapeHtml(m.optionsEn[m.correctIndex])}</div>
                   </div>`
                : ''
            }
            ${
              showUr
                ? `<div class="ur-block" dir="rtl" lang="ur">
                     <div class="q-line-ur">${idx + 1}. ${escapeHtml(m.qUr)}</div>
                     <div class="opts-ur">${m.optionsUr
                       .map((o, oi) => `<span>(${letters[oi]}) ${escapeHtml(o)}</span>`)
                       .join(' &nbsp;&nbsp; ')}</div>
                     <div class="ans-tag-ur">درست جواب: (${letters[m.correctIndex]}) ${escapeHtml(m.optionsUr[m.correctIndex])}</div>
                   </div>`
                : ''
            }
          </div>
        `
        )
        .join('');

      return `
        <section class="chapter-block">
          <div class="chapter-hdr">
            ${showEn ? `<h2>Chapter ${ch.chapterNo}: ${escapeHtml(ch.titleEn)}</h2>` : ''}
            ${showUr ? `<h2 class="ur-title" dir="rtl" lang="ur">باب نمبر ${ch.chapterNo}: ${escapeHtml(ch.titleUr)}</h2>` : ''}
            <div class="meta">${escapeHtml(ch.boardWeightage)}</div>
          </div>
          ${showEn ? `<p class="summary">${escapeHtml(ch.summaryEn)}</p>` : ''}
          ${showUr ? `<p class="summary-ur" dir="rtl" lang="ur">${escapeHtml(ch.summaryUr)}</p>` : ''}

          <h3>${isPureUrdu ? 'اہم تعریفیں اور کلیات' : 'Key Definitions & Formulas'}</h3>
          ${defsHtml}

          <h3>${isPureUrdu ? 'مختصر سوالات مع جوابات' : 'Solved Short Questions'}</h3>
          ${shortsHtml}

          <h3>${isPureUrdu ? 'تفصیلی سوالات / مسائل' : 'Solved Long Questions & Key Outlines'}</h3>
          ${longsHtml}

          <h3>${isPureUrdu ? 'اہم معروضی سوالات (MCQs)' : 'Important Solved MCQs'}</h3>
          ${mcqsHtml}
        </section>
      `;
    })
    .join('<hr class="sep" />');

  return `<!DOCTYPE html>
<html lang="${isPureUrdu ? 'ur' : 'en'}">
<head>
  <meta charset="UTF-8" />
  <title>BISE Sargodha Class ${escapeHtml(subject.classLevel)} ${escapeHtml(subject.subjectEn)} Notes</title>
  <style>
    @page { size: A4; margin: 14mm; }
    body { font-family: 'Segoe UI', Tahoma, Arial, sans-serif; color: #0f172a; line-height: 1.5; font-size: 10.5pt; margin: 0; padding: 16px; }
    .doc-header { border: 2px solid #064e3b; padding: 12px 14px; border-radius: 6px; margin-bottom: 14px; text-align: center; }
    .doc-header h1 { margin: 0 0 4px 0; font-size: 14pt; color: #064e3b; }
    .doc-header .sub { font-size: 10pt; font-weight: bold; color: #334155; }
    .pairing { background: #f8fafc; border: 1px solid #cbd5e1; padding: 8px 10px; font-size: 9.5pt; margin-bottom: 14px; border-radius: 4px; }
    .chapter-hdr { background: #ecfdf5; border-bottom: 2px solid #065f46; padding: 8px 10px; margin-bottom: 8px; }
    .chapter-hdr h2 { margin: 0; font-size: 12.5pt; color: #064e3b; }
    .ur-title, .ur-block, .summary-ur { font-family: 'Jameel Noori Nastaleeq', 'Noto Naskh Arabic', 'Segoe UI', Tahoma, sans-serif; line-height: 1.95; }
    .meta { font-size: 9pt; color: #475569; margin-top: 3px; }
    h3 { font-size: 11pt; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px; margin: 14px 0 8px 0; }
    .card, .qa-item, .mcq-item { border: 1px solid #e2e8f0; border-radius: 4px; padding: 8px 10px; margin-bottom: 8px; page-break-inside: avoid; }
    .term, .q-line { font-weight: bold; color: #0f172a; }
    .term-ur, .q-line-ur { font-weight: bold; color: #064e3b; font-size: 11.5pt; }
    .ur-block { margin-top: 5px; padding-top: 5px; border-top: 1px dashed #e2e8f0; }
    .formula { margin-top: 6px; background: #fffbeb; border: 1px solid #fde68a; padding: 4px 8px; font-size: 9.5pt; font-family: Consolas, monospace; }
    .opts, .opts-ur { margin: 4px 0; font-size: 9.5pt; color: #334155; }
    .ans-tag, .ans-tag-ur { font-size: 9.5pt; font-weight: bold; color: #047857; }
    ul.pts, ul.pts-ur { margin: 4px 0 0 18px; padding: 0; }
    hr.sep { border: 0; border-top: 2px dashed #94a3b8; margin: 18px 0; page-break-before: always; }
    .footer { margin-top: 16px; border-top: 1px solid #cbd5e1; padding-top: 6px; font-size: 9pt; color: #475569; display: flex; justify-content: space-between; }
  </style>
</head>
<body>
  <div class="doc-header">
    <h1>${escapeHtml(instituteLabel)}</h1>
    <div class="sub">
      BISE Sargodha · Class ${escapeHtml(subject.classLevel)} · ${escapeHtml(subject.subjectEn)} (${escapeHtml(subject.subjectUr)}) · ${escapeHtml(mediumBadge)}
    </div>
  </div>
  <div class="pairing">
    ${showEn ? `<div><strong>Board Pairing & Marks (${subject.totalMarks} Marks):</strong> ${escapeHtml(subject.pairingSummaryEn)}</div>` : ''}
    ${showUr ? `<div class="ur-block" dir="rtl" lang="ur"><strong>بورڈ پیئرنگ و نمبر (${subject.totalMarks} نمبر):</strong> ${escapeHtml(subject.pairingSummaryUr)}</div>` : ''}
  </div>
  ${chaptersHtml}
  <div class="footer">
    <span>Educare Help Desk (Helpline: 03451291610) — BISE Sargodha 9th & 10th Notes</span>
    <span>English & Urdu Medium Study Resource</span>
  </div>
</body>
</html>`;
}

export function printBiseNotes(
  subject: BiseNoteSubject,
  chapters: BiseNoteChapter[],
  medium: NotesMedium
): void {
  const html = buildChapterNotesHtml(subject, chapters, medium);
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
    // Fallback
  }
  window.print();
}

export function downloadBiseNotesWord(
  subject: BiseNoteSubject,
  chapters: BiseNoteChapter[],
  medium: NotesMedium
): void {
  const html = buildChapterNotesHtml(subject, chapters, medium);
  const wordBlob = new Blob(['\ufeff', html], {
    type: 'application/msword;charset=utf-8',
  });
  const url = URL.createObjectURL(wordBlob);
  const link = document.createElement('a');
  const safeSubj = subject.subjectEn.replace(/[^a-zA-Z0-9]+/g, '_');
  const scopeTag = chapters.length === 1 ? `Ch${chapters[0].chapterNo}` : 'Complete';
  link.href = url;
  link.download = `BISE_Sargodha_${subject.classLevel}_${safeSubj}_${scopeTag}_Notes.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function downloadBiseNotesPdfEnglish(
  subject: BiseNoteSubject,
  chapters: BiseNoteChapter[]
): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = 210;
  const margin = 14;
  const maxW = pageWidth - margin * 2;
  let y = 15;

  const ensureSpace = (needed: number) => {
    if (y + needed > 282) {
      doc.addPage();
      y = 15;
    }
  };

  doc.setDrawColor(6, 78, 59);
  doc.setLineWidth(0.5);
  doc.rect(margin, 10, maxW, 18);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('EDUCARE HELP DESK — BISE SARGODHA STUDY NOTES', pageWidth / 2, 17, { align: 'center' });
  doc.setFontSize(9.5);
  doc.text(
    `Class ${subject.classLevel}  |  ${subject.subjectEn}  |  Total Marks: ${subject.totalMarks}`,
    pageWidth / 2,
    24,
    { align: 'center' }
  );
  y = 34;

  chapters.forEach((ch, chIdx) => {
    if (chIdx > 0) {
      doc.addPage();
      y = 16;
    }
    ensureSpace(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text(`Chapter ${ch.chapterNo}: ${ch.titleEn}`, margin, y);
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    const sumLines = doc.splitTextToSize(ch.summaryEn, maxW);
    doc.text(sumLines, margin, y);
    y += sumLines.length * 4 + 4;

    if (ch.definitions.length > 0) {
      ensureSpace(10);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('Key Definitions & Formulas', margin, y);
      y += 5;
      ch.definitions.forEach((d) => {
        const lines = doc.splitTextToSize(`${d.termEn}: ${d.defEn}${d.formula ? ` [${d.formula}]` : ''}`, maxW);
        ensureSpace(lines.length * 4.2 + 3);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.text(lines, margin, y);
        y += lines.length * 4.2 + 2;
      });
      y += 2;
    }

    if (ch.shortQuestions.length > 0) {
      ensureSpace(10);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('Solved Short Questions', margin, y);
      y += 5;
      ch.shortQuestions.forEach((sq, qi) => {
        const qLines = doc.splitTextToSize(`Q${qi + 1}. ${sq.qEn}`, maxW);
        const aLines = doc.splitTextToSize(`Ans: ${sq.aEn}`, maxW - 3);
        ensureSpace((qLines.length + aLines.length) * 4.2 + 3);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.text(qLines, margin, y);
        y += qLines.length * 4.2;
        doc.setFont('helvetica', 'normal');
        doc.text(aLines, margin + 3, y);
        y += aLines.length * 4.2 + 2;
      });
      y += 2;
    }

    if (ch.longQuestions.length > 0) {
      ensureSpace(10);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('Long Questions / Key Outlines', margin, y);
      y += 5;
      ch.longQuestions.forEach((lq, li) => {
        const qLines = doc.splitTextToSize(`${li + 1}. ${lq.qEn}`, maxW);
        ensureSpace(qLines.length * 4.3 + 4);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.text(qLines, margin, y);
        y += qLines.length * 4.3 + 1;
        doc.setFont('helvetica', 'normal');
        lq.aPointsEn.forEach((pt) => {
          const pLines = doc.splitTextToSize(`• ${pt}`, maxW - 4);
          ensureSpace(pLines.length * 4.2 + 1);
          doc.text(pLines, margin + 4, y);
          y += pLines.length * 4.2 + 1;
        });
        y += 2;
      });
    }

    if (ch.mcqs.length > 0) {
      const letters = ['A', 'B', 'C', 'D'];
      ensureSpace(10);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('Important Solved MCQs', margin, y);
      y += 5;
      ch.mcqs.forEach((m, mi) => {
        const mLines = doc.splitTextToSize(
          `${mi + 1}. ${m.qEn}  [Ans: (${letters[m.correctIndex]}) ${m.optionsEn[m.correctIndex]}]`,
          maxW
        );
        ensureSpace(mLines.length * 4.2 + 2);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.text(mLines, margin, y);
        y += mLines.length * 4.2 + 1.5;
      });
    }
  });

  const safeSubj = subject.subjectEn.replace(/[^a-zA-Z0-9]+/g, '_');
  const scopeTag = chapters.length === 1 ? `Ch${chapters[0].chapterNo}` : 'Complete';
  doc.save(`BISE_Sargodha_${subject.classLevel}_${safeSubj}_${scopeTag}_Notes_EN.pdf`);
}
