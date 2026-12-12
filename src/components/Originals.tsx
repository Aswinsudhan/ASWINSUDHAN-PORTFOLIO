import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { profile, projects, type Project } from '../data/portfolio';
import { EASE, RevealText } from './fx';
import ProjectCard from './ProjectCard';
import { RailButtons } from './Rail';

/**
 * ORIGINALS — horizontal showcase of all 5 projects with a visible crimson scrollbar,
 * Liquid Glass left/right arrow controls, and live horizontal scroll progress indicator.
 */
export default function Originals({ onOpen }: { onOpen: (p: Project) => void }) {
  const rail = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 1);
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="relative py-12 sm:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_70%_50%,rgba(229,19,43,0.10),transparent_70%)]"
      />

      <div className="gutter relative mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">
            <span className="h-px w-8 bg-crimson-2" /> {projects.length} Originals · Open Source
          </p>
          <RevealText
            as="h2"
            text="ORIGINALS"
            className="font-display text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.85] text-bone"
          />
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-mist">
            Five original builds from my resume and GitHub repositories — spanning orbital intelligence, real-time chat, accessibility AI, energy simulation and civic drainage. Open any title for the full story.
          </p>
        </div>
        <p className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.24em] text-smoke">
          SCROLL HORIZONTALLY TO BROWSE ALL {projects.length} →
        </p>
      </div>

      <div className="group/rail relative">
        <motion.div
          ref={rail}
          className="originals-rail gutter flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto pb-6 pt-2"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onOpen={() => onOpen(p)} />
          ))}
          <Outro />
        </motion.div>
        <RailButtons rail={rail} />
      </div>

      <div className="gutter mt-4 flex items-center gap-4">
        <span className="text-[10px] font-bold tracking-[0.3em] text-smoke">
          ORIGINALS ({projects.length})
        </span>
        <div className="h-[2px] flex-1 overflow-hidden rounded bg-white/10">
          <div
            className="h-full bg-crimson transition-[width] duration-150 ease-out"
            style={{ width: `${Math.round((0.16 + progress * 0.84) * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function Outro() {
  return (
    <a
      href={profile.links.github}
      target="_blank"
      rel="noreferrer"
      data-cursor="link"
      className="group flex aspect-[4/5] w-[72vw] shrink-0 snap-start flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-white/15 text-center transition hover:border-crimson-2/60 sm:aspect-[16/12] sm:w-[44vw] lg:aspect-auto lg:h-[58vh] lg:w-[24vw]"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 text-2xl text-bone transition group-hover:scale-110 group-hover:border-crimson-2 group-hover:text-crimson-2">
        ↗
      </span>
      <span className="font-display text-3xl tracking-wide text-bone">More on GitHub</span>
      <span className="text-xs text-mist">github.com/Aswinsudhan</span>
    </a>
  );
}
