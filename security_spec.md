# Security Specification — Owner-Only Students Detail AIOU Sheet

## 1. Data Invariants
1. Every document in `/student_records/{recordId}` belongs strictly to the verified portal owner (`knusrat28@gmail.com`).
2. `ownerUid`, `ownerEmail`, and `createdAt` are immutable after creation; `updatedAt` must equal `request.time`.
3. `feeAmount` and `feePaid` are bounded non-negative numbers (`0` to `10,000,000`), and `srNo` is a positive number (`1` to `9999`).
4. All string fields enforce explicit `.size()` upper bounds, and enum fields (`semesterTerm`, `semesterNumber`, `admissionStatus`, `resultStatus`) reject arbitrary values.
5. No unauthenticated or non-owner user may read, list, create, update, or delete any `/student_records` or `/admins` document.

## 2. Adversarial Test Payloads ("Dirty Dozen")
1. Unauthenticated read of `/student_records/rec_1` -> `PERMISSION_DENIED`
2. Unauthenticated list of `/student_records` -> `PERMISSION_DENIED`
3. Signed-in non-owner user read/list of `/student_records` -> `PERMISSION_DENIED`
4. Spoofed owner email with `email_verified: false` -> `PERMISSION_DENIED`
5. Self-promotion create into `/admins/{attackerUid}` -> `PERMISSION_DENIED`
6. Shadow/ghost field injection (`isAdmin: true`) during record create -> `PERMISSION_DENIED`
7. Shadow/ghost field injection during record update -> `PERMISSION_DENIED`
8. Spoofed `ownerUid` mismatch (`ownerUid != request.auth.uid`) -> `PERMISSION_DENIED`
9. Client-supplied fake `createdAt` / `updatedAt` timestamp != `request.time` -> `PERMISSION_DENIED`
10. Document ID poisoning (`recordId` exceeding 128 chars or containing invalid characters) -> `PERMISSION_DENIED`
11. Out-of-bounds numeric values (`feeAmount: -500` or `srNo: 0`) -> `PERMISSION_DENIED`
12. Invalid enum value in `resultStatus` (`"Cheated"`) or oversized `remarks` (> 300 chars) -> `PERMISSION_DENIED`
