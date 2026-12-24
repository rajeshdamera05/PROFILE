import { ProfileData } from '../types/portfolio';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Downloads the user's uploaded resume if present; otherwise generates a clean,
 * recruiter-ready printable HTML resume strictly from their verified profile data.
 */
export function downloadResume(profile: ProfileData): 'uploaded' | 'generated' {
  if (profile.resumeFile?.dataUrl) {
    const a = document.createElement('a');
    a.href = profile.resumeFile.dataUrl;
    a.download = profile.resumeFile.name || `${profile.name.replace(/\s+/g, '_')}_Resume`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return 'uploaded';
  }

  const educationMeta = [
    profile.education.status,
    profile.education.graduationYear ? `Class of ${profile.education.graduationYear}` : '',
  ]
    .filter(Boolean)
    .join(' | ');

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(profile.name)} - Resume</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0f172a; line-height: 1.5; max-width: 820px; margin: 32px auto; padding: 0 24px; }
  h1 { margin: 0 0 4px; font-size: 28px; letter-spacing: -0.02em; }
  .subtitle { color: #1e40af; font-weight: 600; font-size: 14px; margin: 0 0 8px; }
  .contact { font-size: 12.5px; color: #475569; margin-bottom: 20px; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 14px; }
  h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #1e3a8a; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin: 22px 0 10px; }
  h3 { font-size: 14.5px; margin: 10px 0 3px; }
  p { font-size: 13px; margin: 4px 0 8px; color: #334155; }
  ul { margin: 4px 0 10px 18px; padding: 0; font-size: 12.5px; color: #334155; }
  li { margin-bottom: 3px; }
  .meta { font-size: 12px; color: #64748b; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 24px; }
  @media print { body { margin: 16px auto; } }
</style>
</head>
<body>
  <h1>${escapeHtml(profile.name)}</h1>
  <p class="subtitle">${escapeHtml(profile.tagline)}</p>
  <div class="contact">
    ${escapeHtml(profile.location)} &nbsp;|&nbsp; ${escapeHtml(profile.social.email)} &nbsp;|&nbsp; ${escapeHtml(profile.social.phone)}<br/>
    LinkedIn: ${escapeHtml(profile.social.linkedin)}
    ${profile.social.github ? ` &nbsp;|&nbsp; GitHub: ${escapeHtml(profile.social.github)}` : ''}
  </div>

  <h2>Career Objective</h2>
  <p>${escapeHtml(profile.careerObjective)}</p>

  <h2>Education</h2>
  <h3>${escapeHtml(profile.education.degree)} in ${escapeHtml(profile.education.branch)}</h3>
  <p class="meta">${escapeHtml(profile.education.university)}, ${escapeHtml(profile.education.location)}${educationMeta ? ` — ${escapeHtml(educationMeta)}` : ''}</p>

  <h2>Internship Experience</h2>
  <h3>${escapeHtml(profile.internship.title)}</h3>
  <p class="meta">${escapeHtml(profile.internship.organization)} — ${escapeHtml(profile.internship.type)}</p>
  <ul>
    ${profile.internship.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
  </ul>

  <h2>Projects</h2>
  ${profile.projects
    .map(
      (p) => `
    <h3>${escapeHtml(p.title)} <span class="meta">(${escapeHtml(p.status)})</span></h3>
    <p>${escapeHtml(p.shortDescription)}</p>
    <p class="meta"><strong>Technologies:</strong> ${escapeHtml(p.technologies.join(', '))}</p>
    <ul>${p.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>
  `
    )
    .join('')}

  <h2>Technical Skills</h2>
  <div class="grid">
    ${profile.technicalCategories
      .map(
        (cat) => `
      <div>
        <h3>${escapeHtml(cat.title)}</h3>
        <p>${escapeHtml(cat.skills.join(', '))}</p>
      </div>
    `
      )
      .join('')}
  </div>

  <h2>Soft Skills</h2>
  <p>${escapeHtml(profile.softSkills.join(' · '))}</p>

  <h2>Certifications</h2>
  <ul>
    ${profile.certificates.map((c) => `<li><strong>${escapeHtml(c.title)}</strong> — ${escapeHtml(c.issuer)} (${escapeHtml(c.dateLabel)})</li>`).join('')}
  </ul>

  <h2>Awards & Achievements</h2>
  ${profile.awards
    .map(
      (a) => `
    <h3>${escapeHtml(a.title)} (${escapeHtml(a.period)})</h3>
    <p>${escapeHtml(a.description)}</p>
  `
    )
    .join('')}
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${profile.name.replace(/\s+/g, '_')}_Resume.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return 'generated';
}

export function exportProfileJson(profile: ProfileData): void {
  const blob = new Blob([JSON.stringify(profile, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'damera-rajesh-profile-data.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
