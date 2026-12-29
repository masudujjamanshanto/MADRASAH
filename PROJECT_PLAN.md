# MADRASAH — Universal Madrasa Management System

## Product goal
A responsive, Bengali-first management system that can be configured for Qawmi, Alia, Hifz, Noorani, Maktab, and residential madrasas. Institutions enable only the modules they use.

## Product principles
- Mobile-first, accessible, fast, and usable on low-cost Android devices.
- Bengali interface by default, with a structure ready for English and Arabic labels.
- Institution-scoped data: every record belongs to an institution.
- Role-based access and audit history for sensitive operations.
- No fake integrations: SMS, payments, backups, and sync must show their real configuration/status.
- Prefer free/open-source infrastructure; never introduce a paid dependency without approval.

## Modules
1. Institution setup: profile, academic year, campuses, madrasa type, enabled modules, logo, language, timezone, currency.
2. Identity and access: owner/admin, principal, teacher, accountant, office staff, guardian; permissions by module and action.
3. Academics: departments, levels, classes/jamaat, sections, subjects, sessions, class teacher assignment.
4. Students: admission, student ID, guardian contacts, documents, enrollment history, transfers, status, search and filters.
5. Staff: teacher and employee profiles, qualifications, roles, attendance, leave, payroll-ready records.
6. Attendance: daily student/staff attendance, bulk marking, late/leave/absent states, correction history, monthly summaries.
7. Fees and finance: configurable fee heads, invoices, discounts, scholarships, receipts, arrears, income, expenses, cashbook, financial reports.
8. Learning: Hifz/Sabak/Sabqi/Manzil and revision tracking; Noorani/Qaida progress; Alia/Qawmi subject results; configurable assessment schemes.
9. Exams and results: exam setup, marks entry, grading rules, report cards, transcripts.
10. Residential: hostel, rooms, beds, allocation, meal/discipline notes, resident attendance.
11. Communication: notices, guardian contact log, printable notices; SMS/WhatsApp only after real provider configuration.
12. Reports: student register, attendance, fee collection, dues, results, staff, hostel, income/expense; print/PDF export.
13. Settings and operations: data export/import, backups, audit log, retention, institution branding.

## Delivery phases
- Phase 0: inspect the uploaded ZIP and record its actual pages, assets, styles, and reusable components. Preserve its visual language where practical.
- Phase 1: establish application shell, responsive navigation, design tokens, dashboard, routing, and sample-data boundary.
- Phase 2: authentication, institution setup, database schema, and role/permission enforcement.
- Phase 3: student admission, directory, profile, and staff management.
- Phase 4: attendance, fees, receipts, and finance.
- Phase 5: Hifz/Noorani/Qawmi/Alia configurable learning records and examinations.
- Phase 6: hostel, notices, reports, export/backup.
- Phase 7: security review, accessibility, mobile testing, automated tests, deployment guide.

## Initial architecture direction
Use a modular TypeScript web application with a relational database and migrations. Keep domain logic separate from UI. Enforce authorization on the server/database layer, not only by hiding buttons. Use institution_id on tenant-owned tables and validate tenant boundaries in every query. Store money as integer minor units and record currency. Store dates consistently and display them using each institution's timezone/calendar settings.

The final framework, database provider, and deployment target must be chosen after inspecting the ZIP and confirming free-tier limits. Do not commit secrets. Do not claim production readiness until authentication, tenant isolation, backups, migrations, and tests are verified.

## Acceptance criteria
- A new institution can configure its madrasa type and enable/disable modules.
- The same installation supports multiple institutions with strict data isolation.
- Each role can only perform permitted actions.
- Core records survive refresh, logout, and a new device session.
- All financial changes are traceable and receipts have unique numbers.
- Attendance and academic progress can be corrected with an audit trail.
- No demo-only action is presented as a completed real integration.
- Core workflows are usable on mobile and keyboard-accessible.
