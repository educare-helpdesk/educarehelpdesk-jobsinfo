# Security Specification — Educare Help Desk & School Management System Notak

## 1. Data Invariants
1. Every document in `/student_records`, `/school_settings`, `/school_students`, `/school_staff`, `/school_attendance`, `/school_fees`, `/school_exams`, `/school_notices`, `/school_timetables`, and `/school_google_forms` belongs strictly to the verified portal owner (`knusrat28@gmail.com`).
2. `ownerUid`, `ownerEmail`, and `createdAt` are immutable after creation; `createdAt` (on create) and `updatedAt` (on create/update) must equal `request.time`.
3. All numeric values enforce finite lower and upper bounds (`monthlyFee`, `admissionFee`, `tuitionFee`, `extraFee`, `discount`, `lateFine`, `totalAmount`, `paidAmount`, `monthlySalary` in `[0, 10000000]`; `feeDueDay` in `[1, 28]`; `totalMarks`, `obtainedMarks` in `[0, 5000]`; `percentage` in `[0, 100]`; `responseCount` in `[0, 100000]`).
4. All string fields enforce explicit `.size()` upper bounds, all arrays (`subjects`, `periods`, `documentsSubmitted`) enforce `.size() <= MAX` plus first-element type check, `records` map enforces `.size() <= 100`, and enum fields reject arbitrary values.
5. `school_fees` and `school_exams` enforce global consistency on create by verifying `studentId` refers to a valid document in `/school_students/{studentId}` via `exists(...)`.
6. No unauthenticated or non-owner user may read, list, update, or delete any private school or AIOU record (strict PII isolation for student B-Forms, phone numbers, addresses, staff CNICs, salaries, fee records, and submitted admission forms).
7. `/school_admissions/{admissionId}` permits public `create` ONLY with `status == 'Pending'`, `source == 'Online Form'`, `externalResponseId == ''`, `declarationAccepted == true`, empty office-use fields (`admissionNo`, `assignedSection`, `feeChallanNo`, `officeRemarks`, `enrolledStudentId`, `approvedDate`), exact field allow-list, bounded string/array lengths, `ownerEmail == 'knusrat28@gmail.com'`, and `createdAt == request.time && updatedAt == request.time`. Only the verified owner can `get`, `list`, `update`, `delete`, or create with `source == 'Google Form'`.
8. `/school_google_forms/{formDocId}` is strictly owner-only with immutable `ownerUid`, `ownerEmail`, `createdAt`, and `formId` (on update).

## 2. Adversarial Test Payloads
1. Unauthenticated `get` / `list` of `/school_students`, `/school_staff`, `/school_fees`, `/school_exams`, `/school_admissions`, `/school_google_forms` -> `PERMISSION_DENIED`
2. Signed-in non-owner user reading `/school_students/stu_1` or listing `/school_admissions` -> `PERMISSION_DENIED`
3. Spoofed owner email `knusrat28@gmail.com` with `email_verified: false` -> `PERMISSION_DENIED`
4. Self-promotion create into `/admins/{attackerUid}` -> `PERMISSION_DENIED`
5. Shadow/ghost field injection (`isAdmin: true`, `bonus: 99999`) during create or update -> `PERMISSION_DENIED`
6. Spoofed `ownerUid` mismatch (`ownerUid != request.auth.uid`) -> `PERMISSION_DENIED`
7. Client-supplied fake `createdAt` or `updatedAt` timestamp != `request.time` -> `PERMISSION_DENIED`
8. Document ID poisoning (length > 128 or invalid chars like `../admin`) -> `PERMISSION_DENIED`
9. Out-of-bounds numeric values (`monthlyFee: -100`, `monthlySalary: 99999999`, `percentage: 150`, `feeDueDay: 31`, `responseCount: -1`) -> `PERMISSION_DENIED`
10. Unbounded array poisoning (`subjects.size() > 12`, `periods.size() > 10`, `documentsSubmitted.size() > 6`) or oversized `records` map (`> 100`) -> `PERMISSION_DENIED`
11. Invalid enum value (`status: "Expelled"`, `grade: "Z"`, `entryType: "Spam"`, `dayOfWeek: "Sunday"`) -> `PERMISSION_DENIED`
12. Public `/school_admissions` create attempting self-approval (`status: "Approved"`), pre-filled `admissionNo`, `source: "Google Form"`, or `declarationAccepted: false` -> `PERMISSION_DENIED`
13. Orphaned `school_fees` / `school_exams` create referencing a non-existent `studentId` -> `PERMISSION_DENIED`
