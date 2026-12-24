import { useEffect, useRef, useState } from 'react';
import {
  Award,
  Briefcase,
  Check,
  Eye,
  FileBadge,
  FileText,
  Plus,
  Upload,
  X,
} from 'lucide-react';
import { AwardItem, CertificateItem, ProfileData } from '../types/portfolio';
import { readFileAsDataUrl } from '../utils/storage';

interface CredentialsSectionProps {
  profile: ProfileData;
  isOwner: boolean;
  onUpdateCertificateFile: (
    certId: string,
    payload: { fileDataUrl: string; fileName: string; fileType: 'image' | 'pdf' }
  ) => void;
  onUpdateAwardFile: (
    awardId: string,
    payload: { fileDataUrl: string; fileName: string; fileType: 'image' | 'pdf' }
  ) => void;
  onAddCertificate: () => void;
}

interface PreviewTarget {
  title: string;
  subtitle: string;
  fileDataUrl: string;
  fileName?: string;
  fileType: 'image' | 'pdf';
}

export function CredentialsSection({
  profile,
  isOwner,
  onUpdateCertificateFile,
  onUpdateAwardFile,
  onAddCertificate,
}: CredentialsSectionProps) {
  const [preview, setPreview] = useState<PreviewTarget | null>(null);
  const [uploadError, setUploadError] = useState<string>('');
  const activeCertIdRef = useRef<string | null>(null);
  const activeAwardIdRef = useRef<string | null>(null);
  const certInputRef = useRef<HTMLInputElement>(null);
  const awardInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!preview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreview(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [preview]);

  const handleCertFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const certId = activeCertIdRef.current;
    e.target.value = '';
    if (!file || !certId) return;

    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
      setUploadError('Please upload an image (PNG, JPG, WebP) or PDF file.');
      return;
    }

    try {
      setUploadError('');
      const dataUrl = await readFileAsDataUrl(file);
      onUpdateCertificateFile(certId, {
        fileDataUrl: dataUrl,
        fileName: file.name,
        fileType: file.type === 'application/pdf' ? 'pdf' : 'image',
      });
    } catch {
      setUploadError('Could not read that certificate file. Please try again.');
    }
  };

  const handleAwardFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const awardId = activeAwardIdRef.current;
    e.target.value = '';
    if (!file || !awardId) return;

    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
      setUploadError('Please upload an image (PNG, JPG, WebP) or PDF file.');
      return;
    }

    try {
      setUploadError('');
      const dataUrl = await readFileAsDataUrl(file);
      onUpdateAwardFile(awardId, {
        fileDataUrl: dataUrl,
        fileName: file.name,
        fileType: file.type === 'application/pdf' ? 'pdf' : 'image',
      });
    } catch {
      setUploadError('Could not read that award certificate file. Please try again.');
    }
  };

  const triggerCertUpload = (cert: CertificateItem) => {
    activeCertIdRef.current = cert.id;
    certInputRef.current?.click();
  };

  const triggerAwardUpload = (award: AwardItem) => {
    activeAwardIdRef.current = award.id;
    awardInputRef.current?.click();
  };

  const featuredAward = profile.awards.find((a) => a.featured) ?? profile.awards[0];

  return (
    <section
      id="credentials"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/60"
    >
      <input
        ref={certInputRef}
        type="file"
        accept="image/*,application/pdf"
        onChange={handleCertFileSelected}
        className="hidden"
        aria-label="Upload certificate file"
      />
      <input
        ref={awardInputRef}
        type="file"
        accept="image/*,application/pdf"
        onChange={handleAwardFileSelected}
        className="hidden"
        aria-label="Upload award certificate file"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 space-y-20">
        {uploadError && (
          <div
            role="alert"
            className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-200 flex items-center justify-between gap-4"
          >
            <span>{uploadError}</span>
            <button
              type="button"
              onClick={() => setUploadError('')}
              className="text-xs font-semibold underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Internship Experience */}
        <div>
          <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-blue-400">
            04. Experience &amp; Credentials
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            Internship experience
          </h2>

          <div className="mt-8 rounded-2xl glass-panel p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/15 to-violet-600/15 border border-blue-500/20 text-blue-600 dark:text-blue-400">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
                      {profile.internship.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {profile.internship.organization} · {profile.internship.type}
                    </p>
                    <p className="mt-0.5 font-mono text-xs tabular-nums text-blue-600 dark:text-blue-400">
                      {profile.internship.duration}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-t border-slate-200/80 dark:border-slate-800/80 pt-6">
                  {profile.internship.highlights.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                      <Check className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {(() => {
                const snCert = profile.certificates.find(
                  (c) => c.id === 'servicenow-internship' && c.fileDataUrl
                );
                if (!snCert || !snCert.fileDataUrl) return null;
                return (
                  <div className="lg:col-span-5">
                    <button
                      type="button"
                      onClick={() =>
                        setPreview({
                          title: snCert.title,
                          subtitle: `${snCert.issuer} · ${snCert.dateLabel}`,
                          fileDataUrl: snCert.fileDataUrl!,
                          fileName: snCert.fileName,
                          fileType: snCert.fileType ?? 'image',
                        })
                      }
                      className="group relative block w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-950 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-blue-500"
                    >
                      <img
                        src={snCert.fileDataUrl}
                        alt="ServiceNow Virtual Internship Certificate of Completion for Rajesh Damera"
                        className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 py-3 text-xs font-semibold text-white">
                        <span>View Full Certificate</span>
                        <Eye className="h-4 w-4" />
                      </div>
                    </button>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>

        {/* Certificate Gallery */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                Certifications Gallery
              </h3>
              <p className="mt-2 text-[15px] text-slate-600 dark:text-slate-300">
                {isOwner
                  ? 'Upload certificate images or PDFs directly to update your gallery.'
                  : 'Click any certificate to view it in full resolution.'}
              </p>
            </div>
            {isOwner && (
              <button
                type="button"
                onClick={onAddCertificate}
                className="self-start sm:self-auto inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Certificate
              </button>
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {profile.certificates.map((cert) => {
              const hasFile = Boolean(cert.fileDataUrl);

              return (
                <article
                  key={cert.id}
                  className="flex flex-col overflow-hidden rounded-2xl glass-panel"
                >
                  {/* Visual preview banner or tasteful empty upload slot */}
                  <div className="relative h-56 w-full overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100 dark:bg-slate-900/80 flex items-center justify-center p-2.5">
                    {hasFile && cert.fileType === 'image' ? (
                      <button
                        type="button"
                        onClick={() =>
                          setPreview({
                            title: cert.title,
                            subtitle: `${cert.issuer} · ${cert.dateLabel}`,
                            fileDataUrl: cert.fileDataUrl!,
                            fileName: cert.fileName,
                            fileType: 'image',
                          })
                        }
                        className="group h-full w-full flex items-center justify-center cursor-pointer"
                        aria-label={`Preview ${cert.title}`}
                      >
                        <img
                          src={cert.fileDataUrl}
                          alt={`${cert.title} certificate`}
                          className="h-full w-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </button>
                    ) : hasFile && cert.fileType === 'pdf' ? (
                      <div className="flex flex-col items-center gap-2 px-6 text-center">
                        <FileText className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate max-w-[260px]">
                          {cert.fileName || 'Certificate.pdf'}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">PDF document attached</p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2 px-6 text-center">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/12 to-violet-600/12 border border-blue-500/20 text-blue-600 dark:text-blue-400">
                          <FileBadge className="h-5 w-5" />
                        </div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Upload your {cert.issuer} certificate image or PDF
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {cert.issuer} · {cert.dateLabel}
                    </p>
                    <h4 className="mt-1.5 font-display text-lg font-bold text-slate-950 dark:text-white">
                      {cert.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {cert.description}
                    </p>

                    <div className="mt-auto pt-5 flex flex-wrap items-center gap-2.5">
                      {isOwner && (
                        <button
                          type="button"
                          onClick={() => triggerCertUpload(cert)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Upload className="h-3.5 w-3.5" />
                          {hasFile ? 'Replace File' : 'Upload Certificate'}
                        </button>
                      )}

                      {hasFile && cert.fileDataUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setPreview({
                              title: cert.title,
                              subtitle: `${cert.issuer} · ${cert.dateLabel}`,
                              fileDataUrl: cert.fileDataUrl!,
                              fileName: cert.fileName,
                              fileType: cert.fileType ?? 'image',
                            })
                          }
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-blue-600/10 hover:bg-blue-600/20 text-blue-700 dark:text-blue-300 px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Preview
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Achievements and Awards */}
        <div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            Achievements &amp; Awards
          </h3>

          {featuredAward && (
            <div className="mt-6 rounded-2xl p-[1px] bg-gradient-to-br from-blue-500/60 via-indigo-500/40 to-violet-500/60">
              <div className="rounded-[15px] bg-white/95 dark:bg-[#080d1c]/95 p-6 sm:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8">
                    <div className="flex items-center gap-3 text-blue-600 dark:text-blue-400">
                      <Award className="h-5 w-5 shrink-0" />
                      <span className="text-xs font-semibold tracking-wide">
                        Featured Recognition · {featuredAward.period}
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                      {featuredAward.title}
                    </h4>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-[62ch]">
                      {featuredAward.description}
                    </p>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {featuredAward.highlights.map((h) => (
                        <div key={h} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                          <Check className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {isOwner && (
                        <button
                          type="button"
                          onClick={() => triggerAwardUpload(featuredAward)}
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 px-4 py-2 text-xs font-semibold text-white transition-all cursor-pointer whitespace-nowrap"
                        >
                          <Upload className="h-3.5 w-3.5" />
                          {featuredAward.fileDataUrl ? 'Replace Award Certificate' : 'Upload Award Certificate'}
                        </button>
                      )}

                      {featuredAward.fileDataUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setPreview({
                              title: featuredAward.title,
                              subtitle: featuredAward.period,
                              fileDataUrl: featuredAward.fileDataUrl!,
                              fileName: featuredAward.fileName,
                              fileType: featuredAward.fileType ?? 'image',
                            })
                          }
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Preview Certificate
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Award certificate & trophy photo frame */}
                  <div className="lg:col-span-4">
                    {featuredAward.fileDataUrl && featuredAward.fileType === 'image' ? (
                      <button
                        type="button"
                        onClick={() =>
                          setPreview({
                            title: featuredAward.title,
                            subtitle: featuredAward.period,
                            fileDataUrl: featuredAward.fileDataUrl!,
                            fileName: featuredAward.fileName,
                            fileType: 'image',
                          })
                        }
                        className="group relative block w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-950 aspect-[4/3] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-blue-500"
                        aria-label={`Preview ${featuredAward.title}`}
                      >
                        <img
                          src={featuredAward.fileDataUrl}
                          alt={`${featuredAward.title} trophy and certificate`}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/35 to-transparent px-3.5 py-2.5 text-xs font-semibold text-white">
                          <span>View Full Photo</span>
                          <Eye className="h-4 w-4" />
                        </div>
                      </button>
                    ) : (
                      <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#050811] aspect-[4/3] flex flex-col items-center justify-center p-4 text-center">
                        {featuredAward.fileDataUrl && featuredAward.fileType === 'pdf' ? (
                          <div className="flex flex-col items-center gap-2">
                            <FileText className="h-10 w-10 text-violet-600 dark:text-violet-400" />
                            <span className="text-sm font-semibold text-slate-900 dark:text-white truncate max-w-[200px]">
                              {featuredAward.fileName || 'Award.pdf'}
                            </span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-2.5">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-600/15 to-violet-600/15 border border-blue-500/25 text-blue-600 dark:text-blue-400">
                              <Award className="h-6 w-6" />
                            </div>
                            <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                              Best NSS Volunteer
                            </p>
                            <p className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                              {featuredAward.period}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 6 Highlight Areas Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {profile.achievementHighlights.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-[#090e1c]/60 p-5"
              >
                <p className="font-mono text-[11px] tabular-nums text-slate-400 dark:text-slate-500">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h4 className="mt-2 font-display text-base font-bold text-slate-950 dark:text-white">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Certificate / Award Preview Modal */}
      {preview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${preview.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setPreview(null)}
        >
          <div
            className="relative flex w-full max-w-4xl max-h-[90vh] flex-col overflow-hidden rounded-2xl bg-white dark:bg-[#090f1f] border border-slate-200 dark:border-slate-800 shadow-2xl animate-settle"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-5 py-4">
              <div className="min-w-0">
                <h4 className="font-display text-lg font-bold text-slate-950 dark:text-white truncate">
                  {preview.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {preview.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-slate-100 dark:bg-[#050811] p-4 flex items-center justify-center min-h-[320px]">
              {preview.fileType === 'pdf' ? (
                <object
                  data={preview.fileDataUrl}
                  type="application/pdf"
                  className="h-[68vh] w-full rounded-lg"
                >
                  <div className="p-8 text-center">
                    <p className="text-sm text-slate-700 dark:text-slate-300">
                      Inline PDF preview is unavailable in this browser.
                    </p>
                    <a
                      href={preview.fileDataUrl}
                      download={preview.fileName || 'certificate.pdf'}
                      className="mt-4 inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white"
                    >
                      Download PDF
                    </a>
                  </div>
                </object>
              ) : (
                <img
                  src={preview.fileDataUrl}
                  alt={preview.title}
                  className="max-h-[72vh] w-auto rounded-lg object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
