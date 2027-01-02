# MADRASAH data security and storage plan

## Recommended design

- **Primary database:** Supabase Postgres, accessed only through Supabase Auth and Row Level Security (RLS).
- **Identity:** Supabase Auth; each person signs in with their own account.
- **Tenant isolation:** every institution-owned record carries an `institution_id`; database policies check membership on every request.
- **Offline mode:** IndexedDB as a temporary local queue, then conflict-aware sync after reconnection. Do not use localStorage as the permanent source of truth.
- **Backups:** encrypted database exports/backups stored separately. Google Drive can be a backup destination, not the live database. Encrypt backup files before upload and keep the encryption key outside Drive.
- **Files:** private object storage with institution-scoped access policies; never public student-document links by default.

## Important security boundary

No system can honestly promise that data is “100% completely secure”. Security requires correct configuration, strong passwords/MFA where available, least-privilege access, backups, patching, and operational review. A leaked admin account or a misconfigured storage bucket can still expose records.

## Current repository status

The live GitHub Pages app is still a local-storage prototype. This SQL file is a **database foundation**, not a completed cloud integration. It has not been connected to a Supabase project, and no real student data should be entered until authentication, RLS tests, backup/restore tests, and the application integration are completed.

## Setup sequence

1. Create a Supabase project in the owner's account and choose the nearest supported region.
2. Run `supabase/schema.sql` in its SQL Editor.
3. Enable email confirmation and strong account security; create the first institution owner through a controlled onboarding flow.
4. Add the project's public URL and anon/publishable key as build-time environment variables. Never put a `service_role` or secret key in frontend code or GitHub.
5. Integrate Supabase Auth and replace localStorage CRUD with tenant-scoped database calls.
6. Add IndexedDB offline queue and sync conflict handling.
7. Configure encrypted off-site backups and test restoration before production launch.

## Google Drive backup

Drive should receive only encrypted backup archives. The application should not ask every school to share a Drive folder publicly. A later backup worker can encrypt exports and upload them using an owner-authorized Google OAuth connection. Keep OAuth refresh tokens on a trusted server, never in the browser or repository.

## Cost note

Supabase and Google Drive may offer limited free quotas, but quotas, retention, backup features, and terms can change. Free plans are not a guarantee of free long-term production hosting or point-in-time recovery. Check current plan limits before onboarding real institutions.
