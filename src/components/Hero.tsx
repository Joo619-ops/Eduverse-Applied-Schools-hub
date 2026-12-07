import { motion } from 'framer-motion';
import { ArrowDown, ChevronDown, Building2, Users } from 'lucide-react';
import { useAudience } from '../context/AudienceContext';
import RoyalButton from './ui/RoyalButton';

export default function Hero() {
  const { audience, openGateway } = useAudience();
  const isParent = audience === 'parent';

  return (
    <section className="relative flex flex-col justify-between overflow-hidden bg-[#F7F9FC]">
      {/* ── Architectural Hairline Grid with Soft Radial Mask ── */}
      <div
        className="pointer-events-none absolute inset-0 select-none opacity-50"
        style={{
          backgroundImage: 'radial-gradient(circle, #CBD5E1 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black 20%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black 20%, transparent 80%)',
        }}
      />

      {/* ── Main Hero Content: Proportionally Balanced with Commanding 3D Visual ── */}
      <div className="relative mx-auto flex min-h-[82vh] w-full max-w-6xl items-center px-6 py-14 pt-28 lg:pt-32">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-6">

          {/* Left Column: Sculptural Typography & Single CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start lg:col-span-6 xl:col-span-6 z-10"
          >
            <button
              type="button"
              onClick={openGateway}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D6C0FC] bg-white px-3.5 py-1.5 text-xs font-bold text-[#150568] shadow-sm transition hover:border-[#6843E6]"
            >
              {isParent ? (
                <Users size={13} className="text-[#6843E6]" />
              ) : (
                <Building2 size={13} className="text-[#150568]" />
              )}
              <span>
                {isParent
                  ? 'Parent & Student Portal (B2C) · Switch View'
                  : 'Schools & Institutions Hub (B2B) · Switch View'}
              </span>
            </button>

            <h1 className="font-heading text-5xl font-bold tracking-tight text-[#0F172A] sm:text-6xl lg:text-[4.25rem] leading-[1.05]">
              {isParent ? (
                <>
                  Future Skills.
                  <br />
                  Built for Your Child.
                </>
              ) : (
                <>
                  Applied Tech.
                  <br />
                  Built for Schools.
                </>
              )}
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#64748B] sm:text-lg">
              {isParent
                ? 'Live 24-level applied training led by certified Eduverse instructors—building real skills and graduation projects in AI, Coding, Cybersecurity, and Business.'
                : 'Applied education for a smarter generation—turnkey KG3–G12 curricula, textbooks, and LMS in AI, Programming, Cybersecurity, and Business.'}
            </p>

            <div className="mt-9 flex items-center gap-6">
              {/* Tactile Royal CTA Button */}
              <RoyalButton href="#tracks" variant="primary" size="md">
                <span>{isParent ? 'Explore Training & Outcomes' : 'Explore Curricula & Plans'}</span>
                <ArrowDown size={14} />
              </RoyalButton>

              {/* Gentle Vertical Bounce Scroll Indicator */}
              <motion.a
                href="#tracks"
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                className="inline-flex items-center gap-2 text-xs font-medium tracking-tight text-[#94A3B8] transition-colors hover:text-[#0F172A]"
              >
                <ChevronDown size={14} />
                <span className="hidden sm:inline">Scroll to explore</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column: Prominent 3D Asset */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center lg:col-span-6 xl:col-span-6"
          >
            <div className="relative flex h-[310px] w-[310px] sm:h-[520px] sm:w-[520px] lg:h-[580px] lg:w-[580px] items-center justify-center">

              {/* Concentric SVG orbital rings with animated indicator dots */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full select-none"
                viewBox="0 0 700 700"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Hairline concentric rings */}
                <circle cx="350" cy="350" r="110" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" opacity="0.45" />
                <circle cx="350" cy="350" r="180" stroke="#CBD5E1" strokeWidth="1" opacity="0.45" />
                <circle cx="350" cy="350" r="250" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 4" opacity="0.45" />
                <circle cx="350" cy="350" r="320" stroke="#CBD5E1" strokeWidth="1" opacity="0.4" />

                {/* Subtle architectural axes */}
                <line x1="350" y1="20" x2="350" y2="680" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="2 6" opacity="0.3" />
                <line x1="20" y1="350" x2="680" y2="350" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="2 6" opacity="0.3" />

                {/* Living Orbital Indicator 1: Indigo dot on r=180 (35s linear infinite) */}
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 35, ease: 'linear' }}
                  style={{ transformOrigin: '350px 350px' }}
                >
                  <circle cx="530" cy="350" r="4" fill="#2C1B54" />
                  <circle cx="530" cy="350" r="8" fill="#2C1B54" opacity="0.2" />
                </motion.g>

                {/* Living Orbital Indicator 2: Refined Cyan dot on r=250 (50s linear infinite) */}
                <motion.g
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 50, ease: 'linear' }}
                  style={{ transformOrigin: '350px 350px' }}
                >
                  <circle cx="100" cy="350" r="3.5" fill="#00B4D8" />
                  <circle cx="100" cy="350" r="7.5" fill="#00B4D8" opacity="0.25" />
                </motion.g>
              </svg>

              {/* Anchored, Substantial 3D Visual with True Transparent Background (No White Box, No Bounding Artifacts) */}
              <motion.img
                src="/images/hero-3d.png"
                alt="Eduverse Applied Hub"
                whileHover={{ scale: 1.03, transition: { type: 'spring', stiffness: 280, damping: 22 } }}
                className="relative z-10 w-full max-w-[460px] sm:max-w-[500px] lg:max-w-[550px] cursor-pointer select-none object-contain"
              />
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── Deep Royal Purple Architectural Strip (Requested Luxury Accent) ── */}
      <div className="relative z-20 w-full overflow-hidden border-y border-[#3B1F6E]/50 bg-gradient-to-r from-[#16082B] via-[#220D45] to-[#16082B] py-4 shadow-[0_8px_25px_rgba(24,11,48,0.25)]">
        {/* Subtle Ambient Silk Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none bg-[radial-gradient(ellipse_80%_100%_at_50%_50%,rgba(194,159,250,0.12),transparent_70%)]"
        />

        <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 sm:flex-row sm:gap-6">

          {/* Item 01 */}
          <div className="flex items-center gap-2.5 font-mono text-[11px] sm:text-xs tracking-widest uppercase transition-opacity hover:opacity-90">
            <span className="font-bold text-[#C29FFA]">01</span>
            <span className="text-white/30">/</span>
            <span className="font-semibold text-white">ACCREDITED BY ARRAY (USA) &amp; SAUDI MOE</span>
          </div>

          <div className="hidden h-3.5 w-px bg-white/20 sm:block" />

          {/* Item 02 */}
          <div className="flex items-center gap-2.5 font-mono text-[11px] sm:text-xs tracking-widest uppercase transition-opacity hover:opacity-90">
            <span className="font-bold text-[#C29FFA]">02</span>
            <span className="text-white/30">/</span>
            <span className="font-semibold text-white">ALIGNED WITH ISTE · NGSS · ITEEA</span>
          </div>

          <div className="hidden h-3.5 w-px bg-white/20 sm:block" />

          {/* Item 03 */}
          <div className="flex items-center gap-2.5 font-mono text-[11px] sm:text-xs tracking-widest uppercase transition-opacity hover:opacity-90">
            <span className="font-bold text-[#C29FFA]">03</span>
            <span className="text-white/30">/</span>
            <span className="font-semibold text-white">100+ PARTNER SCHOOLS</span>
          </div>

        </div>
      </div>
    </section>
  );
}