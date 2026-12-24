import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { DEFAULT_PROFILE } from '../data/profileData';
import { ProfileData } from '../types/portfolio';
import { OperationType, db, handleFirestoreError } from './firebase';

const PORTFOLIO_COLLECTION = 'portfolio';
const PORTFOLIO_DOC_ID = 'public';
const PORTFOLIO_PATH = `${PORTFOLIO_COLLECTION}/${PORTFOLIO_DOC_ID}`;

function clampStr(value: unknown, maxLen: number, fallback = ''): string {
  const str = typeof value === 'string' ? value : fallback;
  return str.slice(0, maxLen);
}

function safeAssetUrl(value: unknown, fallback = ''): string {
  if (typeof value !== 'string') return fallback;
  if (value.startsWith('data:')) return fallback;
  return value.slice(0, 500);
}

function mergeCloudWithDefaults(data: Partial<ProfileData>): ProfileData {
  return {
    ...DEFAULT_PROFILE,
    ...data,
    profilePhoto:
      !data.profilePhoto || data.profilePhoto.includes('rajesh_profile_portrait_')
        ? DEFAULT_PROFILE.profilePhoto
        : data.profilePhoto,
    social: {
      ...DEFAULT_PROFILE.social,
      ...(data.social ?? {}),
    },
    education: {
      ...DEFAULT_PROFILE.education,
      ...(data.education ?? {}),
    },
    internship: {
      ...DEFAULT_PROFILE.internship,
      ...(data.internship ?? {}),
    },
    technicalCategories: Array.isArray(data.technicalCategories)
      ? data.technicalCategories
      : DEFAULT_PROFILE.technicalCategories,
    softSkills: Array.isArray(data.softSkills)
      ? data.softSkills
      : DEFAULT_PROFILE.softSkills,
    projects: Array.isArray(data.projects)
      ? data.projects
      : DEFAULT_PROFILE.projects,
    certificates: Array.isArray(data.certificates)
      ? data.certificates.map((cert) => {
          const def = DEFAULT_PROFILE.certificates.find((d) => d.id === cert.id);
          if (def?.fileDataUrl && !cert.fileDataUrl) {
            return {
              ...cert,
              fileDataUrl: def.fileDataUrl,
              fileName: def.fileName,
              fileType: def.fileType,
            };
          }
          return cert;
        })
      : DEFAULT_PROFILE.certificates,
    awards: Array.isArray(data.awards)
      ? data.awards.map((award) => {
          const def = DEFAULT_PROFILE.awards.find((a) => a.id === award.id);
          if (def?.fileDataUrl && !award.fileDataUrl) {
            return {
              ...award,
              fileDataUrl: def.fileDataUrl,
              fileName: def.fileName,
              fileType: def.fileType,
            };
          }
          return award;
        })
      : DEFAULT_PROFILE.awards,
    achievementHighlights: Array.isArray(data.achievementHighlights)
      ? data.achievementHighlights
      : DEFAULT_PROFILE.achievementHighlights,
    leadershipPillars: Array.isArray(data.leadershipPillars)
      ? data.leadershipPillars
      : DEFAULT_PROFILE.leadershipPillars,
    eventGallery: Array.isArray(data.eventGallery)
      ? data.eventGallery
      : DEFAULT_PROFILE.eventGallery,
    animatedTitles:
      Array.isArray(data.animatedTitles) && data.animatedTitles.length > 0
        ? data.animatedTitles
        : DEFAULT_PROFILE.animatedTitles,
    aboutParagraphs:
      Array.isArray(data.aboutParagraphs) && data.aboutParagraphs.length > 0
        ? data.aboutParagraphs
        : DEFAULT_PROFILE.aboutParagraphs,
    resumeFile: DEFAULT_PROFILE.resumeFile,
  };
}

/**
 * Loads the publicly readable portfolio document from Firestore.
 * Returns null if the document has not been published yet so callers can display DEFAULT_PROFILE.
 */
export async function loadPublicPortfolio(): Promise<ProfileData | null> {
  const ref = doc(db, PORTFOLIO_COLLECTION, PORTFOLIO_DOC_ID);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      return null;
    }
    return mergeCloudWithDefaults(snap.data() as Partial<ProfileData>);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, PORTFOLIO_PATH);
  }
}

/**
 * Sanitizes profile payload to strictly obey firebase-blueprint.json & firestore.rules.
 * Inline data: URLs are omitted from cloud saves so Firestore stays well under 1MB.
 */
