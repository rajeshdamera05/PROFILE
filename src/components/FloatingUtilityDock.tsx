import { useEffect, useState } from 'react';
import { ArrowUp, LogOut, Moon, Settings2, Sun } from 'lucide-react';

interface FloatingUtilityDockProps {
  theme: 'dark' | 'light';
  isOwner: boolean;
  onToggleTheme: () => void;
  onOpenEditor: () => void;
  onSignOut: () => void;
}

export function FloatingUtilityDock({
  theme,
  isOwner,
  onToggleTheme,
  onOpenEditor,
  onSignOut,
}: FloatingUtilityDockProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      aria-label="Quick portfolio controls"
      className="fixed bottom-4 right-4 z-30 flex items-center gap-1 rounded-xl bg-white/90 dark:bg-[#0b1224]/90 backdrop-blur-xl border border-slate-200 dark:border-slate-800 shadow-lg p-1"
    >
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
      >
        {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>

      {isOwner && (
        <>
          <button
            type="button"
            onClick={onOpenEditor}
            aria-label="Edit portfolio details"
            title="Edit portfolio"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Settings2 className="h-4 w-4" />
            <span className="hidden sm:inline">Edit</span>
          </button>
          <button
            type="button"
            onClick={onSignOut}
            aria-label="Sign out of owner mode"
            title="Sign out"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </>
      )}

      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:from-blue-500 hover:to-violet-500 transition-all cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
