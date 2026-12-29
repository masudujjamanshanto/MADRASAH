# MADRASAH — Software Requirements Specification (SRS 2.0)

## 1. Product summary
- Product: MADRASAH
- Type: Configurable madrasa management platform; institutions must be isolated from one another.
- Platforms: Responsive web app/PWA first; Android packaging may follow.
- Languages: Bangla-first with English option.
- Institution types: Qawmi, Alia, Hifz, Noorani, Maktab, residential and mixed institutions.
- Deployment goal: free-first. No paid service or subscription may be introduced without owner approval.
- Product status: early UI prototype only. This document describes requirements, not completed features.

## 2. Product principles
1. One core platform, configurable modules per institution.
2. A madrasa enables only the modules it needs; changing institution type must not require a separate codebase.
3. Student and financial data must be protected by backend-enforced authorization.
4. Demo/local data must be clearly distinguished from verified cloud data.
5. No feature is complete until its data flow, permissions, error states and tests work.
6. Keep operating costs at zero where practical; explain any unavoidable cost before adoption.

## 3. Institution setup and configurable modules
Each institution has its own profile, academic year, language, logo, address, contact details and enabled modules.

Institution profiles may include:
- Qawmi
- Alia
- Hifz
- Noorani
- Maktab
- Residential
- Mixed / other

Configurable modules:
- Student admission and student records
- Guardian records and guardian-child links
- Teachers, staff and payroll
- Departments, classes, sections and subjects
- Daily attendance
- Qawmi curriculum and class progression
- Alia curriculum and board/exam configuration
- Hifz: sabaq, sabqi, manzil, surah/para progress and teacher evaluation
- Noorani/Qaida: lesson and reading progress
- Fees, receipts, income, expenses, donations and financial reports
- Exams, marks, grades and transcripts
- Hostel, rooms, beds and resident records
- Library and book loans
- Notices and communication
- Reports, exports and audit history

## 4. User roles and permissions
Roles:
- Platform owner / system administrator
- Institution director / administrator
- Accountant
- Teacher
- Student
- Guardian
- Hostel supervisor / librarian (optional institution roles)

Rules:
- Enforce least-privilege permissions on the server, not only in the UI.
- Institution users may access only their own institution's records.
- Guardians may access only explicitly linked children.
- Teachers may manage only assigned classes or academic responsibilities.
- Accountants may manage financial records without unrestricted access to sensitive student data.
- Sensitive actions must be recorded in an audit log.

## 5. Functional requirements
- FR-01 Institution registration, setup and module configuration.
- FR-02 Secure authentication, sign-out and account recovery.
- FR-03 Institution-scoped roles and server-enforced authorization.
- FR-04 Student admission, profile, guardian links, status and history.
- FR-05 Teacher/staff profiles, employment details and assignments.
- FR-06 Configurable academic years, departments, classes, sections and subjects.
- FR-07 Daily attendance by class, date and session, including correction history.
- FR-08 Hifz records for sabaq, sabqi, manzil, surah/para and teacher assessment.
- FR-09 Noorani/Qaida lesson progress and evaluation.
- FR-10 Qawmi and Alia academic structures, subjects and exam configuration.
- FR-11 Exam schedules, marks, grades, transcripts and result history.
- FR-12 Fee plans, student assignments, receipts, payments, income, expenses, donations and reversals.
- FR-13 Hostel rooms, beds, resident students and charges.
- FR-14 Library catalogue, issue/return and overdue tracking.
- FR-15 Role- and class-targeted notices.
- FR-16 Printable reports and PDF/CSV/XLSX exports.
- FR-17 Offline access only for permitted cached records; queued edits require conflict handling before sync.
- FR-18 Audit trail for sensitive changes and financial corrections.
- FR-19 Complete Bangla/English localization.
- FR-20 Data export, institution offboarding and account deactivation.

## 6. Data entities
Core entities include:
institutions, institution_settings, enabled_modules, users, roles, user_roles, institution_memberships, students, guardians, student_guardians, teachers, employees, departments, academic_years, classes, sections, subjects, enrollments, attendance_sessions, attendance_records, hifz_entries, noorani_progress, exams, exam_subjects, results, fee_types, student_fee_assignments, payments, payment_allocations, income_entries, expense_entries, hostels, rooms, beds, hostel_assignments, library_books, book_loans, notices, audit_logs, sync_events.

Every institution-owned record must carry an institution scope enforced by the backend/database. Exact schema and row-level policies must be reviewed before production use.

## 7. Non-functional requirements
- Responsive mobile and desktop layouts.
- HTTPS for online access.
- PostgreSQL or another approved relational database with institution-level isolation.
- Backend-enforced authorization and validation.
- Secrets must never be stored in frontend source code.
- Automated backups and a tested restore procedure before production.
- Clear offline conflict handling; no silent overwrites.
- Accessible readable typography, keyboard support and clear status indicators.
- Export and deletion processes must respect privacy and institution ownership.

## 8. Security and privacy
- Never expose service-role keys or privileged credentials in browser code.
- Restrict access by institution and role at the data layer.
- Use explicit guardian-child linking.
- Preserve financial history; correct transactions through reversal entries rather than destructive edits.
- Collect only necessary student data and restrict exports.
- Do not use real student data in the current local-only prototype.
- Complete a security review before any real institution uses the system.

## 9. Acceptance criteria
A feature is complete only after:
- Create/read/update/delete flows (where appropriate) work.
- Backend permissions and institution isolation are tested.
- Validation, empty, loading and error states are handled.
- Mobile and desktop layouts are checked.
- Data persistence and recovery behavior are tested.
- Offline behavior is tested where applicable.
- No demo-only behavior is presented as a production integration.

## 10. Delivery phases
0. Inspect the supplied design reference and reconcile it with this specification.
1. Stabilize the PWA shell and configurable institution setup.
2. Select and configure a free-first backend; implement authentication, database schema and access policies.
3. Implement students, guardians, teachers and academic structure.
4. Implement attendance and academic progress modules.
5. Implement Hifz, Noorani, Qawmi/Alia configuration and examinations.
6. Implement finance, hostel and library.
7. Implement notices, reports and exports.
8. Implement offline sync, security review, backup/restore and production deployment.

## 11. Current implementation boundary
The repository currently contains an early React/Vite interface with a local demo student list and browser-local student storage. Authentication, server database, role enforcement, institution isolation, finance ledger, guardian portal and reliable offline synchronization are not yet implemented. The application must be treated as a prototype until these are delivered and tested.
