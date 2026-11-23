import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import type { Track } from '../data/hubData';
import { tracks } from '../data/hubData';
import PhaseModal from './PhaseModal';
import MagicCard from './ui/MagicCard';

const trackIconMap: Record<string, string> = {
  business: '/images/track-business.webp',
  ai: '/images/track-ai.webp',
  programming: '/images/track-coding.webp',
  cybersecurity: '/images/track-cyber.webp',
};

// ── Staggered Blur-to-Sharp Cascade Variants ─────────────────────────────────
const phaseContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.04,
    },
  },
};

const phaseItemVariants = {
  hidden: {
    opacity: 0,
    y: 10,
    filter: 'blur(4px)',
  },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.32,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function CurriculumHub() {
  const [expandedTrack, setExpandedTrack] = useState<string | null>(null);
  const [modalData, setModalData] = useState<{
    track: Track;
    phaseIdx: number;
  } | null>(null);

  const toggleTrack = (id: string) =>
    setExpandedTrack((prev) => (prev === id ? null : id));

  return (
    <section id="tracks" className="relative bg-[#F7F9FC] pt-14 pb-24 sm:pt-18 sm:pb-32">
      <div className="mx-auto max-w-6xl px-6">
        
        {/* Section Heading — Editorial Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-xl"
        >
          <h2 className="font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Curriculum Tracks
          </h2>
          <p className="mt-2.5 text-base text-[#64748B]">
            Select a discipline to inspect phase progression, academic frameworks, and sample literature.
          </p>
        </motion.div>

        {/* 4 Track Cards with 3D Tilt, Glossy Sheen, and Lively Lift */}
        <div className="grid gap-6 sm:grid-cols-2">
          {tracks.map((track, i) => {
            const isExpanded = expandedTrack === track.id;
            const iconUrl = trackIconMap[track.id];

            return (
              <MagicCard
                key={track.id}
                theme="light"
                enableTilt={!isExpanded}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                whileHover="hover"
                layout
                className={`transition-all duration-300 ${
                  isExpanded
                    ? 'border-slate-300 ring-1 ring-slate-200 shadow-md'
                    : 'hover:-translate-y-1.5 hover:border-[#2C1B54]/30 hover:shadow-[0_20px_45px_rgba(44,27,84,0.08)]'
                }`}
              >
                {/* Track Card Header */}
                <button
                  onClick={() => toggleTrack(track.id)}
                  className="flex w-full items-center gap-4 p-5 sm:p-6 text-left focus:outline-none"
                >
                  {/* Fixed Uniform 3D Icon Container with Spring Physics */}
                  <div className="relative flex h-16 w-16 md:h-20 md:w-20 shrink-0 items-center justify-center">
                    <motion.img
                      src={iconUrl}
                      alt={track.title}
                      variants={{
                        hover: {
                          scale: 1.08,
                          y: -6,
                          transition: { type: 'spring', stiffness: 320, damping: 20 },
                        },
                        initial: { scale: 1, y: 0 },
                      }}
                      className="h-full w-full select-none object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-heading text-lg font-bold tracking-tight text-[#0F172A]">
                      {track.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#64748B] truncate">
                      {track.tagline}
                    </p>
                  </div>

                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="text-slate-400 shrink-0 ml-1"
                  >
                    <ChevronDown size={18} />
                  </motion.div>
                </button>

                {/* Progressive Disclosure: 4 Phase Buttons with Staggered Blur-to-Sharp Cascade */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden border-t border-slate-100 bg-[#F7F9FC]/70"
                    >
                      <motion.div
                        variants={phaseContainerVariants}
                        initial="hidden"
                        animate="show"
                        className="grid grid-cols-2 gap-3 p-5"
                      >
                        {track.phases.map((phase, pi) => (
                          <motion.button
                            key={phase.id}
                            variants={phaseItemVariants}
                            whileHover={{ y: -2, transition: { duration: 0.15 } }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setModalData({ track, phaseIdx: pi })}
                            className="group flex flex-col items-start rounded-xl border border-slate-200/80 bg-white p-3.5 text-left shadow-sm transition-all hover:border-slate-300 hover:shadow"
                          >
                            <div className="flex w-full items-center justify-between">
                              <span className="text-xs font-semibold text-[#0F172A]">
                                {phase.label}
                              </span>
                              <ArrowUpRight
                                size={12}
                                className="text-slate-300 transition-colors group-hover:text-slate-700"
                              />
                            </div>
                            <span className="mt-1 text-[11px] text-[#94A3B8]">
                              {phase.grades}
                            </span>
                          </motion.button>
                        ))}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </MagicCard>
            );
          })}
        </div>

      </div>

      {/* Cinematic Interactive Modal */}
      <AnimatePresence>
        {modalData && (
          <PhaseModal
            track={modalData.track}
            phaseIdx={modalData.phaseIdx}
            onClose={() => setModalData(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
