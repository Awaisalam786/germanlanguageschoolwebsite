import Link from 'next/link';
import PracticeTests from '../../src/views/PracticeTests';
import { withPageOpenGraph } from '../../src/lib/seo';
import SchemaMarkup from '../../src/components/SchemaMarkup';

export const metadata = withPageOpenGraph({
  title: 'Free German Practice Tests',
  description: 'Free German practice tests for A1, A2, B1 and B2 with instant scores. Plus a free noun/article trainer, vocabulary quizzes and grammar practice — no signup required to try.',
  alternates: {
    canonical: '/practice-tests',
  },
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://germanlearningschool.com/" },
    { "@type": "ListItem", "position": 2, "name": "Free German Practice Tests", "item": "https://germanlearningschool.com/practice-tests" }
  ]
};

const FAQS = [
  { q: 'Is the German practice test really free?', a: 'Yes. Every level test (A1–B2), the noun and article trainer, and the vocabulary and grammar practice tools on this page are free to use, with no payment required to take a test and see your score.' },
  { q: 'Do I need to sign up to try a test?', a: 'No. You can practise as a guest without creating an account. Signing up only lets you save your scores and track progress over time.' },
  { q: 'Which free tool should I start with?', a: 'If you are unsure of your level, start with the A1 practice test. If you already know your level, the noun and article trainer (der/die/das) and the vocabulary quizzes are good daily practice alongside your course.' },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": FAQS.map(({ q, a }) => ({
    "@type": "Question",
    "name": q,
    "acceptedAnswer": { "@type": "Answer", "text": a },
  })),
};

const LEVELS = [
  { level: 'A1', test: '/practice-tests/german-a1', course: '/courses/german-a1', note: 'Everyday vocabulary, articles, present tense and short reading texts.' },
  { level: 'A2', test: '/practice-tests/german-a2', course: '/courses/german-a2', note: 'Past tense, dative case, routines, work and health topics.' },
  { level: 'B1', test: '/practice-tests/german-b1', course: '/courses/german-b1', note: 'Opinions, connectors, subordinate clauses and longer texts.' },
  { level: 'B2', test: '/practice-tests/german-b2', course: '/courses/german-b2', note: 'Complex grammar, formal register and academic-style reading.' },
];

// Server-rendered guide below the interactive tool, so the page explains
// itself to readers and search engines without relying on client JS.
function PracticeTestsGuide() {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-6">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-white">About These Free German Practice Tests</h2>
      <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
        <strong className="text-white">Short answer:</strong> These are free online German practice tests for CEFR levels A1, A2, B1 and B2. Each level test checks grammar, vocabulary and reading in the style of Goethe and telc exam tasks and shows your score straight away, so you can see which level to study next. They are independent practice tools, not official Goethe-Institut or telc exams.
      </p>
      <div className="grid sm:grid-cols-2 gap-4">
        {LEVELS.map(({ level, test, course, note }) => (
          <div key={level} className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
            <h3 className="text-lg font-bold text-white">German {level} Practice Test</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{note}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-sm font-semibold">
              <Link href={test} className="text-amber-400 hover:underline">Take the {level} test</Link>
              <Link href={course} className="text-slate-300 hover:text-amber-400 hover:underline">German {level} course</Link>
            </div>
          </div>
        ))}
      </div>
      <p className="text-sm text-slate-300 leading-relaxed">
        Preparing for an official exam? See our guides to <Link href="/goethe-exam-preparation" className="text-amber-400 hover:underline">Goethe</Link>, <Link href="/telc-exam-preparation" className="text-amber-400 hover:underline">telc</Link>, <Link href="/osd-exam-preparation" className="text-amber-400 hover:underline">ÖSD</Link> and <Link href="/testdaf-preparation" className="text-amber-400 hover:underline">TestDaF</Link> preparation.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
          <h3 className="text-lg font-bold text-white">Free Noun &amp; Article Trainer (der/die/das)</h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            German noun gender is one of the hardest parts of the language for Pakistani learners, since Urdu and English don&apos;t mark nouns the same way. The <Link href="/practice-tests/noun-builder" className="text-amber-400 hover:underline">Noun Builder</Link> is a free interactive flashcard trainer that drills der, die and das using common word-ending patterns, with instant right/wrong feedback and a streak counter so you can see your progress session to session.
          </p>
        </div>
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
          <h3 className="text-lg font-bold text-white">Free Vocabulary &amp; Grammar Practice</h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Beyond the level tests, this page also has free vocabulary quizzes (multiple-choice or typing mode, organised by chapter), interactive grammar exercises with real-time checking, and a sentence-translation drill with verb and noun hints — all playable as a guest, no account needed.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {FAQS.map(({ q, a }) => (
            <div key={q} className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
              <h3 className="text-sm font-bold text-white">{q}</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PracticeTestsPage() {
  return (
    <>
      <SchemaMarkup schema={breadcrumbSchema} />
      <SchemaMarkup schema={faqSchema} />
      <PracticeTests />
      <PracticeTestsGuide />
    </>
  );
}
