import { motion } from 'framer-motion';
import type { Project } from '../data/portfolio';
import { EASE, Tilt } from './fx';
import { ProjectArt } from './Poster';

export default function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const visibleStack = project.stack.slice(0, 4);
  const extraCount = project.stack.length - visibleStack.length;

  return (
    <motion.article
      className="w-[84vw] shrink-0 snap-start sm:w-[62vw] lg:w-[42vw] xl:w-[36vw]"
      initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px -10% 0px 0px' }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: EASE }}
    >
      <Tilt max={5} className="group rounded-2xl">
        <div
          role="button"
          tabIndex={0}
          data-cursor="view"
          onClick={onOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpen();
            }
          }}
          aria-label={`Open ${project.title}`}
          className="focus-ring relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-2xl p-5 ring-1 ring-white/10 transition duration-500 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] group-hover:ring-white/25 sm:aspect-[16/12] sm:p-7 lg:aspect-auto lg:h-[58vh]"
        >
          <motion.div layoutId={`art-${project.id}`} className="absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-cine)] group-hover:scale-[1.07]">
              <ProjectArt project={project} />
            </div>
          </motion.div>

          {/* Top badge row */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl leading-none text-crimson-2">A</span>
              <span className="text-[10px] font-bold tracking-[0.34em] text-bone/80">ORIGINAL</span>
            </div>
            <span className="rounded border border-white/30 px-1.5 py-px text-[10px] font-bold text-bone">
              {project.badge}
            </span>
          </div>

          {/* Bottom content block */}
          <div className="relative z-10 mt-auto pt-8 [transform:translateZ(40px)]">
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-mist sm:text-[11px]">
              {project.genre}
            </p>
            <motion.h3
              layoutId={`title-${project.id}`}
              className="font-display leading-[0.9] tracking-wide text-bone"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.25rem)' }}
            >
              {project.title}
            </motion.h3>
            <p className="mt-2.5 line-clamp-2 max-w-md text-xs leading-relaxed text-bone/80 sm:text-sm">
              {project.logline}
            </p>
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {visibleStack.map((t) => (
                <span key={t} className="rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium text-bone/90 backdrop-blur">
                  {t}
                </span>
              ))}
              {extraCount > 0 && (
                <span className="rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium text-mist backdrop-blur">
                  +{extraCount} more
                </span>
              )}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="flex min-h-10 items-center gap-2 rounded-md bg-bone px-4 text-xs font-bold text-ink transition group-hover:bg-white sm:min-h-11 sm:px-5 sm:text-sm">
                ▶ View Project
              </span>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="link"
                  onClick={(e) => e.stopPropagation()}
                  className="liquid-glass-pill flex min-h-10 items-center gap-2 rounded-md px-4 text-xs font-semibold text-bone sm:min-h-11 sm:text-sm"
                >
                  GitHub ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </Tilt>
    </motion.article>
  );
}
