import { useEffect, useRef, useState } from 'react';
import {
  Camera,
  ImagePlus,
  Trash2,
  X,
} from 'lucide-react';
import { EventPhotoItem, ProfileData } from '../types/portfolio';
import { readFileAsDataUrl } from '../utils/storage';
import { SafeImage } from './SafeImage';

interface LeadershipSectionProps {
  profile: ProfileData;
  isOwner: boolean;
  onAddEventPhoto: (photo: EventPhotoItem) => void;
  onRemoveEventPhoto: (id: string) => void;
}

export function LeadershipSection({
  profile,
  isOwner,
  onAddEventPhoto,
  onRemoveEventPhoto,
}: LeadershipSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<EventPhotoItem | null>(null);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    'All',
    ...Array.from(new Set(profile.eventGallery.map((item) => item.category))),
  ];

  const filteredGallery =
    activeFilter === 'All'
      ? profile.eventGallery
      : profile.eventGallery.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }

    try {
      setUploadError('');
      const dataUrl = await readFileAsDataUrl(file);
      const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim();
      onAddEventPhoto({
        id: `evt-${Date.now()}`,
        title: cleanTitle || 'Campus Event Photo',
        category: activeFilter === 'All' ? 'Event Management' : activeFilter,
        caption: 'Uploaded event photograph.',
        imageUrl: dataUrl,
        isIllustrative: false,
      });
    } catch {
      setUploadError('Unable to read that image. Please try another file.');
    }
  };

  return (
    <section
      id="leadership"
      className="relative py-20 sm:py-28 border-t border-slate-200/70 dark:border-slate-800/60 overflow-hidden"
    >
      {/* Subtle electric-indigo ambient backdrop giving Leadership strong visual weight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[340px] w-[720px] rounded-full bg-gradient-to-r from-blue-600/12 via-indigo-600/12 to-violet-600/12 blur-[100px]"
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
        className="hidden"
        aria-label="Upload event photograph"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* High-impact editorial header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-violet-600 dark:text-violet-400">
            05. Leadership &amp; Event Organizing
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.08]">
            Bringing teams, crowds &amp; campus initiatives together
          </h2>
          <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-[66ch]">
            {profile.leadershipSummary}
          </p>
        </div>

        {/* 6 Leadership Pillars */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profile.leadershipPillars.map((pillar, idx) => (
            <div
              key={pillar.id}
              className="rounded-2xl glass-panel p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="font-mono text-xs tabular-nums text-blue-600 dark:text-blue-400">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-slate-950 dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Event Photography Gallery */}
        <div className="mt-16 pt-12 border-t border-slate-200/80 dark:border-slate-800/70">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                Event Photography Gallery
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {isOwner
                  ? 'Highlights from college event organizing, NSS community outreach, and on-stage speaking. Click any photo to view full size or upload more anytime.'
                  : 'Highlights from college event organizing, NSS community outreach, and on-stage speaking. Click any photo to view full size.'}
              </p>
            </div>

            {isOwner && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="self-start md:self-auto inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 px-4 py-2 text-xs font-semibold text-white transition-all cursor-pointer whitespace-nowrap"
              >
                <ImagePlus className="h-4 w-4" />
                Upload Event Photo
              </button>
            )}
          </div>

          {uploadError && (
            <p role="alert" className="mt-4 text-sm text-rose-600 dark:text-rose-400">
              {uploadError}
            </p>
          )}

          {/* Category filter segmented bar */}
          <div
            role="tablist"
            aria-label="Filter event gallery"
            className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-1"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat}
                onClick={() => setActiveFilter(cat)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Bento-inspired Gallery Grid */}
          {filteredGallery.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center">
              <Camera className="mx-auto h-7 w-7 text-slate-400" />
              <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-200">
                No photographs in this category yet.
              </p>
              {isOwner && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  <ImagePlus className="h-4 w-4" />
                  Add a Photo
                </button>
              )}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6">
              {filteredGallery.map((item, idx) => {
                const isWide = idx === 0 && filteredGallery.length >= 3;
                const posClass =
                  item.objectPosition === 'top'
                    ? 'object-top'
                    : item.objectPosition === 'bottom'
                    ? 'object-bottom'
                    : 'object-center';
                const aspectSpanClass = isWide
                  ? 'md:col-span-12 aspect-[16/9] md:max-h-[560px]'
                  : item.objectPosition === 'top'
                  ? 'md:col-span-5 aspect-[4/5] md:aspect-auto md:min-h-[380px]'
                  : filteredGallery.length === 3 && idx === 1
                  ? 'md:col-span-7 aspect-[4/3] md:min-h-[380px]'
                  : 'md:col-span-6 aspect-[4/3]';
                return (
                  <figure
                    key={item.id}
                    className={`group relative overflow-hidden rounded-2xl glass-panel ${aspectSpanClass}`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="block h-full w-full cursor-pointer text-left"
                    >
                      <SafeImage
                        src={item.imageUrl}
                        alt={item.title}
                        className={`h-full w-full object-cover ${posClass} transition-transform duration-500 group-hover:scale-[1.03]`}
                        fallbackTitle={item.title}
                        fallbackIcon={<Camera className="h-6 w-6" />}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                      />
                      <figcaption className="absolute bottom-4 left-5 right-14 text-white">
                        <p className="text-[11px] font-medium text-white/80">
                          {item.category}
                          {item.isIllustrative ? ' · Illustrative visual' : ''}
                        </p>
                        <p className="mt-0.5 font-display text-lg font-bold leading-snug">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-white/80 line-clamp-2 max-w-xl">
                          {item.caption}
                        </p>
                      </figcaption>
                    </button>

                    {isOwner && (
                      <button
                        type="button"
                        onClick={() => onRemoveEventPhoto(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-black/60 hover:bg-rose-600 text-white backdrop-blur-md transition-colors opacity-90 md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </figure>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Viewer */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-5xl animate-settle"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close photo lightbox"
              className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="overflow-hidden rounded-2xl bg-black">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
            <div className="mt-4 text-white">
              <p className="text-xs text-slate-300">
                {lightboxItem.category}
                {lightboxItem.isIllustrative ? ' · Illustrative visual (replace via Upload)' : ''}
              </p>
              <p className="mt-1 font-display text-xl font-bold">{lightboxItem.title}</p>
              <p className="mt-1 text-sm text-slate-300">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
