# Review of latest SEO changes — file-by-file report

Checked against the working copy at `/home/claude/work/repo` (origin commit `9efda2e`), the same uncommitted files from the last pass. Nothing committed, staged, pushed, or deployed. Two real bugs found and fixed; everything else verified clean. Full diff attached as `modified-files.diff`; final file copies attached too.

## 1. `app/sitemap.js`

**Verified, no issue:**
- Every one of the 31 static routes in `staticRoutes` corresponds to a real `page.jsx` file in `app/` (checked programmatically, not by eye) — no phantom URLs.
- Every real page route in the repo (excluding `/admin`, `/dashboard`, `/auth`) is represented in the sitemap, either in `staticRoutes`, the `/ur` entry, or the `/blog/[slug]` dynamic pattern — no orphaned real pages missing from the sitemap.
- No duplicate URLs between static and blog routes, and this isn't incidental: blog posts are always emitted as `/blog/<slug>`, so a URL collision with any static top-level route is structurally impossible. The existing `.filter(post => post.slug !== 'german-a1-syllabus')` isn't a duplicate-URL fix at all — it's a keyword-cannibalization guard, stopping a blog post and the static `/german-a1-syllabus` page from both targeting the same query. Correctly scoped to the one case that's actually known to exist.
- `blog[].lastModified` is genuinely sourced from Supabase (`updated_at || published_at || created_at`), not hardcoded — confirmed in code. I can't verify the actual column values without DB access, which I don't have and didn't try to get.
- Urdu hreflang: homepage and `/ur` reciprocally declare each other via `alternates.languages`, and this now matches the `x-default`-inclusive hreflang set already declared in `app/page.jsx` and `app/ur/page.jsx`'s own metadata (previously the sitemap was missing `x-default` — added, see fix below).
- `revalidate`, field names (`url`, `lastModified`, `changeFrequency`, `priority`, `alternates.languages`), and value types all match Next.js's documented `MetadataRoute.Sitemap` convention.

**Fixed:**
- **Misleading comment.** My own comment from the last pass said Google treats `priority`/`changeFrequency` as "weak signals, not guarantees." That overstates it — Google's own documentation states it ignores both fields outright for crawling and ranking. Rewrote the comment to say that plainly, and to frame the fields as sitemap-protocol completeness (other crawlers may read them), not an SEO lever. No functional change, comment-only.
- **Missing `x-default`.** Added `'x-default': baseUrl` to the sitemap's `homeLanguages` object so it matches the HTML `<link rel="alternate" hreflang="x-default">` the homepage and `/ur` page already emit in their own metadata. Previously the sitemap's language-alternates set was a subset of what the pages themselves declared.

## 2. `src/components/Footer.jsx`

**Verified, no issue:**
- Every `href` in the footer (new and pre-existing) resolves to a real route — checked all of them against the app directory.
- Mobile layout: screenshotted the footer at a 375px viewport (attached, `footer-mobile-screenshot.png`). No horizontal overflow (`document.documentElement.scrollWidth === clientWidth`, confirmed in a headless browser, not just by reading the CSS). The extra "Online CEFR Batches" rows just make the footer taller on mobile, which is normal single-column stacking, not clutter — nothing truncates or overlaps within the footer itself.
- One pre-existing, unrelated issue spotted in the screenshot: the floating WhatsApp and "Tools" widget buttons (`WhatsAppWidget.jsx` / `FreeGermanToolsWidget.jsx`) visually sit on top of the footer's contact email and newsletter box on narrow screens. This predates my changes and lives in different files — flagging it, not touching it, since it's outside the scope of what I was asked to change here.

**Fixed — a real bug I introduced in the last pass:**
- I added `'enroll'` to the Quick Links array, which renders its label via `t.nav[page] || page`. There is no `t.nav.enroll` key in `src/i18n/translations.js` (the existing key is `enrollNow`), so it was silently falling back to the raw string `"enroll"` in **every language**, including Urdu and German. Confirmed this was live: `/ur` is a real, crawlable, server-rendered page (not just a client-side toggle), and `GlobalStateContext` initializes `currentLang` to `'ur'` whenever the route is `/ur` — so a Pakistani visitor landing on the Urdu homepage was seeing an English word dropped into an otherwise fully-Urdu footer. Fixed by reusing the existing, already-translated `t.nav.enrollNow` string instead of adding a new translation key. Rebuilt and confirmed by curling `/ur`: the footer now renders "ابھی داخلہ لیں" correctly.

## 3. `app/not-found.jsx`

**Verified:**
- Hitting a nonexistent URL against the production server returns **HTTP 404** (`curl -o /dev/null -w '%{http_code}'` → `404`), confirmed against a real running `next start` server, not assumed from the file convention.
- `<title>Page Not Found | German Learning School</title>` renders correctly.
- All navigation links (Home, Courses, Practice Tests, Goethe/telc/TestDaF/ÖSD) resolve to real routes.
- `robots: { index: false, follow: true }` renders as `<meta name="robots" content="noindex, follow">` — present and correct.

**One thing worth knowing, not a bug:** the rendered HTML actually has **two** `<meta name="robots">` tags on this page — my explicit `"noindex, follow"` one, and a second, bare `"noindex"` tag. I traced this to Next.js 16's own `app-render.js`: the framework unconditionally injects a `noindex` meta tag into any response it detects as a 404 or invalid status code, completely independent of page-level metadata. This is Next.js framework behavior, not something caused by this file, and it isn't a conflict — both tags agree on `noindex`, and absent an explicit `nofollow` anywhere, search engines will still follow the links. I left the explicit `robots` field in place since removing it would only drop the explicit "follow" you asked me to verify, without removing Next's own tag (which I can't suppress from userland code either way).

## Build result

`npm run build` (Next.js 16.2.12, Turbopack) — **successful**, twice (once per fix round). All 59 routes generated, including `/_not-found` and `/sitemap.xml`. The "Content check failed... TypeError: fetch failed" lines in the build log are expected noise from placeholder Supabase credentials (I don't have real ones, and didn't ask for them) hitting the `hasGenuineContent` checks — the code's own fallback (`null` → treat as indexable, as documented in `src/lib/publicContent.js`) handled it exactly as designed, and every affected route (`/books`, `/gallery`, `/teachers`, `/testimonials`) still built fine.

Then ran `next start` against the build and tested live: 404 status code, robots meta, footer link destinations, and the Urdu-translation fix, all via real HTTP requests to the running server — not inferred from source alone.

## Still nothing committed/pushed

Same as last time: these are uncommitted edits in my working copy. Attached are the three current files and a diff against `origin/main` for you or your dev to apply and commit yourselves.
