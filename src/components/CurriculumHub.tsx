import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight, BookOpen, ExternalLink, FileText, Download } from 'lucide-react';
import type { Track } from '../data/hubData';
import { tracks } from '../data/hubData';
import { useAudience } from '../context/AudienceContext';
import PhaseModal, { type ModalTab } from './PhaseModal';
import MagicCard from './ui/MagicCard';
import RoyalButton from './ui/RoyalButton';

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

export default function CurriculumHub({ embedded = false }: { embedded?: boolean }) {
  const { audience } = useAudience();
  const isParent = audience === 'parent';
  const [expandedTrack, setExpandedTrack] = useState<string | null>(null);
  const [modalData, setModalData] = useState<{
    track: Track;
    phaseIdx: number;
    initialTab?: ModalTab;
  } | null>(null);

  const toggleTrack = (id: string) =>
    setExpandedTrack((prev) => (prev === id ? null : id));

  const content = (
    <>
      {!embedded && (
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
      )}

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
                            onClick={() => setModalData({ track, phaseIdx: pi, initialTab: 'roadmap' })}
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

                        {!isParent && track.scopeAndSequenceUrl && (
                          <motion.button
                            variants={phaseItemVariants}
                            whileHover={{ y: -2, transition: { duration: 0.15 } }}
                            whileTap={{ scale: 0.99 }}
                            onClick={() => setModalData({ track, phaseIdx: 0, initialTab: 'scope' })}
                            className="group col-span-2 flex items-center justify-between rounded-xl border border-[#2C1B54]/20 bg-white px-4 py-3 text-left shadow-sm transition-all hover:border-[#2C1B54]/45 hover:bg-[#2C1B54]/[0.02] hover:shadow"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2C1B54]/10 text-[#2C1B54]">
                                <FileText size={14} />
                              </span>
                              <div>
                                <span className="block text-xs font-semibold text-[#0F172A]">
                                  Official Scope &amp; Sequence ({track.id === 'business' ? 'KG3 – Grade 12' : 'Grade 1 – Grade 9'})
                                </span>
                                <span className="block text-[11px] text-[#64748B]">
                                  Unit-by-unit academic syllabus &amp; progression PDF
                                </span>
                              </div>
                            </div>
                            <ArrowUpRight
                              size={14}
                              className="text-slate-400 transition-colors group-hover:text-[#2C1B54]"
                            />
                          </motion.button>
                        )}

                        {track.learningOutcomesPdfUrl && (
                          <motion.a
                            variants={phaseItemVariants}
                            whileHover={{ y: -2, transition: { duration: 0.15 } }}
                            whileTap={{ scale: 0.99 }}
                            href={track.learningOutcomesPdfUrl}
                            download
                            className="group col-span-2 flex items-center justify-between rounded-xl border border-[#6843E6]/20 bg-[#F7F6FF]/80 px-4 py-2.5 text-left shadow-xs transition-all hover:border-[#6843E6]/45 hover:bg-white hover:shadow-sm"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6843E6]/10 text-[#6843E6]">
                                <Download size={14} />
                              </span>
                              <div>
                                <span className="block text-xs font-semibold text-[#150568]">
                                  Learning Outcomes Pack (All 4 Stages + Parents View)
                                </span>
                                <span className="block text-[11px] text-[#64748B]">
                                  Ready-to-share PDF covering KG3 – Grade 12
                                </span>
                              </div>
                            </div>
                            <Download
                              size={14}
                              className="text-[#6843E6] transition-transform group-hover:translate-y-0.5"
                            />
                          </motion.a>
                        )}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </MagicCard>
            );
          })}
        </div>

        {/* ── Digital Minds Publishing: Complete KG3–G12 Schoolbooks Library Banner (School B2B only) ── */}
        {!isParent && (
          <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col justify-between gap-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-7"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-12 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-[#F7F9FC] px-4">
              <img
                src="/images/digital-minds-logo.png"
                alt="Digital Minds Publishing"
                className="h-7 w-auto object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#2C1B54]">
                  Official Publishing Arm
                </span>
                <span className="h-1 w-1 rounded-full bg-slate-300" />
                <span className="font-mono text-[10px] text-slate-400">
                  KG3 – Grade 12
                </span>
              </div>
              <h3 className="mt-0.5 font-heading text-base font-bold tracking-tight text-[#0F172A] sm:text-lg">
                Explore the Complete Schoolbooks &amp; Literature Library
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                Preview full student textbooks, workbooks, and grade-by-grade editions across all four tracks on Digital Minds Publishing.
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <RoyalButton
              href="https://digitalminds-publishing.com/en/schoolbooks/"
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
              className="w-full sm:w-auto"
            >
              <BookOpen size={15} />
              <span>Browse Full Books Catalog</span>
              <ExternalLink size={13} />
            </RoyalButton>
          </div>
        </motion.div>
        )}

      {/* Cinematic Interactive Modal */}
      <AnimatePresence>
        {modalData && (
          <PhaseModal
            track={modalData.track}
            phaseIdx={modalData.phaseIdx}
            initialTab={modalData.initialTab}
            onClose={() => setModalData(null)}
          />
        )}
      </AnimatePresence>
    </>
  );

  if (embedded) return content;

  return (
    <section id="tracks" className="relative bg-[#F7F9FC] pt-14 pb-24 sm:pt-18 sm:pb-32">
      <div className="mx-auto max-w-6xl px-6">{content}</div>
    </section>
  );
}
