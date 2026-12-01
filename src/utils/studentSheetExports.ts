import ExcelJS from 'exceljs';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export interface StudentLedgerRecord {
  id: string;
  srNo: number;
  studentName: string;
  trackingId: string;
  username: string;
  password: string;
  programClass: string;
  challanNo: string;
  courseCode: string;
  semesterTerm: '' | 'Spring' | 'Autumn';
  semesterNumber: '' | '1st' | '2nd' | '3rd' | '4th' | 'Additional';
  feeAmount: number;
  feePaid: number;
  admissionStatus: '' | 'Pending' | 'Applied' | 'Verified' | 'Confirmed' | 'Objection' | 'Cancelled';
  resultStatus: '' | 'Pass' | 'Fail' | 'Reappear';
  remarks: string;
  ownerUid?: string;
  ownerEmail?: string;
}

export interface SheetSummaryStats {
  totalStudents: number;
  totalFeeAmount: number;
  totalFeePaid: number;
  totalFeeUnpaid: number;
  collectionPercent: number;
  confirmedCount: number;
  appliedCount: number;
  pendingCount: number;
  objectionCount: number;
  passCount: number;
  failCount: number;
  reappearCount: number;
  passRatePercent: number;
  unpaidStudentsCount: number;
}

export function computeUnpaidFee(amount: number, paid: number): number {
  const safeAmt = Number.isFinite(amount) ? Math.max(0, amount) : 0;
  const safePaid = Number.isFinite(paid) ? Math.max(0, paid) : 0;
  return Math.max(0, safeAmt - safePaid);
}

export function computeSheetSummary(records: StudentLedgerRecord[]): SheetSummaryStats {
  let totalFeeAmount = 0;
  let totalFeePaid = 0;
  let totalFeeUnpaid = 0;
  let confirmedCount = 0;
  let appliedCount = 0;
  let pendingCount = 0;
  let objectionCount = 0;
  let passCount = 0;
  let failCount = 0;
  let reappearCount = 0;
  let unpaidStudentsCount = 0;

  for (const r of records) {
    const amt = Number(r.feeAmount) || 0;
    const paid = Number(r.feePaid) || 0;
    const unpaid = computeUnpaidFee(amt, paid);

    totalFeeAmount += amt;
    totalFeePaid += paid;
    totalFeeUnpaid += unpaid;
    if (unpaid > 0) unpaidStudentsCount += 1;

    if (r.admissionStatus === 'Confirmed' || r.admissionStatus === 'Verified') confirmedCount += 1;
    else if (r.admissionStatus === 'Applied') appliedCount += 1;
    else if (r.admissionStatus === 'Pending') pendingCount += 1;
    else if (r.admissionStatus === 'Objection') objectionCount += 1;

    if (r.resultStatus === 'Pass') passCount += 1;
    else if (r.resultStatus === 'Fail') failCount += 1;
    else if (r.resultStatus === 'Reappear') reappearCount += 1;
  }

  const gradedTotal = passCount + failCount + reappearCount;
  const collectionPercent = totalFeeAmount > 0 ? Math.round((totalFeePaid / totalFeeAmount) * 1000) / 10 : 0;
  const passRatePercent = gradedTotal > 0 ? Math.round((passCount / gradedTotal) * 1000) / 10 : 0;

  return {
    totalStudents: records.length,
    totalFeeAmount,
    totalFeePaid,
    totalFeeUnpaid,
    collectionPercent,
    confirmedCount,
    appliedCount,
    pendingCount,
    objectionCount,
    passCount,
    failCount,
    reappearCount,
    passRatePercent,
    unpaidStudentsCount,
  };
}

function getDateStamp(): string {
  return new Date().toISOString().slice(0, 10);
}

function triggerDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function exportStudentsToExcel(records: StudentLedgerRecord[]): Promise<void> {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'Educare Help Desk - AIOU Portal';
  workbook.created = new Date();

  const sorted = [...records].sort((a, b) => a.srNo - b.srNo);
  const summary = computeSheetSummary(sorted);
  const rowCount = sorted.length;
  const firstDataRow = 4;
  const lastDataRow = Math.max(firstDataRow, firstDataRow + rowCount - 1);

  const wsMain = workbook.addWorksheet('Students Detail AIOU', {
    views: [{ state: 'frozen', xSplit: 2, ySplit: 3 }],
  });

  wsMain.columns = [
    { width: 7 },
    { width: 25 },
    { width: 15 },
    { width: 15 },
    { width: 14 },
    { width: 14 },
    { width: 14 },
    { width: 20 },
    { width: 14 },
    { width: 19 },
    { width: 12 },
    { width: 12 },
    { width: 14 },
    { width: 16 },
    { width: 9 },
    { width: 9 },
    { width: 10 },
    { width: 28 },
  ];

  // Row 1: Title Banner
  wsMain.mergeCells('A1:Q1');
  const titleCell = wsMain.getCell('A1');
  titleCell.value = 'Students Detail AIOU — Educare Help Desk Official Record & Status Sheet';
  titleCell.font = { bold: true, size: 14, color: { argb: 'FFFFFFFF' } };
  titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF064E3B' } };
  titleCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };

  const dateCell = wsMain.getCell('R1');
  dateCell.value = `Exported: ${getDateStamp()}`;
  dateCell.font = { bold: true, size: 10, color: { argb: 'FFFDE68A' } };
  dateCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF064E3B' } };
  dateCell.alignment = { vertical: 'middle', horizontal: 'right' };
  wsMain.getRow(1).height = 28;

  // Row 2: Grouped Section Headers
  const groupDefs: Array<{ range: string; label: string; color: string }> = [
    { range: 'A2:H2', label: 'STUDENT PORTAL CREDENTIALS & COURSE RECORD', color: 'FF0F172A' },
    { range: 'I2:J2', label: 'Semmester', color: 'FF92400E' },
    { range: 'K2:M2', label: 'Fee Status (PKR)', color: 'FF1E40AF' },
    { range: 'N2:N2', label: 'Admission', color: 'FF581C87' },
    { range: 'O2:Q2', label: 'Result Status', color: 'FF9F1239' },
    { range: 'R2:R2', label: 'Notes', color: 'FF1E293B' },
  ];
  wsMain.getRow(2).height = 22;
  groupDefs.forEach(({ range, label, color }) => {
    const startRef = range.split(':')[0];
    if (range.includes(':') && range.split(':')[0] !== range.split(':')[1]) {
      wsMain.mergeCells(range);
    }
    const cell = wsMain.getCell(startRef);
    cell.value = label;
    cell.font = { bold: true, size: 10, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: color } };
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
    cell.border = {
      top: { style: 'thin', color: { argb: 'FFFFFFFF' } },
      bottom: { style: 'thin', color: { argb: 'FFFFFFFF' } },
      left: { style: 'thin', color: { argb: 'FFFFFFFF' } },
      right: { style: 'thin', color: { argb: 'FFFFFFFF' } },
    };
  });

  // Row 3: Individual Column Headers
  const colHeaders = [
    { label: 'Sr. No', color: 'FF1E293B' },
    { label: "Student's Name", color: 'FF065F46' },
    { label: 'Tracking ID', color: 'FF065F46' },
    { label: 'Username', color: 'FF3730A3' },
    { label: 'Password', color: 'FF3730A3' },
    { label: 'Class', color: 'FF115E59' },
    { label: 'Challan No', color: 'FF115E59' },
    { label: 'Course Code', color: 'FF115E59' },
    { label: 'Spring/Autumn', color: 'FFB45309' },
    { label: '1st/2nd/3rd/4th/Additional', color: 'FFB45309' },
    { label: 'Amount', color: 'FF1D4ED8' },
    { label: 'Paid', color: 'FF15803D' },
    { label: 'UnPaid (=Amt-Paid)', color: 'FFBE123C' },
    { label: 'Admission Status', color: 'FF6B21A8' },
    { label: 'Pass', color: 'FF166534' },
    { label: 'Fail', color: 'FFB91C1C' },
    { label: 'Reappear', color: 'FFD97706' },
    { label: 'Remarks', color: 'FF334155' },
  ];
  const hdrRow = wsMain.getRow(3);
  hdrRow.height = 24;
  colHeaders.forEach((h, i) => {
    const cell = hdrRow.getCell(i + 1);
    cell.value = h.label;
    cell.font = { bold: true, size: 10, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: h.color } };
    cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    cell.border = {
      top: { style: 'thin', color: { argb: 'FFCBD5E1' } },
      bottom: { style: 'medium', color: { argb: 'FF0F172A' } },
      left: { style: 'thin', color: { argb: 'FFCBD5E1' } },
      right: { style: 'thin', color: { argb: 'FFCBD5E1' } },
    };
  });

  // Data Rows
  sorted.forEach((r, idx) => {
    const excelRowNum = firstDataRow + idx;
    const amt = Number(r.feeAmount) || 0;
    const paid = Number(r.feePaid) || 0;
    const unpaid = computeUnpaidFee(amt, paid);

    const row = wsMain.getRow(excelRowNum);
    row.height = 20;
    const values: Array<string | number | { formula: string; result: number }> = [
      r.srNo,
      r.studentName,
      r.trackingId,
      r.username,
      r.password,
      r.programClass,
      r.challanNo,
      r.courseCode,
      r.semesterTerm,
      r.semesterNumber,
      amt,
      paid,
      { formula: `MAX(0,K${excelRowNum}-L${excelRowNum})`, result: unpaid },
      r.admissionStatus,
      r.resultStatus === 'Pass' ? 'YES' : '',
      r.resultStatus === 'Fail' ? 'YES' : '',
      r.resultStatus === 'Reappear' ? 'YES' : '',
      r.remarks,
    ];

    const zebraArgb = idx % 2 === 0 ? 'FFFFFFFF' : 'FFF8FAFC';

    values.forEach((val, colZero) => {
      const colOne = colZero + 1;
      const cell = row.getCell(colOne);
      cell.value = val;
      cell.font = { size: 10, color: { argb: 'FF0F172A' }, bold: colOne === 2 || colOne === 1 };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: zebraArgb } };
      cell.border = {
        top: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        bottom: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        left: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        right: { style: 'thin', color: { argb: 'FFE2E8F0' } },
      };

      if (colOne === 1 || (colOne >= 9 && colOne <= 10) || (colOne >= 14 && colOne <= 17)) {
        cell.alignment = { vertical: 'middle', horizontal: 'center' };
      } else if (colOne >= 11 && colOne <= 13) {
        cell.alignment = { vertical: 'middle', horizontal: 'right' };
        cell.numFmt = '#,##0';
      } else {
        cell.alignment = { vertical: 'middle', horizontal: 'left' };
      }

      // Semantic Cell Colors
      if (colOne === 13 && unpaid > 0) {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFE4E6' } };
        cell.font = { bold: true, size: 10, color: { argb: 'FFBE123C' } };
      } else if (colOne === 12 && paid > 0) {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFDCFCE7' } };
        cell.font = { bold: true, size: 10, color: { argb: 'FF166534' } };
      } else if (colOne === 14 && (r.admissionStatus === 'Confirmed' || r.admissionStatus === 'Verified')) {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFDCFCE7' } };
        cell.font = { bold: true, size: 10, color: { argb: 'FF166534' } };
      } else if (colOne === 14 && r.admissionStatus === 'Objection') {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFEE2E2' } };
        cell.font = { bold: true, size: 10, color: { argb: 'FF991B1B' } };
      } else if (colOne === 15 && r.resultStatus === 'Pass') {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD1FAE5' } };
        cell.font = { bold: true, size: 10, color: { argb: 'FF065F46' } };
      } else if (colOne === 16 && r.resultStatus === 'Fail') {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFEE2E2' } };
        cell.font = { bold: true, size: 10, color: { argb: 'FF991B1B' } };
      } else if (colOne === 17 && r.resultStatus === 'Reappear') {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFEF3C7' } };
        cell.font = { bold: true, size: 10, color: { argb: 'FF92400E' } };
      }
    });
  });

  // Grand Totals Formula Footer Row
  if (rowCount > 0) {
    const totalRowNum = lastDataRow + 1;
    const totalRow = wsMain.getRow(totalRowNum);
    totalRow.height = 24;

    const totalValues: Array<string | { formula: string; result: number }> = [
      'SUM',
      { formula: `COUNTA(B${firstDataRow}:B${lastDataRow})`, result: summary.totalStudents },
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      { formula: `SUM(K${firstDataRow}:K${lastDataRow})`, result: summary.totalFeeAmount },
      { formula: `SUM(L${firstDataRow}:L${lastDataRow})`, result: summary.totalFeePaid },
      { formula: `SUM(M${firstDataRow}:M${lastDataRow})`, result: summary.totalFeeUnpaid },
      { formula: `COUNTIF(N${firstDataRow}:N${lastDataRow},"Confirmed")`, result: summary.confirmedCount },
      { formula: `COUNTIF(O${firstDataRow}:O${lastDataRow},"YES")`, result: summary.passCount },
      { formula: `COUNTIF(P${firstDataRow}:P${lastDataRow},"YES")`, result: summary.failCount },
      { formula: `COUNTIF(Q${firstDataRow}:Q${lastDataRow},"YES")`, result: summary.reappearCount },
      `Collection: ${summary.collectionPercent}% | Pass Rate: ${summary.passRatePercent}%`,
    ];

    totalValues.forEach((val, idx) => {
      const colOne = idx + 1;
      const cell = totalRow.getCell(colOne);
      cell.value = val;
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF064E3B' } };
      cell.font = {
        bold: true,
        size: 10,
        color: { argb: colOne >= 11 && colOne <= 13 ? 'FFFDE68A' : 'FFFFFFFF' },
      };
      if (colOne >= 11 && colOne <= 13) {
        cell.numFmt = '#,##0';
        cell.alignment = { vertical: 'middle', horizontal: 'right' };
      } else if (colOne === 1 || (colOne >= 14 && colOne <= 17)) {
        cell.alignment = { vertical: 'middle', horizontal: 'center' };
      } else {
        cell.alignment = { vertical: 'middle', horizontal: 'left' };
      }
      cell.border = {
        top: { style: 'medium', color: { argb: 'FF10B981' } },
        bottom: { style: 'medium', color: { argb: 'FF064E3B' } },
        left: { style: 'thin', color: { argb: 'FF047857' } },
        right: { style: 'thin', color: { argb: 'FF047857' } },
      };
    });
  }

  // Second Worksheet: Live Status & Formulas Dashboard
  const wsSummary = workbook.addWorksheet('Status & Formulas');
  wsSummary.columns = [{ width: 34 }, { width: 22 }, { width: 42 }, { width: 22 }];

  wsSummary.mergeCells('A1:D1');
  const sumHdr = wsSummary.getCell('A1');
  sumHdr.value = 'AIOU Student Ledger — Live Formula Summary & Current Status';
  sumHdr.font = { bold: true, size: 13, color: { argb: 'FFFFFFFF' } };
  sumHdr.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E3A8A' } };
  sumHdr.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
  wsSummary.getRow(1).height = 26;

  wsSummary.addRow(['Generated Date', getDateStamp(), 'Formula Reference Sheet', 'Students Detail AIOU']);
  wsSummary.addRow([]);

  const sumTableHdr = wsSummary.addRow(['Metric / Formula Indicator', 'Live Formula Value', 'Excel Formula Description', 'Status Note']);
  sumTableHdr.eachCell((cell) => {
    cell.font = { bold: true, size: 10, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0F172A' } };
  });

  const refRange = (col: string) => `'Students Detail AIOU'!${col}${firstDataRow}:${col}${lastDataRow}`;
  const metrics: Array<[string, { formula: string; result: number }, string, string, string]> = [
    ['Total Enrolled Students', { formula: `COUNTA(${refRange('B')})`, result: summary.totalStudents }, 'COUNTA of Student Names', 'Active Records', 'FFECFDF5'],
    ['Total Fee Amount (PKR)', { formula: `SUM(${refRange('K')})`, result: summary.totalFeeAmount }, 'SUM of Amount column', 'Billed Fees', 'FFEFF6FF'],
    ['Total Fee Paid (PKR)', { formula: `SUM(${refRange('L')})`, result: summary.totalFeePaid }, 'SUM of Paid column', 'Collected', 'FFDCFCE7'],
    ['Total Fee UnPaid Balance (PKR)', { formula: `SUM(${refRange('M')})`, result: summary.totalFeeUnpaid }, 'SUM of UnPaid (=Amount-Paid)', `${summary.unpaidStudentsCount} Due`, 'FFFFE4E6'],
    ['Fee Collection Rate (%)', { formula: 'IF(B6>0,ROUND((B7/B6)*100,1),0)', result: summary.collectionPercent }, 'Paid / Amount * 100', '% Collected', 'FFFAF5FF'],
    ['Confirmed Admissions', { formula: `COUNTIF(${refRange('N')},"Confirmed")`, result: summary.confirmedCount }, 'COUNTIF Admission = Confirmed', 'Verified', 'FFDCFCE7'],
    ['Applied Admissions', { formula: `COUNTIF(${refRange('N')},"Applied")`, result: summary.appliedCount }, 'COUNTIF Admission = Applied', 'In Progress', 'FFEFF6FF'],
    ['Pending Admissions', { formula: `COUNTIF(${refRange('N')},"Pending")`, result: summary.pendingCount }, 'COUNTIF Admission = Pending', 'Follow Up', 'FFFEF3C7'],
    ['Objection Cases', { formula: `COUNTIF(${refRange('N')},"Objection")`, result: summary.objectionCount }, 'COUNTIF Admission = Objection', 'Needs Action', 'FFFEE2E2'],
    ['Result: Pass Count', { formula: `COUNTIF(${refRange('O')},"YES")`, result: summary.passCount }, 'COUNTIF Result = Pass', `${summary.passRatePercent}% Pass Rate`, 'FFD1FAE5'],
    ['Result: Fail Count', { formula: `COUNTIF(${refRange('P')},"YES")`, result: summary.failCount }, 'COUNTIF Result = Fail', 'Re-exam Needed', 'FFFEE2E2'],
    ['Result: Reappear Count', { formula: `COUNTIF(${refRange('Q')},"YES")`, result: summary.reappearCount }, 'COUNTIF Result = Reappear', 'Follow Up', 'FFFEF3C7'],
  ];

  metrics.forEach(([label, formulaObj, desc, note, bg]) => {
    const r = wsSummary.addRow([label, formulaObj, desc, note]);
    r.getCell(1).font = { bold: true, size: 10 };
    r.getCell(2).font = { bold: true, size: 11 };
    r.getCell(2).numFmt = '#,##0.##';
    r.eachCell((c) => {
      c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bg } };
      c.border = {
        top: { style: 'thin', color: { argb: 'FFCBD5E1' } },
        bottom: { style: 'thin', color: { argb: 'FFCBD5E1' } },
        left: { style: 'thin', color: { argb: 'FFCBD5E1' } },
        right: { style: 'thin', color: { argb: 'FFCBD5E1' } },
      };
    });
  });

  wsSummary.addRow([]);
  const clsHdr = wsSummary.addRow(['Class / Program Breakdown', 'Student Count (=COUNTIF)', 'Total Fee Amount (=SUMIF)', 'Total Paid (=SUMIF)']);
  clsHdr.eachCell((cell) => {
    cell.font = { bold: true, size: 10, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF065F46' } };
  });

  ['Matric', 'F.A', 'B.A', 'BS', 'B.Ed', 'Diploma'].forEach((cls) => {
    const clsRecords = sorted.filter((rec) => rec.programClass === cls);
    const clsAmt = clsRecords.reduce((s, rec) => s + (Number(rec.feeAmount) || 0), 0);
    const clsPaid = clsRecords.reduce((s, rec) => s + (Number(rec.feePaid) || 0), 0);
    const row = wsSummary.addRow([
      cls,
      { formula: `COUNTIF(${refRange('F')},"${cls}")`, result: clsRecords.length },
      { formula: `SUMIF(${refRange('F')},"${cls}",${refRange('K')})`, result: clsAmt },
      { formula: `SUMIF(${refRange('F')},"${cls}",${refRange('L')})`, result: clsPaid },
    ]);
    row.getCell(3).numFmt = '#,##0';
    row.getCell(4).numFmt = '#,##0';
  });

  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  triggerDownload(blob, `Students_Detail_AIOU_${getDateStamp()}.xlsx`);
}

