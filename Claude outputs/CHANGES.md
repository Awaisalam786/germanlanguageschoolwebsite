# SEO Fix Batch 1 — safe, additive changes

Verified against `origin/main` commit `9efda2e` (2026-10-24). No files were committed, staged, or pushed — these are plain file copies for you (or your dev) to drop into the repo and commit yourselves, per your change-control rules.

`npm run build` (Next.js 16.2.12, Turbopack) completed successfully with these changes in place — all 59 routes generated, including the new `/_not-found` route and the updated `/sitemap.xml`.

## What changed and why

**1. `app/not-found.jsx` (new file)** — The site had no custom 404 page; Next.js was falling back to its generic unstyled "page not found" screen. Added a branded 404 page matching the site's dark/amber theme, with links back to Home, Courses, Practice Tests, and the 4 exam-prep pages, and `robots: { index: false }` metadata.

**2. `app/sitemap.js`** — Static routes had no `priority`/`changeFrequency` hints. Added a per-route map (homepage highest, course/practice-test/exam-prep pages weighted up, static info pages lower). No `lastModified` was added to static routes since there's no real tracked edit timestamp for them — a made-up date would be misleading; blog posts already get a real `lastModified` from Supabase and that logic is untouched.

**3. `src/components/Footer.jsx`** — Four real, indexable pages had **zero internal links anywhere on the site**: `/testdaf-preparation`, `/osd-exam-preparation`, `/german-a1-syllabus`, `/german-language-requirements-germany`, plus `/enroll` was missing from Quick Links. Orphan pages get crawled less and rank worse. Added them to the footer's "Online CEFR Batches" column and Quick Links — footer renders site-wide, so this reaches every page, including blog posts.

## What I checked but deliberately did NOT touch

- **Navbar.jsx** — same orphan-page problem exists in the main nav dropdowns (no Goethe/telc/TestDaF/ÖSD links at all). Footer links now exist, but main-nav discoverability is still weak. This file has more interactive state (dropdown open/close, mobile accordion duplicated separately) and a redesign is a bigger, more visible UX change — flagging for your review rather than guessing at a layout you haven't approved.
- **Practice Test CTA routing** — `/practice-tests/german-[level]` pages exist and are solid, but their "Start Practicing" buttons all link to plain `/practice-tests` with no level selected, and `src/views/PracticeTests.jsx` (1470 lines, a multi-step state machine) never reads a query param to pre-select a level. A user arriving from a "German B2 practice test" search loses that context. This needs a correctly-scoped change inside a complex component I haven't fully traced yet — flagging rather than risking a regression in your test engine.
- **Dead fabricated content still in the repo**: `src/components/VideoTestimonialsReels.jsx` and the `videoReelsData`/`initialTestimonials`/`googleReviewsData` mock arrays in `src/mockData/seedData.js` are **not rendered anywhere** (confirmed via repo-wide grep) — the live site now uses a real Elfsight Google Reviews widget and a Supabase-backed `CertificateShowcase` that explicitly filters out stock-photo/placeholder rows. So nothing fake is currently shown to visitors. But the fabricated source files (invented names, fake exam scores, masked CNIC-style numbers, "Live Video Playback Simulated. Verified Video Testimonial." copy) are still sitting in the codebase. Per your rule not to delete existing content without approval, I left these alone — recommend deleting them in a follow-up once you confirm nothing else depends on them.
- **Founder credentials, hero stats** — already fixed since my last pass (no fabricated academic credentials, no unverifiable 12,500+/4.9-rating stats anywhere in the repo now). Nothing to do here.

## Suggested next steps (need your go-ahead)
1. Approve deleting the dead fabricated mock-data files above.
2. Approve a Navbar update to add the exam-prep pages (I can mock up the exact dropdown addition for review before touching the file).
3. Approve a scoped fix to the practice-test CTA (pass `?level=` and read it in `PracticeTests.jsx`) — I'd want to read the full state machine first and show you the diff before applying it.
