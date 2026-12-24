import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Settings2, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  name: string;
  initials: string;
  activeSection: string;
  theme: 'dark' | 'light';
  isOwner: boolean;
  onToggleTheme: () => void;
  onDownloadResume: () => void;
  onOpenEditor: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  name,
  initials,
  activeSection,
  theme,
  isOwner,
  onToggleTheme,
  onDownloadResume,
  onOpenEditor,
}: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);
      setIsScrolled(scrollTop > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled || mobileOpen
          ? 'bg-white/85 dark:bg-[#050811]/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/70'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Top scroll progress indicator (compositor-only transform) */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Strict 3-zone Top Bar Contract */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark & single-line name */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-slate-900 dark:text-slate-50 font-display font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 rounded-md"
        >
          <BrandLogo initials={initials} size="sm" />
          <span className="text-base sm:text-[17px]">{name}</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-blue-500 to-violet-500 transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (desktop) + hamburger trigger (mobile) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onDownloadResume}
            className="hidden md:inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 px-4 py-2 text-xs font-semibold text-white transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 shadow-sm shadow-blue-600/20"
          >
            <Download className="h-3.5 w-3.5" />
            Download Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-slate-100 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-[#060a16]/95 backdrop-blur-xl px-5 py-5 animate-settle">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleNavClick}
                className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDownloadResume();
              }}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </button>
            <div className={isOwner ? 'grid grid-cols-2 gap-2.5' : 'grid grid-cols-1'}>
              <button
                type="button"
                onClick={() => {
                  onToggleTheme();
                  setMobileOpen(false);
                }}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </button>
              {isOwner && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenEditor();
                  }}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <Settings2 className="h-4 w-4" />
                  Edit Portfolio
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
