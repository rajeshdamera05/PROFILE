import { useCallback, useEffect, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { AboutEducationSection } from './components/AboutEducationSection';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { FloatingUtilityDock } from './components/FloatingUtilityDock';
import { HeroSection } from './components/HeroSection';
import { LeadershipSection } from './components/LeadershipSection';
import { Navbar } from './components/Navbar';
import { EditorTab, PortfolioEditorModal } from './components/PortfolioEditorModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { DEFAULT_PROFILE } from './data/profileData';
import {
  auth,
  isVerifiedOwnerUser,
  signInOwnerWithGoogle,
  signOutOwner,
} from './lib/firebase';
import { loadPublicPortfolio, savePublicPortfolio } from './lib/portfolioCloud';
import { EventPhotoItem, ProfileData } from './types/portfolio';
import { downloadResume } from './utils/resume';
import {
  clearSavedProfile,
  loadSavedProfile,
  loadSavedTheme,
  saveProfile,
  saveTheme,
} from './utils/storage';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'credentials', 'leadership', 'contact'];

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => loadSavedTheme());
  const [activeSection, setActiveSection] = useState<string>('home');
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTab>('profile');
  const [toast, setToast] = useState<string>('');
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const isOwner = isVerifiedOwnerUser(user);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? '' : prev));
    }, 3600);
  }, []);

  // Track Firebase Auth state (owner-only editing gate)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (!isVerifiedOwnerUser(nextUser)) {
        setEditorOpen(false);
      }
    });
    return unsubscribe;
  }, []);

  // Load published public portfolio from Firestore; merge local IndexedDB media only for the owner
  useEffect(() => {
    if (!authReady) return;
    let active = true;

    const loadPortfolio = async () => {
      let cloudData: ProfileData | null = null;
      try {
        cloudData = await loadPublicPortfolio();
      } catch {
        // Gracefully stay on default profile if cloud doc isn't accessible yet
      }

      if (!active) return;

      if (isOwner) {
        const localData = await loadSavedProfile();
        if (!active) return;
        setProfile(cloudData ? { ...cloudData, resumeFile: localData.resumeFile ?? cloudData.resumeFile } : localData);
      } else {
        setProfile(cloudData ?? DEFAULT_PROFILE);
      }
    };

    void loadPortfolio();
    return () => {
      active = false;
    };
  }, [authReady, isOwner]);

  // Sync Tailwind v4 class-based dark mode with <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  // Active nav link highlight on scroll
  useEffect(() => {
    const onScroll = () => {
      const marker = window.scrollY + 180;
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSection(current === 'credentials' ? 'projects' : current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openEditorOn = (tab: EditorTab) => {
    if (!isOwner) return;
    setEditorTab(tab);
    setEditorOpen(true);
  };

  const handleOwnerSignIn = async () => {
    try {
      const signedInUser = await signInOwnerWithGoogle();
      if (isVerifiedOwnerUser(signedInUser)) {
        showToast('Signed in as portfolio owner. Edit options are now unlocked.');
      } else {
        showToast('Edit access is restricted to the portfolio owner Google account.');
      }
    } catch {
      showToast('Sign-in was cancelled or could not be completed.');
    }
  };

  const handleOwnerSignOut = async () => {
    try {
      await signOutOwner();
      setEditorOpen(false);
      showToast('Signed out. Viewing public portfolio mode.');
    } catch {
      showToast('Could not sign out right now. Please try again.');
    }
  };

  const persistOwnerChange = async (next: ProfileData, successMsg: string) => {
    if (!isOwner || !user) return;
    setProfile(next);
    await saveProfile(next);
    try {
      await savePublicPortfolio(next, user.uid);
      showToast(successMsg);
    } catch {
      showToast('Saved locally on this device. Cloud sync encountered an error.');
    }
  };

  const handleSaveProfile = (updated: ProfileData) => {
    void persistOwnerChange(updated, 'Portfolio updates saved and published.');
  };

  const handleResetProfile = async () => {
    if (!isOwner || !user) return;
    await clearSavedProfile();
    setProfile(DEFAULT_PROFILE);
    try {
      await savePublicPortfolio(DEFAULT_PROFILE, user.uid);
      showToast('Portfolio reset to default profile data.');
    } catch {
      showToast('Portfolio reset locally.');
    }
  };

  const handleDownloadResume = () => {
    const mode = downloadResume(profile);
    if (mode === 'uploaded') {
      showToast('Downloading resume PDF.');
    } else {
      showToast('Generated resume from profile details.');
    }
  };

  const handleUpdateCertificateFile = (
    certId: string,
    payload: { fileDataUrl: string; fileName: string; fileType: 'image' | 'pdf' }
  ) => {
    if (!isOwner) return;
    const next: ProfileData = {
      ...profile,
      certificates: profile.certificates.map((cert) =>
        cert.id === certId ? { ...cert, ...payload } : cert
      ),
    };
    setProfile(next);
    void saveProfile(next);
    showToast('Certificate uploaded locally in owner mode.');
  };

  const handleUpdateAwardFile = (
    awardId: string,
    payload: { fileDataUrl: string; fileName: string; fileType: 'image' | 'pdf' }
  ) => {
    if (!isOwner) return;
    const next: ProfileData = {
      ...profile,
      awards: profile.awards.map((award) =>
        award.id === awardId ? { ...award, ...payload } : award
      ),
    };
    setProfile(next);
    void saveProfile(next);
    showToast('Award certificate uploaded locally in owner mode.');
  };

  const handleAddEventPhoto = (photo: EventPhotoItem) => {
    if (!isOwner) return;
    const next: ProfileData = {
      ...profile,
      eventGallery: [photo, ...profile.eventGallery],
    };
    setProfile(next);
    void saveProfile(next);
    showToast('Event photograph added to gallery.');
  };

  const handleRemoveEventPhoto = (id: string) => {
    if (!isOwner || !user) return;
    const next: ProfileData = {
      ...profile,
      eventGallery: profile.eventGallery.filter((item) => item.id !== id),
    };
    void persistOwnerChange(next, 'Photo removed from gallery.');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#050811] dark:text-slate-100 transition-colors duration-200">
      <Navbar
        name={profile.name}
        initials={profile.initials}
        activeSection={activeSection}
        theme={theme}
        isOwner={isOwner}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onDownloadResume={handleDownloadResume}
        onOpenEditor={() => openEditorOn('profile')}
      />

      <main>
        <HeroSection
          profile={profile}
          isOwner={isOwner}
          onDownloadResume={handleDownloadResume}
          onEditPhoto={() => openEditorOn('profile')}
        />

        <AboutEducationSection
          profile={profile}
          isOwner={isOwner}
          onEditEducation={() => openEditorOn('education')}
        />

        <SkillsSection
          profile={profile}
          isOwner={isOwner}
          onEditSkills={() => openEditorOn('skills')}
        />

        <ProjectsSection
          projects={profile.projects}
          isOwner={isOwner}
          onEditProjects={() => openEditorOn('projects')}
        />

        <CredentialsSection
          profile={profile}
          isOwner={isOwner}
          onUpdateCertificateFile={handleUpdateCertificateFile}
          onUpdateAwardFile={handleUpdateAwardFile}
          onAddCertificate={() => openEditorOn('credentials')}
        />

        <LeadershipSection
          profile={profile}
          isOwner={isOwner}
          onAddEventPhoto={handleAddEventPhoto}
          onRemoveEventPhoto={handleRemoveEventPhoto}
        />

        <ContactSection
          profile={profile}
          isOwner={isOwner}
          isSignedIn={Boolean(user)}
          onOpenEditor={() => openEditorOn('profile')}
          onOwnerSignIn={handleOwnerSignIn}
          onOwnerSignOut={handleOwnerSignOut}
        />
      </main>

      <FloatingUtilityDock
        theme={theme}
        isOwner={isOwner}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenEditor={() => openEditorOn('profile')}
        onSignOut={handleOwnerSignOut}
      />

      {isOwner && (
        <PortfolioEditorModal
          isOpen={editorOpen}
          initialTab={editorTab}
          profile={profile}
          onClose={() => setEditorOpen(false)}
          onSave={handleSaveProfile}
          onReset={handleResetProfile}
        />
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 right-4 z-50 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 px-4 py-2.5 text-xs font-semibold shadow-xl animate-settle max-w-xs"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
