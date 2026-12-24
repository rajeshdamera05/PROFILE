import { useState } from 'react';
import {
  BrainCircuit,
  Code2,
  Cpu,
  PencilLine,
  Users,
  Wrench,
} from 'lucide-react';
import { ProfileData } from '../types/portfolio';

interface SkillsSectionProps {
  profile: ProfileData;
  isOwner: boolean;
  onEditSkills: () => void;
}

const CATEGORY_ICON: Record<string, React.ReactNode> = {
  programming: <Code2 className="h-5 w-5" />,
  'artificial-intelligence': <BrainCircuit className="h-5 w-5" />,
  'ai-tools': <Cpu className="h-5 w-5" />,
  'dev-tools': <Wrench className="h-5 w-5" />,
};

export function SkillsSection({ profile, isOwner, onEditSkills }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? profile.technicalCategories
      : profile.technicalCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/60"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-blue-400">
              02. Skills &amp; Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              Technical foundation &amp; human leadership
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              An evolving toolkit spanning Python, AI/ML fundamentals, modern AI platforms, and development tools—easily customizable as I learn and grow.
            </p>
          </div>

          {isOwner && (
            <button
              type="button"
              onClick={onEditSkills}
              className="self-start md:self-auto inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              <PencilLine className="h-3.5 w-3.5" />
              Edit Skills List
            </button>
          )}
        </div>

        {/* Interactive Category Filter Segmented Control */}
        <div
          role="tablist"
          aria-label="Filter technical skill categories"
          className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            All Categories
          </button>
          {profile.technicalCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === category.id
                  ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Technical Skill Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl glass-panel p-6 sm:p-7 transition-transform duration-200 hover:-translate-y-0.5 animate-settle"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/15 to-violet-600/15 border border-blue-500/20 text-blue-600 dark:text-blue-400">
                  {CATEGORY_ICON[category.id] ?? <Code2 className="h-5 w-5" />}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {category.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 border-t border-slate-200/80 dark:border-slate-800/80 pt-5">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center justify-between gap-2 text-sm text-slate-800 dark:text-slate-200 py-0.5"
                  >
                    <span className="font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills */}
        <div className="mt-16 pt-12 border-t border-slate-200/80 dark:border-slate-800/70">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/15 to-blue-600/15 border border-violet-500/20 text-violet-600 dark:text-violet-400">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
                  Soft Skills &amp; Interpersonal Strengths
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Communication, organization, leadership, and people-centered execution.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-4">
            {profile.softSkills.map((skill, idx) => (
              <div
                key={`${skill}-${idx}`}
                className="flex items-baseline gap-2.5 border-b border-slate-200/80 dark:border-slate-800/70 pb-3 transition-colors hover:border-blue-500/50"
              >
                <span className="font-mono text-[11px] tabular-nums text-slate-400 dark:text-slate-500">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
