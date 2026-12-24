import { DEFAULT_PROFILE } from '../data/profileData';
import { ProfileData } from '../types/portfolio';

const DB_NAME = 'dr-portfolio-storage';
const STORE_NAME = 'profile';
const PROFILE_KEY = 'active-profile';
const LOCAL_STORAGE_KEY = 'dr-portfolio-profile-v1';
const THEME_KEY = 'dr-portfolio-theme';

function openDatabase(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      resolve(null);
      return;
    }
    try {
      const request = window.indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function mergeWithDefaults(partial: Partial<ProfileData> | null | undefined): ProfileData {
  if (!partial || typeof partial !== 'object') {
    return DEFAULT_PROFILE;
  }
  return {
    ...DEFAULT_PROFILE,
    ...partial,
    profilePhoto:
      !partial.profilePhoto || partial.profilePhoto.includes('rajesh_profile_portrait_')
        ? DEFAULT_PROFILE.profilePhoto
        : partial.profilePhoto,
    social: {
      ...DEFAULT_PROFILE.social,
      ...(partial.social ?? {}),
    },
    education: {
      ...DEFAULT_PROFILE.education,
      ...(partial.education ?? {}),
    },
    internship: {
      ...DEFAULT_PROFILE.internship,
      ...(partial.internship ?? {}),
    },
    technicalCategories: Array.isArray(partial.technicalCategories)
      ? partial.technicalCategories
      : DEFAULT_PROFILE.technicalCategories,
    softSkills: Array.isArray(partial.softSkills)
      ? partial.softSkills
      : DEFAULT_PROFILE.softSkills,
    projects: Array.isArray(partial.projects)
      ? partial.projects
      : DEFAULT_PROFILE.projects,
    certificates: Array.isArray(partial.certificates)
      ? partial.certificates.map((cert) => {
          const fallbackCert = DEFAULT_PROFILE.certificates.find((d) => d.id === cert.id);
          if (fallbackCert?.fileDataUrl && !cert.fileDataUrl) {
            return {
              ...cert,
              issuer: fallbackCert.issuer,
              dateLabel: fallbackCert.dateLabel,
              description: fallbackCert.description,
              fileDataUrl: fallbackCert.fileDataUrl,
              fileName: fallbackCert.fileName,
              fileType: fallbackCert.fileType,
            };
          }
          return cert;
        })
      : DEFAULT_PROFILE.certificates,
    resumeFile: partial.resumeFile ?? DEFAULT_PROFILE.resumeFile,
    awards: Array.isArray(partial.awards)
      ? partial.awards.map((award) => {
          const fallbackAward = DEFAULT_PROFILE.awards.find((a) => a.id === award.id);
          if (fallbackAward?.fileDataUrl && !award.fileDataUrl) {
            return {
              ...award,
              title: fallbackAward.title,
              period: fallbackAward.period,
              description: fallbackAward.description,
              highlights: fallbackAward.highlights,
              fileDataUrl: fallbackAward.fileDataUrl,
              fileName: fallbackAward.fileName,
              fileType: fallbackAward.fileType,
            };
          }
          return award;
        })
      : DEFAULT_PROFILE.awards,
    achievementHighlights: Array.isArray(partial.achievementHighlights)
      ? partial.achievementHighlights
      : DEFAULT_PROFILE.achievementHighlights,
    leadershipPillars: Array.isArray(partial.leadershipPillars)
      ? partial.leadershipPillars
      : DEFAULT_PROFILE.leadershipPillars,
    eventGallery: Array.isArray(partial.eventGallery)
      ? partial.eventGallery.map((item) => {
          const defaultItem = DEFAULT_PROFILE.eventGallery.find((d) => d.id === item.id);
          if (defaultItem && item.isIllustrative) {
            return defaultItem;
          }
          return item;
        })
      : DEFAULT_PROFILE.eventGallery,
    animatedTitles: Array.isArray(partial.animatedTitles) && partial.animatedTitles.length > 0
      ? partial.animatedTitles
      : DEFAULT_PROFILE.animatedTitles,
    aboutParagraphs: Array.isArray(partial.aboutParagraphs) && partial.aboutParagraphs.length > 0
      ? partial.aboutParagraphs
      : DEFAULT_PROFILE.aboutParagraphs,
  };
}

export async function loadSavedProfile(): Promise<ProfileData> {
  const db = await openDatabase();
  if (db) {
    const idbData = await new Promise<ProfileData | null>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(PROFILE_KEY);
        req.onsuccess = () => resolve((req.result as ProfileData | undefined) ?? null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    if (idbData) {
      return mergeWithDefaults(idbData);
    }
  }

  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      return mergeWithDefaults(JSON.parse(raw) as Partial<ProfileData>);
    }
  } catch {
    // Ignore storage read errors
  }

  return DEFAULT_PROFILE;
}

export async function saveProfile(profile: ProfileData): Promise<void> {
  const db = await openDatabase();
  if (db) {
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.put(profile, PROFILE_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
    return;
  }

  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Storage quota exceeded on fallback
  }
}

export async function clearSavedProfile(): Promise<void> {
  const db = await openDatabase();
  if (db) {
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(PROFILE_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }
  try {
    window.localStorage.removeItem(LOCAL_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function loadSavedTheme(): 'dark' | 'light' {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore
  }
  return 'dark';
}

export function saveTheme(theme: 'dark' | 'light'): void {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.readAsDataURL(file);
  });
}

export function sanitizeExternalUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed;
  }
  return '';
}
