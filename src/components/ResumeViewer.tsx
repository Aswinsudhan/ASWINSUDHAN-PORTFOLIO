import { useState } from 'react';
import { motion } from 'framer-motion';
import { achievements, certifications, education, leadershipRoles, profile, projects, skillCategories } from '../data/portfolio';
import { EASE, Magnetic, SectionHeading } from './fx';

/** Builds a clean standalone Web Resume HTML document for direct download without inventing a fake original PDF. */
export function downloadWebResumeHtml() {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${profile.fullName} — Web Resume Version</title>
  <style>
    body { font-family: Arial, Helvetica, sans-serif; color: #111827; max-width: 820px; margin: 32px auto; padding: 0 20px; line-height: 1.5; }
    h1 { margin: 0; font-size: 24px; letter-spacing: 0.5px; }
    .meta { color: #4b5563; font-size: 13px; margin-top: 4px; border-bottom: 2px solid #e5132b; padding-bottom: 12px; }
    h2 { font-size: 12px; text-transform: uppercase; letter-spacing: 1.8px; color: #b91c1c; margin: 20px 0 6px; border-bottom: 1px solid #e5e7eb; padding-bottom: 3px; }
    p, li { font-size: 13px; margin: 4px 0; }
    ul { padding-left: 18px; margin: 4px 0; }
    .badge { display: inline-block; font-size: 10px; background: #f3f4f6; color: #374151; padding: 2px 6px; border-radius: 4px; margin-left: 8px; }
  </style>
</head>
<body>
  <h1>${profile.fullName}<span class="badge">Web Resume Version</span></h1>
  <div class="meta">
    ${profile.degree} · ${profile.institution}<br/>
    ${profile.location} · ${profile.email} · LinkedIn: ${profile.links.linkedin} · GitHub: ${profile.links.github}
  </div>
  <h2>Career Objective</h2>
  <p>${profile.intro}</p>
  <h2>Education</h2>
  <ul>${education.map((e) => `<li><strong>${e.degree}</strong> — ${e.school}${e.place ? ', ' + e.place : ''}</li>`).join('')}</ul>
  <h2>Leadership &amp; Community</h2>
  <ul>${leadershipRoles.map((l) => `<li><strong>${l.organization}</strong> (${l.role}): ${l.points.join(' ')}</li>`).join('')}</ul>
  <h2>Projects</h2>
  ${projects.map((p) => `<p><strong>${p.title}</strong> — ${p.build.join(' ')}<br/><em>Technologies:</em> ${p.stack.join(', ')}</p>`).join('')}
  <h2>Technical &amp; Professional Skills</h2>
  ${skillCategories.map((c) => `<p><strong>${c.title}:</strong> ${c.skills.map((s) => s.name).join(', ')}</p>`).join('')}
  <h2>Certifications (${certifications.length})</h2>
  <ul>${certifications.map((c) => `<li>${c.name}</li>`).join('')}</ul>
  <h2>Languages</h2>
  <p>${profile.languages.join(' | ')}</p>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Aswinsudhan_K_Web_Resume.html';
  a.click();
  URL.revokeObjectURL(url);
}

/** THE FULL STORY — a designed web resume sheet plus view / print / download actions. */
export default function ResumeSection({ onView }: { onView: () => void }) {
  return (
    <>
      <SectionHeading kicker="The screenplay" title="The Full Story" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 10 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.1, ease: EASE }}
          style={{ transformPerspective: 1600 }}
        >
          <CollapsibleSheet />
        </motion.div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="mb-3 inline-block rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-mist">
            Web Resume Version
          </span>
          <p className="font-serif text-3xl italic leading-tight text-bone">Every episode, on one page.</p>
          <p className="mt-3 text-sm leading-relaxed text-mist">
            Education, leadership, 5 projects, skills, and {certifications.length} certifications — view the formatted web resume, print to PDF, or download a copy. Residential address is omitted for privacy.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Magnetic className="w-full">
              <button
                type="button"
                data-cursor="view"
                onClick={onView}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-bone px-6 text-[15px] font-bold text-ink transition hover:bg-white"
              >
                ▶ View Web Resume
              </button>
            </Magnetic>
            <Magnetic className="w-full">
              <button
                type="button"
                onClick={downloadWebResumeHtml}
                data-cursor="link"
                className="liquid-glass-pill flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 text-[15px] font-semibold text-bone"
              >
                ⤓ Download Web Resume
              </button>
            </Magnetic>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-white/10 text-center">
            {[
              { v: String(projects.length), k: 'Originals' },
              { v: String(certifications.length), k: 'Certs' },
              { v: String(achievements.length), k: 'Roles' },
            ].map((s) => (
              <div key={s.k} className="bg-ink-2 px-2 py-4">
                <dd className="font-display text-3xl leading-none text-bone">{s.v}</dd>
                <dt className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">{s.k}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </>
  );
}

/** On phones the sheet starts as a teaser so the page keeps its pace; desktop shows it in full. */
function CollapsibleSheet() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <div className={`overflow-hidden transition-[max-height] duration-700 ease-[var(--ease-cine)] md:max-h-none ${open ? 'max-h-[4000px]' : 'max-h-[560px]'}`}>
        <ResumeSheet />
      </div>
      {!open && (
        <div className="absolute inset-x-0 bottom-0 flex h-48 items-end justify-center rounded-b-2xl bg-gradient-to-t from-ink via-ink/85 to-transparent pb-4 md:hidden">
          <button type="button" onClick={() => setOpen(true)} className="glass min-h-11 rounded-full px-5 text-sm font-semibold text-bone">
            Read the full story ↓
          </button>
        </div>
      )}
    </div>
  );
}

function H({ children }: { children: string }) {
  return <h4 className="mb-3 mt-7 border-b border-white/10 pb-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2 first:mt-0">{children}</h4>;
}

export function ResumeSheet() {
  return (
    <article className="relative overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#121218,#0c0c11)] p-6 ring-1 ring-white/10 sm:p-10">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson-2/70 to-transparent" />
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <p className="text-[10px] font-bold tracking-[0.34em] text-smoke">STARRING · WEB RESUME VERSION</p>
          <h3 className="mt-1 font-display text-[clamp(1.9rem,4.4vw,3.2rem)] leading-[0.9] tracking-wide text-bone">{profile.fullName}</h3>
          <p className="mt-1 text-xs text-mist">{profile.degree} · {profile.location}</p>
        </div>
        <div className="text-xs leading-relaxed text-mist sm:text-right">
          <a href={`mailto:${profile.email}`} className="block hover:text-bone">
            {profile.email}
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-bone">
            LinkedIn ↗
          </a>
          {' · '}
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="hover:text-bone">
            GitHub ↗
          </a>
        </div>
      </header>

      <div className="grid gap-x-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <H>Career Objective</H>
          <p className="text-xs leading-relaxed text-mist">{profile.intro}</p>

          <H>Education</H>
          {education.map((e) => (
            <div key={e.school} className="mb-4">
              <div className="flex flex-wrap justify-between gap-x-3">
                <p className="text-sm font-semibold text-bone">
                  {e.school}
                </p>
                {e.place && <p className="text-xs text-smoke">{e.place}</p>}
              </div>
              <p className="text-xs text-mist">{e.degree}</p>
            </div>
          ))}

          <H>Leadership &amp; Community</H>
          {leadershipRoles.map((x) => (
            <div key={x.organization} className="mb-4">
              <div className="flex flex-wrap justify-between gap-x-3">
                <p className="text-sm font-semibold text-bone">
                  {x.organization} — {x.role}
                </p>
                <p className="text-xs text-smoke">{x.place}</p>
              </div>
              <ul className="mt-1.5 space-y-1">
                {x.points.map((p) => (
                  <li key={p} className="flex gap-2 text-xs leading-relaxed text-mist">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-crimson-2" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <H>Projects</H>
          {projects.map((p) => (
            <div key={p.id} className="mb-3">
              <p className="text-sm font-semibold text-bone">{p.title}</p>
              <p className="text-xs text-mist">{p.stack.join(', ')}</p>
            </div>
          ))}
        </div>

        <div>
          <H>Technical &amp; Professional Skills</H>
          <div className="space-y-2">
            {skillCategories.map((c) => (
              <p key={c.id} className="text-xs leading-relaxed text-mist">
                <span className="font-semibold text-bone">{c.title}: </span>
                {c.skills.map((s) => s.name).join(', ')}
              </p>
            ))}
          </div>

          <H>Certifications</H>
          <ul className="space-y-1.5 text-xs leading-relaxed text-mist">
            {certifications.map((c) => (
              <li key={c.name}>• {c.name}</li>
            ))}
          </ul>

          <H>Languages</H>
          <p className="text-xs text-mist">{profile.languages.join(' · ')}</p>
        </div>
      </div>
    </article>
  );
}
