import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  BookOpen,
  Download,
  Code2,
  Brain,
  ShieldCheck,
  X,
  ListChecks,
  ArrowUpRight,
  MousePointerClick,
  GraduationCap,
} from 'lucide-react';
import {
  tracks,
  trainingLevels,
  TRAINING_MODEL_FULL_PDF,
  type Track,
  type TrainingLevel,
} from '../data/hubData';
import MagicCard from './ui/MagicCard';
import StudyPlanFlipbook from './StudyPlanFlipbook';
import PhaseModal from './PhaseModal';

interface GradeMapping {
  id: string;
  label: string;
  shortLabel: string;
  phaseIdx: number; // 0: KG3-G3, 1: G4-G6, 2: G7-G9, 3: G10-G12
  stageLabel: string;
  recommendedLevels: number[];
}

const PARENT_GRADES: GradeMapping[] = [
  { id: 'kg3', label: 'KG3', shortLabel: 'KG3', phaseIdx: 0, stageLabel: 'KG3 – Grade 3', recommendedLevels: [1, 2] },
  { id: 'g1', label: 'Grade 1', shortLabel: 'G1', phaseIdx: 0, stageLabel: 'KG3 – Grade 3', recommendedLevels: [1, 2] },
  { id: 'g2', label: 'Grade 2', shortLabel: 'G2', phaseIdx: 0, stageLabel: 'KG3 – Grade 3', recommendedLevels: [2, 3] },
  { id: 'g3', label: 'Grade 3', shortLabel: 'G3', phaseIdx: 0, stageLabel: 'KG3 – Grade 3', recommendedLevels: [4, 5] },
  { id: 'g4', label: 'Grade 4', shortLabel: 'G4', phaseIdx: 1, stageLabel: 'Grade 4 – Grade 6', recommendedLevels: [6, 7] },
  { id: 'g5', label: 'Grade 5', shortLabel: 'G5', phaseIdx: 1, stageLabel: 'Grade 4 – Grade 6', recommendedLevels: [8, 9] },
  { id: 'g6', label: 'Grade 6', shortLabel: 'G6', phaseIdx: 1, stageLabel: 'Grade 4 – Grade 6', recommendedLevels: [10, 11] },
  { id: 'g7', label: 'Grade 7', shortLabel: 'G7', phaseIdx: 2, stageLabel: 'Grade 7 – Grade 9', recommendedLevels: [12, 13] },
  { id: 'g8', label: 'Grade 8', shortLabel: 'G8', phaseIdx: 2, stageLabel: 'Grade 7 – Grade 9', recommendedLevels: [14, 15] },
  { id: 'g9', label: 'Grade 9', shortLabel: 'G9', phaseIdx: 2, stageLabel: 'Grade 7 – Grade 9', recommendedLevels: [16, 17] },
  { id: 'g10', label: 'Grade 10', shortLabel: 'G10', phaseIdx: 3, stageLabel: 'Grade 10 – Grade 12', recommendedLevels: [18, 19, 20] },
  { id: 'g11', label: 'Grade 11', shortLabel: 'G11', phaseIdx: 3, stageLabel: 'Grade 10 – Grade 12', recommendedLevels: [20, 21, 22] },
  { id: 'g12', label: 'Grade 12', shortLabel: 'G12', phaseIdx: 3, stageLabel: 'Grade 10 – Grade 12', recommendedLevels: [22, 23, 24] },
];

const trackIconMap: Record<string, string> = {
  business: '/images/track-business.webp',
  ai: '/images/track-ai.webp',
  programming: '/images/track-coding.webp',
  cybersecurity: '/images/track-cyber.webp',
};

