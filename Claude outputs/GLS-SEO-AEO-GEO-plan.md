# German Learning School — SEO / AEO / GEO plan (phase 2)

Prepared 25 Sept 2026. **LOCAL CODE** = your project folder (not yet deployed). **LIVE DB** = the live Supabase data.
Anything marked *(verify)* is a requirement that changes over time and must be checked against the official source before it's published.

---

## Phase 1 — Technical audit (findings)

| Area | Status | Notes |
|---|---|---|
| AI-crawler access | OK | `robots.txt` allows all crawlers (only `/admin` and `/dashboard` are blocked), so GPTBot, ClaudeBot, PerplexityBot and Google-Extended aren't blocked. No change needed. |
| Server-rendered content | Mostly OK | Money pages, exam pages and the syllabus are fully server-rendered. **Gaps:** `/faq` only rendered the open answer (**fixed**); `/practice-tests/noun-builder` renders only its H1 and "Loading nouns…"; `/blog` shows little text when Supabase is slow. |
| llms.txt | Good → improved | Added a key-facts block and direct links to all 8 blog guides. |
| Sitemap | OK | Absolute URLs, no duplicates, every URL returns 200. The four admin-managed listing pages (teachers, gallery, books, testimonials) are dynamic. Blog `lastModified` uses `created_at` because `blog_posts` has **no `updated_at` column** (see B-list). |
| Structured data | Fixed | Organization, WebSite, Course and Article were four separate, unconnected copies of the brand. Now one `EducationalOrganization` with `@id`, which WebSite, Course and Article all reference. The team byline is now the Organization, not a "Person". |
| Entity consistency | Good | Name, URL, logo, Pakistan, A1–B2, Goethe/telc/ÖSD/TestDaF and "preparation only, not a test centre" are consistent across the layout, llms.txt and the exam pages. **Inconsistency:** ÖSD is claimed everywhere but has no page (see Phase 2). |
| Answer-first blocks | Partial | Goethe, telc and TestDaF have them; `/courses` now has one. Course level pages, `/practice-tests`, `/german-a1-syllabus` and `/resources` don't (see Phase 3). |
| Heading structure | Good | 1 H1 everywhere. `/faq` had no H2s (**fixed**: each question is now an H2). |
| Internal linking | Good for money pages | Course, exam and resource pages link to each other and to the blog. **Weak:** `/about`, `/founder`, `/howItWorks`, `/contact` and `/faq` give almost no links, and the "choose a school" and "visa documents" posts get few inbound links. |
| Duplication / cannibalisation | 2 risks | (1) The Goethe vs telc post overlaps the 4-way exam comparison. (2) `/resources` vs `/books` both target "German learning books & resources" in their titles. |
| Thin pages | 6 pages | `/practice-tests` hub (~160 words), `/courses` (~210 words before this change), `/founder` (~110), `/contact`, `/enroll`, `/translator`. Only the first two matter for ranking. |

---

## Phase 2 — Content / entity architecture

Rule: **one intent = one URL.** Expand an existing page wherever it already owns the intent.

