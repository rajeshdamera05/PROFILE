import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  Layers,
  PencilLine,
  X,
} from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { sanitizeExternalUrl } from '../utils/storage';
import { SafeImage } from './SafeImage';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  isOwner: boolean;
  onEditProjects: () => void;
}

export function ProjectsSection({
  projects,
  isOwner,
  onEditProjects,
}: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/60"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-blue-400">
              03. Selected Projects
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              Focused work built around real problems &amp; logic
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              Two featured projects highlighting computer vision, machine learning workflows, and interactive AI-assisted web development. External links activate as soon as live URLs are added.
            </p>
          </div>

          {isOwner && (
            <button
              type="button"
              onClick={onEditProjects}
              className="self-start md:self-auto inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              <PencilLine className="h-3.5 w-3.5" />
              Manage Links &amp; Details
            </button>
          )}
        </div>

        {/* ONLY the 2 specified projects */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const safeLiveUrl = sanitizeExternalUrl(project.liveUrl);
            const safeGithubUrl = sanitizeExternalUrl(project.githubUrl);

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl glass-panel transition-transform duration-200 hover:-translate-y-1"
              >
                {/* Media container */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-slate-900 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-blue-500"
                >
                  <SafeImage
                    src={project.thumbnail}
                    alt={`${project.title} preview`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackTitle={project.title}
                    fallbackIcon={<Layers className="h-6 w-6" />}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                    <span className="font-mono tabular-nums">
                      Project {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-medium">{project.category}</span>
                  </div>
                </button>

                {/* Content body */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    {project.status}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.shortDescription}
                  </p>

                  {/* Clean unboxed technology metadata with middot separators */}
                  <div className="mt-5 text-xs font-medium text-slate-500 dark:text-slate-400 leading-relaxed">
                    {project.technologies.map((tech, idx) => (
                      <span key={tech}>
                        {tech}
                        {idx < project.technologies.length - 1 && (
                          <span aria-hidden="true" className="mx-2 text-slate-400 dark:text-slate-600">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  {/* Action row */}
                  <div className="mt-auto pt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-200/80 dark:border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 px-4 py-2 text-xs font-semibold text-white transition-all cursor-pointer whitespace-nowrap"
                    >
                      View Project Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    {safeLiveUrl ? (
                      <a
                        href={safeLiveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title={
                          isOwner
                            ? 'Add a live demo URL in Edit Portfolio to enable this link'
                            : 'Live demo link coming soon'
                        }
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 px-3.5 py-2 text-xs font-medium text-slate-400 dark:text-slate-500 cursor-not-allowed whitespace-nowrap"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </button>
                    )}

                    {safeGithubUrl ? (
                      <a
                        href={safeGithubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors whitespace-nowrap"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title={
                          isOwner
                            ? 'Add a GitHub repository URL in Edit Portfolio to enable this link'
                            : 'GitHub repository link coming soon'
                        }
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 px-3.5 py-2 text-xs font-medium text-slate-400 dark:text-slate-500 cursor-not-allowed whitespace-nowrap"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        GitHub
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white dark:bg-[#090f1f] border border-slate-200 dark:border-slate-800 shadow-2xl animate-settle my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white hover:bg-black/85 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] max-h-[300px] w-full overflow-hidden bg-slate-900">
              <SafeImage
                src={selectedProject.thumbnail}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
                fallbackTitle={selectedProject.title}
              />
            </div>

            <div className="p-6 sm:p-8 max-h-[60vh] overflow-y-auto">
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                {selectedProject.category} · {selectedProject.status}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedProject.fullDescription}
              </p>

              <div className="mt-6">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Key Features
                </h4>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProject.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <Check className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Technologies Used
                </h4>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {sanitizeExternalUrl(selectedProject.liveUrl) ? (
                  <a
                    href={sanitizeExternalUrl(selectedProject.liveUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Live Demo
                  </a>
                ) : null}
                {sanitizeExternalUrl(selectedProject.githubUrl) ? (
                  <a
                    href={sanitizeExternalUrl(selectedProject.githubUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100"
                  >
                    <Code2 className="h-4 w-4" />
                    View GitHub Repository
                  </a>
                ) : null}
                {isOwner && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(null);
                      onEditProjects();
                    }}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <PencilLine className="h-3.5 w-3.5" />
                    Edit Project URLs
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
