import ExcelJS from 'exceljs';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  ADMISSION_DOCUMENT_OPTIONS,
  AttendanceStatusCode,
  SCHOOL_FORM_ADDRESS,
  SCHOOL_FORM_CONTACT,
  SCHOOL_FORM_DECLARATION,
  SCHOOL_FORM_TAGLINE,
  SchoolAdmissionDoc,
  SchoolExamResultDoc,
  SchoolFeeVoucherDoc,
  SchoolNoticeDoc,
  SchoolSettingsDoc,
  SchoolStaffDoc,
  SchoolStudentDoc,
  SchoolTimetableDoc,
  formatCurrency,
} from '../types/schoolTypes';
import { printHtmlViaIframe } from './testSessionExport';

function escapeHtml(text: string): string {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const PRINT_BASE_CSS = `
  @page { size: A4; margin: 10mm; }
  body { font-family: 'Segoe UI', Tahoma, Arial, sans-serif; color: #0f172a; font-size: 9.5pt; margin: 0; padding: 12px; line-height: 1.4; }
  .school-hdr { border-bottom: 2px solid #064e3b; padding-bottom: 8px; margin-bottom: 12px; text-align: center; }
  .school-hdr h1 { margin: 0; font-size: 14pt; color: #064e3b; letter-spacing: 0.2px; }
  .school-hdr .sub { font-size: 8.5pt; color: #334155; margin-top: 2px; }
  table { width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 8.8pt; }
  th, td { border: 1px solid #cbd5e1; padding: 5px 7px; text-align: left; }
  th { background: #f1f5f9; color: #0f172a; font-weight: 700; }
  .right { text-align: right; }
  .center { text-align: center; }
  .sig-row { display: flex; justify-content: space-between; margin-top: 34px; font-size: 8.5pt; }
  .sig-box { width: 28%; text-align: center; border-top: 1px solid #475569; padding-top: 4px; }
  .voucher-grid { display: flex; gap: 8px; }
  .voucher-copy { flex: 1; border: 1.5px solid #064e3b; padding: 8px; border-radius: 4px; font-size: 8pt; }
  .voucher-copy h2 { margin: 0; font-size: 9.5pt; color: #064e3b; text-align: center; }
  .copy-tag { text-align: center; font-weight: 700; font-size: 7.5pt; background: #ecfdf5; border: 1px solid #a7f3d0; padding: 2px 4px; margin: 4px 0 6px; }
  .id-card { width: 320px; border: 2px solid #064e3b; border-radius: 8px; overflow: hidden; margin: 20px auto; }
  .id-head { background: #064e3b; color: #ffffff; padding: 10px 12px; text-align: center; }
  .id-head h2 { margin: 0; font-size: 11pt; }
  .id-head p { margin: 2px 0 0; font-size: 7.5pt; color: #fde68a; }
  .id-body { padding: 12px; font-size: 9pt; }
  .id-row { display: flex; justify-content: space-between; border-bottom: 1px dashed #cbd5e1; padding: 4px 0; }
  .cert-box { border: 4px double #064e3b; padding: 28px 30px; min-height: 520px; }
  .cert-title { text-align: center; font-size: 16pt; font-weight: 800; color: #064e3b; margin: 16px 0; text-decoration: underline; }
  .cert-text { font-size: 11pt; line-height: 2; text-align: justify; }
`;

export function printFeeVoucher3Copy(
  fee: SchoolFeeVoucherDoc,
  settings: SchoolSettingsDoc
): void {
  const balance = Math.max(0, fee.totalAmount - fee.paidAmount);
  const copies = ['School Office Copy', 'Bank / Deposit Copy', 'Parent / Student Copy'];
  const copiesHtml = copies
    .map(
      (label) => `
      <div class="voucher-copy">
        <h2>${escapeHtml(settings.schoolName)}</h2>
        <div style="text-align:center;font-size:7pt;color:#475569;">${escapeHtml(settings.campusAddress)} | Ph: ${escapeHtml(settings.phone)}</div>
        <div class="copy-tag">${escapeHtml(label)}</div>
        <table>
          <tr><th>Challan #</th><td><strong>${escapeHtml(fee.challanNo)}</strong></td></tr>
          <tr><th>Month</th><td>${escapeHtml(fee.billingMonth)}</td></tr>
          <tr><th>Due Date</th><td><strong>${escapeHtml(fee.dueDate)}</strong></td></tr>
          <tr><th>Student</th><td><strong>${escapeHtml(fee.studentName)}</strong></td></tr>
          <tr><th>Father</th><td>${escapeHtml(fee.fatherName)}</td></tr>
          <tr><th>Class / Roll</th><td>${escapeHtml(fee.className)}-${escapeHtml(fee.section)} / #${escapeHtml(fee.rollNo || '-')}</td></tr>
        </table>
        <table>
          <tr><th>Description</th><th class="right">Amount</th></tr>
          <tr><td>Monthly Tuition Fee</td><td class="right">${formatCurrency(fee.tuitionFee)}</td></tr>
          <tr><td>Exam / Lab / Transport</td><td class="right">${formatCurrency(fee.extraFee)}</td></tr>
          <tr><td>Discount / Concession</td><td class="right">-${formatCurrency(fee.discount)}</td></tr>
          <tr><td>Late Fine</td><td class="right">${formatCurrency(fee.lateFine)}</td></tr>
          <tr><th>Total Payable</th><th class="right">${formatCurrency(fee.totalAmount)}</th></tr>
          <tr><td>Paid Amount</td><td class="right">${formatCurrency(fee.paidAmount)}</td></tr>
          <tr><th>Remaining Balance</th><th class="right">${formatCurrency(balance)}</th></tr>
        </table>
        <div style="font-size:7.5pt;margin-top:6px;">Status: <strong>${escapeHtml(fee.status)}</strong>${fee.paidDate ? ` · Paid: ${escapeHtml(fee.paidDate)}` : ''}</div>
        ${fee.notes ? `<div style="font-size:7pt;color:#475569;margin-top:3px;">Note: ${escapeHtml(fee.notes)}</div>` : ''}
        <div style="display:flex;justify-content:space-between;margin-top:26px;font-size:7pt;">
          <span style="border-top:1px solid #475569;padding-top:2px;">Depositor Sign</span>
          <span style="border-top:1px solid #475569;padding-top:2px;">Accountant / Stamp</span>
        </div>
      </div>`
    )
    .join('');

  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8" /><title>Fee Voucher ${escapeHtml(fee.challanNo)}</title>
    <style>${PRINT_BASE_CSS} @page { size: A4 landscape; margin: 8mm; }</style></head>
    <body><div class="voucher-grid">${copiesHtml}</div></body></html>`;
  printHtmlViaIframe(html);
}

export function printStudentIdCard(
  student: SchoolStudentDoc,
  settings: SchoolSettingsDoc
): void {
  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8" /><title>Student ID ${escapeHtml(student.admissionNo)}</title>
    <style>${PRINT_BASE_CSS}</style></head>
    <body>
      <div class="id-card">
        <div class="id-head">
          <h2>${escapeHtml(settings.schoolName)}</h2>
          <p>${escapeHtml(settings.campusAddress)} · Session ${escapeHtml(settings.academicSession)}</p>
        </div>
        <div class="id-body">
          <div style="text-align:center;font-weight:800;font-size:11.5pt;color:#064e3b;margin-bottom:8px;">STUDENT IDENTITY CARD</div>
          <div class="id-row"><span><strong>Name:</strong></span><span>${escapeHtml(student.fullName)}</span></div>
          <div class="id-row"><span><strong>Father:</strong></span><span>${escapeHtml(student.fatherName)}</span></div>
          <div class="id-row"><span><strong>Adm #:</strong></span><span>${escapeHtml(student.admissionNo)}</span></div>
          <div class="id-row"><span><strong>Class / Sec:</strong></span><span>${escapeHtml(student.className)} - ${escapeHtml(student.section)}</span></div>
          <div class="id-row"><span><strong>Roll #:</strong></span><span>${escapeHtml(student.rollNo || '-')}</span></div>
          <div class="id-row"><span><strong>Phone:</strong></span><span>${escapeHtml(student.phone || '-')}</span></div>
          <div class="id-row"><span><strong>B-Form:</strong></span><span>${escapeHtml(student.bForm || '-')}</span></div>
          <div style="display:flex;justify-content:space-between;margin-top:24px;font-size:7.5pt;">
            <span style="border-top:1px solid #475569;padding-top:2px;">Principal Signature</span>
            <span>Helpline: ${escapeHtml(settings.phone)}</span>
          </div>
        </div>
      </div>
    </body></html>`;
  printHtmlViaIframe(html);
}

export function printStudentCertificate(
  student: SchoolStudentDoc,
  settings: SchoolSettingsDoc,
  certType: 'Bonafide Certificate' | 'Character Certificate' | 'School Leaving Certificate'
): void {
  const today = new Date().toLocaleDateString('en-GB');
  const bodyText =
    certType === 'Bonafide Certificate'
      ? `This is to certify that <strong>${escapeHtml(student.fullName)}</strong> ${student.gender === 'Female' ? 'D/O' : 'S/O'} <strong>${escapeHtml(student.fatherName)}</strong>, Admission No. <strong>${escapeHtml(student.admissionNo)}</strong>, Date of Birth <strong>${escapeHtml(student.dob || 'as per record')}</strong>, is a bonafide student of this institution currently studying in <strong>${escapeHtml(student.className)} (Section ${escapeHtml(student.section)})</strong> during academic session <strong>${escapeHtml(settings.academicSession)}</strong>.`
      : certType === 'Character Certificate'
      ? `This is to certify that <strong>${escapeHtml(student.fullName)}</strong> ${student.gender === 'Female' ? 'D/O' : 'S/O'} <strong>${escapeHtml(student.fatherName)}</strong>, Admission No. <strong>${escapeHtml(student.admissionNo)}</strong>, has remained a regular student of <strong>${escapeHtml(student.className)}-${escapeHtml(student.section)}</strong>. To the best of my knowledge, ${student.gender === 'Female' ? 'she' : 'he'} bears a good moral character and never took part in any undesirable activity.`
      : `This is to certify that <strong>${escapeHtml(student.fullName)}</strong> ${student.gender === 'Female' ? 'D/O' : 'S/O'} <strong>${escapeHtml(student.fatherName)}</strong>, B-Form No. <strong>${escapeHtml(student.bForm || 'N/A')}</strong>, was admitted on <strong>${escapeHtml(student.admissionDate)}</strong> under Admission No. <strong>${escapeHtml(student.admissionNo)}</strong>. At the time of leaving, ${student.gender === 'Female' ? 'she' : 'he'} was studying in <strong>${escapeHtml(student.className)} (Section ${escapeHtml(student.section)})</strong>. All school dues have been cleared.`;

  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8" /><title>${escapeHtml(certType)} - ${escapeHtml(student.fullName)}</title>
    <style>${PRINT_BASE_CSS}</style></head>
    <body>
      <div class="cert-box">
        <div class="school-hdr">
          <h1>${escapeHtml(settings.schoolName)}</h1>
          <div class="sub">${escapeHtml(settings.campusAddress)} · Phone: ${escapeHtml(settings.phone)} · Email: ${escapeHtml(settings.email)}</div>
          <div class="sub" style="font-style:italic;">"${escapeHtml(settings.motto)}"</div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:9pt;margin-bottom:20px;">
          <span><strong>Ref #:</strong> EKGS/${escapeHtml(student.admissionNo)}</span>
          <span><strong>Date:</strong> ${escapeHtml(today)}</span>
        </div>
        <div class="cert-title">${escapeHtml(certType)}</div>
        <p class="cert-text">${bodyText}</p>
        <p class="cert-text" style="margin-top:16px;">We wish ${student.gender === 'Female' ? 'her' : 'him'} bright success in all future academic endeavors.</p>
        <div class="sig-row" style="margin-top:90px;">
          <div class="sig-box">Class Teacher</div>
          <div class="sig-box">Office Seal</div>
          <div class="sig-box">Principal (${escapeHtml(settings.principalName)})</div>
        </div>
      </div>
    </body></html>`;
  printHtmlViaIframe(html);
}

export function printExamReportCard(
  exam: SchoolExamResultDoc,
  settings: SchoolSettingsDoc
): void {
  const rowsHtml = exam.subjects
    .map((s, idx) => {
      const pct = s.total > 0 ? Math.round((s.obtained / s.total) * 100) : 0;
      return `<tr>
        <td class="center">${idx + 1}</td>
        <td><strong>${escapeHtml(s.name)}</strong></td>
        <td class="center">${s.total}</td>
        <td class="center"><strong>${s.obtained}</strong></td>
        <td class="center">${pct}%</td>
        <td class="center">${pct >= 33 ? 'Pass' : 'Fail'}</td>
      </tr>`;
    })
    .join('');

  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8" /><title>Result Card ${escapeHtml(exam.studentName)}</title>
    <style>${PRINT_BASE_CSS}</style></head>
    <body>
      <div class="cert-box" style="padding:20px 24px;min-height:auto;">
        <div class="school-hdr">
          <h1>${escapeHtml(settings.schoolName)}</h1>
          <div class="sub">${escapeHtml(settings.campusAddress)} · Phone: ${escapeHtml(settings.phone)}</div>
          <div class="sub"><strong>OFFICIAL STUDENT RESULT CARD — ${escapeHtml(exam.term)} (${escapeHtml(exam.examYear)})</strong></div>
        </div>
        <table>
          <tr><th>Student Name</th><td><strong>${escapeHtml(exam.studentName)}</strong></td><th>Roll No</th><td>${escapeHtml(exam.rollNo || '-')}</td></tr>
          <tr><th>Father Name</th><td>${escapeHtml(exam.fatherName)}</td><th>Class / Section</th><td>${escapeHtml(exam.className)} - ${escapeHtml(exam.section)}</td></tr>
        </table>
        <table>
          <thead><tr><th class="center" style="width:8%">#</th><th>Subject</th><th class="center" style="width:15%">Total Marks</th><th class="center" style="width:15%">Obtained</th><th class="center" style="width:12%">%</th><th class="center" style="width:12%">Status</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
          <tfoot>
            <tr>
              <th colspan="2" class="right">Grand Total</th>
              <th class="center">${exam.totalMarks}</th>
              <th class="center">${exam.obtainedMarks}</th>
              <th class="center">${exam.percentage.toFixed(1)}%</th>
              <th class="center">Grade ${escapeHtml(exam.grade)}</th>
            </tr>
          </tfoot>
        </table>
        <div style="margin-top:10px;font-size:9pt;"><strong>Teacher Remarks:</strong> ${escapeHtml(exam.remarks || 'Good effort.')}</div>
        <div style="margin-top:8px;font-size:8pt;color:#475569;">Grading Scale: A+ (80%+) · A (70–79%) · B (60–69%) · C (50–59%) · D (33–49%) · F (Below 33%)</div>
        <div class="sig-row" style="margin-top:46px;">
          <div class="sig-box">Class Teacher</div>
          <div class="sig-box">Parent / Guardian</div>
          <div class="sig-box">Principal (${escapeHtml(settings.principalName)})</div>
        </div>
      </div>
    </body></html>`;
  printHtmlViaIframe(html);
}

export function printStaffSalarySlip(
  staff: SchoolStaffDoc,
  settings: SchoolSettingsDoc,
  monthLabel: string
): void {
  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8" /><title>Salary Slip ${escapeHtml(staff.fullName)}</title>
    <style>${PRINT_BASE_CSS}</style></head>
    <body>
      <div class="school-hdr">
        <h1>${escapeHtml(settings.schoolName)}</h1>
        <div class="sub">${escapeHtml(settings.campusAddress)} · Ph: ${escapeHtml(settings.phone)}</div>
        <div class="sub"><strong>STAFF SALARY SLIP — ${escapeHtml(monthLabel)}</strong></div>
      </div>
      <table>
        <tr><th>Employee ID</th><td>${escapeHtml(staff.employeeId)}</td><th>Month</th><td>${escapeHtml(monthLabel)}</td></tr>
        <tr><th>Full Name</th><td><strong>${escapeHtml(staff.fullName)}</strong></td><th>Designation</th><td>${escapeHtml(staff.designation)}</td></tr>
        <tr><th>CNIC</th><td>${escapeHtml(staff.cnic || '-')}</td><th>Assigned Class</th><td>${escapeHtml(staff.assignedClass || '-')}</td></tr>
        <tr><th>Phone</th><td>${escapeHtml(staff.phone || '-')}</td><th>Payment Status</th><td><strong>${staff.salaryPaidMonth === monthLabel ? 'PAID' : 'PENDING'}</strong></td></tr>
      </table>
      <table>
        <tr><th>Earnings</th><th class="right">Amount (PKR)</th></tr>
        <tr><td>Basic Monthly Salary</td><td class="right">${formatCurrency(staff.monthlySalary)}</td></tr>
        <tr><th>Net Payable Salary</th><th class="right">${formatCurrency(staff.monthlySalary)}</th></tr>
      </table>
      <div class="sig-row" style="margin-top:48px;">
        <div class="sig-box">Employee Signature</div>
        <div class="sig-box">Accountant</div>
        <div class="sig-box">Principal (${escapeHtml(settings.principalName)})</div>
      </div>
    </body></html>`;
  printHtmlViaIframe(html);
}

export function printAttendanceRegister(
  settings: SchoolSettingsDoc,
  className: string,
  section: string,
  date: string,
  students: SchoolStudentDoc[],
  records: Record<string, AttendanceStatusCode>
): void {
  const statusLabel: Record<AttendanceStatusCode, string> = {
    P: 'Present',
    A: 'Absent',
    L: 'Leave',
    T: 'Late',
  };
  const rows = students
    .map(
      (s, i) => `<tr>
      <td class="center">${i + 1}</td>
      <td>${escapeHtml(s.rollNo || s.admissionNo)}</td>
      <td><strong>${escapeHtml(s.fullName)}</strong></td>
      <td>${escapeHtml(s.fatherName)}</td>
      <td class="center"><strong>${statusLabel[records[s.id] || 'P']}</strong></td>
    </tr>`
    )
    .join('');

  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8" /><title>Attendance ${escapeHtml(date)}</title>
    <style>${PRINT_BASE_CSS}</style></head>
    <body>
      <div class="school-hdr">
        <h1>${escapeHtml(settings.schoolName)}</h1>
        <div class="sub">Daily Attendance Register · Class ${escapeHtml(className)} - ${escapeHtml(section)} · Date: ${escapeHtml(date)}</div>
      </div>
      <table>
        <thead><tr><th class="center">#</th><th>Roll / Adm #</th><th>Student Name</th><th>Father Name</th><th class="center">Status</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="sig-row"><div class="sig-box">Class Teacher</div><div class="sig-box">Principal</div></div>
    </body></html>`;
  printHtmlViaIframe(html);
}

export function printNoticeCircular(
  notice: SchoolNoticeDoc,
  settings: SchoolSettingsDoc
): void {
  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8" /><title>${escapeHtml(notice.title)}</title>
    <style>${PRINT_BASE_CSS}</style></head>
    <body>
      <div class="cert-box" style="min-height:360px;">
        <div class="school-hdr">
          <h1>${escapeHtml(settings.schoolName)}</h1>
          <div class="sub">${escapeHtml(settings.campusAddress)} · Ph: ${escapeHtml(settings.phone)}</div>
          <div class="sub"><strong>OFFICIAL ${escapeHtml(notice.entryType.toUpperCase())}</strong></div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:9pt;margin-bottom:16px;">
          <span><strong>For:</strong> ${escapeHtml(notice.audience)} (${escapeHtml(notice.className)})</span>
          <span><strong>Date:</strong> ${escapeHtml(notice.eventDate)}</span>
        </div>
        <h2 style="color:#064e3b;margin-bottom:10px;">${escapeHtml(notice.title)}</h2>
        <p style="font-size:10.5pt;line-height:1.8;white-space:pre-line;">${escapeHtml(notice.body)}</p>
        <div class="sig-row" style="margin-top:64px;">
          <div class="sig-box">Issued By</div>
          <div class="sig-box">Principal (${escapeHtml(settings.principalName)})</div>
        </div>
      </div>
    </body></html>`;
  printHtmlViaIframe(html);
}

export function printClassTimetable(
  timetables: SchoolTimetableDoc[],
  className: string,
  section: string,
  settings: SchoolSettingsDoc
): void {
  const sectionsHtml = timetables
    .map(
      (tt) => `<h3 style="margin:12px 0 4px;color:#064e3b;">${escapeHtml(tt.dayOfWeek)}</h3>
      <table>
        <thead><tr><th class="center" style="width:10%">Period</th><th style="width:22%">Time</th><th style="width:36%">Subject</th><th>Teacher</th></tr></thead>
        <tbody>${tt.periods
          .map(
            (p) => `<tr><td class="center">${p.periodNo}</td><td>${escapeHtml(p.time)}</td><td><strong>${escapeHtml(p.subject)}</strong></td><td>${escapeHtml(p.teacherName || '-')}</td></tr>`
          )
          .join('')}</tbody>
      </table>`
    )
    .join('');

  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8" /><title>Timetable ${escapeHtml(className)}</title>
    <style>${PRINT_BASE_CSS}</style></head>
    <body>
      <div class="school-hdr">
        <h1>${escapeHtml(settings.schoolName)}</h1>
        <div class="sub">Weekly Class Timetable · ${escapeHtml(className)} - Section ${escapeHtml(section)} · Session ${escapeHtml(settings.academicSession)}</div>
      </div>
      ${sectionsHtml || '<p>No timetable entries saved yet.</p>'}
    </body></html>`;
  printHtmlViaIframe(html);
}

export async function exportStudentsExcel(
  students: SchoolStudentDoc[],
  schoolName: string
): Promise<void> {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet('Students Registry');
  ws.addRow([`${schoolName} — Students Registry`]);
  ws.addRow([
    'Adm No',
    'Roll No',
    'Student Name',
    'Father Name',
    'Gender',
    'Class',
    'Section',
    'B-Form',
    'Phone',
    'Monthly Fee',
    'Status',
    'Address',
  ]);
  students.forEach((s) =>
    ws.addRow([
      s.admissionNo,
      s.rollNo,
      s.fullName,
      s.fatherName,
      s.gender,
      s.className,
      s.section,
      s.bForm,
      s.phone,
      s.monthlyFee,
      s.status,
      s.address,
    ])
  );
  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `EKGS_Notak_Students_${new Date().toISOString().slice(0, 10)}.xlsx`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function exportStudentsPdf(
  students: SchoolStudentDoc[],
  settings: SchoolSettingsDoc
): void {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  doc.setFontSize(13);
  doc.text(`${settings.schoolName} — Students Registry`, 14, 14);
  doc.setFontSize(9);
  doc.text(`Campus: ${settings.campusAddress} | Session: ${settings.academicSession}`, 14, 20);
  autoTable(doc, {
    startY: 24,
    head: [['Adm #', 'Roll', 'Name', 'Father Name', 'Class', 'Sec', 'Phone', 'Monthly Fee', 'Status']],
    body: students.map((s) => [
      s.admissionNo,
      s.rollNo,
      s.fullName,
      s.fatherName,
      s.className,
      s.section,
      s.phone,
      formatCurrency(s.monthlyFee),
      s.status,
    ]),
    styles: { fontSize: 8 },
    headStyles: { fillColor: [6, 78, 59] },
  });
  doc.save(`EKGS_Notak_Students_${new Date().toISOString().slice(0, 10)}.pdf`);
}

export async function exportFeesExcel(
  fees: SchoolFeeVoucherDoc[],
  schoolName: string
): Promise<void> {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet('Fee Ledger');
  ws.addRow([`${schoolName} — Fee Ledger`]);
  ws.addRow([
    'Challan No',
    'Month',
    'Student',
    'Father',
    'Class',
    'Tuition',
    'Extra',
    'Discount',
    'Fine',
    'Total',
    'Paid',
    'Balance',
    'Status',
    'Due Date',
  ]);
  fees.forEach((f) =>
    ws.addRow([
      f.challanNo,
      f.billingMonth,
      f.studentName,
      f.fatherName,
      `${f.className}-${f.section}`,
      f.tuitionFee,
      f.extraFee,
      f.discount,
      f.lateFine,
      f.totalAmount,
      f.paidAmount,
      Math.max(0, f.totalAmount - f.paidAmount),
      f.status,
      f.dueDate,
    ])
  );
  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `EKGS_Notak_Fees_${new Date().toISOString().slice(0, 10)}.xlsx`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function printOfficialAdmissionForm(
  admission?: Partial<SchoolAdmissionDoc> | null,
  options?: { photoDataUrl?: string | null; isBlank?: boolean }
): void {
  const isBlank = Boolean(options?.isBlank);
  const data = isBlank ? {} : admission || {};
  const docs = new Set(isBlank ? [] : data.documentsSubmitted || []);
  const check = (cond: boolean) => (cond ? '&#9745;' : '&#9744;');
  const val = (v?: string) => (isBlank || !v ? '' : escapeHtml(v));
  const photoHtml =
    !isBlank && options?.photoDataUrl && options.photoDataUrl.startsWith('data:image/')
      ? `<img src="${options.photoDataUrl}" alt="Student Photo" style="width:100%;height:100%;object-fit:cover;" />`
      : `<div style="font-size:8pt;font-weight:700;text-align:center;line-height:1.3;color:#0f172a;">PASSPORT<br/>SIZE<br/>PHOTO</div>`;

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<title>Admission Form ${val(data.referenceNo) || 'Educare Kids Grammar School Notak'}</title>
<style>
  @page { size: A4 portrait; margin: 9mm; }
  * { box-sizing: border-box; }
  body { font-family: Georgia, 'Times New Roman', serif; color: #0f172a; margin: 0; padding: 0; font-size: 9.5pt; }
  .top-brand { text-align: center; margin-bottom: 4px; }
  .top-brand .edu { font-family: Arial, sans-serif; font-size: 22pt; font-weight: 900; color: #047857; letter-spacing: 1px; line-height: 1.05; }
  .top-brand .sub { font-family: Arial, sans-serif; font-size: 13pt; font-weight: 800; color: #064e3b; margin-top: 2px; }
  .top-brand .contact { font-family: Arial, sans-serif; font-size: 9pt; font-weight: 700; color: #0f172a; margin-top: 2px; }
  .tagline-bar { background: #047857; color: #ffffff; font-family: Arial, sans-serif; font-size: 6.7pt; font-weight: 700; text-align: center; padding: 3px 6px; letter-spacing: 0.4px; margin: 4px 0 3px; }
  .form-title { text-align: center; font-size: 11.5pt; font-weight: 800; color: #047857; letter-spacing: 0.5px; margin: 2px 0 5px; }
  table.adm { width: 100%; border-collapse: collapse; table-layout: fixed; border: 1.5px solid #0f172a; }
  table.adm td { border: 1px solid #0f172a; padding: 5px 7px; vertical-align: middle; font-size: 9pt; height: 28px; }
  .sec-bar td { background: #059669; color: #ffffff; font-weight: 800; font-size: 9pt; padding: 3px 7px; height: 22px; letter-spacing: 0.3px; }
  .lbl { font-weight: 700; color: #0f172a; }
  .val { font-family: Arial, sans-serif; font-size: 9pt; font-weight: 600; color: #0f172a; display: inline-block; border-bottom: 1px solid #334155; min-width: 110px; padding: 0 4px 1px; }
  .val-wide { font-family: Arial, sans-serif; font-size: 9pt; font-weight: 600; color: #0f172a; display: inline-block; border-bottom: 1px solid #334155; width: 65%; min-height: 14px; padding: 0 4px 1px; }
  .photo-cell { width: 108px; height: 92px; padding: 4px !important; text-align: center; vertical-align: middle; }
  .cb { font-family: 'Segoe UI Symbol', Arial, sans-serif; font-size: 10.5pt; margin-right: 3px; }
  .decl-text { font-size: 8.6pt; line-height: 1.5; padding: 6px 8px !important; height: auto !important; }
  .ref-note { font-family: Arial, sans-serif; font-size: 7.5pt; color: #475569; text-align: right; margin-top: 4px; }
</style>
</head>
<body>
  <div class="top-brand">
    <div class="edu">EDUCARE</div>
    <div class="sub">KIDS GRAMMAR SCHOOL NOTAK</div>
    <div class="contact">Contact: ${escapeHtml(SCHOOL_FORM_CONTACT)} &nbsp; Address: ${escapeHtml(SCHOOL_FORM_ADDRESS)}</div>
  </div>
  <div class="tagline-bar">${escapeHtml(SCHOOL_FORM_TAGLINE)}</div>
  <div class="form-title">ADMISSION FORM${!isBlank && data.referenceNo ? ` — REF: ${escapeHtml(data.referenceNo)}` : ''}</div>

  <table class="adm">
    <tr>
      <td style="width:42%; height:44px;">
        <span class="lbl">Admission No.:</span> <span class="val" style="min-width:120px;">${val(data.admissionNo)}</span>
      </td>
      <td style="width:42%; height:44px;">
        <span class="lbl">Date:</span> <span class="val" style="min-width:120px;">${val(data.appliedDate)}</span>
      </td>
      <td rowspan="2" class="photo-cell">${photoHtml}</td>
    </tr>
    <tr>
      <td style="height:44px;">
        <span class="lbl">Class/Grade Applied For:</span> <span class="val" style="min-width:95px;">${val(data.classApplied)}</span>
      </td>
      <td style="height:44px;">
        <span class="lbl">Session:</span> <span class="val" style="min-width:110px;">${val(data.session)}</span>
      </td>
    </tr>

    <tr class="sec-bar"><td colspan="3">1. STUDENT INFORMATION</td></tr>
    <tr>
      <td colspan="2"><span class="lbl">Student's Full Name:</span> <span class="val-wide" style="width:66%;">${val(data.studentName)}</span></td>
      <td style="width:36%;">
        <span class="lbl">Gender:</span>&nbsp;
        <span class="cb">${check(!isBlank && data.gender === 'Male')}</span>Male &nbsp;
        <span class="cb">${check(!isBlank && data.gender === 'Female')}</span>Female
      </td>
    </tr>
    <tr>
      <td colspan="2"><span class="lbl">Date of Birth:</span> <span class="val-wide" style="width:60%;">${val(data.dob)}</span></td>
      <td><span class="lbl">B-Form.:</span> <span class="val" style="min-width:115px;">${val(data.bForm)}</span></td>
    </tr>
    <tr>
      <td colspan="2"><span class="lbl">Religion:</span> <span class="val-wide" style="width:55%;">${val(data.religion)}</span></td>
      <td><span class="lbl">Nationality:</span> <span class="val" style="min-width:105px;">${val(data.nationality)}</span></td>
    </tr>
    <tr>
      <td colspan="2"><span class="lbl">Previous School:</span> <span class="val-wide" style="width:65%;">${val(data.previousSchool)}</span></td>
      <td><span class="lbl">Last Class Passed:</span> <span class="val" style="min-width:85px;">${val(data.lastClassPassed)}</span></td>
    </tr>

    <tr class="sec-bar"><td colspan="3">2. PARENT / GUARDIAN INFORMATION</td></tr>
    <tr>
      <td colspan="2"><span class="lbl">Father's / Guardian's Name:</span> <span class="val-wide" style="width:55%;">${val(data.fatherName)}</span></td>
      <td><span class="lbl">CNIC:</span> <span class="val" style="min-width:125px;">${val(data.fatherCnic)}</span></td>
    </tr>
    <tr>
      <td colspan="2"><span class="lbl">Mother's Name:</span> <span class="val-wide" style="width:62%;">${val(data.motherName)}</span></td>
      <td><span class="lbl">CNIC:</span> <span class="val" style="min-width:125px;">${val(data.motherCnic)}</span></td>
    </tr>
    <tr>
      <td colspan="2"><span class="lbl">Occupation:</span> <span class="val-wide" style="width:64%;">${val(data.occupation)}</span></td>
      <td><span class="lbl">Mobile No.:</span> <span class="val" style="min-width:110px;">${val(data.mobileNo)}</span></td>
    </tr>
    <tr>
      <td colspan="2"><span class="lbl">Emergency Contact Name:</span> <span class="val-wide" style="width:54%;">${val(data.emergencyName)}</span></td>
      <td><span class="lbl">Emergency Contact:</span> <span class="val" style="min-width:95px;">${val(data.emergencyContact)}</span></td>
    </tr>

    <tr class="sec-bar"><td colspan="3">3. ADDRESS</td></tr>
    <tr>
      <td colspan="2"><span class="lbl">Permanent Address:</span> <span class="val-wide" style="width:62%;">${val(data.permanentAddress)}</span></td>
      <td>
        <span class="lbl">City:</span> <span class="val" style="min-width:65px;">${val(data.city)}</span>&nbsp;
        <span class="lbl">District:</span> <span class="val" style="min-width:65px;">${val(data.district)}</span>
      </td>
    </tr>

    <tr class="sec-bar"><td colspan="3">4. DOCUMENTS SUBMITTED</td></tr>
    <tr>
      <td colspan="3" style="height:auto; padding:6px 8px; line-height:1.8;">
        ${ADMISSION_DOCUMENT_OPTIONS.map(
          (docName) =>
            `<span style="margin-right:14px;"><span class="cb">${check(docs.has(docName))}</span>${escapeHtml(docName)}</span>`
        ).join('')}
        <br/>
        <span><span class="cb">${check(Boolean(!isBlank && data.otherDocument))}</span>Other: <span class="val" style="min-width:260px;">${val(data.otherDocument)}</span></span>
      </td>
    </tr>

    <tr class="sec-bar"><td colspan="3">5. PARENT / GUARDIAN DECLARATION</td></tr>
    <tr>
      <td colspan="3" class="decl-text">
        ${escapeHtml(SCHOOL_FORM_DECLARATION)}
      </td>
    </tr>
    <tr>
      <td colspan="3" style="height:34px;">
        <span class="lbl">Parent/Guardian Signature:</span> <span class="val" style="min-width:130px;">${val(data.parentSignature)}</span>&nbsp;&nbsp;
        <span class="lbl">Student Signature:</span> <span class="val" style="min-width:105px;">${val(data.studentSignature)}</span>&nbsp;&nbsp;
        <span class="lbl">Date:</span> <span class="val" style="min-width:75px;">${val(data.appliedDate)}</span>
      </td>
    </tr>

    <tr class="sec-bar"><td colspan="3">6. FOR OFFICE USE ONLY</td></tr>
    <tr>
      <td colspan="2">
        <span class="lbl">Admission Status:</span>&nbsp;
        <span class="cb">${check(!isBlank && data.status === 'Approved')}</span>Approved &nbsp;
        <span class="cb">${check(!isBlank && data.status === 'Pending')}</span>Pending &nbsp;
        <span class="cb">${check(!isBlank && data.status === 'Not Approved')}</span>Not Approved
      </td>
      <td><span class="lbl">Admission No.:</span> <span class="val" style="min-width:95px;">${val(data.admissionNo)}</span></td>
    </tr>
    <tr>
      <td colspan="2"><span class="lbl">Class / Section:</span> <span class="val-wide" style="width:55%;">${val(data.classApplied)}${!isBlank && data.assignedSection ? ` - ${val(data.assignedSection)}` : ''}</span></td>
      <td><span class="lbl">Fee / Challan No.:</span> <span class="val" style="min-width:85px;">${val(data.feeChallanNo)}</span></td>
    </tr>
    <tr>
      <td colspan="2" style="height:36px;"><span class="lbl">Principal / Head Signature:</span> <span class="val-wide" style="width:50%;"></span></td>
      <td style="height:36px;"><span class="lbl">Date:</span> <span class="val" style="min-width:100px;">${val(data.approvedDate)}</span></td>
    </tr>
  </table>
  ${!isBlank && data.officeRemarks ? `<div class="ref-note" style="text-align:left;margin-top:6px;"><strong>Office Remarks:</strong> ${escapeHtml(data.officeRemarks)}</div>` : ''}
  <div class="ref-note">Printed from Educare Kids Grammar School System Notak · Source: ${isBlank ? 'Official Blank Form' : escapeHtml(data.source || 'Online Form')}</div>
</body>
</html>`;
  printHtmlViaIframe(html);
}

export async function exportAdmissionsToExcel(admissions: SchoolAdmissionDoc[]): Promise<void> {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet('Online Admissions');
  ws.addRow([
    'Reference No',
    'Date',
    'Source',
    'Status',
    'Class Applied',
    'Session',
    'Student Name',
    'Gender',
    'DOB',
    'B-Form',
    'Father Name',
    'Father CNIC',
    'Mobile No',
    'Address',
    'City',
    'District',
    'Admission No',
    'Challan No',
  ]);
  admissions.forEach((a) =>
    ws.addRow([
      a.referenceNo,
      a.appliedDate,
      a.source,
      a.status,
      a.classApplied,
      a.session,
      a.studentName,
      a.gender,
      a.dob,
      a.bForm,
      a.fatherName,
      a.fatherCnic,
      a.mobileNo,
      a.permanentAddress,
      a.city,
      a.district,
      a.admissionNo,
      a.feeChallanNo,
    ])
  );
  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `EKGS_Notak_Admissions_${new Date().toISOString().slice(0, 10)}.xlsx`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
