import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Camera,
  Download,
  Linkedin,
  Mail,
  UserRound,
} from 'lucide-react';
import { ProfileData } from '../types/portfolio';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  profile: ProfileData;
  isOwner: boolean;
  onDownloadResume: () => void;
  onEditPhoto: () => void;
}

export function HeroSection({
  profile,
  isOwner,
  onDownloadResume,
  onEditPhoto,
}: HeroSectionProps) {
  const titles = profile.animatedTitles;
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(titles[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayedText(titles[0] ?? '');
      return;
    }

    const currentTitle = titles[titleIndex % titles.length] ?? '';
    let delay = isDeleting ? 34 : 62;

    if (!isDeleting && displayedText === currentTitle) {
      delay = 1900;
    } else if (isDeleting && displayedText === '') {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayedText === currentTitle) {
        setIsDeleting(true);
      } else if (isDeleting && displayedText === '') {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
      } else if (!isDeleting) {
        setDisplayedText(currentTitle.slice(0, displayedText.length + 1));
      } else {
        setDisplayedText(currentTitle.slice(0, displayedText.length - 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayedText, isDeleting, titleIndex, titles]);

  const keyFacts = [
    {
      label: 'University',
      value: 'GITAM Deemed to be University',
    },
    {
      label: 'Program',
      value: `${profile.education.degree} CSE · ${profile.education.status}`,
    },
    {
      label: 'Location',
      value: profile.location,
    },
    {
      label: 'Recognition',
      value: 'Best NSS Volunteer (2024–25)',
    },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Ambient gradient backdrop & subtle architectural grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 ambient-grid opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-blue-600/18 dark:bg-blue-600/16 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-1/6 h-[380px] w-[380px] rounded-full bg-violet-600/16 dark:bg-violet-600/16 blur-[115px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Balanced 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Typographic focal anchor & actions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Open to Work badge — clean, restrained, zero pulsing dot */}
            <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-blue-700 dark:text-blue-300">
              <span className="inline-flex items-center rounded-md border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 tracking-wide">
                Open to Work
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {profile.availability}
              </span>
            </div>

            <h1 className="font-display font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.03] text-[clamp(2.65rem,5.4vw,4.6rem)]">
              {profile.name}
            </h1>

            {/* Animated typing professional title */}
            <div
              className="mt-4 min-h-[2.25rem] sm:min-h-[2.6rem] flex items-center"
              aria-live="polite"
            >
              <span className="font-display text-xl sm:text-2xl font-semibold gradient-text">
                {displayedText}
              </span>
              <span
                aria-hidden="true"
                className="typing-cursor ml-1 inline-block h-6 sm:h-7 w-[2.5px] bg-blue-500 dark:bg-blue-400"
              />
            </div>

            <p className="mt-5 max-w-[58ch] text-[15px] sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Final-year {profile.education.branch} student at{' '}
              <span className="font-medium text-slate-900 dark:text-slate-100">
                {profile.education.university}
              </span>
              , Bengaluru. Building practical machine learning and web projects while leading student teams, organizing campus events, and pursuing opportunities across AI, Python, HR, and operations.
            </p>

            {/* Primary & Secondary Action Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 whitespace-nowrap shadow-md shadow-blue-600/20"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800/80 px-5 py-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100 transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </button>
            </div>

            {/* Quiet direct links: Contact Me & LinkedIn */}
            <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right column: Studio portrait matching column height */}
          <div className="lg:col-span-5 flex items-stretch">
            <div className="group relative w-full overflow-hidden rounded-2xl glass-panel p-2.5 sm:p-3 flex flex-col">
              <div className="relative flex-1 overflow-hidden rounded-[12px] bg-slate-900 aspect-square lg:aspect-auto lg:min-h-[380px]">
                <SafeImage
                  src={profile.profilePhoto}
                  alt={`Portrait photograph of ${profile.name}`}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  fallbackTitle={profile.name}
                  fallbackIcon={<UserRound className="h-6 w-6" />}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <div className="text-xs text-white/90">
                    <p className="font-semibold tracking-wide">{profile.name}</p>
                    <p className="text-white/75">{profile.location}</p>
                  </div>
                  {isOwner && (
                    <button
                      type="button"
                      onClick={onEditPhoto}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/15 px-3 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Camera className="h-3.5 w-3.5" />
                      Update Photo
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width verified facts strip placed cleanly BELOW the hero split */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl bg-slate-200/90 dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-800/80">
          {keyFacts.map((fact) => (
            <div
              key={fact.label}
              className="bg-white/90 dark:bg-[#090e1c]/90 px-5 py-4"
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {fact.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
