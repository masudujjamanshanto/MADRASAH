# MADRASAH — Software Requirements Specification (SRS 1.0)

## 1. Product summary
- Product: MADRASAH
- Type: Single-institution madrasa management system
- Platforms: Responsive web app/PWA first; Android app packaging later
- Languages: Bangla and English
- Academic scope: Qawmi, Alia and Hifz
- Deployment goal: free-first; no paid dependency required for the prototype

## 2. User roles
- Director / administrator
- Accountant
- Teacher
- Student
- Guardian

All roles must use least-privilege access. A guardian may only view linked children. Teachers may only manage assigned classes. Accountants may manage financial records but not unrestricted student identity data.

## 3. Functional requirements
- FR-01 Authentication: secure sign-in, sign-out, password recovery.
- FR-02 Role permissions: server-enforced role-based access.
- FR-03 Student records: admission number, profile, guardian contacts, class, status and history.
- FR-04 Teacher records: profile, employment, assigned classes and attendance.
- FR-05 Academic setup: configurable departments, classes, sections and subjects.
- FR-06 Attendance: date/class-based attendance with correction history.
- FR-07 Hifz: sabaq, sabqi, manzil/āmukhta, surah/para progress and teacher evaluation.
- FR-08 Exams: schedules, marks, grades, transcripts and result history.
- FR-09 Finance: fee plans, receipts, payments, income, expenses, donations and reversals.
- FR-10 Hostel: rooms, beds, resident students and charges.
- FR-11 Library: catalogue, issue/return and overdue tracking.
- FR-12 Notices: role- and class-targeted announcements.
- FR-13 Reports: printable PDF and CSV/XLSX exports.
- FR-14 Offline: locally cache permitted records and queue changes for later sync.
- FR-15 Audit: record sensitive changes and financial corrections.
- FR-16 Localization: complete Bangla/English UI.

## 4. Non-functional requirements
- Responsive mobile and desktop layouts.
- HTTPS for all online access.
- PostgreSQL with row-level security for multi-user data.
- Encrypted transport; secrets never stored in frontend source.
- Automated backup and tested restore procedure.
- Clear conflict handling for offline edits.
- Accessibility: readable type, keyboard support and clear status indicators.

## 5. Data entities
institutions, users, roles, user_roles, students, guardians, student_guardians, teachers, employees, departments, classes, sections, subjects, enrollments, attendance_sessions, attendance_records, hifz_entries, exams, exam_subjects, results, fee_types, student_fee_assignments, payments, payment_allocations, income_entries, expense_entries, hostels, rooms, beds, hostel_assignments, library_books, book_loans, notices, audit_logs, sync_events.

## 6. Security and privacy
- Enforce permissions in the backend, not only in the UI.
- Do not expose service-role keys in browser code.
- Use guardian-child linking with explicit authorization.
- Keep immutable financial history; correct transactions using reversal entries.
- Provide backup, export and account deactivation procedures.
- Collect only necessary student data and restrict exports.

## 7. Acceptance criteria
A feature is complete only after create/read/update flows, permission tests, mobile and desktop tests, error handling, and (where applicable) offline-sync tests pass.

## 8. Delivery phases
1. PWA shell and UX prototype.
2. Auth, database schema and RLS.
3. Students, guardians and teachers.
4. Attendance and academic structure.
5. Hifz and examination.
6. Finance, hostel and library.
7. Notices and reports.
8. Offline sync, security review and deployment.