export function exportStudentsToPDF(
  records: StudentLedgerRecord[],
  summary: SheetSummaryStats,
  includePasswords: boolean
): void {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const sorted = [...records].sort((a, b) => a.srNo - b.srNo);

  // Header Banner
  doc.setFillColor(6, 78, 59); // Deep Emerald
  doc.rect(0, 0, pageWidth, 68, 'F');
  doc.setFillColor(245, 158, 11); // Amber Accent Strip
  doc.rect(0, 64, pageWidth, 4, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.text('Students Detail AIOU — Official Owner Ledger & Current Status', 24, 29);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(209, 250, 229);
  doc.text(
    `Educare Help Desk (03451291610)  •  Exported: ${getDateStamp()}  •  Owner Access Only`,
    24,
    49
  );

  // Summary KPI Strip
  const kpiBoxes = [
    { label: 'TOTAL STUDENTS', val: `${summary.totalStudents}`, bg: [236, 253, 245], fg: [6, 95, 70] },
    { label: 'FEE AMOUNT', val: `Rs ${summary.totalFeeAmount.toLocaleString()}`, bg: [239, 246, 255], fg: [30, 64, 175] },
    { label: 'FEE PAID', val: `Rs ${summary.totalFeePaid.toLocaleString()}`, bg: [240, 253, 244], fg: [21, 128, 61] },
    { label: 'UNPAID BALANCE', val: `Rs ${summary.totalFeeUnpaid.toLocaleString()}`, bg: [255, 241, 242], fg: [190, 18, 60] },
    { label: 'CONFIRMED', val: `${summary.confirmedCount}`, bg: [245, 243, 255], fg: [107, 33, 168] },
    { label: 'PASS / FAIL / REAP', val: `${summary.passCount} / ${summary.failCount} / ${summary.reappearCount}`, bg: [255, 251, 235], fg: [146, 64, 14] },
  ];

  const boxGap = 8;
  const marginX = 24;
  const usableW = pageWidth - marginX * 2;
  const boxW = (usableW - boxGap * (kpiBoxes.length - 1)) / kpiBoxes.length;

  kpiBoxes.forEach((box, idx) => {
    const x = marginX + idx * (boxW + boxGap);
    doc.setFillColor(box.bg[0], box.bg[1], box.bg[2]);
    doc.roundedRect(x, 78, boxW, 38, 4, 4, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(box.fg[0], box.fg[1], box.fg[2]);
    doc.text(box.label, x + 8, 91);
    doc.setFontSize(10);
    doc.text(box.val, x + 8, 108);
  });

  const bodyRows = sorted.map((r) => {
    const unpaid = computeUnpaidFee(r.feeAmount, r.feePaid);
    return [
      String(r.srNo),
      r.studentName || '-',
      r.trackingId || '-',
      r.username || '-',
      includePasswords ? r.password || '-' : r.password ? '••••••' : '-',
      r.programClass || '-',
      r.challanNo || '-',
      r.courseCode || '-',
      r.semesterTerm || '-',
      r.semesterNumber || '-',
      r.feeAmount ? r.feeAmount.toLocaleString() : '0',
      r.feePaid ? r.feePaid.toLocaleString() : '0',
      unpaid.toLocaleString(),
      r.admissionStatus || '-',
      r.resultStatus === 'Pass' ? 'PASS' : '',
      r.resultStatus === 'Fail' ? 'FAIL' : '',
      r.resultStatus === 'Reappear' ? 'REAP' : '',
      r.remarks || '',
    ];
  });

  autoTable(doc, {
    startY: 126,
    margin: { left: 18, right: 18, bottom: 28 },
    theme: 'grid',
    styles: {
      fontSize: 6.5,
      cellPadding: 2.5,
      valign: 'middle',
      lineColor: [203, 213, 225],
      lineWidth: 0.4,
      textColor: [15, 23, 42],
    },
    headStyles: {
      fillColor: [15, 23, 42],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 6.5,
      halign: 'center',
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },
    head: [
      [
        { content: 'Sr', rowSpan: 2 },
        { content: "Student's Name", rowSpan: 2 },
        { content: 'Tracking ID', rowSpan: 2 },
        { content: 'Username', rowSpan: 2 },
        { content: 'Password', rowSpan: 2 },
        { content: 'Class', rowSpan: 2 },
        { content: 'Challan No', rowSpan: 2 },
        { content: 'Course Code', rowSpan: 2 },
        { content: 'Semmester', colSpan: 2, styles: { fillColor: [146, 64, 14], halign: 'center' } },
        { content: 'Fee Status (PKR)', colSpan: 3, styles: { fillColor: [30, 64, 175], halign: 'center' } },
        { content: 'Admission', rowSpan: 2, styles: { fillColor: [107, 33, 168] } },
        { content: 'Result Status', colSpan: 3, styles: { fillColor: [159, 18, 57], halign: 'center' } },
        { content: 'Remarks', rowSpan: 2 },
      ],
      [
        { content: 'Spr/Aut', styles: { fillColor: [180, 83, 9] } },
        { content: 'Sem #', styles: { fillColor: [180, 83, 9] } },
        { content: 'Amount', styles: { fillColor: [29, 78, 216] } },
        { content: 'Paid', styles: { fillColor: [21, 128, 61] } },
        { content: 'UnPaid', styles: { fillColor: [190, 18, 60] } },
        { content: 'Pass', styles: { fillColor: [22, 101, 52] } },
        { content: 'Fail', styles: { fillColor: [185, 28, 28] } },
        { content: 'Reap', styles: { fillColor: [217, 119, 6] } },
      ],
    ],
    body: bodyRows,
    foot: [
      [
        'SUM',
        `${summary.totalStudents} Students`,
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        summary.totalFeeAmount.toLocaleString(),
        summary.totalFeePaid.toLocaleString(),
        summary.totalFeeUnpaid.toLocaleString(),
        `${summary.confirmedCount} Conf.`,
        `${summary.passCount}`,
        `${summary.failCount}`,
        `${summary.reappearCount}`,
        `Collection: ${summary.collectionPercent}%`,
      ],
    ],
    footStyles: {
      fillColor: [6, 78, 59],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 7,
    },
    didParseCell: (data) => {
      if (data.section === 'body') {
        const colIdx = data.column.index;
        const val = String(data.cell.raw || '');
        if (colIdx === 12 && val !== '0') {
          data.cell.styles.textColor = [190, 18, 60];
          data.cell.styles.fontStyle = 'bold';
          data.cell.styles.fillColor = [255, 241, 242];
        } else if (colIdx === 11 && val !== '0') {
          data.cell.styles.textColor = [21, 128, 61];
          data.cell.styles.fontStyle = 'bold';
        } else if (colIdx === 13 && (val === 'Confirmed' || val === 'Verified')) {
          data.cell.styles.fillColor = [220, 252, 231];
          data.cell.styles.textColor = [22, 101, 52];
          data.cell.styles.fontStyle = 'bold';
        } else if (colIdx === 13 && val === 'Objection') {
          data.cell.styles.fillColor = [254, 226, 226];
          data.cell.styles.textColor = [185, 28, 28];
          data.cell.styles.fontStyle = 'bold';
        } else if (colIdx === 14 && val === 'PASS') {
          data.cell.styles.fillColor = [209, 250, 229];
          data.cell.styles.textColor = [6, 95, 70];
          data.cell.styles.fontStyle = 'bold';
          data.cell.styles.halign = 'center';
        } else if (colIdx === 15 && val === 'FAIL') {
          data.cell.styles.fillColor = [254, 226, 226];
          data.cell.styles.textColor = [153, 27, 27];
          data.cell.styles.fontStyle = 'bold';
          data.cell.styles.halign = 'center';
        } else if (colIdx === 16 && val === 'REAP') {
          data.cell.styles.fillColor = [254, 243, 199];
          data.cell.styles.textColor = [146, 64, 14];
          data.cell.styles.fontStyle = 'bold';
          data.cell.styles.halign = 'center';
        }
      }
    },
    didDrawPage: (data) => {
      const pageCount = doc.getNumberOfPages();
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(
        `Students Detail AIOU • Page ${data.pageNumber} of ${pageCount}`,
        pageWidth / 2,
        doc.internal.pageSize.getHeight() - 12,
        { align: 'center' }
      );
    },
  });

  doc.save(`Students_Detail_AIOU_${getDateStamp()}.pdf`);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function fitText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (!text) return '';
  if (ctx.measureText(text).width <= maxWidth) return text;
  let trimmed = text;
  while (trimmed.length > 1 && ctx.measureText(trimmed + '...').width > maxWidth) {
    trimmed = trimmed.slice(0, -1);
  }
  return trimmed + '...';
}

export function exportStudentsToJPG(
  records: StudentLedgerRecord[],
  summary: SheetSummaryStats,
  includePasswords: boolean
): void {
  const sorted = [...records].sort((a, b) => a.srNo - b.srNo);
  const canvasWidth = 2400;
  const paddingX = 36;
  const headerBannerH = 120;
  const kpiStripH = 104;
  const groupHeaderH = 38;
  const colHeaderH = 42;
  const rowH = 38;
  const footerRowH = 48;
  const bottomPad = 48;

  const totalHeight =
    headerBannerH +
    kpiStripH +
    groupHeaderH +
    colHeaderH +
    sorted.length * rowH +
    footerRowH +
    bottomPad;

  const canvas = document.createElement('canvas');
  canvas.width = canvasWidth;
  canvas.height = totalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, canvasWidth, totalHeight);

  // Top Header Gradient
  const grad = ctx.createLinearGradient(0, 0, canvasWidth, 0);
  grad.addColorStop(0, '#064E3B');
  grad.addColorStop(0.55, '#0F172A');
  grad.addColorStop(1, '#1E3A8A');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvasWidth, headerBannerH);

  ctx.fillStyle = '#F59E0B';
  ctx.fillRect(0, headerBannerH - 6, canvasWidth, 6);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 36px Arial, sans-serif';
  ctx.fillText('Students Detail AIOU — Official Status & Fee Ledger', paddingX, 54);

  ctx.fillStyle = '#A7F3D0';
  ctx.font = 'bold 18px Arial, sans-serif';
  ctx.fillText(
    `Educare Help Desk (03451291610)  •  Exported: ${getDateStamp()}  •  Owner Protected Sheet`,
    paddingX,
    90
  );

  // KPI Cards Strip
  const kpis = [
    { title: 'TOTAL STUDENTS', val: `${summary.totalStudents}`, bg: '#ECFDF5', border: '#6EE7B7', text: '#065F46' },
    { title: 'TOTAL FEE AMOUNT', val: `PKR ${summary.totalFeeAmount.toLocaleString()}`, bg: '#EFF6FF', border: '#93C5FD', text: '#1E40AF' },
    { title: 'TOTAL PAID', val: `PKR ${summary.totalFeePaid.toLocaleString()}`, bg: '#F0FDF4', border: '#86EFAC', text: '#166534' },
    { title: 'UNPAID BALANCE', val: `PKR ${summary.totalFeeUnpaid.toLocaleString()}`, bg: '#FFF1F2', border: '#FDA4AF', text: '#BE123C' },
    { title: 'COLLECTION %', val: `${summary.collectionPercent}%`, bg: '#FAF5FF', border: '#D8B4FE', text: '#6B21A8' },
    { title: 'PASS / FAIL / REAP', val: `${summary.passCount} / ${summary.failCount} / ${summary.reappearCount}`, bg: '#FFFBEB', border: '#FCD34D', text: '#92400E' },
  ];

  const kpiGap = 16;
  const kpiWidth = (canvasWidth - paddingX * 2 - kpiGap * (kpis.length - 1)) / kpis.length;
  const kpiY = headerBannerH + 16;

  kpis.forEach((k, i) => {
    const x = paddingX + i * (kpiWidth + kpiGap);
    ctx.fillStyle = k.bg;
    drawRoundedRect(ctx, x, kpiY, kpiWidth, 72, 10);
    ctx.fill();
    ctx.strokeStyle = k.border;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = k.text;
    ctx.font = 'bold 13px Arial, sans-serif';
    ctx.fillText(k.title, x + 16, kpiY + 26);
    ctx.font = 'bold 23px Arial, sans-serif';
    ctx.fillText(k.val, x + 16, kpiY + 56);
  });

  // Table Geometry (total width = 2328)
  const cols = [
    { label: 'Sr', w: 58, align: 'center', hdrBg: '#1E293B' },
    { label: "Student's Name", w: 220, align: 'left', hdrBg: '#065F46' },
    { label: 'Tracking ID', w: 130, align: 'left', hdrBg: '#065F46' },
    { label: 'Username', w: 130, align: 'left', hdrBg: '#3730A3' },
    { label: 'Password', w: 120, align: 'left', hdrBg: '#3730A3' },
    { label: 'Class', w: 115, align: 'center', hdrBg: '#115E59' },
    { label: 'Challan No', w: 130, align: 'left', hdrBg: '#115E59' },
    { label: 'Course Code', w: 165, align: 'left', hdrBg: '#115E59' },
    { label: 'Spr/Aut', w: 95, align: 'center', hdrBg: '#B45309' },
    { label: 'Sem #', w: 115, align: 'center', hdrBg: '#B45309' },
    { label: 'Amount', w: 105, align: 'right', hdrBg: '#1D4ED8' },
    { label: 'Paid', w: 105, align: 'right', hdrBg: '#15803D' },
    { label: 'UnPaid', w: 105, align: 'right', hdrBg: '#BE123C' },
    { label: 'Admission Status', w: 145, align: 'center', hdrBg: '#6B21A8' },
    { label: 'Pass', w: 72, align: 'center', hdrBg: '#166534' },
    { label: 'Fail', w: 72, align: 'center', hdrBg: '#B91C1C' },
    { label: 'Reap', w: 76, align: 'center', hdrBg: '#D97706' },
    { label: 'Remarks', w: 270, align: 'left', hdrBg: '#334155' },
  ] as const;

  const colXs: number[] = [];
  let cursorX = paddingX;
  for (const c of cols) {
    colXs.push(cursorX);
    cursorX += c.w;
  }
  const tableW = cursorX - paddingX;
  const tableTopY = headerBannerH + kpiStripH;

  // Group Header Row
  const drawGroup = (startIdx: number, endIdx: number, title: string, bg: string) => {
    const gx = colXs[startIdx];
    const gw = cols.slice(startIdx, endIdx + 1).reduce((s, c) => s + c.w, 0);
    ctx.fillStyle = bg;
    ctx.fillRect(gx, tableTopY, gw, groupHeaderH);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(gx, tableTopY, gw, groupHeaderH);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 15px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, gx + gw / 2, tableTopY + 24);
  };

  drawGroup(0, 7, 'STUDENT IDENTITY, PORTAL CREDENTIALS & COURSE DETAILS', '#0F172A');
  drawGroup(8, 9, 'SEMMESTER', '#92400E');
  drawGroup(10, 12, 'FEE STATUS (PKR)', '#1E40AF');
  drawGroup(13, 13, 'ADMISSION', '#581C87');
  drawGroup(14, 16, 'RESULT STATUS', '#9F1239');
  drawGroup(17, 17, 'NOTES', '#1E293B');

  // Column Subheaders
  const subHdrY = tableTopY + groupHeaderH;
  cols.forEach((c, idx) => {
    const x = colXs[idx];
    ctx.fillStyle = c.hdrBg;
    ctx.fillRect(x, subHdrY, c.w, colHeaderH);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, subHdrY, c.w, colHeaderH);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 14px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(c.label, x + c.w / 2, subHdrY + 26);
  });

  // Data Rows
  const dataStartY = subHdrY + colHeaderH;
  sorted.forEach((r, rowIdx) => {
    const y = dataStartY + rowIdx * rowH;
    const unpaid = computeUnpaidFee(r.feeAmount, r.feePaid);

    const rowBg = rowIdx % 2 === 0 ? '#FFFFFF' : '#F1F5F9';
    ctx.fillStyle = rowBg;
    ctx.fillRect(paddingX, y, tableW, rowH);

    const cells = [
      String(r.srNo),
      r.studentName || '',
      r.trackingId || '',
      r.username || '',
      includePasswords ? r.password || '' : r.password ? '••••••' : '',
      r.programClass || '',
      r.challanNo || '',
      r.courseCode || '',
      r.semesterTerm || '',
      r.semesterNumber || '',
      r.feeAmount ? r.feeAmount.toLocaleString() : '0',
      r.feePaid ? r.feePaid.toLocaleString() : '0',
      unpaid.toLocaleString(),
      r.admissionStatus || '',
      r.resultStatus === 'Pass' ? 'PASS' : '',
      r.resultStatus === 'Fail' ? 'FAIL' : '',
      r.resultStatus === 'Reappear' ? 'REAP' : '',
      r.remarks || '',
    ];

    cells.forEach((val, colIdx) => {
      const c = cols[colIdx];
      const x = colXs[colIdx];

      // Cell highlight backgrounds
      if (colIdx === 12 && unpaid > 0) {
        ctx.fillStyle = '#FFE4E6';
        ctx.fillRect(x, y, c.w, rowH);
      } else if (colIdx === 11 && r.feePaid > 0) {
        ctx.fillStyle = '#DCFCE7';
        ctx.fillRect(x, y, c.w, rowH);
      } else if (colIdx === 13 && (val === 'Confirmed' || val === 'Verified')) {
        ctx.fillStyle = '#DCFCE7';
        ctx.fillRect(x, y, c.w, rowH);
      } else if (colIdx === 13 && val === 'Objection') {
        ctx.fillStyle = '#FEE2E2';
        ctx.fillRect(x, y, c.w, rowH);
      } else if (colIdx === 14 && val === 'PASS') {
        ctx.fillStyle = '#D1FAE5';
        ctx.fillRect(x, y, c.w, rowH);
      } else if (colIdx === 15 && val === 'FAIL') {
        ctx.fillStyle = '#FEE2E2';
        ctx.fillRect(x, y, c.w, rowH);
      } else if (colIdx === 16 && val === 'REAP') {
        ctx.fillStyle = '#FEF3C7';
        ctx.fillRect(x, y, c.w, rowH);
      }

      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, c.w, rowH);

      // Text Styling
      ctx.fillStyle = '#0F172A';
      ctx.font = colIdx === 1 ? 'bold 14px Arial, sans-serif' : '14px Arial, sans-serif';
      if (colIdx === 12 && unpaid > 0) {
        ctx.fillStyle = '#BE123C';
        ctx.font = 'bold 14px Arial, sans-serif';
      } else if (colIdx === 11 && r.feePaid > 0) {
        ctx.fillStyle = '#166534';
        ctx.font = 'bold 14px Arial, sans-serif';
      } else if (colIdx === 14 && val === 'PASS') {
        ctx.fillStyle = '#065F46';
        ctx.font = 'bold 13px Arial, sans-serif';
      } else if (colIdx === 15 && val === 'FAIL') {
        ctx.fillStyle = '#991B1B';
        ctx.font = 'bold 13px Arial, sans-serif';
      } else if (colIdx === 16 && val === 'REAP') {
        ctx.fillStyle = '#92400E';
        ctx.font = 'bold 13px Arial, sans-serif';
      }

      const clipped = fitText(ctx, val, c.w - 14);
      if (c.align === 'center') {
        ctx.textAlign = 'center';
        ctx.fillText(clipped, x + c.w / 2, y + 24);
      } else if (c.align === 'right') {
        ctx.textAlign = 'right';
        ctx.fillText(clipped, x + c.w - 8, y + 24);
      } else {
        ctx.textAlign = 'left';
        ctx.fillText(clipped, x + 8, y + 24);
      }
    });
  });

  // Grand Totals Footer Row
  const footerY = dataStartY + sorted.length * rowH;
  ctx.fillStyle = '#064E3B';
  ctx.fillRect(paddingX, footerY, tableW, footerRowH);

  const footerVals = [
    'SUM',
    `${summary.totalStudents} Students`,
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    summary.totalFeeAmount.toLocaleString(),
    summary.totalFeePaid.toLocaleString(),
    summary.totalFeeUnpaid.toLocaleString(),
    `${summary.confirmedCount} Conf.`,
    `${summary.passCount}`,
    `${summary.failCount}`,
    `${summary.reappearCount}`,
    `Collection: ${summary.collectionPercent}% • Pass: ${summary.passRatePercent}%`,
  ];

  footerVals.forEach((val, idx) => {
    const c = cols[idx];
    const x = colXs[idx];
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, footerY, c.w, footerRowH);
    ctx.fillStyle = idx >= 10 && idx <= 12 ? '#FCD34D' : '#FFFFFF';
    ctx.font = 'bold 14px Arial, sans-serif';
    const clipped = fitText(ctx, val, c.w - 12);
    if (c.align === 'center') {
      ctx.textAlign = 'center';
      ctx.fillText(clipped, x + c.w / 2, footerY + 29);
    } else if (c.align === 'right') {
      ctx.textAlign = 'right';
      ctx.fillText(clipped, x + c.w - 8, footerY + 29);
    } else {
      ctx.textAlign = 'left';
      ctx.fillText(clipped, x + 8, footerY + 29);
    }
  });

  // Download Trigger
  const dataUrl = canvas.toDataURL('image/jpeg', 0.94);
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `Students_Detail_AIOU_${getDateStamp()}.jpg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
