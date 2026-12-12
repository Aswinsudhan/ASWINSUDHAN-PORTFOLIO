import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { useFinePointer, useReducedMotionPref } from '../hooks/useMedia';

const LABELS: Record<string, string> = { view: 'VIEW', play: '▶', link: '↗', drag: '↔', close: '✕' };

type ClickRipple = { id: number; x: number; y: number };

/**
 * Multi-layered cinematic cursor:
 * 1. Soft crimson spotlight aura following the pointer
 * 2. Outer Liquid-Glass ring halo
 * 3. Core dot that morphs into contextual crimson action badges
 * 4. Expanding ripple pulse on click (disabled under prefers-reduced-motion)
 * Activates automatically for mouse / trackpad pointers (including Windows 2-in-1 laptops).
 */
export default function CustomCursor() {
  const anyFine = useFinePointer();
  const reduced = useReducedMotionPref();
  const [mouseActive, setMouseActive] = useState(false);

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);

  // Instant vs spring tracking depending on reduced motion
  const coreX = useSpring(x, reduced ? { stiffness: 3000, damping: 120 } : { stiffness: 750, damping: 42, mass: 0.35 });
  const coreY = useSpring(y, reduced ? { stiffness: 3000, damping: 120 } : { stiffness: 750, damping: 42, mass: 0.35 });

  const ringX = useSpring(x, reduced ? { stiffness: 3000, damping: 120 } : { stiffness: 260, damping: 26, mass: 0.55 });
  const ringY = useSpring(y, reduced ? { stiffness: 3000, damping: 120 } : { stiffness: 260, damping: 26, mass: 0.55 });

  const glowX = useSpring(x, reduced ? { stiffness: 3000, damping: 120 } : { stiffness: 140, damping: 28, mass: 0.8 });
  const glowY = useSpring(y, reduced ? { stiffness: 3000, damping: 120 } : { stiffness: 140, damping: 28, mass: 0.8 });

  const [mode, setMode] = useState<string | null>(null);
  const [hoverInteractive, setHoverInteractive] = useState(false);
  const [hoverText, setHoverText] = useState(false);
  const [visible, setVisible] = useState(false);
  const [down, setDown] = useState(false);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  const spawnRipple = useCallback(
    (cx: number, cy: number) => {
      if (reduced) return;
      const id = performance.now() + Math.random();
      setRipples((prev) => [...prev.slice(-4), { id, x: cx, y: cy }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 520);
    },
    [reduced],
  );

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        setMouseActive(false);
        setVisible(false);
        document.documentElement.classList.remove('has-custom-cursor');
        return;
      }
      setMouseActive(true);
      document.documentElement.classList.add('has-custom-cursor');
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target as HTMLElement | null;
      const tagged = t?.closest<HTMLElement>('[data-cursor]');
      setMode(tagged?.dataset.cursor ?? null);
      setHoverInteractive(!tagged && !!t?.closest('a,button,[role="button"]'));
      setHoverText(!!t?.closest('input,textarea'));
    };

    const leave = () => setVisible(false);
    const press = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      setDown(true);
      if (e.button === 0) spawnRipple(e.clientX, e.clientY);
    };
    const release = () => setDown(false);

    if (anyFine) {
      document.documentElement.classList.add('has-custom-cursor');
    }

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    window.addEventListener('pointerdown', press);
    window.addEventListener('pointerup', release);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      window.removeEventListener('pointerdown', press);
      window.removeEventListener('pointerup', release);
    };
  }, [anyFine, x, y, spawnRipple]);

  if (!anyFine && !mouseActive) return null;

  const label = mode ? LABELS[mode] : null;
  const coreSize = label ? (mode === 'view' ? 72 : 52) : hoverText ? 4 : hoverInteractive ? 12 : 8;
  const ringSize = label ? (mode === 'view' ? 88 : 66) : hoverInteractive ? 46 : 34;

  return (
    <>
      {/* 1. Ambient crimson spotlight aura */}
      <motion.div
        aria-hidden
        data-testid="cursor-spotlight"
        className="pointer-events-none fixed left-0 top-0 z-[190] h-72 w-72 rounded-full"
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          background:
            'radial-gradient(circle, rgba(229,19,43,0.16) 0%, rgba(229,19,43,0.05) 42%, transparent 72%)',
        }}
        animate={{ opacity: visible ? 1 : 0, scale: down ? 0.92 : hoverInteractive || label ? 1.15 : 1 }}
        transition={{ duration: reduced ? 0 : 0.25 }}
      />

      {/* 2. Lagging outer Liquid-Glass ring */}
      <motion.div
        aria-hidden
        data-testid="cursor-ring"
        className="pointer-events-none fixed left-0 top-0 z-[199] rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.26), 0 0 24px rgba(229,19,43,0.22)',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible && !hoverText ? (label ? 0.5 : 0.9) : 0,
          scale: down ? 0.82 : 1,
          borderWidth: 1.5,
          borderStyle: 'solid',
          borderColor: label
            ? 'rgba(255,61,90,0.75)'
            : hoverInteractive
              ? 'rgba(255,61,90,0.65)'
              : 'rgba(244,241,236,0.38)',
          backgroundColor: hoverInteractive && !label ? 'rgba(229,19,43,0.09)' : 'rgba(255,255,255,0.02)',
        }}
        transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 28 }}
      />

      {/* 3. Snappy core dot / contextual crimson badge */}
      <motion.div
        aria-hidden
        data-testid="cursor-core"
        className="pointer-events-none fixed left-0 top-0 z-[200] flex items-center justify-center rounded-full"
        style={{
          x: coreX,
          y: coreY,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow: label
            ? 'inset 0 1px 0 rgba(255,255,255,0.35), 0 0 28px rgba(229,19,43,0.7)'
            : '0 0 14px rgba(244,241,236,0.75)',
        }}
        animate={{
          width: coreSize,
          height: label ? coreSize : hoverText ? 18 : coreSize,
          borderRadius: hoverText && !label ? 2 : 9999,
          opacity: visible ? 1 : 0,
          scale: down ? 0.85 : 1,
          backgroundColor: label
            ? 'rgba(229,19,43,0.95)'
            : hoverInteractive
              ? 'rgba(255,61,90,0.95)'
              : 'rgba(244,241,236,0.98)',
        }}
        transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 32 }}
      >
        <AnimatePresence>
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="font-sans text-[11px] font-bold tracking-[0.18em] text-white"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* 4. Click ripple pulses */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-[198] rounded-full border-2 border-crimson-2/80"
            style={{
              left: r.x,
              top: r.y,
              translateX: '-50%',
              translateY: '-50%',
            }}
            initial={{ width: 12, height: 12, opacity: 0.9 }}
            animate={{ width: 68, height: 68, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </AnimatePresence>
    </>
  );
}
