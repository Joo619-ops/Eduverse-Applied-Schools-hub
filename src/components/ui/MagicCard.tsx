import { useState, useRef, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform, type HTMLMotionProps } from 'framer-motion';

interface MagicCardProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  className?: string;
  theme?: 'light' | 'dark';
  enableTilt?: boolean;
}

export default function MagicCard({
  children,
  className = '',
  theme = 'light',
  enableTilt = true,
  ...motionProps
}: MagicCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [sheenKey, setSheenKey] = useState(0);

  // ── 1. 3D Perspective Tilt Physics (±6 deg) ─────────────────────────────────
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 320, damping: 24 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  // Spotlight coordinates (in px)
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);

    setSpotlightPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    setSheenKey((k) => k + 1); // Retrigger silky light-swipe on each hover
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const isDark = theme === 'dark';

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        perspective: 1000,
        rotateX: enableTilt ? rotateX : 0,
        rotateY: enableTilt ? rotateY : 0,
      }}
      className={`group relative overflow-hidden rounded-2xl transition-all duration-300 ${
        isDark
          ? 'bg-white/[0.04] backdrop-blur-xl border border-white/10 text-white shadow-[0_16px_40px_rgba(0,0,0,0.35)]'
          : 'bg-white border border-slate-200/80 text-slate-900 shadow-[0_8px_30px_rgba(0,0,0,0.03)]'
      } ${className}`}
      {...motionProps}
    >
      {/* ── 2. Visible Glossy Diagonal Light-Swipe (Silk Sheen) ── */}
      <motion.div
        key={sheenKey}
        aria-hidden="true"
        initial={{ x: '-140%' }}
        animate={{ x: isHovered ? '240%' : '-140%' }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute -top-[60%] -bottom-[60%] w-32 -rotate-45 z-10"
        style={{
          background: isDark
            ? 'linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.22) 50%, transparent 80%)'
            : 'linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.55) 50%, transparent 80%)',
        }}
      />

      {/* ── 3. Cursor Spotlight on Surface ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: isDark
            ? `radial-gradient(380px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(194, 159, 250, 0.12), transparent 70%)`
            : `radial-gradient(380px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(44, 27, 84, 0.05), transparent 70%)`,
        }}
      />

      {/* ── 4. Illuminated Border Glow at Cursor ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px z-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: isDark
            ? `radial-gradient(280px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(194, 159, 250, 0.45), transparent 70%)`
            : `radial-gradient(280px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(44, 27, 84, 0.16), transparent 70%)`,
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          padding: '1px',
        }}
      />

      {/* ── Card Content ── */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
