import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { certifications, education, leadershipRoles, profile, projects, skillCategories } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE } from './fx';
import { downloadWebResumeHtml } from './ResumeViewer';

/** Full-screen formatted Web Resume viewer with browser Print-to-PDF and standalone HTML download support. */
export default function ResumeModal({ onClose }: { onClose: () => void }) {
  useScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[140] flex flex-col bg-black/90 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Web Resume"
    >
      <div className="no-print liquid-glass-nav gutter flex h-16 shrink-0 items-center justify-between gap-3 pt-[env(safe-area-inset-top)]">
        <div className="min-w-0">
          <p className="truncate font-display text-2xl tracking-wide text-bone">The Full Story — Web Resume Version</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-full bg-crimson px-4 py-2 text-xs font-bold text-white shadow-[0_0_20px_rgba(229,19,43,0.4)] transition hover:bg-crimson-2"
          >
            ⎙ Print / Save PDF
          </button>
          <button
            type="button"
            onClick={downloadWebResumeHtml}
            className="liquid-glass-pill hidden rounded-full px-4 py-2 text-xs font-bold text-bone sm:inline-flex"
          >
            ⤓ Download HTML
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume"
            data-cursor="close"
            className="liquid-glass-pill flex h-10 w-10 items-center justify-center rounded-full text-bone"
          >
            ✕
          </button>
        </div>
      </div>

      <motion.div
        data-lenis-prevent
        className="gutter flex-1 overflow-y-auto py-6"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <article
          id="printable-resume-sheet"
          className="mx-auto max-w-4xl rounded-xl bg-white p-6 text-slate-900 shadow-2xl sm:p-10"
        >
          <header className="border-b-2 border-[#e5132b] pb-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h1 className="font-sans text-2xl font-bold tracking-tight text-slate-950">{profile.fullName}</h1>
              <span className="rounded bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                Web Resume Version
              </span>
            </div>
            <p className="mt-1 text-sm font-medium text-slate-700">
              {profile.degree} · {profile.institution}
            </p>
            <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600">
              <span>{profile.location}</span>
              <span>•</span>
              <a href={`mailto:${profile.email}`} className="underline">
                {profile.email}
              </a>
              <span>•</span>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="underline">
                LinkedIn
              </a>
              <span>•</span>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="underline">
                GitHub
              </a>
            </p>
          </header>

          <section className="mt-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#b91c1c]">Career Objective</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{profile.intro}</p>
          </section>

          <section className="mt-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#b91c1c]">Education</h2>
            <div className="mt-2 space-y-2">
              {education.map((e) => (
                <div key={e.school}>
                  <p className="text-xs font-semibold text-slate-900">{e.degree}</p>
                  <p className="text-xs text-slate-600">
                    {e.school}
                    {e.place ? `, ${e.place}` : ''}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#b91c1c]">Leadership &amp; Community</h2>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-700">
              {leadershipRoles.map((l) => (
                <li key={l.organization}>
                  <strong>{l.organization}</strong> — {l.role}: {l.points.join(' ')}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#b91c1c]">Projects</h2>
            <div className="mt-2 space-y-3">
              {projects.map((p) => (
                <div key={p.id}>
                  <p className="text-xs font-bold text-slate-900">{p.title}</p>
                  <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-xs text-slate-700">
                    {p.build.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <p className="mt-0.5 text-[11px] text-slate-600">
                    <strong>Technologies:</strong> {p.stack.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#b91c1c]">Technical &amp; Professional Skills</h2>
            <div className="mt-1.5 space-y-1 text-xs text-slate-700">
              {skillCategories.map((c) => (
                <p key={c.id}>
                  <strong className="text-slate-900">{c.title}:</strong> {c.skills.map((s) => s.name).join(', ')}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#b91c1c]">
              Certifications ({certifications.length})
            </h2>
            <ul className="mt-1.5 grid gap-1 text-[11px] text-slate-700 sm:grid-cols-2">
              {certifications.map((c) => (
                <li key={c.name}>• {c.name}</li>
              ))}
            </ul>
          </section>

          <section className="mt-4 border-t border-slate-200 pt-3 text-xs text-slate-700">
            <strong>Languages:</strong> {profile.languages.join(' | ')}
          </section>
        </article>
      </motion.div>
    </motion.div>
  );
}
