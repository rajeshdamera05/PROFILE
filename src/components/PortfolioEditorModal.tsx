import { useEffect, useState } from 'react';
import {
  Download,
  FileText,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ProfileData } from '../types/portfolio';
import { exportProfileJson } from '../utils/resume';
import { readFileAsDataUrl } from '../utils/storage';

export type EditorTab = 'profile' | 'education' | 'skills' | 'projects' | 'credentials';

interface PortfolioEditorModalProps {
  isOpen: boolean;
  initialTab: EditorTab;
  profile: ProfileData;
  onClose: () => void;
  onSave: (updated: ProfileData) => void;
  onReset: () => void;
}

const TABS: { id: EditorTab; label: string }[] = [
  { id: 'profile', label: 'Profile & Resume' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills & AI Tools' },
  { id: 'projects', label: 'Projects & URLs' },
  { id: 'credentials', label: 'Certificates & Awards' },
];

export function PortfolioEditorModal({
  isOpen,
  initialTab,
  profile,
  onClose,
  onSave,
  onReset,
}: PortfolioEditorModalProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>(initialTab);
  const [draft, setDraft] = useState<ProfileData>(profile);
  const [newSkillMap, setNewSkillMap] = useState<Record<string, string>>({});
  const [newSoftSkill, setNewSoftSkill] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDraft(profile);
      setActiveTab(initialTab);
      setStatusMessage('');
    }
  }, [isOpen, initialTab, profile]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleProfilePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !file.type.startsWith('image/')) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setDraft((prev) => ({ ...prev, profilePhoto: dataUrl }));
      setStatusMessage('Profile photo ready — click Save Changes to apply.');
    } catch {
      setStatusMessage('Could not load image file.');
    }
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setDraft((prev) => ({
        ...prev,
        resumeFile: {
          name: file.name,
          dataUrl,
          mimeType: file.type || 'application/octet-stream',
          updatedAt: new Date().toISOString().slice(0, 10),
        },
      }));
      setStatusMessage(`Resume "${file.name}" attached — click Save Changes.`);
    } catch {
      setStatusMessage('Could not read resume file.');
    }
  };

  const handleProjectThumbnailUpload = async (
    projectId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !file.type.startsWith('image/')) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setDraft((prev) => ({
        ...prev,
        projects: prev.projects.map((p) =>
          p.id === projectId ? { ...p, thumbnail: dataUrl } : p
        ),
      }));
      setStatusMessage('Project thumbnail updated — click Save Changes.');
    } catch {
      setStatusMessage('Could not load thumbnail image.');
    }
  };

  const handleAddTechSkill = (categoryId: string) => {
    const value = (newSkillMap[categoryId] ?? '').trim();
    if (!value) return;
    setDraft((prev) => ({
      ...prev,
      technicalCategories: prev.technicalCategories.map((cat) =>
        cat.id === categoryId && !cat.skills.includes(value)
          ? { ...cat, skills: [...cat.skills, value] }
          : cat
      ),
    }));
    setNewSkillMap((prev) => ({ ...prev, [categoryId]: '' }));
  };

  const handleRemoveTechSkill = (categoryId: string, skill: string) => {
    setDraft((prev) => ({
      ...prev,
      technicalCategories: prev.technicalCategories.map((cat) =>
        cat.id === categoryId
          ? { ...cat, skills: cat.skills.filter((s) => s !== skill) }
          : cat
      ),
    }));
  };

  const handleAddSoftSkill = () => {
    const val = newSoftSkill.trim();
    if (!val || draft.softSkills.includes(val)) return;
    setDraft((prev) => ({ ...prev, softSkills: [...prev.softSkills, val] }));
    setNewSoftSkill('');
  };

  const handleAddCertificate = () => {
    setDraft((prev) => ({
      ...prev,
      certificates: [
        ...prev.certificates,
        {
          id: `cert-${Date.now()}`,
          title: 'New Certification',
          issuer: 'Organization Name',
          dateLabel: 'Certificate',
          description: 'Add a short description or upload your certificate file.',
        },
      ],
    }));
  };

  const handleSave = () => {
    onSave(draft);
    onClose();
  };

  const inputCls =
    'w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#050914] px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edit Portfolio"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white dark:bg-[#080d1b] border border-slate-200 dark:border-slate-800 shadow-2xl animate-settle"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-5 sm:px-6 py-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              Edit Portfolio Data
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Updates save locally in your browser. Export JSON anytime to update your profile data file permanently.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-200 dark:border-slate-800 px-5 sm:px-6 py-2 bg-slate-50 dark:bg-[#050811]">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-6 space-y-6">
          {statusMessage && (
            <div className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-3.5 py-2.5 text-xs font-medium text-blue-700 dark:text-blue-300">
              {statusMessage}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Profile photo & Resume upload row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex items-center gap-4">
                  <img
                    src={draft.profilePhoto}
                    alt="Profile preview"
                    className="h-16 w-16 rounded-xl object-cover object-top bg-slate-900 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Profile Photo
                    </p>
                    <label className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                      <Upload className="h-3.5 w-3.5" />
                      Upload New Photo
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleProfilePhotoUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <FileText className="h-7 w-7" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Resume File
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {draft.resumeFile ? draft.resumeFile.name : 'Using auto-generated resume from profile'}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                        <Upload className="h-3.5 w-3.5" />
                        Upload PDF / DOCX
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx,.txt,application/pdf"
                          onChange={handleResumeUpload}
                          className="hidden"
                        />
                      </label>
                      {draft.resumeFile && (
                        <button
                          type="button"
                          onClick={() => setDraft((prev) => ({ ...prev, resumeFile: undefined }))}
                          className="text-xs text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    className={inputCls}
                    value={draft.name}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Location
                  </label>
                  <input
                    className={inputCls}
                    value={draft.location}
                    onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Email Address
                  </label>
                  <input
                    className={inputCls}
                    value={draft.social.email}
                    onChange={(e) =>
                      setDraft({ ...draft, social: { ...draft.social, email: e.target.value } })
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    className={inputCls}
                    value={draft.social.phone}
                    onChange={(e) =>
                      setDraft({ ...draft, social: { ...draft.social, phone: e.target.value } })
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    LinkedIn URL
                  </label>
                  <input
                    className={inputCls}
                    value={draft.social.linkedin}
                    onChange={(e) =>
                      setDraft({ ...draft, social: { ...draft.social, linkedin: e.target.value } })
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    GitHub Profile URL (Optional)
                  </label>
                  <input
                    className={inputCls}
                    placeholder="https://github.com/yourusername"
                    value={draft.social.github}
                    onChange={(e) =>
                      setDraft({ ...draft, social: { ...draft.social, github: e.target.value } })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Career Objective
                </label>
                <textarea
                  rows={3}
                  className={inputCls}
                  value={draft.careerObjective}
                  onChange={(e) => setDraft({ ...draft, careerObjective: e.target.value })}
                />
              </div>
            </div>
          )}

          {activeTab === 'education' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Degree
                </label>
                <input
                  className={inputCls}
                  value={draft.education.degree}
                  onChange={(e) =>
                    setDraft({ ...draft, education: { ...draft.education, degree: e.target.value } })
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Branch / Major
                </label>
                <input
                  className={inputCls}
                  value={draft.education.branch}
                  onChange={(e) =>
                    setDraft({ ...draft, education: { ...draft.education, branch: e.target.value } })
                  }
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  University
                </label>
                <input
                  className={inputCls}
                  value={draft.education.university}
                  onChange={(e) =>
                    setDraft({ ...draft, education: { ...draft.education, university: e.target.value } })
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Status
                </label>
                <input
                  className={inputCls}
                  value={draft.education.status}
                  onChange={(e) =>
                    setDraft({ ...draft, education: { ...draft.education, status: e.target.value } })
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Location
                </label>
                <input
                  className={inputCls}
                  value={draft.education.location}
                  onChange={(e) =>
                    setDraft({ ...draft, education: { ...draft.education, location: e.target.value } })
                  }
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Graduation Year (Editable)
                </label>
                <input
                  className={inputCls}
                  placeholder="Enter your graduation year (e.g., 2026)"
                  value={draft.education.graduationYear}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      education: { ...draft.education, graduationYear: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-6">
              {draft.technicalCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3"
                >
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {cat.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-800 dark:text-slate-200"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => handleRemoveTechSkill(cat.id, skill)}
                          aria-label={`Remove ${skill}`}
                          className="text-slate-400 hover:text-rose-500 cursor-pointer"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      className={inputCls}
                      placeholder={`Add skill to ${cat.title}...`}
                      value={newSkillMap[cat.id] ?? ''}
                      onChange={(e) =>
                        setNewSkillMap((prev) => ({ ...prev, [cat.id]: e.target.value }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddTechSkill(cat.id);
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => handleAddTechSkill(cat.id)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add
                    </button>
                  </div>
                </div>
              ))}

              {/* Soft Skills editor */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Soft Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {draft.softSkills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-800 dark:text-slate-200"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            softSkills: prev.softSkills.filter((s) => s !== skill),
                          }))
                        }
                        aria-label={`Remove ${skill}`}
                        className="text-slate-400 hover:text-rose-500 cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    className={inputCls}
                    placeholder="Add a soft skill..."
                    value={newSoftSkill}
                    onChange={(e) => setNewSoftSkill(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSoftSkill();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddSoftSkill}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-6">
              {draft.projects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer self-start">
                      <Upload className="h-3.5 w-3.5" />
                      Replace Thumbnail
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleProjectThumbnailUpload(project.id, e)}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Status
                      </label>
                      <input
                        className={inputCls}
                        value={project.status}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === project.id ? { ...p, status: e.target.value } : p
                            ),
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Category
                      </label>
                      <input
                        className={inputCls}
                        value={project.category}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === project.id ? { ...p, category: e.target.value } : p
                            ),
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Live Demo URL (leave blank to disable)
                      </label>
                      <input
                        className={inputCls}
                        placeholder="https://..."
                        value={project.liveUrl}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === project.id ? { ...p, liveUrl: e.target.value } : p
                            ),
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        GitHub Repository URL (leave blank to disable)
                      </label>
                      <input
                        className={inputCls}
                        placeholder="https://github.com/..."
                        value={project.githubUrl}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === project.id ? { ...p, githubUrl: e.target.value } : p
                            ),
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      className={inputCls}
                      value={project.shortDescription}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          projects: prev.projects.map((p) =>
                            p.id === project.id ? { ...p, shortDescription: e.target.value } : p
                          ),
                        }))
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'credentials' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Certifications
                </h3>
                <button
                  type="button"
                  onClick={handleAddCertificate}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Certificate
                </button>
              </div>

              <div className="space-y-4">
                {draft.certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="grid flex-1 grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          className={inputCls}
                          placeholder="Title"
                          value={cert.title}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              certificates: prev.certificates.map((c) =>
                                c.id === cert.id ? { ...c, title: e.target.value } : c
                              ),
                            }))
                          }
                        />
                        <input
                          className={inputCls}
                          placeholder="Issuer"
                          value={cert.issuer}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              certificates: prev.certificates.map((c) =>
                                c.id === cert.id ? { ...c, issuer: e.target.value } : c
                              ),
                            }))
                          }
                        />
                        <input
                          className={inputCls}
                          placeholder="Date / Badge label"
                          value={cert.dateLabel}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              certificates: prev.certificates.map((c) =>
                                c.id === cert.id ? { ...c, dateLabel: e.target.value } : c
                              ),
                            }))
                          }
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            certificates: prev.certificates.filter((c) => c.id !== cert.id),
                          }))
                        }
                        aria-label={`Remove ${cert.title}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-500 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Featured Award
                </h3>
                {draft.awards.map((award) => (
                  <div
                    key={award.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3"
                  >
                    <input
                      className={inputCls}
                      value={award.title}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          awards: prev.awards.map((a) =>
                            a.id === award.id ? { ...a, title: e.target.value } : a
                          ),
                        }))
                      }
                    />
                    <input
                      className={inputCls}
                      value={award.period}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          awards: prev.awards.map((a) =>
                            a.id === award.id ? { ...a, period: e.target.value } : a
                          ),
                        }))
                      }
                    />
                    <textarea
                      rows={2}
                      className={`${inputCls} sm:col-span-2`}
                      value={award.description}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          awards: prev.awards.map((a) =>
                            a.id === award.id ? { ...a, description: e.target.value } : a
                          ),
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800 px-5 sm:px-6 py-4 bg-slate-50 dark:bg-[#050811]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => exportProfileJson(draft)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Export JSON
            </button>
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Defaults
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 px-5 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