| Topic | Intent | Primary keyword | Page type & URL | Existing or new | Receives links from | Gives links to |
|---|---|---|---|---|---|---|
| German A1 course | Transactional | german a1 course pakistan | Landing page `/courses/german-a1` | **Expand** (answer block, duration/fee FAQ) | home, /courses, syllabus, A1 test, Urdu guide | syllabus, A1 test, /goethe, /telc, A2 |
| German A2 course | Transactional | german a2 course online | Landing `/courses/german-a2` | Expand (answer block) | /courses, A1 page, timeline post | A2 test, B1, exam pages |
| German B1 course | Transactional | german b1 course pakistan | Landing `/courses/german-b1` | Expand (answer block; B1 & Ausbildung/work *(verify)*) | /courses, work-visa post, Ausbildung guide | B1 test, Ausbildung guide, telc |
| German B2 course | Transactional | german b2 course online | Landing `/courses/german-b2` | Expand (answer block; B2 for study/medicine) | /courses, telc Medizin, TestDaF, study-visa guide | B2 test, TestDaF, telc Medizin post |
| German courses online in Pakistan | Commercial | german language course in pakistan / online | Hub: **home + /courses** (don't create a new page) | Existing | all | 4 level pages, exam hub |
| Learn German in Urdu | Informational (beginner) | learn german in urdu | Guide `/blog/learn-german-in-urdu` | **Expand** (197 words today) | A1 page, resources, home | A1 course, syllabus, noun builder |
| Goethe exam prep | Commercial | goethe exam preparation pakistan | Landing `/goethe-exam-preparation` | Existing — add "where to take it in Pakistan" section *(verify with Goethe-Institut Pakistan)* | levels, comparison posts | 4 levels, tests |
| telc exam prep | Commercial | telc exam preparation | Landing `/telc-exam-preparation` | Existing | levels, Medizin post | levels, Medizin post |
| **ÖSD exam prep** | Commercial | ösd exam preparation / ösd a1 | **New** landing `/osd-exam-preparation` (same template as Goethe/telc) | **Create** — you claim ÖSD prep site-wide but have no page | home, /courses, 4-way comparison, footer | levels, tests, comparison post |
| TestDaF prep | Commercial | testdaf preparation pakistan | Landing `/testdaf-preparation` | Existing | B2, study-visa guide | B2, study guide |
| German exam prep in Pakistan | Commercial / navigational | german exam preparation pakistan | **Hub section**, not a new URL: a short "Which exam?" chooser on home or `/courses` linking the 4 exam pages + the comparison post | Existing pages | — | 4 exam pages |
| German language requirements for Germany | Informational | german language requirements germany | **Pillar guide** `/german-language-requirements-germany` (static page, dated, official sources) | **New** — pillar that the work-visa, study-visa and Ausbildung articles hang under | home, /courses, all visa posts | work/study/Ausbildung/family guides, levels |
| Ausbildung German requirements | Informational → commercial | ausbildung german level requirement | Guide `/blog/german-level-for-ausbildung…` | **New supporting article** (the work-visa post only has one H2 on it) | pillar, B1 page, work-visa post | B1/B2 pages, telc, pillar |
| Study visa German requirements | Informational | germany study visa german language requirement pakistan | Guide `/blog/german-requirements-germany-study-visa-pakistan` (APS, blocked account, language proof *(verify)*) | **New supporting article** | pillar, TestDaF, B2 | TestDaF, B2, documents checklist |
| Work visa German requirements | Informational | german level for work visa germany | Existing post `/blog/what-german-level-…work-visa…` | **Expand + date-stamp** | pillar, B1/B2 pages | levels, Ausbildung, pillar |

Also worth considering (clear gaps, real demand in Pakistan): **Family reunion / spouse visa A1** *(verify)* → supporting article that links to the A1 course. **Where & how to book Goethe/telc exams in Pakistan** *(verify: Goethe-Institut Karachi / Lahore / Islamabad, telc licensed centres)* → section on the Goethe/telc pages, not a separate page.

Don't create: city pages (Karachi/Lahore/Islamabad) — you're online-only, so they'd be doorway pages; separate "fees" pages per level (fees belong on the level pages).

---

## Phase 3 — Answer-first blocks for existing pages

Every answer below uses only facts already on the site. Place each as a `Short answer:` paragraph directly under the page's first H2, in the same style as the Goethe, telc and TestDaF pages.

1. **`/courses`** — *Which German course level should I start with?* **Done** (57 words).
2. **`/courses/german-a1`** (under "Course Overview") — *How long does the German A1 course take?*
   > German A1 at German Learning School typically takes 6–8 weeks of live online Zoom classes, about 80 guided hours, depending on whether you join a regular or weekend batch. It is the starting level for complete beginners and prepares you for the Goethe-Zertifikat A1 and telc Deutsch A1 exams. Current fees and batch dates are listed on the Courses page. *(55 words)*
   Follow with: syllabus summary, weekly format, recordings, link to A1 practice test.
3. **`/courses/german-a2`** — *What comes after A1 and how long does A2 take?*
   > German A2 follows A1 and typically takes 6–8 weeks of live Zoom classes, about 80 guided hours. It builds routine conversation — describing your background, shopping, work and your surroundings — and prepares you for the Goethe-Zertifikat A2 and telc Deutsch A2 exams. All sessions are recorded for review. *(49 words)*
4. **`/courses/german-b1`** — *How long does it take to reach German B1?*
   > German B1 typically takes 8–10 weeks of live online classes, about 100 guided hours, after completing A2. At B1 you can communicate independently on familiar topics, express opinions and describe experiences. The course prepares you for the Goethe-Zertifikat B1 and telc Deutsch B1 exams, which are commonly requested for work and vocational-training visas. *(55 words — confirm the visa wording against the work-visa post before publishing)*
5. **`/courses/german-b2`** — *How long does the German B2 course take?*
   > German B2 typically takes 10–12 weeks of live online Zoom classes, about 120 guided hours, after B1. At B2 you can discuss complex topics spontaneously and communicate in professional settings. The course prepares you for the Goethe-Zertifikat B2 and telc Deutsch B2 exams; healthcare professionals can continue to telc B2 Medizin preparation. *(52 words)*
6. **`/practice-tests`** (under the H1 intro) — *Are these German practice tests free?*
   > Yes. German Learning School's practice tests are free and organised by CEFR level from A1 to B2. Each level test covers reading, vocabulary and grammar in the style of Goethe and telc exam tasks, and the Noun Builder drills der, die and das. Use them to check your level before choosing a course or booking an exam. *(56 words — confirm the listed skills match each test)*
7. **`/german-a1-syllabus`** (under "What Is German A1?") — *What do you learn at German A1?*
   > At German A1 you learn to introduce yourself, ask and answer simple personal questions, use numbers, times and dates, and handle everyday situations like shopping and directions. Grammar covers present-tense verbs, articles (der, die, das), basic word order and simple questions. A1 is tested by the Goethe-Zertifikat A1 and telc Deutsch A1 exams in reading, listening, writing and speaking. *(59 words)*
8. **`/resources`** — *Where can I learn German for free?* → a short answer pointing to the free vocabulary lists, case tables, practice tests and Noun Builder on that page (40–50 words).
9. **`/howItWorks`** — *How do online German classes work?*
   > Classes are taught live on Zoom in scheduled batches. You join from a phone or laptop, speak and practise with the teacher and other students in real time, and every session is recorded so you can review it later. Enrollment is handled over WhatsApp, and fees and start dates are listed on the Courses page. *(55 words — confirm the enrollment wording)*

These are code changes to static page files and could be added in the next pass; none need the database.

---

## Phase 4 — Blog strategy (8 published posts, LIVE DB)

| Post | Words | Verdict | Why |
|---|---|---|---|
| Learn German in Urdu | 197 | **EXPAND** | Title promises a "complete guide", but it's the thinnest post; "Urdu" is a unique angle for Pakistan. |
| Goethe vs telc vs TestDaF vs ÖSD | 409 | **EXPAND** (keep as the comparison pillar) | The answer only comes at the end; no table. |
| What German level for a work visa | 644 | **EXPAND** (date + sources) | High-stakes, fast-changing rules. |
| How long A1 to B2 | 576 | **KEEP** (minor: link `/courses` table) | Has tables and a clear answer. |
| telc B2 Medizin | 408 | **EXPAND** | Thin for a medical-career (high-stakes) topic. |
| Goethe vs telc in Pakistan | 652 | **KEEP but re-angle** (don't merge) | Overlaps the 4-way post. Keep it by making it Pakistan-logistics-specific; otherwise it cannibalises. |
| Visa documents checklist | 575 | **EXPAND** (date + sources) | High-stakes; no official links. |
| How to choose a school | 523 | **KEEP** | Honest checklist; needs more inbound links. |
| — | — | **NEW SUPPORTING ARTICLES NEEDED** | German for Ausbildung; German for the study visa (APS); spouse/family reunion A1; how to book Goethe/telc exams in Pakistan. |

**Every post:** set the author to "German Learning School Team" with no trailing space (one post has one); add "Last updated" text in the body until an `updated_at` column exists.

### Missing sections for each post marked EXPAND

**Learn German in Urdu**
- *Short answer (40–60 words)* — so answer engines can quote a one-paragraph "can I learn German in Urdu?" answer.
- *German alphabet & pronunciation table with Urdu sound equivalents* (ä, ö, ü, ß, ch, w/v) — the core value for Urdu speakers.
- *20 everyday phrases: German – Urdu – English* — practical, and phrases are what people search for.
- *Numbers 1–20 and days of the week*.
- *der/die/das explained in Urdu* + link to the Noun Builder — connects to your tool.
- *Common mistakes Urdu speakers make* (word order, verb second, gender) — real expertise, which makes it more citable.
- *Next step: A1 course / A1 syllabus* — conversion path.

**Goethe vs telc vs TestDaF vs ÖSD**
- *Short answer at the top* — the verdict first.
- *Comparison table*: issuer, levels, modules, typical use (visa/university/work), where to sit in Pakistan *(verify)* — the most extractable format for AI answers.
- *"Which exam for which goal?" list* (study, work, Ausbildung, family, medicine) — matches how people actually ask.
- *Link each exam to its prep page, including the new ÖSD page* — hub function.

**Work-visa level**
- *"Last verified" date + Sources section* (make-it-in-germany.com, Federal Foreign Office / German Missions in Pakistan) — trust for a high-stakes topic.
- *Separate short sections: Opportunity Card, skilled worker, Ausbildung, family reunion* — each one is a separate question people ask.
- *Short answer block*.

**Visa documents checklist**
- *Last-verified date + links to German Missions in Pakistan / VFS / the appointment system* *(verify)*.
- *Student vs work vs Ausbildung checklist tables* — scannable.
- *Where the language certificate fits* + links to the B1/B2 pages.

**telc B2 Medizin**
- *Exam format by part* (written / oral, patient conversation) *(verify with telc)* — the core informational gap.
- *telc B2·C1 Medizin vs Fachsprachprüfung* — the most common confusion.
- *Requirements differ by federal state* — accuracy.
- *Nurses: Pflege path* — a separate audience.
- *Sources + date; link to `/courses/german-b2` and `/telc-exam-preparation`*.

---

## Phase 5 — Competitor gap analysis (what I could see on 25 Sept 2026)

- **Land of German Language (landofgermanlanguage.com, Karachi):** has city-targeted pages ("Best German Language Institute in Karachi", "Top German Language Courses in Karachi 2026 | A1–C1 Guide"). Its site returned server errors when I tried to crawl it, so I couldn't list its pages. **Gap:** it covers C1 and targets cities; GLS teaches A1–B2 and is online-only, so don't copy the city pages.
- **IGL (theigl.com.pk, Karachi/Lahore):** separate ECL exam system section; "study in Germany" / study-visa consultancy pages; blog posts such as "How to learn German in Pakistan step by step", "What are the German language levels from A1 to C1?", "How do you prepare for an A1 German test?". **Gaps for GLS:** a *levels explainer*, a *step-by-step "how to learn German in Pakistan"* guide, and an *A1 exam prep how-to* (partly covered by your syllabus page).
- **German House (germanhouse.com.pk, Lahore):** fee comparison article with a by-level fee table and duration; a dedicated **Ausbildung** section. **Gaps:** an Ausbildung page; a fees explainer (GLS has fees, but no "what affects German course fees" content).
- **SagaDeutsch (sagadeutsch.com — an online exam-prep platform):** "German exam prep from Pakistan" page with **exam centres in Pakistan (Karachi, Lahore, Islamabad), exam fees, APS certificate, level needed per pathway (study B2–C1, Ausbildung B1, family A1)**. **The biggest single gap:** GLS has no "which exam / where / what level for which visa in Pakistan" page. That's the proposed pillar `/german-language-requirements-germany` plus the booking section on the exam pages.
- **UAE (Kaam-in Academy Dubai; Eton Institute; Goethe-Institut Gulf):** Kaam-in publishes per-level duration and fees and positions around **nursing recruitment**. **Gap:** a nurses / Pflege pathway section (extend the telc Medizin post).

I didn't verify any competitor's claims (e.g. "No.1", "30 years"), and none should be mirrored.

---

## Roadmap

**P0 — must do**
1. Deploy the local code (all phases so far).
2. Admin: delete the sample certificates, testimonials and teachers; replace the hero description that contains "12,500+" and "98.4%".
3. After deploying: resubmit the sitemap in Search Console; spot-check `/faq` and a course page in the Rich Results Test.

**P1 — high impact**
1. ÖSD exam preparation page (new; same template as Goethe/telc; official ÖSD source).
2. Pillar: German language requirements for Germany (study / work / Ausbildung / family; dated; official sources).
3. Expand the Learn German in Urdu post; expand the 4-way comparison (short answer + table).
4. Answer blocks on the 4 course level pages, `/practice-tests`, `/german-a1-syllabus` and `/howItWorks` (code-only).
5. Add an `updated_at` column to `blog_posts` and use it for Article `dateModified` and the sitemap `lastModified`.

**P2 — later**
1. Ausbildung and study-visa supporting articles; spouse/family A1 article.
2. Where-to-book section on the Goethe/telc pages (Pakistan centres).
3. Server-rendered intro text for the Noun Builder; "Related guides" links on `/about`, `/howItWorks` and `/faq`.
4. Resolve the `/resources` vs `/books` title overlap once books exist.
5. Real teacher profiles (with verifiable qualifications) and consented testimonials — these will automatically make those pages indexable.