export default function ParentGradeExplorer() {
  const [selectedGradeId, setSelectedGradeId] = useState<string>('g4');
  const [showAllLevels, setShowAllLevels] = useState<boolean>(false);
  const [previewLevel, setPreviewLevel] = useState<TrainingLevel | null>(null);
  const [modalView, setModalView] = useState<'flipbook' | 'lessons'>('flipbook');
  const [outcomeModal, setOutcomeModal] = useState<{
    track: Track;
    phaseIdx: number;
  } | null>(null);

  const activeGrade =
    PARENT_GRADES.find((g) => g.id === selectedGradeId) || PARENT_GRADES[4];

  const displayedLevels = showAllLevels
    ? trainingLevels
    : trainingLevels.filter((lvl) =>
        activeGrade.recommendedLevels.includes(lvl.level)
      );

  const openLevelFlipbook = (lvl: TrainingLevel) => {
    setPreviewLevel(lvl);
    setModalView('flipbook');
  };

  return (
    <div className="space-y-10">
      {/* ── STEP 1: Unmistakable Child Grade Selector ── */}
      <div className="rounded-3xl border-2 border-[#6843E6]/25 bg-[#EAE6F8]/80 p-4 shadow-inner sm:p-5">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#150568]">
            <MousePointerClick size={15} className="text-[#6843E6]" />
            <span>Step 1 · Select Your Child&apos;s Current School Grade:</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#6843E6] shadow-sm">
            <GraduationCap size={13} />
            Showing Plan for: {activeGrade.label} ({activeGrade.stageLabel})
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7 lg:grid-cols-13">
          {PARENT_GRADES.map((g) => {
            const isActive = g.id === activeGrade.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  setSelectedGradeId(g.id);
                  setShowAllLevels(false);
                }}
                aria-pressed={isActive}
                className={`flex flex-col items-center justify-center rounded-xl border-2 py-2.5 px-2 text-center transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'border-[#150568] bg-[#150568] text-white shadow-md shadow-[#150568]/20 ring-2 ring-[#6843E6]/35'
                    : 'border-white bg-white text-[#150568] shadow-sm hover:-translate-y-0.5 hover:border-[#6843E6]/60'
                }`}
              >
                <span className="text-xs font-bold">{g.shortLabel}</span>
                <span
                  className={`mt-0.5 text-[9px] font-medium ${
                    isActive ? 'text-[#D6C0FC]' : 'text-slate-400'
                  }`}
                >
                  {g.id === 'kg3' ? 'KG' : g.label.replace('Grade ', 'Gr ')}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── STEP 2A: Recommended Training Study Plans for Selected Grade ── */}
      <div>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6843E6]/10 px-3 py-0.5 text-[11px] font-bold text-[#6843E6]">
                <Sparkles size={12} />
                Recommended for {activeGrade.label} · Taught by Eduverse Instructors
              </span>
            </div>
            <h3 className="mt-2 font-heading text-xl font-bold text-[#150568] sm:text-2xl">
              {showAllLevels
                ? 'All 24 Applied Training Levels'
                : `${activeGrade.label} Training Study Plans (Levels ${activeGrade.recommendedLevels.join(' – ')})`}
            </h3>
            <p className="mt-1 text-xs text-[#64748B] sm:text-sm">
              Live interactive training delivered directly by Eduverse&apos;s certified instructors
              — integrating Programming, Artificial Intelligence, and Cybersecurity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            {showAllLevels && (
              <a
                href={TRAINING_MODEL_FULL_PDF}
                download
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#150568] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#6843E6]"
              >
                <Download size={13} />
                <span>All 24 Levels PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => setShowAllLevels((prev) => !prev)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#150568] shadow-sm transition hover:border-[#6843E6]/50"
            >
              <span>
                {showAllLevels
                  ? `Show Only ${activeGrade.label} Plans`
                  : 'Browse All 24 Levels'}
              </span>
            </button>
          </div>
        </div>

        <div
          className={`grid gap-5 ${
            displayedLevels.length === 2
              ? 'sm:grid-cols-2'
              : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {displayedLevels.map((lvl) => (
            <MagicCard
              key={lvl.level}
              theme="light"
              className="flex flex-col justify-between overflow-hidden bg-white p-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6843E6]/40 hover:shadow-md"
            >
              <div>
                <button
                  type="button"
                  onClick={() => openLevelFlipbook(lvl)}
                  className="group relative block aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-slate-100 text-left"
                >
                  <img
                    src={lvl.p1Image}
                    alt={`Level ${lvl.level} Study Plan Page 1`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#150568]/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between">
                    <span className="rounded-full bg-white/95 px-3 py-0.5 text-xs font-bold text-[#150568] shadow-sm">
                      Level {lvl.level}
                    </span>
                    <span className="rounded-full bg-[#6843E6] px-2.5 py-0.5 text-[10px] font-bold text-white">
                      12 Live Applied Lessons
                    </span>
                  </div>
                </button>

                <div className="p-4 space-y-2 text-xs leading-snug">
                  <div className="flex items-start gap-2">
                    <Code2 size={14} className="mt-0.5 shrink-0 text-[#6843E6]" />
                    <p className="text-slate-600 line-clamp-2">
                      <span className="font-bold text-[#150568]">Programming: </span>
                      {lvl.curriculum.programming}
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Brain size={14} className="mt-0.5 shrink-0 text-[#0096D6]" />
                    <p className="text-slate-600 line-clamp-2">
                      <span className="font-bold text-[#150568]">AI: </span>
                      {lvl.curriculum.ai}
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <ShieldCheck size={14} className="mt-0.5 shrink-0 text-emerald-600" />
                    <p className="text-slate-600 line-clamp-2">
                      <span className="font-bold text-[#150568]">Cybersecurity: </span>
                      {lvl.curriculum.cybersecurity}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 border-t border-slate-100 bg-[#F7F6FF]/60 p-3.5">
                <button
                  type="button"
                  onClick={() => openLevelFlipbook(lvl)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#150568] transition hover:border-[#6843E6]/50 hover:text-[#6843E6]"
                >
                  <BookOpen size={13} />
                  <span>Preview Flipbook</span>
                </button>
                <a
                  href={lvl.pdfUrl}
                  download
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#150568] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#6843E6]"
                >
                  <Download size={13} />
                  <span>Download PDF</span>
                </a>
              </div>
            </MagicCard>
          ))}
        </div>
      </div>

      {/* ── STEP 2B: Learning Outcomes Visual Maps for Child's Stage ── */}
      <div>
        <div className="mb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6843E6]">
                Visual Learning Outcomes · {activeGrade.stageLabel}
              </span>
              <h3 className="mt-1 font-heading text-xl font-bold text-[#150568] sm:text-2xl">
                What Your Child Will Master in {activeGrade.label}
              </h3>
              <p className="mt-1 text-xs text-[#64748B] sm:text-sm">
                Click any track below to view the Parent Overview poster, inspect {activeGrade.stageLabel} stage details, watch an intro video, or download the Learning Outcomes PDF.
              </p>
            </div>
            <a
              href="#projects"
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-[#D6C0FC] bg-white px-3.5 py-2 text-xs font-bold text-[#6843E6] shadow-xs transition hover:border-[#6843E6] hover:text-[#150568] sm:self-auto"
            >
              <span>Watch Real Student Projects (Tech &amp; Business)</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tracks.map((track) => {
            const phase = track.phases[activeGrade.phaseIdx] || track.phases[0];
            return (
              <button
                key={track.id}
                type="button"
                onClick={() =>
                  setOutcomeModal({ track, phaseIdx: activeGrade.phaseIdx })
                }
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#6843E6]/50 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <img
                      src={trackIconMap[track.id]}
                      alt={track.title}
                      className="h-12 w-12 object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="rounded-full bg-[#F7F6FF] px-2.5 py-0.5 text-[10px] font-bold text-[#6843E6] border border-[#D6C0FC]/60">
                      {phase.grades}
                    </span>
                  </div>
                  <h4 className="mt-3 font-heading text-sm font-bold text-[#150568]">
                    {track.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B] line-clamp-3">
                    {phase.content.summary}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold text-[#6843E6]">
                  <span>View Learning Outcomes</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Study Plan Flipbook Modal */}
      <AnimatePresence>
        {previewLevel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/60 p-3 sm:p-5 backdrop-blur-md"
            onClick={() => setPreviewLevel(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[95vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#150568] px-2.5 py-0.5 text-[11px] font-bold text-white">
                      Level {previewLevel.level}
                    </span>
                    <span className="text-xs font-semibold text-[#6843E6]">
                      Recommended for {activeGrade.label} · Eduverse Instructors
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {previewLevel.targetCapability}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={previewLevel.pdfUrl}
                    download
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#150568] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#6843E6]"
                  >
                    <Download size={13} />
                    <span>Download Study Plan PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewLevel(null)}
                    className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-800"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 border-b border-slate-100 bg-[#F7F6FF] px-5 py-2.5 sm:px-6">
                <button
                  type="button"
                  onClick={() => setModalView('flipbook')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    modalView === 'flipbook'
                      ? 'bg-white text-[#150568] shadow-sm border border-[#D6C0FC]'
                      : 'text-slate-500 hover:text-[#150568]'
                  }`}
                >
                  <BookOpen size={13} />
                  <span>Interactive Flipbook</span>
                </button>
                <button
                  type="button"
                  onClick={() => setModalView('lessons')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    modalView === 'lessons'
                      ? 'bg-white text-[#150568] shadow-sm border border-[#D6C0FC]'
                      : 'text-slate-500 hover:text-[#150568]'
                  }`}
                >
                  <ListChecks size={13} />
                  <span>12 Lessons Matrix</span>
                </button>
              </div>

              <div className="flex-1 overflow-auto bg-[#F7F6FF] p-4 sm:p-6">
                {modalView === 'flipbook' ? (
                  <StudyPlanFlipbook
                    pages={[
                      {
                        image: previewLevel.p1Image,
                        label: `Level ${previewLevel.level} · Page 1 (Overview)`,
                      },
                      {
                        image: previewLevel.p2Image,
                        label: `Level ${previewLevel.level} · Page 2 (12 Lessons)`,
                      },
                    ]}
                  />
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {previewLevel.lessons.map((lesson) => (
                      <div
                        key={lesson.number}
                        className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md bg-[#150568]/10 px-2 py-0.5 text-[11px] font-bold text-[#150568]">
                            Lesson {lesson.number}
                          </span>
                          <span className="text-[11px] font-semibold text-[#6843E6]">
                            {lesson.domain}
                          </span>
                        </div>
                        <h4 className="mt-2 text-sm font-bold text-[#150568]">
                          {lesson.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                          {lesson.gain}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Parent Learning Outcomes Visual Modal */}
      <AnimatePresence>
        {outcomeModal && (
          <PhaseModal
            track={outcomeModal.track}
            phaseIdx={outcomeModal.phaseIdx}
            initialTab="roadmap"
            onClose={() => setOutcomeModal(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
