import { useState, useRef, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface RoyalButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: (e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
  className?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  size?: 'sm' | 'md' | 'lg';
}

export default function RoyalButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  target,
  rel,
  download,
  size = 'md',
}: RoyalButtonProps) {
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [isHovered, setIsHovered] = useState(false);
  const [sheenKey, setSheenKey] = useState(0);

  // ── 1. Smooth Magnetic Pull (Max 5px) ───────────────────────────────────────
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 300, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 300, damping: 20 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const offsetX = (e.clientX - centerX) * 0.16;
    const offsetY = (e.clientY - centerY) * 0.16;
    rawX.set(Math.max(-5, Math.min(5, offsetX)));
    rawY.set(Math.max(-5, Math.min(5, offsetY)));
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    setSheenKey((k) => k + 1); // Trigger fast silk light swipe
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  // ── 2. Precision Click Concentric Luminous Ripple ───────────────────────────
  const handleClick = (e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      const newRipple: Ripple = { id: Date.now(), x: clickX, y: clickY };
      setRipples((prev) => [...prev.slice(-3), newRipple]);

      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 700);
    }
    if (onClick) onClick(e);
  };

  // ── Style Variants with Outer Royal Glow on Hover ───────────────────────────
  const variantStyles = {
    primary:
      'bg-[#2C1B54] text-white shadow-[0_10px_25px_rgba(44,27,84,0.18)] hover:bg-[#231543] hover:shadow-[0_0_25px_rgba(44,27,84,0.35)] border border-transparent',
    secondary:
      'bg-white text-slate-900 border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:border-slate-300 hover:shadow-[0_0_25px_rgba(194,159,250,0.32)]',
    white:
      'bg-white text-[#2C1B54] shadow-md hover:bg-slate-50 hover:shadow-[0_0_25px_rgba(255,255,255,0.45)] border border-transparent',
    outline:
      'border border-white/20 bg-transparent text-white hover:border-white/50 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(194,159,250,0.25)]',
  }[variant];

  const sizeStyles = {
    sm: 'px-5 py-2 text-xs',
    md: 'px-7 py-3.5 text-xs sm:text-sm',
    lg: 'px-8 py-4 text-sm',
  }[size];

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      download={download}
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 480, damping: 25 }}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold tracking-tight select-none transition-all duration-200 ${sizeStyles} ${variantStyles} ${className}`}
    >
      {/* ── Bright, Fast Silk-Light Swipe Across Button ── */}
      <motion.div
        key={sheenKey}
        aria-hidden="true"
        initial={{ x: '-160%' }}
        animate={{ x: isHovered ? '260%' : '-160%' }}
        transition={{
          duration: 0.65,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="pointer-events-none absolute -top-1/2 -bottom-1/2 w-16 -rotate-45"
        style={{
          background: 'linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.65) 50%, transparent 80%)',
        }}
      />

      {/* ── Clearly Visible Expanding Luminous Ripple Ring ── */}
      {ripples.map((r) => (
        <span
          key={r.id}
          style={{
            left: r.x,
            top: r.y,
            transform: 'translate(-50%, -50%)',
          }}
          className="pointer-events-none absolute"
        >
          {/* Inner luminous glow */}
          <motion.span
            initial={{ width: 0, height: 0, opacity: 0.8 }}
            animate={{ width: 280, height: 280, opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${
              variant === 'secondary' || variant === 'white'
                ? 'bg-[#C29FFA]/35 ring-2 ring-[#C29FFA]/60'
                : 'bg-white/45 ring-2 ring-white/70'
            }`}
          />
        </span>
      ))}

      {/* ── Button Content ── */}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </Component>
  );
}
