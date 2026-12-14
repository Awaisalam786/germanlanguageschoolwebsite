import Link from 'next/link';
import { Home, GraduationCap, CheckSquare, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Page Not Found',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-8">
      <div className="space-y-3">
        <span className="inline-flex px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold border border-amber-500/30">
          404
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white">
          We couldn&apos;t find that page
        </h1>
        <p className="text-slate-300 leading-relaxed max-w-xl mx-auto">
          The page you were looking for may have moved or no longer exists. Here are a few places to pick back up:
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
        <Link
          href="/"
          className="flex flex-col items-center gap-2 p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition text-slate-200 hover:text-white"
        >
          <Home className="w-6 h-6 text-amber-400" />
          <span className="text-sm font-semibold">Homepage</span>
        </Link>
        <Link
          href="/courses"
          className="flex flex-col items-center gap-2 p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition text-slate-200 hover:text-white"
        >
          <GraduationCap className="w-6 h-6 text-amber-400" />
          <span className="text-sm font-semibold">German Courses (A1–B2)</span>
        </Link>
        <Link
          href="/practice-tests"
          className="flex flex-col items-center gap-2 p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition text-slate-200 hover:text-white"
        >
          <CheckSquare className="w-6 h-6 text-amber-400" />
          <span className="text-sm font-semibold">Free Practice Tests</span>
        </Link>
      </div>

      <div className="pt-4 border-t border-slate-800 max-w-2xl mx-auto">
        <p className="text-xs text-slate-500 mb-3">Preparing for an exam?</p>
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-sm">
          <Link href="/goethe-exam-preparation" className="inline-flex items-center gap-1.5 text-slate-300 hover:text-amber-400 transition-colors">
            <ShieldCheck className="w-4 h-4 text-amber-400/80" /> Goethe
          </Link>
          <span className="text-slate-700">•</span>
          <Link href="/telc-exam-preparation" className="text-slate-300 hover:text-amber-400 transition-colors">telc</Link>
          <span className="text-slate-700">•</span>
          <Link href="/testdaf-preparation" className="text-slate-300 hover:text-amber-400 transition-colors">TestDaF</Link>
          <span className="text-slate-700">•</span>
          <Link href="/osd-exam-preparation" className="text-slate-300 hover:text-amber-400 transition-colors">ÖSD</Link>
        </div>
      </div>
    </div>
  );
}
