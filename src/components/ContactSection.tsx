import { useState } from 'react';
import {
  Check,
  Copy,
  Linkedin,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Phone,
  Send,
  Settings2,
} from 'lucide-react';
import { ProfileData } from '../types/portfolio';
import { BrandLogo } from './BrandLogo';

interface ContactSectionProps {
  profile: ProfileData;
  isOwner: boolean;
  isSignedIn: boolean;
  onOpenEditor: () => void;
  onOwnerSignIn: () => void;
  onOwnerSignOut: () => void;
}

export function ContactSection({
  profile,
  isOwner,
  isSignedIn,
  onOpenEditor,
  onOwnerSignIn,
  onOwnerSignOut,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [sentNotice, setSentNotice] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.social.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }
    if (!email.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    const mailtoUrl = `mailto:${profile.social.email}?subject=${mailSubject}&body=${mailBody}`;

    const a = document.createElement('a');
    a.href = mailtoUrl;
    a.click();

    setSentNotice(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <>
      <section
        id="contact"
        className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/60"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-blue-400">
              06. Contact
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              Let’s connect for roles, internships &amp; collaborations
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              Open to full-time roles and internships across AI &amp; ML, Python development, AI tools, HR, talent acquisition, and business operations.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Direct Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl glass-panel p-6 sm:p-7 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Email</p>
                      <a
                        href={`mailto:${profile.social.email}`}
                        className="mt-0.5 block text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 break-all"
                      >
                        {profile.social.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    {copiedEmail ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>

                <div className="flex items-start gap-3.5 border-t border-slate-200/80 dark:border-slate-800/80 pt-5">
                  <Phone className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Phone</p>
                    <a
                      href={`tel:${profile.social.phone.replace(/\s+/g, '')}`}
                      className="mt-0.5 block font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {profile.social.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-slate-200/80 dark:border-slate-800/80 pt-5">
                  <Linkedin className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">LinkedIn</p>
                    <a
                      href={profile.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 break-all"
                    >
                      {profile.social.linkedin.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-slate-200/80 dark:border-slate-800/80 pt-5">
                  <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Location</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Call & Email Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`mailto:${profile.social.email}`}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 px-4 py-2.5 text-sm font-semibold text-white transition-all whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" />
                  Email Me
                </a>
                <a
                  href={`tel:${profile.social.phone.replace(/\s+/g, '')}`}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100 transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" />
                  Call Me
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl glass-panel p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter or Hiring Manager"
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#050914] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#050914] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Subject / Opportunity (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="AI/ML Internship, Python Role, HR Coordinator..."
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#050914] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about the role, team, or project..."
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#050914] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-y"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">
                    {formError}
                  </p>
                )}

                {sentNotice && (
                  <p
                    role="status"
                    className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-4 py-3 text-sm text-blue-800 dark:text-blue-200"
                  >
                    Your message draft has been opened in your email client addressed to{' '}
                    <span className="font-semibold">{profile.social.email}</span>.
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Opens your email app with this message pre-filled.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 px-6 py-2.5 text-sm font-semibold text-white transition-all cursor-pointer whitespace-nowrap"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet minimal footer */}
      <footer className="border-t border-slate-200/80 dark:border-slate-800/70 bg-white/50 dark:bg-[#04070f]/80 py-10">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <BrandLogo initials={profile.initials} size="sm" />
            <div>
              <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {profile.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                © {new Date().getFullYear()} {profile.name} · {profile.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-slate-600 dark:text-slate-400">
            <a href="#home" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Home
            </a>
            <a href="#projects" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Projects
            </a>
            <a href="#credentials" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Certifications
            </a>
            {isOwner ? (
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenEditor}
                  className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline transition-colors cursor-pointer"
                >
                  <Settings2 className="h-3.5 w-3.5" />
                  Edit Portfolio
                </button>
                <button
                  type="button"
                  onClick={onOwnerSignOut}
                  className="inline-flex items-center gap-1.5 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </div>
            ) : isSignedIn ? (
              <button
                type="button"
                onClick={onOwnerSignOut}
                className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            ) : (
              <button
                type="button"
                onClick={onOwnerSignIn}
                className="inline-flex items-center gap-1.5 text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                title="Sign in with the owner Google account to edit this portfolio"
              >
                <Lock className="h-3.5 w-3.5" />
                Owner Sign In
              </button>
            )}
          </div>
        </div>
      </footer>
    </>
  );
}
