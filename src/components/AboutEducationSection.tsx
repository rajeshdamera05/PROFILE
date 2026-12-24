import { GraduationCap, MapPin, PencilLine, Target } from 'lucide-react';
import { ProfileData } from '../types/portfolio';

interface AboutEducationSectionProps {
  profile: ProfileData;
  isOwner: boolean;
  onEditEducation: () => void;
}

const MARQUEE_ITEMS = [
  'Artificial Intelligence',
  'Machine Learning',
  'Python Development',
  'Generative AI',
  'Computer Vision',
  'Team Leadership',
  'Event Organizing',
  'ServiceNow Workflows',
  'NSS Volunteering',
  'HR & Talent Coordination',
];

export function AboutEducationSection({
  profile,
  isOwner,
  onEditEducation,
}: AboutEducationSectionProps) {
  return (
    <>
      {/* Subtle animated marquee section divider */}
      <div
        aria-hidden="true"
        className="relative overflow-hidden border-y border-slate-200/80 dark:border-slate-800/70 bg-white/50 dark:bg-[#070c19]/70 py-3.5"
      >
        <div className="marquee-track flex w-max items-center gap-8 text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-blue-500/50" />
            </span>
          ))}
        </div>
      </div>

      {/* About Me, Career Objective & Education */}
      <section id="about" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* About Me + Career Objective */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-blue-400">
                  01. About Me
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Where technical curiosity meets dependable leadership
                </h2>
                <div className="mt-5 space-y-4 text-[15px] sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-[66ch]">
                  {profile.aboutParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Career Objective Panel */}
              <div className="rounded-2xl glass-panel p-6 sm:p-7">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900 dark:text-white">
                  <Target className="h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0" />
                  <span>Career Objective</span>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {profile.careerObjective}
                </p>
              </div>
            </div>

            {/* Education Column */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl glass-panel p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/15 to-violet-600/15 border border-blue-500/20 text-blue-600 dark:text-blue-400">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Education
                      </p>
                      <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                        {profile.education.degree}
                      </h3>
                    </div>
                  </div>
                  {isOwner && (
                    <button
                      type="button"
                      onClick={onEditEducation}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700/80 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <PencilLine className="h-3.5 w-3.5" />
                      Edit
                    </button>
                  )}
                </div>

                <div className="mt-6 space-y-4">
                  <div>
                    <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {profile.education.branch}
                    </p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {profile.education.university}
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5" />
                      {profile.education.location}
                    </p>
                  </div>

                  <div className="border-t border-slate-200/80 dark:border-slate-800/80 pt-4 space-y-2.5 text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-slate-500 dark:text-slate-400">Status</span>
                      <span className="font-medium text-slate-900 dark:text-slate-100">
                        {profile.education.status}
                      </span>
                    </div>
                    {(profile.education.graduationYear || isOwner) && (
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-slate-500 dark:text-slate-400">Graduation Year</span>
                        <span className="font-mono text-xs sm:text-sm font-medium tabular-nums text-slate-900 dark:text-slate-100">
                          {profile.education.graduationYear || 'Click Edit to add'}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
