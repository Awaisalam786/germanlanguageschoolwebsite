import React, { useState, useRef, useEffect } from 'react';
import { 
  Globe, 
  Menu, 
  X, 
  BookOpen, 
  Book,
  PhoneCall, 
  GraduationCap, 
  Users,
  UserCheck,
  Image as GalleryIcon,
  HelpCircle,
  FileText,
  MessageSquare,
  MessageCircle,
  Laptop,
  Play,
  ShieldCheck,
  ChevronDown,
  CheckSquare,
  Languages,
  Download
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { translations } from '../i18n/translations';
import { useGlobalContent } from '../context/GlobalContentContext';
import { canOptimizeImage } from '../lib/safeImage';

export default function Navbar({ 
  currentLang, 
  setLanguage, 
  activeTab, 
  setActiveTab,
  onOpenTrialModal
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // 'about' | 'resources' | null
  const [mobileAboutExpanded, setMobileAboutExpanded] = useState(false);
  const [mobileResourcesExpanded, setMobileResourcesExpanded] = useState(false);
  
  const dropdownRef = useRef(null);
  const t = translations[currentLang];
  const { settings } = useGlobalContent();
  const waNumber = (settings?.whatsapp_number || '03421189593').replace(/^0/, '92');

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [mobileMenuOpen]);

  // Debug click handler
  const toggleMobileMenu = () => {
    console.log("Hamburger clicked. Previous state:", mobileMenuOpen, "New state:", !mobileMenuOpen);
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Dropdown 1: About Group
  const aboutMenuItems = [
    { id: 'about', label: t.nav.about, icon: Users, desc: 'Our mission & 100% online model' },
    { id: 'founder', label: t.nav.founder, icon: UserCheck, desc: 'Founder & head mentor profile' },
    // 'teachers' is hidden while the teachers table has no real profiles
    // (/teachers is noindex). Re-add when genuine profiles are published.
  ];

  // Dropdown 2: Resources Group
  const resourcesMenuItems = [
    { id: 'resources', label: 'Free Resources', icon: Download, desc: 'Free vocabulary list & grammar cheat sheet' },
    { id: 'books', label: currentLang === 'ur' ? 'کتب اور وسائل' : currentLang === 'de' ? 'Bücher & Ressourcen' : 'Books & Resources', icon: Book, desc: 'Official German textbooks & doorstep delivery' },
    { id: 'translator', label: 'Free Translator', icon: Languages, desc: 'Translate German text instantly' },
    { id: 'howItWorks', label: t.nav.howItWorks, icon: Laptop, desc: 'Live Zoom & recorded lecture library' },
    { id: 'practice-tests', label: 'Practice Tests', icon: CheckSquare, desc: 'Interactive HTML tests with auto-grading' },
    // 'testimonials' is hidden while there are no consented testimonials
    // (/testimonials is noindex). Re-add when real testimonials are published.
    { id: 'faq', label: t.nav.faq, icon: HelpCircle, desc: 'Common questions answered' },
    { id: 'blog', label: t.nav.blog, icon: FileText, desc: 'German visa & exam preparation tips' },
  ];

  const isAboutActive = ['about', 'founder', 'teachers'].includes(activeTab);
  const isResourcesActive = ['howItWorks', 'gallery', 'testimonials', 'faq', 'blog', 'books', 'translator', 'resources'].includes(activeTab);

  return (
    <>
      <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl transition-all duration-300">
      
      {/* German Flag Strip (Black, Red, Gold) */}
      <div className="h-1 w-full german-flag-strip"></div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-1.5 sm:gap-4">
          
          {/* Brand Logo */}
          <Link href="/"
            className="flex items-center gap-1.5 sm:gap-3 cursor-pointer group min-w-0"
          >
            <div className="flex w-10 h-10 min-[375px]:w-12 min-[375px]:h-12 sm:w-[64px] sm:h-[64px] rounded-xl sm:rounded-2xl bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-950 shadow-lg group-hover:scale-105 transition-transform duration-300 border border-amber-500/30 shrink-0">
              <div className="relative w-full h-full flex items-center justify-center bg-slate-950 rounded-[10px] sm:rounded-[14px] p-0">
                {settings?.logo_url ? (
                  <Image
                    src={settings.logo_url}
                    alt="German Learning School logo"
                    fill
                    sizes="64px"
                    priority
                    unoptimized={!canOptimizeImage(settings.logo_url)}
                    className="object-contain scale-[1.4]"
                  />
                ) : (
                  <span className="text-2xl sm:text-4xl">🇩🇪</span>
                )}
              </div>
            </div>
            <div className="min-w-0" dir="ltr">
              <span className="text-[14px] min-[375px]:text-[15px] sm:text-xl font-extrabold tracking-tight text-white font-sans flex flex-col sm:flex-row sm:items-center sm:gap-2.5 leading-tight sm:leading-none whitespace-nowrap">
                <span>German</span> <span className="text-red-500 font-extrabold">Learning School</span>
              </span>
              <span className="hidden sm:block text-[9px] tracking-widest text-slate-400 uppercase font-bold mt-1 truncate">
                {settings?.tagline || 'Learn, Practice, Pass Your Exam'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Red Accent Palette) */}
          <nav className="hidden lg:flex items-center space-x-1.5" ref={dropdownRef}>
            
            {/* 1. Direct Link: Home */}
            <Link
              href="/"
              className={`relative group px-3.5 py-2 rounded-xl text-[13px] font-semibold tracking-wide transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'home'
                  ? 'text-white bg-red-600/20 border border-red-500/40 shadow-sm font-bold' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent'
              }`}
            >
              <BookOpen className={`w-[18px] h-[18px] ${activeTab === 'home' ? 'text-red-500' : 'text-slate-400 group-hover:text-red-400'}`} />
              <span>{t.nav.home}</span>
              <span className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-red-500 transition-all duration-300 ${
                activeTab === 'home' ? 'w-full opacity-100' : 'w-0 group-hover:w-full opacity-80'
              }`} />
            </Link>

            {/* 2. Direct Link: Courses & Fees */}
            <Link
              href="/courses"
              className={`relative group px-3.5 py-2 rounded-xl text-[13px] font-semibold tracking-wide transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'courses'
                  ? 'text-white bg-red-600/20 border border-red-500/40 shadow-sm font-bold' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent'
              }`}
            >
              <GraduationCap className={`w-[18px] h-[18px] ${activeTab === 'courses' ? 'text-red-500' : 'text-slate-400 group-hover:text-red-400'}`} />
              <span>{t.nav.courses}</span>
              <span className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-red-500 transition-all duration-300 ${
                activeTab === 'courses' ? 'w-full opacity-100' : 'w-0 group-hover:w-full opacity-80'
              }`} />
            </Link>

            {/* 3. Direct Link: Books & Resources */}
            <Link
              href="/books"
              className={`relative group px-3.5 py-2 rounded-xl text-[13px] font-semibold tracking-wide transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'books'
                  ? 'text-white bg-red-600/20 border border-red-500/40 shadow-sm font-bold' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent'
              }`}
            >
              <Book className={`w-[18px] h-[18px] ${activeTab === 'books' ? 'text-red-500' : 'text-slate-400 group-hover:text-red-400'}`} />
              <span>{t.nav.books}</span>
              <span className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-red-500 transition-all duration-300 ${
                activeTab === 'books' ? 'w-full opacity-100' : 'w-0 group-hover:w-full opacity-80'
              }`} />
            </Link>

            {/* 3. Dropdown Group: About */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('about')}
            >
              <button
                onClick={() => setActiveDropdown(activeDropdown === 'about' ? null : 'about')}
                className={`group px-3.5 py-2 rounded-xl text-[13px] font-semibold tracking-wide transition-all duration-300 flex items-center gap-2 ${
                  isAboutActive || activeDropdown === 'about'
                    ? 'text-white bg-red-600/20 border border-red-500/40 font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent'
                }`}
              >
                <Users className={`w-[18px] h-[18px] ${isAboutActive ? 'text-red-500' : 'text-slate-400 group-hover:text-red-400'}`} />
                <span>{currentLang === 'en' ? 'About' : t.nav.about}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === 'about' ? 'rotate-180 text-red-500' : 'text-slate-400'}`} />
              </button>

              {/* About Dropdown Panel */}
              {activeDropdown === 'about' && (
                <div 
                  className="absolute top-full left-0 mt-2 w-[540px] bg-slate-900/98 border border-slate-800 rounded-2xl p-3 shadow-2xl backdrop-blur-2xl animate-fade-in z-50 grid grid-cols-2 gap-2.5"
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {aboutMenuItems.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    const isFirst = index === 0;

                    return (
                      <Link
                        key={item.id}
                        href={item.id === 'home' ? '/' : '/' + item.id}
                        className={`group text-left p-3 rounded-xl transition-all duration-200 flex items-start gap-3 border ${
                          isFirst ? 'col-span-2' : 'col-span-1'
                        } ${
                          isActive 
                            ? 'bg-red-600/10 border-red-500/30 hover:bg-red-600 hover:border-red-500' 
                            : 'border-slate-800 bg-slate-900/40 hover:bg-red-600 hover:border-red-500'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-inner transition-colors duration-200 ${
                          isActive 
                            ? 'bg-red-500/20 text-red-500 group-hover:bg-red-700/50 group-hover:text-white' 
                            : 'bg-slate-800 text-slate-300 group-hover:bg-red-700/50 group-hover:text-white'
                        }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 mt-0.5">
                          <div className="text-sm font-bold leading-tight text-slate-200 group-hover:text-white transition-colors duration-200">{item.label}</div>
                          <div className="text-[11px] text-slate-400 font-normal mt-1 leading-snug group-hover:text-red-100 transition-colors duration-200">{item.desc}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 4. Dropdown Group: Resources */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('resources')}
            >
              <button
                onClick={() => setActiveDropdown(activeDropdown === 'resources' ? null : 'resources')}
                className={`group px-3.5 py-2 rounded-xl text-[13px] font-semibold tracking-wide transition-all duration-300 flex items-center gap-2 ${
                  isResourcesActive || activeDropdown === 'resources'
                    ? 'text-white bg-red-600/20 border border-red-500/40 font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent'
                }`}
              >
                <Laptop className={`w-[18px] h-[18px] ${isResourcesActive ? 'text-red-500' : 'text-slate-400 group-hover:text-red-400'}`} />
                <span>{currentLang === 'ur' ? 'وسائل' : currentLang === 'de' ? 'Ressourcen' : 'Resources'}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === 'resources' ? 'rotate-180 text-red-500' : 'text-slate-400'}`} />
              </button>

              {/* Resources Dropdown Panel */}
              {activeDropdown === 'resources' && (
                <div 
                  className="absolute top-full left-0 mt-2 w-[540px] bg-slate-900/98 border border-slate-800 rounded-2xl p-3 shadow-2xl backdrop-blur-2xl animate-fade-in z-50 grid grid-cols-2 gap-2.5"
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {resourcesMenuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    const isPopular = item.id === 'blog';

                    return (
                      <Link
                        key={item.id}
                        href={item.id === 'home' ? '/' : '/' + item.id}
                        className={`group text-left p-3 rounded-xl transition-all duration-200 flex items-start gap-3 border ${
                          isPopular 
                            ? 'col-span-2 border-2 border-amber-500/40 bg-amber-500/5 hover:bg-red-600 hover:border-red-500 shadow-sm' 
                            : isActive 
                              ? 'col-span-1 bg-red-600/10 border-red-500/30 hover:bg-red-600 hover:border-red-500' 
                              : 'col-span-1 border-slate-800 bg-slate-900/40 hover:bg-red-600 hover:border-red-500'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-inner transition-colors duration-200 ${
                          isPopular 
                            ? 'bg-amber-500/20 text-amber-500 group-hover:bg-red-700/50 group-hover:text-white' 
                            : isActive 
                              ? 'bg-red-500/20 text-red-500 group-hover:bg-red-700/50 group-hover:text-white' 
                              : 'bg-slate-800 text-slate-300 group-hover:bg-red-700/50 group-hover:text-white'
                        }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 mt-0.5">
                          <div className={`text-sm font-bold leading-tight transition-colors duration-200 ${isPopular ? 'text-amber-400 group-hover:text-white' : 'text-slate-200 group-hover:text-white'}`}>{item.label}</div>
                          <div className="text-[11px] text-slate-400 font-normal mt-1 leading-snug transition-colors duration-200 group-hover:text-red-100">{item.desc}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 5. Direct Link: Contact Us */}
            <Link
              href="/contact"
              className={`relative group px-3.5 py-2 rounded-xl text-[13px] font-semibold tracking-wide transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'contact'
                  ? 'text-white bg-red-600/20 border border-red-500/40 shadow-sm font-bold' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent'
              }`}
            >
              <PhoneCall className={`w-[18px] h-[18px] ${activeTab === 'contact' ? 'text-red-500' : 'text-slate-400 group-hover:text-red-400'}`} />
              <span>{t.nav.contact}</span>
              <span className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-red-500 transition-all duration-300 ${
                activeTab === 'contact' ? 'w-full opacity-100' : 'w-0 group-hover:w-full opacity-80'
              }`} />
            </Link>

          </nav>

          {/* Desktop Right Action Area: Language Switcher & Hamburger Button */}
          <div className="flex items-center gap-1 sm:gap-3 shrink-0">
            
            {/* Language Switcher Badge */}
            <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-lg sm:rounded-xl p-0.5 sm:p-1 text-[10px] sm:text-xs shadow-inner">
              <Globe className="hidden sm:block w-3.5 h-3.5 text-slate-400 ml-1.5 mr-1 shrink-0" />
              <button
                onClick={() => setLanguage('en')}
                className={`px-1 min-[375px]:px-1.5 py-1 sm:px-2 sm:py-1 rounded-md sm:rounded-lg font-bold transition-all duration-200 ${
                  currentLang === 'en' 
                    ? 'bg-red-600 text-white shadow-md sm:scale-105' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('de')}
                className={`px-1 min-[375px]:px-1.5 py-1 sm:px-2 sm:py-1 rounded-md sm:rounded-lg font-bold transition-all duration-200 ${
                  currentLang === 'de' 
                    ? 'bg-red-600 text-white shadow-md sm:scale-105' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                DE
              </button>
              <Link
                href="/ur"
                lang="ur"
                aria-label="اردو میں دیکھیے (View in Urdu)"
                className={`px-1 min-[375px]:px-1.5 py-1 sm:px-2 sm:py-1 rounded-md sm:rounded-lg font-bold transition-all duration-200 font-urdu inline-flex items-center justify-center ${
                  currentLang === 'ur' 
                    ? 'bg-red-600 text-white shadow-md sm:scale-105' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                اردو
              </Link>
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-1.5 sm:p-3 rounded-xl sm:rounded-2xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-white hover:border-red-500/50 transition shadow-lg shrink-0 flex items-center justify-center relative z-[9999]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 sm:w-8 sm:h-8 text-red-500 shrink-0" /> : <Menu className="w-6 h-6 sm:w-8 sm:h-8 shrink-0" />}
            </button>

          </div>

        </div>
      </div>
      </header>

      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[9998] transition-opacity animate-fade-in"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sliding Mobile Sidebar — professionally redesigned: branded header,
          language switcher, sectioned nav, and a conversion-focused footer
          so the menu does more than list links. */}
      <div 
        className={`lg:hidden fixed top-0 right-0 w-80 sm:w-96 h-[100dvh] bg-slate-950 border-l border-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.5)] z-[9999] transform transition-transform duration-300 ease-in-out flex flex-col ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* German Flag Accent Strip */}
        <div className="h-1 w-full german-flag-strip shrink-0"></div>

        {/* Branded Header */}
        <div className="flex items-center justify-between gap-3 p-5 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex w-11 h-11 rounded-xl bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-950 shadow-lg border border-amber-500/30 shrink-0">
              <div className="relative w-full h-full flex items-center justify-center bg-slate-950 rounded-[9px] p-0">
                {settings?.logo_url ? (
                  // Not eager/priority: this logo lives inside the closed
                  // slide-out mobile menu (translate-x-full) and isn't
                  // actually painted until the menu is opened, so it can
                  // load lazily like any other off-screen image.
                  <Image
                    src={settings.logo_url}
                    alt="German Learning School logo"
                    fill
                    sizes="44px"
                    unoptimized={!canOptimizeImage(settings.logo_url)}
                    className="object-contain scale-[1.4]"
                  />
                ) : (
                  <span className="text-xl">🇩🇪</span>
                )}
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-sm font-extrabold text-white leading-tight truncate">
                German <span className="text-red-500">Learning School</span>
              </div>
              <div className="text-[9px] tracking-widest text-slate-400 uppercase font-bold truncate mt-0.5">
                {settings?.tagline || 'Learn, Practice, Pass Your Exam'}
              </div>
            </div>
          </div>
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-red-500/50 transition shrink-0"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Language Switcher */}
        <div className="px-5 pt-4 shrink-0">
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 text-xs shadow-inner">
            <Globe className="w-3.5 h-3.5 text-slate-400 ml-1.5 mr-2 shrink-0" />
            <button
              onClick={() => setLanguage('en')}
              className={`flex-1 py-1.5 rounded-lg font-bold transition-all duration-200 ${
                currentLang === 'en' ? 'bg-red-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('de')}
              className={`flex-1 py-1.5 rounded-lg font-bold transition-all duration-200 ${
                currentLang === 'de' ? 'bg-red-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              DE
            </button>
            <Link
              href="/ur"
              onClick={() => setMobileMenuOpen(false)}
              lang="ur"
              aria-label="اردو میں دیکھیے (View in Urdu)"
              className={`flex-1 py-1.5 rounded-lg font-bold transition-all duration-200 font-urdu text-center inline-flex items-center justify-center ${
                currentLang === 'ur' ? 'bg-red-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              اردو
            </Link>
          </div>
        </div>

        {/* Nav Links, grouped into sections */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">

          <div className="space-y-1.5">
            <div className="px-1 pb-1 text-[10px] font-bold tracking-widest text-slate-500 uppercase">Main</div>

            {/* Mobile Direct Link: Home */}
            <Link
              href="/" onClick={() => setMobileMenuOpen(false)}
              className={`w-full text-left px-4 py-3.5 rounded-xl text-base font-bold flex items-center gap-3.5 transition-all ${
                activeTab === 'home' 
                  ? 'bg-red-600/20 text-white border border-red-500/40' 
                  : 'text-slate-300 hover:bg-slate-900 border border-transparent'
              }`}
            >
              <BookOpen className="w-5 h-5 text-red-500 shrink-0" />
              <span>{t.nav.home}</span>
            </Link>

            {/* Mobile Direct Link: Courses & Fees */}
            <Link
              href="/courses" onClick={() => setMobileMenuOpen(false)}
              className={`w-full text-left px-4 py-3.5 rounded-xl text-base font-bold flex items-center gap-3.5 transition-all ${
                activeTab === 'courses' 
                  ? 'bg-red-600/20 text-white border border-red-500/40' 
                  : 'text-slate-300 hover:bg-slate-900 border border-transparent'
              }`}
            >
              <GraduationCap className="w-5 h-5 text-red-500 shrink-0" />
              <span>{t.nav.courses}</span>
            </Link>

            {/* Mobile Direct Link: Books & Resources */}
            <Link
              href="/books" onClick={() => setMobileMenuOpen(false)}
              className={`w-full text-left px-4 py-3.5 rounded-xl text-base font-bold flex items-center gap-3.5 transition-all ${
                activeTab === 'books' 
                  ? 'bg-red-600/20 text-white border border-red-500/40' 
                  : 'text-slate-300 hover:bg-slate-900 border border-transparent'
              }`}
            >
              <Book className="w-5 h-5 text-red-500 shrink-0" />
              <span>{t.nav.books}</span>
            </Link>
          </div>

          <div className="space-y-1.5">
            <div className="px-1 pb-1 text-[10px] font-bold tracking-widest text-slate-500 uppercase">Explore</div>

            {/* Mobile Accordion 1: About */}
            <div className="border border-slate-800/80 rounded-xl overflow-hidden bg-slate-900/40">
              <button
                onClick={() => setMobileAboutExpanded(!mobileAboutExpanded)}
                className="w-full text-left px-4 py-3.5 text-base font-bold text-slate-200 flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <Users className="w-5 h-5 text-red-500 shrink-0" />
                  <span>{currentLang === 'en' ? 'About' : t.nav.about}</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-red-500 transition-transform shrink-0 ${mobileAboutExpanded ? 'rotate-180' : ''}`} />
              </button>

              {mobileAboutExpanded && (
                <div className="bg-slate-950 p-3 border-t border-slate-800 space-y-2">
                  {aboutMenuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;

                    return (
                      <Link
                        key={item.id}
                        href={'/' + item.id} onClick={() => setMobileMenuOpen(false)}
                        className={`group text-left p-2.5 rounded-lg transition-all flex items-center gap-3 border ${
                          isActive
                            ? 'border-red-500/40 bg-red-900/20'
                            : 'border-slate-800 bg-slate-900/50'
                        }`}
                      >
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          isActive ? 'bg-red-500/20 text-red-500' : 'bg-slate-800 text-slate-300'
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-bold text-slate-200">{item.label}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Mobile Accordion 2: Resources */}
            <div className="border border-slate-800/80 rounded-xl overflow-hidden bg-slate-900/40">
              <button
                onClick={() => setMobileResourcesExpanded(!mobileResourcesExpanded)}
                className="w-full text-left px-4 py-3.5 text-base font-bold text-slate-200 flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <Laptop className="w-5 h-5 text-red-500 shrink-0" />
                  <span>{currentLang === 'ur' ? 'وسائل' : currentLang === 'de' ? 'Ressourcen' : 'Resources'}</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-red-500 transition-transform shrink-0 ${mobileResourcesExpanded ? 'rotate-180' : ''}`} />
              </button>

              {mobileResourcesExpanded && (
                <div className="bg-slate-950 p-3 border-t border-slate-800 space-y-2">
                  {resourcesMenuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;

                    return (
                      <Link
                        key={item.id}
                        href={'/' + item.id} onClick={() => setMobileMenuOpen(false)}
                        className={`group text-left p-2.5 rounded-lg transition-all flex items-center gap-3 border ${
                          isActive
                            ? 'border-red-500/40 bg-red-900/20'
                            : 'border-slate-800 bg-slate-900/50'
                        }`}
                      >
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          isActive ? 'bg-red-500/20 text-red-500' : 'bg-slate-800 text-slate-300'
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-bold text-slate-200">{item.label}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="px-1 pb-1 text-[10px] font-bold tracking-widest text-slate-500 uppercase">Get in touch</div>

            {/* Mobile Direct Link: Contact Us */}
            <Link
              href="/contact" onClick={() => setMobileMenuOpen(false)}
              className={`w-full text-left px-4 py-3.5 rounded-xl text-base font-bold flex items-center gap-3.5 transition-all ${
                activeTab === 'contact' 
                  ? 'bg-red-600/20 text-white border border-red-500/40' 
                  : 'text-slate-300 hover:bg-slate-900 border border-transparent'
              }`}
            >
              <PhoneCall className="w-5 h-5 text-red-500 shrink-0" />
              <span>{t.nav.contact}</span>
            </Link>
          </div>
        </div>

        {/* Conversion Footer: the two primary actions, always reachable */}
        <div className="p-5 pt-4 border-t border-slate-800 space-y-2.5 shrink-0 bg-slate-950">
          <a
            href={`https://wa.me/${waNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition"
          >
            <MessageCircle className="w-5 h-5" />
            Enroll on WhatsApp
          </a>
          <button
            onClick={() => { setMobileMenuOpen(false); onOpenTrialModal && onOpenTrialModal(); }}
            className="w-full py-3.5 rounded-xl border-2 border-red-500/50 text-white font-bold flex items-center justify-center gap-2 hover:bg-red-600/10 transition"
          >
            <Play className="w-4 h-4 text-red-500" />
            Book Free Demo Class
          </button>
        </div>
      </div>
    </>
  );
}
