import { jsPDF } from 'jspdf';
import { GeneratedPaperData } from '../data/punjabPaperBank';

export interface PaperRenderOptions {
  mcqColumns: 1 | 2;
  includeBubbleSheet: boolean;
  includeAnswerKey: boolean;
  showHeaderRollSlip: boolean;
  fontSizePt: 10 | 11 | 12;
}

function escapeHtml(input: string): string {
  return String(input || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function containsUrdu(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text);
}

export function computePaperMarksSummary(paper: GeneratedPaperData) {
  const objMarks = paper.mcqs.length;
  const shortMarks = paper.shortGroups.reduce(
    (sum, grp) => sum + Math.min(grp.attemptCount, grp.questions.length) * grp.marksPerQuestion,
    0
  );
  const sortedLongMarks = [...paper.longQuestions]
    .map((q) => (Number(q.partAMarks) || 0) + (Number(q.partBMarks) || 0))
    .sort((a, b) => b - a);
  const attemptLongs = Math.min(paper.longAttemptRequired, sortedLongMarks.length);
  const longMarks = sortedLongMarks.slice(0, attemptLongs).reduce((s, m) => s + m, 0);
  const subjectiveTotal = shortMarks + longMarks;
  return {
    objectiveMarks: objMarks,
    shortMarks,
    longMarks,
    subjectiveMarks: subjectiveTotal,
    grandTotal: objMarks + subjectiveTotal,
  };
}

export function buildPaperPrintHtml(
  paper: GeneratedPaperData,
  options: PaperRenderOptions
): string {
  const totals = computePaperMarksSummary(paper);
  const isPureUrdu = paper.medium === 'Urdu Medium (RTL)';
  const isDualMedium = paper.medium === 'Both (Urdu & English)';
  const dirAttr = isPureUrdu ? 'rtl' : 'ltr';
  const letters = ['A', 'B', 'C', 'D'];

  const mcqItemsHtml = paper.mcqs
    .map((m, idx) => {
      const mainText = isPureUrdu && m.questionUrdu ? m.questionUrdu : m.question;
      const showDualUrdu = isDualMedium && m.questionUrdu && m.questionUrdu.trim() && m.questionUrdu !== mainText;
      const qRtl = isPureUrdu || containsUrdu(mainText);
      const activeOpts =
        isPureUrdu && m.optionsUrdu && m.optionsUrdu.length === 4 ? m.optionsUrdu : m.options;

      return `
        <div class="mcq-item">
          <div class="mcq-q" dir="${qRtl ? 'rtl' : 'ltr'}">
            <strong>${idx + 1}.</strong> ${escapeHtml(mainText)}
            ${
              showDualUrdu
                ? `<div class="urdu-line" dir="rtl">${escapeHtml(m.questionUrdu || '')}</div>`
                : ''
            }
          </div>
          <div class="mcq-opts" dir="${isPureUrdu ? 'rtl' : 'ltr'}">
            ${activeOpts
              .map((opt, oi) => {
                const uOpt =
                  isDualMedium && m.optionsUrdu?.[oi] && m.optionsUrdu[oi] !== opt
                    ? ` <span class="urdu-opt" dir="rtl">${escapeHtml(m.optionsUrdu[oi])}</span>`
                    : '';
                return `<span class="opt"><strong>(${letters[oi]})</strong> ${escapeHtml(opt)}${uOpt}</span>`;
              })
              .join('')}
          </div>
        </div>
      `;
    })
    .join('');

  const bubbleGridHtml =
    options.includeBubbleSheet && paper.mcqs.length > 0
      ? `
        <div class="omr-box" dir="ltr">
          <div class="omr-title">OMR / Bubble Sheet (Fill only one circle per question)</div>
          <div class="omr-grid">
            ${paper.mcqs
              .map(
                (_, i) => `
                <div class="omr-cell">
                  <span class="omr-num">${i + 1}.</span>
                  <span class="bubble">A</span>
                  <span class="bubble">B</span>
                  <span class="bubble">C</span>
                  <span class="bubble">D</span>
                </div>`
              )
              .join('')}
          </div>
        </div>
      `
      : '';

  const shortGroupsHtml = paper.shortGroups
    .map((grp) => {
      const grpTotal = Math.min(grp.attemptCount, grp.questions.length) * grp.marksPerQuestion;
      const mainInstr = isPureUrdu && grp.instructionUrdu ? grp.instructionUrdu : grp.instruction;
      const showDualInstr =
        isDualMedium && grp.instructionUrdu && grp.instructionUrdu.trim() && grp.instructionUrdu !== mainInstr;

      return `
        <div class="section-block">
          <div class="q-header" dir="${isPureUrdu ? 'rtl' : 'ltr'}">
            <div style="flex:1;">
              <span><strong>${escapeHtml(grp.questionNumber)}:</strong> ${escapeHtml(mainInstr)}</span>
              ${
                showDualInstr
                  ? `<div class="urdu-line" dir="rtl">${escapeHtml(grp.instructionUrdu || '')}</div>`
                  : ''
              }
            </div>
            <span class="q-marks">(${grp.attemptCount} &times; ${grp.marksPerQuestion} = ${grpTotal})</span>
          </div>
          <div class="short-grid">
            ${grp.questions
              .map((q, qi) => {
                const mainQ = isPureUrdu && q.textUrdu ? q.textUrdu : q.text;
                const qRtl = isPureUrdu || containsUrdu(mainQ);
                const showDualQ = isDualMedium && q.textUrdu && q.textUrdu.trim() && q.textUrdu !== mainQ;

                if (showDualQ) {
                  return `
                    <div class="short-item dual-row">
                      <div class="eng-col" dir="ltr"><strong>(${qi + 1})</strong> ${escapeHtml(mainQ)}</div>
                      <div class="urdu-col" dir="rtl"><strong>(${qi + 1})</strong> ${escapeHtml(q.textUrdu || '')}</div>
                    </div>
                  `;
                }
                return `<div class="short-item" dir="${qRtl ? 'rtl' : 'ltr'}"><strong>(${qi + 1})</strong> ${escapeHtml(mainQ)}</div>`;
              })
              .join('')}
          </div>
        </div>
      `;
    })
    .join('');

  const longQuestionsHtml =
    paper.longQuestions.length > 0
      ? `
        <div class="section-block">
          <div class="sub-banner">${escapeHtml(paper.longNoteInstruction)}</div>
          ${paper.longQuestions
            .map((lq) => {
              const totalQ = (Number(lq.partAMarks) || 0) + (Number(lq.partBMarks) || 0);
              const mainA = isPureUrdu && lq.partAUrdu ? lq.partAUrdu : lq.partA;
              const mainB = isPureUrdu && lq.partBUrdu ? lq.partBUrdu : lq.partB;
              const showDualA = isDualMedium && lq.partAUrdu && lq.partAUrdu.trim() && lq.partAUrdu !== mainA;
              const showDualB = isDualMedium && lq.partBUrdu && lq.partBUrdu.trim() && lq.partBUrdu !== mainB;
              const aRtl = isPureUrdu || containsUrdu(mainA);
              const bRtl = isPureUrdu || containsUrdu(mainB);

              return `
                <div class="long-item">
                  <div class="long-row" dir="${aRtl ? 'rtl' : 'ltr'}">
                    <div style="flex:1;">
                      <div><strong>${escapeHtml(lq.questionNumber)} (a):</strong> ${escapeHtml(mainA)}</div>
                      ${
                        showDualA
                          ? `<div class="urdu-line" dir="rtl">${escapeHtml(lq.partAUrdu || '')}</div>`
                          : ''
                      }
                    </div>
                    <div class="q-marks">(${lq.partAMarks})</div>
                  </div>
                  ${
                    mainB && mainB.trim()
                      ? `<div class="long-row" dir="${bRtl ? 'rtl' : 'ltr'}">
                          <div style="flex:1;">
                            <div><strong>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(b):</strong> ${escapeHtml(mainB)}</div>
                            ${
                              showDualB
                                ? `<div class="urdu-line" dir="rtl">${escapeHtml(lq.partBUrdu || '')}</div>`
                                : ''
                            }
                          </div>
                          <div class="q-marks">(${lq.partBMarks})</div>
                        </div>`
                      : ''
                  }
                  <div class="long-total">Total Question Marks: ${totalQ}</div>
                </div>
              `;
            })
            .join('')}
        </div>
      `
      : '';

  const answerKeyHtml = options.includeAnswerKey
    ? `
      <div class="page-break"></div>
      <div class="paper-sheet" dir="ltr">
        <div class="board-header">
          <div class="inst-title">${escapeHtml(paper.instituteName)} — TEACHER ANSWER KEY</div>
          <div class="board-subtitle">${escapeHtml(paper.boardName)} | Class ${escapeHtml(paper.classLevel)} | ${escapeHtml(paper.subject)} | Code: ${escapeHtml(paper.paperCode)}</div>
        </div>
        ${
          paper.mcqs.length > 0
            ? `
            <div class="sub-banner">OBJECTIVE MCQs ANSWER KEY</div>
            <table class="key-table">
              <thead><tr><th>Q#</th><th>Correct Option</th><th>Answer Text</th></tr></thead>
              <tbody>
                ${paper.mcqs
                  .map((m, idx) => {
                    const ansEng = m.options[m.correctIndex];
                    const ansUrd = m.optionsUrdu?.[m.correctIndex];
                    const ansDisplay =
                      isDualMedium && ansUrd && ansUrd !== ansEng
                        ? `${escapeHtml(ansEng)} &nbsp;|&nbsp; <span class="urdu-inline" dir="rtl">${escapeHtml(ansUrd)}</span>`
                        : isPureUrdu && ansUrd
                        ? `<span class="urdu-inline" dir="rtl">${escapeHtml(ansUrd)}</span>`
                        : escapeHtml(ansEng);
                    return `<tr><td><strong>${idx + 1}</strong></td><td><strong>(${letters[m.correctIndex]})</strong></td><td>${ansDisplay}</td></tr>`;
                  })
                  .join('')}
              </tbody>
            </table>
          `
            : ''
        }
        ${
          paper.shortGroups.length > 0
            ? `
            <div class="sub-banner" style="margin-top:14px;">SHORT QUESTIONS MARKING HINTS</div>
            ${paper.shortGroups
              .map(
                (grp) => `
                <div style="margin-top:8px;">
                  <strong>${escapeHtml(grp.questionNumber)}</strong>
                  ${grp.questions
                    .map(
                      (q, qi) =>
                        `<div class="hint-line"><strong>(${qi + 1})</strong> ${escapeHtml(q.text)} <em>— Key: ${escapeHtml(q.answerHint || 'Standard textbook definition & example')}</em></div>`
                    )
                    .join('')}
                </div>
              `
              )
              .join('')}
          `
            : ''
        }
      </div>
    `
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(paper.boardName)} - Class ${escapeHtml(paper.classLevel)} ${escapeHtml(paper.subject)} Question Paper</title>
  <style>
    @page { size: A4; margin: 11mm; }
    * { box-sizing: border-box; }
    body {
      font-family: 'Times New Roman', Georgia, 'Segoe UI', Tahoma, 'Noto Nastaliq Urdu', serif;
      color: #000000;
      background: #ffffff;
      font-size: ${options.fontSizePt}pt;
      line-height: 1.44;
      margin: 0;
      padding: 0;
    }
    .urdu-line, .urdu-col, .urdu-opt, .urdu-inline {
      font-family: 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', 'Segoe UI', Tahoma, Arial, sans-serif;
      line-height: 1.65;
    }
    .urdu-line {
      margin-top: 2px;
      color: #0f172a;
      font-size: ${options.fontSizePt + 0.5}pt;
      text-align: right;
    }
    .urdu-opt {
      color: #1e293b;
      font-size: ${Math.max(9, options.fontSizePt - 0.5)}pt;
    }
    .dual-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 14px;
      border-bottom: 1px dotted #cbd5e1;
      padding: 4px 0;
    }
    .eng-col {
      flex: 1 1 52%;
      text-align: left;
    }
    .urdu-col {
      flex: 1 1 48%;
      text-align: right;
      font-size: ${options.fontSizePt + 0.5}pt;
    }
    .paper-sheet {
      border: 2px solid #000000;
      padding: 13px 15px;
    }
    .board-header {
      text-align: center;
      border-bottom: 2px solid #000000;
      padding-bottom: 8px;
      margin-bottom: 10px;
    }
    .inst-title {
      font-size: 14pt;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 0.4px;
    }
    .board-subtitle {
      font-size: 11pt;
      font-weight: bold;
      margin-top: 2px;
    }
    .meta-row {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
      font-size: 9.5pt;
      margin-top: 6px;
      padding-top: 6px;
      border-top: 1px dashed #475569;
    }
    .roll-slip {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      border: 1px solid #000000;
      padding: 6px 10px;
      margin-bottom: 10px;
      font-size: 9.5pt;
      background: #f8fafc;
    }
    .part-banner {
      background: #0f172a;
      color: #ffffff;
      text-align: center;
      font-weight: bold;
      font-size: 10.5pt;
      padding: 4px 8px;
      margin: 10px 0 6px;
      letter-spacing: 0.4px;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .sub-banner {
      background: #e2e8f0;
      color: #000000;
      border: 1px solid #000000;
      font-weight: bold;
      font-size: 9.5pt;
      padding: 4px 8px;
      margin: 8px 0 6px;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .mcq-list {
      display: grid;
      grid-template-columns: ${options.mcqColumns === 2 ? '1fr 1fr' : '1fr'};
      gap: 6px 16px;
    }
    .mcq-item {
      border-bottom: 1px dotted #cbd5e1;
      padding-bottom: 5px;
      break-inside: avoid;
    }
    .mcq-q { margin-bottom: 3px; }
    .mcq-opts {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 2px 10px;
      font-size: ${Math.max(8.5, options.fontSizePt - 1)}pt;
    }
    .omr-box {
      border: 1px solid #000;
      padding: 6px 8px;
      margin-top: 8px;
      break-inside: avoid;
    }
    .omr-title {
      font-size: 8.5pt;
      font-weight: bold;
      margin-bottom: 4px;
      text-transform: uppercase;
    }
    .omr-grid {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 4px 8px;
      font-size: 8.5pt;
    }
    .omr-cell { display: flex; align-items: center; gap: 3px; }
    .omr-num { font-weight: bold; min-width: 18px; }
    .bubble {
      display: inline-block;
      width: 14px;
      height: 14px;
      line-height: 13px;
      text-align: center;
      border: 1px solid #000;
      border-radius: 50%;
      font-size: 7.5pt;
      font-weight: bold;
    }
    .section-block { margin-top: 10px; }
    .q-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10px;
      border-bottom: 1px solid #000;
      padding-bottom: 3px;
      margin-bottom: 6px;
    }
    .q-marks { font-weight: bold; white-space: nowrap; }
    .short-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 3px;
    }
    .short-item { padding: 2px 0; break-inside: avoid; }
    .long-item {
      border-bottom: 1px dotted #94a3b8;
      padding: 6px 0;
      break-inside: avoid;
    }
    .long-row {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 3px;
    }
    .long-total {
      text-align: right;
      font-size: 8.5pt;
      color: #475569;
    }
    .paper-footer {
      margin-top: 14px;
      padding-top: 6px;
      border-top: 1px solid #000;
      display: flex;
      justify-content: space-between;
      font-size: 8.5pt;
    }
    .page-break { page-break-before: always; }
    .key-table { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: 9.5pt; }
    .key-table th, .key-table td { border: 1px solid #000; padding: 4px 8px; text-align: left; }
    .hint-line { font-size: 9pt; margin-top: 3px; }
  </style>
</head>
<body dir="${dirAttr}">
  <div class="paper-sheet">
    <div class="board-header">
      <div class="inst-title">${escapeHtml(paper.instituteName)}</div>
      <div class="board-subtitle">${escapeHtml(paper.boardName)} — Class ${escapeHtml(paper.classLevel)} | ${escapeHtml(paper.subject)} (${escapeHtml(paper.examTitle)})</div>
      <div class="meta-row">
        <span><strong>Medium:</strong> ${escapeHtml(paper.medium)}</span>
        <span><strong>Syllabus:</strong> ${escapeHtml(paper.syllabusScope)}</span>
        <span><strong>Shift:</strong> ${escapeHtml(paper.groupShift)}</span>
        <span><strong>Session:</strong> ${escapeHtml(paper.sessionYear)}</span>
        <span><strong>Paper Code:</strong> ${escapeHtml(paper.paperCode)}</span>
        <span><strong>Total Marks:</strong> ${totals.grandTotal}</span>
      </div>
    </div>

    ${
      options.showHeaderRollSlip
        ? `<div class="roll-slip" dir="ltr">
            <span><strong>Student Name:</strong> __________________________</span>
            <span><strong>Roll No:</strong> _______________</span>
            <span><strong>Date:</strong> ____________</span>
          </div>`
        : ''
    }

    ${
      paper.mcqs.length > 0
        ? `
        <div class="part-banner">PART - I (OBJECTIVE TYPE) &nbsp;|&nbsp; Time: ${escapeHtml(paper.objectiveTime)} &nbsp;|&nbsp; Marks: ${totals.objectiveMarks}</div>
        <div class="mcq-list">${mcqItemsHtml}</div>
        ${bubbleGridHtml}
      `
        : ''
    }

    ${
      paper.shortGroups.length > 0 || paper.longQuestions.length > 0
        ? `
        <div class="part-banner">PART - II (SUBJECTIVE TYPE) &nbsp;|&nbsp; Time: ${escapeHtml(paper.subjectiveTime)} &nbsp;|&nbsp; Marks: ${totals.subjectiveMarks}</div>
        ${paper.shortGroups.length > 0 ? `<div class="sub-banner">${escapeHtml(paper.shortNoteInstruction)}</div>` : ''}
        ${shortGroupsHtml}
        ${longQuestionsHtml}
      `
        : ''
    }

    <div class="paper-footer" dir="ltr">
      <span>Generated via Educare Help Desk — Punjab Boards Paper Maker (03451291610)</span>
      <span>*** Best of Luck ***</span>
    </div>
  </div>
  ${answerKeyHtml}
</body>
</html>`;
}

export function printPunjabPaper(paper: GeneratedPaperData, options: PaperRenderOptions): void {
  const html = buildPaperPrintHtml(paper, options);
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
    // Fallback below
  }
  window.print();
}

export function downloadPunjabPaperWord(
  paper: GeneratedPaperData,
  options: PaperRenderOptions
): void {
  const html = buildPaperPrintHtml(paper, options);
  const wordBlob = new Blob(['\ufeff', html], {
    type: 'application/msword;charset=utf-8',
  });
  const url = URL.createObjectURL(wordBlob);
  const link = document.createElement('a');
  const safeSubj = paper.subject.replace(/[^a-zA-Z0-9]+/g, '_');
  link.href = url;
  link.download = `${paper.boardName.replace(/\s+/g, '_')}_${paper.classLevel}_${safeSubj}_Paper.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function downloadPunjabPaperPDF(
  paper: GeneratedPaperData,
  options: PaperRenderOptions
): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const totals = computePaperMarksSummary(paper);
  const letters = ['A', 'B', 'C', 'D'];
  let y = 14;
  const pageWidth = 210;
  const margin = 14;
  const maxW = pageWidth - margin * 2;

  const ensureSpace = (needed: number) => {
    if (y + needed > 282) {
      doc.addPage();
      y = 14;
    }
  };

  // Header box
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.5);
  doc.rect(margin, 10, maxW, 24);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(paper.instituteName.toUpperCase(), pageWidth / 2, 16, { align: 'center' });

  doc.setFontSize(10.5);
  doc.text(
    `${paper.boardName} | Class ${paper.classLevel} | ${paper.subject} (${paper.examTitle})`,
    pageWidth / 2,
    22,
    { align: 'center' }
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(
    `Syllabus: ${paper.syllabusScope}  |  Shift: ${paper.groupShift}  |  Code: ${paper.paperCode}  |  Total Marks: ${totals.grandTotal}`,
    pageWidth / 2,
    29,
    { align: 'center' }
  );

  y = 40;

  if (options.showHeaderRollSlip) {
    doc.setFontSize(9);
    doc.text('Name: ____________________________   Roll No: ______________   Date: ___________', margin, y);
    y += 7;
  }

  // Objective Part
  if (paper.mcqs.length > 0) {
    ensureSpace(12);
    doc.setFillColor(15, 23, 42);
    doc.rect(margin, y, maxW, 7, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text(
      `PART - I (OBJECTIVE)   |   Time: ${paper.objectiveTime}   |   Marks: ${totals.objectiveMarks}`,
      pageWidth / 2,
      y + 4.8,
      { align: 'center' }
    );
    doc.setTextColor(0, 0, 0);
    y += 11;

    doc.setFontSize(9);
    paper.mcqs.forEach((m, idx) => {
      const qLines = doc.splitTextToSize(`${idx + 1}. ${m.question}`, maxW);
      const optLine = `(A) ${m.options[0]}    (B) ${m.options[1]}    (C) ${m.options[2]}    (D) ${m.options[3]}`;
      const oLines = doc.splitTextToSize(optLine, maxW - 4);
      ensureSpace((qLines.length + oLines.length) * 4.5 + 3);
      doc.setFont('helvetica', 'bold');
      doc.text(qLines, margin, y);
      y += qLines.length * 4.3;
      doc.setFont('helvetica', 'normal');
      doc.text(oLines, margin + 3, y);
      y += oLines.length * 4.2 + 2;
    });
  }

  // Subjective Part
  if (paper.shortGroups.length > 0 || paper.longQuestions.length > 0) {
    ensureSpace(14);
    doc.setFillColor(15, 23, 42);
    doc.rect(margin, y, maxW, 7, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text(
      `PART - II (SUBJECTIVE)   |   Time: ${paper.subjectiveTime}   |   Marks: ${totals.subjectiveMarks}`,
      pageWidth / 2,
      y + 4.8,
      { align: 'center' }
    );
    doc.setTextColor(0, 0, 0);
    y += 11;

    paper.shortGroups.forEach((grp) => {
      const grpTotal = Math.min(grp.attemptCount, grp.questions.length) * grp.marksPerQuestion;
      ensureSpace(10);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.text(
        `${grp.questionNumber}: ${grp.instruction}   (${grp.attemptCount} x ${grp.marksPerQuestion} = ${grpTotal})`,
        margin,
        y
      );
      y += 5.5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      grp.questions.forEach((q, qi) => {
        const lines = doc.splitTextToSize(`(${qi + 1}) ${q.text}`, maxW - 3);
        ensureSpace(lines.length * 4.3 + 1.5);
        doc.text(lines, margin + 2, y);
        y += lines.length * 4.3 + 1.2;
      });
      y += 3;
    });

    if (paper.longQuestions.length > 0) {
      ensureSpace(10);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.text(paper.longNoteInstruction, margin, y);
      y += 6;

      paper.longQuestions.forEach((lq) => {
        const aLines = doc.splitTextToSize(
          `${lq.questionNumber} (a): ${lq.partA}   [${lq.partAMarks} Marks]`,
          maxW - 2
        );
        ensureSpace(aLines.length * 4.5 + 4);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.text(aLines, margin, y);
        y += aLines.length * 4.4 + 1.5;

        if (lq.partB && lq.partB.trim()) {
          const bLines = doc.splitTextToSize(
            `    (b): ${lq.partB}   [${lq.partBMarks} Marks]`,
            maxW - 2
          );
          ensureSpace(bLines.length * 4.5 + 3);
          doc.text(bLines, margin, y);
          y += bLines.length * 4.4 + 2.5;
        }
      });
    }
  }

  if (options.includeAnswerKey && paper.mcqs.length > 0) {
    doc.addPage();
    y = 16;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text(`${paper.boardName} — Teacher Answer Key (${paper.classLevel} ${paper.subject})`, margin, y);
    y += 8;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    paper.mcqs.forEach((m, idx) => {
      ensureSpace(5);
      doc.text(
        `Q${idx + 1}: (${letters[m.correctIndex]}) ${m.options[m.correctIndex]}`,
        margin,
        y
      );
      y += 5;
    });
  }

  const safeSubj = paper.subject.replace(/[^a-zA-Z0-9]+/g, '_');
  doc.save(`${paper.boardName.replace(/\s+/g, '_')}_${paper.classLevel}_${safeSubj}_Paper.pdf`);
}
