import type { ReactNode } from 'react';
import type { Palette, Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * No stock imagery: every card is art-directed from its palette.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

/** Original geometric poster artwork for each of Aswinsudhan's 5 Originals. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.55" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="120" r="130" fill={`url(#g-${project.id})`} />

        {project.motif === 'orbital' && (
          <g fill="none" stroke={a}>
            <ellipse cx="285" cy="120" rx="102" ry="38" transform="rotate(-20 285 120)" strokeWidth="2" strokeOpacity="0.85" />
            <ellipse cx="285" cy="120" rx="76" ry="58" transform="rotate(24 285 120)" strokeWidth="1.4" strokeOpacity="0.45" strokeDasharray="7 6" />
            <circle cx="285" cy="120" r="34" strokeWidth="1.6" strokeOpacity="0.35" />
            <circle cx="285" cy="120" r="18" fill={a} fillOpacity="0.25" strokeWidth="2" />
            <circle cx="366" cy="88" r="5" fill={a} stroke="none" />
            <circle cx="212" cy="146" r="4" fill="#f4f1ec" fillOpacity="0.85" stroke="none" />
            <circle cx="332" cy="168" r="3.5" fill={a} fillOpacity="0.7" stroke="none" />
          </g>
        )}

        {project.motif === 'chat' && (
          <g fill="none" stroke={a}>
            <rect x="200" y="54" width="152" height="66" rx="16" strokeWidth="2" strokeOpacity="0.85" fill={a} fillOpacity="0.1" />
            <line x1="220" y1="78" x2="324" y2="78" strokeWidth="3" strokeOpacity="0.55" strokeLinecap="round" />
            <line x1="220" y1="95" x2="288" y2="95" strokeWidth="3" strokeOpacity="0.35" strokeLinecap="round" />
            <rect x="228" y="138" width="142" height="58" rx="16" strokeWidth="1.8" strokeOpacity="0.6" fill={a} fillOpacity="0.08" />
            <circle cx="256" cy="167" r="4.5" fill={a} stroke="none" />
            <circle cx="274" cy="167" r="4.5" fill={a} fillOpacity="0.7" stroke="none" />
            <circle cx="292" cy="167" r="4.5" fill={a} fillOpacity="0.45" stroke="none" />
          </g>
        )}

        {project.motif === 'access' && (
          <g fill="none" stroke={a}>
            {[0, 1, 2].map((c) => (
              <rect
                key={c}
                x={204 + c * 52}
                y={56}
                width="40"
                height="40"
                rx="9"
                strokeWidth="1.8"
                strokeOpacity={c === 2 ? 0.85 : 0.45}
                fill={c === 2 ? a : 'none'}
                fillOpacity="0.22"
              />
            ))}
            <path d="M214 148 C252 148, 258 192, 294 192 C326 192, 338 156, 368 156" strokeWidth="2.5" strokeOpacity="0.85" strokeLinecap="round" />
            <circle cx="214" cy="148" r="8" fill={a} fillOpacity="0.35" strokeWidth="2" />
            <circle cx="294" cy="192" r="8" fill={a} fillOpacity="0.35" strokeWidth="2" />
            <circle cx="368" cy="156" r="8" fill={a} fillOpacity="0.65" strokeWidth="2" />
          </g>
        )}

        {project.motif === 'energy' && (
          <g fill="none" stroke={a}>
            <rect x="218" y="54" width="128" height="142" rx="18" strokeWidth="1.6" strokeOpacity="0.35" />
            <circle cx="282" cy="125" r="42" strokeWidth="1.4" strokeOpacity="0.28" strokeDasharray="5 5" />
            <path
              d="M178 134 L222 134 L244 92 L268 164 L294 74 L318 140 L372 140"
              strokeWidth="2.6"
              strokeOpacity="0.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="294" cy="74" r="6" fill={a} stroke="none" />
          </g>
        )}

        {project.motif === 'drain' && (
          <g fill="none" stroke={a}>
            <rect x="210" y="54" width="138" height="86" rx="14" strokeWidth="1.8" strokeOpacity="0.7" />
            <line x1="232" y1="86" x2="318" y2="86" strokeWidth="3" strokeOpacity="0.45" strokeLinecap="round" />
            <line x1="232" y1="104" x2="294" y2="104" strokeWidth="3" strokeOpacity="0.3" strokeLinecap="round" />
            <circle cx="226" cy="176" r="16" strokeWidth="2" strokeOpacity="0.8" fill={a} fillOpacity="0.18" />
            <circle cx="286" cy="162" r="13" strokeWidth="2" strokeOpacity="0.65" />
            <circle cx="342" cy="184" r="16" strokeWidth="2" strokeOpacity="0.8" />
            <line x1="242" y1="173" x2="273" y2="165" strokeWidth="1.8" strokeOpacity="0.55" />
            <line x1="299" y1="167" x2="327" y2="179" strokeWidth="1.8" strokeOpacity="0.55" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Small fictional platform mark used in the nav and on cards (`A SERIES`). */
export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 24 32" className="h-[1.1em] w-auto" aria-hidden>
        <path
          d="M4 28L10.2 4H13.8L20 28H15.8L14.6 22.5H9.4L8.2 28H4ZM10.2 18.8H13.8L12 10.6L10.2 18.8Z"
          fill="#e5132b"
        />
      </svg>
      <span className="font-sans text-[0.62em] font-bold tracking-[0.36em] text-mist">SERIES</span>
    </span>
  );
}
