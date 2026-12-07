import React from 'react';
import { Mail, Phone, Globe, CheckCircle2, ArrowRight, ShieldCheck, Video } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { translations } from '../i18n/translations';
import { useGlobalContent } from '../context/GlobalContentContext';
import { canOptimizeImage } from '../lib/safeImage';

export default function Footer({ currentLang, setActiveTab }) {
  const t = translations[currentLang];
  const { settings } = useGlobalContent();
  const formattedPhone = settings?.whatsapp_number?.replace(/^0/, '92') || '923421189593';

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pt-16 pb-8 relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-3 cursor-pointer">
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-950 p-[1px] shadow-lg flex items-center justify-center shrink-0 border border-amber-500/20 overflow-hidden">
                {settings?.logo_url ? (
                  <Image
                    src={settings.logo_url}
                    alt="German Learning School logo"
                    fill
                    sizes="40px"
                    unoptimized={!canOptimizeImage(settings.logo_url)}
                    className="object-cover scale-[1.2]"
                  />
                ) : (
                  <span className="text-xl">🇩🇪</span>
                )}
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white font-sans flex items-center flex-wrap gap-1 leading-none">
                German <span className="gold-gradient-text">Learning School</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              A 100% online German language school for students in Pakistan. Live interactive Zoom classes, recorded lecture archives, and Goethe exam preparation for students across Pakistan.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>100% Online • Learn from Anywhere in Pakistan</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-amber-500 pl-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              {['home', 'courses', 'howItWorks', 'blog', 'faq', 'contact', 'enroll'].map((page) => (
                <li key={page}>
                  <Link href={page === "home" ? "/" : "/" + page}
                    className="hover:text-amber-400 transition-colors capitalize flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3 h-3 text-slate-600" />
                    {/* 'enroll' has no t.nav.enroll entry — it reuses the
                        existing, already-translated t.nav.enrollNow string
                        instead of falling back to the raw English id. */}
                    <span>{page === 'enroll' ? t.nav.enrollNow : (t.nav[page] || page)}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/ur" lang="ur" className="hover:text-amber-400 transition-colors flex items-center gap-1.5 font-urdu">
                  <ArrowRight className="w-3 h-3 text-slate-600" />
                  <span>اردو میں پڑھیں</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: German Level Shortcuts */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-red-500 pl-2">
              Online CEFR Batches
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center justify-between bg-slate-900/60 p-2 rounded border border-slate-800 hover:border-amber-500/30 transition-colors">
                <Link href="/courses/german-a1" className="font-semibold text-white hover:text-amber-400 transition-colors">
                  A1 & A2 Beginner
                </Link>
                <Link href="/courses" className="text-amber-400 hover:underline text-[10px]">
                  View Details &rarr;
                </Link>
              </li>
              <li className="flex items-center justify-between bg-slate-900/60 p-2 rounded border border-slate-800 hover:border-amber-500/30 transition-colors">
                <Link href="/courses/german-b1" className="font-semibold text-white hover:text-amber-400 transition-colors">
                  B1 & B2 Intermediate
                </Link>
                <Link href="/courses" className="text-amber-400 hover:underline text-[10px]">
                  View Details &rarr;
                </Link>
              </li>
              <li className="flex items-center justify-between bg-slate-900/60 p-2 rounded border border-slate-800 hover:border-amber-500/30 transition-colors">
                <div className="flex items-center gap-1.5 font-semibold text-white flex-wrap">
                  <Link href="/goethe-exam-preparation" className="hover:text-amber-400 transition-colors">Goethe Prep</Link>
                  <span className="text-slate-600">•</span>
                  <Link href="/telc-exam-preparation" className="hover:text-amber-400 transition-colors">telc Prep</Link>
                </div>
                <span className="text-emerald-400 text-[10px] font-bold">100% Online</span>
              </li>
              <li className="flex items-center justify-between bg-slate-900/60 p-2 rounded border border-slate-800 hover:border-amber-500/30 transition-colors">
                <div className="flex items-center gap-1.5 font-semibold text-white flex-wrap">
                  <Link href="/testdaf-preparation" className="hover:text-amber-400 transition-colors">TestDaF Prep</Link>
                  <span className="text-slate-600">•</span>
                  <Link href="/osd-exam-preparation" className="hover:text-amber-400 transition-colors">ÖSD Prep</Link>
                </div>
              </li>
              <li className="flex items-center justify-between bg-slate-900/60 p-2 rounded border border-slate-800 hover:border-amber-500/30 transition-colors">
                <Link href="/german-a1-syllabus" className="font-semibold text-white hover:text-amber-400 transition-colors">
                  A1 Syllabus & Exam Guide
                </Link>
              </li>
              <li className="flex items-center justify-between bg-slate-900/60 p-2 rounded border border-slate-800 hover:border-amber-500/30 transition-colors">
                <Link href="/german-language-requirements-germany" className="font-semibold text-white hover:text-amber-400 transition-colors">
                  German for Study/Work in Germany
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Newsletter */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-amber-500 pl-2">
              Admissions Support
            </h4>
            <ul className="space-y-3 text-xs mb-4">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{settings?.whatsapp_number || '+92 342 1189593'} (WhatsApp & Call)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{settings?.support_email || 'germanlanguageschool1@gmail.com'}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Video className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Live Interactive Zoom Platform</span>
              </li>
            </ul>

            {/* Newsletter input */}
            <div className="mt-2">
              <label className="text-[11px] font-medium text-slate-300 block mb-1.5">Get Free German Visa & Exam Updates</label>
              <div className="flex gap-1">
                <input
                  type="email"
                  placeholder="Enter email..."
                  className="bg-slate-900 border border-slate-700 rounded-l px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500 w-full"
                />
                <button className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-3 py-1.5 rounded-r font-bold text-xs transition">
                  Join
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p className="text-center md:text-left">© {new Date().getFullYear()} German Learning School. All rights reserved. 100% Online Institute.</p>
          <div className="flex items-center space-x-4">
            <button onClick={() => window.open(`https://wa.me/${formattedPhone}?text=Hi,%20I%20would%20like%20to%20enroll.%20Please%20share%20the%20payment%20details.`, '_blank')} className="hover:text-slate-300">WhatsApp Payment Guide</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
