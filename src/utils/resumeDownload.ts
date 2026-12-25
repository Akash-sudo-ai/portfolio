import {
  ABOUT,
  CORE_STRENGTHS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

/**
 * Generates a clean, printable HTML resume document from the portfolio data
 * and triggers a browser file download. Works fully offline and on GitHub Pages.
 */
export function downloadResume(): void {
  const skillsHtml = SKILL_GROUPS.map(
    (group) => `
      <div class="skill-group">
        <h4>${group.title}</h4>
        <p>${group.items.join(', ')}</p>
      </div>`
  ).join('');

  const projectsHtml = PROJECTS.map(
    (project) => `
      <div class="project">
        <div class="project-head">
          <h3>${project.title}</h3>
          <span class="meta">${project.statusLabel} · ${project.engineOrPlatform}</span>
        </div>
        <p class="genre">${project.genre}</p>
        <p>${project.description}</p>
        ${
          project.summaryBullets?.length
            ? `<ul>${project.summaryBullets.map((b) => `<li>${b}</li>`).join('')}</ul>`
            : ''
        }
        ${project.url ? `<p class="link">Link: <a href="${project.url}">${project.url}</a></p>` : ''}
      </div>`
  ).join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${PROFILE.name} — Resume</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #161218;
      max-width: 780px;
      margin: 40px auto;
      padding: 0 24px 48px;
      line-height: 1.5;
      font-size: 14px;
    }
    header {
      border-bottom: 2px solid #9e1b29;
      padding-bottom: 16px;
      margin-bottom: 24px;
    }
    h1 { margin: 0 0 4px; font-size: 28px; letter-spacing: 0.02em; }
    .role { margin: 0 0 8px; color: #9e1b29; font-weight: 600; }
    .contact { font-size: 13px; color: #4a4044; }
    .contact a { color: #161218; text-decoration: none; border-bottom: 1px solid #ccc; }
    h2 {
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #9e1b29;
      border-bottom: 1px solid #e4dcde;
      padding-bottom: 4px;
      margin: 24px 0 12px;
    }
    h3 { margin: 0; font-size: 16px; }
    h4 { margin: 0 0 2px; font-size: 13px; font-weight: 700; }
    .project { margin-bottom: 16px; }
    .project-head { display: flex; justify-content: space-between; gap: 12px; align-items: baseline; flex-wrap: wrap; }
    .meta { font-size: 12px; color: #5c5054; }
    .genre { margin: 2px 0 6px; font-size: 13px; font-weight: 600; color: #362d31; }
    .link { margin: 4px 0 0; font-size: 12px; color: #5c5054; }
    ul { margin: 6px 0 0; padding-left: 18px; }
    li { margin-bottom: 2px; }
    .skills-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px 24px; }
    .skill-group p { margin: 0; color: #362d31; }
    .strengths { display: flex; flex-wrap: wrap; gap: 8px 20px; padding: 0; list-style: none; }
    .strengths li::before { content: "▪ "; color: #9e1b29; }
    @media print {
      body { margin: 20px auto; }
    }
  </style>
</head>
<body>
  <header>
    <h1>${PROFILE.name}</h1>
    <p class="role">${ABOUT.professionalTitle}</p>
    <div class="contact">
      ${PROFILE.email} · ${PROFILE.phone} · ${PROFILE.location}<br />
      <a href="${PROFILE.socials.linkedin}">LinkedIn</a> ·
      <a href="${PROFILE.socials.github}">GitHub</a> ·
      <a href="${PROFILE.socials.itch}">itch.io</a>
    </div>
  </header>

  <section>
    <h2>Summary</h2>
    <p>${ABOUT.summary}</p>
  </section>

  <section>
    <h2>Selected Projects</h2>
    ${projectsHtml}
  </section>

  <section>
    <h2>Technical Skills</h2>
    <div class="skills-grid">${skillsHtml}</div>
  </section>

  <section>
    <h2>Education</h2>
    <p><strong>${EDUCATION.degree}</strong><br />
    ${EDUCATION.institution}<br />
    Expected graduation: ${EDUCATION.expectedGraduation}</p>
  </section>

  <section>
    <h2>Core Strengths</h2>
    <ul class="strengths">
      ${CORE_STRENGTHS.map((s) => `<li>${s.title}</li>`).join('')}
    </ul>
  </section>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Akash_Anil_Resume.html';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