function buildSanitizedCloudPayload(profile: ProfileData) {
  return {
    name: clampStr(profile.name, 120, DEFAULT_PROFILE.name) || DEFAULT_PROFILE.name,
    initials: clampStr(profile.initials, 4, DEFAULT_PROFILE.initials) || DEFAULT_PROFILE.initials,
    tagline: clampStr(profile.tagline, 240),
    location: clampStr(profile.location, 160),
    availability: clampStr(profile.availability, 160),
    profilePhoto: safeAssetUrl(profile.profilePhoto, DEFAULT_PROFILE.profilePhoto),
    animatedTitles: profile.animatedTitles.slice(0, 12).map((t) => clampStr(t, 120)),
    aboutParagraphs: profile.aboutParagraphs.slice(0, 10).map((p) => clampStr(p, 1200)),
    careerObjective: clampStr(profile.careerObjective, 2000),
    social: {
      email: clampStr(profile.social.email, 200),
      phone: clampStr(profile.social.phone, 40),
      linkedin: clampStr(profile.social.linkedin, 300),
      github: clampStr(profile.social.github, 300),
      website: clampStr(profile.social.website, 300),
    },
    education: {
      degree: clampStr(profile.education.degree, 80),
      branch: clampStr(profile.education.branch, 160),
      university: clampStr(profile.education.university, 200),
      location: clampStr(profile.education.location, 160),
      status: clampStr(profile.education.status, 80),
      graduationYear: clampStr(profile.education.graduationYear, 20),
      notes: clampStr(profile.education.notes, 400),
    },
    technicalCategories: profile.technicalCategories.slice(0, 12).map((cat) => ({
      id: clampStr(cat.id, 64),
      title: clampStr(cat.title, 120),
      description: clampStr(cat.description, 320),
      skills: cat.skills.slice(0, 30).map((s) => clampStr(s, 80)),
    })),
    softSkills: profile.softSkills.slice(0, 40).map((s) => clampStr(s, 80)),
    projects: profile.projects.slice(0, 10).map((p) => {
      const def = DEFAULT_PROFILE.projects.find((d) => d.id === p.id);
      return {
        id: clampStr(p.id, 64),
        title: clampStr(p.title, 160),
        status: clampStr(p.status, 120),
        category: clampStr(p.category, 120),
        shortDescription: clampStr(p.shortDescription, 800),
        fullDescription: clampStr(p.fullDescription, 2000),
        thumbnail: safeAssetUrl(p.thumbnail, def?.thumbnail ?? ''),
        features: p.features.slice(0, 20).map((f) => clampStr(f, 160)),
        technologies: p.technologies.slice(0, 20).map((t) => clampStr(t, 80)),
        liveUrl: clampStr(p.liveUrl, 300),
        githubUrl: clampStr(p.githubUrl, 300),
      };
    }),
    internship: {
      title: clampStr(profile.internship.title, 160),
      organization: clampStr(profile.internship.organization, 200),
      type: clampStr(profile.internship.type, 100),
      duration: clampStr(profile.internship.duration, 120),
      highlights: profile.internship.highlights.slice(0, 15).map((h) => clampStr(h, 240)),
    },
    certificates: profile.certificates.slice(0, 30).map((c) => {
      const def = DEFAULT_PROFILE.certificates.find((d) => d.id === c.id);
      return {
        id: clampStr(c.id, 64),
        title: clampStr(c.title, 160),
        issuer: clampStr(c.issuer, 200),
        dateLabel: clampStr(c.dateLabel, 120),
        description: clampStr(c.description, 600),
        fileDataUrl: safeAssetUrl(c.fileDataUrl, def?.fileDataUrl ?? ''),
        fileName: clampStr(c.fileName, 160),
        fileType: c.fileType === 'pdf' ? 'pdf' : 'image',
      };
    }),
    awards: profile.awards.slice(0, 20).map((a) => {
      const def = DEFAULT_PROFILE.awards.find((d) => d.id === a.id);
      return {
        id: clampStr(a.id, 64),
        title: clampStr(a.title, 160),
        period: clampStr(a.period, 120),
        featured: Boolean(a.featured),
        description: clampStr(a.description, 1000),
        highlights: a.highlights.slice(0, 15).map((h) => clampStr(h, 240)),
        fileDataUrl: safeAssetUrl(a.fileDataUrl, def?.fileDataUrl ?? ''),
        fileName: clampStr(a.fileName, 160),
        fileType: a.fileType === 'pdf' ? 'pdf' : 'image',
      };
    }),
    achievementHighlights: profile.achievementHighlights.slice(0, 20).map((item) => ({
      id: clampStr(item.id, 64),
      title: clampStr(item.title, 120),
      description: clampStr(item.description, 400),
    })),
    leadershipSummary: clampStr(profile.leadershipSummary, 2000),
    leadershipPillars: profile.leadershipPillars.slice(0, 15).map((pillar) => ({
      id: clampStr(pillar.id, 64),
      title: clampStr(pillar.title, 160),
      description: clampStr(pillar.description, 400),
    })),
    eventGallery: profile.eventGallery
      .slice(0, 40)
      .map((item) => ({
        id: clampStr(item.id, 64),
        title: clampStr(item.title, 160),
        category: clampStr(item.category, 80),
        caption: clampStr(item.caption, 400),
        imageUrl: safeAssetUrl(item.imageUrl, ''),
        isIllustrative: Boolean(item.isIllustrative),
        objectPosition: item.objectPosition ?? 'center',
      }))
      .filter((item) => Boolean(item.imageUrl)),
  };
}

/**
 * Publishes owner edits to Firestore (/portfolio/public) so all public visitors see updates.
 */
export async function savePublicPortfolio(profile: ProfileData, ownerUid: string): Promise<void> {
  const ref = doc(db, PORTFOLIO_COLLECTION, PORTFOLIO_DOC_ID);
  const payload = buildSanitizedCloudPayload(profile);

  try {
    const existingSnap = await getDoc(ref);
    if (!existingSnap.exists()) {
      await setDoc(ref, {
        ...payload,
        ownerUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        ...payload,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, PORTFOLIO_PATH);
  }
}
